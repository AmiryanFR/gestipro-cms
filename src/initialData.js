export const initialMenuItems = [
  { id: 'home', label: 'Accueil', type: 'home' },
  { id: 'clients', label: 'Clients & Commandes', type: 'clients' },
  { id: 'about', label: 'À Propos', type: 'custom' },
  { id: 'services', label: 'Nos Services', type: 'custom' }
];

export const initialCustomPages = {
  about: {
    title: 'À Propos de GestiPro',
    content: `<p>Bienvenue sur <strong>GestiPro</strong>, votre plateforme centralisée de suivi de projets et de gestion de la relation client.</p>
<p>Nous fournissons des outils haut de gamme permettant aux entreprises de suivre en temps réel l'avancement de leurs commandes, de consulter les livrables, et de collaborer étroitement avec nos équipes techniques et artistiques.</p>
<p>Notre philosophie repose sur la transparence, l'excellence opérationnelle et une communication fluide. En Mode Édition, vous pouvez personnaliser l'intégralité de ce texte pour qu'il reflète l'identité de votre entreprise.</p>`
  },
  services: {
    title: 'Nos Services d\'Accompagnement',
    content: `<p>Chez GestiPro, nous offrons une large gamme de services adaptés aux besoins de transformation de nos clients :</p>
<ul>
  <li><strong>Conseil Stratégique & Cloud</strong> : Accompagnement dans l'architecture et la migration de vos infrastructures logicielles.</li>
  <li><strong>Éco-Construction & Design</strong> : Conception et réalisation de chantiers durables répondant aux dernières normes environnementales.</li>
  <li><strong>Aménagement & Design d'Intérieur</strong> : Création d'espaces commerciaux uniques qui renforcent l'expérience client.</li>
</ul>
<p>N'hésitez pas à nous contacter pour en savoir plus ou pour démarrer un nouveau projet ensemble.</p>`
  }
};

export const initialClients = [
  {
    id: 'c1',
    name: 'Nexus Technologies',
    sector: 'Solutions Cloud & Logiciels',
    iconColor: 'from-blue-500 to-cyan-400',
    orders: [
      {
        id: 'o1_1',
        title: 'Migration Infrastructure Cloud',
        date: '2026-04-12',
        status: 'Terminé',
        budget: '125 000 €',
        manager: 'Claire Dubois',
        address: '85 Rue de Courcelles, 75008 Paris',
        description: 'Migration complète de l\'infrastructure sur site de Nexus Technologies vers AWS (Amazon Web Services). Configuration avancée des clusters Kubernetes (EKS) pour assurer une haute disponibilité. Mise en place de pipelines CI/CD sécurisés via GitLab CI et implémentation de stratégies d\'infrastructure-as-code avec Terraform. Cette transition a permis de réduire les coûts d\'hébergement de 35% et d\'améliorer la vitesse de chargement des services clients.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
            caption: 'Serveurs physiques et architecture réseau haute densité'
          },
          {
            url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
            caption: 'Monitoring en temps réel des flux de données et tunnels sécurisés'
          }
        ]
      },
      {
        id: 'o1_2',
        title: 'Développement Application Mobile',
        date: '2026-06-02',
        status: 'En cours',
        budget: '78 000 €',
        manager: 'Thomas Morel',
        address: '12 Avenue de la République, 69002 Lyon',
        description: 'Création d\'une application mobile multiplateforme (iOS & Android) dédiée à la gestion interne des ventes et du catalogue de produits. Développée sous React Native avec un backend Node.js et une base de données PostgreSQL. L\'application inclut un mode hors-ligne pour les commerciaux de terrain, une synchronisation automatique et un système de notifications push interactives pour le suivi logistique.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
            caption: 'Conception des maquettes UX et dashboard de ventes'
          },
          {
            url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
            caption: 'Tests physiques multi-appareils de l\'application'
          }
        ]
      }
    ]
  },
  {
    id: 'c2',
    name: 'Novabuild Concept',
    sector: 'Éco-Construction & Architecture',
    iconColor: 'from-emerald-500 to-teal-400',
    orders: [
      {
        id: 'o2_1',
        title: 'Résidence Éco-Responsable "Les Glycines"',
        date: '2026-03-15',
        status: 'En cours',
        budget: '1 200 000 €',
        manager: 'Sarah Bernard',
        address: '4 Avenue des Pins, 33000 Bordeaux',
        description: 'Projet ambitieux de construction d\'un ensemble immobilier résidentiel à énergie positive (RE2020) comprenant 12 logements. L\'ouvrage repose sur une ossature bois locale, une isolation thermique biosourcée en fibre de paille de blé et des menuiseries double vitrage haute performance. La toiture est équipée de 180 m² de panneaux solaires photovoltaïques reliés à une batterie de stockage collective.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
            caption: 'Modélisation 3D de la façade extérieure en bois et bardage zinc'
          },
          {
            url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
            caption: 'Suivi du chantier : pose de l\'ossature bois et structures'
          },
          {
            url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
            caption: 'Installation des modules photovoltaïques en toiture'
          }
        ]
      }
    ]
  },
  {
    id: 'c3',
    name: 'Gastronomie & Terroir',
    sector: 'Restauration & Hôtellerie',
    iconColor: 'from-amber-500 to-orange-400',
    orders: [
      {
        id: 'o3_1',
        title: 'Aménagement Intérieur Restaurant Bistronomique',
        date: '2026-05-18',
        status: 'En attente',
        budget: '45 000 €',
        manager: 'Jean-Pierre Petit',
        address: '25 Place du Vieux Marché, 76000 Rouen',
        description: 'Rénovation esthétique et acoustique de la salle d\'accueil du restaurant bistronomique. Le projet prévoit le ponçage du parquet existant, la création d\'un comptoir de bar sur-mesure en chêne massif brossé, l\'intégration de banquettes en velours côtelé vert forêt et la pose de suspensions lumineuses en laiton doré. Une attention particulière est portée à l\'isolation phonique via des panneaux muraux en laine de bois habillés de tissu déco.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
            caption: 'Rendu 3D de l\'ambiance chaleureuse de la salle principale'
          },
          {
            url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1200&q=80',
            caption: 'Palette de matériaux retenue : chêne, terrazzo et laiton'
          }
        ]
      }
    ]
  }
];
