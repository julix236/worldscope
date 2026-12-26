import { describe, expect, it, vi } from 'vitest'
import { categorize } from './categorize.ts'
import { shortHash } from './http.ts'
import { buildEvents, classify, fillSummaries, getNews, restore, toRss, verify } from './news.ts'
import { parseItems } from './parse.ts'
import { feeds } from './sources.ts'

const feedOf = (id: string) => feeds.find((feed) => feed.id === id)!
let clock = 0
const doc = (source: string, title: string, summary = '', hours = 0) => {
  const feed = feedOf(source)
  const time = Date.parse('2026-12-26T06:00:00Z') + hours * 3_600_000 + clock++ * 1000
  return classify(
    {
      id: shortHash(source + title), title, summary, publishedAt: new Date(time).toISOString(),
      url: `https://example.org/${clock}`, sourceId: source, sourceName: feed.name, lang: feed.lang, tags: '',
    },
    feed,
  ) // prettier-ignore
}

it.each([
  ['Israeli strikes kill eight in Gaza', 'Sécurité'],
  ['Cessez-le-feu : reprise des pourparlers à Doha', 'Diplomatie'],
  ['Ebola outbreak death toll tops 7,000', 'Humanitaire'],
  ['Inondations et glissements de terrain meurtriers', 'Environnement'],
  ['Serbia to hold presidential election', 'Politique'],
  ['La Banque centrale relève ses prévisions d’inflation', 'Économie'],
  ['Le hygge, l’art de vivre', 'Autre'],
  ['Europe / États-Unis : vers une guerre des fromages ?', 'Économie'],
  ['Le NORAD suit le Père Noël livrant des milliards de cadeaux', 'Autre'],
  ['Le club de football de Pretoria au sommet de la Ligue des champions', 'Autre'],
  ['Gunmen kill five at music festival', 'Sécurité'],
  ['Guerre au Soudan : le front se déplace', 'Sécurité'],
])('catégorie : %s', (title, expected) => expect(categorize(title, '')).toBe(expected))

describe('regroupement', () => {
  it('réunit les titres d’un même événement, y compris entre langues', () => {
    const events = buildEvents([
      doc('france24-fr', 'Équateur : au moins 17 morts dans des glissements de terrain'),
      doc('lemonde', 'En Équateur, des glissements de terrain font au moins 17 morts'),
      doc('scmp', 'At least 17 dead in Ecuador landslides triggered by heavy rains', '', 1),
      doc('bbc', 'Ecuador landslides leave at least 17 dead after heavy rains', '', 2),
    ])
    expect(events).toHaveLength(1)
    expect(events[0]).toMatchObject({ lang: 'fr', country: { iso3: 'ECU' }, verification: { level: 'corroborated' } })
    expect(events[0].articles).toHaveLength(4)
  })

  it('réunit les formulations différentes d’un même sujet', () => {
    const events = buildEvents([
      doc('tv5monde', 'Aéroport de Beyrouth: pourquoi le Hezbollah bloque les accès en pleines fêtes'),
      doc('bbc', 'Hezbollah protests hit airport again after Christmas pause in Beirut'),
      doc('cna', 'Hezbollah stages longest sit-in yet outside Beirut airport, disrupting travelers’ access'),
      doc('rts', 'Une soixantaine de soldats tchadiens sont morts lors d’un raid de Boko Haram'),
      doc('liberation', 'Au Tchad, 56 militaires tués dans des combats contre Boko Haram'),
      doc('hindu', 'Attack by Boko Haram killed 56 Chadian soldiers; some 200 militia members dead'),
      doc('dw', 'DR Congo: Ebola outbreak death toll tops 7,000'),
      doc('lemonde', 'Ebola en République démocratique du Congo : l’épidémie a fait plus de 7 000 morts, malgré des « signes positifs »'),
    ]) // prettier-ignore
    expect(events.map((event) => [event.country?.iso3, event.articles.length]).sort()).toEqual([
      ['COD', 2],
      ['LBN', 3],
      ['TCD', 3],
    ])
  })

  it('sépare les parutions d’un même rapport', () => {
    const report = (issue: string) =>
      doc('reliefweb', `DR Congo: Nord Kivu : Présence opérationnelle - 3W (Qui fait quoi où) (${issue})`)
    expect(buildEvents([report('novembre 2026'), report('octobre 2026'), report('septembre 2026')])).toHaveLength(3)
    const update = (number: number) =>
      doc('aiea', `Update ${number} – IAEA Director General Statement on Situation in Ukraine`)
    expect(buildEvents([update(380), update(381)])).toHaveLength(2)
  })

  it('écarte les pays cités par un seul article du groupe', () => {
    const title = 'Two women killed in Riyadh by debris from intercepted Houthi missile'
    const [event] = buildEvents([
      doc('bbc', title),
      doc('dw', title),
      doc('hindu', title, 'The dead were an Egyptian and a Syrian national; others came from Bangladesh.'),
    ])
    expect(event.countries.map((country) => country.iso3).sort()).toEqual(['SAU', 'YEM'])
  })

  it('garde séparés deux sujets voisins', () => {
    const events = buildEvents([
      doc('bbc', 'Kinshasa floods leave at least 115 dead in DR Congo'),
      doc('dw', 'DR Congo: Ebola outbreak death toll tops 7,000'),
      doc('hindu', 'Israeli strikes in Gaza kill eight people'),
      doc('cna', 'Israeli strikes in Lebanon kill eight people'),
      doc('guardian', 'Peru mudslide kills 73'),
    ])
    expect(events).toHaveLength(5)
  })

  it('ne rapproche pas des articles éloignés dans le temps', () => {
    const title = 'Russian missiles target Kyiv energy infrastructure'
    expect(buildEvents([doc('bbc', title, '', -100), doc('dw', title)])).toHaveLength(2)
  })

  it('conserve l’identifiant quand un article s’ajoute', () => {
    const first = doc('bbc', 'Volcano erupts near Grindavik in Iceland forcing evacuation')
    const [before] = buildEvents([first])
    const earlier = doc('dw', 'Iceland volcano erupts near Grindavik, evacuation ordered', '', -3)
    const after = buildEvents([earlier, first])
    expect(after).toHaveLength(1)
    expect(after[0].id).toBe(before.id)
  })
})

