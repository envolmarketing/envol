'use strict';
const $ = id => document.getElementById(id);
const STORAGE = { business: 'envol_business_v1', saved: 'envol_saved_v1', lang: 'envol_lang_v1' };
const safeRead = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch (_) { return fallback; } };
const safeGet = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
const safeRemove = key => { try { localStorage.removeItem(key); } catch (_) {} };
let lang = safeGet(STORAGE.lang) === 'en' ? 'en' : 'es';
let business = safeRead(STORAGE.business, null);
let saved = safeRead(STORAGE.saved, []);
if (!Array.isArray(saved)) saved = [];
let lastResults = Object.create(null);
let generationCount = 0;
const NAMES = {
  content: 'Ideas de contenido', copy: 'Copies publicitarios', hashtags: 'Hashtags', persona: 'Buyer Persona', smart: 'Objetivos SMART',
  promo: 'Promociones', loyalty: 'Fidelización', brandvoice: 'Personalidad de marca', brand: 'Identidad de marca', campaign: 'Campañas de marketing'
};
const EN = {
  workspace:'Your workspace',mobileMenu:'Menu',home:'Home',business:'My business',content:'Content ideas',smart:'SMART objectives',promo:'Promotions',loyalty:'Customer loyalty',brand:'Brand identity',campaign:'Campaigns',saved:'Saved ideas',sidefoot:'Marketing planning and creation',
  localMode:'Free local generation',editBusiness:'Edit my business',heroEyebrow:'MARKETING TOOLS FOR SMALL BUSINESSES',heroTitle:'Your business has potential. Turn your ideas into action.',heroSub:'Plan your marketing, create content and find practical ways to attract and retain customers. Free tools for small businesses and entrepreneurs.',start:'Get started',discover:'Explore tools',benefit1:'Simple to use',benefit1p:'Clear guidance without needing professional marketing knowledge.',benefit2:'Business-specific ideas',benefit2p:'Recommendations shaped by your products, industry and audience.',benefit3:'Everything in one place',benefit3p:'Organize, edit, copy and save the proposals you like best.',tools:'TOOLS',toolsTitle:'What would you like to work on today?',toolsSub:'Choose a tool and turn your ideas into practical next steps.',businessP:'Add your business once and reuse its details.',contentP:'Post ideas, reels, stories and practical content angles.',copyTools:'Advertising copy',copyToolsP:'Persuasive text adapted to your product and channel.',hashtags:'Hashtags',hashtagsP:'Tags related to your product, industry and audience.',hashtagsEyebrow:'DISCOVERY AND REACH',hashtagsSub:'Create relevant tag groups for your product, industry and channel.',hashtagsTopic:'Product, service or topic',hashtagsPlatform:'Social network',generateHashtags:'Generate hashtags',personaP:'Understand who you want to reach and what matters to them.',smartP:'Turn intentions into clear, measurable objectives.',promoP:'Design offers and commercial activities.',loyaltyP:'Strengthen relationships with your customers.',brandVoice:'Brand personality',brandVoiceP:'Define your brand voice and how it communicates.',brandP:'Build a consistent and recognizable identity.',campaignP:'Create a complete campaign proposal.',savedP:'Review the proposals you have saved.',how:'HOW IT WORKS',howTitle:'From idea to action',step1:'01 · Tell us',step1p:'Share what your business offers, who it serves and what you want to achieve.',step2:'02 · Explore',step2p:'Choose a tool and generate ideas tailored to your business.',step3:'03 · Make it yours',step3p:'Edit, copy and save the proposals that fit your brand.',footer:'Marketing planning and creation tools',localEngineNotice:'Envol Marketing uses an internal library of strategies and personalization rules. It does not connect to an external AI service and requires no API keys.',
  startingPoint:'YOUR STARTING POINT',businessSub:'Complete this information once. We will reuse it across your tools.',notSaved:'NOT SAVED YET',businessName:'Business name',industry:'Industry',product:'Main product or service',description:'Business description',location:'Location (optional)',audience:'Audience you want to reach',mainGoal:'Main goal',budget:'Approximate marketing budget',channels:'Current channels (optional)',saveBusiness:'Save business information',clear:'Clear form',localNotice:'Your information is saved in this browser only. No account is required.',
  contentEyebrow:'CONTENT CREATION',contentSub:'Create specific concepts for your products, services and customers.',topic:'Product, service or topic',platform:'Platform',contentType:'Content type',goal:'Goal',tone:'Tone of voice',quantity:'Number of ideas',generateIdeas:'Generate ideas',
  copyEyebrow:'COMMERCIAL MESSAGING',copySub:'Create persuasive advertising copy adapted to your product, audience and channel.',copyProduct:'Product or service to promote',copyPlatform:'Channel',copyGoal:'Copy objective',copyTone:'Tone',generateCopy:'Generate advertising copy',
  audienceEyebrow:'GET TO KNOW YOUR CUSTOMERS',personaSub:'Build practical profiles of people who may choose your business.',productFocus:'Product or service to promote',age:'Approximate age',need:'Customer need you solve',values:'What does the customer value?',context:'Additional context (optional)',createPersona:'Create buyer persona',
  planning:'PLANNING',smartSub:'Turn a general intention into a specific, measurable goal.',whatAchieve:'What do you want to achieve?',numericTarget:'Desired numeric target',timeframe:'Timeframe',resources:'Available resources',buildSmart:'Build SMART objective',
  commercial:'COMMERCIAL ACTIVATION',promoSub:'Find attractive and realistic ways to encourage purchases.',promoType:'Promotion type',promoGoal:'Goal',budgetAvailable:'Available budget',productPromote:'Product or service to promote',generatePromos:'Generate promotions',
  relationships:'LONG-TERM RELATIONSHIPS',loyaltySub:'Ideas that make customers want to return and recommend you.',customerType:'Customer type',improve:'What would you like to improve?',generateLoyalty:'Create loyalty strategies',
  voiceEyebrow:'VOICE AND PERSONALITY',voiceSub:'Define how your business should communicate with customers.',perception:'How should your brand be perceived?',brandValues:'Core values',voiceAudience:'What should your audience feel or understand?',generateVoice:'Create brand personality and voice',
  identity:'IDENTITY AND DIFFERENTIATION',brandSub:'Define how people should recognize and remember your brand.',difference:'What makes you different?',visualStyle:'Visual style you like',createBrand:'Create brand identity proposal',
  campaignPlan:'CAMPAIGN PLAN',campaignSub:'Design a campaign with message, audience, channels and actions.',campaignObjective:'Campaign objective',campaignDuration:'Duration',campaignChannel:'Main channel',campaignBudget:'Budget',campaignFocus:'Product, service or key message',generateCampaign:'Generate campaign',
  library:'YOUR LIBRARY',savedSub:'Review, edit, copy or delete the ideas you have kept.',downloadLibrary:'Download library',
  errBusiness:'Save your business information first.',errFields:'Complete the required fields.',loading:'Building your proposal…',copied:'Text copied.',savedOk:'Proposal saved.',deleted:'Proposal deleted.',edited:'Changes saved.',localLabel:'GENERATED WITH THE LOCAL STRATEGY LIBRARY',localNoticeResult:'This proposal was created with Envol Marketing’s internal strategy library and business-specific rules. It is not a response from an external AI model.',saveFirst:'First, save your business details in “My business”.',emptySaved:'No saved proposals yet. Generate an idea and select “Save proposal”.',copy:'Copy text',save:'Save proposal',download:'Download .txt',regenerate:'Generate again',edit:'Edit',delete:'Delete',businessSaved:'Business information saved on this device.',clearDone:'Form cleared.',copyError:'Could not copy automatically. Select and copy the text manually.',
};
const ORIGINAL_TEXT = new Map();
document.querySelectorAll('[data-i18n]').forEach(el => { if (!ORIGINAL_TEXT.has(el.dataset.i18n)) ORIGINAL_TEXT.set(el.dataset.i18n, el.textContent.trim()); });
function t(key) { return lang === 'en' ? (EN[key] || ORIGINAL_TEXT.get(key) || key) : (ORIGINAL_TEXT.get(key) || key); }
function toolName(tool) { return lang === 'en' ? ({content:'Content ideas',copy:'Advertising copy',hashtags:'Hashtags',persona:'Buyer Persona',smart:'SMART objectives',promo:'Promotions',loyalty:'Customer loyalty',brandvoice:'Brand personality',brand:'Brand identity',campaign:'Marketing campaigns'}[tool] || tool) : NAMES[tool] || tool; }
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function toast(message) { const el = $('toast'); if (!el) return; el.textContent = message; el.style.display = 'block'; clearTimeout(window._envolToast); window._envolToast = setTimeout(() => { el.style.display = 'none'; }, 2600); }
const OPTION_EN = {
  'Selecciona un sector':'Choose an industry','Gastronomía':'Food & beverage','Moda y accesorios':'Fashion & accessories','Belleza y cuidado personal':'Beauty & personal care','Salud y bienestar':'Health & wellness','Servicios profesionales':'Professional services','Comercio minorista':'Retail','Educación':'Education','Tecnología':'Technology','Turismo':'Travel & tourism','Otro':'Other',
  'Aumentar las ventas':'Increase sales','Conseguir nuevos clientes':'Attract new customers','Dar a conocer la marca':'Build brand awareness','Fidelizar clientes actuales':'Retain existing customers','Mejorar la presencia digital':'Improve digital presence','Muy limitado / sin presupuesto':'Very limited / no budget','Bajo':'Low','Moderado':'Moderate','Flexible':'Flexible','Muy bajo':'Very low','Educativo':'Educational','Promocional':'Promotional','Entretenimiento':'Entertainment','Conexión con clientes':'Customer connection','Inspiracional':'Inspirational','Atraer nuevos clientes':'Attract new customers','Generar interacción':'Increase engagement','Presentar un producto':'Showcase a product','Impulsar ventas':'Drive sales','Fortalecer confianza':'Build trust','Cercano y amigable':'Warm and friendly','Profesional y claro':'Professional and clear','Creativo y divertido':'Creative and fun','Elegante y sofisticado':'Elegant and sophisticated','Elegante y sofisticada':'Elegant and sophisticated','18 a 24 años':'18–24 years','25 a 34 años':'25–34 years','35 a 44 años':'35–44 years','45 a 54 años':'45–54 years','55 años o más':'55+ years','Variada / por definir':'Mixed / not defined','Conseguir seguidores':'Gain followers','Promocionar un producto':'Promote a product','Lanzar un servicio':'Launch a service','Mejorar reconocimiento de marca':'Improve brand awareness','Incrementar interacción':'Increase engagement','Captar clientes potenciales':'Generate leads','Lanzar un producto':'Launch a product','Principalmente tiempo y creatividad':'Mostly time and creativity','Presupuesto bajo':'Low budget','Presupuesto moderado':'Moderate budget','Equipo y presupuesto flexible':'Team and flexible budget','Descuento':'Discount','Combo o paquete':'Bundle or package','Promoción por temporada':'Seasonal promotion','Oferta de lanzamiento':'Launch offer','Referidos':'Referrals','Incentivo para primera compra':'First-purchase incentive','Beneficio para clientes frecuentes':'Frequent-customer benefit','Aumentar el valor de compra':'Increase order value','Dar salida a un producto':'Move a product','Impulsar un lanzamiento':'Support a launch','Premiar clientes frecuentes':'Reward repeat customers','Clientes que compran ocasionalmente':'Occasional customers','Clientes frecuentes':'Frequent customers','Clientes nuevos':'New customers','Clientes de alto valor':'High-value customers','Comunidad de seguidores':'Follower community','Lograr que vuelvan a comprar':'Encourage repeat purchases','Conseguir recomendaciones':'Get referrals','Mejorar la experiencia del cliente':'Improve customer experience','Crear comunidad':'Build a community','Reconocer a clientes frecuentes':'Recognize frequent customers','Cercana y humana':'Warm and human','Joven y dinámica':'Young and dynamic','Experta y confiable':'Expert and trustworthy','Creativa e innovadora':'Creative and innovative','Natural y consciente':'Natural and mindful','Confianza, creatividad, calidad':'Trust, creativity, quality','Minimalista y moderno':'Minimalist and modern','Colorido y expresivo':'Colorful and expressive','Natural y orgánico':'Natural and organic','Premium y sobrio':'Premium and understated','Juvenil y divertido':'Youthful and fun','1 semana':'1 week','2 semanas':'2 weeks','1 mes':'1 month','6 semanas':'6 weeks','30 días':'30 days','60 días':'60 days','90 días':'90 days','6 meses':'6 months','Orgánico / sin pauta':'Organic / no paid ads','Canales locales y físicos':'Local and in-person channels','Combinación de canales':'Channel mix','Historias':'Stories','Reels / videos cortos':'Reels / short videos','Atraer consultas':'Attract inquiries','Conseguir reservas':'Get bookings','Generar confianza':'Build trust','Impulsar una compra':'Encourage a purchase','Persuasivo y directo':'Persuasive and direct','Elegante y sobrio':'Elegant and understated'
};
const PLACEHOLDERS = {
  bName:['Ej. Café Aurora','e.g. Aurora Café'],bProduct:['¿Qué vendes u ofreces?','What do you sell or offer?'],bDescription:['Cuéntanos qué hace especial a tu negocio, cómo funciona y qué necesidad resuelve.','Tell us what makes your business special, how it works and what need it solves.'],bLocation:['Ciudad, país','City, country'],bAudience:['Ej. Mujeres jóvenes, familias, empresas','e.g. Young adults, families, businesses'],bChannels:['Ej. Instagram, TikTok, WhatsApp, tienda física','e.g. Instagram, TikTok, WhatsApp, physical store'],cTopic:['Ej. Nuevo menú de desayunos','e.g. New breakfast menu'],copyProduct:['Ej. Colección de temporada','e.g. Seasonal collection'],hProduct:['Ej. Café de especialidad','e.g. Specialty coffee'],pProduct:['Ej. Accesorios hechos a mano','e.g. Handmade accessories'],pNeed:['Ej. Encontrar regalos personalizados','e.g. Find personalized gifts'],pValues:['Ej. Calidad, precio, diseño, rapidez','e.g. Quality, price, design, speed'],pContext:['Describe hábitos, intereses o características que ya conozcas.','Describe habits, interests or characteristics you already know.'],mTarget:['Ej. 20 ventas adicionales o 300 seguidores','e.g. 20 additional sales or 300 followers'],oProduct:['Ej. Kit de cuidado facial','e.g. Skincare kit'],rDiff:['Ej. Atención personalizada, diseño propio','e.g. Personal service, original design'],rValues:['Ej. Confianza, creatividad, calidad','e.g. Trust, creativity, quality'],aFocus:['Ej. Nueva colección de temporada','e.g. New seasonal collection'],vValues:['Ej. Confianza, claridad y calidad','e.g. Trust, clarity and quality'],vAudience:['Ej. Que puede elegir con confianza y recibir orientación','e.g. That they can choose confidently and receive guidance']
};
function translateUI() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('select option').forEach(option => {
    if (lang === 'en') option.textContent = OPTION_EN[option.dataset.original || option.textContent] || option.textContent;
    else if (option.dataset.original) option.textContent = option.dataset.original;
    else { const original = Object.keys(OPTION_EN).find(es => OPTION_EN[es] === option.textContent); if (original) option.textContent = original; }
    if (!option.dataset.original) option.dataset.original = lang === 'en' ? (Object.keys(OPTION_EN).find(es => OPTION_EN[es] === option.textContent) || option.textContent) : option.textContent;
  });
  Object.entries(PLACEHOLDERS).forEach(([id, values]) => { if ($(id)) $(id).placeholder = values[lang === 'en' ? 1 : 0]; });
  $('language').value = lang;
  if ($('mobileMenuToggle')) $('mobileMenuToggle').setAttribute('aria-label', lang === 'en' ? 'Open navigation menu' : 'Abrir menú de navegación');
  if ($('navBackdrop')) $('navBackdrop').setAttribute('aria-label', lang === 'en' ? 'Close navigation menu' : 'Cerrar menú de navegación');
  updateCrumb();
  if ($('saved').classList.contains('active')) renderSaved();
}
function setLanguage(value) { lang = value === 'en' ? 'en' : 'es'; try { localStorage.setItem(STORAGE.lang, lang); } catch (_) {} translateUI(); }
$('language').addEventListener('change', event => setLanguage(event.target.value));
function updateCrumb() {
  const active = document.querySelector('.nav button.active');
  const label = active ? active.textContent.trim() : t('home');
  $('crumb').textContent = (lang === 'en' ? 'Workspace / ' : 'Espacio de trabajo / ') + label;
}
function navigate(id) {
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === id));
  document.querySelectorAll('.nav button').forEach(button => button.classList.toggle('active', button.dataset.view === id));
  updateCrumb();
  if (id === 'saved') renderSaved();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.view)));

