'use strict';

// Spanish is the default and remains usable without JavaScript.
const translations = new Map(Object.entries({
  "Ir al contenido": "Skip to content",
  "Bar • Billar • Deportes": "Bar • Pool • Sports",
  "Inicio": "Home",
  "Menú": "Menu",
  "Experiencia": "Experience",
  "Visítanos": "Visit Us",
  "Llama Ahora": "Call Now",
  "Desde el almuerzo criollo hasta el jangueo de noche. Pizza, cervezas frías, billar, deportes y buena música en la carretera 110 de Aguadilla.": "From Puerto Rican lunch to a night out. Pizza, cold beer, pool, sports and good music on Route 110 in Aguadilla.",
  "Ver Happy Hour": "Explore Happy Hour",
  "Ver el Ambiente": "Explore the Experience",
  "Pantallas Grandes": "Big Screens",
  "NBA, MLB, NFL, UFC, boxeo y más. Disfruta distintos eventos deportivos en nuestras pantallas al mismo tiempo.": "NBA, MLB, NFL, UFC, boxing and more. Enjoy different live sports on our screens at the same time.",
  "Sala de Billar": "Pool Room",
  "Una partida entre amigos, buena comida y buen ambiente.": "A game with friends, good food and good vibes.",
  "El pretexto perfecto para llegar temprano y quedarse tarde.": "The perfect excuse to arrive early and stay late.",
  "Buena Música": "Good Music",
  "Buena música para acompañar cada visita.": "Good music to accompany every visit.",
  "De día y de noche": "Day and Night",
  "Pide una bebida en la barra, deportes en TV y luego métele a las mesas de billar.": "Grab a drink, catch the game on TV and enjoy a round of pool.",
  "Trae el grupo para happy hour, picadera, música y buen ambiente.": "Bring your friends for happy hour, snacks, music and good vibes.",
  "Hecho para las noches que empiezan casual y terminan siendo el plan completo.": "Made for nights that start casually and become the whole plan.",
  "Abiertos todos los días. Almuerzo criollo de lunes a viernes, 10:30 AM a 2 PM.": "Open daily. Puerto Rican lunch Monday through Friday, 10:30 AM to 2 PM.",
  "Consulta nuestros horarios.": "See our hours.",
  "Ambiente de Barra": "Bar Atmosphere",
  "Mesas de Billar": "Pool Tables",
  "Deportes en TV": "Sports on TV",
  "Nightlife Aguadilla": "Aguadilla Nightlife",
  "Tu próximo jangueo": "Your Next Hangout",
  "EXPLORA COUNTRY PIZZA": "EXPLORE COUNTRY PIZZA",
  "La Comida": "The Food",
  "Almuerzo criollo, pizzas, calzones y picadera →": "Puerto Rican lunch, pizza, calzones and appetizers →",
  "El Ambiente": "The Experience",
  "Billar, deportes y música →": "Pool, sports and music →",
  "De tarde a noche →": "From afternoon to night →",
  "Lo que nos hace diferente": "What Makes Us Different",
  "LLEGAS TEMPRANO. TE VAS TARDE": "COME EARLY. STAY LATE.",
  "Buena comida, barra, billar, deportes y música. Un ambiente para compartir con amigos y familia, de día y de noche.": "Good food, a bar, pool, sports and music. A place to spend time with friends and family, day or night.",
  "La Barra": "The Bar",
  "Cervezas frías, bebidas y una vibra relajada para compartir.": "Cold beers, drinks and relaxed vibes to share.",
  "Billares": "Pool Tables",
  "Disfruta una buena partida de billar entre amigos, acompañada de buena música, comida y bebidas frías.": "Enjoy a game of pool with friends, good music, food and cold drinks.",
  "Noches de Deportes": "Sports Nights",
  "Disfruta deportes en pantallas grandes y distintos eventos al mismo tiempo, según la programación del día.": "Enjoy sports on big screens and different events at the same time, depending on the day's programming.",
  "La Música": "The Music",
  "Buena música. Buen ambiente.": "Good music. Good vibes.",
  "De día también somos Country": "Country by Day, Too",
  "SABOR CRIOLLO AL MEDIODÍA": "PUERTO RICAN FLAVOR AT LUNCH",
  "De lunes a viernes, de 10:30 AM a 2 PM, disfruta un almuerzo criollo con ese sabor de aquí.": "Monday through Friday, 10:30 AM to 2 PM, enjoy a Puerto Rican lunch with local flavor.",
  "El menú cambia casi a diario. Descubre los platos disponibles en Facebook e Instagram o llámanos directamente.": "Our lunch menu changes almost daily. See what's available on Facebook and Instagram or give us a call.",
  "Llamar ahora": "Call Now",
  "Almuerzo criollo": "Puerto Rican Lunch",
  "Una variedad de platos criollos según el menú del día, ideal para disfrutar al mediodía.": "A variety of Puerto Rican dishes, depending on the daily menu, perfect for lunch.",
  "De ruta por Aguadilla": "On the Road in Aguadilla",
  "UNA PARADA QUE SE CONVIERTE EN EL PLAN.": "A STOP THAT BECOMES THE PLAN.",
  "¿De chinchorreo por la 110? Haz una parada en Country Pizza. Come algo rico, comparte con el corillo, disfruta una bebida y tira una partida de billar.": "Out for a chinchorreo along Route 110? Stop at Country Pizza. Enjoy good food, spend time with friends, grab a drink and play a game of pool.",
  "Ven de paso o quédate a disfrutar. Aquí el plan lo haces tú.": "Stop by or stay a while. Here, you make the plan.",
  "Cómo llegar": "Get Directions",
  "Ver la comida": "Explore the Food",
  "Country Pizza. Un clásico de la 110. Hecho por": "Country Pizza. A Route 110 classic. Built by",
  "Almuerzo criollo, pizzas personalizadas, calzones, picadera y bebidas.": "Puerto Rican lunch, customizable pizzas, calzones, appetizers and drinks.",
  "La comida también": "Come for the Food, Too",
  "PIZZA, CALZONES Y PICADERA": "PIZZA, CALZONES AND APPETIZERS",
  "Disfruta pizzas a tu gusto, calzones y opciones para compartir, como alitas y picadera. Consulta la disponibilidad del menú.": "Enjoy pizza your way, calzones and shareable favorites like wings and appetizers. Ask about menu availability.",
  "Pizzas de la casa": "House Pizzas",
  "Calzones de la casa": "House Calzones",
  "Otra forma de disfrutar el sabor del Country. Consulta los rellenos disponibles.": "Another way to enjoy the flavor of Country Pizza. Ask about available fillings.",
  "Personaliza tu pizza con los ingredientes disponibles. Llámanos para conocer las opciones.": "Customize your pizza with available toppings. Give us a call to explore your options.",
  "Alitas & Picadera": "Wings & Appetizers",
  "Opciones para compartir mientras disfrutas el juego o una partida de billar.": "Shareable options while you watch the game or play pool.",
  "Bebidas": "Drinks",
  "Cervezas y bebidas mixtas para acompañar tu comida.": "Beer and mixed drinks to complement your meal.",
  "A tu gusto": "Your Way",
  "TU PIZZA, A TU GUSTO": "YOUR PIZZA, YOUR WAY",
  "Escoge los ingredientes disponibles y crea tu combinación favorita. Consulta tamaños, disponibilidad y precios directamente con nosotros.": "Choose available toppings and create your favorite combination. Contact us directly for sizes, availability and prices.",
  "Consulta disponibilidad y precios": "Check Availability and Prices",
  "Billar, deportes, música y buen ambiente en Aguadilla.": "Pool, sports, music and good vibes in Aguadilla.",
  "BILLAR.": "POOL.",
  "La sala de billar es una de las razones principales para estar aquí.": "The pool room is one of the main reasons to visit.",
  "Perfecto para grupos": "Perfect for Groups",
  "Comparte una comida, disfruta el juego y una partida de billar con amigos y familia.": "Share a meal, catch the game and play pool with friends and family.",
  "Ideal para game nights": "Great for Game Nights",
  "Baloncesto, béisbol, fútbol americano, UFC, boxeo y más, según la programación deportiva del día.": "Basketball, baseball, football, UFC, boxing and more, depending on the day's sports schedule.",
  "Energía social": "Social Vibes",
  "Hablando, riendo, viendo el juego, jugando billar y pidiendo otra ronda. Así se ve una noche en Country.": "Talking, laughing, watching the game and playing pool. That's a night at Country.",
  "Identidad nocturna": "Nightlife Identity",
  "Un clásico de la 110, con buena música, buen ambiente y la tradición de recibir a nuestra gente.": "A Route 110 classic, with good music, good vibes and a tradition of welcoming our community.",
  "El lugar habla solo": "The Place Speaks for Itself",
  "LA EXPERIENCIA DE NOCHE": "THE NIGHTTIME EXPERIENCE",
  "Luces, bebidas, deportes, billar y buena música: así se disfruta el ambiente nocturno. Las imágenes de esta galería son referencias visuales.": "Lights, drinks, sports, pool and good music: enjoy the nightlife atmosphere. Images in this gallery are visual references.",
  "La barra de noche": "The Bar at Night",
  "Botellas, luces y esa energía social de fin de semana.": "Drinks, lights and that weekend energy.",
  "Sala de billar": "Pool Room",
  "Una partida entre amigos.": "A game with friends.",
  "Disfruta los juegos con el corillo.": "Enjoy the games with friends.",
  "Bebidas & cócteles": "Drinks & Cocktails",
  "Una bebida para acompañar la experiencia.": "A drink to complement the experience.",
  "Buena música": "Good Music",
  "El sonido es parte del ambiente. Siempre.": "Music is always part of the atmosphere.",
  "De tarde a noche en Country Pizza.": "From afternoon to night at Country Pizza.",
  "De tarde a noche": "From Afternoon to Night",
  "HAPPY HOUR QUE DA GANAS DE LLEGAR TEMPRANO": "HAPPY HOUR WORTH ARRIVING EARLY FOR",
  "Disfruta Happy Hour en distintos días de la semana. Las promociones pueden variar; síguenos en nuestras redes para conocer las vigentes.": "Enjoy happy hour on different days of the week. Promotions may vary; follow our social accounts for current offers.",
  "Promociones": "Promotions",
  "Consulta nuestras redes": "Check Our Socials",
  "Distintos días de la semana": "Different Days of the Week",
  "Mejor combinado con": "Pairs Well With",
  "Billar • Música • Deportes en TV": "Pool • Music • Sports on TV",
  "Trae a tu perro también": "Bring Your Dog Along",
  "EMPIEZA CON HAPPY HOUR. EL RESTO LLEGA SOLO.": "START WITH HAPPY HOUR. THE REST FOLLOWS.",
  "Buena música, comida y ambiente para compartir.": "Good music, food and an atmosphere to share.",
  "Encuentra Country Pizza en Aguadilla, Puerto Rico.": "Find Country Pizza in Aguadilla, Puerto Rico.",
  "Visítanos de día o de noche": "Visit Us Day or Night",
  "BUENA COMIDA.": "GOOD FOOD.",
  "CERVEZA FRÍA.": "COLD BEER.",
  "BUENA MÚSICA.": "GOOD MUSIC.",
  "Ven por el almuerzo criollo, una pizza a tu gusto, el juego o las mesas de billar. Aquí tienes tu lugar para compartir en Aguadilla.": "Come for Puerto Rican lunch, pizza your way, the game or a round of pool. Your place to get together in Aguadilla.",
  "Cómo Llegar": "Get Directions",
  "Opciones para todo el mundo": "Something for Everyone",
  "Disfruta tu comida aquí o pide para llevar. También somos dog friendly.": "Enjoy your meal here or order takeout. We're dog friendly, too.",
  "Dirección": "Address",
  "Teléfono": "Phone",
  "Horario": "Hours",
  "Lun–Jue": "Mon–Thu",
  "Viernes": "Friday",
  "Sábado": "Saturday",
  "Domingo": "Sunday",
  "Servicios": "Services",
  "Para llevar · Comer aquí · Dog Friendly": "Takeout · Dine In · Dog Friendly",
  "Logo de Country Pizza": "Country Pizza logo",
  "Navegación principal": "Main navigation",
  "Idioma": "Language",
  "Imagen de referencia de una barra nocturna": "Illustrative image of a bar at night",
  "Imagen de referencia de una sala de billar": "Illustrative image of a pool room",
  "Imagen de referencia de pantallas deportivas": "Illustrative image of sports screens",
  "Imagen de referencia de cócteles": "Illustrative image of cocktails",
  "Imagen de referencia de ambiente nocturno": "Illustrative image of nightlife",
  "Country Pizza en Aguadilla, Puerto Rico": "Country Pizza in Aguadilla, Puerto Rico",
  "Country Pizza | Restaurante, Bar y Billar en Aguadilla, PR": "Country Pizza | Restaurant, Bar and Pool in Aguadilla, PR",
  "Almuerzo criollo, pizza a tu gusto, billar, deportes y buena música en PR-110, Aguadilla. Un clásico de día y de noche.": "Puerto Rican lunch, customizable pizza, pool, sports and good music on PR-110, Aguadilla. A classic by day and night.",
  "Menú | Country Pizza en Aguadilla, PR": "Menu | Country Pizza in Aguadilla, PR",
  "Almuerzo criollo de lunes a viernes, pizzas personalizadas, calzones, picadera y bebidas. Consulta el menú del día en nuestras redes o por teléfono.": "Puerto Rican lunch Monday through Friday, customizable pizzas, calzones, appetizers and drinks. Check the daily menu on social media or by phone.",
  "Experiencia | Country Pizza en Aguadilla, PR": "Experience | Country Pizza in Aguadilla, PR",
  "Billar, deportes en pantallas grandes, buena música y una parada de chinchorreo en Aguadilla.": "Pool, sports on big screens, good music and a chinchorreo stop in Aguadilla.",
  "Happy Hour | Country Pizza en Aguadilla, PR": "Happy Hour | Country Pizza in Aguadilla, PR",
  "Happy Hour en distintos días de la semana. Consulta las promociones vigentes en nuestras redes oficiales.": "Happy hour on different days of the week. See current promotions on our official social accounts.",
  "Horarios y ubicación | Country Pizza en Aguadilla, PR": "Hours and Location | Country Pizza in Aguadilla, PR",
  "Visita Country Pizza en PR-110, Aguadilla, Puerto Rico. Horarios, ubicación, llamada directa y servicios.": "Visit Country Pizza on PR-110, Aguadilla, Puerto Rico. Hours, location, direct phone and services.",
  "Vista exterior de Country Pizza de día": "Daytime exterior of Country Pizza",
  "Letrero iluminado de Country Pizza de noche": "Illuminated Country Pizza sign at night",
  "Pizza servida junto a las mesas de billar": "Pizza served beside the pool tables",
  "Pizza mitad pepperoni, mitad combinación": "Half pepperoni, half combination pizza",
  "Dos calzones de la casa en una caja": "Two house calzones in a box",
  "Plato criollo en bandeja, fotografía de archivo": "Puerto Rican lunch on a tray, archive photo",
  "Tostones con carne frita, fotografía de archivo": "Fried plantains and fried meat, archive photo",
  "Mesas azules de billar y pantallas en el interior": "Blue pool tables and screens inside",
  "Vista amplia del interior con mesas de billar": "Wide interior view with pool tables",
  "Mesa de billar roja con bolas y taco": "Red pool table with balls and cue",
  "Barra con pantallas de televisión": "Bar with television screens",
  "Barra con botellas, luces y bola disco": "Bar with bottles, lights and a disco ball",
  "Cubeta de cervezas en la barra": "Bucket of beer at the bar",
  "Horario completo": "Full opening hours",
  "Country Pizza. Un clásico de la 110 en Aguadilla. Hecho por": "Country Pizza. A Route 110 classic in Aguadilla. Built by",
  "De lunes a viernes, de 10:30 AM a 2:00 PM, disfruta un almuerzo criollo con ese sabor de aquí.": "Monday through Friday, 10:30 AM to 2:00 PM, enjoy a Puerto Rican lunch with local flavor.",
  "Foto de archivo (2019) · Consulta el menú del día.": "Archive photo (2019) · Check today's menu.",
  "Distintos eventos deportivos en pantallas grandes, según la programación del día.": "Different sports events on big screens, depending on the day's schedule.",
  "Consulta las promociones vigentes y su disponibilidad en las redes oficiales de Country Pizza, Aguadilla.": "Check current promotions and availability on Country Pizza's official social accounts in Aguadilla.",
  "Consulta las promociones vigentes en nuestras redes. Los especiales pueden variar según el día.": "Check current promotions on our social accounts. Specials may vary by day.",
  "Consulta disponibilidad y horarios": "Check availability and hours",
  "Country Pizza en Aguadilla, con el letrero iluminado de noche": "Country Pizza in Aguadilla with its illuminated sign at night",
  "Abiertos todos los días. Almuerzo criollo de lunes a viernes, 10:30 AM a 2:00 PM.": "Open daily. Puerto Rican lunch Monday through Friday, 10:30 AM to 2:00 PM.",
  "Foto de archivo (2017). Consulta disponibilidad.": "Archive photo (2017). Check availability.",
  "Un clásico de la 110 en Aguadilla, con buena música, buen ambiente y la tradición de recibir a nuestra gente.": "A Route 110 classic in Aguadilla, with good music, good vibes and a tradition of welcoming our community.",
  "Luces, bebidas, deportes, billar y buena música: así se disfruta el ambiente nocturno. Fotografías de Country Pizza tomadas en diferentes momentos.": "Lights, drinks, sports, pool and good music: enjoy the nightlife atmosphere. Photos of Country Pizza taken on different dates.",
  "Bebidas en la barra": "Drinks at the bar",
  "El ambiente de Country": "The Country atmosphere",
  "Un espacio para compartir y disfrutar.": "A place to get together and enjoy.",
  "Fachada de día · Foto del negocio, 2022": "Daytime exterior · Business photo, 2022",
  "Nuestro letrero de noche · 2024": "Our illuminated sign at night · 2024"
}));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const normalize = value => value.trim().replace(/\s+/g, ' ');
const textEntries = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
  acceptNode(node) {
    return node.parentElement?.closest('script,style,noscript,[lang="en"]')
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
  }
});
while (walker.nextNode()) {
  const node = walker.currentNode;
  const original = node.nodeValue;
  const english = translations.get(normalize(original));
  if (english) textEntries.push({node, original, english});
}
const attributeEntries = [];
for (const el of document.querySelectorAll('[aria-label], [alt], iframe[title], meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[property="og:image:alt"], meta[name="twitter:title"], meta[name="twitter:description"], meta[name="twitter:image:alt"]')) {
  for (const attr of ['aria-label', 'alt', 'title', 'content']) {
    const original = el.getAttribute(attr);
    if (original && translations.has(original)) {
      attributeEntries.push({el, attr, original, english: translations.get(original)});
    }
  }
}
const originalTitle = document.title;
const languageSwitch = document.querySelector('.language-switch');
const buttons = [...document.querySelectorAll('[data-language]')];
const storageKey = 'country-pizza-language';
function setLanguage(language) {
  const english = language === 'en';
  document.documentElement.lang = english ? 'en' : 'es';
  for (const entry of textEntries) {
    const {node, original} = entry;
    node.nodeValue = english
      ? original.match(/^\s*/)[0] + entry.english + original.match(/\s*$/)[0]
      : original;
  }
  for (const {el, attr, original, english: translation} of attributeEntries) {
    el.setAttribute(attr, english ? translation : original);
  }
  document.title = english ? (translations.get(originalTitle) || originalTitle) : originalTitle;
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  try { localStorage.setItem(storageKey, language); } catch { /* Private browsing fallback. */ }
}
let language = 'es';
try { if (localStorage.getItem(storageKey) === 'en') language = 'en'; } catch { /* Default Spanish. */ }
for (const button of buttons) button.addEventListener('click', () => setLanguage(button.dataset.language));
setLanguage(language);
if (languageSwitch) languageSwitch.hidden = false;
