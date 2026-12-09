/* =============================================================
   Temana Industri — prototype application layer
   ============================================================= */
(function () {
'use strict';

/* ---------------- Icons ---------------- */
const P = {
  arrow:    '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUR:  '<path d="M7 17 17 7M8 7h9v9"/>',
  arrowL:   '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chevD:    '<path d="m6 9 6 6 6-6"/>',
  chevR:    '<path d="m9 6 6 6-6 6"/>',
  search:   '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  user:     '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  list:     '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="3.8" cy="6" r="1.2"/><circle cx="3.8" cy="12" r="1.2"/><circle cx="3.8" cy="18" r="1.2"/>',
  quote:    '<path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M15 3v4h4"/><path d="M9 13h6M9 17h4"/>',
  phone:    '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
  mail:     '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
  pin:      '<path d="M12 22s7-7.4 7-13a7 7 0 0 0-14 0c0 5.6 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5"/>',
  check:    '<path d="m5 12 4.5 4.5L19 7"/>',
  plus:     '<path d="M12 5v14M5 12h14"/>',
  minus:    '<path d="M5 12h14"/>',
  x:        '<path d="M6 6l12 12M18 6 6 18"/>',
  truck:    '<path d="M2.5 5h11v10h-11z"/><path d="M13.5 8.5h4l3 3V15h-7"/><circle cx="7" cy="17.2" r="1.8"/><circle cx="17" cy="17.2" r="1.8"/>',
  leaf:     '<path d="M4 20c0-9 6-15 16-15 0 10-6 15-16 15Z"/><path d="M4 20c3-5 7-8 12-10"/>',
  anchor:   '<circle cx="12" cy="5" r="2.2"/><path d="M12 7.2V21M5 13a7 7 0 0 0 14 0M8.5 10h7"/>',
  gear:     '<path d="M19.3 13.6a7.6 7.6 0 0 0 0-3.2l2-1.5-1.9-3.3-2.4 1a7.6 7.6 0 0 0-2.7-1.6l-.3-2.5h-3.8l-.3 2.5a7.6 7.6 0 0 0-2.7 1.6l-2.4-1L2.9 8.9l2 1.5a7.6 7.6 0 0 0 0 3.2l-2 1.5 1.9 3.3 2.4-1a7.6 7.6 0 0 0 2.7 1.6l.3 2.5h3.8l.3-2.5a7.6 7.6 0 0 0 2.7-1.6l2.4 1 1.9-3.3Z"/><circle cx="12" cy="12" r="3"/>',
  spray:    '<path d="M7 9h6v10a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 7 19Z"/><path d="M8.5 9V5h3v4"/><path d="M11.5 5H14"/><path d="M7 13h6"/><path d="M16.2 3.8h.01M17.8 5.6h.01M16.2 7.4h.01"/>',
  helmet:   '<path d="M4 15.5a8 8 0 0 1 16 0Z"/><path d="M9 15.5V8a3 3 0 0 1 6 0v7.5"/><path d="M2.5 15.5h19v3h-19z"/>',
  pot:      '<path d="M4 9h16v6.5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"/><path d="M4 11.5H2M20 11.5h2"/><path d="M9 6.5V4M12 6.5V4M15 6.5V4"/>',
  factory:  '<path d="M3 20V9l6 4V9l6 4V4h6v16Z"/><path d="M7 20v-3M12 20v-3M17 20v-3"/>',
  cross:    '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7Z"/>',
  file:     '<path d="M6 3h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14 3v5h5"/>',
  dl:       '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M5 19h14"/>',
  info:     '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.4"/>',
  alert:    '<path d="M12 3.5 22 20H2Z"/><path d="M12 10v4M12 17v.4"/>',
  box:      '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5Z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
  clock:    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.3 2"/>',
  shield:   '<path d="M12 3 20 6v6c0 4.6-3.3 7.9-8 9-4.7-1.1-8-4.4-8-9V6Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  refresh:  '<path d="M20 11a8 8 0 1 0-.9 4.6"/><path d="M20 5v6h-6"/>',
  star:     '<path d="m12 3.5 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17.5l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
  flask:    '<path d="M10 3v6.5L4.6 18A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M8.6 3h6.8M7.4 15h9.2"/>',
  burger:   '<path d="M4 7h16M4 12h16M4 17h16"/>',
  lock:     '<rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.4v2.3"/>',
  tag:      '<path d="M3 12V4h8l10 10-8 8Z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
  dish:     '<circle cx="10" cy="12" r="7.5"/><circle cx="10" cy="12" r="3.4"/><path d="M19.5 4.5v15M17.5 4.5v4a2 2 0 0 0 4 0v-4"/>',
  flame:    '<path d="M13.4 2.5c.9 3.4.6 6.3-.9 8.7 1-.1 1.9-.7 2.6-1.8 1.5 1.9 2.4 4 1.9 6.4a6 6 0 0 1-11.8-1.3c0-2.6 1.4-4.4 3.1-6 1.8-1.7 3.6-3 5.1-6Z"/><path d="M12 20.5a3 3 0 0 0 2.6-3.1c0-1.4-1-2.3-1.9-3.4-1.1 1.4-2.6 2-2.6 3.6a2.9 2.9 0 0 0 1.9 2.9Z"/>',
  drop:     '<path d="M12 3.2c3.6 4.6 5.6 7.4 5.6 10.1a5.6 5.6 0 0 1-11.2 0C6.4 10.6 8.4 7.8 12 3.2Z"/><path d="M9.2 13.9a2.9 2.9 0 0 0 2.8 3"/>',
  foam:     '<circle cx="8" cy="9.2" r="3.3"/><circle cx="15.2" cy="7.6" r="2.5"/><circle cx="16.4" cy="13.2" r="3.5"/><path d="M4 19.5h16"/><path d="M6.6 15.6h.01M11.6 12.6h.01"/>',
  tank:     '<path d="M5.5 6c0-1.4 2.9-2.5 6.5-2.5S18.5 4.6 18.5 6s-2.9 2.5-6.5 2.5S5.5 7.4 5.5 6Z"/><path d="M5.5 6v12c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5V6"/><path d="M5.5 12c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5"/>',
  wrench:   '<path d="M15.2 3.5a5.6 5.6 0 0 0-4.9 8L3.7 18a2.1 2.1 0 0 0 3 3l6.4-6.6a5.6 5.6 0 0 0 7.2-7.3L16.8 11l-3.1-3.1Z"/>',
  mop:      '<path d="M12 3v7"/><path d="M7.4 10h9.2l-1.2 4.2H8.6Z"/><path d="M8.8 14.2V21M12 14.2v7M15.2 14.2V21"/>',
  spark:    '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3.6M12 17.9v3.6M2.5 12h3.6M17.9 12h3.6"/><path d="m5.8 5.8 2.5 2.5M15.7 15.7l2.5 2.5M18.2 5.8l-2.5 2.5M8.3 15.7l-2.5 2.5"/>',
  oilcan:   '<path d="M3.5 9.5h9V16a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 16Z"/><path d="M12.5 11H15l5.5-4.5"/><path d="M6 9.5v-3h4v3"/><path d="M15 18H2"/>',
  brush:    '<path d="M5 13.8h14V17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z"/><path d="M7 13.8V5.6A1.6 1.6 0 0 1 8.6 4h6.8A1.6 1.6 0 0 1 17 5.6v8.2"/><path d="M9.6 17v3.5M12 17v3.5M14.4 17v3.5"/>',
  jug:      '<path d="M6 8.5h9.5a1.2 1.2 0 0 1 1.2 1.2v9.1a1.2 1.2 0 0 1-1.2 1.2H6a1.2 1.2 0 0 1-1.2-1.2V9.7A1.2 1.2 0 0 1 6 8.5Z"/><path d="M8.8 8.5V5h4v3.5"/><path d="M12.8 5.6h3.4a2 2 0 0 1 2 2V9.6"/><path d="M8 12.6h5.5"/>',
  barn:     '<path d="M3.5 20V9l8.5-5 8.5 5v11Z"/><path d="M9 20v-6.2h6V20"/><path d="M3.5 11.6h17"/>'
};
/* Optical normalisation. Each icon was measured with getBBox() and is
   recentred on 12,12; pictograms are scaled to a common 18-unit size so
   they carry equal visual weight inside a chip. Generated, not hand-tuned. */
const ICF = {
  user: 'translate(-1.85 -2.08) scale(1.1538)',
  list: 'translate(0.31 -0.41) scale(1.0345)',
  pin: 'translate(1.20 1.20) scale(0.9000)',
  check: 'translate(0.00 0.25)',
  truck: 'translate(0.50 0.00)',
  leaf: 'translate(-1.50 -2.06) scale(1.1250)',
  anchor: 'translate(0.13 0.23) scale(0.9890)',
  gear: 'translate(0.54 0.63) scale(0.9474)',
  spray: 'translate(-1.37 -1.10) scale(1.0778)',
  helmet: 'translate(0.63 0.87) scale(0.9474)',
  pot: 'translate(1.20 1.42) scale(0.9000)',
  file: 'translate(0.63 0.16) scale(0.9474)',
  dl: 'translate(0.00 0.50)',
  alert: 'translate(1.20 1.42) scale(0.9000)',
  refresh: 'translate(-1.52 -1.31) scale(1.1250)',
  star: 'translate(-0.27 -0.22) scale(1.0227)',
  tag: 'translate(0.00 -1.00)',
  dish: 'translate(0.63 0.63) scale(0.9474)',
  flame: 'translate(0.83 0.50)',
  drop: 'translate(-1.76 -0.67) scale(1.1465)',
  foam: 'translate(-1.50 -1.84) scale(1.1250)',
  tank: 'translate(-0.71 -0.71) scale(1.0588)',
  wrench: 'translate(0.19 -0.48) scale(0.9933)',
  mop: 'translate(0.13 0.03) scale(0.9890)',
  spark: 'translate(0.63 0.63) scale(0.9474)',
  oilcan: 'translate(1.05 0.08) scale(0.9730)',
  brush: 'translate(-1.09 -1.36) scale(1.0909)',
  jug: 'translate(-1.57 -2.75) scale(1.1800)',
  barn: 'translate(-0.71 -0.71) scale(1.0588)'
};


function ic(n, cls) {
  const d = P[n] || '', t = ICF[n];
  return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true">' +
    (t ? '<g transform="' + t + '">' + d + '</g>' : d) + '</svg>';
}
window.ic = ic;

/* GHS pictogram glyphs */
const GHSG = {
  GHS02: '<path d="M8 1c.6 2.6-.4 3.6-1.6 5C5 7.6 4 9 4 11a4 4 0 0 0 8 0c0-3-2-5-4-10Z" transform="translate(2,1) scale(.85)"/>',
  GHS03: '<circle cx="8" cy="12" r="3.2" transform="translate(0,-1)"/><path d="M8 1c.5 2-1 3-1 5a2 2 0 0 0 4 0c0-2-1.5-3-3-5Z" transform="translate(2,0)"/>',
  GHS05: '<path d="M2 11h5v2H2zM9 11h5v2H9z" transform="translate(0,1)"/><path d="M3 2h3v7H3zM10 2h3v7h-3z"/>',
  GHS06: '<circle cx="8" cy="5.5" r="3.2"/><path d="M4.5 10h7l-1 4h-5Z"/>',
  GHS07: '<path d="M7 2h2v7H7zM7 11h2v2H7z"/>',
  GHS09: '<path d="M1 11h14v1.5H1z"/><path d="M4 2v7M4 4l3-1M4 6.5 7 5.5"/><path d="M9.5 8.5c2 0 3.5-1 4.5-2-1.5-1.5-3-2-4.5-2Z"/>'
};
function ghs(code, label) {
  return '<span class="ghs" title="' + label + '" role="img" aria-label="' + label + '"><i></i>' +
    '<svg viewBox="0 0 16 16">' + (GHSG[code] || GHSG.GHS07) + '</svg></span>';
}

/* ---------------- i18n ---------------- */
const STR = {
  no: {
    utilPhone:'Ring oss', utilMail:'Send e-post', utilShip:'Fri frakt over 3 000 kr', utilStock:'Lagerført i Ålgård',
    navSeg:'Bransjer', navCat:'Produkter', navSds:'Datablad', navAbout:'Om oss', navContact:'Kontakt',
    searchPh:'Søk produkt, artikkelnummer eller bruksområde', noHits:'Ingen treff', seeAll:'Se alle produkter',
    login:'Logg inn', logout:'Logg ut', myAccount:'Min konto', quote:'Forespørsel',
    addQuote:'Legg i forespørsel', added:'Lagt i forespørsel', inQuote:'I forespørsel',
    askPrice:'Be om pris', priceOnReq:'Pris på forespørsel', yourPrice:'Din pris', listPrice:'Veil. pris', from:'Fra', exVat:'eks. mva',
    inStock:'På lager', onOrder:'Skaffes', sds:'Sikkerhetsdatablad', tds:'Produktdatablad',
    qEmpty:'Forespørselen er tom', qEmptyP:'Legg til produktene du trenger, så sender vi pris og leveringstid samme dag.',
    qBrowse:'Se produkter', qSend:'Send forespørsel', qItems:'produkter', qLines:'varelinjer', qLine1:'varelinje', qSub:'Sum',
    qNote:'Du får pris og leveringstid på e-post, normalt innen én arbeidsdag.',
    qLoginNote:'Logg inn for å se dine avtalte priser og sende bestilling direkte.',
    remove:'Fjern', products:'produkter', product:'produkt', filters:'Filtre', clearAll:'Nullstill',
    sort:'Sorter', sortRel:'Mest relevant', sortAz:'Navn A–Å', sortZa:'Navn Å–A', sortPrice:'Pris lav–høy',
    group:'Produktgruppe', segment:'Bransje', packsize:'Emballasje', phRange:'pH', ecolabel:'Miljømerke',
    hazard:'Faremerking', availability:'Tilgjengelighet', noneFound:'Ingen produkter matcher filtrene',
    noneFoundP:'Prøv å fjerne et filter, eller ta kontakt så finner vi produktet for deg.',
    details:'Beskrivelse', specs:'Spesifikasjoner', dosage:'Dosering', docs:'Dokumenter',
    relatedT:'Andre produkter i samme bransje', backToCat:'Tilbake til katalogen',
    calcT:'Hvor mye trenger du?', calcP:'Regn ut forbruk og antall kolli for jobben.',
    calcArea:'Areal eller volum', calcDose:'Dosering (%)', calcNeed:'Konsentrat', calcPacks:'Kolli',
    calcWater:'Bruksløsning', calcNote:'Veiledende beregning. Følg alltid doseringen på etiketten og i sikkerhetsdatabladet.',
    close:'Lukk', demoSds:'Demo: dokument ikke tilgjengelig', 
    demoSdsP:'I den ferdige løsningen lastes sikkerhetsdatabladet ned som PDF her, alltid i gjeldende versjon. Dette er en prototype, så dokumentet er ikke lagt inn.',
    docVersion:'Versjon', docDate:'Revidert', docLang:'Språk', docFormat:'Format', docFmt:'PDF, 6 sider',
    demoBar:'Prototype for Temana Industri. Produktnavn og bilder er hentet fra temana.no. Priser, artikkelnumre, pH-verdier, faremerking og datablad er illustrasjonsdata.',
    collapse:'Skjul',
    heroEyebrow:'Din kjemikalieleverandør siden 2008',
    bandEyebrow:'Næringsmiddel og industri',
    bandTitle:'Produkter som tåler et tilsyn',
    bandLead:'Fra skumvask og CIP i næringsmiddelproduksjon til avfetting på verkstedet. Hvert produkt kommer med oppdatert sikkerhetsdatablad, doseringsanvisning og et artikkelnummer dere kan bestille på igjen.',
    bStat1:'produkter på lager',
    bStat2:'bransjer vi leverer til',
    bStat3:'datablad tilgjengelig',
    bStat4:'timers levering i Rogaland',
    heroTitle:'Kjemikalier og renhold for proffmarkedet.',
    heroSub:'Vi lagerfører det du bruker ofte, og skaffer resten gjennom leverandørnettverket vårt. Du finner datablad, dosering og emballasje på hvert produkt, og får pris samme dag.',
    heroCta1:'Se produktkatalogen', heroCta2:'Be om pris',
    heroCardT:'Hva jobber du med?', heroCardP:'Velg bransje, så viser vi sortimentet som gjelder deg.',
    pStock:'produkter på lager', pYears:'år i bransjen', pDelivery:'timers levering i Rogaland', pSds:'datablad tilgjengelig',
    segTitle:'Sortiment for din bransje', segLead:'Samme leverandør, men ulike krav. Vi har satt sammen sortiment, dosering og dokumentasjon for hver bransje vi leverer til.',
    popTitle:'Mest bestilt', popLead:'Produktene våre kunder bestiller om igjen.',
    sdsTitle:'Alle datablad på ett sted', 
    sdsLead:'Internkontrollforskriften krever at du har oppdatert sikkerhetsdatablad for hvert kjemikalie på arbeidsplassen. Søk opp produktet, last ned gjeldende versjon, ferdig. Ingen telefon, ingen venting.',
    sdsCta:'Åpne databladarkivet',
    reorderT:'Bestill på nytt', reorderP:'Nordsjø Renhold AS · siste levering 14. november',
    reorderCta:'Legg hele listen i forespørsel',
    acctEyebrow:'Kundekonto', acctTitle:'Fast leveranse, uten å ringe hver gang.',
    acctLead:'Avtalekunder logger inn og ser sine egne priser, hele ordrehistorikken og en databladperm for alt de har på huset. Gjenbestilling tar én klikk.',
    acctB1:'Dine avtalte priser i hele katalogen',
    acctB2:'Ordrehistorikk og gjenbestilling på én klikk',
    acctB3:'Databladperm for alle produktene dere har på huset',
    acctB4:'Faste leveranser på avtalt intervall',
    acctLeadIn:'Du ser dine avtalte priser i hele katalogen. Under ligger siste levering, klar til å bestilles på nytt.',
    acctPrev:'Slik ser siste levering ut når du er logget inn',
    acctDemo:'Demo: trykk for å se innlogget visning',
    ctaTitle:'Finner du ikke det du leter etter?',
    ctaLead:'Vi har et stort leverandørnettverk, og skaffer som regel det du trenger. Ring, så finner vi ut av det sammen.',
    ctaBtn:'Ring 51 61 93 60', ctaBtn2:'Send forespørsel',
    bransjeAll:'Alle bransjer', tasksT:'Vanlige oppgaver', tasksP:'Velg oppgave, så viser vi produktene som løser den.',
    viewProducts:'Se alle produkter for', ftrNav:'Snarveier', ftrSeg:'Bransjer', ftrContact:'Kontakt',
    ftrAbout:'Temana Industri AS leverer kjemikalier og renholdsprodukter til proffmarkedet over hele Norge. Vi lagerfører de fleste produktene og leverer på kort varsel.',
    ftrRights:'Prototype laget av Kilowott', orgnr:'Org.nr.'
  },
  en: {
    utilPhone:'Call us', utilMail:'Email us', utilShip:'Free delivery over 3,000 kr', utilStock:'Stocked in Ålgård',
    navSeg:'Industries', navCat:'Products', navSds:'Safety data sheets', navAbout:'About', navContact:'Contact',
    searchPh:'Search product, article number or application', noHits:'No results', seeAll:'See all products',
    login:'Log in', logout:'Log out', myAccount:'My account', quote:'Quote request',
    addQuote:'Add to quote', added:'Added to quote', inQuote:'In quote',
    askPrice:'Request price', priceOnReq:'Price on request', yourPrice:'Your price', listPrice:'List price', from:'From', exVat:'ex. VAT',
    inStock:'In stock', onOrder:'On order', sds:'Safety data sheet', tds:'Technical data sheet',
    qEmpty:'Your quote request is empty', qEmptyP:'Add the products you need and we will send price and lead time the same day.',
    qBrowse:'Browse products', qSend:'Send request', qItems:'products', qLines:'line items', qLine1:'line item', qSub:'Subtotal',
    qNote:'You will receive price and lead time by email, normally within one working day.',
    qLoginNote:'Log in to see your contract prices and place an order directly.',
    remove:'Remove', products:'products', product:'product', filters:'Filters', clearAll:'Clear all',
    sort:'Sort', sortRel:'Most relevant', sortAz:'Name A–Z', sortZa:'Name Z–A', sortPrice:'Price low–high',
    group:'Product group', segment:'Industry', packsize:'Pack size', phRange:'pH', ecolabel:'Ecolabel',
    hazard:'Hazard class', availability:'Availability', noneFound:'No products match these filters',
    noneFoundP:'Try removing a filter, or contact us and we will source it for you.',
    details:'Description', specs:'Specifications', dosage:'Dosage', docs:'Documents',
    relatedT:'Other products for this industry', backToCat:'Back to catalogue',
    calcT:'How much do you need?', calcP:'Work out consumption and number of packs for the job.',
    calcArea:'Area or volume', calcDose:'Dosage (%)', calcNeed:'Concentrate', calcPacks:'Packs',
    calcWater:'Working solution', calcNote:'Indicative calculation. Always follow the dosage on the label and in the safety data sheet.',
    close:'Close', demoSds:'Demo: document not available',
    demoSdsP:'In the finished build the safety data sheet downloads as a PDF here, always in its current version. This is a prototype, so the document is not included.',
    docVersion:'Version', docDate:'Revised', docLang:'Language', docFormat:'Format', docFmt:'PDF, 6 pages',
    demoBar:'Prototype for Temana Industri. Product names and images are taken from temana.no. Prices, article numbers, pH values, hazard data and data sheets are illustrative.',
    collapse:'Collapse',
    heroEyebrow:'Your chemical supplier since 2008',
    bandEyebrow:'Food production and industry',
    bandTitle:'Products that hold up to an inspection',
    bandLead:'From foam cleaning and CIP in food production to degreasing on the workshop floor. Every product ships with a current safety data sheet, dosage guidance and an article number you can reorder on.',
    bStat1:'products in stock',
    bStat2:'industries we supply',
    bStat3:'data sheets available',
    bStat4:'hour delivery in Rogaland',
    heroTitle:'Chemicals and cleaning for the professional market.',
    heroSub:'We stock what you use often and source the rest through our supplier network. Every product carries its data sheet, dosage and pack sizes, and you get a price the same day.',
    heroCta1:'Browse the catalogue', heroCta2:'Request a price',
    heroCardT:'What do you work with?', heroCardP:'Pick your industry and we will show the range that applies to you.',
    pStock:'products in stock', pYears:'years in the trade', pDelivery:'hour delivery in Rogaland', pSds:'data sheets available',
    segTitle:'A range built for your industry', segLead:'Same supplier, different requirements. We have assembled the range, dosage and documentation for each industry we supply.',
    popTitle:'Most ordered', popLead:'The products our customers order again and again.',
    sdsTitle:'Every data sheet in one place',
    sdsLead:'Norwegian internal control regulations require a current safety data sheet for every chemical on your site. Search the product, download the current version, done. No phone call, no waiting.',
    sdsCta:'Open the data sheet library',
    reorderT:'Order again', reorderP:'Nordsjø Renhold AS · last delivery 14 November',
    reorderCta:'Add the whole list to a quote',
    acctEyebrow:'Customer account', acctTitle:'Standing supply, without a phone call every time.',
    acctLead:'Account customers sign in to their own prices, their full order history and a data sheet binder for everything on their site. Reordering takes one click.',
    acctB1:'Your contract prices throughout the catalogue',
    acctB2:'Order history and one-click reordering',
    acctB3:'A data sheet binder for every product on your site',
    acctB4:'Standing orders on a fixed interval',
    acctLeadIn:'You are seeing your contract prices throughout the catalogue. Your last delivery is below, ready to order again.',
    acctPrev:'What your last delivery looks like once you are signed in',
    acctDemo:'Demo: open the signed-in view',
    ctaTitle:'Cannot find what you are looking for?',
    ctaLead:'We have a large supplier network and can usually source what you need. Give us a call and we will work it out together.',
    ctaBtn:'Call +47 51 61 93 60', ctaBtn2:'Send a request',
    bransjeAll:'All industries', tasksT:'Common jobs', tasksP:'Pick the job and we will show the products that solve it.',
    viewProducts:'See all products for', ftrNav:'Quick links', ftrSeg:'Industries', ftrContact:'Contact',
    ftrAbout:'Temana Industri AS supplies chemicals and cleaning products to the professional market across Norway. We stock most products and deliver at short notice.',
    ftrRights:'Prototype built by Kilowott', orgnr:'Org. no.'
  }
};

const S = {
  get lang() { try { return localStorage.getItem('t_lang') || 'no'; } catch (e) { return 'no'; } },
  set lang(v) { try { localStorage.setItem('t_lang', v); } catch (e) {} },
  get quote() { try { return JSON.parse(localStorage.getItem('t_quote') || '[]'); } catch (e) { return []; } },
  set quote(v) { try { localStorage.setItem('t_quote', JSON.stringify(v)); } catch (e) {} },
  get user() { try { return localStorage.getItem('t_user') === '1'; } catch (e) { return false; } },
  set user(v) { try { localStorage.setItem('t_user', v ? '1' : '0'); } catch (e) {} }
};
let LANG = S.lang;
function t(k) { return (STR[LANG] && STR[LANG][k]) || STR.no[k] || k; }
function L(o) { return LANG === 'en' ? (o.en || o.no) : o.no; }
window.t = t; window.L = L;
window.getLang = function () { return LANG; };

/* ---------------- Helpers ---------------- */
function kr(n) { return new Intl.NumberFormat('nb-NO').format(Math.round(n)) + ' kr'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
  return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]; }); }
