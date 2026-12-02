window.ERROR_QUOTES = [
  '"No! Jimmy protested!" — Louis Tomlinson',
  '"Vas happenin\'?" — Zayn Malik',
  '"I like girls who eat carrots." — Louis Tomlinson',
  '"I\'m not a fan of spoons." — Liam Payne',
  '"Potato!" — Liam Payne (y todo el fandom en 2012)',
  '"Chonce!" — Niall Horan',
  '"Stop the traffic, let \'em through!" — Louis Tomlinson',
  '"I\'m a very, very cheeky boy." — Niall Horan',
  '"Simple, but effective." — Liam Payne'
];

window.ERAS_DATA = [
  {
    id: 'era1',
    name: 'Era 1: The X Factor & Up All Night',
    shortName: '1. Up All Night',
    years: '2010 – 2012',
    levels: [
      {
        key: 'era1_zoom',
        type: 'zoom',
        tabLabel: 'Zoom Reveal',
        title: '¿De qué momento o videoclip es este recorte?',
        image: 'assets/img/era1-wmyb-beach.jpg',
        focusX: '58%',
        focusY: '48%',
        acceptedAnswers: ['what makes you beautiful', 'wmyb'],
        suggestions: [
          'What Makes You Beautiful',
          'Gotta Be You',
          'One Thing',
          'More Than This',
          'Live While We\'re Young',
          'Video Diaries Semana 3'
        ],
        clues: [
          'Se grabó en agosto de 2011 en Zuma Beach, Malibú.',
          'Es el videoclip del single debut oficial de la banda.',
          'Aparece una clásica camper naranja estacionada en la arena.'
        ],
        polaroid: {
          id: 'pol_era1_zoom',
          title: 'Malibú, agosto 2011',
          date: '19/08/2011 (Estreno del video)',
          location: 'Zuma Beach, California',
          image: 'assets/img/era1-wmyb-beach.jpg',
          lore: 'El single alcanzó el #1 en el Reino Unido con 153.965 copias en su primera semana. Durante el rodaje, Zayn tuvo que superar su incomodidad con el agua y las escenas en la fogata nocturna.'
        }
      },
      {
        key: 'era1_conn',
        type: 'connections',
        tabLabel: 'Conexiones 4x4',
        title: 'Agrupá las 16 tarjetas en 4 categorías ocultas del fandom',
        groups: [
          {
            id: 'g1',
            tier: 1,
            title: 'Clásicos de los Video Diaries (2010)',
            items: ['Kevin la paloma', 'Zanahorias', '"Vas happenin\'"', 'Las escaleras']
          },
          {
            id: 'g2',
            tier: 2,
            title: 'Apodos originales de la banda',
            items: ['Hazza', 'Tommo', 'Payno', 'DJ Malik']
          },
          {
            id: 'g3',
            tier: 3,
            title: 'Temas de Up All Night (No-Singles)',
            items: ['Moments', 'Tell Me a Lie', 'Stole My Heart', 'Same Mistakes']
          },
          {
            id: 'g4',
            tier: 4,
            title: 'Audiciones y Bootcamp (2010)',
            items: ['Panadería W. Mandeville', '"Isn\'t She Lovely"', '"So Sick"', 'Marbella (Casa de Jueces)']
          }
        ],
        polaroid: {
          id: 'pol_era1_conn',
          title: 'Las escaleras de X Factor',
          date: 'Octubre – Diciembre 2010',
          location: 'Londres, Reino Unido',
          image: 'assets/img/era1-videodiaries.jpg',
          lore: 'Los Video Diaries semanales filmados en las escaleras de la casa de The X Factor construyeron la base del fandom antes de que sacaran su primer disco. Ahí nacieron los chistes internos que duraron toda la carrera.'
        }
      },
      {
        key: 'era1_time',
        type: 'timeline',
        tabLabel: 'Línea de Tiempo',
        title: 'Ordená estos 4 hitos del más antiguo (arriba) al más reciente (abajo)',
        items: [
          {
            id: 't1',
            order: 1,
            title: 'Formación en Bootcamp',
            subtitle: 'Unidos como grupo en The X Factor UK.',
            image: 'assets/img/era1-xfactor-bootcamp.jpg',
            dateLabel: '23 de julio de 2010'
          },
          {
            id: 't2',
            order: 2,
            title: 'Final de The X Factor (3er puesto)',
            subtitle: 'Cantan "She\'s the One" junto a Robbie Williams.',
            image: 'assets/img/era1-xfactor-final.jpg',
            dateLabel: '11 de diciembre de 2010'
          },
          {
            id: 't3',
            order: 3,
            title: 'Lanzamiento de "What Makes You Beautiful"',
            subtitle: 'Primer single oficial en Reino Unido.',
            image: 'assets/img/era1-wmyb-single.jpg',
            dateLabel: '11 de septiembre de 2011'
          },
          {
            id: 't4',
            order: 4,
            title: 'Inicio del Up All Night Tour',
            subtitle: 'Primer concierto de su gira propia en Watford Colosseum.',
            image: 'assets/img/era1-uan-tour.jpg',
            dateLabel: '18 de diciembre de 2011'
          }
        ],
        polaroid: {
          id: 'pol_era1_time',
          title: 'Primer show en Watford',
          date: '18/12/2011',
          location: 'Watford Colosseum, Inglaterra',
          image: 'assets/img/era1-uan-tour.jpg',
          lore: 'El Up All Night Tour arrancó en teatros pequeños de Reino Unido antes de explotar en Norteamérica y Oceanía. El setlist incluía covers como "Use Somebody" y "I Gotta Feeling".'
        }
      }
    ]
  },

  {
    id: 'era2',
    name: 'Era 2: Take Me Home',
    shortName: '2. Take Me Home',
    years: '2012 – 2013',
    levels: [
      {
        key: 'era2_zoom',
        type: 'zoom',
        tabLabel: 'Zoom Reveal',
        title: '¿A qué videoclip pertenece este fotograma?',
        image: 'assets/img/era2-kiss-you.jpg',
        focusX: '50%',
        focusY: '45%',
        acceptedAnswers: ['kiss you'],
        suggestions: [
          'Kiss You',
          'Live While We\'re Young',
          'Little Things',
          'One Way or Another (Teenage Kicks)',
          'Rock Me',
          'C\'mon, C\'mon'
        ],
        clues: [
          'Fue dirigido por Vaughan Arnell y se estrenó en enero de 2013.',
          'Está filmado íntegramente frente a una pantalla verde con estética retro.',
          'Incluye guiños a Elvis Presley en prisión, surfistas, esquiadores y marineros.'
        ],
        polaroid: {
          id: 'pol_era2_zoom',
          title: 'Rodaje de Kiss You',
          date: '07/01/2013 (Estreno del video)',
          location: 'Londres, Reino Unido',
          image: 'assets/img/era2-kiss-you.jpg',
          lore: 'Fue el tercer y último single oficial de Take Me Home. Las escenas en la celda blanca y negra homenajean directamente a "Jailhouse Rock" de Elvis Presley.'
        }
      },
      {
        key: 'era2_conn',
        type: 'connections',
        tabLabel: 'Conexiones 4x4',
        title: 'Agrupá las 16 tarjetas en 4 categorías ocultas del fandom',
        groups: [
          {
            id: 'g1',
            tier: 1,
            title: 'Escenas del video "Kiss You"',
            items: ['Traje de marinero', 'Tabla de surf', 'Celda a rayas', 'Esquíes en la nieve']
          },
          {
            id: 'g2',
            tier: 2,
            title: 'Temas estándar de Take Me Home (No-Singles)',
            items: ['Rock Me', 'Heart Attack', 'They Don\'t Know About Us', 'Last First Kiss']
          },
          {
            id: 'g3',
            tier: 3,
            title: 'Campaña Red Nose Day (2013)',
            items: ['One Way or Another', '10 de Downing Street', 'Viaje a Ghana', 'Narices rojas']
          },
          {
            id: 'g4',
            tier: 4,
            title: 'Bonus Tracks de la Yearbook Edition',
            items: ['She\'s Not Afraid', 'Loved You First', 'Nobody Compares', 'Still the One']
          }
        ],
        polaroid: {
          id: 'pol_era2_conn',
          title: 'Cabina roja en Londres',
          date: '12/11/2012 (Lanzamiento UK)',
          location: 'Londres, Reino Unido',
          image: 'assets/img/era2-tmh-cover.jpg',
          lore: 'La portada de Take Me Home con la clásica cabina telefónica roja consolidó su imagen británica en todo el mundo. El álbum debutó directamente en el #1 tanto en Reino Unido como en el Billboard 200.'
        }
      },
      {
        key: 'era2_time',
        type: 'timeline',
        tabLabel: 'Línea de Tiempo',
        title: 'Ordená estos 4 hitos del más antiguo (arriba) al más reciente (abajo)',
        items: [
          {
            id: 't1',
            order: 1,
            title: 'Clausura de los JJ. OO. de Londres',
            subtitle: 'Cantan "What Makes You Beautiful" en el Estadio Olímpico.',
            image: 'assets/img/era2-olympics.jpg',
            dateLabel: '12 de agosto de 2012'
          },
          {
            id: 't2',
            order: 2,
            title: 'Estreno del video "Live While We\'re Young"',
            subtitle: 'Adelantado tras filtraciones, rompe récords de visitas en 24 h.',
            image: 'assets/img/era2-lwwy.jpg',
            dateLabel: '20 de septiembre de 2012'
          },
          {
            id: 't3',
            order: 3,
            title: 'Lanzamiento de "Take Me Home" (UK)',
            subtitle: 'Sale a la venta su segundo álbum de estudio.',
            image: 'assets/img/era2-tmh-release.jpg',
            dateLabel: '12 de noviembre de 2012'
          },
          {
            id: 't4',
            order: 4,
            title: 'Inicio del Take Me Home Tour',
            subtitle: 'Primer show de la gira mundial en The O2 Arena.',
            image: 'assets/img/era2-tmh-tour.jpg',
            dateLabel: '23 de febrero de 2013'
          }
        ],
        polaroid: {
          id: 'pol_era2_time',
          title: 'Noche inaugural en The O2',
          date: '23/02/2013',
          location: 'The O2 Arena, Londres',
          image: 'assets/img/era2-tmh-tour.jpg',
          lore: 'La gira tuvo más de 120 fechas alrededor del mundo. Gran parte del backstage de estos shows en el O2 quedó registrada para la película documental "This Is Us".'
        }
      }
    ]
  },

  {
    id: 'era3',
    name: 'Era 3: Midnight Memories',
    shortName: '3. Midnight Memories',
    years: '2013 – 2014',
    levels: [
      {
        key: 'era3_zoom',
        type: 'zoom',
        tabLabel: 'Zoom Reveal',
        title: '¿Qué videoclip esconde este personaje o escena?',
        image: 'assets/img/era3-bse.jpg',
        focusX: '52%',
        focusY: '42%',
        acceptedAnswers: ['best song ever', 'bse'],
        suggestions: [
          'Best Song Ever',
          'Story of My Life',
          'Midnight Memories',
          'You & I',
          'Diana',
          'Strong'
        ],
        clues: [
          'Se estrenó en julio de 2013 como tema principal promocional de "This Is Us".',
          'Los cinco integrantes usan prótesis faciales, pelucas y vestuario para ocultarse.',
          'Aparecen alter egos como Marcel, Leeroy, Harvey, Jonny y Veronica.'
        ],
        polaroid: {
          id: 'pol_era3_zoom',
          title: 'El set de Best Song Ever',
          date: '22/07/2013 (Estreno del video)',
          location: 'Miami, Florida (Rodaje)',
          image: 'assets/img/era3-bse.jpg',
          lore: 'Harry interpretó a Marcel (marketing), Liam a Leeroy (coreógrafo), Niall a Harvey, Louis a Jonny y Zayn a Veronica. El video ganó el premio a Mejor Video del Verano en los MTV VMA 2013.'
        }
      },
      {
        key: 'era3_conn',
        type: 'connections',
        tabLabel: 'Conexiones 4x4',
        title: 'Agrupá las 16 tarjetas en 4 categorías ocultas del fandom',
        groups: [
          {
            id: 'g1',
            tier: 1,
            title: 'Alter egos en "Best Song Ever"',
            items: ['Marcel', 'Leeroy', 'Veronica', 'Jonny']
          },
          {
            id: 'g2',
            tier: 2,
            title: 'Singles oficiales de Midnight Memories',
            items: ['Best Song Ever', 'Story of My Life', 'Midnight Memories', 'You & I']
          },
          {
            id: 'g3',
            tier: 3,
            title: 'Temas de Midnight Memories (No-Singles)',
            items: ['Diana', 'Strong', 'Happily', 'Right Now']
          },
          {
            id: 'g4',
            tier: 4,
            title: 'Iconos de la era 2013–2014',
            items: ['Morgan Spurlock', 'Tower Bridge', 'Giro al pop-rock', 'Estreno en Leicester Square']
          }
        ],
        polaroid: {
          id: 'pol_era3_conn',
          title: 'Sobre Tower Bridge',
          date: '31/01/2014 (Estreno del video)',
          location: 'Londres, Reino Unido',
          image: 'assets/img/era3-tower-bridge.jpg',
          lore: 'Para el video de "Midnight Memories", la banda caminó literalmente sobre la pasarela superior de Tower Bridge de noche, marcando visualmente la etapa más madura y rockera del grupo.'
        }
      },
      {
        key: 'era3_time',
        type: 'timeline',
        tabLabel: 'Línea de Tiempo',
        title: 'Ordená estos 4 hitos del más antiguo (arriba) al más reciente (abajo)',
        items: [
          {
            id: 't1',
            order: 1,
            title: 'Premiere mundial de "This Is Us"',
            subtitle: 'Alfombra roja en Leicester Square con miles de fans.',
            image: 'assets/img/era3-this-is-us.jpg',
            dateLabel: '20 de agosto de 2013'
          },
          {
            id: 't2',
            order: 2,
            title: '1D Day en vivo',
            subtitle: 'Maratón global de 7 horas ininterrumpidas por streaming.',
            image: 'assets/img/era3-1dday.jpg',
            dateLabel: '23 de noviembre de 2013'
          },
          {
            id: 't3',
            order: 3,
            title: 'Lanzamiento de "Midnight Memories"',
            subtitle: 'Tercer álbum de estudio de la banda.',
            image: 'assets/img/era3-mm-album.jpg',
            dateLabel: '25 de noviembre de 2013'
          },
          {
            id: 't4',
            order: 4,
            title: 'Inicio del Where We Are Tour',
            subtitle: 'Primer concierto de estadios en El Campín, Bogotá.',
            image: 'assets/img/era3-wwa-bogota.jpg',
            dateLabel: '25 de abril de 2014'
          }
        ],
        polaroid: {
          id: 'pol_era3_time',
          title: 'El Campín, Bogotá',
          date: '25/04/2014',
          location: 'Bogotá, Colombia',
          image: 'assets/img/era3-wwa-bogota.jpg',
          lore: 'Con el Where We Are Tour pasaron definitivamente de arenas cerradas a estadios de fútbol. El arranque en Sudamérica incluyó shows históricos en Colombia, Perú, Chile, Argentina y Brasil.'
        }
      }
    ]
  },

  {
    id: 'era4',
    name: 'Era 4: Four',
    shortName: '4. Four',
    years: '2014 – 2015',
    levels: [
      {
        key: 'era4_zoom',
        type: 'zoom',
        tabLabel: 'Zoom Reveal',
        title: '¿A qué videoclip corresponde esta cita?',
        image: 'assets/img/era4-night-changes.jpg',
        focusX: '48%',
        focusY: '50%',
        acceptedAnswers: ['night changes'],
        suggestions: [
          'Night Changes',
          'Steal My Girl',
          '18',
          'No Control',
          'Stockholm Syndrome',
          'Ready to Run'
        ],
        clues: [
          'Está grabado íntegramente en primera persona (POV) simulando una cita.',
          'Cada encuentro termina mal: un control policial, una montaña rusa o un suéter en llamas.',
          'Fue el último videoclip oficial de la banda con sus cinco integrantes.'
        ],
        polaroid: {
          id: 'pol_era4_zoom',
          title: 'Último video de los cinco',
          date: '21/11/2014 (Estreno del video)',
          location: 'Londres y alrededores',
          image: 'assets/img/era4-night-changes.jpg',
          lore: 'Dirigido por Ben Winston, "Night Changes" se convirtió en una pieza clave del lore porque marcó la última aparición audiovisual oficial de los cinco miembros juntos antes de marzo de 2015.'
        }
      },
      {
        key: 'era4_conn',
        type: 'connections',
        tabLabel: 'Conexiones 4x4',
        title: 'Agrupá las 16 tarjetas en 4 categorías ocultas del fandom',
        groups: [
          {
            id: 'g1',
            tier: 1,
            title: 'Citas fallidas en "Night Changes"',
            items: ['Patinaje sobre hielo', 'Montaña rusa', 'Patrulla policial', 'Suéter en llamas']
          },
          {
            id: 'g2',
            tier: 2,
            title: 'El desierto de "Steal My Girl"',
            items: ['Danny DeVito', 'Luchador de sumo', 'Banda de marcha', 'Un chimpancé']
          },
          {
            id: 'g3',
            tier: 3,
            title: 'Temas de Four (No-Singles)',
            items: ['No Control', 'Stockholm Syndrome', 'Fireproof', 'Where Do Broken Hearts Go']
          },
          {
            id: 'g4',
            tier: 4,
            title: 'Momentos clave de la era Four',
            items: ['Descarga gratis de 24 h', 'Proyecto fan "No Control"', 'Universal Studios Orlando', 'Estadios del OTRA Tour']
          }
        ],
        polaroid: {
          id: 'pol_era4_conn',
          title: 'Desierto con Danny DeVito',
          date: '24/10/2014 (Estreno del video)',
          location: 'California, Estados Unidos',
          image: 'assets/img/era4-steal-my-girl.jpg',
          lore: 'En "Steal My Girl", Danny DeVito interpreta a un director excéntrico que asigna un concepto absurdo a cada integrante en medio del desierto: poder, peligro, misterio, luz y amor.'
        }
      },
      {
        key: 'era4_time',
        type: 'timeline',
        tabLabel: 'Línea de Tiempo',
        title: 'Ordená estos 4 hitos del más antiguo (arriba) al más reciente (abajo)',
        items: [
          {
            id: 't1',
            order: 1,
            title: 'Descarga gratuita de "Fireproof"',
            subtitle: 'Adelanto sorpresa disponible solo por 24 horas al anunciar el álbum.',
            image: 'assets/img/era4-fireproof.jpg',
            dateLabel: '8 de septiembre de 2014'
          },
          {
            id: 't2',
            order: 2,
            title: 'Lanzamiento de "Four"',
            subtitle: 'Cuarto álbum consecutivo en debutar #1 en el Billboard 200.',
            image: 'assets/img/era4-album.jpg',
            dateLabel: '17 de noviembre de 2014'
          },
          {
            id: 't3',
            order: 3,
            title: 'Inicio del On The Road Again Tour',
            subtitle: 'Arranque de la gira en el Allianz Stadium de Sídney.',
            image: 'assets/img/era4-otra-sydney.jpg',
            dateLabel: '7 de febrero de 2015'
          },
          {
            id: 't4',
            order: 4,
            title: 'Salida oficial de Zayn Malik',
            subtitle: 'Comunicado tras abandonar la etapa asiática de la gira.',
            image: 'assets/img/era4-march2015.jpg',
            dateLabel: '25 de marzo de 2015'
          }
        ],
        polaroid: {
          id: 'pol_era4_time',
          title: 'Four #1 en el Billboard 200',
          date: '17/11/2014',
          location: 'Orlando, Florida (Presentación)',
          image: 'assets/img/era4-album.jpg',
          lore: 'Con Four, One Direction se convirtió en el primer grupo en la historia del Billboard 200 estadounidense en debutar en el #1 con sus primeros cuatro discos de estudio.'
        }
      }
    ]
  },

  {
    id: 'era5',
    name: 'Era 5: Made in the A.M.',
    shortName: '5. Made in the A.M.',
    years: '2015',
    levels: [
      {
        key: 'era5_zoom',
        type: 'zoom',
        tabLabel: 'Zoom Reveal',
        title: '¿De qué videoclip de 2015 es esta captura?',
        image: 'assets/img/era5-drag-me-down.jpg',
        focusX: '54%',
        focusY: '44%',
        acceptedAnswers: ['drag me down'],
        suggestions: [
          'Drag Me Down',
          'Perfect',
          'History',
          'Infinity',
          'Olivia',
          'A.M.'
        ],
        clues: [
          'Fue el primer lanzamiento del grupo como cuarteto, publicado por sorpresa.',
          'Se filmó en las instalaciones reales de la NASA en Houston, Texas.',
          'Incluye entrenamientos con simuladores espaciales, un rover lunar y pistas de despegue.'
        ],
        polaroid: {
          id: 'pol_era5_zoom',
          title: 'NASA, Houston 2015',
          date: '21/08/2015 (Estreno del video)',
          location: 'Johnson Space Center, Houston',
          image: 'assets/img/era5-drag-me-down.jpg',
          lore: 'Dirigido por Ben y Gabe Turner, el video mostró a Liam, Niall, Harry y Louis entrenando junto a astronautas e ingenieros reales en la base espacial de Houston.'
        }
      },
      {
        key: 'era5_conn',
        type: 'connections',
        tabLabel: 'Conexiones 4x4',
        title: 'Agrupá las 16 tarjetas en 4 categorías ocultas del fandom',
        groups: [
          {
            id: 'g1',
            tier: 1,
            title: 'Títulos de una sola palabra en el disco',
            items: ['Perfect', 'Infinity', 'Olivia', 'History']
          },
          {
            id: 'g2',
            tier: 2,
            title: 'Estética del video "Perfect"',
            items: ['Blanco y negro', 'Suite de hotel en Londres', 'Tatuajes en la cama', 'Estreno en octubre']
          },
          {
            id: 'g3',
            tier: 3,
            title: 'Temas estándar de Made in the A.M.',
            items: ['Hey Angel', 'End of the Day', 'What a Feeling', 'If I Could Fly']
          },
          {
            id: 'g4',
            tier: 4,
            title: 'El video de despedida "History"',
            items: ['Escenas de archivo 2010', 'Imágenes de las 4 giras', 'Caminos separados al final', 'Estreno en enero de 2016']
          }
        ],
        polaroid: {
          id: 'pol_era5_conn',
          title: 'Caminos separados en History',
          date: '26/01/2016 (Estreno del video)',
          location: 'Londres, Reino Unido',
          image: 'assets/img/era5-history-video.jpg',
          lore: 'El videoclip de "History" intercala recuerdos desde las audiciones de 2010 hasta el último año juntos, cerrando con los cuatro caminando hacia direcciones distintas antes de la pausa indefinida.'
        }
      },
      {
        key: 'era5_time',
        type: 'timeline',
        tabLabel: 'Línea de Tiempo',
        title: 'Ordená estos 4 hitos del más antiguo (arriba) al más reciente (abajo)',
        items: [
          {
            id: 't1',
            order: 1,
            title: 'Lanzamiento sorpresa de "Drag Me Down"',
            subtitle: 'Primer single lanzado tras quedar como cuarteto.',
            image: 'assets/img/era5-dmd-single.jpg',
            dateLabel: '31 de julio de 2015'
          },
          {
            id: 't2',
            order: 2,
            title: 'Último concierto en vivo (Sheffield)',
            subtitle: 'Cierre definitivo del On The Road Again Tour en el Motorpoint Arena.',
            image: 'assets/img/era5-sheffield.jpg',
            dateLabel: '31 de octubre de 2015'
          },
          {
            id: 't3',
            order: 3,
            title: 'Salida de "Made in the A.M."',
            subtitle: 'Quinto álbum de estudio de la banda.',
            image: 'assets/img/era5-mitam-album.jpg',
            dateLabel: '13 de noviembre de 2015'
          },
          {
            id: 't4',
            order: 4,
            title: 'Final de The X Factor UK 2015',
            subtitle: 'Cantan "Infinity" y "History" en su última presentación en el programa.',
            image: 'assets/img/era5-xfactor-2015.jpg',
            dateLabel: '13 de diciembre de 2015'
          }
        ],
        polaroid: {
          id: 'pol_era5_time',
          title: 'Última noche en Sheffield',
          date: '31/10/2015',
          location: 'Motorpoint Arena, Sheffield',
          image: 'assets/img/era5-sheffield.jpg',
          lore: 'En la noche de Halloween de 2015 dieron su último recital completo en vivo antes de comenzar el hiatus, cerrando el show con "Best Song Ever" y abrazándose en el centro del escenario.'
        }
      }
    ]
  }
];

