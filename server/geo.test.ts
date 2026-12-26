import { describe, expect, it } from 'vitest'
import { locate, places, translateName } from './geo.ts'

const main = (title: string, summary = '') => locate(title, summary).country?.iso3
const all = (title: string, summary = '') =>
  locate(title, summary)
    .countries.map((country) => country.iso3)
    .sort()

describe('locate', () => {
  it.each([
    ['L’indépendance de la justice en débat', undefined],
    ['Inde : le Premier ministre en visite', 'IND'],
    ['Irlande : le budget adopté', 'IRL'],
    ['En Iran, la répression s’intensifie', 'IRN'],
    ['Niger: la junte annonce un remaniement', 'NER'],
    ['Nigeria: attaque dans le nord', 'NGA'],
    ['Des soldats nigériens tués', 'NER'],
    ['Des soldats nigérians tués', 'NGA'],
    ['Jordan Bardella en tête des sondages', undefined],
    ['Michael Jordan sells his team', undefined],
    ['Jordan’s king meets aid groups', 'JOR'],
    ['Chad Smith wins award', undefined],
    ['Attack in Chad kills dozens', 'TCD'],
    ['Georgia governor signs bill in Atlanta', 'USA'],
    ['Georgia protesters rally in Tbilisi', 'GEO'],
    ['Soudan du Sud : reprise des combats', 'SSD'],
    ['Guinée équatoriale : Obiang réélu', 'GNQ'],
    ['Papua New Guinea landslide', 'PNG'],
    ['North Korea fires missile', 'PRK'],
    ['La dinde de Noël plus chère', undefined],
    ['Turkey raises interest rates', 'TUR'],
    ['Séisme dans l’océan Indien', undefined],
    ['L’accord de Paris fête ses dix ans', undefined],
    ['They told us to leave', undefined],
    ['Nouveau-Mexique : incendie majeur', 'USA'],
    ['RDC : combats près de Goma', 'COD'],
    ['Congo-Brazzaville : présidentielle', 'COG'],
    ['Cisjordanie : deux morts à Jénine', 'PSE'],
  ])('%s', (title, expected) => expect(main(title)).toBe(expected))

  it('place l’événement là où il se produit, pas chez l’acteur', () => {
    expect(main('US strikes Iran')).toBe('IRN')
    expect(main('Trump menace Cuba')).toBe('CUB')
    expect(main('Israeli strikes kill eight in Gaza')).toBe('PSE')
    expect(all('Russia attacks Ukraine as Poland scrambles jets')).toEqual(['POL', 'RUS', 'UKR'])
  })

  it('donne la priorité au titre', () => {
    expect(main('Pérou : 73 morts', 'Le Chili, le Chili et le Chili ont proposé leur aide.')).toBe('PER')
    expect(main('Le bilan s’alourdit', 'Les secours s’activent au Pérou.')).toBe('PER')
    expect(main('Une diplomate à la tête de l’ONU', 'Elle succède à un collègue suédois.')).toBeUndefined()
  })

  it('ne retient pas les pays cités loin dans le résumé', () => {
    const filler = 'Deux femmes ont été tuées par la chute de débris, selon la défense civile. '.repeat(3)
    expect(all('Attaque houthie sur Riyad', `Le Yémen est en guerre. ${filler}Des blessés viennent d’Égypte.`)).toEqual(
      ['SAU', 'YEM'],
    )
  })

  it('précise la ville, sauf quand une capitale désigne un gouvernement', () => {
    expect(locate('Explosion à Kharkiv', '')).toMatchObject({ locationPrecision: 'city', placeLabel: 'Kharkiv' })
    expect(locate('Moscou dénonce les sanctions', '')).toMatchObject({ locationPrecision: 'country' })
    expect(locate('Explosion à Moscou', '')).toMatchObject({ locationPrecision: 'city', placeLabel: 'Moscou' })
  })

  it('retombe sur une région sans pays identifié', () => {
    expect(locate('Sahel : alerte des ONG', '')).toMatchObject({ countries: [], region: 'Afrique' })
    expect(locate('Un rapport sur les océans', '').region).toBe('International')
  })
})

it('l’index géographique est cohérent', () => {
  expect(places.size).toBeGreaterThan(195)
  for (const place of places.values()) {
    expect(place.iso3).toMatch(/^[A-Z]{3}$/)
    expect(Math.abs(place.lat), place.iso3).toBeLessThanOrEqual(90)
    expect(Math.abs(place.lng), place.iso3).toBeLessThanOrEqual(180)
    // Chaque nom affiché doit être reconnu et ramener au bon pays.
    expect(locate(`En ${place.name}`, '').country?.iso3, place.name).toBe(place.iso3)
    expect(locate(`In ${place.nameEn}`, '').country?.iso3, place.nameEn).toBe(place.iso3)
  }
  expect(translateName('Turkey')).toBe('Turquie')
  expect(translateName('Loyalty Islands')).toBe('Loyalty Islands')
})
