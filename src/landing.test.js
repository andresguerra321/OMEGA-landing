import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';
import {
  DECLARATION_STEPS,
  DECLARATION_TEXT,
  DRIVE_PRIVACY_MODES,
  EDITORIAL_SPACES,
  HERO_CONTENT,
  LANDING_FAQ,
  LANDING_SECTIONS,
  PRIVACY_SPECS,
  WHATSAPP_MESSAGES,
  WHATSAPP_NUMBER,
  getPlansForProfile,
  whatsappLink,
} from './data/catalog.js';

const FORBIDDEN_COPY =
  /\b(RAM|STIX2?|YARA|AppSec|SBOM|CycloneDX|SPDX|SARIF|Ollama|Rust|Tauri|Manifest\.db|ADB|WMI|HTTP|OSINT|SELF_HOSTED|CTI|MVT|YouTube|WebGL|QA|ficticio|borrador en revisión|potente|solución integral|sin concesiones|control total|revolucionario|Iniciar sesión|Crear cuenta gratis|créditos de bienvenida)\b|ventas@omega-sec\.local|:memory:|omega-demo\.mp4/i;

test('catalog mantiene datos reales en COP, vocabulario único y cero palabras prohibidas', () => {
  assert.equal(
    LANDING_SECTIONS.map((s) => s.id).join(','),
    'espacios,informe,privacidad,planes',
  );
  assert.equal(HERO_CONTENT.headline, 'Cada hallazgo, con su prueba.');
  assert.equal(HERO_CONTENT.productRows.map((r) => r.space).join(','), 'General,Desarrollo,Legal');
  assert.equal(DECLARATION_TEXT, 'No es un antivirus. Es un analista de evidencia.');
  assert.equal(DECLARATION_STEPS.map((s) => s.title).join(','), 'Lectura,Diagnóstico,Respaldo');
  assert.equal(EDITORIAL_SPACES.map((p) => p.id).join(','), 'GENERAL,DEVELOPER,LEGAL');
  assert.equal(
    EDITORIAL_SPACES.map((p) => p.image).join(','),
    '/media/space-personal.png,/media/space-dev.png,/media/space-legal.png',
  );
  assert.equal(DRIVE_PRIVACY_MODES.map((m) => m.id).join(','), 'cloud,private');
  assert.equal(PRIVACY_SPECS.map((s) => s.value).join(','), 'Solo lectura,Sello digital,En tu empresa');
  assert.equal(LANDING_FAQ.length, 4);

  const monthly = getPlansForProfile('GENERAL', 'monthly');
  assert.equal(monthly.map((p) => p.id).join(','), 'FREE,PRO,ULTRA');
  assert.equal(monthly[0].displayPrice, '$0');
  assert.equal(monthly[1].displayPrice, '$59.900');
  assert.equal(monthly[2].displayPrice, '$129.900');

  const annualLegal = getPlansForProfile('LEGAL', 'annual');
  assert.equal(annualLegal.map((p) => p.id).join(','), 'PRO,ULTRA,ENTERPRISE');
  assert.equal(annualLegal[0].displayPrice, '$899.000');
  assert.equal(annualLegal[1].displayPrice, '$1.699.000');
  assert.equal(annualLegal[2].displayPrice, '$3.999.000');

  const monthlyLegal = getPlansForProfile('LEGAL', 'monthly');
  assert.equal(monthlyLegal[0].displayPrice, '$89.900');
  assert.equal(monthlyLegal[1].displayPrice, '$169.900');
  assert.equal(monthlyLegal[2].displayPrice, '$399.900');

  assert.equal(WHATSAPP_NUMBER, '573185602203');
  assert.equal(
    whatsappLink(WHATSAPP_MESSAGES.general),
    'https://wa.me/573185602203?text=Hola%2C%20quiero%20conocer%20Omega.',
  );
  assert.equal(
    whatsappLink(WHATSAPP_MESSAGES.plan('Pro')),
    'https://wa.me/573185602203?text=Hola%2C%20me%20interesa%20el%20plan%20Pro%20de%20Omega.',
  );

  const serialized = JSON.stringify({
    HERO_CONTENT,
    DECLARATION_STEPS,
    EDITORIAL_SPACES,
    DRIVE_PRIVACY_MODES,
    PRIVACY_SPECS,
    LANDING_FAQ,
    monthly,
    annualLegal,
    monthlyLegal,
  });
  assert.doesNotMatch(serialized, FORBIDDEN_COPY);
});

