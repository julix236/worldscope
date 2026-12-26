import { describe, expect, it } from 'vitest'
import type { CountrySummary } from '../../api/types'
import { featureCenter, featureName, makeBoundaryPaths, resolveIso3, type GeoFeature } from './geo'

describe('resolveIso3', () => {
  it('résout France et Norvège malgré ISO_A3 = -99', () => {
    expect(resolveIso3({ ADMIN: 'France', ISO_A3: '-99', ISO_A3_EH: 'FRA', ADM0_A3: 'FRA' })).toBe('FRA')
    expect(resolveIso3({ ADMIN: 'Norway', ISO_A3: '-99', ISO_A3_EH: 'NOR', ADM0_A3: 'NOR' })).toBe('NOR')
  })

  it('privilégie ISO_A3 standard quand ADM0_A3 diffère', () => {
    expect(resolveIso3({ ADMIN: 'South Sudan', ISO_A3: 'SSD', ADM0_A3: 'SDS' })).toBe('SSD')
    expect(resolveIso3({ ADMIN: 'Palestine', ISO_A3: 'PSE', ADM0_A3: 'PSX' })).toBe('PSE')
    expect(resolveIso3({ ADMIN: 'Western Sahara', ISO_A3: 'ESH', ADM0_A3: 'SAH' })).toBe('ESH')
  })

  it('normalise les codes ADM0_A3 maison quand ISO_A3 vaut -99', () => {
    expect(resolveIso3({ ADMIN: 'Kosovo', ISO_A3: '-99', ISO_A3_EH: '-99', ADM0_A3: 'KOS' })).toBe('XKX')
    expect(resolveIso3({ ADMIN: 'Somaliland', ISO_A3: '-99', ISO_A3_EH: '-99', ADM0_A3: 'SOL' })).toBe('SOL')
  })

  it('retourne null si aucun code valide', () => {
    expect(resolveIso3(undefined)).toBeNull()
    expect(resolveIso3({ ISO_A3: '-99', ADM0_A3: '-99' })).toBeNull()
  })
})

describe('featureName et featureCenter', () => {
  const france: GeoFeature = {
    type: 'Feature',
    properties: {
      ADMIN: 'France',
      NAME_FR: 'France',
      ISO_A3: '-99',
      ADM0_A3: 'FRA',
      LABEL_X: 2.55,
      LABEL_Y: 46.7,
    },
    geometry: {
      type: 'MultiPolygon',
      coordinates: [
        [
          [
            [-54, 4],
            [-52, 4],
            [-52, 6],
            [-54, 6],
            [-54, 4],
          ],
        ],
        [
          [
            [-4, 42],
            [8, 42],
            [8, 51],
            [-4, 51],
            [-4, 42],
          ],
        ],
      ],
    },
  }

  it('utilise le nom de l’API pays quand disponible puis NAME_FR', () => {
    const map = new Map<string, CountrySummary>([
      ['FRA', { iso3: 'FRA', iso2: 'FR', name: 'France', flag: '🇫🇷', region: 'Europe', capital: 'Paris' }],
    ])
    expect(featureName(france, map)).toBe('France')
    expect(featureName(france)).toBe('France')
  })

  it('privilégie LABEL_X/LABEL_Y et sinon le plus grand polygone', () => {
    expect(featureCenter(france)).toEqual({ lat: 46.7, lng: 2.55 })

    const withoutLabel: GeoFeature = {
      ...france,
      properties: { ADMIN: 'France', ADM0_A3: 'FRA' },
    }
    expect(featureCenter(withoutLabel)).toEqual({ lat: 46.5, lng: 2 })
  })

  it('génère les tracés de frontières avec le code ISO3 résolu', () => {
    const paths = makeBoundaryPaths([france])
    expect(paths).toHaveLength(2)
    expect(paths[0].iso3).toBe('FRA')
    expect(paths[1].points[0]).toEqual({ lat: 42, lng: -4 })
  })
})
