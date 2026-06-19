/* ================================================================
   MAISON C&D — Script
   ================================================================ */

'use strict';

/* ————— TRANSLATIONS ————— */
const i18n = {
  es: {
    'nav.concept':     'Concepto',
    'nav.collections': 'Colecciones',
    'nav.process':     'Proceso',
    'nav.pricing':     'Precios',
    'nav.contact':     'Contacto',
    'nav.demo':        'Demo',
    'nav.cta':         'Crear mi invitación',

    'hero.eyebrow': 'Experiencias digitales de boda',
    'hero.line1':   'Tu boda comienza',
    'hero.line2':   'antes de la ceremonia.',
    'hero.sub':     'Sitios web de boda privados para celebraciones modernas.',
    'hero.primary': 'Crear mi invitación',
    'hero.secondary': 'Ver Demo en vivo',

    'concept.label': 'No es una invitación. Es una experiencia.',
    'concept.title': 'Más allá de la invitación tradicional',
    'concept.desc1': 'Maison C&D crea experiencias digitales de boda a medida para parejas que buscan algo más que una tarjeta de invitación. Un espacio privado, elegante y completamente personalizado.',
    'concept.desc2': 'Tus invitados encontrarán todo lo que necesitan saber sobre tu celebración en un solo lugar, con la estética y la emoción que merece.',
    'concept.f1': 'RSVP personalizado',
    'concept.f2': 'Cuenta regresiva hasta el gran día',
    'concept.f3': 'Información completa de la boda',
    'concept.f4': 'Galería de fotos curada',
    'concept.f5': 'Música ambiental',
    'concept.f6': 'Experiencia del invitado',

    'mockup.days': 'días',
    'mockup.hours': 'horas',
    'mockup.min': 'min',
    'mockup.rsvp': 'Confirmar asistencia',

    'collections.label': 'Diseños exclusivos',
    'collections.title': 'Colecciones',
    'collections.desc':  'Cada diseño es una declaración de estilo. Elige el que refleja tu esencia.',
    'collections.demo':  'Ver Demo',
    'collections.c1.title': 'Editorial Romance',
    'collections.c1.desc':  'Elegante y atemporal. Para la pareja que entiende el lujo como sutileza.',
    'collections.c2.title': 'Mediterranean Minimal',
    'collections.c2.desc':  'Cálido y contemporáneo. La esencia del Mediterráneo en cada detalle.',
    'collections.c3.title': 'Floral Luxury',
    'collections.c3.desc':  'Suave y sofisticado. Florales que hablan sin decir demasiado.',

    'process.label': 'Simple y sofisticado',
    'process.title': 'Cómo funciona',
    'process.s1.title': 'Elige tu paquete',
    'process.s1.desc':  'Selecciona la experiencia que mejor se adapta a tu visión y presupuesto.',
    'process.s2.title': 'Elige tu diseño',
    'process.s2.desc':  'Explora nuestra colección y encuentra el diseño que te representa.',
    'process.s3.title': 'Comparte tus detalles',
    'process.s3.desc':  'Nos envías toda la información de tu boda y nosotros lo creamos.',
    'process.s4.title': 'Recibe tu experiencia',
    'process.s4.desc':  'Tu sitio web de boda listo para compartir en 5–7 días.',

    'features.label': 'Todo en un solo lugar',
    'features.title': 'Cada detalle, cuidado',
    'features.desc':  'Todo lo que necesitas para ofrecer a tus invitados una experiencia completa.',
    'features.f1.title': 'RSVP',
    'features.f1.desc':  'Confirmación de asistencia elegante y personalizada.',
    'features.f2.title': 'Cuenta regresiva',
    'features.f2.desc':  'Un contador elegante que genera anticipación hacia el gran día.',
    'features.f3.title': 'Timeline',
    'features.f3.desc':  'El programa del día presentado con elegancia para cada invitado.',
    'features.f4.title': 'Galería',
    'features.f4.desc':  'Una galería curada que cuenta vuestra historia antes de la boda.',
    'features.f5.title': 'Música',
    'features.f5.desc':  'Integración musical para crear la atmósfera perfecta.',
    'features.f6.title': 'Multilingüe',
    'features.f6.desc':  'Hasta 4 idiomas para que todos tus invitados se sientan bienvenidos.',
    'features.f7.title': 'Mapas',
    'features.f7.desc':  'Indicaciones elegantes para que ningún invitado se pierda.',
    'features.f8.title': 'Dress Code',
    'features.f8.desc':  'Comunicación elegante del código de vestimenta.',
    'features.f9.title': 'Alojamiento',
    'features.f9.desc':  'Hoteles y recomendaciones para tus invitados de fuera.',

    'pricing.label':   'Inversión',
    'pricing.title':   'Elige tu experiencia',
    'pricing.desc':    'Cada paquete es una promesa de excelencia.',
    'pricing.popular': 'Más Popular',
    'pricing.cta':     'Comenzar',
    'pricing.p1.name': 'Essential',
    'pricing.p1.f1':  'Plantilla premium',
    'pricing.p1.f2':  'Paleta de colores personalizada',
    'pricing.p1.f3':  'Selección tipográfica',
    'pricing.p1.f4':  'Información de la boda',
    'pricing.p1.f5':  'RSVP',
    'pricing.p1.f6':  'Cuenta regresiva',
    'pricing.p1.f7':  'Timeline',
    'pricing.p1.f8':  'Hasta 2 idiomas',
    'pricing.p1.f9':  '5–10 fotos',
    'pricing.p1.f10': 'Vista previa incluida',
    'pricing.p1.f11': 'Entrega en 5–7 días',
    'pricing.p2.name': 'Premium',
    'pricing.p2.f1':  'Todo en Essential',
    'pricing.p2.f2':  'Todas las secciones adicionales',
    'pricing.p2.f3':  'Integración musical',
    'pricing.p2.f4':  '20–30 fotos',
    'pricing.p2.f5':  'Galería de fotos',
    'pricing.p2.f6':  'Dress Code',
    'pricing.p2.f7':  'Alojamiento y transporte',
    'pricing.p2.f8':  'FAQ personalizado',
    'pricing.p2.f9':  'Vuestra historia',
    'pricing.p2.f10': 'Hasta 3 idiomas',
    'pricing.p2.f11': 'Hasta 3 revisiones',
    'pricing.p3.name': 'Bespoke',
    'pricing.p3.f1':  'Personalización avanzada',
    'pricing.p3.f2':  '30–50 fotos',
    'pricing.p3.f3':  'Integración de video',
    'pricing.p3.f4':  'Estructura personalizada',
    'pricing.p3.f5':  'Soporte prioritario',
    'pricing.p3.f6':  'Revisiones ampliadas',
    'pricing.p3.f7':  'Hasta 4 idiomas',
    'pricing.p3.f8':  'Animaciones exclusivas',

    'demo.label':       'Demo en vivo',
    'demo.venue.key':   'Lugar',
    'demo.venue.val':   'Villa Aurelia, Roma',
    'demo.style.key':   'Estilo',
    'demo.style.val':   'Editorial Romance',
    'demo.palette.key': 'Paleta',
    'demo.palette.val': 'Champagne Editorial',
    'demo.cta':         'Abrir Demo Completo',

    'faq.label': 'Preguntas frecuentes',
    'faq.title': 'Todo lo que necesitas saber',
    'faq.q1.q': '¿Cuánto tiempo tarda la entrega?',
    'faq.q1.a': 'El paquete Essential se entrega en 5–7 días. El Premium entre 7 y 10 días. El Bespoke entre 10 y 14 días, dependiendo del nivel de personalización.',
    'faq.q2.q': '¿Puedo actualizar la información después?',
    'faq.q2.a': 'Sí. Los paquetes Premium y Bespoke incluyen revisiones adicionales una vez entregado el sitio. El Essential incluye una vista previa para confirmar todos los detalles antes de la entrega final.',
    'faq.q3.q': '¿Puedo tener varios idiomas?',
    'faq.q3.a': 'Sí. El Essential incluye hasta 2 idiomas, el Premium hasta 3 y el Bespoke hasta 4. Ideal si tenéis invitados de diferentes países.',
    'faq.q4.q': '¿Cómo funciona el RSVP?',
    'faq.q4.a': 'Tus invitados confirman su asistencia directamente en el sitio web. Recibirás un listado organizado con todas las confirmaciones. Puedes personalizar las preguntas del formulario según tus necesidades.',
    'faq.q5.q': '¿Puedo añadir música?',
    'faq.q5.a': 'Sí, disponible en los paquetes Premium y Bespoke. Puedes elegir una canción especial que suene ambientalmente mientras tus invitados visitan el sitio web.',
    'faq.q6.q': '¿Puedo subir mis propias fotos?',
    'faq.q6.a': 'Absolutamente. Las fotos son parte esencial de la experiencia. Comparte tus fotos favoritas y las integraremos con elegancia en tu sitio web de boda.',

    'contact.label': 'Contáctanos',
    'contact.title': 'Comenzamos<br>cuando tú quieras.',
    'contact.desc':  'Cuéntanos sobre tu boda y creamos juntos la experiencia que merece.',
    'contact.form.names':   'Vuestros nombres',
    'contact.form.email':   'Email',
    'contact.form.date':    'Fecha de la boda',
    'contact.form.package': 'Paquete de interés',
    'contact.form.select':  'Selecciona...',
    'contact.form.message': 'Cuéntanos sobre vuestra boda',
    'contact.form.submit':  'Enviar mensaje',
    'contact.form.note':    'Os respondemos en menos de 24 horas.',
    'contact.form.success': '¡Mensaje enviado! Os respondemos pronto.',

    'footer.tagline': 'Private Wedding Websites<br>for Modern Celebrations',
    'footer.explore': 'Explorar',
    'footer.connect': 'Conectar',
    'footer.rights':  'Todos los derechos reservados.',
    'footer.privacy': 'Privacidad',
    'footer.terms':   'Términos',
  },

  en: {
    'nav.concept':     'Concept',
    'nav.collections': 'Collections',
    'nav.process':     'Process',
    'nav.pricing':     'Pricing',
    'nav.contact':     'Contact',
    'nav.demo':        'Demo',
    'nav.cta':         'Create my invitation',

    'hero.eyebrow': 'Digital wedding experiences',
    'hero.line1':   'Your wedding begins',
    'hero.line2':   'before the ceremony.',
    'hero.sub':     'Private wedding websites crafted for modern celebrations.',
    'hero.primary': 'Create my invitation',
    'hero.secondary': 'View live demo',

    'concept.label': 'Not an invitation. An experience.',
    'concept.title': 'Beyond the traditional invitation',
    'concept.desc1': 'Maison C&D creates bespoke digital wedding experiences for couples who want more than a simple invitation card. A private, elegant and fully personalised space.',
    'concept.desc2': 'Your guests will find everything they need to know about your celebration in one place, with the aesthetic and emotion it deserves.',
    'concept.f1': 'Personalised RSVP',
    'concept.f2': 'Countdown to the big day',
    'concept.f3': 'Complete wedding information',
    'concept.f4': 'Curated photo gallery',
    'concept.f5': 'Ambient music',
    'concept.f6': 'Guest experience',

    'mockup.days': 'days',
    'mockup.hours': 'hours',
    'mockup.min': 'min',
    'mockup.rsvp': 'Confirm attendance',

    'collections.label': 'Exclusive designs',
    'collections.title': 'Collections',
    'collections.desc':  'Each design is a style statement. Choose the one that reflects your essence.',
    'collections.demo':  'View Demo',
    'collections.c1.title': 'Editorial Romance',
    'collections.c1.desc':  'Elegant and timeless. For the couple that understands luxury as subtlety.',
    'collections.c2.title': 'Mediterranean Minimal',
    'collections.c2.desc':  'Warm and contemporary. The essence of the Mediterranean in every detail.',
    'collections.c3.title': 'Floral Luxury',
    'collections.c3.desc':  'Soft and sophisticated. Florals that speak without saying too much.',

    'process.label': 'Simple and sophisticated',
    'process.title': 'How it works',
    'process.s1.title': 'Choose your package',
    'process.s1.desc':  'Select the experience that best fits your vision and budget.',
    'process.s2.title': 'Choose your design',
    'process.s2.desc':  'Explore our collection and find the design that represents you.',
    'process.s3.title': 'Share your details',
    'process.s3.desc':  'Send us all your wedding information and we create your experience.',
    'process.s4.title': 'Receive your experience',
    'process.s4.desc':  'Your wedding website ready to share with guests in 5–7 days.',

    'features.label': 'Everything in one place',
    'features.title': 'Every detail, considered',
    'features.desc':  'Everything you need to give your guests a complete experience.',
    'features.f1.title': 'RSVP',
    'features.f1.desc':  'Elegant and personalised attendance confirmation.',
    'features.f2.title': 'Countdown',
    'features.f2.desc':  'An elegant counter building anticipation towards the big day.',
    'features.f3.title': 'Timeline',
    'features.f3.desc':  'The day\'s programme presented elegantly for each guest.',
    'features.f4.title': 'Gallery',
    'features.f4.desc':  'A curated gallery telling your story before the wedding.',
    'features.f5.title': 'Music',
    'features.f5.desc':  'Music integration to create the perfect atmosphere.',
    'features.f6.title': 'Multilingual',
    'features.f6.desc':  'Up to 4 languages so all your guests feel welcome.',
    'features.f7.title': 'Maps',
    'features.f7.desc':  'Elegant directions so no guest gets lost along the way.',
    'features.f8.title': 'Dress Code',
    'features.f8.desc':  'Elegant communication of the dress code for your guests.',
    'features.f9.title': 'Accommodation',
    'features.f9.desc':  'Hotel recommendations for out-of-town guests.',

    'pricing.label':   'Investment',
    'pricing.title':   'Choose your experience',
    'pricing.desc':    'Each package is a promise of excellence.',
    'pricing.popular': 'Most Popular',
    'pricing.cta':     'Get started',
    'pricing.p1.name': 'Essential',
    'pricing.p1.f1':  'Premium template',
    'pricing.p1.f2':  'Custom colour palette',
    'pricing.p1.f3':  'Typography selection',
    'pricing.p1.f4':  'Wedding information',
    'pricing.p1.f5':  'RSVP',
    'pricing.p1.f6':  'Countdown',
    'pricing.p1.f7':  'Timeline',
    'pricing.p1.f8':  'Up to 2 languages',
    'pricing.p1.f9':  '5–10 photos',
    'pricing.p1.f10': 'Preview included',
    'pricing.p1.f11': 'Delivery in 5–7 days',
    'pricing.p2.name': 'Premium',
    'pricing.p2.f1':  'Everything in Essential',
    'pricing.p2.f2':  'All additional sections',
    'pricing.p2.f3':  'Music integration',
    'pricing.p2.f4':  '20–30 photos',
    'pricing.p2.f5':  'Photo gallery',
    'pricing.p2.f6':  'Dress Code',
    'pricing.p2.f7':  'Accommodation & transport',
    'pricing.p2.f8':  'Custom FAQ',
    'pricing.p2.f9':  'Your story',
    'pricing.p2.f10': 'Up to 3 languages',
    'pricing.p2.f11': 'Up to 3 revisions',
    'pricing.p3.name': 'Bespoke',
    'pricing.p3.f1':  'Advanced customisation',
    'pricing.p3.f2':  '30–50 photos',
    'pricing.p3.f3':  'Video integration',
    'pricing.p3.f4':  'Custom structure',
    'pricing.p3.f5':  'Priority support',
    'pricing.p3.f6':  'Extended revisions',
    'pricing.p3.f7':  'Up to 4 languages',
    'pricing.p3.f8':  'Exclusive animations',

    'demo.label':       'Live demo',
    'demo.venue.key':   'Venue',
    'demo.venue.val':   'Villa Aurelia, Rome',
    'demo.style.key':   'Style',
    'demo.style.val':   'Editorial Romance',
    'demo.palette.key': 'Palette',
    'demo.palette.val': 'Champagne Editorial',
    'demo.cta':         'Open Full Demo',

    'faq.label': 'Frequently asked questions',
    'faq.title': 'Everything you need to know',
    'faq.q1.q': 'How long does delivery take?',
    'faq.q1.a': 'The Essential package is delivered in 5–7 days. Premium between 7 and 10 days. Bespoke between 10 and 14 days, depending on the level of personalisation.',
    'faq.q2.q': 'Can I update my information afterwards?',
    'faq.q2.a': 'Yes. Premium and Bespoke packages include additional revisions once the site is delivered. Essential includes a preview so you can confirm all details before the final delivery.',
    'faq.q3.q': 'Can I have multiple languages?',
    'faq.q3.a': 'Yes. Essential includes up to 2 languages, Premium up to 3, and Bespoke up to 4. Ideal if you have guests from different countries.',
    'faq.q4.q': 'How does RSVP work?',
    'faq.q4.a': 'Your guests confirm attendance directly on the website. You receive an organised list of all confirmations. You can customise the form questions to your needs.',
    'faq.q5.q': 'Can I add music?',
    'faq.q5.a': 'Yes, available on Premium and Bespoke packages. You can choose a special song that plays atmospherically while your guests visit the website.',
    'faq.q6.q': 'Can I upload my own photos?',
    'faq.q6.a': 'Absolutely. Photos are an essential part of the experience. Share your favourite photos and we\'ll integrate them elegantly into your wedding website.',

    'contact.label': 'Get in touch',
    'contact.title': 'We begin<br>whenever you\'re ready.',
    'contact.desc':  'Tell us about your wedding and we\'ll create the experience it deserves, together.',
    'contact.form.names':   'Your names',
    'contact.form.email':   'Email',
    'contact.form.date':    'Wedding date',
    'contact.form.package': 'Package of interest',
    'contact.form.select':  'Select...',
    'contact.form.message': 'Tell us about your wedding',
    'contact.form.submit':  'Send message',
    'contact.form.note':    'We respond within 24 hours.',
    'contact.form.success': 'Message sent! We\'ll be in touch soon.',

    'footer.tagline': 'Private Wedding Websites<br>for Modern Celebrations',
    'footer.explore': 'Explore',
    'footer.connect': 'Connect',
    'footer.rights':  'All rights reserved.',
    'footer.privacy': 'Privacy',
    'footer.terms':   'Terms',
  },

  de: {
    'nav.concept':     'Konzept',
    'nav.collections': 'Kollektionen',
    'nav.process':     'Prozess',
    'nav.pricing':     'Preise',
    'nav.contact':     'Kontakt',
    'nav.demo':        'Demo',
    'nav.cta':         'Einladung erstellen',

    'hero.eyebrow': 'Digitale Hochzeitserlebnisse',
    'hero.line1':   'Deine Hochzeit beginnt',
    'hero.line2':   'vor der Zeremonie.',
    'hero.sub':     'Private Hochzeits-Websites für moderne Feiern.',
    'hero.primary': 'Einladung erstellen',
    'hero.secondary': 'Live-Demo ansehen',

    'concept.label': 'Keine Einladung. Ein Erlebnis.',
    'concept.title': 'Jenseits der traditionellen Einladung',
    'concept.desc1': 'Maison C&D schafft individuelle digitale Hochzeitserlebnisse für Paare, die mehr wollen als eine einfache Einladungskarte. Ein privater, eleganter und vollständig personalisierter Raum.',
    'concept.desc2': 'Deine Gäste finden alles, was sie über deine Feier wissen müssen, an einem Ort – mit der Ästhetik und Emotion, die sie verdient.',
    'concept.f1': 'Personalisierte RSVP',
    'concept.f2': 'Countdown zum großen Tag',
    'concept.f3': 'Vollständige Hochzeitsinformationen',
    'concept.f4': 'Kuratierte Fotogalerie',
    'concept.f5': 'Hintergrundmusik',
    'concept.f6': 'Gästeerlebnis',

    'mockup.days': 'Tage',
    'mockup.hours': 'Std.',
    'mockup.min': 'Min.',
    'mockup.rsvp': 'Teilnahme bestätigen',

    'collections.label': 'Exklusive Designs',
    'collections.title': 'Kollektionen',
    'collections.desc':  'Jedes Design ist eine Stilaussage. Wähle das, das dein Wesen widerspiegelt.',
    'collections.demo':  'Demo ansehen',
    'collections.c1.title': 'Editorial Romance',
    'collections.c1.desc':  'Elegant und zeitlos. Für das Paar, das Luxus als Zurückhaltung versteht.',
    'collections.c2.title': 'Mediterranean Minimal',
    'collections.c2.desc':  'Warm und zeitgenössisch. Die Essenz des Mittelmeers in jedem Detail.',
    'collections.c3.title': 'Floral Luxury',
    'collections.c3.desc':  'Sanft und raffiniert. Blumenmuster, die sprechen ohne zu viel zu sagen.',

    'process.label': 'Einfach und raffiniert',
    'process.title': 'So funktioniert es',
    'process.s1.title': 'Paket wählen',
    'process.s1.desc':  'Wähle das Erlebnis, das am besten zu deiner Vision und deinem Budget passt.',
    'process.s2.title': 'Design wählen',
    'process.s2.desc':  'Erkunde unsere Kollektion und finde das Design, das dich repräsentiert.',
    'process.s3.title': 'Details mitteilen',
    'process.s3.desc':  'Sende uns alle Hochzeitsinformationen und wir gestalten dein Erlebnis.',
    'process.s4.title': 'Erlebnis erhalten',
    'process.s4.desc':  'Deine Hochzeits-Website in 5–7 Tagen bereit zum Teilen.',

    'features.label': 'Alles an einem Ort',
    'features.title': 'Jedes Detail, durchdacht',
    'features.desc':  'Alles, was du brauchst, um deinen Gästen ein vollständiges Erlebnis zu bieten.',
    'features.f1.title': 'RSVP',
    'features.f1.desc':  'Elegante und personalisierte Teilnahmebestätigung.',
    'features.f2.title': 'Countdown',
    'features.f2.desc':  'Ein eleganter Zähler, der Vorfreude auf den großen Tag weckt.',
    'features.f3.title': 'Zeitplan',
    'features.f3.desc':  'Das Tagesprogramm elegant präsentiert für jeden Gast.',
    'features.f4.title': 'Galerie',
    'features.f4.desc':  'Eine kuratierte Galerie, die eure Geschichte vor der Hochzeit erzählt.',
    'features.f5.title': 'Musik',
    'features.f5.desc':  'Musikintegration für die perfekte Atmosphäre.',
    'features.f6.title': 'Mehrsprachig',
    'features.f6.desc':  'Bis zu 4 Sprachen, damit sich alle Gäste willkommen fühlen.',
    'features.f7.title': 'Karten',
    'features.f7.desc':  'Elegante Wegbeschreibungen, damit kein Gast den Weg verfehlt.',
    'features.f8.title': 'Dress Code',
    'features.f8.desc':  'Elegante Kommunikation des Dresscodes für deine Gäste.',
    'features.f9.title': 'Unterkunft',
    'features.f9.desc':  'Hotelempfehlungen für angereiste Gäste.',

    'pricing.label':   'Investition',
    'pricing.title':   'Wähle dein Erlebnis',
    'pricing.desc':    'Jedes Paket ist ein Versprechen der Exzellenz.',
    'pricing.popular': 'Beliebteste Wahl',
    'pricing.cta':     'Loslegen',
    'pricing.p1.name': 'Essential',
    'pricing.p1.f1':  'Premium-Vorlage',
    'pricing.p1.f2':  'Individuelle Farbpalette',
    'pricing.p1.f3':  'Typografieauswahl',
    'pricing.p1.f4':  'Hochzeitsinformationen',
    'pricing.p1.f5':  'RSVP',
    'pricing.p1.f6':  'Countdown',
    'pricing.p1.f7':  'Zeitplan',
    'pricing.p1.f8':  'Bis zu 2 Sprachen',
    'pricing.p1.f9':  '5–10 Fotos',
    'pricing.p1.f10': 'Vorschau inklusive',
    'pricing.p1.f11': 'Lieferung in 5–7 Tagen',
    'pricing.p2.name': 'Premium',
    'pricing.p2.f1':  'Alles aus Essential',
    'pricing.p2.f2':  'Alle zusätzlichen Bereiche',
    'pricing.p2.f3':  'Musikintegration',
    'pricing.p2.f4':  '20–30 Fotos',
    'pricing.p2.f5':  'Fotogalerie',
    'pricing.p2.f6':  'Dress Code',
    'pricing.p2.f7':  'Unterkunft & Transport',
    'pricing.p2.f8':  'Individuelles FAQ',
    'pricing.p2.f9':  'Eure Geschichte',
    'pricing.p2.f10': 'Bis zu 3 Sprachen',
    'pricing.p2.f11': 'Bis zu 3 Überarbeitungen',
    'pricing.p3.name': 'Bespoke',
    'pricing.p3.f1':  'Erweiterte Individualisierung',
    'pricing.p3.f2':  '30–50 Fotos',
    'pricing.p3.f3':  'Videointegration',
    'pricing.p3.f4':  'Individuelle Struktur',
    'pricing.p3.f5':  'Prioritätssupport',
    'pricing.p3.f6':  'Erweiterte Überarbeitungen',
    'pricing.p3.f7':  'Bis zu 4 Sprachen',
    'pricing.p3.f8':  'Exklusive Animationen',

    'demo.label':       'Live-Demo',
    'demo.venue.key':   'Ort',
    'demo.venue.val':   'Villa Aurelia, Rom',
    'demo.style.key':   'Stil',
    'demo.style.val':   'Editorial Romance',
    'demo.palette.key': 'Palette',
    'demo.palette.val': 'Champagne Editorial',
    'demo.cta':         'Vollständige Demo öffnen',

    'faq.label': 'Häufige Fragen',
    'faq.title': 'Alles, was du wissen musst',
    'faq.q1.q': 'Wie lange dauert die Lieferung?',
    'faq.q1.a': 'Das Essential-Paket wird in 5–7 Tagen geliefert. Premium zwischen 7 und 10 Tagen. Bespoke zwischen 10 und 14 Tagen, je nach Personalisierungsgrad.',
    'faq.q2.q': 'Kann ich die Informationen danach aktualisieren?',
    'faq.q2.a': 'Ja. Premium- und Bespoke-Pakete beinhalten zusätzliche Überarbeitungen nach der Lieferung. Essential beinhaltet eine Vorschau zur Bestätigung aller Details vor der endgültigen Lieferung.',
    'faq.q3.q': 'Kann ich mehrere Sprachen haben?',
    'faq.q3.a': 'Ja. Essential beinhaltet bis zu 2 Sprachen, Premium bis zu 3 und Bespoke bis zu 4. Ideal, wenn ihr Gäste aus verschiedenen Ländern habt.',
    'faq.q4.q': 'Wie funktioniert RSVP?',
    'faq.q4.a': 'Eure Gäste bestätigen ihre Teilnahme direkt auf der Website. Du erhältst eine organisierte Liste aller Bestätigungen. Die Formularfragen können nach Bedarf angepasst werden.',
    'faq.q5.q': 'Kann ich Musik hinzufügen?',
    'faq.q5.a': 'Ja, verfügbar in Premium- und Bespoke-Paketen. Du kannst ein besonderes Lied wählen, das atmosphärisch spielt, während deine Gäste die Website besuchen.',
    'faq.q6.q': 'Kann ich eigene Fotos hochladen?',
    'faq.q6.a': 'Absolut. Fotos sind ein wesentlicher Teil des Erlebnisses. Teile deine Lieblingsfotos und wir integrieren sie elegant in deine Hochzeits-Website.',

    'contact.label': 'Kontakt aufnehmen',
    'contact.title': 'Wir beginnen,<br>wann immer du bereit bist.',
    'contact.desc':  'Erzähle uns von deiner Hochzeit und wir gestalten gemeinsam das Erlebnis, das sie verdient.',
    'contact.form.names':   'Eure Namen',
    'contact.form.email':   'E-Mail',
    'contact.form.date':    'Hochzeitsdatum',
    'contact.form.package': 'Gewünschtes Paket',
    'contact.form.select':  'Auswählen...',
    'contact.form.message': 'Erzählt uns von eurer Hochzeit',
    'contact.form.submit':  'Nachricht senden',
    'contact.form.note':    'Wir antworten innerhalb von 24 Stunden.',
    'contact.form.success': 'Nachricht gesendet! Wir melden uns bald.',

    'footer.tagline': 'Private Wedding Websites<br>for Modern Celebrations',
    'footer.explore': 'Entdecken',
    'footer.connect': 'Verbinden',
    'footer.rights':  'Alle Rechte vorbehalten.',
    'footer.privacy': 'Datenschutz',
    'footer.terms':   'AGB',
  }
};

