// Copy for the four pillar pages, from LAMPSTAND-OFFICIAL (habloclass.html, somewhere.html,
// creative-arts.html, tea-table.html and the "Arts Galery" pages). en and fr keep the same shape.

const en = {
  common: {
    theIdea: 'The idea',
    active: 'Active',
    viewPhoto: 'View photo',
    close: 'Close',
    previous: 'Previous photo',
    next: 'Next photo',
    otherPillars: 'Explore the other pillars',
    contactCta: 'Get in touch',
  },

  habloclass: {
    hero: {
      label: 'HABLOCLASS',
      title: 'Speak. Connect. Grow.',
      subtitle: 'Communication is more than knowing a language.',
    },
    idea: {
      title: 'The power of expression',
      lead: 'HABLOCLASS is a space for communication, expression, and learning.',
      paragraphs: [
        'HABLOCLASS grew from the refugee community, where young people often faced limited access to learning, opportunities, and spaces to express themselves. Through community activities, we supported learners with education, examinations, scholarships, public speaking, dialogue, and personal development.',
        'Over time, this experience connected us with educators, community members, organizations, and other partners who shared the same commitment to creating opportunities through learning and communication. Today, HABLOCLASS is evolving into a connected learning and opportunity platform, building on what we have learned, continuing existing collaborations, and creating new ones.',
        'We often think of language simply as knowing English, French, Kinyarwanda, Kiswahili, or another language. But communication goes beyond vocabulary and grammar. It is also knowing what to say, how to express it, when to say it, and who needs to hear it.',
        'A good idea can remain invisible when it cannot be expressed. A talented person can be overlooked when they cannot communicate their value. HABLOCLASS seeks to help people develop their voice, communicate with purpose, and expand the connections through which new opportunities can emerge.',
      ],
      highlight: 'The limits of your expression can become the limits of your opportunities.',
    },
    principles: [
      { title: 'Express', text: 'Develop the confidence to communicate ideas clearly.' },
      { title: 'Connect', text: 'Reach people, communities, and opportunities through communication.' },
      { title: 'Grow', text: 'Turn communication skills into personal and professional possibilities.' },
    ],
    hours: {
      label: 'Opening hours',
      title: 'Come and learn with us',
      text: 'HABLOCLASS is open every day of the week. Drop in for a session, or get in touch first.',
      slots: [
        { days: 'Monday to Friday', note: 'Evening sessions', time: '5 PM – 8 PM' },
        { days: 'Saturday and Sunday', note: 'Weekend sessions', time: '11 AM – 5 PM' },
      ],
      cta: 'Join a session',
    },
    about: {
      label: 'Since 2023',
      title: 'Nurturing potential from primary to university',
      text: 'HABLOCLASS was born out of a commitment to bridge academic and communication gaps for youth. From preparing candidates for Kepler University to coaching primary school finalists and Senior 3 examination students, we provide the tools to turn ambition into reality.',
      stats: [
        { value: '2023', label: 'Year founded under Lampstand' },
        { value: '100%', label: 'Community-driven' },
        { value: 'S3 & Primary', label: 'Exam & scholarship prep' },
      ],
    },
    programs: {
      label: 'What we do',
      title: 'Designed for growth & leadership',
      items: [
        {
          title: 'Scholarship preparation',
          text: 'Targeted coaching for competitive university entries (such as Kepler) and secondary school scholarship applications.',
        },
        {
          title: 'Languages & fluency',
          text: 'Interactive group circles focused on education coaching, English grammar, vocabulary, public speaking, and confidence.',
        },
        {
          title: 'Digital & technical literacy',
          text: 'Foundational computer skills, problem-solving, and technology basics for young people entering modern studies.',
        },
        {
          title: 'National exam support',
          text: 'Mentorship and revision sessions for Senior 3 candidates and primary school national exam takers.',
        },
      ],
    },
    coaching: {
      label: 'Upcoming coaching program',
      title: 'Community scholarship & exam coaching',
      text: 'Our next intensive coaching series helps primary candidates, Senior 3 graduates, and university hopefuls unlock scholarship opportunities.',
      items: [
        'Kepler University application support & interview prep',
        'Essay writing & personal statement guidance',
        'High school national exam revision groups',
      ],
      cta: 'Register your interest',
    },
    moments: {
      label: 'In the classroom',
      title: 'Learning together',
      items: [
        { title: 'Collaborative learning circles', text: 'Night study sessions bringing youth together for structured peer learning.' },
        { title: 'Interactive workshops', text: 'Safe spaces where every voice is heard and every question matters.' },
        { title: 'Rooted in community', text: 'Supporting learners from primary foundations to higher education opportunities.' },
        { title: 'Values & generosity', text: 'Building character, leadership, and mutual support beyond books.' },
      ],
    },
    testimonials: {
      label: 'Impact & stories',
      title: 'Real voices, real growth',
      items: [
        {
          group: 'Primary candidates',
          quote: 'The study circles gave us confidence before our final national exams.',
          meta: 'Class of 2023 · Primary preparation',
        },
        {
          group: 'Senior 3',
          quote: 'Night sessions with mentors helped untangle difficult topics in English and reasoning.',
          meta: 'S3 study group · Exam mentorship',
        },
        {
          group: 'Kepler applicants',
          quote: 'Practising public speaking and application essays opened up university horizons for us.',
          meta: 'Kepler candidates · Higher education',
        },
      ],
    },
    cta: {
      title: 'Ready to speak, connect, and grow?',
      text: 'Whether you are a student preparing for exams or scholarships, or a mentor who wants to lead a workshop, there is a place for you in HABLOCLASS.',
    },
  },

  somewhere: {
    hero: {
      label: 'Somewhere in Africa',
      title: 'Stories beyond the headlines.',
      subtitle: 'Seeing people, places, and everyday life through another lens.',
    },
    idea: {
      title: 'There is more to a place than what we hear.',
      lead: 'Somewhere in Africa is a visual and storytelling space exploring African people, places, cultures, and everyday experiences.',
      paragraphs: [
        'Africa is often introduced to the world through statistics, headlines, conflict, poverty, politics, or extraordinary success stories. But between those extremes are millions of ordinary lives, quiet moments, creative minds, beautiful places, and stories that deserve to be seen.',
        'Through photography, documentaries, and storytelling, Somewhere in Africa looks for those moments.',
      ],
      highlight: 'We want to capture not only what a place looks like, but what it feels like to live there.',
    },
    principles: [
      { title: 'See', text: 'Discover people and places through authentic visual stories.' },
      { title: 'Understand', text: 'Look beyond the surface and explore the stories behind what we see.' },
      { title: 'Connect', text: 'Create connections between experiences, cultures, and perspectives.' },
    ],
    event: {
      label: 'Coming up · December 19–21',
      title: 'Santa Camp',
      text: 'Three days of entertainment for the children of our community, organised by Somewhere in Africa.',
      facts: [
        { label: 'Dates', value: 'December 19–21' },
        { label: 'Length', value: '3 days' },
        { label: 'For', value: 'Kids' },
      ],
      cta: 'Ask about Santa Camp',
    },
    gallery: {
      label: 'The collection',
      title: 'People. Places. Everyday moments.',
      text: 'An evolving visual archive exploring the warmth, resilience, and reality of people and landscapes across the continent.',
      items: [
        { category: 'Landscapes & places', title: 'The Ridge View', text: 'Rolling green hills, quiet roads, and the horizon stretching towards distant waters at golden hour.' },
        { category: 'People', title: 'Brothers in Mind', text: 'Shared laughter, strong bonds, and the welcoming warmth of local youth.' },
        { category: 'People', title: 'Pure Joy', text: 'Unfiltered smiles, playful moments, and the bright energy of childhood.' },
        { category: 'Community', title: 'Young Readers', text: 'A gathering of minds eager to share, learn, and grow through books.' },
        { category: 'Community', title: 'The Value of Giving', text: 'Lessons in generosity and unity, shared standing by the doorway.' },
        { category: 'Places', title: 'Lakeside Sanctuary', text: 'Green slopes meeting peaceful waters under blue skies.' },
        { category: 'Places', title: 'Life on the Water', text: 'Activity, canoes, and community gathering along the banks.' },
      ],
      closing: 'More places to discover. More lives to meet.',
    },
  },

  arts: {
    hero: {
      label: 'Creative Arts',
      title: 'Where imagination becomes expression.',
      subtitle: 'Creating, discovering, and expressing what words cannot always say.',
    },
    idea: {
      title: 'Creativity is another way of speaking.',
      lead: 'Creative Arts is a space where imagination becomes expression and opportunity.',
      paragraphs: [
        'We believe many talents remain inactive not because people lack ability, but because they lack encouragement, exposure and a chance to show what they can do. Through art and photography, we seek to create those opportunities while connecting creativity with identity, community and possibility.',
        'Art can communicate an experience that words cannot easily explain. A photograph can preserve a moment. A painting can carry an emotion. A creative idea can make people see an ordinary subject differently.',
        'We believe creativity is not only something to display. It can help people discover themselves, develop their abilities, communicate ideas, and recognize possibilities they may not have seen before.',
      ],
      highlight: 'LAMPSTAND creates room for different forms of creative expression, while giving talent an opportunity to be seen, developed, and connected.',
    },
    principles: [
      { title: 'Create', text: 'Turn imagination and ideas into creative expression.' },
      { title: 'Discover', text: 'Recognize abilities and talents that deserve room to grow.' },
      { title: 'Share', text: 'Allow creative work to communicate, inspire, and connect people.' },
    ],
    gallery: {
      label: 'Lampstand visual stories',
      title: 'The stories we carry.',
      text: 'Some stories are spoken. Some are painted. Some are captured in a single moment. These images document the experiences that inspire LAMPSTAND.',
      items: [
        { category: 'Creative Arts', title: 'Surviving the Barren Land', text: 'A visual reflection on survival, migration, uncertainty, and the enduring search for hope.' },
        { category: 'Community', title: 'Spirit in Motion', text: 'Youth, movement, friendship, and the energy of everyday life.' },
        { category: 'Storytelling', title: 'Eyes of Tomorrow', text: 'A quiet portrait of childhood, resilience, and possibility.' },
        { category: 'Community', title: 'Bukavu', text: 'Everyday moments with the people we meet.' },
        { category: 'Community', title: 'The Game', text: 'Movement and joy on the playing field.' },
      ],
      closing: 'Every community carries a story.',
    },
  },

  teaTable: {
    hero: {
      label: 'Tea Table',
      title: 'Sit. Listen. Share.',
      subtitle: 'Different perspectives. One conversation.',
    },
    idea: {
      title: 'Some conversations need a table.',
      lead: 'Some ideas begin with a lesson. Others begin with a simple conversation.',
      paragraphs: [
        'Tea Table creates room for people to sit together, share experiences, exchange perspectives, ask questions, and discover what can emerge when people are willing to listen.',
        'Across many African communities, questions around gender, family, identity, opportunity, tradition, and social expectations can carry deeply different perspectives. We do not approach these conversations with the intention of declaring one side right and another wrong. We listen. We ask. We share.',
        'A woman and a man may experience the same community differently. A young person may see something differently from an elder. Someone raised in one environment may understand a tradition differently from someone raised somewhere else.',
        'Tea Table does not require everyone to think alike. It simply creates a place where different perspectives can meet without judgement, without forcing agreement, and without closing the conversation before it begins.',
      ],
      highlight: "Sometimes understanding does not begin with changing someone's mind. It begins with listening.",
    },
    principles: [
      { title: 'Listen', text: 'Make room for experiences and perspectives that may be different from our own.' },
      { title: 'Share', text: 'Speak honestly while respecting the person sitting across the table.' },
      { title: 'Understand', text: 'Look for understanding without requiring everyone to reach the same conclusion.' },
    ],
    closing: {
      title: 'Pull up a chair.',
      text: 'There is always another perspective worth hearing.',
      cta: 'Join the conversation',
    },
  },
}

