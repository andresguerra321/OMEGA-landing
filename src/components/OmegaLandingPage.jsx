import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from 'framer-motion';
import { LANDING_SECTIONS } from '../data/catalog';
import { Navbar } from './sections/Navbar';
import { HeroKeynote } from './sections/HeroKeynote';

const DeclarationReveal = lazy(() =>
  import('./sections/DeclarationReveal').then((m) => ({ default: m.DeclarationReveal })),
);
const SpacesShowcase = lazy(() =>
  import('./sections/SpacesShowcase').then((m) => ({ default: m.SpacesShowcase })),
);
const SampleReportSection = lazy(() =>
  import('./sections/SampleReportSection').then((m) => ({ default: m.SampleReportSection })),
);
const DriveModePrivacy = lazy(() =>
  import('./sections/DriveModePrivacy').then((m) => ({ default: m.DriveModePrivacy })),
);
const PricingSection = lazy(() =>
  import('./sections/PricingSection').then((m) => ({ default: m.PricingSection })),
);
const FinalKeynote = lazy(() =>
  import('./sections/FinalKeynote').then((m) => ({ default: m.FinalKeynote })),
);
const Footer = lazy(() =>
  import('./sections/Footer').then((m) => ({ default: m.Footer })),
);
const SpaceModal = lazy(() =>
  import('./sections/SpaceModal').then((m) => ({ default: m.SpaceModal })),
);

const VALID_SECTIONS = new Set(LANDING_SECTIONS.map((s) => s.id));

function readSectionFromHash() {
  if (typeof window === 'undefined') return '';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!raw || raw === 'plataforma') return '';
  return VALID_SECTIONS.has(raw) ? raw : '';
}

/**
 * Orquestador principal de OMEGA Landing (7 bloques).
 * Carga diferida (React.lazy) para todo el contenido bajo el pliegue.
 */
export function OmegaLandingPage() {
  const grainUri =
    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

  const [activeSection, setActiveSection] = useState(readSectionFromHash);
  const [selectedSpace, setSelectedSpace] = useState(null);
  const [pricingProfile, setPricingProfile] = useState('GENERAL');
  const [lenisInstance, setLenisInstance] = useState(null);

  const reducedMotion = useReducedMotion();
  const lenisRef = useRef(null);

  const scrollToTarget = useCallback((target, options = {}) => {
    if (typeof window === 'undefined') return;
    if (lenisRef.current && !options.immediate) {
      lenisRef.current.scrollTo(target, {
        duration: 1.0,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        offset: -96,
        ...options,
      });
    } else if (typeof target === 'number') {
      window.scrollTo?.({ top: target, behavior: options.immediate ? 'instant' : 'smooth' });
    } else if (target?.scrollIntoView) {
      target.scrollIntoView({
        behavior: options.immediate ? 'instant' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const scrollToSection = useCallback(
    (sectionId, immediate = false) => {
      if (sectionId !== 'plataforma' && !VALID_SECTIONS.has(sectionId)) return;
      setActiveSection(sectionId === 'plataforma' ? '' : sectionId);
      if (typeof window === 'undefined') return;

      const targetHash = `#${sectionId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        scrollToTarget(targetEl, { immediate });
      }
    },
    [scrollToTarget],
  );

  // Motor único de scroll suave con Lenis
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      reducedMotion ||
      typeof window.requestAnimationFrame !== 'function'
    ) {
      return undefined;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: {
        offset: -96,
      },
    });
    lenisRef.current = lenis;
    setLenisInstance(lenis);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
    };
  }, [reducedMotion]);

  // Pausar Lenis cuando hay un modal abierto
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedSpace) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedSpace]);

  // Seguimiento de sección activa
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const elements = LANDING_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if ((window.scrollY || 0) < 120) {
          setActiveSection('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    const onScrollTopReset = () => {
      if ((window.scrollY || 0) < 120) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScrollTopReset, { passive: true });

    elements.forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', onScrollTopReset);
      observer.disconnect();
    };
  }, []);

  // Navegación inicial y por hash
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const initialId = readSectionFromHash();
    if (window.location.hash && VALID_SECTIONS.has(initialId)) {
      document.getElementById(initialId)?.scrollIntoView?.({ behavior: 'instant', block: 'start' });
    }
    const onHashChange = () => {
      scrollToSection(readSectionFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToSection]);

  function handleSelectPlanForSpace(spaceId) {
    setPricingProfile(spaceId);
    setSelectedSpace(null);
    scrollToSection('planes');
  }

  return (
    <div className="relative min-h-screen w-full bg-[#05070B] text-[#F8FAFC] antialiased flex flex-col overflow-x-clip">
      {/* Capa de fondo 1: Campo estelar muy tenue + grano ~3% */}
      <div
        aria-hidden="true"
        className="omega-starfield pointer-events-none fixed inset-0 z-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="opacity-[0.03] pointer-events-none fixed inset-0 z-50"
        style={{ backgroundImage: grainUri, backgroundSize: '180px 180px' }}
      />

      <Navbar
        activeSection={activeSection}
        onNavigateSection={(id) => scrollToSection(id)}
      />

      <main className="relative z-10 flex-1">
        {/* Bloque 1: Hero (above the fold, eager) */}
        <HeroKeynote lenis={lenisInstance} onViewSample={() => scrollToSection('informe')} />

        {/* Bloques 2-7 bajo el pliegue (carga diferida) */}
        <Suspense fallback={null}>
          <DeclarationReveal />
          <SpacesShowcase onOpenSpace={(space) => setSelectedSpace(space)} />
          <SampleReportSection />
          <DriveModePrivacy />
          <PricingSection
            pricingProfile={pricingProfile}
            onChangeProfile={setPricingProfile}
          />
          <FinalKeynote />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
        {selectedSpace && (
          <SpaceModal
            space={selectedSpace}
            onClose={() => setSelectedSpace(null)}
            onSelectPlanForSpace={handleSelectPlanForSpace}
          />
        )}
      </Suspense>
    </div>
  );
}
