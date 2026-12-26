import { describe, expect, it } from 'vitest'
import { places } from '../../../server/geo.ts'
import { lawCounts } from '../../shell/nav'
import { legalDocuments, legalMatters } from './legalLibrary'
import { organizations } from './organizations'
import {
  buildLegalCitation,
  compareOrganizationMembers,
  findHighlightRanges,
  getLinkedDocumentsForOrganization,
  getLinkedOrganizationsForDocument,
  getRelatedDocuments,
  organizationsForCountry,
  siteCountryName,
} from './lawHelpers'

const NON_COUNTRY_REGION_CODES = new Set([
  'AC',
  'AN',
  'BU',
  'CP',
  'CS',
  'DD',
  'DG',
  'DY',
  'EA',
  'EU',
  'EZ',
  'FX',
  'HV',
  'IC',
  'NH',
  'QO',
  'RH',
  'SU',
  'TA',
  'TP',
  'UK',
  'UN',
  'VD',
  'XA',
  'XB',
  'YD',
  'YU',
  'ZR',
  'ZZ',
])

function buildCanonicalFrenchCountrySet(): Set<string> {
  const display = new Intl.DisplayNames(['fr'], { type: 'region' })
  const valid = new Set<string>()
  for (let i = 65; i <= 90; i += 1) {
    for (let j = 65; j <= 90; j += 1) {
      const code = String.fromCharCode(i) + String.fromCharCode(j)
      if (NON_COUNTRY_REGION_CODES.has(code)) continue
      const label = display.of(code)
      if (label && label !== code && !/^[A-Z]{2}$/.test(label)) {
        valid.add(label)
      }
    }
  }
  return valid
}

function assertHttpsUrl(rawUrl: string, context: string) {
  expect(rawUrl, `${context} doit commencer par https://`).toMatch(/^https:\/\/\S+$/)
  const parsed = new URL(rawUrl)
  expect(parsed.protocol, context).toBe('https:')
  expect(parsed.hostname.includes('.'), context).toBe(true)
}

