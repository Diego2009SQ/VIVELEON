document.addEventListener('DOMContentLoaded', () => {
    initLucideIcons();
    initHeaderDropdowns();
    initGalleryFilters();
    initLanguageSwitcher();
});

function initLucideIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

/*
  Funcionalidad global: selector de idioma ES/EN
  Pertenece a: todas las paginas del sitio.
  Requiere:
  - Boton .language-button con un span para mostrar ES o EN.
  Sirve para: cambiar los textos visibles del sitio a ingles, actualizar
  placeholders, titulos, descripciones y etiquetas aria principales, y guardar
  la preferencia del visitante en localStorage para mantener el idioma al
  navegar entre paginas. El espanol original se conserva desde el HTML.
*/
const I18N_STORAGE_KEY = 'viveleon-language';

const I18N_EN = {
    'vive leon nicaragua': 'Vive Leon, Nicaragua',
    'vive leon': 'Vive Leon',
    'nicaragua': 'Nicaragua',
    'inicio': 'Home',
    'destinos': 'Destinations',
    'destinos turisticos': 'Tourist destinations',
    'historia y cultura': 'History and culture',
    'itinerarios': 'Itineraries',
    'gastronomia': 'Gastronomy',
    'actividades': 'Activities',
    'galeria': 'Gallery',
    'eventos': 'Events',
    'contacto': 'Contact',
    'como llegar': 'How to get there',
    'navegacion principal': 'Main navigation',
    'acciones rapidas': 'Quick actions',
    'cambiar idioma': 'Change language',
    'inicio vive leon': 'Vive Leon home',
    'enlaces rapidos': 'Quick Links',
    'siguenos': 'Follow us',
    'calle central leon nicaragua': 'Central Street, Leon, Nicaragua',
    'descubre la belleza colonial volcanes impresionantes y playas paradisiacas de leon nicaragua tu aventura comienza aqui': 'Discover Leon, Nicaragua: colonial beauty, impressive volcanoes and paradise beaches. Your adventure starts here.',
    '2026 vive leon nicaragua todos los derechos reservados': '© 2026 Vive Leon, Nicaragua. All rights reserved.',

    'vive leon nicaragua': 'Vive Leon | Nicaragua',
    'bienvenido a leon': 'Welcome to Leon',
    'ciudad colonial volcanes impresionantes y playas paradisiacas te esperan': 'A colonial city, impressive volcanoes and paradise beaches are waiting for you',
    'planificar visita': 'Plan your visit',
    'destinos populares': 'Popular Destinations',
    'descubre los lugares mas emblematicos de leon': 'Discover Leon\'s most iconic places',
    'catedral de leon': 'Leon Cathedral',
    'vista desde la catedral de leon': 'View from Leon Cathedral',
    'patrimonio de la humanidad': 'World Heritage Site',
    'volcan cerro negro': 'Cerro Negro Volcano',
    'cerro negro': 'Cerro Negro',
    'volcan cerro negro bajo un cielo despejado': 'Cerro Negro Volcano under a clear sky',
    'aventura extrema': 'Extreme adventure',
    'playa las penitas': 'Las Penitas Beach',
    'las penitas': 'Las Penitas',
    'paraiso surfero': 'Surf paradise',
    'leon viejo': 'Old Leon',
    'historia colonial': 'Colonial history',
    'hervideros san jacinto': 'San Jacinto Hot Springs',
    'san jacinto': 'San Jacinto',
    'fuerza geotermica': 'Geothermal power',
    'museo ortiz gurdian': 'Ortiz Gurdian Museum',
    'cultura y arte': 'Culture and art',
    'gastronomia tipica': 'Traditional Gastronomy',
    'saborea los platillos tradicionales de leon': 'Taste Leon\'s traditional dishes',
    'vigoron nicaraguense': 'Nicaraguan vigoron',
    'quesillo nicaraguense': 'Nicaraguan quesillo',
    'actividades turisticas': 'Tourist Activities',
    'vive experiencias unicas e inolvidables': 'Live unique and unforgettable experiences',
    'sandboarding': 'Sandboarding',
    'descubre aventuras emocionantes': 'Discover exciting adventures',
    'ver actividades': 'View activities',
    'tours guiados': 'Guided Tours',
    'recorre historia cultura y naturaleza': 'Explore history, culture and nature',
    'una mirada a la belleza de leon': 'A glimpse of Leon\'s beauty',
    'ver galeria completa': 'View full gallery',
    'ubicacion': 'Location',
    'leon nicaragua centro de america': 'Leon, Nicaragua - Central America',
    'mapa de leon nicaragua': 'Map of Leon, Nicaragua',
    'listo para tu aventura': 'Ready for your adventure?',
    'contacta con nosotros y planifica tu viaje a leon': 'Contact us and plan your trip to Leon',
    'contactanos': 'Contact us',
    'ver eventos': 'View events',

    'destinos turisticos vive leon': 'Tourist Destinations | Vive Leon',
    'descubre los lugares mas emblematicos e impresionantes de leon nicaragua desde arquitectura colonial hasta volcanes activos y playas paradisiacas': 'Discover the most iconic and impressive places in Leon, Nicaragua, from colonial architecture to active volcanoes and paradise beaches.',
    'lista de destinos turisticos': 'Tourist destination list',
    'catedral basilica de la asuncion': 'Cathedral Basilica of the Assumption',
    'catedral basilica de la asuncion': 'Cathedral Basilica of the Assumption',
    'muy popular': 'Very Popular',
    'patrimonio de la humanidad por la unesco la catedral mas grande de centroamerica con su impresionante arquitectura colonial y vistas panoramicas desde su techo': 'A UNESCO World Heritage Site and the largest cathedral in Central America, with impressive colonial architecture and panoramic views from its rooftop.',
    'centro historico de leon': 'Leon Historic Center',
    'ver en mapa': 'View on map',
    'extremadamente popular': 'Extremely Popular',
    'el volcan mas joven de centroamerica famoso mundialmente por el sandboarding una experiencia unica de deslizarse por las laderas volcanicas de arena negra': 'The youngest volcano in Central America, famous worldwide for sandboarding: a unique experience sliding down black volcanic slopes.',
    'a 25 km de leon': '25 km from Leon',
    'popular': 'Popular',
    'playa tranquila perfecta para surfear y relajarse disfruta de atardeceres espectaculares y la frescura del oceano pacifico cerca de la ciudad': 'A calm beach perfect for surfing and relaxing. Enjoy spectacular sunsets and the fresh Pacific breeze near the city.',
    'a 20 km de leon': '20 km from Leon',
    'acceso 24 horas': '24-hour access',
    'museo de leyendas y tradiciones': 'Museum of Legends and Traditions',
    'explora la rica cultura e historia de leon a traves de leyendas populares tradiciones y arte colonial en un recorrido lleno de identidad local': 'Explore Leon\'s rich culture and history through popular legends, traditions and colonial art on a route full of local identity.',
    'calle central leon': 'Central Street, Leon',
    'volcan telica': 'Telica Volcano',
    'uno de los volcanes mas activos de nicaragua caminata nocturna para ver el resplandor del magma en el crater una experiencia inolvidable': 'One of Nicaragua\'s most active volcanoes. A night hike lets you see the glow of magma in the crater, an unforgettable experience.',
    'a 30 km de leon': '30 km from Leon',
    'tours diurnos y nocturnos disponibles': 'Day and night tours available',
    'moderadamente popular': 'Moderately Popular',
    'ruinas de leon viejo': 'Old Leon Ruins',
    'sitio arqueologico patrimonio de la humanidad la primera ciudad colonial de leon abandonada tras una erupcion volcanica en 1610': 'A World Heritage archaeological site: Leon\'s first colonial city, abandoned after a volcanic eruption in 1610.',
    'a 32 km de leon': '32 km from Leon',
    'convierte estos destinos en una ruta completa': 'Turn these destinations into a complete route',
    'combina patrimonio volcanes y playa con una ruta pensada para tu tiempo de viaje': 'Combine heritage, volcanoes and beach with a route designed around your travel time.',
    'ver itinerarios': 'View itineraries',
    'conocer historia': 'Learn the history',

    'gastronomia de leon vive leon': 'Leon Gastronomy | Vive Leon',
    'gastronomia de leon': 'Leon Gastronomy',
    'deleitate con los sabores autenticos de la cocina leonesa cada platillo cuenta una historia de tradicion cultura y el amor por la buena comida': 'Enjoy the authentic flavors of Leonese cuisine. Every dish tells a story of tradition, culture and love for good food.',
    'platillos tradicionales': 'Traditional Dishes',
    'descubre los sabores que hacen unica a la gastronomia leonesa': 'Discover the flavors that make Leonese gastronomy unique',
    'platillo principal': 'Main Dish',
    'vigoron': 'Vigoron',
    'plato tipico leones que consiste en yuca cocida con chicharron y ensalada de repollo con tomate comunmente servido sobre una hoja de platano es el platillo mas emblematico de leon': 'A typical Leonese dish made with boiled cassava, pork cracklings and cabbage-tomato salad, commonly served on a banana leaf. It is Leon\'s most emblematic dish.',
    'mercado central de leon': 'Leon Central Market',
    'todo el dia': 'All day',
    'bocadillo': 'Snack',
    'quesillo': 'Quesillo',
    'tortilla rellena de queso fresco crema cebolla encurtida y un toque de vinagre es un bocadillo tradicional perfecto para cualquier momento del dia': 'A tortilla filled with fresh cheese, cream, pickled onion and a touch of vinegar. It is a traditional snack perfect at any time of day.',
    'pueblo de la paz centro camino a leon': 'La Paz Centro, on the way to Leon',
    'indio viejo': 'Indio Viejo',
    'guiso tradicional hecho con carne desmechada masa de maiz tomate chile dulce y especias un platillo con historia que data de la epoca precolombina': 'A traditional stew made with shredded meat, corn dough, tomato, sweet pepper and spices. A historic dish with pre-Columbian roots.',
    'restaurantes tradicionales del centro': 'Traditional restaurants downtown',
    'almuerzo y cena': 'Lunch and dinner',
    'platillo tradicional': 'Traditional Dish',
    'nacatamal': 'Nacatamal',
    'similar al tamal pero mas grande y jugoso relleno de masa de maiz carne de cerdo arroz papa tomate y hierbabuena envuelto en hoja de platano': 'Similar to a tamal, but larger and juicier, filled with corn dough, pork, rice, potato, tomato and mint, wrapped in banana leaf.',
    'disponible los domingos en todo leon': 'Available on Sundays throughout Leon',
    'especialmente domingos en la manana': 'Especially Sunday mornings',
    'sopa': 'Soup',
    'sopa de mondongo': 'Mondongo Soup',
    'sopa abundante preparada con panza de res vegetales variados y especias perfecta para recuperar energias despues de un dia de turismo': 'A hearty soup made with beef tripe, assorted vegetables and spices. Perfect for recharging after a day of touring.',
    'comedores populares y restaurantes': 'Local eateries and restaurants',
    'almuerzo': 'Lunch',
    'desayuno': 'Breakfast',
    'gallo pinto': 'Gallo Pinto',
    'el desayuno nacional de nicaragua arroz y frijoles rojos mezclados y fritos usualmente servido con huevos queso crema y tortillas': 'Nicaragua\'s national breakfast: rice and red beans mixed and fried, usually served with eggs, cheese, cream and tortillas.',
    'todos los restaurantes y comedores': 'All restaurants and eateries',
    'desayuno principalmente': 'Mainly breakfast',
    'restaurantes recomendados': 'Recommended Restaurants',
    'los mejores lugares para disfrutar de la autentica comida leonesa': 'The best places to enjoy authentic Leonese food',
    'comida tradicional': 'Traditional food',
    'fusion nicaraguense': 'Nicaraguan fusion',
    'vigoron y comida callejera': 'Vigoron and street food',
    'fritanga tradicional': 'Traditional fritanga',
    'tips gastronomicos': 'Gastronomy Tips',
    'horarios': 'Schedules',
    'el vigoron se disfruta mejor en el mercado durante el dia los nacatamales se venden principalmente los domingos por la manana': 'Vigoron is best enjoyed at the market during the day. Nacatamales are mainly sold on Sunday mornings.',
    'precios': 'Prices',
    'la comida callejera y del mercado es muy economica los restaurantes ofrecen porciones generosas a precios razonables': 'Street and market food is very affordable. Restaurants offer generous portions at reasonable prices.',
    'sabor': 'Flavor',
    'no olvides probar el chimichurri nicaraguense pide siempre tu comida con ensalada para mas sabor': 'Do not forget to try Nicaraguan chimichurri. Always ask for salad with your meal for extra flavor.',
    'quieres un tour gastronomico': 'Want a food tour?',
    'organiza un recorrido guiado por los mejores lugares de comida en leon con expertos locales que conocen cada rincon culinario de la ciudad': 'Organize a guided route through the best food spots in Leon with local experts who know every culinary corner of the city.',
    'reservar tour gastronomico': 'Book food tour',
    'ver eventos gastronomicos': 'View food events',
    'armar itinerario': 'Build itinerary',

    'actividades y experiencias vive leon': 'Activities and Experiences | Vive Leon',
    'actividades y experiencias': 'Activities and Experiences',
    'vive aventuras inolvidables en leon desde deportes extremos en volcanes hasta relajantes paseos culturales por la ciudad colonial': 'Live unforgettable adventures in Leon, from extreme sports on volcanoes to relaxing cultural walks through the colonial city.',
    'todas las actividades': 'All Activities',
    'elige tu aventura perfecta en leon': 'Choose your perfect adventure in Leon',
    'sandboarding en cerro negro': 'Sandboarding on Cerro Negro',
    'la actividad mas emocionante de nicaragua sube al volcan cerro negro y deslizate por sus laderas de arena negra a velocidades de hasta 80 km h': 'Nicaragua\'s most exciting activity. Climb Cerro Negro Volcano and slide down its black sand slopes at speeds up to 80 km/h.',
    'duracion': 'Duration:',
    'precio': 'Price:',
    'disponibilidad': 'Availability:',
    '5 6 horas': '5-6 hours',
    '30 35 usd': '$30 - $35 USD',
    'aprox c 1 104 c 1 288': 'Approx. C$1,104 - C$1,288',
    'todos los dias': 'Every day',
    'intermedio a avanzado': 'Intermediate to Advanced',
    'incluye': 'Includes:',
    'transporte': 'Transportation',
    'equipo completo': 'Full equipment',
    'guia certificado': 'Certified guide',
    'seguro': 'Insurance',
    'reservar ahora': 'Book now',
    'surf en las penitas': 'Surfing in Las Penitas',
    'aprende a surfear o perfecciona tu tecnica en las olas consistentes del pacifico nicaraguense clases para principiantes y avanzados disponibles': 'Learn to surf or improve your technique on the consistent waves of the Nicaraguan Pacific. Lessons are available for beginners and advanced surfers.',
    '2 3 horas por sesion': '2-3 hours per session',
    '25 45 usd': '$25 - $45 USD',
    'aprox c 920 c 1 656': 'Approx. C$920 - C$1,656',
    'todo el ano': 'Year-round',
    'todos los niveles': 'All levels',
    'tabla de surf': 'Surfboard',
    'instructor': 'Instructor',
    'lycra rashguard': 'Rashguard',
    'caminata nocturna al volcan telica': 'Night Hike to Telica Volcano',
    'una experiencia unica camina bajo las estrellas hasta el crater del volcan telica y observa el resplandor incandescente del magma': 'A unique experience: walk under the stars to the crater of Telica Volcano and observe the glowing magma.',
    '6 8 horas': '6-8 hours',
    '35 40 usd': '$35 - $40 USD',
    'aprox c 1 288 c 1 472': 'Approx. C$1,288 - C$1,472',
    'tours nocturnos y diurnos': 'Night and day tours',
    'intermedio': 'Intermediate',
    'guia experto': 'Expert guide',
    'linternas': 'Flashlights',
    'cena': 'Dinner',
    'tour colonial por leon': 'Colonial Tour of Leon',
    'explora la rica historia de leon con un guia local visita iglesias coloniales museos murales revolucionarios y la famosa catedral': 'Explore Leon\'s rich history with a local guide. Visit colonial churches, museums, revolutionary murals and the famous cathedral.',
    '3 4 horas': '3-4 hours',
    '15 25 usd': '$15 - $25 USD',
    'aprox c 552 c 920': 'Approx. C$552 - C$920',
    'para todos': 'For everyone',
    'guia bilingue': 'Bilingual guide',
    'entradas a museos': 'Museum tickets',
    'agua': 'Water',
    'kayak en isla juan venado': 'Kayaking on Juan Venado Island',
    'navega en kayak por los manglares de la reserva natural isla juan venado observa aves exoticas cocodrilos y disfruta de la naturaleza virgen': 'Kayak through the mangroves of Juan Venado Island Nature Reserve. Spot exotic birds, crocodiles and enjoy untouched nature.',
    '4 5 horas': '4-5 hours',
    '40 50 usd': '$40 - $50 USD',
    'aprox c 1 472 c 1 840': 'Approx. C$1,472 - C$1,840',
    'martes a domingo': 'Tuesday to Sunday',
    'principiante a intermedio': 'Beginner to Intermediate',
    'kayak': 'Kayak',
    'chaleco salvavidas': 'Life jacket',
    'guia naturalista': 'Nature guide',
    'snack': 'Snack',
    'tour gastronomico': 'Food Tour',
    'descubre los sabores de leon con un recorrido por mercados fritangas y restaurantes tradicionales prueba vigoron quesillo indio viejo y mas': 'Discover Leon\'s flavors with a route through markets, fritangas and traditional restaurants. Try vigoron, quesillo, indio viejo and more.',
    '3 horas': '3 hours',
    '30 40 usd': '$30 - $40 USD',
    'lunes a sabado': 'Monday to Saturday',
    'guia gastronomico': 'Food guide',
    'todas las degustaciones': 'All tastings',
    'bebidas': 'Drinks',
    'operadores turisticos certificados': 'Certified Tour Operators',
    'empresas confiables para organizar tus actividades': 'Trusted companies to organize your activities',
    'volcanes y trekking': 'Volcanoes and trekking',
    'tours generales': 'General tours',
    'eco turismo': 'Eco-tourism',
    'surf y playa': 'Surf and beach',
    'consejos para tu aventura': 'Tips for Your Adventure',
    'que llevar': 'What to bring',
    'ropa comoda zapatos cerrados protector solar sombrero y mucha agua': 'Comfortable clothes, closed shoes, sunscreen, a hat and plenty of water.',
    'clima': 'Weather',
    'leon es caluroso todo el ano temperatura promedio 28 35 c hidratarse es esencial': 'Leon is hot year-round. Average temperature is 28-35 C. Hydration is essential.',
    'reserva': 'Booking',
    'reserva con anticipacion en temporada alta especialmente entre diciembre y abril': 'Book ahead during high season, especially between December and April.',
    'condicion': 'Fitness',
    'algunas actividades requieren buena condicion fisica consulta antes de reservar': 'Some activities require good physical condition. Ask before booking.',
    'necesitas un paquete personalizado': 'Need a custom package?',
    'combina varias actividades y crea tu itinerario perfecto nuestros expertos te ayudaran a planificar la experiencia ideal para ti': 'Combine several activities and create your perfect itinerary. Our experts will help you plan the ideal experience for you.',
    'crear paquete personalizado': 'Create custom package',
    'inspirarte en galeria': 'Get inspired in the gallery',

    'historia y cultura vive leon': 'History and Culture | Vive Leon',
    'historia y cultura de leon': 'History and Culture of Leon',
    'conoce la historia cultura arquitectura colonial museos y tradiciones que hacen de leon uno de los destinos mas representativos de nicaragua': 'Discover the history, culture, colonial architecture, museums and traditions that make Leon one of Nicaragua\'s most representative destinations.',
    'una ciudad colonial universitaria y artistica donde cada calle guarda memoria tradicion y orgullo nicaraguense': 'A colonial, university and artistic city where every street holds memory, tradition and Nicaraguan pride.',
    'pasado colonial': 'Colonial Past',
    'una ciudad con memoria viva': 'A city with living memory',
    'leon es una de las ciudades mas importantes de nicaragua por su herencia colonial su vida intelectual y su papel como centro cultural del occidente del pais sus iglesias museos calles y plazas narran siglos de historia entre volcanes y arquitectura patrimonial': 'Leon is one of Nicaragua\'s most important cities because of its colonial heritage, intellectual life and role as the cultural center of the country\'s west. Its churches, museums, streets and squares tell centuries of history among volcanoes and heritage architecture.',
    'la relacion entre leon viejo y la ciudad actual revela una identidad marcada por el traslado la resistencia y la continuidad hoy leon conserva esa memoria en sus espacios religiosos universitarios literarios y populares': 'The relationship between Old Leon and the current city reveals an identity shaped by relocation, resilience and continuity. Today, Leon preserves that memory in its religious, university, literary and popular spaces.',
    'explorar destinos historicos': 'Explore historic destinations',
    'catedral plazas y calles coloniales forman el corazon cultural de leon': 'The cathedral, squares and colonial streets form Leon\'s cultural heart.',
    'patrimonio arquitectonico': 'Architectural Heritage',
    'espacios que conectan la historia colonial religiosa y cultural de la ciudad': 'Spaces that connect the city\'s colonial, religious and cultural history',
    'patrimonio': 'Heritage',
    'la gran referencia arquitectonica de la ciudad reconocida por su escala su historia religiosa y las vistas del centro desde sus techos blancos': 'The city\'s great architectural landmark, known for its scale, religious history and views of downtown from its white rooftops.',
    'arquitectura colonial': 'Colonial architecture',
    'centro historico': 'Historic center',
    'historia': 'History',
    'el antiguo asentamiento colonial conserva los restos de la primera ciudad abandonada tras la actividad volcanica del siglo xvii': 'The old colonial settlement preserves the remains of the first city, abandoned after volcanic activity in the 17th century.',
    'sitio arqueologico': 'Archaeological site',
    'cultura': 'Culture',
    'centro historico': 'Historic Center',
    'calles fachadas iglesias y plazas que invitan a caminar con calma y descubrir la vida cotidiana de una ciudad con caracter propio': 'Streets, facades, churches and squares invite you to walk slowly and discover daily life in a city with its own character.',
    'ideal para caminar': 'Ideal for walking',
    'fotografia y cultura': 'Photography and culture',
    'tour colonial': 'Colonial tour',
    'arte poesia y pensamiento': 'Art, Poetry and Thought',
    'leon se entiende mejor cuando se escucha su voz cultural': 'Leon is better understood when you listen to its cultural voice',
    'literatura': 'Literature',
    'la ciudad mantiene una fuerte tradicion literaria y poetica asociada a figuras como ruben dario y a una identidad intelectual muy presente': 'The city maintains a strong literary and poetic tradition, associated with figures such as Ruben Dario and a very present intellectual identity.',
    'museos y arte': 'Museums and Art',
    'museos murales casas historicas y espacios culturales permiten descubrir relatos locales desde el arte la memoria y la creatividad popular': 'Museums, murals, historic houses and cultural spaces reveal local stories through art, memory and popular creativity.',
    'vida universitaria': 'University Life',
    'el ambiente estudiantil aporta movimiento conversacion y energia a la ciudad reforzando su papel como centro de pensamiento y encuentro': 'The student environment brings movement, conversation and energy to the city, reinforcing its role as a center of thought and gathering.',
    'tradiciones que siguen vivas': 'Traditions That Remain Alive',
    'celebraciones religiosas ferias culturales y costumbres populares dan ritmo al calendario leones': 'Religious celebrations, cultural fairs and popular customs set the rhythm of Leon\'s calendar',
    'semana santa': 'Holy Week',
    'procesiones y expresiones religiosas': 'Processions and religious expressions',
    'ferias culturales': 'Cultural fairs',
    'arte comida musica y comunidad': 'Art, food, music and community',
    'fiestas patronales': 'Patron saint festivities',
    'devocion y celebraciones populares': 'Devotion and popular celebrations',
    'mercados y sabores': 'Markets and Flavors',
    'gastronomia como memoria cotidiana': 'Gastronomy as everyday memory',
    'conoce leon con una mirada historica': 'Discover Leon through a historical lens',
    'camina sus calles visita sus iglesias conversa con guias locales y descubre como la historia la cultura y la vida diaria se mezclan en cada rincon': 'Walk its streets, visit its churches, talk with local guides and discover how history, culture and daily life blend in every corner.',
    'ver tour colonial': 'View colonial tour',
    'contactar guia': 'Contact a guide',

    'galeria vive leon': 'Gallery | Vive Leon',
    'explora una galeria visual de leon nicaragua con imagenes de sus volcanes playas gastronomia cultura y arquitectura colonial': 'Explore a visual gallery of Leon, Nicaragua, with images of its volcanoes, beaches, gastronomy, culture and colonial architecture.',
    'galeria de vive leon': 'Vive Leon Gallery',
    'postales de volcanes playas calles coloniales sabores y experiencias que muestran la energia visual de leon': 'Postcards of volcanoes, beaches, colonial streets, flavors and experiences that show Leon\'s visual energy.',
    'leon en imagenes': 'Leon in Images',
    'un recorrido visual por los paisajes sabores y tradiciones que hacen unica a la ciudad': 'A visual route through the landscapes, flavors and traditions that make the city unique',
    'categorias de galeria': 'Gallery categories',
    'todo': 'All',
    'ciudad colonial': 'Colonial city',
    'volcanes': 'Volcanoes',
    'playas': 'Beaches',
    'aventura': 'Adventure',
    'aventura volcanica': 'Volcanic adventure',
    'atardeceres del pacifico': 'Pacific sunsets',
    'calles coloniales': 'Colonial Streets',
    'vida urbana': 'Urban life',
    'rutas de naturaleza': 'Nature routes',
    'sabor leones': 'Leonese flavor',
    'memoria historica': 'Historical memory',
    'mercado local': 'Local Market',
    'color y vida cotidiana': 'Color and daily life',
    'fachada catedral': 'Cathedral Facade',
    'detalle monumental': 'Monumental detail',
    'kayak y naturaleza': 'Kayak and Nature',
    'experiencias al aire libre': 'Outdoor experiences',
    'explora detras de cada imagen': 'Explore Behind Each Image',
    'cada postal conecta con una forma distinta de vivir leon': 'Each postcard connects with a different way to experience Leon',
    'rutas de aventura': 'Adventure routes',
    'volcanes playa kayak y caminatas para quienes buscan movimiento y paisajes intensos': 'Volcanoes, beach, kayaking and hikes for travelers seeking movement and intense landscapes.',
    'sabores de leon': 'Flavors of Leon',
    'mercados platillos tipicos y paradas gastronomicas que tambien cuentan la historia local': 'Markets, typical dishes and food stops that also tell the local story.',
    'ver gastronomia': 'View gastronomy',
    'ver galeria': 'View gallery',
    'calles iglesias y museos para entender la identidad colonial artistica y universitaria': 'Streets, churches and museums to understand the colonial, artistic and university identity.',
    'ver historia': 'View history',
    'ver destino': 'View destination',
    'inspirate y arma tu proxima visita': 'Get inspired and plan your next visit',
    'usa esta galeria como punto de partida para elegir destinos actividades y recorridos que encajen con tu forma de viajar': 'Use this gallery as a starting point to choose destinations, activities and routes that match your travel style.',
    'ver destinos': 'View destinations',
    'planificar viaje': 'Plan trip',

    'itinerarios vive leon': 'Itineraries | Vive Leon',
    'planifica tu visita a leon con itinerarios turisticos de un dia fin de semana aventura cultura gastronomia y naturaleza': 'Plan your visit to Leon with tourist itineraries for one day, a weekend, adventure, culture, gastronomy and nature.',
    'itinerarios para descubrir leon': 'Itineraries to Discover Leon',
    'rutas listas para combinar historia volcanes comida tipica playa y cultura segun tu tiempo y estilo de viaje': 'Ready-made routes to combine history, volcanoes, typical food, beach and culture according to your time and travel style.',
    'elige tu ruta ideal': 'Choose Your Ideal Route',
    'planes pensados para recorrer leon sin prisa con paradas claras y experiencias memorables': 'Plans designed to explore Leon without rushing, with clear stops and memorable experiences',
    '1 dia': '1 day',
    'cultural': 'Cultural',
    'ligero': 'Light',
    'leon en 1 dia': 'Leon in 1 Day',
    'una ruta compacta para conocer los puntos esenciales del centro historico probar comida tipica y cerrar con una vista memorable': 'A compact route to see the essential points of the historic center, try typical food and finish with a memorable view.',
    'parque central y catedral de leon': 'Central Park and Leon Cathedral',
    'techos de la catedral': 'Cathedral rooftops',
    'almuerzo tipico en el centro': 'Typical lunch downtown',
    'museo o paseo colonial al atardecer': 'Museum or colonial walk at sunset',
    '2 dias': '2 days',
    'colonial': 'Colonial',
    'parejas': 'Couples',
    'fin de semana colonial': 'Colonial Weekend',
    'perfecto para caminar fotografiar fachadas visitar iglesias probar sabores locales y dedicar una manana a leon viejo': 'Perfect for walking, photographing facades, visiting churches, trying local flavors and dedicating a morning to Old Leon.',
    'centro historico y catedral': 'Historic center and cathedral',
    'museos y cafes locales': 'Museums and local cafes',
    'ruinas de leon viejo': 'Old Leon Ruins',
    'cena tradicional': 'Traditional dinner',
    'medio dia': 'Half day',
    'activo': 'Active',
    'ruta de aventura': 'Adventure Route',
    'disenada para quienes quieren sentir la energia volcanica de leon con sandboarding caminatas y paisajes abiertos': 'Designed for those who want to feel Leon\'s volcanic energy through sandboarding, hikes and open landscapes.',
    'salida temprano hacia cerro negro': 'Early departure to Cerro Negro',
    'caminata al crater': 'Hike to the crater',
    'regreso y comida local': 'Return and local meal',
    'ver actividad': 'View activity',
    'sabores': 'Flavors',
    'familias': 'Families',
    'ruta gastronomica': 'Food Route',
    'una tarde para saborear mercados fritangas bocadillos tradicionales y platos que explican la cocina leonesa desde la mesa': 'An afternoon to taste markets, fritangas, traditional snacks and dishes that explain Leonese cuisine from the table.',
    'mercado central': 'Central Market',
    'vigoron y quesillo': 'Vigoron and quesillo',
    'cafe o refresco local': 'Coffee or local drink',
    'cena de comida tipica': 'Typical food dinner',
    'guia local': 'Local guide',
    'ruta cultural e historica': 'Cultural and Historical Route',
    'para visitantes curiosos que quieren entender leon desde sus ruinas su arquitectura sus museos y su tradicion literaria': 'For curious visitors who want to understand Leon through its ruins, architecture, museums and literary tradition.',
    'catedral y centro historico': 'Cathedral and historic center',
    'museo o casa historica': 'Museum or historic house',
    'recorrido por murales': 'Mural route',
    'explorar cultura': 'Explore culture',
    'playa': 'Beach',
    'relax': 'Relax',
    'naturaleza y playa': 'Nature and Beach',
    'una salida para bajar el ritmo playa manglares atardecer y una conexion mas tranquila con el pacifico leones': 'An outing to slow down: beach, mangroves, sunset and a calmer connection with Leon\'s Pacific coast.',
    'dia completo': 'Full day',
    'traslado a las penitas': 'Transfer to Las Penitas',
    'paseo por la costa': 'Walk along the coast',
    'kayak o manglares': 'Kayak or mangroves',
    'atardecer frente al mar': 'Sunset by the sea',
    'ver playa': 'View beach',
    'compara antes de salir': 'Compare Before You Go',
    'una guia rapida para elegir el plan que mejor encaja con tu viaje': 'A quick guide to choose the plan that best fits your trip',
    'itinerario': 'Itinerary',
    'experiencia': 'Experience',
    'recomendado para': 'Recommended for',
    'cultural y urbana': 'Cultural and urban',
    'visitantes con poco tiempo': 'Visitors with limited time',
    'volcanes y adrenalina': 'Volcanoes and adrenaline',
    'grupos activos': 'Active groups',
    'comida tipica': 'Typical food',
    'familias y parejas': 'Families and couples',
    'descanso y paisaje': 'Rest and scenery',
    'viajeros relajados': 'Relaxed travelers',
    'consejos para planificar': 'Planning Tips',
    'pequenos detalles que hacen que el recorrido fluya mejor': 'Small details that help the route flow better',
    'hidratate': 'Stay hydrated',
    'leon es caluroso casi todo el ano lleva agua ropa fresca y pausas entre paradas': 'Leon is hot almost all year. Bring water, light clothing and pauses between stops.',
    'cuida el sol': 'Mind the sun',
    'protector solar sombrero y lentes ayudan mucho en volcanes techos y caminatas urbanas': 'Sunscreen, a hat and sunglasses help a lot on volcanoes, rooftops and city walks.',
    'lleva efectivo': 'Bring cash',
    'es util para mercados transporte corto bebidas entradas pequenas y comida callejera': 'It is useful for markets, short transport, drinks, small entrance fees and street food.',
    'reserva tours': 'Book tours',
    'para volcanes kayak o traslados fuera de la ciudad conviene coordinar con anticipacion': 'For volcanoes, kayaking or transfers outside the city, it is best to coordinate in advance.',
    'arma tu propio recorrido': 'Build Your Own Route',
    'combina historia gastronomia aventura y playa en un itinerario a tu medida te ayudamos a ordenar tiempos traslados y experiencias': 'Combine history, gastronomy, adventure and beach in a custom itinerary. We help you organize timing, transfers and experiences.',
    'explorar actividades': 'Explore activities',
    'contactar asesor': 'Contact an advisor',

    'eventos y tradiciones vive leon': 'Events and Traditions | Vive Leon',
    'descubre eventos fiestas procesiones ferias gastronomicas y tradiciones culturales de leon nicaragua': 'Discover events, festivals, processions, food fairs and cultural traditions in Leon, Nicaragua.',
    'eventos y tradiciones de leon': 'Events and Traditions of Leon',
    'celebraciones religiosas cultura popular ferias musica y gastronomia que mantienen viva la identidad leonesa durante todo el ano': 'Religious celebrations, popular culture, fairs, music and gastronomy keep Leonese identity alive all year.',
    'tradiciones principales': 'Main Traditions',
    'momentos especiales para vivir leon con respeto curiosidad y espiritu local': 'Special moments to experience Leon with respect, curiosity and local spirit',
    'tradicion religiosa': 'Religious tradition',
    'semana santa en leon': 'Holy Week in Leon',
    'una de las temporadas mas significativas de la ciudad marcada por procesiones visitas a templos ambiente familiar y expresiones de fe en calles historicas': 'One of the city\'s most meaningful seasons, marked by processions, church visits, family atmosphere and expressions of faith in historic streets.',
    'las fechas cambian cada ano conviene confirmar programacion local antes de viajar': 'Dates change every year. It is best to confirm the local schedule before traveling.',
    'recorridos culturales': 'Cultural Routes',
    'visitas a iglesias museos murales plazas y espacios artisticos que conectan con la historia universitaria y colonial de leon': 'Visits to churches, museums, murals, squares and artistic spaces connected to Leon\'s university and colonial history.',
    'ferias gastronomicas': 'Food Fairs',
    'espacios para probar vigoron quesillo fritanga refrescos naturales y dulces tradicionales en un ambiente cercano y popular': 'Spaces to try vigoron, quesillo, fritanga, natural drinks and traditional sweets in a friendly local atmosphere.',
    'vida local': 'Local life',
    'celebraciones populares': 'Popular Celebrations',
    'musica ventas encuentros comunitarios y actividades de barrio que muestran el lado mas cotidiano y calido de la ciudad': 'Music, stalls, community gatherings and neighborhood activities that show the city\'s warm everyday side.',
    'ciudad viva': 'Living city',
    'fiestas y conmemoraciones': 'Festivities and Commemorations',
    'fechas civicas religiosas y culturales llenan plazas y calles con actos recorridos gastronomia y expresiones artisticas': 'Civic, religious and cultural dates fill squares and streets with ceremonies, routes, gastronomy and artistic expression.',
    'calendario cultural sugerido': 'Suggested Cultural Calendar',
    'una guia general de temporadas algunas actividades cambian de fecha y deben confirmarse localmente': 'A general seasonal guide. Some activities change dates and should be confirmed locally.',
    'marzo abril': 'March / April',
    'procesiones visitas religiosas recorridos culturales y mayor movimiento en el centro historico': 'Processions, religious visits, cultural routes and more activity in the historic center.',
    'museos y cultura': 'Museums and Culture',
    'exposiciones recorridos patrimoniales visitas a iglesias y experiencias guiadas por la ciudad': 'Exhibitions, heritage routes, church visits and guided city experiences.',
    'fines de semana': 'Weekends',
    'mercados y gastronomia': 'Markets and Gastronomy',
    'ambiente local para probar comida tipica caminar por el centro y descubrir sabores tradicionales': 'A local atmosphere to try typical food, walk downtown and discover traditional flavors.',
    'temporadas especiales': 'Special seasons',
    'ferias y celebraciones': 'Fairs and Celebrations',
    'actividades comunitarias musica arte popular y eventos vinculados a fechas religiosas o civicas': 'Community activities, music, folk art and events linked to religious or civic dates.',
    'consejos para disfrutar eventos': 'Tips for Enjoying Events',
    'vive las tradiciones con comodidad y respeto por la comunidad local': 'Experience traditions comfortably and respectfully with the local community',
    'llega temprano': 'Arrive early',
    'en celebraciones concurridas llegar con tiempo ayuda a caminar ubicarse y disfrutar sin prisa': 'At busy celebrations, arriving early helps you walk, settle in and enjoy without rushing.',
    'respeta espacios': 'Respect spaces',
    'en procesiones o templos manten distancia baja el volumen y sigue las indicaciones locales': 'During processions or in churches, keep distance, lower your volume and follow local guidance.',
    'fotografia con cuidado': 'Photograph with care',
    'pide permiso si vas a fotografiar personas especialmente durante actividades religiosas': 'Ask permission if you photograph people, especially during religious activities.',
    'mantente fresco': 'Stay cool',
    'lleva agua ropa comoda protector solar y efectivo para compras pequenas o transporte': 'Bring water, comfortable clothing, sunscreen and cash for small purchases or transport.',
    'conecta con la cultura leonesa': 'Connect with Leonese Culture',
    'combina eventos con historia comida tipica y recorridos visuales para entender mejor cada tradicion': 'Combine events with history, typical food and visual routes to better understand each tradition.',
    'consulta proximas actividades': 'Ask About Upcoming Activities',
    'si quieres coincidir tu viaje con una feria procesion o recorrido especial podemos ayudarte a revisar opciones y organizar tu visita': 'If you want your trip to match a fair, procession or special route, we can help you review options and organize your visit.',
    'solicitar informacion': 'Request information',

    'como llegar vive leon': 'How to Get There | Vive Leon',
    'encuentra informacion practica para llegar a leon nicaragua en vehiculo privado bus taxi o transporte turistico': 'Find practical information for reaching Leon, Nicaragua by private vehicle, bus, taxi or tourist transport.',
    'como llegar a leon': 'How to Get to Leon',
    'una guia practica para llegar a la ciudad moverte con confianza y conectar con playas volcanes y rutas culturales': 'A practical guide to reach the city, move around confidently and connect with beaches, volcanoes and cultural routes.',
    'guia para viajeros': 'Traveler Guide',
    'leon puerta del occidente nicaraguense': 'Leon, gateway to western Nicaragua',
    'leon se ubica en el occidente de nicaragua y funciona como base ideal para explorar el centro historico volcanes playas cercanas y destinos culturales la ciudad se conecta principalmente por carretera con managua y otros puntos del pais': 'Leon is located in western Nicaragua and works as an ideal base to explore the historic center, volcanoes, nearby beaches and cultural destinations. The city connects mainly by road with Managua and other parts of the country.',
    'ya sea que viajes en bus vehiculo privado o transporte turistico conviene planificar horarios clima y traslados segun el tipo de experiencia que buscas': 'Whether you travel by bus, private vehicle or tourist transport, it is best to plan schedules, weather and transfers according to the experience you want.',
    'solicitar ayuda': 'Request help',
    'mapa de ubicacion de leon nicaragua': 'Location map of Leon, Nicaragua',
    'opciones de transporte': 'Transport Options',
    'elige la forma de llegada que mejor encaje con tu presupuesto tiempo y comodidad': 'Choose the way to arrive that best fits your budget, time and comfort',
    'vehiculo privado': 'Private vehicle',
    'ideal si quieres flexibilidad para salir temprano detenerte en ruta y visitar playas o volcanes cercanos sin depender de horarios': 'Ideal if you want flexibility to leave early, stop on the way and visit nearby beaches or volcanoes without depending on schedules.',
    'mas flexible': 'Most flexible',
    'bus interurbano': 'Intercity bus',
    'una opcion economica para viajeros que salen desde managua u otras ciudades conviene confirmar terminales y horarios el mismo dia': 'An affordable option for travelers leaving from Managua or other cities. It is best to confirm terminals and schedules the same day.',
    'mas economico': 'Most affordable',
    'taxi o transporte privado': 'Taxi or private transport',
    'recomendado si viajas con equipaje llegas tarde o prefieres un traslado directo desde aeropuerto hotel o terminal': 'Recommended if you travel with luggage, arrive late or prefer a direct transfer from the airport, hotel or terminal.',
    'mas comodo': 'Most comfortable',
    'operador turistico': 'Tour operator',
    'util para combinar traslado con actividades como cerro negro las penitas telica o recorridos culturales guiados': 'Useful for combining transfers with activities such as Cerro Negro, Las Penitas, Telica or guided cultural routes.',
    'mas organizado': 'Most organized',
    'como moverte dentro de leon': 'Getting Around Leon',
    'el centro historico se disfruta caminando pero algunos destinos requieren transporte coordinado': 'The historic center is best enjoyed on foot, but some destinations require arranged transport',
    'camina el centro': 'Walk downtown',
    'la catedral plazas iglesias cafes y museos estan cerca entre si usa calzado comodo y evita las horas de mas sol': 'The cathedral, squares, churches, cafes and museums are close to each other. Wear comfortable shoes and avoid the sunniest hours.',
    'usa taxi para distancias largas': 'Use taxis for long distances',
    'para moverte fuera del centro o regresar de noche coordina transporte con anticipacion y confirma precio antes de salir': 'To move outside downtown or return at night, arrange transport ahead and confirm the price before leaving.',
    'reserva tours fuera de la ciudad': 'Book tours outside the city',
    'volcanes manglares y playas suelen requerir vehiculo guia o punto de encuentro planifica tiempos de ida y regreso': 'Volcanoes, mangroves and beaches usually require a vehicle, guide or meeting point. Plan departure and return times.',
    'antes de viajar': 'Before Traveling',
    'detalles simples que hacen el traslado mas tranquilo': 'Simple details that make transfers smoother',
    'revisa el clima': 'Check the weather',
    'leon es caluroso lleva agua ropa fresca y proteccion solar especialmente si caminaras al mediodia': 'Leon is hot. Bring water, light clothing and sun protection, especially if you will walk at midday.',
    'te servira para buses taxis mercados entradas pequenas y compras rapidas durante el recorrido': 'You will need it for buses, taxis, markets, small entrance fees and quick purchases during your route.',
    'ten mapa disponible': 'Keep a map available',
    'guarda la ubicacion del hotel puntos de encuentro y rutas principales por si pierdes conexion movil': 'Save your hotel location, meeting points and main routes in case you lose mobile connection.',
    'confirma horarios': 'Confirm schedules',
    'horarios de buses tours y entradas pueden cambiar verifica antes de salir sobre todo en temporada alta': 'Bus, tour and entrance schedules can change. Verify before leaving, especially in high season.',
    'conecta tu llegada con el viaje completo': 'Connect Your Arrival With the Full Trip',
    'despues de resolver el traslado arma una ruta con destinos comida tipica actividades y tiempo de descanso': 'After sorting out transport, build a route with destinations, typical food, activities and rest time.',
    'consultar transporte': 'Ask about transport',

    'contacto vive leon': 'Contact | Vive Leon',
    'tienes preguntas o necesitas informacion estamos aqui para ayudarte a planificar tu visita perfecta a leon': 'Have questions or need information? We are here to help you plan your perfect visit to Leon.',
    'envianos un mensaje': 'Send us a message',
    'nombre completo': 'Full name *',
    'tu nombre': 'Your name',
    'correo electronico': 'Email *',
    'asunto': 'Subject *',
    'motivo de tu consulta': 'Reason for your inquiry',
    'mensaje': 'Message *',
    'cuentanos como podemos ayudarte': 'Tell us how we can help you...',
    'enviar mensaje': 'Send message',
    'comentarios y resenas': 'Comments and Reviews',
    '5 de 5 estrellas': '5 out of 5 stars',
    '4 de 5 estrellas': '4 out of 5 stars',
    'muy buena pagina web sencilla de utilizar y me ayudo mucho con mi visita a leon': 'Very good website, easy to use, and it helped me a lot with my visit to Leon.',
    'recomendado todo claro y bien organizado': 'Recommended. Everything is clear and well organized.',
    'excelente servicio y atencion muy buena pagina': 'Excellent service and attention, very good website.',
    'informacion de contacto': 'Contact Information',
    'direccion': 'Address',
    'calle central 123': 'Central Street #123',
    'leon nicaragua': 'Leon, Nicaragua',
    'telefonos': 'Phones',
    'mantente al dia con las ultimas noticias ofertas y eventos en nuestras redes sociales': 'Stay up to date with the latest news, offers and events on our social media.',
    'redes sociales': 'Social media',
    'horarios de atencion': 'Business Hours',
    'lunes viernes': 'Monday - Friday:',
    'sabados': 'Saturdays:',
    'domingos': 'Sundays:',
    'cerrado': 'Closed',
    'preguntas frecuentes': 'Frequently Asked Questions',
    'respuestas a las dudas mas comunes': 'Answers to the most common questions',
    'cual es la mejor epoca para visitar': 'What is the best time to visit?',
    'la temporada seca de noviembre a abril es ideal pero leon se puede visitar todo el ano': 'The dry season, from November to April, is ideal, but Leon can be visited year-round.',
    'necesito reservar con anticipacion': 'Do I need to book in advance?',
    'se recomienda reservar tours y actividades con 2 3 dias de anticipacion especialmente en temporada alta': 'We recommend booking tours and activities 2-3 days in advance, especially during high season.',
    'hay transporte desde managua': 'Is there transport from Managua?',
    'si hay buses frecuentes y podemos organizar transporte privado desde el aeropuerto': 'Yes, there are frequent buses and we can arrange private transport from the airport.',
    'aceptan pagos con tarjeta': 'Do you accept card payments?',
    'la mayoria de tours aceptan tarjeta pero se recomienda llevar efectivo para mercados y comida callejera': 'Most tours accept cards, but we recommend carrying cash for markets and street food.',
    'ya sabes como llegar': 'Do you know how to get there?',
    'revisa opciones de transporte ubicacion y consejos practicos antes de escribirnos para organizar tu visita': 'Review transport options, location and practical tips before writing to organize your visit.',
    'ver como llegar': 'See how to get there',
    'explorar itinerarios': 'Explore itineraries'
};

