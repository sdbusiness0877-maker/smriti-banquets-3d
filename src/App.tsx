/**
 * src/App.tsx
 *
 * Shell for the Smriti Banquets concept demo. Wires together:
 *   DemoComplianceBar, Navbar, BanquetScene3D, and all Step 2B sections
 *   (Hero3DOverlay, SpacesShowcase, SpatialGallery3D, DirectionsMapSection,
 *   FaqAccordion, AvailabilityInquiry, Footer) using ONLY verified facts from
 *   venueData.ts.
 *
 * - Outer bg-[#240610] so the fixed 3D canvas (z-0) is always visible behind
 *   translucent dark sections, with crisp ivory sections alternating cleanly.
 * - Lenis smooth scroll (respects prefers-reduced-motion) driving
 *   BanquetScene3D.setScrollProgress(0..1).
 * - Zero horizontal overflow.
 */

import { useCallback, useEffect, useRef } from 'react';
import * as LenisModule from 'lenis';
import { BanquetScene3D } from './three/BanquetScene3D';
import { DemoComplianceBar } from './components/DemoComplianceBar';
import { Navbar } from './components/Navbar';
import { Hero3DOverlay } from './components/Hero3DOverlay';
import { SpacesShowcase } from './components/SpacesShowcase';
import { SpatialGallery3D } from './components/SpatialGallery3D';
import { DirectionsMapSection } from './components/DirectionsMapSection';
import { FaqAccordion } from './components/FaqAccordion';
import { AvailabilityInquiry } from './components/AvailabilityInquiry';
import { Footer } from './components/Footer';

const Lenis = LenisModule.default;

export function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<BanquetScene3D | null>(null);
  const lenisRef = useRef<InstanceType<typeof Lenis> | null>(null);
  const rafRef = useRef<number>(0);

  const onPointer = useCallback(
    (event: PointerEvent) => {
      const scene = sceneRef.current;
      if (!scene) return;
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      scene.setPointer(x, y);
    },
    []
  );

  const onResize = useCallback(() => {
    const scene = sceneRef.current;
    const canvas = canvasRef.current;
    if (!scene || !canvas) return;
    scene.resize(canvas.clientWidth, canvas.clientHeight);
  }, []);

  const onScrollProgress = useCallback(() => {
    const lenis = lenisRef.current;
    const scene = sceneRef.current;
    if (!lenis || !scene) return;
    scene.setScrollProgress(lenis.progress);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new BanquetScene3D(canvas);
    sceneRef.current = scene;

    const prefersReducedMotion =
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: InstanceType<typeof Lenis> | null = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1 - Math.pow(1 - t, 3)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });
      lenis.on('scroll', onScrollProgress);
      onScrollProgress(); // initial
    }

    lenisRef.current = lenis;

    function raf(time: number) {
      if (lenis) lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }
    rafRef.current = requestAnimationFrame(raf);

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);
    onResize();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      if (lenis) {
        lenis.destroy();
      }
      scene.dispose();
      sceneRef.current = null;
      lenisRef.current = null;
    };
  }, [onPointer, onResize, onScrollProgress]);

  return (
    <div
      className="min-h-screen bg-[#240610] text-warm-ivory overflow-x-clip"
    >
      <DemoComplianceBar />
      <Navbar />

      {/* 3D Royal Promenade — scroll-driven, fixed behind content (z-0). */}
      <div
        id="canvas-3d-backdrop"
        className="fixed inset-0 w-full h-full z-0 pointer-events-none"
        aria-hidden="true"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          aria-hidden="true"
        />
      </div>

      <main className="relative z-10">
        <Hero3DOverlay />
        <SpacesShowcase />
        <SpatialGallery3D />
        <DirectionsMapSection />
        <FaqAccordion />
        <AvailabilityInquiry />
        <Footer />
      </main>
    </div>
  );
}
