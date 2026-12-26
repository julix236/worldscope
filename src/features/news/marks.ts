import { useStored } from '../../lib/storage'
import { NOTES_KEY } from './backup'

const noIds: string[] = []
const noNotes: Record<string, string> = {}

export function useReadEvents() {
  const [ids, setIds] = useStored('worldscope-news-read-v1', noIds)
  const setRead = (targets: string[], read: boolean) =>
    setIds((current) => {
      const others = current.filter((id) => !targets.includes(id))
      return read ? [...targets, ...others].slice(0, 2000) : others
    })
  return { read: new Set(ids), setRead }
}

export const useNotes = () => useStored(NOTES_KEY, noNotes)
