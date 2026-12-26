import type { NewsEvent } from './news/types'

export type Country = { name: string; region: string; capital: string; population: string; risk: 'Élevé' | 'Modéré'; lat: number; lng: number; color: string; note: string; flag: string; iso3?: string }
export const demoCountries: Country[] = [
  { name: 'Ukraine', region: 'Europe de l’Est', capital: 'Kyiv', population: '36,7 M', risk: 'Élevé', lat: 48.38, lng: 31.17, color: '#c45649', note: 'Tensions sécuritaires persistantes et déplacements de population.', flag: '🇺🇦' },
  { name: 'Soudan', region: 'Afrique de l’Est', capital: 'Khartoum', population: '48,1 M', risk: 'Élevé', lat: 12.86, lng: 30.22, color: '#c45649', note: 'Crise humanitaire et accès aux services essentiels sous pression.', flag: '🇸🇩' },
  { name: 'Haïti', region: 'Caraïbes', capital: 'Port-au-Prince', population: '11,9 M', risk: 'Élevé', lat: 18.97, lng: -72.29, color: '#c45649', note: 'Instabilité politique et défis de sécurité publique.', flag: '🇭🇹' },
  { name: 'Taïwan', region: 'Asie de l’Est', capital: 'Taipei', population: '23,4 M', risk: 'Modéré', lat: 23.7, lng: 121, color: '#c18a3d', note: 'Enjeux diplomatiques régionaux et activité militaire accrue.', flag: '🇹🇼' },
  { name: 'République démocratique du Congo', region: 'Afrique centrale', capital: 'Kinshasa', population: '109,3 M', risk: 'Modéré', lat: -2.9, lng: 23.6, color: '#c18a3d', note: 'Déplacements internes et tensions dans l’est du pays.', flag: '🇨🇩' },
]
export const demoNews = [
  { time: '09:42', region: 'EUROPE', title: 'Les dirigeants européens se réunissent pour discuter de la sécurité régionale', source: 'Briefing WorldScope', tag: 'DIPLOMATIE', color: 'blue' },
  { time: '08:16', region: 'AFRIQUE', title: 'Les agences humanitaires alertent sur les besoins croissants au Soudan', source: 'Briefing WorldScope', tag: 'HUMANITAIRE', color: 'orange' },
  { time: '07:30', region: 'ASIE-PACIFIQUE', title: 'Nouveaux échanges diplomatiques autour des relations dans le détroit de Taïwan', source: 'Briefing WorldScope', tag: 'DIPLOMATIE', color: 'purple' },
  { time: 'HIER', region: 'AMÉRIQUES', title: 'Les pays des Caraïbes coordonnent une réponse régionale aux défis de sécurité', source: 'Briefing WorldScope', tag: 'SÉCURITÉ', color: 'red' },
]
export const demoEvents: NewsEvent[] = [
  {
    id:'e1', groupId:'demo-kyiv-talks', country:demoCountries[0], lat:50.45, lng:30.52, time:'09:42', type:'Diplomatie', category:'Diplomatie', severity:'Élevé', color:'#526fa8',
    title:'Scénario fictif : rencontre diplomatique à Kyiv', publishedAt:'2026-12-26T09:42:00Z', occurredAt:'2026-12-26T08:30:00Z', region:'Europe de l’Est',
    summary:'Scénario de démonstration uniquement : une délégation régionale tient une rencontre de travail à Kyiv. Aucun événement réel n’est rapporté par cette fiche.',
    sources:[{name:'Source de démonstration WorldScope',url:'https://example.org/worldscope-demo/sources/kyiv-talks',kind:'Fictive · aucune source originale réelle'}],
    articles:[{id:'e1-a1',title:'Compte rendu simulé de la rencontre',publishedAt:'2026-12-26T09:42:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/kyiv-talks-1'},{id:'e1-a2',title:'Repères simulés sur les participants',publishedAt:'2026-12-26T10:05:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/kyiv-talks-2'}],
    updates:[{at:'2026-12-26T09:42:00Z',text:'Fiche de démonstration créée.'},{at:'2026-12-26T10:05:00Z',text:'Ajout d’un second article fictif au même événement.'}],
    verification:{status:'Non vérifié · démonstration',explanation:'Contenu entièrement synthétique. Aucune source réelle n’a été consultée et aucun fait d’actualité n’est affirmé.'},
  },
  {
    id:'e2', groupId:'demo-sudan-aid', country:demoCountries[1], lat:15.5, lng:32.56, time:'08:16', type:'Humanitaire', category:'Humanitaire', severity:'Élevé', color:'#bd8742',
    title:'Scénario fictif : coordination logistique à Khartoum', publishedAt:'2026-12-25T18:16:00Z', occurredAt:'2026-12-25T16:00:00Z', region:'Afrique de l’Est',
    summary:'Scénario de démonstration uniquement : des acteurs humanitaires sont décrits comme coordonnant une réunion logistique. Ce résumé n’est pas un bulletin de situation réel.',
    sources:[{name:'Source de démonstration WorldScope',url:'https://example.org/worldscope-demo/sources/khartoum-logistics',kind:'Fictive · aucune source originale réelle'}],
    articles:[{id:'e2-a1',title:'Note logistique simulée',publishedAt:'2026-12-25T18:16:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/khartoum-logistics-1'},{id:'e2-a2',title:'Chronologie simulée de la réunion',publishedAt:'2026-12-25T18:40:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/khartoum-logistics-2'}],
    updates:[{at:'2026-12-25T18:16:00Z',text:'Fiche de démonstration créée.'},{at:'2026-12-25T18:40:00Z',text:'Ajout d’un article fictif lié au même événement.'}],
    verification:{status:'Non vérifié · démonstration',explanation:'Contenu entièrement synthétique. Aucune source réelle n’a été consultée et aucun fait d’actualité n’est affirmé.'},
  },
  {
    id:'e3', groupId:'demo-taiwan-dialogue', country:demoCountries[3], lat:25.03, lng:121.56, time:'07:30', type:'Diplomatie', category:'Diplomatie', severity:'Modéré', color:'#526fa8',
    title:'Scénario fictif : échange de délégations à Taipei', publishedAt:'2026-12-24T07:30:00Z', occurredAt:'2026-12-24T06:45:00Z', region:'Asie de l’Est',
    summary:'Scénario de démonstration uniquement : une rencontre de délégations est décrite à Taipei. Les participants et le déroulement sont fictifs.',
    sources:[{name:'Source de démonstration WorldScope',url:'https://example.org/worldscope-demo/sources/taipei-dialogue',kind:'Fictive · aucune source originale réelle'}],
    articles:[{id:'e3-a1',title:'Brève simulée sur la rencontre',publishedAt:'2026-12-24T07:30:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/taipei-dialogue-1'},{id:'e3-a2',title:'Contexte régional simulé',publishedAt:'2026-12-24T08:10:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/taipei-dialogue-2'}],
    updates:[{at:'2026-12-24T07:30:00Z',text:'Fiche de démonstration créée.'},{at:'2026-12-24T08:10:00Z',text:'Second article fictif regroupé sous cet événement.'}],
    verification:{status:'Non vérifié · démonstration',explanation:'Contenu entièrement synthétique. Aucune source réelle n’a été consultée et aucun fait d’actualité n’est affirmé.'},
  },
  {
    id:'e4', groupId:'demo-haiti-security', country:demoCountries[2], lat:18.54, lng:-72.34, time:'HIER', type:'Sécurité', category:'Sécurité', severity:'Élevé', color:'#b6584e',
    title:'Scénario fictif : exercice de coordination à Port-au-Prince', publishedAt:'2026-12-22T18:10:00Z', occurredAt:'2026-12-22T14:00:00Z', region:'Caraïbes',
    summary:'Scénario de démonstration uniquement : des services locaux sont décrits comme participant à un exercice de coordination. Il ne s’agit pas d’un compte rendu réel.',
    sources:[{name:'Source de démonstration WorldScope',url:'https://example.org/worldscope-demo/sources/port-au-prince-exercise',kind:'Fictive · aucune source originale réelle'}],
    articles:[{id:'e4-a1',title:'Résumé simulé de l’exercice',publishedAt:'2026-12-22T18:10:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/port-au-prince-exercise-1'},{id:'e4-a2',title:'Mise à jour simulée du suivi',publishedAt:'2026-12-22T19:00:00Z',sourceName:'Rédaction fictive WorldScope',url:'https://example.org/worldscope-demo/articles/port-au-prince-exercise-2'}],
    updates:[{at:'2026-12-22T18:10:00Z',text:'Fiche de démonstration créée.'},{at:'2026-12-22T19:00:00Z',text:'Ajout d’une mise à jour et d’un second article fictifs.'}],
    verification:{status:'Non vérifié · démonstration',explanation:'Contenu entièrement synthétique. Aucune source réelle n’a été consultée et aucun fait d’actualité n’est affirmé.'},
  },
]
export const demoTrend = [{ month: 'Jan', value: 42 }, { month: 'Fév', value: 48 }, { month: 'Mar', value: 45 }, { month: 'Avr', value: 57 }, { month: 'Mai', value: 53 }, { month: 'Juin', value: 64 }, { month: 'Juil', value: 59 }, { month: 'Août', value: 68 }]
