/**
 * src/three/BanquetScene3D.ts
 *
 * Lag-free, scroll-driven 3D "Royal Promenade" for Smriti Banquets.
 *
 * - All 8 venue photos inside 3D champagne-gold layered frames along a
 *   curved Z corridor (S-curve).
 * - Warm gold lighting so MeshStandardMaterial champagne-gold frames shine
 *   brightly — never dark or empty.
 * - Stylized golden TorusGeometry arch ribs lining the corridor.
 * - <= 220 warm marigold / chandelier bokeh Points with a soft radial
 *   canvas sprite.
 * - setScrollProgress(0..1) drives smoothly-lerped camera motion along the
 *   corridor (buttery, lag-free 60fps).
 * - setPointer(x, y) adds subtle parallax (x, y in -1..1).
 * - document.visibilitychange auto-pauses the render loop.
 * - prefers-reduced-motion renders a static sculptural hero frame.
 * - Full dispose() cleanup (geometries, materials, textures, RAF, listeners).
 */

import * as THREE from 'three';
import { createSafeRenderer, SafeRenderer } from './safeRenderer';
import { venuePhotoUrls } from './photoUrls';

const CORRIDOR_LENGTH = 110;
const SIDE_AMPLITUDE = 8;
const FRAME_DEPTH = 1.2;
const FRAME_OUTER_W = 10.5;
const FRAME_OUTER_H = 7.6;
const FRAME_THICKNESS = 0.45;
const BOKEH_MAX = 220;
const GOLD_COLOR = 0xd4af37; // champagne antique gold
const CAMERA_HEIGHT = 4.2;

const prefersReducedMotion =
  typeof matchMedia !== 'undefined' &&
  matchMedia('(prefers-reduced-motion: reduce)').matches;

type PhotoTexture = { texture: THREE.Texture; loaded: boolean };

export class BanquetScene3D {
  private readonly renderer: SafeRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly frameGroups: THREE.Group[] = [];
  private readonly photoMeshes: THREE.Mesh[] = [];
  private readonly photoTextures: PhotoTexture[] = [];
  private readonly bokeh: THREE.Points;

  private readonly curve: THREE.CatmullRomCurve3;

  // Lights (kept as members so they can be inspected / tweaked).
  private hemiLight!: THREE.HemisphereLight;
  private keyLight!: THREE.DirectionalLight;
  private readonly pointLights: THREE.PointLight[] = [];

  // Sweeping warm gold spotlight that tracks ahead of the camera along the
  // S-curve as scrollProgress advances, making frames & arches gleam.
  private sweepLight!: THREE.PointLight;

  // One soft radial golden glow sprite behind each venue photo frame.
  private readonly glowSprites: THREE.Sprite[] = [];

  private readonly pointer = new THREE.Vector2(0, 0);
  private scrollProgress = 0;
  private rafId = 0;
  private running = false;
  private disposed = false;

  // Elapsed seconds for gentle glow intensity / frame yaw animation.
  private elapsedTime = 0;

