# AGENTS.md — Reglas Permanentes del Proyecto `web-liceo-mr`

Guía fija de arquitectura, diseño y contenido para todas las sesiones futuras del sitio web institucional del **Liceo Bicentenario Polivalente Manuel Rodríguez (Tiltil, Chile)**.

## 1. Stack Técnico y Principios
- **Stack:** React + Vite + Tailwind CSS v4 (`@tailwindcss/vite`) + `lucide-react`.
- **Modelo de despliegue:** Sitio 100% estático de costo \$0 (sin backend, sin bases de datos, sin servicios pagos).
- **Enfoque de diseño:** Mobile-first real, minimalista, limpio y fácil de escanear para apoderados, estudiantes y docentes desde el celular.
- **Accesibilidad:** HTML semántico, alto contraste, botones cómodos al tacto y foco visible.

## 2. Paleta Institucional
Definida en `@theme` dentro de `src/index.css`:
- **Azul marino:** `#071529`, `#0B1F3A`, `#132F54` (y escala `navy-950` / `navy-900` / `navy-800` / `navy-700`).
- **Dorado:** `#D4A017`, `#EAB308` (`gold-500`, `gold-400`, `gold-100`).
- **Rojo carmesí:** `#B91C1C` (`crimson-700`, `crimson-600`, `crimson-50`).
- **Superficies claras:** blanco (`#FFFFFF`) y grises neutros suaves (`slate-50`).

## 3. Fuente Única de Verdad
- Todo el contenido editable (identidad, oferta educativa, especialidades TP, documentos oficiales, correos, horarios, WhatsApp, redes sociales y rutas de activos) debe mantenerse centralizado en `src/data/liceo.js`.
- No hardcodear datos institucionales dentro de los componentes JSX.

## 4. Política Estricta de Imágenes y Activos
- **Prohibido** usar imágenes generadas con IA o fotos de stock externas (nada de Unsplash, Pexels ni URLs externas de imágenes).
- Usar únicamente activos reales entregados por el establecimiento y guardados en `public/` (por ejemplo: `public/escudo.png`, `public/docs/rice-2026.pdf`, y futura fotografía oficial de fachada).
- Optimizar cualquier activo pesado antes de subirlo a `public/` (por ejemplo, mantener el escudo liviano y nítido).

## 5. Política de Contenido
- **No inventar** cifras, testimonios, noticias ni texto de relleno.
- **No agregar** secciones de "Vida Estudiantil", "Noticias" ni "Avisos" hasta que el usuario entregue contenido oficial verificado.
- Mantener la página concisa, evitando duplicar datos entre secciones.

## 6. Verificación Obligatoria
- Al finalizar cualquier cambio, ejecutar siempre `npm run build` (y `npm run lint` cuando corresponda) para confirmar que la compilación finaliza sin errores.