describe('Intégrité des données — Droit international (legalLibrary & organizations)', () => {
  const validFrenchCountries = buildCanonicalFrenchCountrySet()
  const docIds = new Set(legalDocuments.map((doc) => doc.id))
  const orgIds = new Set(organizations.map((org) => org.id))
  const matterSet = new Set<string>(legalMatters)

  it('atteint les seuils requis (au moins 40 textes et au moins 25 organisations) et préserve les identifiants historiques', () => {
    expect(legalDocuments.length).toBeGreaterThanOrEqual(40)
    expect(organizations.length).toBeGreaterThanOrEqual(25)

    const historicalDocIds = [
      'un-charter',
      'icj-statute',
      'vclt-1969',
      'vclt-1986',
      'geneva-1949',
      'ap-i-1977',
      'ap-ii-1977',
      'iccpr-1966',
      'icescr-1966',
      'unc-los-1982',
      'rome-statute-1998',
      'genocide-convention-1948',
      'arsiwa-2001',
      'manila-1982',
      'hague-pacific-1907',
    ]
    for (const id of historicalDocIds) {
      expect(docIds.has(id), `identifiant historique manquant : ${id}`).toBe(true)
    }

    const historicalOrgIds = [
      'un',
      'eu',
      'au',
      'nato',
      'wto',
      'icj',
      'icc',
      'coe',
      'asean',
      'oas',
      'who',
      'unesco',
      'osce',
    ]
    for (const id of historicalOrgIds) {
      expect(orgIds.has(id), `organisation historique manquante : ${id}`).toBe(true)
    }
  })

  it('garantit l’unicité des identifiants et la complétude des champs de legalDocuments', () => {
    expect(docIds.size).toBe(legalDocuments.length)
    for (const doc of legalDocuments) {
      expect(doc.id).toMatch(/^[a-z0-9-]+$/)
      expect(doc.title.trim().length).toBeGreaterThan(5)
      expect(doc.date.trim().length).toBeGreaterThan(4)
      expect(doc.institution.trim().length).toBeGreaterThan(3)
      expect(matterSet.has(doc.matter), `matière invalide sur ${doc.id}`).toBe(true)
      expect(doc.status.trim().length).toBeGreaterThan(10)
      expect(doc.summary.trim().length).toBeGreaterThan(40)
      expect(doc.importantArticles.length, `articles manquants sur ${doc.id}`).toBeGreaterThanOrEqual(3)

      if (doc.entryIntoForce !== undefined) {
        expect(doc.entryIntoForce, `format entryIntoForce sur ${doc.id}`).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(Number.isNaN(Date.parse(doc.entryIntoForce))).toBe(false)
        if (doc.adoptedYear) {
          expect(Number(doc.entryIntoForce.slice(0, 4))).toBeGreaterThanOrEqual(doc.adoptedYear)
        }
      }
    }
  })

  it('garantit l’unicité des identifiants et la complétude des listes de membres dans organizations', () => {
    expect(orgIds.size).toBe(organizations.length)
    for (const org of organizations) {
      expect(org.id).toMatch(/^[a-z0-9-]+$/)
      expect(org.name.trim().length).toBeGreaterThan(2)
      expect(org.acronym.trim().length).toBeGreaterThan(1)
      expect(org.headquarters.trim().length).toBeGreaterThan(3)
      expect(org.presentation.trim().length).toBeGreaterThan(30)
      expect(org.memberSummary.trim().length).toBeGreaterThan(15)
      expect(org.missions.length).toBeGreaterThan(0)
      expect(org.structure.length).toBeGreaterThan(0)
      expect(org.foundingTexts.length).toBeGreaterThan(0)
      expect(org.publications.length).toBeGreaterThan(0)
      expect(org.decisions.length).toBeGreaterThan(0)
      expect(org.memberCountryNames.length, `liste de membres vide sur ${org.id}`).toBeGreaterThan(0)
    }
  })

  it('vérifie la validité de toutes les références croisées entre textes et organisations', () => {
    for (const doc of legalDocuments) {
      for (const orgId of doc.organizationIds) {
        expect(orgIds.has(orgId), `${doc.id} référence une organisation inconnue : ${orgId}`).toBe(true)
      }
      for (const relId of doc.relatedDocumentIds ?? []) {
        expect(relId).not.toBe(doc.id)
        expect(docIds.has(relId), `${doc.id} référence un texte inconnu : ${relId}`).toBe(true)
      }
    }

    for (const org of organizations) {
      for (const relDocId of org.relatedDocumentIds ?? []) {
        expect(docIds.has(relDocId), `${org.id} référence un texte inconnu : ${relDocId}`).toBe(true)
      }
    }
  })

  it('impose des URLs https valides sur tous les textes, décisions et liens institutionnels', () => {
    for (const doc of legalDocuments) {
      assertHttpsUrl(doc.officialText, `doc:${doc.id}:officialText`)
      for (const decision of doc.decisions) {
        assertHttpsUrl(decision.url, `doc:${doc.id}:decision:${decision.title}`)
      }
    }

    for (const org of organizations) {
      assertHttpsUrl(org.membersUrl, `org:${org.id}:membersUrl`)
      assertHttpsUrl(org.newsUrl, `org:${org.id}:newsUrl`)
      for (const link of [...org.foundingTexts, ...org.publications, ...org.decisions]) {
        assertHttpsUrl(link.url, `org:${org.id}:link:${link.label}`)
      }
    }
  })

  it('valide que tous les noms de pays appartiennent au référentiel français Intl.DisplayNames("fr") sans doublon', () => {
    for (const org of organizations) {
      const unique = new Set(org.memberCountryNames)
      expect(unique.size, `doublons de membres dans ${org.id}`).toBe(org.memberCountryNames.length)
      for (const countryName of org.memberCountryNames) {
        expect(
          validFrenchCountries.has(countryName),
          `nom de pays non conforme à Intl.DisplayNames('fr') dans org:${org.id} -> "${countryName}"`,
        ).toBe(true)
      }
    }

    for (const doc of legalDocuments) {
      const unique = new Set(doc.countryNames)
      expect(unique.size, `doublons de pays dans doc:${doc.id}`).toBe(doc.countryNames.length)
      for (const countryName of doc.countryNames) {
        expect(
          validFrenchCountries.has(countryName),
          `nom de pays non conforme à Intl.DisplayNames('fr') dans doc:${doc.id} -> "${countryName}"`,
        ).toBe(true)
      }
    }
  })

  it('vérifie l’exactitude des effectifs institutionnels clés (état fin 2026)', () => {
    const countOf = (id: string) => organizations.find((org) => org.id === id)?.memberCountryNames.length
    expect(countOf('un')).toBe(193)
    expect(countOf('eu')).toBe(27)
    expect(countOf('au')).toBe(55)
    expect(countOf('nato')).toBe(32)
    expect(countOf('coe')).toBe(46)
    expect(countOf('ecthr')).toBe(46)
    expect(countOf('asean')).toBe(11)
    expect(countOf('ecowas')).toBe(12)
    expect(countOf('aes')).toBe(3)
    expect(countOf('oecd')).toBe(38)
    expect(countOf('opec')).toBe(11)
    expect(countOf('efta')).toBe(4)
    expect(countOf('icc')).toBe(125)
    expect(countOf('pca')).toBe(129)
    expect(countOf('iaea')).toBe(182)
    expect(countOf('ilo')).toBe(187)
    expect(countOf('world-bank')).toBe(189)
    expect(countOf('imf')).toBe(191)
    expect(countOf('interpol')).toBe(196)
    expect(countOf('commonwealth')).toBe(56)
  })
})