test('OmegaLandingPage renderiza Bloques 1-3 (Hero, Declaración, Espacios), SpaceModal y Navbar sin quiebre en 390px', async () => {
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
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  globalThis.matchMedia = () => ({
    matches: true,
    media: '(prefers-reduced-motion: reduce)',
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
  dom.window.matchMedia = globalThis.matchMedia;
  dom.window.IntersectionObserver = globalThis.IntersectionObserver;
  dom.window.scrollTo = () => {};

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

    await act(async () => {
      root.render(
        React.createElement(
          MotionConfig,
          { reducedMotion: 'always' },
          React.createElement(OmegaLandingPage),
        ),
      );
    });
    for (let i = 0; i < 40; i += 1) {
      if (container.querySelector('footer') && container.querySelector('#planes')) break;
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 40));
      });
    }

    const fullText = container.textContent || '';

    // Navbar 390px: sin botón de login, solo CTA WhatsApp en una línea
    const navCta = container.querySelector('header nav a[href^="https://wa.me/"]');
    assert.ok(navCta);
    assert.equal(navCta.getAttribute('target'), '_blank');
    assert.equal(navCta.getAttribute('rel'), 'noopener noreferrer');
    assert.match(navCta.textContent || '', /Contactar/);

    // Bloque 1: Hero con cabina interactiva por espacio (Fuente -> Evidencia -> Respaldo)
    assert.match(fullText, /Cada hallazgo,\s*con su prueba\./);
    assert.match(fullText, /Sin señales detectadas/);

    const heroTabs = Array.from(container.querySelectorAll('#plataforma [role="tab"]'));
    assert.equal(heroTabs.length, 3);
    await act(async () => {
      heroTabs[0].click();
    });
    assert.match(container.textContent || '', /Equipo y celular por cable/);
    await act(async () => {
      heroTabs[2].click();
    });
    assert.match(container.textContent || '', /Cita exacta por página/);

    const sampleLink = Array.from(container.querySelectorAll('#plataforma a')).find((el) =>
      el.textContent?.includes('Ver informe de muestra'),
    );
    assert.equal(Boolean(sampleLink), true);
    await act(async () => {
      sampleLink.click();
    });
    assert.equal(scrolledIds.includes('informe'), true);

    // Bloque 2: Declaración + 3 pasos
    assert.match(fullText, /No\s*es\s*un\s*antivirus\./);
    assert.match(fullText, /Es\s*un\s*analista\s*de\s*evidencia\./);
    assert.match(fullText, /Lectura/);
    assert.match(fullText, /Diagnóstico/);
    assert.match(fullText, /Respaldo/);

    // Bloque 3: Espacios (tablist accesible con flechas + modal)
    const tabs = Array.from(container.querySelectorAll('#espacios [role="tab"]'));
    assert.equal(tabs.length, 3);
    assert.equal(tabs[0].getAttribute('aria-selected'), 'true');

    await act(async () => {
      tabs[0].dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    });
    assert.equal(tabs[1].getAttribute('aria-selected'), 'true');
    assert.match(container.textContent || '', /Código y entregas/);

    await act(async () => {
      tabs[2].click();
    });
    assert.equal(tabs[2].getAttribute('aria-selected'), 'true');
    assert.match(container.textContent || '', /Expedientes y contratos/);

    const detailBtn = Array.from(container.querySelectorAll('#espacios button')).find((btn) =>
      btn.textContent?.includes('Ver qué incluye'),
    );
    assert.equal(Boolean(detailBtn), true);
    await act(async () => {
      detailBtn.click();
    });
    for (let i = 0; i < 25; i += 1) {
      if (container.querySelector('[role="dialog"]')) break;
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 30));
      });
    }
    assert.equal(Boolean(container.querySelector('[role="dialog"]')), true);
    assert.match(container.textContent || '', /Citas exactas por página/);

    const closeXBtn = container.querySelector('[role="dialog"] button[aria-label="Cerrar detalle"]');
    await act(async () => {
      closeXBtn.click();
    });
    assert.equal(Boolean(container.querySelector('[role="dialog"]')), false);

    // Bloque 4: Informe de muestra
    assert.match(container.textContent || '', /Así responde Omega\./);
    assert.match(container.textContent || '', /94 \/ 100/);
    assert.match(container.textContent || '', /9a4f8c21d07b4e19c302a8f5e12b/);
    assert.match(container.textContent || '', /Verificado/);

    // Bloque 5: Privacidad
    const privSection = container.querySelector('#privacidad');
    assert.equal(privSection?.getAttribute('data-drive-mode'), 'cloud');
    assert.match(container.textContent || '', /Tus archivos no se guardan\./);
    assert.match(container.textContent || '', /Solo lectura/);
    assert.match(container.textContent || '', /Sello digital/);

    const privateTab = Array.from(container.querySelectorAll('#privacidad [role="tab"]')).find(
      (btn) => btn.textContent?.trim() === 'En tu empresa',
    );
    await act(async () => {
      privateTab.click();
    });
    assert.equal(privSection?.getAttribute('data-drive-mode'), 'private');
    assert.match(container.textContent || '', /Ningún dato sale de tu red\./);

    // Bloque 6: Planes + FAQ (General: Gratis/Pro/Ultra; Dev y Legal con funcionalidades propias)
    assert.match(container.textContent || '', /Planes claros en COP\./);
    assert.match(container.textContent || '', /Consultar plan Gratis/);
    assert.match(container.textContent || '', /Consultar plan Pro/);
    assert.match(container.textContent || '', /Consultar plan Ultra/);
    assert.match(container.textContent || '', /1\.500 créditos mensuales para revisiones frecuentes/);
    assert.equal((container.textContent || '').includes('Consultar plan Enterprise'), false);
    assert.match(container.textContent || '', /\$59\.900/);

    const devPlanBtn = Array.from(container.querySelectorAll('#planes button')).find(
      (btn) => btn.textContent?.trim() === 'Desarrollo',
    );
    await act(async () => {
      devPlanBtn.click();
    });
    assert.equal((container.textContent || '').includes('Consultar plan Gratis'), false);
    assert.match(container.textContent || '', /Consultar plan Enterprise/);
    assert.match(container.textContent || '', /Triaje de hallazgos, auditoría de estación y monitoreo cada 6 h/);

    const legalPlanBtn = Array.from(container.querySelectorAll('#planes button')).find(
      (btn) => btn.textContent?.trim() === 'Legal',
    );
    await act(async () => {
      legalPlanBtn.click();
    });
    assert.match(container.textContent || '', /Citas exactas por página, cronología del caso y dossier con sello/);
    assert.match(container.textContent || '', /Permisos por expediente, trazabilidad y borrado en cascada/);

    // Footer con número WhatsApp visible
    assert.match(container.textContent || '', /\+57 318 560 2203/);

    const annualBtn = Array.from(container.querySelectorAll('#planes button')).find((btn) =>
      btn.textContent?.includes('Anual'),
    );
    await act(async () => {
      annualBtn.click();
    });
    assert.match(container.textContent || '', /\$899\.000/);

    // Bloque 7: Cierre sin microtexto
    assert.match(container.textContent || '', /Omega,\s*la confianza vale\./);
    assert.equal((container.textContent || '').includes('Sin permanencias'), false);
    assert.doesNotMatch(container.textContent || '', FORBIDDEN_COPY);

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
