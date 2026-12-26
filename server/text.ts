/** Minuscules, sans accents ni ponctuation. */
export const fold = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

export type Token = { raw: string; text: string; start: number; end: number }

export const tokenize = (value: string): Token[] =>
  [...value.normalize('NFC').matchAll(/[\p{L}\p{N}]+/gu)].flatMap((match) => {
    const text = fold(match[0])
    return text ? [{ raw: match[0], text, start: match.index, end: match.index + match[0].length }] : []
  })

const named: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  laquo: '«',
  raquo: '»',
  hellip: '…',
  ndash: '–',
  mdash: '—',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  eacute: 'é',
  egrave: 'è',
  ecirc: 'ê',
  euml: 'ë',
  agrave: 'à',
  acirc: 'â',
  ccedil: 'ç',
  icirc: 'î',
  iuml: 'ï',
  ocirc: 'ô',
  ugrave: 'ù',
  ucirc: 'û',
  oelig: 'œ',
  Eacute: 'É',
  Egrave: 'È',
  Agrave: 'À',
  Ccedil: 'Ç',
  euro: '€',
  deg: '°',
  middot: '·',
  bull: '•',
  shy: '',
}

export const decodeEntities = (value: string) =>
  value.replace(/&(?:#(\d{1,7})|#x([\da-f]{1,6})|([a-z]+));/gi, (whole, decimal, hex, name) => {
    if (name) return named[name] ?? whole
    const code = decimal ? Number(decimal) : parseInt(hex, 16)
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ''
  })

/** Texte brut : les flux échappent parfois deux ou trois fois leurs entités. */
export const cleanText = (value: string) =>
  decodeEntities(
    decodeEntities(
      decodeEntities(value)
        .replace(/<(script|style|figcaption)\b[\s\S]*?<\/\1>/gi, ' ')
        .replace(/<!--[\s\S]*?-->/g, ' ')
        .replace(/<\/?[a-z][^>]*>/gi, ' '),
    ),
  )
    .replace(/[\u200b-\u200f\u2028-\u202e\u2060\ufeff]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/ ([.,])/g, '$1')
    .trim()

const residues = [
  /\s*\bThe post\b.{0,400}\bappeared first on\b.*$/i,
  /\s*(?:Continue reading|Read more|Lire la suite|En savoir plus)\s*(?:\.{3}|…|»|→)?$/i,
  /^Countr(?:y|ies): .*?(?=Sources?: )/,
  /\s*Please refer to the attached (?:file|infographic|map)s?\.?/i,
]

/** Extrait d'un article : le corps du texte, sans signature, titre répété, chapô doublé ni formule de fin de flux. */
export function excerpt(html: string, title: string) {
  const markup = decodeEntities(html)
    // En-tête Drupal : titre, image, auteur et date.
    .replace(/^\s*<span>[\s\S]{0,6000}?<\/time>\s*<\/span>/i, ' ')
    .replace(/<aside\b[\s\S]*?<\/aside>/gi, ' ')
    // Une signature occupe son propre paragraphe : une phrase qui commence par « Par » reste intacte.
    .replace(/<p>\s*Par [^<.!?]{2,160}<\/p>/gi, ' ')
    .replace(/<div[^>]*visually-hidden[^>]*>[^<]*<\/div>/gi, ' ')
  const paragraphs = cleanText((markup.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) ?? []).join(' '))
  // Légendes, menus et métadonnées se trouvent hors des paragraphes.
  let text = paragraphs.length >= 60 ? paragraphs : cleanText(markup)
  for (const residue of residues) text = text.replace(residue, '')
  const plain = (value: string) => value.replace(/[’‘]/g, "'").toLowerCase()
  if (title && plain(text).startsWith(plain(title))) text = text.slice(title.length).replace(/^[\s.:–—-]+/, '')
  return text.replace(/^(.{40,600}?[.!?…»"])\s*\1/, '$1').trim()
}

export function truncate(value: string, max: number) {
  if (value.length <= max) return value
  const cut = value.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' ') > max / 2 ? cut.lastIndexOf(' ') : max).replace(/[\s,;:.]+$/, '')}…`
}

/** Seulement http(s) ; null sinon. */
export function safeUrl(value: string, base?: string) {
  try {
    const url = new URL(value.trim(), base)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null
  } catch {
    return null
  }
}

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }
export const escapeXml = (value: string) =>
  value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '')
    .replace(/[&<>"']/g, (char) => escapes[char])
