/* Envol Marketing - local strategy engine. No external API or paid service. */
(function (root, factory) {
  const engine = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = engine;
  root.EnvolEngine = engine;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const PROFILES = {
    cafe: {
      label: ['cafetería, restaurante o alimentos', 'café, restaurante ou food business'],
      need: ['elegir algo rico y conveniente para una ocasión concreta', 'find something enjoyable and convenient for a specific occasion'],
      motivations: ['sabor, conveniencia, ambiente, novedad y recomendaciones', 'taste, convenience, atmosphere, novelty and recommendations'],
      angles: [
        ['El producto en primer plano', 'Presenta {product} con una descripción sensorial basada únicamente en características reales. Muestra preparación, presentación o ingredientes solo si corresponden al producto.'],
        ['Una ocasión para elegirte', 'Crea una escena de consumo para {product}: pausa de media tarde, desayuno, reunión o antojo. Escoge una ocasión que sí encaje con la oferta.'],
        ['Detrás de la preparación', 'Explica una parte real del proceso de preparación o selección de {product}. El equipo puede mostrar pasos, utensilios y cuidados que efectivamente utiliza.'],
        ['Cómo elegir entre opciones', 'Ayuda a comparar opciones del menú o catálogo según preferencias como intensidad, tamaño, acompañamientos o momento de consumo. No inventes ingredientes.'],
        ['La recomendación del equipo', 'Pide a una persona del equipo que recomiende {product} y explique para qué tipo de ocasión lo elegiría.']
      ],
      promo: ['combo de producto principal con complemento de bajo costo','menú o selección temática por tiempo limitado','beneficio en una segunda visita con condiciones claras'],
      loyalty: ['tarjeta digital de visitas o compras','detalle de cortesía después de una frecuencia definida','mensaje poscompra con recomendación relacionada'],
      campaign: 'Una campaña de ocasión de consumo: presenta una situación reconocible, muestra el producto y facilita la consulta del menú o pedido.'
    },
    fashion: {
      label: ['moda, ropa o accesorios', 'fashion, clothing or accessories'],
      need: ['encontrar prendas o accesorios que encajen con su estilo, uso y presupuesto', 'find pieces that fit their style, use and budget'],
      motivations: ['estilo personal, versatilidad, comodidad, calidad percibida y facilidad para combinar', 'personal style, versatility, comfort, perceived quality and ease of styling'],
      angles: [
        ['Una pieza, tres combinaciones', 'Muestra tres formas reales de combinar {product} para contextos distintos. Utiliza prendas disponibles y evita prometer materiales o características no confirmadas.'],
        ['Guía de tallas y elección', 'Resuelve dudas frecuentes sobre ajuste, medidas, cuidado o elección. Incluye únicamente las políticas y medidas reales del negocio.'],
        ['Detalle que marca la diferencia', 'Acércate a acabados, textura, forma o detalles visibles de {product}. Describe solo lo que se pueda comprobar en la pieza.'],
        ['Ideas para una ocasión', 'Construye una propuesta de look alrededor de {product} para una ocasión concreta y explica por qué funciona.'],
        ['Cómo cuidar y conservar', 'Comparte recomendaciones de cuidado adecuadas al material real. Si no conoces la composición, invita a revisar la etiqueta.']
      ],
      promo: ['conjunto de piezas complementarias con precio total transparente','beneficio por compra de una segunda pieza','selección cápsula o de temporada con disponibilidad confirmada'],
      loyalty: ['acceso anticipado a nuevas colecciones','asesoría de combinación para clientes recurrentes','beneficio por recomendación con reglas sencillas'],
      campaign: 'Una campaña de estilo: parte de una ocasión o necesidad de vestuario, muestra combinaciones reales y termina con una guía para consultar tallas o disponibilidad.'
    },
    beauty: {
      label: ['belleza, peluquería o cuidado personal', 'beauty, hair or personal care'],
      need: ['elegir un servicio o producto adecuado y sentirse acompañado durante la experiencia', 'choose a suitable service or product and feel supported throughout the experience'],
      motivations: ['confianza, higiene, trato, claridad del proceso, resultados realistas y facilidad de reserva', 'trust, hygiene, service, process clarity, realistic expectations and easy booking'],
      angles: [
        ['Conoce el proceso', 'Explica paso a paso cómo se desarrolla {product}, cuánto dura si el dato está confirmado y qué debe preparar la persona antes de acudir.'],
        ['Mitos y preguntas frecuentes', 'Responde una pregunta frecuente relacionada con {product}. Diferencia recomendaciones generales de indicaciones que requieren valoración profesional.'],
        ['Cuidado antes y después', 'Comparte pautas de cuidado aplicables al servicio real. Evita garantías y afirmaciones médicas; deriva consultas clínicas a profesionales cualificados.'],
        ['El valor de una consulta', 'Explica qué información se revisa antes de recomendar un servicio y cómo se personaliza la atención.'],
        ['Conoce al equipo', 'Presenta la experiencia, formación o enfoque del equipo solo con datos comprobables y autorización de las personas.']
      ],
      promo: ['paquete de servicios complementarios con precio y alcance definidos','beneficio de bienvenida para una primera cita','bono de mantenimiento con vigencia y condiciones transparentes'],
      loyalty: ['recordatorio personalizado de mantenimiento con consentimiento','beneficio por visitas recurrentes','seguimiento posterior para resolver dudas y recoger comentarios'],
      campaign: 'Una campaña de confianza: explica el proceso, muestra el criterio profesional, aclara expectativas y facilita solicitar una valoración o reservar.'
    },
    services: {
      label: ['servicios profesionales', 'professional services'],
      need: ['resolver una tarea o problema con orientación clara y un proceso confiable', 'solve a task or problem with clear guidance and a reliable process'],
      motivations: ['experiencia demostrable, claridad de alcance, comunicación, cumplimiento y reducción de incertidumbre', 'demonstrable expertise, clear scope, communication, reliability and reduced uncertainty'],
      angles: [
        ['Problema frecuente y ruta de solución', 'Describe una situación concreta que {product} puede atender. Explica los pasos iniciales y qué información necesita el cliente para evaluar el caso.'],
        ['Qué incluye el servicio', 'Desglosa entregables, etapas, tiempos estimados y límites del servicio usando las condiciones reales del negocio.'],
        ['Errores que se pueden prevenir', 'Comparte una lista de comprobación relacionada con {product}. Explica qué revisar antes de contratar o iniciar el proceso.'],
        ['Método de trabajo', 'Explica cómo se organiza el trabajo, cómo se comunica el avance y qué decisiones debe tomar el cliente. No inventes certificaciones ni resultados.'],
        ['Preguntas antes de contratar', 'Responde tres preguntas que una persona debería hacer antes de elegir un proveedor de {product}.']
      ],
      promo: ['sesión inicial de orientación con alcance y duración definidos','paquete de servicios por etapas claramente descritas','revisión o diagnóstico preliminar con condiciones transparentes'],
      loyalty: ['revisión periódica de necesidades del cliente','guía práctica posterior a la entrega','beneficio por recomendación cuando el nuevo proyecto se concrete'],
      campaign: 'Una campaña educativa: identifica un problema, publica una guía breve, explica el proceso de trabajo y ofrece una conversación inicial sin prometer resultados.'
    },
    health: {
      label: ['salud y bienestar', 'health and wellness'],
      need: ['encontrar información y acompañamiento confiables para una necesidad de bienestar', 'find reliable information and support for a wellness need'],
      motivations: ['confianza, claridad, privacidad, credenciales verificables y trato respetuoso', 'trust, clarity, privacy, verifiable credentials and respectful care'],
      angles: [
        ['Información clara sobre el servicio', 'Explica en qué consiste {product}, a quién va dirigido según el alcance real y qué dudas conviene resolver antes de solicitarlo.'],
        ['Preparación para una consulta', 'Ofrece una lista de preguntas o documentos que pueden ayudar a preparar una consulta. No solicites datos médicos sensibles en redes sociales.'],
        ['Mitos y hechos', 'Aclara una confusión frecuente con lenguaje prudente y fuentes profesionales cuando se hagan afirmaciones clínicas.'],
        ['Hábitos generales de bienestar', 'Comparte una práctica general, segura y realista relacionada con el servicio. Aclara que no sustituye orientación individual.'],
        ['Conoce las credenciales', 'Presenta formación, licencias y experiencia únicamente si están verificadas y autorizadas para su publicación.']
      ],
      promo: ['charla educativa de introducción sin prometer resultados clínicos','paquete de sesiones con condiciones claras y evaluación profesional previa','recurso informativo gratuito relacionado con el servicio'],
      loyalty: ['seguimiento respetuoso con consentimiento explícito','material educativo posterior al servicio','facilidad para resolver dudas y programar próximas consultas'],
      campaign: 'Una campaña informativa y responsable: educa sobre el servicio, presenta credenciales verificables y facilita una consulta privada sin exponer datos personales.'
    },
    education: {
      label: ['educación y formación', 'education and training'],
      need: ['aprender una habilidad o avanzar hacia un objetivo formativo concreto', 'learn a skill or make progress toward a specific learning goal'],
      motivations: ['claridad del programa, utilidad práctica, acompañamiento, flexibilidad y confianza en el formador', 'program clarity, practical value, support, flexibility and trust in the instructor'],
      angles: [
        ['Una habilidad en acción', 'Demuestra una microhabilidad que se desarrolla en {product}. Divide el ejemplo en pasos que la audiencia pueda comprender.'],
        ['Qué aprenderás', 'Explica un resultado de aprendizaje concreto, los temas que se cubren y qué conocimientos previos se necesitan, si aplica.'],
        ['Error habitual al aprender', 'Explica un error común relacionado con el tema y ofrece una forma práctica de corregirlo.'],
        ['Muestra de una clase', 'Comparte un fragmento breve de una actividad o recurso real del programa, respetando derechos y permisos.'],
        ['Cómo elegir una formación', 'Ofrece criterios para comparar programas: temario, metodología, acompañamiento, duración y requisitos.']
      ],
      promo: ['clase introductoria o demostración abierta','inscripción temprana con fecha límite real','paquete de módulos complementarios con itinerario claro'],
      loyalty: ['sesiones de seguimiento o comunidad de aprendizaje','recursos complementarios para antiguos alumnos','beneficio por recomendar a otra persona interesada'],
      campaign: 'Una campaña de aprendizaje: presenta una habilidad, ofrece una muestra útil, explica el recorrido formativo y facilita consultar temario y fechas.'
    },
    tourism: {
      label: ['turismo y hospitalidad', 'tourism and hospitality'],
      need: ['planear una experiencia agradable con información clara y logística confiable', 'plan an enjoyable experience with clear information and reliable logistics'],
      motivations: ['seguridad, facilidad de reserva, claridad de itinerario, autenticidad y relación calidad-precio', 'safety, booking ease, itinerary clarity, authenticity and value'],
      angles: [
        ['Así se vive la experiencia', 'Describe una experiencia real asociada a {product}: etapas, ambiente y qué debe saber el visitante antes de reservar.'],
        ['Guía para planear', 'Crea una lista de preparación relacionada con el servicio: horarios confirmados, qué llevar, accesibilidad y condiciones.'],
        ['Un lugar o detalle especial', 'Presenta un lugar o detalle incluido en la oferta. No afirmes disponibilidad, acceso o condiciones que no estén verificadas.'],
        ['Preguntas antes de reservar', 'Responde preguntas frecuentes sobre duración, punto de encuentro, cancelación y qué incluye el servicio.'],
        ['Experiencia responsable', 'Comparte una recomendación para disfrutar la experiencia respetando el entorno y la comunidad local.']
      ],
      promo: ['paquete de experiencia con inclusiones y exclusiones explícitas','beneficio por reserva anticipada con fechas confirmadas','oferta para grupos con condiciones de capacidad claras'],
      loyalty: ['beneficio para una próxima reserva','recomendación personalizada de experiencias relacionadas','programa de referidos con condiciones transparentes'],
      campaign: 'Una campaña de planificación: inspira con una experiencia real, resuelve dudas logísticas y conduce a consultar disponibilidad y condiciones.'
    },
    technology: {
      label: ['tecnología y productos digitales', 'technology and digital products'],
      need: ['resolver una tarea de forma más simple, segura o eficiente', 'complete a task more simply, securely or efficiently'],
      motivations: ['utilidad, facilidad de uso, compatibilidad, soporte, privacidad y claridad de costos', 'utility, ease of use, compatibility, support, privacy and cost clarity'],
      angles: [
        ['Demostración de uso', 'Muestra cómo se utiliza {product} para completar una tarea concreta. Usa una demostración real y evita funciones que no existan.'],
        ['Antes de elegir una solución', 'Ofrece criterios para evaluar una solución de esta categoría: compatibilidad, seguridad, soporte y costo total.'],
        ['Una función explicada', 'Explica una función real de {product}, el problema que ayuda a resolver y sus límites conocidos.'],
        ['Preguntas frecuentes', 'Responde dudas sobre configuración, soporte, requisitos y protección de datos con información confirmada.'],
        ['Caso de uso ilustrativo', 'Presenta un escenario hipotético y aclara que es un ejemplo, no un resultado de cliente real.']
      ],
      promo: ['prueba guiada o demostración con alcance definido','paquete inicial con funciones y límites transparentes','sesión de configuración de bienvenida si el servicio la incluye'],
      loyalty: ['guías de uso y novedades relevantes','revisión periódica de necesidades y configuración','canal claro de soporte y sugerencias'],
      campaign: 'Una campaña demostrativa: muestra un caso de uso, explica el beneficio verificable, resuelve dudas técnicas y ofrece una demostración.'
    },
    home: {
      label: ['hogar, decoración o productos artesanales', 'home, decor or handmade products'],
      need: ['encontrar piezas funcionales o personales que encajen en su espacio y preferencias', 'find functional or personal pieces that fit their space and preferences'],
      motivations: ['diseño, utilidad, durabilidad, personalización y confianza en el proceso de compra', 'design, usefulness, durability, personalization and trust in the buying process'],
      angles: [
        ['La pieza en su espacio', 'Muestra {product} en un entorno real y explica dimensiones, usos y cuidados confirmados.'],
        ['Proceso de creación', 'Presenta una etapa real de fabricación o selección y explica qué decisiones toma el negocio.'],
        ['Ideas para combinar', 'Ofrece tres ideas para integrar {product} en un espacio o proyecto sin inventar medidas ni materiales.'],
        ['Personalización posible', 'Explica qué aspectos se pueden personalizar, cuáles no y cómo se solicita una pieza especial.'],
        ['Cuidados y mantenimiento', 'Comparte indicaciones de limpieza o conservación basadas en el material real del producto.']
      ],
      promo: ['conjunto de piezas que se complementan','personalización incluida en una selección concreta','beneficio por compra de varias unidades con margen revisado'],
      loyalty: ['acceso anticipado a diseños o piezas nuevas','guía de cuidado después de la compra','beneficio por recomendación o compra complementaria'],
      campaign: 'Una campaña de inspiración práctica: muestra el producto en contexto, explica sus características y ayuda a imaginar cómo integrarlo.'
    },
    fitness: {
      label: ['actividad física y fitness', 'fitness and physical activity'],
      need: ['encontrar una actividad o acompañamiento adecuado a su nivel y objetivos', 'find an activity or support that fits their level and goals'],
      motivations: ['seguridad, acompañamiento, ambiente, flexibilidad y progreso realista', 'safety, guidance, atmosphere, flexibility and realistic progress'],
      angles: [
        ['Conoce una sesión', 'Explica cómo se estructura una sesión de {product}, el nivel al que se dirige y qué debe llevar la persona.'],
        ['Técnica y seguridad', 'Comparte una recomendación técnica general y recuerda adaptar la actividad a la condición individual.'],
        ['Cómo empezar', 'Propón una ruta inicial para conocer el servicio, resolver dudas y elegir un nivel adecuado.'],
        ['Mitos sobre el entrenamiento', 'Aclara una creencia frecuente con información responsable y sin prometer cambios físicos.'],
        ['El valor de la constancia', 'Comparte una estrategia realista para integrar una actividad en la rutina semanal.']
      ],
      promo: ['sesión de prueba o evaluación inicial con condiciones claras','paquete de inicio para nuevos participantes','beneficio por inscripción conjunta de amistades'],
      loyalty: ['reconocimiento por constancia sin presionar resultados','seguimiento de objetivos personales con consentimiento','sesiones o recursos para miembros recurrentes'],
      campaign: 'Una campaña de inicio: presenta una sesión, aclara niveles y requisitos, y facilita probar o consultar el servicio.'
    },
    general: {
      label: ['pequeño negocio', 'small business'],
      need: ['resolver una necesidad concreta con una oferta clara y confiable', 'solve a specific need with a clear and reliable offer'],
      motivations: ['claridad, confianza, conveniencia, calidad y facilidad de contacto', 'clarity, trust, convenience, quality and easy contact'],
      angles: [
        ['Qué necesidad atiende', 'Explica qué necesidad concreta puede resolver {product}, cómo se utiliza y para quién puede ser útil.'],
        ['Cómo elegir correctamente', 'Comparte tres criterios para elegir una solución de esta categoría y explica cómo tu oferta responde a ellos.'],
        ['Preguntas frecuentes', 'Responde una pregunta real que recibes sobre {product}. Si no conoces la respuesta, invita a consultar.'],
        ['El proceso detrás de la oferta', 'Muestra una parte real de cómo preparas, entregas o prestas {product}.'],
        ['Una recomendación útil', 'Ofrece una guía breve relacionada con el problema que resuelve tu producto o servicio.']
      ],
      promo: ['paquete complementario con precio y condiciones claros','beneficio de primera compra que proteja el margen','oferta temporal con fecha y disponibilidad confirmadas'],
      loyalty: ['agradecimiento y seguimiento poscompra','beneficio por recompra con reglas sencillas','programa de recomendación transparente'],
      campaign: 'Una campaña centrada en la necesidad: explica el problema, muestra cómo encaja la oferta y facilita una consulta o compra.'
    }
  };

  const norm = value => String(value || '').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function detectType(business) {
    const text = norm([business.sector, business.product, business.description, business.name].join(' '));
    const tests = [
      ['beauty', /belleza|peluquer|barber|salon|estetica|unas|maquill|cosmet|spa|hair|nail/],
      ['fashion', /moda|ropa|vestid|prenda|accesorio|boutique|zapater|joyer|fashion|clothing|apparel/],
      ['cafe', /gastronom|cafeter|cafe|restaurante|panader|reposter|comida|alimento|bebida|bakery|food/],
      ['health', /salud|bienestar|nutri|fisioter|psicolog|clinica|dental|dentista|health|wellness/],
      ['fitness', /fitness|gimnas|entren|deport|yoga|pilates|crossfit/],
      ['education', /educ|curso|academ|formacion|capacit|tutor|escuela|colegio|training/],
      ['tourism', /turis|hotel|viaje|hosped|tour|travel|alojamiento/],
      ['technology', /tecnolog|software|aplicacion|app |digital|tech|informat|sistemas/],
      ['home', /artesanal|hecho a mano|decor|mueble|hogar|manualidad|handmade|home/],
      ['services', /servicio|consultor|abogad|contab|diseno|marketing|fotograf|arquitect|asesor|coach|agencia|profesional|service/]
    ];
    for (const [type, pattern] of tests) if (pattern.test(text)) return type;
    return 'general';
  }
  const slug = value => norm(value).replace(/[^a-z0-9]+/g, '').slice(0, 22);
  const unique = list => [...new Set(list.filter(Boolean))];
  function tr(lang, es, en) { return lang === 'en' ? en : es; }
  function fill(text, vars) { return text.replace(/\{(\w+)\}/g, (_, key) => vars[key] || ''); }
  function makeCard(title, description, details = []) { return { title, description, details }; }
  function baseContext(b, lang) {
    const type = detectType(b), profile = PROFILES[type];
    const audiences = {
      cafe: ['personas que buscan una pausa, una comida o un lugar de encuentro', 'people looking for a break, a meal or a place to meet'],
      fashion: ['personas que buscan prendas o accesorios acordes con su estilo y uso', 'people looking for clothing or accessories that fit their style and needs'],
      beauty: ['personas que buscan cuidado personal y orientación antes de reservar', 'people looking for personal care and guidance before booking'],
      services: ['personas o negocios que necesitan resolver una tarea con apoyo profesional', 'people or businesses that need professional help with a specific task'],
      health: ['personas que buscan información y atención responsable sobre bienestar', 'people seeking reliable information and responsible wellness services'],
      education: ['personas que desean aprender una habilidad o avanzar en sus estudios', 'people who want to learn a skill or progress in their studies'],
      tourism: ['personas que planean una salida, viaje o experiencia', 'people planning a trip, outing or experience'],
      technology: ['personas o equipos que necesitan resolver una tarea con tecnología', 'people or teams solving a task with technology'],
      home: ['personas que buscan objetos funcionales o decorativos para sus espacios', 'people looking for functional or decorative items for their spaces'],
      fitness: ['personas que desean moverse, entrenar o crear hábitos de actividad física', 'people who want to move, train or build activity habits'],
      general: ['personas que necesitan una solución concreta relacionada con la oferta', 'people who need a specific solution related to the offer']
    };
    return {
      type, profile,
      name: b.name || tr(lang, 'tu negocio', 'your business'),
      product: b.product || tr(lang, 'tu producto o servicio', 'your product or service'),
      audience: b.audience || audiences[type][lang === 'en' ? 1 : 0],
      description: b.description || '',
      sector: b.sector || profile.label[lang === 'en' ? 1 : 0],
      channel: b.channels || tr(lang, 'el canal principal del negocio', 'the business primary channel'),
      location: b.location || '',
      businessGoal: b.goal || tr(lang, 'fortalecer la presencia y atraer clientes', 'strengthen presence and attract customers'),
      budget: b.budget || tr(lang, 'presupuesto limitado', 'limited budget')
    };
  }
  function hashtags(b, product, type) {
    return unique([`#${slug(b.name)}`, `#${slug(b.sector)}`, `#${slug(product)}`, `#${({cafe:'cafeteria',fashion:'estilopersonal',beauty:'cuidadopersonal',services:'serviciosprofesionales',health:'bienestar',education:'aprendizaje',tourism:'experiencias',technology:'solucionesdigitales',home:'disenoparati',fitness:'vidasaludable',general:'negociolocal'})[type]}`]).filter(x => x.length > 1).slice(0, 5).join(' ');
  }
  function contentIdeas(ctx, f, lang, seed) {
    const angles = ctx.profile.angles;
    const count = Math.max(3, Math.min(8, Number(f.count) || 5));
    const start = seed % angles.length;
    const platform = f.platform || 'Instagram';
    const goal = f.goal || ctx.businessGoal;
    const format = /tiktok/i.test(platform) ? tr(lang, 'video vertical de 20–35 segundos', '20–35 second vertical video')
      : /reel/i.test(platform) ? tr(lang, 'reel vertical con demostración', 'vertical reel with a demonstration')
      : /historias|stories/i.test(platform) ? tr(lang, 'secuencia de 3 historias', '3-frame story sequence')
      : /facebook/i.test(platform) ? tr(lang, 'publicación con imagen o carrusel', 'image post or carousel')
      : /linkedin/i.test(platform) ? tr(lang, 'carrusel informativo o publicación profesional', 'informative carousel or professional post')
      : tr(lang, 'carrusel o reel corto', 'carousel or short reel');
    const cta = /venta|compra|sales|purchase/i.test(goal) ? tr(lang, 'Consulta disponibilidad y cómo realizar tu pedido.', 'Ask about availability and how to place an order.')
      : /seguidor|interacci|engagement|follower/i.test(goal) ? tr(lang, 'Guarda esta publicación y comparte tu opinión en comentarios.', 'Save this post and share your thoughts in the comments.')
      : /marca|reconocimiento|awareness/i.test(goal) ? tr(lang, 'Visita el perfil para conocer más sobre la marca.', 'Visit the profile to learn more about the brand.')
      : tr(lang, 'Escríbenos para recibir orientación sobre esta opción.', 'Message us to get guidance about this option.');
    const contextLine = ctx.description
      ? tr(lang, `Contexto utilizado: ${ctx.description}`, `Business context used: ${ctx.description}`)
      : tr(lang, `Enfoque: relaciona la idea con ${ctx.audience}.`, `Focus: connect the idea to ${ctx.audience}.`);
    const cards = [];
    for (let i = 0; i < count; i++) {
      const angle = angles[(start + i) % angles.length];
      const product = f.topic || ctx.product;
      const desc = fill(angle[1], { product });
      const copy = tr(lang,
        `En ${ctx.name}, queremos ayudarte a elegir ${product} de acuerdo con lo que necesitas. ${desc.split('.')[0]}.`,
        `At ${ctx.name}, we want to help you choose ${product} based on what you need. ${desc.split('.')[0]}.`);
      cards.push(makeCard(angle[0], desc, [
        tr(lang, `Público al que se dirige: ${ctx.audience}.`, `Intended audience: ${ctx.audience}.`),
        tr(lang, `Formato para ${platform}: ${format}.`, `Format for ${platform}: ${format}.`),
        tr(lang, `Cómo producirlo: ${contextLine} Abre con una pregunta real, muestra el producto o proceso y explica un beneficio que puedas comprobar.`, `How to produce it: ${contextLine} Open with a real question, show the product or process and explain a benefit you can verify.`),
        tr(lang, `Copy inicial: “${copy}”`, `Draft copy: “${copy}”`),
        tr(lang, `CTA: ${cta}`, `CTA: ${cta}`),
        tr(lang, `Hashtags: ${hashtags({name:ctx.name,sector:ctx.sector}, product, ctx.type)}`, `Hashtags: ${hashtags({name:ctx.name,sector:ctx.sector}, product, ctx.type)}`)
      ]));
    }
    return cards;
  }
  function copyIdeas(ctx, f, lang, seed) {
    const product = f.product || ctx.product;
    const objective = f.goal || ctx.businessGoal;
    const tone = f.tone || tr(lang, 'cercano y profesional', 'warm and professional');
    const frameworks = {
      cafe: lang === 'en'
        ? [['A small pause worth enjoying', `A good break can change the rhythm of your day. Discover ${product} at ${ctx.name} and choose the option that suits your moment.`], ['Made for your next visit', `Whether it is breakfast, a quick break or time with someone, ask us about ${product} and the options currently available.`], ['A closer look at the menu', `Not sure what to choose? We can explain the options around ${product} so you can decide based on your taste and occasion.`]]
        : [['Una pausa que vale la pena', `A veces, una buena pausa cambia el ritmo del día. Descubre ${product} en ${ctx.name} y elige la opción que encaje con tu momento.`], ['Tu próxima visita empieza aquí', `Ya sea para desayunar, hacer una pausa o compartir un rato, pregúntanos por ${product} y las opciones disponibles.`], ['Elige con buen criterio', `¿No sabes qué pedir? Te explicamos las opciones de ${product} para que elijas según tus gustos y la ocasión.`]],
      fashion: lang === 'en'
        ? [['Find a piece that works for you', `${product} can be styled around your routine. Ask ${ctx.name} about fit, available sizes and ways to combine it.`], ['One piece, more possibilities', `See how ${product} can work across different occasions. Save the ideas and ask us which pieces are currently available.`], ['Choose with confidence', `Before choosing ${product}, check measurements, materials and care details. We will share the confirmed information.`]]
        : [['Una pieza que encaja contigo', `${product} puede adaptarse a distintos momentos de tu rutina. Consulta en ${ctx.name} por tallas, ajuste y formas de combinarla.`], ['Más de una forma de llevarlo', `Descubre cómo integrar ${product} en diferentes ocasiones. Guarda las ideas y pregúntanos qué piezas están disponibles.`], ['Compra con información clara', `Antes de elegir ${product}, revisa medidas, materiales y cuidados. En ${ctx.name} te compartimos los datos confirmados.`]],
      beauty: lang === 'en'
        ? [['Know the service before booking', `Thinking about ${product}? At ${ctx.name}, ask about the process, appointment length and preparation before choosing a time.`], ['Your questions come first', `Every person and hair or skin need is different. Tell us what you are looking for and we will explain whether ${product} is a suitable option.`], ['Make room for self-care', `Plan your next appointment with clear information about ${product}, availability and aftercare recommendations.`]]
        : [['Conoce el servicio antes de reservar', `¿Estás pensando en ${product}? En ${ctx.name} puedes consultar cómo es el proceso, cuánto dura la cita y qué debes preparar.`], ['Primero resolvemos tus dudas', `Cada persona y necesidad de cuidado es distinta. Cuéntanos qué buscas y te explicamos si ${product} puede ser una opción adecuada.`], ['Organiza un momento para ti', `Planea tu próxima cita con información clara sobre ${product}, disponibilidad y recomendaciones posteriores al servicio.`]],
      services: lang === 'en'
        ? [['Move forward with a clear first step', `If you need help with ${product}, ${ctx.name} can explain the scope, information required and next step before you decide.`], ['Know what the service includes', `A good decision starts with a clear scope. Ask us what is included in ${product}, what is delivered and what falls outside the service.`], ['A practical answer to a real need', `Describe the challenge you want to solve. We will explain how ${product} works and whether it matches your situation.`]]
        : [['Empieza con un primer paso claro', `Si necesitas apoyo con ${product}, en ${ctx.name} podemos explicarte el alcance, la información necesaria y el siguiente paso antes de decidir.`], ['Ten claro qué incluye el servicio', `Una buena decisión comienza con un alcance definido. Consulta qué incluye ${product}, qué recibirás y qué queda por fuera del servicio.`], ['Una solución para una necesidad concreta', `Cuéntanos qué situación quieres resolver. Te explicamos cómo funciona ${product} y si corresponde a lo que necesitas.`]],
      health: lang === 'en'
        ? [['Information before a decision', `If you are considering ${product}, ask about the service scope, professional credentials and how to arrange a private consultation.`], ['Questions are part of good care', `Every situation is different. ${ctx.name} can clarify general service information and guide you to an appropriate professional consultation.`], ['A responsible first step', `Learn what ${product} involves and what questions to ask before booking. No result should be promised without an individual assessment.`]]
        : [['Información antes de decidir', `Si estás considerando ${product}, consulta el alcance del servicio, las credenciales profesionales y cómo solicitar una atención privada.`], ['Preguntar también es cuidarte', `Cada situación es diferente. En ${ctx.name} podemos aclarar información general del servicio y orientarte hacia una consulta profesional adecuada.`], ['Un primer paso responsable', `Conoce en qué consiste ${product} y qué preguntas conviene resolver antes de reservar. No se deben prometer resultados sin una valoración individual.`]],
      education: lang === 'en'
        ? [['Learn with a clear path', `Explore how ${product} is taught at ${ctx.name}, what topics are covered and what learning support is available.`], ['Turn a question into a skill', `What would you like to be able to do? Tell us your goal and we will explain whether ${product} fits your learning needs.`], ['A practical way to begin', `Review the format, schedule and requirements for ${product} before choosing your next learning step.`]]
        : [['Aprende con una ruta clara', `Conoce cómo se enseña ${product} en ${ctx.name}, qué temas se trabajan y qué acompañamiento de aprendizaje está disponible.`], ['Convierte una duda en una habilidad', `¿Qué te gustaría aprender a hacer? Cuéntanos tu objetivo y te explicamos si ${product} se ajusta a lo que buscas.`], ['Una forma práctica de comenzar', `Revisa la modalidad, los horarios y los requisitos de ${product} antes de elegir tu siguiente paso de aprendizaje.`]],
      tourism: lang === 'en'
        ? [['Plan an experience with details', `Explore ${product} with ${ctx.name}. Ask about dates, what is included, meeting points and conditions before booking.`], ['See what your day could look like', `Use a short itinerary to show the experience behind ${product}, including confirmed activities and practical details.`], ['Choose the right plan', `Tell us what kind of experience you want. We will explain which details of ${product} match your plans.`]]
        : [['Planea una experiencia con información clara', `Descubre ${product} con ${ctx.name}. Consulta fechas, inclusiones, punto de encuentro y condiciones antes de reservar.`], ['Así podría ser tu día', `Presenta un itinerario breve para mostrar la experiencia de ${product}, incluyendo actividades confirmadas y detalles prácticos.`], ['Elige el plan adecuado', `Cuéntanos qué tipo de experiencia buscas. Te explicamos qué aspectos de ${product} encajan con tus planes.`]],
      technology: lang === 'en'
        ? [['Solve a task more clearly', `See how ${product} can fit into your workflow. Explain the problem it addresses, supported features and setup requirements.`], ['A feature in everyday use', `Demonstrate one real task completed with ${product}. Use a practical example and mention any limitations.`], ['Check whether it fits', `Before choosing ${product}, review compatibility, support and the features your team actually needs.`]]
        : [['Resuelve una tarea con más claridad', `Muestra cómo ${product} puede encajar en tu trabajo. Explica qué problema atiende, sus funciones disponibles y los requisitos de uso.`], ['Una función en la vida real', `Demuestra una tarea concreta que se pueda realizar con ${product}. Usa un ejemplo práctico y menciona sus límites.`], ['Comprueba si es lo que necesitas', `Antes de elegir ${product}, revisa compatibilidad, soporte y las funciones que realmente necesita tu equipo.`]],
      home: lang === 'en'
        ? [['Made with a clear purpose', `Show the details, materials and uses of ${product}. Include only characteristics you can verify.`], ['Bring a space together', `Show how ${product} can be used in a real space, with dimensions and care information when available.`], ['A closer look at the craft', `Explain the process behind ${product} and the choices that shape its finish.`]]
        : [['Hecho para cumplir una función', `Muestra los detalles, materiales y usos de ${product}. Incluye solo características que puedas comprobar.`], ['Dale intención a un espacio', `Enseña cómo puede utilizarse ${product} en un espacio real, incluyendo medidas y cuidados cuando estén disponibles.`], ['Conoce el trabajo detrás de la pieza', `Explica el proceso de elaboración de ${product} y las decisiones que definen su acabado.`]],
      fitness: lang === 'en'
        ? [['Start with a realistic routine', `Show how ${product} fits into a manageable activity routine. Adapt suggestions to each person's level and avoid guaranteed outcomes.`], ['Technique before intensity', `Share one basic technique or preparation tip related to ${product}, with safety and appropriate guidance in mind.`], ['Progress through consistency', `Explain how to build a repeatable habit around ${product}, adjusting frequency to each person's capacity.`]]
        : [['Empieza con una rutina realista', `Muestra cómo ${product} puede integrarse en una rutina de actividad manejable. Adapta las sugerencias al nivel de cada persona y evita prometer resultados.`], ['La técnica antes que la intensidad', `Comparte una pauta básica de técnica o preparación relacionada con ${product}, teniendo en cuenta la seguridad y la orientación adecuada.`], ['La constancia construye el hábito', `Explica cómo crear un hábito sostenible alrededor de ${product}, ajustando la frecuencia a la capacidad de cada persona.`]],
      general: lang === 'en'
        ? [['A need your offer can address', `Explain the specific need connected to ${product}, how the offer works and who may find it useful.`], ['Help people choose', `Share three criteria for evaluating ${product} and explain what confirmed information customers should compare.`], ['A real question, a clear answer', `Answer a question customers ask about ${product}. If you do not know the answer, invite them to contact the business.`]]
        : [['Una necesidad que tu oferta puede atender', `Explica qué necesidad está relacionada con ${product}, cómo funciona la oferta y para quién puede ser útil.`], ['Ayuda a elegir con criterio', `Comparte tres aspectos para evaluar ${product} y explica qué información confirmada deberían comparar los clientes.`], ['Una pregunta real, una respuesta clara', `Responde una duda que los clientes planteen sobre ${product}. Si no conoces la respuesta, invítalos a consultar al negocio.`]]
    };
    const variants = frameworks[ctx.type] || frameworks.general;
    const ctas = lang === 'en'
      ? ['Message us for details and availability.','Ask a question before deciding.','Visit our profile to explore the options.']
      : ['Escríbenos para conocer detalles y disponibilidad.','Haznos tu pregunta antes de decidir.','Visita el perfil para explorar las opciones.'];
    return [0,1,2].map(i => {
      const variant = variants[(i + seed) % variants.length];
      const toneLine = tr(lang, `Tono solicitado: ${tone}. Mantén frases claras y evita afirmaciones que el negocio no haya confirmado.`, `Requested voice: ${tone}. Keep sentences clear and avoid claims the business has not confirmed.`);
      const audienceLine = tr(lang, `Público: ${ctx.audience}. Objetivo: ${objective}.`, `Audience: ${ctx.audience}. Objective: ${objective}.`);
      return makeCard(`${tr(lang, 'Copy', 'Copy')} ${i+1} · ${variant[0]}`, variant[1], [
        toneLine, audienceLine,
        tr(lang, `CTA: ${ctas[(i + seed) % ctas.length]}`, `CTA: ${ctas[(i + seed) % ctas.length]}`),
        tr(lang, `Hashtags: ${hashtags({name:ctx.name,sector:ctx.sector}, product, ctx.type)}`, `Hashtags: ${hashtags({name:ctx.name,sector:ctx.sector}, product, ctx.type)}`)
      ]);
    });
  }
  function hashtagIdeas(ctx, f, lang) {
    const product = f.product || ctx.product;
    const platform = f.platform || 'Instagram';
    const niche = {
      cafe: ['cafedeespecialidad','cafeteriaslocales','desayunos','experienciagastronomica'],
      fashion: ['modaindependiente','estilopersonal','outfits','modaLocal'],
      beauty: ['cuidadopersonal','peluqueria','bellezaresponsable','estilopersonal'],
      services: ['serviciosprofesionales','asesoriaprofesional','emprendimiento','negocioslocales'],
      health: ['bienestarinformado','saludresponsable','habitos saludables','orientacionprofesional'],
      education: ['aprendizajecontinuo','formacion','educacion','aprendealgo nuevo'],
      tourism: ['turismolocal','experiencias','viajes','cultur local'],
      technology: ['solucionesdigitales','tecnologia','transformaciondigital','productividad'],
      home: ['decoracion','hechoamano','disenodeinteriores','hogar'],
      fitness: ['entrenamiento','vidasaludable','actividadfisica','habitosactivos'],
      general: ['negociolocal','emprendimiento','compralocal','soluciones']
    };
    const cleanNiche = (niche[ctx.type] || niche.general).map(slug);
    const tags = [...new Set([
      slug(ctx.name), slug(product), slug(ctx.sector),
      ...cleanNiche,
      ctx.location ? slug(ctx.location) : '',
      /tiktok/i.test(platform) ? 'contenidocorto' : /linkedin/i.test(platform) ? 'networkingprofesional' : 'comunidad'
    ].filter(Boolean))].slice(0, 12).map(tag => `#${tag}`);
    const brand = `#${slug(ctx.name)}`;
    const productTag = `#${slug(product)}`;
    const sectorTag = `#${slug(ctx.sector)}`;
    const nicheTags = tags.filter(tag => ![brand, productTag, sectorTag].includes(tag));
    return [
      makeCard(tr(lang, 'Selección de hashtags', 'Suggested hashtag set'),
        tr(lang, `Selección relacionada con ${product}, el sector ${ctx.sector} y el perfil de ${ctx.name}. Revisa cada etiqueta y conserva solo las que describan de verdad la publicación.`, `A set related to ${product}, the ${ctx.sector} industry and ${ctx.name}. Review each tag and keep only those that genuinely describe the post.`),
        [tr(lang, `Marca: ${brand}.`, `Brand: ${brand}.`), tr(lang, `Producto o servicio: ${productTag}.`, `Product or service: ${productTag}.`), tr(lang, `Sector: ${sectorTag}.`, `Industry: ${sectorTag}.`), tr(lang, `Nicho y comunidad: ${nicheTags.join(' ')}.`, `Niche and community: ${nicheTags.join(' ')}.`), ...(ctx.location ? [tr(lang, `Ubicación: #${slug(ctx.location)}.`, `Location: #${slug(ctx.location)}.`)] : [])]),
      makeCard(tr(lang, 'Combinación lista para probar', 'Ready-to-test combination'),
        tr(lang, `Para una publicación sobre ${product} en ${platform}, combina la etiqueta de marca, una de producto, una de sector y dos o tres de nicho.`, `For a ${product} post on ${platform}, combine the brand tag, one product tag, one industry tag and two or three niche tags.`),
        [tags.slice(0, 7).join(' ')]),
      makeCard(tr(lang, 'Cómo utilizarlos mejor', 'How to use them effectively'),
        tr(lang, 'No uses exactamente el mismo bloque en todas las publicaciones. Alterna las etiquetas según el tema del contenido y evita etiquetas populares que no describan la oferta.', 'Do not use exactly the same block on every post. Rotate tags according to the content topic and avoid popular tags that do not describe the offer.'),
        [tr(lang, `En ${platform}, prioriza relevancia y claridad antes que cantidad. Comprueba que las etiquetas estén activas y sean apropiadas para tu público.`, `On ${platform}, prioritize relevance and clarity over quantity. Check that tags are active and appropriate for your audience.`)])
    ];
  }

  function persona(ctx, f, lang) {
    const personas = {
      cafe: ['Camila', 'la persona que busca una pausa práctica y agradable', 'Camila', 'a customer looking for a convenient and enjoyable break'],
      fashion: ['Valentina', 'la compradora que busca prendas versátiles para su rutina', 'Valentina', 'a shopper looking for versatile pieces for everyday life'],
      beauty: ['Mariana', 'la clienta que valora la confianza antes de reservar', 'Mariana', 'a customer who values trust before booking'],
      services: ['Andrés', 'el decisor que necesita claridad sobre el servicio', 'Andrés', 'a decision-maker who needs clarity about the service'],
      health: ['Laura', 'la persona que prioriza información responsable y privacidad', 'Laura', 'a person who prioritizes responsible information and privacy'],
      education: ['Sofía', 'la estudiante que busca avanzar con una ruta clara', 'Sofía', 'a learner looking for a clear path forward'],
      tourism: ['Daniel', 'el viajero que compara experiencias antes de reservar', 'Daniel', 'a traveler who compares experiences before booking'],
      technology: ['Diego', 'el profesional que busca resolver tareas con tecnología', 'Diego', 'a professional looking to solve tasks with technology'],
      home: ['Isabella', 'la persona que busca funcionalidad y estilo para sus espacios', 'Isabella', 'a person looking for function and style for their spaces'],
      fitness: ['Mateo', 'la persona que quiere crear hábitos de actividad sostenibles', 'Mateo', 'a person who wants to build sustainable activity habits'],
      general: ['Alex', 'el comprador que compara opciones antes de decidir', 'Alex', 'a buyer who compares options before deciding']
    };
    const profile = personas[ctx.type] || personas.general;
    const name = profile[lang === 'en' ? 2 : 0];
    const archetype = profile[lang === 'en' ? 3 : 1];
    const age = f.age && !/variada|por definir|mixed|not defined/i.test(f.age)
      ? f.age : tr(lang, 'rango de edad por validar con clientes reales', 'age range to validate with real customers');
    const need = f.need || ctx.profile.need[lang === 'en' ? 1 : 0];
    const values = f.values || ctx.profile.motivations[lang === 'en' ? 1 : 0];
    const context = f.context ? tr(lang, `Contexto aportado por el negocio: ${f.context}`, `Business-provided context: ${f.context}`) : '';
    return [
      makeCard(tr(lang, `Buyer Persona: ${name}`, `Buyer persona: ${name}`),
        tr(lang, `${name} es un perfil ficticio de trabajo: ${archetype}. Podría formar parte del público “${ctx.audience}” y mostrar interés en ${f.product || ctx.product}. Edad: ${age}. Este perfil es una hipótesis estratégica, no un resultado de investigación ni una descripción de una persona real.`, `${name} is a fictional working profile: ${archetype}. They may be part of the audience “${ctx.audience}” and show interest in ${f.product || ctx.product}. Age: ${age}. This is a strategic hypothesis, not research or a description of a real person.`),
        [tr(lang, `Necesidad principal: ${need}.`, `Primary need: ${need}.`), tr(lang, `Intereses y motivaciones posibles: ${values}.`, `Possible interests and motivations: ${values}.`), tr(lang, `Criterios de decisión: claridad de la oferta, confianza, facilidad de contacto y relación entre precio y valor.`, `Decision criteria: offer clarity, trust, ease of contact and perceived value for money.`), tr(lang, `Canales por explorar: ${ctx.channel}. Confirma en qué redes busca información antes de invertir tiempo o presupuesto.`, `Channels to explore: ${ctx.channel}. Confirm which social networks they use before investing time or budget.`), ...(context ? [context] : [])]),
      makeCard(tr(lang, 'Hábitos y comportamiento de compra', 'Shopping habits and purchase behavior'),
        tr(lang, `${name} probablemente compara alternativas y busca información suficiente antes de contactar a ${ctx.name}. El contenido debe ayudarle a resolver dudas sobre ${f.product || ctx.product}, sin asumir que ya conoce la marca.`, `${name} may compare alternatives and look for enough information before contacting ${ctx.name}. Content should help answer questions about ${f.product || ctx.product}, without assuming they already know the brand.`),
        [tr(lang, 'Qué puede frenar la compra: precio poco claro, falta de información, dudas sobre disponibilidad o incertidumbre sobre el proceso.', 'Potential purchase barriers: unclear pricing, missing information, availability questions or uncertainty about the process.'), tr(lang, 'Qué puede facilitarla: ejemplos verificables, preguntas frecuentes, condiciones transparentes y una forma sencilla de consultar.', 'What may help: verifiable examples, FAQs, transparent terms and an easy way to ask questions.')]),
      makeCard(tr(lang, 'Cómo conectar con este perfil', 'How to connect with this profile'),
        tr(lang, `Crea contenido que responda una pregunta concreta de ${name}, muestre cómo funciona ${f.product || ctx.product} y explique el siguiente paso para comprar, reservar o solicitar información.`, `Create content that answers one specific question from ${name}, shows how ${f.product || ctx.product} works and explains the next step to buy, book or request information.`),
        [tr(lang, `Prueba inicial: conversa con 5 clientes o prospectos y pregunta qué compararon, qué les generó confianza y qué información les faltó.`, `Initial validation: talk with five customers or prospects and ask what they compared, what built trust and what information was missing.`), tr(lang, `Usa las respuestas reales para ajustar mensajes, formatos y canales.`, `Use real answers to refine messages, formats and channels.`)])
    ];
  }
  function smart(ctx, f, lang) {
    const period = f.time || tr(lang, '30 días', '30 days');
    const target = f.target || tr(lang, '[define una cantidad después de conocer tu línea base]', '[set a number after establishing your baseline]');
    const goal = f.goal || ctx.businessGoal || tr(lang, 'atraer nuevos clientes', 'attract new customers');
    const resources = f.resources || ctx.budget;
    const metric = /venta|compra|sales|purchase/i.test(goal)
      ? tr(lang, 'pedidos o ventas confirmadas', 'confirmed orders or sales')
      : /seguidor|interacci|engagement|follower/i.test(goal)
        ? tr(lang, 'interacciones relevantes o nuevos seguidores del público objetivo', 'relevant engagements or new followers from the target audience')
        : tr(lang, 'consultas calificadas o solicitudes de información', 'qualified inquiries or information requests');
    const execution = {
      cafe: tr(lang, `Publica el producto o menú protagonista, muestra una ocasión de consumo y facilita consultar disponibilidad o realizar pedidos por ${ctx.channel}.`, `Feature the selected item or menu, show a real consumption occasion and make it easy to check availability or order through ${ctx.channel}.`),
      fashion: tr(lang, `Prepara combinaciones con prendas disponibles, aclara tallas y medidas, y dirige las consultas de compra a ${ctx.channel}.`, `Create combinations with available pieces, clarify sizes and measurements, and direct purchase inquiries to ${ctx.channel}.`),
      beauty: tr(lang, `Explica el proceso del servicio, comparte información real sobre preparación y cuidados, y facilita solicitar una cita por ${ctx.channel}.`, `Explain the service process, share accurate preparation and aftercare information, and make it easy to request an appointment through ${ctx.channel}.`),
      services: tr(lang, `Publica una guía sobre un problema que ${ctx.product} resuelve, define el alcance del servicio y ofrece un siguiente paso de consulta por ${ctx.channel}.`, `Publish a guide about a problem ${ctx.product} addresses, define the service scope and offer a clear next step for an inquiry through ${ctx.channel}.`),
      health: tr(lang, `Comparte contenido educativo responsable sobre el servicio, presenta credenciales verificables y dirige consultas individuales a un canal privado.`, `Share responsible educational content about the service, present verifiable credentials and direct individual questions to a private channel.`),
      education: tr(lang, `Publica una mini lección relacionada con ${ctx.product}, explica el programa y facilita solicitar información sobre horarios y requisitos.`, `Publish a mini-lesson related to ${ctx.product}, explain the program and make it easy to ask about schedules and requirements.`),
      tourism: tr(lang, `Muestra una experiencia o recorrido real, aclara inclusiones y condiciones, y facilita consultar fechas y cupos por ${ctx.channel}.`, `Show a real experience or route, clarify inclusions and terms, and make it easy to ask about dates and availability through ${ctx.channel}.`),
      technology: tr(lang, `Demuestra una función de ${ctx.product} con un caso de uso, aclara compatibilidad y ofrece una demostración o consulta inicial.`, `Demonstrate a feature of ${ctx.product} with a use case, clarify compatibility and offer a demo or initial inquiry.`),
      home: tr(lang, `Muestra ${ctx.product} en un espacio real, incluye medidas y materiales confirmados, y facilita consultar disponibilidad o personalización.`, `Show ${ctx.product} in a real space, include confirmed dimensions and materials, and make it easy to ask about availability or customization.`),
      fitness: tr(lang, `Comparte una rutina introductoria adaptable, explica niveles y condiciones, y facilita solicitar orientación sin prometer resultados físicos.`, `Share an adaptable introductory routine, explain levels and terms, and make it easy to request guidance without promising physical results.`),
      general: tr(lang, `Crea una publicación que explique una necesidad relacionada con ${ctx.product}, muestra cómo funciona la oferta y propone una acción concreta para consultar.`, `Create a post explaining a need related to ${ctx.product}, show how the offer works and suggest one clear action to inquire.`)
    };
    return [
      makeCard(tr(lang, 'Objetivo SMART propuesto', 'Suggested SMART objective'),
        tr(lang, `Durante ${period}, ${ctx.name} buscará ${goal.toLowerCase()} mediante acciones centradas en ${ctx.product}, con la meta de alcanzar ${target}. El indicador principal será ${metric}.`, `Over ${period}, ${ctx.name} will aim to ${goal.toLowerCase()} through actions focused on ${ctx.product}, with a target of ${target}. The main indicator will be ${metric}.`),
        [tr(lang, 'Específico: concreta el resultado y la oferta que se va a impulsar.', 'Specific: define the outcome and the offer to promote.'),
         tr(lang, `Medible: registra ${metric}; fija la cifra final usando el promedio o línea base actual.`, `Measurable: track ${metric}; set the final number using the current baseline.`),
         tr(lang, `Alcanzable: ajusta la meta a los recursos disponibles (${resources}), la capacidad de atención y la frecuencia de publicación.`, `Achievable: align the target with available resources (${resources}), service capacity and publishing frequency.`),
         tr(lang, `Relevante: conecta el objetivo con ${ctx.product} y la prioridad comercial del negocio.`, `Relevant: connect the objective to ${ctx.product} and the business priority.`),
         tr(lang, `Temporal: revisa el avance cada semana durante ${period}.`, `Time-bound: review progress weekly over ${period}.`)]),
      makeCard(tr(lang, 'Plan de ejecución', 'Execution plan'),
        execution[ctx.type] || execution.general,
        [tr(lang, `Semana 1: prepara el mensaje, la oferta y las respuestas a preguntas frecuentes para ${ctx.audience}.`, `Week 1: prepare the message, offer and answers to common questions for ${ctx.audience}.`),
         tr(lang, `Semanas siguientes: publica dos piezas por semana en ${ctx.channel} y utiliza una llamada a la acción medible.`, `Following weeks: publish two pieces per week on ${ctx.channel} and use a measurable call to action.`),
         tr(lang, `Seguimiento: registra ${metric} en una hoja sencilla y compara el avance con la meta ${target}.`, `Tracking: record ${metric} in a simple sheet and compare progress with the target ${target}.`)])
    ];
  }
  function promotions(ctx, f, lang, seed) {
    const options = ctx.profile.promo;
    const product = f.product || ctx.product;
    const goal = f.goal || ctx.businessGoal;
    const budget = f.budget || ctx.budget;
    const promotionType = f.type || tr(lang, 'oferta especial', 'special offer');
    const execution = {
      cafe: tr(lang, 'Combina un producto principal con un acompañamiento de costo controlado. Presenta el precio total y el horario de disponibilidad.', 'Pair a main item with a cost-controlled add-on. Show the total price and availability hours.'),
      fashion: tr(lang, 'Arma una selección de prendas que se complementen. Indica tallas, colores y unidades disponibles antes de anunciar la oferta.', 'Build a selection of complementary pieces. Confirm sizes, colors and quantities before announcing the offer.'),
      beauty: tr(lang, 'Agrupa servicios compatibles en una experiencia con duración, alcance y precio transparentes. Deja claro qué no está incluido.', 'Bundle compatible services into an experience with transparent duration, scope and price. State what is not included.'),
      services: tr(lang, 'Ofrece un paquete por etapas con entregables definidos. Si incluyes una sesión inicial, aclara su duración y alcance.', 'Offer a staged package with defined deliverables. If you include an introductory session, state its duration and scope.'),
      health: tr(lang, 'Prioriza una charla educativa o un recurso informativo. No promociones resultados clínicos ni descuentos que condicionen una decisión de salud.', 'Prioritize an educational session or information resource. Do not promote clinical outcomes or discounts that pressure healthcare decisions.'),
      education: tr(lang, 'Ofrece una clase de muestra, una sesión informativa o un paquete de módulos con temario y requisitos claros.', 'Offer a sample class, an information session or a module bundle with a clear syllabus and requirements.'),
      tourism: tr(lang, 'Crea una fecha o salida temática con inclusiones, duración, punto de encuentro, cupos y condiciones confirmadas.', 'Create a themed date or trip with confirmed inclusions, duration, meeting point, capacity and terms.'),
      technology: tr(lang, 'Ofrece una demostración guiada o paquete de configuración inicial. Especifica compatibilidad, soporte y funciones incluidas.', 'Offer a guided demo or initial setup package. Specify compatibility, support and included features.'),
      home: tr(lang, 'Presenta un conjunto de piezas complementarias o personalización sencilla. Confirma materiales, medidas y tiempos de elaboración.', 'Present a set of complementary items or simple customization. Confirm materials, dimensions and production times.'),
      fitness: tr(lang, 'Ofrece una sesión de introducción o un paquete de clases con nivel, duración y condiciones definidos. Evita prometer resultados físicos.', 'Offer an introductory session or class package with a defined level, duration and terms. Avoid promising physical results.'),
      general: tr(lang, 'Diseña un paquete complementario o beneficio de primera compra que sea fácil de explicar y sostenible para el margen.', 'Design a complementary bundle or first-purchase benefit that is easy to explain and sustainable for margins.')
    };
    return [0,1,2].map(i => {
      const mechanic = options[(i + seed) % options.length];
      const lowBudget = /muy bajo|bajo|limited|low/i.test(budget);
      return makeCard(
        tr(lang, `Propuesta ${i+1}: ${mechanic}`, `Proposal ${i+1}: ${mechanic}`),
        tr(lang, `Promoción de tipo ${promotionType} para ${product}, orientada a ${goal}. La mecánica debe ser sencilla, tener una fecha de inicio y cierre, y comunicar el beneficio sin ocultar condiciones.`, `A ${promotionType.toLowerCase()} for ${product}, designed to ${goal}. Keep the mechanics simple, set start and end dates and communicate the benefit without hiding conditions.`),
        [execution[ctx.type] || execution.general,
         tr(lang, `Cómo implementarla: define el beneficio exacto, el público elegible, la vigencia, las unidades disponibles y una respuesta para preguntas frecuentes.`, `How to implement: define the exact benefit, eligible audience, validity, available quantity and an answer to common questions.`),
         lowBudget
           ? tr(lang, `Versión de bajo costo: utiliza una publicación orgánica en ${ctx.channel} y mensajes directos a personas que ya han mostrado interés.`, `Low-cost version: use an organic post on ${ctx.channel} and direct messages to people who have already shown interest.`)
           : tr(lang, `Comunicación: prepara una pieza principal y una adaptación para ${ctx.channel}; mantén el mismo precio y condiciones en todos los canales.`, `Communication: prepare a main asset and an adaptation for ${ctx.channel}; keep price and terms consistent across channels.`),
         tr(lang, `Antes de publicar, comprueba costos, margen y capacidad para atender la demanda. Presupuesto disponible: ${budget}.`, `Before publishing, check costs, margin and capacity to meet demand. Available budget: ${budget}.`)]
      );
    });
  }
  function loyalty(ctx, f, lang, seed) {
    const options = ctx.profile.loyalty;
    const customer = f.customer || tr(lang, 'clientes actuales', 'existing customers');
    const goal = f.goal || tr(lang, 'fomentar la recompra y las recomendaciones', 'encourage repeat purchases and referrals');
    const mechanics = {
      cafe: tr(lang, 'Entrega un sello por compra elegible y define cuántos sellos se necesitan para obtener un beneficio de bajo costo, como una bebida pequeña o un complemento.', 'Give one stamp for each eligible purchase and define how many stamps earn a low-cost benefit, such as a small drink or add-on.'),
      fashion: tr(lang, 'Ofrece acceso anticipado a una selección nueva y asesoría para combinar prendas disponibles. No prometas reservar inventario sin confirmación.', 'Offer early access to a new selection and styling advice for available items. Do not promise to hold inventory without confirmation.'),
      beauty: tr(lang, 'Programa un mensaje de seguimiento después de la cita, comparte cuidados generales adecuados al servicio y permite reservar nuevamente sin presión.', 'Schedule a follow-up message after the appointment, share general care guidance relevant to the service and make rebooking easy without pressure.'),
      services: tr(lang, 'Después de entregar el trabajo, envía una guía breve de próximos pasos y ofrece una revisión de seguimiento con alcance definido.', 'After delivering the work, send a short next-steps guide and offer a follow-up review with a clearly defined scope.'),
      health: tr(lang, 'Ofrece seguimiento privado solo con consentimiento, protege la información personal y comparte material general revisado por profesionales.', 'Offer private follow-up only with consent, protect personal information and share general material reviewed by qualified professionals.'),
      education: tr(lang, 'Crea una ruta de continuidad con recursos complementarios, una sesión de preguntas y recomendaciones del siguiente nivel.', 'Create a continuation path with complementary resources, a Q&A session and recommendations for the next learning level.'),
      tourism: tr(lang, 'Envía una guía útil después de la experiencia y ofrece información anticipada de nuevas fechas o recorridos similares.', 'Send a useful guide after the experience and offer early information about new dates or similar tours.'),
      technology: tr(lang, 'Comparte consejos de uso, una guía de funciones y un canal claro para resolver dudas después de la compra o implementación.', 'Share usage tips, a feature guide and a clear support channel after purchase or implementation.'),
      home: tr(lang, 'Incluye una guía de cuidado de la pieza y comparte ideas de uso o combinación relacionadas con el producto adquirido.', 'Include a care guide for the item and share ideas for using or styling the purchased product.'),
      fitness: tr(lang, 'Propón una revisión periódica de la rutina y recursos de técnica adecuados al nivel de la persona, sin prometer cambios físicos.', 'Offer periodic routine reviews and technique resources suited to the person’s level, without promising physical changes.'),
      general: tr(lang, 'Envía un agradecimiento poscompra, responde dudas y comparte una recomendación útil relacionada con lo que la persona adquirió.', 'Send a post-purchase thank-you, answer questions and share a useful recommendation related to the purchase.')
    };
    return [0,1,2].map(i => {
      const strategy = options[(i + seed) % options.length];
      return makeCard(
        tr(lang, `Estrategia ${i+1}: ${strategy}`, `Strategy ${i+1}: ${strategy}`),
        tr(lang, `Diseña esta acción para ${customer}. Su propósito es ${goal}. Adáptala a ${ctx.product} y a la capacidad operativa de ${ctx.name}.`, `Design this action for ${customer}. Its purpose is to ${goal}. Adapt it to ${ctx.product} and the operating capacity of ${ctx.name}.`),
        [mechanics[ctx.type] || mechanics.general,
         tr(lang, `Implementación: define quién participa, el beneficio, la vigencia y quién responderá las consultas por ${ctx.channel}.`, `Implementation: define eligibility, the benefit, validity and who will answer inquiries through ${ctx.channel}.`),
         tr(lang, `Presupuesto: ${ctx.budget}. Comienza con una versión sencilla y amplíala solo si puedes sostenerla.`, `Budget: ${ctx.budget}. Start with a simple version and expand only if you can sustain it.`)]
      );
    });
  }

  function brandVoice(ctx, f, lang) {
    const personality = f.personality || tr(lang, 'cercana y confiable', 'approachable and trustworthy');
    const values = f.values || tr(lang, 'claridad, confianza y compromiso', 'clarity, trust and commitment');
    return [makeCard(tr(lang, 'Personalidad de marca', 'Brand personality'), tr(lang, `${ctx.name} puede expresarse como una marca ${personality.toLowerCase()}. Esta personalidad debe notarse en la atención, las publicaciones y la forma de explicar ${ctx.product}.`, `${ctx.name} can communicate as a ${personality.toLowerCase()} brand. This personality should be consistent in customer service, posts and the way ${ctx.product} is explained.`), [tr(lang, `Valores que conviene demostrar: ${values}.`, `Values to demonstrate: ${values}.`), tr(lang, 'Tono recomendado: frases claras, ejemplos concretos, beneficios verificables y una invitación amable a conversar.', 'Recommended voice: clear sentences, concrete examples, verifiable benefits and a friendly invitation to talk.'), tr(lang, 'Evita: exageraciones, promesas absolutas y tecnicismos que no ayuden a decidir.', 'Avoid: exaggerations, absolute promises and jargon that does not help people decide.')]), makeCard(tr(lang, 'Ejemplo de comunicación', 'Example of brand communication'), tr(lang, `“En ${ctx.name} creemos que elegir ${ctx.product} debe ser sencillo. Te explicamos las opciones, resolvemos tus preguntas y te ayudamos a encontrar la alternativa que encaje con lo que necesitas.”`, `“At ${ctx.name}, we believe choosing ${ctx.product} should be simple. We explain the options, answer your questions and help you find the alternative that fits your needs.”`), [tr(lang, `Palabras que pueden guiar la comunicación: ${values}.`, `Words that can guide communication: ${values}.`), tr(lang, `Canal prioritario: ${ctx.channel}.`, `Priority channel: ${ctx.channel}.`)])];
  }
  function branding(ctx, f, lang) {
    const difference = f.diff || (ctx.description ? ctx.description : tr(lang, 'la atención y la forma de resolver la necesidad del cliente', 'the service experience and how the customer need is addressed'));
    const palettes = {
      cafe: tr(lang, 'Azul profundo #183B56, azul claro #DCE8FF y blanco #FFFFFF: comunica calma y calidad con una identidad coherente.', 'Deep blue #183B56, light blue #DCE8FF and white #FFFFFF: communicates calm and quality with a consistent identity.'),
      fashion: tr(lang, 'Azul noche #172A4A, azul claro #DCE8FF y blanco #FFFFFF: deja que las prendas sean protagonistas.', 'Midnight blue #172A4A, light blue #DCE8FF and white #FFFFFF: lets the clothing remain the focus.'),
      beauty: tr(lang, 'Azul profundo #203B68, azul hielo #EAF2FA y blanco #FFFFFF: proyecta cuidado y confianza con sobriedad.', 'Deep blue #203B68, ice blue #EAF2FA and white #FFFFFF: conveys care and trust with restraint.'),
      services: tr(lang, 'Azul marino #142344, azul claro #DCE8FF y blanco #FFFFFF: refuerza claridad y profesionalismo.', 'Navy #142344, light blue #DCE8FF and white #FFFFFF: reinforces clarity and professionalism.'),
      health: tr(lang, 'Azul medio #3566A8, azul hielo #EAF2FA y blanco #FFFFFF: mantiene una comunicación serena y legible.', 'Medium blue #3566A8, ice blue #EAF2FA and white #FFFFFF: keeps communication calm and readable.'),
      education: tr(lang, 'Azul cobalto #2455D6, gris claro #EDF1F7 y blanco #FFFFFF: transmite estructura y aprendizaje.', 'Cobalt blue #2455D6, light gray #EDF1F7 and white #FFFFFF: communicates structure and learning.'),
      tourism: tr(lang, 'Azul océano #174A73, azul cielo #DCEEFF y blanco #FFFFFF: sugiere amplitud y confianza.', 'Ocean blue #174A73, sky blue #DCEEFF and white #FFFFFF: suggests openness and trust.'),
      technology: tr(lang, 'Azul noche #101F3D, azul eléctrico #3974E8 y blanco #FFFFFF: comunica precisión e innovación.', 'Night blue #101F3D, electric blue #3974E8 and white #FFFFFF: communicates precision and innovation.'),
      home: tr(lang, 'Azul pizarra #344B68, azul claro #E5EEFF y blanco #FFFFFF: equilibra funcionalidad y diseño.', 'Slate blue #344B68, light blue #E5EEFF and white #FFFFFF: balances function and design.'),
      fitness: tr(lang, 'Azul profundo #18365D, azul claro #BFD5F4 y blanco #FFFFFF: transmite energía controlada y confianza.', 'Deep blue #18365D, light blue #BFD5F4 and white #FFFFFF: conveys focused energy and trust.'),
      general: tr(lang, 'Azul marino #142344, azul claro #DCE8FF y blanco #FFFFFF: es una base versátil y profesional.', 'Navy #142344, light blue #DCE8FF and white #FFFFFF: a versatile, professional foundation.')
    };
    return [
      makeCard(tr(lang, 'Propuesta de valor', 'Value proposition'),
        tr(lang, `${ctx.name} ayuda a ${ctx.audience} a resolver una necesidad relacionada con ${ctx.product}, mediante ${difference}. Ajusta esta frase para que refleje únicamente fortalezas que el negocio pueda demostrar.`, `${ctx.name} helps ${ctx.audience} address a need related to ${ctx.product} through ${difference}. Refine this statement so it reflects only strengths the business can prove.`),
        [tr(lang, 'Diferenciación: elige un atributo concreto que el cliente pueda experimentar, como asesoría, personalización o claridad del proceso.', 'Differentiation: choose a concrete attribute customers can experience, such as guidance, personalization or process clarity.')]),
      makeCard(tr(lang, 'Dirección visual y paleta', 'Visual direction and palette'),
        tr(lang, `Para ${ctx.type === 'general' ? ctx.sector : ctx.profile.label[lang === 'en' ? 1 : 0]}, prueba esta combinación: ${palettes[ctx.type] || palettes.general}`, `For ${ctx.type === 'general' ? ctx.sector : ctx.profile.label[lang === 'en' ? 1 : 0]}, try this combination: ${palettes[ctx.type] || palettes.general}`),
        [tr(lang, 'Tipografía: una familia sans serif legible para títulos y textos; utiliza como máximo dos pesos.', 'Typography: one readable sans-serif family for headings and body; use no more than two weights.'), tr(lang, 'Sistema gráfico: define márgenes, estilo de imágenes y ubicación fija del logotipo.', 'Graphic system: define spacing, image style and consistent logo placement.')]),
      makeCard(tr(lang, 'Reconocimiento de marca', 'Brand recognition'),
        tr(lang, `Repite el mismo mensaje central sobre ${ctx.product} en la biografía, las publicaciones principales, los materiales de venta y las respuestas frecuentes.`, `Repeat the same core message about ${ctx.product} in the bio, key posts, sales materials and frequently asked questions.`),
        [tr(lang, `Mantén un tono ${f.personality || tr(lang, 'claro y cercano', 'clear and approachable')} y utiliza fotografías que muestren el producto o proceso real.`, `Keep a ${f.personality || tr(lang, 'clear and approachable', 'clear and approachable')} voice and use photographs that show the real product or process.`)])
    ];
  }
  function campaign(ctx, f, lang, seed) {
    const idea = ctx.profile.campaign;
    const duration = f.duration || tr(lang, '2 semanas', '2 weeks');
    const goal = f.goal || ctx.businessGoal;
    const focus = f.focus || ctx.product;
    const channel = f.channel || ctx.channel;
    const budget = f.budget || ctx.budget;
    const channelFormat = /tiktok|reel/i.test(channel) ? tr(lang, 'videos verticales demostrativos y respuestas a preguntas', 'vertical demos and question-response videos')
      : /whatsapp/i.test(channel) ? tr(lang, 'catálogo breve, estados y mensajes de seguimiento solicitados por el cliente', 'a concise catalogue, status updates and customer-requested follow-ups')
      : /linkedin/i.test(channel) ? tr(lang, 'publicaciones educativas, casos verificables y documentos breves', 'educational posts, verifiable cases and short documents')
      : tr(lang, 'publicaciones explicativas, carruseles y secuencias de historias', 'explanatory posts, carousels and story sequences');
    const sectorAction = {
      cafe: tr(lang, 'Graba la preparación real de un producto, muestra una ocasión de consumo y facilita consultar el menú o hacer un pedido.', 'Film the real preparation of an item, show a consumption occasion and make it easy to view the menu or place an order.'),
      fashion: tr(lang, 'Presenta combinaciones con prendas disponibles, responde dudas de tallas y muestra detalles reales de las piezas.', 'Show combinations using available pieces, answer sizing questions and show real product details.'),
      beauty: tr(lang, 'Explica el proceso de reserva, presenta al equipo con autorización y aclara expectativas y cuidados del servicio.', 'Explain the booking process, introduce the team with permission and clarify service expectations and aftercare.'),
      services: tr(lang, 'Publica una guía que ayude a reconocer el problema, explica el alcance del servicio y ofrece una consulta inicial definida.', 'Publish a guide to identify the problem, explain the service scope and offer a clearly defined initial consultation.'),
      health: tr(lang, 'Comparte información general responsable, credenciales verificables y una vía privada para resolver dudas.', 'Share responsible general information, verifiable credentials and a private way to ask questions.'),
      education: tr(lang, 'Comparte una mini lección, presenta el método de enseñanza y facilita conocer el programa y sus requisitos.', 'Share a mini-lesson, introduce the teaching method and make the syllabus and requirements easy to review.'),
      tourism: tr(lang, 'Muestra un recorrido real, informa inclusiones y condiciones y facilita consultar fechas y disponibilidad.', 'Show a real route, explain inclusions and terms and make dates and availability easy to check.'),
      technology: tr(lang, 'Demuestra una función con un caso de uso, explica compatibilidad y muestra cómo empezar.', 'Demonstrate a feature with a use case, explain compatibility and show how to get started.'),
      home: tr(lang, 'Muestra el producto en un espacio real, explica materiales confirmados y comparte opciones de cuidado.', 'Show the product in a real space, explain confirmed materials and share care options.'),
      fitness: tr(lang, 'Publica una rutina introductoria adaptable, explica niveles y facilita una sesión de orientación.', 'Publish an adaptable introductory routine, explain levels and offer an orientation session.'),
      general: tr(lang, 'Explica una necesidad concreta, muestra cómo encaja la oferta y facilita una consulta o compra.', 'Explain a specific need, show how the offer fits and make it easy to inquire or buy.')
    };
    return [
      makeCard(tr(lang, 'Concepto y mensaje central', 'Campaign concept and core message'),
        tr(lang, `${idea} Producto o servicio protagonista: ${focus}. Objetivo: ${goal}. Mensaje principal: “${ctx.name} te ayuda a conocer ${focus} y elegir con información clara, según lo que necesitas.”`, `${idea} Featured offer: ${focus}. Objective: ${goal}. Core message: “${ctx.name} helps you understand ${focus} and choose with clear information based on your needs.”`),
        [tr(lang, `Público prioritario: ${ctx.audience}.`, `Priority audience: ${ctx.audience}.`), sectorAction[ctx.type] || sectorAction.general]),
      makeCard(tr(lang, 'Secuencia de contenidos', 'Content sequence'),
        tr(lang, `Duración: ${duration}. Inicio: plantea una pregunta frecuente o una necesidad. Desarrollo: demuestra cómo funciona ${focus} y aclara sus características confirmadas. Cierre: responde objeciones y dirige a una acción concreta.`, `Duration: ${duration}. Start: introduce a common question or need. Middle: demonstrate how ${focus} works and clarify confirmed features. Close: answer objections and direct people to one clear action.`),
        [tr(lang, `Formato recomendado para ${channel}: ${channelFormat}.`, `Recommended format for ${channel}: ${channelFormat}.`), tr(lang, `Frecuencia inicial: 2 publicaciones por semana y 2 secuencias breves de historias, ajustadas a la capacidad real del negocio.`, `Starting cadence: 2 posts per week and 2 short story sequences, adjusted to the business's actual capacity.`)]),
      makeCard(tr(lang, 'Activación y llamada a la acción', 'Activation and call to action'),
        tr(lang, `Prepara respuestas a consultas sobre ${focus}, precio, disponibilidad y condiciones. Utiliza una sola acción principal: solicitar información, reservar o realizar un pedido, según corresponda.`, `Prepare answers to questions about ${focus}, price, availability and terms. Use one primary action: request information, book or place an order, as appropriate.`),
        [tr(lang, `Presupuesto: ${budget}. Prioriza formatos orgánicos y reutiliza cada contenido en ${channel} cuando sea posible.`, `Budget: ${budget}. Prioritize organic formats and repurpose each piece on ${channel} where possible.`), tr(lang, 'Antes de lanzar: confirma inventario o capacidad de servicio, precios, fechas y quién responderá los mensajes.', 'Before launch: confirm stock or service capacity, prices, dates and who will answer messages.')])
    ];
  }
  function generate(tool, business, form, language, seed = 0) {
    const lang = language === 'en' ? 'en' : 'es';
    const ctx = baseContext(business || {}, lang);
    const f = form || {};
    let cards;
    switch (tool) {
      case 'content': cards = contentIdeas(ctx, f, lang, seed); break;
      case 'copy': cards = copyIdeas(ctx, f, lang, seed); break;
      case 'hashtags': cards = hashtagIdeas(ctx, f, lang); break;
      case 'persona': cards = persona(ctx, f, lang); break;
      case 'smart': cards = smart(ctx, f, lang); break;
      case 'promo': cards = promotions(ctx, f, lang, seed); break;
      case 'loyalty': cards = loyalty(ctx, f, lang, seed); break;
      case 'brandvoice': cards = brandVoice(ctx, f, lang); break;
      case 'brand': cards = branding(ctx, f, lang); break;
      case 'campaign': cards = campaign(ctx, f, lang, seed); break;
      default: throw new Error('Unknown marketing tool');
    }
    return { title: tool, cards, source: 'local-library', type: ctx.type, created: new Date().toISOString() };
  }
  return { generate, detectType, profiles: Object.keys(PROFILES) };
});
