'use strict';
const assert = require('node:assert/strict');
const engine = require('../public/engine.js');

const businesses = [
  {name:'Café Aurora',sector:'Gastronomía',product:'café de especialidad y desayunos',description:'Cafetería de barrio con café filtrado y opciones vegetarianas',audience:'estudiantes y trabajadores de la zona',goal:'Aumentar las ventas',budget:'Bajo',channels:'Instagram y WhatsApp'},
  {name:'Luna Boutique',sector:'Moda y accesorios',product:'ropa femenina y accesorios',description:'Prendas versátiles para oficina y fin de semana',audience:'mujeres que buscan ropa versátil',goal:'Conseguir nuevos clientes',budget:'Moderado',channels:'Instagram'},
  {name:'Studio Bella',sector:'Belleza y cuidado personal',product:'corte y coloración de cabello',description:'Salón de peluquería con asesoría de estilo',audience:'personas que quieren renovar su imagen',goal:'Fidelizar clientes actuales',budget:'Bajo',channels:'Instagram y WhatsApp'},
  {name:'Nexo Legal',sector:'Servicios profesionales',product:'asesoría jurídica para pequeñas empresas',description:'Servicios legales para emprendedores',audience:'emprendedores y pequeños negocios',goal:'Conseguir nuevos clientes',budget:'Moderado',channels:'LinkedIn y WhatsApp'},
  {name:'Centro Vital',sector:'Salud y bienestar',product:'consulta de nutrición',description:'Orientación profesional en hábitos de alimentación',audience:'personas que buscan orientación nutricional',channels:'Instagram'},
  {name:'Aula Abierta',sector:'Educación',product:'cursos de inglés',description:'Clases grupales y tutorías',audience:'adultos que desean aprender inglés',channels:'Facebook'},
  {name:'Ruta Caribe',sector:'Turismo',product:'recorridos culturales',description:'Experiencias guiadas por la ciudad',audience:'visitantes y residentes',channels:'Instagram y WhatsApp'},
  {name:'Nube Digital',sector:'Tecnología',product:'software de gestión',description:'Herramientas digitales para pequeñas empresas',audience:'equipos de pequeños negocios',channels:'LinkedIn'},
  {name:'Casa Norte',sector:'Hogar y decoración',product:'muebles hechos a mano',description:'Mobiliario artesanal para espacios pequeños',audience:'personas que decoran su hogar',channels:'Instagram'},
  {name:'Movimiento',sector:'Fitness',product:'clases de entrenamiento funcional',description:'Entrenamiento en grupos reducidos',audience:'personas que desean entrenar',channels:'Instagram'},
  {name:'Tienda Local',sector:'Comercio minorista',product:'productos de uso diario',description:'Comercio de barrio',audience:'familias de la zona',channels:'WhatsApp'}
];
const tools = ['content','copy','hashtags','persona','smart','promo','loyalty','brandvoice','brand','campaign'];
const forms = {
  content:{topic:'producto principal',platform:'Instagram',type:'Educativo',goal:'Atraer consultas',tone:'Cercano y profesional',count:'3'},
  copy:{product:'producto principal',platform:'Instagram',goal:'Atraer consultas',tone:'Persuasivo y directo'},
  hashtags:{product:'producto principal',platform:'Instagram'},
  persona:{product:'producto principal',age:'25 a 34 años',need:'resolver una necesidad',values:'calidad y confianza',context:''},
  smart:{goal:'Aumentar las ventas',target:'10 pedidos nuevos',time:'30 días',resources:'Presupuesto bajo'},
  promo:{type:'Combo o paquete',goal:'Atraer nuevos clientes',budget:'Bajo',product:'producto principal'},
  loyalty:{customer:'Clientes frecuentes',budget:'Bajo',goal:'Lograr que vuelvan a comprar'},
  brandvoice:{personality:'Cercana y humana',values:'claridad y confianza',audience:'elegir con seguridad'},
  brand:{personality:'Cercana y humana',diff:'asesoría personalizada',values:'claridad y confianza',visual:'Minimalista y moderno'},
  campaign:{goal:'Dar a conocer la marca',duration:'2 semanas',channel:'Instagram',budget:'Orgánico / sin pauta',focus:'producto principal'}
};

for (const business of businesses) {
  const detected = engine.detectType(business);
  assert.ok(engine.profiles.includes(detected), `Unknown profile for ${business.name}`);
  for (const tool of tools) {
    for (const language of ['es','en']) {
      const result = engine.generate(tool, business, forms[tool], language, 2);
      assert.ok(Array.isArray(result.cards) && result.cards.length > 0, `${tool} did not return cards`);
      for (const card of result.cards) {
        assert.ok(card.title && card.description, `${tool} returned an incomplete card`);
        assert.ok(!/undefined|null/.test(card.title + card.description + card.details.join(' ')), `${tool} contains an unresolved value`);
        assert.ok(Array.isArray(card.details), `${tool} details are not an array`);
      }
    }
  }
}
const cafe = engine.generate('content', businesses[0], forms.content, 'es', 0);
const fashion = engine.generate('content', businesses[1], forms.content, 'es', 0);
assert.notEqual(cafe.cards[0].description, fashion.cards[0].description, 'Different industries should receive different content');
for (const business of businesses) {
  for (const tool of tools) {
    const fallback = engine.generate(tool, business, {}, 'es', 0);
    assert.ok(fallback.cards.length, `${tool} should tolerate missing optional form values`);
    assert.ok(!/undefined|null/.test(JSON.stringify(fallback)), `${tool} fallback contains unresolved values`);
  }
}

const compareTools = ['copy','promo','loyalty','campaign'];
for (const tool of compareTools) {
  const left = engine.generate(tool, businesses[0], forms[tool], 'es', 1);
  const right = engine.generate(tool, businesses[1], forms[tool], 'es', 1);
  assert.notEqual(JSON.stringify(left.cards[0]), JSON.stringify(right.cards[0]), `${tool} should vary by industry`);
}
const smartEs = engine.generate('smart', businesses[0], {...forms.smart, resources:'Solo tiempo y creatividad'}, 'es', 0);
assert.ok(JSON.stringify(smartEs).includes('Solo tiempo y creatividad'), 'SMART should account for available resources');
const smartEn = engine.generate('smart', businesses[0], {}, 'en', 0);
assert.ok(JSON.stringify(smartEn).includes('30 days'), 'English SMART defaults should use English timeframe');

console.log(`OK: ${tools.length} tools × ${businesses.length} business profiles × 2 languages, plus fallback checks.`);
