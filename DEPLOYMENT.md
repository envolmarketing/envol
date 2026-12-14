# Publicación de Envol Marketing

La versión 2.1.1 funciona sin APIs externas, claves secretas ni variables de entorno.

## Vercel
1. Sube el proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. En **Root Directory**, selecciona `public`.
4. Despliega como sitio estático. No requiere build command ni variables de entorno.

## Otros alojamientos
Publica directamente el contenido de `public/` en cualquier hosting estático compatible.

## Prueba local
Con Node.js 18 o superior, desde la carpeta raíz ejecuta `npm start` y abre `http://localhost:3000`.

El motor de generación se ejecuta en el navegador. La información del negocio y las propuestas guardadas se almacenan localmente en el navegador de cada visitante.