it('verify distingue éditeurs indépendants, même groupe et institutions', () => {
  const level = (...ids: string[]) => verify(ids.map(feedOf)).level
  expect(level('bbc')).toBe('single')
  expect(level('france24-fr', 'rfi-monde')).toBe('single')
  expect(level('bbc', 'lemonde')).toBe('corroborated')
  expect(level('onu-fr')).toBe('official')
  expect(level('onu-fr', 'oms')).toBe('official')
  expect(level('onu-fr', 'bbc')).toBe('corroborated')
  expect(level('hrw')).toBe('single')
})

it('les sources sont uniques et en HTTPS', () => {
  expect(new Set(feeds.map((feed) => feed.id)).size).toBe(feeds.length)
  for (const feed of feeds) expect(feed.url).toMatch(/^https:\/\//)
})

it('le flux RSS exporté est filtré, échappé et relisible', () => {
  const events = buildEvents([
    doc('bbc', 'Ukraine & Russia <trade> missile strikes'),
    doc('dw', 'Serbia to hold presidential election'),
  ])
  const xml = toRss(
    events,
    { country: 'UKR' },
    'https://example.org/api/feed.xml?country=UKR&x="',
    '2026-12-26T12:00:00Z',
  )
  expect(parseItems(xml)).toHaveLength(1)
  expect(xml).toContain('Ukraine &amp; Russia &lt;trade&gt;')
  expect(xml).toContain('country=UKR&amp;x=&quot;')
})

it('complète un extrait manquant depuis la page du site, jamais depuis un autre domaine', async () => {
  const fetchPage = vi.fn(async () => new Response('<meta name="description" content="Résumé de la page.">'))
  vi.stubGlobal('fetch', fetchPage)
  try {
    const own = { ...doc('oms', 'Mpox'), url: 'https://www.who.int/news/item/mpox' }
    const foreign = { ...doc('oms', 'Ailleurs'), url: 'https://example.org/x' }
    const read = async () => (await fillSummaries([own, foreign], feedOf('oms'))).map((item) => item.summary)
    expect(await read()).toEqual(['Résumé de la page.', ''])
    expect(await read()).toEqual(['Résumé de la page.', ''])
    expect(fetchPage).toHaveBeenCalledTimes(1)
  } finally {
    vi.unstubAllGlobals()
  }
})

it('reprend une publication précédente sans changer les catégories, même si tous les flux sont en panne', async () => {
  const [event] = buildEvents([doc('bbc', 'Le hygge, l’art de vivre')])
  const publishedAt = new Date().toISOString()
  const articles = event.articles.map((article) => ({ ...article, publishedAt }))
  vi.stubGlobal('fetch', async () => new Response('', { status: 500 }))
  restore([{ ...event, category: 'Économie', articles }])
  const { events } = await getNews()
  vi.unstubAllGlobals()
  expect(events).toMatchObject([{ id: event.id, category: 'Économie' }])
})
