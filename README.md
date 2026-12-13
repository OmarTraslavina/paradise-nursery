# Paradise Nursery

Aplicación web de carrito de compras para una tienda de plantas en línea llamada **Paradise Nursery**, construida con **React** y **Redux Toolkit**.

## Funcionalidades

- Página de inicio con el nombre de la empresa, una imagen de fondo, una sección "Sobre nosotros" y un botón **Comenzar**.
- Listado de 18 plantas de interior agrupadas en 3 categorías (purificadoras de aire, aromáticas y suculentas), cada una con miniatura, nombre, descripción y precio.
- Botón **Agregar al carrito**: agrega la planta, se desactiva después y actualiza el contador del ícono del carrito.
- Barra de navegación con enlaces a **Inicio**, **Plantas** y **Carrito**, visible en el listado y en el carrito.
- Página del carrito con total general, subtotal por planta, botones para aumentar y disminuir la cantidad, botón para eliminar, botón **Pagar** ("Próximamente") y botón **Continuar comprando**.

## Estructura

```
src/
├── App.jsx          Página de inicio
├── App.css          Estilos globales e imagen de fondo
├── AboutUs.jsx      Información de la empresa
├── ProductList.jsx  Listado de plantas y barra de navegación
├── CartItem.jsx     Página del carrito
├── CartSlice.jsx    Estado del carrito (Redux)
├── store.js         Configuración de la tienda de Redux
└── plants.js        Datos de las plantas
```

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Para generar la versión de producción: `npm run build`.
