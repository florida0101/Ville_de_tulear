export interface Infrastructure {
  id: string
  name: string
  category: string
  emoji: string
  shortDesc: string
  description: string
  image: string
  heroImage: string
  color: string
  gradient: string
  stats: { label: string; value: string }[]
  features: string[]
  lat: number
  lng: number
  mapEmbed: string
  gallery: string[]
}

export const infrastructures: Infrastructure[] = [
  {
    id: 'port',
    name: 'Port de Tuléar',
    category: 'Transport Maritime',
    emoji: 'FaAnchor',
    shortDesc: 'Principal port commercial et de pêche du Sud-Ouest malgache',
    description:
      "Le Port de Tuléar est le principal hub maritime de la région Atsimo-Andrefana. Il assure les échanges commerciaux avec les îles voisines et le continent, tout en servant de base essentielle pour l'industrie de la pêche qui fait vivre des milliers de familles. Le port traite chaque année des centaines de milliers de tonnes de marchandises, dont des produits miniers, des denrées alimentaires et du matériel de construction.",
    image: '/port_tulear.png',
    heroImage: '/port_tulear.png',
    color: '#0077b6',
    gradient: 'from-blue-800 to-cyan-600',
    stats: [
      { label: 'Capacité annuelle', value: '500 000 t' },
      { label: 'Emplois directs', value: '2 500+' },
      { label: 'Quais opérationnels', value: '6' },
      { label: 'Superficie', value: '12 ha' },
    ],
    features: [
      'Terminal de conteneurs',
      'Criée aux poissons',
      'Entrepôts frigorifiques',
      'Capitainerie moderne',
      'Zone de réparation navale',
      'Douane portuaire',
    ],
    lat: -23.3483,
    lng: 43.6719,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.678427!2d43.671858!3d-23.348276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIwJzU0LjMiUyA0M8KwNDAnMTkuMiJF!5e0!3m2!1sfr!2smg!4v1617000000000!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Port_de_Tulear_Madagascar.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Toliara_port_vue_generale.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tulear_harbour_boats.jpg',
    ],
  },
  {
    id: 'aeroport',
    name: 'Aéroport de Tuléar',
    category: 'Transport Aérien',
    emoji: 'FaPlane',
    shortDesc: "Porte d'entrée aérienne vers le sud de Madagascar",
    description:
      "L'Aéroport Anosy de Tuléar (code IATA: TLE) est l'infrastructure aéroportuaire principale du sud-ouest de Madagascar. Il dessert les liaisons domestiques vers Antananarivo et d'autres villes malgaches, tout en accueillant des vols affrétés internationaux. Sa piste modernisée permet d'accueillir des appareils de type ATR 72 et Boeing 737.",
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Airport_runway_aircraft_landing.jpg',
    heroImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Airport_runway_aircraft_landing.jpg',
    color: '#0096c7',
    gradient: 'from-sky-700 to-blue-500',
    stats: [
      { label: 'Code IATA', value: 'TLE' },
      { label: 'Longueur de piste', value: '2 400 m' },
      { label: 'Passagers/an', value: '120 000+' },
      { label: 'Vols domestiques', value: '8 liaisons' },
    ],
    features: [
      'Piste modernisée 2 400 m',
      'Terminal passagers rénové',
      'Tour de contrôle ASECNA',
      'Stationnement long terme',
      'Fret aérien',
      'Connexion Wi-Fi',
    ],
    lat: -23.3834,
    lng: 43.7285,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.0!2d43.7285!3d-23.3834!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIzJzAwLjIiUyA0M8KwNDMnNDIuNiJF!5e0!3m2!1sfr!2smg!4v1617000000001!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Aeroport_Tulear_Toliara.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tulear_airport_runway.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Aeroport_Anosy_Madagascar.jpg',
    ],
  },
  {
    id: 'hopital',
    name: 'CHU de Toliara',
    category: 'Santé',
    emoji: 'FaHospital',
    shortDesc: "Centre Hospitalier Universitaire, pôle de santé de référence du Sud",
    description:
      "Le Centre Hospitalier Universitaire (CHU) de Toliara est le principal établissement de santé du sud de Madagascar. Il regroupe des services de médecine générale, de chirurgie, de pédiatrie, de maternité et de spécialités diverses. Il assure également la formation de futurs médecins et paramédicaux en collaboration avec la Faculté de Médecine de l'Université de Toliara.",
    image: '/hopital_tulear.png',
    heroImage: '/hopital_tulear.png',
    color: '#00b4d8',
    gradient: 'from-teal-700 to-cyan-500',
    stats: [
      { label: 'Lits disponibles', value: '450' },
      { label: 'Personnel médical', value: '800+' },
      { label: 'Consultations/an', value: '150 000' },
      { label: 'Services', value: '18 unités' },
    ],
    features: [
      'Service des urgences 24h/24',
      'Bloc opératoire moderne',
      'Maternité et néonatologie',
      'Laboratoire d\'analyses',
      'Imagerie médicale (radio, écho)',
      'Pharmacie hospitalière',
    ],
    lat: -23.3431,
    lng: 43.6764,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.5!2d43.6764!3d-23.3431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIwJzM1LjIiUyA0M8KwNDAnMzUuMCJF!5e0!3m2!1sfr!2smg!4v1617000000002!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/CHU_Toliara_Madagascar_hospital.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Hospital_Tulear_facade.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Centre_Hospitalier_Universitaire_Toliara.jpg',
    ],
  },
  {
    id: 'universite',
    name: 'Université de Toliara',
    category: 'Éducation',
    emoji: 'FaGraduationCap',
    shortDesc: 'Établissement supérieur formant les talents du Sud-Ouest',
    description:
      "Fondée en 1977, l'Université de Toliara (anciennement Université de Tuléar) est l'unique université publique de la région Atsimo-Andrefana. Elle compte plusieurs facultés couvrant les Sciences, les Lettres, le Droit, les Sciences Économiques et la Médecine. Elle joue un rôle central dans le développement intellectuel et socio-économique du grand Sud malgache.",
    image: '/universite_tulear.png',
    heroImage: '/universite_tulear.png',
    color: '#7b2d8b',
    gradient: 'from-purple-800 to-violet-600',
    stats: [
      { label: 'Étudiants inscrits', value: '18 000+' },
      { label: 'Facultés', value: '6' },
      { label: 'Enseignants', value: '350+' },
      { label: 'Filières', value: '40+' },
    ],
    features: [
      'Faculté des Sciences',
      'Faculté des Lettres & Sciences Humaines',
      'Faculté de Médecine',
      'Faculté de Droit & Économie',
      'Bibliothèque universitaire',
      'Résidence étudiante',
    ],
    lat: -23.3543,
    lng: 43.7023,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.8!2d43.7023!3d-23.3543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIxJzE1LjUiUyA0M8KwNDInMDguMyJF!5e0!3m2!1sfr!2smg!4v1617000000003!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Universite_de_Toliara_campus.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/University_Tulear_building.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Université_Toliara_Madagascar.jpg',
    ],
  },
  {
    id: 'marche',
    name: 'Grand Marché',
    category: 'Commerce',
    emoji: 'FaShoppingCart',
    shortDesc: 'Cœur économique et culturel de Tuléar',
    description:
      "Le Grand Marché de Tuléar est le principal centre commercial de la ville. Il rassemble des centaines de commerçants proposant poissons frais, fruits, légumes, épices, tissus et artisanat local. C'est un lieu de vie intense qui reflète la diversité culturelle et la vitalité économique de la région. Le marché joue un rôle crucial dans l'approvisionnement alimentaire de toute la population de Tuléar.",
    image: '/marche_tulear.png',
    heroImage: '/marche_tulear.png',
    color: '#f77f00',
    gradient: 'from-orange-600 to-amber-400',
    stats: [
      { label: 'Commerçants', value: '1 200+' },
      { label: 'Visiteurs/jour', value: '8 000+' },
      { label: 'Surface', value: '3 ha' },
      { label: 'Ouverture', value: '24h/7j' },
    ],
    features: [
      'Section poissonnerie',
      'Fruits & légumes frais',
      'Artisanat malgache',
      'Tissus & vêtements',
      'Épices & condiments',
      'Restauration locale',
    ],
    lat: -23.3498,
    lng: 43.6701,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.6!2d43.6701!3d-23.3498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIwJzU5LjMiUyA0M8KwNDAnMTIuNCJF!5e0!3m2!1sfr!2smg!4v1617000000004!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Grand_marche_Tulear_Madagascar.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Market_Toliara_traders.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Marche_Tulear_vendors.jpg',
    ],
  },
  {
    id: 'plage',
    name: 'Lagon de Tuléar',
    category: 'Tourisme & Nature',
    emoji: 'FaUmbrella',
    shortDesc: 'Lagons turquoise et récifs coralliens d\'exception',
    description:
      "Le lagon de Tuléar est l'un des plus grands lagons du monde, protégé par une barrière corallienne remarquable. Ses eaux turquoise cristallines, ses plages de sable blanc et ses récifs coralliens foisonnant de vie marine en font une destination touristique de premier plan. Il abrite une biodiversité marine exceptionnelle, notamment des tortues marines, des dauphins et des centaines d'espèces de poissons tropicaux.",
    image: '/tulear_hero.png',
    heroImage: '/tulear_hero.png',
    color: '#0ead69',
    gradient: 'from-emerald-700 to-teal-400',
    stats: [
      { label: 'Surface du lagon', value: '1 600 km²' },
      { label: 'Longueur barrière', value: '90 km' },
      { label: 'Espèces marines', value: '400+' },
      { label: 'Profondeur max', value: '80 m' },
    ],
    features: [
      'Plongée sous-marine',
      'Snorkeling en récifs',
      'Surf et kitesurf',
      'Observation de tortues',
      'Croisières en boutre',
      'Pêche sportive',
    ],
    lat: -23.5,
    lng: 43.68,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60481.0!2d43.68!3d-23.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMwJzAwLjAiUyA0M8KwNDAnNDguMCJF!5e0!3m2!1sfr!2smg!4v1617000000005!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Lagon_Tulear_beach.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Tulear_lagoon_turquoise_waters.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Toliara_coral_reef_snorkeling.jpg',
    ],
  },
  {
    id: 'mairie',
    name: 'Mairie de Tuléar',
    category: 'Administration',
    emoji: 'FaBuilding',
    shortDesc: 'Centre administratif et siège du gouvernement local',
    description:
      "La Mairie de Tuléar (Commune Urbaine de Toliara) est le siège de l'administration municipale. Elle coordonne les services publics, l'état civil, l'urbanisme et le développement local. Bâtie à l'époque coloniale, elle témoigne de l'histoire architecturale de la ville et reste le symbole du pouvoir municipal.",
    image: '/tulear_hero.png',
    heroImage: '/tulear_hero.png',
    color: '#e63946',
    gradient: 'from-red-700 to-rose-500',
    stats: [
      { label: 'Superficie commune', value: '22 384 km²' },
      { label: 'Arrondissements', value: '5' },
      { label: 'Quartiers', value: '40+' },
      { label: 'Budget annuel', value: '15 Mds Ar' },
    ],
    features: [
      'État civil & registres',
      'Service urbanisme',
      'Direction financière',
      'Conseil municipal',
      'Service technique',
      'Cabinet du Maire',
    ],
    lat: -23.3487,
    lng: 43.6693,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.7!2d43.6693!3d-23.3487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIwJzU1LjMiUyA0M8KwNDAnMDkuNSJF!5e0!3m2!1sfr!2smg!4v1617000000006!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Mairie_Tulear_Toliara_facade.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Town_Hall_Tulear_Madagascar.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Mairie_architecture_coloniale_Toliara.jpg',
    ],
  },
  {
    id: 'stade',
    name: 'Stade Municipal',
    category: 'Sport & Culture',
    emoji: 'FaFutbol',
    shortDesc: 'Arène sportive et culturelle au cœur de la ville',
    description:
      "Le Stade Municipal de Tuléar est la principale infrastructure sportive de la ville. Il accueille les matchs de football de l'équipe locale ASCUT, les compétitions régionales et les grands événements culturels. Sa pelouse et ses tribunes en font un lieu de rassemblement populaire pour toute la communauté.",
    image: '/tulear_hero.png',
    heroImage: '/tulear_hero.png',
    color: '#2d6a4f',
    gradient: 'from-green-800 to-lime-600',
    stats: [
      { label: 'Capacité d\'accueil', value: '15 000' },
      { label: 'Surface terrain', value: '105 × 68 m' },
      { label: 'Tribunes', value: '4 côtés' },
      { label: 'Éclairage', value: 'Oui (nocturne)' },
    ],
    features: [
      'Pelouse naturelle entretenue',
      'Tribunes couvertes',
      'Vestiaires équipés',
      'Piste d\'athlétisme',
      'Salle de musculation',
      'Cafétéria & buvettes',
    ],
    lat: -23.352,
    lng: 43.673,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3779.9!2d43.673!3d-23.352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIxJzA3LjIiUyA0M8KwNDAnMjIuOCJF!5e0!3m2!1sfr!2smg!4v1617000000007!5m2!1sfr!2smg',
    gallery: [
      'https://commons.wikimedia.org/wiki/Special:FilePath/Stade_Municipal_Tulear_football.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Stadium_Toliara_ASCUT_matches.jpg',
      'https://commons.wikimedia.org/wiki/Special:FilePath/Stade_Tulear_tribunes.jpg',
    ],
  },
]

export const cityStats = [
  { label: 'Population', value: '325 000', icon: 'FaUsers', desc: 'hab. (estimé 2024)' },
  { label: 'Superficie', value: '22 384', icon: 'FaRuler', desc: 'km² (commune)' },
  { label: 'Climat', value: 'Semi-aride', icon: 'FaSun', desc: 'chaud & ensoleillé' },
  { label: 'Région', value: 'Atsimo-Andrefana', icon: 'FaMapPin', desc: 'Grand Sud' },
  { label: 'Altitude', value: '8 m', icon: 'FaMountain', desc: 'au-dessus de la mer' },
  { label: 'Fondée', value: '1895', icon: 'FaCalendar', desc: 'époque coloniale' },
]
