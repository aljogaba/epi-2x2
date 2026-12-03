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

## Preparación PA-07 — 2026-12-03
Base técnica identificada: commit `2201548bc3ae33b9675996be1a73ec1bb6c9648e`, versión `0.4.3-dev` según CITATION.cff. Es un punto de referencia, no una versión congelada ni una solicitud. Se mantiene la autoría declarada, independencia personal y licencia de uso gratuito con cita/código propietario.

**Ruta de ejecución cuando el autor lo decida:**
1. Completar controles del expediente: Contrastar con Excel propio y cálculo independiente; revisar IC no calculables, ceros, Pearson, interpretación automática, escape de etiquetas y exportación. No depositar Excel privado ni datos de usuarios. Revisar licencias de componentes, contribuciones y procedencia de código, evidencia de origen y recuperación de copia externa.
2. Elegir versión candidata y validar aplicación/despliegue; congelar tag + SHA, conservar paquete exacto, hash SHA-256, código, manual, descripción y pruebas. No alterar el historial ni identificar el paquete sólo por main.
3. INDAUTOR: trámite [INDAUTOR-01-001](https://www.gob.mx/public/tramites/detalleTramite.xhtml?homoclave=INDAUTOR-01-001), programa de cómputo, RPDA-01 y anexos aplicables, identificación de obra/autor/titular, ejemplares y comprobante de derechos según canal. El [acuerdo DOF 06-03-2026](https://sidof.segob.gob.mx/notas/docFuente/5781649) suspendió INDARELIN desde 18-02-2026 y habilitó correo y presentación física. Confirmar canal, formato del ejemplar de código y tarifa vigentes antes de enviar; ZIP y hash internos no sustituyen el ejemplar oficial. No enviar datos privados, secretos ni documentación ajena no autorizada.
4. DOI: preferir depósito manual de versión identificable en Zenodo, tras revisar [licencias personalizadas](https://help.zenodo.org/docs/deposit/describe-records/licenses/), [políticas de acceso](https://about.zenodo.org/policies/) y [reserva de DOI](https://help.zenodo.org/docs/deposit/describe-records/reserve-doi/). No activar integración automática ni cambiar LICENSE. Verificar que el depósito admite las condiciones propietarias y que sus archivos, metadatos públicos y alcance son legítimos; si no, diferir. DOI de software debe identificar el objeto efectivamente archivado, no sólo un manual. Una reserva no equivale a DOI publicado. Conservar DOI de versión y registrar nuevas versiones cuando proceda.
5. Sólo tras autorización específica, presentar/pagar o publicar; registrar acuse, resolución o DOI auténticos. Armonizar CITATION.cff, interfaz y reporte cuando exista identificador, sin modificar retroactivamente el paquete congelado.

**Estado:** preparación documental concluida; pendientes pruebas, copia recuperable, congelamiento, verificación de derechos para el trámite concreto y ejecución. Sin registro, DOI, nueva versión, cambio de código o licencia.
