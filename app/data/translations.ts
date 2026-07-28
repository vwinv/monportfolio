export type Locale = 'fr' | 'en'

export const translations = {
  fr: {
    nav: {
      profile: 'À propos',
      experiences: 'Expérience',
      projects: 'Projets',
      skills: 'Stack',
      education: 'Formation',
      contact: 'Contact',
    },
    profile: {
      title: 'Développeuse Mobile Flutter | Développeuse Full Stack',
      headline: 'Je construis des apps mobiles & des APIs qui tiennent en production.',
      yearsLabel: "ans d'XP",
      description:
        "Développeuse senior avec {years} ans d'expérience dans la conception, le développement et la maintenance d'applications mobiles et métier. Spécialisée en Flutter, avec une solide expertise full stack, l'intégration d'API et les solutions de paiement.",
      viewCv: 'Télécharger le CV',
      contactCta: 'Discutons',
      available: 'Disponible pour de nouveaux projets',
      galleryTitle: 'Studio',
      scroll: 'Scroll',
      roles: ['Flutter', 'Full Stack', 'API & Paiements'],
    },
    experiences: {
      title: 'Expériences professionnelles',
      projectLabel: 'Projet',
      items: [
        {
          role: 'Développeuse Freelance',
          company: 'Freelance',
          period: null,
          project: null,
          tasks: [
            'Développement autonome d’applications mobiles Flutter pour divers clients',
            'Analyse des besoins, conception technique, développement et tests',
            'Création et intégration d’API backend',
            'Intégration de solutions de paiement (PayDunya, PayTech) et services externes',
            'Suivi de bout en bout : livraison, corrections et évolutions',
          ],
        },
        {
          role: 'Développeuse Flutter',
          company: 'Intech Group',
          period: '2024 — 2025',
          project: null,
          tasks: [
            "Participation au développement d'applications mobiles au sein d'une équipe de 6 développeurs et 1 designer",
            "Collaboration dans un environnement professionnel avec organisation d'équipe",
            'Développement et amélioration de fonctionnalités mobiles',
            "Participation aux différentes étapes d'exécution des projets",
          ],
        },
        {
          role: 'Développeuse Flutter',
          company: 'WBCC Group',
          period: '2022 — 2024',
          project: 'Cabinet Bruno — Application de gestion de syndic',
          tasks: [
            "Développement d'une application métier dédiée à la gestion de syndic",
            "Travail en équipe sur le développement et l'évolution de l'application",
            'Collaboration avec différents profils techniques',
            'Appui à une seconde équipe sur un autre projet',
            "Intégration des services nécessaires au fonctionnement de l'application",
          ],
        },
        {
          role: 'IT Manager',
          company: 'MORY SD',
          period: '2020 — 2022',
          project: null,
          tasks: [
            'Conception et développement de sites internet',
            "Conception et développement d'applications mobiles",
            'Déploiement d’applications mobile et web',
            'Administration de bases de données',
          ],
        },
        {
          role: 'Assistante Cybersécurité',
          company: 'CCDOC',
          period: '2020',
          project: null,
          tasks: [
            'Acquisition des bases de cybersécurité et notions de pentesting',
          ],
        },
      ],
    },
    projects: {
      title: 'Projets sélectionnés',
      intro:
        'Applications Flutter livrées de bout en bout — du besoin métier au paiement intégré.',
      features: 'Features',
      view: 'Voir',
      items: [
        {
          id: 1,
          title: 'Application Mobile : AGSIL',
          description:
            'Application de mise en avant des événements sénégalais et lieux culturels, touristiques, etc.',
          features: [
            'Catalogue des événements sur Dakar',
            "Informations sur l'événement",
            "Localisation de l'événement sur Maps",
            'Chatbot pour affiner la recherche',
            "Appel depuis l'application",
            "Interface d'administration complète",
            'Notifications planifiées',
            'Intégration Google Analytics',
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 2,
          title: 'Application Mobile : Taar',
          description: 'Concept Store pour exposition et vente de produits Made In Senegal',
          features: [
            'Catalogue de produits',
            'Informations sur le produit et le designer',
            "Panier d'achat",
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 3,
          title: 'Application Mobile : Cabinet Bruno',
          description: 'Plateforme de gestion syndicale (projet WBCC Group)',
          features: [
            'Gestion des biens de la société',
            'Planification de réunions',
            'Tenue de réunions en temps réel',
            'Gestion du calendrier',
            'Prise de rendez-vous',
            'Étude terrain avec questionnaires',
            'Traitement des réponses et tableaux de bord',
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 4,
          title: 'Application Web : Cabinet Bruno',
          description: 'Plateforme de gestion syndicale — version web',
          features: [
            'Gestion des biens de la société',
            'Planification de réunions',
            'Tenue de réunions en temps réel',
            'Gestion du calendrier',
            'Prise de rendez-vous',
            'Étude terrain avec questionnaires',
            'Traitement des réponses et tableaux de bord',
          ],
          technologies: ['JavaScript', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 5,
          title: 'Application Mobile : Njeg Yii',
          description:
            "Présentation des produits et des prix officiels fixés par l'État du Sénégal",
          features: [
            'Catalogue de produits',
            'Informations sur le produit',
            'Date de mise à jour',
            "Plateforme d'administration",
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 6,
          title: 'Application Mobile / Front End : Kondane',
          description: "Plateforme de gestion de l'épargne et marketplace",
          features: [
            'Créer une épargne bloquée',
            "Déposer de l'argent via Mobile Money",
            "Retirer de l'argent via Mobile Money",
            'Catalogue de produits',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 7,
          title: 'Application Mobile / Front End : Lebfay',
          description: 'Wallet, marketplace et service de courses',
          features: [
            "Gestion Wallet : dépôt et retrait d'argent",
            'Catalogue produits de la marketplace',
            'Commander une course',
            'Intégration Maps',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 8,
          title: 'Application Web : Site Vitrine',
          description: "Présentation de l'activité d'une entreprise",
          features: [
            "Informations et contact de l'entreprise",
            'Catalogue de réalisations',
          ],
          technologies: ['PHP', 'MySQL', 'Git'],
        },
        {
          id: 9,
          title: 'Yohride — Réservation de véhicules',
          description:
            'Application mobile pour un concessionnaire disposant d’une flotte de véhicules. Elle permet de consulter les véhicules disponibles, de réserver une voiture pour une course, et de faciliter la mise en relation entre clients et service de transport.',
          features: [
            'Consultation des véhicules disponibles',
            'Réservation de voiture pour une course',
            'Gestion des réservations',
            'Mise en relation clients / service de transport',
            'Mode clair / mode sombre',
            'Intégration Google Auth',
            'Notifications push',
            'Paiement intégré',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 10,
          title: 'Mille Services — Particuliers / Prestataires',
          description:
            'Application mobile de mise en relation entre particuliers et prestataires de services à proximité.',
          features: [
            'Création d’une demande de prestation avec description du besoin',
            'Recherche et affichage des prestataires dans la zone géographique',
            'Consultation du profil et sélection du professionnel',
            'Réception et traitement des demandes côté prestataire',
            'Suivi de l’intervention en temps réel',
            'Paiement depuis l’application après la prestation',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 11,
          title: 'Kiosque — Lecture numérique presse',
          description:
            'Application mobile dédiée à la consultation de journaux et magazines numériques.',
          features: [
            'Gestion des abonnements aux journaux et magazines',
            'Accès quotidien aux publications disponibles',
            'Lecture des contenus dans l’application',
            'Téléchargement et sauvegarde pour consultation hors ligne',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 12,
          title: 'DropOne — Cartes de visite électroniques',
          description:
            'Application mobile pour créer, partager et gérer des cartes de visite numériques.',
          features: [
            'Création et partage de cartes de visite électroniques',
            'Portefeuille numérique associé à la carte',
            'Gestion des informations professionnelles',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 13,
          title: 'Change — Conversion & transfert mobile money',
          description:
            'Rôle : Cheffe de projet / Supervision technique. Application de conversion et de transfert de fonds entre services de paiement mobile.',
          features: [
            'Conversion de fonds entre Wave et Orange Money',
            'Transferts entre services financiers mobiles',
            'Supervision du développement',
            'Suivi de l’avancement du projet',
          ],
          technologies: ['Gestion de projet', 'Flutter / Dart', 'Git'],
        },
      ],
    },
    skills: {
      title: 'Stack technique',
      qualitiesTitle: 'Soft skills',
      groups: [
        {
          category: 'Développement Mobile',
          items: [
            'Flutter / Dart',
            'Android & Multiplateforme',
            'Architecture & Clean Code',
            'Gestion UI / UX',
          ],
        },
        {
          category: 'Développement Backend',
          items: ['C#, PHP, Node.js', "Création et intégration d'API REST"],
        },
        {
          category: 'Technologies Web',
          items: ['JavaScript'],
        },
        {
          category: 'API & Services Externes',
          items: [
            "Conception et développement d'API",
            "Intégration d'API tierces",
            'Solutions de paiement (PayDunya, PayTech)',
            "Intégration d'autres services externes",
          ],
        },
        {
          category: 'Gestion de Projet',
          items: [
            'Diplôme en Management de Projet',
            'Méthodes agiles',
            'Analyse des besoins',
            'Suivi et évolution des fonctionnalités',
            'Travail en équipe pluridisciplinaire',
          ],
        },
      ],
      qualities: [
        'Autonomie',
        'Adaptabilité',
        "Esprit d'analyse",
        'Résolution de problèmes',
        'Travail en équipe',
        'Sens des responsabilités',
      ],
    },
    education: {
      title: 'Formations',
      languagesTitle: 'Langues',
      items: [
        {
          title: 'Master en management de projets et innovations numériques',
          school: 'SUPDECO — Dakar',
          period: '2020 — 2022',
          description: 'Management de projets et innovations numériques.',
        },
        {
          title: 'Licence en Génie logiciel, Réseaux et Systèmes',
          school: 'ISM (Institut Supérieur de Management) — Dakar',
          period: '2016 — 2019',
          description: 'Génie logiciel, réseaux et systèmes.',
        },
        {
          title: 'Licence en Sciences, Technologies & Santé — mention Informatique',
          school: 'ISM (Institut Supérieur de Management) — Dakar',
          period: null,
          description: 'Sciences, technologies et santé, mention informatique.',
        },
      ],
      languages: [
        { name: 'Français', level: 'Courant', score: 5 },
        {
          name: 'Anglais',
          level: 'Intermédiaire — compréhension technique (écrit & oral)',
          score: 3,
        },
      ],
    },
    contact: {
      title: 'Prenons contact',
      text: 'Basée à Dakar. Un projet mobile, une API, une intégration paiement ? Écrivons-nous.',
      location: 'Dakar, Sénégal',
      emailLabel: 'Email',
      socialLabel: 'Social',
    },
    footer: {
      slogan: 'Ship clean code. Care about craft.',
      rights: 'Tous droits réservés.',
    },
  },
  en: {
    nav: {
      profile: 'About',
      experiences: 'Experience',
      projects: 'Projects',
      skills: 'Stack',
      education: 'Education',
      contact: 'Contact',
    },
    profile: {
      title: 'Flutter Mobile Developer | Full Stack Developer',
      headline: 'I build mobile apps & APIs that hold up in production.',
      yearsLabel: 'yrs XP',
      description:
        'Senior developer with {years} years of experience designing, building, and maintaining mobile and business applications. Specialized in Flutter, with strong full-stack expertise, API integration, and payment solutions.',
      viewCv: 'Download CV',
      contactCta: "Let's talk",
      available: 'Open to new projects',
      galleryTitle: 'Studio',
      scroll: 'Scroll',
      roles: ['Flutter', 'Full Stack', 'API & Payments'],
    },
    experiences: {
      title: 'Professional experience',
      projectLabel: 'Project',
      items: [
        {
          role: 'Freelance Developer',
          company: 'Freelance',
          period: null,
          project: null,
          tasks: [
            'End-to-end Flutter mobile apps for various clients',
            'Requirements analysis, technical design, development, and testing',
            'Backend API design and integration',
            'Payment solutions (PayDunya, PayTech) and third-party services',
            'Full delivery cycle: shipping, bug fixes, and product evolution',
          ],
        },
        {
          role: 'Flutter Developer',
          company: 'Intech Group',
          period: '2024 — 2025',
          project: null,
          tasks: [
            'Contributed to mobile app development in a team of 6 developers and 1 designer',
            'Collaborated in a structured professional team environment',
            'Developed and improved mobile features',
            'Took part in the different stages of project delivery',
          ],
        },
        {
          role: 'Flutter Developer',
          company: 'WBCC Group',
          period: '2022 — 2024',
          project: 'Cabinet Bruno — Property syndicate management app',
          tasks: [
            'Built a dedicated business application for syndicate management',
            'Collaborated with the team on development and product evolution',
            'Worked with various technical profiles',
            'Supported a second team on another project',
            'Integrated the services required for the application to run',
          ],
        },
        {
          role: 'IT Manager',
          company: 'MORY SD',
          period: '2020 — 2022',
          project: null,
          tasks: [
            'Website design and development',
            'Mobile application design and development',
            'Mobile and web application deployment',
            'Database administration',
          ],
        },
        {
          role: 'Cybersecurity Assistant',
          company: 'CCDOC',
          period: '2020',
          project: null,
          tasks: [
            'Built foundational cybersecurity skills and pentesting concepts',
          ],
        },
      ],
    },
    projects: {
      title: 'Selected projects',
      intro:
        'Flutter apps shipped end-to-end — from business needs to integrated payments.',
      features: 'Features',
      view: 'View',
      items: [
        {
          id: 1,
          title: 'Mobile App: AGSIL',
          description:
            'App showcasing Senegalese events and cultural, tourist, and related places.',
          features: [
            'Event catalogue for Dakar',
            'Event details',
            'Event location on Maps',
            'Chatbot to refine search',
            'Call from the app',
            'Full admin interface',
            'Scheduled notifications',
            'Google Analytics integration',
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 2,
          title: 'Mobile App: Taar',
          description: 'Concept store for showcasing and selling Made In Senegal products',
          features: [
            'Product catalogue',
            'Product and designer information',
            'Shopping cart',
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 3,
          title: 'Mobile App: Cabinet Bruno',
          description: 'Syndicate management platform (WBCC Group project)',
          features: [
            'Company asset management',
            'Meeting planning',
            'Real-time meetings',
            'Calendar management',
            'Appointment booking',
            'Field studies with questionnaires',
            'Response processing and dashboards',
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 4,
          title: 'Web App: Cabinet Bruno',
          description: 'Syndicate management platform — web version',
          features: [
            'Company asset management',
            'Meeting planning',
            'Real-time meetings',
            'Calendar management',
            'Appointment booking',
            'Field studies with questionnaires',
            'Response processing and dashboards',
          ],
          technologies: ['JavaScript', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 5,
          title: 'Mobile App: Njeg Yii',
          description: 'Official product prices set by the State of Senegal',
          features: [
            'Product catalogue',
            'Product information',
            'Last update date',
            'Admin platform',
          ],
          technologies: ['Flutter / Dart', 'PHP', 'MySQL', 'Git'],
        },
        {
          id: 6,
          title: 'Mobile App / Front End: Kondane',
          description: 'Savings management platform and marketplace',
          features: [
            'Create locked savings',
            'Deposit money via Mobile Money',
            'Withdraw money via Mobile Money',
            'Product catalogue',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 7,
          title: 'Mobile App / Front End: Lebfay',
          description: 'Wallet, marketplace, and ride service',
          features: [
            'Wallet management: deposits and withdrawals',
            'Marketplace product catalogue',
            'Book a ride',
            'Maps integration',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 8,
          title: 'Web App: Showcase Website',
          description: 'Company activity showcase website',
          features: [
            'Company information and contact',
            'Projects catalogue',
          ],
          technologies: ['PHP', 'MySQL', 'Git'],
        },
        {
          id: 9,
          title: 'Yohride — Vehicle booking',
          description:
            'Mobile app for a dealership with a vehicle fleet. Users can browse available vehicles, book a car for a trip, and connect with the transport service.',
          features: [
            'Browse available vehicles',
            'Book a car for a trip',
            'Reservation management',
            'Client / transport service matching',
            'Light / dark mode',
            'Google Auth integration',
            'Push notifications',
            'Integrated payment',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 10,
          title: 'Mille Services — Clients / Providers',
          description:
            'Mobile app connecting individuals with nearby service providers.',
          features: [
            'Create a service request with a needs description',
            'Search and display providers in the client’s area',
            'View provider profiles and select a professional',
            'Receive and handle requests on the provider side',
            'Real-time intervention tracking',
            'In-app payment after the service is completed',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 11,
          title: 'Kiosque — Digital press reading',
          description:
            'Mobile app for reading digital newspapers and magazines.',
          features: [
            'Newspaper and magazine subscription management',
            'Daily access to available publications',
            'In-app content reading',
            'Download and save issues for offline reading',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 12,
          title: 'DropOne — Digital business cards',
          description:
            'Mobile app to create, share, and manage digital business cards.',
          features: [
            'Create and share electronic business cards',
            'Digital wallet linked to the card',
            'Manage professional information in-app',
          ],
          technologies: ['Flutter / Dart', 'Git'],
        },
        {
          id: 13,
          title: 'Change — Mobile money conversion & transfer',
          description:
            'Role: Project lead / Technical supervision. App for converting and transferring funds between mobile payment services.',
          features: [
            'Fund conversion between Wave and Orange Money',
            'Transfers across mobile financial services',
            'Development supervision',
            'Project progress tracking',
          ],
          technologies: ['Project management', 'Flutter / Dart', 'Git'],
        },
      ],
    },
    skills: {
      title: 'Tech stack',
      qualitiesTitle: 'Soft skills',
      groups: [
        {
          category: 'Mobile Development',
          items: [
            'Flutter / Dart',
            'Android & Cross-platform',
            'Architecture & Clean Code',
            'UI / UX management',
          ],
        },
        {
          category: 'Backend Development',
          items: ['C#, PHP, Node.js', 'REST API design and integration'],
        },
        {
          category: 'Web Technologies',
          items: ['JavaScript'],
        },
        {
          category: 'APIs & External Services',
          items: [
            'API design and development',
            'Third-party API integration',
            'Payment solutions (PayDunya, PayTech)',
            'Other external service integrations',
          ],
        },
        {
          category: 'Project Management',
          items: [
            'Project Management diploma',
            'Agile methodologies',
            'Requirements analysis',
            'Feature tracking and evolution',
            'Cross-functional teamwork',
          ],
        },
      ],
      qualities: [
        'Autonomy',
        'Adaptability',
        'Analytical mindset',
        'Problem solving',
        'Teamwork',
        'Sense of responsibility',
      ],
    },
    education: {
      title: 'Education',
      languagesTitle: 'Languages',
      items: [
        {
          title: 'Master’s in Project Management & Digital Innovation',
          school: 'SUPDECO — Dakar',
          period: '2020 — 2022',
          description: 'Project management and digital innovation.',
        },
        {
          title: 'Bachelor’s in Software Engineering, Networks & Systems',
          school: 'ISM (Institut Supérieur de Management) — Dakar',
          period: '2016 — 2019',
          description: 'Software engineering, networks, and systems.',
        },
        {
          title: 'Bachelor’s in Science, Technology & Health — Computer Science',
          school: 'ISM (Institut Supérieur de Management) — Dakar',
          period: null,
          description: 'Science, technology and health, computer science track.',
        },
      ],
      languages: [
        { name: 'French', level: 'Fluent', score: 5 },
        {
          name: 'English',
          level: 'Intermediate — technical comprehension (written & oral)',
          score: 3,
        },
      ],
    },
    contact: {
      title: "Let's connect",
      text: 'Based in Dakar. Mobile app, API, payment integration? Drop a line.',
      location: 'Dakar, Senegal',
      emailLabel: 'Email',
      socialLabel: 'Social',
    },
    footer: {
      slogan: 'Ship clean code. Care about craft.',
      rights: 'All rights reserved.',
    },
  },
} as const

export const skills = [
  'Flutter',
  'Dart',
  'C#',
  'PHP',
  'Node.js',
  'JavaScript',
  'REST API',
  'PayDunya / PayTech',
  'MySQL',
  'SQL Server',
]
