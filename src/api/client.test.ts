import { afterEach, describe, expect, it, vi } from 'vitest'
import { poll } from './client'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('poll', () => {
  it('partage un seul minuteur entre les abonnés', async () => {
    vi.useFakeTimers()
    const fetch = vi.fn(async () => new Response('[]'))
    vi.stubGlobal('fetch', fetch)
    const stops = [poll('/api/news', 1000), poll('/api/news', 1000), poll('/api/news', 1000)]
    await vi.advanceTimersByTimeAsync(3000)
    expect(fetch).toHaveBeenCalledTimes(3)
    stops.forEach((stop) => stop())
    await vi.advanceTimersByTimeAsync(3000)
    expect(fetch).toHaveBeenCalledTimes(3)
  })
})