window.VAULT_DATA = {
  formationISO: '2010-07-23T20:22:00+01:00',
  lastPerformanceISO: '2015-12-13T21:00:00Z',
  mics: [
    {
      id: 'harry',
      name: 'Harry',
      tapeLabel: 'Cinta Verde',
      color: '#2e8b57',
      isIreland: false,
      detail: 'El dueño de los falsetes en "Rock Me" y el último verso inolvidable de "Stockholm Syndrome".',
      quote: '"Treat people with kindness."'
    },
    {
      id: 'louis',
      name: 'Louis',
      tapeLabel: 'Cinta Azul',
      color: '#2563eb',
      isIreland: false,
      detail: 'El que escribió más canciones de la banda y frenó las alarmas en agosto de 2015 con un tuit histórico.',
      quote: '"Your support is truly indescribable. It\'s just a break :) we\'re not going anywhere!!"'
    },
    {
      id: 'liam',
      name: 'Liam',
      tapeLabel: 'Cinta Roja',
      color: '#dc2626',
      isIreland: false,
      detail: 'La voz que abría los shows, sostenía las armonías en vivo y le tenía fobia a las cucharas.',
      quote: '"Simple, but effective."'
    },
    {
      id: 'zayn',
      name: 'Zayn',
      tapeLabel: 'Cinta Amarilla',
      color: '#eab308',
      isIreland: false,
      detail: 'El responsable de las notas imposibles de "You & I", "Story of My Life" y el mítico "Vas happenin\'?".',
      quote: '"Vas happenin\'?"'
    },
    {
      id: 'niall',
      name: 'Niall',
      tapeLabel: 'Cinta Irlanda',
      color: '#169b62',
      isIreland: true,
      detail: 'La guitarra acústica en los momentos más íntimos del estadio y la sonrisa eterna arriba del escenario.',
      quote: '"Chonce!"'
    }
  ],
  allLitMessage:
    'Cinco micrófonos encendidos. Entre "18 meses" eternos, miles de kilómetros de estadios y canciones que todavía te sabés de memoria, esta historia nunca fue solo música: fue haber estado ahí.',
  letterTitle: 'Nota guardada en el archivo · 20:22',
  letterText:
    'Si llegaste hasta acá con las 15 Polaroids completas, sabés que esto nunca fue un simple grupo pop.\n\nFueron noches esperando estrenos, peleas por ver quién tenía el mejor solo, los chistes en las escaleras de 2010 y el nudo en la garganta cada vez que suena "History".\n\nGracias por seguir cuidando cada detalle de estas 5 eras.'
};