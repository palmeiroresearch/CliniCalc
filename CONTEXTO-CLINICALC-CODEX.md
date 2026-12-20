# CliniCalc · Traspaso a Codex en la nube

Estado verificado el **20 de diciembre de 2026**. Ahmed mantiene CliniCalc, una PWA médica en HTML, CSS y JavaScript con **70 calculadoras, escalas y protocolos**, modo offline y una app Android empaquetada con Capacitor. El objetivo es completar la auditoría clínica módulo por módulo y preparar la publicación en Google Play en 2027.

## Repositorio y producción

- **Repositorio** `palmeiroresearch/CliniCalc`, rama `main`. Cloudflare Pages despliega la web desde GitHub. [Repositorio](https://github.com/palmeiroresearch/CliniCalc) · [CliniCalc en producción](https://clinicalc.palmeiromed.com/)
- **Web 2.0.3 desplegada** desde el commit `9b2f75a2034334ec1c496e7ddba023202e78daf9`, confirmado en Cloudflare Pages. Incluye **Añadir a Inicio** desde la ficha y los cambios clínicos de los módulos 1, 18, 29 y 30. En Edge se comprobó que actualizar conserva la selección de Inicio y que la versión abre offline. [Commit de producción](https://github.com/palmeiroresearch/CliniCalc/commit/9b2f75a2034334ec1c496e7ddba023202e78daf9) · [Changelog](https://github.com/palmeiroresearch/CliniCalc/blob/main/CHANGELOG.md)
- **Código web** en `index.html`, `css/`, `js/`, `manifest.json`, `sw.js` y `_headers`. `js/config.js` contiene `APP_VERSION` y el catálogo. `sw.js` contiene `CACHE_NAME` y la lista de archivos para el uso offline. `js/app.js`, `js/forms.js` y `js/forms2.js` contienen formularios y navegación. `js/calculators.js` concentra buena parte de los cálculos. Antibioterapia, Vasoactivos IV y Laboratorio tienen carpetas propias.
- **Workspace local de Windows** `F:\Proyectos\CliniCalc`. Contiene el proyecto Android `mobile/`, una copia web `subir/` y el script `mobile/scripts/build-ota-bundle.ps1`. Esas rutas y `AGENTS.md` no están en `main`. El proyecto Android usa `../subir` como `webDir`. Codex en la nube puede trabajar con el código web de la raíz del clon. Para recompilar la APK necesita también el proyecto nativo de la copia local.

## Pendiente inmediato · OTA de Android

La APK instalada por Ahmed no recibió la actualización web 2.0.3. `main` seguía anunciando **OTA 2.0.1** en la última consulta a GitHub. Los intentos anteriores de publicación agotaron el tiempo de espera. Se comprobó el commit desplegado en Cloudflare Pages mediante su API. La consulta HTTP directa al dominio desde la IDE agotó el tiempo de resolución. La prueba en un teléfono sigue pendiente. [Manifiesto en `main`](https://github.com/palmeiroresearch/CliniCalc/blob/main/ota/manifest.json) · [Manifiesto servido a Android](https://clinicalc.palmeiromed.com/ota/manifest.json)

La copia de Windows ya tiene `ota/bundles/2.0.3.zip` y `ota/manifest.json`. El ZIP contiene **40 archivos**, con `index.html` en la raíz. Se comprobó que mide **582193 bytes** y que su SHA-256 coincide con el manifiesto, `aeb638ccc7e6761d34aa4d1aa38bdea9f30796c77eb10ae418621519d49269c6`. La versión, el tamaño y el hash describen ese ZIP concreto. Al regenerar un ZIP, calcula el tamaño y el hash del archivo nuevo y escríbelos en su propio manifiesto.

Para retomar el trabajo autorizado de publicación de OTA:

1. Verifica el `HEAD` de `main`, el último despliegue de Cloudflare y la versión del manifiesto servido. Usa el ZIP local si está adjunto. Si solo tienes el clon web, puedes reconstruir el paquete desde los archivos web de la revisión 2.0.3 y aplicar los dos ajustes pendientes que se indican abajo.
2. Empaqueta con `index.html`, `manifest.json`, `sw.js`, `_headers`, `icon-192.png` e `icon-512.png` en la raíz del ZIP, los CSS de `css/` y los JS de `js/` conservando sus subcarpetas. Comprueba que todos los recursos referenciados están presentes. Deja fuera del ZIP y del `webDir` la carpeta `ota/`, que se sirve en la raíz del sitio. [Entrada web](https://github.com/palmeiroresearch/CliniCalc/blob/9b2f75a2034334ec1c496e7ddba023202e78daf9/index.html) · [Service worker](https://github.com/palmeiroresearch/CliniCalc/blob/9b2f75a2034334ec1c496e7ddba023202e78daf9/sw.js)
3. Alinea con el paquete los dos cambios que estaban solo en la copia local. En `js/ota-updater.js`, declara `let runningVersion = activeVersion` antes del `try` de `checkNow()` y asigna dentro del `try` la versión devuelta por Capgo. Así el `catch` puede devolver el error original cuando falla la consulta. En `_headers`, añade `Access-Control-Allow-Origin: *` a la regla específica de `/ota/manifest.json` y conserva su política de revalidación. [Actualizador en GitHub](https://github.com/palmeiroresearch/CliniCalc/blob/main/js/ota-updater.js) · [Cabeceras en GitHub](https://github.com/palmeiroresearch/CliniCalc/blob/main/_headers)
4. Publica juntos el ZIP, `ota/manifest.json`, `_headers` y `js/ota-updater.js`. El manifiesto incluye `version`, `url`, `sha256`, `sizeBytes` y `publishedAt`. La URL esperada es `https://clinicalc.palmeiromed.com/ota/bundles/2.0.3.zip`. Tras el despliegue, comprueba el manifiesto servido, la cabecera CORS y que el tamaño y el SHA-256 del ZIP descargado coinciden.
5. Prueba primero en la APK instalada. Desde **Ajustes → Buscar actualización**, comprueba que descarga el paquete y que al reabrir la app se aplica 2.0.3. Comprueba la apertura offline. Si falla, registra la versión de partida y el error del actualizador. Los cambios en HTML, CSS y JS se distribuyen por OTA. La recompilación de una APK se evalúa si hace falta un cambio nativo o si la APK instalada tiene un fallo que le impide aplicar la OTA.

## Estado de la auditoría clínica

| ID | Módulo | Estado |
| --- | --- | --- |
| 1 | Filtrado glomerular | Revisado. Incluye fórmulas, unidades, validación de entradas, categorías KDIGO y perlas clínicas. La corrección por técnica de creatinina sigue pendiente de identificar el ensayo y el protocolo validado del laboratorio. |
| 18 | Escala de Glasgow | Revisada. Incluye cómo explorar cada componente, cómo registrar los no evaluables y cómo contextualizar la valoración de la vía aérea. |
| 29 | Vasoactivos IV | Revisión parcial. Se verificaron cálculos, conversiones, unidades y validaciones en 25 casos de prueba. Queda cotejar rangos, presentaciones y concentraciones por fármaco e indicación con protocolos hospitalarios. |
| 30 | Guía de antibioterapia empírica | Pasada completada en **88 entidades y 194 escenarios**. Se conservaron las tarjetas de dosis. Quedan la validación clínica independiente y el cotejo con protocolos locales. |
| 2–17, 19–28 y 31–70 | Otros 66 módulos | Pendientes en esta ronda. **Siguiente por orden, n.º 2 · Aclaramiento de creatinina de 24 h.** Sepsis y Dengue siguen pendientes como módulos independientes. |

Para la n.º 2, localiza el formulario y la ruta activa desde `index.html`, `js/app.js` y `js/forms.js`. El cálculo vive en `Calculators.calculateClearance24h()` en `js/calculators.js`. Contrasta la fórmula, las unidades de creatinina en suero y orina, el volumen y el tiempo de recolección, y las condiciones de interpretación con fuentes primarias. Verifica los resultados con casos documentados. [Catálogo](https://github.com/palmeiroresearch/CliniCalc/blob/main/js/config.js) · [Registro de revisión antibiótica](https://github.com/palmeiroresearch/CliniCalc/blob/main/js/antibioticos/REVISION-CLINICA.md)

## Reglas de trabajo acordadas con Ahmed

- Contrasta fórmulas, unidades, rangos, umbrales, dosis y recomendaciones clínicas con guías vigentes o fuentes primarias autorizadas. Para métodos de medición, usa también el protocolo validado del laboratorio o la ficha técnica del ensayo específico. Resuelve discrepancias entre fuentes antes de incorporar una regla al código.
- Registra junto a la lógica clínica la fuente, su versión o fecha, la población y las condiciones de aplicación. Comprueba los cálculos con casos documentados, incluidas las conversiones y los puntos de corte afectados. Usa validaciones y perlas clínicas contextualizadas cuando ayuden a interpretar la calculadora.
- En antibioterapia, conserva las **tarjetas de dosis** junto a las rutas de decisión. Si cambia una pauta, muestra dosis o rango, vía, intervalo, duración cuando esté definida, contexto y ajustes relevantes.
- Separa lógica, formulario y referencias por módulo cuando mejore la auditabilidad. Si cambia la estructura de archivos, verifica la integración web, el funcionamiento offline y el empaquetado Android. Informa qué pudiste probar y qué depende de la copia nativa o de un teléfono.
