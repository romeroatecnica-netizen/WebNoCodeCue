import type {TranslationDictionary} from './types';

export const fr: TranslationDictionary = {
  meta: {
    title: 'WebNoCodeCue — Cours de Création de Sites Web, Niches et Monétisation No-Code',
    description:
      'Apprenez comment créer un site web gratuit ou pas cher sans coder, référencer un nouveau site sur Google en 2026 (SEO), faire approuver Google AdSense, gagner avec Amazon Partenaires et configurer Search Console.',
    courseName: 'WebNoCodeCue — Cours de Création de Sites Web, Niches et Monétisation sans Code',
    howToName: 'Comment créer, référencer et monétiser un site web sans coder étape par étape',
  },
  nav: {
    lessons: 'Leçons',
    calculator: 'Viabilité',
    ecosystem: 'Écosystème',
    guide: 'Guide SEO',
    exportAction: 'Imprimer le plan',
    languageLabel: 'Langue',
  },
  hero: {
    title: 'Comment créer, référencer et monétiser un site web sans coder en 2026',
    subtitle:
      'Cours pratique étape par étape, checklist de lancement dans votre navigateur et centre de ressources No-Code sur le SEO, Google AdSense sans faible valeur, Amazon Partenaires et Search Console.',
    progressLabel: 'Progression du plan',
    lessonsUnit: 'leçons',
    startCta: 'Commencer la leçon 1',
    shareWhatsappCta: 'Partager sur WhatsApp',
    copyLinkCta: 'Copier le lien exact',
    copiedFeedback: 'Lien copié',
  },
  svg: {
    title: 'Architecture WebNoCodeCue : du lancement à l’écosystème',
    subtitle: 'Parcours 100 % côté client pour valider un projet web avant d’engager des coûts fixes.',
    stage1Title: '1. Base technique No-Code',
    stage1Items: ['Site statique / No-Code', 'Domaine propre (DNS)', 'Google Search Console'],
    stage2Title: '2. Trafic et monétisation',
    stage2Items: ['SEO utile 2026', 'AdSense conforme', 'Affiliation Amazon'],
    stage3Title: '3. Contrôle et écosystème',
    stage3Items: ['Checklist localStorage', 'Écosystème bastelar.com', 'Lien WhatsApp (#w=...)'],
    activeIndicator: 'Leçon active',
  },
  workspace: {
    lessonListTitle: 'Parcours de 6 leçons pratiques',
    completedLabel: 'Terminée',
    pendingLabel: 'En cours',
    directAnswerLabel: 'Réponse directe',
    stepsLabel: 'Étapes pratiques (1 à 5)',
    mistakesLabel: 'Erreurs fréquentes à éviter',
    checklistTitle: 'Checklist d’exécution (sauvegardée localement)',
    checklistProgress: 'tâches terminées',
    youtubeSectionTitle: 'Recherche guidée et vidéo d’appui',
    youtubeSearchBtn: 'Chercher des tutoriels sur YouTube',
    youtubeEmbedLabel: 'Optionnel : collez un ID ou une URL YouTube valide',
    youtubePlaceholder: 'Ex. dQw4w9WgXcQ ou https://youtu.be/...',
    youtubeApplyBtn: 'Charger le lecteur',
    youtubeClearBtn: 'Retirer la vidéo',
    youtubeInvalidMsg: 'Saisissez un ID YouTube valide de 11 caractères ou une URL YouTube valide.',
    youtubeHint: 'Pour votre confidentialité, le lecteur officiel ne s’affiche que si vous saisissez manuellement un ID valide.',
    notesTitle: 'Notes personnelles pour cette leçon',
    notesPlaceholder: 'Notez votre idée de niche, nom de domaine, mots-clés ou tâches en attente...',
    prevLesson: 'Leçon précédente',
    nextLesson: 'Leçon suivante',
  },
  calculator: {
    title: 'Calculateur indicatif de viabilité et monétisation web',
    subtitle: 'Simulation éducative en temps réel comparant coûts mensuels et trafic estimé.',
    monthlyCostLabel: 'Coût mensuel (domaine / outils)',
    monthlyVisitsLabel: 'Visites mensuelles estimées',
    adsenseRpmLabel: 'RPM illustratif AdSense (€ / 1 000 visites)',
    affiliateCtrLabel: 'Conversion affiliation (% des visites)',
    affiliateAvgCommissionLabel: 'Commission moyenne par commande (€)',
    estimatedAdsenseLabel: 'AdSense indicatif',
    estimatedAffiliateLabel: 'Affiliation indicative',
    totalEstimatedRevenueLabel: 'Revenu brut illustratif',
    estimatedNetBalanceLabel: 'Solde mensuel estimé',
    breakEvenVisitsLabel: 'Trafic approx. pour couvrir les coûts',
    visitsUnit: 'visites/mois',
    currencySymbol: '€',
    disclaimer:
      'Modèle exclusivement éducatif et illustratif : les résultats réels dépendent de la niche, du pays, de l’intention de recherche et des politiques des plateformes. Aucune garantie de revenus.',
  },
  dataActions: {
    title: 'Portabilité et impression du plan',
    exportJson: 'Exporter JSON',
    importJson: 'Importer JSON',
    exportCsv: 'Exporter CSV',
    importCsv: 'Importer CSV',
    printPlan: 'Imprimer (@media print)',
    resetAll: 'Réinitialiser',
    importSuccess: 'Données restaurées avec succès.',
    importError: 'Le fichier n’est pas un export WebNoCodeCue valide.',
    resetConfirm: 'Effacer la checklist et les notes locales ? Cliquez à nouveau pour confirmer.',
    resetDone: 'Progression locale réinitialisée.',
  },
  ecosystem: {
    title: 'Écosystème associé bastelar.com',
    subtitle: 'Outils gratuits complémentaires dans le navigateur pour gérer calculs, finances et monétisation.',
    openModeLabel: 'Ouverture des liens :',
    newTabLabel: 'Nouvel onglet',
    sameTabLabel: 'Même onglet',
    visitLabel: 'Ouvrir l’outil',
    projects: [
      {
        id: 'sheetcue',
        name: 'SheetCue',
        url: 'https://sheetcue.bastelar.com/',
        description: 'Feuilles de calcul, modèles et utilitaires pratiques dans le navigateur.',
        category: 'Productivité',
      },
      {
        id: 'earnaicue',
        name: 'EarnAICue',
        url: 'https://earnaicue.bastelar.com/',
        description: 'Cours pratique sur les pistes de monétisation IA, tutoriels et viabilité.',
        category: 'Monétisation IA',
      },
      {
        id: 'capitalpath',
        name: 'CapitalPath',
        url: 'https://capitalpath.bastelar.com/',
        description: 'Planification de capital, épargne et croissance financière à long terme.',
        category: 'Planification',
      },
      {
        id: 'cashflowcue',
        name: 'CashFlowCue',
        url: 'https://cashflowcue.bastelar.com/',
        description: 'Suivi de trésorerie, revenus, dépenses mensuelles et liquidités.',
        category: 'Trésorerie',
      },
      {
        id: 'tradecue',
        name: 'TradeCue',
        url: 'https://tradecue.bastelar.com/',
        description: 'Analyse, journal et suivi structuré de vos opérations.',
        category: 'Suivi',
      },
      {
        id: 'calculaproporcion',
        name: 'CalculaProporcion',
        url: 'https://calculaproporcion.bastelar.com/',
        description: 'Calcul rapide de proportions, mises à l’échelle et équivalences.',
        category: 'Utilitaires',
      },
    ],
  },
  affiliate: {
    title: 'Équipement et livres recommandés pour votre espace de création web',
    disclosure:
      'Mention transparente : les liens ci-dessous sont des recherches contextuelles sur Amazon (tag=bastelar-21) marquées comme sponsorisées. En cas d’achat éligible, ce projet peut percevoir une petite commission sans surcoût pour vous.',
    categories: [
      {
        id: 'books',
        title: 'Livres sur le marketing digital, SEO et business en ligne',
        description: 'Ouvrages pratiques sur le copywriting, l’architecture web, le référencement naturel et l’entrepreneuriat.',
        searchQuery: 'livres marketing digital seo copywriting business en ligne',
        ctaLabel: 'Voir les livres sur Amazon',
      },
      {
        id: 'planning',
        title: 'Carnets de planification, tableaux d’idées et organisation',
        description: 'Support papier pour structurer vos arborescences, calendriers éditoriaux et silos thématiques.',
        searchQuery: 'carnet planification projet tableau blanc organisation bureau',
        ctaLabel: 'Voir l’organisation sur Amazon',
      },
      {
        id: 'audio-video',
        title: 'Micros et webcams pour créer des tutoriels et vidéos',
        description: 'Matériel USB fiable pour enregistrer des tutoriels clairs et des présentations écran.',
        searchQuery: 'microphone usb condensateur webcam full hd tutoriels',
        ctaLabel: 'Voir audio & vidéo sur Amazon',
      },
      {
        id: 'desk',
        title: 'Supports et accessoires de bureau pour le travail quotidien',
        description: 'Supports ergonomiques pour ordinateur portable, tapis de bureau et rangement de câbles.',
        searchQuery: 'support ordinateur portable ergonomique organiseur cables bureau',
        ctaLabel: 'Voir les accessoires sur Amazon',
      },
    ],
  },
  ads: {
    label: 'Emplacement publicitaire réservé (sans décalage de mise en page)',
    reservedText: 'Conteneur prêt pour Google AdSense avec hauteur minimale fixe (CLS = 0).',
  },
  editorial: {
    title: 'Guide éditorial SEO 2026 : résolution de problèmes et bonnes pratiques',
    intro:
      'Lancer un projet web durable sans coder exige une base technique propre, une réelle utilité pour le lecteur et de la régularité. Voici les réponses clés et solutions aux blocages courants.',
    articles: [
      {
        heading: 'Comment créer un site web gratuit ou pas cher de zéro sans coder ?',
        summary:
          'En 2026, séparez les coûts d’hébergement de l’apprentissage : associez des outils No-Code ou modèles statiques à un hébergement CDN gratuit comme Cloudflare Pages, puis ajoutez un domaine propre une fois l’idée validée.',
        subSections: [
          {
            heading: 'Éviter les coûts fixes et modèles lourds',
            body: 'Évitez de payer des serveurs coûteux avant vos 100 premières visites. Privilégiez des pages rapides, sans scripts superflus.',
          },
        ],
      },
      {
        heading: 'Comment référencer un nouveau site sur Google en 2026 (SEO de base) ?',
        summary:
          'Google valorise la réponse directe à l’intention de recherche, le maillage interne cohérent et une stabilité visuelle irréprochable sur mobile.',
        subSections: [
          {
            heading: 'Core Web Vitals, CLS nul et balisage sémantique',
            body: 'Utilisez un seul H1 clair, structurez avec H2/H3, réservez la hauteur des emplacements médias/annonces et ajoutez des données structurées JSON-LD.',
          },
        ],
      },
      {
        heading: 'Comment faire approuver Google AdSense rapidement sans rejet « contenu à faible valeur » ?',
        summary:
          'Le refus pour faible valeur survient lorsque le site ressemble à un modèle vide ou manque de pages légales et d’identité.',
        subSections: [
          {
            heading: 'Vérifications essentielles avant soumission',
            body: 'Publiez des guides originaux ou outils interactifs, ajoutez À propos, Confidentialité (clause AdSense/DoubleClick), Cookies, Mentions légales et Contact.',
          },
        ],
      },
      {
        heading: 'Comment gagner de l’argent avec l’affiliation Amazon étape par étape ?',
        summary:
          'L’affiliation fonctionne en guidant le lecteur vers le bon matériel ou livre grâce à des critères objectifs plutôt qu’en accumulant des liens.',
        subSections: [
          {
            heading: 'Transparence et attributs rel="sponsored nofollow noopener"',
            body: 'Affichez toujours une mention d’affiliation visible et ajoutez rel="sponsored nofollow noopener" sur chaque lien commercial sortant.',
          },
        ],
      },
      {
        heading: 'Comment connecter un nom de domaine et configurer Google Search Console ?',
        summary:
          'Un domaine personnalisé renforce la crédibilité et évite l’indexation dispersée sur des sous-domaines de prévisualisation.',
        subSections: [
          {
            heading: 'Enregistrements DNS, canonical unique et sitemap',
            body: 'Configurez CNAME/A en HTTPS strict, verrouillez une seule URL canonique (sans *.pages.dev) et soumettez sitemap.xml dans Search Console.',
          },
        ],
      },
    ],
    faqTitle: 'Questions fréquentes sur le lancement No-Code et la monétisation',
    faqs: [
      {
        question: 'Combien coûte réellement la création d’un site sans coder ?',
        answer:
          'Vous pouvez concevoir et publier gratuitement sur un sous-domaine. En production, la dépense principale se limite souvent au nom de domaine (~10–15 €/an) avec un hébergement statique gratuit.',
      },
      {
        question: 'Combien de temps faut-il pour indexer et positionner un site ?',
        answer:
          'L’indexation initiale prend quelques jours à deux semaines après l’envoi du sitemap. Obtenir des positions stables demande plusieurs mois de publications régulières.',
      },
      {
        question: 'Peut-on combiner Google AdSense et Amazon Partenaires ?',
        answer:
          'Oui, à condition de garder une mise en page aérée, un contenu utile majoritaire et des mentions d’affiliation transparentes.',
      },
      {
        question: 'Pourquoi bloquer l’indexation canonique des URLs *.pages.dev ?',
        answer:
          'Pour éviter le contenu dupliqué entre l’adresse de prévisualisation et votre domaine principal.',
      },
      {
        question: 'Où sont stockées mes checklists et notes ?',
        answer:
          'Uniquement dans le localStorage de votre navigateur, avec export/import JSON et CSV et partage par lien ou WhatsApp.',
      },
      {
        question: 'Ce cours garantit-il l’approbation AdSense ou des revenus ?',
        answer:
          'Non. C’est un guide éducatif ; les validations et résultats dépendent des plateformes tierces et de la qualité de votre projet.',
      },
    ],
    disclaimerTitle: 'Avertissement transparent',
    disclaimerBody:
      'Cours pratique, checklist de lancement et centre de ressources 100 % côté client sur la création web No-Code, le SEO, AdSense, l’affiliation et les domaines. Finalité exclusivement informative et éducative : aucune garantie d’approbation publicitaire, de classement ou de revenus. N’entrez ni mots de passe, ni clés API, ni données sensibles. Tout fonctionne localement dans votre navigateur sans backend ni appels API d’IA.',
  },
  legal: {
    footerCopyright: 'WebNoCodeCue · Écosystème éducatif bastelar.com · 100 % côté client dans votre navigateur',
    links: {
      about: 'À propos',
      privacy: 'Confidentialité & AdSense',
      cookies: 'Cookies',
      legal: 'Mentions légales',
      contact: 'Contact',
    },
    closeBtn: 'Fermer',
    docs: {
      about: {
        title: 'À propos de WebNoCodeCue',
        sections: [
          {
            heading: 'Mission éducative',
            body: 'WebNoCodeCue fait partie de l’écosystème d’outils gratuits bastelar.com pour aider les créateurs à lancer des sites légers sans coder et comprendre le SEO et la monétisation.',
          },
          {
            heading: 'Confidentialité par conception',
            body: 'L’application s’exécute intégralement dans votre navigateur sans serveur collectant vos notes.',
          },
        ],
      },
      privacy: {
        title: 'Politique de confidentialité et clause Google AdSense',
        sections: [
          {
            heading: 'Stockage local',
            body: 'Votre progression, vos notes et vos simulations restent dans localStorage sur votre appareil.',
          },
          {
            heading: 'Publicité tierce (Google AdSense / DoubleClick)',
            body: 'Ce site utilise Google AdSense (ca-pub-4319665628083464) avec votre consentement. Des fournisseurs tiers, dont Google, utilisent des cookies (notamment DoubleClick) pour diffuser des annonces selon vos visites précédentes. Vous pouvez désactiver la personnalisation via adssettings.google.com.',
          },
        ],
      },
      cookies: {
        title: 'Politique de cookies',
        sections: [
          {
            heading: 'Stockage technique essentiel',
            body: 'localStorage conserve votre langue, checklist, notes et choix de consentement.',
          },
          {
            heading: 'Cookies publicitaires',
            body: 'Si vous acceptez les cookies optionnels, Google AdSense peut utiliser des cookies conformément au RGPD.',
          },
        ],
      },
      legal: {
        title: 'Mentions légales et affiliation',
        sections: [
          {
            heading: 'Portée informative',
            body: 'WebNoCodeCue (https://webnocodecue.bastelar.com) est un guide éducatif gratuit sans conseil financier ou juridique.',
          },
          {
            heading: 'Affiliation Amazon',
            body: 'Les liens Amazon incluent tag=bastelar-21 et rel="sponsored nofollow noopener".',
          },
        ],
      },
      contact: {
        title: 'Contact et support',
        sections: [
          {
            heading: 'Contact éditorial',
            body: 'Pour toute suggestion ou signalement technique : contacto@bastelar.com.',
          },
          {
            heading: 'Sécurité',
            body: 'Ne saisissez jamais de mots de passe ou clés API.',
          },
        ],
      },
    },
  },
  consent: {
    message:
      'Nous utilisons le stockage local essentiel pour sauvegarder votre progression et, avec votre accord, des cookies Google AdSense.',
    acceptAll: 'Tout accepter',
    essentialOnly: 'Essentiels uniquement',
    privacyLinkLabel: 'Confidentialité',
  },
  print: {
    headerTitle: 'Plan de lancement et monétisation — WebNoCodeCue',
    generatedLabel: 'Généré depuis webnocodecue.bastelar.com',
    checklistSummaryTitle: 'Résumé des leçons et checklists',
    calculatorSummaryTitle: 'Estimation indicative de viabilité',
    notesSummaryTitle: 'Notes enregistrées par leçon',
  },
  lessons: [
    {
      id: 'lesson-1',
      number: '01',
      shortTitle: 'Créer un site No-Code',
      title: 'Comment créer un site web gratuit ou pas cher de zéro sans coder ?',
      directAnswer:
        'Associez des constructeurs No-Code légers ou modèles statiques à un hébergement CDN gratuit comme Cloudflare Pages, en ne payant que le domaine (~10–15 €/an) après validation.',
      steps: [
        'Définissez un objectif unique : outil utile, guide pas à pas ou répertoire thématique.',
        'Choisissez une architecture légère sans serveur coûteux : pages statiques ou No-Code rapide.',
        'Préparez les pages essentielles dès le début : accueil clair, guides et pages légales.',
        'Publiez d’abord sur un environnement gratuit pour tester la vitesse mobile.',
        'Achetez un domaine court uniquement lorsque le contenu principal est prêt.',
      ],
      mistakes: [
        'Payer un hébergement complexe avant d’avoir vos 100 premiers visiteurs.',
        'Ajouter des scripts lourds qui dégradent les performances mobiles.',
        'Laisser des pages vides « en construction ».',
      ],
      youtubeQuery: 'comment creer un site web gratuit sans coder cloudflare pages',
      youtubeQueryLabel: 'Tutoriels site gratuit No-Code',
      checklist: [
        {id: 'l1-c1', label: 'Définir l’objectif et le public cible en une phrase'},
        {id: 'l1-c2', label: 'Choisir un outil No-Code ou statique sans frais fixes élevés'},
        {id: 'l1-c3', label: 'Créer un accueil clair avec 4–5 liens de navigation'},
        {id: 'l1-c4', label: 'Vérifier la rapidité et la lisibilité sur mobile'},
      ],
    },
    {
      id: 'lesson-2',
      number: '02',
      shortTitle: 'SEO de base 2026',
      title: 'Comment référencer un nouveau site sur Google en 2026 (SEO de base) ?',
      directAnswer:
        'Ciblez des requêtes précises avec une réponse directe dès le haut de page, une structure H1/H2/H3 propre, un maillage interne logique, un CLS nul et du JSON-LD.',
      steps: [
        'Identifiez des questions concrètes recherchées étape par étape.',
        'Rédigez un <title> de 50–60 caractères et une méta-description claire.',
        'Répondez directement au début puis détaillez avec des sous-titres H2/H3.',
        'Reliez vos guides entre eux et ajoutez les données structurées Schema.org.',
        'Publiez régulièrement et améliorez les pages visibles dans Search Console.',
      ],
      mistakes: [
        'Publier des textes génériques sans valeur ajoutée ni exemples.',
        'Multiplier les balises H1 sur une même page.',
        'Abandonner après quelques jours faute de résultats instantanés.',
      ],
      youtubeQuery: 'referencement seo site web debutant google 2026',
      youtubeQueryLabel: 'Tutoriels SEO 2026',
      checklist: [
        {id: 'l2-c1', label: 'Choisir 5 requêtes principales à intention claire'},
        {id: 'l2-c2', label: 'Optimiser Title, Meta Description et H1 unique'},
        {id: 'l2-c3', label: 'Organiser le texte avec H2, H3 et FAQ'},
        {id: 'l2-c4', label: 'Vérifier CLS = 0 et aucun lien cassé'},
      ],
    },
    {
      id: 'lesson-3',
      number: '03',
      shortTitle: 'Approuver AdSense',
      title: 'Comment faire approuver Google AdSense rapidement et éviter le rejet « faible valeur » ?',
      directAnswer:
        'Publiez un contenu original complet, incluez les pages légales (confidentialité AdSense, cookies, mentions, contact), assurez une navigation fluide et réservez la hauteur des emplacements publicitaires.',
      steps: [
        'Remplissez chaque section avec des guides ou outils interactifs complets.',
        'Ajoutez en pied de page À propos, Confidentialité, Cookies, Mentions légales et Contact.',
        'Intégrez un bandeau de consentement RGPD.',
        'Définissez une hauteur minimale (min-height) sur les blocs pub pour éviter le CLS.',
        'Demandez l’examen AdSense une fois vos pages indexées dans Search Console.',
      ],
      mistakes: [
        'Soumettre un site avec seulement 2 pages courtes.',
        'Postuler avec un sous-domaine temporaire *.pages.dev.',
        'Surcharger le haut de page avec des bannières.',
      ],
      youtubeQuery: 'comment faire approuver google adsense contenu faible valeur',
      youtubeQueryLabel: 'Guides approbation AdSense',
      checklist: [
        {id: 'l3-c1', label: 'Publier un contenu original suffisant sur chaque page'},
        {id: 'l3-c2', label: 'Ajouter pages légales, clause AdSense et bandeau RGPD'},
        {id: 'l3-c3', label: 'Réserver min-height sur les emplacements pub'},
        {id: 'l3-c4', label: 'Tester tous les liens de navigation'},
      ],
    },
    {
      id: 'lesson-4',
      number: '04',
      shortTitle: 'Affiliation Amazon',
      title: 'Comment gagner de l’argent avec Amazon Partenaires étape par étape ?',
      directAnswer:
        'Recommandez des livres ou équipements adaptés au besoin du visiteur, détaillez les critères de choix, utilisez rel="sponsored nofollow noopener" et affichez une mention transparente.',
      steps: [
        'Sélectionnez 3–4 catégories cohérentes avec votre thématique.',
        'Expliquez les critères d’achat utiles pour le lecteur.',
        'Inscrivez-vous à Amazon Partenaires avec un site déjà actif.',
        'Utilisez votre tag d’affilié et rel="sponsored nofollow noopener".',
        'Affichez clairement la divulgation d’affiliation.',
      ],
      mistakes: [
        'Coller des liens sans contexte ni explication.',
        'Oublier la mention légale d’affiliation.',
        'S’inscrire avant d’avoir un minimum de visites régulières.',
      ],
      youtubeQuery: 'amazon partenaires affiliation tutoriel debutant etape par etape',
      youtubeQueryLabel: 'Tutoriels affiliation Amazon',
      checklist: [
        {id: 'l4-c1', label: 'Définir 3–4 catégories utiles pour votre audience'},
        {id: 'l4-c2', label: 'Afficher une divulgation d’affiliation visible'},
        {id: 'l4-c3', label: 'Appliquer target="_blank" et rel="sponsored nofollow noopener"'},
        {id: 'l4-c4', label: 'Intégrer les recommandations sans gêner la lecture'},
      ],
    },
    {
      id: 'lesson-5',
      number: '05',
      shortTitle: 'Domaine & Search Console',
      title: 'Comment connecter un domaine propre et configurer Google Search Console ?',
      directAnswer:
        'Configurez les enregistrements DNS CNAME/A, imposez un unique CANONICAL_ORIGIN, vérifiez le domaine par TXT dans Search Console et envoyez sitemap.xml.',
      steps: [
        'Ajoutez les enregistrements DNS CNAME ou A avec HTTPS actif.',
        'Fixez une seule URL canonique sans utiliser window.location.origin.',
        'Validez la propriété de domaine via DNS TXT dans Google Search Console.',
        'Publiez robots.txt et sitemap.xml puis soumettez le sitemap.',
        'Surveillez les rapports d’indexation et d’ergonomie.',
      ],
      mistakes: [
        'Laisser les moteurs indexer des URLs *.pages.dev en double.',
        'Oublier hreflang x-default ou mélanger les slashs finaux.',
        'Bloquer le robot d’indexation dans robots.txt.',
      ],
      youtubeQuery: 'connecter nom de domaine cloudflare google search console',
      youtubeQueryLabel: 'Tutoriels DNS & Search Console',
      checklist: [
        {id: 'l5-c1', label: 'Configurer DNS (CNAME/A) et certificat HTTPS'},
        {id: 'l5-c2', label: 'Verrouiller CANONICAL_ORIGIN unique'},
        {id: 'l5-c3', label: 'Vérifier le domaine dans Search Console via TXT'},
        {id: 'l5-c4', label: 'Soumettre sitemap.xml et suivre la couverture'},
      ],
    },
    {
      id: 'lesson-6',
      number: '06',
      shortTitle: 'Niche & écosystème',
      title: 'Comment concevoir une niche rentable et relier des outils complémentaires ?',
      directAnswer:
        'Associez guides pratiques et utilitaires gratuits sans inscription, puis reliez naturellement des outils complémentaires de votre écosystème pour fidéliser les visiteurs.',
      steps: [
        'Repérez des calculs ou checklists utiles en moins de 2 minutes.',
        'Ajoutez sauvegarde localeStorage et partage par lien ou WhatsApp.',
        'Reliez les outils associés (tableurs, trésorerie, capital, proportions).',
        'Estimez le trafic nécessaire par rapport aux coûts fixes.',
        'Gardez un accès immédiat sans création de compte obligatoire.',
      ],
      mistakes: [
        'Créer des pages isolées sans incitation au retour.',
        'Imposer une inscription avant d’utiliser l’outil.',
        'Traduire sans vérifier le sens RTL ou le vocabulaire local.',
      ],
      youtubeQuery: 'creer site outil gratuit niche rentable seo',
      youtubeQueryLabel: 'Stratégies de niches outils',
      checklist: [
        {id: 'l6-c1', label: 'Proposer au moins un outil ou checklist sauvegardable'},
        {id: 'l6-c2', label: 'Activer le partage WhatsApp et lien direct'},
        {id: 'l6-c3', label: 'Relier clairement les projets de l’écosystème'},
        {id: 'l6-c4', label: 'Vérifier l’équilibre trafic / coûts dans le simulateur'},
      ],
    },
  ],
};