const mobileSide = document.querySelector('.side');
const mobileMenuToggle = $('mobileMenuToggle');
const mobileNavBackdrop = $('navBackdrop');
function closeMobileMenu() {
  if (!mobileSide || !mobileMenuToggle) return;
  mobileSide.classList.remove('menu-open');
  if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('active');
  document.body.classList.remove('menu-open');
  mobileMenuToggle.setAttribute('aria-expanded', 'false');
}
function openMobileMenu() {
  if (!mobileSide || !mobileMenuToggle) return;
  mobileSide.classList.add('menu-open');
  if (mobileNavBackdrop) mobileNavBackdrop.classList.add('active');
  document.body.classList.add('menu-open');
  mobileMenuToggle.setAttribute('aria-expanded', 'true');
}
if (mobileSide && mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    if (mobileSide.classList.contains('menu-open')) closeMobileMenu();
    else openMobileMenu();
  });
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.nav [data-view]').forEach(button => button.addEventListener('click', closeMobileMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMobileMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMobileMenu(); });
}

document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.go)));
document.querySelectorAll('[data-scroll]').forEach(button => button.addEventListener('click', () => $('tools').scrollIntoView({ behavior: 'smooth' })));
function readBusiness() {
  return { name:$('bName').value.trim(), sector:$('bSector').value, product:$('bProduct').value.trim(), description:$('bDescription').value.trim(), location:$('bLocation').value.trim(), audience:$('bAudience').value.trim(), goal:$('bGoal').value, budget:$('bBudget').value, channels:$('bChannels').value.trim() };
}
function loadBusiness() {
  if (!business) return;
  const map = {bName:'name',bSector:'sector',bProduct:'product',bDescription:'description',bLocation:'location',bAudience:'audience',bGoal:'goal',bBudget:'budget',bChannels:'channels'};
  Object.entries(map).forEach(([id,key]) => { if ($(id)) $(id).value = business[key] || ''; });
  $('businessState').textContent = lang === 'en' ? 'SAVED' : 'INFORMACIÓN GUARDADA';
}
function persist(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (_) { toast(lang === 'en' ? 'Browser storage is full. Remove older saved items.' : 'El almacenamiento del navegador está lleno. Elimina algunas propuestas antiguas.'); return false; } }
$('saveBusiness').addEventListener('click', () => {
  const data = readBusiness();
  if (!data.name || !data.sector || !data.product) { toast(t('errFields')); return; }
  business = data;
  if (persist(STORAGE.business, business)) { $('businessState').textContent = lang === 'en' ? 'SAVED' : 'INFORMACIÓN GUARDADA'; toast(t('businessSaved')); }
});
$('clearBusiness').addEventListener('click', () => {
  document.querySelectorAll('#business input,#business textarea').forEach(input => { input.value = ''; });
  $('bSector').value = ''; document.querySelectorAll('#business select').forEach(select => { if (select.id !== 'bSector') select.selectedIndex = 0; }); business = null; safeRemove(STORAGE.business);
  $('businessState').textContent = t('notSaved'); toast(lang === 'en' ? 'Business details removed from this browser.' : 'Se eliminó la información del negocio de este navegador.');
});
function getBusiness() { if (!business) { toast(t('saveFirst')); navigate('business'); return null; } return business; }
function collect(tool) {
  const value = id => $(id)?.value || '';
  switch (tool) {
    case 'content': return { topic:value('cTopic'),platform:value('cPlatform'),type:value('cType'),goal:value('cGoal'),tone:value('cTone'),count:value('cCount') };
    case 'copy': return { product:value('copyProduct'),platform:value('copyPlatform'),goal:value('copyGoal'),tone:value('copyTone') };
    case 'hashtags': return { product:value('hProduct'),platform:value('hPlatform') };
    case 'persona': return { product:value('pProduct'),age:value('pAge'),need:value('pNeed'),values:value('pValues'),context:value('pContext') };
    case 'smart': return { goal:value('mGoal'),target:value('mTarget'),time:value('mTime'),resources:value('mResources') };
    case 'promo': return { type:value('oType'),goal:value('oGoal'),budget:value('oBudget'),product:value('oProduct') };
    case 'loyalty': return { customer:value('lCustomer'),budget:value('lBudget'),goal:value('lGoal') };
    case 'brandvoice': return { personality:value('vPersonality'),values:value('vValues'),audience:value('vAudience') };
    case 'brand': return { personality:value('rPersonality'),diff:value('rDiff'),values:value('rValues'),visual:value('rVisual') };
    case 'campaign': return { goal:value('aGoal'),duration:value('aDuration'),channel:value('aChannel'),budget:value('aBudget'),focus:value('aFocus') };
    default: return {};
  }
}
function validate(tool, form) {
  if (tool === 'content' && !form.topic.trim()) return false;
  if (tool === 'copy' && !form.product.trim() && !business?.product) return false;
  if (tool === 'campaign' && !form.focus.trim() && !business?.product) return false;
  return true;
}
function renderResult(tool, data) {
  const target = $('result-' + tool);
  const cards = data.cards.map(card => `<article class="resultcard"><h3>${esc(card.title)}</h3><p>${esc(card.description)}</p>${card.details?.length ? `<ul>${card.details.map(detail => `<li>${esc(detail)}</li>`).join('')}</ul>` : ''}</article>`).join('');
  target.innerHTML = `<div class="resulthead"><h2>${esc(toolName(tool))}</h2><span class="tag">${esc(t('localLabel'))}</span></div>${cards}<div class="resulttools"><button class="btn alt" data-result-action="save" data-tool="${tool}">${esc(t('save'))}</button><button class="btn alt" data-result-action="copy" data-tool="${tool}">${esc(t('copy'))}</button><button class="btn alt" data-result-action="download" data-tool="${tool}">${esc(t('download'))}</button><button class="btn alt" data-result-action="again" data-tool="${tool}">${esc(t('regenerate'))}</button></div><div class="notice">${esc(t('localNoticeResult'))}</div>`;
  target.classList.add('show');
}
async function generate(tool, button) {
  const savedBusiness = getBusiness(); if (!savedBusiness) return;
  const form = collect(tool); if (!validate(tool, form)) { toast(t('errFields')); return; }
  const status = $('status-' + tool), original = button.textContent;
  button.disabled = true; button.innerHTML = '<span class="spinner"></span>' + esc(t('loading')); status.textContent = t('loading');
  try {
    await new Promise(resolve => setTimeout(resolve, 100));
    const result = window.EnvolEngine.generate(tool, savedBusiness, form, lang, generationCount++);
    result.title = toolName(tool); lastResults[tool] = result; renderResult(tool, result); status.textContent = '';
    $('result-' + tool).scrollIntoView({ behavior:'smooth', block:'start' });
  } catch (error) {
    console.error('Local strategy engine error:', error);
    status.textContent = lang === 'en' ? 'The proposal could not be created. Review the business information and try again.' : 'No fue posible crear la propuesta. Revisa la información del negocio e inténtalo nuevamente.';
  } finally { button.disabled = false; button.textContent = original; }
}
document.querySelectorAll('.generate').forEach(button => button.addEventListener('click', () => generate(button.dataset.tool, button)));
function plainText(data) { return `${data.title}\n\n${data.cards.map(card => `${card.title}\n${card.description}\n${(card.details || []).map(detail => `- ${detail}`).join('\n')}`).join('\n\n')}`; }
async function copyText(text) {
  try { if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text); else { const area = document.createElement('textarea'); area.value = text; area.style.position='fixed'; area.style.opacity='0'; document.body.appendChild(area); area.select(); const ok = document.execCommand('copy'); area.remove(); if (!ok) throw new Error('copy failed'); } toast(t('copied')); }
  catch (_) { toast(t('copyError')); }
}
function downloadText(filename, text) {
  const blob = new Blob([text], {type:'text/plain;charset=utf-8'}), url = URL.createObjectURL(blob), anchor = document.createElement('a');
  anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function saveResult(tool) {
  const data = lastResults[tool]; if (!data) return;
  saved.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`, tool, title:data.title, text:plainText(data), created:data.created || new Date().toISOString() });
  saved = saved.slice(0,100); if (persist(STORAGE.saved, saved)) toast(t('savedOk'));
}
function renderSaved() {
  const list = $('savedList');
  if (!saved.length) { list.innerHTML = `<div class="empty">${esc(t('emptySaved'))}</div>`; return; }
  list.innerHTML = saved.map(item => `<article class="saveditem"><div><b>${esc(item.title)}</b><p>${esc(toolName(item.tool) || item.tool)} · ${new Date(item.created).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-CO')}</p></div><div class="actions" style="margin:0"><button class="btn alt" data-saved-action="copy" data-id="${esc(item.id)}">${esc(t('copy'))}</button><button class="btn alt" data-saved-action="edit" data-id="${esc(item.id)}">${esc(t('edit'))}</button><button class="btn alt" data-saved-action="delete" data-id="${esc(item.id)}">${esc(t('delete'))}</button></div></article>`).join('');
}
document.addEventListener('click', event => {
  const resultButton = event.target.closest('[data-result-action]');
  if (resultButton) {
    const {tool} = resultButton.dataset, data = lastResults[tool]; if (!data) return;
    if (resultButton.dataset.resultAction === 'save') saveResult(tool);
    if (resultButton.dataset.resultAction === 'copy') copyText(plainText(data));
    if (resultButton.dataset.resultAction === 'download') downloadText(`envol-${tool}.txt`, plainText(data));
    if (resultButton.dataset.resultAction === 'again') document.querySelector(`.generate[data-tool="${tool}"]`)?.click();
  }
  const savedButton = event.target.closest('[data-saved-action]');
  if (savedButton) {
    const item = saved.find(entry => entry.id === savedButton.dataset.id); if (!item) return;
    const action = savedButton.dataset.savedAction;
    if (action === 'copy') copyText(item.text);
    if (action === 'edit') { const value = prompt(lang === 'en' ? 'Edit your proposal:' : 'Edita tu propuesta:', item.text); if (value !== null) { item.text = value; persist(STORAGE.saved, saved); renderSaved(); toast(t('edited')); } }
    if (action === 'delete') { saved = saved.filter(entry => entry.id !== item.id); persist(STORAGE.saved, saved); renderSaved(); toast(t('deleted')); }
  }
});
$('exportAll').addEventListener('click', () => { if (saved.length) downloadText('envol-library.txt', saved.map(item => item.text).join('\n\n--------------------\n\n')); });
translateUI(); loadBusiness();
