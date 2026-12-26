import type { LegalMatter } from '../law/legalLibrary'

export type AcademyDifficulty = 'Débutant' | 'Intermédiaire' | 'Avancé'

export type AcademyQuestion = {
  id: string
  matter: LegalMatter
  difficulty: AcademyDifficulty
  prompt: string
  choices: string[]
  answer: number
  explanation: string
  documentId: string
  article?: string
}

export const academyQuestions: AcademyQuestion[] = [
  // =========================================================================
  // 1. DROIT INTERNATIONAL PUBLIC (11 questions)
  // =========================================================================
  {
    id: 'q-un-charter',
    matter: 'Droit international public',
    difficulty: 'Intermédiaire',
    prompt: 'Quel article de la Charte des Nations unies énonce le principe du règlement pacifique des différends ?',
    choices: [
      'Article 2, paragraphe 3',
      'Article 74 de la Charte',
      'Article 25 du Statut de Rome',
      'Article 51 de la Charte',
    ],
    answer: 0,
    explanation:
      'L’article 2, paragraphe 3, dispose que les membres règlent leurs différends internationaux par des moyens pacifiques, de telle manière que la paix et la sécurité internationales ainsi que la justice ne soient pas mises en danger. L’article 33 précise ensuite les moyens disponibles.',
    documentId: 'un-charter',
    article: 'Articles 2(3) et 33',
  },
  {
    id: 'q-dip-force-prohibition',
    matter: 'Droit international public',
    difficulty: 'Débutant',
    prompt: 'Quelle règle fondamentale est posée à l’article 2, paragraphe 4, de la Charte des Nations unies ?',
    choices: [
      'L’interdiction de recourir à la menace ou à l’emploi de la force dans les relations internationales',
      'L’obligation de soumettre tout différend à la Cour internationale de Justice',
      'La compétence pénale universelle des juridictions nationales',
      'La liberté totale de navigation en haute mer',
    ],
    answer: 0,
    explanation:
      'L’article 2(4) interdit aux membres de recourir à la menace ou à l’emploi de la force contre l’intégrité territoriale ou l’indépendance politique de tout État, ou de toute autre manière incompatible avec les buts des Nations unies.',
    documentId: 'un-charter',
    article: 'Article 2(4)',
  },
  {
    id: 'q-dip-sovereign-equality',
    matter: 'Droit international public',
    difficulty: 'Débutant',
    prompt: 'Sur quel principe l’article 2, paragraphe 1, de la Charte des Nations unies fonde-t-il l’Organisation ?',
    choices: [
      'L’égalité souveraine de tous ses membres',
      'La primauté juridique des États les plus peuplés',
      'La fusion des souverainetés nationales dans un gouvernement mondial',
      'L’immunité absolue des organisations non gouvernementales',
    ],
    answer: 0,
    explanation:
      'L’article 2(1) proclame que l’Organisation est fondée sur le principe de l’égalité souveraine de tous ses membres, indépendamment de leur puissance démographique, économique ou militaire.',
    documentId: 'un-charter',
    article: 'Article 2(1)',
  },
  {
    id: 'q-dip-icj-parties',
    matter: 'Droit international public',
    difficulty: 'Débutant',
    prompt: 'Qui peut être partie devant la Cour internationale de Justice dans une procédure contentieuse ?',
    choices: [
      'Les États seuls',
      'Les États et les particuliers victimes de violations',
      'Uniquement les organes principaux de l’ONU',
      'Les entreprises multinationales et les États',
    ],
    answer: 0,
    explanation:
      'L’article 34, paragraphe 1, du Statut de la CIJ dispose que seuls les États ont qualité pour se présenter devant la Cour au contentieux. Les organisations internationales autorisées peuvent toutefois solliciter un avis consultatif au titre de l’article 65.',
    documentId: 'icj-statute',
    article: 'Article 34(1)',
  },
  {
    id: 'q-dip-icj-sources',
    matter: 'Droit international public',
    difficulty: 'Débutant',
    prompt: 'Quel article du Statut de la CIJ énumère classiquement les sources appliquées par la Cour ?',
    choices: ['Article 38', 'Article 59', 'Article 1er', 'Article 65'],
    answer: 0,
    explanation:
      'L’article 38, paragraphe 1, mentionne les conventions internationales, la coutume internationale, les principes généraux de droit reconnus par les nations civilisées et, comme moyens auxiliaires, les décisions judiciaires et la doctrine.',
    documentId: 'icj-statute',
    article: 'Article 38(1)',
  },
  {
    id: 'q-dip-unsc-binding',
    matter: 'Droit international public',
    difficulty: 'Intermédiaire',
    prompt:
      'En vertu de quel article les membres de l’ONU conviennent-ils d’accepter et d’appliquer les décisions du Conseil de sécurité ?',
    choices: ['Article 25', 'Article 10', 'Article 2(7)', 'Article 33'],
    answer: 0,
    explanation:
      'L’article 25 oblige les membres des Nations unies à accepter et appliquer les décisions du Conseil de sécurité conformément à la Charte. L’article 10 concerne les recommandations de l’Assemblée générale.',
    documentId: 'un-charter',
    article: 'Article 25',
  },
  {
    id: 'q-dip-self-defence',
    matter: 'Droit international public',
    difficulty: 'Intermédiaire',
    prompt:
      'Selon l’article 51 de la Charte des Nations unies, quelle condition procédurale accompagne l’exercice du droit naturel de légitime défense ?',
    choices: [
      'Les mesures prises doivent être immédiatement portées à la connaissance du Conseil de sécurité',
      'L’État doit obtenir une autorisation préalable de l’Assemblée générale',
      'La CIJ doit valider la légitime défense avant toute riposte',
      'Aucune notification n’est requise par la Charte',
    ],
    answer: 0,
    explanation:
      'L’article 51 reconnaît le droit naturel de légitime défense individuelle ou collective en cas d’agression armée, jusqu’à ce que le Conseil de sécurité ait pris les mesures nécessaires, et impose de porter immédiatement les mesures prises à la connaissance du Conseil.',
    documentId: 'un-charter',
    article: 'Article 51',
  },
  {
    id: 'q-dip-article-103',
    matter: 'Droit international public',
    difficulty: 'Intermédiaire',
    prompt:
      'Que prévoit l’article 103 de la Charte en cas de conflit entre les obligations d’un membre en vertu de la Charte et ses obligations issues d’un autre accord international ?',
    choices: [
      'Les obligations en vertu de la Charte prévalent',
      'L’accord postérieur dans le temps prévaut automatiquement',
      'L’accord bilatéral spécial l’emporte sur la Charte',
      'Les deux obligations s’annulent mutuellement',
    ],
    answer: 0,
    explanation:
      'L’article 103 établit la primauté des obligations découlant de la Charte des Nations unies sur les obligations résultant de tout autre accord international en cas de conflit.',
    documentId: 'un-charter',
    article: 'Article 103',
  },
  {
    id: 'q-dip-icj-art59',
    matter: 'Droit international public',
    difficulty: 'Avancé',
    prompt: 'Quelle est la portée juridique d’un arrêt contentieux de la CIJ selon l’article 59 de son Statut ?',
    choices: [
      'Il n’est obligatoire que pour les parties en litige et dans le cas qui a été décidé',
      'Il crée un précédent juridiquement obligatoire pour tous les États membres de l’ONU',
      'Il peut faire l’objet d’un appel devant l’Assemblée générale',
      'Il a uniquement une valeur consultative tant que le Conseil de sécurité ne le ratifie pas',
    ],
    answer: 0,
    explanation:
      'L’article 59 consacre l’autorité relative de la chose jugée : l’arrêt lie les parties au différend pour l’affaire tranchée. Il n’existe pas de règle formelle du stare decisis, même si la Cour assure en pratique la cohérence de sa jurisprudence.',
    documentId: 'icj-statute',
    article: 'Article 59',
  },
  {
    id: 'q-dip-chapter-vii',
    matter: 'Droit international public',
    difficulty: 'Avancé',
    prompt:
      'Dans l’architecture du Chapitre VII de la Charte, que distingue-t-on entre l’article 39, l’article 41 et l’article 42 ?',
    choices: [
      'L’article 39 constate la menace ou rupture de la paix, l’article 41 vise les mesures n’impliquant pas la force armée et l’article 42 les mesures militaires',
      'Les trois articles portent exclusivement sur les opérations de maintien de la paix consenties',
      'L’article 41 autorise l’usage de la force et l’article 42 concerne uniquement les sanctions économiques',
      'L’article 39 relève de la CIJ et les articles 41–42 du Secrétaire général',
    ],
    answer: 0,
    explanation:
      'L’article 39 confère au Conseil de sécurité la constatation d’une menace contre la paix, d’une rupture de la paix ou d’un acte d’agression ; l’article 41 permet des mesures n’impliquant pas l’emploi de la force armée (sanctions, embargos) et l’article 42 autorise l’action militaire si celles-ci sont inadéquates.',
    documentId: 'un-charter',
    article: 'Articles 39–42',
  },
  {
    id: 'q-dip-advisory-opinions',
    matter: 'Droit international public',
    difficulty: 'Avancé',
    prompt: 'Quelle proposition caractérise exactement un avis consultatif rendu par la CIJ (article 65 du Statut) ?',
    choices: [
      'Il n’a pas en soi force obligatoire comme un arrêt contentieux, mais revêt une autorité juridique importante sur le droit international',
      'Un État peut saisir directement la Cour d’une demande d’avis consultatif contre un autre État',
      'Il lie automatiquement tous les États membres de l’ONU au même titre qu’une décision du Chapitre VII',
      'Il ne peut porter que sur des différends territoriaux déjà tranchés par arbitrage',
    ],
    answer: 0,
    explanation:
      'Selon l’article 65 du Statut et l’article 96 de la Charte, seuls l’Assemblée générale, le Conseil de sécurité et les organes ou institutions spécialisées autorisés peuvent demander un avis consultatif. L’avis n’est pas revêtu en lui-même de l’autorité de chose jugée d’un arrêt, mais exprime l’état du droit tel qu’interprété par l’organe judiciaire principal de l’ONU.',
    documentId: 'icj-statute',
    article: 'Article 65',
  },

  // =========================================================================
  // 2. DROIT DES TRAITÉS (11 questions)
  // =========================================================================
  {
    id: 'q-vclt-1986',
    matter: 'Droit des traités',
    difficulty: 'Intermédiaire',
    prompt:
      'Quel est le statut de la Convention de Vienne de 1986 sur les traités impliquant des organisations internationales ?',
    choices: [
      'Elle est entrée en vigueur dès 1986 pour tous les membres de l’ONU',
      'Elle a été adoptée, mais n’est pas entrée en vigueur',
      'C’est une résolution contraignante du Conseil de sécurité',
      'Elle a abrogé la Convention de Vienne de 1969',
    ],
    answer: 1,
    explanation:
      'Le dépositaire des traités de l’ONU indique que la Convention de 1986 n’a pas atteint le seuil requis à son article 85 pour entrer en vigueur. Il faut la distinguer de la Convention de Vienne de 1969, entrée en vigueur le 27 janvier 1980.',
    documentId: 'vclt-1986',
    article: 'Article 85',
  },
  {
    id: 'q-tr-definition',
    matter: 'Droit des traités',
    difficulty: 'Débutant',
    prompt: 'Comment l’article 2, paragraphe 1(a), de la Convention de Vienne de 1969 définit-il un traité ?',
    choices: [
      'Un accord international conclu par écrit entre États et régi par le droit international, quelle que soit sa dénomination particulière',
      'Uniquement un document intitulé formellement « traité » et signé à l’ONU',
      'Tout communiqué de presse conjoint publié par deux chefs d’État',
      'Tout contrat commercial soumis au droit interne d’un État',
    ],
    answer: 0,
    explanation:
      'La dénomination (traité, convention, pacte, charte, protocole, échange de lettres) est indifférente pour la Convention de 1969 : l’essentiel est l’accord conclu par écrit entre États et régi par le droit international.',
    documentId: 'vclt-1969',
    article: 'Article 2(1)(a)',
  },
  {
    id: 'q-tr-pacta-sunt-servanda',
    matter: 'Droit des traités',
    difficulty: 'Débutant',
    prompt:
      'Que signifie la règle « pacta sunt servanda » codifiée à l’article 26 de la Convention de Vienne de 1969 ?',
    choices: [
      'Tout traité en vigueur lie les parties et doit être exécuté par elles de bonne foi',
      'Un traité peut être écarté librement dès qu’un gouvernement change',
      'Un traité lie automatiquement les États tiers sans leur consentement',
      'Un traité ne produit d’effet qu’après dix ans de pratique uniforme',
    ],
    answer: 0,
    explanation:
      'L’article 26 énonce la règle cardinale du droit des traités : tout traité en vigueur lie les parties et doit être exécuté par elles de bonne foi.',
    documentId: 'vclt-1969',
    article: 'Article 26',
  },
  {
    id: 'q-tr-internal-law',
    matter: 'Droit des traités',
    difficulty: 'Débutant',
    prompt:
      'En vertu de l’article 27 de la Convention de Vienne de 1969, un État partie peut-il invoquer son droit interne pour justifier la non-exécution d’un traité ?',
    choices: [
      'Non, sans préjudice de l’article 46 relatif à la compétence pour conclure des traités',
      'Oui, dès lors qu’une loi nationale postérieure contredit le traité',
      'Oui, si sa Constitution est antérieure au traité',
      'Oui, à condition d’en informer le Secrétaire général de l’ONU',
    ],
    answer: 0,
    explanation:
      'L’article 27 pose qu’une partie ne peut invoquer les dispositions de son droit interne comme justifiant la non-exécution d’un traité, sous la seule réserve étroite de l’article 46.',
    documentId: 'vclt-1969',
    article: 'Articles 27 et 46',
  },
  {
    id: 'q-tr-interpretation-31',
    matter: 'Droit des traités',
    difficulty: 'Intermédiaire',
    prompt:
      'Quelle est la règle générale d’interprétation fixée par l’article 31, paragraphe 1, de la Convention de Vienne de 1969 ?',
    choices: [
      'De bonne foi, suivant le sens ordinaire des termes dans leur contexte et à la lumière de son objet et de son but',
      'Exclusivement selon les travaux préparatoires, même si le texte est clair',
      'Toujours dans le sens le plus restrictif pour la souveraineté des États',
      'Selon l’interprétation donnée par l’État qui a accueilli la conférence diplomatique',
    ],
    answer: 0,
    explanation:
      'L’article 31(1) combine bonne foi, sens ordinaire, contexte, et objet et but dans un creuset unique. Les travaux préparatoires (article 32) sont des moyens complémentaires d’interprétation.',
    documentId: 'vclt-1969',
    article: 'Articles 31–32',
  },
  {
    id: 'q-tr-reservations',
    matter: 'Droit des traités',
    difficulty: 'Intermédiaire',
    prompt:
      'Selon l’article 19 de la Convention de Vienne de 1969, quand une réserve à un traité silencieux sur les réserves est-elle interdite ?',
    choices: [
      'Lorsqu’elle est incompatible avec l’objet et le but du traité',
      'Dès qu’un seul État partie ne répond pas à la notification',
      'Toute réserve est interdite en l’absence de clause expresse l’autorisant',
      'Uniquement si le traité est bilatéral',
    ],
    answer: 0,
    explanation:
      'L’article 19 interdit les réserves prohibées par le traité, celles qui ne figurent pas parmi les réserves expressément autorisées, ou, dans les autres cas, celles qui sont incompatibles avec l’objet et le but du traité.',
    documentId: 'vclt-1969',
    article: 'Article 19',
  },
  {
    id: 'q-tr-pacta-tertiis',
    matter: 'Droit des traités',
    difficulty: 'Intermédiaire',
    prompt: 'Quel principe exprime l’article 34 de la Convention de Vienne de 1969 ?',
    choices: [
      'Un traité ne crée ni obligations ni droits pour un État tiers sans son consentement',
      'Un traité multilatéral ratifié par la majorité des États lie automatiquement tous les autres',
      'Les traités antérieurs à 1969 sont caducs',
      'Une organisation internationale ne peut jamais conclure d’accord',
    ],
    answer: 0,
    explanation:
      'L’article 34 codifie la règle « pacta tertiis nec nocent nec prosunt » : un traité ne crée ni obligations ni droits pour un État tiers sans son consentement (sans préjudice des règles coutumières de l’article 38).',
    documentId: 'vclt-1969',
    article: 'Article 34',
  },
  {
    id: 'q-tr-oi-capacity',
    matter: 'Droit des traités',
    difficulty: 'Intermédiaire',
    prompt:
      'Dans la Convention de Vienne de 1986, par quoi est régie la capacité d’une organisation internationale de conclure des traités (article 6) ?',
    choices: [
      'Par les règles de cette organisation',
      'Par une autorisation annuelle de la CIJ',
      'Exclusivement par le droit interne de l’État de siège',
      'Par le nombre de ses États membres uniquement',
    ],
    answer: 0,
    explanation:
      'L’article 6 de la Convention de 1986 énonce que la capacité d’une organisation internationale de conclure des traités est régie par les règles de cette organisation (acte constitutif, décisions, pratique bien établie).',
    documentId: 'vclt-1986',
    article: 'Article 6',
  },
  {
    id: 'q-tr-jus-cogens',
    matter: 'Droit des traités',
    difficulty: 'Avancé',
    prompt:
      'Quelle distinction la Convention de Vienne de 1969 opère-t-elle entre l’article 53 et l’article 64 concernant le jus cogens ?',
    choices: [
      'L’article 53 entraîne la nullité d’un traité contraire à une norme impérative existante lors de sa conclusion ; l’article 64 entraîne sa nullité et son extinction si la norme impérative survient ultérieurement',
      'L’article 53 vise uniquement les traités bilatéraux et l’article 64 les résolutions de l’ONU',
      'L’article 53 suspend simplement le traité tandis que l’article 64 le maintient en vigueur',
      'Les deux articles permettent de déroger au jus cogens par accord unanime de deux États',
    ],
    answer: 0,
    explanation:
      'Un traité en conflit avec une norme impérative existante est nul ab initio (article 53). Si une nouvelle norme impérative (jus cogens superveniens) survient, tout traité existant en conflit devient nul et prend fin (article 64).',
    documentId: 'vclt-1969',
    article: 'Articles 53 et 64',
  },
  {
    id: 'q-tr-article-46',
    matter: 'Droit des traités',
    difficulty: 'Avancé',
    prompt:
      'À quelles conditions cumulatives un État peut-il invoquer une violation de son droit interne concernant la compétence pour conclure un traité afin de vicier son consentement (article 46) ?',
    choices: [
      'La violation doit être manifeste et concerner une règle de son droit interne d’importance fondamentale',
      'Toute irrégularité administrative interne suffit à annuler le traité',
      'Il suffit que le parlement national vote une résolution de désapprobation après la ratification',
      'L’article 46 ne s’applique qu’aux traités économiques',
    ],
    answer: 0,
    explanation:
      'L’article 46 pose un seuil très strict pour protéger la sécurité juridique : la violation doit être manifeste (objectivement évidente pour tout État se comportant conformément à la pratique habituelle et de bonne foi) et porter sur une règle interne d’importance fondamentale.',
    documentId: 'vclt-1969',
    article: 'Article 46',
  },
  {
    id: 'q-tr-rebus-sic-stantibus',
    matter: 'Droit des traités',
    difficulty: 'Avancé',
    prompt:
      'Quelle limite stricte l’article 62 de la Convention de Vienne de 1969 impose-t-il à l’invocation d’un changement fondamental de circonstances ?',
    choices: [
      'Il ne peut être invoqué pour mettre fin à un traité établissant une frontière ni si le changement résulte d’une violation par la partie qui l’invoque',
      'Il peut être invoqué dès que l’exécution devient économiquement plus coûteuse',
      'Il entraîne la terminaison automatique du traité sans notification préalable',
      'Il s’applique prioritairement aux traités de délimitation frontalière',
    ],
    answer: 0,
    explanation:
      'L’article 62(2) exclut expressément l’invocation du changement fondamental de circonstances pour les traités établissant une frontière ou lorsque le changement résulte d’une violation par la partie qui l’invoque ; la CIJ a rappelé ce caractère exceptionnel dans Gabčíkovo-Nagymaros (1997).',
    documentId: 'vclt-1969',
    article: 'Article 62',
  },

  // =========================================================================
  // 3. DROIT INTERNATIONAL HUMANITAIRE (11 questions)
  // =========================================================================
  {
    id: 'q-common-article-3',
    matter: 'Droit international humanitaire',
    difficulty: 'Débutant',
    prompt: 'Quel est le rôle de l’article 3 commun aux Conventions de Genève ?',
    choices: [
      'Il établit des garanties minimales pour les conflits armés ne présentant pas un caractère international',
      'Il définit la compétence universelle de la CPI',
      'Il fixe la largeur de la mer territoriale',
      'Il règle uniquement le statut des navires de guerre neutres',
    ],
    answer: 0,
    explanation:
      'L’article 3 commun prévoit des garanties minimales (traitement humain, interdiction des atteintes à la vie, de la torture, des prises d’otages, des condamnations sans jugement régulier) pour les personnes ne participant pas directement aux hostilités dans un conflit armé non international.',
    documentId: 'geneva-1949',
    article: 'Article 3 commun',
  },
  {
    id: 'q-dih-four-conventions',
    matter: 'Droit international humanitaire',
    difficulty: 'Débutant',
    prompt: 'Quelle catégorie de personnes est protégée spécifiquement par la IVe Convention de Genève de 1949 ?',
    choices: [
      'Les personnes civiles en temps de guerre',
      'Les prisonniers de guerre uniquement',
      'Les blessés et malades des forces armées en mer',
      'Les juges des tribunaux pénaux internationaux',
    ],
    answer: 0,
    explanation:
      'Les quatre Conventions de 1949 protègent respectivement : I) blessés et malades en campagne, II) blessés, malades et naufragés en mer, III) prisonniers de guerre, IV) personnes civiles.',
    documentId: 'geneva-1949',
    article: 'Convention IV',
  },
  {
    id: 'q-dih-distinction',
    matter: 'Droit international humanitaire',
    difficulty: 'Débutant',
    prompt:
      'Quel principe cardinal de conduite des hostilités est consacré à l’article 48 du Protocole additionnel I ?',
    choices: [
      'Le principe de distinction entre population civile et combattants, et entre biens de caractère civil et objectifs militaires',
      'Le principe de réciprocité totale autorisant les représailles contre les civils',
      'La souveraineté permanente sur les ressources naturelles',
      'L’immunité absolue des objectifs militaires situés en zone urbaine',
    ],
    answer: 0,
    explanation:
      'L’article 48 impose aux parties au conflit de faire en tout temps la distinction entre la population civile et les combattants ainsi qu’entre les biens de caractère civil et les objectifs militaires, et de ne diriger leurs opérations que contre des objectifs militaires.',
    documentId: 'ap-i-1977',
    article: 'Article 48',
  },
  {
    id: 'q-dih-common-article-2',
    matter: 'Droit international humanitaire',
    difficulty: 'Débutant',
    prompt:
      'Selon l’article 2 commun aux Conventions de Genève, une déclaration de guerre formelle est-elle nécessaire pour que les Conventions s’appliquent à un conflit armé international ?',
    choices: [
      'Non, elles s’appliquent à tout conflit armé entre deux ou plusieurs Hautes Parties contractantes même si l’état de guerre n’est pas reconnu, ainsi qu’en cas d’occupation même sans résistance armée',
      'Oui, une déclaration de guerre enregistrée à l’ONU est indispensable',
      'Oui, mais uniquement si le conflit dure plus de trente jours',
      'Non, mais uniquement si le Conseil de sécurité adopte une résolution',
    ],
    answer: 0,
    explanation:
      'L’article 2 commun retient une approche factuelle afin d’éviter que les États n’échappent au DIH en niant l’existence formelle d’une guerre : le texte s’applique dès qu’un conflit armé surgit entre États parties ou en cas d’occupation totale ou partielle.',
    documentId: 'geneva-1949',
    article: 'Article 2 commun',
  },
  {
    id: 'q-dih-methods-limits',
    matter: 'Droit international humanitaire',
    difficulty: 'Intermédiaire',
    prompt: 'Quelle règle générale pose l’article 35 du Protocole additionnel I sur la conduite des hostilités ?',
    choices: [
      'Le droit des parties au conflit de choisir des méthodes ou moyens de guerre n’est pas illimité',
      'Tout moyen militaire est licite s’il raccourcit la durée du conflit',
      'Seules les armes nucléaires sont réglementées par le Protocole I',
      'Les méthodes de guerre relèvent uniquement du droit interne de chaque armée',
    ],
    answer: 0,
    explanation:
      'L’article 35(1)–(2) rappelle que le choix des méthodes et moyens de guerre n’est pas illimité et interdit l’emploi d’armes, projectiles et matières de nature à causer des maux superflus.',
    documentId: 'ap-i-1977',
    article: 'Article 35',
  },
  {
    id: 'q-dih-precautions',
    matter: 'Droit international humanitaire',
    difficulty: 'Intermédiaire',
    prompt: 'Quel est l’objet principal de l’article 57 du Protocole additionnel I ?',
    choices: [
      'Les précautions dans l’attaque afin d’épargner la population civile, les personnes civiles et les biens de caractère civil',
      'La procédure de rapatriement des prisonniers après la paix',
      'L’organisation des élections après un conflit armé',
      'La délimitation des eaux territoriales en temps de guerre',
    ],
    answer: 0,
    explanation:
      'L’article 57 impose notamment de vérifier que les objectifs sont militaires, de choisir les moyens et méthodes propres à éviter ou réduire les pertes civiles incidentes, de renoncer à une attaque manifestement disproportionnée et d’avertir la population lorsque les circonstances le permettent.',
    documentId: 'ap-i-1977',
    article: 'Article 57',
  },
  {
    id: 'q-dih-pow-treatment',
    matter: 'Droit international humanitaire',
    difficulty: 'Intermédiaire',
    prompt: 'Que garantit l’article 13 de la IIIe Convention de Genève à l’égard des prisonniers de guerre ?',
    choices: [
      'Un traitement humain en tout temps, la protection contre les actes de violence, les insultes et la curiosité publique, et l’interdiction des représailles',
      'Une libération automatique sous quarante-huit heures',
      'L’exonération de toute poursuite pénale même en cas de crimes de guerre commis avant la capture',
      'Le droit de participer aux hostilités sous un autre uniforme',
    ],
    answer: 0,
    explanation:
      'L’article 13 impose le traitement humain en tout temps, proscrit toute atteinte grave à la santé ou mutilation physique, protège contre les insultes et la curiosité publique et interdit les mesures de représailles contre les prisonniers de guerre.',
    documentId: 'geneva-1949',
    article: 'Convention III, article 13',
  },
  {
    id: 'q-dih-ap2-displacement',
    matter: 'Droit international humanitaire',
    difficulty: 'Intermédiaire',
    prompt:
      'Selon l’article 17 du Protocole additionnel II, à quelles seules conditions le déplacement de la population civile peut-il être ordonné pour des raisons ayant trait au conflit ?',
    choices: [
      'Si la sécurité des personnes civiles ou des raisons militaires impératives l’exigent',
      'Dès qu’un commandant souhaite simplifier le ravitaillement de ses troupes',
      'À titre de sanction collective contre une localité',
      'Sans restriction tant que le conflit reste non international',
    ],
    answer: 0,
    explanation:
      'L’article 17 interdit le déplacement forcé de la population civile sauf si la sécurité des civils ou des raisons militaires impératives l’exigent, auquel cas toutes les mesures possibles doivent être prises pour un accueil satisfaisant.',
    documentId: 'ap-ii-1977',
    article: 'Article 17',
  },
  {
    id: 'q-geneva-status',
    matter: 'Droit international humanitaire',
    difficulty: 'Avancé',
    prompt:
      'Que faut-il vérifier avant d’affirmer qu’une disposition conventionnelle de DIH lie un État dans une situation donnée ?',
    choices: [
      'Seulement la date de publication du texte sur le site du CICR',
      'Le statut conventionnel de l’État, les réserves éventuelles, la qualification du conflit et les conditions pertinentes d’application',
      'Uniquement l’existence d’une dépêche de presse qualifiant la situation de guerre',
      'La seule appartenance de l’État à l’ONU',
    ],
    answer: 1,
    explanation:
      'L’existence d’un traité en vigueur ne suffit pas : il faut vérifier si les États concernés y sont parties (notamment pour les Protocoles I et II, dont la ratification n’est pas universelle), vérifier les réserves et qualifier juridiquement les faits (CAI, occupation, CANI).',
    documentId: 'geneva-1949',
    article: 'Articles 1–3 communs',
  },
  {
    id: 'q-dih-ap2-threshold',
    matter: 'Droit international humanitaire',
    difficulty: 'Avancé',
    prompt:
      'En quoi le champ d’application matériel du Protocole additionnel II (article 1er) est-il plus restreint que celui de l’article 3 commun aux Conventions de Genève ?',
    choices: [
      'Il exige un conflit entre forces armées d’un État partie et des groupes armés organisés sous commandement responsable contrôlant une partie du territoire, excluant aussi les conflits uniquement entre groupes non étatiques',
      'Il ne s’applique qu’aux conflits entre deux États souverains',
      'Il s’applique aux émeutes isolées et aux troubles intérieurs',
      'Il ne lie que les États n’ayant pas ratifié les Conventions de Genève',
    ],
    answer: 0,
    explanation:
      'L’article 1er du Protocole II exige un contrôle territorial permettant des opérations militaires continues et concertées ainsi que la participation des forces armées étatiques, et exclut expressément les situations de tensions internes et troubles intérieurs (émeutes, actes isolés). L’article 3 commun conserve un champ plus large.',
    documentId: 'ap-ii-1977',
    article: 'Article 1',
  },
  {
    id: 'q-dih-art49-gc4',
    matter: 'Droit international humanitaire',
    difficulty: 'Avancé',
    prompt:
      'Outre l’interdiction des transferts forcés et déportations de personnes protégées hors d’un territoire occupé, qu’interdit l’article 49, alinéa 6, de la IVe Convention de Genève ?',
    choices: [
      'La déportation ou le transfert par la Puissance occupante d’une partie de sa propre population civile dans le territoire qu’elle occupe',
      'L’accès des organisations humanitaires neutres au territoire occupé',
      'La continuité des tribunaux locaux existants',
      'La collecte des impôts locaux déjà en vigueur',
    ],
    answer: 0,
    explanation:
      'L’article 49 interdit les transferts forcés et déportations de personnes protégées hors du territoire occupé (sauf évacuation temporaire pour sécurité ou raisons militaires impérieuses) et interdit à la Puissance occupante de transférer une partie de sa propre population civile dans le territoire occupé.',
    documentId: 'geneva-1949',
    article: 'Convention IV, article 49',
  },

  // =========================================================================
  // 4. DROIT INTERNATIONAL DES DROITS DE L’HOMME (11 questions)
  // =========================================================================
  {
    id: 'q-iccpr-date',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Débutant',
    prompt: 'Quand le Pacte international relatif aux droits civils et politiques (PIDCP) est-il entré en vigueur ?',
    choices: ['Le 16 décembre 1966', 'Le 23 mars 1976', 'Le 1er juillet 2002', 'Le 10 décembre 1948'],
    answer: 1,
    explanation:
      'Le Pacte a été adopté par la résolution 2200 A (XXI) le 16 décembre 1966 et est entré en vigueur le 23 mars 1976, conformément à son article 49.',
    documentId: 'iccpr-1966',
    article: 'Article 49',
  },
  {
    id: 'q-didh-icescr-date',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Débutant',
    prompt:
      'Quels droits figurent expressément dans le Pacte international relatif aux droits économiques, sociaux et culturels (PIDESC) ?',
    choices: [
      'Le droit au travail, à un niveau de vie suffisant, à la santé et à l’éducation',
      'Uniquement le droit de vote et l’immunité diplomatique',
      'Les règles de délimitation du plateau continental',
      'Le statut des prisonniers de guerre',
    ],
    answer: 0,
    explanation:
      'Le PIDESC (adopté le 16 décembre 1966, entré en vigueur le 3 janvier 1976) consacre notamment le droit au travail (art. 6), à un niveau de vie suffisant incluant alimentation et logement (art. 11), à la santé (art. 12) et à l’éducation (art. 13).',
    documentId: 'icescr-1966',
    article: 'Articles 6, 11, 12 et 13',
  },
  {
    id: 'q-didh-iccpr-torture',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Débutant',
    prompt:
      'Quel article du PIDCP interdit la torture ainsi que les peines ou traitements cruels, inhumains ou dégradants ?',
    choices: ['Article 7', 'Article 19', 'Article 11', 'Article 26'],
    answer: 0,
    explanation:
      'L’article 7 du PIDCP prohibe de manière absolue la torture et les peines ou traitements cruels, inhumains ou dégradants, ainsi que toute expérience médicale ou scientifique sans libre consentement.',
    documentId: 'iccpr-1966',
    article: 'Article 7',
  },
  {
    id: 'q-didh-iccpr-life',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Débutant',
    prompt: 'Quel droit est protégé par l’article 6 du PIDCP ?',
    choices: [
      'Le droit à la vie, inhérent à la personne humaine',
      'Le droit à la liberté de réunion pacifique',
      'Le droit au travail équitable',
      'Le droit à la protection consulaire',
    ],
    answer: 0,
    explanation:
      'L’article 6(1) énonce que le droit à la vie est inhérent à la personne humaine, doit être protégé par la loi et que nul ne peut être arbitrairement privé de la vie.',
    documentId: 'iccpr-1966',
    article: 'Article 6',
  },
  {
    id: 'q-didh-iccpr-art9',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Intermédiaire',
    prompt: 'Quelles garanties essentielles encadrent la privation de liberté à l’article 9 du PIDCP ?',
    choices: [
      'Interdiction de l’arrestation ou détention arbitraire, information des motifs, présentation rapide devant un juge et droit de contester la légalité devant un tribunal',
      'Interdiction absolue de toute garde à vue en toute circonstance',
      'Obligation pour la CIJ d’autoriser toute détention provisoire nationale',
      'Application uniquement aux ressortissants de l’État concerné',
    ],
    answer: 0,
    explanation:
      'L’article 9 garantit la liberté et la sécurité de la personne : aucune détention arbitraire, information des motifs lors de l’arrestation, contrôle judiciaire rapide en matière pénale et recours (habeas corpus) devant un tribunal (art. 9(4)).',
    documentId: 'iccpr-1966',
    article: 'Article 9',
  },
  {
    id: 'q-didh-icescr-progressive',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Intermédiaire',
    prompt: 'Comment l’article 2, paragraphe 1, du PIDESC formule-t-il l’obligation générale des États parties ?',
    choices: [
      'Agir, tant par son effort propre que par l’assistance et la coopération internationales, au maximum de ses ressources disponibles, en vue d’assurer progressivement le plein exercice des droits reconnus',
      'Déclarer une intention politique sans obligation juridique d’agir',
      'Réaliser tous les droits économiques instantanément en 24 heures quelle que soit la situation économique',
      'Garantir ces droits uniquement aux citoyens disposant d’un emploi formel',
    ],
    answer: 0,
    explanation:
      'La réalisation progressive prévue à l’article 2(1) n’est pas une absence d’obligation : elle impose des mesures délibérées et ciblées au maximum des ressources disponibles, tandis que certaines obligations (comme la non-discrimination à l’article 2(2)) sont d’effet immédiat.',
    documentId: 'icescr-1966',
    article: 'Article 2(1)',
  },
  {
    id: 'q-didh-iccpr-expression',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Intermédiaire',
    prompt:
      'À quelles conditions des restrictions à la liberté d’expression (article 19, paragraphe 3, du PIDCP) peuvent-elles être admises ?',
    choices: [
      'Elles doivent être expressément fixées par la loi et nécessaires au respect des droits ou de la réputation d’autrui, ou à la sauvegarde de la sécurité nationale, de l’ordre public, de la santé ou de la moralité publiques',
      'Elles peuvent être décidées par simple communiqué oral dès qu’une critique vise le gouvernement',
      'La liberté d’expression n’admet aucune restriction légale en droit international',
      'Elles ne sont possibles qu’en temps de guerre déclarée',
    ],
    answer: 0,
    explanation:
      'L’article 19(3) impose le triple test classique : légalité (fixée par la loi), légitimité du but (droits d’autrui, sécurité nationale, ordre public, santé ou moralité publiques) et nécessité/proportionnalité.',
    documentId: 'iccpr-1966',
    article: 'Article 19(3)',
  },
  {
    id: 'q-didh-hrc-monitoring',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Intermédiaire',
    prompt:
      'Quelle est la condition pour qu’un particulier puisse adresser une communication individuelle au Comité des droits de l’homme (PIDCP) ?',
    choices: [
      'L’État concerné doit être partie au Premier Protocole facultatif se rapportant au PIDCP, et les recours internes disponibles doivent en principe avoir été épuisés',
      'La seule ratification du PIDCP suffit automatiquement pour tout individu',
      'L’autorisation préalable du Conseil de sécurité est requise',
      'Le requérant doit être soutenu par son État de nationalité devant la CIJ',
    ],
    answer: 0,
    explanation:
      'Le PIDCP prévoit un mécanisme de rapports périodiques, mais la compétence du Comité pour recevoir des communications individuelles repose sur l’adhésion distincte de l’État au Premier Protocole facultatif et l’épuisement des recours internes.',
    documentId: 'iccpr-1966',
    article: 'Articles 2 et 28 (et Protocole facultatif)',
  },
  {
    id: 'q-didh-iccpr-derogations',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Avancé',
    prompt:
      'Selon l’article 4 du PIDCP, quels droits demeurent indérogeables même en cas de danger public exceptionnel menaçant l’existence de la nation ?',
    choices: [
      'Notamment le droit à la vie (art. 6), l’interdiction de la torture (art. 7), l’interdiction de l’esclavage (art. 8(1)–(2)) et le principe de légalité pénale (art. 15)',
      'Uniquement le droit à un procès public (art. 14)',
      'Tous les droits du Pacte peuvent être suspendus sans exception si l’état d’urgence est proclamé',
      'Uniquement la liberté de circulation (art. 12)',
    ],
    answer: 0,
    explanation:
      'L’article 4(2) interdit toute dérogation aux articles 6, 7, 8 (par. 1 et 2), 11, 15, 16 et 18, même en cas de danger public exceptionnel officiellement proclamé ; les autres dérogations doivent rester strictement limitées à ce que la situation exige et être notifiées.',
    documentId: 'iccpr-1966',
    article: 'Article 4',
  },
  {
    id: 'q-didh-art26-autonomy',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Avancé',
    prompt:
      'Quelle particularité distingue l’article 26 du PIDCP (égalité devant la loi et non-discrimination) de l’article 2, paragraphe 1 ?',
    choices: [
      'L’article 26 est un droit autonome qui interdit la discrimination dans toute législation et domaine réglementé par les pouvoirs publics, même hors des autres droits du Pacte',
      'L’article 26 ne s’applique qu’aux élections nationales',
      'L’article 26 ne concerne que les discriminations fondées sur la nationalité',
      'L’article 26 a une portée plus étroite que l’article 2(1)',
    ],
    answer: 0,
    explanation:
      'Contrairement à l’article 2(1) qui vise la jouissance sans discrimination des droits reconnus dans le Pacte, l’article 26 consacre un droit autonome à l’égalité devant la loi et à une égale protection contre toute discrimination dans tout domaine législatif.',
    documentId: 'iccpr-1966',
    article: 'Articles 2 et 26',
  },
  {
    id: 'q-didh-diallo-icj',
    matter: 'Droit international des droits de l’homme',
    difficulty: 'Avancé',
    prompt:
      'Dans l’affaire Ahmadou Sadio Diallo (Guinée c. RDC, 2010), quelle position la CIJ a-t-elle adoptée à l’égard de l’interprétation du PIDCP par le Comité des droits de l’homme ?',
    choices: [
      'Sans être juridiquement liée, la Cour attache une grande considération à l’interprétation de l’organe indépendant spécialement institué pour superviser l’application du Pacte',
      'La Cour a jugé qu’elle n’avait aucune compétence pour appliquer le PIDCP entre États',
      'La Cour a affirmé que les constatations du Comité sont juridiquement identiques à ses propres arrêts',
      'La Cour a écarté toute référence aux observations du Comité des droits de l’homme',
    ],
    answer: 0,
    explanation:
      'Au paragraphe 66 de son arrêt du 30 novembre 2010, la CIJ souligne que, bien qu’elle ne soit pas tenue de modeler sa propre interprétation sur celle du Comité, elle doit accorder une grande considération à celle-ci pour préserver la clarté, la cohérence et la sécurité juridique.',
    documentId: 'iccpr-1966',
    article: 'Articles 9 et 13',
  },

  // =========================================================================
  // 5. DROIT DE LA MER (11 questions)
  // =========================================================================
  {
    id: 'q-unc-los',
    matter: 'Droit de la mer',
    difficulty: 'Débutant',
    prompt:
      'Quel article de la CNUDM traite principalement de la délimitation de la zone économique exclusive entre États aux côtes adjacentes ou opposées ?',
    choices: ['Article 74', 'Article 3', 'Article 25', 'Article 192'],
    answer: 0,
    explanation:
      'L’article 74 porte sur la délimitation de la zone économique exclusive. L’article 83 traite en termes parallèles de la délimitation du plateau continental, en visant une solution équitable sur la base du droit international.',
    documentId: 'unc-los-1982',
    article: 'Article 74',
  },
  {
    id: 'q-mer-territorial-sea',
    matter: 'Droit de la mer',
    difficulty: 'Débutant',
    prompt:
      'Quelle est la largeur maximale de la mer territoriale qu’un État côtier peut fixer selon l’article 3 de la CNUDM ?',
    choices: [
      '12 milles marins à partir des lignes de base',
      '200 milles marins à partir des lignes de base',
      '3 milles marins invariablement',
      '24 milles marins',
    ],
    answer: 0,
    explanation:
      'L’article 3 de la CNUDM reconnaît à tout État le droit de fixer la largeur de sa mer territoriale jusqu’à une limite n’excédant pas 12 milles marins mesurés à partir des lignes de base établies conformément à la Convention.',
    documentId: 'unc-los-1982',
    article: 'Article 3',
  },
  {
    id: 'q-mer-innocent-passage',
    matter: 'Droit de la mer',
    difficulty: 'Débutant',
    prompt:
      'Quel droit bénéficie aux navires de tous les États dans la mer territoriale d’un État côtier (article 17 de la CNUDM) ?',
    choices: [
      'Le droit de passage inoffensif',
      'Le droit de pêche commerciale sans autorisation',
      'Le droit d’effectuer des recherches scientifiques sans consentement',
      'Le droit de survol libre pour les aéronefs militaires',
    ],
    answer: 0,
    explanation:
      'Sous réserve de la Convention, les navires de tous les États, côtiers ou sans littoral, jouissent du droit de passage inoffensif dans la mer territoriale (article 17). Ce droit ne s’étend pas au survol aérien ni à la pêche.',
    documentId: 'unc-los-1982',
    article: 'Article 17',
  },
  {
    id: 'q-mer-eez-width',
    matter: 'Droit de la mer',
    difficulty: 'Débutant',
    prompt:
      'Jusqu’à quelle distance maximale des lignes de base la zone économique exclusive (ZEE) peut-elle s’étendre ?',
    choices: ['200 milles marins', '12 milles marins', '50 milles marins', '350 milles marins'],
    answer: 0,
    explanation:
      'Conformément à l’article 57 de la CNUDM, la ZEE ne s’étend pas au-delà de 200 milles marins des lignes de base à partir desquelles est mesurée la largeur de la mer territoriale.',
    documentId: 'unc-los-1982',
    article: 'Article 57',
  },
  {
    id: 'q-mer-eez-rights',
    matter: 'Droit de la mer',
    difficulty: 'Intermédiaire',
    prompt:
      'Quelle est la nature des prérogatives de l’État côtier dans sa zone économique exclusive (article 56 de la CNUDM) ?',
    choices: [
      'Des droits souverains finalisés (exploration, exploitation, conservation et gestion des ressources) et une juridiction fonctionnelle, sans souveraineté territoriale pleine',
      'Une souveraineté territoriale identique à celle exercée sur son territoire terrestre',
      'Uniquement un droit de police douanière sans droit sur les ressources halieutiques',
      'L’interdiction faite aux navires étrangers de traverser la zone',
    ],
    answer: 0,
    explanation:
      'Dans la ZEE (art. 56 et 58), l’État côtier dispose de droits souverains sur les ressources naturelles et d’une juridiction sur les îles artificielles, la recherche scientifique et la protection du milieu marin, tandis que tous les États conservent les libertés de navigation, de survol et de pose de câbles.',
    documentId: 'unc-los-1982',
    article: 'Articles 56 et 58',
  },
  {
    id: 'q-mer-high-seas',
    matter: 'Droit de la mer',
    difficulty: 'Intermédiaire',
    prompt: 'Quel principe régit la haute mer selon les articles 87 et 89 de la CNUDM ?',
    choices: [
      'La liberté de la haute mer et l’interdiction pour tout État de prétendre soumettre une partie quelconque de la haute mer à sa souveraineté',
      'Le partage de la haute mer entre les États côtiers les plus proches',
      'La souveraineté exclusive de l’État du port d’origine',
      'L’interdiction de poser des câbles sous-marins',
    ],
    answer: 0,
    explanation:
      'La haute mer est ouverte à tous les États (côtiers ou sans littoral) et aucun État ne peut légitimement prétendre en soumettre une partie quelconque à sa souveraineté (article 89).',
    documentId: 'unc-los-1982',
    article: 'Articles 87 et 89',
  },
  {
    id: 'q-mer-marine-env',
    matter: 'Droit de la mer',
    difficulty: 'Intermédiaire',
    prompt: 'Quelle obligation générale est inscrite à l’article 192 de la CNUDM ?',
    choices: [
      'Les États ont l’obligation de protéger et de préserver le milieu marin',
      'Seuls les États côtiers développés doivent réduire la pollution maritime',
      'La protection du milieu marin ne concerne que la mer territoriale',
      'L’exploitation pétrolière est dispensée de toute obligation environnementale',
    ],
    answer: 0,
    explanation:
      'L’article 192 énonce en termes généraux que les États ont l’obligation de protéger et de préserver le milieu marin, obligation précisée dans toute la Partie XII de la Convention.',
    documentId: 'unc-los-1982',
    article: 'Article 192',
  },
  {
    id: 'q-mer-area-heritage',
    matter: 'Droit de la mer',
    difficulty: 'Intermédiaire',
    prompt:
      'Comment la CNUDM qualifie-t-elle la Zone internationale des fonds marins et ses ressources (article 136) ?',
    choices: [
      'Patrimoine commun de l’humanité',
      'Res nullius librement appropriable par le premier État exploitant',
      'Prolongement automatique de la ZEE des États riverains',
      'Territoire placé sous souveraineté de l’État du pavillon',
    ],
    answer: 0,
    explanation:
      'L’article 136 qualifie la Zone (fonds marins et leur sous-sol au-delà des limites de la juridiction nationale) et ses ressources de patrimoine commun de l’humanité, géré via l’Autorité internationale des fonds marins.',
    documentId: 'unc-los-1982',
    article: 'Article 136',
  },
  {
    id: 'q-unc-los-process',
    matter: 'Droit de la mer',
    difficulty: 'Avancé',
    prompt: 'Dans une délimitation maritime, que faut-il distinguer dans l’étude d’un dossier ?',
    choices: [
      'L’espace maritime concerné, la règle matérielle applicable et le titre de compétence de la juridiction saisie',
      'La nationalité des juges uniquement',
      'La date de l’actualité et le titre du traité seulement',
      'La taille de la flotte marchande de chaque partie',
    ],
    answer: 0,
    explanation:
      'La CNUDM applique des règles distinctes selon l’espace (mer territoriale art. 15, ZEE art. 74, plateau continental art. 83) et soumet le règlement obligatoire des différends aux choix de procédure (art. 287) ainsi qu’aux limitations et exceptions facultatives (art. 297–298).',
    documentId: 'unc-los-1982',
    article: 'Articles 74, 83 et 287',
  },
  {
    id: 'q-mer-shelf-vs-eez',
    matter: 'Droit de la mer',
    difficulty: 'Avancé',
    prompt:
      'Quelle différence juridique fondamentale sépare le plateau continental de la zone économique exclusive sous la CNUDM ?',
    choices: [
      'Les droits sur le plateau continental existent ipso facto et ab initio sans proclamation et peuvent s’étendre au-delà de 200 milles selon l’article 76, alors que la ZEE doit être proclamée et est plafonnée à 200 milles',
      'La ZEE s’étend jusqu’à 350 milles tandis que le plateau continental s’arrête à 12 milles',
      'Le plateau continental concerne la colonne d’eau et la ZEE uniquement le sous-sol',
      'La ZEE existe automatiquement sans proclamation mais pas le plateau continental',
    ],
    answer: 0,
    explanation:
      'En vertu de l’article 77(3), les droits de l’État côtier sur le plateau continental (fonds marins et sous-sol) sont indépendants de toute occupation ou proclamation expresse, et peuvent dépasser 200 milles marins si la marge continentale s’étend au-delà (art. 76). La ZEE doit être établie et ne dépasse jamais 200 milles.',
    documentId: 'unc-los-1982',
    article: 'Articles 57, 76 et 77',
  },
  {
    id: 'q-mer-art287-choice',
    matter: 'Droit de la mer',
    difficulty: 'Avancé',
    prompt:
      'Dans le système de règlement des différends de la Partie XV de la CNUDM (article 287), quelle procédure s’applique par défaut si deux États parties n’ont pas choisi la même juridiction ?',
    choices: [
      'L’arbitrage conformément à l’annexe VII, à moins que les parties n’en conviennent autrement',
      'La Cour internationale de Justice automatiquement',
      'Le Conseil de sécurité des Nations unies',
      'Aucune procédure n’est possible sans nouveau traité',
    ],
    answer: 0,
    explanation:
      'L’article 287(3) et (5) prévoit qu’en l’absence de déclaration ou lorsque les parties n’ont pas accepté la même procédure (TIDM, CIJ, arbitrage annexe VII, arbitrage spécial annexe VIII), le différend est soumis par défaut à l’arbitrage de l’annexe VII.',
    documentId: 'unc-los-1982',
    article: 'Article 287',
  },

  // =========================================================================
  // 6. DROIT PÉNAL INTERNATIONAL (11 questions)
  // =========================================================================
  {
    id: 'q-rome-court',
    matter: 'Droit pénal international',
    difficulty: 'Débutant',
    prompt: 'Qui peut être jugé par la Cour pénale internationale selon le Statut de Rome ?',
    choices: [
      'Des personnes physiques pénalement responsables',
      'Des États en tant qu’accusés pénaux',
      'Des organisations régionales',
      'Uniquement des sociétés commerciales',
    ],
    answer: 0,
    explanation:
      'L’article 25 du Statut de Rome établit la compétence de la CPI à l’égard des personnes physiques et la responsabilité pénale individuelle. La CPI est distincte de la CIJ, qui tranche des différends entre États.',
    documentId: 'rome-statute-1998',
    article: 'Article 25',
  },
  {
    id: 'q-dpi-four-crimes',
    matter: 'Droit pénal international',
    difficulty: 'Débutant',
    prompt:
      'Quelles sont les quatre catégories de crimes relevant de la compétence matérielle de la CPI (article 5 du Statut de Rome) ?',
    choices: [
      'Le crime de génocide, les crimes contre l’humanité, les crimes de guerre et le crime d’agression',
      'La piraterie, le blanchiment d’argent, la corruption et la cybercriminalité',
      'Le génocide, le terrorisme, le trafic de stupéfiants et la contrebande',
      'Uniquement les crimes de guerre commis lors de conflits internationaux',
    ],
    answer: 0,
    explanation:
      'L’article 5 du Statut de Rome limite la compétence de la Cour aux crimes les plus graves touchant l’ensemble de la communauté internationale : génocide, crimes contre l’humanité, crimes de guerre et crime d’agression (défini à l’article 8 bis).',
    documentId: 'rome-statute-1998',
    article: 'Articles 5–8 bis',
  },
  {
    id: 'q-dpi-genocide-intent',
    matter: 'Droit pénal international',
    difficulty: 'Débutant',
    prompt:
      'Quel élément moral spécifique (dolus specialis) caractérise le crime de génocide à l’article II de la Convention de 1948 ?',
    choices: [
      'L’intention de détruire, en tout ou en partie, un groupe national, ethnique, racial ou religieux, comme tel',
      'La seule existence d’un nombre élevé de victimes civiles dans un conflit',
      'L’intention de renverser un régime politique par la force',
      'La négligence grave d’un commandant militaire',
    ],
    answer: 0,
    explanation:
      'L’article II de la Convention de 1948 (repris à l’article 6 du Statut de Rome) exige l’accomplissement d’un des cinq actes énumérés avec l’intention spécifique de détruire, en tout ou en partie, un groupe national, ethnique, racial ou religieux comme tel.',
    documentId: 'genocide-convention-1948',
    article: 'Article II',
  },
  {
    id: 'q-dpi-temporal',
    matter: 'Droit pénal international',
    difficulty: 'Débutant',
    prompt: 'Quelle est la limite temporelle générale de la compétence de la CPI (article 11 du Statut de Rome) ?',
    choices: [
      'Uniquement les crimes commis après l’entrée en vigueur du Statut (1er juillet 2002), et pour un État devenant partie ultérieurement, après son entrée en vigueur à son égard sauf déclaration spécifique',
      'Tous les crimes commis depuis 1945 sans limite de date',
      'Uniquement les crimes commis dans les cinq années précédant la saisine',
      'Tous les crimes commis depuis l’adoption de la Convention sur le génocide en 1948',
    ],
    answer: 0,
    explanation:
      'L’article 11 consacre la non-rétroactivité de la compétence de la CPI : la Cour ne connaît que des crimes commis après l’entrée en vigueur du Statut (1er juillet 2002).',
    documentId: 'rome-statute-1998',
    article: 'Article 11',
  },
  {
    id: 'q-dpi-complementarity',
    matter: 'Droit pénal international',
    difficulty: 'Intermédiaire',
    prompt: 'Que signifie le principe de complémentarité inscrit à l’article 17 du Statut de Rome ?',
    choices: [
      'La CPI est complémentaire des juridictions pénales nationales et déclare une affaire irrecevable si un État compétent mène véritablement une enquête ou des poursuites, sauf manque de volonté ou incapacité',
      'La CPI prime automatiquement sur toutes les juridictions nationales dès l’ouverture d’une enquête',
      'La CPI ne peut juger un accusé qu’après un arrêt de la CIJ',
      'Deux juridictions nationales doivent juger l’accusé simultanément',
    ],
    answer: 0,
    explanation:
      'Contrairement à la primauté des anciens tribunaux ad hoc (TPIY/TPIR), le Statut de Rome (préambule, art. 1er et 17) repose sur la complémentarité : les États ont la responsabilité première de poursuivre, la CPI n’intervenant qu’en cas d’inaction, de manque de volonté ou d’incapacité.',
    documentId: 'rome-statute-1998',
    article: 'Article 17',
  },
  {
    id: 'q-dpi-triggers',
    matter: 'Droit pénal international',
    difficulty: 'Intermédiaire',
    prompt:
      'Quels sont les trois modes de déclenchement de la compétence de la CPI prévus à l’article 13 du Statut de Rome ?',
    choices: [
      'Renvoi par un État partie, renvoi par le Conseil de sécurité agissant au titre du Chapitre VII, ou enquête ouverte de sa propre initiative (proprio motu) par le Procureur',
      'Plainte directe d’une victime devant la Chambre d’appel, vote de l’Assemblée générale ou requête d’une ONG',
      'Décision du Secrétaire général de l’ONU, arrêt de la CIJ ou saisine par Interpol',
      'Uniquement le renvoi par le Conseil de sécurité',
    ],
    answer: 0,
    explanation:
      'L’article 13 prévoit le renvoi par un État partie (a), le renvoi par le Conseil de sécurité en vertu du Chapitre VII (b) et l’ouverture d’une enquête proprio motu par le Procureur (c), qui nécessite alors l’autorisation de la Chambre préliminaire (art. 15).',
    documentId: 'rome-statute-1998',
    article: 'Articles 13 et 15',
  },
  {
    id: 'q-dpi-genocide-groups',
    matter: 'Droit pénal international',
    difficulty: 'Intermédiaire',
    prompt:
      'Quelle catégorie de groupe ne figure PAS parmi les quatre groupes protégés énumérés à l’article II de la Convention sur le génocide de 1948 ?',
    choices: ['Les groupes politiques', 'Les groupes nationaux', 'Les groupes ethniques', 'Les groupes religieux'],
    answer: 0,
    explanation:
      'L’article II de la Convention de 1948 énumère de manière limitative les groupes nationaux, ethniques, raciaux ou religieux. Les groupes politiques ont été écartés lors des négociations de 1948 (bien que des persécutions politiques puissent relever des crimes contre l’humanité selon les conditions applicables).',
    documentId: 'genocide-convention-1948',
    article: 'Article II',
  },
  {
    id: 'q-dpi-official-capacity',
    matter: 'Droit pénal international',
    difficulty: 'Intermédiaire',
    prompt:
      'Que prévoit l’article 27 du Statut de Rome (et l’article IV de la Convention sur le génocide) quant à la qualité officielle d’un accusé ?',
    choices: [
      'La qualité officielle de chef d’État ou de gouvernement, de membre d’un gouvernement ou de parlementaire n’exonère en aucun cas de la responsabilité pénale devant la Cour',
      'Les chefs d’État en exercice bénéficient d’une irresponsabilité pénale absolue devant la CPI',
      'Seuls les subalternes peuvent être jugés pour crimes de guerre',
      'La qualité officielle réduit automatiquement la peine de moitié',
    ],
    answer: 0,
    explanation:
      'L’article 27 du Statut de Rome écarte la pertinence de la qualité officielle devant la CPI et dispose que les immunités attachées à la qualité officielle n’empêchent pas la Cour d’exercer sa compétence (les questions de coopération d’États tiers restent toutefois distinctes, art. 98).',
    documentId: 'rome-statute-1998',
    article: 'Article 27',
  },
  {
    id: 'q-dpi-genocide-art9',
    matter: 'Droit pénal international',
    difficulty: 'Avancé',
    prompt:
      'Quel est l’objet de l’article IX de la Convention sur le génocide de 1948, mobilisé notamment dans l’affaire Bosnie-Herzégovine c. Serbie-et-Monténégro (2007) ?',
    choices: [
      'Il contient une clause compromissoire soumettant à la CIJ, à la requête de toute partie au différend, les différends entre parties contractantes relatifs à l’interprétation, l’application ou l’exécution de la Convention, y compris la responsabilité d’un État',
      'Il crée directement la Cour pénale internationale',
      'Il interdit toute réserve à la Convention',
      'Il attribue compétence pénale à la CIJ pour condamner des chefs militaires à la prison',
    ],
    answer: 0,
    explanation:
      'L’article IX fonde la compétence contentieuse de la CIJ pour les différends interétatiques relatifs à la Convention, y compris la responsabilité internationale d’un État en matière de génocide — distincte de la responsabilité pénale individuelle devant la CPI.',
    documentId: 'genocide-convention-1948',
    article: 'Article IX',
  },
  {
    id: 'q-dpi-jurisdiction-preconditions',
    matter: 'Droit pénal international',
    difficulty: 'Avancé',
    prompt:
      'Hors renvoi par le Conseil de sécurité, quelle condition préalable de rattachement l’article 12, paragraphe 2, du Statut de Rome exige-t-il pour que la CPI exerce sa compétence ?',
    choices: [
      'Que l’État sur le territoire duquel le comportement a eu lieu OU l’État dont la personne accusée a la nationalité soit partie au Statut (ou ait accepté la compétence par déclaration)',
      'Que l’État de nationalité des victimes uniquement soit partie au Statut',
      'Que la CPI dispose d’une compétence universelle absolue sans aucun lien territorial ni personnel',
      'Que tous les États voisins donnent leur accord écrit',
    ],
    answer: 0,
    explanation:
      'La compétence de la CPI n’est pas universelle : sauf renvoi par le Conseil de sécurité (art. 13(b)), il faut le rattachement territorial ou de nationalité de l’accusé à un État partie ou ayant déposé une déclaration ad hoc au titre de l’article 12(3).',
    documentId: 'rome-statute-1998',
    article: 'Article 12',
  },
  {
    id: 'q-dpi-command-responsibility',
    matter: 'Droit pénal international',
    difficulty: 'Avancé',
    prompt:
      'Sur quel fondement l’article 28 du Statut de Rome permet-il d’engager la responsabilité pénale d’un chef militaire pour des crimes commis par des forces placées sous son commandement et son contrôle effectifs ?',
    choices: [
      'Lorsqu’il savait ou aurait dû savoir que ces forces commettaient ou allaient commettre de tels crimes et n’a pas pris toutes les mesures nécessaires et raisonnables en son pouvoir pour en empêcher ou réprimer l’exécution ou en référer aux autorités compétentes',
      'Par responsabilité pénale strictement objective sans aucun lien de connaissance ni de contrôle effectif',
      'Uniquement s’il a commis matériellement les actes de ses propres mains',
      'Uniquement après la fin du conflit armé',
    ],
    answer: 0,
    explanation:
      'L’article 28 distingue la responsabilité du chef militaire (qui savait ou aurait dû savoir, avec contrôle effectif) et celle des autres supérieurs hiérarchiques civils (qui savaient ou ont délibérément négligé des informations indiquant clairement la commission des crimes).',
    documentId: 'rome-statute-1998',
    article: 'Article 28',
  },

  // =========================================================================
  // 7. RESPONSABILITÉ INTERNATIONALE (11 questions)
  // =========================================================================
  {
    id: 'q-arsiwa',
    matter: 'Responsabilité internationale',
    difficulty: 'Avancé',
    prompt:
      'Quel énoncé décrit correctement le statut formel des Articles de la CDI sur la responsabilité de l’État (2001) ?',
    choices: [
      'Ils constituent un traité multilatéral entré en vigueur en 2001',
      'Ce sont des projets d’articles annexés à la résolution 56/83 de l’Assemblée générale ; ils ne sont pas eux-mêmes un traité',
      'Ils ne traitent que des crimes pénaux individuels',
      'Ils ne s’appliquent qu’aux États européens',
    ],
    answer: 1,
    explanation:
      'L’Assemblée générale a pris note des Articles de la CDI et les a recommandés à l’attention des gouvernements. Ils ne forment pas un traité en vigueur, bien que de nombreuses dispositions reflètent le droit international coutumier selon la jurisprudence internationale.',
    documentId: 'arsiwa-2001',
    article: 'Articles 1–2',
  },
  {
    id: 'q-resp-two-elements',
    matter: 'Responsabilité internationale',
    difficulty: 'Débutant',
    prompt:
      'Quels sont les deux éléments constitutifs du fait internationalement illicite d’un État selon l’article 2 des Articles de la CDI (2001) ?',
    choices: [
      'Un comportement attribuable à l’État en vertu du droit international ET qui constitue une violation d’une obligation internationale de cet État',
      'L’existence d’une intention malveillante ET d’un dommage financier chiffré',
      'Une plainte d’un particulier ET une condamnation par la CPI',
      'La rupture des relations diplomatiques ET une sanction de l’ONU',
    ],
    answer: 0,
    explanation:
      'L’article 2 retient deux éléments cumulatifs : un élément subjectif (attribution du comportement — action ou omission — à l’État) et un élément objectif (violation d’une obligation internationale en vigueur pour cet État). Le dommage matériel ou la faute intentionnelle n’est pas une condition générale, sauf si la règle primaire l’exige.',
    documentId: 'arsiwa-2001',
    article: 'Article 2',
  },
  {
    id: 'q-resp-state-organs',
    matter: 'Responsabilité internationale',
    difficulty: 'Débutant',
    prompt: 'Selon l’article 4 des Articles de la CDI, le comportement de quels organes est-il attribué à l’État ?',
    choices: [
      'Tout organe de l’État, qu’il exerce des fonctions législatives, exécutives, judiciaires ou autres, quelle que soit sa position dans l’organisation de l’État (y compris collectivités territoriales)',
      'Uniquement le chef de l’État et le ministre des Affaires étrangères',
      'Uniquement les forces armées déployées à l’étranger',
      'Exclusivement les organes fédéraux, jamais les entités fédérées',
    ],
    answer: 0,
    explanation:
      'L’article 4 consacre l’unité de l’État sur le plan international : tout organe de l’État — exécutif, législatif ou judiciaire, central ou local — engage la responsabilité de l’État.',
    documentId: 'arsiwa-2001',
    article: 'Article 4',
  },
  {
    id: 'q-resp-reparation-forms',
    matter: 'Responsabilité internationale',
    difficulty: 'Débutant',
    prompt: 'Quelles sont les trois formes de réparation énumérées à l’article 34 des Articles de la CDI ?',
    choices: [
      'La restitution, l’indemnisation et la satisfaction (séparément ou conjointement)',
      'L’amende pénale, l’emprisonnement et l’expulsion de l’ONU',
      'La médiation, l’enquête et les bons offices',
      'La suspension, la dénonciation et l’amendement du traité',
    ],
    answer: 0,
    explanation:
      'Les articles 34 à 37 prévoient trois formes de réparation intégrale : la restitution (rétablissement de la situation antérieure), l’indemnisation (pour tout dommage susceptible d’évaluation financière non réparé par restitution) et la satisfaction (pour le préjudice moral, ex. reconnaissance de la violation ou excuses).',
    documentId: 'arsiwa-2001',
    article: 'Articles 34–37',
  },
  {
    id: 'q-resp-cessation',
    matter: 'Responsabilité internationale',
    difficulty: 'Intermédiaire',
    prompt:
      'En plus de l’obligation de réparer, quelles obligations pèsent sur l’État responsable d’un fait internationalement illicite à l’article 30 des Articles de la CDI ?',
    choices: [
      'Y mettre fin si ce fait continue, et offrir des assurances et garanties de non-répétition appropriées si les circonstances l’exigent',
      'Quitter immédiatement les Nations unies',
      'Modifier obligatoirement sa Constitution sous trente jours',
      'Verser des dommages-intérêts punitifs triplés',
    ],
    answer: 0,
    explanation:
      'L’article 30 distingue la cessation (pour un fait illicite à caractère continu) et les assurances/garanties de non-répétition, qui s’ajoutent à l’obligation de réparation intégrale posée à l’article 31.',
    documentId: 'arsiwa-2001',
    article: 'Articles 30–31',
  },
  {
    id: 'q-resp-ultra-vires',
    matter: 'Responsabilité internationale',
    difficulty: 'Intermédiaire',
    prompt:
      'Un État est-il responsable du comportement d’un de ses organes qui outrepasse sa compétence ou contrevient à ses instructions (article 7 des Articles de la CDI) ?',
    choices: [
      'Oui, si cet organe agit en cette qualité (actes ultra vires)',
      'Non, la désobéissance interne exonère automatiquement l’État sur le plan international',
      'Uniquement s’il s’agit d’un acte législatif',
      'Uniquement si un autre État a préalablement donné son accord',
    ],
    answer: 0,
    explanation:
      'L’article 7 prévoit que le comportement d’un organe de l’État (ou d’une entité habilitée au titre de l’article 5) est attribué à l’État même s’il outrepasse sa compétence ou contrevient à ses instructions, dès lors qu’il agit en cette qualité.',
    documentId: 'arsiwa-2001',
    article: 'Article 7',
  },
  {
    id: 'q-resp-direction-control',
    matter: 'Responsabilité internationale',
    difficulty: 'Intermédiaire',
    prompt:
      'Selon l’article 8 des Articles de la CDI, quand le comportement d’une personne ou d’un groupe de personnes privées est-il attribuable à un État ?',
    choices: [
      'Si cette personne ou ce groupe agit en fait sur les instructions ou les directives ou sous le contrôle de cet État',
      'Dès que ces personnes possèdent la nationalité de cet État',
      'Jamais, seuls les fonctionnaires formels engagent l’État',
      'Dès qu’un média étranger les associe à cet État',
    ],
    answer: 0,
    explanation:
      'L’article 8 vise les personnes agissant sur instructions, directives ou sous le contrôle de l’État. Dans Nicaragua (1986) et Bosnie-Herzégovine c. Serbie-et-Monténégro (2007), la CIJ a appliqué le critère exigeant du « contrôle effectif » sur les opérations spécifiques.',
    documentId: 'arsiwa-2001',
    article: 'Article 8',
  },
  {
    id: 'q-resp-circumstances',
    matter: 'Responsabilité internationale',
    difficulty: 'Intermédiaire',
    prompt:
      'Parmi les circonstances excluant l’illicéité (articles 20 à 25 des Articles de la CDI), quelle limite absolue pose l’article 26 ?',
    choices: [
      'Aucune circonstance n’exclut l’illicéité d’un fait non conforme à une obligation découlant d’une norme impérative du droit international général (jus cogens)',
      'La force majeure permet de déroger à toute norme, y compris l’interdiction de la torture',
      'Les contre-mesures peuvent inclure le recours à la force armée',
      'L’état de nécessité s’applique librement aux difficultés budgétaires courantes',
    ],
    answer: 0,
    explanation:
      'L’article 26 interdit qu’une circonstance excluant l’illicéité (consentement, légitime défense, contre-mesures, force majeure, détresse, nécessité) soit invoquée pour justifier une violation d’une norme impérative (jus cogens).',
    documentId: 'arsiwa-2001',
    article: 'Articles 20–26',
  },
  {
    id: 'q-resp-jus-cogens-41',
    matter: 'Responsabilité internationale',
    difficulty: 'Avancé',
    prompt:
      'Quelles conséquences particulières pour tous les États prévoit l’article 41 des Articles de la CDI en cas de violation grave d’une obligation découlant d’une norme impérative (article 40) ?',
    choices: [
      'Coopérer pour mettre fin par des moyens licites à la violation, ne pas reconnaître comme licite une situation créée par elle et ne pas prêter aide ou assistance au maintien de cette situation',
      'Recourir individuellement à la force armée sans mandat de l’ONU',
      'Rompre toute adhésion aux traités multilatéraux de l’ONU',
      'Seule la victime directe a des droits ou obligations dans ce cas',
    ],
    answer: 0,
    explanation:
      'Les articles 40 et 41 consacrent un régime aggravé pour les violations graves (flagrantes ou systématiques) de normes impératives : devoir de coopération par des moyens licites, devoir de non-reconnaissance et interdiction d’aider ou d’assister au maintien de la situation.',
    documentId: 'arsiwa-2001',
    article: 'Articles 40–41',
  },
  {
    id: 'q-resp-erga-omnes-48',
    matter: 'Responsabilité internationale',
    difficulty: 'Avancé',
    prompt:
      'Dans quels cas un État autre qu’un État directement lésé peut-il invoquer la responsabilité d’un autre État selon l’article 48 des Articles de la CDI ?',
    choices: [
      'Lorsque l’obligation violée est due à un groupe d’États dont il fait partie et établie aux fins de protection d’un intérêt collectif (erga omnes partes), ou due à la communauté internationale dans son ensemble (erga omnes)',
      'Uniquement pour réclamer une indemnisation financière à son propre profit',
      'Jamais, seul l’État matériellement atteint peut agir',
      'Uniquement lorsque le différend porte sur un accord commercial bilatéral',
    ],
    answer: 0,
    explanation:
      'L’article 48 permet à un État autre que l’État lésé d’invoquer la responsabilité pour exiger la cessation, des garanties de non-répétition et l’exécution de la réparation dans l’intérêt de l’État lésé ou des bénéficiaires de l’obligation.',
    documentId: 'arsiwa-2001',
    article: 'Article 48',
  },
  {
    id: 'q-resp-countermeasures',
    matter: 'Responsabilité internationale',
    difficulty: 'Avancé',
    prompt: 'Quelles conditions encadrent le recours aux contre-mesures (articles 49 à 53 des Articles de la CDI) ?',
    choices: [
      'Elles doivent viser uniquement à amener l’État responsable à s’acquitter de ses obligations, être réversibles autant que possible, proportionnelles au préjudice et ne jamais porter atteinte à l’interdiction de la force ni aux droits humains fondamentaux',
      'Elles servent de punition définitive sans obligation de proportionnalité',
      'Elles peuvent suspendre l’inviolabilité des agents et locaux diplomatiques',
      'Elles peuvent être dirigées contre un État tiers innocent pour faire pression',
    ],
    answer: 0,
    explanation:
      'Les contre-mesures sont strictement encadrées : finalité incitative non punitive (art. 49), interdiction d’affecter l’interdiction de la force, les droits fondamentaux, le DIH, le jus cogens et l’inviolabilité diplomatique (art. 50), proportionnalité (art. 51) et notification préalable (art. 52).',
    documentId: 'arsiwa-2001',
    article: 'Articles 49–53',
  },

  // =========================================================================
  // 8. RÈGLEMENT PACIFIQUE DES DIFFÉRENDS (11 questions)
  // =========================================================================
  {
    id: 'q-manila',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Intermédiaire',
    prompt: 'La Déclaration de Manille de 1982 sur le règlement pacifique des différends est-elle un traité ?',
    choices: [
      'Oui, c’est un traité universel obligatoire',
      'Non, elle a été adoptée par une résolution de l’Assemblée générale (37/10)',
      'C’est un arrêt de la Cour internationale de Justice',
      'C’est un protocole additionnel aux Conventions de Genève',
    ],
    answer: 1,
    explanation:
      'La Déclaration de Manille a été adoptée par l’Assemblée générale dans sa résolution 37/10 du 15 novembre 1982. Elle énonce des principes et recommandations, sans constituer un traité ni créer par elle-même une compétence juridictionnelle obligatoire.',
    documentId: 'manila-1982',
    article: 'Résolution 37/10',
  },
  {
    id: 'q-rpd-art33-means',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Débutant',
    prompt:
      'Quels moyens de règlement pacifique sont cités à l’article 33 de la Charte des Nations unies et repris dans la Déclaration de Manille ?',
    choices: [
      'La négociation, l’enquête, la médiation, la conciliation, l’arbitrage, le règlement judiciaire et le recours aux organismes ou accords régionaux',
      'Les sanctions militaires unilatérales et le blocus maritime',
      'Uniquement le procès devant la Cour internationale de Justice',
      'La dénonciation automatique des traités commerciaux',
    ],
    answer: 0,
    explanation:
      'L’article 33(1) de la Charte et la section I(5) de la Déclaration de Manille énumèrent des moyens diplomatiques (négociation, enquête, médiation, conciliation) et juridictionnels (arbitrage, règlement judiciaire), tout en laissant la liste ouverte.',
    documentId: 'manila-1982',
    article: 'Section I(5)',
  },
  {
    id: 'q-rpd-free-choice',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Débutant',
    prompt:
      'Quel principe central régit la sélection d’un mode de règlement pacifique selon la Déclaration de Manille (I(3)) ?',
    choices: [
      'Le libre choix des moyens par les parties sur la base de l’égalité souveraine',
      'L’obligation de commencer par un arbitrage devant la CPA avant toute négociation',
      'La désignation unilatérale du juge par l’État le plus peuplé',
      'L’interdiction des négociations bilatérales directes',
    ],
    answer: 0,
    explanation:
      'La section I(3) rappelle que les différends internationaux doivent être réglés sur la base de l’égalité souveraine des États et conformément au principe du libre choix des moyens.',
    documentId: 'manila-1982',
    article: 'Section I(3)',
  },
  {
    id: 'q-rpd-good-offices-mediation',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Débutant',
    prompt:
      'Selon la Convention de La Haye de 1907 (I), quelle est la valeur juridique des propositions d’un État tiers offrant ses bons offices ou sa médiation ?',
    choices: [
      'Elles ont exclusivement le caractère de conseil et n’ont jamais force obligatoire',
      'Elles constituent une sentence exécutoire liant les deux parties',
      'Elles constituent un acte inamical interdit par la Convention',
      'Elles remplacent définitivement tout traité existant',
    ],
    answer: 0,
    explanation:
      'L’article 6 de la Convention de La Haye (I) de 1907 dispose expressément que les bons offices et la médiation ont exclusivement le caractère de conseil et n’ont jamais force obligatoire ; l’article 3 précise aussi que leur offre par des tiers ne peut être considérée comme un acte peu amical.',
    documentId: 'hague-pacific-1907',
    article: 'Articles 3 et 6',
  },
  {
    id: 'q-rpd-inquiry',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Débutant',
    prompt:
      'Quelle est la mission principale d’une commission internationale d’enquête selon l’article 9 de la Convention de La Haye de 1907 ?',
    choices: [
      'Faciliter la solution de différends portant sur une appréciation de points de fait, en éclaircissant ces faits par un examen impartial et consciencieux',
      'Prononcer des peines de prison contre des dirigeants',
      'Imposer une nouvelle frontière maritime par décision obligatoire',
      'Rédiger des résolutions du Conseil de sécurité',
    ],
    answer: 0,
    explanation:
      'Les articles 9 à 36 de la Convention de 1907 organisent les commissions internationales d’enquête pour établir impartialement les faits litigieux, leur rapport laissant aux parties une entière liberté pour la suite à donner (article 35).',
    documentId: 'hague-pacific-1907',
    article: 'Article 9',
  },
  {
    id: 'q-rpd-arbitration-vs-mediation',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Intermédiaire',
    prompt:
      'Quelle différence fondamentale distingue l’arbitrage international (Convention de La Haye de 1907) de la médiation ?',
    choices: [
      'L’arbitrage règle le litige sur la base du respect du droit par des juges choisis par les parties et aboutit à une sentence obligatoire, alors que la médiation propose une solution consultative',
      'La médiation est obligatoire alors que l’arbitrage est purement consultatif',
      'L’arbitrage est réservé aux particuliers et la médiation aux États',
      'Aucune différence juridique n’existe entre les deux procédures',
    ],
    answer: 0,
    explanation:
      'Selon les articles 37 et 81 de la Convention de La Haye (I) de 1907, l’arbitrage règle les litiges sur la base du respect du droit et implique l’engagement de se soumettre de bonne foi à la sentence, qui décide définitivement la contestation entre les parties.',
    documentId: 'hague-pacific-1907',
    article: 'Articles 37 et 81',
  },
  {
    id: 'q-rpd-icj-consent',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Intermédiaire',
    prompt:
      'Un État membre de l’ONU est-il automatiquement soumis à la compétence contentieuse de la CIJ pour tout différend avec un autre État membre ?',
    choices: [
      'Non : bien qu’il soit ipso facto partie au Statut, la compétence contentieuse de la Cour exige un consentement spécifique (compromis, clause compromissoire ou déclaration facultative de l’article 36(2))',
      'Oui, la ratification de la Charte rend la compétence de la CIJ obligatoire pour tous les litiges',
      'Oui, mais uniquement pour les membres non permanents du Conseil de sécurité',
      'Non, seul le Conseil de sécurité peut saisir la Cour au contentieux',
    ],
    answer: 0,
    explanation:
      'C’est un principe cardinal du règlement judiciaire international : la qualité de partie au Statut ouvre l’accès à la Cour, mais sa compétence contentieuse repose sur le consentement des États (article 36 du Statut).',
    documentId: 'icj-statute',
    article: 'Article 36',
  },
  {
    id: 'q-rpd-manila-no-aggravation',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Intermédiaire',
    prompt:
      'Que recommande la Déclaration de Manille aux États parties à un différend lorsqu’un premier moyen pacifique échoue ?',
    choices: [
      'Continuer à rechercher une solution par d’autres moyens pacifiques convenus entre eux et s’abstenir de tout acte susceptible d’aggraver la situation',
      'Suspendre immédiatement tous les traités humanitaires',
      'Recourir à la menace de la force pour accélérer les pourparlers',
      'Considérer le différend comme définitivement réglé',
    ],
    answer: 0,
    explanation:
      'La Déclaration de Manille (I(7)–(8)) insiste sur la poursuite de bonne foi de la recherche d’une solution pacifique et l’obligation de s’abstenir de tout acte de nature à aggraver la situation.',
    documentId: 'manila-1982',
    article: 'Section I(7)–(8)',
  },
  {
    id: 'q-rpd-optional-clause',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Avancé',
    prompt:
      'Comment fonctionne la clause facultative de juridiction obligatoire prévue à l’article 36, paragraphe 2, du Statut de la CIJ ?',
    choices: [
      'Les États déclarent reconnaître comme obligatoire la juridiction de la Cour à l’égard de tout autre État acceptant la même obligation, sous condition de réciprocité (incluant les réserves de chaque déclaration)',
      'Une déclaration faite par un État oblige tous les autres membres de l’ONU à comparaître même sans déclaration réciproque',
      'Elle exclut toute possibilité de formuler des réserves temporelles ou matérielles',
      'Elle ne concerne que les demandes d’avis consultatif',
    ],
    answer: 0,
    explanation:
      'La compétence fondée sur l’article 36(2) joue dans la limite du plus petit dénominateur commun des déclarations des deux États en litige : chaque partie peut invoquer les réserves contenues dans la déclaration de son adversaire en vertu du principe de réciprocité.',
    documentId: 'icj-statute',
    article: 'Article 36(2)',
  },
  {
    id: 'q-rpd-kompetenz',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Avancé',
    prompt:
      'En cas de contestation sur le point de savoir si la CIJ est compétente pour connaître d’une affaire, qui tranche cette question selon l’article 36, paragraphe 6, du Statut ?',
    choices: [
      'La Cour elle-même décide (principe de la compétence de la compétence)',
      'L’État défendeur décide souverainement',
      'Le Conseil de sécurité tranche par vote à la majorité simple',
      'La Cour permanente d’arbitrage statue en appel',
    ],
    answer: 0,
    explanation:
      'L’article 36(6) consacre le principe de la « compétence de la compétence » : en cas de contestation sur sa compétence, la Cour décide elle-même (notamment au stade des exceptions préliminaires).',
    documentId: 'icj-statute',
    article: 'Article 36(6)',
  },
  {
    id: 'q-rpd-provisional-measures',
    matter: 'Règlement pacifique des différends',
    difficulty: 'Avancé',
    prompt:
      'Quelle portée la CIJ a-t-elle reconnue aux ordonnances en indication de mesures conservatoires (article 41 du Statut) dans l’arrêt LaGrand (2001) ?',
    choices: [
      'Elles ont un caractère juridiquement obligatoire pour les parties afin de préserver les droits respectifs dans l’attente de l’arrêt au fond',
      'Elles constituent de simples vœux moraux sans effet juridique',
      'Elles préjugent définitivement la décision de la Cour sur le fond',
      'Elles ne peuvent être demandées qu’après le prononcé de l’arrêt définitif',
    ],
    answer: 0,
    explanation:
      'Dans l’affaire LaGrand (Allemagne c. États-Unis, 27 juin 2001), la CIJ a interprété l’article 41 de son Statut à la lumière de son objet et de son but pour établir que les ordonnances indiquant des mesures conservatoires ont un effet obligatoire.',
    documentId: 'icj-statute',
    article: 'Article 41',
  },
  // =========================================================================
  // 9. RELATIONS DIPLOMATIQUES ET CONSULAIRES (9 questions)
  // =========================================================================
  {
    id: 'q-dipl-png',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Débutant',
    prompt:
      'Que peut faire l’État accréditaire à l’égard d’un diplomate étranger dont il ne souhaite plus la présence ?',
    choices: [
      'Le juger immédiatement devant ses tribunaux pénaux',
      'Obtenir d’abord l’autorisation du Conseil de sécurité',
      'Le déclarer persona non grata, à tout moment et sans avoir à motiver sa décision',
      'Le déclarer persona non grata, mais seulement après condamnation pénale',
    ],
    answer: 2,
    explanation:
      'L’article 9 de la Convention de 1961 permet à l’État accréditaire de déclarer un agent persona non grata à tout moment et sans motiver sa décision ; l’État accréditant doit alors le rappeler ou mettre fin à ses fonctions.',
    documentId: 'vcdr-1961',
    article: 'Article 9',
  },
  {
    id: 'q-dipl-premises',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Débutant',
    prompt:
      'À quelle condition les agents de l’État accréditaire peuvent-ils pénétrer dans les locaux d’une ambassade ?',
    choices: [
      'Avec le consentement du chef de la mission',
      'Sur simple mandat d’un juge local',
      'Après un préavis de vingt-quatre heures',
      'Dès qu’une infraction est soupçonnée dans les locaux',
    ],
    answer: 0,
    explanation:
      'L’article 22(1) rend les locaux de la mission inviolables : les agents de l’État accréditaire ne peuvent y pénétrer qu’avec le consentement du chef de la mission.',
    documentId: 'vcdr-1961',
    article: 'Article 22(1)',
  },
  {
    id: 'q-dipl-consular-notification',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Débutant',
    prompt:
      'Que doivent faire les autorités lorsqu’elles arrêtent un ressortissant étranger, selon l’article 36(1)(b) de la Convention de 1963 ?',
    choices: [
      'Le remettre sans délai à son consulat',
      'Attendre sa condamnation définitive avant tout contact consulaire',
      'Obtenir l’accord de son État avant de le placer en détention',
      'L’informer sans retard de son droit de faire avertir son poste consulaire',
    ],
    answer: 3,
    explanation:
      'L’article 36(1)(b) impose d’informer sans retard l’intéressé de ses droits et, s’il le demande, d’avertir sans retard le poste consulaire de son État.',
    documentId: 'vccr-1963',
    article: 'Article 36(1)(b)',
  },
  {
    id: 'q-dipl-immunity-civil',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Intermédiaire',
    prompt: 'Quelle action échappe à l’immunité de juridiction civile dont jouit l’agent diplomatique en fonction ?',
    choices: [
      'Toute action en réparation d’un dommage corporel',
      'Une action concernant une activité commerciale exercée en dehors de ses fonctions officielles',
      'Toute action intentée par un national de l’État accréditaire',
      'Une action portant sur un acte accompli au nom de la mission',
    ],
    answer: 1,
    explanation:
      'L’article 31(1) prévoit trois exceptions : actions réelles sur un immeuble privé, actions successorales à titre privé et actions liées à une activité professionnelle ou commerciale exercée hors des fonctions officielles.',
    documentId: 'vcdr-1961',
    article: 'Article 31(1)(c)',
  },
  {
    id: 'q-dipl-waiver',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Intermédiaire',
    prompt: 'À qui appartient la renonciation à l’immunité de juridiction d’un agent diplomatique ?',
    choices: [
      'À l’agent diplomatique lui-même, par simple comparution',
      'À l’État accréditaire, en cas d’infraction grave',
      'À l’État accréditant, et elle doit être expresse',
      'À la Cour internationale de Justice',
    ],
    answer: 2,
    explanation:
      'Selon l’article 32, l’État accréditant peut renoncer à l’immunité et la renonciation doit toujours être expresse. L’immunité protège la fonction, pas l’intérêt personnel de l’agent.',
    documentId: 'vcdr-1961',
    article: 'Article 32(1)–(2)',
  },
  {
    id: 'q-dipl-consular-functional',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Intermédiaire',
    prompt:
      'En quoi l’immunité de juridiction du fonctionnaire consulaire diffère-t-elle de celle de l’agent diplomatique ?',
    choices: [
      'Elle se limite aux actes accomplis dans l’exercice des fonctions consulaires',
      'Elle est plus étendue, car elle couvre tous les actes privés',
      'Elle n’existe que si l’État de résidence l’accorde au cas par cas',
      'Elle ne couvre que les infractions routières',
    ],
    answer: 0,
    explanation:
      'L’article 43 de la Convention de 1963 n’accorde qu’une immunité fonctionnelle, alors que l’article 31 de la Convention de 1961 confère à l’agent diplomatique une immunité pénale complète.',
    documentId: 'vccr-1963',
    article: 'Article 43(1)',
  },
  {
    id: 'q-dipl-tehran',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Avancé',
    prompt:
      'Dans l’affaire du Personnel diplomatique à Téhéran (1980), comment la CIJ répond-elle à l’argument tiré d’abus reprochés à la mission américaine ?',
    choices: [
      'Des abus prouvés autorisent l’occupation des locaux à titre de contre-mesure',
      'L’inviolabilité cesse dès que la mission est soupçonnée d’espionnage',
      'La Cour refuse d’examiner l’affaire faute de compétence',
      'Le droit diplomatique prévoit ses propres remèdes, comme la déclaration de persona non grata et la rupture des relations',
    ],
    answer: 3,
    explanation:
      'La Cour qualifie les règles du droit diplomatique de régime se suffisant à lui-même : l’État accréditaire dispose de remèdes propres (art. 9, rupture des relations) et ne peut porter atteinte à l’inviolabilité des locaux ou des personnes.',
    documentId: 'vcdr-1961',
    article: 'Articles 9, 22 et 29',
  },
  {
    id: 'q-dipl-avena',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Avancé',
    prompt:
      'Quel remède la CIJ impose-t-elle aux États-Unis dans l’arrêt Avena (2004) pour les violations de l’article 36 ?',
    choices: [
      'L’annulation automatique de toutes les condamnations',
      'Le réexamen et la revision des verdicts et des peines, par les moyens de leur choix',
      'La libération immédiate des ressortissants mexicains concernés',
      'Le versement d’une indemnité forfaitaire au Mexique',
    ],
    answer: 1,
    explanation:
      'La Cour rejette la demande d’annulation et juge que la réparation adéquate consiste à permettre, par les moyens de leur choix, le réexamen et la revision des verdicts et des peines par les tribunaux américains.',
    documentId: 'vccr-1963',
    article: 'Article 36',
  },
  {
    id: 'q-dipl-residual',
    matter: 'Relations diplomatiques et consulaires',
    difficulty: 'Avancé',
    prompt: 'Un diplomate a quitté définitivement son poste. Que reste-t-il de son immunité ?',
    choices: [
      'Elle subsiste à vie pour tous ses actes, publics et privés',
      'Elle disparaît entièrement, y compris pour ses actes officiels',
      'Elle subsiste pour les seuls actes accomplis dans l’exercice de ses fonctions',
      'Elle est prolongée de dix ans pour ses actes privés',
    ],
    answer: 2,
    explanation:
      'L’article 39(2) met fin aux privilèges et immunités au départ de l’agent ou à l’expiration d’un délai raisonnable, mais l’immunité subsiste pour les actes accomplis dans l’exercice des fonctions de membre de la mission.',
    documentId: 'vcdr-1961',
    article: 'Article 39(2)',
  },
  // =========================================================================
  // 10. DROIT DES RÉFUGIÉS (9 questions)
  // =========================================================================
  {
    id: 'q-ref-definition',
    matter: 'Droit des réfugiés',
    difficulty: 'Débutant',
    prompt: 'Lequel de ces motifs de persécution figure dans la définition du réfugié de la Convention de 1951 ?',
    choices: [
      'La pauvreté',
      'L’appartenance à un certain groupe social',
      'La catastrophe naturelle',
      'La recherche d’un meilleur emploi',
    ],
    answer: 1,
    explanation:
      'L’article 1A(2) énumère cinq motifs : race, religion, nationalité, appartenance à un certain groupe social et opinions politiques.',
    documentId: 'refugee-convention-1951',
    article: 'Article 1A(2)',
  },
  {
    id: 'q-ref-non-refoulement',
    matter: 'Droit des réfugiés',
    difficulty: 'Débutant',
    prompt: 'Qu’interdit l’article 33(1) de la Convention de 1951 ?',
    choices: [
      'De refuser la nationalité à un réfugié',
      'De contrôler l’identité d’un réfugié aux frontières',
      'De transférer un réfugié vers tout autre État, quel qu’il soit',
      'De renvoyer un réfugié vers un territoire où sa vie ou sa liberté serait menacée pour un motif conventionnel',
    ],
    answer: 3,
    explanation:
      'L’article 33(1) prohibe l’expulsion ou le refoulement, de quelque manière que ce soit, vers les territoires où la vie ou la liberté du réfugié serait menacée pour l’un des cinq motifs. Il n’interdit pas tout éloignement vers un État sûr.',
    documentId: 'refugee-convention-1951',
    article: 'Article 33(1)',
  },
  {
    id: 'q-ref-protocol',
    matter: 'Droit des réfugiés',
    difficulty: 'Débutant',
    prompt: 'Quel est l’apport principal du Protocole de 1967 ?',
    choices: [
      'Il supprime la limite aux événements survenus avant le 1er janvier 1951',
      'Il crée le Haut-Commissariat pour les réfugiés',
      'Il remplace la définition du réfugié par une liste de pays',
      'Il oblige les États à se répartir les réfugiés par quotas',
    ],
    answer: 0,
    explanation:
      'L’article I(2) du Protocole omet la date limite du 1er janvier 1951 inscrite dans la définition de la Convention. Le HCR, lui, a été créé par l’Assemblée générale et fonctionne depuis 1951.',
    documentId: 'refugee-protocol-1967',
    article: 'Article I(2)',
  },
  {
    id: 'q-ref-irregular-entry',
    matter: 'Droit des réfugiés',
    difficulty: 'Intermédiaire',
    prompt: 'Dans quel cas l’article 31(1) interdit-il de sanctionner pénalement l’entrée irrégulière d’un réfugié ?',
    choices: [
      'Dans tous les cas, sans aucune condition',
      'Seulement s’il détient un visa en cours de validité',
      'S’il arrive directement du territoire où il était menacé, se présente sans délai aux autorités et expose des raisons valables',
      'Seulement si le HCR a déjà reconnu sa qualité de réfugié',
    ],
    answer: 2,
    explanation:
      'L’immunité pénale de l’article 31(1) suppose une arrivée directe du territoire où la vie ou la liberté était menacée, une présentation sans délai aux autorités et des raisons reconnues valables.',
    documentId: 'refugee-convention-1951',
    article: 'Article 31(1)',
  },
  {
    id: 'q-ref-exclusion',
    matter: 'Droit des réfugiés',
    difficulty: 'Intermédiaire',
    prompt: 'Quelle personne est exclue de la protection de la Convention par l’article 1F ?',
    choices: [
      'Celle qui est entrée irrégulièrement sur le territoire',
      'Celle dont on a des raisons sérieuses de penser qu’elle a commis un crime de guerre',
      'Celle qui a transité par un autre État avant sa demande',
      'Celle qui ne possède aucun document d’identité',
    ],
    answer: 1,
    explanation:
      'L’article 1F vise les crimes contre la paix, crimes de guerre et crimes contre l’humanité, les crimes graves de droit commun commis hors du pays d’accueil avant l’admission et les agissements contraires aux buts et principes des Nations unies.',
    documentId: 'refugee-convention-1951',
    article: 'Article 1F',
  },
  {
    id: 'q-ref-protocol-autonomy',
    matter: 'Droit des réfugiés',
    difficulty: 'Intermédiaire',
    prompt: 'Un État peut-il être lié par le Protocole de 1967 sans être partie à la Convention de 1951 ?',
    choices: [
      'Oui : il s’engage alors à appliquer les articles 2 à 34 de la Convention',
      'Non : la ratification préalable de la Convention est obligatoire',
      'Oui, mais seulement pour les réfugiés européens',
      'Oui, mais le Protocole n’a alors qu’une valeur déclaratoire',
    ],
    answer: 0,
    explanation:
      'Le Protocole est un instrument autonome : son article I(1) oblige les États parties à appliquer les articles 2 à 34 de la Convention. Les États-Unis, par exemple, ne sont parties qu’au Protocole.',
    documentId: 'refugee-protocol-1967',
    article: 'Article I(1)',
  },
  {
    id: 'q-ref-exception',
    matter: 'Droit des réfugiés',
    difficulty: 'Avancé',
    prompt: 'Quelle exception au non-refoulement l’article 33(2) de la Convention de 1951 prévoit-il ?',
    choices: [
      'Le réfugié ayant déposé sa demande hors délai',
      'Le réfugié originaire d’un pays allié de l’État d’accueil',
      'L’afflux massif de réfugiés constaté par décret',
      'Le réfugié représentant, pour des raisons sérieuses, un danger pour la sécurité du pays, ou une menace pour la communauté après condamnation définitive pour un crime particulièrement grave',
    ],
    answer: 3,
    explanation:
      'L’article 33(2) est d’interprétation stricte. Il ne joue pas pour l’interdiction de renvoi vers la torture, absolue selon l’article 3 de la Convention de 1984 et la jurisprudence de la CEDH.',
    documentId: 'refugee-convention-1951',
    article: 'Article 33(2)',
  },
  {
    id: 'q-ref-reservations',
    matter: 'Droit des réfugiés',
    difficulty: 'Avancé',
    prompt: 'Quelles dispositions de la Convention de 1951 ne peuvent faire l’objet d’aucune réserve ?',
    choices: [
      'Tous les articles, la Convention interdisant toute réserve',
      'Les seuls articles 17 à 24 relatifs à l’emploi et au bien-être',
      'Les articles 1, 3, 4, 16(1), 33 et 36 à 46',
      'Aucun, la Convention autorisant toutes les réserves',
    ],
    answer: 2,
    explanation:
      'L’article 42(1) protège notamment la définition du réfugié, la non-discrimination, la liberté de religion, l’accès aux tribunaux et le non-refoulement.',
    documentId: 'refugee-convention-1951',
    article: 'Article 42(1)',
  },
  {
    id: 'q-ref-declaratory',
    matter: 'Droit des réfugiés',
    difficulty: 'Avancé',
    prompt: 'Pourquoi dit-on que la reconnaissance du statut de réfugié est déclaratoire ?',
    choices: [
      'Parce que la décision de l’État crée la qualité de réfugié',
      'Parce qu’une personne est réfugiée dès qu’elle remplit les critères de l’article 1, avant toute décision officielle',
      'Parce que le demandeur n’a qu’à se déclarer réfugié pour l’être',
      'Parce que la qualité de réfugié résulte d’une déclaration du Conseil de sécurité',
    ],
    answer: 1,
    explanation:
      'La qualité de réfugié découle des critères de l’article 1A(2) ; la décision la constate sans la créer (Guide des procédures du HCR, § 28). D’où la protection contre le refoulement pendant l’examen de la demande.',
    documentId: 'refugee-convention-1951',
    article: 'Articles 1A(2) et 33',
  },
  // =========================================================================
  // 11. DÉSARMEMENT ET MAÎTRISE DES ARMEMENTS (9 questions)
  // =========================================================================
  {
    id: 'q-des-npt-pillars',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Débutant',
    prompt: 'Quels sont les trois piliers du Traité sur la non-prolifération des armes nucléaires ?',
    choices: [
      'Non-prolifération, désarmement et usages pacifiques de l’énergie nucléaire',
      'Interdiction totale, destruction des stocks et indemnisation des victimes',
      'Dissuasion, défense antimissile et contrôle des exportations',
      'Désarmement chimique, biologique et nucléaire',
    ],
    answer: 0,
    explanation:
      'Le TNP associe la non-prolifération (art. I à III), le droit aux usages pacifiques (art. IV) et l’engagement de négocier de bonne foi le désarmement (art. VI).',
    documentId: 'npt-1968',
    article: 'Articles I à VI',
  },
  {
    id: 'q-des-cwc-opcw',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Débutant',
    prompt: 'Quelle organisation veille à l’application de la Convention sur les armes chimiques de 1993 ?',
    choices: [
      'L’Agence internationale de l’énergie atomique (AIEA)',
      'L’Organisation mondiale de la santé (OMS)',
      'La Cour pénale internationale (CPI)',
      'L’Organisation pour l’interdiction des armes chimiques (OIAC)',
    ],
    answer: 3,
    explanation:
      'L’article VIII crée l’OIAC, établie à La Haye, chargée des déclarations, des inspections et de la vérification de la destruction des stocks.',
    documentId: 'cwc-1993',
    article: 'Article VIII',
  },
  {
    id: 'q-des-ottawa-scope',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Débutant',
    prompt: 'Quelles armes la Convention d’Ottawa de 1997 interdit-elle ?',
    choices: [
      'Toutes les mines, y compris antivéhicules et marines',
      'Les mines antipersonnel',
      'Les armes à sous-munitions',
      'Les drones armés',
    ],
    answer: 1,
    explanation:
      'La Convention vise les mines conçues pour exploser du fait de la présence, de la proximité ou du contact d’une personne (art. 2). Les armes à sous-munitions relèvent de la Convention de 2008.',
    documentId: 'ottawa-1997',
    article: 'Articles 1 et 2',
  },
  {
    id: 'q-des-bwc-verification',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Intermédiaire',
    prompt:
      'Quelle faiblesse distingue la Convention sur les armes biologiques de 1972 de celle sur les armes chimiques ?',
    choices: [
      'Elle n’interdit que l’emploi des armes et non leur fabrication',
      'Elle n’est jamais entrée en vigueur',
      'Elle ne prévoit ni organisation dédiée ni régime d’inspection obligatoire',
      'Elle ne s’applique qu’en temps de guerre',
    ],
    answer: 2,
    explanation:
      'La Convention de 1972 mise sur les consultations (art. V) et la plainte au Conseil de sécurité (art. VI). Celle de 1993 institue l’OIAC et des inspections sur place.',
    documentId: 'bwc-1972',
    article: 'Articles V et VI',
  },
  {
    id: 'q-des-npt-withdrawal',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Intermédiaire',
    prompt: 'Comment un État peut-il se retirer du TNP ?',
    choices: [
      'En notifiant son retrait trois mois à l’avance aux Parties et au Conseil de sécurité, avec l’exposé des événements extraordinaires invoqués',
      'Par simple déclaration publique, avec effet immédiat',
      'Avec l’accord unanime des cinq États dotés',
      'En aucun cas, le Traité ne contenant pas de clause de retrait',
    ],
    answer: 0,
    explanation:
      'L’article X(1) exige un préavis de trois mois et un exposé des événements extraordinaires, en rapport avec l’objet du Traité, qui compromettent les intérêts suprêmes du pays.',
    documentId: 'npt-1968',
    article: 'Article X(1)',
  },
  {
    id: 'q-des-att-prohibition',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Intermédiaire',
    prompt: 'Dans quel cas l’article 6(3) du Traité sur le commerce des armes interdit-il d’autoriser un transfert ?',
    choices: [
      'Lorsque l’État acheteur n’est pas partie au Traité',
      'Lorsque la valeur du contrat dépasse un plafond fixé par l’ONU',
      'Lorsque l’acheteur est engagé dans un conflit armé, quel qu’il soit',
      'Lorsque l’État sait, au moment de l’autorisation, que les armes serviraient à commettre un génocide, des crimes contre l’humanité ou certains crimes de guerre',
    ],
    answer: 3,
    explanation:
      'L’article 6 pose des interdictions absolues. Si elles ne s’appliquent pas, l’article 7 impose encore d’évaluer les risques et de refuser l’exportation en cas de risque prépondérant.',
    documentId: 'att-2013',
    article: 'Article 6(3)',
  },
  {
    id: 'q-des-nuclear-opinion',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Avancé',
    prompt: 'Qu’a conclu la CIJ à l’unanimité, dans son avis du 8 juillet 1996, au sujet du désarmement nucléaire ?',
    choices: [
      'La possession d’armes nucléaires est interdite par la coutume',
      'Il existe une obligation de poursuivre de bonne foi et de mener à terme des négociations conduisant au désarmement nucléaire',
      'L’emploi d’armes nucléaires est licite dès lors qu’il y a légitime défense',
      'Seuls les États non dotés sont tenus de négocier',
    ],
    answer: 1,
    explanation:
      'Le point 2F du dispositif, adopté à l’unanimité, dégage une double obligation : négocier de bonne foi et mener les négociations à terme. Le point 2E, sur la licéité de l’emploi, n’a été adopté que par la voix prépondérante du Président.',
    documentId: 'npt-1968',
    article: 'Article VI',
  },
  {
    id: 'q-des-ottawa-withdrawal',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Avancé',
    prompt:
      'Un État partie à la Convention d’Ottawa notifie son retrait alors qu’il est engagé dans un conflit armé. Quand ce retrait prend-il effet ?',
    choices: [
      'Immédiatement, en raison de l’état de nécessité',
      'Six mois après la notification, dans tous les cas',
      'Pas avant la fin du conflit armé, même si le délai de six mois a expiré',
      'Un an après la notification, sur décision du Conseil de sécurité',
    ],
    answer: 2,
    explanation:
      'Selon l’article 20(3), le retrait prend effet six mois après réception de l’instrument ; si l’État est alors engagé dans un conflit armé, il ne prend pas effet avant la fin de ce conflit.',
    documentId: 'ottawa-1997',
    article: 'Article 20(3)',
  },
  {
    id: 'q-des-tpnw',
    matter: 'Désarmement et maîtrise des armements',
    difficulty: 'Avancé',
    prompt:
      'Quel est l’effet juridique du Traité sur l’interdiction des armes nucléaires (2017) à l’égard des États dotés qui n’y sont pas parties ?',
    choices: [
      'Il ne crée pas d’obligation à leur charge sans leur consentement',
      'Il leur impose de détruire leurs arsenaux depuis 2021',
      'Il met fin à leurs droits au titre du TNP',
      'Il les soumet d’office aux inspections de l’AIEA',
    ],
    answer: 0,
    explanation:
      'L’effet relatif des traités (art. 34 de la Convention de Vienne de 1969) s’applique : en vigueur depuis le 22 janvier 2021, le Traité ne lie que ses États parties.',
    documentId: 'tpnw-2017',
    article: 'Articles 1 et 15',
  },
  // =========================================================================
  // 12. DROIT INTERNATIONAL DE L’ENVIRONNEMENT (9 questions)
  // =========================================================================
  {
    id: 'q-env-ozone',
    matter: 'Droit international de l’environnement',
    difficulty: 'Débutant',
    prompt: 'Quel problème le Protocole de Montréal de 1987 vise-t-il à résoudre ?',
    choices: [
      'La pollution des fleuves transfrontières',
      'La disparition des espèces migratrices',
      'Le commerce des déchets dangereux',
      'L’appauvrissement de la couche d’ozone',
    ],
    answer: 3,
    explanation:
      'Le Protocole fixe des calendriers de réduction et d’élimination des substances qui appauvrissent la couche d’ozone, comme les CFC et les halons. L’Amendement de Kigali y a ajouté les HFC.',
    documentId: 'montreal-protocol-1987',
    article: 'Articles 2 à 2J',
  },
  {
    id: 'q-env-paris-goal',
    matter: 'Droit international de l’environnement',
    difficulty: 'Débutant',
    prompt: 'Quel objectif de température l’Accord de Paris fixe-t-il ?',
    choices: [
      'Ramener la température mondiale à son niveau préindustriel avant 2050',
      'Contenir le réchauffement nettement en dessous de 2 °C et poursuivre l’action pour le limiter à 1,5 °C',
      'Limiter le réchauffement à 3 °C dans les seuls pays développés',
      'Stabiliser la température au niveau de 2015',
    ],
    answer: 1,
    explanation:
      'L’article 2(1)(a) vise une élévation nettement inférieure à 2 °C par rapport aux niveaux préindustriels et la poursuite de l’action pour la limiter à 1,5 °C.',
    documentId: 'paris-agreement-2015',
    article: 'Article 2(1)(a)',
  },
  {
    id: 'q-env-cbd-goals',
    matter: 'Droit international de l’environnement',
    difficulty: 'Débutant',
    prompt: 'Lequel de ces objectifs est inscrit à l’article 1 de la Convention sur la diversité biologique ?',
    choices: [
      'Le partage juste et équitable des avantages tirés des ressources génétiques',
      'L’interdiction de toute exploitation des forêts',
      'La création d’un tribunal mondial de l’environnement',
      'La fixation de quotas d’émission de CO₂',
    ],
    answer: 0,
    explanation:
      'L’article 1 énonce trois objectifs : la conservation de la diversité biologique, l’utilisation durable de ses éléments et le partage juste et équitable des avantages.',
    documentId: 'cbd-1992',
    article: 'Article 1',
  },
  {
    id: 'q-env-cbdr',
    matter: 'Droit international de l’environnement',
    difficulty: 'Intermédiaire',
    prompt: 'Que signifie le principe des responsabilités communes mais différenciées dans la CCNUCC ?',
    choices: [
      'Seuls les pays développés ont des obligations climatiques',
      'Toutes les Parties ont exactement les mêmes obligations chiffrées',
      'Toutes les Parties doivent protéger le climat, les pays développés étant à l’avant-garde de la lutte',
      'Chaque Partie choisit librement d’appliquer ou non la Convention',
    ],
    answer: 2,
    explanation:
      'L’article 3(1) fonde l’action climatique sur l’équité, les responsabilités communes mais différenciées et les capacités respectives ; il appartient aux pays développés d’être à l’avant-garde.',
    documentId: 'unfccc-1992',
    article: 'Article 3(1)',
  },
  {
    id: 'q-env-kyoto-paris',
    matter: 'Droit international de l’environnement',
    difficulty: 'Intermédiaire',
    prompt: 'Quelle différence oppose le Protocole de Kyoto à l’Accord de Paris ?',
    choices: [
      'Kyoto est une déclaration politique, Paris le premier traité climatique',
      'Kyoto s’applique à tous les États, Paris aux seuls pays développés',
      'Kyoto porte sur l’ozone, Paris sur le climat',
      'Kyoto impose des objectifs chiffrés aux seules Parties de l’annexe I, Paris demande à toutes les Parties des contributions qu’elles déterminent elles-mêmes',
    ],
    answer: 3,
    explanation:
      'Kyoto fixe des engagements chiffrés pour les pays développés (art. 3 et annexe B). L’Accord de Paris repose sur des contributions nationales présentées par toutes les Parties (art. 3 et 4).',
    documentId: 'kyoto-1997',
    article: 'Article 3',
  },
  {
    id: 'q-env-ndc',
    matter: 'Droit international de l’environnement',
    difficulty: 'Intermédiaire',
    prompt: 'Quelle obligation l’article 4(2) de l’Accord de Paris impose-t-il à chaque Partie ?',
    choices: [
      'Établir, communiquer et actualiser des contributions nationales successives et prendre des mesures internes pour les réaliser',
      'Atteindre un pourcentage de réduction fixé par la COP',
      'Verser une contribution financière proportionnelle à ses émissions',
      'Soumettre sa politique énergétique à l’approbation des autres Parties',
    ],
    answer: 0,
    explanation:
      'L’article 4(2) porte sur l’établissement et l’actualisation des contributions et sur l’adoption de mesures internes. Selon l’avis de la CIJ de 2025, leur contenu n’est pas laissé à l’entière discrétion des États.',
    documentId: 'paris-agreement-2015',
    article: 'Article 4(2)',
  },
  {
    id: 'q-env-pulp-mills',
    matter: 'Droit international de l’environnement',
    difficulty: 'Avancé',
    prompt: 'Qu’a jugé la CIJ dans l’affaire des Usines de pâte à papier (Argentine c. Uruguay, 2010) ?',
    choices: [
      'L’Uruguay a violé ses obligations de fond et doit démanteler l’usine',
      'L’Uruguay a violé ses obligations procédurales, mais pas ses obligations de fond',
      'L’étude d’impact n’est jamais exigée en droit international général',
      'L’affaire échappe au droit, faute de traité applicable',
    ],
    answer: 1,
    explanation:
      'La Cour constate un manquement aux obligations d’information et de négociation, sans violation de fond établie. Elle ajoute que le droit international général peut imposer une évaluation d’impact en cas de risque transfrontière important.',
    documentId: 'cbd-1992',
    article: 'Articles 3 et 14',
  },
  {
    id: 'q-env-montreal-adjustments',
    matter: 'Droit international de l’environnement',
    difficulty: 'Avancé',
    prompt:
      'Quelle particularité présentent les « ajustements » du Protocole de Montréal par rapport aux amendements ?',
    choices: [
      'Ils ne lient que les Parties qui les ont ratifiés',
      'Ils sont décidés par le Conseil de sécurité',
      'Adoptés au besoin à la majorité qualifiée, ils lient toutes les Parties sans ratification',
      'Ils n’ont qu’une valeur de recommandation',
    ],
    answer: 2,
    explanation:
      'L’article 2(9) permet, faute de consensus, d’ajuster à la majorité des deux tiers les calendriers des substances déjà réglementées ; la décision lie toutes les Parties. Un amendement, comme celui de Kigali, doit être ratifié.',
    documentId: 'montreal-protocol-1987',
    article: 'Article 2(9)',
  },
  {
    id: 'q-env-climate-opinion',
    matter: 'Droit international de l’environnement',
    difficulty: 'Avancé',
    prompt: 'Que retient l’avis consultatif de la CIJ du 23 juillet 2025 sur le changement climatique ?',
    choices: [
      'Seul l’Accord de Paris contient des obligations, à titre exclusif',
      'Les obligations climatiques sont politiques et sans effet juridique',
      'La Cour fixe elle-même le budget carbone de chaque État',
      'Les obligations climatiques découlent des traités et aussi du droit coutumier, et leur violation peut engager la responsabilité de l’État',
    ],
    answer: 3,
    explanation:
      'La Cour s’appuie sur les traités climatiques, d’autres conventions et le devoir coutumier de prévenir les dommages significatifs à l’environnement. Elle écarte l’idée que les traités climatiques excluraient les autres règles.',
    documentId: 'unfccc-1992',
    article: 'Articles 2 à 4',
  },
  // =========================================================================
  // 13. ESPACES INTERNATIONAUX (9 questions)
  // =========================================================================
  {
    id: 'q-esp-non-appropriation',
    matter: 'Espaces internationaux',
    difficulty: 'Débutant',
    prompt: 'Un État peut-il revendiquer la souveraineté sur une partie de la Lune ?',
    choices: [
      'Oui, s’il y a planté son drapeau en premier',
      'Oui, avec l’autorisation de l’Assemblée générale',
      'Non : le Traité de 1967 interdit toute appropriation nationale',
      'Oui, à condition d’y installer une base permanente',
    ],
    answer: 2,
    explanation:
      'L’article II exclut l’appropriation nationale de l’espace, de la Lune et des autres corps célestes par proclamation de souveraineté, utilisation, occupation ou tout autre moyen.',
    documentId: 'outer-space-treaty-1967',
    article: 'Article II',
  },
  {
    id: 'q-esp-antarctic-peace',
    matter: 'Espaces internationaux',
    difficulty: 'Débutant',
    prompt: 'À quelles fins l’Antarctique peut-il être utilisé selon l’article I du Traité de 1959 ?',
    choices: [
      'À des fins pacifiques seulement',
      'À des fins militaires défensives',
      'À des fins pacifiques et pour des essais d’armes',
      'Aux fins décidées par chaque État sur sa zone',
    ],
    answer: 0,
    explanation:
      'L’article I réserve l’Antarctique aux activités pacifiques et interdit les bases, manœuvres et essais d’armes. Le personnel ou matériel militaire reste admis pour la recherche scientifique ou toute autre fin pacifique.',
    documentId: 'antarctic-treaty-1959',
    article: 'Article I',
  },
  {
    id: 'q-esp-antarctic-science',
    matter: 'Espaces internationaux',
    difficulty: 'Débutant',
    prompt: 'Quel principe le Traité sur l’Antarctique consacre-t-il à son article II ?',
    choices: [
      'La liberté d’exploitation minière',
      'La liberté de la recherche scientifique',
      'Le partage du continent entre États riverains',
      'La gestion du continent par l’ONU',
    ],
    answer: 1,
    explanation:
      'L’article II maintient la liberté de la recherche scientifique et la coopération à cette fin ; l’article III organise l’échange des informations, du personnel et des résultats.',
    documentId: 'antarctic-treaty-1959',
    article: 'Articles II et III',
  },
  {
    id: 'q-esp-antarctic-claims',
    matter: 'Espaces internationaux',
    difficulty: 'Intermédiaire',
    prompt: 'Quel est l’effet de l’article IV du Traité sur l’Antarctique sur les revendications territoriales ?',
    choices: [
      'Il annule toutes les revendications antérieures',
      'Il reconnaît définitivement les revendications de sept États',
      'Il transfère la souveraineté aux Nations unies',
      'Il préserve les positions existantes et interdit toute revendication nouvelle pendant la durée du Traité',
    ],
    answer: 3,
    explanation:
      'L’article IV gèle le différend : aucune renonciation, aucune reconnaissance, et aucun acte accompli pendant la durée du Traité ne peut fonder ou étayer une revendication.',
    documentId: 'antarctic-treaty-1959',
    article: 'Article IV',
  },
  {
    id: 'q-esp-private',
    matter: 'Espaces internationaux',
    difficulty: 'Intermédiaire',
    prompt:
      'Une entreprise privée lance un satellite. Qui assume la responsabilité internationale de la conformité de cette activité au Traité de 1967 ?',
    choices: [
      'L’État dont relève cette activité nationale, qui doit l’autoriser et la surveiller en continu',
      'L’entreprise seule, l’État n’étant pas concerné',
      'Le Comité des utilisations pacifiques de l’espace',
      'Personne, le Traité ne visant que les activités publiques',
    ],
    answer: 0,
    explanation:
      'L’article VI rend les États responsables des activités spatiales nationales, même menées par des entités non gouvernementales, qui exigent l’autorisation et la surveillance continue de l’État approprié.',
    documentId: 'outer-space-treaty-1967',
    article: 'Article VI',
  },
  {
    id: 'q-esp-weapons',
    matter: 'Espaces internationaux',
    difficulty: 'Intermédiaire',
    prompt: 'Que prohibe expressément l’article IV du Traité de 1967 en orbite terrestre ?',
    choices: [
      'La mise sur orbite de tout satellite militaire',
      'Le passage dans l’espace de tout missile balistique',
      'La mise sur orbite d’armes nucléaires ou d’autres armes de destruction massive',
      'La présence de personnel militaire à bord d’un engin spatial',
    ],
    answer: 2,
    explanation:
      'L’interdiction vise les armes nucléaires et de destruction massive placées en orbite. Les satellites militaires ne sont pas visés ; la Lune et les autres corps célestes sont, eux, réservés à des fins exclusivement pacifiques.',
    documentId: 'outer-space-treaty-1967',
    article: 'Article IV',
  },
  {
    id: 'q-esp-registry',
    matter: 'Espaces internationaux',
    difficulty: 'Avancé',
    prompt:
      'Un satellite immatriculé par un État A dérive dans l’espace puis retombe chez un État B. Qui en est propriétaire et qui exerce la juridiction ?',
    choices: [
      'L’objet devient la propriété de l’État B dès son retour sur Terre',
      'Le droit de propriété reste inchangé et l’État A conserve juridiction et contrôle sur l’objet',
      'L’objet devient une chose sans maître dès la perte de contrôle',
      'La juridiction passe au Secrétaire général de l’ONU',
    ],
    answer: 1,
    explanation:
      'Selon l’article VIII, l’État d’immatriculation conserve juridiction et contrôle, et la propriété n’est pas affectée par la présence dans l’espace ou le retour sur Terre. L’objet trouvé ailleurs doit être restitué.',
    documentId: 'outer-space-treaty-1967',
    article: 'Article VIII',
  },
  {
    id: 'q-esp-inspection',
    matter: 'Espaces internationaux',
    difficulty: 'Avancé',
    prompt: 'Qui peut inspecter les stations en Antarctique au titre de l’article VII du Traité de 1959 ?',
    choices: [
      'Les seuls inspecteurs de l’AIEA, sur mandat de l’ONU',
      'L’État qui revendique la zone où se trouve la station',
      'Tout État tiers, après accord de la station visitée',
      'Les observateurs désignés par les Parties consultatives, avec accès en tout temps à toutes les régions',
    ],
    answer: 3,
    explanation:
      'L’article VII permet aux Parties habilitées à participer aux réunions de l’article IX de désigner des observateurs ayant complète liberté d’accès, à tout moment, à toutes les régions, stations et installations.',
    documentId: 'antarctic-treaty-1959',
    article: 'Article VII',
  },
  {
    id: 'q-esp-res-communis',
    matter: 'Espaces internationaux',
    difficulty: 'Avancé',
    prompt: 'Quel point le Traité de 1967 laisse-t-il débattu au sujet des ressources spatiales ?',
    choices: [
      'La licéité de l’appropriation des ressources extraites, distincte de celle du corps céleste lui-même',
      'La possibilité pour un État d’annexer un astéroïde entier',
      'L’application du droit international dans l’espace',
      'La liberté d’accès des États aux corps célestes',
    ],
    answer: 0,
    explanation:
      'L’article II interdit l’appropriation nationale des corps célestes, mais ne mentionne pas expressément les ressources extraites. Certaines lois nationales l’admettent, d’autres États y voient un contournement du Traité.',
    documentId: 'outer-space-treaty-1967',
    article: 'Articles I et II',
  },
]
