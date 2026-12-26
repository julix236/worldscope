import type { LegalMatter } from '../law/legalLibrary'

export type GlossaryMatter = LegalMatter | 'Transversal'

export type GlossaryTerm = {
  id: string
  term: string
  isLatin?: boolean
  matter: GlossaryMatter
  definition: string
  example?: string
  documentId?: string
  article?: string
}

export const glossaryTerms: GlossaryTerm[] = [
  // =========================================================================
  // LOCUTIONS LATINES JURIDIQUES (36 termes)
  // =========================================================================
  {
    id: 'gl-pacta-sunt-servanda',
    term: 'Pacta sunt servanda',
    isLatin: true,
    matter: 'Droit des traités',
    definition:
      '« Les accords doivent être respectés. » Principe cardinal selon lequel tout traité en vigueur lie les parties et doit être exécuté par elles de bonne foi.',
    documentId: 'vclt-1969',
    article: 'Article 26',
  },
  {
    id: 'gl-jus-cogens',
    term: 'Jus cogens',
    isLatin: true,
    matter: 'Droit des traités',
    definition:
      'Norme impérative du droit international général, acceptée et reconnue par la communauté internationale des États dans son ensemble en tant que norme à laquelle aucune dérogation n’est permise.',
    example:
      'Exemples classiquement cités par la CDI : interdiction du génocide, de la torture, de l’esclavage et de l’agression.',
    documentId: 'vclt-1969',
    article: 'Articles 53 et 64',
  },
  {
    id: 'gl-erga-omnes',
    term: 'Erga omnes',
    isLatin: true,
    matter: 'Responsabilité internationale',
    definition:
      '« À l’égard de tous. » Qualification d’une obligation internationale due envers la communauté internationale dans son ensemble, de sorte que tout État a un intérêt juridique à son respect.',
    example: 'CIJ, Barcelona Traction (1970) ; Avis consultatif sur le Mur (2004).',
    documentId: 'arsiwa-2001',
    article: 'Article 48',
  },
  {
    id: 'gl-erga-omnes-partes',
    term: 'Erga omnes partes',
    isLatin: true,
    matter: 'Responsabilité internationale',
    definition:
      'Obligation conventionnelle due par chaque État partie à l’égard de l’ensemble des autres États parties à un traité visant la protection d’un intérêt collectif.',
    example: 'Obligations de la Convention sur le génocide ou de la Convention contre la torture.',
    documentId: 'arsiwa-2001',
    article: 'Article 48(1)(a)',
  },
  {
    id: 'gl-opinio-juris',
    term: 'Opinio juris (sive necessitatis)',
    isLatin: true,
    matter: 'Droit international public',
    definition:
      'Élément psychologique de la coutume internationale : conviction des États qu’une pratique générale est suivie par sentiment d’obligation juridique et non par simple courtoisie ou opportunité.',
    documentId: 'icj-statute',
    article: 'Article 38(1)(b)',
  },
  {
    id: 'gl-rebus-sic-stantibus',
    term: 'Rebus sic stantibus',
    isLatin: true,
    matter: 'Droit des traités',
    definition:
      'Doctrine du changement fondamental de circonstances, strictement encadrée à l’article 62 de la Convention de Vienne de 1969 et exclue pour les traités établissant une frontière.',
    documentId: 'vclt-1969',
    article: 'Article 62',
  },
  {
    id: 'gl-pacta-tertiis',
    term: 'Pacta tertiis nec nocent nec prosunt',
    isLatin: true,
    matter: 'Droit des traités',
    definition:
      'Principe de l’effet relatif des traités : un traité ne crée ni obligations ni droits pour un État tiers sans son consentement.',
    documentId: 'vclt-1969',
    article: 'Article 34',
  },
  {
    id: 'gl-jus-ad-bellum',
    term: 'Jus ad bellum',
    isLatin: true,
    matter: 'Droit international public',
    definition:
      'Ensemble des règles régissant la licéité du recours à la force armée entre États (interdiction de l’article 2(4) de la Charte et exceptions : légitime défense art. 51 et autorisation du Conseil de sécurité art. 42).',
    documentId: 'un-charter',
    article: 'Articles 2(4), 42 et 51',
  },
  {
    id: 'gl-jus-in-bello',
    term: 'Jus in bello',
    isLatin: true,
    matter: 'Droit international humanitaire',
    definition:
      'Droit applicable dans la conduite des hostilités et la protection des victimes de conflits armés (DIH), s’appliquant de manière égale à toutes les parties indépendamment de la licéité du recours initial à la force.',
    documentId: 'geneva-1949',
  },
  {
    id: 'gl-ex-aequo-et-bono',
    term: 'Ex aequo et bono',
    isLatin: true,
    matter: 'Règlement pacifique des différends',
    definition:
      'Pouvoir exceptionnel permettant à la CIJ de statuer en équité, au-delà ou en marge du droit strict, uniquement si les parties en conviennent expressément.',
    documentId: 'icj-statute',
    article: 'Article 38(2)',
  },
  {
    id: 'gl-res-judicata',
    term: 'Res judicata',
    isLatin: true,
    matter: 'Règlement pacifique des différends',
    definition:
      'Autorité de la chose jugée : ce qui a été définitivement tranché par une juridiction lie les parties pour l’affaire considérée et ne peut être remis en cause dans un nouveau procès identique.',
    documentId: 'icj-statute',
    article: 'Articles 59 et 60',
  },
  {
    id: 'gl-non-bis-in-idem',
    term: 'Non bis in idem',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      'Principe selon lequel nul ne peut être jugé ou puni deux fois pour les mêmes faits ou le même comportement criminel (article 20 du Statut de Rome et article 14(7) du PIDCP).',
    documentId: 'rome-statute-1998',
    article: 'Article 20',
  },
  {
    id: 'gl-nullum-crimen',
    term: 'Nullum crimen sine lege',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      'Principe de légalité des délits : une personne n’est pénalement responsable que si son comportement constituait, au moment où il s’est produit, un crime prévu par le droit applicable.',
    documentId: 'rome-statute-1998',
    article: 'Article 22',
  },
  {
    id: 'gl-nulla-poena',
    term: 'Nulla poena sine lege',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      'Principe de légalité des peines : une personne reconnue coupable ne peut être condamnée qu’à une peine prévue par le texte applicable.',
    documentId: 'rome-statute-1998',
    article: 'Article 23',
  },
  {
    id: 'gl-dolus-specialis',
    term: 'Dolus specialis',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      'Intention spécifique aggravée exigée par certaines infractions, notamment l’intention de détruire, en tout ou en partie, un groupe protégé comme tel dans le crime de génocide.',
    documentId: 'genocide-convention-1948',
    article: 'Article II',
  },
  {
    id: 'gl-mens-rea',
    term: 'Mens rea',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      'Élément psychologique ou moral d’une infraction pénale (intention et connaissance requises à l’article 30 du Statut de Rome, sauf disposition contraire).',
    documentId: 'rome-statute-1998',
    article: 'Article 30',
  },
  {
    id: 'gl-actus-reus',
    term: 'Actus reus',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      'Élément matériel d’une infraction pénale : comportement (action ou omission), conséquences et circonstances objectives constitutives du crime.',
    documentId: 'rome-statute-1998',
  },
  {
    id: 'gl-aut-dedere',
    term: 'Aut dedere aut judicare',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      '« Extrader ou juger. » Obligation conventionnelle imposant à un État sur le territoire duquel se trouve un suspect d’infractions graves de le poursuivre devant ses propres tribunaux ou de l’extrader vers un État compétent.',
    documentId: 'geneva-1949',
  },
  {
    id: 'gl-proprio-motu',
    term: 'Proprio motu',
    isLatin: true,
    matter: 'Droit pénal international',
    definition:
      '« De sa propre initiative. » Pouvoir du Procureur de la CPI d’ouvrir une enquête sur la base de renseignements reçus, sous réserve de l’autorisation de la Chambre préliminaire.',
    documentId: 'rome-statute-1998',
    article: 'Articles 13(c) et 15',
  },
  {
    id: 'gl-ultra-vires',
    term: 'Ultra vires',
    isLatin: true,
    matter: 'Responsabilité internationale',
    definition:
      '« Au-delà des pouvoirs. » Acte accompli par un organe en dépassement de sa compétence ou en contravention de ses instructions ; il reste attribuable à l’État s’il agit en sa qualité officielle.',
    documentId: 'arsiwa-2001',
    article: 'Article 7',
  },
  {
    id: 'gl-lex-specialis',
    term: 'Lex specialis derogat legi generali',
    isLatin: true,
    matter: 'Transversal',
    definition:
      'Principe d’interprétation selon lequel la règle spéciale prévaut sur la règle générale dans son domaine précis d’application (ex. articulation entre DIH et droits humains en conduite des hostilités).',
  },
  {
    id: 'gl-lex-posterior',
    term: 'Lex posterior derogat legi priori',
    isLatin: true,
    matter: 'Droit des traités',
    definition:
      'Principe selon lequel, entre mêmes parties et sur une même matière, une règle postérieure l’emporte sur une règle antérieure incompatible (codifié pour les traités successifs à l’article 30 CVDT).',
    documentId: 'vclt-1969',
    article: 'Article 30',
  },
  {
    id: 'gl-bona-fide',
    term: 'Bona fide',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« De bonne foi. » Principe fondamental régissant l’exécution des traités, leur interprétation et la conduite des négociations internationales.',
    documentId: 'un-charter',
    article: 'Article 2(2)',
  },
  {
    id: 'gl-uti-possidetis',
    term: 'Uti possidetis juris',
    isLatin: true,
    matter: 'Droit international public',
    definition:
      'Principe selon lequel les États issus d’une décolonisation ou d’une dissolution conservent les limites administratives ou frontières existant au moment de l’accession à l’indépendance, afin de préserver la stabilité territoriale.',
  },
  {
    id: 'gl-locus-standi',
    term: 'Locus standi',
    isLatin: true,
    matter: 'Règlement pacifique des différends',
    definition:
      'Qualité et intérêt juridiques pour agir devant une juridiction internationale (ex. qualité pour invoquer une obligation erga omnes partes devant la CIJ).',
    documentId: 'icj-statute',
  },
  {
    id: 'gl-ratione-materiae',
    term: 'Ratione materiae',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« En raison de la matière. » Compétence matérielle d’une juridiction ou champ matériel d’un traité (quels litiges ou crimes sont couverts).',
  },
  {
    id: 'gl-ratione-personae',
    term: 'Ratione personae',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« En raison de la personne. » Compétence personnelle d’une juridiction ou portée d’une règle quant aux sujets concernés (États, individus, organes).',
  },
  {
    id: 'gl-ratione-temporis',
    term: 'Ratione temporis',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« En raison du temps. » Limite temporelle de la compétence d’une juridiction ou de l’application d’un traité (ex. non-rétroactivité à l’art. 11 du Statut de Rome ou à l’art. 4 de la CVDT).',
    documentId: 'rome-statute-1998',
    article: 'Article 11',
  },
  {
    id: 'gl-ratione-loci',
    term: 'Ratione loci',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« En raison du lieu. » Compétence territoriale ou champ spatial d’application d’un texte ou d’une juridiction.',
  },
  {
    id: 'gl-prima-facie',
    term: 'Prima facie',
    isLatin: true,
    matter: 'Règlement pacifique des différends',
    definition:
      '« À première vue. » Degré d’examen préliminaire (par exemple, la compétence prima facie exigée par la CIJ avant d’indiquer des mesures conservatoires au titre de l’article 41).',
    documentId: 'icj-statute',
    article: 'Article 41',
  },
  {
    id: 'gl-non-liquet',
    term: 'Non liquet',
    isLatin: true,
    matter: 'Règlement pacifique des différends',
    definition:
      'Situation dans laquelle un juge déclare ne pas pouvoir trancher un point juridique faute de règle claire applicable (débattu notamment lors de l’avis consultatif de la CIJ de 1996 sur les armes nucléaires).',
  },
  {
    id: 'gl-de-lege-lata',
    term: 'De lege lata',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« Selon la loi en vigueur. » Analyse décrivant l’état actuel du droit positif, par opposition à ce que le droit devrait être (de lege ferenda).',
  },
  {
    id: 'gl-de-lege-ferenda',
    term: 'De lege ferenda',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« En vue d’une loi à établir. » Proposition d’évolution souhaitable du droit international, qui ne constitue pas encore une règle obligatoire de droit positif.',
  },
  {
    id: 'gl-ipso-facto',
    term: 'Ipso facto / Ab initio',
    isLatin: true,
    matter: 'Droit de la mer',
    definition:
      '« Par le fait même » / « Dès l’origine. » Formule consacrée pour les droits de l’État côtier sur son plateau continental, qui existent automatiquement sans proclamation ni occupation.',
    documentId: 'unc-los-1982',
    article: 'Article 77(3)',
  },
  {
    id: 'gl-obiter-dictum',
    term: 'Obiter dictum',
    isLatin: true,
    matter: 'Transversal',
    definition:
      'Observation incidente formulée par un juge dans les motifs d’une décision, qui n’est pas strictement nécessaire au dispositif (à distinguer de la ratio decidendi).',
  },
  {
    id: 'gl-inter-partes',
    term: 'Inter partes',
    isLatin: true,
    matter: 'Transversal',
    definition:
      '« Entre les parties. » Caractère d’une règle, d’un accord modificatif ou d’un arrêt qui ne produit d’effets juridiques qu’entre les parties concernées.',
    documentId: 'icj-statute',
    article: 'Article 59',
  },

  // =========================================================================
  // DROIT INTERNATIONAL PUBLIC (12 termes)
  // =========================================================================
  {
    id: 'gl-coutume',
    term: 'Coutume internationale',
    matter: 'Droit international public',
    definition:
      'Preuve d’une pratique générale acceptée comme étant le droit, combinant un élément matériel (pratique constante et uniforme) et un élément psychologique (opinio juris).',
    documentId: 'icj-statute',
    article: 'Article 38(1)(b)',
  },
  {
    id: 'gl-souverainete',
    term: 'Égalité souveraine',
    matter: 'Droit international public',
    definition:
      'Principe selon lequel tous les États jouissent juridiquement des mêmes droits et devoirs fondamentaux, de l’intégrité territoriale et de l’indépendance politique.',
    documentId: 'un-charter',
    article: 'Article 2(1)',
  },
  {
    id: 'gl-non-intervention',
    term: 'Principe de non-intervention',
    matter: 'Droit international public',
    definition:
      'Interdiction coutumière faite à tout État d’intervenir par contrainte dans les affaires relevant de la compétence nationale d’un autre État (système politique, économique, social, politique étrangère).',
    example: 'CIJ, Nicaragua c. États-Unis (1986).',
    documentId: 'un-charter',
    article: 'Article 2(7)',
  },
  {
    id: 'gl-legitime-defense',
    term: 'Légitime défense',
    matter: 'Droit international public',
    definition:
      'Droit naturel, individuel ou collectif, d’un État victime d’une agression armée de recourir à la force de manière nécessaire et proportionnelle, en informant immédiatement le Conseil de sécurité.',
    documentId: 'un-charter',
    article: 'Article 51',
  },
  {
    id: 'gl-chapitre-vii',
    term: 'Chapitre VII de la Charte',
    matter: 'Droit international public',
    definition:
      'Dispositif de sécurité collective permettant au Conseil de sécurité, après constat d’une menace contre la paix, rupture de la paix ou acte d’agression, d’adopter des mesures obligatoires non militaires (art. 41) ou militaires (art. 42).',
    documentId: 'un-charter',
    article: 'Articles 39–42',
  },
  {
    id: 'gl-avis-consultatif',
    term: 'Avis consultatif',
    matter: 'Droit international public',
    definition:
      'Réponse juridique donnée par la CIJ sur toute question juridique à la demande de l’Assemblée générale, du Conseil de sécurité ou d’un organe autorisé ; dépourvu de force de chose jugée mais doté d’une forte autorité doctrinale.',
    documentId: 'icj-statute',
    article: 'Article 65',
  },
  {
    id: 'gl-soft-law',
    term: 'Droit souple (soft law)',
    matter: 'Droit international public',
    definition:
      'Instruments non juridiquement contraignants en eux-mêmes (déclarations, résolutions de l’Assemblée générale, lignes directrices) qui peuvent néanmoins orienter la pratique ou cristalliser une coutume.',
    documentId: 'manila-1982',
  },
  {
    id: 'gl-objecteur-persistant',
    term: 'Objecteur persistant',
    matter: 'Droit international public',
    definition:
      'État qui s’est opposé de manière claire, constante et dès l’origine à la formation d’une règle coutumière (hors jus cogens), de sorte que celle-ci ne lui est pas opposable.',
  },
  {
    id: 'gl-principes-generaux',
    term: 'Principes généraux de droit',
    matter: 'Droit international public',
    definition:
      'Source autonome visée à l’article 38(1)(c) du Statut de la CIJ, tirée des principes communs aux principaux systèmes juridiques internes ou propres à l’ordre juridique international (ex. bonne foi, estoppel).',
    documentId: 'icj-statute',
    article: 'Article 38(1)(c)',
  },
  {
    id: 'gl-estoppel',
    term: 'Estoppel',
    matter: 'Droit international public',
    definition:
      'Règle dérivée de la bonne foi interdisant à un État de se contredire au détriment d’un autre État qui s’est légitimement fié à ses représentations claires et constantes.',
  },
  {
    id: 'gl-sujet-droit-int',
    term: 'Sujet de droit international',
    matter: 'Droit international public',
    definition:
      'Entité dotée de la personnalité juridique internationale, c’est-à-dire capable d’être titulaire de droits et d’obligations internationaux (États à titre originaire ; organisations internationales à titre fonctionnel ; individus dans certains domaines).',
  },
  {
    id: 'gl-droit-veto',
    term: 'Droit de veto',
    matter: 'Droit international public',
    definition:
      'Mécanisme issu de l’article 27(3) de la Charte selon lequel toute décision de fond du Conseil de sécurité requiert un vote affirmatif de neuf membres incluant l’absence de vote négatif des cinq membres permanents.',
    documentId: 'un-charter',
    article: 'Article 27(3)',
  },

  // =========================================================================
  // DROIT DES TRAITÉS (11 termes)
  // =========================================================================
  {
    id: 'gl-ratification',
    term: 'Ratification',
    matter: 'Droit des traités',
    definition:
      'Acte international solennel par lequel un État qui a préalablement signé un traité établit sur le plan international son consentement définitif à être lié par ce traité.',
    documentId: 'vclt-1969',
    article: 'Articles 2(1)(b) et 14',
  },
  {
    id: 'gl-adhesion',
    term: 'Adhésion',
    matter: 'Droit des traités',
    definition:
      'Acte international par lequel un État qui n’a pas signé un traité exprime directement son consentement définitif à devenir partie à ce traité.',
    documentId: 'vclt-1969',
    article: 'Article 15',
  },
  {
    id: 'gl-reserve',
    term: 'Réserve à un traité',
    matter: 'Droit des traités',
    definition:
      'Déclaration unilatérale par laquelle un État vise à exclure ou à modifier l’effet juridique de certaines dispositions d’un traité dans leur application à cet État, sous réserve de compatibilité avec son objet et son but.',
    documentId: 'vclt-1969',
    article: 'Articles 2(1)(d) et 19',
  },
  {
    id: 'gl-declaration-interpretative',
    term: 'Déclaration interprétative',
    matter: 'Droit des traités',
    definition:
      'Déclaration unilatérale par laquelle un État précise le sens qu’il attribue à une disposition d’un traité sans prétendre en exclure ou modifier l’effet juridique (à distinguer d’une réserve déguisée).',
    documentId: 'vclt-1969',
  },
  {
    id: 'gl-depositaire',
    term: 'Dépositaire d’un traité',
    matter: 'Droit des traités',
    definition:
      'État ou autorité internationale (ex. Secrétaire général de l’ONU ou Suisse pour les Conventions de Genève) chargé de la garde du texte original et de la tenue officielle des signatures, ratifications, réserves et retraits.',
    documentId: 'vclt-1969',
    article: 'Articles 76–77',
  },
  {
    id: 'gl-pleins-pouvoirs',
    term: 'Pleins pouvoirs',
    matter: 'Droit des traités',
    definition:
      'Document émanant de l’autorité compétente d’un État désignant une personne pour négocier, authentifier ou exprimer le consentement à un traité ; les chefs d’État, de gouvernement et ministres des Affaires étrangères en sont dispensés.',
    documentId: 'vclt-1969',
    article: 'Article 7',
  },
  {
    id: 'gl-travaux-preparatoires',
    term: 'Travaux préparatoires',
    matter: 'Droit des traités',
    definition:
      'Ensemble des documents de négociation d’un traité, constituant un moyen complémentaire d’interprétation (art. 32 CVDT) pour confirmer le sens issu de l’article 31 ou lever une ambiguïté.',
    documentId: 'vclt-1969',
    article: 'Article 32',
  },
  {
    id: 'gl-denonciation',
    term: 'Dénonciation / Retrait',
    matter: 'Droit des traités',
    definition:
      'Acte formel par lequel un État met fin à sa participation à un traité, conformément aux clauses finales du traité ou, à défaut, aux conditions strictes de l’article 56 de la Convention de Vienne.',
    documentId: 'vclt-1969',
    article: 'Articles 54 et 56',
  },
  {
    id: 'gl-violation-substantielle',
    term: 'Violation substantielle',
    matter: 'Droit des traités',
    definition:
      'Rejet non autorisé du traité ou violation d’une disposition essentielle pour la réalisation de son objet ou de son but, pouvant ouvrir droit à suspension ou extinction (sauf dispositions humanitaires, art. 60(5)).',
    documentId: 'vclt-1969',
    article: 'Article 60',
  },
  {
    id: 'gl-entree-en-vigueur',
    term: 'Entrée en vigueur',
    matter: 'Droit des traités',
    definition:
      'Date à laquelle un traité devient juridiquement contraignant pour les parties ayant exprimé leur consentement, selon les modalités fixées dans ses clauses finales.',
    documentId: 'vclt-1969',
    article: 'Article 24',
  },
  {
    id: 'gl-amendement',
    term: 'Amendement d’un traité',
    matter: 'Droit des traités',
    definition:
      'Modification formelle d’un traité ouverte en principe à l’ensemble des États parties, ne liant toutefois que les parties qui acceptent l’accord portant amendement.',
    documentId: 'vclt-1969',
    article: 'Articles 39–40',
  },

  // =========================================================================
  // DROIT INTERNATIONAL HUMANITAIRE (12 termes)
  // =========================================================================
  {
    id: 'gl-cai',
    term: 'Conflit armé international (CAI)',
    matter: 'Droit international humanitaire',
    definition:
      'Recours à la force armée entre deux ou plusieurs États ou situation d’occupation totale ou partielle, déclenchant l’application des quatre Conventions de Genève de 1949 et, pour ses parties, du Protocole additionnel I.',
    documentId: 'geneva-1949',
    article: 'Article 2 commun',
  },
  {
    id: 'gl-cani',
    term: 'Conflit armé non international (CANI)',
    matter: 'Droit international humanitaire',
    definition:
      'Affrontement armé prolongé d’une certaine intensité sur le territoire d’un État entre forces gouvernementales et groupes armés organisés (ou entre tels groupes), régi par l’article 3 commun et, si son seuil est atteint, par le Protocole II.',
    documentId: 'geneva-1949',
    article: 'Article 3 commun',
  },
  {
    id: 'gl-distinction',
    term: 'Principe de distinction',
    matter: 'Droit international humanitaire',
    definition:
      'Obligation permanente de distinguer entre population civile et combattants, ainsi qu’entre biens de caractère civil et objectifs militaires, et de ne diriger les attaques que contre des objectifs militaires.',
    documentId: 'ap-i-1977',
    article: 'Article 48',
  },
  {
    id: 'gl-proportionnalite-dih',
    term: 'Principe de proportionnalité (DIH)',
    matter: 'Droit international humanitaire',
    definition:
      'Interdiction de lancer une attaque dont on peut attendre qu’elle cause incidemment des pertes civiles ou dommages aux biens civils excessifs par rapport à l’avantage militaire concret et direct attendu.',
    documentId: 'ap-i-1977',
    article: 'Article 51(5)(b)',
  },
  {
    id: 'gl-precautions',
    term: 'Précautions dans l’attaque',
    matter: 'Droit international humanitaire',
    definition:
      'Obligations concrètes imposées aux planificateurs et décideurs militaires pour vérifier la nature militaire des cibles, choisir des moyens limitant les dommages civils et avertir la population lorsque possible.',
    documentId: 'ap-i-1977',
    article: 'Article 57',
  },
  {
    id: 'gl-objectif-militaire',
    term: 'Objectif militaire',
    matter: 'Droit international humanitaire',
    definition:
      'Bien qui, par sa nature, son emplacement, sa destination ou son utilisation, apporte une contribution effective à l’action militaire et dont la destruction, capture ou neutralisation offre un avantage militaire précis.',
    documentId: 'ap-i-1977',
    article: 'Article 52(2)',
  },
  {
    id: 'gl-prisonnier-guerre',
    term: 'Prisonnier de guerre (PG)',
    matter: 'Droit international humanitaire',
    definition:
      'Statut juridique propre aux conflits armés internationaux protégeant les combattants réguliers et catégories assimilées tombés au pouvoir de l’ennemi (privilège du combattant et régime détaillé de la IIIe Convention de Genève).',
    documentId: 'geneva-1949',
    article: 'Convention III, articles 4 et 13',
  },
  {
    id: 'gl-hors-combat',
    term: 'Personne hors de combat',
    matter: 'Droit international humanitaire',
    definition:
      'Personne au pouvoir d’une partie adverse, qui exprime clairement son intention de se rendre ou qui est hors d’état de se défendre en raison de blessures ou maladie, et qui ne doit en aucun cas faire l’objet d’une attaque.',
    documentId: 'ap-i-1977',
    article: 'Article 41',
  },
  {
    id: 'gl-occupation-militaire',
    term: 'Occupation militaire',
    matter: 'Droit international humanitaire',
    definition:
      'Situation factuelle où un territoire est placé sous l’autorité effective d’une armée étrangère hostile sans consentement du souverain, déclenchant le régime protecteur de la IVe Convention de Genève.',
    documentId: 'geneva-1949',
    article: 'Article 2 commun et Conv. IV',
  },
  {
    id: 'gl-maux-superflus',
    term: 'Maux superflus',
    matter: 'Droit international humanitaire',
    definition:
      'Souffrances inutiles dépassant ce qui est nécessaire pour mettre un combattant hors de combat ; l’emploi d’armes de nature à en causer est interdit.',
    documentId: 'ap-i-1977',
    article: 'Article 35(2)',
  },
  {
    id: 'gl-clause-martens',
    term: 'Clause de Martens',
    matter: 'Droit international humanitaire',
    definition:
      'Clause résiduelle rappelant que, dans les cas non prévus par les traités de DIH, les personnes civiles et les combattants restent sous la sauvegarde des principes du droit des gens, des lois de l’humanité et de la conscience publique.',
    documentId: 'ap-i-1977',
    article: 'Article 1(2)',
  },
  {
    id: 'gl-perfidie',
    term: 'Perfidie',
    matter: 'Droit international humanitaire',
    definition:
      'Fait d’abuser de la bonne foi d’un adversaire en lui faisant croire qu’il a droit ou obligation d’accorder une protection du DIH (ex. simuler la reddition ou le statut de civil) afin de tuer, blesser ou capturer ; strictement interdite.',
    documentId: 'ap-i-1977',
    article: 'Article 37',
  },

  // =========================================================================
  // DROIT INTERNATIONAL DES DROITS DE L’HOMME (10 termes)
  // =========================================================================
  {
    id: 'gl-droits-inderogeables',
    term: 'Droits indérogeables (noyau dur)',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Droits fondamentaux auxquels aucune dérogation n’est admise même en cas de danger public exceptionnel menaçant l’existence de la nation (ex. droit à la vie, interdiction de la torture et de l’esclavage).',
    documentId: 'iccpr-1966',
    article: 'Article 4(2)',
  },
  {
    id: 'gl-realisation-progressive',
    term: 'Réalisation progressive',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Obligation faite aux États parties au PIDESC d’agir de façon continue et délibérée, au maximum de leurs ressources disponibles, pour assurer progressivement le plein exercice des droits économiques, sociaux et culturels.',
    documentId: 'icescr-1966',
    article: 'Article 2(1)',
  },
  {
    id: 'gl-non-refoulement',
    term: 'Principe de non-refoulement',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Interdiction d’expulser, refouler ou extrader une personne vers un État où il existe des motifs sérieux de croire qu’elle encourt un risque réel de torture, de traitements inhumains ou de persécution.',
    documentId: 'iccpr-1966',
    article: 'Article 7',
  },
  {
    id: 'gl-epuisement-recours',
    term: 'Épuisement des recours internes',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Condition de recevabilité exigeant que le requérant saisisse d’abord les juridictions nationales disponibles et effectives avant de porter une plainte devant un organe international (Comité des droits de l’homme, CEDH) ou d’activer la protection diplomatique.',
    documentId: 'iccpr-1966',
  },
  {
    id: 'gl-habeas-corpus',
    term: 'Habeas corpus',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Droit pour toute personne privée de liberté d’introduire un recours devant un tribunal afin que celui-ci statue sans délai sur la légalité de sa détention et ordonne sa libération si elle est illégale.',
    documentId: 'iccpr-1966',
    article: 'Article 9(4)',
  },
  {
    id: 'gl-juridiction-extraterritoriale',
    term: 'Juridiction extraterritoriale',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Application exceptionnelle des obligations de droits de l’homme d’un État hors de son territoire lorsqu’il exerce un contrôle effectif sur une zone ou une autorité et un contrôle sur des personnes.',
    example: 'CEDH, Al-Skeini c. Royaume-Uni (2011) ; Hirsi Jamaa c. Italie (2012).',
    documentId: 'iccpr-1966',
    article: 'Article 2(1)',
  },
  {
    id: 'gl-triple-test',
    term: 'Triple test des restrictions',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Grille de contrôle vérifiant qu’une ingérence dans un droit susceptible de limitation (ex. liberté d’expression) est prévue par la loi, poursuit un but légitime énuméré et est nécessaire et proportionnée.',
    documentId: 'iccpr-1966',
    article: 'Article 19(3)',
  },
  {
    id: 'gl-comite-dh',
    term: 'Comité des droits de l’homme',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Organe d’experts indépendants institué par le PIDCP pour examiner les rapports des États parties, adopter des observations générales et, pour les États parties au Protocole facultatif, examiner des communications individuelles.',
    documentId: 'iccpr-1966',
    article: 'Article 28',
  },
  {
    id: 'gl-obligations-positives',
    term: 'Obligations positives',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Devoir de l’État non seulement de s’abstenir de violer un droit (obligation négative), mais aussi d’adopter des mesures législatives, préventives, protectrices ou d’enquête pour en garantir la jouissance effective.',
    documentId: 'iccpr-1966',
    article: 'Article 2',
  },
  {
    id: 'gl-recours-utile',
    term: 'Recours utile (ou effectif)',
    matter: 'Droit international des droits de l’homme',
    definition:
      'Garantie imposant à tout État partie d’offrir une voie de recours accessible et effective à toute personne alléguant de manière défendable une violation de ses droits conventionnels.',
    documentId: 'iccpr-1966',
    article: 'Article 2(3)',
  },

  // =========================================================================
  // DROIT DE LA MER (11 termes)
  // =========================================================================
  {
    id: 'gl-lignes-base',
    term: 'Lignes de base',
    matter: 'Droit de la mer',
    definition:
      'Lignes (laisse de basse mer ou lignes de base droites lorsque la côte est profondément échancrée) à partir desquelles est mesurée la largeur de la mer territoriale, de la zone contiguë, de la ZEE et du plateau continental.',
    documentId: 'unc-los-1982',
    article: 'Articles 5 et 7',
  },
  {
    id: 'gl-mer-territoriale',
    term: 'Mer territoriale',
    matter: 'Droit de la mer',
    definition:
      'Bande maritime adjacente aux côtes d’une largeur maximale de 12 milles marins sur laquelle l’État côtier exerce sa souveraineté (y compris l’espace aérien et le sous-sol), sous réserve du droit de passage inoffensif.',
    documentId: 'unc-los-1982',
    article: 'Articles 2–3',
  },
  {
    id: 'gl-passage-inoffensif',
    term: 'Passage inoffensif',
    matter: 'Droit de la mer',
    definition:
      'Navigation continue et rapide de navires étrangers dans la mer territoriale qui ne porte pas atteinte à la paix, au bon ordre ou à la sécurité de l’État côtier.',
    documentId: 'unc-los-1982',
    article: 'Articles 17–19',
  },
  {
    id: 'gl-zone-contigue',
    term: 'Zone contiguë',
    matter: 'Droit de la mer',
    definition:
      'Zone pouvant s’étendre jusqu’à 24 milles marins des lignes de base où l’État côtier peut exercer le contrôle nécessaire pour prévenir et réprimer les infractions douanières, fiscales, sanitaires ou d’immigration.',
    documentId: 'unc-los-1982',
    article: 'Article 33',
  },
  {
    id: 'gl-zee',
    term: 'Zone économique exclusive (ZEE)',
    matter: 'Droit de la mer',
    definition:
      'Espace situé au-delà de la mer territoriale jusqu’à 200 milles marins maximum des lignes de base, où l’État côtier dispose de droits souverains sur les ressources naturelles et d’une juridiction fonctionnelle, tout en respectant les libertés de navigation et de survol.',
    documentId: 'unc-los-1982',
    article: 'Articles 55–58',
  },
  {
    id: 'gl-plateau-continental',
    term: 'Plateau continental',
    matter: 'Droit de la mer',
    definition:
      'Fonds marins et leur sous-sol au-delà de la mer territoriale sur toute l’étendue du prolongement naturel du territoire terrestre jusqu’au rebord externe de la marge continentale, ou jusqu’à 200 milles marins au minimum.',
    documentId: 'unc-los-1982',
    article: 'Articles 76–77',
  },
  {
    id: 'gl-haute-mer',
    term: 'Haute mer',
    matter: 'Droit de la mer',
    definition:
      'Toutes les parties de la mer non comprises dans la ZEE, la mer territoriale, les eaux intérieures ou archipélagiques ; régie par le principe de liberté et soustraite à toute souveraineté étatique.',
    documentId: 'unc-los-1982',
    article: 'Articles 86–89',
  },
  {
    id: 'gl-la-zone',
    term: 'La Zone (fonds marins internationaux)',
    matter: 'Droit de la mer',
    definition:
      'Fonds marins et leur sous-sol au-delà des limites de la juridiction nationale, qualifiés avec leurs ressources de patrimoine commun de l’humanité.',
    documentId: 'unc-los-1982',
    article: 'Articles 1 et 136',
  },
  {
    id: 'gl-etat-pavillon',
    term: 'État du pavillon',
    matter: 'Droit de la mer',
    definition:
      'État dont un navire possède la nationalité et bat le pavillon ; il exerce sa juridiction et son contrôle exclusif sur le navire en haute mer, sauf exceptions prévues par les traités.',
    documentId: 'unc-los-1982',
    article: 'Articles 91–94',
  },
  {
    id: 'gl-prompte-mainlevee',
    term: 'Prompte mainlevée',
    matter: 'Droit de la mer',
    definition:
      'Procédure d’urgence permettant à l’État du pavillon d’obtenir, contre dépôt d’une caution raisonnable, la libération rapide d’un navire et de son équipage immobilisés par un État côtier (ex. infraction de pêche en ZEE).',
    documentId: 'unc-los-1982',
    article: 'Articles 73(2) et 292',
  },
  {
    id: 'gl-equidistance',
    term: 'Méthode en trois étapes (délimitation)',
    matter: 'Droit de la mer',
    definition:
      'Démarche jurisprudentielle (CIJ et TIDM) pour délimiter ZEE et plateau continental : 1) tracé d’une ligne d’équidistance provisoire, 2) ajustement selon les circonstances pertinentes, 3) test d’absence de disproportion marquée.',
    documentId: 'unc-los-1982',
    article: 'Articles 74 et 83',
  },

  // =========================================================================
  // DROIT PÉNAL INTERNATIONAL (11 termes)
  // =========================================================================
  {
    id: 'gl-complementarite',
    term: 'Principe de complémentarité',
    matter: 'Droit pénal international',
    definition:
      'Règle de recevabilité selon laquelle la CPI n’intervient qu’en complément des juridictions pénales nationales, lorsqu’un État compétent n’a pas la volonté ou est dans l’incapacité de mener véritablement une enquête ou des poursuites.',
    documentId: 'rome-statute-1998',
    article: 'Article 17',
  },
  {
    id: 'gl-genocide',
    term: 'Crime de génocide',
    matter: 'Droit pénal international',
    definition:
      'L’un des cinq actes énumérés à l’article II de la Convention de 1948 (meurtre, atteinte grave, soumission à des conditions destructrices, entrave aux naissances, transfert forcé d’enfants) commis avec l’intention spécifique de détruire, en tout ou en partie, un groupe national, ethnique, racial ou religieux comme tel.',
    documentId: 'genocide-convention-1948',
    article: 'Article II',
  },
  {
    id: 'gl-crime-humanite',
    term: 'Crime contre l’humanité',
    matter: 'Droit pénal international',
    definition:
      'Acte inhumain grave (meurtre, extermination, réduction en esclavage, déportation, torture, persécution, etc.) commis dans le cadre d’une attaque généralisée ou systématique lancée contre toute population civile et en connaissance de cette attaque.',
    documentId: 'rome-statute-1998',
    article: 'Article 7',
  },
  {
    id: 'gl-crime-guerre',
    term: 'Crime de guerre',
    matter: 'Droit pénal international',
    definition:
      'Violation grave des Conventions de Genève de 1949 ou des lois et coutumes applicables aux conflits armés internationaux ou non internationaux, engageant la responsabilité pénale individuelle de son auteur.',
    documentId: 'rome-statute-1998',
    article: 'Article 8',
  },
  {
    id: 'gl-crime-agression',
    term: 'Crime d’agression',
    matter: 'Droit pénal international',
    definition:
      'Planification, préparation, lancement ou exécution par une personne dirigeante d’un acte d’agression qui, par sa nature, sa gravité et son ampleur, constitue une violation manifeste de la Charte des Nations unies.',
    documentId: 'rome-statute-1998',
    article: 'Article 8 bis',
  },
  {
    id: 'gl-resp-commandement',
    term: 'Responsabilité du supérieur hiérarchique',
    matter: 'Droit pénal international',
    definition:
      'Mode de responsabilité pénale permettant de poursuivre un chef militaire ou supérieur civil qui n’a pas pris les mesures nécessaires et raisonnables pour prévenir ou réprimer des crimes commis par des subordonnés sous son contrôle effectif.',
    documentId: 'rome-statute-1998',
    article: 'Article 28',
  },
  {
    id: 'gl-imprescriptibilite',
    term: 'Imprescriptibilité',
    matter: 'Droit pénal international',
    definition:
      'Règle selon laquelle les crimes relevant de la compétence de la CPI (génocide, crimes contre l’humanité, crimes de guerre, agression) ne s’éteignent jamais par l’écoulement du temps.',
    documentId: 'rome-statute-1998',
    article: 'Article 29',
  },
  {
    id: 'gl-coaction',
    term: 'Coaction (contrôle conjoint du crime)',
    matter: 'Droit pénal international',
    definition:
      'Mode de responsabilité individuelle (art. 25(3)(a) du Statut de Rome) appliqué notamment dans l’affaire Lubanga, impliquant un plan commun et une contribution essentielle permettant de contrôler la réalisation du crime.',
    documentId: 'rome-statute-1998',
    article: 'Article 25(3)(a)',
  },
  {
    id: 'gl-competence-universelle',
    term: 'Compétence universelle',
    matter: 'Droit pénal international',
    definition:
      'Compétence permettant aux tribunaux internes d’un État de poursuivre certains crimes internationaux graves indépendamment du lieu de commission et de la nationalité de l’auteur ou des victimes (selon les conditions du droit interne et international).',
  },
  {
    id: 'gl-qualite-officielle',
    term: 'Défaut de pertinence de la qualité officielle',
    matter: 'Droit pénal international',
    definition:
      'Règle du Statut de Rome (art. 27) selon laquelle les fonctions de chef d’État, de gouvernement ou d’élu n’exonèrent pas de la responsabilité pénale devant la CPI.',
    documentId: 'rome-statute-1998',
    article: 'Article 27',
  },
  {
    id: 'gl-chambre-preliminaire',
    term: 'Chambre préliminaire (CPI)',
    matter: 'Droit pénal international',
    definition:
      'Formation judiciaire de la CPI chargée de contrôler l’ouverture d’enquêtes proprio motu, de délivrer les mandats d’arrêt ou citations à comparaître et de confirmer les charges avant le procès.',
    documentId: 'rome-statute-1998',
    article: 'Articles 15 et 61',
  },

  // =========================================================================
  // RESPONSABILITÉ INTERNATIONALE (11 termes)
  // =========================================================================
  {
    id: 'gl-fait-illicite',
    term: 'Fait internationalement illicite',
    matter: 'Responsabilité internationale',
    definition:
      'Comportement (action ou omission) attribuable à un État en vertu du droit international et constituant une violation d’une obligation internationale de cet État.',
    documentId: 'arsiwa-2001',
    article: 'Article 2',
  },
  {
    id: 'gl-attribution',
    term: 'Attribution à l’État',
    matter: 'Responsabilité internationale',
    definition:
      'Opération juridique consistant à rattacher le comportement d’une personne, d’un organe ou d’un groupe à l’État au regard des règles secondaires du droit international.',
    documentId: 'arsiwa-2001',
    article: 'Articles 4–11',
  },
  {
    id: 'gl-controle-effectif',
    term: 'Contrôle effectif',
    matter: 'Responsabilité internationale',
    definition:
      'Critère exigeant appliqué par la CIJ (Nicaragua 1986, Bosnie c. Serbie 2007) au titre de l’article 8 des Articles de la CDI pour attribuer à un État les actes particuliers d’un groupe non étatique.',
    documentId: 'arsiwa-2001',
    article: 'Article 8',
  },
  {
    id: 'gl-diligence-due',
    term: 'Diligence due (due diligence)',
    matter: 'Responsabilité internationale',
    definition:
      'Obligation de comportement imposant à un État de déployer raisonnablement tous les moyens à sa disposition pour prévenir un dommage ou un fait illicite (ex. prévention du génocide ou prévention des dommages transfrontières).',
    documentId: 'genocide-convention-1948',
    article: 'Article I',
  },
  {
    id: 'gl-restitution',
    term: 'Restitution (restitutio in integrum)',
    matter: 'Responsabilité internationale',
    definition:
      'Première forme de réparation consistant à rétablir la situation qui existait avant que le fait illicite ne soit commis, pour autant que cela ne soit pas matériellement impossible ni disproportionné.',
    documentId: 'arsiwa-2001',
    article: 'Article 35',
  },
  {
    id: 'gl-indemnisation',
    term: 'Indemnisation',
    matter: 'Responsabilité internationale',
    definition:
      'Réparation financière couvrant tout dommage susceptible d’évaluation économique (y compris le manque à gagner établi) dans la mesure où il n’est pas réparé par la restitution.',
    documentId: 'arsiwa-2001',
    article: 'Article 36',
  },
  {
    id: 'gl-satisfaction',
    term: 'Satisfaction',
    matter: 'Responsabilité internationale',
    definition:
      'Forme de réparation du préjudice moral causé à un État, pouvant consister en une reconnaissance de la violation, l’expression de regrets, des excuses officielles ou le constat judiciaire de l’illicéité.',
    documentId: 'arsiwa-2001',
    article: 'Article 37',
  },
  {
    id: 'gl-contre-mesures',
    term: 'Contre-mesures',
    matter: 'Responsabilité internationale',
    definition:
      'Mesures intrinsèquement contraires à une obligation internationale, adoptées temporairement par un État lésé contre l’État responsable afin de l’amener à cesser l’illicite et à réparer, sous de strictes conditions de proportionnalité et de limites substantielles.',
    documentId: 'arsiwa-2001',
    article: 'Articles 22 et 49–53',
  },
  {
    id: 'gl-retorsion',
    term: 'Rétorsion',
    matter: 'Responsabilité internationale',
    definition:
      'Mesure inamicale mais juridiquement licite prise par un État en réaction au comportement d’un autre État (ex. rappel d’ambassadeur, suspension d’une coopération non conventionnelle).',
  },
  {
    id: 'gl-etat-necessite',
    term: 'État de nécessité',
    matter: 'Responsabilité internationale',
    definition:
      'Circonstance excluant l’illicéité invoquée de façon très exceptionnelle lorsqu’un comportement est le seul moyen de protéger un intérêt essentiel contre un péril grave et imminent, sans porter gravement atteinte à un intérêt essentiel d’autrui.',
    documentId: 'arsiwa-2001',
    article: 'Article 25',
  },
  {
    id: 'gl-force-majeure',
    term: 'Force majeure',
    matter: 'Responsabilité internationale',
    definition:
      'Survenance d’une force irrésistible ou d’un événement extérieur imprévu, échappant au contrôle de l’État et rendant matériellement impossible l’exécution de l’obligation.',
    documentId: 'arsiwa-2001',
    article: 'Article 23',
  },

  // =========================================================================
  // RÈGLEMENT PACIFIQUE DES DIFFÉRENDS (10 termes)
  // =========================================================================
  {
    id: 'gl-bons-offices',
    term: 'Bons offices',
    matter: 'Règlement pacifique des différends',
    definition:
      'Intervention discrète d’un tiers (État, personnalité ou organisation) visant à rapprocher les parties en litige pour qu’elles engagent ou reprennent des négociations, sans participer directement au contenu de la solution.',
    documentId: 'hague-pacific-1907',
    article: 'Articles 2–6',
  },
  {
    id: 'gl-mediation',
    term: 'Médiation',
    matter: 'Règlement pacifique des différends',
    definition:
      'Mode diplomatique par lequel un tiers participe activement aux pourparlers et propose des bases de compromis à valeur purement consultative.',
    documentId: 'hague-pacific-1907',
    article: 'Articles 4 et 6',
  },
  {
    id: 'gl-enquete-internationale',
    term: 'Commission internationale d’enquête',
    matter: 'Règlement pacifique des différends',
    definition:
      'Organe impartial chargé d’éclaircir des questions de fait contestées entre États ; son rapport factuel laisse aux parties la liberté d’en tirer les conséquences.',
    documentId: 'hague-pacific-1907',
    article: 'Articles 9–35',
  },
  {
    id: 'gl-conciliation',
    term: 'Conciliation',
    matter: 'Règlement pacifique des différends',
    definition:
      'Procédure confiée à une commission indépendante qui examine à la fois les faits et le droit puis soumet aux parties un rapport contenant des propositions de règlement non obligatoires.',
    documentId: 'manila-1982',
    article: 'Section I(5)',
  },
  {
    id: 'gl-arbitrage',
    term: 'Arbitrage international',
    matter: 'Règlement pacifique des différends',
    definition:
      'Mode juridictionnel de règlement des différends sur la base du respect du droit par des arbitres choisis par les parties, aboutissant à une sentence obligatoire et définitive.',
    documentId: 'hague-pacific-1907',
    article: 'Articles 37 et 81',
  },
  {
    id: 'gl-compromis',
    term: 'Compromis juridictionnel',
    matter: 'Règlement pacifique des différends',
    definition:
      'Accord spécial conclu entre deux ou plusieurs États après la naissance d’un différend afin de le soumettre conjointement à la CIJ ou à un tribunal arbitral et d’en définir les questions précises.',
    documentId: 'icj-statute',
    article: 'Article 36(1)',
  },
  {
    id: 'gl-clause-compromissoire',
    term: 'Clause compromissoire',
    matter: 'Règlement pacifique des différends',
    definition:
      'Disposition insérée dans un traité prévoyant à l’avance que tout différend futur relatif à l’interprétation ou à l’application de ce traité pourra être soumis à l’arbitrage ou à la CIJ (ex. art. IX de la Convention sur le génocide).',
    documentId: 'icj-statute',
    article: 'Article 36(1)',
  },
  {
    id: 'gl-clause-facultative',
    term: 'Clause facultative de juridiction obligatoire',
    matter: 'Règlement pacifique des différends',
    definition:
      'Déclaration unilatérale prévue à l’article 36(2) du Statut de la CIJ par laquelle un État reconnaît la compétence obligatoire de la Cour à l’égard de tout autre État acceptant la même obligation, sous réciprocité.',
    documentId: 'icj-statute',
    article: 'Article 36(2)',
  },
  {
    id: 'gl-mesures-conservatoires',
    term: 'Mesures conservatoires',
    matter: 'Règlement pacifique des différends',
    definition:
      'Mesures provisoires obligatoires (arrêt LaGrand, 2001) indiquées d’urgence par la CIJ ou le TIDM pour préserver les droits respectifs des parties contre un préjudice irréparable avant l’arrêt au fond.',
    documentId: 'icj-statute',
    article: 'Article 41',
  },
  {
    id: 'gl-competence-competence',
    term: 'Compétence de la compétence',
    matter: 'Règlement pacifique des différends',
    definition:
      'Principe selon lequel toute juridiction internationale saisie décide elle-même de sa propre compétence en cas de contestation d’une partie.',
    documentId: 'icj-statute',
    article: 'Article 36(6)',
  },
  {
    id: 'gl-persona-non-grata',
    term: 'Persona non grata',
    isLatin: true,
    matter: 'Relations diplomatiques et consulaires',
    definition:
      'Qualité que l’État accréditaire peut attribuer à tout moment, sans motiver sa décision, à un membre du personnel diplomatique de la mission, que l’État accréditant doit alors rappeler.',
    documentId: 'vcdr-1961',
    article: 'Article 9',
  },
  {
    id: 'gl-etat-accreditaire',
    term: 'État accréditant / État accréditaire',
    matter: 'Relations diplomatiques et consulaires',
    definition:
      'L’État accréditant envoie la mission diplomatique ; l’État accréditaire la reçoit sur son territoire. En droit consulaire, on parle d’État d’envoi et d’État de résidence.',
    documentId: 'vcdr-1961',
    article: 'Articles 2 à 4',
  },
  {
    id: 'gl-valise-diplomatique',
    term: 'Valise diplomatique',
    matter: 'Relations diplomatiques et consulaires',
    definition:
      'Colis portant des marques extérieures visibles de leur caractère et contenant des documents diplomatiques ou des objets à usage officiel ; la valise ne doit être ni ouverte ni retenue.',
    documentId: 'vcdr-1961',
    article: 'Article 27(3)–(4)',
  },
  {
    id: 'gl-notification-consulaire',
    term: 'Notification consulaire',
    matter: 'Relations diplomatiques et consulaires',
    definition:
      'Obligation d’informer sans retard l’étranger arrêté ou détenu de son droit de faire avertir son poste consulaire, et d’avertir ce poste s’il en fait la demande.',
    documentId: 'vccr-1963',
    article: 'Article 36(1)(b)',
  },
  {
    id: 'gl-refugie',
    term: 'Réfugié',
    matter: 'Droit des réfugiés',
    definition:
      'Personne se trouvant hors du pays dont elle a la nationalité, qui craint avec raison d’être persécutée du fait de sa race, de sa religion, de sa nationalité, de son appartenance à un certain groupe social ou de ses opinions politiques, et ne peut ou ne veut se réclamer de la protection de ce pays.',
    documentId: 'refugee-convention-1951',
    article: 'Article 1A(2)',
  },
  {
    id: 'gl-clauses-exclusion',
    term: 'Clauses d’exclusion',
    matter: 'Droit des réfugiés',
    definition:
      'Dispositions privant du bénéfice de la Convention de 1951 les personnes dont on a des raisons sérieuses de penser qu’elles ont commis un crime contre la paix, un crime de guerre, un crime contre l’humanité, un crime grave de droit commun avant leur admission ou des agissements contraires aux buts et principes des Nations unies.',
    documentId: 'refugee-convention-1951',
    article: 'Article 1F',
  },
  {
    id: 'gl-clauses-cessation',
    term: 'Clauses de cessation',
    matter: 'Droit des réfugiés',
    definition:
      'Hypothèses dans lesquelles la Convention de 1951 cesse de s’appliquer, notamment lorsque les circonstances ayant justifié la reconnaissance de la qualité de réfugié ont cessé d’exister.',
    documentId: 'refugee-convention-1951',
    article: 'Article 1C',
  },
  {
    id: 'gl-etat-dote',
    term: 'État doté d’armes nucléaires (TNP)',
    matter: 'Désarmement et maîtrise des armements',
    definition:
      'Au sens du TNP, État qui a fabriqué et fait exploser une arme nucléaire ou un autre dispositif nucléaire explosif avant le 1er janvier 1967.',
    documentId: 'npt-1968',
    article: 'Article IX(3)',
  },
  {
    id: 'gl-garanties-aiea',
    term: 'Garanties de l’AIEA',
    matter: 'Désarmement et maîtrise des armements',
    definition:
      'Système de vérification appliqué aux matières nucléaires des États non dotés afin d’empêcher leur détournement vers des armes nucléaires ou d’autres dispositifs explosifs nucléaires.',
    documentId: 'npt-1968',
    article: 'Article III',
  },
  {
    id: 'gl-inspection-mise-en-demeure',
    term: 'Inspection par mise en demeure',
    matter: 'Désarmement et maîtrise des armements',
    definition:
      'Inspection sur place qu’un État partie à la Convention sur les armes chimiques peut demander sur le territoire d’un autre État partie pour élucider un éventuel non-respect.',
    documentId: 'cwc-1993',
    article: 'Article IX',
  },
  {
    id: 'gl-rcmd',
    term: 'Responsabilités communes mais différenciées',
    matter: 'Droit international de l’environnement',
    definition:
      'Principe selon lequel tous les États doivent protéger le système climatique, mais dans une mesure tenant compte de leurs responsabilités et de leurs capacités respectives.',
    documentId: 'unfccc-1992',
    article: 'Article 3(1)',
  },
  {
    id: 'gl-precaution',
    term: 'Principe de précaution',
    matter: 'Droit international de l’environnement',
    definition:
      'Lorsqu’existe un risque de perturbations graves ou irréversibles, l’absence de certitude scientifique absolue ne doit pas servir de prétexte pour différer l’adoption de mesures.',
    documentId: 'unfccc-1992',
    article: 'Article 3(3)',
  },
  {
    id: 'gl-cdn',
    term: 'Contribution déterminée au niveau national (CDN)',
    matter: 'Droit international de l’environnement',
    definition:
      'Engagement climatique que chaque Partie à l’Accord de Paris établit, communique et actualise tous les cinq ans, chaque nouvelle contribution devant représenter une progression.',
    documentId: 'paris-agreement-2015',
    article: 'Article 4(2), (3) et (9)',
  },
  {
    id: 'gl-non-appropriation',
    term: 'Principe de non-appropriation',
    matter: 'Espaces internationaux',
    definition:
      'Règle interdisant toute appropriation nationale de l’espace extra-atmosphérique, y compris la Lune et les autres corps célestes, par proclamation de souveraineté, utilisation, occupation ou tout autre moyen.',
    documentId: 'outer-space-treaty-1967',
    article: 'Article II',
  },
  {
    id: 'gl-etat-lancement',
    term: 'État de lancement',
    matter: 'Espaces internationaux',
    definition:
      'État qui procède ou fait procéder au lancement d’un objet spatial, ou dont le territoire ou les installations servent au lancement ; il répond internationalement des dommages causés par cet objet.',
    documentId: 'outer-space-treaty-1967',
    article: 'Article VII',
  },
  {
    id: 'gl-gel-revendications',
    term: 'Gel des revendications territoriales',
    matter: 'Espaces internationaux',
    definition:
      'Mécanisme par lequel le Traité sur l’Antarctique préserve les positions juridiques existantes et interdit toute revendication nouvelle ou extension d’une revendication pendant sa durée.',
    documentId: 'antarctic-treaty-1959',
    article: 'Article IV',
  },
]
