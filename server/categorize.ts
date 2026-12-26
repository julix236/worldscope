import type { NewsCategory } from '../src/api/types.ts'
import { fold } from './text.ts'

export const categoryColors: Record<NewsCategory, string> = {
  Diplomatie: '#526fa8',
  Humanitaire: '#bd8742',
  Sécurité: '#b6584e',
  Politique: '#7780a8',
  Économie: '#688c72',
  Environnement: '#579b98',
  Autre: '#819087',
}

export const categories = Object.keys(categoryColors) as NewsCategory[]

const words = (list: string) => new RegExp(`\\b(?:${list.trim().replace(/\s*\n\s*/g, '|')})\\b`, 'g')

// Ordre = priorité à score égal. Texte replié (sans accents) ; \w* couvre les flexions.
const rules: [NewsCategory, RegExp][] = [
  [
    'Sécurité',
    words(`
      attaqu\\w*|attack\\w*|attentats?|frappes?|air ?strikes?|strikes? (?:kill|hit|on)\\w*|missiles?|roquettes?|rockets?
      guerres?|wars?|warfare|combats?|fighting|fighters?|combattants?|troops?|troupes|soldats?|soldiers?|army|armee
      militaires?|military|militias?|milices?|bombard\\w*|bomb\\w*|drones?|explosions?|blasts?|shell\\w*|artillerie
      terroris\\w*|jihadist\\w*|djihadist\\w*|insurg\\w*|rebel\\w*|gunm[ae]n|shoot\\w*|shot dead|fusillades?|tirs?
      tue\\w*|killed|kills|killing\\w*|assassin\\w*|meurtr\\w*|murder\\w*|hostages?|otages?|kidnap\\w*|enlev\\w*
      nucleaires?|nuclear|weapons?|armes?|offensives?|invasion|invad\\w*|affrontements?|clash\\w*|violences?|violence
      raids?|sous marins?|submarines?|warships?|cyberattaqu\\w*|cyberattack\\w*|espion\\w*|spy|spies|spying|hezbollah|hamas`),
  ],
  [
    'Diplomatie',
    words(`
      diplomat\\w*|negotiat\\w*|negoci\\w*|pourparlers?|talks|sommet|summit|treves?|truces?|cessez le feu|cease ?fires?
      traites?|treaty|treaties|sanctions?|ambassad\\w*|embass\\w*|foreign minister|ministre des affaires etrangeres
      peace (?:deal|plan|talks|agreement|process)|plan de paix|accord de paix|accords? (?:avec|entre|sur)|bilateral\\w*
      security council|conseil de securite|assemblee generale|general assembly|visite officielle|state visit
      cour internationale|international court|cour penale|criminal court|icc|cpi|icj|cij|mediat\\w*|souverainete|sovereignty
      resolution de l onu|un resolution|recognition of|reconnaissance de l etat`),
  ],
  [
    'Humanitaire',
    words(`
      humanitair\\w*|humanitarian|refugies?|refugees?|deplaces|displaced|displacement|migrants?|asylum|asile|famines?
      hunger|malnutrition|faim|epidemi\\w*|cancer|outbreaks?|ebola|cholera|mpox|rougeole|measles|polio|virus|vaccin\\w*
      secours|rescue\\w*|aide (?:alimentaire|d urgence)|food aid|aid (?:workers?|agenc\\w+|convoys?|cuts?|groups?)
      droits humains|droits de l homme|human rights|civil\\w* (?:casualt|suffer)\\w*|torture|traite des|trafficking
      croix rouge|red cross|unicef|hcr|unhcr|msf|naufrages?|shipwrecks?|sante|health|hopita\\w*|hospitals?`),
  ],
  [
    'Environnement',
    words(`
      inondations?|floods?|flooding|climat\\w*|climate|tempetes?|storms?|secheresses?|droughts?|incendies? (?:de foret|geant)\\w*
      wildfires?|bushfires?|feux de foret|glissements? de terrain|landslides?|seismes?|earthquakes?|quakes?|tremblement de terre
      ouragans?|hurricanes?|cyclones?|typhons?|typhoons?|el nino|la nina|canicules?|heatwaves?|heat wave|volcan\\w*|erupt\\w*
      tsunamis?|biodiversit\\w*|deforestation|pollution|glaciers?|emissions? (?:de|carbon|cuts?|of)|carbon\\w*|especes|wildlife|environnement\\w*
      environmental|pluies|rains?|rainfall|snow\\w*|neige|avalanches?|cop\\d\\d|oceans?`),
  ],
  [
    'Politique',
    words(`
      elections?|elector\\w*|electoral\\w*|vot(?:e|es|ers?|ing|ent|ants?)|scrutin|referendums?|president\\w*|gouvernement\\w*
      government\\w*|parlement\\w*|parliament\\w*|senat|senate|congress|depute\\w*|lawmakers?|legislat\\w*|ministres?
      ministers?|prime minister|premier|coalition|opposition|coup|putsch|junte|junta|manifest\\w*|protest\\w*
      politi\\w*|constitution\\w*|censure|democrat\\w*|republicans?|republicains?|parti|party|partis|parties|mayors?|maire
      proces|trial|sentenced|condamn\\w*|supreme court|cour supreme|corruption|press freedom|liberte de la presse|arrest\\w*|prison\\w*|jail\\w*|loi|law|bill`),
  ],
  [
    'Économie',
    words(`
      econom\\w*|commerc\\w*|trade|tariffs?|droits de douane|petrole|petrolier\\w*|oil|gaz|gas|energ\\w*|inflation
      dettes?|debts?|marches? (?:financiers?|boursiers?)|stock\\w*|bourses?|markets?|banques?|banks?|banking|fmi|imf|omc|wto
      croissance|growth|recession|gdp|pib|budgets?|chomage|unemployment|industri\\w*|entreprises?|compan(?:y|ies)|business
      investi\\w*|invest\\w*|exports?|exportations?|imports?|importations?|prix|prices?|dollars?|euros?|monnaie|currency
      agricol\\w*|agricult\\w*|appellations?|fromages?|cheeses?|emplois?|jobs|usines?|factor(?:y|ies)|minerais|minerals|semi ?conducteurs?|chips?|bitcoin|crypto\\w*|milliards|billion`),
  ],
  // Sport, culture et société : en dernier, une fusillade dans un festival reste un fait de sécurité.
  [
    'Autre',
    words(`
      foot|football\\w*|soccer|basket\\w*|rugby|cricket|tennis|handball|marathon|runner|cyclis\\w*|athlet\\w*|olympi\\w*|fifa|uefa|nba
      coupe du monde|world cup|coupe d afrique|ligue des champions|champions league|championnats?|championships?|joueu(?:r|rs|se|ses)
      clubs?|real madrid|entraineurs?|coach|cinema|films?|movies?|netflix|streaming|chanteu\\w*|chansons?|singers?|songs?|albums?|concerts?
      festivals?|musees?|museums?|microdramas?|pere noel|santa|father christmas|norad|gastronom\\w*|recettes de cuisine|panettone
      influenceu\\w*|influencers?|celebrit\\w*`),
  ],
]

// « Guerre des prix », « trade war » : du commerce, pas un conflit armé.
const tradeWar =
  /\b(?:(?:guerres?|treves?) (?:commerciales?|tarifaires?|douanieres?)|guerres? des (?:prix|tarifs|taxes|puces|monnaies|fromages?)|(?:trade|tariff|price|currency|chip|ev|cheese) (?:wars?|truces?))\b/g
const figurative =
  /\b(?:guerres? des (?:etoiles|mots|egos|nerfs|chefs)|star wars|culture wars?|ratings (?:war|battle)s?)\b/g
const prepare = (text: string) => fold(text).replace(tradeWar, 'commerce').replace(figurative, ' ')

export function categorize(title: string, summary: string, tags = '', fallback: NewsCategory = 'Autre'): NewsCategory {
  const texts: [string, number][] = [
    [prepare(title), 3],
    [prepare(summary), 1],
    [prepare(tags), 1],
  ]
  let best = fallback
  let top = 0
  for (const [category, pattern] of rules) {
    let score = 0
    for (const [text, weight] of texts) score += weight * Math.min(3, new Set(text.match(pattern)).size)
    if (score > top) {
      top = score
      best = category
    }
  }
  return best
}
