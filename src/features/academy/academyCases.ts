import type { LegalMatter } from '../law/legalLibrary'
import type { AcademyDifficulty } from './academyQuestions'

export type CaseStudy = {
  id: string
  matter: LegalMatter
  difficulty: AcademyDifficulty
  type: string
  isHypothetical?: boolean
  court?: string
  decisionDate?: string
  title: string
  prompt: string
  documentIds: string[]
  sourceUrl: string
  sourceLabel: string
  questions: string[]
  analysisPoints?: string[]
}

export type ReflectionPlanSection = {
  heading: string
  points: string[]
}

export type ReflectionPrompt = {
  id: string
  matter: LegalMatter
  difficulty: AcademyDifficulty
  prompt: string
  documentIds: string[]
  plan: {
    problematique: string
    sections: ReflectionPlanSection[]
    references: string[]
    pitfalls: string[]
  }
}

export const caseStudies: CaseStudy[] = [
  // =========================================================================
  // AFFAIRES RÉELLES (CIJ, CPI, CEDH, TIDM) — LIENS OFFICIELS VÉRIFIÉS
  // =========================================================================
  {
    id: 'case-nicaragua-icj',
    matter: 'Droit international public',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '27 juin 1986',
    title: 'Nicaragua c. États-Unis : non-recours à la force, coutume et contrôle effectif',
    prompt:
      'Dans cet arrêt au fond majeur, la CIJ ne pouvait pas appliquer directement la Charte des Nations unies en raison d’une réserve américaine sur les traités multilatéraux. Étudiez comment la Cour a mobilisé le droit international coutumier pour examiner l’interdiction de l’emploi de la force, la non-intervention, la légitime défense collective et l’attribution d’actes paramilitaires.',
    documentIds: ['un-charter', 'icj-statute', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/70',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 70',
    questions: [
      'Pourquoi la Cour a-t-elle pu statuer sur le fondement du droit coutumier malgré la réserve sur les traités multilatéraux ?',
      'Comment la Cour distingue-t-elle une « agression armée » au sens de l’article 51 des formes moins graves d’emploi de la force ?',
      'Quel critère d’attribution la Cour retient-elle pour les activités des forces paramilitaires ?',
    ],
    analysisPoints: [
      'Autonomie de la règle coutumière même lorsqu’elle coïncide par son contenu avec une règle conventionnelle (Charte).',
      'Distinction entre simple emploi de la force et agression armée déclenchant la légitime défense (nécessité et proportionnalité).',
      'Seuil du « contrôle effectif » sur les opérations spécifiques pour attribuer le comportement de groupes armés à un État.',
    ],
  },
  {
    id: 'case-corfu-channel',
    matter: 'Droit international public',
    difficulty: 'Intermédiaire',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '9 avril 1949',
    title: 'Détroit de Corfou (Royaume-Uni c. Albanie) : souveraineté, passage inoffensif et diligence due',
    prompt:
      'Premier arrêt au fond rendu par la CIJ, cette affaire porte sur l’explosion de mines dans les eaux territoriales albanaises ayant endommagé des navires britanniques, suivie d’une opération britannique de déminage sans consentement albanais. Analysez l’équilibre retenu par la Cour entre souveraineté territoriale et obligations élémentaires d’humanité.',
    documentIds: ['un-charter', 'unc-los-1982', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/1',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 1',
    questions: [
      'Sur quel fondement la responsabilité de l’Albanie est-elle engagée malgré l’absence de preuve directe qu’elle ait posé les mines ?',
      'Pourquoi la Cour juge-t-elle illicite l’opération britannique de déminage (« Retail ») ?',
      'Quelle forme de réparation la Cour retient-elle pour la violation de la souveraineté albanaise ?',
    ],
    analysisPoints: [
      'Obligation pour tout État de ne pas laisser utiliser son territoire aux fins d’actes contraires aux droits d’autres États et d’avertir d’un danger connu.',
      'Rejet d’un prétendu droit d’intervention unilatéral pour recueillir des preuves sur le territoire d’un autre État.',
      'La constatation par la Cour de la violation constitue en elle-même une satisfaction appropriée (préfigurant l’article 37 des Articles de la CDI).',
    ],
  },
  {
    id: 'case-gabcikovo-icj',
    matter: 'Droit des traités',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '25 septembre 1997',
    title: 'Projet Gabčíkovo-Nagymaros (Hongrie/Slovaquie) : exécution des traités et état de nécessité',
    prompt:
      'À propos d’un traité bilatéral de 1977 relatif à la construction d’un système d’écluses sur le Danube, la Hongrie a suspendu puis dénoncé les travaux pour motifs écologiques, et la Slovaquie a mis en œuvre une variante unilatérale détournant le fleuve. Examinez l’articulation entre le droit des traités (Convention de Vienne) et le droit de la responsabilité internationale.',
    documentIds: ['vclt-1969', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/92',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 92',
    questions: [
      'Pourquoi l’état de nécessité invoqué par la Hongrie ne met-il pas fin au traité de 1977 ?',
      'À quelles conditions la Cour examine-t-elle l’impossibilité d’exécution (art. 61) et le changement fondamental de circonstances (art. 62) ?',
      'Pourquoi la variante C mise en œuvre par la Slovaquie n’est-elle pas admise comme contre-mesure licite ?',
    ],
    analysisPoints: [
      'Distinction stricte : le droit des traités régit la validité et l’extinction du traité ; le droit de la responsabilité régit les conséquences de sa violation et les circonstances excluant l’illicéité.',
      'Interprétation restrictive des articles 60, 61 et 62 de la Convention de Vienne afin de préserver la stabilité conventionnelle (pacta sunt servanda).',
      'Exigence de proportionnalité stricte des contre-mesures dans l’utilisation d’une ressource partagée.',
    ],
  },
  {
    id: 'case-wall-icj',
    matter: 'Droit international humanitaire',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '9 juillet 2004',
    title: 'Avis consultatif sur le Mur (2004) : articulation entre DIH et droits de l’homme en territoire occupé',
    prompt:
      'Saisie par l’Assemblée générale de l’ONU d’une demande d’avis consultatif, la CIJ examine la licéité de l’édification d’un mur dans le territoire palestinien occupé. Étudiez la portée d’un avis consultatif, l’applicabilité de la IVe Convention de Genève, la coexistence entre DIH et PIDCP/PIDESC, et les conséquences pour les États tiers.',
    documentIds: ['icj-statute', 'geneva-1949', 'iccpr-1966', 'icescr-1966', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/131',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 131',
    questions: [
      'Comment la Cour écarte-t-elle l’objection tirée de l’absence de consentement d’un État dans le cadre consultatif ?',
      'Comment articule-t-elle l’application simultanée du droit international humanitaire et des Pactes de 1966 ?',
      'Quelles obligations la Cour relève-t-elle pour tous les États face à la violation d’obligations erga omnes ?',
    ],
    analysisPoints: [
      'Un avis consultatif est donné à l’organe demandeur (l’Assemblée générale) et ne règle pas un différend bilatéral avec force de chose jugée.',
      'La protection offerte par les conventions relatives aux droits de l’homme ne cesse pas en cas de conflit armé, sous réserve des dérogations et de la lex specialis du DIH.',
      'Obligations de non-reconnaissance, de non-assistance et de faire respecter le DIH (article 1er commun des Conventions de Genève).',
    ],
  },
  {
    id: 'case-armed-activities-icj',
    matter: 'Droit international humanitaire',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '19 décembre 2005',
    title: 'Activités armées sur le territoire du Congo (RDC c. Ouganda) : occupation et violations combinées',
    prompt:
      'Dans cette affaire contentieuse (suivie d’un arrêt sur les réparations en 2022), la CIJ examine la présence de forces armées étrangères en RDC, la qualification de puissance occupante dans certaines zones, le respect du DIH et des droits de l’homme ainsi que le pillage de ressources naturelles.',
    documentIds: ['un-charter', 'geneva-1949', 'ap-i-1977', 'iccpr-1966', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/116',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 116',
    questions: [
      'Quel critère factuel la Cour utilise-t-elle pour déterminer si un État est puissance occupante sur une partie d’un territoire étranger ?',
      'Comment la Cour attribue-t-elle les actes des soldats agissant hors de leurs instructions ?',
      'Quels corpus juridiques sont cumulativement appliqués par la Cour pour apprécier les faits établis ?',
    ],
    analysisPoints: [
      'L’occupation suppose l’exercice effectif de l’autorité de l’armée étrangère substituée à celle du gouvernement territorial.',
      'Application du principe selon lequel les actes des membres des forces armées sont attribuables à l’État même en cas de dépassement d’instructions (art. 7 ARSIWA / art. 91 PA I).',
      'Exigence probatoire élevée : la Cour distingue les faits établis par des sources fiables et recoupées des allégations non démontrées.',
    ],
  },
  {
    id: 'case-diallo-icj',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Intermédiaire',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '30 novembre 2010',
    title: 'Ahmadou Sadio Diallo (Guinée c. RDC) : détention arbitraire, expulsion et PIDCP devant la CIJ',
    prompt:
      'La Guinée exerce sa protection diplomatique au profit d’un ressortissant arrêté, détenu puis expulsé de RDC. L’arrêt montre comment un différend interétatique devant la CIJ peut directement appliquer les articles 9 et 13 du PIDCP et aboutir à une indemnisation (arrêt du 19 juin 2012).',
    documentIds: ['iccpr-1966', 'icj-statute', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/103',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 103',
    questions: [
      'Pourquoi la CIJ examine-t-elle directement des violations individuelles du PIDCP dans un litige entre États ?',
      'Quelles garanties de l’article 9 du PIDCP ont été méconnues lors de la détention ?',
      'Quel poids la Cour accorde-t-elle à la pratique interprétative du Comité des droits de l’homme ?',
    ],
    analysisPoints: [
      'Articulation entre protection diplomatique classique et droits individuels protégés par les traités contemporains.',
      'Caractère arbitraire d’une détention prolongée sans motifs notifiés ni contrôle judiciaire effectif (art. 9(1)–(2) PIDCP) et expulsion irrégulière (art. 13).',
      'Dialogue des juges : considération importante accordée aux observations et constatations du Comité des droits de l’homme.',
    ],
  },
  {
    id: 'case-al-skeini-echr',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour européenne des droits de l’homme (Grande Chambre)',
    decisionDate: '7 juillet 2011',
    title: 'Al-Skeini et autres c. Royaume-Uni : juridiction extraterritoriale et obligation d’enquête',
    prompt:
      'À propos du décès de six civils irakiens lors d’opérations menées par des forces britanniques à Bassorah (Irak) en 2003, la Grande Chambre de la CEDH précise dans quelles circonstances un État exerce sa juridiction en matière de droits de l’homme en dehors de son territoire national et quelle obligation procédurale d’enquête découle du droit à la vie.',
    documentIds: ['iccpr-1966', 'geneva-1949'],
    sourceUrl: 'https://hudoc.echr.coe.int/eng?i=001-105606',
    sourceLabel: 'Arrêt officiel CEDH (HUDOC) · req. no 55721/07',
    questions: [
      'Pourquoi la juridiction au sens des traités de droits de l’homme est-elle principalement territoriale, mais peut-elle s’exercer à titre exceptionnel hors du territoire ?',
      'Quels deux critères principaux (contrôle effectif sur une zone / autorité et contrôle d’agents de l’État) la Cour clarifie-t-elle ?',
      'En quoi consiste le volet procédural du droit à la vie en contexte d’opérations militaires ?',
    ],
    analysisPoints: [
      'Distinction entre souveraineté territoriale et exercice factuel de prérogatives de puissance publique / contrôle sur des personnes hors territoire.',
      'Obligation d’une enquête indépendante et effective sur les décès causés par des agents de l’État, adaptée de manière réaliste aux circonstances d’un conflit ou d’une occupation.',
      'Comparaison utile avec la portée territoriale et extraterritoriale de l’article 2(1) du PIDCP.',
    ],
  },
  {
    id: 'case-hirsi-jamaa-echr',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Intermédiaire',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour européenne des droits de l’homme (Grande Chambre)',
    decisionDate: '23 février 2012',
    title: 'Hirsi Jamaa et autres c. Italie : interceptions en haute mer et non-refoulement',
    prompt:
      'Des migrants interceptés en haute mer par des navires militaires italiens avaient été reconduits vers la Libye sans examen individuel de leur situation. L’arrêt croise droit de la mer (juridiction de l’État du pavillon en haute mer) et droit international des droits de l’homme (interdiction des traitements inhumains et des expulsions collectives).',
    documentIds: ['iccpr-1966', 'unc-los-1982'],
    sourceUrl: 'https://hudoc.echr.coe.int/fre?i=001-109230',
    sourceLabel: 'Arrêt officiel CEDH (HUDOC) · req. no 27765/09',
    questions: [
      'Pourquoi les requérants relevaient-ils de la juridiction italienne alors que l’interception a eu lieu en haute mer ?',
      'Quelle est la portée du principe de non-refoulement face à un risque réel de traitements inhumains ou dégradants ?',
      'Pourquoi un accord bilatéral de coopération migratoire ne dispense-t-il pas un État de ses obligations conventionnelles en matière de droits de l’homme ?',
    ],
    analysisPoints: [
      'Contrôle exclusif de jure et de facto exercé à bord d’un navire battant pavillon d’un État (droit de la mer et contrôle personnel continu).',
      'Caractère absolu de l’interdiction de renvoyer une personne vers un risque réel de torture ou traitement inhumain (parallèle avec l’article 7 du PIDCP).',
      'Interdiction des expulsions collectives faute d’examen raisonnable et objectif de la situation particulière de chaque personne.',
    ],
  },
  {
    id: 'case-bangladesh-myanmar',
    matter: 'Droit de la mer',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Tribunal international du droit de la mer',
    decisionDate: '14 mars 2012',
    title: 'Bangladesh/Myanmar : délimitation maritime dans le golfe du Bengale',
    prompt:
      'À partir du dossier officiel du TIDM, repérez les espaces maritimes concernés (mer territoriale, ZEE, plateau continental en deçà et au-delà de 200 milles marins), le fondement de la compétence du Tribunal et la méthode en trois étapes appliquée pour aboutir à une solution équitable.',
    documentIds: ['unc-los-1982'],
    sourceUrl: 'https://www.itlos.org/en/main/cases/list-of-cases/case-no-16/',
    sourceLabel: 'Dossier officiel du TIDM · affaire no 16',
    questions: [
      'Quel titre de compétence (déclarations au titre de l’article 287) permet au TIDM de statuer ?',
      'Quels espaces maritimes le Tribunal a-t-il délimités, y compris au-delà de 200 milles marins ?',
      'Comment la méthode équidistance / circonstances pertinentes / test de disproportionnalité rattache-t-elle la solution aux articles 74 et 83 ?',
    ],
    analysisPoints: [
      'Compétence fondée sur des déclarations concordantes des deux États au titre de l’article 287 de la CNUDM.',
      'Première délimitation judiciaire d’un plateau continental au-delà de 200 milles marins sans attendre les recommandations de la Commission des limites (distinction entre délimitation et tracé des limites extérieures).',
      'Méthode en trois étapes : ligne d’équidistance provisoire, ajustement selon les circonstances pertinentes (concavité côtière), vérification de l’absence de disproportion marquée.',
    ],
  },
  {
    id: 'case-lubanga-icc',
    matter: 'Droit pénal international',
    difficulty: 'Intermédiaire',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour pénale internationale',
    decisionDate: '14 mars 2012',
    title: 'Le Procureur c. Thomas Lubanga Dyilo : premier jugement de la CPI et coaction',
    prompt:
      'Premier jugement rendu par la CPI en application de l’article 74 du Statut de Rome, dans la situation en RDC (renvoi par l’État partie). Étudiez la qualification du conflit, les crimes de guerre liés à la conscription et l’enrôlement d’enfants de moins de quinze ans et la théorie de la coaction fondée sur le contrôle conjoint du crime.',
    documentIds: ['rome-statute-1998', 'geneva-1949', 'ap-ii-1977'],
    sourceUrl: 'https://www.icc-cpi.int/drc/lubanga',
    sourceLabel: 'Dossier officiel de la CPI · affaire Lubanga',
    questions: [
      'Par quel mécanisme de l’article 13 du Statut de Rome la situation en RDC a-t-elle été portée devant la CPI ?',
      'Comment la Chambre de première instance I applique-t-elle la responsabilité pénale individuelle (article 25(3)(a), coaction) ?',
      'Pourquoi la distinction entre conflit armé international et non international a-t-elle été examinée par la Chambre ?',
    ],
    analysisPoints: [
      'Auto-saisine (renvoi par un État partie) en vertu de l’article 13(a) et examen de la complémentarité (article 17).',
      'Responsabilité individuelle en tant que coauteur (plan commun et contribution essentielle permettant de contrôler la commission du crime).',
      'Exigence de preuve au-delà de tout doute raisonnable (article 66 du Statut de Rome) et phase distincte consacrée aux réparations aux victimes (article 75).',
    ],
  },
  {
    id: 'case-al-mahdi-icc',
    matter: 'Droit pénal international',
    difficulty: 'Débutant',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour pénale internationale',
    decisionDate: '27 septembre 2016',
    title: 'Le Procureur c. Ahmad Al Faqi Al Mahdi : crimes de guerre contre le patrimoine culturel',
    prompt:
      'Première affaire devant la CPI centrée sur la destruction intentionnelle de bâtiments consacrés à la religion et de monuments historiques (mausolées de Tombouctou, Mali), et première affaire comportant un aveu de culpabilité (article 65 du Statut).',
    documentIds: ['rome-statute-1998', 'ap-ii-1977'],
    sourceUrl: 'https://www.icc-cpi.int/mali/al-mahdi',
    sourceLabel: 'Dossier officiel de la CPI · affaire Al Mahdi',
    questions: [
      'Sur quelle incrimination du Statut de Rome (article 8) reposent les poursuites ?',
      'Quelles vérifications la Chambre doit-elle accomplir avant d’accepter un aveu de culpabilité ?',
      'Comment la gravité de l’atteinte aux biens culturels protégés est-elle appréciée lors de la fixation de la peine ?',
    ],
    analysisPoints: [
      'Crime de guerre consistant à diriger intentionnellement des attaques contre des bâtiments consacrés à la religion et des monuments historiques non militaires (art. 8(2)(e)(iv)).',
      'L’aveu de culpabilité (art. 65) ne dispense pas la Chambre de vérifier qu’il est éclairé, volontaire et étayé par les faits de la cause.',
      'Dimension individuelle et collective du préjudice reconnu ensuite dans l’ordonnance de réparation.',
    ],
  },
  {
    id: 'case-genocide-bosnia-icj',
    matter: 'Responsabilité internationale',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '26 février 2007',
    title: 'Bosnie-Herzégovine c. Serbie-et-Monténégro : responsabilité étatique et obligation de prévenir le génocide',
    prompt:
      'Saisie sur le fondement de l’article IX de la Convention sur le génocide, la CIJ distingue la responsabilité internationale de l’État de la responsabilité pénale individuelle, applique les règles d’attribution des Articles de la CDI et précise la portée autonome de l’obligation de prévenir le génocide.',
    documentIds: ['genocide-convention-1948', 'arsiwa-2001', 'icj-statute'],
    sourceUrl: 'https://www.icj-cij.org/case/91',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 91',
    questions: [
      'Pourquoi la CIJ rejette-t-elle le critère du « contrôle global » (TPIY) au profit du « contrôle effectif » (Nicaragua / art. 8 ARSIWA) pour l’attribution à l’État ?',
      'En quoi l’obligation de prévenir le génocide est-elle une obligation de comportement (diligence due) et non de résultat ?',
      'Pourquoi la violation de l’obligation de prévenir n’entraîne-t-elle pas automatiquement une indemnisation financière pour le génocide lui-même ?',
    ],
    analysisPoints: [
      'Dualité des responsabilités : un État peut engager sa responsabilité internationale au titre de la Convention sans que cela transforme la CIJ en juridiction pénale.',
      'Application rigoureuse des articles 4 et 8 des Articles de la CDI (dépendance complète pour les organes de facto ; contrôle effectif pour les actes particuliers).',
      'Obligation de moyens de prévenir dès connaissance d’un risque sérieux, proportionnée à la capacité d’influencer les auteurs ; lien de causalité requis pour l’indemnisation.',
    ],
  },
  {
    id: 'case-lagrand-icj',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Intermédiaire',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '27 juin 2001',
    title: 'Affaire LaGrand (Allemagne c. États-Unis) : force obligatoire des mesures conservatoires',
    prompt:
      'Karl et Walter LaGrand, ressortissants allemands, ont été condamnés à mort aux États-Unis sans avoir été informés de leur droit à l’assistance consulaire. Walter LaGrand a été exécuté le 3 mars 1999 malgré une ordonnance en indication de mesures conservatoires rendue le jour même par la CIJ. Dans son arrêt, la Cour a tranché pour la première fois la controverse doctrinale sur le caractère obligatoire des mesures prises en vertu de l’article 41 de son Statut.',
    documentIds: ['icj-statute', 'vclt-1969', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/104',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 104',
    questions: [
      'Comment la CIJ utilise-t-elle les règles d’interprétation de la Convention de Vienne (art. 31 et 33 sur les traités authentifiés en plusieurs langues) pour interpréter l’article 41 du Statut ?',
      'Pourquoi la Cour conclut-elle que ses ordonnances de mesures conservatoires sont obligatoires ?',
      'Quel rôle jouent les assurances de non-répétition dans le dispositif de l’arrêt ?',
    ],
    analysisPoints: [
      'Divergence apparente entre les versions française (« indiquer ») et anglaise (« indicate » / « ought to be taken ») résolue par l’objet et le but du Statut (art. 33(4) CVDT).',
      'Sans caractère obligatoire, le pouvoir d’indiquer des mesures conservatoires ne permettrait pas de préserver les droits des parties et l’effectivité de l’arrêt futur.',
      'Illustration concrète des assurances de non-répétition (article 30 ARSIWA).',
    ],
  },

  {
    id: 'case-tehran-icj',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Intermédiaire',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '24 mai 1980',
    title: 'Personnel diplomatique et consulaire des États-Unis à Téhéran : inviolabilité et inaction de l’État',
    prompt:
      'Le 4 novembre 1979, des militants occupent l’ambassade des États-Unis à Téhéran et retiennent son personnel. L’Iran ne comparaît pas et invoque, par lettres, des décennies d’ingérence américaine. Étudiez comment la Cour distingue l’attaque initiale de la phase ultérieure et comment elle traite l’argument tiré d’abus de la mission.',
    documentIds: ['vcdr-1961', 'vccr-1963', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/64',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 64',
    questions: [
      'Quelle obligation l’Iran a-t-il violée lors de l’attaque initiale, alors que les militants n’agissaient pas pour son compte ?',
      'À partir de quand l’occupation devient-elle un fait de l’État iranien ?',
      'Pourquoi des activités illicites reprochées à la mission ne justifient-elles pas l’atteinte à son inviolabilité ?',
    ],
    analysisPoints: [
      'Première phase : manquement à l’obligation de protection des locaux et des personnes (art. 22(2) et 29 de la Convention de 1961).',
      'Seconde phase : l’approbation et le maintien de l’occupation par les autorités en font des actes de l’État (comparer l’article 11 des Articles de la CDI de 2001).',
      'Le droit diplomatique est un régime qui se suffit à lui-même : persona non grata et rupture des relations sont les remèdes prévus.',
    ],
  },
  {
    id: 'case-avena-icj',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '31 mars 2004',
    title: 'Avena et autres ressortissants mexicains : notification consulaire et réparation',
    prompt:
      'Le Mexique reproche aux États-Unis de ne pas avoir informé des ressortissants mexicains condamnés à mort de leurs droits au titre de l’article 36 de la Convention de 1963. Analysez le sens de l’expression « sans retard » et la forme de réparation retenue.',
    documentIds: ['vccr-1963', 'arsiwa-2001', 'icj-statute'],
    sourceUrl: 'https://www.icj-cij.org/case/128',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 128',
    questions: [
      'Quelles obligations distinctes l’article 36(1)(b) impose-t-il à l’État qui arrête un étranger ?',
      'Pourquoi la Cour écarte-t-elle l’annulation automatique des condamnations ?',
      'Quelle différence faut-il faire entre l’obligation internationale d’exécuter l’arrêt et son application par les tribunaux internes ?',
    ],
    analysisPoints: [
      '« Sans retard » ne signifie pas nécessairement immédiatement après l’arrestation, mais l’information est due dès que l’on se rend compte, ou qu’il y a des raisons de penser, que la personne est étrangère.',
      'Réparation : réexamen et revision effectifs des verdicts et des peines, par les moyens choisis par les États-Unis.',
      'La Cour suprême des États-Unis a jugé en 2008 (Medellín v. Texas) que l’arrêt n’était pas directement applicable en droit interne, sans remettre en cause l’obligation internationale.',
    ],
  },
  {
    id: 'case-nuclear-weapons-icj',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '8 juillet 1996',
    title: 'Licéité de la menace ou de l’emploi d’armes nucléaires : avis consultatif',
    prompt:
      'Saisie par l’Assemblée générale, la Cour recherche si le droit international autorise en toute circonstance la menace ou l’emploi d’armes nucléaires. Étudiez l’articulation entre la Charte, le droit international humanitaire et l’obligation de désarmement.',
    documentIds: ['npt-1968', 'un-charter', 'ap-i-1977'],
    sourceUrl: 'https://www.icj-cij.org/case/95',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 95',
    questions: [
      'Pourquoi la Cour ne trouve-t-elle ni autorisation spécifique ni interdiction complète et universelle des armes nucléaires ?',
      'Que laisse-t-elle en suspens au sujet de la légitime défense dans une circonstance extrême ?',
      'Quelle est la portée de l’obligation tirée de l’article VI du TNP ?',
    ],
    analysisPoints: [
      'L’emploi serait généralement contraire au droit humanitaire, mais la Cour ne conclut pas de façon définitive pour une circonstance extrême de légitime défense où la survie même de l’État serait en cause (point 2E, voix prépondérante du Président).',
      'Obligation unanimement affirmée de négocier de bonne foi et de mener à terme les négociations (point 2F).',
      'L’avis est antérieur au TIAN de 2017, qui ne lie que ses parties.',
    ],
  },
  {
    id: 'case-pulp-mills-icj',
    matter: 'Droit international de l’environnement',
    difficulty: 'Intermédiaire',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '20 avril 2010',
    title: 'Usines de pâte à papier sur le fleuve Uruguay : étude d’impact et prévention',
    prompt:
      'L’Argentine conteste l’autorisation par l’Uruguay de deux usines sur le fleuve frontière, régi par un statut bilatéral de 1975. Distinguez les obligations de procédure des obligations de fond et identifiez la place de l’évaluation d’impact.',
    documentIds: ['cbd-1992', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/135',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 135',
    questions: [
      'Quelles obligations procédurales l’Uruguay a-t-il méconnues ?',
      'Pourquoi la Cour ne constate-t-elle pas de violation des obligations de fond ?',
      'Quand une évaluation de l’impact sur l’environnement est-elle requise par le droit international général ?',
    ],
    analysisPoints: [
      'La violation des obligations d’informer et de négocier n’entraîne pas automatiquement celle des obligations de fond.',
      'L’évaluation d’impact est requise si l’activité risque d’avoir un impact préjudiciable important dans un cadre transfrontière ; son contenu relève du droit interne.',
      'Le constat de la violation procédurale constitue en l’espèce une satisfaction appropriée.',
    ],
  },
  {
    id: 'case-climate-opinion-icj',
    matter: 'Droit international de l’environnement',
    difficulty: 'Avancé',
    type: 'Affaire réelle · source officielle',
    isHypothetical: false,
    court: 'Cour internationale de Justice',
    decisionDate: '23 juillet 2025',
    title: 'Obligations des États en matière de changement climatique : avis consultatif',
    prompt:
      'À la demande de l’Assemblée générale, la Cour précise les obligations des États pour protéger le système climatique et les conséquences de leur violation. Reconstituez les sources mobilisées et le lien avec le droit de la responsabilité.',
    documentIds: ['unfccc-1992', 'kyoto-1997', 'paris-agreement-2015', 'arsiwa-2001'],
    sourceUrl: 'https://www.icj-cij.org/case/187',
    sourceLabel: 'Dossier officiel de la CIJ · affaire no 187',
    questions: [
      'Pourquoi les traités climatiques n’écartent-ils pas les autres règles du droit international ?',
      'Quelle marge les États conservent-ils dans la définition de leurs contributions nationales ?',
      'Quelles conséquences juridiques découlent d’un fait illicite en matière climatique ?',
    ],
    analysisPoints: [
      'Les traités climatiques ne forment pas une lex specialis excluant le droit coutumier de la prévention.',
      'Diligence requise exigeante : la contribution nationale doit pouvoir concourir à l’objectif de température.',
      'Régime ordinaire de la responsabilité : cessation, non-répétition et réparation si le lien de causalité est établi. L’avis n’est pas obligatoire en lui-même.',
    ],
  },
  // =========================================================================
  // HYPOTHÈSES PÉDAGOGIQUES FICTIVES (CLAIREMENT MARQUÉES)
  // =========================================================================
  {
    id: 'case-treaty-withdrawal',
    matter: 'Droit des traités',
    difficulty: 'Intermédiaire',
    type: 'Hypothèse pédagogique · faits fictifs',
    isHypothetical: true,
    title: 'Annonce médiatique d’un retrait d’un traité multilatéral (cas fictif)',
    prompt:
      'Dans cette hypothèse entièrement fictive, le gouvernement d’un État A annonce lors d’une conférence de presse son « retrait immédiat » d’un traité multilatéral de protection de l’environnement, sans déposer d’instrument écrit auprès du dépositaire. Ne concluez pas que le retrait est effectif : vérifiez la clause de retrait du traité, les règles supplétives de la Convention de Vienne (art. 54, 56, 65–68) et les faits manquants.',
    documentIds: ['vclt-1969'],
    sourceUrl: 'https://legal.un.org/ilc/texts/instruments/english/conventions/1_1_1969.pdf',
    sourceLabel: 'Convention de Vienne sur le droit des traités · texte ONU',
    questions: [
      'Le traité contient-il une clause de retrait ou de dénonciation (délai de préavis, forme écrite) ?',
      'En l’absence de clause, quelles conditions exige l’article 56 de la Convention de Vienne de 1969 ?',
      'Quels effets produit une simple déclaration de presse par rapport à une notification écrite au dépositaire ?',
    ],
    analysisPoints: [
      'Vérifier d’abord les clauses finales du traité concerné (lex specialis) et la qualité de partie de l’État A.',
      'En l’absence de clause, le retrait est en principe exclu sauf intention des parties ou nature du traité, avec préavis d’au moins douze mois (art. 56).',
      'La notification doit être écrite et émaner d’une autorité compétente (art. 67) ; jusqu’à la prise d’effet régulière, le traité demeure obligatoire (art. 26).',
    ],
  },
  {
    id: 'case-civilian-protection',
    matter: 'Droit international humanitaire',
    difficulty: 'Intermédiaire',
    type: 'Hypothèse pédagogique · faits fictifs',
    isHypothetical: true,
    title: 'Capture de personnes hors de combat lors d’hostilités (cas fictif)',
    prompt:
      'Dans cette hypothèse entièrement fictive, des combattants blessés et des civils accompagnant un convoi sont capturés lors d’affrontements armés. Classez méthodiquement les informations factuelles et juridiques à établir avant toute qualification : nature du conflit, statut des personnes, traités ratifiés par les parties et garanties minimales applicables.',
    documentIds: ['geneva-1949', 'ap-i-1977', 'ap-ii-1977'],
    sourceUrl: 'https://ihl-databases.icrc.org/en/ihl-treaties',
    sourceLabel: 'Base officielle du CICR · traités de DIH',
    questions: [
      'Quels faits déterminent s’il s’agit d’un conflit armé international (art. 2 commun) ou non international (art. 3 commun / PA II) ?',
      'Quelles protections minimales demeurent applicables dans tous les cas dès qu’une personne est hors de combat ?',
      'Comment séparer une allégation médiatique d’un fait juridiquement établi ?',
    ],
    analysisPoints: [
      'Étape 1 : qualifier le conflit (affrontement entre États vs État et groupe armé organisé d’une intensité suffisante).',
      'Étape 2 : vérifier les ratifications des Protocoles I et II et identifier le statut des personnes (prisonnier de guerre en CAI sous CG III art. 4, ou personne protégée / garanties fondamentales art. 3 commun et PA I art. 75).',
      'Étape 3 : rappeler que l’obligation de traitement humain et l’interdiction de la torture s’appliquent sans distinction ni réciprocité.',
    ],
  },
  {
    id: 'case-eez-fishing-hypo',
    matter: 'Droit de la mer',
    difficulty: 'Débutant',
    type: 'Hypothèse pédagogique · faits fictifs',
    isHypothetical: true,
    title: 'Arraisonnement d’un navire étranger à 140 milles marins des côtes (cas fictif)',
    prompt:
      'Dans cette hypothèse entièrement fictive, un garde-côte de l’État B arraisonne un chalutier battant pavillon de l’État C à 140 milles marins des lignes de base de l’État B, en affirmant que ce navire pêchait sans permis. L’État C soutient que le navire ne faisait que transiter librement. Identifiez l’espace maritime, les droits concurrents et les mécanismes de règlement applicables.',
    documentIds: ['unc-los-1982'],
    sourceUrl: 'https://www.un.org/depts/los/convention_agreements/texts/unclos/unclos_e.pdf',
    sourceLabel: 'Texte officiel de la CNUDM · ONU',
    questions: [
      'Dans quel espace maritime l’incident se situe-t-il, et quelle condition préalable doit être vérifiée (proclamation d’une ZEE) ?',
      'Quelle différence juridique sépare la pêche sans autorisation (art. 56 et 73) du simple transit maritime (art. 58) ?',
      'Si le navire est immobilisé, quel mécanisme spécifique la CNUDM prévoit-elle pour sa prompte mainlevée (art. 73(2) et 292) ?',
    ],
    analysisPoints: [
      'À 140 milles marins, on se situe hors mer territoriale (12 milles) et dans l’emprise possible de la ZEE (jusqu’à 200 milles) si l’État B l’a établie.',
      'L’État côtier a compétence de police sur la pêche en ZEE (art. 73), mais ne peut pas entraver la liberté de navigation d’un navire en simple transit (art. 58) ni infliger de peine d’emprisonnement pour infraction de pêche sauf accord contraire (art. 73(3)).',
      'En cas d’immobilisation, la prompte mainlevée contre caution raisonnable (art. 73(2)) peut être portée devant le TIDM (art. 292) si les deux États sont parties à la CNUDM.',
    ],
  },
  {
    id: 'case-border-dispute-hypo',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Débutant',
    type: 'Hypothèse pédagogique · faits fictifs',
    isHypothetical: true,
    title: 'Différend frontalier terrestre et choix d’un mode de règlement (cas fictif)',
    prompt:
      'Dans cette hypothèse entièrement fictive, deux États voisins D et E se disputent une vallée frontalière. Aucun des deux n’a souscrit de déclaration facultative au titre de l’article 36(2) du Statut de la CIJ, mais tous deux souhaitent éviter toute escalade. Comparez les options juridiques et diplomatiques ouvertes aux deux gouvernements.',
    documentIds: ['un-charter', 'icj-statute', 'manila-1982', 'hague-pacific-1907'],
    sourceUrl: 'https://legal.un.org/avl/ha/mdpsid/mdpsid.html',
    sourceLabel: 'Déclaration de Manille · Bibliothèque audiovisuelle de l’ONU',
    questions: [
      'L’État D peut-il assigner unilatéralement l’État E devant la CIJ en l’absence de titre de compétence ?',
      'Quels avantages et limites distinguent une médiation, une commission d’enquête, un arbitrage et un compromis devant la CIJ ?',
      'Quelles obligations pèsent sur les deux États pendant toute la durée de la recherche d’une solution ?',
    ],
    analysisPoints: [
      'Impossible d’imposer unilatéralement la CIJ sans titre de compétence (art. 36 Statut) ; les parties peuvent toutefois conclure un compromis spécial (art. 36(1)) ou un compromis d’arbitrage.',
      'Les modes diplomatiques (négociation, médiation, conciliation) préservent la maîtrise de l’issue mais n’aboutissent pas à une décision obligatoire ; les modes juridictionnels (arbitrage, CIJ) produisent une décision obligatoire fondée sur le droit.',
      'Pendant toute la procédure, obligation de bonne foi, de non-recours à la menace ou à l’emploi de la force (art. 2(4) Charte) et de non-aggravation (Déclaration de Manille).',
    ],
  },
  {
    id: 'case-asylum-border-hypo',
    matter: 'Droit des réfugiés',
    difficulty: 'Intermédiaire',
    type: 'Hypothèse pédagogique · faits fictifs',
    isHypothetical: true,
    title: 'Arrivée irrégulière et demande d’asile à la frontière (cas fictif)',
    prompt:
      'Dans cette hypothèse entièrement fictive, une journaliste fuit l’État X, où elle est poursuivie pour ses articles, et entre sans visa dans l’État Y, partie à la Convention de 1951 et au Protocole de 1967. La police veut la condamner pour entrée irrégulière et la renvoyer le jour même. Déterminez les vérifications à faire avant toute mesure.',
    documentIds: ['refugee-convention-1951', 'refugee-protocol-1967', 'cat-1984'],
    sourceUrl: 'https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=V-2&chapter=5&clang=_fr',
    sourceLabel: 'Collection des traités des Nations unies · Convention de 1951',
    questions: [
      'Les éléments de l’article 1A(2) sont-ils réunis et quels faits restent à établir ?',
      'L’article 31 fait-il obstacle à une sanction pénale pour entrée irrégulière ?',
      'Le renvoi vers X peut-il avoir lieu avant l’examen de la demande ?',
    ],
    analysisPoints: [
      'Crainte fondée, motif (opinions politiques), persécution, présence hors du pays et absence de protection : chaque critère se vérifie séparément.',
      'Article 31 : arrivée directe, présentation sans délai et raisons valables.',
      'Article 33 : la qualité de réfugié étant déclaratoire, un renvoi sans examen risque de constituer un refoulement ; l’interdiction absolue de l’article 3 de la Convention contre la torture s’ajoute.',
    ],
  },
  {
    id: 'case-lunar-mining-hypo',
    matter: 'Espaces internationaux',
    difficulty: 'Avancé',
    type: 'Hypothèse pédagogique · faits fictifs',
    isHypothetical: true,
    title: 'Extraction privée de ressources lunaires (cas fictif)',
    prompt:
      'Dans cette hypothèse entièrement fictive, une société autorisée par l’État A installe un site d’extraction de glace sur la Lune, déclare la zone interdite aux autres opérateurs et vend la glace. Un débris de son engin endommage un module de l’État B. A et B sont parties au Traité de 1967. Séparez ce que le Traité règle de ce qu’il laisse débattu.',
    documentIds: ['outer-space-treaty-1967', 'arsiwa-2001'],
    sourceUrl: 'https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/introouterspacetreaty.html',
    sourceLabel: 'UNOOSA · Traité sur l’espace de 1967',
    questions: [
      'La zone d’exclusion est-elle compatible avec les articles I et II ?',
      'L’État A répond-il des actes de la société et des dommages subis par B ?',
      'La vente de la ressource extraite équivaut-elle à une appropriation nationale ?',
    ],
    analysisPoints: [
      'Libre accès à toutes les régions des corps célestes (art. I) et non-appropriation, y compris par utilisation ou occupation (art. II).',
      'Article VI pour les activités privées nationales ; article VII et Convention de 1972 pour les dommages, avec un régime de faute pour ceux causés ailleurs qu’à la surface de la Terre.',
      'Le statut des ressources extraites reste discuté ; consultations prévues par l’article IX en cas de gêne potentiellement nuisible.',
    ],
  },
]

export const reflectionPrompts: ReflectionPrompt[] = [
  {
    id: 'ref-dip-1',
    matter: 'Droit international public',
    difficulty: 'Débutant',
    prompt:
      'Comment distinguer une règle primaire qui impose une obligation d’une règle secondaire qui traite des conséquences de sa violation ?',
    documentIds: ['un-charter', 'arsiwa-2001'],
    plan: {
      problematique:
        'En quoi la distinction entre normes primaires et normes secondaires structure-t-elle le raisonnement en droit international public ?',
      sections: [
        {
          heading: 'I. L’identification des règles primaires : le contenu de l’obligation',
          points: [
            'Définition : règles qui prescrivent, interdisent ou autorisent un comportement donné (ex. art. 2(4) Charte, obligations conventionnelles ou coutumières).',
            'Vérification préalable : source applicable (art. 38 Statut CIJ), opposabilité à l’État concerné, champ temporel et matériel.',
          ],
        },
        {
          heading: 'II. Le rôle des règles secondaires : constat, attribution et conséquences',
          points: [
            'Règles de reconnaissance, de modification et de responsabilité (Convention de Vienne pour les traités ; Articles de la CDI de 2001 pour la responsabilité).',
            'Articulation concrète : sans violation d’une règle primaire opposable, les règles secondaires de responsabilité (art. 2 et 30–37 ARSIWA) ne se déclenchent pas.',
          ],
        },
      ],
      references: [
        'Charte des Nations unies (art. 2)',
        'Statut de la CIJ (art. 38)',
        'Articles de la CDI (2001), intro. et art. 1–2',
      ],
      pitfalls: [
        'Confondre l’existence d’une règle secondaire (ex. réparation) avec la preuve qu’une obligation primaire a été violée.',
        'Présenter les Articles de la CDI de 2001 comme un traité alors qu’il s’agit d’un texte de codification non conventionnel.',
      ],
    },
  },
  {
    id: 'ref-dip-2',
    matter: 'Droit international public',
    difficulty: 'Avancé',
    prompt:
      'Dans quelle mesure l’architecture du Conseil de sécurité (Chapitre VII) concilie-t-elle sécurité collective et souveraineté des États membres ?',
    documentIds: ['un-charter'],
    plan: {
      problematique:
        'Comment la Charte organise-t-elle l’équilibre entre centralisation des pouvoirs coercitifs au Conseil de sécurité et garanties souveraines des États ?',
      sections: [
        {
          heading: 'I. Une délégation de pouvoirs contraignants encadrée par la Charte',
          points: [
            'Responsabilité principale (art. 24), caractère obligatoire des décisions (art. 25) et primauté sur les autres accords (art. 103).',
            'Graduation du Chapitre VII : constatation (art. 39), sanctions non armées (art. 41), autorisation de la force (art. 42).',
          ],
        },
        {
          heading: 'II. Limites juridiques, politiques et subsidiarité',
          points: [
            'Respect des buts et principes des Nations unies (art. 24(2)), réserve de la compétence nationale levée uniquement sous le Chapitre VII (art. 2(7)).',
            'Maintien du droit naturel de légitime défense (art. 51) et contrainte du droit de veto des cinq membres permanents (art. 27(3)).',
          ],
        },
      ],
      references: ['Charte des Nations unies, art. 2(7), 24, 25, 27(3), 39–42, 51, 103'],
      pitfalls: [
        'Assimiler toute résolution du Conseil de sécurité à une décision obligatoire du Chapitre VII sans vérifier sa base juridique et sa formulation.',
      ],
    },
  },
  {
    id: 'ref-tr-1',
    matter: 'Droit des traités',
    difficulty: 'Intermédiaire',
    prompt:
      'Pourquoi la date d’entrée en vigueur d’un traité ne suffit-elle pas à déterminer si un État précis est lié par lui ?',
    documentIds: ['vclt-1969', 'vclt-1986'],
    plan: {
      problematique:
        'Quelles étapes juridiques distinctes conditionnent l’opposabilité d’un traité international à un État déterminé ?',
      sections: [
        {
          heading: 'I. Distinction entre existence objective du traité et engagement individuel de l’État',
          points: [
            'Entrée en vigueur générale du traité (atteinte du seuil de ratifications) vs entrée en vigueur à l’égard d’un État précis (art. 24 CVDT).',
            'Effet relatif des traités (pacta tertiis, art. 34) : un État non partie n’est pas lié par le texte conventionnel en tant que tel.',
          ],
        },
        {
          heading: 'II. Vérifications complémentaires indispensables chez le dépositaire',
          points: [
            'Distinction entre signature simple (obligation minimale de ne pas priver le traité de son objet et but, art. 18) et expression définitive du consentement (ratification, adhésion, art. 11–16).',
            'Portée des réserves et objections (art. 19–21), des déclarations interprétatives et d’un éventuel retrait ou suspension.',
          ],
        },
      ],
      references: [
        'Convention de Vienne de 1969 (art. 11–24, 34)',
        'Convention de Vienne de 1986 (art. 85, non entrée en vigueur)',
      ],
      pitfalls: [
        'Confondre l’adoption d’un traité, sa signature et sa ratification.',
        'Oublier qu’une règle conventionnelle peut toutefois lier un État tiers si elle reflète par ailleurs une norme coutumière (art. 38 CVDT).',
      ],
    },
  },
  {
    id: 'ref-tr-2',
    matter: 'Droit des traités',
    difficulty: 'Avancé',
    prompt:
      'Comment la Convention de Vienne de 1969 concilie-t-elle la stabilité des engagements conventionnels avec l’évolution des circonstances ?',
    documentIds: ['vclt-1969'],
    plan: {
      problematique:
        'Dans quelle mesure le droit des traités admet-il l’adaptation ou la fin d’un traité sans affaiblir la règle pacta sunt servanda ?',
      sections: [
        {
          heading: 'I. La primauté du principe de stabilité et l’interprétation évolutive',
          points: [
            'Pacta sunt servanda et bonne foi (art. 26) ; impossibilité d’invoquer le droit interne (art. 27).',
            'Adaptation encadrée : pratique ultérieure (art. 31(3)(b)), amendement et modification (art. 39–41).',
          ],
        },
        {
          heading: 'II. Des causes d’extinction ou de suspension strictement verrouillées',
          points: [
            'Conditions exigeantes de la violation substantielle (art. 60), de l’impossibilité d’exécution (art. 61) et du changement fondamental de circonstances (art. 62, exclu pour les frontières).',
            'Encadrement procédural (art. 65–68) et jurisprudence restrictive de la CIJ (Gabčíkovo-Nagymaros, 1997).',
          ],
        },
      ],
      references: ['Convention de Vienne de 1969 (art. 26, 31, 60–62, 65–68)', 'CIJ, Gabčíkovo-Nagymaros (1997)'],
      pitfalls: [
        'Présenter le changement fondamental de circonstances comme une clause de convenance politique ou économique.',
      ],
    },
  },
  {
    id: 'ref-dih-1',
    matter: 'Droit international humanitaire',
    difficulty: 'Avancé',
    prompt:
      'Quels éléments factuels et juridiques faut-il établir avant de choisir entre les règles applicables aux conflits armés internationaux et non internationaux ?',
    documentIds: ['geneva-1949', 'ap-i-1977', 'ap-ii-1977'],
    plan: {
      problematique:
        'Selon quelle méthode objective qualifie-t-on une situation de violence armée afin de déterminer le régime de DIH applicable ?',
      sections: [
        {
          heading: 'I. Les critères de qualification des conflits armés internationaux (CAI)',
          points: [
            'Recours à la force armée entre deux ou plusieurs États ou occupation de territoire, même sans déclaration de guerre ni résistance armée (art. 2 commun CG 1949).',
            'Hypothèse d’internationalisation d’un conflit interne lorsqu’un État étranger intervient directement ou exerce un contrôle global sur un groupe armé.',
          ],
        },
        {
          heading: 'II. Les seuils des conflits armés non internationaux (CANI) et leurs sous-régimes',
          points: [
            'Article 3 commun : violence armée prolongée d’une certaine intensité et degré minimal d’organisation des groupes armés (exclusion des troubles intérieurs et émeutes).',
            'Protocole additionnel II (art. 1er) : seuil plus exigeant (forces armées étatiques partie au conflit, commandement responsable et contrôle territorial).',
          ],
        },
      ],
      references: [
        'Conventions de Genève de 1949 (art. 2 et 3 communs)',
        'Protocole I (1977)',
        'Protocole II (1977, art. 1)',
      ],
      pitfalls: [
        'Confondre jus ad bellum (licéité du recours à la force sous la Charte) et jus in bello (règles de DIH applicables également à toutes les parties au conflit).',
      ],
    },
  },
  {
    id: 'ref-dih-2',
    matter: 'Droit international humanitaire',
    difficulty: 'Intermédiaire',
    prompt:
      'Comment les principes de distinction, de proportionnalité et de précaution s’articulent-ils dans la conduite des hostilités ?',
    documentIds: ['ap-i-1977', 'geneva-1949'],
    plan: {
      problematique:
        'En quoi ces trois principes forment-ils un filtre cumulatif encadrant chaque opération militaire en conflit armé ?',
      sections: [
        {
          heading: 'I. La distinction comme condition préalable absolue',
          points: [
            'Interdiction absolue de cibler la population civile ou des biens civils (art. 48, 51 et 52 PA I).',
            'Définition stricte de l’objectif militaire (contribution effective à l’action militaire et avantage militaire précis).',
          ],
        },
        {
          heading: 'II. Proportionnalité et précautions face aux dommages civils incidents',
          points: [
            'Proportionnalité (art. 51(5)(b)) : interdit toute attaque dont on peut attendre des dommages civils incidents excessifs par rapport à l’avantage militaire concret et direct attendu.',
            'Précautions dans l’attaque (art. 57) : vérification de la cible, choix des moyens, avertissement effectif quand les circonstances le permettent, annulation si la cible n’est plus militaire.',
          ],
        },
      ],
      references: ['Protocole additionnel I (1977), art. 35, 48, 51, 52 et 57'],
      pitfalls: [
        'Croire que la proportionnalité autorise de viser directement des civils si l’avantage militaire est élevé : la distinction est préalable et absolue.',
      ],
    },
  },
  {
    id: 'ref-didh-1',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Intermédiaire',
    prompt:
      'Comment analyser ensemble le texte conventionnel, le statut de l’État partie et les mécanismes de contrôle, sans confondre obligation et constat de violation ?',
    documentIds: ['iccpr-1966', 'icescr-1966'],
    plan: {
      problematique:
        'Quelle méthodologie rigoureuse permet d’examiner une situation au regard des Pactes de 1966 sans anticiper une qualification juridictionnelle ?',
      sections: [
        {
          heading: 'I. L’établissement du cadre normatif opposable à l’État',
          points: [
            'Vérifier la ratification du PIDCP ou du PIDESC, les réserves déposées et les éventuelles notifications de dérogation (art. 4 PIDCP).',
            'Identifier la nature de l’obligation : immédiate (ex. interdiction de la torture, non-discrimination) vs réalisation progressive au maximum des ressources disponibles (art. 2(1) PIDESC).',
          ],
        },
        {
          heading: 'II. Le contrôle de la conformité et la portée des mécanismes de suivi',
          points: [
            'Examiner les restrictions licites (légalité, but légitime, nécessité/proportionnalité, ex. art. 19(3) PIDCP).',
            'Distinguer les constats d’un organe quasi-juridictionnel (Comité des droits de l’homme, Comité DESC) des arrêts obligatoires d’une juridiction (CIJ, CEDH) et des simples rapports d’alerte.',
          ],
        },
      ],
      references: ['PIDCP (1966, art. 2, 4, 19, 28)', 'PIDESC (1966, art. 2)', 'CIJ, Ahmadou Sadio Diallo (2010)'],
      pitfalls: [
        'Omettre de vérifier si l’État a adhéré au Protocole facultatif autorisant les communications individuelles.',
      ],
    },
  },
  {
    id: 'ref-didh-2',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Avancé',
    prompt:
      'Pourquoi la distinction entre droits civils et politiques et droits économiques, sociaux et culturels est-elle aujourd’hui nuancée dans la pratique internationale ?',
    documentIds: ['iccpr-1966', 'icescr-1966'],
    plan: {
      problematique:
        'Au-delà de la dualité des deux Pactes de 1966, comment se manifestent les obligations positives et l’indivisibilité des droits humains ?',
      sections: [
        {
          heading: 'I. Les différences textuelles initiales des deux Pactes de 1966',
          points: [
            'PIDCP : obligations formulées comme immédiatement exigibles (respecter et garantir, art. 2) avec noyau indérogeable (art. 4).',
            'PIDESC : clause de réalisation progressive au maximum des ressources disponibles (art. 2(1)).',
          ],
        },
        {
          heading: 'II. Les convergences dans la jurisprudence et la doctrine contemporaines',
          points: [
            'Typologie tripartite commune : obligations de respecter (abstention), protéger (contre les tiers) et mettre en œuvre (mesures positives et budgétaires, y compris pour la justice ou la détention au titre du PIDCP).',
            'Obligations immédiates dans le PIDESC (non-discrimination, obligations fondamentales minimales) et protection par ricochet devant les juridictions.',
          ],
        },
      ],
      references: ['PIDCP (1966, art. 2, 6, 14)', 'PIDESC (1966, art. 2(1)–(2), 11, 12, 13)'],
      pitfalls: [
        'Réduire le PIDCP à de simples obligations négatives gratuites et le PIDESC à de simples vœux non juridiques.',
      ],
    },
  },
  {
    id: 'ref-mer-1',
    matter: 'Droit de la mer',
    difficulty: 'Avancé',
    prompt:
      'Quelles distinctions entre mer territoriale, zone économique exclusive et plateau continental sont nécessaires avant d’analyser un différend de délimitation ?',
    documentIds: ['unc-los-1982'],
    plan: {
      problematique:
        'Comment le zonage fonctionnel de la CNUDM détermine-t-il les droits des États et les méthodes de délimitation maritime ?',
      sections: [
        {
          heading: 'I. Nature juridique et étendue des trois espaces',
          points: [
            'Mer territoriale (max 12 milles, art. 2–3) : souveraineté pleine de l’État côtier, limitée par le droit de passage inoffensif (art. 17).',
            'ZEE (max 200 milles, art. 55–58) : doit être proclamée ; droits souverains sur les ressources de la colonne d’eau et des fonds, mais liberté de navigation/survol pour tous.',
            'Plateau continental (art. 76–77) : droits ipso facto et ab initio sur les fonds marins et sous-sol, pouvant dépasser 200 milles selon la géomorphologie.',
          ],
        },
        {
          heading: 'II. Conséquences sur les règles et méthodes de délimitation',
          points: [
            'Mer territoriale (art. 15) : règle médiane/équidistance sauf titre historique ou circonstances spéciales.',
            'ZEE et plateau continental (art. 74 et 83) : recherche d’une solution équitable ; méthode jurisprudentielle en trois étapes (équidistance provisoire, circonstances pertinentes, test de disproportionnalité).',
          ],
        },
      ],
      references: ['CNUDM (1982), art. 2–3, 15, 17, 56–58, 74, 76–77, 83', 'TIDM, Bangladesh/Myanmar (2012)'],
      pitfalls: ['Parler de « souveraineté » sur la ZEE au lieu de « droits souverains finalisés et juridiction ».'],
    },
  },
  {
    id: 'ref-mer-2',
    matter: 'Droit de la mer',
    difficulty: 'Débutant',
    prompt:
      'Comment la CNUDM équilibre-t-elle la liberté de navigation internationale et la protection du milieu marin ?',
    documentIds: ['unc-los-1982'],
    plan: {
      problematique:
        'De quelle manière la Convention de 1982 articule-t-elle les libertés maritimes traditionnelles avec les responsabilités environnementales modernes ?',
      sections: [
        {
          heading: 'I. La préservation des libertés de communication maritime',
          points: [
            'Passage inoffensif en mer territoriale (art. 17), passage en transit dans les détroits internationaux, liberté de navigation en ZEE (art. 58) et en haute mer (art. 87).',
            'Juridiction principale de l’État du pavillon en haute mer.',
          ],
        },
        {
          heading: 'II. L’obligation transversale de protection du milieu marin (Partie XII)',
          points: [
            'Obligation générale de protéger et préserver le milieu marin dans tous les espaces (art. 192).',
            'Compétences environnementales encadrées de l’État côtier en ZEE (art. 56 et 220) et de l’État du port, avec garanties contre les entraves abusives à la navigation.',
          ],
        },
      ],
      references: ['CNUDM (1982), art. 17, 56, 58, 87, 192'],
      pitfalls: [
        'Limiter l’obligation de l’article 192 aux seules eaux côtières alors qu’elle vaut pour l’ensemble du milieu marin.',
      ],
    },
  },
  {
    id: 'ref-dpi-1',
    matter: 'Droit pénal international',
    difficulty: 'Intermédiaire',
    prompt:
      'Pourquoi faut-il distinguer compétence de la CPI, recevabilité d’une affaire et responsabilité pénale individuelle ?',
    documentIds: ['rome-statute-1998'],
    plan: {
      problematique:
        'Comment s’enchaînent les filtres juridictionnels et substantiels du Statut de Rome avant toute condamnation ?',
      sections: [
        {
          heading: 'I. Compétence et recevabilité : deux filtres préalables distincts',
          points: [
            'Compétence : matérielle (art. 5–8 bis), temporelle (art. 11), territoriale ou personnelle (art. 12) et mode de saisine (art. 13).',
            'Recevabilité (art. 17) : même compétente, la Cour écarte l’affaire en vertu de la complémentarité si un État enquête ou poursuit véritablement, ou faute de gravité suffisante.',
          ],
        },
        {
          heading: 'II. La responsabilité pénale individuelle : exigence probatoire au fond',
          points: [
            'Un jugement au fond (art. 74) exige la preuve au-delà de tout doute raisonnable des éléments matériels, moraux et du mode de participation individuelle (art. 25 ou 28).',
            'Séparation complète avec la responsabilité internationale de l’État (non jugé par la CPI).',
          ],
        },
      ],
      references: ['Statut de Rome (1998), art. 5–8 bis, 11–13, 17, 25, 28, 66, 74', 'CPI, Lubanga (2012)'],
      pitfalls: [
        'Croire qu’un mandat d’arrêt ou l’ouverture d’une enquête vaut déjà constat définitif de culpabilité.',
      ],
    },
  },
  {
    id: 'ref-dpi-2',
    matter: 'Droit pénal international',
    difficulty: 'Avancé',
    prompt:
      'En quoi la responsabilité internationale d’un État pour génocide et la responsabilité pénale individuelle devant la CPI sont-elles juridiquement indépendantes mais complémentaires ?',
    documentIds: ['genocide-convention-1948', 'rome-statute-1998', 'arsiwa-2001'],
    plan: {
      problematique:
        'Comment le droit international articule-t-il répression individuelle et responsabilité étatique face au crime de génocide ?',
      sections: [
        {
          heading: 'I. Deux ordres de responsabilité aux juridictions et sanctions distinctes',
          points: [
            'Responsabilité pénale individuelle : jugée par les tribunaux nationaux ou la CPI (Statut de Rome), débouchant sur des peines pénales personnelles.',
            'Responsabilité internationale de l’État : examinée par la CIJ (art. IX Convention de 1948), débouchant sur cessation et réparation (Articles de la CDI), non sur une « peine pénale » contre l’État.',
          ],
        },
        {
          heading: 'II. Interactions probatoires et normatives',
          points: [
            'Définition substantielle commune du génocide (art. II Convention de 1948 / art. 6 Statut de Rome) et exigence du dolus specialis.',
            'Utilisation prudente par la CIJ des constats factuels établis au-delà de tout doute raisonnable par les juridictions pénales internationales (Bosnie c. Serbie, 2007).',
          ],
        },
      ],
      references: [
        'Convention sur le génocide (1948, art. I–IV, IX)',
        'Statut de Rome (art. 6, 25)',
        'CIJ, Bosnie-Herzégovine c. Serbie-et-Monténégro (2007)',
      ],
      pitfalls: [
        'Confondre la CIJ et la CPI ou affirmer qu’une condamnation individuelle entraîne automatiquement la responsabilité de l’État.',
      ],
    },
  },
  {
    id: 'ref-resp-1',
    matter: 'Responsabilité internationale',
    difficulty: 'Avancé',
    prompt:
      'Pourquoi l’attribution d’un comportement à un État et l’existence d’une violation sont-elles deux questions juridiques distinctes ?',
    documentIds: ['arsiwa-2001'],
    plan: {
      problematique:
        'Pourquoi la séparation entre élément subjectif (attribution) et élément objectif (violation) est-elle indispensable à la rigueur de l’analyse en responsabilité internationale ?',
      sections: [
        {
          heading: 'I. L’attribution : rattacher un fait concret à l’État comme personne morale',
          points: [
            'L’État n’agit que par des personnes physiques ou organes : règles des articles 4 à 11 des Articles de la CDI (organes de jure, prérogatives de puissance publique, ultra vires, contrôle effectif, adoption ultérieure).',
            'Un acte grave commis par des particuliers sans lien d’attribution n’engage pas directement l’État pour cet acte (mais peut révéler un manquement propre de l’État à une obligation de diligence ou de prévention).',
          ],
        },
        {
          heading: 'II. La violation : confronter le comportement attribué à une obligation opposable',
          points: [
            'Un comportement parfaitement attribuable à un organe étatique n’est illicite que s’il méconnaît une obligation internationale en vigueur pour cet État au moment des faits (art. 12–13).',
            'Examen ensuite des éventuelles circonstances excluant l’illicéité (art. 20–26) avant de conclure aux conséquences juridiques (art. 30–37).',
          ],
        },
      ],
      references: ['Articles de la CDI (2001), art. 2, 4–13, 20–26', 'CIJ, Nicaragua (1986) ; Bosnie c. Serbie (2007)'],
      pitfalls: [
        'Imputer automatiquement à un État tout fait survenu sur son territoire sans distinguer attribution directe et obligation de diligence due.',
      ],
    },
  },
  {
    id: 'ref-resp-2',
    matter: 'Responsabilité internationale',
    difficulty: 'Intermédiaire',
    prompt:
      'En quoi les contre-mesures se distinguent-elles de la rétorsion et des sanctions décidées par le Conseil de sécurité ?',
    documentIds: ['arsiwa-2001', 'un-charter'],
    plan: {
      problematique:
        'Comment le droit international classe-t-il les réactions unilatérales et collectives face à un comportement illicite ou inamical ?',
      sections: [
        {
          heading: 'I. Rétorsion vs contre-mesures : la frontière de l’illicéité intrinsèque',
          points: [
            'Rétorsion : mesure inamicale mais intrinsèquement licite (ex. rupture des relations diplomatiques, réduction d’une aide discrétionnaire).',
            'Contre-mesure (art. 22 et 49–53 ARSIWA) : mesure intrinsèquement contraire à une obligation internationale, dont l’illicéité est exclue uniquement en réponse à un fait illicite préalable et sous conditions strictes (proportionnalité, réversibilité, limites de l’art. 50).',
          ],
        },
        {
          heading: 'II. Contre-mesures unilatérales vs mesures collectives du Chapitre VII',
          points: [
            'Les sanctions du Conseil de sécurité (art. 41 Charte) relèvent d’un mécanisme institutionnel centralisé et obligatoire (art. 25 et 103), qui n’exige pas juridiquement le constat préalable d’un fait illicite au sens des ARSIWA.',
          ],
        },
      ],
      references: ['Articles de la CDI (2001), art. 22 et 49–53', 'Charte des Nations unies (art. 25, 41, 103)'],
      pitfalls: [
        'Utiliser le mot « sanction » de façon indifférenciée pour une rétorsion, une contre-mesure unilatérale et une mesure obligatoire de l’ONU.',
      ],
    },
  },
  {
    id: 'ref-rpd-1',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Débutant',
    prompt: 'Quels critères peuvent guider le choix entre négociation, médiation, arbitrage et règlement judiciaire ?',
    documentIds: ['un-charter', 'manila-1982', 'hague-pacific-1907', 'icj-statute'],
    plan: {
      problematique:
        'Comment la nature d’un différend et la volonté politique des États orientent-elles le libre choix des moyens de règlement pacifique ?',
      sections: [
        {
          heading: 'I. Les modes diplomatiques : souplesse, confidentialité et maîtrise de l’issue',
          points: [
            'Négociation directe, bons offices, médiation, enquête (établissement des faits) et conciliation.',
            'Adaptés aux différends fortement politiques ou nécessitant un compromis global ; l’accord final dépend du consentement des parties (Convention de La Haye de 1907, art. 6).',
          ],
        },
        {
          heading: 'II. Les modes juridictionnels : sécurité juridique et décision obligatoire',
          points: [
            'Arbitrage (choix des arbitres, confidentialité possible, souplesse procédurale) et règlement judiciaire permanent (CIJ, TIDM : jurisprudence établie, publicité, autorité institutionnelle).',
            'Exigent un titre de compétence consensuel et tranchent sur la base du droit (sauf accord ex aequo et bono, art. 38(2) Statut CIJ).',
          ],
        },
      ],
      references: [
        'Charte ONU (art. 33)',
        'Déclaration de Manille (1982)',
        'Convention de La Haye I (1907)',
        'Statut de la CIJ (art. 36, 38)',
      ],
      pitfalls: [
        'Hiérarchiser artificiellement ces modes comme si le juge était toujours supérieur à la négociation : les modes sont souvent complémentaires.',
      ],
    },
  },
  {
    id: 'ref-rpd-2',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Intermédiaire',
    prompt:
      'Pourquoi le consentement des États demeure-t-il la pierre angulaire de la justice internationale interétatique ?',
    documentIds: ['icj-statute', 'hague-pacific-1907', 'unc-los-1982'],
    plan: {
      problematique:
        'Comment le principe d’égalité souveraine façonne-t-il la compétence des juridictions internationales et ses mécanismes d’acceptation anticipée ?',
      sections: [
        {
          heading: 'I. L’absence de juridiction obligatoire générale',
          points: [
            'Corollaire de l’égalité souveraine (art. 2(1) Charte) : aucun État ne peut être attrait devant un juge ou arbitre international sans y avoir consenti.',
            'Manifestations concrètes : compromis ad hoc, clauses compromissoires, clause facultative avec réciprocité (art. 36(2) Statut CIJ).',
          ],
        },
        {
          heading: 'II. Les techniques contemporaines de consentement anticipé et leurs limites',
          points: [
            'Systèmes conventionnels intégrés (Partie XV de la CNUDM, art. 287) prévoyant un règlement obligatoire sauf exceptions facultatives (art. 298).',
            'Garde-fou procédural : la juridiction saisie décide elle-même de sa compétence (compétence de la compétence, art. 36(6) Statut CIJ) et peut indiquer des mesures conservatoires obligatoires (LaGrand, 2001).',
          ],
        },
      ],
      references: ['Statut de la CIJ (art. 36 et 41)', 'CNUDM (art. 287)', 'CIJ, LaGrand (2001)'],
      pitfalls: ['Confondre adhésion à l’ONU et acceptation automatique de la compétence contentieuse de la CIJ.'],
    },
  },
  {
    id: 'ref-dipl-1',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Intermédiaire',
    prompt: 'Pourquoi l’inviolabilité diplomatique subsiste-t-elle même lorsque l’État accréditaire dénonce des abus ?',
    documentIds: ['vcdr-1961', 'vccr-1963'],
    plan: {
      problematique:
        'Comment le droit diplomatique concilie-t-il la protection des missions et la défense de l’État qui les accueille ?',
      sections: [
        {
          heading: 'I. Une protection attachée à la fonction',
          points: [
            'Inviolabilité des locaux et de la personne (art. 22 et 29 de la Convention de 1961) et obligation spéciale de protection.',
            'Finalité fonctionnelle rappelée au préambule : assurer l’accomplissement efficace des fonctions, non avantager des individus.',
          ],
        },
        {
          heading: 'II. Des remèdes internes au régime',
          points: [
            'Persona non grata (art. 9), renonciation par l’État accréditant (art. 32), rupture des relations avec protection maintenue des locaux (art. 45).',
            'CIJ, Téhéran (1980) : ces remèdes excluent l’atteinte à l’inviolabilité en réponse à des abus.',
          ],
        },
      ],
      references: [
        'Convention de Vienne de 1961 (art. 9, 22, 29, 32, 41 et 45)',
        'CIJ, Personnel diplomatique et consulaire à Téhéran (1980)',
      ],
      pitfalls: [
        'Dire que l’ambassade est un territoire étranger : elle est inviolable, mais reste sur le territoire de l’État accréditaire.',
        'Confondre immunité de juridiction et droit de ne pas respecter la loi locale (art. 41).',
      ],
    },
  },
  {
    id: 'ref-dipl-2',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Avancé',
    prompt: 'L’article 36 de la Convention de 1963 protège-t-il l’État d’envoi, l’individu ou les deux ?',
    documentIds: ['vccr-1963', 'icj-statute'],
    plan: {
      problematique:
        'Dans quelle mesure la notification consulaire crée-t-elle des droits individuels au-delà des rapports entre États ?',
      sections: [
        {
          heading: 'I. Une double titularité',
          points: [
            'Droit de l’État d’envoi de communiquer avec ses ressortissants et de les visiter (art. 36(1)(a) et (c)).',
            'LaGrand (2001) : l’article 36(1) crée des droits individuels, qui peuvent être invoqués devant la Cour par l’État national.',
          ],
        },
        {
          heading: 'II. Des effets concrets mais encadrés',
          points: [
            'Avena (2004) : interdépendance des droits de l’État et de l’individu, réexamen et revision effectifs.',
            'Jadhav (2019) : pas d’exception pour les personnes soupçonnées d’espionnage.',
          ],
        },
      ],
      references: ['Convention de Vienne de 1963 (art. 36)', 'CIJ, LaGrand (2001), Avena (2004) et Jadhav (2019)'],
      pitfalls: [
        'Affirmer que la CIJ annule des condamnations pénales internes.',
        'Oublier que la compétence de la Cour exige une base de consentement, comme le Protocole de signature facultative.',
      ],
    },
  },
  {
    id: 'ref-refu-1',
    matter: 'Droit des réfugiés',
    difficulty: 'Débutant',
    prompt:
      'En quoi le réfugié au sens de la Convention de 1951 se distingue-t-il des autres personnes déplacées ou migrantes ?',
    documentIds: ['refugee-convention-1951', 'refugee-protocol-1967'],
    plan: {
      problematique:
        'La définition conventionnelle du réfugié couvre-t-elle toutes les situations de déplacement contraint ?',
      sections: [
        {
          heading: 'I. Une définition précise',
          points: [
            'Crainte fondée de persécution, cinq motifs, présence hors du pays et absence de protection nationale (art. 1A(2)).',
            'Portée temporelle élargie par le Protocole de 1967, clauses de cessation et d’exclusion (art. 1C à 1F).',
          ],
        },
        {
          heading: 'II. Des situations hors du champ conventionnel',
          points: [
            'Déplacés internes, qui n’ont pas franchi de frontière, et migrants économiques.',
            'Protections complémentaires possibles : droits de l’homme, instruments régionaux, protection subsidiaire.',
          ],
        },
      ],
      references: ['Convention de 1951 (art. 1)', 'Protocole de 1967 (art. I)'],
      pitfalls: [
        'Employer « demandeur d’asile », « réfugié » et « migrant » comme des synonymes.',
        'Croire qu’un conflit armé suffit ou exclut à lui seul la qualité de réfugié.',
      ],
    },
  },
  {
    id: 'ref-refu-2',
    matter: 'Droit des réfugiés',
    difficulty: 'Avancé',
    prompt: 'Le principe de non-refoulement est-il absolu ?',
    documentIds: ['refugee-convention-1951', 'cat-1984', 'iccpr-1966'],
    plan: {
      problematique:
        'Comment articuler les exceptions du droit des réfugiés avec les interdictions absolues des droits de l’homme ?',
      sections: [
        {
          heading: 'I. Un principe protecteur mais assorti d’exceptions dans la Convention de 1951',
          points: [
            'Article 33(1) : menace pour la vie ou la liberté, quel que soit le mode de renvoi ; aucune réserve admise (art. 42).',
            'Article 33(2) : danger pour la sécurité du pays ou menace pour la communauté, d’interprétation stricte.',
          ],
        },
        {
          heading: 'II. Un principe absolu face au risque de torture',
          points: [
            'Article 3 de la Convention contre la torture, sans exception.',
            'CEDH, Hirsi Jamaa (2012) : application en haute mer dès lors que l’État exerce sa juridiction.',
          ],
        },
      ],
      references: [
        'Convention de 1951 (art. 33 et 42)',
        'Convention contre la torture (art. 3)',
        'CEDH, Hirsi Jamaa et autres c. Italie (2012)',
      ],
      pitfalls: [
        'Déduire du non-refoulement un droit général à obtenir l’asile.',
        'Appliquer l’article 33(2) sans vérifier les obligations issues des droits de l’homme.',
      ],
    },
  },
  {
    id: 'ref-des-1',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Intermédiaire',
    prompt: 'Le régime du TNP repose-t-il sur un équilibre entre États dotés et non dotés ?',
    documentIds: ['npt-1968', 'tpnw-2017'],
    plan: {
      problematique: 'L’inégalité de statut créée par le TNP est-elle compensée par des obligations réciproques ?',
      sections: [
        {
          heading: 'I. Une inégalité assumée',
          points: [
            'États dotés définis par la date du 1er janvier 1967 (art. IX(3)) ; engagements distincts (art. I et II).',
            'Garanties de l’AIEA imposées aux seuls États non dotés (art. III).',
          ],
        },
        {
          heading: 'II. Des contreparties discutées',
          points: [
            'Usages pacifiques (art. IV) et négociation de bonne foi du désarmement (art. VI ; avis de la CIJ de 1996).',
            'Critiques sur la lenteur du désarmement et adoption du TIAN en 2017 par des États non dotés.',
          ],
        },
      ],
      references: ['TNP (art. I à VI, IX et X)', 'CIJ, avis du 8 juillet 1996', 'TIAN (art. 1 et 18)'],
      pitfalls: [
        'Affirmer que le TNP interdit toute possession d’armes nucléaires.',
        'Présenter le TIAN comme opposable aux États qui n’y sont pas parties.',
      ],
    },
  },
  {
    id: 'ref-des-2',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Avancé',
    prompt: 'La vérification est-elle la condition de l’efficacité d’un traité de désarmement ?',
    documentIds: ['cwc-1993', 'bwc-1972', 'ottawa-1997'],
    plan: {
      problematique: 'Un traité de désarmement peut-il produire ses effets sans contrôle international contraignant ?',
      sections: [
        {
          heading: 'I. La vérification, garantie de confiance',
          points: [
            'Convention de 1993 : déclarations, inspections de routine et par mise en demeure, OIAC (art. III à IX).',
            'Contraste avec la Convention de 1972, limitée aux consultations et à la plainte au Conseil de sécurité (art. V et VI).',
          ],
        },
        {
          heading: 'II. Une condition ni suffisante ni exclusive',
          points: [
            'Ottawa : transparence (art. 7), coopération et stigmatisation de l’arme.',
            'Limites : retrait, non-participation de puissances militaires, blocages politiques du Conseil de sécurité.',
          ],
        },
      ],
      references: [
        'Convention sur les armes chimiques (art. VIII et IX)',
        'Convention sur les armes biologiques (art. V et VI)',
        'Convention d’Ottawa (art. 7, 8 et 20)',
      ],
      pitfalls: [
        'Confondre interdiction d’emploi (Protocole de Genève de 1925) et désarmement.',
        'Oublier que chaque traité ne lie que ses parties, sous réserve de la coutume.',
      ],
    },
  },
  {
    id: 'ref-env-1',
    matter: 'Droit international de l’environnement',
    difficulty: 'Intermédiaire',
    prompt:
      'Comment le droit international du climat est-il passé d’objectifs imposés à des contributions déterminées par les États ?',
    documentIds: ['unfccc-1992', 'kyoto-1997', 'paris-agreement-2015'],
    plan: {
      problematique: 'L’évolution de Kyoto à Paris affaiblit-elle le caractère juridique des engagements climatiques ?',
      sections: [
        {
          heading: 'I. De la différenciation stricte à la participation universelle',
          points: [
            'CCNUCC : objectif ultime et responsabilités communes mais différenciées (art. 2 et 3).',
            'Kyoto : objectifs chiffrés pour les seules Parties de l’annexe I (art. 3). Paris : contributions de toutes les Parties (art. 4).',
          ],
        },
        {
          heading: 'II. Une souplesse encadrée',
          points: [
            'Obligations de préparer, communiquer et actualiser les contributions, progression, transparence et bilan mondial (art. 4, 13 et 14).',
            'CIJ, avis de 2025 : diligence requise et obligations coutumières parallèles.',
          ],
        },
      ],
      references: ['CCNUCC (art. 2 à 4)', 'Accord de Paris (art. 2, 4, 13, 14 et 28)', 'CIJ, avis du 23 juillet 2025'],
      pitfalls: [
        'Dire que l’Accord de Paris n’est pas un traité.',
        'Confondre l’obligation de communiquer une contribution et une garantie de résultat.',
      ],
    },
  },
  {
    id: 'ref-env-2',
    matter: 'Droit international de l’environnement',
    difficulty: 'Avancé',
    prompt: 'Le devoir de prévention des dommages transfrontières est-il une obligation de résultat ?',
    documentIds: ['cbd-1992', 'arsiwa-2001'],
    plan: {
      problematique:
        'Que doit prouver l’État victime d’une pollution pour engager la responsabilité de l’État d’origine ?',
      sections: [
        {
          heading: 'I. Une obligation de diligence requise',
          points: [
            'Obligation coutumière de ne pas laisser causer de dommage important à l’environnement d’autrui, reprise à l’article 3 de la CDB.',
            'Pulp Mills (2010) : évaluation d’impact lorsqu’existe un risque transfrontière important.',
          ],
        },
        {
          heading: 'II. La mise en jeu de la responsabilité',
          points: [
            'Distinguer manquement procédural (information, consultation) et manquement de fond.',
            'Preuve du dommage, du lien de causalité et du défaut de diligence ; réparation selon les Articles de la CDI.',
          ],
        },
      ],
      references: [
        'CDB (art. 3 et 14)',
        'CIJ, Usines de pâte à papier (2010)',
        'Articles de la CDI de 2001 (art. 2 et 31)',
      ],
      pitfalls: [
        'Déduire l’illicéité de la seule existence d’un dommage.',
        'Négliger les conditions de preuve scientifique.',
      ],
    },
  },
  {
    id: 'ref-esp-1',
    matter: 'Espaces internationaux',
    difficulty: 'Débutant',
    prompt: 'Que signifie soustraire un espace à la souveraineté des États ?',
    documentIds: ['antarctic-treaty-1959', 'outer-space-treaty-1967'],
    plan: {
      problematique: 'L’Antarctique et l’espace extra-atmosphérique relèvent-ils du même modèle juridique ?',
      sections: [
        {
          heading: 'I. Un socle commun',
          points: [
            'Usage pacifique, avec une portée différente : article I du Traité de 1959, article IV du Traité de 1967.',
            'Liberté de la recherche scientifique et coopération internationale.',
          ],
        },
        {
          heading: 'II. Deux techniques distinctes',
          points: [
            'Antarctique : gel des revendications existantes, sans renonciation (art. IV).',
            'Espace : interdiction de principe de toute appropriation nationale (art. II).',
          ],
        },
      ],
      references: ['Traité sur l’Antarctique (art. I, II et IV)', 'Traité sur l’espace (art. I, II et IV)'],
      pitfalls: [
        'Affirmer que les revendications sur l’Antarctique ont été supprimées.',
        'Croire que l’espace est une zone sans droit : le droit international s’y applique (art. III du Traité de 1967).',
      ],
    },
  },
  {
    id: 'ref-esp-2',
    matter: 'Espaces internationaux',
    difficulty: 'Avancé',
    prompt: 'Le Traité de 1967 suffit-il à encadrer les activités spatiales privées ?',
    documentIds: ['outer-space-treaty-1967', 'arsiwa-2001'],
    plan: {
      problematique: 'Un traité conçu pour les États peut-il régir l’exploitation commerciale de l’espace ?',
      sections: [
        {
          heading: 'I. Un rattachement systématique à l’État',
          points: [
            'Responsabilité internationale pour les activités nationales, autorisation et surveillance continue (art. VI).',
            'Responsabilité pour dommages de l’État de lancement (art. VII), précisée par la Convention de 1972.',
          ],
        },
        {
          heading: 'II. Des lacunes face aux nouveaux usages',
          points: [
            'Statut discuté des ressources extraites au regard de l’article II.',
            'Débris et encombrement des orbites : obligations générales de l’article IX et normes souples.',
          ],
        },
      ],
      references: [
        'Traité sur l’espace (art. I, II, VI, VII et IX)',
        'Convention de 1972 sur la responsabilité pour les dommages causés par des objets spatiaux',
      ],
      pitfalls: [
        'Assimiler responsabilité au titre de l’article VI et attribution de droit commun : l’article VI est plus large.',
        'Présenter les lois nationales sur les ressources spatiales comme une règle internationale acceptée par tous.',
      ],
    },
  },
]

export const eventLegalQuestions = [
  'Quels faits sont rapportés par la source et lesquels restent des allégations, des déclarations politiques ou des inconnues ?',
  'Quel cadre juridique (traité, coutume, résolution) pourrait être thématiquement pertinent, et quelles conditions d’application faut-il vérifier ?',
  'Quels États ou acteurs seraient juridiquement concernés, et quel est leur statut conventionnel exact auprès du dépositaire ?',
  'Existe-t-il un titre de compétence ou un mécanisme de règlement des différends identifié pour cette situation ?',
  'Quelles sources primaires (texte officiel, dépositaire, dossier de juridiction) permettraient de poursuivre l’analyse avec rigueur ?',
]
