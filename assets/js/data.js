/* Temana Industri — prototype dataset
   Product names, categories and images are taken from temana.no.
   Specs, article numbers, prices, stock and SDS metadata are ILLUSTRATIVE demo data. */

const IMGBASE = 'assets/img/products/';

const T = {
  company: {
    name: 'Temana Industri AS',
    tagline: { no: 'Kjemikalier og renholdsprodukter til proffmarkedet', en: 'Chemicals and cleaning products for the professional market' },
    phone: '+47 51 61 93 60',
    phoneHref: '+4751619360',
    email: 'post@temana.no',
    address: 'Skurvemarka 10, 4331 Ålgård',
    orgnr: '992 561 181',
    founded: 2008
  },

  /* Industry segments — the new primary navigation axis */
  segments: [
    { id: 'storkjokken', no: 'Storkjøkken og storhusholdning', en: 'Commercial kitchens', icon: 'pot', photo: 'assets/img/photo/seg-storkjokken-hi.jpg',
      leadNo: 'Oppvask, grovrengjøring, overflatedesinfeksjon og HACCP-dokumentasjon for kjøkken i drift.',
      leadEn: 'Dishwashing, heavy-duty cleaning, surface disinfection and HACCP documentation for working kitchens.' },
    { id: 'naeringsmiddel', no: 'Næringsmiddelindustri', en: 'Food production', icon: 'factory', photo: 'assets/img/photo/seg-naeringsmiddel-hi.jpg',
      leadNo: 'Skumvask, CIP, desinfeksjon og syrer godkjent for bruk i næringsmiddelproduksjon.',
      leadEn: 'Foam cleaning, CIP, disinfection and acids approved for food production environments.' },
    { id: 'transport', no: 'Transport og bilpleie', en: 'Transport and vehicle care', icon: 'truck', photo: 'assets/img/photo/seg-transport-hi.jpg',
      leadNo: 'Forvask, kaldavfetting, spylervæske og innvendig pleie for verksted og vaskehall.',
      leadEn: 'Pre-wash, cold degreasing, screen wash and interior care for workshops and wash bays.' },
    { id: 'landbruk', no: 'Landbruk', en: 'Agriculture', icon: 'leaf', photo: 'assets/img/photo/seg-landbruk-hi.jpg',
      leadNo: 'Tank- og sirkulasjonsvask, jurpleie, syrer og desinfeksjon for fjøs og melkerom.',
      leadEn: 'Tank and circulation cleaning, acids and disinfection for barns and milking parlours.' },
    { id: 'marine', no: 'Skip, offshore og båt', en: 'Marine and offshore', icon: 'anchor', photo: 'assets/img/photo/seg-marine-hi.jpg',
      leadNo: 'Allvask, jordslagsmiddel og impregnering som tåler sjø, salt og hardt vær.',
      leadEn: 'All-purpose wash, mould removers and impregnation built for salt, sea and hard weather.' },
    { id: 'industri', no: 'Industri og verksted', en: 'Industry and workshop', icon: 'gear', photo: 'assets/img/photo/seg-industri-hi.jpg',
      leadNo: 'Avfetting, metallrens, sveisespray, skjæreolje og rustbeskyttelse.',
      leadEn: 'Degreasing, metal cleaning, welding spray, cutting oil and corrosion protection.' },
    { id: 'renhold', no: 'Renholdsbedrifter', en: 'Cleaning contractors', icon: 'spray', photo: 'assets/img/photo/seg-renhold-hi.jpg',
      leadNo: 'Komplett sortiment til daglig renhold, med doseringsplaner og Svanemerkede alternativer.',
      leadEn: 'A full range for daily cleaning, with dosing plans and Nordic Swan labelled options.' },
    { id: 'helse', no: 'Helse og institusjon', en: 'Healthcare and institutions', icon: 'cross', photo: 'assets/img/photo/seg-helse-hi.jpg',
      leadNo: 'Desinfeksjon, håndhygiene og dokumenterte rutiner for sykehjem, legekontor og institusjon.',
      leadEn: 'Disinfection, hand hygiene and documented routines for care homes, clinics and institutions.' },
    { id: 'bygg', no: 'Bygg og entreprenør', en: 'Construction', icon: 'helmet', photo: 'assets/img/photo/seg-bygg-hi.jpg',
      leadNo: 'Byggvask, graffitifjerning, sementslørfjerner og håndrens for byggeplass.',
      leadEn: 'Builders cleans, graffiti removal, cement film removers and hand cleaners for site.' }
  ],

  /* Product groups — note "spray" rescues the 37 products currently in Ukategorisert */
  groups: [
    { id: 'rengjoring',    no: 'Rengjøringsmidler',            en: 'Cleaning agents' },
    { id: 'desinfeksjon',  no: 'Desinfeksjon',                 en: 'Disinfection' },
    { id: 'handpleie',     no: 'Håndpleie',                    en: 'Hand care' },
    { id: 'spray',         no: 'Spray- og verkstedprodukter',  en: 'Aerosols and workshop' },
    { id: 'kjemikalier',   no: 'Syrer, baser og alkoholer',    en: 'Acids, bases and alcohols' },
    { id: 'varmeoverforing', no: 'Varmeoverføringsvæsker',     en: 'Heat transfer fluids' },
    { id: 'spesial',       no: 'Spesialprodukter',             en: 'Speciality products' }
  ],

  /* GHS hazard pictograms */
  hazards: {
    GHS02: { no: 'Brannfarlig', en: 'Flammable' },
    GHS03: { no: 'Oksiderende', en: 'Oxidising' },
    GHS05: { no: 'Etsende', en: 'Corrosive' },
    GHS06: { no: 'Giftig', en: 'Toxic' },
    GHS07: { no: 'Helsefare', en: 'Health hazard' },
    GHS09: { no: 'Miljøfare', en: 'Environmental hazard' }
  },

  labels: {
    svane:  { no: 'Svanemerket',  en: 'Nordic Swan Ecolabel' },
    blomst: { no: 'EU-Blomsten',  en: 'EU Ecolabel' }
  }
};

