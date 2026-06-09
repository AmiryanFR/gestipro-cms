export const initialMenuItems = [
  { id: 'home', label: 'Accueil', type: 'home' },
  { id: 'clients', label: 'Journal des Modèles', type: 'clients' },
  { id: 'about', label: 'Mon Atelier', type: 'custom' }
];

export const initialCustomPages = {
  about: {
    title: 'Mon Atelier de Bijouterie',
    content: `<p>Bienvenue dans le carnet technique et journal de fabrication de mon atelier de bijouterie.</p>
<p>Cet espace me sert de référence visuelle et technique pour archiver l'ensemble des pièces uniques et modèles réalisés pour mes différents clients et boutiques partenaires.</p>
<p>Pour chaque création, j'y conserve :</p>
<ul>
  <li>Les photographies sous différents angles pour reproduire fidèlement le modèle.</li>
  <li>La liste précise des métaux et pierres utilisés (or, argent, turquoise, diamant, etc.).</li>
  <li>Les dimensions, tailles et temps de fabrication requis.</li>
  <li>Les consignes et astuces techniques de montage pour simplifier les futures commandes similaires.</li>
</ul>`
  }
};

export const initialClients = [
  {
    id: 'c1',
    name: 'Boutique Élégance',
    sector: 'Bijouterie Fine & Haute Couture',
    iconColor: 'from-amber-500 to-yellow-400',
    orders: [
      {
        id: 'm1_1',
        title: 'Collier "Goutte de Rosée"',
        date: '2026-03-12',
        status: 'Terminé',
        budget: 'Or jaune 18k, Diamant poire 0.5ct',
        manager: '5 heures',
        address: '42 cm (Pendentif : 12 mm)',
        description: 'Collier en or jaune poli miroir. Le pendentif en forme de larme abrite un diamant taille poire serti par 3 griffes. La chaîne est une maille forçat fine.\n\nNotes de montage :\n1. Soudure laser recommandée pour la bélière afin d\'éviter d\'altérer la chaîne.\n2. Nettoyage final aux ultrasons suivi d\'un polissage léger à la peau de chamois.\n3. Vérifier la tension du fermoir mousqueton avant livraison.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
            caption: 'Détail du pendentif et du sertissage des griffes'
          },
          {
            url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
            caption: 'Présentation globale sur buste en lin'
          }
        ]
      },
      {
        id: 'm1_2',
        title: 'Boucles d\'Oreilles "Nacre Céleste"',
        date: '2026-05-05',
        status: 'Terminé',
        budget: 'Argent 925, Nacre blanche naturelle',
        manager: '3.5 heures',
        address: 'Hauteur : 35 mm (Nacre : 15 mm)',
        description: 'Pendantes d\'oreilles avec puces ciselées en forme de croissant de lune. La nacre est taillée en cabochon rond poli double face.\n\nNotes de montage :\n1. Veiller à ce que l\'épaisseur de l\'argent entoure parfaitement la nacre sans jeu.\n2. Polir le dos de la lune pour obtenir un effet miroir brillant.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1200&q=80',
            caption: 'Vue de face montrant l\'éclat irisé de la nacre'
          }
        ]
      }
    ]
  },
  {
    id: 'c2',
    name: 'Atelier Bohème',
    sector: 'Créations Artisanales & Ethniques',
    iconColor: 'from-emerald-500 to-teal-400',
    orders: [
      {
        id: 'm2_1',
        title: 'Bracelet "Turquoise Sauvage"',
        date: '2026-04-20',
        status: 'Terminé',
        budget: 'Argent sterling 925, Turquoise d\'Arizona',
        manager: '2.5 heures',
        address: '18 cm (Ajustable)',
        description: 'Bracelet manchette rigide martelé à la main. Sertissage clos pour le cabochon de turquoise d\'Arizona.\n\nNotes de montage :\n1. Recuire l\'argent avant le martelage pour éviter les micro-fissures.\n2. Utiliser un brunissoir doux pour rabattre le serti clos autour de la pierre afin de ne pas rayer la turquoise.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80',
            caption: 'Bracelet fini mettant en valeur les veines de la turquoise'
          },
          {
            url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1200&q=80',
            caption: 'Gros plan sur le martelage manuel de la structure en argent'
          }
        ]
      }
    ]
  },
  {
    id: 'c3',
    name: 'Galerie Lune',
    sector: 'Pièces Uniques & Conceptuelles',
    iconColor: 'from-violet-500 to-purple-400',
    orders: [
      {
        id: 'm3_1',
        title: 'Bague "Cratère de Lune"',
        date: '2026-06-01',
        status: 'En cours',
        budget: 'Or blanc 18k, Obsidienne dorée',
        manager: '6 heures',
        address: 'Taille : 54 (US 7)',
        description: 'Bague massive à texture organique rappelant le sol lunaire. L\'obsidienne centrale est taillée en pain de sucre.\n\nNotes de montage :\n1. Texture obtenue par réticulation de surface de l\'argent/or blanc.\n2. Ajuster le serti griffes épaisses sur la pierre très fragile aux chocs.',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80',
            caption: 'Bague terminée montrant la texture lunaire et les griffes'
          }
        ]
      }
    ]
  }
];
