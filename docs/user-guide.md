# Guía de uso — Epi 2×2

## Regla central

La calculadora mantiene fija la matriz epidemiológica:

| | Evento sí | Evento no |
|---|---:|---:|
| Categoría superior | a | b |
| Categoría inferior | c | d |

La fila superior no significa necesariamente “factor de riesgo”. Significa la categoría que se está comparando contra la fila inferior.

## Ejemplo protector

Si se analiza desinfección:

| | PRRS sí | PRRS no |
|---|---:|---:|
| Desinfección: sí | 12 | 114 |
| Desinfección: no | 110 | 8 |

La categoría superior (“Desinfección: sí”) se compara contra la categoría inferior (“Desinfección: no”). Si RR y OR son menores que 1, la desinfección se comporta como posible factor protector.

## Ejemplo de riesgo

Si se analiza ausencia o deficiencia de una práctica, la categoría superior puede nombrarse como exposición de riesgo:

| | Granja positiva sí | Granja positiva no |
|---|---:|---:|
| Control deficiente: sí | 38 | 12 |
| Control deficiente: no | 18 | 32 |

Si RR y OR son mayores que 1, la categoría superior se comporta como posible factor de riesgo.

## Recomendación

No cambie la posición de los datos para forzar una interpretación. Revise la forma en que nombra la categoría superior e inferior.

## Procedimiento y salidas (v0.4.3-dev)
1. Defina evento, variable y categorías superior/inferior; introduzca cuatro conteos enteros no negativos de unidades comparables. Revise denominadores y diseño.
2. Seleccione la opción de corrección por cero cuando sea metodológicamente pertinente; con ceros y corrección activa se suma 0.5 a todas las celdas para riesgos y medidas derivadas, no para Pearson.
3. Lea RR, OR, RA e intervalos 95/99 %; RA es diferencia absoluta, en puntos porcentuales si se expresa como porcentaje. RR/OR iguales a 1 no indican diferencia relativa; un IC que contiene 1 no establece asociación concluyente. Un IC no calculable no es evidencia de significación.
4. Revise chi cuadrada, p y esperadas; con esperadas pequeñas valore Fisher mediante herramienta adecuada. No interpretar OR como RR; el diseño (por ejemplo casos y controles) condiciona medidas interpretables.
5. Consulte forest plot, mapa de frecuencias y barras de riesgo; revise codificación y advertencias. Abra o descargue reporte HTML y conserve versión, entradas y opciones. No introducir información sensible en etiquetas; la exportación puede contener datos y queda bajo custodia del usuario.

Ejemplos son ilustrativos; no inferir causalidad ni usar estimaciones simples como ajuste de confusión o de dependencia entre observaciones. Consulte [fórmulas](formulas.md), [arquitectura](arquitectura.md) y [validación](validation.md).