/* ---------------------------------------------------------------------------
   PRODUCTS
   name / group / image  = real, from temana.no
   sku / price / pH / hazard / stock / SDS = illustrative demo data
--------------------------------------------------------------------------- */
T.products = [

/* --- Storkjøkken / storhusholdning ------------------------------------- */
{ id:'ecoforce-kraft', name:'Ecoforce Kraft', group:'rengjoring', segs:['storkjokken','renhold','industri'],
  img:'Ecoforce_kraft', ph:13, eco:'svane', hz:['GHS05'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Kraftig avfettingsmiddel for fjerning av olje og fett på svært skitne gulv og harde overflater. Anbefales på alle typer gulv, og er godt egnet til fjerning av sot og skitt etter brannskader. Må ikke brukes på polishbelagte gulv.',
       uses:['Industrigulv','Harde overflater','Sot etter brann','Verkstedgulv'] },
  en:{ desc:'Powerful degreaser for removing oil and grease from heavily soiled floors and hard surfaces. Suitable for all floor types and effective on soot after fire damage. Do not use on polished floors.',
       uses:['Industrial floors','Hard surfaces','Soot after fire','Workshop floors'] },
  packs:[{sku:'TI-1041-01',size:'1 L',list:149,net:119},{sku:'TI-1041-05',size:'5 L',list:579,net:449},{sku:'TI-1041-25',size:'25 L',list:2290,net:1795}],
  dose:{min:1,max:10, no:'1–10 % avhengig av tilsmussing', en:'1–10 % depending on soil level'} },

{ id:'blue-star-ocean', name:'Blue Star Ocean Ecoforce', group:'rengjoring', segs:['storkjokken','renhold'],
  img:'Blue-Star-Ocean', ph:8, eco:'svane', hz:[], stock:'lager', sds:true, popular:true,
  no:{ desc:'Allrengjøringsmiddel med frisk duft for daglig renhold av gulv og overflater. Svanemerket og trygt på de fleste vaskbare underlag.',
       uses:['Daglig renhold','Gulv','Overflater','Kontor'] },
  en:{ desc:'All-purpose cleaner with a fresh scent for daily cleaning of floors and surfaces. Nordic Swan labelled and safe on most washable surfaces.',
       uses:['Daily cleaning','Floors','Surfaces','Offices'] },
  packs:[{sku:'TI-1012-01',size:'1 L',list:109,net:86},{sku:'TI-1012-05',size:'5 L',list:429,net:339}],
  dose:{min:0.5,max:2, no:'0,5–2 % i kaldt eller lunkent vann', en:'0.5–2 % in cold or lukewarm water'} },

{ id:'allsafe-maskinoppvask', name:'Allsafe flytende maskinoppvask', group:'rengjoring', segs:['storkjokken','naeringsmiddel'],
  img:'Alsafe-Flytrende-oppvask', ph:13, eco:null, hz:['GHS05'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Flytende maskinoppvaskmiddel for profesjonelle oppvaskmaskiner. Effektivt mot fett og inntørkede matrester, også i hardt vann.',
       uses:['Oppvaskmaskin','Storkjøkken','Kantine'] },
  en:{ desc:'Liquid machine dishwashing detergent for professional dishwashers. Effective against grease and dried-on food residue, also in hard water.',
       uses:['Dishwasher','Commercial kitchen','Canteen'] },
  packs:[{sku:'TI-2101-10',size:'10 L',list:749,net:589},{sku:'TI-2101-25',size:'25 L',list:1690,net:1340}],
  dose:{min:0.1,max:0.3, no:'1–3 ml per liter vann', en:'1–3 ml per litre of water'} },

{ id:'pp60-power', name:'PP60 Power flytende maskinoppvask', group:'rengjoring', segs:['storkjokken','naeringsmiddel'],
  img:'PP-60', ph:13.5, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Høykonsentrert maskinoppvask for hardt vann og krevende drift. Gir rene glass og bestikk uten striper.',
       uses:['Oppvaskmaskin','Hardt vann','Glass og bestikk'] },
  en:{ desc:'Highly concentrated machine dishwashing detergent for hard water and demanding operations. Leaves glassware and cutlery streak-free.',
       uses:['Dishwasher','Hard water','Glass and cutlery'] },
  packs:[{sku:'TI-2106-25',size:'25 L',list:1890,net:1490}],
  dose:{min:0.1,max:0.4, no:'1–4 ml per liter vann', en:'1–4 ml per litre of water'} },

{ id:'ovencleaner', name:'Ovencleaner', group:'rengjoring', segs:['storkjokken'],
  img:'Ovencleaner', ph:13.5, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Sterkt alkalisk rengjøringsmiddel for stekeovner, grill og kombidampere. Løser opp brent fett og karbonbelegg.',
       uses:['Stekeovn','Grill','Kombidamper','Frityr'] },
  en:{ desc:'Strongly alkaline cleaner for ovens, grills and combi steamers. Dissolves burnt-on grease and carbon deposits.',
       uses:['Oven','Grill','Combi steamer','Fryer'] },
  packs:[{sku:'TI-2210-01',size:'1 L',list:189,net:149},{sku:'TI-2210-05',size:'5 L',list:729,net:579}],
  dose:null },

{ id:'freshaloo', name:'Freshaloo-Frisk WC rens', group:'rengjoring', segs:['storkjokken','renhold'],
  img:'Freshaloo-frisk-WC-rens', ph:2, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Surt sanitærrengjøringsmiddel som fjerner kalk, urinstein og rust fra WC, urinaler og servanter.',
       uses:['WC','Urinal','Servant','Sanitær'] },
  en:{ desc:'Acidic sanitary cleaner that removes limescale, urine scale and rust from toilets, urinals and basins.',
       uses:['Toilet','Urinal','Basin','Sanitary'] },
  packs:[{sku:'TI-2301-01',size:'1 L',list:119,net:95},{sku:'TI-2301-05',size:'5 L',list:449,net:359}],
  dose:null },

{ id:'klorrent', name:'Klorrent', group:'rengjoring', segs:['storkjokken','naeringsmiddel'],
  img:'Klorrent', ph:12.5, eco:null, hz:['GHS05','GHS09'], stock:'lager', sds:true,
  no:{ desc:'Klorholdig rengjøringsmiddel med blekende og desinfiserende effekt. Fjerner misfarging og lukt på fliser, fuger og sanitærutstyr.',
       uses:['Fliser og fuger','Sanitær','Misfarging','Lukt'] },
  en:{ desc:'Chlorinated cleaner with bleaching and disinfecting effect. Removes discolouration and odour from tiles, grout and sanitary fittings.',
       uses:['Tiles and grout','Sanitary','Discolouration','Odour'] },
  packs:[{sku:'TI-2402-05',size:'5 L',list:399,net:319},{sku:'TI-2402-25',size:'25 L',list:1590,net:1250}],
  dose:{min:2,max:5, no:'2–5 % i kaldt vann. Bland aldri med syre.', en:'2–5 % in cold water. Never mix with acid.'} },

{ id:'alkalisk-wash-blue', name:'Alkalisk Wash Blue (tepperens)', group:'rengjoring', segs:['renhold','storkjokken'],
  img:'Alkalisk-Wash-Blue', ph:10.5, eco:null, hz:['GHS07'], stock:'lager', sds:true,
  no:{ desc:'Tepperens for ekstraksjonsmaskin og flekkfjerning. Lavtskummende og egnet til tepper, møbelstoff og bilinteriør.',
       uses:['Tepper','Møbelstoff','Ekstraksjonsmaskin','Bilinteriør'] },
  en:{ desc:'Carpet cleaner for extraction machines and spot removal. Low-foaming and suitable for carpets, upholstery and car interiors.',
       uses:['Carpets','Upholstery','Extraction machine','Car interiors'] },
  packs:[{sku:'TI-2510-05',size:'5 L',list:519,net:415},{sku:'TI-2510-10',size:'10 L',list:959,net:759}],
  dose:{min:1,max:4, no:'1–4 % i ekstraksjonsmaskin', en:'1–4 % in extraction machines'} },

{ id:'gronnsape', name:'Grønnsåpe', group:'rengjoring', segs:['renhold','storkjokken','bygg'],
  img:'FAWA-100', ph:10, eco:null, hz:[], stock:'lager', sds:true,
  no:{ desc:'Klassisk grønnsåpe på naturlig basis for tregulv, malte flater og generelt vedlikeholdsrenhold.',
       uses:['Tregulv','Malte flater','Vedlikeholdsvask'] },
  en:{ desc:'Classic soft soap on a natural base for wooden floors, painted surfaces and general maintenance cleaning.',
       uses:['Wooden floors','Painted surfaces','Maintenance cleaning'] },
  packs:[{sku:'TI-2601-05',size:'5 L',list:349,net:279},{sku:'TI-2601-25',size:'25 L',list:1390,net:1095}],
  dose:{min:0.5,max:2, no:'0,5–2 % i lunkent vann', en:'0.5–2 % in lukewarm water'} },

{ id:'lavtskummende-grovrent', name:'Lavtskummende Grovrent', group:'rengjoring', segs:['renhold','industri'],
  img:'Lavtskummende-Grovrent-1L', ph:12, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Lavtskummende grovrengjøring for kombimaskin og gulvvaskemaskin. Fjerner fett og industrismuss uten skumproblemer.',
       uses:['Kombimaskin','Industrigulv','Grovrengjøring'] },
  en:{ desc:'Low-foaming heavy-duty cleaner for scrubber dryers and floor machines. Removes grease and industrial soiling without foaming problems.',
       uses:['Scrubber dryer','Industrial floors','Heavy-duty cleaning'] },
  packs:[{sku:'TI-2705-01',size:'1 L',list:139,net:109},{sku:'TI-2705-05',size:'5 L',list:529,net:419}],
  dose:{min:1,max:5, no:'1–5 % i maskintank', en:'1–5 % in the machine tank'} },