/* ————— STATE ————— */
let currentLang = 'es';

/* ————— LANGUAGE SYSTEM ————— */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = i18n[lang][key];
    if (text === undefined) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = text;
    } else if (el.tagName === 'OPTION') {
      el.textContent = text;
    } else {
      el.innerHTML = text;
    }
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function initLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });
}

/* ————— NAVIGATION ————— */
function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ————— SCROLL REVEAL ————— */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = Array.from(el.parentElement.querySelectorAll('[data-reveal]'));
      const delay = siblings.indexOf(el) * 80;
      setTimeout(() => el.classList.add('revealed'), delay);
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

/* ————— FAQ ACCORDION ————— */
function initFAQ() {
  document.querySelectorAll('.faq__item').forEach(item => {
    const btn = item.querySelector('.faq__q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq__item.open').forEach(other => {
        other.classList.remove('open');
      });
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ————— CONTACT FORM ————— */
function initForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '...';
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.textContent = i18n[currentLang]['contact.form.submit'];
      note.textContent = i18n[currentLang]['contact.form.success'];
      note.classList.add('success');
      setTimeout(() => {
        note.textContent = i18n[currentLang]['contact.form.note'];
        note.classList.remove('success');
      }, 5000);
    }, 1400);
  });
}

/* ————— SMOOTH ANCHOR SCROLL ————— */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ————— COLLECTION CARD PARALLAX (subtle) ————— */
function initCardHover() {
  document.querySelectorAll('.collection-card__img').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      card.style.transform = `perspective(600px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.015)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ————— INIT ————— */
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage('es');
  initLangSwitcher();
  initNav();
  initReveal();
  initFAQ();
  initForm();
  initSmoothScroll();
  initCardHover();
});
