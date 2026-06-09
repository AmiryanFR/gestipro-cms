export const initialMenuItems = [
  { id: 'home', label: 'Accueil', type: 'home' },
  { id: 'clients', label: 'Journal des Modèles', type: 'clients' },
  { id: 'about', label: 'L\'Atelier', type: 'custom' }
];

export const initialCustomPages = {
  about: {
    title: 'L\'Atelier Provence Fonderie',
    content: `<p>Bienvenue dans le carnet technique et l'archive visuelle de l'atelier <strong>Provence Fonderie</strong>.</p>
<p>Cet espace est conçu pour répertorier l'historique des modèles de bijoux déjà fabriqués et coulés dans notre atelier.</p>
<p>Il sert de référence technique pour archiver les designs, les détails esthétiques et les instructions de montage afin de pouvoir reproduire chaque modèle à l'identique pour de futures demandes.</p>`
  }
};

export const initialClients = [
  {
    id: 'c1',
    name: 'Boutique Élégance',
    sector: 'Haute Couture & Joaillerie',
    iconColor: 'from-amber-500 to-yellow-400',
    orders: [
      {
        id: 'm1_1',
        title: 'Collier "Goutte de Rosée"',
        date: '2026-03-12',
        description: 'Collier en or jaune 18k poli miroir. Le pendentif en forme de larme abrite un diamant taille poire serti par 3 griffes. La chaîne est une maille forçat fine.\n\nInstructions de fabrication :\n1. Soudure laser recommandée pour la bélière afin d\'éviter d\'altérer la chaîne.\n2. Nettoyage final aux ultrasons suivi d\'un polissage léger à la peau de chamois.\n3. Vérifier la tension du fermoir mousqueton avant livraison.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
            caption: 'Détail du pendentif et du sertissage des griffes'
          },
          {
            url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
            caption: 'Présentation globale sur buste'
          }
        ]
      },
      {
        id: 'm1_2',
        title: 'Boucles d\'Oreilles "Nacre Céleste"',
        date: '2026-05-05',
        description: 'Pendantes d\'oreilles en Argent 925 avec puces ciselées en forme de croissant de lune. La nacre blanche naturelle est taillée en cabochon rond poli double face.\n\nInstructions de fabrication :\n1. Veiller à ce que l\'épaisseur de l\'argent entoure parfaitement la nacre sans jeu.\n2. Polir le dos de la lune pour obtenir un effet miroir brillant.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1200&q=80',
            caption: 'Vue de face de la nacre irisée'
          }
        ]
      }
    ]
  },
  {
    id: 'c2',
    name: 'Atelier Bohème',
    sector: 'Créations Artisanales',
    iconColor: 'from-emerald-500 to-teal-400',
    orders: [
      {
        id: 'm2_1',
        title: 'Bracelet "Turquoise Sauvage"',
        date: '2026-04-20',
        description: 'Bracelet manchette rigide en Argent sterling 925 martelé à la main. Sertissage clos pour le cabochon de turquoise d\'Arizona.\n\nInstructions de fabrication :\n1. Recuire l\'argent avant le martelage pour éviter les micro-fissures.\n2. Utiliser un brunissoir doux pour rabattre le serti clos autour de la pierre afin de ne pas rayer la turquoise.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80',
            caption: 'Bracelet fini mettant en valeur la turquoise'
          },
          {
            url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80',
            caption: 'Gros plan sur le martelage manuel de la structure'
          }
        ]
      }
    ]
  }
];
