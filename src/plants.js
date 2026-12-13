// Genera una miniatura SVG (emoji sobre fondo de color) para cada planta.
// Puedes cambiar `image` por la URL de una foto real si lo prefieres.
const thumb = (emoji, bg) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">` +
      `<rect width="200" height="200" fill="${bg}"/>` +
      `<text x="100" y="135" font-size="100" text-anchor="middle">${emoji}</text></svg>`
  );

const plantCategories = [
  {
    category: 'Plantas purificadoras de aire',
    plants: [
      { name: 'Cinta', description: 'Elimina toxinas del aire y es muy fácil de cuidar.', cost: 12, image: thumb('🌿', '#d8f0d0') },
      { name: 'Lengua de suegra', description: 'Produce oxígeno de noche y aguanta poca luz.', cost: 15, image: thumb('🌱', '#cfe8c3') },
      { name: 'Spathiphyllum', description: 'Flores blancas elegantes que limpian el ambiente.', cost: 18, image: thumb('🌼', '#e6f2d9') },
      { name: 'Pothos', description: 'Planta colgante resistente, ideal para principiantes.', cost: 10, image: thumb('🍃', '#d4ecd0') },
      { name: 'Palma areca', description: 'Aporta humedad y un aire tropical a tu sala.', cost: 25, image: thumb('🌴', '#cdebd9') },
      { name: 'Ficus', description: 'Hojas brillantes que filtran el aire de tu casa.', cost: 22, image: thumb('🌳', '#d9efc9') },
    ],
  },
  {
    category: 'Plantas aromáticas',
    plants: [
      { name: 'Lavanda', description: 'Aroma relajante que ayuda a dormir mejor.', cost: 20, image: thumb('💜', '#e8dcf3') },
      { name: 'Menta', description: 'Fresca y perfecta para infusiones.', cost: 8, image: thumb('🌿', '#d0f0e0') },
      { name: 'Albahaca', description: 'Imprescindible en la cocina, de aroma intenso.', cost: 9, image: thumb('🍀', '#cfeccb') },
      { name: 'Romero', description: 'Hierba aromática resistente al sol y a la sequía.', cost: 11, image: thumb('🌾', '#dde8c8') },
      { name: 'Jazmín', description: 'Flores blancas de perfume dulce.', cost: 24, image: thumb('🌸', '#f6e3ec') },
      { name: 'Hierbabuena', description: 'Crece rápido y llena el hogar de frescura.', cost: 8, image: thumb('🌱', '#d3efd9') },
    ],
  },
  {
    category: 'Suculentas y cactus',
    plants: [
      { name: 'Aloe vera', description: 'Su gel calma quemaduras y requiere poca agua.', cost: 14, image: thumb('🪴', '#d7eed2') },
      { name: 'Echeveria', description: 'Roseta compacta en tonos verdes y rosados.', cost: 9, image: thumb('🌹', '#f1e0e4') },
      { name: 'Planta de jade', description: 'Símbolo de buena suerte, vive muchos años.', cost: 16, image: thumb('💚', '#cdecd6') },
      { name: 'Cactus barril', description: 'Redondo y resistente, solo necesita sol.', cost: 13, image: thumb('🌵', '#e8efc6') },
      { name: 'Haworthia', description: 'Pequeña, rayada y perfecta para escritorios.', cost: 10, image: thumb('🌿', '#d9efe0') },
      { name: 'Sedum', description: 'Suculenta colgante de crecimiento fácil.', cost: 7, image: thumb('🍃', '#dcefcf') },
    ],
  },
];

export default plantCategories;