{ id:'pk5-grovrengjoring', name:'PK 5 grovrengjøring', group:'rengjoring', segs:['industri','renhold'],
  img:'PK5', ph:13, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Alkalisk grovrengjøring for tung tilsmussing i industri, verksted og produksjonslokaler.',
       uses:['Industri','Verksted','Produksjonslokaler'] },
  en:{ desc:'Alkaline heavy-duty cleaner for heavy soiling in industry, workshops and production facilities.',
       uses:['Industry','Workshop','Production facilities'] },
  packs:[{sku:'TI-2710-25',size:'25 L',list:1690,net:1340}],
  dose:{min:2,max:10, no:'2–10 % avhengig av tilsmussing', en:'2–10 % depending on soil level'} },

{ id:'mp9-sterkvask', name:'MP9 Sterkvask', group:'rengjoring', segs:['industri','renhold'],
  img:null, ph:13.5, eco:null, hz:['GHS05'], stock:'bestilling', sds:true,
  no:{ desc:'Sterkt alkalisk universalvask for de tyngste oppgavene i industri og verksted.',
       uses:['Tung industri','Motorvask','Verksted'] },
  en:{ desc:'Strongly alkaline universal cleaner for the heaviest tasks in industry and workshops.',
       uses:['Heavy industry','Engine cleaning','Workshop'] },
  packs:[{sku:'TI-2712-25',size:'25 L',list:1790,net:1420}],
  dose:{min:2,max:15, no:'2–15 % avhengig av oppgave', en:'2–15 % depending on the task'} },

{ id:'caterclean-50', name:'Caterclean 50', group:'rengjoring', segs:['storkjokken'],
  img:null, ph:12, eco:null, hz:['GHS05'], stock:'bestilling', sds:true,
  no:{ desc:'Alkalisk kjøkkenrengjøring for fett på benker, avtrekk og utstyr i storkjøkken.',
       uses:['Kjøkkenbenk','Avtrekk','Kjøkkenutstyr'] },
  en:{ desc:'Alkaline kitchen cleaner for grease on worktops, extraction hoods and commercial kitchen equipment.',
       uses:['Worktops','Extraction hoods','Kitchen equipment'] },
  packs:[{sku:'TI-2205-10',size:'10 L',list:899,net:709}], dose:{min:2,max:8, no:'2–8 %', en:'2–8 %'} },

{ id:'d-stain', name:'D-stain bløtlegging', group:'rengjoring', segs:['storkjokken','naeringsmiddel'],
  img:'D-Stain', ph:11, eco:null, hz:['GHS07'], stock:'lager', sds:true,
  no:{ desc:'Pulver for bløtlegging av bestikk, kokekar og serveringsutstyr med inntørket eller brent belegg.',
       uses:['Bløtlegging','Bestikk','Kokekar'] },
  en:{ desc:'Powder for soaking cutlery, pots and serving equipment with dried-on or burnt residue.',
       uses:['Soaking','Cutlery','Cookware'] },
  packs:[{sku:'TI-2220-05',size:'5 kg',list:649,net:519}], dose:{min:1,max:3, no:'10–30 g per liter varmt vann', en:'10–30 g per litre of hot water'} },

{ id:'purina-rtu', name:'Purina RTU', group:'rengjoring', segs:['storkjokken','renhold'],
  img:'Purina-RTU-10L', ph:7.5, eco:null, hz:[], stock:'lager', sds:true,
  no:{ desc:'Bruksklart rengjøringsmiddel for daglig rengjøring av overflater. Krever ingen fortynning.',
       uses:['Bruksklar','Overflater','Daglig renhold'] },
  en:{ desc:'Ready-to-use cleaner for daily surface cleaning. No dilution required.',
       uses:['Ready to use','Surfaces','Daily cleaning'] },
  packs:[{sku:'TI-2810-10',size:'10 L',list:699,net:559}], dose:null },

{ id:'prempol-x', name:'Prempol X', group:'rengjoring', segs:['renhold'],
  img:'Prempol-X', ph:9, eco:null, hz:[], stock:'lager', sds:true,
  no:{ desc:'Polishvedlikehold for behandlede gulv. Rengjør og gir glans uten å bryte ned polishlaget.',
       uses:['Polishgulv','Vedlikehold','Glans'] },
  en:{ desc:'Polish maintenance for treated floors. Cleans and restores gloss without breaking down the polish layer.',
       uses:['Polished floors','Maintenance','Gloss'] },
  packs:[{sku:'TI-2820-05',size:'5 L',list:589,net:469}], dose:{min:0.5,max:2, no:'0,5–2 %', en:'0.5–2 %'} },

{ id:'speil-vindusvask', name:'Speil og vindusvask', group:'rengjoring', segs:['renhold','storkjokken'],
  img:'Speil-og-vindusvask-1', ph:9, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Hurtigtørkende vindus- og speilrens som gir stripefritt resultat på glass og blanke flater.',
       uses:['Vinduer','Speil','Glassflater','Rustfritt'] },
  en:{ desc:'Fast-drying window and mirror cleaner for a streak-free finish on glass and polished surfaces.',
       uses:['Windows','Mirrors','Glass','Stainless steel'] },
  packs:[{sku:'TI-2830-01',size:'1 L',list:109,net:86},{sku:'TI-2830-05',size:'5 L',list:429,net:339}], dose:null },

{ id:'savona', name:'Savona', group:'rengjoring', segs:['renhold','storkjokken'],
  img:'Savona-1', ph:6, eco:'svane', hz:[], stock:'lager', sds:true,
  no:{ desc:'Mildt, Svanemerket rengjøringsmiddel for daglig renhold der skånsomhet mot overflater og bruker er viktig.',
       uses:['Daglig renhold','Skånsom','Svanemerket'] },
  en:{ desc:'Mild, Nordic Swan labelled cleaner for daily cleaning where gentleness to surfaces and users matters.',
       uses:['Daily cleaning','Gentle','Nordic Swan'] },
  packs:[{sku:'TI-2840-05',size:'5 L',list:469,net:375}], dose:{min:0.5,max:2, no:'0,5–2 %', en:'0.5–2 %'} }
];

