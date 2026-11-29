import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';
import {
  DRIVE_PRIVACY_MODES,
  EDITORIAL_SPACES,
  HERO_CONTENT,
  HERO_SPECS,
  LANDING_FAQ,
  LANDING_SECTIONS,
  MANIFESTO_LINES,
  PRIVACY_SPECS,
  PRODUCT_OVERVIEW,
  getPlansForProfile,
} from './data/catalog.js';

const FORBIDDEN_CATALOG_JARGON =
  /\b(RAM|STIX2?|YARA|AppSec|SBOM|CycloneDX|SPDX|SARIF|Ollama|Rust|Tauri|Manifest\.db|ADB|WMI|HTTP|OSINT|SHA-256|SELF_HOSTED|CTI|MVT|YouTube|WebGL|QA|ficticio|borrador en revisión|control total|solución integral|revolucionario)\b|ventas@omega-sec\.local|:memory:|omega-demo\.mp4/i;

const FORBIDDEN_DOM_JARGON =
  /\b(STIX2?|YARA|AppSec|SBOM|CycloneDX|SPDX|SARIF|Ollama|Rust|Tauri|Manifest\.db|ADB|WMI|HTTP|OSINT|SELF_HOSTED|CTI|MVT|YouTube|WebGL|QA|ficticio|borrador en revisión|control total|solución integral|revolucionario)\b|ventas@omega-sec\.local|:memory:|omega-demo\.mp4/i;

test('catalog mantiene datos reales en COP, descripción ejecutiva de producto y cero jerga técnica', () => {
  assert.equal(
    LANDING_SECTIONS.map((s) => s.id).join(','),
    'plataforma,perfiles,privacidad,planes',
  );
  assert.equal(HERO_CONTENT.headline, 'Cada hallazgo, con su prueba.');
  assert.equal(HERO_SPECS.map((s) => s.value).join(','), '0 B,3,100%');
  assert.equal(PRODUCT_OVERVIEW.pillars.length, 4);
  assert.equal(MANIFESTO_LINES.length, 3);
  assert.equal(EDITORIAL_SPACES.map((p) => p.id).join(','), 'GENERAL,DEVELOPER,LEGAL');
  assert.equal(
    EDITORIAL_SPACES.map((p) => p.image).join(','),
    '/media/space-personal.jpg,/media/space-dev.jpg,/media/space-legal.jpg',
  );
  assert.equal(DRIVE_PRIVACY_MODES.map((m) => m.id).join(','), 'cloud,private');
  assert.equal(PRIVACY_SPECS.map((s) => s.value).join(','), '0 bytes,Sello digital,24/7');
  assert.equal(LANDING_FAQ.length, 4);

  const monthly = getPlansForProfile('GENERAL', 'monthly');
  assert.equal(monthly[0].displayPrice, '$0');
  assert.equal(monthly[1].displayPrice, '$59.900');
  assert.equal(monthly[2].displayPrice, '$299.900');

  const annual = getPlansForProfile('LEGAL', 'annual');
  assert.equal(annual[1].displayPrice, '$599.000');
  assert.equal(annual[2].displayPrice, '$2.999.000');

  const serialized = JSON.stringify({
    HERO_SPECS,
    PRODUCT_OVERVIEW,
    MANIFESTO_LINES,
    EDITORIAL_SPACES,
    DRIVE_PRIVACY_MODES,
    PRIVACY_SPECS,
    LANDING_FAQ,
    monthly,
    annual,
  });
  assert.doesNotMatch(serialized, FORBIDDEN_CATALOG_JARGON);
});