function el(sel, root) { return (root || document).querySelector(sel); }
function els(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
window.kr = kr; window.esc = esc; window.el = el; window.els = els;

function placeholder(name) {
  return '<div class="ph">' + ic('flask') + '<b>' + esc(name) + '</b></div>';
}
function pimg(p, cls) {
  const u = T.imgUrl(p);
  if (!u) return placeholder(p.name);
  return '<img src="' + u + '" alt="' + esc(p.name) + '" loading="lazy" class="' + (cls || '') +
    '" data-ph="' + esc(p.name) + '" onerror="window.__ph(this)">';
}
/* swap a broken product photo for the branded placeholder */
window.__ph = function (img) {
  if (!img || !img.parentNode) return;
  img.onerror = null;
  const name = img.getAttribute('data-ph') || '';
  const span = document.createElement('span');
  span.style.display = 'contents';
  span.innerHTML = placeholder(name);
  img.parentNode.replaceChild(span, img);
};
window.pimg = pimg;
window.placeholder = placeholder;

/* ---------------- Product card ---------------- */
function card(p) {
  const g = T.group(p.group);
  const inQ = S.quote.some(function (q) { return q.id === p.id; });
  const price = S.user
    ? '<b>' + kr(T.from(p)) + '</b><span>' + t('from') + ' · ' + t('exVat') + '</span>'
    : '<span class="pcard__packs">' + p.packs.length + ' ' +
      (LANG === 'en' ? (p.packs.length === 1 ? 'pack size' : 'pack sizes')
                     : (p.packs.length === 1 ? 'emballasje' : 'emballasjer')) +
      '</span><span class="ask">' + ic('lock') + t('priceOnReq') + '</span>';
  return '' +
  '<article class="pcard">' +
    '<a class="pcard__media" href="produkt.html?id=' + p.id + '" aria-label="' + esc(p.name) + '">' +
      '<span class="pcard__flags">' +
        (p.eco ? '<span class="chip chip--eco">' + ic('leaf') + L(T.labels[p.eco]) + '</span>' : '') +
        (p.stock === 'lager'
          ? '<span class="chip chip--stock"><i class="dot"></i>' + t('inStock') + '</span>'
          : '<span class="chip chip--order">' + t('onOrder') + '</span>') +
      '</span>' +
      pimg(p) +
    '</a>' +
    '<div class="pcard__body">' +
      '<span class="pcard__grp">' + esc(L(g)) + '</span>' +
      '<h3 class="pcard__name"><a href="produkt.html?id=' + p.id + '">' + esc(p.name) + '</a></h3>' +
      '<div class="pcard__meta">' +
        (p.ph != null ? '<span class="chip">pH ' + p.ph + '</span>' : '') +
        '<span class="chip">' + esc(p.packs.map(function (k) { return k.size; }).slice(0, 2).join(' · ')) +
        (p.packs.length > 2 ? ' +' + (p.packs.length - 2) : '') + '</span>' +
      '</div>' +
      '<div class="pcard__foot">' +
        '<div class="pcard__price">' + price + '</div>' +
        '<button class="pcard__add' + (inQ ? ' is-in' : '') + '" data-add="' + p.id + '" ' +
          'aria-label="' + t('addQuote') + '">' + ic(inQ ? 'check' : 'plus') + '</button>' +
      '</div>' +
    '</div>' +
  '</article>';
}
window.card = card;
window.ghsIcon = ghs;

/* ---------------- Header ---------------- */
function segIcon(id) {
  return { storkjokken:'pot', naeringsmiddel:'factory', transport:'truck', landbruk:'leaf',
           marine:'anchor', industri:'gear', renhold:'spray', helse:'cross', bygg:'helmet' }[id] || 'box';
}
function header() {
  const h = el('#site-header'); if (!h) return;
  const segs = T.segments.map(function (s) {
    return '<a class="mega__link" href="bransje.html?b=' + s.id + '">' +
      '<span class="mega__ico">' + ic(segIcon(s.id)) + '</span>' +
      '<span><b>' + esc(L(s)) + '</b><span>' + T.bySeg(s.id).length + ' ' + t('products') + '</span></span></a>';
  }).join('');
  const grps = T.groups.map(function (g) {
    const n = T.products.filter(function (p) { return p.group === g.id; }).length;
    return '<a class="mega__link" href="katalog.html?g=' + g.id + '">' +
      '<span class="mega__ico">' + ic('box') + '</span>' +
      '<span><b>' + esc(L(g)) + '</b><span>' + n + ' ' + t('products') + '</span></span></a>';
  }).join('');

  h.innerHTML = '' +
  '<div class="demobar" data-demobar>' + ic('info') +
    '<span>' + t('demoBar') + '</span>' +
    '<button class="demobar__x" data-demo-x aria-label="' + t('close') + '">' + ic('x') + '</button>' +
  '</div>' +
  '<header class="hdr">' +
    '<div class="hdr__main"><div class="wrap">' +
      '<a class="logo" href="index.html" aria-label="Temana Industri AS">' +
        '<img class="logo__img" src="assets/img/brand/logo.png" alt="Temana Industri AS" width="640" height="254"></a>' +
      '<nav class="nav" aria-label="Hovedmeny">' +
        '<div class="nav__item"><button class="nav__btn" data-mega="seg" aria-expanded="false">' + t('navSeg') + ic('chevD') + '</button>' +
          '<div class="mega" data-mega-p="seg"><div class="mega__grid">' + segs + '</div>' +
          '<div class="mega__foot"><span class="muted">' + T.products.length + ' ' + t('products') + '</span>' +
          '<a class="lnk" href="katalog.html">' + t('seeAll') + ic('arrow') + '</a></div></div></div>' +
        '<div class="nav__item"><button class="nav__btn" data-mega="grp" aria-expanded="false">' + t('navCat') + ic('chevD') + '</button>' +
          '<div class="mega" data-mega-p="grp"><div class="mega__grid">' + grps + '</div>' +
          '<div class="mega__foot"><span class="muted">' + t('utilStock') + '</span>' +
          '<a class="lnk" href="katalog.html">' + t('seeAll') + ic('arrow') + '</a></div></div></div>' +
        '<a class="nav__btn" href="katalog.html#datablad">' + t('navSds') + '</a>' +
        '<a class="nav__btn" href="index.html#om">' + t('navAbout') + '</a>' +
      '</nav>' +
      '<div class="hsearch">' + ic('search') +
        '<label class="sr-only" for="hq">' + t('searchPh') + '</label>' +
        '<input id="hq" data-hq placeholder="' + t('searchPh') + '" autocomplete="off">' +
        '<div class="hsearch__res" data-hres></div>' +
      '</div>' +
      '<div class="hdr__acts">' +
        '<span class="lang" role="group" aria-label="Language">' +
          '<button data-lang="no" aria-pressed="' + (LANG === 'no') + '">NO</button>' +
          '<button data-lang="en" aria-pressed="' + (LANG === 'en') + '">EN</button>' +
        '</span>' +
        '<button class="iconbtn" data-login title="' + (S.user ? t('myAccount') : t('login')) + '">' + ic('user') + '</button>' +
        '<button class="iconbtn" data-open-quote title="' + t('quote') + '">' + ic('quote') +
          '<span class="iconbtn__n" data-qn hidden>0</span></button>' +
        '<a class="btn btn--sm hdr__tel" href="tel:' + T.company.phoneHref + '" aria-label="' + t('utilPhone') + '">' +
          ic('phone') + '<span>' + T.company.phone + '</span></a>' +
        '<button class="iconbtn burger" data-burger aria-label="Meny">' + ic('burger') + '</button>' +
      '</div>' +
    '</div></div>' +
  '</header>';

  // mega menus
  els('[data-mega]').forEach(function (b) {
    const pane = el('[data-mega-p="' + b.dataset.mega + '"]');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = pane.hasAttribute('data-open');
      els('.mega').forEach(function (m) { m.removeAttribute('data-open'); });
      els('[data-mega]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
      if (!open) { pane.setAttribute('data-open', ''); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', function () {
    els('.mega').forEach(function (m) { m.removeAttribute('data-open'); });
    els('[data-mega]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    els('.mega').forEach(function (m) { m.removeAttribute('data-open'); });
    closeQuote(); el('[data-modal]') && el('[data-modal]').removeAttribute('data-open');
  });

  // language
  els('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { S.lang = b.dataset.lang; location.reload(); });
  });
  // demo bar
  const db = el('[data-demobar]');
  try { if (sessionStorage.getItem('t_demo_x') === '1') db.remove(); } catch (e) {}
  el('[data-demo-x]') && el('[data-demo-x]').addEventListener('click', function () {
    db.remove(); try { sessionStorage.setItem('t_demo_x', '1'); } catch (e) {}
  });
  // login toggle
  el('[data-login]').addEventListener('click', function () {
    S.user = !S.user;
    toast(S.user ? (LANG === 'en' ? 'Logged in as Nordsjø Renhold AS' : 'Logget inn som Nordsjø Renhold AS')
                 : (LANG === 'en' ? 'Logged out' : 'Logget ut'));
    setTimeout(function () { location.reload(); }, 550);
  });
  el('[data-burger]').addEventListener('click', function () {
    const f = el('[data-filters]');
    if (f) { f.toggleAttribute('data-open'); f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else location.href = 'katalog.html';
  });

  hsearch();
  paintQuoteCount();
}

/* ---------------- Header search ---------------- */
function hsearch() {
  const inp = el('[data-hq]'), res = el('[data-hres]');
  if (!inp) return;
  function run() {
    const q = inp.value.trim().toLowerCase();
    if (q.length < 2) { res.removeAttribute('data-open'); return; }
    const hits = T.products.filter(function (p) {
      return p.name.toLowerCase().indexOf(q) > -1 ||
        p.packs.some(function (k) { return k.sku.toLowerCase().indexOf(q) > -1; }) ||
        L(p).uses.join(' ').toLowerCase().indexOf(q) > -1 ||
        L(p).desc.toLowerCase().indexOf(q) > -1;
    }).slice(0, 7);
    res.innerHTML = hits.length
      ? hits.map(function (p) {
          const u = T.imgUrl(p);
          return '<a class="hsearch__row" href="produkt.html?id=' + p.id + '">' +
            (u ? '<img src="' + u + '" alt="">' : '<span class="hsearch__ph"></span>') +
            '<span><b>' + esc(p.name) + '</b><span>' + esc(L(T.group(p.group))) + ' · ' +
            esc(p.packs.map(function (k) { return k.size; }).join(', ')) + '</span></span></a>';
        }).join('') + '<a class="hsearch__row" href="katalog.html?q=' + encodeURIComponent(q) + '"><span class="hsearch__ph">' +
          '</span><span><b>' + t('seeAll') + '</b></span></a>'
      : '<div class="hsearch__empty">' + t('noHits') + '</div>';
    res.setAttribute('data-open', '');
  }
  inp.addEventListener('input', run);
  inp.addEventListener('focus', run);
  inp.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { location.href = 'katalog.html?q=' + encodeURIComponent(inp.value.trim()); }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.hsearch')) res.removeAttribute('data-open');
  });
}

/* ---------------- Footer ---------------- */
function footer() {
  const f = el('#site-footer'); if (!f) return;
  f.innerHTML = '' +
  '<footer class="ftr"><div class="wrap">' +
    '<div class="ftr__grid">' +
      '<div>' +
        '<a class="logo" href="index.html" aria-label="Temana Industri AS">' +
          '<img class="logo__img" src="assets/img/brand/logo-white.png" alt="Temana Industri AS" width="640" height="254"></a>' +
        '<p class="ftr__about">' + t('ftrAbout') + '</p>' +
      '</div>' +
      '<div><h4>' + t('ftrSeg') + '</h4><ul>' +
        T.segments.slice(0, 6).map(function (s) {
          return '<li><a href="bransje.html?b=' + s.id + '">' + esc(L(s)) + '</a></li>'; }).join('') +
      '</ul></div>' +
      '<div><h4>' + t('ftrNav') + '</h4><ul>' +
        '<li><a href="katalog.html">' + t('navCat') + '</a></li>' +
        '<li><a href="katalog.html#datablad">' + t('navSds') + '</a></li>' +
        '<li><a href="index.html#om">' + t('navAbout') + '</a></li>' +
        '<li><a href="mailto:' + T.company.email + '">' + t('navContact') + '</a></li>' +
      '</ul></div>' +
      '<div><h4>' + t('ftrContact') + '</h4><div class="ftr__contact">' +
        '<div>' + ic('pin') + '<span>' + T.company.name + '<br>' + T.company.address + '</span></div>' +
        '<div>' + ic('phone') + '<a href="tel:' + T.company.phoneHref + '">' + T.company.phone + '</a></div>' +
        '<div>' + ic('mail') + '<a href="mailto:' + T.company.email + '">' + T.company.email + '</a></div>' +
        '<div>' + ic('file') + '<span>' + t('orgnr') + ' ' + T.company.orgnr + '</span></div>' +
      '</div></div>' +
    '</div>' +
    '<div class="ftr__bot"><span>© ' + new Date().getFullYear() + ' ' + T.company.name + '</span>' +
      '<span>' + t('ftrRights') + '</span></div>' +
  '</div></footer>';
}

/* ---------------- Quote drawer ---------------- */
function quoteShell() {
  if (el('[data-drawer]')) return;
  const d = document.createElement('div');
  d.innerHTML = '' +
  '<div class="scrim" data-scrim></div>' +
  '<aside class="drawer" id="quote-drawer" data-drawer role="dialog" aria-modal="true" aria-label="' + t('quote') + '">' +
    '<div class="drawer__h">' + ic('quote') +
      '<span><b>' + t('quote') + '</b><span data-qcount>0 ' + t('products') + '</span></span>' +
      '<button class="drawer__x drawer__min" data-close-quote aria-label="' + t('collapse') + '" title="' + t('collapse') + '">' + ic('chevR') + '</button>' +
    '</div>' +
    '<div class="drawer__body" data-qbody></div>' +
    '<div class="drawer__foot" data-qfoot hidden></div>' +
  '</aside>' +
  '<button class="qtab" data-qtab type="button" aria-controls="quote-drawer" aria-expanded="false">' +
    '<span class="qtab__ico">' + ic('quote') + '<span class="qtab__n" data-qtab-n hidden>0</span></span>' +
    '<span class="qtab__lbl">' + t('quote') + '</span>' +
  '</button>' +
  '<div class="toast" data-toast>' + ic('check') + '<span data-toast-t></span></div>' +
  '<div class="modal" data-modal><div class="scrim" data-modal-scrim></div><div class="modal__box" data-modal-box></div></div>';
  document.body.appendChild(d);
  el('[data-scrim]').addEventListener('click', closeQuote);
  el('[data-close-quote]').addEventListener('click', closeQuote);
  el('[data-qtab]').addEventListener('click', openQuote);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && el('[data-drawer]').hasAttribute('data-open')) closeQuote();
  });
  el('[data-modal-scrim]').addEventListener('click', function () { el('[data-modal]').removeAttribute('data-open'); });
}
function openQuote() {
  quoteShell(); paintQuote();
  el('[data-drawer]').setAttribute('data-open', '');
  el('[data-scrim]').setAttribute('data-open', '');
  const tab = el('[data-qtab]');
  if (tab) { tab.setAttribute('data-hidden', ''); tab.setAttribute('aria-expanded', 'true'); }
  document.body.style.overflow = 'hidden';
}
function closeQuote() {
  const d = el('[data-drawer]'); if (!d) return;
  d.removeAttribute('data-open'); el('[data-scrim]').removeAttribute('data-open');
  const tab = el('[data-qtab]');
  if (tab) { tab.removeAttribute('data-hidden'); tab.setAttribute('aria-expanded', 'false'); }
  document.body.style.overflow = '';
}
function paintQuoteCount() {
  const n = S.quote.reduce(function (a, q) { return a + q.n; }, 0);
  const b = el('[data-qn]');
  if (b) { b.textContent = n; b.hidden = n === 0; }
  const tn = el('[data-qtab-n]');
  if (tn) { tn.textContent = n; tn.hidden = n === 0; }
  const tab = el('[data-qtab]');
  if (tab) tab.classList.toggle('qtab--full', n > 0);
  if (tab && n > 0) {
    tab.classList.remove('qtab--bumped');
    void tab.offsetWidth;
    tab.classList.add('qtab--bumped');
  }
}
function paintQuote() {
  const body = el('[data-qbody]'), foot = el('[data-qfoot]');
  if (!body) return;
  const items = S.quote;
  if (!items.length) {
    body.innerHTML = '<div class="qempty">' + ic('quote') +
      '<b>' + t('qEmpty') + '</b><p>' + t('qEmptyP') + '</p>' +
      '<a class="btn btn--ink btn--sm" href="katalog.html">' + t('qBrowse') + ic('arrow') + '</a></div>';
    foot.hidden = true; paintQuoteCount(); return;
  }
  body.innerHTML =
    '<div class="notice">' + ic('info') + '<span>' + (S.user ? t('qNote') : t('qLoginNote')) + '</span></div>' +
    items.map(function (q) {
      const p = T.byId(q.id); if (!p) return '';
      const pk = p.packs.find(function (k) { return k.sku === q.sku; }) || p.packs[0];
      return '<div class="qline">' +
        '<div class="qline__img">' + pimg(p) + '</div>' +
        '<div><b>' + esc(p.name) + '</b>' +
          '<span class="qline__sku">' + esc(pk.size) + ' · ' + esc(pk.sku) + '</span>' +
          '<div class="qline__ctrl"><span class="qstep">' +
            '<button data-qd="' + q.id + '|' + q.sku + '" aria-label="-">' + ic('minus') + '</button>' +
            '<span>' + q.n + '</span>' +
            '<button data-qi="' + q.id + '|' + q.sku + '" aria-label="+">' + ic('plus') + '</button>' +
          '</span>' +
          '<button class="qline__rm" data-qr="' + q.id + '|' + q.sku + '">' + t('remove') + '</button></div>' +
        '</div>' +
        '<div class="qline__price">' + (S.user ? kr(pk.net * q.n) : '<span class="ask">' + t('askPrice') + '</span>') + '</div>' +
      '</div>';
    }).join('');

  const tot = items.reduce(function (a, q) {
    const p = T.byId(q.id); if (!p) return a;
    const pk = p.packs.find(function (k) { return k.sku === q.sku; }) || p.packs[0];
    return a + pk.net * q.n;
  }, 0);
  foot.hidden = false;
  foot.innerHTML =
    (S.user
      ? '<div class="qsum"><span>' + t('qSub') + ' (' + t('exVat') + ')</span><span class="mono">' + kr(tot) + '</span></div>' +
        '<div class="qsum qsum--tot"><span>' + t('qSub') + '</span><b>' + kr(tot) + '</b></div>'
      : '<div class="qsum"><span>' + items.length + ' ' + t(items.length === 1 ? 'qLine1' : 'qLines') + '</span><span>' + t('askPrice') + '</span></div>') +
    '<button class="btn btn--accent btn--block" style="margin-top:14px" data-qsend>' + t('qSend') + ic('arrow') + '</button>';

  const units = items.reduce(function (a, q) { return a + q.n; }, 0);
  el('[data-qcount]').textContent = units + ' ' + (units === 1 ? t('product') : t('products'));
  paintQuoteCount();

  els('[data-qi]').forEach(function (b) { b.addEventListener('click', function () { bump(b.dataset.qi, 1); }); });
  els('[data-qd]').forEach(function (b) { b.addEventListener('click', function () { bump(b.dataset.qd, -1); }); });
  els('[data-qr]').forEach(function (b) { b.addEventListener('click', function () { bump(b.dataset.qr, -999); }); });
  el('[data-qsend]').addEventListener('click', function () {
    toast(LANG === 'en' ? 'Request sent. We reply within one working day.' : 'Forespørsel sendt. Vi svarer innen én arbeidsdag.');
    S.quote = []; paintQuote(); setTimeout(closeQuote, 900);
  });
}
function bump(key, d) {
  const parts = key.split('|'), id = parts[0], sku = parts[1];
  let q = S.quote;
  const i = q.findIndex(function (x) { return x.id === id && x.sku === sku; });
  if (i < 0) return;
  q[i].n += d;
  if (q[i].n < 1 || d === -999) q.splice(i, 1);
  S.quote = q; paintQuote(); refreshAddButtons();
}
function addToQuote(id, sku, n) {
  const p = T.byId(id); if (!p) return;
  sku = sku || p.packs[0].sku; n = n || 1;
  let q = S.quote;
  const i = q.findIndex(function (x) { return x.id === id && x.sku === sku; });
  if (i > -1) q[i].n += n; else q.push({ id: id, sku: sku, n: n });
  S.quote = q;
  quoteShell(); paintQuoteCount(); refreshAddButtons();
  toast(t('added') + ': ' + p.name);
}
function refreshAddButtons() {
  els('[data-add]').forEach(function (b) {
    const inQ = S.quote.some(function (q) { return q.id === b.dataset.add; });
    b.classList.toggle('is-in', inQ);
    b.innerHTML = ic(inQ ? 'check' : 'plus');
  });
}
window.addToQuote = addToQuote;
window.openQuote = openQuote;

