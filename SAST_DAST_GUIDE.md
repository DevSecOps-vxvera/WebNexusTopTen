# Guía de laboratorio: análisis SAST y DAST manual

## Por cada dominio
1. Lee el escenario y señala actor, activo, frontera de confianza y resultado esperado.
2. En SAST, localiza la fuente de entrada, el flujo hacia la operación sensible y el control faltante. La tarjeta contiene un patrón ilustrativo, no código de producción.
3. Responde la pregunta SAST y lee retroalimentación.
4. En DAST, revisa la petición indicada; pulsa **Ejecutar simulación**. No hay tráfico de red. Describe petición, respuesta observada y evidencia que recogerías en un entorno autorizado.
5. Compara remediaciones, explica cuál satisface el requisito y consulta OWASP/ASVS.
6. Marca el reto completado. El avance se guarda en localStorage del navegador.

## SAST frente a DAST
SAST inspecciona código sin ejecutarlo y ayuda a encontrar patrones como consultas concatenadas. DAST observa una aplicación en ejecución, sus entradas y respuestas. Este sitio no contiene un backend vulnerable: el panel DAST es una simulación local para enseñar el método. Para una práctica real, despliega un objetivo deliberadamente vulnerable y aislado, con autorización, datos ficticios y sin exposición pública.
