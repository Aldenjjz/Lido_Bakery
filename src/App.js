import React, { useState, useEffect, useRef } from 'react';

// --- Mover AICakeGenerator FUERA del componente App ---
const AICakeGenerator = ({ t, currentLanguage, aiGenerator, setAiGenerator }) => {
  const aiResultRef = useRef(null);

  const handleAiChange = (e) => {
    const { name, value } = e.target;
    setAiGenerator(prev => ({ ...prev, [name]: value }));
    // No es necesario llamar a setAiGenerator del padre aquí,
    // porque estamos pasando el setter directamente como prop.
  };

  const generateCakeImage = () => {
    if (!aiGenerator.cakeType || !aiGenerator.celebration) {
      alert(t.errorMessage);
      return;
    }
    // Simular proceso de carga
    const generatedUrl = `https://placehold.co/600x400/f7f7f7/8b5a2b?text=Custom+${encodeURIComponent(aiGenerator.cakeType)}+for+${encodeURIComponent(aiGenerator.celebration)}`;
    setAiGenerator(prev => ({ ...prev, generatedImage: generatedUrl }));
    
    // Scroll al resultado
    setTimeout(() => {
      if (aiResultRef.current) {
        aiResultRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Componentes reutilizables locales al AICakeGenerator si es necesario
  const Button = ({ children, onClick, variant = "primary", className = "", size = "md" }) => {
    const sizeClasses = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3",
      lg: "px-8 py-4 text-lg"
    };
    const variantClasses = {
      primary: "bg-amber-600 text-white hover:bg-amber-700 shadow-lg hover:shadow-xl",
      secondary: "bg-transparent border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white",
      accent: "bg-rose-600 text-white hover:bg-rose-700 shadow-lg hover:shadow-xl"
    };
    return (
      <button
        onClick={onClick}
        className={`
          ${sizeClasses[size]} rounded-full font-medium transition-all duration-300 transform hover:scale-105
          ${variantClasses[variant]} ${className}
        `}
        type="button" // Asegurar type="button"
      >
        {children}
      </button>
    );
  };

  const Input = ({ label, type = "text", name, value, onChange, placeholder, required = false }) => (
    <div className="mb-6">
      {label && (
        <label className="block text-amber-800 font-medium mb-2">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full p-4 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50"
      />
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-rose-50 to-amber-50 rounded-3xl p-8 shadow-xl">
      <h3 className="text-3xl font-serif text-amber-800 mb-8 text-center">{t.dreamCake}</h3>
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <Input
            label={t.cakeType}
            name="cakeType"
            value={aiGenerator.cakeType}
            onChange={handleAiChange}
            placeholder={currentLanguage === 'en' ? "e.g. Wedding, Birthday" : "ej. Boda, Cumpleaños"}
            required
          />
          <Input
            label={t.celebration}
            name="celebration"
            value={aiGenerator.celebration}
            onChange={handleAiChange}
            placeholder={currentLanguage === 'en' ? "e.g. Ordinary, Thematic, Solemn" : "ej. Ordinaria, Temática, Solemne"}
            required
          />
          <Input
            label={t.colors}
            name="colors"
            value={aiGenerator.colors}
            onChange={handleAiChange}
            placeholder={currentLanguage === 'en' ? "e.g. Pink and gold" : "ej. Rosa y dorado"}
          />
          <Input
            label={t.images}
            name="images"
            value={aiGenerator.images}
            onChange={handleAiChange}
            placeholder={currentLanguage === 'en' ? "e.g. Flowers, hearts" : "ej. Flores, corazones"}
          />
          <Input
            label={t.decorations}
            name="decorations"
            value={aiGenerator.decorations}
            onChange={handleAiChange}
            placeholder={currentLanguage === 'en' ? "e.g. Fondant, fresh fruit" : "ej. Fondant, fruta fresca"}
          />
          <Input
            label={t.messagePlaceholder}
            name="message"
            value={aiGenerator.message}
            onChange={handleAiChange}
            placeholder={currentLanguage === 'en' ? "e.g. Happy Birthday Maria!" : "ej. ¡Feliz Cumpleaños María!"}
          />
          <Button 
            onClick={generateCakeImage} 
            className="w-full mt-4"
            size="lg"
          >
            {t.generate}
          </Button>
        </div>
        <div ref={aiResultRef} className="flex flex-col items-center">
          {aiGenerator.generatedImage ? (
            <div className="w-full space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h4 className="text-xl font-serif text-amber-800 mb-4 text-center">{t.aiResultTitle}</h4>
                <div className="relative">
                  <img 
                    src={aiGenerator.generatedImage} 
                    alt="Generated cake design" 
                    className="rounded-xl shadow-lg w-full h-auto"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {t.successMessage}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="accent" onClick={() => alert(t.aiResultSave)}>
                  {t.aiResultSave}
                </Button>
                <Button variant="secondary" onClick={generateCakeImage}>
                  {t.aiResultRegenerate}
                </Button>
              </div>
            </div>
          ) : (
            <div className="w-full h-96 bg-gradient-to-br from-amber-100 to-rose-100 rounded-2xl flex flex-col items-center justify-center text-amber-600 p-8 text-center">
              <div className="text-5xl mb-4">🎂</div>
              <h4 className="text-xl font-serif text-amber-800 mb-2">{t.generatePrompt}</h4>
              <p className="text-amber-600">
                {currentLanguage === 'en' 
                  ? "Fill in the form to generate your dream cake design" 
                  : "Completa el formulario para generar el diseño de tu pastel soñado"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
// --- Fin del componente AICakeGenerator ---

const App = () => {
  // Estados principales
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeSection, setActiveSection] = useState('welcome');
  const [formData, setFormData] = useState({});
  const [faqSearch, setFaqSearch] = useState('');
  const [aiGenerator, setAiGenerator] = useState({
    cakeType: '',
    celebration: '',
    colors: '',
    images: '',
    decorations: '',
    message: '',
    generatedImage: null
  });
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Traducciones (manteniendo tu contenido actualizado)
  const translations = {
    en: {
      welcome: "Welcome to Our Heart",
      about: "Our Pleasure",
      catalog: "Your Dreams",
      order: "Reserve with Us",
      faq: "Your Questions",
      gallery: "Your Celebration",
      contact: "Contact Us",
      news: "News",
      reserveNow: "Reserve Now",
      chatWithNeta: "Chat with Netobot01", // Botón presente
      yourQuestions: "Your Questions",
      dreamCake: "Dream Your Cake",
      uploadPhotos: "Upload Your Celebration Photos",
      submit: "Submit",
      name: "Name",
      email: "Email",
      phone: "Phone",
      message: "Message",
      send: "Send Message",
      subscribe: "Subscribe",
      newsletter: "Newsletter",
      openingHours: "Opening Hours",
      address: "Address",
      history: "History",
      commitment: "Commitment to Quality",
      testimonials: "Testimonials",
      cakeType: "Cake Type",
      celebration: "Celebration",
      colors: "Colors",
      images: "Images",
      decorations: "Decorations",
      messagePlaceholder: "Message to include on cake",
      generate: "Generate Cake",
      saveDesign: "Save Design",
      classic: "Classic Cakes",
      specialty: "Specialty Cakes",
      personalized: "Personalized Cakes",
      ingredients: "Ingredients",
      fillings: "Fillings",
      price: "Price",
      orderOnline: "Order Online",
      byPhone: "By Phone",
      inPerson: "In Person",
      policy: "Special Order Policy",
      deposit: "50% deposit required for orders above $200",
      advanceNotice: "Elaborated cakes: 2 weeks in advance, Normal cakes: 1 week in advance",
      delivery: "Delivery expenses depend on time and location",
      celebrationName: "Celebrated Person's Name",
      celebrationType: "Type of Celebration",
      upload: "Upload Photos (max 10)",
      lastWeek: "Last Week's Dreams",
      recentNews: "Recent News & Promotions",
      searchFaq: "Search questions...",
      ourStory: "Our Story",
      chefErnesto: "Chef Ernesto",
      qualityCommitment: "We use only the finest ingredients, sourced locally whenever possible. Each cake is crafted with passion and attention to detail.",
      customerLove: "Our customers love the quality and unique taste of our creations.",
      openingSchedule: "Tuesday-Saturday: 9am-5pm",
      location: "3001 N Sepulveda Blvd, Manhattan Beach, CA 90266",
      phoneLabel: "+1 (310)-545-8955",
      whatsapp: "WhatsApp",
      emailLabel: "Email",
      quickLinks: "Quick Links",
      followUs: "Follow Us",
      allRights: "All rights reserved.",
      generatePrompt: "Describe your dream cake",
      aiResultTitle: "Your Generated Cake Design",
      aiResultPrompt: "Based on your description, here's your dream cake:",
      aiResultSave: "Save This Design",
      aiResultRegenerate: "Generate Another",
      successMessage: "Your cake design has been generated successfully!",
      errorMessage: "Please fill in all required fields.",
      emptyMessage: "Please fill in all fields to generate your cake design"
    },
    es: {
      welcome: "Bienvenido a nuestro Corazón",
      about: "Nuestro Placer",
      catalog: "Tus Sueños",
      order: "Reserva con Nosotros",
      faq: "Tus Preguntas",
      gallery: "Tu Celebración",
      contact: "Contáctanos",
      news: "Conoce más",
      reserveNow: "Reservar Ahora",
      chatWithNeta: "Chatea con Netobot01", // Botón presente
      yourQuestions: "Tus Preguntas",
      dreamCake: "Sueña con tu Pastel",
      uploadPhotos: "Comparte Fotos de tu Celebración",
      submit: "Enviar",
      name: "Nombre",
      email: "Correo",
      phone: "Teléfono",
      message: "Mensaje",
      send: "Enviar Mensaje",
      subscribe: "Suscribirse",
      newsletter: "Boletín",
      openingHours: "Horario de Atención",
      address: "Dirección",
      history: "Historia",
      commitment: "Compromiso con la Calidad",
      testimonials: "Testimonios",
      cakeType: "Tipo de Pastel",
      celebration: "Celebración",
      colors: "Colores",
      images: "Imágenes",
      decorations: "Decoraciones",
      messagePlaceholder: "Mensaje a incluir en el pastel",
      generate: "Generar Pastel",
      saveDesign: "Guardar Diseño",
      classic: "Pasteles Clásicos",
      specialty: "Pasteles Especiales",
      personalized: "Pasteles Personalizados",
      ingredients: "Ingredientes",
      fillings: "Rellenos",
      price: "Precio",
      orderOnline: "Pedir en Línea",
      byPhone: "Por Teléfono",
      inPerson: "En Persona",
      policy: "Política de Pedidos Especiales",
      deposit: "Depósito del 50% para pedidos superiores a $200",
      advanceNotice: "Pasteles muy elaborados: 2 semanas de anticipación, Pasteles normales: 1 semana de anticipación",
      delivery: "Los gastos de entrega dependen del horario deseado y la ubicación",
      celebrationName: "Nombre de la(s) Persona(s) Celebrada(s)",
      celebrationType: "Tipo de Celebración",
      upload: "Subir Fotos (máx. 10)",
      lastWeek: "Sueños Cumplidos la Semana Pasada",
      recentNews: "Noticias y Promociones Recientes",
      searchFaq: "Buscar preguntas...",
      ourStory: "Nuestra Historia",
      chefErnesto: "Chef Ernesto",
      qualityCommitment: "Utilizamos solo los ingredientes más finos y frescos, obtenidos localmente según disponibilidad. Cada pastel se elabora con pasión y atención al detalle.",
      customerLove: "Nuestros clientes aman la calidad y el sabor único de nuestras creaciones.",
      openingSchedule: "Martes a Sábado: 9am-5pm",
      location: "3001 N Sepulveda Blvd, Manhattan Beach, CA 90266",
      phoneLabel: "+1 (310)-545-8955",
      whatsapp: "WhatsApp",
      emailLabel: "Correo",
      quickLinks: "Enlaces Rápidos",
      followUs: "Síguenos",
      allRights: "Todos los derechos reservados.",
      generatePrompt: "Describe tu pastel soñado",
      aiResultTitle: "Diseño de tu pastel soñado",
      aiResultPrompt: "Basado en tu descripción, aquí está tu pastel soñado:",
      aiResultSave: "Guardar este Diseño",
      aiResultRegenerate: "Generar Otro",
      successMessage: "¡El diseño de tu pastel se ha generado exitosamente!",
      errorMessage: "Por favor complete todos los campos requeridos.",
      emptyMessage: "Por favor, completa todos los campos para generar tu diseño de pastel"
    }
  };
  const t = translations[currentLanguage];

  // Datos de ejemplo (manteniendo tu contenido actualizado)
  const carouselImages = [
    'https://placehold.co/1200x600/fff7f0/8b5a2b?text=Welcome+to+Lido+Bakery',
    'https://placehold.co/1200x600/f0fff7/2e8b57?text=Artisanal+Craftsmanship',
    'https://placehold.co/1200x600/f7f0ff/8b2e8b?text=Family+Tradition'
  ];

  const cakes = [
    { 
      id: 1, 
      name: { en: "Classic Vanilla", es: "Vainilla Clásica" }, 
      category: "classic", 
      price: 45, 
      image: "https://placehold.co/400x300/fff9e6/ff6b35?text=Vanilla+Cake", 
      ingredients: { en: "Vanilla, eggs, flour, sugar", es: "Vainilla, huevos, harina, azúcar" }, 
      fillings: { en: "Vanilla cream", es: "Crema de vainilla" } 
    },
    { 
      id: 2, 
      name: { en: "Chocolate Irresistible", es: "Chocolate Irresistible" }, 
      category: "specialty", 
      price: 55, 
      image: "https://placehold.co/400x300/3a200d/ff6b35?text=Chocolate+Cake", 
      ingredients: { en: "Dark chocolate, cocoa, eggs", es: "Chocolate oscuro, cacao, huevos" }, 
      fillings: { en: "Chocolate ganache", es: "Ganache de chocolate" } 
    },
    { 
      id: 3, 
      name: { en: "Strawberry Delight", es: "Delicia de Fresa" }, 
      category: "classic", 
      price: 50, 
      image: "https://placehold.co/400x300/fff0f0/db2b39?text=Strawberry+Cake", 
      ingredients: { en: "Fresh strawberries, cream", es: "Fresas frescas, crema" }, 
      fillings: { en: "Strawberry compote", es: "Compota de fresa" } 
    },
    { 
      id: 4, 
      name: { en: "Lemon Dream", es: "Sueño de Limón" }, 
      category: "specialty", 
      price: 52, 
      image: "https://placehold.co/400x300/fffacd/ffcc00?text=Lemon+Cake", 
      ingredients: { en: "Lemon zest, fresh juice", es: "Ralladura de limón, jugo fresco" }, 
      fillings: { en: "Lemon curd", es: "Miel de limón" } 
    }
  ];

  const faqs = [
    { 
      question: { en: "Do you offer gluten-free options?", es: "¿Ofrecen opciones sin gluten?" }, 
      answer: { en: "No, we do not offer several gluten-free cake options.", es: "No, no ofrecemos opciones de pasteles sin gluten." } 
    },
    { 
      question: { en: "What are your opening hours?", es: "¿Cuáles son sus horarios de atención?" }, 
      answer: { en: "We are open Tuesday through Saturday from 9:00 am to 5:00 pm.", es: "Estamos abiertos de martes a sábado en horario de 9:00 am a 5:00 pm" } 
    },
    { 
      question: { en: "What payment methods do you accept?", es: "¿Qué métodos de pago aceptan?" }, 
      answer: { en: "We accept cash, credit cards, and mobile payments.", es: "Aceptamos efectivo, tarjetas de crédito y pagos móviles." } 
    },
    { 
      question: { en: "Do you deliver?", es: "¿Hacen entregas?" }, 
      answer: { en: "Yes, we offer delivery service within 10 miles of our bakery.", es: "Sí, ofrecemos servicio de entrega dentro de 10 millas de nuestra repostería." } 
    },
    { 
      question: { en: "How far in advance should I order?", es: "¿Con cuánta anticipación debo pedir?" }, 
      answer: { en: "Normal cakes require one week notice, elaborate cakes require two weeks.", es: "Los pasteles normales requieren una semana de anticipación, los muy elaborados requieren dos semanas." } 
    }
  ];

  const news = [
    { 
      title: { en: "New Summer Collection", es: "Nueva Colección de Verano" }, 
      date: "2024-01-15", 
      image: "https://placehold.co/600x300/ffe6e6/ff6b6b?text=Summer+Collection", 
      excerpt: { en: "Discover our refreshing summer cakes with seasonal fruits.", es: "Descubra nuestros pasteles de verano con frutas de temporada." } 
    },
    { 
      title: { en: "Valentine's Special", es: "Especial de San Valentín" }, 
      date: "2024-01-10", 
      image: "https://placehold.co/600x300/ffd1dc/ff0055?text=Valentine+Special", 
      excerpt: { en: "Romantic cakes for your special someone.", es: "Pasteles románticos para tu persona especial." } 
    }
  ];

  const lastWeekCakes = [
    "https://placehold.co/300x225/fff7f0/8b5a2b?text=Cake+1",
    "https://placehold.co/300x225/f0fff7/2e8b57?text=Cake+2",
    "https://placehold.co/300x225/f7f0ff/8b2e8b?text=Cake+3",
    "https://placehold.co/300x225/fff9e6/ff6b35?text=Cake+4",
    "https://placehold.co/300x225/3a200d/ff6b35?text=Cake+5"
  ];

  // Efectos
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Manejadores de eventos
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // handleAiChange se movió al componente AICakeGenerator

  // generateCakeImage se movió al componente AICakeGenerator

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files).slice(0, 10);
    const photoUrls = files.map(file => URL.createObjectURL(file));
    setUploadedPhotos(prev => [...prev, ...photoUrls]);
  };

  const filteredFaqs = faqs.filter(faq => 
    faq.question[currentLanguage].toLowerCase().includes(faqSearch.toLowerCase()) ||
    faq.answer[currentLanguage].toLowerCase().includes(faqSearch.toLowerCase())
  );

  // Componentes reutilizables
  const Section = ({ id, title, children, className = "", gradient = false }) => (
    <section 
      id={id} 
      className={`py-20 px-6 ${gradient ? 'bg-gradient-to-br from-amber-50 to-amber-100' : 'bg-white'} ${className}`}
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif text-amber-800 mb-12 text-center relative">
          {title}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-amber-600 rounded-full"></div>
        </h2>
        {children}
      </div>
    </section>
  );

  const Button = ({ children, onClick, variant = "primary", className = "", size = "md" }) => {
    const sizeClasses = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3",
      lg: "px-8 py-4 text-lg"
    };
    const variantClasses = {
      primary: "bg-amber-600 text-white hover:bg-amber-700 shadow-lg hover:shadow-xl",
      secondary: "bg-transparent border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white",
      accent: "bg-rose-600 text-white hover:bg-rose-700 shadow-lg hover:shadow-xl"
    };
    return (
      <button
        onClick={onClick}
        className={`
          ${sizeClasses[size]} rounded-full font-medium transition-all duration-300 transform hover:scale-105
          ${variantClasses[variant]} ${className}
        `}
        type="button" // Asegurar type="button"
      >
        {children}
      </button>
    );
  };

  const Card = ({ children, className = "" }) => (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}>
      {children}
    </div>
  );

  const Input = ({ label, type = "text", name, value, onChange, placeholder, required = false }) => (
    <div className="mb-6">
      {label && (
        <label className="block text-amber-800 font-medium mb-2">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full p-4 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50"
      />
    </div>
  );

  const TextArea = ({ label, name, value, onChange, placeholder, rows = 4, required = false }) => (
    <div className="mb-6">
      {label && (
        <label className="block text-amber-800 font-medium mb-2">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <textarea
        name={name}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-full p-4 border border-amber-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-300 bg-amber-50"
      />
    </div>
  );

  // Componente de navegación
  const Navigation = () => (
    <nav className={`${isMenuOpen ? 'block' : 'hidden'} md:block absolute md:relative top-full left-0 w-full md:w-auto bg-white md:bg-transparent shadow-lg md:shadow-none z-40`}>
      <div className="flex flex-col md:flex-row md:items-center md:space-x-8 py-4 md:py-0">
        {[
          { id: 'welcome', label: t.welcome },
          { id: 'about', label: t.about },
          { id: 'catalog', label: t.catalog },
          { id: 'order', label: t.order },
          { id: 'faq', label: t.faq },
          { id: 'gallery', label: t.gallery },
          { id: 'contact', label: t.contact },
          { id: 'news', label: t.news }
        ].map(item => (
          <button
            key={item.id}
            onClick={() => {
              setActiveSection(item.id);
              setIsMenuOpen(false);
            }}
            className={`px-6 py-3 md:py-2 text-left md:text-center font-medium hover:text-amber-600 transition-colors duration-300 ${
              activeSection === item.id 
                ? 'text-amber-600 border-l-4 md:border-l-0 md:border-b-2 border-amber-600' 
                : 'text-amber-900'
            }`}
            type="button" // Asegurar type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );

  // Componente de carrusel
  const Carousel = () => (
    <div className="relative max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl">
      <div className="relative h-96 md:h-[500px]">
        {carouselImages.map((image, index) => (
          <div 
            key={index} 
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === carouselIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img 
              src={image} 
              alt={`Lido Bakery ${index + 1}`} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/70 to-transparent"></div>
          </div>
        ))}
      </div>
      
      {/* Indicadores */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCarouselIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === carouselIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
            aria-label={`Ir a la diapositiva ${index + 1}`}
            type="button" // Asegurar type="button"
          />
        ))}
      </div>
      
      {/* Controles */}
      <button 
        onClick={() => setCarouselIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Diapositiva anterior"
        type="button" // Asegurar type="button"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button 
        onClick={() => setCarouselIndex((prev) => (prev + 1) % carouselImages.length)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Diapositiva siguiente"
        type="button" // Asegurar type="button"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );

  // Renderizado condicional de secciones
  const renderSection = () => {
    switch (activeSection) {
      case 'welcome':
        return (
          <Section id="welcome" title={t.welcome} className="pt-24">
            <div className="text-center mb-16">
              <p className="text-xl mb-10 text-amber-700 max-w-4xl mx-auto leading-relaxed">
                {currentLanguage === 'en' 
                  ? "Welcome to Lido Bakery, where mother and son pursue their dream of creating exquisite artisanal cakes. Our commitment to craftsmanship and quality ensures that every creation is a masterpiece of flavor and beauty."
                  : "Bienvenido a Lido Bakery, donde madre e hijo persiguen su sueño de crear pasteles artesanales exquisitos. Nuestro compromiso con la artesanía y la calidad asegura que cada creación sea una obra maestra de sabor y belleza."
                }
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
                <Button onClick={() => setActiveSection('catalog')} size="lg">
                  {t.reserveNow}
                </Button>
                <Button variant="secondary" size="lg">
                  {t.chatWithNeta} {/* Botón presente pero sin funcionalidad */}
                </Button>
              </div>
            </div>
            <Carousel />
          </Section>
        );
      case 'about':
        return (
          <Section id="about" title={t.about} gradient>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-3xl font-serif text-amber-800 mb-6">{t.ourStory}</h3>
                <p className="text-lg mb-8 text-amber-700 leading-relaxed">
                  {currentLanguage === 'en'
                    ? "Founded by a mother and son team, Lido Bakery began as a small dream in a home kitchen. Today, we continue to honor traditional baking methods while innovating with modern flavors and designs."
                    : "Fundada por un equipo de madre e hijo, Lido Bakery comenzó como un pequeño sueño en una cocina casera. Hoy, continuamos honrando los métodos tradicionales de repostería mientras innovamos con sabores y diseños modernos."
                  }
                </p>
                <h3 className="text-3xl font-serif text-amber-800 mb-6">{t.chefErnesto}</h3>
                <p className="text-lg mb-8 text-amber-700 leading-relaxed">
                  {currentLanguage === 'en'
                    ? "Chef Ernesto brings decades of experience and passion to every cake. Trained in Los Angeles and inspired by global flavors, his creations blend tradition with innovation."
                    : "El Chef Ernesto agrega décadas de experiencia y pasión a cada pastel volviéndolos únicos. Educado en Los Angeles e inspirado en sabores mundiales, sus creaciones combinan tradición e innovación."
                  }
                </p>
              </div>
              <div className="space-y-8">
                <Card className="p-8">
                  <h3 className="text-2xl font-serif text-amber-800 mb-4">{t.commitment}</h3>
                  <p className="text-amber-700 leading-relaxed">{t.qualityCommitment}</p>
                </Card>
                <Card className="p-8">
                  <h3 className="text-2xl font-serif text-amber-800 mb-4">{t.testimonials}</h3>
                  <blockquote className="text-amber-700 italic leading-relaxed mb-4">
                    {currentLanguage === 'en'
                      ? "\"The cake was the highlight of our wedding. Beautiful, delicious, surpassed our imagination!\""
                      : "\"¡El pastel fue la joya de nuestra boda. Hermoso, delicioso que superó nuestra imaginación!\""
                    }
                  </blockquote>
                  <cite className="block text-amber-600 font-medium">— Maria & Juan</cite>
                </Card>
              </div>
            </div>
          </Section>
        );
      case 'catalog':
        return (
          <Section id="catalog" title={t.catalog} gradient>
            <div className="text-center mb-16">
              <p className="text-xl text-amber-700 mb-12 max-w-3xl mx-auto">
                {currentLanguage === 'en'
                  ? "Explore our collection of handcrafted cakes, each made with the finest ingredients and attention to detail."
                  : "Explore nuestra colección de pasteles artesanales, cada uno hecho con los mejores ingredientes y la mayor atención al detalle."
                }
              </p>
            </div>
            
            {/* Categorías */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {[
                { key: 'classic', label: t.classic },
                { key: 'specialty', label: t.specialty },
                { key: 'personalized', label: t.personalized }
              ].map(category => (
                <button
                  key={category.key}
                  className="px-8 py-4 rounded-full bg-white/80 text-amber-700 hover:bg-amber-200 transition-all duration-300 backdrop-blur-sm shadow-md hover:shadow-lg"
                  type="button" // Asegurar type="button"
                >
                  {category.label}
                </button>
              ))}
            </div>
            
            {/* Pasteles */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {cakes.map(cake => (
                <Card key={cake.id}>
                  <img 
                    src={cake.image} 
                    alt={cake.name[currentLanguage]} 
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-serif text-amber-800 mb-2">{cake.name[currentLanguage]}</h3>
                    <p className="text-amber-600 font-medium mb-4">${cake.price}</p>
                    <div className="space-y-2 text-sm text-amber-700 mb-6">
                      <p><span className="font-medium">{t.ingredients}:</span> {cake.ingredients[currentLanguage]}</p>
                      <p><span className="font-medium">{t.fillings}:</span> {cake.fillings[currentLanguage]}</p>
                    </div>
                    <Button className="w-full">
                      {t.orderOnline}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            
            {/* Generador de pasteles con IA */}
            {/* Pasar las props necesarias al componente AICakeGenerator */}
            <AICakeGenerator 
              t={t} 
              currentLanguage={currentLanguage} 
              aiGenerator={aiGenerator} 
              setAiGenerator={setAiGenerator} 
            />
          </Section>
        );
      case 'order':
        return (
          <Section id="order" title={t.order}>
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h3 className="text-3xl font-serif text-amber-800 mb-8">{t.orderOnline}</h3>
                <div className="space-y-8">
                  <div className="flex items-start space-x-5">
                    <div className="w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center text-xl font-bold">1</div>
                    <div>
                      <h4 className="text-xl font-medium text-amber-800 mb-2">
                        {currentLanguage === 'en' ? "Select your cake" : "Seleccione su pastel"}
                      </h4>
                      <p className="text-amber-700">
                        {currentLanguage === 'en' 
                          ? "Browse our catalog and choose your favorite design." 
                          : "Explore nuestro catálogo y elija su diseño favorito."}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5">
                    <div className="w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center text-xl font-bold">2</div>
                    <div>
                      <h4 className="text-xl font-medium text-amber-800 mb-2">
                        {currentLanguage === 'en' ? "Customize your order" : "Personalice su pedido"}
                      </h4>
                      <p className="text-amber-700">
                        {currentLanguage === 'en' 
                          ? "Add special requests, messages, and delivery details." 
                          : "Agregue solicitudes especiales, mensajes y detalles de entrega."}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5">
                    <div className="w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center text-xl font-bold">3</div>
                    <div>
                      <h4 className="text-xl font-medium text-amber-800 mb-2">
                        {currentLanguage === 'en' ? "Complete payment" : "Complete el pago"}
                      </h4>
                      <p className="text-amber-700">
                        {currentLanguage === 'en' 
                          ? "Secure payment processing with multiple options." 
                          : "Procesamiento de pago seguro con múltiples opciones."}
                      </p>
                    </div>
                  </div>
                </div>
                <Card className="p-8 mt-12">
                  <h4 className="text-2xl font-bold text-amber-800 mb-4">{t.policy}</h4>
                  <ul className="space-y-3 text-amber-700">
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">•</span>
                      {t.advanceNotice}
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">•</span>
                      {t.deposit}
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-600 mr-2">•</span>
                      {t.delivery}
                    </li>
                  </ul>
                </Card>
              </div>
              <div>
                <h3 className="text-3xl font-serif text-amber-800 mb-8">{t.byPhone} / {t.inPerson}</h3>
                <div className="space-y-8">
                  <Card className="p-8">
                    <h4 className="text-2xl font-bold text-amber-800 mb-3">{t.phoneLabel}</h4>
                    <p className="text-amber-700 text-xl">+1 (310)-545-8955</p>
                  </Card>
                  <Card className="p-8">
                    <h4 className="text-2xl font-bold text-amber-800 mb-3">{t.whatsapp}</h4>
                    <p className="text-amber-700 text-xl">+1 (555) 987-6543</p>
                  </Card>
                  <Card className="p-8">
                    <h4 className="text-2xl font-bold text-amber-800 mb-3">{t.address}</h4>
                    <p className="text-amber-700">{t.location}</p>
                  </Card>
                  <Card className="p-8">
                    <h4 className="text-2xl font-bold text-amber-800 mb-3">{t.openingHours}</h4>
                    <p className="text-amber-700 whitespace-pre-line">{t.openingSchedule}</p>
                  </Card>
                </div>
              </div>
            </div>
          </Section>
        );
      case 'faq':
        return (
          <Section id="faq" title={t.faq} gradient>
            <div className="max-w-3xl mx-auto">
              <div className="mb-12">
                <input
                  type="text"
                  placeholder={t.searchFaq}
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  className="w-full p-5 border border-amber-300 rounded-2xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-lg shadow-lg"
                />
              </div>
              <div className="space-y-6">
                {filteredFaqs.map((faq, index) => (
                  <Card key={index} className="p-8">
                    <h3 className="text-xl font-semibold text-amber-800 mb-4">{faq.question[currentLanguage]}</h3>
                    <p className="text-amber-700 leading-relaxed">{faq.answer[currentLanguage]}</p>
                  </Card>
                ))}
              </div>
            </div>
          </Section>
        );
      case 'gallery':
        return (
          <Section id="gallery" title={t.gallery}>
            <div className="text-center mb-16">
              <p className="text-xl text-amber-700 mb-12 max-w-3xl mx-auto">
                {currentLanguage === 'en'
                  ? "Share your celebration moments with us. Upload photos of your special events featuring Lido Bakery cakes, and see them featured in our community gallery."
                  : "Comparta sus momentos de celebración con nosotros. Suba fotos de sus eventos especiales con pasteles de Lido Bakery y véalos destacados en nuestra galería comunitaria."
                }
              </p>
              <Card className="p-10 max-w-4xl mx-auto">
                <h3 className="text-3xl font-serif text-amber-800 mb-8">{t.uploadPhotos}</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <Input
                    label={t.celebrationName}
                    placeholder={currentLanguage === 'en' ? "Enter name" : "Ingrese nombre"}
                  />
                  <Input
                    label={t.celebrationType}
                    placeholder={currentLanguage === 'en' ? "Enter type" : "Ingrese tipo"}
                  />
                </div>
                <div className="mb-8">
                  <label className="block text-amber-800 font-medium mb-4">
                    {t.upload} <span className="text-amber-600">(max 10)</span>
                  </label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="w-full p-4 border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <Button size="lg">
                  {t.submit}
                </Button>
              </Card>
            </div>
            
            {/* Fotos subidas */}
            {uploadedPhotos.length > 0 && (
              <div className="mb-16">
                <h3 className="text-3xl font-serif text-amber-800 mb-8 text-center">
                  {currentLanguage === 'en' ? "Your Celebration Photos" : "Fotos de Tu Celebración"}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {uploadedPhotos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={photo}
                        alt={`Celebration ${index + 1}`}
                        className="w-full h-48 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
                        <button className="text-white bg-amber-600 p-2 rounded-full" type="button"> {/* Asegurar type="button" */}
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Pasteles de la semana pasada */}
            <div>
              <h3 className="text-3xl font-serif text-amber-800 mb-8 text-center">{t.lastWeek}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {lastWeekCakes.map((cake, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={cake}
                      alt={`Last week cake ${index + 1}`}
                      className="w-full h-48 object-cover rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
                      <button className="text-white bg-amber-600 p-2 rounded-full" type="button"> {/* Asegurar type="button" */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Section>
        );
      case 'contact':
        return (
          <Section id="contact" title={t.contact} gradient>
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h3 className="text-3xl font-serif text-amber-800 mb-8">{t.contact}</h3>
                <div className="space-y-8">
                  <div className="flex items-start space-x-5">
                    <div className="w-14 h-14 bg-amber-600 text-white rounded-full flex items-center justify-center text-2xl">
                      📍
                    </div>
                    <div>
                      <h4 className="text-xl font-medium text-amber-800 mb-1">{t.address}</h4>
                      <p className="text-amber-700">{t.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5">
                    <div className="w-14 h-14 bg-amber-600 text-white rounded-full flex items-center justify-center text-2xl">
                      📞
                    </div>
                    <div>
                      <h4 className="text-xl font-medium text-amber-800 mb-1">{t.phoneLabel}</h4>
                      <p className="text-amber-700">+1 (310)-545-8955</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5">
                    <div className="w-14 h-14 bg-amber-600 text-white rounded-full flex items-center justify-center text-2xl">
                      💬
                    </div>
                    <div>
                      <h4 className="text-xl font-medium text-amber-800 mb-1">{t.whatsapp}</h4>
                      <p className="text-amber-700">+1 (555) 987-6543</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-5">
                    <div className="w-14 h-14 bg-amber-600 text-white rounded-full flex items-center justify-center text-2xl">
                      ✉️
                    </div>
                    <div>
                      <h4 className="text-xl font-medium text-amber-800 mb-1">{t.emailLabel}</h4>
                      <p className="text-amber-700">info@lidobakery.com</p>
                    </div>
                  </div>
                </div>
                <Card className="p-8 mt-12">
                  <h4 className="text-2xl font-bold text-amber-800 mb-4">{t.openingHours}</h4>
                  <p className="text-amber-700 whitespace-pre-line">{t.openingSchedule}</p>
                </Card>
              </div>
              <div>
                <h3 className="text-3xl font-serif text-amber-800 mb-8">{t.send}</h3>
                <form className="space-y-6">
                  <Input
                    label={t.name}
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={currentLanguage === 'en' ? "Your name" : "Tu nombre"}
                    required
                  />
                  <Input
                    label={t.email}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={currentLanguage === 'en' ? "Your email" : "Tu correo"}
                    required
                  />
                  <Input
                    label={t.phone}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder={currentLanguage === 'en' ? "Your phone" : "Tu teléfono"}
                  />
                  <TextArea
                    label={t.message}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={currentLanguage === 'en' ? "Your message" : "Tu mensaje"}
                    required
                  />
                  <Button type="submit" className="w-full" size="lg"> {/* Este submit es para el formulario de contacto */}
                    {t.send}
                  </Button>
                </form>
              </div>
            </div>
          </Section>
        );
      case 'news':
        return (
          <Section id="news" title={t.news}>
            <div className="text-center mb-16">
              <p className="text-xl text-amber-700 mb-12 max-w-3xl mx-auto">
                {currentLanguage === 'en'
                  ? "Stay updated with our latest creations, special promotions, and upcoming events."
                  : "Manténgase actualizado con nuestras últimas creaciones, promociones especiales y próximos eventos."
                }
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-10 mb-16">
              {news.map((item, index) => (
                <Card key={index}>
                  <img 
                    src={item.image} 
                    alt={item.title[currentLanguage]} 
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-8">
                    <h3 className="text-2xl font-serif text-amber-800 mb-3">{item.title[currentLanguage]}</h3>
                    <p className="text-sm text-amber-600 mb-4">{item.date}</p>
                    <p className="text-amber-700 mb-6">{item.excerpt[currentLanguage]}</p>
                    <Button variant="secondary">
                      {currentLanguage === 'en' ? "Read More" : "Leer Más"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            
            {/* Newsletter */}
            <Card className="bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-3xl p-12 text-center">
              <h3 className="text-3xl font-serif mb-4">{t.newsletter}</h3>
              <p className="mb-8 text-xl opacity-90 max-w-2xl mx-auto">
                {currentLanguage === 'en'
                  ? "Subscribe to receive updates on new flavors, seasonal specials, and exclusive offers."
                  : "Suscríbase para recibir actualizaciones sobre nuevos sabores, especiales de temporada y ofertas exclusivas."
                }
              </p>
              <div className="flex flex-col sm:flex-row max-w-2xl mx-auto gap-4">
                <input
                  type="email"
                  placeholder={currentLanguage === 'en' ? "Your email" : "Su correo"}
                  className="flex-1 p-5 rounded-xl focus:outline-none text-amber-900"
                />
                <Button className="bg-white text-amber-700 hover:bg-amber-100 min-w-[150px]">
                  {t.subscribe}
                </Button>
              </div>
            </Card>
          </Section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-amber-50 text-amber-900">
      {/* Header */}
      <header className="bg-white shadow-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center justify-between w-full md:w-auto mb-4 md:mb-0">
              <div className="flex items-center">
                <h1 className="text-3xl font-serif text-amber-800">Lido Bakery</h1>
              </div>
              
              {/* Botón de menú móvil */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-amber-800 p-2"
                aria-label="Toggle menu"
                type="button" // Asegurar type="button"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
            
            <Navigation />
            
            {/* Selector de idioma */}
            <button
              onClick={() => setCurrentLanguage(currentLanguage === 'en' ? 'es' : 'en')}
              className="bg-amber-100 text-amber-800 px-5 py-3 rounded-full text-sm font-medium hover:bg-amber-200 transition-colors duration-300 flex items-center"
              aria-label={`Cambiar a ${currentLanguage === 'en' ? 'español' : 'english'}`}
              type="button" // Asegurar type="button"
            >
              <span className="mr-2">🌐</span>
              {currentLanguage === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
        </div>
      </header>
      
      {/* Contenido principal */}
      <main>
        {renderSection()}
      </main>
      
      {/* Footer */}
      <footer className="bg-amber-800 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-3xl font-serif mb-6">Lido Bakery</h3>
              <p className="opacity-90 leading-relaxed mb-6">
                {currentLanguage === 'en'
                  ? "Crafting sweet memories since 2005. Artisanal cakes made with love, devotion and the finest ingredients."
                  : "Creando dulces recuerdos desde 2005. Pasteles artesanales hechos con amor, dedicación y los mejores ingredientes."
                }
              </p>
              <div className="flex space-x-4">
                {['📱', '📷', '📘', '🐦'].map((icon, index) => (
                  <button
                    key={index}
                    className="w-12 h-12 bg-amber-700 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors duration-300 text-xl"
                    aria-label={`Social media ${index + 1}`}
                    type="button" // Asegurar type="button"
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-6">{t.quickLinks}</h4>
              <ul className="space-y-3">
                {[
                  { id: 'welcome', label: t.welcome },
                  { id: 'catalog', label: t.catalog },
                  { id: 'order', label: t.order },
                  { id: 'gallery', label: t.gallery }
                ].map(item => (
                  <li key={item.id}>
                    <button 
                      onClick={() => setActiveSection(item.id)}
                      className="hover:text-amber-200 transition-colors duration-300"
                      type="button" // Asegurar type="button"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-6">{t.contact}</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-3">📍</span>
                  <span>{t.location}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">📞</span>
                  <span>+1 (310)-545-8955</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">💬</span>
                  <span>+1 (555) 987-6543</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✉️</span>
                  <span>info@lidobakery.com</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-6">{t.openingHours}</h4>
              <p className="whitespace-pre-line opacity-90">{t.openingSchedule}</p>
            </div>
          </div>
          <div className="border-t border-amber-700 pt-8 text-center opacity-80">
            <p>&copy; 2024 Lido Bakery. {t.allRights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;