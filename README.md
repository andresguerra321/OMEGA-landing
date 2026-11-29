# OMEGA Landing

Landing comercial de Omega (React + Vite + Tailwind v4).

## Variables de entorno

Copia `.env.example` y define:

- `VITE_SITE_URL`: URL pública en producción con `https://` (obligatoria cuando `NODE_ENV=production`). En desarrollo local usa `http://localhost:4175`.
- `VITE_WHATSAPP_NUMBER`: número de WhatsApp sin `+` ni espacios (por defecto `573185602203`).

## Build en Cloudflare Pages

Comando de build recomendado en Cloudflare Pages:

```bash
NODE_ENV=production npm run build
```

Directorio de salida: `dist`.

## Prerender en CI

`npm run build` ejecuta `scripts/prerender.mjs` al final del build. Si el entorno de CI ya tiene Chromium o deseas prerender garantizado, instala el navegador de Playwright antes del build:

```bash
npx playwright install chromium
```

Si no hay navegador disponible y tampoco se puede instalar, `scripts/prerender.mjs` emite una advertencia y termina con código `0`, conservando `dist/index.html` funcional sin prerender.