/* --- Næringsmiddelindustri og landbruk --------------------------------- */
T.products.push(
{ id:'a-skum-klor', name:'A-skum m/klor', group:'rengjoring', segs:['naeringsmiddel','storkjokken'],
  img:'A-skum-med-klor', ph:13, eco:null, hz:['GHS05','GHS09'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Alkalisk skumvask med klor for næringsmiddelindustri. Kombinerer fettløsende effekt med blekende virkning på organisk smuss, og brukes med skumutstyr på vegger, gulv og produksjonsutstyr.',
       uses:['Skumvask','Produksjonsutstyr','Vegger og gulv','Slakteri'] },
  en:{ desc:'Alkaline chlorinated foam cleaner for the food industry. Combines grease-cutting power with a bleaching effect on organic soil, applied with foam equipment to walls, floors and production equipment.',
       uses:['Foam cleaning','Production equipment','Walls and floors','Abattoir'] },
  packs:[{sku:'TI-3101-25',size:'25 L',list:1890,net:1490},{sku:'TI-3101-200',size:'200 L',list:13900,net:10900}],
  dose:{min:2,max:6, no:'2–6 % gjennom skuminjektor', en:'2–6 % through a foam injector'} },

{ id:'kraftvask', name:'Kraftvask', group:'rengjoring', segs:['naeringsmiddel','industri','landbruk'],
  img:'Kraftvask-25L', ph:13, eco:null, hz:['GHS05'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Kraftig alkalisk vaskemiddel for produksjonslokaler, næringsmiddelindustri og landbruk. Effektivt mot protein, fett og inntørket smuss.',
       uses:['Produksjonslokaler','Fett og protein','Høytrykksvask'] },
  en:{ desc:'Powerful alkaline detergent for production facilities, food industry and agriculture. Effective against protein, fat and dried-on soil.',
       uses:['Production facilities','Fat and protein','Pressure washing'] },
  packs:[{sku:'TI-3105-25',size:'25 L',list:1790,net:1420},{sku:'TI-3105-200',size:'200 L',list:12900,net:10200}],
  dose:{min:1,max:8, no:'1–8 % avhengig av metode', en:'1–8 % depending on method'} },

{ id:'bakcid', name:'Bakcid', group:'desinfeksjon', segs:['naeringsmiddel','landbruk'],
  img:null, ph:2.5, eco:null, hz:['GHS05'], stock:'bestilling', sds:true,
  no:{ desc:'Surt desinfeksjonsmiddel for melkerom, tanker og utstyr i næringsmiddelproduksjon. Fjerner kalk og desinfiserer i samme operasjon.',
       uses:['Melkerom','Tankvask','Kalkfjerning','Desinfeksjon'] },
  en:{ desc:'Acidic disinfectant for milking parlours, tanks and food production equipment. Removes limescale and disinfects in one operation.',
       uses:['Milking parlour','Tank cleaning','Descaling','Disinfection'] },
  packs:[{sku:'TI-3201-25',size:'25 L',list:1990,net:1570}],
  dose:{min:0.5,max:2, no:'0,5–2 % i sirkulasjonsvask', en:'0.5–2 % in circulation cleaning'} },

{ id:'peroxytabs', name:'PerOxytabs II (40-pk)', group:'desinfeksjon', segs:['naeringsmiddel','landbruk','storkjokken'],
  img:'PerOxytabs-II-40-pk-1', ph:4, eco:null, hz:['GHS07'], stock:'lager', sds:true,
  no:{ desc:'Desinfeksjonstabletter basert på peroksid. Enkel og nøyaktig dosering uten å håndtere flytende kjemikalier.',
       uses:['Tablettdosering','Desinfeksjon','Utstyr','Overflater'] },
  en:{ desc:'Peroxide-based disinfection tablets. Simple, accurate dosing without handling liquid chemicals.',
       uses:['Tablet dosing','Disinfection','Equipment','Surfaces'] },
  packs:[{sku:'TI-3210-40',size:'40 stk',list:649,net:519}],
  dose:{min:1,max:2, no:'1 tablett per 5–10 liter vann', en:'1 tablet per 5–10 litres of water'} },

{ id:'syre-landbruk', name:'Syre', group:'rengjoring', segs:['landbruk','naeringsmiddel'],
  img:'Syre', ph:1.5, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Surt rengjøringsmiddel for fjerning av kalk, melkestein og mineralbelegg i melkerom og produksjonsanlegg.',
       uses:['Melkestein','Kalk','Sirkulasjonsvask','Mineralbelegg'] },
  en:{ desc:'Acidic cleaner for removing limescale, milkstone and mineral deposits in milking parlours and production plants.',
       uses:['Milkstone','Limescale','Circulation cleaning','Mineral deposits'] },
  packs:[{sku:'TI-3301-25',size:'25 L',list:1490,net:1180}],
  dose:{min:0.5,max:2, no:'0,5–2 % i sirkulasjon', en:'0.5–2 % in circulation'} },

{ id:'tank-sirkulasjonsvask', name:'Tank og sirkulasjonsvask', group:'rengjoring', segs:['landbruk','naeringsmiddel'],
  img:null, ph:13, eco:null, hz:['GHS05'], stock:'bestilling', sds:true,
  no:{ desc:'Alkalisk CIP-middel for automatisk tank- og rørvask. Lavtskummende og egnet for lukkede systemer.',
       uses:['CIP','Tankvask','Rørsystem','Lavtskummende'] },
  en:{ desc:'Alkaline CIP detergent for automatic tank and pipeline cleaning. Low-foaming and suited to closed systems.',
       uses:['CIP','Tank cleaning','Pipelines','Low foam'] },
  packs:[{sku:'TI-3310-25',size:'25 L',list:1690,net:1340},{sku:'TI-3310-200',size:'200 L',list:11900,net:9400}],
  dose:{min:0.5,max:3, no:'0,5–3 % ved 60–80 °C', en:'0.5–3 % at 60–80 °C'} }
);

