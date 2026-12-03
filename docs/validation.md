# Validación

## Caso fuente Excel

Tabla:

- a = 15
- b = 35
- c = 45
- d = 5

Resultados esperados aproximados:

- RR = 0.3333
- OR = 0.0476
- RA = -0.6000
- IC 95 % RR = 0.2161 – 0.5141
- IC 99 % RR = 0.1886 – 0.5891
- IC 95 % OR = 0.0158 – 0.1437
- IC 99 % OR = 0.0112 – 0.2033

## Validación de codificación

La versión `v0.2.0-dev` conserva la matriz fija:

- a = categoría superior / evento sí.
- b = categoría superior / evento no.
- c = categoría inferior / evento sí.
- d = categoría inferior / evento no.

La mejora de esta versión es conceptual e interpretativa: la herramienta ya no asume que la variable capturada es siempre factor de riesgo; ahora interpreta la categoría superior contra la inferior.


## Validación del módulo chi cuadrada

La versión `v0.3.0-dev` agrega chi cuadrada de Pearson para tablas 2 × 2.

Para tablas con conteos suficientes, se reporta:

- χ² de Pearson.
- Valor p para gl = 1.
- Frecuencias esperadas bajo independencia.
- Advertencia si alguna esperada es menor de 5.

La corrección de 0.5 se aplica también a riesgos y RA derivados de la tabla corregida, según el núcleo actual. La prueba de chi cuadrada usa conteos observados.

## Revisión documental 2026-12-03
Se recalcularon las referencias de IC del ejemplo Excel con las fórmulas log-Wald documentadas (no ejecución de la aplicación). Los valores anteriores se ajustan para coherencia con la fórmula, sin modificar el núcleo. Verificar mediante pruebas independientes antes de congelar. Añadir casos: tabla simétrica (RR=OR=1, RA=0), cero con/sin corrección, margen nulo para Pearson, IC no calculable, etiquetas y reporte. Estado: pruebas nuevas pendientes; revisar interpretación automática cuando el IC no sea finito y escape de etiquetas en HTML.
