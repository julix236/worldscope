export type MaritimeChokepoint = {
  id: string
  name: string
  shortName: string
  region: string
  lat: number
  lng: number
  summary: string
  metric: string
  sourceName: string
  sourceUrl: string
  sourceYear: string
}

export const MARITIME_CHOKEPOINTS: MaritimeChokepoint[] = [
  {
    id: 'hormuz',
    name: "Détroit d'Ormuz",
    shortName: 'Ormuz',
    region: 'Golfe Persique · Mer d’Oman',
    lat: 26.56,
    lng: 56.25,
    summary:
      'Principal corridor maritime d’exportation des hydrocarbures du Golfe entre l’Iran et Oman, passage clé pour le brut et le GNL qatarien.',
    metric: 'Environ 20 % du pétrole liquide mondial et du commerce de GNL',
    sourceName: 'U.S. Energy Information Administration (EIA)',
    sourceUrl: 'https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints',
    sourceYear: '2024',
  },
  {
    id: 'malacca',
    name: 'Détroit de Malacca',
    shortName: 'Malacca',
    region: 'Asie du Sud-Est · Océan Indien / Mer de Chine méridionale',
    lat: 2.5,
    lng: 101.2,
    summary:
      'Voie maritime la plus courte reliant l’océan Indien à l’Asie de l’Est, entre la péninsule Malaise et l’île de Sumatra.',
    metric: 'Plus de 23 millions de barils/jour et un axe majeur du trafic conteneurisé',
    sourceName: 'U.S. Energy Information Administration (EIA)',
    sourceUrl: 'https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints',
    sourceYear: '2024',
  },
  {
    id: 'suez',
    name: 'Canal de Suez',
    shortName: 'Suez',
    region: 'Méditerranée · Mer Rouge',
    lat: 30.58,
    lng: 32.33,
    summary:
      'Canal artificiel reliant la Méditerranée à la mer Rouge et évitant le contournement de l’Afrique entre l’Europe et l’Asie.',
    metric: 'Environ 12 à 15 % du commerce maritime mondial hors détournements',
    sourceName: 'CNUCED (UNCTAD — Review of Maritime Transport)',
    sourceUrl: 'https://unctad.org/topic/transport-and-trade-logistics/review-of-maritime-transport',
    sourceYear: '2024',
  },
  {
    id: 'bab-el-mandeb',
    name: 'Détroit de Bab el-Mandeb',
    shortName: 'Bab el-Mandeb',
    region: 'Mer Rouge · Golfe d’Aden',
    lat: 12.58,
    lng: 43.33,
    summary:
      'Verrou méridional de la mer Rouge entre le Yémen, Djibouti et l’Érythrée, indispensable à l’accès au canal de Suez.',
    metric: 'Largeur minimale de 29 km ; fortement exposé aux tensions régionales',
    sourceName: 'U.S. Energy Information Administration (EIA)',
    sourceUrl: 'https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints',
    sourceYear: '2024',
  },
  {
    id: 'panama',
    name: 'Canal de Panama',
    shortName: 'Panama',
    region: 'Atlantique · Pacifique',
    lat: 9.08,
    lng: -79.68,
    summary:
      'Passage interocéanique dépendant des réserves d’eau douce du lac Gatún, sensible aux épisodes de sécheresse.',
    metric: 'Environ 5 % du commerce maritime mondial',
    sourceName: 'Autorité du canal de Panama (ACP) · CNUCED',
    sourceUrl: 'https://pancanal.com/en/maritime-services/',
    sourceYear: '2024',
  },
  {
    id: 'turkish-straits',
    name: 'Bosphore et Dardanelles',
    shortName: 'Bosphore',
    region: 'Mer Noire · Méditerranée',
    lat: 41.12,
    lng: 29.07,
    summary: 'Unique accès maritime de la mer Noire vers la Méditerranée, régi par la convention de Montreux de 1936.',
    metric: 'Corridor essentiel pour les céréales et hydrocarbures de la mer Noire',
    sourceName: 'U.S. Energy Information Administration (EIA)',
    sourceUrl: 'https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints',
    sourceYear: '2024',
  },
  {
    id: 'gibraltar',
    name: 'Détroit de Gibraltar',
    shortName: 'Gibraltar',
    region: 'Atlantique · Méditerranée',
    lat: 35.97,
    lng: -5.58,
    summary:
      'Passage naturel de 14 km séparant l’Europe et l’Afrique, débouché occidental de l’ensemble du bassin méditerranéen.',
    metric: 'Plus de 100 000 navires par an entre Atlantique et Méditerranée',
    sourceName: 'Organisation maritime internationale (OMI / IMO)',
    sourceUrl: 'https://www.imo.org/en/OurWork/Safety/Pages/ShipsRouteing.aspx',
    sourceYear: '2024',
  },
  {
    id: 'taiwan',
    name: 'Détroit de Taïwan',
    shortName: 'Taïwan',
    region: 'Mer de Chine orientale · Mer de Chine méridionale',
    lat: 24.5,
    lng: 119.5,
    summary:
      'Route commerciale centrale reliant les ports d’Asie du Nord-Est à l’Asie du Sud-Est, à l’Europe et au Moyen-Orient.',
    metric: 'Passage d’une large part de la flotte mondiale de porte-conteneurs',
    sourceName: 'CNUCED (UNCTAD — Review of Maritime Transport)',
    sourceUrl: 'https://unctad.org/topic/transport-and-trade-logistics/review-of-maritime-transport',
    sourceYear: '2024',
  },
  {
    id: 'cape-good-hope',
    name: 'Cap de Bonne-Espérance',
    shortName: 'Bonne-Espérance',
    region: 'Atlantique Sud · Océan Indien',
    lat: -34.36,
    lng: 18.47,
    summary:
      'Route de dérivation majeure entre l’Asie et l’Europe lorsque le transit par la mer Rouge et Suez est perturbé.',
    metric: 'Allonge le trajet Asie–Europe d’environ 10 à 14 jours',
    sourceName: 'CNUCED (UNCTAD — Review of Maritime Transport)',
    sourceUrl: 'https://unctad.org/topic/transport-and-trade-logistics/review-of-maritime-transport',
    sourceYear: '2024',
  },
  {
    id: 'danish-straits',
    name: 'Détroits danois',
    shortName: 'Détroits danois',
    region: 'Mer Baltique · Mer du Nord',
    lat: 55.75,
    lng: 12.68,
    summary:
      'Ensemble de chenaux étroits (Grand Belt, Øresund, Petit Belt) assurant l’accès maritime de la mer Baltique.',
    metric: 'Axe stratégique pour les échanges maritimes et énergétiques baltes',
    sourceName: 'U.S. Energy Information Administration (EIA)',
    sourceUrl: 'https://www.eia.gov/international/analysis/special-topics/World_Oil_Transit_Chokepoints',
    sourceYear: '2024',
  },
]
