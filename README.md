# Epi 2×2

**Calculadora epidemiológica para tablas de contingencia**

Epi 2×2 es una herramienta web para calcular medidas de asociación y riesgo a partir de tablas de contingencia 2 × 2.

La herramienta permite estimar:

- Riesgo relativo (RR)
- Odds Ratio (OR)
- Riesgo atribuible (RA)
- Intervalos de confianza al 95 % y 99 %
- Prueba de chi cuadrada de Pearson
- Frecuencias esperadas bajo independencia
- Visualización epidemiológica de efecto y distribución
- Interpretación básica de asociación epidemiológica

El proyecto forma parte del **Laboratorio de Sistemas Porcícolas**, ecosistema de herramientas técnico-científicas para producción, sanidad, epidemiología aplicada y toma de decisiones.

## Estado del proyecto

Versión actual: `v0.4.3-dev`

Proyecto en desarrollo.

## Versión 0.4.3-dev

Esta versión consolida la visualización epidemiológica e integra una pulida final de lectura:

- Forest plot de RR y OR con IC 95 % y etiquetas no solapadas.
- Heatmap 2 × 2 de frecuencias observadas.
- Comparación de riesgos absolutos por categoría.
- Panel de decisión epidemiológica.
- Menú lateral de navegación.
- Reporte rápido en HTML independiente.
- Fórmulas principales con notación científica más clara.
- Escala tipográfica y dimensiones ligeramente compactadas para mejorar la visibilidad en pantalla.

## Autoría

Desarrollado por Alberto Jorge Galindo-Barboza.

## Nota sobre el modelo fuente

La lógica inicial proviene de una calculadora en Excel desarrollada para análisis epidemiológico de tablas 2 × 2. El archivo Excel fuente no forma parte del repositorio público.

## Ecosistema

**Laboratorio de Sistemas Porcícolas**  
Modelos, calculadoras y herramientas técnico-científicas para porcicultura, epidemiología y toma de decisiones.

## Uso, cita y derechos

La aplicación pública es de uso gratuito, con reconocimiento científico de la herramienta y su autor cuando se utilicen sus resultados en publicaciones, informes y materiales técnicos. El código fuente y las aportaciones originales permanecen propietarios; no se concede una licencia de código abierto. Consultar [LICENSE](LICENSE) y [CITATION.cff](CITATION.cff). Los métodos epidemiológicos generales y las dependencias de terceros conservan su régimen propio.

Cita sugerida: Galindo-Barboza, A. J. (2026). *Epi 2×2: Calculadora epidemiológica para tablas de contingencia* (v0.4.3-dev). Laboratorio de Sistemas Porcícolas. https://aljogaba.github.io/epi-2x2/

## Protección y citación científica

Ruta documental prevista: registro del programa de cómputo ante INDAUTOR, publicación de una versión identificable y obtención de DOI de software, con metadatos de autoría y cita actualizados. No se ha solicitado registro ni asignado DOI. Revisar condiciones del depósito y derechos de terceros antes de archivar una versión; no publicar el Excel fuente privado ni datos de usuarios. El DOI no sustituye al registro de derechos de autor.

## Expediente y documentación técnica
- [Guía de uso](docs/user-guide.md)
- [Fórmulas](docs/formulas.md)
- [Arquitectura](docs/arquitectura.md)
- [Validación](docs/validation.md)
- [Trazabilidad y preparación para registro](docs/trazabilidad-registro.md)