/* --- Transport og bilpleie --------------------------------------------- */
T.products.push(
{ id:'forvask-spesial', name:'Forvask Spesial', group:'rengjoring', segs:['transport'],
  img:'BC-Forvask-Spesial', ph:13, eco:null, hz:['GHS05'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Alkalisk forvask for kjøretøy. Løser trafikkfilm, veisalt og organisk smuss før hovedvask, og er egnet for både manuell påføring og vaskeanlegg.',
       uses:['Forvask','Lastebil','Vaskehall','Trafikkfilm'] },
  en:{ desc:'Alkaline pre-wash for vehicles. Loosens traffic film, road salt and organic soil before the main wash. Suitable for manual application and wash plants.',
       uses:['Pre-wash','Trucks','Wash bay','Traffic film'] },
  packs:[{sku:'TI-4101-25',size:'25 L',list:1690,net:1340},{sku:'TI-4101-200',size:'200 L',list:11500,net:9100}],
  dose:{min:2,max:8, no:'2–8 % gjennom skumlanse', en:'2–8 % through a foam lance'} },

{ id:'kaldavfetting', name:'Temana lavaromatisk kaldavfetting', group:'rengjoring', segs:['transport','industri'],
  img:'Temana-Lavaromatisk-Kaldavfetting-D-60', ph:null, eco:null, hz:['GHS02','GHS09'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Lavaromatisk kaldavfetting for understell, motor og chassis. Løser olje, asfalt og tjære uten oppvarming.',
       uses:['Understell','Motorvask','Asfalt og tjære','Chassis'] },
  en:{ desc:'Low-aromatic cold degreaser for undercarriage, engine and chassis. Dissolves oil, asphalt and tar without heating.',
       uses:['Undercarriage','Engine cleaning','Asphalt and tar','Chassis'] },
  packs:[{sku:'TI-4110-25',size:'25 L',list:2190,net:1740},{sku:'TI-4110-200',size:'200 L',list:14900,net:11800}],
  dose:null },

{ id:'allrent', name:'Allrent', group:'rengjoring', segs:['transport','renhold'],
  img:null, ph:10, eco:null, hz:[], stock:'bestilling', sds:true,
  no:{ desc:'Universalrengjøring for interiør, plast og lakkerte flater i kjøretøy og verksted.',
       uses:['Interiør','Plast','Lakk','Universal'] },
  en:{ desc:'Universal cleaner for interiors, plastics and painted surfaces in vehicles and workshops.',
       uses:['Interiors','Plastics','Paintwork','Universal'] },
  packs:[{sku:'TI-4120-05',size:'5 L',list:429,net:339},{sku:'TI-4120-25',size:'25 L',list:1590,net:1250}],
  dose:{min:1,max:5, no:'1–5 %', en:'1–5 %'} },

{ id:'prima-klar-1l', name:'Prima vindusspylervæske klar til bruk 1 L', group:'rengjoring', segs:['transport'],
  img:'Prima-vindusspylervaeske-klar-til-bruk-1L', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Bruksklar vindusspylervæske med frostsikring. Klar til påfylling rett på tanken.', uses:['Bruksklar','Frostsikret','Personbil'] },
  en:{ desc:'Ready-to-use screen wash with antifreeze protection. Fill straight into the reservoir.', uses:['Ready to use','Frost protected','Passenger cars'] },
  packs:[{sku:'TI-4201-01',size:'1 L',list:69,net:55}], dose:null },

{ id:'prima-klar-5l', name:'Prima vindusspylervæske klar til bruk 5 L', group:'rengjoring', segs:['transport'],
  img:'Prima-vindusspylervaeske-klar-til-bruk-5L-1', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Bruksklar vindusspylervæske med frostsikring i 5-liters kanne for verksted og flåte.', uses:['Bruksklar','Frostsikret','Flåte'] },
  en:{ desc:'Ready-to-use screen wash with antifreeze protection in a 5 litre can for workshops and fleets.', uses:['Ready to use','Frost protected','Fleet'] },
  packs:[{sku:'TI-4202-05',size:'5 L',list:229,net:182}], dose:null },

{ id:'prima-konsentrat-1l', name:'Prima vindusspylervæske konsentrat 1 L', group:'rengjoring', segs:['transport'],
  img:'Prima-vindusspylervaeske-konsentrat-1L', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Konsentrert vindusspylervæske som fortynnes etter ønsket frostsikring.', uses:['Konsentrat','Frostsikring','Personbil'] },
  en:{ desc:'Concentrated screen wash, diluted to the frost protection level you need.', uses:['Concentrate','Frost protection','Passenger cars'] },
  packs:[{sku:'TI-4203-01',size:'1 L',list:99,net:79}],
  dose:{min:20,max:100, no:'Fortynnes 1:4 til ufortynnet etter ønsket frostsikring', en:'Dilute 1:4 to neat depending on frost protection required'} },

{ id:'prima-konsentrat-5l', name:'Prima vindusspylervæske konsentrat 5 L', group:'rengjoring', segs:['transport'],
  img:'Prima-vindusspylervaeske-konsentrat-5L-1', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Konsentrert vindusspylervæske i 5-liters kanne for verksted og flåtedrift.', uses:['Konsentrat','Verksted','Flåte'] },
  en:{ desc:'Concentrated screen wash in a 5 litre can for workshops and fleet operations.', uses:['Concentrate','Workshop','Fleet'] },
  packs:[{sku:'TI-4204-05',size:'5 L',list:379,net:299}],
  dose:{min:20,max:100, no:'Fortynnes 1:4 til ufortynnet', en:'Dilute 1:4 to neat'} },

{ id:'tias-klar-1l', name:'TIAS vindusspylervæske klar til bruk 1 L', group:'rengjoring', segs:['transport'],
  img:'TIAS-vindusspylervaeske-klar-til-bruk-1L', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Temanas egen bruksklare spylervæske med frostsikring.', uses:['Bruksklar','Frostsikret','Egen merkevare'] },
  en:{ desc:"Temana's own ready-to-use screen wash with antifreeze protection.", uses:['Ready to use','Frost protected','Own brand'] },
  packs:[{sku:'TI-4211-01',size:'1 L',list:65,net:52}], dose:null },

{ id:'tias-klar-5l', name:'TIAS vindusspylervæske klar til bruk 5 L', group:'rengjoring', segs:['transport'],
  img:'TIAS-vindusspylervaeske-klar-til-bruk-5L', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Temanas egen bruksklare spylervæske i 5-liters kanne. Lagervare hele året.', uses:['Bruksklar','Frostsikret','Lagervare'] },
  en:{ desc:"Temana's own ready-to-use screen wash in a 5 litre can. In stock all year.", uses:['Ready to use','Frost protected','In stock'] },
  packs:[{sku:'TI-4212-05',size:'5 L',list:215,net:169}], dose:null },

{ id:'tias-konsentrat-1l', name:'TIAS vindusspylervæske konsentrat 1 L', group:'rengjoring', segs:['transport'],
  img:'TIAS-vindusspylervaeske-konsentrat-1L', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Konsentrert spylervæske fra Temana, fortynnes etter behov.', uses:['Konsentrat','Frostsikring'] },
  en:{ desc:'Concentrated screen wash from Temana, diluted as required.', uses:['Concentrate','Frost protection'] },
  packs:[{sku:'TI-4213-01',size:'1 L',list:95,net:76}],
  dose:{min:20,max:100, no:'Fortynnes 1:4 til ufortynnet', en:'Dilute 1:4 to neat'} },

{ id:'tias-konsentrat-5l', name:'TIAS vindusspylervæske konsentrat 5 L', group:'rengjoring', segs:['transport'],
  img:'TIAS-vindusspylervaeske-konsentrat-5L-1', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Konsentrert spylervæske i 5-liters kanne. Rimeligste løsning for flåte og verksted.', uses:['Konsentrat','Flåte','Verksted'] },
  en:{ desc:'Concentrated screen wash in a 5 litre can. The most economical option for fleets and workshops.', uses:['Concentrate','Fleet','Workshop'] },
  packs:[{sku:'TI-4214-05',size:'5 L',list:359,net:285}],
  dose:{min:20,max:100, no:'Fortynnes 1:4 til ufortynnet', en:'Dilute 1:4 to neat'} },

{ id:'vindusspylervaeske-bulk', name:'Vindusspylervæske bulk', group:'kjemikalier', segs:['transport'],
  img:null, ph:null, eco:null, hz:['GHS02'], stock:'bestilling', sds:true,
  no:{ desc:'Spylervæske levert i fat eller IBC-container for storforbrukere og flåteoperatører.', uses:['Bulk','IBC','Flåte','Storforbruk'] },
  en:{ desc:'Screen wash supplied in drums or IBC containers for high-volume users and fleet operators.', uses:['Bulk','IBC','Fleet','High volume'] },
  packs:[{sku:'TI-4220-200',size:'200 L',list:5900,net:4650},{sku:'TI-4220-1000',size:'1000 L IBC',list:24900,net:19500}], dose:null }
);

