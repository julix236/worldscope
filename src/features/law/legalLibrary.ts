export const legalMatters = [
  'Droit international public',
  'Droit des traités',
  'Relations diplomatiques et consulaires',
  'Droit international humanitaire',
  'Droit international des droits de l’homme',
  'Droit des réfugiés',
  'Droit pénal international',
  'Désarmement et maîtrise des armements',
  'Droit de la mer',
  'Droit international de l’environnement',
  'Espaces internationaux',
  'Responsabilité internationale',
  'Règlement pacifique des différends',
] as const

export type LegalMatter = (typeof legalMatters)[number]
export type LegalDecision = { title: string; date: string; court: string; url: string; note: string }
export type LegalDocument = {
  id: string
  title: string
  date: string
  entryIntoForce?: string
  adoptedYear?: number
  institution: string
  matter: LegalMatter
  status: string
  officialText: string
  importantArticles: { article: string; subject: string }[]
  summary: string
  decisions: LegalDecision[]
  eventCategories: string[]
  eventKeywords: string[]
  countryNames: string[]
  organizationIds: string[]
  relatedDocumentIds?: string[]
}

const none: LegalDecision[] = []

const icjTehranHostages: LegalDecision = {
  title: 'Personnel diplomatique et consulaire des États-Unis à Téhéran (États-Unis d’Amérique c. Iran)',
  date: '24 mai 1980',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/64',
  note: 'Arrêt au fond consacrant le caractère fondamental de l’inviolabilité des locaux et du personnel diplomatiques et consulaires sous les Conventions de Vienne de 1961 et 1963.',
}

const icjNicaragua: LegalDecision = {
  title: 'Activités militaires et paramilitaires au Nicaragua et contre celui-ci (Nicaragua c. États-Unis d’Amérique)',
  date: '27 juin 1986',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/70',
  note: 'Arrêt au fond examinant le non-recours à la force, la non-intervention, la légitime défense, les principes généraux du droit humanitaire et le règlement pacifique des différends.',
}

const ecthrSoering: LegalDecision = {
  title: 'Affaire Soering c. Royaume-Uni (requête n° 14038/88)',
  date: '7 juillet 1989',
  court: 'Cour européenne des droits de l’homme',
  url: 'https://hudoc.echr.coe.int/eng?i=001-57581',
  note: 'Arrêt plénier jugeant que l’extradition d’une personne vers un État où elle courrait un risque réel de traitement contraire à l’article 3 engagerait la responsabilité de l’État contractant.',
}

const icjNuclearWeapons: LegalDecision = {
  title: 'Licéité de la menace ou de l’emploi d’armes nucléaires',
  date: '8 juillet 1996',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/95',
  note: 'Avis consultatif examinant les règles relatives à l’emploi de la force, les principes cardinaux du droit international humanitaire et l’obligation de négocier de bonne foi un désarmement nucléaire au titre de l’article VI du TNP.',
}

const gabcikovo: LegalDecision = {
  title: 'Projet Gabčíkovo-Nagymaros (Hongrie/Slovaquie)',
  date: '25 septembre 1997',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/92',
  note: 'Arrêt au fond relatif à l’exécution, la suspension et l’extinction d’un traité bilatéral, appliquant des règles codifiées dans la Convention de Vienne de 1969 et la responsabilité de l’État.',
}

const icjLaGrand: LegalDecision = {
  title: 'LaGrand (Allemagne c. États-Unis d’Amérique)',
  date: '27 juin 2001',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/104',
  note: 'Arrêt au fond reconnaissant que l’article 36, paragraphe 1, de la Convention de Vienne de 1963 crée des droits individuels pour les ressortissants détenus et précisant la portée obligatoire des mesures conservatoires.',
}

const icjAvena: LegalDecision = {
  title: 'Avena et autres ressortissants mexicains (Mexique c. États-Unis d’Amérique)',
  date: '31 mars 2004',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/128',
  note: 'Arrêt précisant l’obligation d’informer « sans retard » le ressortissant étranger arrêté de ses droits à la notification et à l’assistance consulaires au titre de l’article 36 de la Convention de 1963.',
}

const armedActivities: LegalDecision = {
  title: 'Activités armées sur le territoire du Congo (République démocratique du Congo c. Ouganda)',
  date: '19 décembre 2005',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/116',
  note: 'Arrêt au fond traitant de l’usage de la force, du statut de puissance occupante, du droit international humanitaire, des droits de l’homme et de la réparation; arrêt sur les réparations rendu le 9 février 2022.',
}

const genocideBosnia: LegalDecision = {
  title:
    'Application de la Convention pour la prévention et la répression du crime de génocide (Bosnie-Herzégovine c. Serbie-et-Monténégro)',
  date: '26 février 2007',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/91',
  note: 'Arrêt au fond précisant l’intention spécifique requise par l’article II et la portée autonome de l’obligation étatique de prévenir et de punir le génocide.',
}

const icjPulpMills: LegalDecision = {
  title: 'Usines de pâte à papier sur le fleuve Uruguay (Argentine c. Uruguay)',
  date: '20 avril 2010',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/135',
  note: 'Arrêt reconnaissant l’obligation de procéder à une évaluation de l’impact sur l’environnement lorsqu’une activité industrielle projetée risque d’avoir un impact préjudiciable important dans un cadre transfrontière.',
}

const diallo: LegalDecision = {
  title: 'Ahmadou Sadio Diallo (République de Guinée c. République démocratique du Congo)',
  date: '30 novembre 2010',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/103',
  note: 'Arrêt au fond portant sur l’arrestation, la détention et l’expulsion au regard du PIDCP, de la Charte africaine des droits de l’homme et des peuples et de l’article 36 de la Convention de Vienne de 1963.',
}

const icjGeorgiaRussia: LegalDecision = {
  title:
    'Application de la Convention internationale sur l’élimination de toutes les formes de discrimination raciale (Géorgie c. Fédération de Russie)',
  date: '1er avril 2011',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/140',
  note: 'Arrêt sur les exceptions préliminaires interprétant les conditions procédurales de l’article 22 de la Convention CERD préalables à la saisine de la Cour.',
}

const bangladeshMyanmar: LegalDecision = {
  title: 'Délimitation de la frontière maritime dans le golfe du Bengale (Bangladesh/Myanmar)',
  date: '14 mars 2012',
  court: 'Tribunal international du droit de la mer',
  url: 'https://www.itlos.org/en/main/cases/list-of-cases/case-no-16/',
  note: 'Arrêt du TIDM sur la délimitation de la mer territoriale, de la zone économique exclusive et du plateau continental au-delà de 200 milles marins.',
}

const lubanga: LegalDecision = {
  title: 'Le Procureur c. Thomas Lubanga Dyilo · jugement rendu en application de l’article 74 du Statut',
  date: '14 mars 2012',
  court: 'Cour pénale internationale',
  url: 'https://www.icc-cpi.int/fr/court-record/icc-01/04-01/06-2842',
  note: 'Premier jugement au fond rendu par une Chambre de première instance de la CPI, portant sur l’enrôlement, la conscription et l’utilisation d’enfants de moins de quinze ans dans les hostilités.',
}

const icjBelgiumSenegal: LegalDecision = {
  title: 'Questions concernant l’obligation de poursuivre ou d’extrader (Belgique c. Sénégal)',
  date: '20 juillet 2012',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/144',
  note: 'Arrêt consacrant le caractère erga omnes partes des obligations découlant de la Convention contre la torture et l’obligation de soumettre l’affaire aux autorités compétentes pour l’exercice de l’action pénale.',
}

const icjChagos: LegalDecision = {
  title: 'Effets juridiques de la séparation de l’archipel des Chagos de Maurice en 1965',
  date: '25 février 2019',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/169',
  note: 'Avis consultatif examinant la formation coutumière du droit des peuples à disposer d’eux-mêmes à la lumière des résolutions 1514 (XV) et 2625 (XXV) de l’Assemblée générale.',
}

const icjJadhav: LegalDecision = {
  title: 'Jadhav (Inde c. Pakistan)',
  date: '17 juillet 2019',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/168',
  note: 'Arrêt au fond confirmant l’applicabilité des garanties d’accès et de notification consulaires de l’article 36 de la Convention de Vienne de 1963 aux personnes soupçonnées d’espionnage.',
}

const icjQatarUae: LegalDecision = {
  title:
    'Application de la Convention internationale sur l’élimination de toutes les formes de discrimination raciale (Qatar c. Émirats arabes unis)',
  date: '4 février 2021',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/172',
  note: 'Arrêt sur les exceptions préliminaires précisant que la notion d’« origine nationale » à l’article 1, paragraphe 1, de la CERD ne recouvre pas la nationalité actuelle en tant que statut juridique.',
}

const itlosClimateOpinion: LegalDecision = {
  title:
    'Demande d’avis consultatif soumise par la Commission des petits États insulaires sur le changement climatique et le droit international (Affaire n° 31)',
  date: '21 mai 2024',
  court: 'Tribunal international du droit de la mer',
  url: 'https://www.itlos.org/en/main/cases/list-of-cases/request-for-an-advisory-opinion-submitted-by-the-commission-of-small-island-states-on-climate-change-and-international-law-request-for-advisory-opinion-submitted-to-the-tribunal/',
  note: 'Avis consultatif qualifiant les émissions anthropiques de gaz à effet de serre absorbées par l’océan de pollution du milieu marin au sens de la CNUDM et précisant les obligations de diligence requise des États parties.',
}

const icjClimateOpinion: LegalDecision = {
  title: 'Obligations des États en matière de changement climatique',
  date: '23 juillet 2025',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/187',
  note: 'Avis consultatif rendu sur demande de l’Assemblée générale précisant les obligations conventionnelles et coutumières des États relatives à la protection du système climatique et leurs conséquences juridiques.',
}

const icjGambiaMyanmar: LegalDecision = {
  title: 'Application de la convention pour la prévention et la répression du crime de génocide (Gambie c. Myanmar)',
  date: '19 novembre 2026',
  court: 'Cour internationale de Justice',
  url: 'https://www.icj-cij.org/case/178',
  note: 'Arrêt au fond retenant la responsabilité du Myanmar au titre de la Convention de 1948 pour le génocide commis contre le groupe rohingya, ainsi que des manquements à ses obligations de prévenir et de punir.',
}

