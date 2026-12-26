import { describe, expect, it } from 'vitest'
import { pack, rangeOf } from './pack.ts'

describe('pack', () => {
  it('retrouve chaque entrée par sa plage d’octets, accents compris', () => {
    const { index, blob } = pack('live', { a: '{"nom":"Sénégal"}', b: '[1]' })
    for (const [key, value] of [
      ['a', '{"nom":"Sénégal"}'],
      ['b', '[1]'],
    ]) {
      const [start, end] = rangeOf(index.entries[key]).slice(6).split('-').map(Number)
      expect(new TextDecoder().decode(blob.slice(start, end + 1))).toBe(value)
    }
  })
})
