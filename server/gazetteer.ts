// Une ligne par pays : iso3|iso2|région|centre|noms|gentilés FR|gentilés EN|villes|zones. « / » sépare les graphies d'un même lieu.
// La première ville est la capitale. Les noms FR et EN usuels des pays viennent d'Intl.DisplayNames.
// Centres : Natural Earth. Coordonnées des villes : GeoNames (CC BY 4.0).
export const gazetteer = `AFG|AF|Asie-Pacifique|34.16,66.50||afghan|Afghan|Kaboul/Kabul@34.53,69.17;Kandahar@31.61,65.71;Herat/Hérat@34.35,62.20;Jalalabad@34.43,70.45|
AGO|AO|Afrique|-12.18,17.98||angolais|Angolan|Luanda@-8.84,13.23|
ALB|AL|Europe|40.65,20.11||albanais|Albanian|Tirana@41.33,19.82|
AND|AD|Europe|42.51,1.52||andorran|Andorran|Andorre-la-Vieille/Andorra la Vella@42.51,1.52|
ARE|AE|Moyen-Orient|23.47,54.55|UAE;EAU;Émirats;Emirats arabes unis;Émirats arabes unis;Emirates|émirati;émirien|Emirati|Abou Dhabi/Abu Dhabi@24.45,54.40;Dubaï/Dubai@25.08,55.31|
ARG|AR|Amériques|-33.50,-64.17||argentin|Argentinian;Argentine;Argentinean|Buenos Aires@-34.61,-58.38;Rosario@-32.95,-60.64|
ARM|AM|Europe|40.46,44.80||arménien|Armenian|Erevan/Yerevan@40.18,44.51|
ATG|AG|Amériques|17.12,-61.85|Antigua|||Saint John’s@17.12,-61.84|
AUS|AU|Asie-Pacifique|-24.13,134.05||australien|Australian;Aussie|Canberra@-35.28,149.13;Sydney@-33.87,151.21;Melbourne@-37.81,144.96;Brisbane@-27.47,153.03;Perth@-31.95,115.86;Adelaide/Adélaïde@-34.93,138.60|Queensland@-22.0,144.5;Nouvelle-Galles du Sud/New South Wales@-32.2,147.0
AUT|AT|Europe|47.52,14.13||autrichien|Austrian|Vienne/Vienna@48.21,16.37|
AZE|AZ|Europe|40.40,47.21||azerbaïdjanais;azéri|Azerbaijani;Azeri|Bakou/Baku@40.38,49.89|Haut-Karabakh/Nagorny Karabakh/Nagorno-Karabakh/Karabakh@39.8,46.75
BDI|BI|Afrique|-3.33,29.92||burundais|Burundian|Gitega@-3.43,29.92;Bujumbura@-3.38,29.36|
BEL|BE|Europe|50.79,4.80||belge|Belgian|Bruxelles/Brussels@50.85,4.35;Anvers/Antwerp@51.22,4.40;Liège/Liege@50.63,5.57;Gand/Ghent@51.05,3.72|
BEN|BJ|Afrique|10.32,2.35||béninois|Beninese|Porto-Novo@6.50,2.60;Cotonou@6.37,2.42|
BFA|BF|Afrique|12.67,-1.36|Burkina|burkinabè;burkinabé|Burkinabe|Ouagadougou@12.37,-1.53;Djibo@14.10,-1.63|
BGD|BD|Asie-Pacifique|24.21,89.68||bangladais;bangladeshi|Bangladeshi|Dacca/Dhaka@23.71,90.41;Chittagong/Chattogram@22.34,91.83;Cox’s Bazar@21.44,92.01|
BGR|BG|Europe|42.51,25.16||bulgare|Bulgarian|Sofia@42.70,23.32|
BHR|BH|Moyen-Orient|26.19,50.54||bahreïni;bahreïnien|Bahraini|Manama@26.23,50.59|
BHS|BS|Amériques|26.40,-77.15|Bahamas||Bahamian|Nassau@25.06,-77.34|
BIH|BA|Europe|44.09,18.07|Bosnie;Bosnia;Bosnia and Herzegovina;Bosnie-Herzégovine;Republika Srpska|bosnien;bosniaque|Bosnian|Sarajevo@43.85,18.36;Banja Luka@44.78,17.21|
BLR|BY|Europe|53.82,28.42|Biélorussie;Bélarus|biélorusse;bélarusse|Belarusian|Minsk@53.90,27.57|
BLZ|BZ|Amériques|17.20,-88.71|||Belizean|Belmopan@17.25,-88.76|
BOL|BO|Amériques|-16.67,-64.59||bolivien|Bolivian|La Paz@-16.50,-68.15;Santa Cruz de la Sierra@-17.79,-63.18|
BRA|BR|Amériques|-12.10,-49.56||brésilien|Brazilian|Brasilia/Brasília@-15.78,-47.93;São Paulo/Sao Paulo@-23.55,-46.64;Rio de Janeiro@-22.91,-43.18;Manaus@-3.10,-60.02|
BRB|BB|Amériques|13.09,-59.61||barbadien|Barbadian|Bridgetown@13.11,-59.62|
BRN|BN|Asie-Pacifique|4.45,114.55|Brunei|brunéien|Bruneian|Bandar Seri Begawan@4.89,114.94|
BTN|BT|Asie-Pacifique|27.54,90.04||bhoutanais|Bhutanese|Thimphou/Thimphu@27.47,89.64|
BWA|BW|Afrique|-22.10,24.18|||Botswanan|Gaborone@-24.65,25.91|
CAF|CF|Afrique|6.99,20.91|Centrafrique;RCA;République centrafricaine|centrafricain|Central African|Bangui@4.36,18.55|
CAN|CA|Amériques|60.32,-101.91||canadien;québécois|Canadian|Ottawa@45.41,-75.70;Toronto@43.65,-79.38;Montréal/Montreal@45.51,-73.59;Vancouver@49.25,-123.12;Calgary@51.05,-114.09;Québec/Quebec@46.81,-71.21|
CHE|CH|Europe|46.72,7.46||suisse;helvétique|Swiss|Berne/Bern@46.95,7.45;Genève/Geneva@46.20,6.15;Zurich@47.37,8.55;Lausanne@46.52,6.63;Bâle/Basel@47.56,7.57|
CHL|CL|Amériques|-38.15,-72.32||chilien|Chilean|Santiago@-33.46,-70.65;Valparaíso/Valparaiso@-33.04,-71.63|
CHN|CN|Asie-Pacifique|32.50,106.34||chinois|Chinese|Pékin/Beijing@39.91,116.40;Shanghai@31.22,121.46;Wuhan@30.58,114.27;Shenzhen@22.55,114.07;Guangzhou/Canton@23.12,113.25;Chongqing@29.56,106.56;Urumqi@43.80,87.60;Lhassa/Lhasa@29.65,91.10|Xinjiang@41.5,86.0;Tibet@31.5,88.5;Sichuan@30.6,103.0
CIV|CI|Afrique|7.49,-5.57|Ivory Coast;Cote d’Ivoire|ivoirien|Ivorian|Yamoussoukro@6.82,-5.28;Abidjan@5.35,-4.00;Bouaké@7.69,-5.03|
CMR|CM|Afrique|4.59,12.47||camerounais|Cameroonian|Yaoundé/Yaounde@3.87,11.52;Douala@4.05,9.70;Bamenda@5.96,10.15|
COD|CD|Afrique|-1.86,23.46|Congo;RDC;DRC;RD Congo;DR Congo;Democratic Republic of Congo;Democratic Republic of the Congo;République démocratique du Congo;M23|congolais|Congolese|Kinshasa@-4.33,15.31;Goma@-1.67,29.23;Bukavu@-2.49,28.84;Bunia@1.56,30.25;Uvira@-3.40,29.14;Kisangani@0.52,25.19;Lubumbashi@-11.66,27.48;Beni@0.49,29.47|Nord-Kivu/North Kivu@-0.8,29.0;Sud-Kivu/South Kivu@-3.0,28.3;Kivu@-1.9,28.6;Ituri@1.8,29.8
COG|CG|Afrique|0.14,15.90|Congo-Brazzaville;République du Congo;Republic of the Congo;Republic of Congo|||Brazzaville@-4.27,15.28;Pointe-Noire@-4.78,11.86|
COL|CO|Amériques|3.37,-73.17|FARC|colombien|Colombian|Bogota/Bogotá@4.61,-74.08;Medellín/Medellin@6.25,-75.57;Cali@3.43,-76.52;Cúcuta/Cucuta@7.91,-72.50|
COM|KM|Afrique|-11.70,43.24|Comores;Comoros|comorien|Comorian|Moroni@-11.70,43.26|
CPV|CV|Afrique|14.92,-23.51|Cap-Vert;Cabo Verde;Cape Verde|cap-verdien|Cape Verdean|Praia@14.93,-23.51|
CRI|CR|Amériques|10.07,-84.08||costaricien|Costa Rican|San José/San Jose@9.93,-84.08|
CUB|CU|Amériques|21.33,-77.98|Guantanamo;Guantánamo|cubain|Cuban|La Havane/Havana@23.13,-82.38;Santiago de Cuba@20.02,-75.82|
CYP|CY|Europe|34.91,33.08||chypriote|Cypriot|Nicosie/Nicosia@35.17,33.35|
CZE|CZ|Europe|49.88,15.38|Czech Republic;République tchèque|tchèque|Czech|Prague@50.09,14.42;Brno@49.20,16.61|
DEU|DE|Europe|50.96,9.68|Bundestag;Bundeswehr|allemand|German|Berlin@52.52,13.41;Munich@48.14,11.58;Hambourg/Hamburg@53.55,9.99;Francfort/Frankfurt@50.12,8.68;Cologne@50.93,6.95;Leipzig@51.34,12.37;Dresde/Dresden@51.05,13.74;Magdebourg/Magdeburg@52.13,11.63;Stuttgart@48.78,9.18|Bavière/Bavaria@48.9,11.4
DJI|DJ|Afrique|11.80,42.60||djiboutien|Djiboutian||
DMA|DM|Amériques|15.30,-61.39||||Roseau@15.30,-61.39|
DNK|DK|Europe|55.97,9.02||danois|Danish|Copenhague/Copenhagen@55.68,12.57;Aarhus@56.16,10.21|
DOM|DO|Amériques|19.10,-70.65|République dominicaine;Dominican Republic|dominicain|Dominican|Saint-Domingue/Santo Domingo@18.47,-69.89|
DZA|DZ|Afrique|27.40,2.81||algérien|Algerian|Alger/Algiers@36.73,3.09;Oran@35.70,-0.64;Tizi Ouzou@36.71,4.05|
ECU|EC|Amériques|-1.26,-78.19||équatorien|Ecuadorian;Ecuadorean|Quito@-0.23,-78.52;Guayaquil@-2.20,-79.89|
EGY|EG|Moyen-Orient|26.19,29.45||égyptien|Egyptian|Le Caire/Cairo@30.06,31.25;Alexandrie/Alexandria@31.20,29.92;Charm el-Cheikh/Sharm el-Sheikh@27.92,34.33|
ERI|ER|Afrique|15.79,38.29||érythréen|Eritrean|Asmara@15.34,38.93|
ESH|EH|Afrique|23.97,-12.63|Sahara occidental;Western Sahara;Front Polisario;Polisario|sahraoui|Sahrawi|Laâyoune/Laayoune@27.14,-13.19|
ESP|ES|Europe|40.09,-3.46||espagnol;catalan|Spanish;Spaniard;Catalan|Madrid@40.42,-3.70;Barcelone/Barcelona@41.39,2.16;Séville/Seville@37.38,-5.97;Bilbao@43.26,-2.93;Málaga/Malaga@36.72,-4.42|Catalogne/Catalonia@41.8,1.5
EST|EE|Europe|58.72,25.87||estonien|Estonian|Tallinn@59.44,24.75;Narva@59.38,28.19|
ETH|ET|Afrique|8.03,39.09||éthiopien;tigréen|Ethiopian;Tigrayan|Addis-Abeba/Addis Ababa@9.02,38.75;Mekele/Mekelle@13.50,39.48|Tigré/Tigray@14.0,38.5;Amhara@11.5,38.0
FIN|FI|Europe|63.25,27.28||finlandais|Finnish|Helsinki@60.17,24.94;Rovaniemi@66.50,25.69|
FJI|FJ|Asie-Pacifique|-17.83,177.98|Fidji;Fiji|fidjien|Fijian|Suva@-18.14,178.43|
FRA|FR|Europe|46.70,2.55|Élysée;Quai d’Orsay;Matignon|français|French;Frenchman|Paris@48.85,2.35;Marseille@43.30,5.38;Lyon@45.75,4.85;Toulouse@43.60,1.44;Bordeaux@44.84,-0.58;Strasbourg@48.58,7.75;Lille@50.63,3.06;Nantes@47.22,-1.55;Rennes@48.11,-1.67;Montpellier@43.61,3.88;Grenoble@45.18,5.71;Calais@50.95,1.86;Mulhouse@47.75,7.33;Ajaccio@41.92,8.74|Corse/Corsica@42.1,9.1;Mayotte@-12.83,45.15;La Réunion@-21.1,55.5;Guadeloupe@16.2,-61.5;Martinique@14.65,-61.0;Guyane/French Guiana@4.0,-53.0;Polynésie française/French Polynesia@-17.6,-149.5
FSM|FM|Asie-Pacifique|6.92,158.19|Micronésie;Micronesia||Micronesian|Palikir@6.92,158.16|
GAB|GA|Afrique|-0.44,11.84||gabonais|Gabonese|Libreville@0.39,9.45|
GBR|GB|Europe|54.40,-2.12|UK;U.K;Britain;Great Britain;Grande-Bretagne;Angleterre;England;Écosse;Scotland;Pays de Galles;Wales;Irlande du Nord;Northern Ireland;Downing Street|britannique;écossais;gallois|British;Briton;Scottish;Welsh|Londres/London@51.51,-0.13;Manchester@53.48,-2.24;Birmingham@52.48,-1.90;Liverpool@53.41,-2.98;Édimbourg/Edinburgh@55.95,-3.20;Glasgow@55.87,-4.26;Belfast@54.60,-5.93;Cardiff@51.48,-3.18;Leeds@53.80,-1.55;Southport@53.65,-3.01|
GEO|GE|Europe|41.87,43.74|Géorgie;Georgia;Abkhazie;Abkhazia;Ossétie du Sud;South Ossetia|géorgien|Georgian|Tbilissi/Tbilisi@41.69,44.83;Batoumi/Batumi@41.64,41.63|
GHA|GH|Afrique|7.72,-1.04||ghanéen|Ghanaian|Accra@5.56,-0.20;Kumasi@6.69,-1.62|
GIN|GN|Afrique|10.62,-10.02||guinéen|Guinean|Conakry@9.54,-13.68;Nzérékoré/Nzerekore@7.76,-8.82|
GMB|GM|Afrique|13.64,-15.00|Gambie;Gambia;The Gambia|gambien|Gambian|Banjul@13.45,-16.58|
GNB|GW|Afrique|12.16,-14.52||bissau-guinéen;bissaoguinéen|Bissau-Guinean|Bissau@11.86,-15.60|
GNQ|GQ|Afrique|2.33,8.99||équato-guinéen|Equatorial Guinean;Equatoguinean|Malabo@3.76,8.78|
GRC|GR|Europe|39.49,21.73||grec;grecque;hellénique|Greek|Athènes/Athens@37.98,23.73;Thessalonique/Thessaloniki@40.64,22.93|
GRD|GD|Amériques|12.07,-61.74||grenadien|Grenadian|Saint-Georges/Saint George’s@12.05,-61.75|
GRL|GL|Amériques|74.32,-39.34||groenlandais|Greenlandic;Greenlander|Nuuk@64.18,-51.72|
GTM|GT|Amériques|14.98,-90.50||guatémaltèque|Guatemalan|Guatemala City@14.64,-90.51|
GUY|GY|Amériques|5.12,-58.94||guyanien|Guyanese|Georgetown@6.80,-58.16|
HKG|HK|Asie-Pacifique|22.32,114.17|Hong Kong;Hongkong|hongkongais|Hong Konger;Hongkonger||
HND|HN|Amériques|14.79,-86.89||hondurien|Honduran|Tegucigalpa@14.08,-87.21|
HRV|HR|Europe|45.81,16.37||croate|Croatian;Croat|Zagreb@45.81,15.98;Dubrovnik@42.64,18.11|
HTI|HT|Amériques|19.26,-72.22||haïtien|Haitian|Port-au-Prince@18.54,-72.34;Cap-Haïtien/Cap-Haitien@19.76,-72.20|
HUN|HU|Europe|47.09,19.45||hongrois|Hungarian|Budapest@47.50,19.04|
IDN|ID|Asie-Pacifique|-0.95,101.89|Sumatra;Java;Bali;Aceh;Sulawesi|indonésien|Indonesian|Jakarta@-6.21,106.85;Surabaya@-7.25,112.75;Medan@3.58,98.67;Padang@-0.95,100.35|
IND|IN|Asie-Pacifique|22.69,79.36||indien|Indian|New Delhi/Delhi@28.65,77.23;Mumbai/Bombay@19.07,72.88;Calcutta/Kolkata@22.56,88.36;Bangalore/Bengaluru@12.97,77.59;Chennai@13.09,80.28;Hyderabad@17.38,78.46;Srinagar@34.09,74.81;Goa@15.39,73.81|Cachemire/Kashmir@34.0,75.5;Manipur@24.8,93.9
IRL|IE|Europe|53.08,-7.80|Republic of Ireland|irlandais|Irish|Dublin@53.33,-6.25;Cork@51.90,-8.47|
IRN|IR|Moyen-Orient|32.17,54.93|IRGC;Gardiens de la révolution|iranien|Iranian|Téhéran/Tehran@35.69,51.42;Ispahan/Isfahan@32.65,51.67;Chiraz/Shiraz@29.61,52.53;Mashhad/Machhad@36.30,59.61;Tabriz@38.08,46.29;Bouchehr/Bushehr@28.97,50.84;Bandar Abbas@27.19,56.28;Natanz@33.51,51.92;Qom@34.64,50.88|
IRQ|IQ|Moyen-Orient|33.09,43.26||irakien;iraquien|Iraqi|Bagdad/Baghdad@33.34,44.40;Mossoul/Mosul@36.34,43.12;Bassora/Basra@30.51,47.78;Erbil@36.19,44.01;Kirkouk/Kirkuk@35.47,44.39|
ISL|IS|Europe|64.78,-18.67||islandais|Icelandic;Icelander|Reykjavik@64.14,-21.90|
ISR|IL|Moyen-Orient|30.91,34.85|Knesset;Tsahal;IDF|israélien;israélo|Israeli;Israelo|Jérusalem/Jerusalem@31.77,35.22;Tel-Aviv/Tel Aviv@32.08,34.78;Haïfa/Haifa@32.81,35.00;Eilat@29.56,34.95;Beer-Sheva/Beersheba@31.25,34.79|
ITA|IT|Europe|44.73,11.08||italien|Italian|Rome@41.89,12.51;Milan@45.46,9.19;Naples@40.85,14.27;Venise/Venice@45.44,12.33;Turin@45.07,7.69;Palerme/Palermo@38.12,13.36;Gênes/Genoa@44.40,8.94;Bologne/Bologna@44.49,11.34|Sicile/Sicily@37.6,14.1
JAM|JM|Amériques|18.14,-77.32||jamaïcain|Jamaican|Kingston@18.00,-76.79|
JOR|JO|Moyen-Orient|30.81,36.38||jordanien|Jordanian|Amman@31.96,35.95|
JPN|JP|Asie-Pacifique|36.14,138.44|Okinawa|japonais;nippon|Japanese|Tokyo@35.69,139.69;Osaka@34.69,135.50;Hiroshima@34.40,132.45;Nagasaki@32.75,129.88;Kyoto@35.02,135.75;Fukushima@37.75,140.47;Sapporo@43.07,141.35|
KAZ|KZ|Asie-Pacifique|49.05,68.69||kazakh;kazakhstanais|Kazakh;Kazakhstani|Astana@51.18,71.45;Almaty@43.25,76.91|
KEN|KE|Afrique|0.55,37.91||kényan;kenyan|Kenyan|Nairobi@-1.28,36.82;Mombasa@-4.05,39.66|
KGZ|KG|Asie-Pacifique|41.67,74.53|Kirghizie|kirghiz;kirghize|Kyrgyz|Bichkek/Bishkek@42.87,74.59|
KHM|KH|Asie-Pacifique|12.65,104.50||cambodgien|Cambodian|Phnom Penh@11.56,104.92;Siem Reap@13.36,103.86;Poipet@13.66,102.56|
KIR|KI|Asie-Pacifique|1.33,172.98||||Tarawa@1.33,172.98|
KNA|KN|Amériques|17.30,-62.73|Saint Kitts|||Basseterre@17.30,-62.72|
KOR|KR|Asie-Pacifique|36.38,128.13|Corée du Sud;South Korea|sud-coréen|South Korean|Séoul/Seoul@37.57,126.98;Busan@35.10,129.03;Incheon@37.46,126.71;Daegu@35.87,128.60|
KWT|KW|Moyen-Orient|29.41,47.31||koweïtien;koweïti|Kuwaiti|Koweït City/Kuwait City@29.37,47.97|
LAO|LA|Asie-Pacifique|19.43,102.53||laotien|Laotian;Lao|Vientiane@17.97,102.60|
LBN|LB|Moyen-Orient|34.13,35.99|Hezbollah|libanais|Lebanese|Beyrouth/Beirut@33.89,35.50;Tyr/Tyre@33.27,35.19;Nabatieh/Nabatiyeh@33.38,35.48;Baalbek@34.01,36.22|
LBR|LR|Afrique|6.45,-9.46||libérien|Liberian|Monrovia@6.30,-10.80|
LBY|LY|Afrique|26.64,18.01||libyen|Libyan|Tripoli@32.89,13.19;Benghazi@32.11,20.07;Misrata@32.38,15.09;Derna@32.77,22.64|
LCA|LC|Amériques|14.00,-60.98||||Castries@14.00,-61.01|
LIE|LI|Europe|47.14,9.52||||Vaduz@47.14,9.52|
LKA|LK|Asie-Pacifique|7.58,80.70||sri-lankais;srilankais|Sri Lankan|Colombo@6.94,79.85;Jaffna@9.67,80.01|
LSO|LS|Afrique|-29.48,28.25||||Maseru@-29.32,27.48|
LTU|LT|Europe|55.10,24.09||lituanien|Lithuanian|Vilnius@54.69,25.28|
LUX|LU|Europe|49.80,6.10||luxembourgeois|Luxembourgish||
LVA|LV|Europe|57.07,25.46||letton|Latvian|Riga@56.95,24.11|
MAC|MO|Asie-Pacifique|22.20,113.54|Macao;Macau||Macanese||
MAR|MA|Afrique|31.65,-7.19||marocain|Moroccan|Rabat@34.01,-6.83;Casablanca@33.59,-7.61;Marrakech/Marrakesh@31.63,-8.00;Tanger/Tangier@35.77,-5.80;Agadir@30.42,-9.60|
MCO|MC|Europe|43.74,7.42||monégasque|Monegasque||
MDA|MD|Europe|47.43,28.49|Transnistrie;Transnistria|moldave|Moldovan|Chisinau/Chișinău@47.01,28.86;Tiraspol@46.84,29.63|
MDG|MG|Afrique|-18.63,46.70||malgache|Malagasy|Antananarivo@-18.91,47.54;Toamasina@-18.15,49.40|
MDV|MV|Asie-Pacifique|4.17,73.51||maldivien|Maldivian|Malé@4.18,73.51|
MEX|MX|Amériques|23.92,-102.29||mexicain|Mexican|Mexico/Mexico City@19.43,-99.13;Tijuana@32.50,-117.00;Ciudad Juárez/Ciudad Juarez@31.72,-106.46;Guadalajara@20.68,-103.35;Monterrey@25.68,-100.32;Culiacán/Culiacan@24.80,-107.39;Acapulco@16.85,-99.91;Cancún/Cancun@21.17,-86.85|
MHL|MH|Asie-Pacifique|7.11,171.13|Îles Marshall;Marshall Islands||Marshallese|Majuro@7.09,171.38|
MKD|MK|Europe|41.56,21.56||macédonien|Macedonian|Skopje@42.00,21.43|
MLI|ML|Afrique|18.69,-2.04||malien|Malian|Bamako@12.61,-7.98;Tombouctou/Timbuktu@16.77,-3.01;Gao@16.27,-0.04;Kidal@18.44,1.41;Mopti@14.48,-4.18;Kayes@14.45,-11.44|
MLT|MT|Europe|35.90,14.52||maltais|Maltese|La Valette/Valletta@35.90,14.51|
MMR|MM|Asie-Pacifique|21.57,95.80|Birmanie;Myanmar;Burma|birman|Burmese|Naypyidaw@19.75,96.13;Rangoun/Yangon@16.81,96.16;Mandalay@21.97,96.08;Myawaddy@16.69,98.51|Arakan/Rakhine@19.8,94.0
MNE|ME|Europe|42.80,19.14||monténégrin|Montenegrin|Podgorica@42.44,19.26|
MNG|MN|Asie-Pacifique|46.00,104.15||mongol|Mongolian|Oulan-Bator/Ulaanbaatar@47.91,106.88|
MOZ|MZ|Afrique|-13.94,37.84||mozambicain|Mozambican|Maputo@-25.97,32.58;Beira@-19.84,34.84;Pemba@-12.97,40.52|Cabo Delgado@-12.3,39.5
MRT|MR|Afrique|19.59,-9.74||mauritanien|Mauritanian|Nouakchott@18.09,-15.98|
MUS|MU|Afrique|-20.16,57.50|Île Maurice;Mauritius|mauricien|Mauritian|Port-Louis/Port Louis@-20.16,57.50|
MWI|MW|Afrique|-13.39,33.61||malawite;malawien|Malawian|Lilongwe@-13.97,33.79;Blantyre@-15.78,35.01|
MYS|MY|Asie-Pacifique|2.53,113.84||malaisien|Malaysian|Kuala Lumpur@3.14,101.69;Johor Bahru@1.47,103.76|
NAM|NA|Afrique|-20.58,17.11||namibien|Namibian|Windhoek@-22.56,17.08|
NCL|NC|Asie-Pacifique|-21.06,165.08|Kanaky|néo-calédonien;kanak;calédonien|New Caledonian|Nouméa/Noumea@-22.27,166.45|
NER|NE|Afrique|17.45,9.50||nigérien|Nigerien|Niamey@13.51,2.11;Agadez@16.97,7.99;Diffa@13.32,12.61|
NGA|NG|Afrique|9.44,7.50|Boko Haram|nigérian|Nigerian|Abuja@9.06,7.50;Lagos@6.45,3.39;Kano@12.00,8.52;Maiduguri@11.85,13.16;Jos@9.93,8.89;Port Harcourt@4.78,7.01;Kaduna@10.53,7.44;Sokoto@13.06,5.24|
NIC|NI|Amériques|12.67,-85.07||nicaraguayen|Nicaraguan|Managua@12.13,-86.25|
NLD|NL|Europe|52.42,5.61|Hollande;Holland;The Netherlands;Netherlands|néerlandais;hollandais|Dutch|Amsterdam@52.37,4.89;La Haye/The Hague@52.08,4.30;Rotterdam@51.92,4.48;Eindhoven@51.44,5.48|
NOR|NO|Europe|61.36,9.68|Svalbard|norvégien|Norwegian|Oslo@59.91,10.75;Bergen@60.39,5.32;Tromsø/Tromso@69.65,18.96|
NPL|NP|Asie-Pacifique|28.30,83.64||népalais|Nepali;Nepalese|Katmandou/Kathmandu@27.70,85.32|
NRU|NR|Asie-Pacifique|-0.55,166.92||||Yaren@-0.55,166.93|
NZL|NZ|Asie-Pacifique|-39.76,172.79||néo-zélandais|New Zealander|Wellington@-41.29,174.78;Auckland@-36.85,174.76;Christchurch@-43.53,172.63|
OMN|OM|Moyen-Orient|22.12,57.34||omanais|Omani|Mascate/Muscat@23.58,58.41;Salalah@17.02,54.09|
PAK|PK|Asie-Pacifique|29.33,68.55||pakistanais;pachtoune|Pakistani;Pashtun|Islamabad@33.72,73.04;Karachi@24.86,67.01;Lahore@31.56,74.35;Peshawar@34.01,71.58;Quetta@30.18,67.00;Rawalpindi@33.60,73.05|Baloutchistan/Balochistan@28.5,65.5;Khyber Pakhtunkhwa@34.5,72.0
PAN|PA|Amériques|8.72,-80.35|Canal de Panama;Panama Canal|panaméen|Panamanian|Panama City@8.99,-79.52|
PER|PE|Amériques|-12.98,-72.90||péruvien|Peruvian|Lima@-12.04,-77.03;Arequipa@-16.40,-71.54;Cuzco/Cusco@-13.53,-71.97|
PHL|PH|Asie-Pacifique|11.20,122.47|Mindanao;Luzon|philippin|Filipino;Philippine|Manille/Manila@14.60,120.98;Davao@7.07,125.61;Cebu@10.32,123.89|
PLW|PW|Asie-Pacifique|7.34,134.48|||Palauan||
PNG|PG|Asie-Pacifique|-5.70,143.91|Papouasie;Papouasie-Nouvelle-Guinée;Papua New Guinea|papouasien|Papua New Guinean|Port Moresby@-9.48,147.15|
POL|PL|Europe|51.99,19.49||polonais|Polish|Varsovie/Warsaw@52.23,21.01;Cracovie/Krakow@50.06,19.94;Gdansk/Gdańsk@54.35,18.65;Lublin@51.25,22.57|
PRI|PR|Amériques|18.23,-66.48|Porto Rico;Puerto Rico|portoricain|Puerto Rican||
PRK|KP|Asie-Pacifique|39.89,126.44|Corée du Nord;North Korea|nord-coréen|North Korean|Pyongyang@39.03,125.75|
PRT|PT|Europe|39.61,-8.27||portugais|Portuguese|Lisbonne/Lisbon@38.73,-9.15;Porto@41.15,-8.61|
PRY|PY|Amériques|-21.67,-60.15||paraguayen|Paraguayan|Asunción/Asuncion@-25.29,-57.65|
PSE|PS|Moyen-Orient|31.95,35.23|Palestine;Palestinian territories;Territoires palestiniens;Hamas;Autorité palestinienne;Palestinian Authority|palestinien;gazaoui|Palestinian;Gazan|Ramallah@31.90,35.20;Gaza@31.50,34.47;Rafah@31.30,34.24;Khan Younès/Khan Younis@31.34,34.31;Naplouse/Nablus@32.22,35.25;Jénine/Jenin@32.46,35.30;Hébron/Hebron@31.53,35.09;Bethléem/Bethlehem@31.70,35.20;Tulkarem@32.31,35.03|Cisjordanie/West Bank@32.0,35.3;bande de Gaza/Gaza Strip@31.4,34.38
QAT|QA|Moyen-Orient|25.24,51.14||qatari;qatarien|Qatari|Doha@25.29,51.53|
ROU|RO|Europe|45.73,24.97||roumain|Romanian|Bucarest/Bucharest@44.43,26.11;Timișoara/Timisoara@45.75,21.23|
RUS|RU|Europe|58.25,44.69|Kremlin;Tchétchénie;Chechnya;Sibérie;Siberia;Russian Federation;Fédération de Russie|russe;russo;tchétchène|Russian;Russo;Chechen|Moscou/Moscow@55.75,37.62;Saint-Pétersbourg/St Petersburg/Saint Petersburg@59.94,30.31;Koursk/Kursk@51.73,36.18;Belgorod@50.60,36.58;Rostov@47.22,39.71;Kazan@55.79,49.12;Vladivostok@43.11,131.87;Krasnodar@45.05,38.98;Novorossiïsk/Novorossiysk@44.73,37.76;Bryansk/Briansk@53.27,34.32;Kaliningrad@54.71,20.51;Mourmansk/Murmansk@68.97,33.10|
RWA|RW|Afrique|-1.90,30.10||rwandais|Rwandan|Kigali@-1.95,30.06|
SAU|SA|Moyen-Orient|23.81,44.70|Arabie saoudite;Saudi Arabia;Saudi|saoudien;saoudite|Saudi|Riyad/Riyadh@24.69,46.72;Djeddah/Jeddah@21.49,39.19;La Mecque/Mecca@21.43,39.83;Médine/Medina@24.47,39.61|
SDN|SD|Afrique|16.33,29.26|FSR|soudanais|Sudanese|Khartoum@15.55,32.53;El-Fasher/El Fasher/Al-Fashir/El-Facher@13.63,25.35;Port-Soudan/Port Sudan@19.62,37.22;Omdourman/Omdurman@15.64,32.48;El-Obeid/El Obeid@13.18,30.22;Nyala@12.05,24.88|Darfour/Darfur@13.5,24.5;Kordofan@12.8,30.0
SEN|SN|Afrique|15.14,-14.78|Casamance|sénégalais|Senegalese|Dakar@14.69,-17.44;Ziguinchor@12.57,-16.27|
SGP|SG|Asie-Pacifique|1.35,103.82||singapourien|Singaporean||
SLB|SB|Asie-Pacifique|-8.03,159.17|Îles Salomon;Solomon Islands|||Honiara@-9.43,159.95|
SLE|SL|Afrique|8.62,-11.76||sierra-léonais|Sierra Leonean|Freetown@8.49,-13.24|
SLV|SV|Amériques|13.69,-88.89|Salvador|salvadorien|Salvadoran;Salvadorean|San Salvador@13.69,-89.19|
SMR|SM|Europe|43.94,12.46|||||
SOM|SO|Afrique|3.57,45.19|Somaliland;Puntland;Al-Shabaab;Chebabs|somalien|Somali|Mogadiscio/Mogadishu@2.04,45.34;Kismayo@-0.36,42.55;Hargeisa@9.56,44.06|
SRB|RS|Europe|44.19,20.79||serbe|Serbian;Serb|Belgrade@44.80,20.47;Novi Sad@45.25,19.84|
SSD|SS|Afrique|7.23,30.39|Soudan du Sud;South Sudan|sud-soudanais|South Sudanese|Djouba/Juba@4.85,31.58;Malakal@9.53,31.66|
STP|ST|Afrique|0.30,6.60|Sao Tomé;São Tomé||||
SUR|SR|Amériques|4.14,-55.91||surinamais|Surinamese|Paramaribo@5.87,-55.17|
SVK|SK|Europe|48.73,19.05||slovaque|Slovak;Slovakian|Bratislava@48.15,17.11|
SVN|SI|Europe|46.06,14.92||slovène|Slovenian;Slovene|Ljubljana@46.05,14.51|
SWE|SE|Europe|65.86,19.02||suédois|Swedish;Swede|Stockholm@59.33,18.07;Malmö/Malmo@55.61,13.00;Göteborg/Gothenburg@57.71,11.97;Uppsala@59.86,17.64|
SWZ|SZ|Afrique|-26.53,31.47|Swaziland|||Mbabane@-26.32,31.13|
SYC|SC|Afrique|-4.63,55.45||seychellois|Seychellois||
SYR|SY|Moyen-Orient|35.01,38.28|Rojava|syrien|Syrian|Damas/Damascus@33.51,36.29;Alep/Aleppo@36.20,37.16;Homs@34.72,36.73;Idleb/Idlib@35.93,36.63;Lattaquié/Latakia@35.53,35.79;Raqqa@35.95,39.01;Deraa/Daraa@32.62,36.10;Palmyre/Palmyra@34.56,38.28;Soueïda/Sweida@32.71,36.57;Kobané/Kobani@36.89,38.35;Hama@35.13,36.76|Golan/plateau du Golan/Golan Heights@33.0,35.8
TCD|TD|Afrique|15.14,18.65||tchadien|Chadian|N’Djamena/Ndjamena@12.11,15.04|
TGO|TG|Afrique|8.81,1.06||togolais|Togolese|Lomé/Lome@6.13,1.22|
THA|TH|Asie-Pacifique|15.46,101.07||thaïlandais|Thai|Bangkok@13.75,100.50;Chiang Mai@18.79,98.98;Phuket@7.89,98.40|
TJK|TJ|Asie-Pacifique|38.20,72.59||tadjik|Tajik|Douchanbé/Dushanbe@38.54,68.78|
TKM|TM|Asie-Pacifique|39.86,58.68||turkmène|Turkmen|Achgabat/Ashgabat@37.95,58.38|
TLS|TL|Asie-Pacifique|-8.80,125.85|Timor oriental;Timor-Leste;East Timor||Timorese|Dili@-8.56,125.57|
TON|TO|Asie-Pacifique|-21.14,-175.22|||Tongan|Nuku’alofa@-21.14,-175.20|
TTO|TT|Amériques|11.00,-60.92|Trinité-et-Tobago;Trinidad and Tobago;Trinidad|||Port-d’Espagne/Port of Spain@10.67,-61.52|
TUN|TN|Afrique|33.69,9.01||tunisien|Tunisian|Tunis@36.82,10.17;Sfax@34.74,10.76|
TUR|TR|Moyen-Orient|39.35,34.51|Turquie;Turkey;Türkiye;Turkiye;PKK|turc;turque|Turkish;Turk|Ankara@39.92,32.85;Istanbul@41.01,28.95;Izmir@38.41,27.14;Diyarbakir@37.91,40.22;Antalya@36.91,30.70|
TUV|TV|Asie-Pacifique|-8.63,179.09||||Funafuti@-8.52,179.19|
TWN|TW|Asie-Pacifique|23.65,120.87||taïwanais|Taiwanese|Taipei@25.05,121.53;Kaohsiung@22.62,120.31|
TZA|TZ|Afrique|-6.05,34.96|Zanzibar|tanzanien|Tanzanian|Dodoma@-6.17,35.74;Dar es Salaam@-6.82,39.27;Arusha@-3.37,36.68|
UGA|UG|Afrique|1.97,32.95||ougandais|Ugandan|Kampala@0.32,32.58;Entebbe@0.06,32.48|
UKR|UA|Europe|49.72,32.14||ukrainien|Ukrainian|Kiev/Kyiv/Kyïv@50.45,30.52;Kharkiv@49.98,36.25;Odessa/Odesa@46.49,30.74;Kherson@46.64,32.61;Zaporijjia/Zaporizhzhia/Zaporijia@47.85,35.12;Donetsk@48.02,37.80;Louhansk/Luhansk@48.57,39.31;Dnipro@48.47,35.04;Lviv@49.84,24.02;Pokrovsk@48.28,37.18;Marioupol/Mariupol@47.10,37.54;Sébastopol/Sevastopol@44.61,33.52;Kramatorsk@48.73,37.57;Soumy/Sumy@50.92,34.80;Mykolaïv/Mykolaiv@46.98,31.99;Kryvyï Rih/Kryvyi Rih@47.91,33.39;Ternopil@49.55,25.59;Kostiantynivka@48.53,37.71;Tchernihiv/Chernihiv@51.51,31.29;Bakhmout/Bakhmut@48.59,38.00|Donbass/Donbas@48.3,38.2;Tchernobyl/Chernobyl/Chornobyl@51.39,30.1;Crimée/Crimea@45.3,34.4
URY|UY|Amériques|-32.96,-55.97||uruguayen|Uruguayan|Montevideo@-34.90,-56.19|
USA|US|Amériques|39.54,-97.48|America;US;U.S;USA;U.S.A;États-Unis d’Amérique;Maison-Blanche;Maison Blanche;White House;Pentagone;Pentagon;Capitol Hill|américain;étasunien;états-unien;américano|American|Washington@38.90,-77.04;New York@40.71,-74.01;Los Angeles@34.05,-118.24;Chicago@41.85,-87.65;Houston@29.76,-95.36;Miami@25.77,-80.19;Boston@42.36,-71.06;San Francisco@37.77,-122.42;Seattle@47.61,-122.33;Atlanta@33.75,-84.39;Dallas@32.78,-96.81;Philadelphie/Philadelphia@39.95,-75.16;La Nouvelle-Orléans/New Orleans@29.95,-90.08;Minneapolis@44.98,-93.26;Las Vegas@36.17,-115.14;Detroit@42.33,-83.05;Denver@39.74,-104.98;Phoenix@33.45,-112.07;Portland@45.52,-122.68;San Diego@32.72,-117.16;Memphis@35.15,-90.05;Charlotte@35.23,-80.84|Floride/Florida@28.0,-81.7;Texas@31.2,-99.3;Californie/California@37.2,-119.5;Alaska@64.5,-152.0;Hawaï/Hawaii@20.6,-157.0;Minnesota@46.3,-94.3;Arizona@34.3,-111.7;Pennsylvanie/Pennsylvania@40.9,-77.8;Louisiane/Louisiana@31.0,-92.0;Caroline du Nord/North Carolina@35.5,-79.4;Caroline du Sud/South Carolina@33.9,-80.9;Virginie/Virginia@37.5,-78.8;Virginie-Occidentale/West Virginia@38.6,-80.6;Ohio@40.3,-82.8;Michigan@44.3,-85.4;Nouveau-Mexique/New Mexico@34.4,-106.1;New Jersey@40.1,-74.7;Oklahoma@35.6,-97.5;Utah@39.3,-111.7;Colorado@39.0,-105.5
UZB|UZ|Asie-Pacifique|41.69,64.01||ouzbek;ouzbèke|Uzbek|Tachkent/Tashkent@41.26,69.22;Samarcande/Samarkand@39.65,66.96|
VAT|VA|Europe|41.90,12.45|Vatican;Saint-Siège;Holy See;Cité du Vatican;Vatican City||||
VCT|VC|Amériques|13.20,-61.27|Saint-Vincent-et-les-Grenadines|||Kingstown@13.16,-61.23|
VEN|VE|Amériques|7.18,-64.60||vénézuélien|Venezuelan|Caracas@10.49,-66.88;Maracaibo@10.64,-71.61|
VNM|VN|Asie-Pacifique|21.72,105.39|Vietnam;Viêt Nam;Viet Nam|vietnamien|Vietnamese|Hanoï/Hanoi@21.02,105.84;Hô Chi Minh-Ville/Ho Chi Minh City/Saigon@10.82,106.63;Da Nang@16.07,108.22|
VUT|VU|Asie-Pacifique|-15.37,166.91||vanuatais||Port-Vila/Port Vila@-17.74,168.31|
WSM|WS|Asie-Pacifique|-13.83,-171.75|||Samoan|Apia@-13.83,-171.77|
XKX|XK|Europe|42.56,20.93||kosovar|Kosovar;Kosovan|Pristina@42.67,21.17;Mitrovica@42.88,20.87|
YEM|YE|Moyen-Orient|15.33,45.87|Houthi;Houthis|yéménite;houthiste|Yemeni|Sanaa/Sana’a@15.35,44.21;Aden@12.78,45.04;Hodeïda/Hodeidah/Hudaydah@14.80,42.95;Taëz/Taiz@13.58,44.02;Moukalla/Mukalla@14.54,49.12|
ZAF|ZA|Afrique|-29.71,23.67||sud-africain|South African|Pretoria@-25.74,28.19;Le Cap/Cape Town@-33.93,18.42;Johannesburg/Johannesbourg@-26.20,28.04;Durban@-29.86,31.03;Soweto@-26.27,27.86|
ZMB|ZM|Afrique|-14.66,26.40||zambien|Zambian|Lusaka@-15.41,28.29|
ZWE|ZW|Afrique|-18.91,29.93||zimbabwéen|Zimbabwean|Harare@-17.83,31.05;Bulawayo@-20.15,28.58|`
