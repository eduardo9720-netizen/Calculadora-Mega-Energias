# Sitio de Mega Energías

Sitio en Next.js, español e inglés. Vive en la carpeta `sitio/` de este repo y se despliega como su propio proyecto en Vercel, aparte de la calculadora.

## Idioma

`/` manda al visitante a `/es` o `/en` según la elección guardada (cookie `mega_lang`) y si no hay, según el idioma del navegador. Solo se muestra un idioma a la vez. El botón ES/EN guarda la elección. Los textos están en `lib/content.ts`.

## Vercel (una sola vez)

1. Proyecto nuevo desde este repo, Root Directory `sitio`.
2. Variable `HUBSPOT_TOKEN` (la misma de la calculadora). GA4 y el píxel ya vienen por defecto en `components/Analytics.tsx`.
3. Cada PR genera su vista previa.

## Pendiente antes de publicar

- Dato de kWh generados: `KWH_GENERATED` en `lib/content.ts` (mientras sea `null` no se muestra).
- Fotos reales de instalaciones en la sección Proyectos.
- Reseñas reales de Google.
- Cambio de dominio: solo A de la raíz y CNAME de `www`. No se tocan MX ni TXT (correo en Google Workspace).
