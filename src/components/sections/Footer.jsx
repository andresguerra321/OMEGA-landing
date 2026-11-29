import { OmegaBrandMark } from '../OmegaBrandMark';

/**
 * Pie de página corporativo minimalista de 4 columnas.
 */
export function Footer({ onOpenLegalApp }) {
  return (
    <footer className="border-t border-white/[0.07] px-6 py-14 bg-[#05070B]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <OmegaBrandMark />
          <p className="text-xs text-[#64748B] leading-relaxed max-w-xs">
            Analista de evidencia para dispositivos, código y expedientes legales. Omega, la confianza vale.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B] mb-3.5">
            Plataforma
          </p>
          <ul className="space-y-2.5 text-xs text-[#94A3B8]">
            <li>
              <a href="#plataforma" className="hover:text-[#F8FAFC] transition-colors">
                Inicio
              </a>
            </li>
            <li>
              <a href="#perfiles" className="hover:text-[#F8FAFC] transition-colors">
                Espacios de análisis
              </a>
            </li>
            <li>
              <a href="#privacidad" className="hover:text-[#F8FAFC] transition-colors">
                Privacidad
              </a>
            </li>
            <li>
              <a href="#planes" className="hover:text-[#F8FAFC] transition-colors">
                Planes en COP
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B] mb-3.5">
            Espacios
          </p>
          <ul className="space-y-2.5 text-xs text-[#94A3B8]">
            <li>
              <a href="#perfiles" className="hover:text-[#F8FAFC] transition-colors">
                General · Dispositivos y enlaces
              </a>
            </li>
            <li>
              <a href="#perfiles" className="hover:text-[#F8FAFC] transition-colors">
                Desarrollo · Código y entregas
              </a>
            </li>
            <li>
              <a href="#perfiles" className="hover:text-[#F8FAFC] transition-colors">
                Legal · Expedientes privados
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B] mb-3.5">
            Legal y acceso
          </p>
          <ul className="space-y-2.5 text-xs text-[#94A3B8]">
            <li>
              <button
                type="button"
                onClick={() => onOpenLegalApp('login')}
                className="hover:text-[#F8FAFC] transition-colors"
              >
                Iniciar sesión
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegalApp('login')}
                className="hover:text-[#F8FAFC] transition-colors"
              >
                Términos y condiciones
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegalApp('login')}
                className="hover:text-[#F8FAFC] transition-colors"
              >
                Privacidad y tratamiento de datos
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#64748B]">
        <span>© {new Date().getFullYear()} OMEGA · Seguridad y Evidencia Verificable</span>
        <span className="font-mono">omega, la confianza vale.</span>
      </div>
    </footer>
  );
}