/* --- Håndpleie og desinfeksjon ----------------------------------------- */
T.products.push(
{ id:'handrens-ekstra', name:'Håndrens ekstra', group:'handpleie', segs:['industri','transport','bygg'],
  img:'Handrens-Extra', ph:7, eco:null, hz:[], stock:'lager', sds:true, popular:true,
  no:{ desc:'Kraftig håndrens med slipemiddel for olje, fett, sot og trykksverte. Tilsatt pleiestoffer som motvirker uttørking.',
       uses:['Olje og fett','Verksted','Med slipemiddel','Trykksverte'] },
  en:{ desc:'Heavy-duty hand cleaner with abrasive for oil, grease, soot and printing ink. Contains conditioners that counteract drying.',
       uses:['Oil and grease','Workshop','With abrasive','Printing ink'] },
  packs:[{sku:'TI-5101-03',size:'3 L',list:449,net:359}], dose:null },

{ id:'naturell-handrens', name:'Naturell Håndrens', group:'handpleie', segs:['storkjokken','renhold','helse'],
  img:'Naturell-handrens', ph:5.5, eco:'svane', hz:[], stock:'lager', sds:true,
  no:{ desc:'Mild, parfymefri og Svanemerket håndsåpe for hyppig håndvask. Egnet der huden belastes mange ganger daglig.',
       uses:['Parfymefri','Hyppig håndvask','Svanemerket','Sensitiv hud'] },
  en:{ desc:'Mild, fragrance-free and Nordic Swan labelled hand soap for frequent washing. Suited to skin under repeated daily stress.',
       uses:['Fragrance free','Frequent washing','Nordic Swan','Sensitive skin'] },
  packs:[{sku:'TI-5110-06',size:'600 ml',list:89,net:71},{sku:'TI-5110-05',size:'5 L',list:519,net:415}], dose:null },

{ id:'camferin', name:'Camferin', group:'handpleie', segs:['industri','transport','bygg'],
  img:'Camferin', ph:6, eco:null, hz:[], stock:'lager', sds:true,
  no:{ desc:'Håndkrem som gjenoppbygger huden etter arbeid med kjemikalier, vann og kulde.',
       uses:['Håndkrem','Hudpleie','Etter arbeid'] },
  en:{ desc:'Hand cream that restores skin after working with chemicals, water and cold.',
       uses:['Hand cream','Skin care','After work'] },
  packs:[{sku:'TI-5120-05',size:'500 ml',list:149,net:119}], dose:null },

{ id:'cachan-fresh', name:'Dispenser såpe Cachan Fresh', group:'handpleie', segs:['storkjokken','renhold'],
  img:'Cachan-Fresh', ph:6, eco:'svane', hz:[], stock:'lager', sds:true,
  no:{ desc:'Håndsåpe i dispenserpatron for toaletter og garderober med høy trafikk.',
       uses:['Dispenser','Toalett','Garderobe','Høy trafikk'] },
  en:{ desc:'Hand soap in a dispenser cartridge for high-traffic washrooms and changing rooms.',
       uses:['Dispenser','Washroom','Changing room','High traffic'] },
  packs:[{sku:'TI-5130-08',size:'800 ml',list:119,net:95}], dose:null },

{ id:'industri-vatservietter', name:'Industri våtservietter, boks à 150 stk', group:'handpleie', segs:['industri','transport','bygg'],
  img:'Industri-vatservietter-boks-a-150-stk', ph:null, eco:null, hz:[], stock:'lager', sds:true,
  no:{ desc:'Kraftige våtservietter for hender, verktøy og overflater der vann ikke er tilgjengelig.',
       uses:['Uten vann','Verktøy','Hender','Feltbruk'] },
  en:{ desc:'Heavy-duty wet wipes for hands, tools and surfaces where water is not available.',
       uses:['Waterless','Tools','Hands','Field use'] },
  packs:[{sku:'TI-5140-150',size:'150 stk',list:229,net:182}], dose:null },

{ id:'tias-desinfeksjon-1l', name:'TIAS Desinfeksjonsmiddel 1 L', group:'desinfeksjon', segs:['storkjokken','naeringsmiddel','helse','renhold'],
  img:'TIAS-Desinfeksjonsmiddel-1L-1', ph:7, eco:null, hz:['GHS02'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Alkoholbasert desinfeksjonsmiddel for hender og overflater. Virker raskt og fordamper uten rester.',
       uses:['Hender','Overflater','Alkoholbasert','Hurtigvirkende'] },
  en:{ desc:'Alcohol-based disinfectant for hands and surfaces. Acts fast and evaporates without residue.',
       uses:['Hands','Surfaces','Alcohol based','Fast acting'] },
  packs:[{sku:'TI-5201-01',size:'1 L',list:159,net:127}], dose:null },

{ id:'tias-desinfeksjon-5l', name:'TIAS Desinfeksjonsmiddel 5 L', group:'desinfeksjon', segs:['storkjokken','naeringsmiddel','helse','renhold'],
  img:'TIAS-Desinfeksjonsmiddel-5L-1', ph:7, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Alkoholbasert desinfeksjonsmiddel i 5-liters kanne for etterfylling av dispensere.',
       uses:['Etterfylling','Dispenser','Alkoholbasert'] },
  en:{ desc:'Alcohol-based disinfectant in a 5 litre can for refilling dispensers.',
       uses:['Refill','Dispenser','Alcohol based'] },
  packs:[{sku:'TI-5202-05',size:'5 L',list:629,net:499}], dose:null },

{ id:'desinfekt-harde', name:'Desinfekt (harde overflater)', group:'desinfeksjon', segs:['naeringsmiddel','storkjokken','helse'],
  img:'Desinfekt-2', ph:7, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Overflatedesinfeksjon for harde, rengjorte flater i kjøkken, produksjon og helsebygg.',
       uses:['Harde overflater','Kjøkken','Produksjon','Helsebygg'] },
  en:{ desc:'Surface disinfectant for hard, pre-cleaned surfaces in kitchens, production and healthcare buildings.',
       uses:['Hard surfaces','Kitchen','Production','Healthcare'] },
  packs:[{sku:'TI-5210-01',size:'1 L',list:169,net:135},{sku:'TI-5210-05',size:'5 L',list:659,net:525}], dose:null },

{ id:'dispenser-1000ml', name:'Berøringsfri dispenser 1000 ml', group:'desinfeksjon', segs:['storkjokken','naeringsmiddel','helse','renhold'],
  img:'Beroringsfri-dispenser-desinfeksjonsmiddel-1000-ml', ph:null, eco:null, hz:[], stock:'lager', sds:false,
  no:{ desc:'Veggmontert berøringsfri dispenser for desinfeksjonsmiddel eller håndsprit, 1000 ml.',
       uses:['Berøringsfri','Veggmontert','1000 ml','Utstyr'] },
  en:{ desc:'Wall-mounted touch-free dispenser for disinfectant or hand sanitiser, 1000 ml.',
       uses:['Touch free','Wall mounted','1000 ml','Equipment'] },
  packs:[{sku:'TI-5301-00',size:'1 stk',list:1290,net:990}], dose:null },

{ id:'dispenser-50ml', name:'Berøringsfri desinfeksjonsdispenser 50 ml', group:'desinfeksjon', segs:['storkjokken','helse'],
  img:'Beroringsfri-Desinfeksjonsdispenser-50-ml', ph:null, eco:null, hz:[], stock:'lager', sds:false,
  no:{ desc:'Kompakt berøringsfri dispenser for bordplassering eller mindre rom.',
       uses:['Berøringsfri','Bordmodell','Kompakt','Utstyr'] },
  en:{ desc:'Compact touch-free dispenser for desktop placement or smaller rooms.',
       uses:['Touch free','Desktop','Compact','Equipment'] },
  packs:[{sku:'TI-5302-00',size:'1 stk',list:549,net:429}], dose:null }
);

/* --- Marine, skip og offshore ------------------------------------------ */
T.products.push(
{ id:'allvask-offshore', name:'Allvask offshore/inshore', group:'rengjoring', segs:['marine','industri'],
  img:'Alkalisk-Offshore-25L', ph:13, eco:null, hz:['GHS05'], stock:'lager', sds:true, popular:true,
  no:{ desc:'Alkalisk allvask utviklet for maritime forhold. Fjerner olje, sot og saltbelegg på dekk, maskinrom og konstruksjoner.',
       uses:['Dekk','Maskinrom','Saltbelegg','Offshore'] },
  en:{ desc:'Alkaline all-purpose wash developed for maritime conditions. Removes oil, soot and salt deposits from decks, engine rooms and structures.',
       uses:['Decks','Engine room','Salt deposits','Offshore'] },
  packs:[{sku:'TI-6101-25',size:'25 L',list:1990,net:1570},{sku:'TI-6101-200',size:'200 L',list:13500,net:10700}],
  dose:{min:2,max:10, no:'2–10 % avhengig av tilsmussing', en:'2–10 % depending on soil level'} },

{ id:'marine-cleaner', name:'Marine Cleaner', group:'rengjoring', segs:['marine'],
  img:'Marine-Cleaner-25L', ph:11, eco:null, hz:['GHS07'], stock:'lager', sds:true,
  no:{ desc:'Skånsom, men effektiv vask for gelcoat, glassfiber og lakkerte båtflater.',
       uses:['Gelcoat','Glassfiber','Båtvask','Skrog'] },
  en:{ desc:'Gentle but effective wash for gelcoat, fibreglass and painted boat surfaces.',
       uses:['Gelcoat','Fibreglass','Boat wash','Hull'] },
  packs:[{sku:'TI-6110-25',size:'25 L',list:1790,net:1420}],
  dose:{min:1,max:5, no:'1–5 %', en:'1–5 %'} },

{ id:'jordslagsmiddel-1l', name:'Jordslagsmiddel 1 L', group:'rengjoring', segs:['marine','bygg'],
  img:'Jordslagsmiddel-1L-med-spray-1', ph:12, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Fjerner mugg, jordslag og svertesopp på kalesjer, puter, fuger og utvendige flater. Leveres med sprayhode.',
       uses:['Mugg og jordslag','Kalesje','Puter','Med spray'] },
  en:{ desc:'Removes mould, mildew and black fungus from canopies, cushions, grout and exterior surfaces. Supplied with a spray head.',
       uses:['Mould and mildew','Canopy','Cushions','With spray'] },
  packs:[{sku:'TI-6201-01',size:'1 L',list:179,net:142}], dose:null },

