# Trazabilidad y preparación para registro — Epi 2×2
**Autor:** Alberto Jorge Galindo-Barboza. **Versión:** v0.4.3-dev. **Corte:** 2026-12-03. **Repositorio:** https://github.com/aljogaba/epi-2x2. **Aplicación:** https://aljogaba.github.io/epi-2x2/.

## Origen y alcance
Según declaración del autor: implementación informática propia de una calculadora Excel propia y metodologías epidemiológicas generales, con recursos y tiempo personales; independiente de INIFAP y EPISUIS. No se reivindican fórmulas, datos de usuarios ni componentes de terceros. Uso gratuito de la aplicación con cita, código propietario conforme a LICENSE. No incorporar hoja fuente, datos privados o contratos al repositorio público.

## Evidencia y fuente canónica
Base de revisión documental: commit `7f138c495321989812905e494b2402e4cb91e573`. Conservar historial Git y evidencias auténticas; la fecha de este expediente no es fecha de creación de la obra. README, CITATION.cff, LICENSE, CHANGELOG, [manual](user-guide.md), [fórmulas](formulas.md), [arquitectura](arquitectura.md) y [validación](validation.md) forman el expediente; no duplicarlos. Historial de versiones en CHANGELOG. GitHub y copia local declarados; respaldo externo independiente pendiente.

## Preparación de versión y pruebas
- [x] Identidad y versión de desarrollo documentadas.
- [x] Guía, fórmulas, arquitectura y expediente disponibles.
- [ ] Revisar historia de contribuciones, fuentes, permisos y licencias.
- [ ] Ejecutar y registrar pruebas reproducibles de núcleo y navegador (caso Excel, casos de riesgo/protección, ceros, márgenes nulos, IC, Pearson, etiquetas y exportación); contrastar con cálculo independiente. No se identificó batería automatizada en el árbol revisado.
- [ ] Verificar privacidad dinámica, seguridad de reporte y respaldo recuperable.
- [ ] Decidir versión candidata, sincronizar interfaz/cita/documentación, crear tag y SHA, conservar ZIP con hash, PDFs y evidencia de pruebas; no congelar main ni reescribir historia.
- [ ] Verificar titularidad y requisitos vigentes para registro INDAUTOR; revisar condiciones del depósito citable con DOI sin alterar LICENSE.
- [ ] Registrar fecha, comprobante y DOI sólo cuando existan.

El DOI identifica una versión; no sustituye registro jurídico. No hay trámite ni versión estable acreditados. La reutilización de código propio entre herramientas requiere registro de fuente, commit, derechos, adaptación y pruebas, sin dependencia obligatoria; no concede permiso a terceros.

## Control
2026-12-03: expediente creado y documentación revisada; sin modificación funcional ni ejecución de pruebas del software. Resultados de cálculo de referencia recalculados por fórmula en validation.md; no equivalen a ejecución de la aplicación.

2026-12-03: revisión de avisos de uso público en la interfaz y reportes existentes; textos alineados con LICENSE, sin modificar algoritmos. Comprobación de despliegue y recorrido en navegador pendiente.

2026-12-03: licencia integrada en la aplicación; componente común tool-shell reutilizado del commit SIPRO-Porcino 9054cbe67131003644a907a15dd8a57d244a527e (misma autoría, reutilización propia autorizada), fuente única LICENSE, reporte enlazado a la aplicación. Sin cambios de condiciones, créditos o cálculos ni dependencia de ejecución entre repositorios. Verificar navegador, teclado, móvil, enlace de reporte y publicación.
