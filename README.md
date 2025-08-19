# Tienda Online de Componentes de PC

Este proyecto es una interfaz de e-commerce para una tienda de componentes de PC, desarrollada con tecnologías web estándar: HTML, CSS y JavaScript. La aplicación permite a los usuarios ver productos, agregarlos a un carrito de compras y simular un proceso de pago, con persistencia de datos a través del `localStorage` del navegador.

## ✨ Características Principales

-   **Catálogo de Productos Dinámico:** Los productos se cargan desde un archivo `productos.json` o desde el `localStorage` si ya han sido cargados previamente.
-   **Gestión de Stock:** El stock de los productos se actualiza en tiempo real. Los productos agotados se muestran como no disponibles.
-   **Carrito de Compras Interactivo:**
    -   Añadir y eliminar productos.
    -   Modificar la cantidad de cada producto.
    -   Limpiar todo el carrito.
    -   Cálculo automático del total de la compra.
-   **Persistencia de Datos:** El stock de los productos se guarda en `localStorage`, por lo que los cambios persisten entre sesiones de navegación.
-   **Diseño Moderno y Responsivo:** La interfaz está diseñada para ser funcional y atractiva, con un diseño de 4 columnas para los productos.
-   **Notificaciones Visuales:** Se muestran alertas para productos con bajo stock o agotados.

## 🛠️ Tecnologías Utilizadas

-   **HTML5:** Para la estructura semántica del sitio web.
-   **CSS3:** Para el diseño y la apariencia visual, utilizando variables, Flexbox y Grid Layout.
-   **JavaScript (Vanilla) ES5:** Para toda la lógica de la aplicación, incluyendo la manipulación del DOM, la gestión de eventos y la interacción con `localStorage`.
-   **JSON:** Como formato para almacenar los datos iniciales de los productos.

## 🚀 Cómo Empezar

Para ejecutar este proyecto localmente, solo necesitas un navegador web. No se requiere un servidor local.

1. Abre el archivo `index.html` en tu navegador web.
2. Si necesitas resetear los productos a su stock original, puedes usar el archivo `util.txt` que se encuentra en la carpeta raíz del proyecto. Copia el contenido del archivo y pega en la consola del navegador.

¡Y eso es todo! Ya puedes interactuar con la tienda online.

## Autor

Roberto Escobar V.