{ id:'jordslagsmiddel-5l', name:'Jordslagsmiddel 5 L', group:'rengjoring', segs:['marine','bygg'],
  img:'Jordslagsmiddel-5L-1', ph:12, eco:null, hz:['GHS05'], stock:'lager', sds:true,
  no:{ desc:'Jordslagsmiddel i 5-liters kanne for større flater, marinaer og båtopplag.',
       uses:['Mugg og jordslag','Større flater','Marina','Båtopplag'] },
  en:{ desc:'Mould remover in a 5 litre can for larger areas, marinas and boatyards.',
       uses:['Mould and mildew','Large areas','Marina','Boatyard'] },
  packs:[{sku:'TI-6202-05',size:'5 L',list:649,net:519}], dose:null },

{ id:'kalesjeimpregnering', name:'Kalesjeimpregnering', group:'spesial', segs:['marine'],
  img:'Kalesjeimpregnering-1', ph:null, eco:null, hz:['GHS02'], stock:'lager', sds:true,
  no:{ desc:'Vann- og smussavvisende impregnering for kalesjer, presenninger og tekstiler utendørs.',
       uses:['Impregnering','Kalesje','Presenning','Vannavvisende'] },
  en:{ desc:'Water and dirt repellent impregnation for canopies, tarpaulins and outdoor textiles.',
       uses:['Impregnation','Canopy','Tarpaulin','Water repellent'] },
  packs:[{sku:'TI-6301-05',size:'500 ml',list:199,net:159},{sku:'TI-6301-01',size:'1 L',list:349,net:279}], dose:null }
);

/* --- Spray- og verkstedprodukter ---------------------------------------
   These 37 products currently sit in "Ukategorisert" on temana.no with
   placeholder images. Giving them a real group, segments and data is one of
   the clearest wins in the redesign.                                      */
(function () {
  const spray = [
    ['fuktfordriver-222','222 Smørende Fuktfordriver','400 ml',139,
      'Smørende fuktfordriver som fortrenger vann, hindrer korrosjon og løsner fastrustede deler.',
      'Lubricating water displacer that drives out moisture, prevents corrosion and frees seized parts.',
      ['Fuktfordriver','Korrosjon','Fastrustet','Smøring'],['GHS02'],['industri','transport','marine']],
    ['chain-lube-pro','Chain Lube Pro','400 ml',169,
      'Kjedesmøring med høy vedheft som ikke slynges av ved høy hastighet.',
      'High-adhesion chain lubricant that does not fling off at speed.',
      ['Kjedesmøring','Høy vedheft','Transmisjon'],['GHS02'],['industri','transport']],
    ['citrusavfetter','Citrusavfetter','400 ml',159,
      'Avfetter på sitrusbasis som løser olje, fett og lim med mild lukt.',
      'Citrus-based degreaser that dissolves oil, grease and adhesive with a mild odour.',
      ['Avfetting','Sitrusbasert','Limrester'],['GHS02'],['industri','transport']],
    ['copper-alu','Copper Alu','400 ml',199,
      'Kobber- og aluminiumsbasert monteringspasta for høy temperatur og bolteforbindelser.',
      'Copper and aluminium assembly paste for high temperatures and bolted joints.',
      ['Monteringspasta','Høy temperatur','Bolter'],['GHS02'],['industri','transport']],
    ['cr-316','CR-316 Rustfri Stålspray','500 ml',209,
      'Rustfri stålspray som gir et korrosjonsbeskyttende belegg med metallisk finish.',
      'Stainless steel spray that leaves a corrosion-protective coating with a metallic finish.',
      ['Rustfritt','Korrosjonsbeskyttelse','Belegg'],['GHS02'],['industri','naeringsmiddel']],
    ['cs-1300','CS-1300 Slippmiddel','500 ml',189,
      'Slippmiddel for sprøytestøping og forming som hindrer at emnet fester seg i formen.',
      'Release agent for injection moulding and forming that stops the part sticking in the mould.',
      ['Slippmiddel','Sprøytestøping','Form'],['GHS02'],['industri']],
    ['dl-44','DL-44 Avfetter','500 ml',165,
      'Hurtigfordampende avfetter for bremser, kontakter og mekaniske deler.',
      'Fast-evaporating degreaser for brakes, contacts and mechanical parts.',
      ['Bremserens','Hurtigfordampende','Mekanikk'],['GHS02'],['industri','transport']],
    ['drill-cutting-oil','Drill Cutting Oil','400 ml',179,
      'Skjærevæske for boring og gjengeskjæring som forlenger levetiden på verktøy.',
      'Cutting fluid for drilling and thread cutting that extends tool life.',
      ['Boring','Gjengeskjæring','Verktøy'],['GHS02'],['industri']],
    ['el-k80','EL-K80 Elektrorens','500 ml',185,
      'Rens for elektriske komponenter og kontakter. Etterlater ingen rester og er trygg på de fleste plasttyper.',
      'Cleaner for electrical components and contacts. Leaves no residue and is safe on most plastics.',
      ['Elektronikk','Kontakter','Rester fri'],['GHS02'],['industri','marine']],
    ['els-33','ELS-33 Rustbeskyttende lys','500 ml',195,
      'Lys, gjennomsiktig rustbeskyttelse for hulrom og eksponerte metallflater.',
      'Light, transparent corrosion protection for cavities and exposed metal surfaces.',
      ['Rustbeskyttelse','Hulrom','Gjennomsiktig'],['GHS02'],['industri','marine','transport']],
    ['emc-02','EMC-02 Sveisespray','500 ml',175,
      'Sveisespray som hindrer at sveisesprut fester seg på dyse og arbeidsstykke.',
      'Welding spray that stops spatter sticking to the nozzle and workpiece.',
      ['Sveising','Sveisesprut','Dyse'],['GHS02'],['industri']],
    ['fw-1661','FW-1661 Lekksøker','400 ml',159,
      'Lekksøkespray som danner synlige bobler ved gasslekkasjer på rør og koblinger.',
      'Leak detection spray that forms visible bubbles at gas leaks on pipes and fittings.',
      ['Lekkasjesøk','Gass','Rør og koblinger'],[],['industri','marine']],
    ['gf-154','GF-154 Glassrens','500 ml',139,
      'Skummende glassrens som gir stripefritt resultat på vinduer og speil.',
      'Foaming glass cleaner for a streak-free finish on windows and mirrors.',
      ['Glass','Skummende','Stripefritt'],['GHS02'],['transport','renhold']],
    ['kc-32','KC-32 Skjæreolje','500 ml',179,
      'Skjæreolje for dreiing, fresing og gjenging i stål og rustfritt.',
      'Cutting oil for turning, milling and threading in steel and stainless steel.',
      ['Dreiing','Fresing','Gjenging'],['GHS02'],['industri']],
    ['ma-4000','MA-4000 Metallrens','500 ml',185,
      'Metallrens som fjerner oksidasjon, flekker og belegg fra blanke metallflater.',
      'Metal cleaner that removes oxidation, staining and deposits from bright metal surfaces.',
      ['Metallrens','Oksidasjon','Polering'],['GHS02','GHS07'],['industri']],
    ['master-aluzink','Master Aluzink','400 ml',199,
      'Sinkrik galvaniseringsspray for reparasjon av varmforsinkede flater og sveiseskjøter.',
      'Zinc-rich galvanising spray for repairing hot-dip galvanised surfaces and welded joints.',
      ['Galvanisering','Sink','Sveiseskjøt'],['GHS02','GHS09'],['industri','bygg','marine']]
  ];
  spray.forEach(function (s) {
    T.products.push({
      id: s[0], name: s[1], group: 'spray', segs: s[8], img: null,
      ph: null, eco: null, hz: s[7], stock: 'lager', sds: true,
      no: { desc: s[4], uses: s[6] },
      en: { desc: s[5], uses: s[6] },
      packs: [{ sku: 'TI-7' + String(700 + spray.indexOf(s)), size: s[2], list: s[3], net: Math.round(s[3] * 0.79) }],
      dose: null
    });
  });
})();

