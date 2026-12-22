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

## Cómo está armado (diciembre 2026)

La página es el mapa: el visitante elige Baja California Sur o Interior del país, luego su tipo de proyecto, y cambian los textos, la animación, las fotos y el WhatsApp (BCS +1 435 714 0712, Interior: Torreón 871 457 6162).

- `public/experience.js` y `public/experience.css`: la experiencia interactiva. Se generan con `tools/generador/build4.py` (`SITE=1 python3 build4.py`), que escribe en `site-out/`. Copiar a `public/` y a `lib/site/`.
- `lib/site/*.html`: estructura y secciones que el servidor entrega ya escritas (equipos, quiénes somos, preguntas frecuentes, blog, financiamiento), para que Google y los buscadores con IA las lean sin ejecutar JavaScript.
- `lib/meta.ts`: título, descripción, datos estructurados (negocio local y preguntas frecuentes).
- `components/Analytics.tsx`: GA4 y píxel de Meta solo cargan si el visitante acepta cookies. Los UTM se guardan siempre.
- `app/api/contacto`: el formulario corto crea el contacto en HubSpot (origen `sitio_web`).

## Pendiente de Eduardo

- Aviso de privacidad: es borrador, falta razón social y revisión legal.
- Reseñas: hoy dos de Facebook; avisar a quienes las escribieron antes de publicar.
- Financiamiento MEGA: condiciones reales.
- Dirección definitiva de San José del Cabo y Torreón; confirmar cuál teléfono de Torreón tiene WhatsApp.
- Artículos del blog: ya escritos en un Claude Doc, falta publicarlos como páginas.

## Despliegue

Vercel (proyecto sitio-mega-energias, Root Directory `sitio`) publica solo al hacer merge a `main`. Cada PR genera una vista previa.
