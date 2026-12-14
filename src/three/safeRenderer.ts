/**
 * src/three/safeRenderer.ts
 *
 * A small, resilient Three.js WebGL renderer wrapper.
 *
 * - Caps devicePixelRatio at 1.5 (performance + battery friendly)
 * - antialias: true, powerPreference: 'high-performance', alpha: true
 * - SRGBColorSpace output + ACESFilmic tone mapping (warm, filmic look)
 * - webglcontextlost handler with graceful fallback callback
 */

import * as THREE from 'three';

export interface SafeRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly domElement: HTMLCanvasElement;
  setSize: (width: number, height: number) => void;
  setPixelRatio: (ratio: number) => void;
  render: (scene: THREE.Scene, camera: THREE.Camera) => void;
  dispose: () => void;
}

/** Max allowed device pixel ratio. Keeps fill-rate bounded on retina screens. */
const MAX_DPR = 1.5;

export function createSafeRenderer(
  canvas: HTMLCanvasElement,
  onContextLost?: () => void
): SafeRenderer {
  const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: true,
    preserveDrawingBuffer: false,
  });

  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const onContextLostHandler = (event: Event) => {
    event.preventDefault();
    onContextLost?.();
  };

  canvas.addEventListener('webglcontextlost', onContextLostHandler);

  return {
    get renderer() {
      return renderer;
    },
    get domElement() {
      return renderer.domElement;
    },
    setSize: (width: number, height: number) => {
      renderer.setSize(width, height);
    },
    setPixelRatio: (ratio: number) => {
      renderer.setPixelRatio(Math.min(ratio, MAX_DPR));
    },
    render: (scene: THREE.Scene, camera: THREE.Camera) => {
      renderer.render(scene, camera);
    },
    dispose: () => {
      canvas.removeEventListener('webglcontextlost', onContextLostHandler);
      renderer.dispose();
    },
  };
}
