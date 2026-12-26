import { describe, expect, it } from 'vitest'
import { highlight, indexItems, search } from './search'

const item = (key: string, group: string, title: string, keywords = '') => ({
  key,
  group,
  title,
  detail: '',
  keywords,
})
const index = indexItems([
  item('1', 'Pays', 'Bosnie-Herzégovine'),
  item('2', 'Événements', 'Reprise des combats au Niger'),
  item('3', 'Pays', 'Niger', 'NER'),
  item('4', 'Pays', 'Nigeria'),
  item('5', 'Textes', 'Charte', 'genocide'),
])
const keys = (query: string) => search(index, query).flatMap((group) => group.items.map((entry) => entry.key))

describe('search', () => {
  it('classe le titre exact puis les préfixes avant les mots internes', () => {
    expect(keys('niger')).toEqual(['3', '4', '2'])
  })
  it('ignore accents et ponctuation et cherche dans les mots-clés', () => {
    expect(keys('herzegovine')).toEqual(['1'])
    expect(keys('génocide')).toEqual(['5'])
    expect(keys('ner')).toEqual(['3'])
  })
  it('exige tous les mots et ne renvoie rien sans requête', () => {
    expect(keys('combats niger')).toEqual(['2'])
    expect(keys('combats france')).toEqual([])
    expect(keys('  ')).toEqual([])
  })
  it('surligne sans décaler les accents', () => {
    expect(highlight('Herzégovine', 'zego')).toEqual([
      { text: 'Her', match: false },
      { text: 'zégo', match: true },
      { text: 'vine', match: false },
    ])
  })
})
