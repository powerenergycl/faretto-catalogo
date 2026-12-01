// Contenido editorial de cada familia del catalogo: <title>, meta
// description (<= 155 caracteres, lo que Google muestra sin cortar), <h1>,
// introduccion y preguntas frecuentes. Todo se ve en la pagina (las mismas
// preguntas alimentan el FAQPage de server/page.js y /llms.txt): no hay texto
// solo para buscadores.
//
// Reglas de redaccion (decisiones de Leonardo):
// - Power Energy aparece solo como "distribuidor autorizado de Faretto y
//   Lumex"; nunca como dueno de las marcas.
// - Sin precios ni fechas, y nada que no salga de las fichas publicadas
//   (potencias, lumenes, medidas, vida util y garantias vienen del catalogo
//   al 01-12-2026). Si cambia el catalogo, revisar las cifras de aca.
// - Busquedas objetivo (Search Console sep-nov 2026): "plafones led",
//   "plafon embutido", "luminaria publica", "campanas led", "paneles led",
//   "proyector led", temperatura de color (2200K-6000K).

export const FAMILY_CONTENT = {
  plafones: {
    title: 'Plafones LED Faretto: embutidos y sobrepuestos | Ficha técnica',
    h1: 'Plafones LED Faretto',
    description: 'Plafones LED Faretto embutidos y sobrepuestos, redondos y cuadrados, de 5 a 30W en luz cálida, neutra y fría. Medidas de perforación y ficha técnica.',
    intro: [
      'Los plafones LED Faretto cubren la iluminación general de oficinas, locales comerciales, pasillos y viviendas. Hay versiones embutidas (Draco, Corvus y los downlight COB Kraz) que se instalan en cielo falso, y sobrepuestas (Draco Sobrepuesto) para losa o muros donde no se puede perforar.',
      'Van de 5W a 30W, en formato redondo y cuadrado, con luz cálida (3000K), neutra (4000K) y fría (6000K). Cada ficha indica la medida exterior y el diámetro de perforación, para reemplazar equipos existentes sin agrandar el corte.'
    ],
    faqs: [
      {
        q: '¿Qué diferencia hay entre un plafón embutido y uno sobrepuesto?',
        a: 'El embutido se instala dentro del cielo falso y queda al ras: necesita una perforación del diámetro indicado en la ficha. El sobrepuesto se atornilla directo a la losa o al muro, sin perforar, y es la opción para cielos de hormigón.'
      },
      {
        q: '¿Qué potencia de plafón LED necesito?',
        a: 'Como referencia, cada watt de un plafón Faretto entrega cerca de 100 lúmenes (un plafón de 18W da unos 1.800 lm). Para pasillos y baños bastan 6 a 12W; para oficinas y salas, 18 a 24W distribuidos según la superficie.'
      },
      {
        q: '¿Qué temperatura de color elegir para un plafón?',
        a: 'Luz cálida (3000K) para dormitorios y espacios de descanso, neutra (4000K) para oficinas y comercio, y fría (6000K) para bodegas, talleres y zonas de trabajo donde se necesita máxima claridad.'
      }
    ]
  },

  'paneles-led': {
    title: 'Paneles LED Faretto 60x60, 30x120 y 60x120 | Ficha técnica',
    h1: 'Paneles LED Faretto',
    description: 'Paneles LED Faretto y Lumex en 60x60, 30x120, 15x120 y 60x120 cm, de 32 a 96W, con driver Philips en el modelo Pegasus. Lúmenes, garantía y ficha.',
    intro: [
      'Los paneles LED reemplazan a los equipos fluorescentes de cielo modular en oficinas, colegios, clínicas y locales. Faretto tiene tres modelos: Pegasus (driver Philips, 50.000 horas y 3 años de garantía), Musca y la línea Lumex Indus.',
      'Vienen en las medidas estándar de cielo americano: 60x60, 30x120, 15x120 y 60x120 cm, con potencias de 32W a 96W y luz cálida, neutra o fría. Un panel de 60x60 de 42 a 48W entrega entre 4.200 y 4.800 lúmenes.'
    ],
    faqs: [
      {
        q: '¿Qué medidas de panel LED hay?',
        a: 'Las medidas de cielo modular: 60x60 cm, 30x120 cm, 15x120 cm y 60x120 cm. Las fichas indican la medida exacta (por ejemplo 603x603 mm) para confirmar que calza con la grilla del cielo.'
      },
      {
        q: '¿Qué panel LED conviene para una oficina?',
        a: 'Para oficinas se recomienda luz neutra (4000K) y un panel con buen flujo y driver de calidad. El modelo Pegasus usa driver Philips, entrega 100 lúmenes por watt y tiene 3 años de garantía.'
      },
      {
        q: '¿Un panel LED de 60x60 reemplaza a un equipo fluorescente de 4x18W?',
        a: 'Sí. Un panel de 60x60 de 42 a 48W reemplaza a un equipo fluorescente de 4 tubos de 18W, usando menos energía y sin cambiar la grilla del cielo.'
      }
    ]
  },

  'luminaria-publica': {
    title: 'Luminaria pública LED Faretto y Lumex (DS1) | Ficha técnica',
    h1: 'Luminaria pública LED Faretto',
    description: 'Luminaria pública LED Faretto y Lumex de 50 a 200W, con versiones DS1 para la norma de contaminación lumínica. Modelos Calisto, Vega y Cetus.',
    intro: [
      'Luminarias LED para alumbrado vial, calles, pasajes, estacionamientos y recintos industriales. Faretto ofrece los modelos Calisto y Cetus, y la línea Lumex Vega, de 50W a 200W.',
      'Hay versiones que cumplen el DS1, la norma chilena de contaminación lumínica que reemplazó al DS43, identificadas como «DS1 al 1%» y «DS1 al 7%» según el área de la norma donde se instalan. La ficha técnica de cada versión indica su flujo luminoso y temperatura de color.'
    ],
    faqs: [
      {
        q: '¿Qué es el DS1 y qué luminarias lo cumplen?',
        a: 'El DS1 (Decreto Supremo N°1 del Ministerio del Medio Ambiente) es la norma de emisión que regula la contaminación lumínica en Chile y reemplazó al DS43. En este catálogo, las luminarias que lo cumplen llevan «DS1» en el nombre.'
      },
      {
        q: '¿Qué potencia de luminaria pública se usa en una calle?',
        a: 'En pasajes y calles locales se usan normalmente 50 a 100W; en avenidas y estacionamientos amplios, 150 a 200W. La potencia final depende de la altura del poste y la separación entre postes.'
      },
      {
        q: '¿Qué diferencia hay entre las luminarias Calisto, Vega y Cetus?',
        a: 'Calisto (Faretto) y Vega (Lumex) cubren de 50 a 200W, cada una con versión estándar y versiones DS1. Cetus es la línea profesional de mayor flujo, de 120 a 200W, con 100.000 horas de vida útil declarada.'
      }
    ]
  },

  proyectores: {
    title: 'Proyectores LED Faretto: de 10W a 1000W | Ficha técnica',
    h1: 'Proyectores LED Faretto',
    description: 'Proyectores LED Faretto y Lumex de 10W a 1000W: área, solares, RGB y de 12-24V, con versiones DS1. Lúmenes, protección IP y ficha técnica.',
    intro: [
      'Proyectores LED para iluminar fachadas, patios, canchas, estacionamientos y zonas de maniobra. El catálogo va de 10W a 1000W: los Sagitta de Lumex y Polux para uso general, Orión y Canopus para áreas grandes y torres, Rigel solares sin conexión a la red, Cygnus RGB para efectos de color e Hyades para sistemas de 12 a 24V.',
      'Varios modelos tienen versiones DS1 para cumplir la norma de contaminación lumínica. Cada ficha indica lúmenes, grado de protección (IP65 o superior) y dimensiones.'
    ],
    faqs: [
      {
        q: '¿Qué proyector LED necesito para una cancha o un patio grande?',
        a: 'Para patios y estacionamientos se usan normalmente proyectores de 100 a 300W; para canchas y áreas de maniobra, modelos de alta potencia como Canopus (500 y 1000W, hasta 130.000 lúmenes) montados en altura.'
      },
      {
        q: '¿Funcionan los proyectores solares sin conexión eléctrica?',
        a: 'Sí. Los proyectores solares Rigel cargan con su panel durante el día y funcionan de noche sin red eléctrica; la ficha indica las horas de trabajo con carga completa.'
      },
      {
        q: '¿Qué significa IP65 en un proyector?',
        a: 'Que el equipo está protegido contra el polvo y contra chorros de agua, por lo que se puede instalar a la intemperie.'
      }
    ]
  },

  'campanas-led': {
    title: 'Campanas LED UFO industriales Faretto | Ficha técnica',
    h1: 'Campanas LED UFO Faretto',
    description: 'Campanas LED UFO Faretto y Lumex de 100, 150 y 200W para bodegas y galpones: hasta 32.000 lúmenes, IP65 a IP68 y versión antiexplosiva.',
    intro: [
      'Las campanas LED tipo UFO iluminan bodegas, galpones, centros de distribución, talleres y recintos deportivos con techos altos. Faretto tiene los modelos Eltanin y Taurus (driver Philips), Tucana económica, la línea Lumex Lyra y Alcyone antiexplosiva IP68.',
      'Vienen en 100, 150 y 200W, con flujos de 9.000 a 32.000 lúmenes según el modelo y protección IP65 a IP68 contra polvo y humedad.'
    ],
    faqs: [
      {
        q: '¿Qué potencia de campana LED usar según la altura del techo?',
        a: 'Como referencia, 100W para alturas de 5 a 7 metros, 150W entre 7 y 9 metros y 200W sobre 9 metros. La cantidad de campanas depende de la superficie y del nivel de iluminación que exige la actividad.'
      },
      {
        q: '¿Qué campana LED sirve para ambientes con riesgo de explosión?',
        a: 'La campana Alcyone es antiexplosiva, con protección IP68, en 100, 150 y 200W. Para estos ambientes revisa en la ficha técnica la certificación que exige tu proyecto.'
      },
      {
        q: '¿Qué diferencia hay entre los modelos de campana UFO?',
        a: 'Taurus y Eltanin usan driver Philips, con 50.000 y 30.000 horas de vida útil y 5 y 3 años de garantía respectivamente; Tucana es la línea económica y Lyra la versión Lumex.'
      }
    ]
  },

  tubos: {
    title: 'Tubos LED T8 y T5 Faretto 60 y 120 cm | Ficha técnica',
    h1: 'Tubos LED Faretto',
    description: 'Tubos LED T8 y T5 Faretto de vidrio, en 60 y 120 cm, de 10 a 18W, luz cálida, neutra y fría, para reemplazar fluorescentes. Ficha técnica.',
    intro: [
      'Tubos LED de vidrio para reemplazar tubos fluorescentes en equipos estancos, regletas y luminarias de oficina, bodega o estacionamiento. Faretto tiene los modelos Mantis (T8 de 60 y 120 cm), Kaus (T5 de 120 cm) y Carpo (T8 económico).',
      'Un tubo T8 LED de 120 cm y 18W entrega cerca de 1.440 lúmenes, con luz cálida, neutra o fría.'
    ],
    faqs: [
      {
        q: '¿Qué diferencia hay entre un tubo LED T8 y uno T5?',
        a: 'El número indica el diámetro: el T8 mide 26 mm y el T5, 16 mm, y usan portalámparas distintos. Revisa qué tubo tiene tu equipo antes de cambiarlo.'
      },
      {
        q: '¿Qué tubo LED reemplaza a un fluorescente de 36W?',
        a: 'Un tubo LED T8 de 120 cm y 18W reemplaza a un fluorescente de 36W de la misma medida, con la mitad del consumo.'
      }
    ]
  },

  focos: {
    title: 'Focos LED Faretto para riel y tipo tortuga | Ficha técnica',
    h1: 'Focos LED Faretto',
    description: 'Focos LED Faretto para riel en blanco y negro y foco tortuga IP54, de 10 a 40W, con opción 3CCT (cálida, neutra y fría). Ficha técnica.',
    intro: [
      'Focos LED para iluminación de acento en tiendas, vitrinas, showrooms, restaurantes y viviendas. Faretto tiene focos para riel en blanco y negro (Procyon y la línea estándar) y el foco tortuga Deneb IP54 para muros y zonas expuestas a salpicaduras.',
      'Van de 10W a 40W. Varios modelos son 3CCT: un selector permite elegir luz cálida, neutra o fría en el mismo equipo.'
    ],
    faqs: [
      {
        q: '¿Qué es un foco 3CCT?',
        a: 'Es un foco que permite elegir entre tres temperaturas de color (cálida, neutra y fría) con un selector en el mismo equipo, sin cambiar la luminaria.'
      },
      {
        q: '¿Los focos de riel Faretto sirven para cualquier riel?',
        a: 'Revisa en la ficha técnica el tipo de conector del foco antes de combinarlo con un riel existente. Para un sistema nuevo, el track light magnético Ara del catálogo trae focos y lineales compatibles entre sí.'
      }
    ]
  },

  'equipos-emergencia': {
    title: 'Luces de emergencia LED Faretto Segurimax y Venus | Ficha técnica',
    h1: 'Equipos de emergencia LED Faretto',
    description: 'Luces de emergencia LED Faretto Segurimax y Venus y letreros de salida, con autonomía de 1,5 a 6 horas según modelo. Ficha técnica.',
    intro: [
      'Equipos de emergencia que se encienden solos ante un corte de luz, para pasillos, escaleras, salidas y recintos de uso público. El catálogo incluye las lámparas Segurimax y Venus (esta última IP65) y letreros de salida.',
      'Cada ficha indica la potencia, el flujo luminoso y la autonomía de la batería.'
    ],
    faqs: [
      {
        q: '¿Cuánto dura encendida una luz de emergencia?',
        a: 'Depende del modelo: en este catálogo va de 1,5 a 6 horas con la batería cargada. La ficha técnica de cada equipo indica su autonomía.'
      },
      {
        q: '¿Dónde se instalan las luces de emergencia?',
        a: 'En rutas de evacuación: pasillos, escaleras, salidas y recintos de uso público, para que las personas puedan salir con seguridad si se corta la electricidad.'
      }
    ]
  },

  'cintas-led': {
    title: 'Cintas LED Faretto Mizar para interior y exterior | Ficha técnica',
    h1: 'Cintas LED Faretto',
    description: 'Cintas LED Faretto modelo Mizar en luz cálida, neutra y fría, con versiones IP20 para interior e IP68 para exterior. Ficha técnica.',
    intro: [
      'Cintas LED para iluminación decorativa e indirecta: cielos, muebles, repisas, letreros y fachadas. El modelo Mizar viene en luz cálida (3000K), neutra (4000K) y fría (6000K).',
      'Hay versiones IP20 para interior y IP68 para exterior o zonas húmedas.'
    ],
    faqs: [
      {
        q: '¿Qué cinta LED usar en exterior?',
        a: 'Una cinta con protección IP68, sellada contra el agua. La versión IP20 es solo para interior seco.'
      }
    ]
  },

  'antiexplosivos-estancos': {
    title: 'Equipos estancos y antiexplosivos LED Faretto | Ficha técnica',
    h1: 'Equipos estancos y antiexplosivos Faretto',
    description: 'Equipos estancos LED Faretto Perseo y Enif, Lumex Euporia y antiexplosivo Alkaid IP68, para industria, estacionamientos y zonas húmedas.',
    intro: [
      'Luminarias selladas contra polvo y agua para estacionamientos subterráneos, plantas industriales, frigoríficos, minería y zonas de lavado. El catálogo incluye los equipos estancos Perseo (para tubos de 60 y 120 cm), Enif y Euporia de Lumex, y el equipo antiexplosivo Alkaid de 50 y 100W.',
      'Las protecciones van de IP54 a IP68 según el modelo.'
    ],
    faqs: [
      {
        q: '¿Qué es un equipo estanco?',
        a: 'Una luminaria sellada contra el polvo y la humedad, pensada para estacionamientos, bodegas, industrias y zonas de lavado.'
      },
      {
        q: '¿Cuándo se necesita una luminaria antiexplosiva?',
        a: 'En ambientes con gases, vapores o polvos inflamables, como plantas químicas, de combustibles o minería. En este catálogo están el equipo Alkaid y la campana Alcyone; revisa en la ficha técnica la certificación que exige tu proyecto.'
      }
    ]
  },

  colgantes: {
    title: 'Colgantes LED lineales Faretto Spica | Ficha técnica',
    h1: 'Colgantes LED Faretto',
    description: 'Colgantes LED lineales Faretto modelo Spica de 20 y 40W, en blanco o negro y luz cálida, neutra o fría, para oficinas y comercio. Ficha técnica.',
    intro: [
      'Luminarias colgantes lineales para oficinas, salas de reunión, comercio y restaurantes, donde se busca iluminación general con diseño. El modelo Spica viene en 20W y 40W, en terminación blanca o negra y luz cálida, neutra o fría.'
    ],
    faqs: []
  },

  'ampolletas-bases': {
    title: 'Ampolletas LED Faretto: A60 y dicroicas GU10 | Ficha técnica',
    h1: 'Ampolletas LED Faretto',
    description: 'Ampolletas LED Faretto Antares: bulbo A60 de 9 y 15W y dicroicas GU10 de 6W, en luz cálida, neutra y fría, para reemplazo directo. Ficha técnica.',
    intro: [
      'Ampolletas LED para reemplazo directo en lámparas y portalámparas existentes. El modelo Antares viene como bulbo A60 de 9W y 15W y como dicroica PAR16 GU10 de 6W, con 15.000 horas de vida útil.'
    ],
    faqs: []
  },

  'riel-track': {
    title: 'Track light magnético Faretto Ara 3CCT | Ficha técnica',
    h1: 'Track light magnético Faretto',
    description: 'Track light magnético Faretto modelo Ara: lineales 3CCT de 12, 18 y 30W para tiendas, vitrinas y showrooms. Ficha técnica.',
    intro: [
      'Sistema de track light magnético para tiendas, vitrinas y showrooms: las luminarias se fijan y se mueven a lo largo del riel sin herramientas. El modelo Ara viene en lineales de 12W, 18W y 30W y en foco de 10W, todos 3CCT (luz cálida, neutra o fría con selector).'
    ],
    faqs: []
  }
};

export const familyContent = (familyId) => FAMILY_CONTENT[familyId] || null;
