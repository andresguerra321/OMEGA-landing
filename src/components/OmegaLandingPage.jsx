import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from 'framer-motion';
import { EDITORIAL_SPACES, LANDING_SECTIONS, OMEGA_APP_URL } from '../data/catalog';
import { Navbar } from './sections/Navbar';
import { HeroKeynote } from './sections/HeroKeynote';
import { AnalyzeMarquee } from './sections/AnalyzeMarquee';
import { DeclarationReveal } from './sections/DeclarationReveal';
import { ProductStageSection } from './sections/ProductStageSection';
import { CapabilitiesBento } from './sections/CapabilitiesBento';
import { NumbersBand } from './sections/NumbersBand';
import { SpaceModal } from './sections/SpaceModal';
import { DriveModePrivacy } from './sections/DriveModePrivacy';
import { PricingSection } from './sections/PricingSection';
import { FinalKeynote } from './sections/FinalKeynote';
import { Footer } from './sections/Footer';
import { PilotRequestModal } from './sections/PilotRequestModal';

const VALID_SECTIONS = new Set(LANDING_SECTIONS.map((s) => s.id));

function readSectionFromHash() {
  if (typeof window === 'undefined') return '';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!raw || raw === 'plataforma') return '';
  return VALID_SECTIONS.has(raw) ? raw : '';
}

/**
 * Orquestador principal con Lenis acoplado directamente al ticker de GSAP ScrollTrigger.
 */
export function OmegaLandingPage({ onEnterApp }) {
  const grainUri =
    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

  const [activeSection, setActiveSection] = useState(readSectionFromHash);
  const [selectedSpace, setSelectedSpace] = useState(null);
  const [pricingProfile, setPricingProfile] = useState('GENERAL');
  const [pilotModalOpen, setPilotModalOpen] = useState(false);
  const [lenisInstance, setLenisInstance] = useState(null);

  const reducedMotion = useReducedMotion();
  const lenisRef = useRef(null);

  const scrollToTarget = useCallback((target, options = {}) => {
    if (typeof window === 'undefined') return;
    if (lenisRef.current && !options.immediate) {
      lenisRef.current.scrollTo(target, {
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 4),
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
      if (!VALID_SECTIONS.has(sectionId)) return;
      setActiveSection(sectionId);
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

  // Motor único de scroll suave con Lenis (autoRaf nativo, cero GSAP)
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
    if (selectedSpace || pilotModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedSpace, pilotModalOpen]);

  // Seguimiento de capítulo activo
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
          setActiveSection(visible.target.id === 'plataforma' ? '' : visible.target.id);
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

  function navigateToApp(intent = 'login') {
    if (typeof onEnterApp === 'function') {
      onEnterApp(intent);
      return;
    }
    if (typeof window !== 'undefined') {
      const base = OMEGA_APP_URL.replace(/\/+$/, '');
      window.open(intent === 'register' ? `${base}/?auth=register` : base, '_self');
    }
  }

  function handleSelectPlanForSpace(spaceId) {
    setPricingProfile(spaceId);
    setSelectedSpace(null);
    scrollToSection('planes');
  }

  return (
    <div className="min-h-screen w-full bg-[#05070B] text-[#F8FAFC] antialiased flex flex-col overflow-x-clip">
      {/* Grano óptico SVG estático ligero */}
      <div
        aria-hidden="true"
        className="opacity-[0.02] pointer-events-none fixed inset-0 z-50"
        style={{ backgroundImage: grainUri, backgroundSize: '180px 180px' }}
      />

      <Navbar
        activeSection={activeSection}
        onNavigateSection={(id) => scrollToSection(id)}
        onLogin={() => navigateToApp('login')}
        onStartFree={() => navigateToApp('register')}
      />

      <main className="flex-1">
        <HeroKeynote
          onStartFree={() => navigateToApp('register')}
          onViewPlans={() => scrollToSection('planes')}
        />

        <AnalyzeMarquee />

        <DeclarationReveal />

        <ProductStageSection
          lenis={lenisInstance}
          onScrollToTarget={(target) => scrollToTarget(target, { offset: -104 })}
          onOpenSpaceById={(spaceId) => {
            const matched = EDITORIAL_SPACES.find((item) => item.id === spaceId);
            if (matched) setSelectedSpace(matched);
          }}
        />

        <CapabilitiesBento
          lenis={lenisInstance}
          onViewSample={() => {
            const legal = EDITORIAL_SPACES.find((item) => item.id === 'LEGAL');
            if (legal) setSelectedSpace(legal);
          }}
        />

        <NumbersBand />

        <DriveModePrivacy />

        <PricingSection
          pricingProfile={pricingProfile}
          onChangeProfile={setPricingProfile}
          onStartApp={navigateToApp}
          onRequestPilot={() => setPilotModalOpen(true)}
        />

        <FinalKeynote
          onStartFree={() => navigateToApp('register')}
          onRequestPilot={() => setPilotModalOpen(true)}
        />
      </main>

      <Footer onOpenLegalApp={navigateToApp} />

      <SpaceModal
        space={selectedSpace}
        onClose={() => setSelectedSpace(null)}
        onSelectPlanForSpace={handleSelectPlanForSpace}
      />

      <PilotRequestModal
        open={pilotModalOpen}
        onClose={() => setPilotModalOpen(false)}
        onEnterApp={(intent) => {
          setPilotModalOpen(false);
          navigateToApp(intent);
        }}
      />
    </div>
  );
}