  // Smooth camera lerp state.
  private readonly currentCameraPosition = new THREE.Vector3();
  private readonly currentCameraLookAt = new THREE.Vector3();
  private readonly targetCameraPosition = new THREE.Vector3();
  private readonly targetCameraLookAt = new THREE.Vector3();
  private cameraLerpAlpha = 0.12;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = createSafeRenderer(canvas, () => this.stop());
    this.renderer.setSize(canvas.clientWidth, Math.max(canvas.clientHeight, 1));

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x240610);
    this.scene.fog = new THREE.FogExp2(0x240610, 0.0065);

    this.camera = new THREE.PerspectiveCamera(
      48,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.5,
      400
    );
    this.camera.position.set(0, CAMERA_HEIGHT, 8);

    this.curve = this.buildCorridorCurve();

    const initialPos = this.curve.getPoint(0);
    const initialLook = this.curve.getPoint(0.08);
    this.currentCameraPosition.set(initialPos.x, initialPos.y + CAMERA_HEIGHT, initialPos.z + 6);
    this.currentCameraLookAt.copy(initialLook);
    this.targetCameraPosition.copy(this.currentCameraPosition);
    this.targetCameraLookAt.copy(this.currentCameraLookAt);

    const urls = venuePhotoUrls();
    urls.forEach(() => {
      this.photoTextures.push({ texture: new THREE.Texture(), loaded: false });
    });

    this.buildLights();
    this.loadPhotoTextures();
    this.buildFrames();
    this.buildGlowSprites();
    this.buildArchRibs();
    this.bokeh = this.buildBokeh();
    this.scene.add(this.bokeh);

    this.handleVisibility = this.handleVisibility.bind(this);
    document.addEventListener('visibilitychange', this.handleVisibility);

    if (!prefersReducedMotion) {
      this.start();
    } else {
      this.setScrollProgress(0);
      this.render();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Public API                                                         */
  /* ------------------------------------------------------------------ */

  get domElement(): HTMLElement {
    return this.renderer.domElement;
  }

  /** Scroll progress 0 -> 1 drives the camera along the corridor. */
  setScrollProgress(t: number): void {
    this.scrollProgress = Math.min(Math.max(t, 0), 1);
    if (prefersReducedMotion || this.disposed) return;
    this.render();
  }

  /** Pointer normalized -1..1 for subtle parallax. */
  setPointer(x: number, y: number): void {
    this.pointer.set(
      Math.min(Math.max(x, -1), 1),
      Math.min(Math.max(y, -1), 1)
    );
    if (this.disposed || prefersReducedMotion) return;
    this.render();
  }

  resize(width: number, height: number): void {
    if (this.disposed) return;
    const h = Math.max(height, 1);
    this.camera.aspect = width / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, h);
    this.render();
  }

  render(): void {
    if (this.disposed) return;
    this.updateCamera();
    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.stop();
    document.removeEventListener('visibilitychange', this.handleVisibility);

    this.frameGroups.forEach((group) => {
      group.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          this.disposeMaterial(object.material);
        }
        if (object instanceof THREE.Sprite) {
          this.disposeMaterial(object.material);
        }
      });
      this.scene.remove(group);
    });
    this.frameGroups.length = 0;
    this.photoMeshes.length = 0;

    // Dispose glow sprite materials.
    this.glowSprites.forEach((sprite) => {
      this.disposeMaterial(sprite.material);
      this.scene.remove(sprite);
    });
    this.glowSprites.length = 0;

    // Remove sweep light.
    if (this.sweepLight) {
      this.scene.remove(this.sweepLight);
    }

    this.scene.remove(this.bokeh);
    this.bokeh.geometry.dispose();
    this.disposeMaterial(this.bokeh.material as THREE.Material);

    this.photoTextures.forEach((pt) => pt.texture.dispose());
    this.photoTextures.length = 0;

    this.renderer.dispose();
  }

  /* ------------------------------------------------------------------ */
  /* Private: lights                                                    */
  /* ------------------------------------------------------------------ */

  private buildLights(): void {
    // Warm hemisphere light — fills shadows with creamy light from above,
    // deep burgundy from below so frames never read as flat black.
    this.hemiLight = new THREE.HemisphereLight(0xfff6e5, 0x240610, 1.3);
    this.hemiLight.position.set(0, 20, 0);
    this.scene.add(this.hemiLight);

    // Key directional light — warm champagne, modelled as sun through the
    // corridor, rakes across the gold frames to make them shine.
    this.keyLight = new THREE.DirectionalLight(0xffe4b5, 1.8);
    this.keyLight.position.set(20, 30, -10);
    this.keyLight.castShadow = false;
    this.scene.add(this.keyLight);

    // Warm gold point lights spaced along the corridor so every frame glows.
    const pointLightCount = 8;
    for (let i = 0; i < pointLightCount; i++) {
      const t = (i + 0.5) / pointLightCount;
      const base = this.curve.getPoint(t);
      const light = new THREE.PointLight(0xffd699, 2.2, 40);
      light.position.set(base.x, base.y + 6, base.z - 2);
      this.scene.add(light);
      this.pointLights.push(light);
    }

    // Sweeping warm gold spotlight — positioned ahead of the camera along the
    // S-curve, driven by scrollProgress in updateCamera().
    this.sweepLight = new THREE.PointLight(0xffd699, 4.5, 60);
    this.sweepLight.position.set(0, CAMERA_HEIGHT + 6, 0);
    this.sweepLight.castShadow = false;
    this.scene.add(this.sweepLight);

    // Ambient fill so the corridor is never empty/dark even between lights.
    const ambient = new THREE.AmbientLight(0xffe4b5, 0.35);
    this.scene.add(ambient);
  }

  /* ------------------------------------------------------------------ */
  /* Private: build                                                     */
  /* ------------------------------------------------------------------ */

  private buildCorridorCurve(): THREE.CatmullRomCurve3 {
    const points: THREE.Vector3[] = [];
    const segments = 24;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const z = -CORRIDOR_LENGTH * t;
      const x = Math.sin(t * Math.PI * 1.7) * SIDE_AMPLITUDE;
      const y = Math.sin(t * Math.PI * 0.9 + 1) * 5;
      points.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(points);
  }

  private buildFrames(): void {
    const frameMaterial = new THREE.MeshStandardMaterial({
      color: GOLD_COLOR,
      metalness: 0.65,
      roughness: 0.22,
    });

    const urls = venuePhotoUrls();

    for (let i = 0; i < urls.length; i++) {
      const t = 0.04 + (i / urls.length) * 0.86;
      const base = this.curve.getPoint(t);
      const tangent = this.curve.getTangent(t).clone().normalize();

      // Corridor normal in the XZ plane — frames sit left / right of the path.
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      const side = i % 2 === 0 ? -1 : 1;
      const position = base.clone().add(normal.multiplyScalar(side * 6.2));

      const group = new THREE.Group();
      group.position.copy(position);

      // Orient each frame's +Z photo face cleanly toward the approaching camera.
      // Look at a point just behind the current t (closer to the camera) with a
      // slight inward offset toward the center corridor so the photo face
      // glides clearly past the viewer.
      const approachPoint = this.curve.getPoint(Math.max(t - 0.14, 0));
      const inward = normal.clone().multiplyScalar(side * -1.5);
      group.lookAt(
        approachPoint.x + inward.x,
        approachPoint.y + CAMERA_HEIGHT * 0.85,
        approachPoint.z + inward.z + 8
      );

      // Outer gold frame (layered, bevelled profile).
      const frameMesh = this.buildFrameMesh(frameMaterial);
      group.add(frameMesh);

      // Photo plane seated at the rear of the frame opening.
      const width = FRAME_OUTER_W - FRAME_THICKNESS * 2 + 0.1;
      const height = FRAME_OUTER_H - FRAME_THICKNESS * 2 + 0.1;
      const photoPlane = this.buildPhotoPlane(width, height);
      photoPlane.position.z = FRAME_DEPTH - 0.02;
      group.add(photoPlane);
      this.photoMeshes.push(photoPlane);

      // Subtle pointer parallax per frame.
      group.userData = { basePosition: position.clone() };

      this.scene.add(group);
      this.frameGroups.push(group);
    }
  }

  private buildFrameMesh(material: THREE.MeshStandardMaterial): THREE.Mesh {
    const outerW = FRAME_OUTER_W;
    const outerH = FRAME_OUTER_H;
    const innerW = outerW - FRAME_THICKNESS * 2;
    const innerH = outerH - FRAME_THICKNESS * 2;

    const outer = new THREE.Shape();
    outer.moveTo(-outerW / 2, -outerH / 2);
    outer.lineTo(outerW / 2, -outerH / 2);
    outer.lineTo(outerW / 2, outerH / 2);
    outer.lineTo(-outerW / 2, outerH / 2);
    outer.lineTo(-outerW / 2, -outerH / 2);

    const inner = new THREE.Path();
    inner.moveTo(-innerW / 2, -innerH / 2);
    inner.lineTo(innerW / 2, -innerH / 2);
    inner.lineTo(innerW / 2, innerH / 2);
    inner.lineTo(-innerW / 2, innerH / 2);
    inner.lineTo(-innerW / 2, -innerH / 2);
    outer.holes.push(inner);

    const geometry = new THREE.ExtrudeGeometry(outer, {
      depth: FRAME_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.1,
      bevelSegments: 3,
    });

    return new THREE.Mesh(geometry, material);
  }

  private buildPhotoPlane(width: number, height: number): THREE.Mesh {
    const geometry = new THREE.PlaneGeometry(width, height);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.15,
      metalness: 0.05,
    });
    return new THREE.Mesh(geometry, material);
  }

  /* ------------------------------------------------------------------ */
  /* Private: glow sprites behind each photo frame                      */
  /* ------------------------------------------------------------------ */

  /** Build one soft radial golden glow sprite behind each frame group. */
  private buildGlowSprites(): void {
    const spriteTexture = new THREE.CanvasTexture(createGlowSprite());
    spriteTexture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.SpriteMaterial({
      map: spriteTexture,
      color: 0xffd699,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.18,
    });

    this.frameGroups.forEach((group, index) => {
      const sprite = new THREE.Sprite(material);
      // Sit behind the photo plane, centered in the frame opening.
      sprite.position.set(0, 0, -FRAME_DEPTH + 0.05);
      sprite.scale.set(FRAME_OUTER_W * 1.05, FRAME_OUTER_H * 1.05, 1);
      // Each sprite uses its own material instance so intensity can vary.
      sprite.material = material.clone();
      sprite.material.opacity = 0.18;

      // Mark which frame index this belongs to for proximity-based animation.
      sprite.userData = { frameIndex: index, baseOpacity: 0.18 };

      group.add(sprite);
      this.glowSprites.push(sprite);
    });
  }

  private loadPhotoTextures(): void {
    const loader = new THREE.TextureLoader();
    venuePhotoUrls().forEach((src, index) => {
      loader.load(
        src,
        (texture) => {
          if (this.disposed) return;
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = 4;
          this.photoTextures[index].texture = texture;
          this.photoTextures[index].loaded = true;
          // Point the material map at the loaded texture.
          const mesh = this.photoMeshes[index];
          if (mesh) {
            const mat = mesh.material as THREE.MeshStandardMaterial;
            mat.map = texture;
            mat.needsUpdate = true;
          }
          this.render();
        },
        undefined,
        (err: unknown) => {
          console.warn(`[BanquetScene3D] failed to load photo ${src}:`, err);
        }
      );
    });
  }

  private buildArchRibs(): void {
    const ribMaterial = new THREE.MeshStandardMaterial({
      color: GOLD_COLOR,
      metalness: 0.75,
      roughness: 0.18,
    });

    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
      const t = 0.06 + (i / ribCount) * 0.86;
      const base = this.curve.getPoint(t);
      const tangent = this.curve.getTangent(t).clone().normalize();

      // Thin golden half-torus arch standing upright over the corridor.
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(10.5, 0.16, 10, 48, Math.PI),
        ribMaterial
      );

      arch.position.copy(base);
      arch.position.y -= 1;
      arch.lookAt(base.x + tangent.x, base.y - 1, base.z + tangent.z);

      this.scene.add(arch);
    }

    // One royal arch right behind the Hero (z = -10) so it is visible
    // immediately at t=0, framing the first two photo frames.
    const heroBase = this.curve.getPoint(0.08);
    const heroTangent = this.curve.getTangent(0.08).clone().normalize();
    const heroArch = new THREE.Mesh(
      new THREE.TorusGeometry(10.5, 0.16, 10, 48, Math.PI),
      ribMaterial
    );
    heroArch.position.copy(heroBase);
    heroArch.position.z = -10;
    heroArch.position.y -= 1;
    heroArch.lookAt(
      heroBase.x + heroTangent.x,
      heroBase.y - 1,
      heroBase.z + heroTangent.z
    );
    this.scene.add(heroArch);
  }

  private buildBokeh(): THREE.Points {
    const positions = new Float32Array(BOKEH_MAX * 3);
    const sizes = new Float32Array(BOKEH_MAX);
    const colors = new Float32Array(BOKEH_MAX * 3);

    const colorA = new THREE.Color(0xf59e0b); // marigold
    const colorB = new THREE.Color(0xea580c); // warm orange-gold
    const colorC = new THREE.Color(0xd4af37); // champagne gold
    const palette = [colorA, colorB, colorC];

    for (let i = 0; i < BOKEH_MAX; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = -2 + Math.random() * 18;
      positions[i * 3 + 2] = 6 - Math.random() * 120;
      sizes[i] = 0.4 + Math.random() * 1.4;
      const c = palette[Math.floor(Math.random() * 3)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const spriteTexture = new THREE.CanvasTexture(createBokehSprite());
    spriteTexture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.PointsMaterial({
      size: 1,
      map: spriteTexture,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
      alphaTest: 0.02,
      blending: THREE.AdditiveBlending,
    });

    return new THREE.Points(geometry, material);
  }

  /* ------------------------------------------------------------------ */
  /* Private: animation                                                 */
  /* ------------------------------------------------------------------ */

  private start(): void {
    if (this.running || this.disposed) return;
    this.running = true;
    let lastTime = performance.now();
    const loop = () => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(loop);
      const now = performance.now();
      this.elapsedTime += (now - lastTime) / 1000;
      lastTime = now;
      this.updateCamera();
      this.renderer.render(this.scene, this.camera);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  private stop(): void {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private handleVisibility(): void {
    if (document.hidden) {
      this.stop();
    } else if (!this.disposed && !prefersReducedMotion) {
      this.start();
    }
  }

  private updateCamera(): void {
    const t = this.scrollProgress;
    const point = this.curve.getPoint(t);
    const tangent = this.curve.getTangent(t).clone().normalize();

    const side = new THREE.Vector3(-tangent.z, 0, tangent.x);

    // Target camera position: slightly behind the curve point, riding the
    // corridor, with subtle pointer parallax.
    this.targetCameraPosition.set(
      point.x + tangent.x * -6 + side.x * 2 + this.pointer.x * 1.5,
      point.y + CAMERA_HEIGHT + this.pointer.y * 1.2,
      point.z + tangent.z * -6
    );

    // Target lookAt: ahead along the corridor so frames glide past the camera.
    const lookAhead = this.curve.getPoint(Math.min(t + 0.06, 1));
    this.targetCameraLookAt.copy(lookAhead).add(
      new THREE.Vector3(this.pointer.x * 0.5, this.pointer.y * 0.4, 0)
    );

    // Buttery lag-free lerp — position and lookAt both smoothed.
    this.currentCameraPosition.lerpVectors(
      this.currentCameraPosition,
      this.targetCameraPosition,
      this.cameraLerpAlpha
    );
    this.currentCameraLookAt.lerpVectors(
      this.currentCameraLookAt,
      this.targetCameraLookAt,
      this.cameraLerpAlpha
    );

    this.camera.position.copy(this.currentCameraPosition);
    this.camera.lookAt(this.currentCameraLookAt);

    const parallaxX = this.pointer.x * 0.02;
    const parallaxY = this.pointer.y * 0.02;
    this.frameGroups.forEach((group) => {
      const base = group.userData.basePosition as THREE.Vector3;
      group.position.set(base.x + parallaxX, base.y + parallaxY, base.z);
    });

    this.bokeh.position.set(this.pointer.x * 2, this.pointer.y * 1.5, 0);
    this.bokeh.rotation.y = this.pointer.x * 0.05;

    // --- Sweeping warm gold spotlight ahead of the camera along the S-curve ---
    const sweepT = Math.min(this.scrollProgress + 0.12, 1);
    const sweepPoint = this.curve.getPoint(sweepT);
    const sweepTangent = this.curve.getTangent(sweepT).clone().normalize();
    const sweepSide = new THREE.Vector3(-sweepTangent.z, 0, sweepTangent.x);
    this.sweepLight.position.set(
      sweepPoint.x + sweepSide.x * 4 + this.pointer.x * 1.5,
      sweepPoint.y + CAMERA_HEIGHT + 6 + this.pointer.y * 1.2,
      sweepPoint.z + sweepTangent.z * -4
    );

    // --- Glow sprites: intensity + gentle frame yaw react to scroll proximity
    // --- and elapsedTime. Each frame glows brightest when the camera is near.
    const camPos = this.camera.position;
    const glowTime = this.elapsedTime;
    this.glowSprites.forEach((sprite) => {
      const group = sprite.parent as THREE.Group | null;
      if (!group) return;
      const framePos = new THREE.Vector3();
      group.getWorldPosition(framePos);
      const distance = camPos.distanceTo(framePos);
      // Closer frames glow stronger; gentle sine pulse over elapsedTime.
      const proximity = Math.max(0, 1 - distance / 30);
      const pulse = 0.5 + 0.5 * Math.sin(glowTime * 2 + sprite.userData.frameIndex);
      const base = (sprite.userData as { baseOpacity: number }).baseOpacity;
      const targetOpacity = base + proximity * 0.35 + pulse * 0.08;
      const mat = sprite.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.clamp(targetOpacity, 0.05, 0.6);
      // Gentle frame yaw that reacts to scroll proximity + elapsedTime.
      const yaw = proximity * 0.06 + Math.sin(glowTime * 1.5 + sprite.userData.frameIndex) * 0.02;
      group.rotation.y = yaw;
      group.rotation.z = Math.sin(glowTime * 1 + sprite.userData.frameIndex) * 0.015;
    });
  }

  /* ------------------------------------------------------------------ */
  /* Private: cleanup                                                   */
  /* ------------------------------------------------------------------ */

  private disposeMaterial(material: THREE.Material): void {
    material.dispose();
    const maybeMap = (material as { map?: unknown }).map;
    if (maybeMap instanceof THREE.Texture) {
      maybeMap.dispose();
    }
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function createBokehSprite(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 244, 210, 0.95)');
  grad.addColorStop(0.35, 'rgba(245, 158, 11, 0.5)');
  grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return canvas;
}

/** Soft radial golden glow sprite canvas (used behind each photo frame). */
function createGlowSprite(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255, 221, 153, 0.85)');
  grad.addColorStop(0.25, 'rgba(212, 175, 55, 0.45)');
  grad.addColorStop(0.6, 'rgba(212, 175, 55, 0.12)');
  grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return canvas;
}