export const legalDocuments: LegalDocument[] = [
  {
    id: 'un-charter',
    title: 'Charte des Nations unies',
    date: 'Adoptée le 26 juin 1945 · entrée en vigueur le 24 octobre 1945',
    entryIntoForce: '1945-10-24',
    adoptedYear: 1945,
    institution: 'Organisation des Nations unies',
    matter: 'Droit international public',
    status:
      'Traité constitutif en vigueur (193 États membres). L’article 103 prévoit la primauté des obligations découlant de la Charte en cas de conflit avec d’autres accords internationaux.',
    officialText: 'https://www.un.org/fr/about-us/un-charter/full-text',
    importantArticles: [
      { article: 'Article 1', subject: 'Buts des Nations unies' },
      {
        article: 'Article 2(3)–(4)',
        subject: 'Règlement pacifique des différends; interdiction de la menace ou de l’emploi de la force',
      },
      {
        article: 'Article 25',
        subject: 'Engagement des membres à accepter et appliquer les décisions du Conseil de sécurité',
      },
      { article: 'Article 33', subject: 'Moyens pacifiques de règlement des différends' },
      {
        article: 'Articles 39–42 et 51',
        subject: 'Action du Conseil de sécurité en cas de menace contre la paix et droit naturel de légitime défense',
      },
      { article: 'Article 103', subject: 'Primauté des obligations des membres en vertu de la Charte' },
    ],
    summary:
      'La Charte institue l’ONU, ses six organes principaux et l’architecture collective de maintien de la paix et de la sécurité internationales. Elle consacre l’égalité souveraine des États, le règlement pacifique des différends et l’interdiction du recours à la force, sous réserve du Chapitre VII et de l’article 51.',
    decisions: [icjNicaragua, armedActivities],
    eventCategories: ['Diplomatie', 'Sécurité', 'Politique'],
    eventKeywords: ['conseil de sécurité', 'nations unies', 'onu', 'sanction', 'cessez-le-feu', 'chapitre vii'],
    countryNames: ['Nicaragua', 'États-Unis', 'Congo-Kinshasa', 'Ouganda'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['icj-statute', 'friendly-relations-1970', 'manila-1982', 'arsiwa-2001'],
  },
  {
    id: 'icj-statute',
    title: 'Statut de la Cour internationale de Justice',
    date: 'Adopté le 26 juin 1945 · entré en vigueur le 24 octobre 1945',
    entryIntoForce: '1945-10-24',
    adoptedYear: 1945,
    institution: 'Organisation des Nations unies · partie intégrante de la Charte',
    matter: 'Droit international public',
    status:
      'Traité constitutif de la CIJ annexé à la Charte des Nations unies; tous les États membres de l’ONU sont ipso facto parties au Statut (article 93 de la Charte).',
    officialText: 'https://www.icj-cij.org/statute',
    importantArticles: [
      { article: 'Article 34', subject: 'Seuls les États ont qualité pour se présenter devant la Cour au contentieux' },
      { article: 'Article 36', subject: 'Fondements consensuels de la compétence contentieuse et clause facultative' },
      {
        article: 'Article 38',
        subject: 'Sources du droit international appliquées par la Cour (traités, coutume, principes généraux)',
      },
      { article: 'Article 41', subject: 'Pouvoir d’indiquer des mesures conservatoires' },
      { article: 'Article 59', subject: 'Autorité relative de la chose jugée entre les parties et pour le cas décidé' },
      { article: 'Article 65', subject: 'Compétence consultative sur toute question juridique' },
    ],
    summary:
      'Le Statut régit l’organisation, la compétence contentieuse et consultative ainsi que la procédure de la CIJ. La qualité de partie au Statut n’emporte pas soumission automatique à la juridiction obligatoire de la Cour, qui demeure fondée sur le consentement des États parties au différend.',
    decisions: [icjNicaragua, icjLaGrand, diallo],
    eventCategories: ['Diplomatie', 'Politique'],
    eventKeywords: ['cour internationale de justice', 'cij', 'icj', 'avis consultatif', 'mesures conservatoires'],
    countryNames: ['Congo-Kinshasa', 'Guinée', 'Allemagne', 'États-Unis'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['un-charter', 'manila-1982', 'hague-pacific-1907'],
  },
  {
    id: 'friendly-relations-1970',
    title:
      'Déclaration relative aux principes du droit international touchant les relations amicales et la coopération entre les États conformément à la Charte des Nations unies',
    date: 'Adoptée le 24 octobre 1970 · résolution 2625 (XXV) de l’Assemblée générale',
    adoptedYear: 1970,
    institution: 'Assemblée générale des Nations unies',
    matter: 'Droit international public',
    status:
      'Déclaration adoptée sans vote par l’Assemblée générale; instrument non conventionnel. Plusieurs de ses énoncés ont été analysés par la CIJ comme reflétant le droit international coutumier.',
    officialText: 'https://legal.un.org/avl/ha/dpilfrcscun/dpilfrcscun.html',
    importantArticles: [
      { article: 'Principe 1', subject: 'Abstention de recourir à la menace ou à l’emploi de la force' },
      { article: 'Principe 2', subject: 'Règlement pacifique des différends internationaux' },
      {
        article: 'Principe 3',
        subject: 'Non-intervention dans les affaires relevant de la compétence nationale d’un État',
      },
      { article: 'Principe 4', subject: 'Devoir des États de coopérer les uns avec les autres' },
      {
        article: 'Principe 5',
        subject: 'Égalité de droits des peuples et droit des peuples à disposer d’eux-mêmes',
      },
      {
        article: 'Principes 6–7',
        subject: 'Égalité souveraine des États et exécution de bonne foi des obligations issues de la Charte',
      },
    ],
    summary:
      'Adoptée lors du vingt-cinquième anniversaire de l’ONU, la résolution 2625 (XXV) systématise sept principes structurants de l’ordre juridique international contemporain. Sans constituer un traité, elle sert de référence classique pour l’interprétation de la Charte et l’identification de règles coutumières.',
    decisions: [icjNicaragua, icjChagos],
    eventCategories: ['Diplomatie', 'Politique', 'Sécurité'],
    eventKeywords: ['souveraineté', 'non-ingérence', 'autodétermination', 'intégrité territoriale'],
    countryNames: ['Maurice', 'Royaume-Uni', 'Nicaragua'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['un-charter', 'manila-1982'],
  },
  {
    id: 'vclt-1969',
    title: 'Convention de Vienne sur le droit des traités',
    date: 'Conclue le 23 mai 1969 · entrée en vigueur le 27 janvier 1980',
    entryIntoForce: '1980-01-27',
    adoptedYear: 1969,
    institution: 'Conférence des Nations unies sur le droit des traités · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit des traités',
    status:
      'Traité en vigueur entre ses États parties. Son article 4 prévoit la non-rétroactivité conventionnelle, sans préjudice de l’application des règles coutumières codifiées par la Convention.',
    officialText: 'https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf',
    importantArticles: [
      { article: 'Article 2', subject: 'Définitions, dont l’accord international conclu par écrit entre États' },
      { article: 'Articles 19–23', subject: 'Formulation, acceptation et effets juridiques des réserves' },
      { article: 'Article 26', subject: 'Règle Pacta sunt servanda et exécution de bonne foi' },
      { article: 'Articles 31–32', subject: 'Règle générale et moyens complémentaires d’interprétation' },
      {
        article: 'Article 46',
        subject: 'Dispositions du droit interne concernant la compétence pour conclure des traités',
      },
      {
        article: 'Articles 53, 60–62 et 64',
        subject: 'Normes impératives (jus cogens), violation substantielle, impossibilité et changement fondamental',
      },
    ],
    summary:
      'La Convention de 1969 codifie le régime des traités écrits conclus entre États : conclusion, réserves, entrée en vigueur, respect, interprétation, nullité, extinction et suspension. De nombreuses juridictions internationales appliquent ses articles 31 à 33 et 60 à 62 à titre de droit coutumier.',
    decisions: [gabcikovo],
    eventCategories: ['Diplomatie', 'Politique'],
    eventKeywords: ['traité', 'accord', 'ratification', 'dénonciation', 'convention de vienne'],
    countryNames: ['Hongrie', 'Slovaquie'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['vclt-1986', 'arsiwa-2001', 'un-charter'],
  },
  {
    id: 'vclt-1986',
    title:
      'Convention de Vienne sur le droit des traités entre États et organisations internationales ou entre organisations internationales',
    date: 'Adoptée le 21 mars 1986',
    adoptedYear: 1986,
    institution:
      'Conférence des Nations unies sur le droit des traités entre États et organisations internationales · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit des traités',
    status:
      'Convention adoptée mais non entrée en vigueur (l’article 85 exige 35 instruments de ratification ou d’adhésion par des États). Certaines règles peuvent s’appliquer à titre coutumier.',
    officialText: 'https://legal.un.org/ilc/texts/instruments/english/conventions/1_2_1986.pdf',
    importantArticles: [
      { article: 'Article 2', subject: 'Définitions et acte de confirmation formelle' },
      {
        article: 'Article 6',
        subject: 'Capacité des organisations internationales de conclure des traités régie par leurs règles propres',
      },
      { article: 'Article 27', subject: 'Droit interne des États, règles de l’organisation et respect des traités' },
      { article: 'Articles 31–33', subject: 'Interprétation des traités' },
      { article: 'Article 85', subject: 'Seuil de 35 États parties requis pour l’entrée en vigueur' },
    ],
    summary:
      'Élaboré à partir des travaux de la Commission du droit international, cet instrument transpose et adapte le régime de 1969 aux accords conclus par des organisations internationales (accords de siège, accords de coopération). Son seuil d’entrée en vigueur par 35 États n’a pas encore été atteint.',
    decisions: none,
    eventCategories: ['Diplomatie'],
    eventKeywords: ['accord de siège', 'accord international', 'organisation internationale'],
    countryNames: [],
    organizationIds: ['un'],
    relatedDocumentIds: ['vclt-1969'],
  },
  {
    id: 'vcdr-1961',
    title: 'Convention de Vienne sur les relations diplomatiques',
    date: 'Adoptée le 18 avril 1961 · entrée en vigueur le 24 avril 1964',
    entryIntoForce: '1964-04-24',
    adoptedYear: 1961,
    institution:
      'Conférence des Nations unies sur les relations et immunités diplomatiques · dépositaire : Secrétaire général de l’ONU',
    matter: 'Relations diplomatiques et consulaires',
    status:
      'Traité quasi universel en vigueur. Il encadre le statut, les privilèges et les immunités des missions diplomatiques permanentes entre États parties.',
    officialText: 'https://legal.un.org/ilc/texts/instruments/english/conventions/9_1_1961.pdf',
    importantArticles: [
      {
        article: 'Articles 2–3',
        subject: 'Établissement des relations diplomatiques par consentement mutuel et fonctions de la mission',
      },
      { article: 'Article 9', subject: 'Déclaration persona non grata à tout moment et sans obligation de motiver' },
      {
        article: 'Article 22',
        subject: 'Inviolabilité des locaux de la mission et obligation spéciale de protection par l’État accréditaire',
      },
      { article: 'Articles 24 et 27', subject: 'Inviolabilité des archives et protection de la valise diplomatique' },
      {
        article: 'Articles 29 et 31',
        subject: 'Inviolabilité de la personne de l’agent diplomatique et immunité de juridiction pénale et civile',
      },
      {
        article: 'Article 41',
        subject: 'Respect des lois de l’État accréditaire et devoir de non-immixtion dans ses affaires intérieures',
      },
    ],
    summary:
      'Pierre angulaire du droit diplomatique contemporain, la Convention de 1961 garantit l’exercice efficace des fonctions des missions diplomatiques en codifiant l’inviolabilité des ambassades, la liberté de communication, les immunités des agents et les remèdes propres au droit diplomatique (persona non grata, rupture des relations).',
    decisions: [icjTehranHostages],
    eventCategories: ['Diplomatie', 'Politique', 'Sécurité'],
    eventKeywords: ['ambassade', 'ambassadeur', 'diplomate', 'persona non grata', 'immunité diplomatique', 'expulsion'],
    countryNames: ['États-Unis', 'Iran'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['vccr-1963', 'un-charter'],
  },
  {
    id: 'vccr-1963',
    title: 'Convention de Vienne sur les relations consulaires',
    date: 'Adoptée le 24 avril 1963 · entrée en vigueur le 19 mars 1967',
    entryIntoForce: '1967-03-19',
    adoptedYear: 1963,
    institution:
      'Conférence des Nations unies sur les relations consulaires · dépositaire : Secrétaire général de l’ONU',
    matter: 'Relations diplomatiques et consulaires',
    status:
      'Traité multilatéral en vigueur. Un Protocole de signature facultative distinct régit le règlement obligatoire des différends devant la CIJ pour les États qui y sont parties.',
    officialText: 'https://legal.un.org/ilc/texts/instruments/english/conventions/9_2_1963.pdf',
    importantArticles: [
      { article: 'Article 5', subject: 'Catalogue des fonctions consulaires et assistance aux ressortissants' },
      { article: 'Article 31', subject: 'Inviolabilité des locaux consulaires selon les conditions de l’article' },
      {
        article: 'Article 36(1)',
        subject:
          'Communication avec les ressortissants de l’État d’envoi et notification consulaire sans retard en cas de détention',
      },
      {
        article: 'Articles 41 et 43',
        subject: 'Inviolabilité personnelle limitée et immunité fonctionnelle des fonctionnaires consulaires',
      },
      { article: 'Article 55', subject: 'Respect des lois et règlements de l’État de résidence' },
    ],
    summary:
      'La Convention de 1963 régit l’établissement des postes consulaires, leurs fonctions d’assistance administrative et de protection des nationaux à l’étranger, ainsi que le régime d’immunité fonctionnelle des agents consulaires, distinct de l’immunité personnelle plénière des diplomates.',
    decisions: [icjTehranHostages, icjLaGrand, icjAvena, diallo, icjJadhav],
    eventCategories: ['Diplomatie', 'Politique'],
    eventKeywords: ['consulat', 'consulaire', 'ressortissant détenu', 'protection consulaire'],
    countryNames: ['Allemagne', 'États-Unis', 'Mexique', 'Inde', 'Pakistan', 'Guinée', 'Congo-Kinshasa'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['vcdr-1961', 'iccpr-1966'],
  },
  {
    id: 'geneva-1949',
    title: 'Conventions de Genève du 12 août 1949 (I–IV)',
    date: 'Adoptées le 12 août 1949 · entrées en vigueur le 21 octobre 1950',
    entryIntoForce: '1950-10-21',
    adoptedYear: 1949,
    institution: 'Conférence diplomatique de Genève · dépositaire : Conseil fédéral suisse · base documentaire du CICR',
    matter: 'Droit international humanitaire',
    status:
      'Quatre traités universellement ratifiés et en vigueur. L’application dépend de la qualification juridique de la situation (conflit armé international, occupation ou conflit armé non international au sens de l’article 3 commun).',
    officialText: 'https://ihl-databases.icrc.org/en/ihl-treaties',
    importantArticles: [
      {
        article: 'Article 1 commun',
        subject: 'Engagement de respecter et faire respecter les Conventions en toutes circonstances',
      },
      {
        article: 'Article 2 commun',
        subject: 'Champ d’application aux conflits armés internationaux et à toute occupation totale ou partielle',
      },
      {
        article: 'Article 3 commun',
        subject: 'Garanties fondamentales minimales dans les conflits armés non internationaux',
      },
      { article: 'Convention III, articles 4 et 13', subject: 'Statut et traitement humain des prisonniers de guerre' },
      {
        article: 'Convention IV, articles 27, 49 et 147',
        subject: 'Protection des personnes civiles, interdiction des transferts forcés et infractions graves',
      },
    ],
    summary:
      'Les quatre Conventions de Genève protègent les personnes qui ne participent pas ou plus aux hostilités : blessés et malades sur terre (I), blessés, malades et naufragés en mer (II), prisonniers de guerre (III) et personnes civiles au pouvoir d’une partie adverse ou d’une puissance occupante (IV).',
    decisions: [armedActivities, icjNicaragua],
    eventCategories: ['Humanitaire', 'Sécurité'],
    eventKeywords: ['convention de genève', 'cicr', 'prisonnier de guerre', 'civil', 'conflit armé', 'occupation'],
    countryNames: ['Congo-Kinshasa', 'Ouganda', 'Nicaragua'],
    organizationIds: ['un', 'icj', 'icc'],
    relatedDocumentIds: ['ap-i-1977', 'ap-ii-1977', 'rome-statute-1998'],
  },
  {
    id: 'ap-i-1977',
    title:
      'Protocole additionnel I aux Conventions de Genève du 12 août 1949 relatif à la protection des victimes des conflits armés internationaux',
    date: 'Adopté le 8 juin 1977 · entré en vigueur le 7 décembre 1978',
    entryIntoForce: '1978-12-07',
    adoptedYear: 1977,
    institution:
      'Conférence diplomatique sur la réaffirmation et le développement du DIH · dépositaire : Conseil fédéral suisse',
    matter: 'Droit international humanitaire',
    status:
      'Traité en vigueur pour ses États parties; contrairement aux quatre Conventions de 1949, tous les États n’y sont pas parties, même si plusieurs règles de conduite des hostilités ont valeur coutumière.',
    officialText: 'https://ihl-databases.icrc.org/en/ihl-treaties/api-1977',
    importantArticles: [
      { article: 'Article 35', subject: 'Règles fondamentales limitant le choix des méthodes et moyens de guerre' },
      {
        article: 'Article 48',
        subject: 'Principe cardinal de distinction entre civils/biens civils et combattants/objectifs militaires',
      },
      {
        article: 'Articles 51–52',
        subject:
          'Protection de la population civile, interdiction des attaques sans discrimination et définition des objectifs militaires',
      },
      { article: 'Articles 57–58', subject: 'Précautions dans l’attaque et contre les effets des attaques' },
      {
        article: 'Article 75',
        subject: 'Garanties fondamentales accordées aux personnes au pouvoir d’une partie au conflit',
      },
    ],
    summary:
      'Le Protocole I fusionne et modernise le droit de Genève et le droit de La Haye pour les conflits armés internationaux en codifiant les principes de distinction, de proportionnalité et de précaution dans la conduite des hostilités ainsi que la protection des biens indispensables à la survie de la population civile.',
    decisions: [armedActivities, icjNuclearWeapons],
    eventCategories: ['Humanitaire', 'Sécurité'],
    eventKeywords: ['civils', 'bombardement', 'conflit armé international', 'droit humanitaire', 'proportionnalité'],
    countryNames: ['Congo-Kinshasa', 'Ouganda'],
    organizationIds: ['icc', 'icj'],
    relatedDocumentIds: ['geneva-1949', 'ap-ii-1977', 'rome-statute-1998'],
  },
  {
    id: 'ap-ii-1977',
    title:
      'Protocole additionnel II aux Conventions de Genève du 12 août 1949 relatif à la protection des victimes des conflits armés non internationaux',
    date: 'Adopté le 8 juin 1977 · entré en vigueur le 7 décembre 1978',
    entryIntoForce: '1978-12-07',
    adoptedYear: 1977,
    institution:
      'Conférence diplomatique sur la réaffirmation et le développement du DIH · dépositaire : Conseil fédéral suisse',
    matter: 'Droit international humanitaire',
    status:
      'Traité en vigueur pour ses États parties. Son seuil d’application matériel (contrôle territorial et commandement responsable, article 1) est plus exigeant que celui de l’article 3 commun.',
    officialText: 'https://ihl-databases.icrc.org/en/ihl-treaties/apii-1977',
    importantArticles: [
      {
        article: 'Article 1',
        subject: 'Champ d’application matériel et exclusion des tensions internes et troubles sporadiques',
      },
      { article: 'Article 4', subject: 'Garanties fondamentales et traitement humain' },
      { article: 'Articles 5–6', subject: 'Personnes privées de liberté et garanties des poursuites pénales' },
      {
        article: 'Articles 13–14',
        subject: 'Protection de la population civile et des biens indispensables à sa survie',
      },
      { article: 'Article 17', subject: 'Interdiction des déplacements forcés de la population civile' },
    ],
    summary:
      'Le Protocole II développe et complète l’article 3 commun aux Conventions de Genève sans modifier ses conditions propres d’application, en détaillant le régime protecteur des civils, des détenus, des blessés et du personnel médical dans les conflits armés non internationaux de haute intensité.',
    decisions: none,
    eventCategories: ['Humanitaire', 'Sécurité'],
    eventKeywords: ['conflit armé non international', 'guerre civile', 'déplacement forcé', 'groupe armé'],
    countryNames: [],
    organizationIds: ['icc'],
    relatedDocumentIds: ['geneva-1949', 'ap-i-1977', 'rome-statute-1998'],
  },
  {
    id: 'udhr-1948',
    title: 'Déclaration universelle des droits de l’homme',
    date: 'Adoptée le 10 décembre 1948 · résolution 217 A (III) de l’Assemblée générale',
    adoptedYear: 1948,
    institution: 'Assemblée générale des Nations unies (session de Paris)',
    matter: 'Droit international des droits de l’homme',
    status:
      'Déclaration adoptée par résolution de l’Assemblée générale (non traité). Socle de la Charte internationale des droits de l’homme avec les deux Pactes de 1966; plusieurs droits énoncés relèvent également du droit coutumier.',
    officialText: 'https://www.un.org/fr/about-us/universal-declaration-of-human-rights',
    importantArticles: [
      {
        article: 'Articles 1–2',
        subject: 'Liberté, égalité en dignité et en droits et principe de non-discrimination',
      },
      { article: 'Articles 3–5', subject: 'Droit à la vie, interdiction de l’esclavage et de la torture' },
      {
        article: 'Articles 9–11',
        subject: 'Interdiction de l’arrestation arbitraire, procès équitable et présomption d’innocence',
      },
      { article: 'Article 14', subject: 'Droit de chercher asile et de bénéficier de l’asile devant la persécution' },
      {
        article: 'Articles 18–20',
        subject: 'Libertés de pensée, de religion, d’opinion, d’expression et de réunion pacifique',
      },
      { article: 'Articles 22–26', subject: 'Droits économiques, sociaux, culturels et droit à l’éducation' },
    ],
    summary:
      'Proclamée à Paris le 10 décembre 1948 comme « idéal commun à atteindre par tous les peuples et toutes les nations », la DUDH articule pour la première fois dans un texte universel les libertés civiles et politiques et les droits économiques, sociaux et culturels, inspirant les conventions onusiennes et régionales ultérieures.',
    decisions: [icjTehranHostages],
    eventCategories: ['Politique', 'Humanitaire'],
    eventKeywords: ['droits humains', 'droits de l’homme', 'dudh', 'libertés fondamentales', 'dignité'],
    countryNames: [],
    organizationIds: ['un'],
    relatedDocumentIds: ['iccpr-1966', 'icescr-1966', 'echr-1950', 'achr-1969', 'achpr-1981'],
  },
  {
    id: 'cerd-1965',
    title: 'Convention internationale sur l’élimination de toutes les formes de discrimination raciale',
    date: 'Adoptée le 21 décembre 1965 · entrée en vigueur le 4 janvier 1969',
    entryIntoForce: '1969-01-04',
    adoptedYear: 1965,
    institution:
      'Assemblée générale des Nations unies · résolution 2106 A (XX) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité en vigueur pour ses États parties. Le contrôle est assuré par le Comité pour l’élimination de la discrimination raciale (CERD) et l’article 22 comporte une clause juridictionnelle vers la CIJ sous réserve des réserves formulées.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-2&chapter=4&clang=_fr',
    importantArticles: [
      {
        article: 'Article 1',
        subject: 'Définition de la discrimination raciale (race, couleur, ascendance, origine nationale ou ethnique)',
      },
      { article: 'Article 2', subject: 'Obligations étatiques d’éliminer la discrimination raciale sans délai' },
      { article: 'Article 4', subject: 'Condamnation et incrimination de l’incitation et des organisations racistes' },
      {
        article: 'Article 5',
        subject: 'Égalité devant la loi dans la jouissance des droits civils, politiques et socio-économiques',
      },
      {
        article: 'Articles 8 et 14',
        subject: 'Comité CERD et déclaration facultative pour les communications individuelles',
      },
      { article: 'Article 22', subject: 'Règlement des différends interétatiques et compétence de la CIJ' },
    ],
    summary:
      'Premier des grands traités onusiens spécialisés des droits humains, la CERD engage les États parties à prohiber et éliminer la discrimination raciale sous toutes ses formes et institue un système complet de rapports périodiques, de plaintes interétatiques et, sur option, de communications individuelles.',
    decisions: [icjGeorgiaRussia, icjQatarUae],
    eventCategories: ['Politique', 'Humanitaire'],
    eventKeywords: ['discrimination raciale', 'racisme', 'ségrégation', 'minorités', 'cerd'],
    countryNames: ['Géorgie', 'Russie', 'Qatar', 'Émirats arabes unis'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966'],
  },
  {
    id: 'iccpr-1966',
    title: 'Pacte international relatif aux droits civils et politiques',
    date: 'Adopté le 16 décembre 1966 · entré en vigueur le 23 mars 1976',
    entryIntoForce: '1976-03-23',
    adoptedYear: 1966,
    institution:
      'Assemblée générale des Nations unies · résolution 2200 A (XXI) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité en vigueur pour ses États parties. Complété par deux Protocoles facultatifs (communications individuelles devant le Comité des droits de l’homme, 1966; abolition de la peine de mort, 1989).',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-4&chapter=4&clang=_fr',
    importantArticles: [
      { article: 'Article 1', subject: 'Droit des peuples à disposer d’eux-mêmes' },
      {
        article: 'Articles 2 et 4',
        subject: 'Engagement de respecter et garantir les droits, recours utile et régime des dérogations',
      },
      { article: 'Articles 6–7', subject: 'Droit inhérent à la vie et interdiction absolue de la torture' },
      {
        article: 'Articles 9 et 14',
        subject: 'Liberté et sécurité de la personne, garanties en cas de détention et procès équitable',
      },
      {
        article: 'Articles 18–19 et 26',
        subject: 'Liberté de pensée et de religion, liberté d’expression et égalité devant la loi',
      },
      { article: 'Article 28', subject: 'Institution du Comité des droits de l’homme' },
    ],
    summary:
      'Le PIDCP traduit en obligations conventionnelles contraignantes les libertés civiles et politiques proclamées en 1948. Il encadre strictement les dérogations en cas de danger public exceptionnel (article 4), énumère des droits indérogeables et confie le suivi de sa mise en œuvre au Comité des droits de l’homme.',
    decisions: [diallo],
    eventCategories: ['Politique', 'Humanitaire', 'Sécurité'],
    eventKeywords: [
      'droits civils',
      'droits humains',
      'détention arbitraire',
      'liberté d’expression',
      'procès équitable',
    ],
    countryNames: ['Congo-Kinshasa', 'Guinée'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['udhr-1948', 'icescr-1966', 'cat-1984', 'echr-1950'],
  },
  {
    id: 'icescr-1966',
    title: 'Pacte international relatif aux droits économiques, sociaux et culturels',
    date: 'Adopté le 16 décembre 1966 · entré en vigueur le 3 janvier 1976',
    entryIntoForce: '1976-01-03',
    adoptedYear: 1966,
    institution:
      'Assemblée générale des Nations unies · résolution 2200 A (XXI) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité en vigueur pour ses États parties. Un Protocole facultatif adopté en 2008 et entré en vigueur en 2013 organise les communications individuelles pour les États qui l’ont ratifié.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-3&chapter=4&clang=_fr',
    importantArticles: [
      {
        article: 'Article 2(1)–(2)',
        subject: 'Agir au maximum des ressources disponibles en vue de la réalisation progressive sans discrimination',
      },
      { article: 'Articles 6–8', subject: 'Droit au travail, conditions de travail justes et liberté syndicale' },
      { article: 'Article 9', subject: 'Droit de toute personne à la sécurité sociale' },
      { article: 'Article 11', subject: 'Niveau de vie suffisant, alimentation, vêtement et logement' },
      {
        article: 'Article 12',
        subject: 'Droit de jouir du meilleur état de santé physique et mentale susceptible d’être atteint',
      },
      {
        article: 'Articles 13 et 15',
        subject: 'Droit à l’éducation et participation à la vie culturelle et au progrès scientifique',
      },
    ],
    summary:
      'Jumeau du PIDCP au sein de la Charte internationale des droits de l’homme, le PIDESC consacre les droits au travail, à la protection sociale, à un niveau de vie suffisant, à la santé, à l’éducation et à la culture, sous le contrôle du Comité des droits économiques, sociaux et culturels établi par l’ECOSOC.',
    decisions: none,
    eventCategories: ['Humanitaire', 'Économie', 'Politique'],
    eventKeywords: ['santé', 'éducation', 'alimentation', 'logement', 'droits sociaux', 'syndicat'],
    countryNames: [],
    organizationIds: ['un', 'ilo', 'who', 'unesco'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966'],
  },
  {
    id: 'cedaw-1979',
    title: 'Convention sur l’élimination de toutes les formes de discrimination à l’égard des femmes',
    date: 'Adoptée le 18 décembre 1979 · entrée en vigueur le 3 septembre 1981',
    entryIntoForce: '1981-09-03',
    adoptedYear: 1979,
    institution: 'Assemblée générale des Nations unies · résolution 34/180 · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité en vigueur pour ses États parties, assorti de nombreuses réserves dont la compatibilité avec l’objet et le but du traité (article 28) est suivie par le Comité CEDAW. Protocole facultatif de 1999 entré en vigueur en 2000.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-8&chapter=4&clang=_fr',
    importantArticles: [
      { article: 'Article 1', subject: 'Définition de la discrimination à l’égard des femmes' },
      {
        article: 'Articles 2–3',
        subject: 'Engagements constitutionnels, législatifs et juridictionnels d’éliminer la discrimination',
      },
      {
        article: 'Article 4',
        subject: 'Légitimité des mesures temporaires spéciales visant à accélérer l’égalité de fait',
      },
      {
        article: 'Articles 7–9',
        subject: 'Droits politiques, représentation internationale et égalité en matière de nationalité',
      },
      {
        article: 'Articles 10–12 et 16',
        subject: 'Égalité dans l’éducation, l’emploi, l’accès aux soins et les relations familiales',
      },
      {
        article: 'Article 17',
        subject: 'Institution du Comité pour l’élimination de la discrimination à l’égard des femmes',
      },
    ],
    summary:
      'La CEDAW engage les États parties à garantir l’égalité réelle entre les femmes et les hommes dans la sphère publique, économique, civile et familiale. Son Comité supervise les rapports nationaux et, pour les États parties au Protocole facultatif de 1999, examine des communications individuelles et conduit des enquêtes.',
    decisions: none,
    eventCategories: ['Politique', 'Humanitaire'],
    eventKeywords: ['droits des femmes', 'égalité des genres', 'cedaw', 'discrimination envers les femmes'],
    countryNames: [],
    organizationIds: ['un'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966', 'icescr-1966'],
  },
  {
    id: 'cat-1984',
    title: 'Convention contre la torture et autres peines ou traitements cruels, inhumains ou dégradants',
    date: 'Adoptée le 10 décembre 1984 · entrée en vigueur le 26 juin 1987',
    entryIntoForce: '1987-06-26',
    adoptedYear: 1984,
    institution: 'Assemblée générale des Nations unies · résolution 39/46 · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité en vigueur pour ses États parties. Complété par le Protocole facultatif de 2002 (OPCAT, entré en vigueur en 2006) établissant un système de visites préventives des lieux de détention.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-9&chapter=4&clang=_fr',
    importantArticles: [
      {
        article: 'Article 1',
        subject: 'Définition conventionnelle de la torture impliquant un agent public ou son consentement',
      },
      {
        article: 'Article 2',
        subject: 'Exclusion absolue de toute circonstance exceptionnelle (guerre, urgence) ou d’un ordre supérieur',
      },
      {
        article: 'Article 3',
        subject: 'Interdiction d’expulser, refouler ou extrader vers un État présentant un risque de torture',
      },
      {
        article: 'Articles 5–7',
        subject: 'Compétence pénale universelle obligatoire et règle aut dedere aut judicare (extrader ou poursuivre)',
      },
      {
        article: 'Article 15',
        subject: 'Exclusion de toute déclaration obtenue par la torture comme élément de preuve',
      },
      {
        article: 'Articles 17 et 30',
        subject: 'Comité contre la torture et clause de règlement des différends (arbitrage puis CIJ)',
      },
    ],
    summary:
      'La Convention de 1984 combine protection des droits humains et coopération pénale répressive : elle interdit absolument la torture, prohibe le refoulement vers un risque de torture et oblige tout État partie sur le territoire duquel se trouve un auteur présumé à l’extrader ou à soumettre l’affaire à ses autorités de poursuite.',
    decisions: [icjBelgiumSenegal],
    eventCategories: ['Humanitaire', 'Sécurité', 'Politique'],
    eventKeywords: ['torture', 'mauvais traitements', 'détention', 'extradition', 'non-refoulement'],
    countryNames: ['Belgique', 'Sénégal'],
    organizationIds: ['un', 'icj'],
    relatedDocumentIds: ['iccpr-1966', 'icpped-2006', 'refugee-convention-1951'],
  },
  {
    id: 'crc-1989',
    title: 'Convention relative aux droits de l’enfant',
    date: 'Adoptée le 20 novembre 1989 · entrée en vigueur le 2 septembre 1990',
    entryIntoForce: '1990-09-02',
    adoptedYear: 1989,
    institution: 'Assemblée générale des Nations unies · résolution 44/25 · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité des droits humains comptant le plus grand nombre d’États parties (196 États parties). Complété par trois Protocoles facultatifs (conflits armés, 2000; vente d’enfants, 2000; procédure de communications, 2011).',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-11&chapter=4&clang=_fr',
    importantArticles: [
      {
        article: 'Article 1',
        subject: 'Définition de l’enfant (tout être humain âgé de moins de dix-huit ans, sauf majorité antérieure)',
      },
      { article: 'Article 2', subject: 'Respect et garantie des droits sans aucune discrimination' },
      { article: 'Article 3(1)', subject: 'Intérêt supérieur de l’enfant comme considération primordiale' },
      { article: 'Article 6', subject: 'Droit inhérent à la vie, à la survie et au développement de l’enfant' },
      {
        article: 'Article 12',
        subject: 'Droit de l’enfant d’exprimer librement son opinion sur toute question l’intéressant',
      },
      {
        article: 'Articles 37–38',
        subject: 'Protection contre la torture, encadrement de la détention et protection dans les conflits armés',
      },
    ],
    summary:
      'La CIDE reconnaît l’enfant comme sujet à part entière de droits civils, économiques, sociaux et culturels, structurés autour de quatre principes directeurs : la non-discrimination, l’intérêt supérieur de l’enfant, le droit à la vie et au développement, et la prise en compte de la parole de l’enfant.',
    decisions: [lubanga],
    eventCategories: ['Humanitaire', 'Politique', 'Sécurité'],
    eventKeywords: ['droits de l’enfant', 'enfants soldats', 'mineurs', 'protection de l’enfance'],
    countryNames: ['Congo-Kinshasa'],
    organizationIds: ['un', 'icc'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966', 'icescr-1966'],
  },
  {
    id: 'crpd-2006',
    title: 'Convention relative aux droits des personnes handicapées',
    date: 'Adoptée le 13 décembre 2006 · entrée en vigueur le 3 mai 2008',
    entryIntoForce: '2008-05-03',
    adoptedYear: 2006,
    institution: 'Assemblée générale des Nations unies · résolution 61/106 · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité en vigueur pour ses Parties (États et l’Union européenne, première convention onusienne des droits humains ouverte aux organisations d’intégration régionale en vertu de son article 44).',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-15&chapter=4&clang=_fr',
    importantArticles: [
      {
        article: 'Articles 1 et 3',
        subject: 'Objet et principes généraux : dignité, autonomie individuelle, non-discrimination et inclusion',
      },
      {
        article: 'Article 5',
        subject: 'Égalité devant la loi et obligation de prendre toutes mesures d’aménagement raisonnable',
      },
      {
        article: 'Article 9',
        subject: 'Accessibilité de l’environnement physique, des transports, de l’information et des services',
      },
      {
        article: 'Article 12',
        subject: 'Reconnaissance de la personnalité et de la capacité juridiques dans des conditions d’égalité',
      },
      {
        article: 'Articles 19 et 24',
        subject: 'Autonomie de vie et inclusion dans la société; droit à un système d’éducation inclusif',
      },
    ],
    summary:
      'La CDPH consacre le passage d’une approche médicale ou caritative à une approche fondée sur les droits humains et l’élimination des barrières environnementales et sociales entravant la pleine et effective participation des personnes handicapées à la société sur la base de l’égalité avec les autres.',
    decisions: none,
    eventCategories: ['Politique', 'Humanitaire'],
    eventKeywords: ['handicap', 'accessibilité', 'inclusion', 'personnes handicapées'],
    countryNames: [],
    organizationIds: ['un', 'eu'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966', 'icescr-1966'],
  },
  {
    id: 'icpped-2006',
    title: 'Convention internationale pour la protection de toutes les personnes contre les disparitions forcées',
    date: 'Adoptée le 20 décembre 2006 · entrée en vigueur le 23 décembre 2010',
    entryIntoForce: '2010-12-23',
    adoptedYear: 2006,
    institution: 'Assemblée générale des Nations unies · résolution 61/177 · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité en vigueur pour ses États parties. Le Comité des disparitions forcées (articles 26 et suivants) assure l’examen des rapports, les demandes d’action d’urgence et, sur déclaration, les communications.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-16&chapter=4&clang=_fr',
    importantArticles: [
      { article: 'Article 1', subject: 'Droit absolu et indérogeable de ne pas être soumis à une disparition forcée' },
      {
        article: 'Article 2',
        subject:
          'Définition de la disparition forcée (privation de liberté suivie du déni ou de la dissimulation du sort)',
      },
      {
        article: 'Article 5',
        subject: 'Qualification de la pratique généralisée ou systématique comme crime contre l’humanité',
      },
      { article: 'Articles 9–11', subject: 'Compétence pénale et obligation d’extrader ou de poursuivre' },
      {
        article: 'Articles 16–17',
        subject: 'Non-refoulement face à un risque de disparition forcée et interdiction de la détention secrète',
      },
      {
        article: 'Articles 24 et 30',
        subject: 'Droit des victimes à la vérité et à la réparation; demandes d’action d’urgence au Comité',
      },
    ],
    summary:
      'Cette Convention comble une lacune du droit conventionnel universel en érigeant en droit autonome l’interdiction absolue de la disparition forcée et de la détention au secret, tout en imposant la tenue de registres officiels des détenus et la reconnaissance du droit à la vérité pour les proches.',
    decisions: none,
    eventCategories: ['Humanitaire', 'Sécurité', 'Politique'],
    eventKeywords: ['disparition forcée', 'personnes disparues', 'détention secrète', 'enlèvement'],
    countryNames: [],
    organizationIds: ['un', 'icc'],
    relatedDocumentIds: ['cat-1984', 'iccpr-1966', 'rome-statute-1998'],
  },
  {
    id: 'echr-1950',
    title: 'Convention de sauvegarde des droits de l’homme et des libertés fondamentales',
    date: 'Signée à Rome le 4 novembre 1950 · entrée en vigueur le 3 septembre 1953',
    entryIntoForce: '1953-09-03',
    adoptedYear: 1950,
    institution: 'Conseil de l’Europe · dépositaire : Secrétaire général du Conseil de l’Europe',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité régional en vigueur liant les 46 États membres du Conseil de l’Europe, complété par ses Protocoles matériels et amendé notamment par les Protocoles n° 11, 14 et 15.',
    officialText: 'https://www.echr.coe.int/documents/d/echr/convention_fra',
    importantArticles: [
      {
        article: 'Article 1',
        subject:
          'Obligation de reconnaître les droits et libertés à toute personne relevant de la juridiction des États parties',
      },
      {
        article: 'Articles 2–3',
        subject: 'Droit à la vie et interdiction de la torture et des traitements inhumains ou dégradants',
      },
      { article: 'Articles 5–6', subject: 'Droit à la liberté et à la sûreté; droit à un procès équitable' },
      {
        article: 'Articles 8–11',
        subject: 'Vie privée et familiale, liberté de pensée et de religion, liberté d’expression et de réunion',
      },
      { article: 'Article 15', subject: 'Dérogation en cas d’état d’urgence et noyau indérogeable' },
      {
        article: 'Articles 19, 34 et 46',
        subject:
          'Cour européenne des droits de l’homme, droit de recours individuel obligatoire et exécution des arrêts',
      },
    ],
    summary:
      'Instrument phare du Conseil de l’Europe (distinct du droit de l’Union européenne), la CEDH a instauré un contrôle juridictionnel permanent à Strasbourg ouvert directement aux individus après épuisement des voies de recours internes, sous la surveillance d’exécution du Comité des Ministres.',
    decisions: [ecthrSoering],
    eventCategories: ['Politique', 'Humanitaire'],
    eventKeywords: ['cour européenne des droits de l’homme', 'cedh', 'strasbourg', 'conseil de l’europe'],
    countryNames: ['Royaume-Uni'],
    organizationIds: ['coe', 'ecthr'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966', 'achr-1969', 'achpr-1981'],
  },
  {
    id: 'achr-1969',
    title: 'Convention américaine relative aux droits de l’homme (Pacte de San José)',
    date: 'Adoptée à San José le 22 novembre 1969 · entrée en vigueur le 18 juillet 1978',
    entryIntoForce: '1978-07-18',
    adoptedYear: 1969,
    institution:
      'Conférence spécialisée interaméricaine sur les droits de l’homme · dépositaire : Secrétariat général de l’OEA',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité régional en vigueur entre ses États parties au sein des Amériques. La compétence contentieuse de la Cour interaméricaine requiert une déclaration spécifique ou un accord spécial au titre de l’article 62.',
    officialText: 'https://treaties.un.org/doc/Publication/UNTS/Volume%201144/volume-1144-I-17955-French.pdf',
    importantArticles: [
      {
        article: 'Articles 1–2',
        subject:
          'Obligation de respecter et garantir le libre et plein exercice des droits et mesures de droit interne',
      },
      { article: 'Articles 4–5', subject: 'Droit à la vie et droit à l’intégrité physique, psychique et morale' },
      {
        article: 'Articles 7–8 et 25',
        subject: 'Liberté personnelle, garanties judiciaires et droit à un recours judiciaire effectif',
      },
      { article: 'Article 13', subject: 'Liberté de pensée et d’expression et interdiction de la censure préalable' },
      {
        article: 'Article 27',
        subject:
          'Suspension des garanties en situation d’urgence et garanties judiciaires indispensables non dérogeables',
      },
      {
        article: 'Articles 33, 44 et 62',
        subject:
          'Commission et Cour interaméricaines des droits de l’homme, pétitions individuelles et compétence contentieuse',
      },
    ],
    summary:
      'Pilier conventionnel du système interaméricain de protection des droits humains, le Pacte de San José articule le rôle quasi juridictionnel de la Commission interaméricaine (ouverte aux pétitions individuelles) et la fonction contentieuse et consultative de la Cour interaméricaine des droits de l’homme siégeant à San José.',
    decisions: none,
    eventCategories: ['Politique', 'Humanitaire'],
    eventKeywords: ['cour interaméricaine', 'commission interaméricaine', 'pacte de san josé', 'amériques'],
    countryNames: ['Costa Rica'],
    organizationIds: ['oas', 'iachr-court'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966', 'echr-1950', 'achpr-1981'],
  },
  {
    id: 'achpr-1981',
    title: 'Charte africaine des droits de l’homme et des peuples (Charte de Banjul)',
    date: 'Adoptée à Nairobi le 27 juin 1981 · entrée en vigueur le 21 octobre 1986',
    entryIntoForce: '1986-10-21',
    adoptedYear: 1981,
    institution: 'Organisation de l’unité africaine (aujourd’hui Union africaine)',
    matter: 'Droit international des droits de l’homme',
    status:
      'Traité régional en vigueur sur le continent africain. Complété notamment par le Protocole d’Ouagadougou de 1998 instituant la Cour africaine des droits de l’homme et des peuples et le Protocole de Maputo de 2003 sur les droits des femmes.',
    officialText: 'https://au.int/fr/treaties/charte-africaine-des-droits-de-lhomme-et-des-peuples',
    importantArticles: [
      { article: 'Articles 1–2', subject: 'Obligations des États parties et jouissance des droits sans distinction' },
      {
        article: 'Articles 4–7',
        subject:
          'Inviolabilité de la vie humaine, dignité, liberté personnelle et droit à ce que sa cause soit entendue',
      },
      {
        article: 'Articles 12(4) et 14',
        subject: 'Encadrement légal de l’expulsion des étrangers légalement admis et droit de propriété',
      },
      { article: 'Articles 15–17', subject: 'Droit au travail, droit à la santé et droit à l’éducation' },
      {
        article: 'Articles 19–24',
        subject:
          'Droits des peuples : autodétermination, libre disposition des ressources naturelles, développement, paix et environnement',
      },
      {
        article: 'Articles 27–30',
        subject: 'Devoirs de l’individu et création de la Commission africaine des droits de l’homme et des peuples',
      },
    ],
    summary:
      'La Charte de Banjul présente la particularité originale de réunir dans un même instrument contraignant et sans clause générale de dérogation les droits civils et politiques, les droits économiques, sociaux et culturels, les droits collectifs des peuples (dont l’environnement et le développement) et les devoirs de l’individu.',
    decisions: [diallo],
    eventCategories: ['Politique', 'Humanitaire'],
    eventKeywords: ['charte africaine', 'commission africaine', 'droits des peuples', 'union africaine'],
    countryNames: ['Guinée', 'Congo-Kinshasa'],
    organizationIds: ['au', 'icj'],
    relatedDocumentIds: ['udhr-1948', 'iccpr-1966', 'icescr-1966', 'echr-1950', 'achr-1969'],
  },
  {
    id: 'refugee-convention-1951',
    title: 'Convention relative au statut des réfugiés',
    date: 'Adoptée à Genève le 28 juillet 1951 · entrée en vigueur le 22 avril 1954',
    entryIntoForce: '1954-04-22',
    adoptedYear: 1951,
    institution:
      'Conférence de plénipotentiaires des Nations unies sur le statut des réfugiés et des apatrides · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit des réfugiés',
    status:
      'Traité multilatéral en vigueur. Sa limitation temporelle initiale (« événements survenus avant le 1er janvier 1951 ») a été levée pour les États parties au Protocole de 1967.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=V-2&chapter=5&clang=_fr',
    importantArticles: [
      {
        article: 'Article 1',
        subject:
          'Définition du réfugié (crainte avec raison d’être persécuté) et clauses de cessation et d’exclusion (1C à 1F)',
      },
      {
        article: 'Article 3',
        subject: 'Application sans discrimination quant à la race, la religion ou le pays d’origine',
      },
      {
        article: 'Articles 17–24',
        subject: 'Statut social, emploi rémunéré, enseignement public et législation du travail',
      },
      {
        article: 'Article 31',
        subject:
          'Non-application de sanctions pénales du fait de l’entrée ou du séjour irréguliers sous les conditions de l’article',
      },
      {
        article: 'Article 33',
        subject:
          'Défense d’expulsion et de refoulement vers les frontières de territoires où la vie ou la liberté serait menacée',
      },
      {
        article: 'Article 35',
        subject:
          'Coopération des États contractants avec le Haut-Commissariat des Nations unies pour les réfugiés (HCR)',
      },
    ],
    summary:
      'Texte fondateur de la protection internationale des réfugiés, la Convention de Genève de 1951 définit la qualité de réfugié, fixe le catalogue des droits civils, économiques et administratifs attachés à ce statut et consacre à son article 33 le principe fondamental de non-refoulement.',
    decisions: none,
    eventCategories: ['Humanitaire', 'Politique'],
    eventKeywords: ['réfugié', 'asile', 'non-refoulement', 'hcr', 'déplacés', 'persécution'],
    countryNames: [],
    organizationIds: ['un', 'unhcr'],
    relatedDocumentIds: ['refugee-protocol-1967', 'udhr-1948', 'cat-1984'],
  },
  {
    id: 'refugee-protocol-1967',
    title: 'Protocole relatif au statut des réfugiés',
    date: 'Adopté à New York le 31 janvier 1967 · entré en vigueur le 4 octobre 1967',
    entryIntoForce: '1967-10-04',
    adoptedYear: 1967,
    institution:
      'Assemblée générale des Nations unies (résolution 2198 (XXI)) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit des réfugiés',
    status:
      'Traité autonome en vigueur. Un État peut adhérer au Protocole de 1967 sans être formellement partie à la Convention de 1951, s’engageant alors à appliquer les articles 2 à 34 de la Convention.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=V-5&chapter=5&clang=_fr',
    importantArticles: [
      {
        article: 'Article I(2)–(3)',
        subject:
          'Suppression de la date butoir du 1er janvier 1951 et universalisation géographique (sauf déclarations antérieures maintenues)',
      },
      { article: 'Article II', subject: 'Coopération des autorités nationales avec les Nations unies et le HCR' },
      { article: 'Article IV', subject: 'Règlement des différends d’interprétation ou d’application devant la CIJ' },
      { article: 'Article V', subject: 'Ouverture à l’adhésion au nom de tous les États' },
    ],
    summary:
      'Le Protocole de New York de 1967 a donné une portée temporelle et géographique universelle au régime de Genève de 1951, initialement conçu après la Seconde Guerre mondiale, permettant la protection conventionnelle des nouvelles situations de réfugiés à travers le monde.',
    decisions: none,
    eventCategories: ['Humanitaire', 'Politique'],
    eventKeywords: ['réfugiés', 'droit d’asile', 'protocole de 1967', 'hcr', 'protection internationale'],
    countryNames: [],
    organizationIds: ['un', 'unhcr'],
    relatedDocumentIds: ['refugee-convention-1951', 'udhr-1948'],
  },
  {
    id: 'genocide-convention-1948',
    title: 'Convention pour la prévention et la répression du crime de génocide',
    date: 'Adoptée le 9 décembre 1948 · entrée en vigueur le 12 janvier 1951',
    entryIntoForce: '1951-01-12',
    adoptedYear: 1948,
    institution:
      'Assemblée générale des Nations unies · résolution 260 A (III) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit pénal international',
    status:
      'Traité en vigueur pour ses États parties. L’article IX attribue compétence à la CIJ pour les différends relatifs à l’interprétation, l’application ou l’exécution de la Convention, sous réserve des réserves valides à cet article.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=IV-1&chapter=4&clang=_fr',
    importantArticles: [
      {
        article: 'Article I',
        subject: 'Qualification de crime du droit des gens et engagement de prévenir et de punir le génocide',
      },
      {
        article: 'Article II',
        subject:
          'Définition du génocide : cinq catégories d’actes commis dans l’intention de détruire, en tout ou en partie, un groupe national, ethnique, racial ou religieux',
      },
      {
        article: 'Article III',
        subject: 'Actes punissables : génocide, entente, incitation directe et publique, tentative et complicité',
      },
      {
        article: 'Articles IV et VI',
        subject: 'Punition des auteurs quelle que soit leur qualité officielle et juridictions compétentes',
      },
      {
        article: 'Articles VIII–IX',
        subject: 'Saisine des organes compétents de l’ONU et compétence contentieuse de la CIJ',
      },
    ],
    summary:
      'Premier traité des droits humains et du droit pénal international adopté par l’Assemblée générale de l’ONU, la Convention de 1948 définit strictement le crime de génocide par son intention spécifique (dolus specialis) et articule à la fois la répression pénale des individus et les obligations internationales des États.',
    decisions: [icjGambiaMyanmar, genocideBosnia],
    eventCategories: ['Humanitaire', 'Sécurité'],
    eventKeywords: ['génocide', 'crime de masse', 'intention génocidaire', 'convention sur le génocide'],
    countryNames: ['Bosnie-Herzégovine', 'Serbie'],
    organizationIds: ['un', 'icj', 'icc'],
    relatedDocumentIds: ['rome-statute-1998', 'arsiwa-2001', 'geneva-1949'],
  },
  {
    id: 'rome-statute-1998',
    title: 'Statut de Rome de la Cour pénale internationale',
    date: 'Adopté le 17 juillet 1998 · entré en vigueur le 1er juillet 2002',
    entryIntoForce: '2002-07-01',
    adoptedYear: 1998,
    institution:
      'Conférence diplomatique de plénipotentiaires des Nations unies à Rome · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit pénal international',
    status:
      'Traité constitutif en vigueur (125 États parties en décembre 2026; les retraits notifiés en vertu de l’article 127 ne prennent effet qu’un an après réception de la notification par le dépositaire).',
    officialText: 'https://www.icc-cpi.int/publications/core-legal-texts/rome-statute-international-criminal-court',
    importantArticles: [
      {
        article: 'Articles 5–8 bis',
        subject: 'Génocide, crimes contre l’humanité, crimes de guerre et crime d’agression',
      },
      {
        article: 'Articles 11–13',
        subject: 'Compétence temporelle, conditions préalables (territoire ou nationalité) et modes de saisine',
      },
      {
        article: 'Article 17',
        subject: 'Recevabilité et principe de complémentarité vis-à-vis des juridictions nationales',
      },
      {
        article: 'Articles 25, 27 et 28',
        subject:
          'Responsabilité pénale individuelle, défaut de pertinence de la qualité officielle et responsabilité des chefs militaires',
      },
      {
        article: 'Articles 86 et 89',
        subject: 'Obligation générale de coopérer des États parties et remise de personnes à la Cour',
      },
      {
        article: 'Article 127',
        subject: 'Régime du retrait (préavis d’un an et maintien des obligations pour les procédures déjà engagées)',
      },
    ],
    summary:
      'Le Statut de Rome institue la première juridiction pénale internationale permanente chargée de juger des personnes physiques pour les crimes les plus graves touchant la communauté internationale. Fondée sur la complémentarité, la CPI n’exerce pas une compétence universelle et se distingue de la CIJ, qui ne juge que des différends entre États.',
    decisions: [lubanga],
    eventCategories: ['Sécurité', 'Humanitaire', 'Politique'],
    eventKeywords: [
      'cour pénale internationale',
      'cpi',
      'icc',
      'crime de guerre',
      'crime contre l’humanité',
      'mandat d’arrêt',
      'statut de rome',
    ],
    countryNames: ['Congo-Kinshasa'],
    organizationIds: ['icc', 'un'],
    relatedDocumentIds: ['genocide-convention-1948', 'geneva-1949', 'ap-i-1977', 'ap-ii-1977'],
  },
  {
    id: 'untoc-2000',
    title: 'Convention des Nations unies contre la criminalité transnationale organisée (Convention de Palerme)',
    date: 'Adoptée le 15 novembre 2000 · entrée en vigueur le 29 septembre 2003',
    entryIntoForce: '2003-09-29',
    adoptedYear: 2000,
    institution: 'Assemblée générale des Nations unies · résolution 55/25 · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit pénal international',
    status:
      'Traité en vigueur à participation quasi universelle, complété par trois Protocoles additionnels (traite des personnes, trafic illicite de migrants et fabrication/trafic illicites d’armes à feu) ayant chacun leur propre état des parties.',
    officialText: 'https://www.unodc.org/documents/treaties/UNTOC/Publications/TOC%20Convention/TOCebook-f.pdf',
    importantArticles: [
      {
        article: 'Articles 2–3',
        subject: 'Définition du groupe criminel organisé et critère de transnationalité des infractions graves',
      },
      {
        article: 'Articles 5–6, 8 et 23',
        subject:
          'Incrimination de la participation à un groupe criminel, du blanchiment, de la corruption et de l’entrave à la justice',
      },
      { article: 'Articles 12–14', subject: 'Confiscation, saisie et disposition des produits du crime' },
      { article: 'Articles 16 et 18', subject: 'Extradition et entraide judiciaire internationale' },
      { article: 'Articles 19–20', subject: 'Enquêtes conjointes et techniques spéciales d’enquête' },
    ],
    summary:
      'La Convention de Palerme harmonise les incriminations relatives aux réseaux criminels organisés et fournit une base juridique opérationnelle directe d’extradition, d’entraide judiciaire, de gel et de confiscation transfrontières des avoirs criminels entre États parties, sous l’appui de l’ONUDC.',
    decisions: none,
    eventCategories: ['Sécurité', 'Politique', 'Économie'],
    eventKeywords: [
      'criminalité organisée',
      'blanchiment',
      'extradition',
      'traite des êtres humains',
      'trafic',
      'interpol',
    ],
    countryNames: ['Italie'],
    organizationIds: ['un', 'interpol'],
    relatedDocumentIds: ['uncac-2003', 'att-2013'],
  },
  {
    id: 'uncac-2003',
    title: 'Convention des Nations unies contre la corruption (Convention de Mérida)',
    date: 'Adoptée le 31 octobre 2003 · entrée en vigueur le 14 décembre 2005',
    entryIntoForce: '2005-12-14',
    adoptedYear: 2003,
    institution: 'Assemblée générale des Nations unies · résolution 58/4 · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit pénal international',
    status:
      'Seul instrument universel juridiquement contraignant contre la corruption en vigueur, doté d’un Mécanisme d’examen de l’application par les pairs sous l’égide de la Conférence des États parties.',
    officialText: 'https://www.unodc.org/documents/brussels/UN_Convention_Against_Corruption.pdf',
    importantArticles: [
      {
        article: 'Chapitre II (articles 5–14)',
        subject: 'Politiques préventives, organes anticorruption, marchés publics et prévention du blanchiment',
      },
      {
        article: 'Chapitre III (articles 15–25)',
        subject:
          'Incrimination de la corruption d’agents publics nationaux et étrangers, du détournement de biens et du trafic d’influence',
      },
      {
        article: 'Chapitre IV (articles 43–50)',
        subject: 'Coopération internationale, extradition et entraide judiciaire pénale',
      },
      {
        article: 'Chapitre V (articles 51–59)',
        subject: 'Recouvrement et restitution des avoirs détournés érigés en principe fondamental de la Convention',
      },
      { article: 'Article 63', subject: 'Conférence des États parties à la Convention' },
    ],
    summary:
      'La Convention de Mérida couvre cinq volets complémentaires : la prévention dans les sphères publique et privée, l’incrimination pénale, la coopération judiciaire internationale, l’assistance technique et surtout un chapitre novateur consacré à la restitution transfrontière des avoirs publics détournés.',
    decisions: none,
    eventCategories: ['Politique', 'Économie', 'Diplomatie'],
    eventKeywords: ['corruption', 'avoirs détournés', 'blanchiment', 'entraide judiciaire', 'transparence'],
    countryNames: ['Mexique'],
    organizationIds: ['un', 'interpol', 'oecd', 'world-bank', 'imf'],
    relatedDocumentIds: ['untoc-2000'],
  },
  {
    id: 'npt-1968',
    title: 'Traité sur la non-prolifération des armes nucléaires (TNP)',
    date: 'Ouvert à la signature le 1er juillet 1968 · entré en vigueur le 5 mars 1970',
    entryIntoForce: '1970-03-05',
    adoptedYear: 1968,
    institution: 'Comité des dix-huit puissances sur le désarmement · dépositaires : États-Unis, Royaume-Uni et Russie',
    matter: 'Désarmement et maîtrise des armements',
    status:
      'Traité en vigueur, prorogé pour une durée indéfinie le 11 mai 1995 par la Conférence d’examen et de prorogation des Parties au Traité.',
    officialText: 'https://disarmament.unoda.org/wmd/nuclear/npt/',
    importantArticles: [
      {
        article: 'Articles I–II',
        subject: 'Engagements réciproques de non-transfert et de non-acquisition d’armes nucléaires',
      },
      {
        article: 'Article III',
        subject: 'Soumission des matières nucléaires pacifiques des États non dotés aux garanties de l’AIEA',
      },
      {
        article: 'Article IV',
        subject: 'Droit inaliénable à la recherche, la production et l’utilisation pacifiques de l’énergie nucléaire',
      },
      {
        article: 'Article VI',
        subject:
          'Engagement de poursuivre de bonne foi des négociations sur des mesures efficaces de désarmement nucléaire',
      },
      {
        article: 'Article X',
        subject: 'Droit de retrait pour événements extraordinaires avec préavis de trois mois au Conseil de sécurité',
      },
    ],
    summary:
      'Clé de voûte du régime international de non-prolifération nucléaire, le TNP repose sur trois piliers indissociables : la non-prolifération vérifiée par le système de garanties de l’AIEA, la coopération pour les usages civils pacifiques de l’énergie atomique et l’engagement de négocier le désarmement nucléaire.',
    decisions: [icjNuclearWeapons],
    eventCategories: ['Sécurité', 'Diplomatie'],
    eventKeywords: ['nucléaire', 'non-prolifération', 'tnp', 'aiea', 'enrichissement', 'désarmement'],
    countryNames: [],
    organizationIds: ['un', 'iaea', 'icj'],
    relatedDocumentIds: ['tpnw-2017', 'bwc-1972', 'cwc-1993'],
  },
  {
    id: 'bwc-1972',
    title:
      'Convention sur l’interdiction de la mise au point, de la fabrication et du stockage des armes bactériologiques (biologiques) ou à toxines et sur leur destruction',
    date: 'Ouverte à la signature le 10 avril 1972 · entrée en vigueur le 26 mars 1975',
    entryIntoForce: '1975-03-26',
    adoptedYear: 1972,
    institution: 'Conférence du Comité du désarmement · dépositaires : États-Unis, Royaume-Uni et Russie',
    matter: 'Désarmement et maîtrise des armements',
    status:
      'Traité multilatéral en vigueur interdisant intégralement une catégorie entière d’armes de destruction massive. Il ne comporte pas d’organisation autonome d’inspection comparable à l’OIAC.',
    officialText: 'https://ihl-databases.icrc.org/en/ihl-treaties/bwc-1972',
    importantArticles: [
      {
        article: 'Article I',
        subject:
          'Interdiction de mettre au point, fabriquer, stocker ou acquérir des agents biologiques ou toxines sans justification pacifique',
      },
      { article: 'Article II', subject: 'Destruction des stocks ou conversion à des fins exclusivement pacifiques' },
      { article: 'Articles III–IV', subject: 'Interdiction de transfert et mesures nationales d’interdiction interne' },
      {
        article: 'Articles V–VI',
        subject: 'Consultations mutuelles et dépôt d’une plainte auprès du Conseil de sécurité de l’ONU',
      },
      {
        article: 'Article X',
        subject: 'Coopération scientifique et échanges technologiques à des fins pacifiques et prophylactiques',
      },
    ],
    summary:
      'Complétant le Protocole de Genève de 1925 qui prohibait l’emploi en temps de guerre, la Convention de 1972 interdit en amont la mise au point, la production, le stockage et le transfert des armes biologiques et à toxines, tout en préservant la recherche médicale et biologique pacifique.',
    decisions: none,
    eventCategories: ['Sécurité', 'Diplomatie'],
    eventKeywords: ['armes biologiques', 'biosécurité', 'toxines', 'désarmement'],
    countryNames: [],
    organizationIds: ['un', 'who'],
    relatedDocumentIds: ['cwc-1993', 'npt-1968', 'geneva-1949'],
  },
  {
    id: 'cwc-1993',
    title:
      'Convention sur l’interdiction de la mise au point, de la fabrication, du stockage et de l’emploi des armes chimiques et sur leur destruction',
    date: 'Ouverte à la signature à Paris le 13 janvier 1993 · entrée en vigueur le 29 avril 1997',
    entryIntoForce: '1997-04-29',
    adoptedYear: 1993,
    institution:
      'Conférence du désarmement · dépositaire : Secrétaire général de l’ONU · mise en œuvre : OIAC (La Haye)',
    matter: 'Désarmement et maîtrise des armements',
    status:
      'Traité quasi universel en vigueur (193 États parties), doté d’un régime obligatoire de déclarations et d’inspections internationales géré par l’Organisation pour l’interdiction des armes chimiques (OIAC).',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-3&chapter=26&clang=_fr',
    importantArticles: [
      {
        article: 'Article I',
        subject:
          'Interdiction en toutes circonstances de mettre au point, fabriquer, stocker, transférer ou employer des armes chimiques',
      },
      { article: 'Article II', subject: 'Définitions et critère de finalité générale des produits chimiques toxiques' },
      {
        article: 'Articles III–V',
        subject: 'Déclarations initiales et destruction vérifiée des stocks et installations de fabrication',
      },
      {
        article: 'Article VIII',
        subject: 'Création, organes et mandat de l’Organisation pour l’interdiction des armes chimiques (OIAC)',
      },
      {
        article: 'Article IX',
        subject: 'Procédure d’éclaircissement et inspections par mise en demeure sur le territoire de tout État partie',
      },
    ],
    summary:
      'Premier traité multilatéral de désarmement prévoyant l’élimination complète d’une catégorie entière d’armes de destruction massive sous vérification internationale sur place dans des délais déterminés, la CIAC encadre également l’industrie chimique duale afin de prévenir toute réémergence.',
    decisions: none,
    eventCategories: ['Sécurité', 'Humanitaire', 'Diplomatie'],
    eventKeywords: ['armes chimiques', 'oiac', 'opcw', 'agent neurotoxique', 'désarmement chimique'],
    countryNames: [],
    organizationIds: ['un'],
    relatedDocumentIds: ['bwc-1972', 'npt-1968', 'rome-statute-1998'],
  },
  {
    id: 'ottawa-1997',
    title:
      'Convention sur l’interdiction de l’emploi, du stockage, de la production et du transfert des mines antipersonnel et sur leur destruction (Convention d’Ottawa)',
    date: 'Adoptée à Oslo le 18 septembre 1997 · entrée en vigueur le 1er mars 1999',
    entryIntoForce: '1999-03-01',
    adoptedYear: 1997,
    institution: 'Conférence diplomatique d’Oslo · dépositaire : Secrétaire général de l’ONU',
    matter: 'Désarmement et maîtrise des armements',
    status:
      'Traité de désarmement humanitaire en vigueur pour ses États parties. Plusieurs puissances militaires demeurent non parties, et toute dénonciation est encadrée par l’article 20 (inopérante pendant un conflit armé en cours pour l’État concerné). Les retraits de l’Estonie, de la Lettonie et de la Lituanie (27 décembre 2025), de la Finlande (10 janvier 2026) et de la Pologne (20 février 2026) ont pris effet.',
    officialText: 'https://ihl-databases.icrc.org/en/ihl-treaties/apmbc-1997',
    importantArticles: [
      {
        article: 'Article 1',
        subject: 'Interdiction générale d’employer, produire, acquérir, stocker ou transférer des mines antipersonnel',
      },
      { article: 'Article 2', subject: 'Définitions distinguant les mines antipersonnel des mines antivéhicules' },
      { article: 'Article 4', subject: 'Destruction des stocks de mines antipersonnel dans un délai de quatre ans' },
      {
        article: 'Article 5',
        subject: 'Déminage et destruction des mines dans les zones sous juridiction ou contrôle',
      },
      {
        article: 'Articles 6–7',
        subject: 'Coopération internationale, assistance aux victimes et rapports annuels de transparence',
      },
      {
        article: 'Article 20',
        subject: 'Retrait après préavis de six mois, suspendu si l’État qui se retire est engagé dans un conflit armé',
      },
    ],
    summary:
      'Née du « processus d’Ottawa », cette convention associe interdiction absolue d’une arme classique frappant sans discrimination et obligations positives de déminage, de destruction des stocks et d’assistance médicale et socio-économique durable aux victimes.',
    decisions: none,
    eventCategories: ['Humanitaire', 'Sécurité'],
    eventKeywords: ['mines antipersonnel', 'déminage', 'convention d’ottawa', 'restes explosifs'],
    countryNames: [],
    organizationIds: ['un'],
    relatedDocumentIds: ['ccm-2008', 'ap-i-1977', 'att-2013'],
  },
  {
    id: 'ccm-2008',
    title: 'Convention sur les armes à sous-munitions',
    date: 'Adoptée à Dublin le 30 mai 2008 · entrée en vigueur le 1er août 2010',
    entryIntoForce: '2010-08-01',
    adoptedYear: 2008,
    institution:
      'Conférence diplomatique de Dublin · ouverte à la signature à Oslo · dépositaire : Secrétaire général de l’ONU',
    matter: 'Désarmement et maîtrise des armements',
    status:
      'Traité de désarmement humanitaire en vigueur pour ses États parties; il ne lie que les États qui l’ont ratifié ou y ont adhéré (article 21 relatif aux relations d’interopérabilité avec des États non parties).',
    officialText: 'https://ihl-databases.icrc.org/en/ihl-treaties/ccm-2008',
    importantArticles: [
      {
        article: 'Article 1',
        subject:
          'Interdiction en toutes circonstances de l’emploi, la production, le stockage et le transfert d’armes à sous-munitions',
      },
      {
        article: 'Article 2(2)',
        subject: 'Définition technique des armes à sous-munitions et des sous-munitions explosives',
      },
      { article: 'Article 3', subject: 'Séparation des stocks opérationnels et destruction dans un délai de huit ans' },
      {
        article: 'Article 4',
        subject: 'Dépollution des zones contaminées dans un délai de dix ans et éducation aux risques',
      },
      {
        article: 'Article 5',
        subject: 'Obligations détaillées d’assistance aux victimes, à leurs familles et à leurs communautés',
      },
    ],
    summary:
      'Dans le sillage de la Convention d’Ottawa, la Convention d’Oslo/Dublin prohibe les armes à sous-munitions en raison des graves dommages causés aux civils tant lors des frappes qu’après les conflits du fait des sous-munitions non explosées, et renforce substantiellement les normes conventionnelles d’aide aux victimes.',
    decisions: none,
    eventCategories: ['Humanitaire', 'Sécurité'],
    eventKeywords: ['sous-munitions', 'bombes à sous-munitions', 'dépollution', 'convention d’oslo'],
    countryNames: [],
    organizationIds: ['un'],
    relatedDocumentIds: ['ottawa-1997', 'ap-i-1977', 'att-2013'],
  },
  {
    id: 'att-2013',
    title: 'Traité sur le commerce des armes (TCA)',
    date: 'Adopté le 2 avril 2013 · entré en vigueur le 24 décembre 2014',
    entryIntoForce: '2014-12-24',
    adoptedYear: 2013,
    institution:
      'Assemblée générale des Nations unies · résolution 67/234 B · dépositaire : Secrétaire général de l’ONU',
    matter: 'Désarmement et maîtrise des armements',
    status:
      'Traité multilatéral en vigueur pour ses États parties. Il encadre le commerce licite des armes classiques sans interdire en soi les armes visées, en posant des interdictions et des critères d’évaluation des transferts.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-8&chapter=26&clang=_fr',
    importantArticles: [
      {
        article: 'Articles 2–4',
        subject:
          'Champ couvrant huit catégories d’armes classiques (chars, artillerie, aéronefs, navires, missiles, ALPC), munitions et composants',
      },
      {
        article: 'Article 6',
        subject:
          'Interdictions absolues de transfert (embargos du Conseil de sécurité, connaissance d’usage pour génocide, crimes contre l’humanité ou crimes de guerre)',
      },
      {
        article: 'Article 7',
        subject:
          'Évaluation obligatoire du risque prépondérant pour la paix, le DIH, le DIDH, le terrorisme ou la violence fondée sur le sexe avant toute exportation',
      },
      {
        article: 'Articles 8–11',
        subject: 'Obligations des États d’importation, de transit, de courtage et prévention du détournement',
      },
      {
        article: 'Article 13',
        subject: 'Rapports nationaux annuels sur les exportations et importations autorisées ou effectuées',
      },
    ],
    summary:
      'Premier traité universel réglementant les transferts internationaux d’armes conventionnelles (exportation, importation, transit, transbordement et courtage), le TCA relie directement le contrôle des exportations d’armement au respect des embargos de l’ONU, du droit international humanitaire et des droits humains.',
    decisions: none,
    eventCategories: ['Sécurité', 'Diplomatie', 'Humanitaire'],
    eventKeywords: ['commerce des armes', 'exportation d’armes', 'embargo sur les armes', 'armement', 'tca'],
    countryNames: [],
    organizationIds: ['un'],
    relatedDocumentIds: ['geneva-1949', 'rome-statute-1998', 'ottawa-1997', 'ccm-2008'],
  },
  {
    id: 'tpnw-2017',
    title: 'Traité sur l’interdiction des armes nucléaires (TIAN)',
    date: 'Adopté à New York le 7 juillet 2017 · entré en vigueur le 22 janvier 2021',
    entryIntoForce: '2021-01-22',
    adoptedYear: 2017,
    institution:
      'Conférence des Nations unies chargée de négocier un instrument juridiquement contraignant · dépositaire : Secrétaire général de l’ONU',
    matter: 'Désarmement et maîtrise des armements',
    status:
      'Traité en vigueur entre ses États parties depuis le 22 janvier 2021 (article 15). Aucun des États dotés d’armes nucléaires n’a signé le TIAN ni n’y est partie; il ne lie juridiquement que ses États parties.',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVI-9&chapter=26&clang=_fr',
    importantArticles: [
      {
        article: 'Article 1',
        subject:
          'Interdictions complètes : mettre au point, essayer, produire, posséder, transférer, employer ou menacer d’employer des armes nucléaires, ou autoriser leur stationnement',
      },
      {
        article: 'Articles 2–3',
        subject: 'Déclarations initiales et obligation de maintenir ou conclure des garanties avec l’AIEA',
      },
      {
        article: 'Article 4',
        subject: 'Processus vérifié et irréversible d’élimination pour tout État doté adhérant au Traité',
      },
      {
        article: 'Articles 6–7',
        subject:
          'Assistance aux victimes d’essais ou d’emplois d’armes nucléaires, remise en état de l’environnement et coopération',
      },
      { article: 'Article 18', subject: 'Articulation avec les obligations existantes, notamment le TNP' },
    ],
    summary:
      'Adopté dans l’optique humanitaire des conséquences catastrophiques de toute détonation nucléaire, le TIAN établit la première interdiction conventionnelle complète des armes nucléaires, y compris de la menace de leur emploi, ainsi que des obligations inédites d’aide aux victimes et de réhabilitation environnementale des sites d’essais.',
    decisions: [icjNuclearWeapons],
    eventCategories: ['Sécurité', 'Diplomatie', 'Humanitaire'],
    eventKeywords: ['interdiction des armes nucléaires', 'tian', 'tpnw', 'désarmement nucléaire', 'essais nucléaires'],
    countryNames: [],
    organizationIds: ['un', 'iaea'],
    relatedDocumentIds: ['npt-1968', 'bwc-1972', 'cwc-1993'],
  },
  {
    id: 'unc-los-1982',
    title: 'Convention des Nations unies sur le droit de la mer (CNUDM)',
    date: 'Adoptée à Montego Bay le 10 décembre 1982 · entrée en vigueur le 16 novembre 1994',
    entryIntoForce: '1994-11-16',
    adoptedYear: 1982,
    institution:
      'Troisième Conférence des Nations unies sur le droit de la mer · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit de la mer',
    status:
      'Traité en vigueur (172 États et l’Union européenne parties fin 2026), complété par trois accords de mise en œuvre (Partie XI, 1994; stocks de poissons chevauchants, 1995; diversité biologique marine BBNJ, 2023).',
    officialText: 'https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf',
    importantArticles: [
      {
        article: 'Articles 2–3 et 17',
        subject: 'Souveraineté sur la mer territoriale (jusqu’à 12 milles marins) et droit de passage inoffensif',
      },
      {
        article: 'Articles 37–38',
        subject: 'Régime du passage en transit dans les détroits servant à la navigation internationale',
      },
      {
        article: 'Articles 55–58 et 76',
        subject:
          'Droits souverains et juridiction dans la zone économique exclusive (200 milles) et définition du plateau continental',
      },
      {
        article: 'Articles 74 et 83',
        subject: 'Délimitation de la ZEE et du plateau continental afin d’aboutir à une solution équitable',
      },
      {
        article: 'Articles 87 et 136',
        subject:
          'Libertés de la haute mer et qualification de la Zone des fonds marins comme patrimoine commun de l’humanité',
      },
      {
        article: 'Articles 192–194 et 287',
        subject:
          'Obligation générale de protéger le milieu marin et choix des procédures obligatoires de règlement des différends (TIDM, CIJ, arbitrage)',
      },
    ],
    summary:
      'Véritable « constitution des océans », la CNUDM définit l’ensemble des espaces maritimes et les droits de navigation, d’exploitation des ressources et de préservation du milieu marin qui s’y attachent. Elle institue le Tribunal international du droit de la mer (TIDM), l’Autorité internationale des fonds marins et la Commission des limites du plateau continental.',
    decisions: [bangladeshMyanmar, itlosClimateOpinion],
    eventCategories: ['Environnement', 'Diplomatie', 'Économie', 'Sécurité'],
    eventKeywords: ['mer', 'maritime', 'océan', 'détroit', 'zee', 'plateau continental', 'frontière maritime', 'cnudm'],
    countryNames: ['Bangladesh', 'Myanmar (Birmanie)'],
    organizationIds: ['un', 'itlos', 'icj', 'pca'],
    relatedDocumentIds: ['bbnj-2023', 'unfccc-1992', 'cbd-1992'],
  },
  {
    id: 'bbnj-2023',
    title:
      'Accord se rapportant à la CNUDM et portant sur la conservation et l’utilisation durable de la diversité biologique marine des zones ne relevant pas de la juridiction nationale (Accord BBNJ)',
    date: 'Adopté à New York le 19 juin 2023 · entré en vigueur le 17 janvier 2026',
    entryIntoForce: '2026-01-17',
    adoptedYear: 2023,
    institution:
      'Conférence intergouvernementale convoquée par l’Assemblée générale · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit de la mer',
    status:
      'Troisième accord de mise en œuvre de la CNUDM, entré en vigueur le 17 janvier 2026 (120 jours après le dépôt du 60e instrument de ratification le 19 septembre 2025, conformément à son article 68, paragraphe 1).',
    officialText: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXI-10&chapter=21&clang=_fr',
    importantArticles: [
      {
        article: 'Articles 1–3',
        subject:
          'Champ couvrant la haute mer et la Zone internationale des fonds marins au-delà des juridictions nationales',
      },
      {
        article: 'Partie II (articles 9–16)',
        subject:
          'Ressources génétiques marines, informations de séquençage numérique et partage juste et équitable des avantages',
      },
      {
        article: 'Partie III (articles 17–26)',
        subject: 'Outils de gestion par zone, y compris la création d’aires marines protégées en haute mer',
      },
      {
        article: 'Partie IV (articles 27–39)',
        subject: 'Obligations et seuils d’évaluation d’impact sur l’environnement marin',
      },
      {
        article: 'Partie V (articles 40–46) et article 68',
        subject: 'Renforcement des capacités, transfert de techniques marines et règles d’entrée en vigueur',
      },
    ],
    summary:
      'Surnommé « traité sur la haute mer », l’Accord BBNJ fournit le cadre juridique multilatéral permettant de créer des aires marines protégées au-delà des juridictions nationales, d’encadrer les études d’impact environnemental en haute mer et d’organiser le partage des avantages liés aux ressources génétiques marines.',
    decisions: [itlosClimateOpinion],
    eventCategories: ['Environnement', 'Diplomatie'],
    eventKeywords: ['haute mer', 'bbnj', 'aires marines protégées', 'biodiversité marine', 'océans'],
    countryNames: [],
    organizationIds: ['un', 'itlos'],
    relatedDocumentIds: ['unc-los-1982', 'cbd-1992'],
  },
  {
    id: 'montreal-protocol-1987',
    title: 'Protocole de Montréal relatif à des substances qui appauvrissent la couche d’ozone',
    date: 'Adopté à Montréal le 16 septembre 1987 · entré en vigueur le 1er janvier 1989',
    entryIntoForce: '1989-01-01',
    adoptedYear: 1987,
    institution: 'Programme des Nations unies pour l’environnement (PNUE) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international de l’environnement',
    status:
      'Traité universellement ratifié (198 Parties, incluant l’Union européenne) adopté au titre de la Convention de Vienne de 1985; élargi par cinq amendements dont l’Amendement de Kigali (2016, entré en vigueur en 2019) sur la réduction des HFC.',
    officialText: 'https://ozone.unep.org/treaties/montreal-protocol',
    importantArticles: [
      {
        article: 'Articles 2 et 2A–2J',
        subject:
          'Calendriers contraignants d’élimination ou de réduction des CFC, halons, HCFC et hydrofluorocarbures (HFC)',
      },
      { article: 'Article 4', subject: 'Restrictions commerciales vis-à-vis des États non Parties au Protocole' },
      {
        article: 'Article 5',
        subject: 'Délais différenciés pour les pays en développement Parties à faible consommation par habitant',
      },
      {
        article: 'Article 7',
        subject: 'Obligation annuelle de communication des données de production, d’importation et d’exportation',
      },
      {
        article: 'Article 10',
        subject:
          'Fonds multilatéral aux fins d’application du Protocole pour financer les coûts différentiels convenus',
      },
    ],
    summary:
      'Modèle historique de gouvernance environnementale évolutive, le Protocole de Montréal associe calendriers chiffrés d’élimination industrielle, ajustements scientifiques accélérés, restrictions commerciales et financement dédié aux pays en développement via son Fonds multilatéral, contribuant à la reconstitution de la couche d’ozone et à l’atténuation climatique.',
    decisions: none,
    eventCategories: ['Environnement', 'Économie', 'Diplomatie'],
    eventKeywords: ['couche d’ozone', 'protocole de montréal', 'hfc', 'kigali', 'gaz fluorés'],
    countryNames: ['Canada'],
    organizationIds: ['un', 'eu'],
    relatedDocumentIds: ['unfccc-1992', 'paris-agreement-2015'],
  },
  {
    id: 'unfccc-1992',
    title: 'Convention-cadre des Nations unies sur les changements climatiques (CCNUCC)',
    date: 'Adoptée à New York le 9 mai 1992 · entrée en vigueur le 21 mars 1994',
    entryIntoForce: '1994-03-21',
    adoptedYear: 1992,
    institution:
      'Comité intergouvernemental de négociation (Sommet de la Terre de Rio) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international de l’environnement',
    status:
      'Convention-cadre quasi universelle en vigueur (198 Parties, dont l’Union européenne), socle institutionnel des Conférences des Parties (COP), du Protocole de Kyoto et de l’Accord de Paris. Le retrait notifié par les États-Unis le 27 février 2026 prendra effet le 27 février 2027.',
    officialText: 'https://unfccc.int/resource/docs/convkp/convfr.pdf',
    importantArticles: [
      {
        article: 'Article 2',
        subject:
          'Objectif ultime de stabiliser les concentrations de gaz à effet de serre à un niveau empêchant toute perturbation anthropique dangereuse',
      },
      {
        article: 'Article 3',
        subject:
          'Principes d’équité, de responsabilités communes mais différenciées et capacités respectives, et de précaution',
      },
      {
        article: 'Article 4',
        subject:
          'Inventaires nationaux, programmes d’atténuation et d’adaptation et engagements financiers et technologiques',
      },
      { article: 'Article 7', subject: 'Institution et mandat de la Conférence des Parties (COP)' },
      { article: 'Articles 12 et 17', subject: 'Communications nationales d’informations et adoption de protocoles' },
    ],
    summary:
      'Ouverte à la signature au Sommet de la Terre de Rio en juin 1992, la CCNUCC établit l’objectif global de protection du système climatique, le principe des responsabilités communes mais différenciées, le système des inventaires annuels d’émissions et la gouvernance des COP annuelles.',
    decisions: [itlosClimateOpinion, icjClimateOpinion],
    eventCategories: ['Environnement', 'Diplomatie', 'Économie'],
    eventKeywords: ['climat', 'ccnucc', 'cop', 'gaz à effet de serre', 'réchauffement climatique', 'décarbonation'],
    countryNames: ['Brésil'],
    organizationIds: ['un', 'eu'],
    relatedDocumentIds: ['kyoto-1997', 'paris-agreement-2015', 'cbd-1992', 'montreal-protocol-1987'],
  },
  {
    id: 'cbd-1992',
    title: 'Convention sur la diversité biologique (CDB)',
    date: 'Adoptée le 22 mai 1992 · ouverte à la signature à Rio le 5 juin 1992 · entrée en vigueur le 29 décembre 1993',
    entryIntoForce: '1993-12-29',
    adoptedYear: 1992,
    institution:
      'Programme des Nations unies pour l’environnement (Sommet de la Terre de Rio) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international de l’environnement',
    status:
      'Traité en vigueur (196 Parties, dont l’Union européenne; les États-Unis l’ont signé mais ne l’ont pas ratifié). Complété par les Protocoles de Carthagène (prévention des risques biotechnologiques, 2000) et de Nagoya (accès et partage des avantages, 2010).',
    officialText: 'https://www.cbd.int/doc/legal/cbd-fr.pdf',
    importantArticles: [
      {
        article: 'Article 1',
        subject:
          'Triple objectif : conservation de la biodiversité, utilisation durable et partage juste et équitable des avantages liés aux ressources génétiques',
      },
      {
        article: 'Article 3',
        subject:
          'Souveraineté sur les ressources naturelles et obligation de ne pas causer de dommage à l’environnement au-delà de la juridiction nationale',
      },
      {
        article: 'Articles 6 et 8',
        subject:
          'Stratégies nationales, conservation in situ (aires protégées) et savoirs autochtones et locaux (article 8(j))',
      },
      {
        article: 'Article 14',
        subject: 'Études d’impact des projets susceptibles de nuire sensiblement à la diversité biologique',
      },
      {
        article: 'Article 15',
        subject: 'Accès aux ressources génétiques soumis au consentement préalable donné en connaissance de cause',
      },
    ],
    summary:
      'Adoptée parallèlement à la CCNUCC lors du cycle de Rio en 1992, la CDB appréhende pour la première fois la diversité biologique dans ses trois dimensions (écosystèmes, espèces, gènes) en articulant conservation écologique, développement durable, souveraineté sur les ressources génétiques et partage équitable des avantages.',
    decisions: [icjPulpMills],
    eventCategories: ['Environnement', 'Diplomatie', 'Économie'],
    eventKeywords: ['biodiversité', 'écosystèmes', 'espèces menacées', 'aires protégées', 'ressources génétiques'],
    countryNames: ['Brésil', 'Argentine', 'Uruguay'],
    organizationIds: ['un', 'eu'],
    relatedDocumentIds: ['unfccc-1992', 'bbnj-2023'],
  },
  {
    id: 'kyoto-1997',
    title: 'Protocole de Kyoto à la Convention-cadre des Nations unies sur les changements climatiques',
    date: 'Adopté à Kyoto le 11 décembre 1997 · entré en vigueur le 16 février 2005',
    entryIntoForce: '2005-02-16',
    adoptedYear: 1997,
    institution:
      'Troisième session de la Conférence des Parties à la CCNUCC (COP 3) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international de l’environnement',
    status:
      'Protocole en vigueur pour ses Parties (192 Parties). Sa première période d’engagement couvrait 2008–2012 et sa seconde période (Amendement de Doha de 2012, entré en vigueur le 31 décembre 2020) couvrait 2013–2020, avant que l’Accord de Paris ne prenne le relais opérationnel.',
    officialText: 'https://unfccc.int/resource/docs/convkp/kpfrench.pdf',
    importantArticles: [
      {
        article: 'Article 2',
        subject:
          'Politiques et mesures nationales d’efficacité énergétique, de puits forestiers et d’énergies renouvelables',
      },
      {
        article: 'Article 3',
        subject:
          'Objectifs quantifiés et contraignants de limitation et de réduction des émissions pour les Parties de l’annexe I',
      },
      { article: 'Article 6', subject: 'Mécanisme de mise en œuvre conjointe entre Parties visées à l’annexe I' },
      {
        article: 'Article 12',
        subject: 'Mécanisme pour un développement propre (MDP) impliquant des Parties non visées à l’annexe I',
      },
      {
        article: 'Articles 17–18',
        subject: 'Échange international de quotas d’émission et procédures de contrôle du respect des engagements',
      },
    ],
    summary:
      'Le Protocole de Kyoto a opérationnalisé la CCNUCC selon une architecture descendante imposant des objectifs chiffrés juridiquement contraignants aux seuls pays industrialisés et économies en transition de l’annexe I, tout en introduisant trois mécanismes de flexibilité fondés sur le marché du carbone.',
    decisions: [icjClimateOpinion],
    eventCategories: ['Environnement', 'Économie', 'Diplomatie'],
    eventKeywords: ['protocole de kyoto', 'marché carbone', 'crédits carbone', 'émissions'],
    countryNames: ['Japon'],
    organizationIds: ['un', 'eu'],
    relatedDocumentIds: ['unfccc-1992', 'paris-agreement-2015'],
  },
  {
    id: 'paris-agreement-2015',
    title: 'Accord de Paris',
    date: 'Adopté à Paris le 12 décembre 2015 · entré en vigueur le 4 novembre 2016',
    entryIntoForce: '2016-11-04',
    adoptedYear: 2015,
    institution:
      'Vingt et unième session de la Conférence des Parties à la CCNUCC (COP 21) · dépositaire : Secrétaire général de l’ONU',
    matter: 'Droit international de l’environnement',
    status:
      'Traité international en vigueur au titre de la CCNUCC. L’article 28 prévoit qu’un retrait notifié au dépositaire prend effet un an après la date de réception de la notification ; celui des États-Unis est effectif depuis le 27 janvier 2026 (194 Parties restantes).',
    officialText: 'https://unfccc.int/sites/default/files/french_paris_agreement.pdf',
    importantArticles: [
      {
        article: 'Article 2',
        subject:
          'Contenir l’élévation de la température moyenne nettement en dessous de 2 °C et poursuivre l’action pour la limiter à 1,5 °C',
      },
      {
        article: 'Article 4',
        subject:
          'Obligation procédurale d’établir, communiquer et actualiser tous les cinq ans des contributions déterminées au niveau national (CDN) en progression',
      },
      {
        article: 'Article 6',
        subject: 'Approches coopératives volontaires et mécanisme de crédit pour le développement durable',
      },
      {
        article: 'Articles 7–8',
        subject: 'Objectif mondial d’adaptation et reconnaissance spécifique des pertes et préjudices',
      },
      {
        article: 'Article 9',
        subject:
          'Mobilisation de ressources financières par les pays développés Parties au profit des pays en développement',
      },
      {
        article: 'Articles 13–14',
        subject: 'Cadre de transparence renforcé et bilan mondial quinquennal (Global Stocktake)',
      },
    ],
    summary:
      'Succédant à l’approche binaire de Kyoto, l’Accord de Paris engage l’ensemble des Parties — développées et en développement — autour d’un objectif commun de température, de contributions nationales quinquennales soumises à un principe de progression (« effet cliquet »), d’un cadre unifié de transparence et d’un bilan mondial collectif.',
    decisions: [itlosClimateOpinion, icjClimateOpinion],
    eventCategories: ['Environnement', 'Diplomatie', 'Économie'],
    eventKeywords: [
      'accord de paris',
      '1,5 °c',
      'cdn',
      'neutralité carbone',
      'financement climatique',
      'pertes et préjudices',
    ],
    countryNames: ['France'],
    organizationIds: ['un', 'eu', 'g20'],
    relatedDocumentIds: ['unfccc-1992', 'kyoto-1997', 'montreal-protocol-1987'],
  },
  {
    id: 'antarctic-treaty-1959',
    title: 'Traité sur l’Antarctique',
    date: 'Signé à Washington le 1er décembre 1959 · entré en vigueur le 23 juin 1961',
    entryIntoForce: '1961-06-23',
    adoptedYear: 1959,
    institution:
      'Conférence de Washington sur l’Antarctique · dépositaire : Gouvernement des États-Unis · Secrétariat à Buenos Aires',
    matter: 'Espaces internationaux',
    status:
      'Traité en vigueur au cœur du Système du Traité sur l’Antarctique, complété notamment par le Protocole de Madrid de 1991 (entré en vigueur en 1998) érigeant l’Antarctique en réserve naturelle consacrée à la paix et à la science et interdisant les activités relatives aux ressources minérales.',
    officialText: 'https://www.ats.aq/f/antarctictreaty.html',
    importantArticles: [
      {
        article: 'Article I',
        subject: 'Utilisation exclusivement pacifique au sud du 60e parallèle Sud et démilitarisation complète',
      },
      {
        article: 'Articles II–III',
        subject: 'Liberté de la recherche scientifique et échange gratuit des programmes, chercheurs et résultats',
      },
      {
        article: 'Article IV',
        subject:
          'Gel juridique des revendications de souveraineté territoriale existantes et interdiction de toute revendication nouvelle',
      },
      {
        article: 'Article V',
        subject: 'Interdiction de toute explosion nucléaire et de l’élimination de déchets radioactifs',
      },
      {
        article: 'Articles VII et IX',
        subject: 'Droit d’inspection sans préavis de toutes stations et Réunions consultatives du Traité',
      },
    ],
    summary:
      'Premier accord de maîtrise des armements de la guerre froide, le Traité sur l’Antarctique soustrait tout un continent aux activités militaires, aux essais nucléaires et aux conflits de souveraineté grâce au compromis juridique de son article IV, faisant du continent blanc un espace coopératif dédié à la science et à la protection environnementale.',
    decisions: none,
    eventCategories: ['Environnement', 'Diplomatie', 'Sécurité'],
    eventKeywords: ['antarctique', 'pôle sud', 'recherche polaire', 'protocole de madrid'],
    countryNames: [
      'Argentine',
      'Australie',
      'Chili',
      'France',
      'Nouvelle-Zélande',
      'Norvège',
      'Royaume-Uni',
      'États-Unis',
    ],
    organizationIds: ['un'],
    relatedDocumentIds: ['outer-space-treaty-1967', 'unc-los-1982'],
  },
  {
    id: 'outer-space-treaty-1967',
    title:
      'Traité sur les principes régissant les activités des États en matière d’exploration et d’utilisation de l’espace extra-atmosphérique, y compris la Lune et les autres corps célestes',
    date: 'Ouvert à la signature le 27 janvier 1967 · entré en vigueur le 10 octobre 1967',
    entryIntoForce: '1967-10-10',
    adoptedYear: 1967,
    institution:
      'Assemblée générale des Nations unies (résolution 2222 (XXI)) · Comité des utilisations pacifiques de l’espace extra-atmosphérique · dépositaires : États-Unis, Royaume-Uni et Russie',
    matter: 'Espaces internationaux',
    status:
      'Traité-cadre en vigueur du droit international de l’espace, complété par les accords sur le sauvetage des astronautes (1968), la responsabilité pour dommages spatiaux (1972) et l’immatriculation des objets lancés (1975).',
    officialText: 'https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/introouterspacetreaty.html',
    importantArticles: [
      {
        article: 'Article I',
        subject:
          'Liberté d’exploration et d’utilisation de l’espace dans l’intérêt de tous les pays (« apanage de l’humanité »)',
      },
      {
        article: 'Article II',
        subject:
          'Interdiction de toute appropriation nationale par proclamation de souveraineté, utilisation ou occupation',
      },
      {
        article: 'Article IV',
        subject:
          'Interdiction de placer en orbite des armes nucléaires ou autres armes de destruction massive; démilitarisation de la Lune et des corps célestes',
      },
      {
        article: 'Articles VI–VII',
        subject:
          'Responsabilité internationale directe des États pour les activités nationales (y compris privées, soumises à autorisation et surveillance) et pour les dommages causés',
      },
      {
        article: 'Articles VIII–IX',
        subject: 'Juridiction de l’État d’immatriculation, coopération et prévention de la contamination préjudiciable',
      },
    ],
    summary:
      'Charte fondamentale du droit spatial, le Traité de 1967 consacre la non-appropriation souveraine de l’espace et des corps célestes, prohibe la mise en orbite d’armes de destruction massive et impute directement aux États la responsabilité internationale et l’obligation de surveillance continue des activités spatiales de leurs opérateurs privés.',
    decisions: none,
    eventCategories: ['Sécurité', 'Diplomatie', 'Économie'],
    eventKeywords: ['espace', 'satellite', 'orbite', 'lune', 'spatial', 'lancement'],
    countryNames: ['États-Unis', 'Russie', 'Chine'],
    organizationIds: ['un'],
    relatedDocumentIds: ['antarctic-treaty-1959', 'npt-1968', 'arsiwa-2001'],
  },
  {
    id: 'arsiwa-2001',
    title: 'Articles sur la responsabilité de l’État pour fait internationalement illicite',
    date: 'Adoptés par la Commission du droit international en 2001 · annexés à la résolution 56/83 du 12 décembre 2001',
    adoptedYear: 2001,
    institution: 'Commission du droit international · Assemblée générale des Nations unies',
    matter: 'Responsabilité internationale',
    status:
      'Texte de codification et de développement progressif de la CDI annexé à une résolution de l’Assemblée générale (non traité). Couramment cité par la CIJ, le TIDM et les tribunaux arbitraux pour les règles secondaires relevant de la coutume.',
    officialText: 'https://legal.un.org/ilc/texts/instruments/english/draft_articles/9_6_2001.pdf',
    importantArticles: [
      {
        article: 'Articles 1–2',
        subject:
          'Tout fait internationalement illicite engage la responsabilité; double élément d’attribution et de violation',
      },
      {
        article: 'Articles 4–11',
        subject:
          'Règles d’attribution du comportement à l’État (organes, prérogatives de puissance publique, contrôle effectif)',
      },
      {
        article: 'Articles 20–26',
        subject:
          'Circonstances excluant l’illicéité (consentement, légitime défense, contre-mesures, force majeure, détresse, état de nécessité) et limite du jus cogens',
      },
      {
        article: 'Articles 30–31 et 34–37',
        subject:
          'Cessation, garanties de non-répétition et réparation intégrale (restitution, indemnisation, satisfaction)',
      },
      {
        article: 'Articles 40–41 et 48',
        subject:
          'Violations graves de normes impératives et invocation de la responsabilité pour des obligations erga omnes',
      },
    ],
    summary:
      'Aboutissement de plus de quarante ans de travaux de la CDI, les Articles de 2001 systématisent les « règles secondaires » du droit international général : conditions d’existence et d’attribution d’un fait illicite, circonstances excluant l’illicéité, formes de la réparation, régime encadré des contre-mesures et invocation dans l’intérêt collectif.',
    decisions: [icjNicaragua, gabcikovo, armedActivities, genocideBosnia, diallo, icjClimateOpinion],
    eventCategories: ['Diplomatie', 'Sécurité', 'Politique'],
    eventKeywords: ['responsabilité de l’état', 'réparation', 'indemnisation', 'contre-mesures', 'sanctions'],
    countryNames: ['Congo-Kinshasa', 'Ouganda', 'Bosnie-Herzégovine', 'Serbie'],
    organizationIds: ['un', 'icj', 'pca', 'itlos'],
    relatedDocumentIds: ['un-charter', 'vclt-1969', 'genocide-convention-1948'],
  },
  {
    id: 'hague-pacific-1907',
    title: 'Convention (I) de La Haye pour le règlement pacifique des conflits internationaux',
    date: 'Conclue à La Haye le 18 octobre 1907 · entrée en vigueur le 26 janvier 1910',
    entryIntoForce: '1910-01-26',
    adoptedYear: 1907,
    institution: 'Deuxième Conférence internationale de la paix de La Haye · dépositaire : Gouvernement des Pays-Bas',
    matter: 'Règlement pacifique des différends',
    status:
      'Traité multilatéral en vigueur qui, conjointement avec la Convention de La Haye du 29 juillet 1899, régit la Cour permanente d’arbitrage (CPA, 129 Parties contractantes en 2026).',
    officialText: 'https://ihl-databases.icrc.org/en/ihl-treaties/hague-conv-i-1907',
    importantArticles: [
      { article: 'Articles 2–8', subject: 'Recours aux bons offices et à la médiation de puissances amies' },
      {
        article: 'Articles 9–36',
        subject: 'Institution et procédure des commissions internationales d’enquête sur les questions de fait',
      },
      {
        article: 'Articles 37–40',
        subject: 'Objet de l’arbitrage international (règlement des litiges sur la base du respect du droit)',
      },
      {
        article: 'Articles 41–50',
        subject: 'Maintien et organisation de la Cour permanente d’arbitrage et de son Bureau international à La Haye',
      },
      { article: 'Articles 51–85', subject: 'Compromis d’arbitrage et règles supplétives de procédure arbitrale' },
    ],
    summary:
      'Adoptée lors de la Seconde Conférence de la paix de La Haye, cette convention consolide les modes diplomatiques (bons offices, médiation, commissions d’enquête) et juridictionnels (arbitrage) de prévention de la guerre et assure la continuité institutionnelle de la Cour permanente d’arbitrage au Palais de la Paix.',
    decisions: none,
    eventCategories: ['Diplomatie'],
    eventKeywords: ['arbitrage', 'cour permanente d’arbitrage', 'cpa', 'médiation', 'bons offices', 'la haye'],
    countryNames: ['Pays-Bas'],
    organizationIds: ['pca', 'icj'],
    relatedDocumentIds: ['icj-statute', 'manila-1982', 'unc-los-1982'],
  },
  {
    id: 'manila-1982',
    title: 'Déclaration de Manille sur le règlement pacifique des différends internationaux',
    date: 'Adoptée le 15 novembre 1982 · résolution 37/10 de l’Assemblée générale',
    adoptedYear: 1982,
    institution: 'Assemblée générale des Nations unies',
    matter: 'Règlement pacifique des différends',
    status:
      'Déclaration adoptée par consensus par l’Assemblée générale (non traité). Elle développe les principes des articles 2(3) et 33 de la Charte sans instituer par elle-même un titre de compétence juridictionnelle obligatoire.',
    officialText: 'https://legal.un.org/avl/ha/mdpsid/mdpsid.html',
    importantArticles: [
      {
        article: 'Section I, par. 1–2',
        subject:
          'Devoir de tous les États d’agir de bonne foi pour régler exclusivement par des moyens pacifiques leurs différends',
      },
      {
        article: 'Section I, par. 3 et 5',
        subject:
          'Libre choix des moyens : négociation, enquête, médiation, conciliation, arbitrage, règlement judiciaire ou accords régionaux',
      },
      {
        article: 'Section I, par. 8',
        subject: 'Devoir de s’abstenir de tout acte susceptible d’aggraver la situation ou de mettre en danger la paix',
      },
      {
        article: 'Section II, par. 1–6',
        subject: 'Rôle de l’Assemblée générale, du Conseil de sécurité, du Secrétaire général et de la CIJ',
      },
    ],
    summary:
      'Élaborée par le Comité spécial de la Charte des Nations unies, la Déclaration de Manille précise l’articulation entre le principe impératif de règlement pacifique, la liberté de choix du mode de règlement fondée sur l’égalité souveraine et l’utilisation accrue des mécanismes de l’ONU et de la Cour internationale de Justice.',
    decisions: [icjNicaragua],
    eventCategories: ['Diplomatie', 'Politique'],
    eventKeywords: ['négociation', 'médiation', 'conciliation', 'arbitrage', 'règlement pacifique'],
    countryNames: ['Philippines'],
    organizationIds: ['un', 'icj', 'pca'],
    relatedDocumentIds: ['un-charter', 'icj-statute', 'friendly-relations-1970', 'hague-pacific-1907'],
  },
]