let toastTimer;
function toast(msg) {
  quoteShell();
  const tEl = el('[data-toast]');
  el('[data-toast-t]').textContent = msg;
  tEl.setAttribute('data-on', '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { tEl.removeAttribute('data-on'); }, 2600);
}
window.toast = toast;

function modal(html) {
  quoteShell();
  el('[data-modal-box]').innerHTML =
    '<button class="modal__x" data-modal-x aria-label="' + t('close') + '">' + ic('x') + '</button>' + html;
  el('[data-modal]').setAttribute('data-open', '');
  el('[data-modal-x]').addEventListener('click', function () { el('[data-modal]').removeAttribute('data-open'); });
}
window.modal = modal;

function sdsModal(p) {
  modal('<h3>' + t('demoSds') + '</h3><p>' + t('demoSdsP') + '</p>' +
    '<div class="modal__meta">' +
      '<div><span>' + t('sds') + '</span><b>' + esc(p.name) + '</b></div>' +
      '<div><span>' + t('docVersion') + '</span><b>4.2</b></div>' +
      '<div><span>' + t('docDate') + '</span><b>2026-09-18</b></div>' +
      '<div><span>' + t('docLang') + '</span><b>NO / EN</b></div>' +
      '<div><span>' + t('docFormat') + '</span><b>' + t('docFmt') + '</b></div>' +
    '</div>' +
    '<button class="btn btn--ink btn--block" data-modal-x2>' + t('close') + '</button>');
  el('[data-modal-x2]').addEventListener('click', function () { el('[data-modal]').removeAttribute('data-open'); });
}
window.sdsModal = sdsModal;

/* ---------------- Global wiring ---------------- */
function wire() {
  document.addEventListener('click', function (e) {
    const add = e.target.closest('[data-add]');
    if (add) { e.preventDefault(); addToQuote(add.dataset.add); return; }
    const oq = e.target.closest('[data-open-quote]');
    if (oq) { e.preventDefault(); openQuote(); }
  });
}

/* ---------------- Reveal ---------------- */
function reveal() {
  const items = els('.reveal:not(.in)');
  if (!items.length) return;

  // Anything already on screen is shown at once. Waiting for an intersection
  // callback left whole sections blank on first paint when images settled the
  // layout after the observer was attached.
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const showNow = function (n) { n.classList.add('in'); };
  if (reduce || !('IntersectionObserver' in window)) { items.forEach(showNow); return; }

  const vh = window.innerHeight || 800;
  const rest = [];
  items.forEach(function (n) {
    if (n.getBoundingClientRect().top < vh) showNow(n); else rest.push(n);
  });
  if (!rest.length) return;

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { showNow(en.target); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0 });
  rest.forEach(function (n) { io.observe(n); });
}
window.reveal = reveal;

