# Interfaz de Monitoreo IoT en Tiempo Real

Este proyecto es un **dashboard interactivo** desarrollado en frontend puro (HTML5, CSS3, Vanilla JS) diseñado para monitorear el estado de sistemas embebidos y microcontroladores.

## Objetivo

Demostrar la capacidad de construir interfaces de usuario (UI) modernas, responsivas y eficientes para la visualización de flujos de datos en tiempo real (data streaming), una habilidad crucial en el desarrollo de software para la industria de la electrónica y sistemas embebidos.

## Características técnicas

- **Simulación de sensores:** uso de JS asíncrono (`setInterval`) para simular la recepción de datos de telemetría (temperatura, humedad, voltaje).
- **Manipulación dinámica del DOM:** actualización de valores numéricos e indicadores visuales (barras de progreso) sin necesidad de recargar la página.
- **Lógica de estados (UI/UX):** implementación de condicionales que alteran la interfaz gráficamente (colores y alertas) cuando los parámetros superan umbrales seguros (ej. temperatura > 75°C).
- **Estilizado avanzado:** diseño en modo oscuro (`dark mode`) utilizando CSS Grid, transiciones fluidas y variables de estado para una experiencia de usuario inmersiva.

## Cómo visualizarlo

1. Abre el archivo `index.html` en tu navegador.
2. El panel comenzará a procesar y mostrar los datos simulados inmediatamente.