describe('Fonctions analytiques et recherche plein texte (lawHelpers)', () => {
  it('détecte les plages de surlignage sans sensibilité à la casse ni aux accents', () => {
    const text = 'Conventions de Genève et prévention du crime de génocide'
    const ranges = findHighlightRanges(text, 'geneve genocide')
    expect(ranges).toHaveLength(2)
    expect(text.slice(ranges[0][0], ranges[0][1])).toBe('Genève')
    expect(text.slice(ranges[1][0], ranges[1][1])).toBe('génocide')
  })

  it('compare exactement les membres entre deux organisations (UE/CoE et CEDEAO/AES)', () => {
    const eu = organizations.find((o) => o.id === 'eu')!
    const coe = organizations.find((o) => o.id === 'coe')!
    const euVsCoe = compareOrganizationMembers(eu, coe)
    expect(euVsCoe.shared).toHaveLength(27)
    expect(euVsCoe.onlyA).toHaveLength(0)
    expect(euVsCoe.onlyB).toHaveLength(19)

    const ecowas = organizations.find((o) => o.id === 'ecowas')!
    const aes = organizations.find((o) => o.id === 'aes')!
    const ecowasVsAes = compareOrganizationMembers(ecowas, aes)
    expect(ecowasVsAes.shared).toHaveLength(0)
    expect(ecowasVsAes.unionCount).toBe(15)
  })

  it('retrouve les appartenances multilatérales d’un pays et les relations bidirectionnelles', () => {
    const franceOrgs = organizationsForCountry('France').map((org) => org.id)
    expect(franceOrgs).toEqual(expect.arrayContaining(['un', 'eu', 'nato', 'g7', 'g20', 'oecd', 'coe', 'oif']))
    expect(franceOrgs).not.toContain('asean')
    expect(franceOrgs).not.toContain('aes')

    const bbnj = legalDocuments.find((doc) => doc.id === 'bbnj-2023')!
    expect(getRelatedDocuments(bbnj).map((d) => d.id)).toContain('unc-los-1982')
    expect(getLinkedOrganizationsForDocument(bbnj).map((o) => o.id)).toContain('itlos')

    const itlos = organizations.find((org) => org.id === 'itlos')!
    expect(getLinkedDocumentsForOrganization(itlos).map((d) => d.id)).toEqual(
      expect.arrayContaining(['unc-los-1982', 'bbnj-2023']),
    )
    expect(buildLegalCitation(bbnj)).toContain(bbnj.officialText)
  })
})

it('relie les noms Intl du corpus à ceux des fiches pays', () => {
  const siteNames = new Set([...places.values()].map((place) => place.name))
  const unknown = new Set(
    organizations.flatMap((org) => org.memberCountryNames).filter((name) => !siteNames.has(siteCountryName(name))),
  )
  // Absents du répertoire local ; les trois premiers viennent de la Banque mondiale sous leur nom Intl.
  expect([...unknown].sort()).toEqual(
    ['Aruba', 'Curaçao', 'Saint-Martin (partie néerlandaise)', 'Niue', 'Îles Cook'].sort(),
  )
})

describe('menu', () => {
  it('affiche les effectifs réels', () => {
    expect(lawCounts).toEqual({ organisations: organizations.length, droit: legalDocuments.length })
  })
})
