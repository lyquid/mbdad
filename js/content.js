/*
 * Contenido de ejemplo de "Mi bienestar, día a día".
 * Todo el contenido es original y orientativo. No constituye consejo médico
 * ni nutricional personalizado.
 */
window.BIENESTAR_CONTENT = (function () {
  'use strict';

  const HABITS = [
    { id: 'hidratacion', name: 'Hidratación', hint: 'Bebe agua a lo largo del día', icon: 'drop', tone: 'sage' },
    { id: 'alimentacion', name: 'Alimentación equilibrada', hint: 'Platos variados y con color', icon: 'leaf', tone: 'beige' },
    { id: 'movimiento', name: 'Movimiento', hint: 'Un rato de actividad que te siente bien', icon: 'activity', tone: 'rose' },
    { id: 'autocuidado', name: 'Autocuidado', hint: 'Un momento solo para ti', icon: 'heart', tone: 'rose' },
    { id: 'descanso', name: 'Descanso', hint: 'Pausas y horas de sueño respetadas', icon: 'moon', tone: 'sage' }
  ];

  const MOMENTS = [
    { id: 'manana', label: 'Mañana', range: 'Al despertar y durante la mañana', icon: 'sunrise' },
    { id: 'mediodia', label: 'Mediodía', range: 'Comida y primera hora de la tarde', icon: 'sun' },
    { id: 'noche', label: 'Noche', range: 'Cena y antes de dormir', icon: 'moon' }
  ];

  const ACTIVITY_TYPES = [
    'Caminar', 'Yoga', 'Pilates', 'Estiramientos', 'Bicicleta',
    'Natación', 'Baile', 'Fuerza', 'Senderismo', 'Otra actividad'
  ];

  const SLEEP_LABELS = {
    1: 'Muy inquieto',
    2: 'Inquieto',
    3: 'Normal',
    4: 'Reparador',
    5: 'Muy reparador'
  };

  const RECIPES = [
    {
      id: 'garbanzos-calabaza',
      name: 'Ensalada templada de garbanzos y calabaza asada',
      kind: 'Comida o cena',
      meals: ['comida', 'cena'],
      time: '35 min',
      servings: 2,
      icon: 'leaf',
      tone: 'beige',
      ingredients: [
        '400 g de garbanzos cocidos',
        '300 g de calabaza en dados',
        '1 cebolla morada pequeña',
        '2 puñados de espinacas tiernas',
        '1 cucharadita de comino molido',
        '1 cucharadita de pimentón dulce',
        'Zumo de medio limón',
        '2 cucharadas de aceite de oliva virgen extra',
        'Sal y pimienta'
      ],
      steps: [
        'Precalienta el horno a 200 °C. Mezcla la calabaza con una cucharada de aceite, el comino y el pimentón, y ásala 25 minutos dándole la vuelta a mitad.',
        'Escurre y enjuaga los garbanzos. Caliéntalos un par de minutos en una sartén con una pizca de sal.',
        'Corta la cebolla en pluma fina y déjala unos minutos en agua con unas gotas de limón para suavizar su sabor.',
        'En una fuente, combina las espinacas, los garbanzos templados, la calabaza y la cebolla escurrida.',
        'Aliña con el resto del aceite, el zumo de limón, sal y pimienta. Sirve templada.'
      ]
    },
    {
      id: 'merluza-limon',
      name: 'Merluza al horno con limón, alcaparras y patata fina',
      kind: 'Comida o cena',
      meals: ['cena', 'comida'],
      time: '30 min',
      servings: 2,
      icon: 'fish',
      tone: 'sage',
      ingredients: [
        '2 lomos de merluza',
        '2 patatas medianas',
        '1 limón',
        '1 cucharada de alcaparras',
        '1 diente de ajo',
        'Perejil fresco',
        '2 cucharadas de aceite de oliva virgen extra',
        'Sal'
      ],
      steps: [
        'Precalienta el horno a 190 °C. Corta las patatas en láminas muy finas, colócalas en una bandeja con un hilo de aceite y sal, y hornéalas 15 minutos.',
        'Pica el ajo y el perejil y mézclalos con el aceite restante y la ralladura de medio limón.',
        'Coloca la merluza sobre las patatas, cúbrela con la mezcla y las alcaparras, y añade unas rodajas finas de limón.',
        'Hornea 10–12 minutos más, hasta que el pescado se separe en láminas.',
        'Sirve con un chorrito de zumo de limón por encima.'
      ]
    },
    {
      id: 'lentejas-verduras',
      name: 'Lentejas estofadas con verduras y pimentón suave',
      kind: 'Comida',
      meals: ['comida'],
      time: '45 min',
      servings: 4,
      icon: 'bowl',
      tone: 'rose',
      ingredients: [
        '300 g de lentejas pardinas',
        '1 cebolla',
        '1 zanahoria',
        '1 pimiento verde',
        '1 tomate maduro',
        '2 dientes de ajo',
        '1 hoja de laurel',
        '1 cucharadita de pimentón dulce',
        '2 cucharadas de aceite de oliva virgen extra',
        'Sal'
      ],
      steps: [
        'Lava las lentejas con agua fría.',
        'Pica la cebolla, el pimiento, el ajo y la zanahoria en dados pequeños y sofríelos en el aceite a fuego medio durante 8 minutos.',
        'Ralla el tomate, añádelo y cocina 5 minutos más.',
        'Retira la cazuela del fuego un momento, incorpora el pimentón y remueve para que no se queme.',
        'Añade las lentejas, el laurel y agua hasta cubrir dos dedos por encima. Cuece a fuego suave 30–35 minutos, añadiendo agua si hace falta, y ajusta de sal al final.'
      ]
    },
    {
      id: 'tostas-hummus-remolacha',
      name: 'Tostas de hummus de remolacha, pepino y sésamo',
      kind: 'Cena',
      meals: ['cena'],
      time: '15 min',
      servings: 2,
      icon: 'leaf',
      tone: 'rose',
      ingredients: [
        '200 g de garbanzos cocidos',
        '1 remolacha cocida pequeña',
        '1 cucharada de tahini',
        'Zumo de medio limón',
        'Medio diente de ajo',
        '4 rebanadas de pan integral',
        'Medio pepino',
        '1 cucharada de semillas de sésamo',
        'Aceite de oliva virgen extra y sal'
      ],
      steps: [
        'Tritura los garbanzos, la remolacha, el tahini, el limón, el ajo, un chorrito de aceite y sal hasta obtener una crema fina.',
        'Si queda demasiado espesa, añade un poco de agua fría y vuelve a triturar.',
        'Tuesta el pan y corta el pepino en rodajas muy finas.',
        'Unta el hummus sobre las tostas, coloca el pepino y espolvorea con sésamo.',
        'Termina con unas gotas de aceite.'
      ]
    },
    {
      id: 'pisto-huevo',
      name: 'Pisto de huerta con huevo a la plancha',
      kind: 'Comida o cena',
      meals: ['cena', 'comida'],
      time: '40 min',
      servings: 2,
      icon: 'bowl',
      tone: 'beige',
      ingredients: [
        '1 calabacín',
        '1 berenjena pequeña',
        '1 pimiento rojo',
        '1 cebolla',
        '3 tomates maduros',
        '2 huevos',
        '2 cucharadas de aceite de oliva virgen extra',
        'Orégano seco',
        'Sal'
      ],
      steps: [
        'Corta todas las verduras en dados de tamaño parecido.',
        'Pocha la cebolla y el pimiento en el aceite durante 10 minutos a fuego medio.',
        'Añade la berenjena y el calabacín y cocina 10 minutos más.',
        'Incorpora el tomate rallado, el orégano y sal, y deja que reduzca 15 minutos a fuego suave.',
        'Haz los huevos a la plancha y sírvelos sobre el pisto.'
      ]
    },
    {
      id: 'arroz-alcachofas',
      name: 'Arroz integral con alcachofas, guisantes y limón',
      kind: 'Comida',
      meals: ['comida'],
      time: '50 min',
      servings: 3,
      icon: 'bowl',
      tone: 'sage',
      ingredients: [
        '200 g de arroz integral',
        '4 alcachofas (o corazones de alcachofa en conserva)',
        '150 g de guisantes',
        '1 cebolleta',
        '1 diente de ajo',
        '700 ml de caldo de verduras',
        'Ralladura de 1 limón',
        'Menta o perejil fresco',
        '2 cucharadas de aceite de oliva virgen extra',
        'Sal'
      ],
      steps: [
        'Limpia las alcachofas, córtalas en cuartos y rocíalas con un poco de limón para que no se oscurezcan.',
        'Sofríe la cebolleta y el ajo picados en el aceite. Añade las alcachofas y dóralas 5 minutos.',
        'Incorpora el arroz, remueve un minuto y vierte el caldo caliente. Cuece a fuego suave unos 35 minutos.',
        'En los últimos 8 minutos, añade los guisantes.',
        'Deja reposar 5 minutos tapado y termina con la ralladura de limón y las hierbas picadas.'
      ]
    },
    {
      id: 'crema-tomate-pimiento',
      name: 'Crema fría de tomate y pimiento asado con albahaca',
      kind: 'Comida o cena',
      meals: ['comida', 'cena'],
      time: '20 min + 1 h de frío',
      servings: 4,
      icon: 'bowl',
      tone: 'rose',
      ingredients: [
        '1 kg de tomates maduros',
        '1 pimiento rojo asado',
        'Medio pepino',
        '1 diente de ajo pequeño',
        '1 rebanada de pan del día anterior',
        '3 cucharadas de aceite de oliva virgen extra',
        '1 cucharada de vinagre de Jerez',
        'Hojas de albahaca fresca',
        'Sal'
      ],
      steps: [
        'Trocea los tomates, el pepino pelado y el pimiento asado.',
        'Tritúralos con el ajo, el pan, el vinagre y la sal hasta que quede muy fino.',
        'Añade el aceite poco a poco mientras sigues triturando.',
        'Pásalo por un colador si lo prefieres más suave y enfría al menos una hora.',
        'Sirve con albahaca picada y un hilo de aceite.'
      ]
    },
    {
      id: 'yogur-higos',
      name: 'Yogur con higos, nueces y un toque de canela',
      kind: 'Desayuno o merienda',
      meals: ['desayuno'],
      time: '5 min',
      servings: 1,
      icon: 'sprout',
      tone: 'beige',
      ingredients: [
        '1 yogur natural sin azúcar',
        '2 higos frescos (o secos, troceados)',
        '4 nueces',
        'Canela en polvo',
        '1 cucharadita de miel (opcional)'
      ],
      steps: [
        'Sirve el yogur en un cuenco.',
        'Corta los higos en cuartos y colócalos encima.',
        'Trocea las nueces con las manos y repártelas.',
        'Espolvorea canela y, si te apetece, añade un hilo de miel.'
      ]
    }
  ];

  const QUOTES = [
    'Cuidarte también es avanzar, aunque sea despacio.',
    'Hoy basta con dar un paso pequeño y amable.',
    'Tu ritmo es válido. No necesitas compararlo con el de nadie.',
    'Respira hondo: estás aquí, y eso ya cuenta.',
    'Las rutinas sencillas sostienen los días grandes.',
    'Elige hoy un gesto que te haga sentir en casa.',
    'No se trata de hacerlo perfecto, sino de volver a intentarlo.',
    'Un vaso de agua, un paseo corto, una pausa: todo suma.',
    'Agradecer lo pequeño deja espacio para lo bueno.',
    'Escúchate con la misma paciencia con la que escuchas a quien quieres.',
    'Descansar no es rendirse; es prepararse para seguir.',
    'Cada día trae una nueva oportunidad para tratarte bien.',
    'Lo que haces con constancia acaba formando parte de ti.',
    'Celebra lo que hoy sí has podido hacer.',
    'Hay belleza en las mañanas tranquilas y en los gestos sencillos.',
    'Tu bienestar merece un lugar en tu agenda.',
    'Ir paso a paso también es una forma de llegar.',
    'Hoy, sé tu mejor compañía.',
    'Cuando el día pese, vuelve a lo básico: respirar, beber agua, descansar.',
    'Mereces la misma amabilidad que ofreces a los demás.',
    'Un buen día no tiene que ser un día perfecto.'
  ];

  return { HABITS, MOMENTS, ACTIVITY_TYPES, SLEEP_LABELS, RECIPES, QUOTES };
})();
