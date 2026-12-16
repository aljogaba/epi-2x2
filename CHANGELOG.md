# Changelog

## 2026-12-03 — Licencia integrada en la aplicación
- Ventana de licencia común que lee LICENSE del propio sitio; enlace de reportes a la aplicación. Sin cambio de condiciones, créditos, cálculo ni versión funcional.

## 2026-12-03 — Coherencia de avisos públicos PA-04
- Aviso visible de licencia y, cuando corresponde, reporte HTML alineados con LICENSE y cita. Sin cambios de cálculos ni versión funcional.

## 2026-12-03 — Adecuación documental PA-04
- Expediente, arquitectura y guía ampliada; fórmulas y referencias de IC revisadas documentalmente. Sin cambio de cálculos, licencia, versión ni pruebas ejecutadas de la aplicación.

## 2026-12-03 — Adecuación documental de derechos
- LICENSE autoriza explícitamente el uso gratuito de la aplicación pública con reconocimiento/cita; conserva derechos sobre código original y respeta métodos y componentes de terceros.
- README documenta cita y ruta futura INDAUTOR/DOI, sin trámites ejecutados ni cambio de versión funcional.
- Sin modificaciones de fórmulas, datos, interfaz ni código ejecutable.

## v0.4.3
- Reacomodo del módulo 01: campos a la izquierda y tabla 2×2 a la derecha para ahorrar espacio vertical.
- Módulo 02 colocado debajo del módulo 01 para una lectura más limpia.
- Eliminación de scroll interno en el contenido principal y ampliación visual del bloque de fórmulas.
- Ajustes finos de tamaño de fuente, tarjetas y etiquetas para mejorar legibilidad.


Todos los cambios importantes de Epi 2×2 serán documentados en este archivo.

## [0.4.3-dev] - En desarrollo

### Seguridad
- Las etiquetas capturadas por el usuario se escapan antes de insertarse con `innerHTML` y en el reporte HTML.

### Corregido
- Rutas de iconos relativas (antes `/favicon.png` apuntaba a la raíz del dominio) y favicon optimizado.
- La captura ya no convierte en silencio valores vacíos, negativos o decimales en 0; se muestran avisos y "Limpiar" deja la tabla vacía.

### Agregado
- Metadatos SEO: canonical, Open Graph, Twitter Card, JSON-LD, `sitemap.xml` e imagen para compartir.
- Pruebas automáticas (`node --test`, carpeta `tests/`) y flujo de GitHub Actions; `.nojekyll`.

### Cambiado

- Mejora la notación científica de las fórmulas principales.
- Reduce ligeramente la escala tipográfica y dimensiones generales para visualizar más contenido en pantalla.
- Corrige el solapamiento de etiquetas en el forest plot, manteniendo etiquetas de estimación e IC 95 %.
- Conserva el footer homologado con SIPRO-Porcino.

## [0.3.0-dev]

### Agregado

- Prueba de chi cuadrada de Pearson.
- Valor p y frecuencias esperadas.
- Decisión automática sobre asociación estadística.

## [0.2.0-dev]

### Agregado

- Clarificación de codificación epidemiológica: variable evaluada, categoría superior e inferior.
- Modos básico y avanzado.

## [0.1.0-dev]

### Agregado

- MVP funcional con RR, OR, RA e intervalos de confianza.