function initLanguageSwitcher() {
    const languageButton = document.querySelector('.language-button');
    const languageLabel = languageButton ? languageButton.querySelector('span') : null;
    const originalTitle = document.title;
    const textNodeOriginals = new WeakMap();
    const ignoredTextParents = ['SCRIPT', 'STYLE', 'NOSCRIPT', 'SVG', 'PATH'];

    const getSavedLanguage = () => {
        try {
            return localStorage.getItem(I18N_STORAGE_KEY) === 'en' ? 'en' : 'es';
        } catch (error) {
            return 'es';
        }
    };

    const saveLanguage = (language) => {
        try {
            localStorage.setItem(I18N_STORAGE_KEY, language);
        } catch (error) {
            // localStorage can be blocked in private contexts; the UI still toggles.
        }
    };

    const translateText = (value, language) => {
        if (language === 'es') {
            return value;
        }

        const translation = I18N_EN[normalizeI18nKey(value)];
        return translation || value;
    };

    const applyTextNodes = (language) => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const parent = node.parentElement;

                if (!parent || ignoredTextParents.includes(parent.tagName)) {
                    return NodeFilter.FILTER_REJECT;
                }

                if (!node.nodeValue.trim()) {
                    return NodeFilter.FILTER_REJECT;
                }

                return NodeFilter.FILTER_ACCEPT;
            }
        });

        let node = walker.nextNode();

        while (node) {
            if (!textNodeOriginals.has(node)) {
                textNodeOriginals.set(node, node.nodeValue);
            }

            const original = textNodeOriginals.get(node);
            const leadingSpace = original.match(/^\s*/)[0];
            const trailingSpace = original.match(/\s*$/)[0];
            const originalText = original.trim();
            const nextText = translateText(originalText, language);

            node.nodeValue = `${leadingSpace}${nextText}${trailingSpace}`;
            node = walker.nextNode();
        }
    };

    const applyAttributes = (language) => {
        const attributeSelectors = [
            ['placeholder', '[placeholder]'],
            ['aria-label', '[aria-label]'],
            ['alt', 'img[alt]'],
            ['title', '[title]'],
            ['content', 'meta[name="description"]']
        ];

        attributeSelectors.forEach(([attribute, selector]) => {
            document.querySelectorAll(selector).forEach((element) => {
                const originalKey = `i18nOriginal${attribute.replace(/[^a-z]/gi, '')}`;

                if (!element.dataset[originalKey]) {
                    element.dataset[originalKey] = element.getAttribute(attribute);
                }

                const original = element.dataset[originalKey];
                element.setAttribute(attribute, translateText(original, language));
            });
        });

        document.title = translateText(originalTitle, language);
    };

    const applyLanguage = (language) => {
        document.documentElement.lang = language;
        applyTextNodes(language);
        applyAttributes(language);

        if (languageLabel) {
            languageLabel.textContent = language.toUpperCase();
        }

        if (languageButton) {
            languageButton.setAttribute('aria-label', language === 'en' ? 'Switch language to Spanish' : 'Cambiar idioma');
            languageButton.setAttribute('title', language === 'en' ? 'Switch to Spanish' : 'Cambiar a ingles');
        }
    };

    let currentLanguage = getSavedLanguage();
    applyLanguage(currentLanguage);

    if (!languageButton) {
        return;
    }

    languageButton.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'es' ? 'en' : 'es';
        saveLanguage(currentLanguage);
        applyLanguage(currentLanguage);
    });
}

