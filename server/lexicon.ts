/**
 * Vocabulaire d'actualité, « mot anglais:racines françaises ou anglaises » (formes repliées).
 * Sert seulement à rapprocher des titres de langues différentes.
 */
const vocabulary = `dead:mort,tue,kill,die,death,deces wound:bless,injur,hurt strike:frapp,strik,struck attack:attaqu,attent missile
drone truce:trev,ceasefir,cessez christmas:noel,christma flood:inond landslide:glissement,landslid
mudslide:coule,mudslid rain:pluie,diluv quake:seism,tremblement,earthquak soldier:soldat,militair,militar,troop,troup
 fire:incend retirement:retrait,retirem airport:aeroport block:bloqu
protest:manifest school:ecole hospital:hopita,hospita close:ferm,clos,shut bureau warship:navir war:guerr
election:electio,presidentiel,scrutin return:retour,retourn exile:exil expel:expuls arrest:arret,interpel,detain
prison:jail sentence:condamn,sentenc trial:proces judge:juge hostage:otag,hostag shoot:abatt,shot,fusillad
plane:avion,aircraf airspace:aerien,airspac violation:violat stampede:foule,bouscul,stamped
distribution:distribut outbreak:epidem,outbrea ebola cholera king:roi pope:pape pray:priere,prie ski
resort:station daughter:fill,daughte budget defence:defens,defenc deal:accord,agreem sanction oil:petrol gas:gaz
nuclear:nucleair chip:puc bill:loi,law minister:ministr,ministe premier storm:tempet snow:neig
heat:chaleur,canicul volcano:volcan,erupt shipwreck:naufrag,shipwre,capsiz migrant refugee:refugi,refuge
kidnap:enlev,abduct blast:explos bomb suspend:suspen party:parti opposition:opposit coup:putsch resign:demission
appoint:nomm,named crash:accident train bus bridge:pont debris:eclat,shrapne intercept visit summit:sommet
nato:otan un:onu embassy:ambassad,embass border:frontier putin:poutin netanyahu:netanyah zelensky:zelensk
hezbollah hamas houthi trump boko kim erdogan`

const prefixes = vocabulary
  .split(/\s+/)
  .flatMap((entry) => {
    const [word, roots = ''] = entry.split(':')
    return [word, ...roots.split(',').filter(Boolean)].map((root) => [root, word])
  })
  .sort((a, b) => b[0].length - a[0].length)

export function concept(word: string) {
  // Un préfixe court n'est admis que pour le mot lui-même ou une flexion simple (« roi », « rois »).
  return prefixes.find(
    ([prefix]) => word.startsWith(prefix) && (prefix.length > 4 || word.length <= prefix.length + 2),
  )?.[1]
}
