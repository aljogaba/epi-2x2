# Arquitectura técnica — Epi 2×2
Versión documentada: `v0.4.3-dev`. Revisión: 2026-12-03.

## Componentes y flujo
Aplicación estática HTML/CSS/JavaScript publicada en GitHub Pages. `index.html` contiene la interfaz; `js/app.js` lee conteos y etiquetas, invoca `Epi2x2.calculate`, presenta resultados, gráficas e interpretación y construye el reporte HTML. `js/modules/epi2x2.js` contiene el núcleo matemático; `js/utils/validators.js` y `js/utils/formatters.js` apoyan captura y presentación; `js/tool-shell.js` corresponde al marco visual compartido. `data/examples.json` y `data/model-metadata.json` son recursos documentales; no presumir que toda entrada de ejemplo se carga desde dichos archivos. El código fija la matriz a,b,c,d.

```text
Conteos y etiquetas → validación de entradas → núcleo RR/OR/RA e IC
                                           → Pearson sobre conteos originales
                                           → resultados, visualización, reporte HTML
```

## Supuestos y límites
El núcleo utiliza intervalos logarítmicos de Wald y una aproximación de erfc para p de Pearson con 1 gl. Si se activa corrección y hay ceros, añade 0.5 a las cuatro celdas para riesgos, RR, OR, RA y sus IC cuando corresponda; Pearson usa datos originales. No sustituye Fisher, no controla confusión, conglomerados ni causalidad; estimadores no finitos e intervalos no disponibles requieren revisión. Ver [fórmulas](formulas.md) y [validación](validation.md).

## Datos, dependencias y privacidad
La inspección estática de index.html y js/app.js identifica cálculo en navegador y reporte construido localmente; no se identificaron llamadas de transmisión o almacenamiento persistente de entradas en esos archivos. No equivale a auditoría dinámica de red, almacenamiento, seguridad ni alojamiento; no introducir identificadores sensibles en etiquetas o reportes. El reporte se guarda bajo control del usuario; conservarlo según permisos. Revisar interpolación de etiquetas en HTML antes de una liberación estable. No se presume respaldo de datos por publicar en GitHub Pages. Las dependencias y componentes ajenos conservan sus licencias; revisar archivos y recursos gráficos al congelar.

## Mantenimiento
Conservar correspondencia entre núcleo, documentación de fórmulas, manual, ejemplos y evidencia de pruebas. La hoja Excel fuente propia se conserva privadamente y no se redistribuye. Toda reutilización de código propio registra procedencia, commit, derechos, adaptación y prueba; no crear dependencia de ejecución entre herramientas. Ver [expediente](trazabilidad-registro.md).