test('OmegaLandingPage renderiza Hero con Ver más, ProductOverview Anti-Slop, SpaceModal visual y Privacidad', async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: 'http://127.0.0.1:4175/',
  });
  const saved = {
    window: globalThis.window,
    document: globalThis.document,
    Element: globalThis.Element,
    Node: globalThis.Node,
    HTMLElement: globalThis.HTMLElement,
    SVGElement: globalThis.SVGElement,
    KeyboardEvent: globalThis.KeyboardEvent,
    IntersectionObserver: globalThis.IntersectionObserver,
    ResizeObserver: globalThis.ResizeObserver,
    matchMedia: globalThis.matchMedia,
    IS_REACT_ACT_ENVIRONMENT: globalThis.IS_REACT_ACT_ENVIRONMENT,
  };

  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  globalThis.Element = dom.window.Element;
  globalThis.Node = dom.window.Node;
  globalThis.HTMLElement = dom.window.HTMLElement;
  globalThis.SVGElement = dom.window.SVGElement;
  globalThis.KeyboardEvent = dom.window.KeyboardEvent;
  globalThis.IntersectionObserver = class {
    observe() { }
    unobserve() { }
    disconnect() { }
  };
  globalThis.ResizeObserver = class {
    observe() { }
    unobserve() { }
    disconnect() { }
  };
  globalThis.matchMedia = () => ({
    matches: true,
    media: '(prefers-reduced-motion: reduce)',
    addEventListener() { },
    removeEventListener() { },
    addListener() { },
    removeListener() { },
  });
  dom.window.matchMedia = globalThis.matchMedia;
  dom.window.IntersectionObserver = globalThis.IntersectionObserver;
  dom.window.scrollTo = () => { };

  const scrolledIds = [];
  dom.window.HTMLElement.prototype.scrollIntoView = function () {
    if (this.id) scrolledIds.push(this.id);
  };

  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const React = await import('react');
    const { act } = React;
    const { createRoot } = await import('react-dom/client');
    const { MotionConfig } = await import('framer-motion');
    const { OmegaLandingPage } = await vite.ssrLoadModule('/src/components/OmegaLandingPage.jsx');

    const container = dom.window.document.getElementById('root');
    const root = createRoot(container);
    const intents = [];

    await act(async () => {
      root.render(
        React.createElement(
          MotionConfig,
          { reducedMotion: 'always' },
          React.createElement(OmegaLandingPage, {
            onEnterApp: (intent) => intents.push(intent),
          }),
        ),
      );
    });

    const fullText = container.textContent || '';

    // 1. HeroKeynote limpio con Orbe fluido Ω, sin recuadro de roles y navbar sin ítem activo en scrollY=0
    assert.match(fullText, /Cada\s*hallazgo, con\s*su prueba\./);
    assert.equal(fullText.includes('Cabina de Evidencia'), false);
    assert.ok(container.querySelector('[aria-label="Eclipse OMEGA"]'));
    assert.equal(Boolean(container.querySelector('header nav a[aria-current="location"]')), false);
    const verPlanesLink = Array.from(container.querySelectorAll('#plataforma a')).find((el) =>
      el.textContent?.includes('Ver planes'),
    );
    assert.equal(Boolean(verPlanesLink), true);
    await act(async () => {
      verPlanesLink.click();
    });
    assert.equal(scrolledIds.includes('planes'), true);

    // 2. Fase 2: AnalyzeMarquee + DeclarationReveal
    assert.match(container.textContent || '', /Qué analiza/);
    assert.match(container.textContent || '', /Repositorios GitHub/);
    assert.match(container.textContent || '', /Expedientes PDF/);
    assert.match(container.textContent || '', /No\s*es\s*un\s*antivirus\./);
    assert.match(container.textContent || '', /Es\s*un\s*analista\s*de\s*evidencia\./);

    // 3. Fase 2: ProductStageSection (#perfiles) con Lenis h-[300vh] + rodillo 01 / 03 + paralaje dual + SpaceModal
    const stageImgs = Array.from(container.querySelectorAll('#perfiles img')).map((el) =>
      el.getAttribute('src'),
    );
    assert.deepEqual(stageImgs, ['/media/space-personal.jpg']);
    assert.match(container.textContent || '', /Espacios/);
    assert.match(container.textContent || '', /\/ 03/);

    const legalStageTab = container.querySelector('#perfiles [role="tab"][aria-label="00.03 Expedientes y contratos"]');
    assert.equal(Boolean(legalStageTab), true);
    await act(async () => {
      legalStageTab.click();
    });
    assert.match(container.textContent || '', /Contrato de servicios/);
    assert.match(container.textContent || '', /Página 14/);

    const legalDetailBtn = Array.from(container.querySelectorAll('#perfiles button')).find((btn) =>
      btn.textContent?.includes('Ver qué incluye'),
    );
    assert.equal(Boolean(legalDetailBtn), true);
    await act(async () => {
      legalDetailBtn.click();
    });
    assert.equal(Boolean(container.querySelector('[role="dialog"]')), true);
    assert.equal(
      Boolean(container.querySelector('[role="dialog"] [data-modal-orb="LEGAL"] svg')),
      true,
    );
    assert.match(container.textContent || '', /Expedientes · Contratos · Lectura privada/);
    assert.match(container.textContent || '', /Citas exactas por página/);
    assert.match(container.textContent || '', /Entregable verificado/);
    assert.match(container.textContent || '', /PDF VERIFICADO · SELLO SHA-256/);
    assert.match(container.textContent || '', /Citas exactas por página · 0 retención/);
    const modalButtons = Array.from(container.querySelectorAll('[role="dialog"] button')).map((b) =>
      b.textContent?.trim(),
    );
    assert.equal(modalButtons.includes('Cerrar'), false);

    // Cerrar con botón X
    const closeXBtn = container.querySelector('[role="dialog"] button[aria-label="Cerrar detalle"]');
    assert.equal(Boolean(closeXBtn), true);
    await act(async () => {
      closeXBtn.click();
    });
    assert.equal(Boolean(container.querySelector('[role="dialog"]')), false);

    // Reabrir y cerrar con Escape
    await act(async () => {
      legalDetailBtn.click();
    });
    await act(async () => {
      dom.window.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'Escape' }));
    });
    assert.equal(Boolean(container.querySelector('[role="dialog"]')), false);

    // Clic fuera
    await act(async () => {
      legalDetailBtn.click();
    });
    const dialogBackdrop = container.querySelector('[role="dialog"]');
    assert.equal(Boolean(dialogBackdrop), true);
    await act(async () => {
      dialogBackdrop.click();
    });
    assert.equal(Boolean(container.querySelector('[role="dialog"]')), false);

    // Salto a Planes desde SpaceModal (Desarrollo)
    const devStageTab = container.querySelector('#perfiles [role="tab"][aria-label="00.02 Código y librerías"]');
    assert.equal(Boolean(devStageTab), true);
    await act(async () => {
      devStageTab.click();
    });
    const devDetailBtn = Array.from(container.querySelectorAll('#perfiles button')).find((btn) =>
      btn.textContent?.includes('Ver qué incluye'),
    );
    assert.equal(Boolean(devDetailBtn), true);
    await act(async () => {
      devDetailBtn.click();
    });
    const planLinkBtn = Array.from(container.querySelectorAll('[role="dialog"] button')).find(
      (btn) => btn.textContent?.includes('Ver plan para este espacio'),
    );
    assert.equal(Boolean(planLinkBtn), true);
    await act(async () => {
      planLinkBtn.click();
    });
    assert.equal(Boolean(container.querySelector('[role="dialog"]')), false);
    assert.match(container.textContent || '', /El espacio Desarrollo requiere plan Pro o Enterprise\./);

    // 4. Fase 3: CapabilitiesBento (Parallax 3 capas Lenis) + NumbersBand
    assert.match(container.textContent || '', /Evidencia\s*lista para decidir\./);
    assert.match(container.textContent || '', /PÁGINA 14/);
    assert.match(container.textContent || '', /Sin amenazas detectadas/);
    assert.match(container.textContent || '', /1 ajuste sugerido \(-2 pts\)/);
    assert.match(container.textContent || '', /SHA-256 · 9a4f\.\.\.e12b/);
    assert.match(container.textContent || '', /Autenticidad verificada/);
    assert.match(container.textContent || '', /Cero retención/);
    assert.match(container.textContent || '', /Verificable por terceros/);
    assert.match(container.textContent || '', /Espacios especializados/);
    assert.match(container.textContent || '', /Créditos por informe PDF/);
    assert.match(container.textContent || '', /Dispositivos en Enterprise/);

    // 5. DriveModePrivacy
    assert.match(container.textContent || '', /Privacidad sin concesiones\./);
    assert.match(container.textContent || '', /Operando en minutos\./);
    const privSection = container.querySelector('#privacidad');
    assert.equal(privSection?.getAttribute('data-drive-mode'), 'cloud');

    const privateTab = Array.from(container.querySelectorAll('#privacidad [role="tab"]')).find(
      (btn) => btn.textContent?.trim() === 'En tu empresa',
    );
    await act(async () => {
      privateTab.click();
    });
    assert.equal(privSection?.getAttribute('data-drive-mode'), 'private');
    assert.match(container.textContent || '', /Ningún dato sale de tu red\./);

    // 6. PricingSection, FinalKeynote y cero referencias prohibidas
    assert.match(container.textContent || '', /Planes simples\./);
    assert.match(container.textContent || '', /Omega,\s*la confianza vale\./);
    assert.match(container.textContent || '', /Sin permanencias\. Cancela cuando quieras\./);
    assert.equal(container.querySelectorAll('video').length, 0);
    assert.doesNotMatch(container.textContent || '', FORBIDDEN_DOM_JARGON);

    const loginBtn = Array.from(container.querySelectorAll('header nav button')).find(
      (btn) => btn.textContent?.trim() === 'Iniciar sesión',
    );
    await act(async () => {
      loginBtn.click();
    });
    assert.deepEqual(intents, ['login']);

    await act(async () => {
      root.unmount();
    });
  } finally {
    await vite.close();
    globalThis.window = saved.window;
    globalThis.document = saved.document;
    globalThis.Element = saved.Element;
    globalThis.Node = saved.Node;
    globalThis.HTMLElement = saved.HTMLElement;
    globalThis.SVGElement = saved.SVGElement;
    globalThis.KeyboardEvent = saved.KeyboardEvent;
    globalThis.IntersectionObserver = saved.IntersectionObserver;
    globalThis.ResizeObserver = saved.ResizeObserver;
    globalThis.matchMedia = saved.matchMedia;
    globalThis.IS_REACT_ACT_ENVIRONMENT = saved.IS_REACT_ACT_ENVIRONMENT;
    dom.window.close();
  }
});
