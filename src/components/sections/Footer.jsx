import { OmegaBrandMark } from '../OmegaBrandMark';
import {
  LANDING_SECTIONS,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
  whatsappLink,
} from '../../data/catalog';

/**
 * Pie de página sobrio de Omega Landing con enlace directo a WhatsApp.
 */
export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-6 py-8 sm:py-10 bg-[#05070B]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-3">
          <OmegaBrandMark />
          <p className="text-[14px] text-[#94A3B8] max-w-[44ch]">
            Analista de evidencia para dispositivos, código y expedientes.
          </p>
        </div>

        <nav aria-label="Pie de página" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {LANDING_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex items-center min-h-[44px] text-[14px] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              {section.label}
            </a>
          ))}
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${WHATSAPP_DISPLAY}, se abre en una pestaña nueva`}
            className="inline-flex items-center min-h-[44px] text-[14px] font-medium text-[#F8FAFC] hover:text-[#2F6FED] transition-colors"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </nav>
      </div>
    </footer>
  );
}
