// Plusieurs réponses dans un seul fichier, lues par plage d'octets : le Worker n'a jamais à parser un gros JSON.

export type PackIndex = { blob: string; generatedAt: string; entries: Record<string, [start: number, length: number]> }

export function pack(name: string, entries: Record<string, string>, at = new Date()) {
  const encoder = new TextEncoder()
  const parts: Uint8Array[] = []
  const index: PackIndex = { blob: `${name}-${at.getTime()}.bin`, generatedAt: at.toISOString(), entries: {} }
  let offset = 0
  for (const [key, value] of Object.entries(entries)) {
    const bytes = encoder.encode(value)
    index.entries[key] = [offset, bytes.length]
    parts.push(bytes)
    offset += bytes.length
  }
  const blob = new Uint8Array(offset)
  for (const [key, part] of Object.keys(entries).map((key, i) => [key, parts[i]] as const))
    blob.set(part, index.entries[key][0])
  return { index, blob }
}

export const rangeOf = ([start, length]: [number, number]) => `bytes=${start}-${start + length - 1}`
