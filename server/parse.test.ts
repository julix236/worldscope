import { describe, expect, it } from 'vitest'
import { pageSummary, parseDate, parseFeed, parseWho } from './parse.ts'
import type { Feed } from './sources.ts'
import { cleanText, excerpt, safeUrl, truncate } from './text.ts'

const feed: Feed = {
  id: 'test',
  name: 'Test',
  url: 'https://example.org/rss',
  site: 'https://example.org/',
  lang: 'fr',
  publisher: 'test',
}
const now = Date.parse('2026-12-26T12:00:00Z')
const rss = (items: string) => `<?xml version="1.0"?><rss version="2.0"><channel>${items}</channel></rss>`
const date = '<pubDate>Sat, 26 Dec 2026 10:00:00 +0100</pubDate>'

describe('parseFeed', () => {
  it('lit un RSS : entités, HTML, image et paramètres de suivi', () => {
    const [article] = parseFeed(
      rss(`<item><title><![CDATA[L&#039;accord &amp;amp; la tr&ecirc;ve]]></title>
        <link>https://example.org/a?id=4&amp;utm_source=rss</link>
        <description>&lt;p&gt;Un &lt;b&gt;texte&lt;/b&gt;.&lt;/p&gt;&lt;script&gt;alert(1)&lt;/script&gt;</description>
        <category>Monde</category><category>Paix</category>
        <media:content medium="image" width="100" url="http://img.example.org/s.jpg"/>
        <media:content medium="image" width="900" url="http://img.example.org/l.jpg"/>${date}</item>`),
      feed,
      now,
    )
    expect(article).toMatchObject({
      title: "L'accord & la trêve",
      url: 'https://example.org/a?id=4',
      summary: 'Un texte.',
      imageUrl: 'https://img.example.org/l.jpg',
      publishedAt: '2026-12-26T09:00:00.000Z',
      tags: 'Monde · Paix',
    })
  })

  it('lit Atom et RDF', () => {
    const atom = `<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Titre</title><link rel="self" href="https://example.org/self"/>
      <link href="https://example.org/b"/><summary type="html">Résumé</summary><updated>2026-12-26T08:00:00Z</updated></entry></feed>`
    expect(parseFeed(atom, feed, now)[0]).toMatchObject({ url: 'https://example.org/b', summary: 'Résumé' })
    const rdf = `<rdf:RDF><item><title>RDF</title><link>https://example.org/c</link><dc:date>2026-12-26T08:00:00Z</dc:date></item></rdf:RDF>`
    expect(parseFeed(rdf, feed, now)[0].title).toBe('RDF')
  })

  it('écarte les liens dangereux, les dates invalides ou futures, le sport et les bulletins', () => {
    const item = (title: string, link: string, when = date) =>
      `<item><title>${title}</title><link>${link}</link>${when}</item>`
    const items = [
      item('a', 'javascript:alert(1)'),
      item('b', 'https://example.org/b', '<pubDate>hier</pubDate>'),
      item('c', 'https://example.org/c', '<pubDate>Sat, 26 Dec 2027 10:00:00 GMT</pubDate>'),
      item('d', 'https://example.org/sport/d'),
      item('Latest news bulletin | December 26th', 'https://example.org/e'),
    ]
    expect(parseFeed(rss(items.join('')), feed, now)).toEqual([])
    expect(() => parseFeed('<html><body>Bloqué</body></html>', feed, now)).toThrow('Format de flux inconnu')
  })

  it('accepte un canal vide et les dates françaises', () => {
    expect(parseFeed(rss(''), feed, now)).toEqual([])
    expect(parseDate('mar, 22 Déc 2026 11:49:48 +0100')).toBe(Date.parse('2026-12-22T10:49:48Z'))
    expect(parseDate('n’importe quoi')).toBeNaN()
  })
})

it('parseWho lit l’API de l’OMS', () => {
  const value = [{ Title: 'Mpox', ItemDefaultUrl: '/24-12-2026-mpox', PublicationDateAndTime: '2026-12-24T11:52:56Z' }]
  expect(parseWho(JSON.stringify({ value }), feed, now)[0].url).toBe('https://www.who.int/news/item/24-12-2026-mpox')
})

it('nettoie le texte sans manger les chevrons légitimes', () => {
  expect(cleanText('moins de 5 &lt; 10 %')).toBe('moins de 5 < 10 %')
  expect(cleanText('&#x26;&#0;&inconnu;')).toBe('&&inconnu;')
  expect(truncate('un deux trois quatre', 12)).toBe('un deux…')
  expect(safeUrl('data:text/html,x')).toBeNull()
})

describe('excerpt', () => {
  const lead = 'Le Hezbollah a bloqué samedi les accès à l’aéroport de Beyrouth, en pleines fêtes.'
  it.each([
    ['Continue reading', `<p>${lead}</p> <a href="https://example.org">Continue reading...</a>`, lead],
    ['appeared first on', `<p>${lead}</p><p>The post <a href="#">Titre</a> appeared first on <a>Amnesty</a>.</p>`, lead],
    ['entités doublement encodées', '&lt;p&gt;Il a&amp;amp;nbsp;affirmé cela.&lt;/p&gt;', 'Il a affirmé cela.'],
    [
      'signature et chapô répété',
      `<p>Par Nadia Bouchenni avec agences </p><strong><p>${lead}</p></strong><div></div><strong><p>${lead}</p></strong><p>La suite.</p>`,
      `${lead} La suite.`,
    ],
    ['signature d’agence', `<p>Par AFP Par Ognjen ZORIC © 2026 AFP</p> <img src="x"> <p>${lead}</p>`, lead],
    ['titre répété', `Le titre ${lead}`, lead],
    ['légende hors paragraphe', `Click to expand Image Une tente. © 2026 X <p>${lead}</p>`, lead],
    ['phrase commençant par Par', '<p>Par décret, le gouvernement a dissous le parti.</p>', 'Par décret, le gouvernement a dissous le parti.'],
  ])('%s', (_, html, expected) => expect(excerpt(html, 'Le titre')).toBe(expected)) // prettier-ignore

  it('lit la description d’une page, vide si elle répète le titre', () => {
    expect(pageSummary(`<meta property="og:description" content="L&#039;accord d'hier">`, 'Titre')).toBe(
      "L'accord d'hier",
    )
    expect(pageSummary('<meta name="description" content="Titre">', 'Titre')).toBe('')
  })
})
