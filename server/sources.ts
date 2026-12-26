import type { Lang, NewsCategory } from '../src/api/types.ts'

export type Feed = {
  id: string
  name: string
  url: string
  /** Page publique du média, citée comme source. */
  site: string
  lang: Lang
  /** Deux flux du même groupe ne se corroborent pas. */
  publisher: string
  official?: boolean
  ngo?: boolean
  fallback?: NewsCategory
  format?: 'who'
}

const press = (id: string, name: string, lang: Lang, site: string, url: string, publisher = id): Feed => ({
  id, name, lang, site, url, publisher,
}) // prettier-ignore
const institution = (
  id: string, name: string, lang: Lang, site: string, url: string, publisher: string, fallback: NewsCategory,
): Feed => ({ id, name, lang, site, url, publisher, fallback, official: true }) // prettier-ignore
const ngo = (id: string, name: string, lang: Lang, site: string, url: string, publisher = id): Feed => ({
  id, name, lang, site, url, publisher, fallback: 'Humanitaire', ngo: true,
}) // prettier-ignore

export const feeds: Feed[] = [
  press('france24-fr', 'France 24', 'fr', 'https://www.france24.com/fr/', 'https://www.france24.com/fr/rss', 'fmm'),
  press('france24-en', 'France 24 (English)', 'en', 'https://www.france24.com/en/', 'https://www.france24.com/en/rss', 'fmm'),
  press('rfi-monde', 'RFI Monde', 'fr', 'https://www.rfi.fr/fr/monde/', 'https://www.rfi.fr/fr/monde/rss', 'fmm'),
  press('rfi-afrique', 'RFI Afrique', 'fr', 'https://www.rfi.fr/fr/afrique/', 'https://www.rfi.fr/fr/afrique/rss', 'fmm'),
  press('lemonde', 'Le Monde', 'fr', 'https://www.lemonde.fr/international/', 'https://www.lemonde.fr/international/rss_full.xml'),
  press('lemonde-en', 'Le Monde (English)', 'en', 'https://www.lemonde.fr/en/international/', 'https://www.lemonde.fr/en/international/rss_full.xml', 'lemonde'),
  press('courrier', 'Courrier international', 'fr', 'https://www.courrierinternational.com/', 'https://www.courrierinternational.com/feed/all/rss.xml', 'lemonde'),
  press('franceinfo', 'franceinfo', 'fr', 'https://www.franceinfo.fr/monde/', 'https://www.francetvinfo.fr/monde.rss'),
  press('lefigaro', 'Le Figaro', 'fr', 'https://www.lefigaro.fr/international', 'https://www.lefigaro.fr/rss/figaro_international.xml'),
  press('liberation', 'Libération', 'fr', 'https://www.liberation.fr/international/', 'https://www.liberation.fr/arc/outboundfeeds/rss/category/international/?outputType=xml'),
  press('lacroix', 'La Croix', 'fr', 'https://www.la-croix.com/international', 'https://www.la-croix.com/feeds/rss/international.xml'),
  press('ouestfrance', 'Ouest-France', 'fr', 'https://www.ouest-france.fr/monde/', 'https://www.ouest-france.fr/rss/monde'),
  press('tv5monde', 'TV5MONDE Info', 'fr', 'https://information.tv5monde.com/', 'https://information.tv5monde.com/rss.xml'),
  press('rts', 'RTS Info', 'fr', 'https://www.rts.ch/info/monde/', 'https://www.rts.ch/info/monde?format=rss/news'),
  press('jeuneafrique', 'Jeune Afrique', 'fr', 'https://www.jeuneafrique.com/', 'https://www.jeuneafrique.com/feed/'),
  press('euronews-fr', 'Euronews', 'fr', 'https://fr.euronews.com/', 'https://fr.euronews.com/rss?level=theme&name=news', 'euronews'),
  press('euronews-en', 'Euronews (English)', 'en', 'https://www.euronews.com/', 'https://www.euronews.com/rss?level=theme&name=news', 'euronews'),
  press('bbc', 'BBC News', 'en', 'https://www.bbc.com/news/world', 'https://feeds.bbci.co.uk/news/world/rss.xml'),
  press('aljazeera', 'Al Jazeera', 'en', 'https://www.aljazeera.com/news/', 'https://www.aljazeera.com/xml/rss/all.xml'),
  press('guardian', 'The Guardian', 'en', 'https://www.theguardian.com/world', 'https://www.theguardian.com/world/rss'),
  press('dw', 'Deutsche Welle', 'en', 'https://www.dw.com/en/world/s-1429', 'https://rss.dw.com/rdf/rss-en-world'),
  press('npr', 'NPR', 'en', 'https://www.npr.org/sections/world/', 'https://feeds.npr.org/1004/rss.xml'),
  press('nyt', 'The New York Times', 'en', 'https://www.nytimes.com/section/world', 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml'),
  press('cbc', 'CBC News', 'en', 'https://www.cbc.ca/news/world', 'https://www.cbc.ca/webfeed/rss/rss-world'),
  press('sky', 'Sky News', 'en', 'https://news.sky.com/world', 'https://feeds.skynews.com/feeds/rss/world.xml'),
  press('cna', 'CNA', 'en', 'https://www.channelnewsasia.com/world', 'https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml&category=6311'),
  press('hindu', 'The Hindu', 'en', 'https://www.thehindu.com/news/international/', 'https://www.thehindu.com/news/international/feeder/default.rss'),
  press('scmp', 'South China Morning Post', 'en', 'https://www.scmp.com/news/world', 'https://www.scmp.com/rss/91/feed'),
  press('diplomat', 'The Diplomat', 'en', 'https://thediplomat.com/', 'https://thediplomat.com/feed/'),
  press('kyivindependent', 'The Kyiv Independent', 'en', 'https://kyivindependent.com/', 'https://kyivindependent.com/news-archive/rss/'),
  press('meduza', 'Meduza', 'en', 'https://meduza.io/en', 'https://meduza.io/rss/en/all'),
  press('mee', 'Middle East Eye', 'en', 'https://www.middleeasteye.net/', 'https://www.middleeasteye.net/rss'),
  press('euobserver', 'EUobserver', 'en', 'https://euobserver.com/', 'https://euobserver.com/feed/'),
  press('mercopress', 'MercoPress', 'en', 'https://en.mercopress.com/', 'https://en.mercopress.com/rss/'),
  press('globalvoices', 'Global Voices', 'en', 'https://globalvoices.org/', 'https://globalvoices.org/feed/'),
  institution('onu-fr', 'ONU Info', 'fr', 'https://news.un.org/fr/', 'https://news.un.org/feed/subscribe/fr/news/all/rss.xml', 'onu', 'Diplomatie'),
  institution('onu-en', 'UN News', 'en', 'https://news.un.org/en/', 'https://news.un.org/feed/subscribe/en/news/all/rss.xml', 'onu', 'Diplomatie'),
  institution('ocha', 'OCHA', 'en', 'https://www.unocha.org/', 'https://www.unocha.org/rss.xml?q=/rss.xml', 'onu', 'Humanitaire'),
  {
    ...institution('oms', 'OMS', 'en', 'https://www.who.int/news', 'https://www.who.int/api/news/newsitems?$orderby=PublicationDateAndTime%20desc&$top=25', 'onu', 'Humanitaire'),
    format: 'who',
  },
  institution('aiea', 'AIEA', 'en', 'https://www.iaea.org/news', 'https://www.iaea.org/feeds/topnews', 'onu', 'Sécurité'),
  institution('hcr', 'HCR (via ReliefWeb)', 'en', 'https://reliefweb.int/organization/unhcr', 'https://reliefweb.int/updates/rss.xml?search=source.exact:UNHCR', 'onu', 'Humanitaire'),
  institution('cpi', 'Cour pénale internationale', 'en', 'https://www.icc-cpi.int/news', 'https://www.icc-cpi.int/rss/news/all', 'cpi', 'Diplomatie'),
  institution('conseil-ue', 'Conseil de l’UE', 'fr', 'https://www.consilium.europa.eu/fr/press/press-releases/', 'https://www.consilium.europa.eu/fr/rss/pressreleases.ashx', 'ue', 'Diplomatie'),
  institution('commission-ue', 'Commission européenne', 'fr', 'https://ec.europa.eu/commission/presscorner/home/fr', 'https://ec.europa.eu/commission/presscorner/api/rss?language=fr', 'ue', 'Politique'),
  institution('parlement-ue', 'Parlement européen', 'fr', 'https://www.europarl.europa.eu/news/fr/press-room', 'https://www.europarl.europa.eu/rss/doc/press-releases/fr.xml', 'ue', 'Politique'),
  institution('oiac', 'OIAC', 'en', 'https://www.opcw.org/media-centre/news', 'https://www.opcw.org/rss.xml', 'oiac', 'Sécurité'),
  institution('omc', 'OMC', 'en', 'https://www.wto.org/', 'https://www.wto.org/library/rss/latest_news_e.xml', 'omc', 'Économie'),
  institution('cicr', 'CICR', 'fr', 'https://www.icrc.org/fr', 'https://www.icrc.org/fr/rss/news', 'cicr', 'Humanitaire'),
  ngo('reliefweb', 'ReliefWeb', 'en', 'https://reliefweb.int/', 'https://reliefweb.int/updates/rss.xml'),
  ngo('hrw', 'Human Rights Watch', 'fr', 'https://www.hrw.org/fr', 'https://www.hrw.org/fr/rss/news'),
  ngo('amnesty', 'Amnesty International', 'en', 'https://www.amnesty.org/en/latest/news/', 'https://www.amnesty.org/en/feed/'),
  ngo('msf', 'Médecins Sans Frontières', 'en', 'https://www.msf.org/', 'https://www.msf.org/rss/all'),
  ngo('crisisgroup', 'International Crisis Group', 'en', 'https://www.crisisgroup.org/', 'https://www.crisisgroup.org/rss.xml'),
] // prettier-ignore
