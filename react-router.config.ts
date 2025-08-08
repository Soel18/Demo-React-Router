import type { Config } from "@react-router/dev/config";

// Genera un arreglo de 151 rutas con id, nombre y edad aleatorios para testing-args
const testingArgsRoutes= [
  "Carlos", "María", "Juan", "Ana", "Pedro", "Lucía", "Miguel", "Sofía", "Luis", "Elena",
  "Javier", "Carmen", "Andrés", "Paula", "Diego", "Laura", "David", "Sara", "Manuel", "Marta",

];

const rutasTestingArgs = Array.from({ length: 151 }, (_, i) => {
  const id = i + 1;
  const nombre = testingArgsRoutes[Math.floor(Math.random() * testingArgsRoutes.length)];
  const edad = Math.floor(Math.random() * 60) + 10; // Edad entre 10 y 69
  return `auth/testing-args/${id}/${nombre}/${edad}`;
})



export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,

  async prerender() {
    return [
      '/auth/login',
      '/auth/register',
      '/auth/testing',
  
      // Productos
      '/products/iphone',
      '/products/samsung',
      '/products/xiaomi',
      '/products/huawei',
      '/products/motorola',
      '/products/macbook',
      '/products/ipad',
      '/products/airpods',
      '/products/apple-watch',
      '/products/apple-tv',
      '/products/apple-music',
      '/products/apple-news',
      '/products/apple-arcade',
  
      // Rutas de prueba con argumentos dinámicos
      ...rutasTestingArgs,
    ];
  }

} satisfies Config;
