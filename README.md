# Envol Marketing 2.1.2

Generador de marketing gratuito y bilingüe (español/inglés) para pequeños negocios y emprendedores. Mantiene la identidad visual azul, blanca y minimalista de Envol Marketing y utiliza un motor local de estrategias, perfiles por industria y reglas de personalización.

## Funcionalidades
- Inicio, Mi negocio, ideas de contenido, copies publicitarios, hashtags, Buyer Persona, objetivos SMART, promociones, fidelización, personalidad de marca, branding, campañas y propuestas guardadas.
- Perfiles de estrategia para gastronomía, moda, belleza, servicios profesionales, salud y bienestar, educación, turismo, tecnología, hogar/artesanal, fitness y negocios generales.
- Personalización mediante producto o servicio, descripción, público, objetivo, presupuesto y canal.
- Resultados con conceptos, ejemplos, acciones de implementación, CTA y hashtags donde corresponde.
- Generación en el navegador mediante una biblioteca interna de estrategias y reglas condicionales. No utiliza OpenAI, APIs externas, claves, créditos ni suscripciones.
- Perfil del negocio y propuestas guardadas en `localStorage`. No hay registro ni base de datos.
- Interfaz en español e inglés, adaptable a móviles y computadores.

## Ejecutar en local
Requiere Node.js 18 o superior. No hay dependencias de terceros.
1. Descomprime el proyecto.
2. Abre una terminal en la carpeta raíz.
3. Ejecuta `npm start`.
4. Abre `http://localhost:3000`.

## Pruebas
Ejecuta `npm run check`. Comprueba la sintaxis del servidor y de los scripts, y prueba las 10 herramientas en español e inglés con 11 tipos de negocio, además de valores opcionales vacíos.

## Publicar en Vercel
1. Sube el proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. En la configuración del proyecto, establece `public` como **Root Directory** (directorio raíz del proyecto).
4. Despliega como sitio estático. No necesitas build command, variables de entorno ni API keys.

En otros hostings estáticos, publica el contenido de la carpeta `public`. Para ejecutar localmente con Node.js, conserva la carpeta raíz.

## Privacidad y límites
El perfil del negocio y las propuestas permanecen en el almacenamiento local del navegador. Borrar los datos del sitio elimina esa información. El motor combina plantillas, perfiles sectoriales y reglas deterministas: no es un modelo generativo de IA, no investiga el mercado en tiempo real y no debe presentarse como tal. Los Buyer Persona son hipótesis de trabajo que deben validarse con clientes reales.

## Alcance
La plataforma ayuda a decidir qué comunicar, a quién dirigirse y cómo planificar acciones de marketing. No publica automáticamente en redes sociales ni analiza campañas, métricas, ventas o ROI.
