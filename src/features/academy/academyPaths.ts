import type { LegalMatter } from '../law/legalLibrary'

export type LearningPathStepKind = 'fiches' | 'glossaire' | 'flashcards' | 'qcm' | 'cas'

export type LearningPathStep = {
  id: string
  kind: LearningPathStepKind
  title: string
  description: string
  targetCount?: number
}

export type LearningPath = {
  id: string
  matter: LegalMatter
  levelLabel: string
  estimatedMinutes: number
  summary: string
  objectives: string[]
  documentIds: string[]
  caseIds: string[]
  steps: LearningPathStep[]
}

export const learningPaths: LearningPath[] = [
  {
    id: 'path-dip',
    matter: 'Droit international public',
    levelLabel: 'Fondamentaux · L3 / M1',
    estimatedMinutes: 45,
    summary:
      'Maîtriser les sources du droit international, la Charte des Nations unies, l’interdiction du recours à la force et l’architecture juridictionnelle de la CIJ.',
    objectives: [
      'Identifier les sources de l’article 38 du Statut de la CIJ et les éléments de la coutume.',
      'Distinguer interdiction de la force (art. 2(4)), légitime défense (art. 51) et sécurité collective (Chapitre VII).',
      'Différencier compétence contentieuse, autorité relative de chose jugée et avis consultatif.',
    ],
    documentIds: ['un-charter', 'icj-statute'],
    caseIds: ['case-nicaragua-icj', 'case-corfu-channel'],
    steps: [
      {
        id: 'step-dip-fiches',
        kind: 'fiches',
        title: 'Lire les fiches fondatrices',
        description: 'Parcourir la Charte des Nations unies et le Statut de la CIJ (articles clés et statut officiel).',
      },
      {
        id: 'step-dip-glossaire',
        kind: 'glossaire',
        title: 'Assimiler le vocabulaire socle',
        description: 'Vérifier opinio juris, jus ad bellum, égalité souveraine, Chapitre VII et avis consultatif.',
      },
      {
        id: 'step-dip-flashcards',
        kind: 'flashcards',
        title: 'Ancrer les articles par flashcards',
        description: 'Réviser les cartes de la matière avec la répétition espacée.',
        targetCount: 5,
      },
      {
        id: 'step-dip-qcm',
        kind: 'qcm',
        title: 'Valider par une série QCM',
        description: 'Répondre aux questions de Droit international public (Débutant à Avancé).',
        targetCount: 8,
      },
      {
        id: 'step-dip-cas',
        kind: 'cas',
        title: 'Étudier Nicaragua (1986) et Détroit de Corfou (1949)',
        description: 'Travailler les affaires réelles CIJ et rédiger un plan sur la question de réflexion.',
      },
    ],
  },
  {
    id: 'path-traites',
    matter: 'Droit des traités',
    levelLabel: 'Méthodologie · L3 / M1',
    estimatedMinutes: 40,
    summary:
      'Comprendre la vie juridique d’un traité de sa négociation à son extinction, interpréter un texte selon Vienne (1969) et éviter les confusions de statut.',
    objectives: [
      'Distinguer adoption, signature, ratification, entrée en vigueur générale et engagement individuel.',
      'Appliquer la méthode d’interprétation des articles 31–32 et le régime des réserves.',
      'Situer la Convention de Vienne de 1986 (non entrée en vigueur) et la portée du jus cogens.',
    ],
    documentIds: ['vclt-1969', 'vclt-1986'],
    caseIds: ['case-gabcikovo-icj', 'case-treaty-withdrawal'],
    steps: [
      {
        id: 'step-tr-fiches',
        kind: 'fiches',
        title: 'Étudier les deux Conventions de Vienne',
        description: 'Comparer champ d’application et statut juridique de Vienne 1969 et Vienne 1986.',
      },
      {
        id: 'step-tr-glossaire',
        kind: 'glossaire',
        title: 'Maîtriser les maximes latines des traités',
        description: 'Revoir pacta sunt servanda, pacta tertiis, rebus sic stantibus, jus cogens et dépositaire.',
      },
      {
        id: 'step-tr-flashcards',
        kind: 'flashcards',
        title: 'Mémoriser les articles pivots',
        description: 'Réviser les articles 2, 26, 31–32, 46 et 54–64 de la Convention de 1969.',
        targetCount: 5,
      },
      {
        id: 'step-tr-qcm',
        kind: 'qcm',
        title: 'Tester ses réflexes au QCM',
        description: 'Enchaîner les QCM sur les réserves, le droit interne et les causes d’extinction.',
        targetCount: 8,
      },
      {
        id: 'step-tr-cas',
        kind: 'cas',
        title: 'Analyser Gabčíkovo-Nagymaros et le retrait fictif',
        description: 'Articuler droit des traités et responsabilité internationale à travers les études de cas.',
      },
    ],
  },
  {
    id: 'path-dih',
    matter: 'Droit international humanitaire',
    levelLabel: 'Spécialité · M1 / M2',
    estimatedMinutes: 50,
    summary:
      'Qualifier correctement un conflit armé, maîtriser les quatre Conventions de Genève et les Protocoles de 1977, et appliquer distinction, proportionnalité et précaution.',
    objectives: [
      'Séparer rigoureusement jus ad bellum et jus in bello.',
      'Identifier les seuils de l’article 2 commun (CAI), de l’article 3 commun (CANI) et du Protocole II.',
      'Appliquer les règles de conduite des hostilités et les garanties de protection des civils et personnes hors de combat.',
    ],
    documentIds: ['geneva-1949', 'ap-i-1977', 'ap-ii-1977'],
    caseIds: ['case-wall-icj', 'case-armed-activities-icj', 'case-civilian-protection'],
    steps: [
      {
        id: 'step-dih-fiches',
        kind: 'fiches',
        title: 'Consulter Genève 1949 et Protocoles I & II',
        description: 'Repérer les articles communs 1 à 3, les articles 48, 51, 57 du PA I et 1, 4, 17 du PA II.',
      },
      {
        id: 'step-dih-glossaire',
        kind: 'glossaire',
        title: 'Préciser les concepts de DIH',
        description:
          'Vérifier CAI, CANI, objectif militaire, personne hors de combat, occupation et clause de Martens.',
      },
      {
        id: 'step-dih-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes de DIH',
        description: 'Travailler la précision des articles en répétition espacée.',
        targetCount: 6,
      },
      {
        id: 'step-dih-qcm',
        kind: 'qcm',
        title: 'S’entraîner sur les QCM DIH',
        description: 'Contrôler les seuils d’application et les obligations conventionnelles.',
        targetCount: 8,
      },
      {
        id: 'step-dih-cas',
        kind: 'cas',
        title: 'Étudier RDC c. Ouganda, Avis sur le Mur et cas fictif',
        description: 'Appliquer la méthode de qualification factuelle et juridique.',
      },
    ],
  },
  {
    id: 'path-didh',
    matter: 'Droit international des droits de l’homme',
    levelLabel: 'Spécialité · L3 / M1',
    estimatedMinutes: 40,
    summary:
      'Maîtriser les deux Pactes internationaux de 1966, le régime des restrictions et dérogations, la juridiction extraterritoriale et les mécanismes de contrôle.',
    objectives: [
      'Comparer la portée des obligations du PIDCP et du PIDESC (réalisation progressive et obligations immédiates).',
      'Appliquer le triple test des restrictions (art. 19(3)) et identifier le noyau indérogeable (art. 4(2)).',
      'Expliquer le rôle du Comité des droits de l’homme et la jurisprudence CIJ/CEDH.',
    ],
    documentIds: ['iccpr-1966', 'icescr-1966'],
    caseIds: ['case-diallo-icj', 'case-al-skeini-echr', 'case-hirsi-jamaa-echr'],
    steps: [
      {
        id: 'step-didh-fiches',
        kind: 'fiches',
        title: 'Lire les synthèses PIDCP et PIDESC',
        description: 'Revoir les dates d’entrée en vigueur, les articles clés et les organes de suivi.',
      },
      {
        id: 'step-didh-glossaire',
        kind: 'glossaire',
        title: 'Revoir le lexique des droits humains',
        description: 'Consolidation : noyau dur, non-refoulement, habeas corpus, juridiction extraterritoriale.',
      },
      {
        id: 'step-didh-flashcards',
        kind: 'flashcards',
        title: 'Mémoriser les articles des deux Pactes',
        description: 'Réviser les cartes PIDCP et PIDESC.',
        targetCount: 5,
      },
      {
        id: 'step-didh-qcm',
        kind: 'qcm',
        title: 'Réussir la série QCM Droits humains',
        description: 'Vérifier la distinction art. 2(1) / art. 26 et les conditions de dérogation.',
        targetCount: 8,
      },
      {
        id: 'step-didh-cas',
        kind: 'cas',
        title: 'Étudier Diallo (CIJ), Al-Skeini et Hirsi Jamaa (CEDH)',
        description: 'Observer le dialogue entre juridictions internationales et régionales.',
      },
    ],
  },
  {
    id: 'path-mer',
    matter: 'Droit de la mer',
    levelLabel: 'Spécialité · L3 / M1',
    estimatedMinutes: 40,
    summary:
      'Maîtriser le zonage maritime de la CNUDM de 1982, les droits concurrents en ZEE et plateau continental, la protection du milieu marin et les délimitations.',
    objectives: [
      'Situer exactement mer territoriale (12 milles), zone contiguë (24), ZEE (200), plateau continental, haute mer et la Zone.',
      'Distinguer souveraineté territoriale et droits souverains finalisés.',
      'Expliquer la méthode de délimitation en trois étapes et le choix de procédure de l’article 287.',
    ],
    documentIds: ['unc-los-1982'],
    caseIds: ['case-bangladesh-myanmar', 'case-eez-fishing-hypo'],
    steps: [
      {
        id: 'step-mer-fiches',
        kind: 'fiches',
        title: 'Étudier la fiche CNUDM (1982)',
        description: 'Passer en revue les articles 2–3, 17, 56, 74, 83, 192 et 279.',
      },
      {
        id: 'step-mer-glossaire',
        kind: 'glossaire',
        title: 'Maîtriser le zonage et le vocabulaire maritime',
        description: 'Lignes de base, passage inoffensif, ipso facto/ab initio, prompte mainlevée, État du pavillon.',
      },
      {
        id: 'step-mer-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes CNUDM',
        description: 'Ancrer les largeurs, droits et articles de référence.',
        targetCount: 5,
      },
      {
        id: 'step-mer-qcm',
        kind: 'qcm',
        title: 'Valider par les QCM Droit de la mer',
        description: 'Tester ZEE vs plateau continental et Partie XV.',
        targetCount: 8,
      },
      {
        id: 'step-mer-cas',
        kind: 'cas',
        title: 'Travailler Bangladesh/Myanmar (TIDM) et le cas ZEE',
        description: 'Analyser une délimitation réelle et un incident fictif de pêche en ZEE.',
      },
    ],
  },
  {
    id: 'path-dpi',
    matter: 'Droit pénal international',
    levelLabel: 'Spécialité · M1 / M2',
    estimatedMinutes: 45,
    summary:
      'Comprendre le Statut de Rome et la Convention de 1948, les conditions strictes de compétence et de complémentarité de la CPI, et les modes de responsabilité pénale individuelle.',
    objectives: [
      'Ne jamais confondre la CPI (personnes physiques) et la CIJ (différends interétatiques).',
      'Maîtriser les quatre crimes (art. 5–8 bis), le dolus specialis du génocide et les trois saisines (art. 13).',
      'Appliquer la complémentarité (art. 17) et les modes de responsabilité (art. 25 et 28).',
    ],
    documentIds: ['rome-statute-1998', 'genocide-convention-1948'],
    caseIds: ['case-lubanga-icc', 'case-al-mahdi-icc'],
    steps: [
      {
        id: 'step-dpi-fiches',
        kind: 'fiches',
        title: 'Lire le Statut de Rome et la Convention de 1948',
        description: 'Identifier les articles structurants sur les crimes, la recevabilité et la responsabilité.',
      },
      {
        id: 'step-dpi-glossaire',
        kind: 'glossaire',
        title: 'Intégrer les principes pénaux internationaux',
        description: 'Complémentarité, dolus specialis, nullum crimen, non bis in idem, proprio motu.',
      },
      {
        id: 'step-dpi-flashcards',
        kind: 'flashcards',
        title: 'Ancrer les articles du Statut de Rome',
        description: 'Réviser les cartes de droit pénal international.',
        targetCount: 5,
      },
      {
        id: 'step-dpi-qcm',
        kind: 'qcm',
        title: 'S’exercer sur les QCM DPI',
        description: 'Vérifier compétence temporelle, préconditions de l’art. 12 et art. IX de 1948.',
        targetCount: 8,
      },
      {
        id: 'step-dpi-cas',
        kind: 'cas',
        title: 'Étudier Lubanga (2012) et Al Mahdi (2016)',
        description: 'Examiner deux jugements emblématiques de la CPI et la réflexion CPI/CIJ.',
      },
    ],
  },
  {
    id: 'path-resp',
    matter: 'Responsabilité internationale',
    levelLabel: 'Approfondissement · M1 / M2',
    estimatedMinutes: 45,
    summary:
      'Construire un raisonnement complet sur les Articles de la CDI de 2001 : attribution, violation, circonstances excluant l’illicéité, réparation et contre-mesures.',
    objectives: [
      'Situer la valeur juridique exacte des Articles de la CDI de 2001 (non traité, codification/coutume).',
      'Séparer attribution (art. 4–11) et violation d’une obligation opposable (art. 12–13).',
      'Maîtriser les formes de réparation (art. 34–37), les violations graves de jus cogens (art. 40–41) et les contre-mesures.',
    ],
    documentIds: ['arsiwa-2001'],
    caseIds: ['case-genocide-bosnia-icj', 'case-corfu-channel'],
    steps: [
      {
        id: 'step-resp-fiches',
        kind: 'fiches',
        title: 'Lire la fiche Articles de la CDI (2001)',
        description: 'Repérer la structure complète : éléments, attribution, conséquences et mise en œuvre.',
      },
      {
        id: 'step-resp-glossaire',
        kind: 'glossaire',
        title: 'Revoir les concepts d’attribution et réparation',
        description:
          'Contrôle effectif, ultra vires, diligence due, restitution, indemnisation, satisfaction, rétorsion.',
      },
      {
        id: 'step-resp-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes Responsabilité',
        description: 'Fixer les numéros d’articles et les distinctions clés.',
        targetCount: 5,
      },
      {
        id: 'step-resp-qcm',
        kind: 'qcm',
        title: 'Valider par les QCM Responsabilité',
        description: 'Vérifier les articles 2, 4, 7, 8, 26, 40–41, 48 et 49–53.',
        targetCount: 8,
      },
      {
        id: 'step-resp-cas',
        kind: 'cas',
        title: 'Analyser Bosnie c. Serbie (2007)',
        description: 'Appliquer les critères d’attribution et d’obligation de prévention.',
      },
    ],
  },
  {
    id: 'path-rpd',
    matter: 'Règlement pacifique des différends',
    levelLabel: 'Fondamentaux · L3 / M1',
    estimatedMinutes: 35,
    summary:
      'Comparer modes diplomatiques et modes juridictionnels, maîtriser le principe du consentement à la juridiction et les mesures conservatoires.',
    objectives: [
      'Distinguer négociation, bons offices, médiation, enquête, conciliation, arbitrage et règlement judiciaire.',
      'Identifier les trois fondements de la compétence contentieuse de la CIJ (art. 36).',
      'Expliquer le caractère obligatoire des mesures conservatoires (LaGrand, 2001).',
    ],
    documentIds: ['manila-1982', 'hague-pacific-1907', 'icj-statute'],
    caseIds: ['case-lagrand-icj', 'case-border-dispute-hypo'],
    steps: [
      {
        id: 'step-rpd-fiches',
        kind: 'fiches',
        title: 'Consulter Manille (1982) et La Haye (1907)',
        description: 'Comparer une déclaration de l’AG et une convention de codification historique.',
      },
      {
        id: 'step-rpd-glossaire',
        kind: 'glossaire',
        title: 'Maîtriser la terminologie procédurale',
        description: 'Compromis, clause compromissoire, clause facultative, compétence de la compétence, res judicata.',
      },
      {
        id: 'step-rpd-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes Règlement des différends',
        description: 'Ancrer les articles de Manille, de La Haye 1907 et du Statut de la CIJ.',
        targetCount: 5,
      },
      {
        id: 'step-rpd-qcm',
        kind: 'qcm',
        title: 'Compléter la série QCM',
        description: 'Vérifier les effets juridiques de chaque mécanisme.',
        targetCount: 8,
      },
      {
        id: 'step-rpd-cas',
        kind: 'cas',
        title: 'Travailler LaGrand (2001) et le différend frontalier fictif',
        description: 'Mettre en pratique le choix d’une stratégie de règlement pacifique.',
      },
    ],
  },
  {
    id: 'path-dipl',
    matter: 'Relations diplomatiques et consulaires',
    levelLabel: 'Fondamentaux · L3 / M1',
    estimatedMinutes: 35,
    summary:
      'Maîtriser l’inviolabilité des missions, les immunités diplomatiques et consulaires et la notification consulaire.',
    objectives: [
      'Distinguer immunité diplomatique et immunité consulaire fonctionnelle.',
      'Identifier les remèdes ouverts à l’État accréditaire (persona non grata, rupture des relations).',
      'Appliquer l’article 36 de la Convention de 1963 à une arrestation.',
    ],
    documentIds: ['vcdr-1961', 'vccr-1963'],
    caseIds: ['case-tehran-icj', 'case-avena-icj', 'case-lagrand-icj'],
    steps: [
      {
        id: 'step-dipl-fiches',
        kind: 'fiches',
        title: 'Lire les Conventions de Vienne de 1961 et 1963',
        description: 'Comparer les régimes diplomatique et consulaire.',
      },
      {
        id: 'step-dipl-glossaire',
        kind: 'glossaire',
        title: 'Fixer le vocabulaire diplomatique',
        description: 'Accréditant et accréditaire, persona non grata, valise diplomatique, notification consulaire.',
      },
      {
        id: 'step-dipl-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes Relations diplomatiques',
        description: 'Mémoriser les articles 9, 22, 29, 31 et 36.',
        targetCount: 5,
      },
      {
        id: 'step-dipl-qcm',
        kind: 'qcm',
        title: 'Valider par les QCM',
        description: 'Vérifier les immunités, leurs exceptions et la jurisprudence.',
        targetCount: 8,
      },
      {
        id: 'step-dipl-cas',
        kind: 'cas',
        title: 'Analyser Téhéran (1980) et Avena (2004)',
        description: 'Raisonner sur l’inviolabilité puis sur la réparation.',
      },
    ],
  },
  {
    id: 'path-refu',
    matter: 'Droit des réfugiés',
    levelLabel: 'Fondamentaux · L3 / M1',
    estimatedMinutes: 30,
    summary: 'Appliquer la définition du réfugié, l’article 31 et le principe de non-refoulement.',
    objectives: [
      'Vérifier un à un les critères de l’article 1A(2).',
      'Expliquer l’apport et l’autonomie du Protocole de 1967.',
      'Articuler l’article 33 avec les interdictions absolues des droits de l’homme.',
    ],
    documentIds: ['refugee-convention-1951', 'refugee-protocol-1967'],
    caseIds: ['case-asylum-border-hypo', 'case-hirsi-jamaa-echr'],
    steps: [
      {
        id: 'step-refu-fiches',
        kind: 'fiches',
        title: 'Consulter la Convention de 1951 et le Protocole de 1967',
        description: 'Repérer la définition, les droits garantis et les clauses finales.',
      },
      {
        id: 'step-refu-glossaire',
        kind: 'glossaire',
        title: 'Définir les notions clés',
        description: 'Réfugié, clauses d’exclusion, clauses de cessation, non-refoulement.',
      },
      {
        id: 'step-refu-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes Droit des réfugiés',
        description: 'Mémoriser les articles 1, 31, 33 et 35.',
        targetCount: 5,
      },
      {
        id: 'step-refu-qcm',
        kind: 'qcm',
        title: 'Valider par les QCM',
        description: 'Contrôler la définition, les exceptions et les réserves interdites.',
        targetCount: 8,
      },
      {
        id: 'step-refu-cas',
        kind: 'cas',
        title: 'Traiter le cas frontalier fictif et Hirsi Jamaa (2012)',
        description: 'Examiner une demande puis la portée extraterritoriale du non-refoulement.',
      },
    ],
  },
  {
    id: 'path-des',
    matter: 'Désarmement et maîtrise des armements',
    levelLabel: 'Approfondissement · M1',
    estimatedMinutes: 40,
    summary:
      'Comparer les traités sur les armes de destruction massive et les armes classiques, leurs contrôles et leurs clauses de retrait.',
    objectives: [
      'Expliquer les trois piliers du TNP et le statut des États dotés.',
      'Comparer les mécanismes de contrôle des armes chimiques et biologiques.',
      'Distinguer interdictions et évaluation des risques dans le commerce des armes.',
    ],
    documentIds: ['npt-1968', 'bwc-1972', 'cwc-1993', 'ottawa-1997', 'ccm-2008', 'att-2013', 'tpnw-2017'],
    caseIds: ['case-nuclear-weapons-icj'],
    steps: [
      {
        id: 'step-des-fiches',
        kind: 'fiches',
        title: 'Parcourir les sept traités de désarmement',
        description: 'Classer les instruments par type d’arme et par mode de contrôle.',
      },
      {
        id: 'step-des-glossaire',
        kind: 'glossaire',
        title: 'Maîtriser le vocabulaire du désarmement',
        description: 'État doté, garanties de l’AIEA, inspection par mise en demeure.',
      },
      {
        id: 'step-des-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes Désarmement',
        description: 'Retenir l’objet et les articles principaux de chaque traité.',
        targetCount: 5,
      },
      {
        id: 'step-des-qcm',
        kind: 'qcm',
        title: 'Valider par les QCM',
        description: 'Vérifier les champs d’application, le contrôle et les retraits.',
        targetCount: 8,
      },
      {
        id: 'step-des-cas',
        kind: 'cas',
        title: 'Étudier l’avis sur les armes nucléaires (1996)',
        description: 'Lire le dispositif point par point, notamment 2E et 2F.',
      },
    ],
  },
  {
    id: 'path-env',
    matter: 'Droit international de l’environnement',
    levelLabel: 'Fondamentaux · L3 / M1',
    estimatedMinutes: 40,
    summary: 'Relier climat, ozone et biodiversité aux obligations coutumières de prévention.',
    objectives: [
      'Comparer la CCNUCC, Kyoto et l’Accord de Paris.',
      'Expliquer les ajustements du Protocole de Montréal.',
      'Appliquer la diligence requise et l’évaluation d’impact.',
    ],
    documentIds: ['montreal-protocol-1987', 'unfccc-1992', 'cbd-1992', 'kyoto-1997', 'paris-agreement-2015'],
    caseIds: ['case-pulp-mills-icj', 'case-climate-opinion-icj', 'case-gabcikovo-icj'],
    steps: [
      {
        id: 'step-env-fiches',
        kind: 'fiches',
        title: 'Lire les cinq fiches Environnement',
        description: 'Comparer les objectifs, les obligations et les Parties.',
      },
      {
        id: 'step-env-glossaire',
        kind: 'glossaire',
        title: 'Définir les principes',
        description: 'Précaution, responsabilités communes mais différenciées, contribution nationale.',
      },
      {
        id: 'step-env-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes Environnement',
        description: 'Mémoriser les articles clés du régime climatique et de la CDB.',
        targetCount: 5,
      },
      {
        id: 'step-env-qcm',
        kind: 'qcm',
        title: 'Valider par les QCM',
        description: 'Contrôler les traités puis la jurisprudence de la CIJ.',
        targetCount: 8,
      },
      {
        id: 'step-env-cas',
        kind: 'cas',
        title: 'Analyser Pulp Mills (2010) et l’avis climat (2025)',
        description: 'Suivre l’évolution du devoir de prévention.',
      },
    ],
  },
  {
    id: 'path-esp',
    matter: 'Espaces internationaux',
    levelLabel: 'Fondamentaux · L3 / M1',
    estimatedMinutes: 30,
    summary: 'Comprendre les régimes de l’Antarctique et de l’espace extra-atmosphérique.',
    objectives: [
      'Distinguer gel des revendications et non-appropriation.',
      'Situer la responsabilité de l’État pour les activités spatiales privées.',
      'Délimiter les interdictions militaires dans chaque espace.',
    ],
    documentIds: ['antarctic-treaty-1959', 'outer-space-treaty-1967'],
    caseIds: ['case-lunar-mining-hypo'],
    steps: [
      {
        id: 'step-esp-fiches',
        kind: 'fiches',
        title: 'Consulter les Traités de 1959 et 1967',
        description: 'Comparer souveraineté, usages pacifiques et coopération.',
      },
      {
        id: 'step-esp-glossaire',
        kind: 'glossaire',
        title: 'Fixer les notions',
        description: 'Non-appropriation, État de lancement, gel des revendications.',
      },
      {
        id: 'step-esp-flashcards',
        kind: 'flashcards',
        title: 'Réviser les cartes Espaces internationaux',
        description: 'Mémoriser les articles I, II, IV, VI et VII.',
        targetCount: 5,
      },
      {
        id: 'step-esp-qcm',
        kind: 'qcm',
        title: 'Valider par les QCM',
        description: 'Vérifier les règles propres à chaque espace.',
        targetCount: 8,
      },
      {
        id: 'step-esp-cas',
        kind: 'cas',
        title: 'Résoudre le cas lunaire fictif',
        description: 'Séparer ce que le Traité règle de ce qui reste débattu.',
      },
    ],
  },
]
