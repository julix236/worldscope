import { useEffect, useMemo, useRef, useState } from 'react'
import Globe, { type GlobeMethods } from 'react-globe.gl'
import { ArrowUpRight, ChevronDown, Crosshair, LocateFixed, RotateCcw, Settings2, List, Layers3, X } from 'lucide-react'
import { demoCountries, type Country } from './data'
import type { NewsEvent } from './news/types'

type Feature = { type: string; properties?: { ADMIN?: string; NAME?: string; ADM0_A3?: string }; geometry?: { coordinates: unknown } }
type BoundaryPath = { points: { lat: number; lng: number }[]; countryName: string; color: string }
type MapFilter = 'Tout afficher' | 'Conflits armés' | 'Droit & Sanctions' | 'Humanitaire' | 'Territoires & Détroits'
type MapLayer = 'Enquêtes CPI/CIJ' | 'Détroits maritimes' | 'Frontières contestées' | 'Climat & Ressources'
const mapFilters: { name: MapFilter; color?: string }[] = [
  { name: 'Tout afficher' }, { name: 'Conflits armés', color: '#C83E37' }, { name: 'Droit & Sanctions', color: '#1B365D' },
  { name: 'Humanitaire', color: '#D9822B' }, { name: 'Territoires & Détroits', color: '#3A7D8C' },
]
const mapLayers: MapLayer[] = ['Enquêtes CPI/CIJ', 'Détroits maritimes', 'Frontières contestées', 'Climat & Ressources']
const layerTerms: Record<MapLayer, RegExp> = {
  'Enquêtes CPI/CIJ': /\b(cpi|cij|icc|icj|cour pénale|cour internationale de justice|enquête judiciaire)\b/i,
  'Détroits maritimes': /\b(détroit|détroits|maritime|navigation|bosphore|suez|bab el-mandeb|taïwan)\b/i,
  'Frontières contestées': /\b(frontière|frontières|territoire contesté|délimitation|souveraineté|annexion)\b/i,
  'Climat & Ressources': /\b(climat|climatique|environnement|ressource|ressources|énergie|eau|pétrole)\b/i,
}
const geoUrl = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson'
function centerOf(feature: Feature) {
  const points: number[][] = []
  const visit = (value: unknown) => { if (!Array.isArray(value)) return; if (typeof value[0] === 'number' && typeof value[1] === 'number') points.push(value as number[]); else value.forEach(visit) }
  visit(feature.geometry?.coordinates)
  if (!points.length) return { lat: 20, lng: 0 }
  const lngs = points.map(p => p[0]); const lats = points.map(p => p[1])
  return { lat: (Math.min(...lats) + Math.max(...lats)) / 2, lng: (Math.min(...lngs) + Math.max(...lngs)) / 2 }
}
function matchCountry(feature: Feature) {
  const name = feature.properties?.ADMIN ?? feature.properties?.NAME ?? 'Pays sélectionné'
  const normalize=(value:string)=>value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'')
  const key = normalize(name)
  const aliases:Record<string,string>={sudan:'Soudan',taiwan:'Taïwan',democraticrepublicofthecongo:'République démocratique du Congo',democraticrepublicofthecongoformerclyaire:'République démocratique du Congo'}
  const aliased=aliases[key]
  if(aliased)return demoCountries.find(c=>c.name===aliased)
  return demoCountries.find(c => normalize(c.name)===key || key.includes(normalize(c.name)) || normalize(c.name).includes(key))
}
function makeBoundaryPaths(features: Feature[]): BoundaryPath[] {
  return features.flatMap(feature => {
    const name = feature.properties?.ADMIN ?? feature.properties?.NAME ?? 'Pays sélectionné'
    const sample = matchCountry(feature)
    const paths: BoundaryPath[] = []
    const collect = (value: unknown) => {
      if (!Array.isArray(value)) return
      if (Array.isArray(value[0]) && typeof value[0][0] === 'number' && typeof value[0][1] === 'number') {
        const points = (value as number[][]).map(([lng, lat]) => ({ lat, lng }))
        if (points.length > 1) paths.push({ points, countryName: sample?.name ?? name, color: sample?.color ?? '#64615c' })
        return
      }
      value.forEach(collect)
    }
    collect(feature.geometry?.coordinates)
    return paths
  })
}
export function GlobeExplorer({ events, onCountry, onEventSelect, onOpenWatch, onFilteredEventsChange, selectedCountry, selectedEvent }: { events: NewsEvent[]; onCountry: (country: Country | null) => void; onEventSelect: (event: NewsEvent) => void; onOpenWatch: () => void; onFilteredEventsChange: (events: NewsEvent[]) => void; selectedCountry: Country | null; selectedEvent: NewsEvent | null }) {
  const globe = useRef<GlobeMethods | undefined>(undefined)
  const host = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 720, height: 500 })
  const [features, setFeatures] = useState<Feature[]>([])
  const [globeReady,setGlobeReady]=useState(false)
  const [error, setError] = useState(false)
  const [hoveredCountry,setHoveredCountry]=useState<string|null>(null)
  const [activeFilter,setActiveFilter]=useState<MapFilter>('Tout afficher')
  const [period,setPeriod]=useState<'7j'|'30j'|'Année'>('7j')
  const [layersOpen,setLayersOpen]=useState(false)
  const [enabledLayers,setEnabledLayers]=useState<MapLayer[]>(mapLayers)
  const boundaryPaths=useMemo(()=>makeBoundaryPaths(features),[features])
  const eventCategories=useMemo(()=>[...new Set(events.filter(event=>event.lat!==undefined&&event.lng!==undefined).map(event=>event.category))].sort((a,b)=>a.localeCompare(b,'fr')),[events])
  const filteredEvents=useMemo(()=>{
    const now=Date.now()
    const days=period==='7j'?7:period==='30j'?30:365
    return events.filter(event=>{
      if(Date.parse(event.publishedAt)<now-days*86400000)return false
      const text=`${event.title} ${event.summary} ${event.sources.map(source=>source.name).join(' ')}`
      const inCategory=activeFilter==='Tout afficher'
        || activeFilter==='Conflits armés'&&event.category==='Sécurité'
        || activeFilter==='Droit & Sanctions'&&layerTerms['Enquêtes CPI/CIJ'].test(text)
        || activeFilter==='Humanitaire'&&event.category==='Humanitaire'
        || activeFilter==='Territoires & Détroits'&&(layerTerms['Détroits maritimes'].test(text)||layerTerms['Frontières contestées'].test(text))
      const layerMatches=mapLayers.filter(layer=>layerTerms[layer].test(text))
      return inCategory&&layerMatches.every(layer=>enabledLayers.includes(layer))
    })
  },[events,activeFilter,period,enabledLayers])
  const visibleEvents=useMemo(()=>filteredEvents.filter(event=>event.lat!==undefined&&event.lng!==undefined),[filteredEvents])
  useEffect(()=>onFilteredEventsChange(filteredEvents),[filteredEvents,onFilteredEventsChange])
  const toggleLayer=(layer:MapLayer)=>setEnabledLayers(current=>current.includes(layer)?current.filter(item=>item!==layer):[...current,layer])
  useEffect(() => { const el=host.current; if (!el) return; const update=()=>setSize({width:Math.max(el.clientWidth,300),height:Math.max(el.clientHeight,350)}); update(); const ro=new ResizeObserver(update); ro.observe(el); return()=>ro.disconnect() }, [])
  useEffect(() => { const controller = new AbortController(); fetch(geoUrl, { signal: controller.signal }).then(r => { if (!r.ok) throw new Error('geojson'); return r.json() }).then(d => setFeatures(d.features ?? [])).catch(e => { if (e.name !== 'AbortError') setError(true) }); return () => controller.abort() }, [])
  useEffect(() => {
    if (!globeReady) return
    const controls = globe.current?.controls()
    const radius = globe.current?.getGlobeRadius()
    if (controls && radius) {
      // Keep wheel/trackpad zoom from pushing the camera down to the globe surface.
      controls.minDistance = radius * 2.55
      controls.maxDistance = radius * 5
      controls.update()
    }
    if (selectedEvent) {
      if (selectedEvent.lat !== undefined && selectedEvent.lng !== undefined) globe.current?.pointOfView({ lat: selectedEvent.lat, lng: selectedEvent.lng, altitude: 1.95 }, 850)
    } else if (selectedCountry) {
      globe.current?.pointOfView({ lat: selectedCountry.lat, lng: selectedCountry.lng, altitude: 2 }, 560)
    } else {
      globe.current?.pointOfView({ lat: 20, lng: 0, altitude: 2.1 }, 560)
    }
  }, [selectedCountry, selectedEvent, globeReady])
  const focusCountry=(country:Country)=>{ if(selectedCountry?.name===country.name) globe.current?.pointOfView({lat:country.lat,lng:country.lng,altitude:2},560); onCountry(country) }
  const select = (feature: Feature) => {
    const sample = matchCountry(feature)
    const name = feature.properties?.ADMIN ?? feature.properties?.NAME ?? 'Pays sélectionné'
    const center = sample ?? centerOf(feature)
    focusCountry(sample ? {...sample,iso3:feature.properties?.ADM0_A3} : { name, region: 'Fiche pays', capital: 'À renseigner', population: 'À renseigner', risk: 'Modéré', ...center, color: '#567e82', note: 'Une fiche détaillée sera disponible lorsque des données vérifiées seront connectées.', flag: '🌐', iso3:feature.properties?.ADM0_A3 })
  }
  const isSelected=(raw:object)=>matchCountry(raw as Feature)?.name===selectedCountry?.name
  const isHovered=(raw:object)=>{const f=raw as Feature;return (f.properties?.ADMIN??f.properties?.NAME??'')===hoveredCountry}
  return <section className="globe-section">
    <header className="globe-heading"><div><div className="section-kicker"><span className="live-dot"/> OBSERVATOIRE MONDIAL <span className="kicker-divider">/</span> 24 SITUATIONS SUIVIES</div><h1>Le monde, en perspective.</h1><p>Explorez les dynamiques internationales sur le globe.</p></div><div className="globe-mode"><span className="globe-mode-icon"><Crosshair size={15}/></span><span>EXPLORATION<br/><b>MODE INTERACTIF</b></span></div></header>
    <div className="globe-workspace"><div className="globe-control-bar"><div className="globe-filters" role="group" aria-label="Filtrer les événements cartographiques">{mapFilters.map(filter=><button key={filter.name} className={activeFilter===filter.name?'enabled':''} aria-pressed={activeFilter===filter.name} onClick={()=>setActiveFilter(filter.name)}><i className="event-dot" style={{background:filter.color??'#787570'}}/>{filter.name}</button>)}</div><div className="globe-control-tools"><div className="map-layers-control"><button className="map-layers-trigger" aria-expanded={layersOpen} aria-haspopup="true" onClick={()=>setLayersOpen(open=>!open)}><Layers3 size={14}/>Calques<ChevronDown size={12}/></button>{layersOpen&&<div className="map-layers-menu" role="group" aria-label="Calques cartographiques">{mapLayers.map(layer=>{const count=events.filter(event=>layerTerms[layer].test(`${event.title} ${event.summary} ${event.sources.map(source=>source.name).join(' ')}`)).length;return <label key={layer}><input type="checkbox" checked={enabledLayers.includes(layer)} onChange={()=>toggleLayer(layer)}/><span>{layer}</span><small>{count}</small></label>})}<p>Affichage limité aux publications du flux qui mentionnent ces thèmes.</p></div>}</div><label className="map-period-control"><span>Période</span><select aria-label="Période cartographique" value={period} onChange={event=>setPeriod(event.target.value as '7j'|'30j'|'Année')}><option value="7j">7j</option><option value="30j">30j</option><option value="Année">Année</option></select></label><span className="live-label"><i/> Flux RSS · France 24</span><button aria-label="Préférences de veille" title="Préférences de veille" onClick={onOpenWatch}><Settings2 size={15}/></button><button aria-label="Vue monde" title="Recentrer la vue carte" onClick={()=>globe.current?.pointOfView({lat:20,lng:0,altitude:2.1},900)}><Crosshair size={15}/></button><button aria-label="Ouvrir la liste des événements" title="Ouvrir la liste des événements" onClick={()=>events[0]&&onEventSelect(events[0])}><List size={15}/></button></div></div><div className="globe-canvas-wrap" ref={host}><Globe ref={globe} width={size.width} height={size.height} backgroundColor="rgba(0,0,0,0)" globeImageUrl="https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg" bumpImageUrl="https://unpkg.com/three-globe/example/img/earth-topology.png" polygonsData={features} polygonCapColor={(raw: object) => { const c=matchCountry(raw as Feature); return isSelected(raw)?'#64a58b99':isHovered(raw)?'#88b5a377':c ? `${c.color}7a` : 'rgba(248,250,247,0.015)' }} polygonSideColor={()=>'rgba(63,102,105,0.11)'} polygonStrokeColor={()=>'rgba(0,0,0,0)'} polygonAltitude={0.002} polygonsTransitionDuration={0} onPolygonHover={(raw:object|null)=>setHoveredCountry(raw?((raw as Feature).properties?.ADMIN??(raw as Feature).properties?.NAME??null):null)} onPolygonClick={(raw: object)=>select(raw as Feature)} pointsData={visibleEvents} pointLat="lat" pointLng="lng" pointColor="color" pointRadius={0.5} pointAltitude={0.025} pointsMerge={false} onPointClick={(raw: object)=>onEventSelect(raw as NewsEvent)} pointLabel={(raw: object)=>`${(raw as NewsEvent).title} · publié ${new Date((raw as NewsEvent).publishedAt).toLocaleDateString('fr-FR')} · France 24`} pathsData={boundaryPaths} pathPoints="points" pathPointLat="lat" pathPointLng="lng" pathColor={(raw: object)=>{const path=raw as BoundaryPath;return path.countryName===selectedCountry?.name?path.color:'rgba(39,39,36,0.68)'}} pathPointAlt={0.004} pathResolution={2} pathStroke={null} pathTransitionDuration={0} onGlobeReady={()=>setGlobeReady(true)} enablePointerInteraction />
      <div className="globe-status"><span className="status-orbit"/> Globe interactif <i/> Frontières nationales <i/> Publications du flux France 24</div><div className="globe-hud"><button onClick={()=>globe.current?.pointOfView({lat:20,lng:0,altitude:2.1},900)} title="Revenir à la vue mondiale"><LocateFixed size={16}/></button><button onClick={()=>globe.current?.pointOfView({lat:20,lng:0,altitude:2.1},700)} title="Réinitialiser rotation et zoom"><RotateCcw size={15}/></button></div><div className="globe-legend"><b>LÉGENDE</b>{eventCategories.map(type=><span key={type}><i className="event-dot" style={{background:events.find(event=>event.category===type)?.color}}/>{type}</span>)}</div><article className="globe-situation-card"><span>POINT DE SITUATION</span>{selectedEvent ? <><b>{selectedEvent.title}</b><p>{selectedEvent.summary}</p><small>{selectedEvent.country?.name ?? selectedEvent.region} · {new Date(selectedEvent.publishedAt).toLocaleDateString('fr-FR')} · {selectedEvent.sources[0]?.name ?? 'Source non indiquée'}</small></> : <><b>Observation du flux international</b><p>Sélectionnez une publication pour consulter son résumé, sa date et sa source.</p><small>Référence à consulter · Charte des Nations unies, art. 2(3)</small></>}</article>{!features.length && <div className="globe-load">{error?'Les frontières n’ont pas pu être chargées.':'Préparation des frontières…'}</div>}</div></div>
  </section>
}
export function CountryDrawer({ country, close }: { country: Country; close: () => void }) { return <aside className="country-drawer"><button className="drawer-close" onClick={close} aria-label="Fermer la fiche"><X size={17}/></button><div className="drawer-kicker">FICHE PAYS <span>· DÉMONSTRATION</span></div><div className="drawer-country-title"><div><h2>{country.name}</h2><p>{country.region}</p></div></div><span className={`risk-pill ${country.risk==='Élevé'?'élevé':'modéré'}`}><i/>Veille {country.risk.toLowerCase()}</span><div className="drawer-facts"><div><span>CAPITALE</span><b>{country.capital}</b></div><div><span>POPULATION</span><b>{country.population}</b></div><div><span>RÉGION</span><b>{country.region}</b></div></div><div className="drawer-subtitle">Aperçu de la situation</div><p className="drawer-note">{country.note}</p><div className="drawer-link drawer-link-static">Fiche de démonstration <ArrowUpRight size={14}/></div><div className="drawer-foot">Données fictives · aucune source en temps réel</div></aside> }