const fr = {
  common: {
    theIdea: 'L’idée',
    active: 'Actif',
    viewPhoto: 'Voir la photo',
    close: 'Fermer',
    previous: 'Photo précédente',
    next: 'Photo suivante',
    otherPillars: 'Découvrir les autres piliers',
    contactCta: 'Nous contacter',
  },

  habloclass: {
    hero: {
      label: 'HABLOCLASS',
      title: 'S’exprimer. Se relier. Grandir.',
      subtitle: 'Communiquer, c’est bien plus que connaître une langue.',
    },
    idea: {
      title: 'Le pouvoir de l’expression',
      lead: 'HABLOCLASS est un espace de communication, d’expression et d’apprentissage.',
      paragraphs: [
        'HABLOCLASS est née dans la communauté réfugiée, où les jeunes avaient souvent un accès limité à l’apprentissage, aux opportunités et aux espaces pour s’exprimer. À travers des activités communautaires, nous avons accompagné des apprenants dans leurs études, leurs examens, leurs demandes de bourses, la prise de parole en public, le dialogue et le développement personnel.',
        'Avec le temps, cette expérience nous a reliés à des enseignants, des membres de la communauté, des organisations et d’autres partenaires partageant le même engagement : créer des opportunités par l’apprentissage et la communication. Aujourd’hui, HABLOCLASS devient une plateforme connectée d’apprentissage et d’opportunités, qui s’appuie sur ce que nous avons appris, poursuit les collaborations existantes et en crée de nouvelles.',
        'On pense souvent que la langue, c’est simplement connaître l’anglais, le français, le kinyarwanda, le kiswahili ou une autre langue. Mais la communication va au-delà du vocabulaire et de la grammaire. C’est aussi savoir quoi dire, comment le dire, quand le dire et à qui.',
        'Une bonne idée peut rester invisible si elle ne peut pas être exprimée. Une personne talentueuse peut passer inaperçue si elle ne sait pas montrer sa valeur. HABLOCLASS aide chacun à développer sa voix, à communiquer avec intention et à élargir les liens par lesquels de nouvelles opportunités peuvent naître.',
      ],
      highlight: 'Les limites de votre expression peuvent devenir les limites de vos opportunités.',
    },
    principles: [
      { title: 'S’exprimer', text: 'Développer la confiance nécessaire pour communiquer ses idées clairement.' },
      { title: 'Se relier', text: 'Atteindre des personnes, des communautés et des opportunités grâce à la communication.' },
      { title: 'Grandir', text: 'Transformer ses compétences en communication en possibilités personnelles et professionnelles.' },
    ],
    hours: {
      label: 'Horaires d’ouverture',
      title: 'Venez apprendre avec nous',
      text: 'HABLOCLASS est ouvert tous les jours de la semaine. Passez pour une séance, ou contactez-nous d’abord.',
      slots: [
        { days: 'Du lundi au vendredi', note: 'Séances du soir', time: '17 h – 20 h' },
        { days: 'Samedi et dimanche', note: 'Séances du week-end', time: '11 h – 17 h' },
      ],
      cta: 'Rejoindre une séance',
    },
    about: {
      label: 'Depuis 2023',
      title: 'Faire grandir le potentiel, du primaire à l’université',
      text: 'HABLOCLASS est née de la volonté de combler les écarts scolaires et de communication chez les jeunes. De la préparation des candidats à l’université Kepler à l’accompagnement des élèves de fin de primaire et des candidats de Senior 3, nous donnons les outils pour transformer l’ambition en réalité.',
      stats: [
        { value: '2023', label: 'Année de création au sein de Lampstand' },
        { value: '100 %', label: 'Porté par la communauté' },
        { value: 'S3 et primaire', label: 'Préparation aux examens et aux bourses' },
      ],
    },
    programs: {
      label: 'Ce que nous faisons',
      title: 'Pensé pour la croissance et le leadership',
      items: [
        {
          title: 'Préparation aux bourses',
          text: 'Un accompagnement ciblé pour les admissions universitaires sélectives (comme Kepler) et les demandes de bourses du secondaire.',
        },
        {
          title: 'Langues et aisance',
          text: 'Des cercles interactifs consacrés au coaching scolaire, à la grammaire et au vocabulaire anglais, à la prise de parole et à la confiance en soi.',
        },
        {
          title: 'Compétences numériques et techniques',
          text: 'Les bases de l’informatique, de la résolution de problèmes et de la technologie pour les jeunes qui entrent dans les études d’aujourd’hui.',
        },
        {
          title: 'Soutien aux examens nationaux',
          text: 'Du mentorat et des séances de révision pour les candidats de Senior 3 et les élèves passant l’examen national de fin de primaire.',
        },
      ],
    },
    coaching: {
      label: 'Prochain programme d’accompagnement',
      title: 'Accompagnement communautaire aux bourses et aux examens',
      text: 'Notre prochaine série intensive aide les candidats du primaire, les diplômés de Senior 3 et les futurs étudiants à accéder à des bourses.',
      items: [
        'Aide à la candidature et préparation à l’entretien pour l’université Kepler',
        'Accompagnement à la rédaction et à la lettre de motivation',
        'Groupes de révision pour les examens nationaux du secondaire',
      ],
      cta: 'Manifester votre intérêt',
    },
    moments: {
      label: 'En classe',
      title: 'Apprendre ensemble',
      items: [
        { title: 'Cercles d’apprentissage', text: 'Des séances d’étude du soir qui réunissent les jeunes pour apprendre entre pairs.' },
        { title: 'Ateliers interactifs', text: 'Des espaces sûrs où chaque voix est entendue et chaque question compte.' },
        { title: 'Ancré dans la communauté', text: 'Accompagner les apprenants des bases du primaire jusqu’aux études supérieures.' },
        { title: 'Valeurs et générosité', text: 'Construire le caractère, le leadership et l’entraide, au-delà des livres.' },
      ],
    },
    testimonials: {
      label: 'Impact et témoignages',
      title: 'De vraies voix, de vrais progrès',
      items: [
        {
          group: 'Candidats du primaire',
          quote: 'Les cercles d’étude nous ont donné confiance avant nos examens nationaux.',
          meta: 'Promotion 2023 · Préparation primaire',
        },
        {
          group: 'Senior 3',
          quote: 'Les séances du soir avec les mentors nous ont aidés à comprendre des sujets difficiles en anglais et en raisonnement.',
          meta: 'Groupe d’étude S3 · Mentorat aux examens',
        },
        {
          group: 'Candidats à Kepler',
          quote: 'S’entraîner à parler en public et à rédiger nos dossiers nous a ouvert les portes de l’université.',
          meta: 'Candidats Kepler · Études supérieures',
        },
      ],
    },
    cta: {
      title: 'Prêt à vous exprimer, à vous relier et à grandir ?',
      text: 'Que vous soyez un élève qui prépare des examens ou des bourses, ou un mentor qui souhaite animer un atelier, vous avez votre place à HABLOCLASS.',
    },
  },

  somewhere: {
    hero: {
      label: 'Somewhere in Africa',
      title: 'Des récits au-delà des gros titres.',
      subtitle: 'Voir les personnes, les lieux et le quotidien sous un autre angle.',
    },
    idea: {
      title: 'Un lieu est bien plus que ce qu’on en dit.',
      lead: 'Somewhere in Africa est un espace visuel et narratif qui explore les personnes, les lieux, les cultures et le quotidien en Afrique.',
      paragraphs: [
        'L’Afrique est souvent présentée au monde à travers des statistiques, des gros titres, des conflits, la pauvreté, la politique ou des réussites exceptionnelles. Mais entre ces extrêmes, il y a des millions de vies ordinaires, de moments calmes, d’esprits créatifs, de lieux magnifiques et d’histoires qui méritent d’être vues.',
        'Par la photographie, le documentaire et le récit, Somewhere in Africa part à la recherche de ces moments.',
      ],
      highlight: 'Nous voulons saisir non seulement ce à quoi ressemble un lieu, mais ce que l’on ressent en y vivant.',
    },
    principles: [
      { title: 'Voir', text: 'Découvrir des personnes et des lieux à travers des récits visuels authentiques.' },
      { title: 'Comprendre', text: 'Regarder au-delà de la surface et explorer les histoires derrière ce que l’on voit.' },
      { title: 'Relier', text: 'Créer des liens entre les expériences, les cultures et les points de vue.' },
    ],
    event: {
      label: 'Bientôt · du 19 au 21 décembre',
      title: 'Santa Camp',
      text: 'Trois jours d’animations pour les enfants de notre communauté, organisés par Somewhere in Africa.',
      facts: [
        { label: 'Dates', value: 'Du 19 au 21 décembre' },
        { label: 'Durée', value: '3 jours' },
        { label: 'Pour', value: 'Les enfants' },
      ],
      cta: 'Se renseigner sur le Santa Camp',
    },
    gallery: {
      label: 'La collection',
      title: 'Des personnes. Des lieux. Des instants du quotidien.',
      text: 'Une archive visuelle qui grandit et explore la chaleur, la résilience et la réalité des personnes et des paysages du continent.',
      items: [
        { category: 'Paysages et lieux', title: 'Vue sur la crête', text: 'Des collines verdoyantes, des routes tranquilles et l’horizon qui s’étend vers des eaux lointaines à l’heure dorée.' },
        { category: 'Personnes', title: 'Frères d’esprit', text: 'Des rires partagés, des liens forts et la chaleur accueillante de la jeunesse locale.' },
        { category: 'Personnes', title: 'Pure joie', text: 'Des sourires spontanés, des moments de jeu et l’énergie lumineuse de l’enfance.' },
        { category: 'Communauté', title: 'Jeunes lecteurs', text: 'Des esprits réunis, impatients de partager, d’apprendre et de grandir grâce aux livres.' },
        { category: 'Communauté', title: 'La valeur du don', text: 'Des leçons de générosité et d’unité, partagées sur le pas de la porte.' },
        { category: 'Lieux', title: 'Refuge au bord du lac', text: 'Des pentes verdoyantes qui rejoignent des eaux paisibles sous un ciel bleu.' },
        { category: 'Lieux', title: 'La vie sur l’eau', text: 'Activité, pirogues et rassemblements le long des rives.' },
      ],
      closing: 'D’autres lieux à découvrir. D’autres vies à rencontrer.',
    },
  },

  arts: {
    hero: {
      label: 'Arts créatifs',
      title: 'Là où l’imagination devient expression.',
      subtitle: 'Créer, découvrir et exprimer ce que les mots ne peuvent pas toujours dire.',
    },
    idea: {
      title: 'La créativité est une autre façon de parler.',
      lead: 'Les Arts créatifs sont un espace où l’imagination devient expression et opportunité.',
      paragraphs: [
        'Nous croyons que beaucoup de talents restent en sommeil, non par manque de capacités, mais par manque d’encouragement, de visibilité et d’occasions de montrer ce que l’on sait faire. Par l’art et la photographie, nous voulons créer ces occasions, en reliant la créativité à l’identité, à la communauté et aux possibles.',
        'L’art peut transmettre une expérience que les mots peinent à expliquer. Une photographie peut préserver un instant. Une peinture peut porter une émotion. Une idée créative peut faire voir autrement un sujet ordinaire.',
        'Pour nous, la créativité n’est pas seulement quelque chose à exposer. Elle aide à se découvrir, à développer ses capacités, à communiquer des idées et à reconnaître des possibilités qu’on n’avait pas vues.',
      ],
      highlight: 'LAMPSTAND fait de la place à différentes formes d’expression créative et donne au talent l’occasion d’être vu, développé et relié.',
    },
    principles: [
      { title: 'Créer', text: 'Transformer l’imagination et les idées en expression créative.' },
      { title: 'Découvrir', text: 'Reconnaître des capacités et des talents qui méritent de grandir.' },
      { title: 'Partager', text: 'Laisser le travail créatif communiquer, inspirer et relier les gens.' },
    ],
    gallery: {
      label: 'Les récits visuels de Lampstand',
      title: 'Les histoires que nous portons.',
      text: 'Certaines histoires se racontent. D’autres se peignent. D’autres encore tiennent en un seul instant. Ces images documentent les expériences qui inspirent LAMPSTAND.',
      items: [
        { category: 'Arts créatifs', title: 'Survivre à la terre aride', text: 'Une réflexion visuelle sur la survie, la migration, l’incertitude et la quête obstinée d’espérance.' },
        { category: 'Communauté', title: 'L’esprit en mouvement', text: 'La jeunesse, le mouvement, l’amitié et l’énergie du quotidien.' },
        { category: 'Récit', title: 'Les yeux de demain', text: 'Un portrait paisible de l’enfance, de la résilience et des possibles.' },
        { category: 'Communauté', title: 'Bukavu', text: 'Des instants du quotidien avec les personnes que nous rencontrons.' },
        { category: 'Communauté', title: 'Le match', text: 'Mouvement et joie sur le terrain de jeu.' },
      ],
      closing: 'Chaque communauté porte une histoire.',
    },
  },

  teaTable: {
    hero: {
      label: 'Tea Table',
      title: 'S’asseoir. Écouter. Partager.',
      subtitle: 'Des points de vue différents. Une seule conversation.',
    },
    idea: {
      title: 'Certaines conversations ont besoin d’une table.',
      lead: 'Certaines idées commencent par une leçon. D’autres commencent par une simple conversation.',
      paragraphs: [
        'Tea Table offre un espace où l’on s’assoit ensemble pour partager des expériences, échanger des points de vue, poser des questions et découvrir ce qui peut naître quand chacun accepte d’écouter.',
        'Dans de nombreuses communautés africaines, les questions de genre, de famille, d’identité, d’opportunités, de traditions et d’attentes sociales suscitent des points de vue très différents. Nous n’abordons pas ces conversations pour désigner un camp qui aurait raison et un autre qui aurait tort. Nous écoutons. Nous posons des questions. Nous partageons.',
        'Une femme et un homme peuvent vivre la même communauté différemment. Un jeune peut voir les choses autrement qu’un aîné. Quelqu’un qui a grandi dans un environnement peut comprendre une tradition autrement que quelqu’un qui a grandi ailleurs.',
        'Tea Table n’exige pas que tout le monde pense pareil. Elle crée simplement un lieu où des points de vue différents peuvent se rencontrer sans jugement, sans imposer d’accord, et sans clore la conversation avant qu’elle ne commence.',
      ],
      highlight: 'Parfois, comprendre ne commence pas par faire changer quelqu’un d’avis. Cela commence par l’écoute.',
    },
    principles: [
      { title: 'Écouter', text: 'Faire de la place aux expériences et aux points de vue différents des nôtres.' },
      { title: 'Partager', text: 'Parler avec sincérité tout en respectant la personne assise en face.' },
      { title: 'Comprendre', text: 'Chercher à comprendre sans exiger que tout le monde arrive à la même conclusion.' },
    ],
    closing: {
      title: 'Prenez une chaise.',
      text: 'Il y a toujours un autre point de vue qui mérite d’être entendu.',
      cta: 'Rejoindre la conversation',
    },
  },
}

export default { en, fr }