function normalizeI18nKey(value) {
    return String(value)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, ' ')
        .trim()
        .toLowerCase();
}

/*
  Funcionalidad global: submenus desplegables del header
  Pertenece a: todos los headers del sitio.
  Requiere:
  - Contenedores .nav-dropdown.
  - Boton .nav-dropdown-toggle con aria-expanded.
  - Panel .nav-dropdown-menu con enlaces internos.
  Sirve para: abrir submenus con hover mediante CSS y permitir que queden
  fijos al hacer click en el boton. Tambien cierra al hacer click fuera o
  presionar Escape. Incluye un pequeno delay al salir con el mouse para que
  el visitante pueda mover el cursor hacia las opciones sin que el submenu
  desaparezca inmediatamente.
*/
function initHeaderDropdowns() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    const hoverCloseDelay = 260;

    if (!dropdowns.length) {
        return;
    }

    const closeDropdown = (dropdown) => {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');

        dropdown.classList.remove('is-open');
        dropdown.classList.remove('is-hovered');
        if (toggle) {
            toggle.setAttribute('aria-expanded', 'false');
        }
    };

    const closeAllDropdowns = (currentDropdown = null) => {
        dropdowns.forEach((dropdown) => {
            if (dropdown !== currentDropdown) {
                closeDropdown(dropdown);
            }
        });
    };

    dropdowns.forEach((dropdown) => {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');
        let hoverCloseTimer;

        if (!toggle) {
            return;
        }

        dropdown.addEventListener('mouseenter', () => {
            clearTimeout(hoverCloseTimer);
            dropdown.classList.add('is-hovered');
        });

        dropdown.addEventListener('mouseleave', () => {
            clearTimeout(hoverCloseTimer);

            hoverCloseTimer = setTimeout(() => {
                dropdown.classList.remove('is-hovered');
            }, hoverCloseDelay);
        });

        toggle.addEventListener('click', (event) => {
            event.stopPropagation();

            const isOpen = dropdown.classList.contains('is-open');
            closeAllDropdowns(dropdown);

            dropdown.classList.toggle('is-open', !isOpen);
            toggle.setAttribute('aria-expanded', String(!isOpen));
        });
    });

    document.addEventListener('click', () => {
        closeAllDropdowns();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeAllDropdowns();
        }
    });
}
/*
  Funcionalidad de pagina: filtros de galeria
  Pertenece a: html/galeria.html.
  Requiere:
  - Botones con clase .gallery-pill y atributo data-filter.
  - Figuras con clase .gallery-item y atributo data-category.
  Sirve para: filtrar visualmente las imagenes del mosaico por categoria
  sin recargar la pagina.
*/
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.gallery-pill');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!filterButtons.length || !galleryItems.length) {
        return;
    }

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            filterButtons.forEach((item) => {
                item.classList.remove('active');
                item.setAttribute('aria-pressed', 'false');
            });

            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            galleryItems.forEach((item) => {
                const categories = item.dataset.category.split(' ');
                const shouldShow = filter === 'todo' || categories.includes(filter);

                item.hidden = !shouldShow;
            });
        });
    });
}