/* --- Syrer, baser, alkoholer og varmeoverføring ------------------------ */
T.products.push(
{ id:'fosforsyre-85', name:'Fosforsyre 85 %', group:'kjemikalier', segs:['industri','naeringsmiddel'],
  img:null, ph:1, eco:null, hz:['GHS05'], stock:'bestilling', sds:true,
  no:{ desc:'Teknisk fosforsyre 85 % for avkalking, rustomvandling og pH-justering i industrielle prosesser.',
       uses:['Avkalking','Rustomvandling','pH-justering'] },
  en:{ desc:'Technical phosphoric acid 85 % for descaling, rust conversion and pH adjustment in industrial processes.',
       uses:['Descaling','Rust conversion','pH adjustment'] },
  packs:[{sku:'TI-8101-25',size:'25 L',list:2290,net:1795},{sku:'TI-8101-200',size:'200 L',list:15900,net:12500}], dose:null },

{ id:'isopropanol', name:'Isopropanol', group:'kjemikalier', segs:['industri','naeringsmiddel','helse'],
  img:null, ph:7, eco:null, hz:['GHS02','GHS07'], stock:'lager', sds:true,
  no:{ desc:'Isopropanol (IPA) for rens av overflater, elektronikk og som tørkemiddel i industriell bruk.',
       uses:['Overflaterens','Elektronikk','Tørkemiddel','Løsemiddel'] },
  en:{ desc:'Isopropanol (IPA) for surface cleaning, electronics and as a drying agent in industrial use.',
       uses:['Surface cleaning','Electronics','Drying agent','Solvent'] },
  packs:[{sku:'TI-8110-05',size:'5 L',list:649,net:519},{sku:'TI-8110-25',size:'25 L',list:2690,net:2120},{sku:'TI-8110-200',size:'200 L',list:18900,net:14900}], dose:null },

{ id:'kaustisk-soda', name:'Kaustisk soda', group:'kjemikalier', segs:['industri','naeringsmiddel'],
  img:null, ph:14, eco:null, hz:['GHS05'], stock:'bestilling', sds:true,
  no:{ desc:'Natriumhydroksid i fast form for avløpsrens, CIP-anlegg og industriell pH-justering.',
       uses:['Avløp','CIP','pH-justering','Fast form'] },
  en:{ desc:'Sodium hydroxide in solid form for drain cleaning, CIP systems and industrial pH adjustment.',
       uses:['Drains','CIP','pH adjustment','Solid form'] },
  packs:[{sku:'TI-8120-25',size:'25 kg',list:1890,net:1490}], dose:null },

{ id:'natriumhypokloritt', name:'Natriumhypokloritt', group:'kjemikalier', segs:['industri','naeringsmiddel'],
  img:null, ph:13, eco:null, hz:['GHS05','GHS09'], stock:'bestilling', sds:true,
  no:{ desc:'Klorbleik for desinfeksjon, vannbehandling og industriell rengjøring. Må aldri blandes med syre.',
       uses:['Desinfeksjon','Vannbehandling','Bleking'] },
  en:{ desc:'Sodium hypochlorite for disinfection, water treatment and industrial cleaning. Never mix with acid.',
       uses:['Disinfection','Water treatment','Bleaching'] },
  packs:[{sku:'TI-8130-25',size:'25 L',list:1290,net:1020},{sku:'TI-8130-200',size:'200 L',list:8900,net:7000}], dose:null },

{ id:'saltsyre', name:'Saltsyre 33–35 %', group:'kjemikalier', segs:['industri','bygg'],
  img:null, ph:0.5, eco:null, hz:['GHS05','GHS07'], stock:'bestilling', sds:true,
  no:{ desc:'Teknisk saltsyre for avkalking, betongrens og pH-regulering. Krever fullt verneutstyr.',
       uses:['Avkalking','Betongrens','pH-regulering'] },
  en:{ desc:'Technical hydrochloric acid for descaling, concrete cleaning and pH control. Full PPE required.',
       uses:['Descaling','Concrete cleaning','pH control'] },
  packs:[{sku:'TI-8140-25',size:'25 L',list:1590,net:1250}], dose:null },

{ id:'spesialgranulat', name:'Spesialgranulat', group:'spesial', segs:['industri','bygg','transport'],
  img:null, ph:null, eco:null, hz:[], stock:'lager', sds:true,
  no:{ desc:'Absorpsjonsgranulat for oppsamling av olje, drivstoff og kjemikaliesøl på gulv og asfalt.',
       uses:['Absorbent','Oljesøl','Beredskap','Gulv og asfalt'] },
  en:{ desc:'Absorbent granulate for containing oil, fuel and chemical spills on floors and asphalt.',
       uses:['Absorbent','Oil spills','Spill response','Floors and asphalt'] },
  packs:[{sku:'TI-8201-10',size:'10 kg',list:449,net:359}], dose:null },

{ id:'varmeoverforingsvaeske', name:'Varmeoverføringsvæske (MPG-basert)', group:'varmeoverforing', segs:['industri','marine','bygg'],
  img:null, ph:9, eco:null, hz:[], stock:'lager', sds:true, popular:true,
  no:{ desc:'Inhibert varmeoverføringsvæske på monopropylenglykol for varmepumper, kjøleanlegg og solvarme. Leveres som konsentrat eller ferdigblandet til ønsket frostsikring.',
       uses:['Varmepumpe','Kjøleanlegg','Solvarme','Frostsikring'] },
  en:{ desc:'Inhibited monopropylene glycol heat transfer fluid for heat pumps, cooling systems and solar thermal. Supplied as concentrate or pre-mixed to the frost protection required.',
       uses:['Heat pumps','Cooling systems','Solar thermal','Frost protection'] },
  packs:[{sku:'TI-9101-25',size:'25 L',list:2490,net:1950},{sku:'TI-9101-200',size:'200 L',list:17900,net:14100},{sku:'TI-9101-1000',size:'1000 L IBC',list:79000,net:62000}],
  dose:{min:25,max:50, no:'25–50 % blanding gir frostsikring til −12 °C / −34 °C', en:'25–50 % mixture gives frost protection to −12 °C / −34 °C'} }
);

/* --- Derived indexes ---------------------------------------------------- */
T.byId = function (id) { return T.products.find(function (p) { return p.id === id; }); };
T.bySeg = function (seg) { return T.products.filter(function (p) { return p.segs.indexOf(seg) > -1; }); };
T.seg = function (id) { return T.segments.find(function (s) { return s.id === id; }); };
T.group = function (id) { return T.groups.find(function (g) { return g.id === id; }); };
T.imgUrl = function (p) { return p.img ? IMGBASE + p.img + '.jpg' : null; };
T.from = function (p) { return Math.min.apply(null, p.packs.map(function (k) { return k.net; })); };