/* ---------------- Boot ---------------- */
function stickyHeader() {
  const h = el('.hdr'); if (!h) return;
  let on = false;
  const upd = function () {
    const want = window.scrollY > 12;
    if (want === on) return;
    on = want;
    if (on) h.setAttribute('data-stuck', ''); else h.removeAttribute('data-stuck');
  };
  window.addEventListener('scroll', upd, { passive: true });
  upd();
}
function boot() {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'nb';
  header(); footer(); quoteShell(); wire(); reveal(); stickyHeader();
  els('[data-i18n]').forEach(function (n) { n.textContent = t(n.dataset.i18n); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
window.addEventListener('load', function () { reveal(); });

function rail(root) {
  root = root || document;
  root.querySelectorAll('[data-rail]').forEach(function (r) {
    const tr = r.querySelector('[data-rail-track], .rail__track');
    const prev = r.querySelector('[data-rail-prev]'), next = r.querySelector('[data-rail-next]');
    if (!tr || !prev || !next) return;
    function step() { const c = tr.firstElementChild; return c ? c.getBoundingClientRect().width + 16 : 280; }
    function upd() {
      const max = tr.scrollWidth - tr.clientWidth - 2;
      prev.disabled = tr.scrollLeft <= 2;
      next.disabled = tr.scrollLeft >= max;
    }
    prev.addEventListener('click', function () { tr.scrollLeft -= step(); });
    next.addEventListener('click', function () { tr.scrollLeft += step(); });
    tr.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  });
}

window.TApp = { S: S, rail: rail, addToQuote: addToQuote, openQuote: openQuote, card: card, reveal: reveal, segIcon: segIcon };
})();
