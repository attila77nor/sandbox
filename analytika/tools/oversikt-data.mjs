/* What the overview shows: every page and every sketch we have made, the photographs and the inspiration images.
   - SECTIONS group by page type, SUBS are the sub-headings inside a section (newest first).
   - ITEMS are whole pages. EXPAND lists the older files that hold several sketches ("section.concept" blocks):
     each block becomes its own card, with title and text read from the page itself (see oversikt-thumbs.cjs).
   - HISTORY lists the earlier versions of the site pages (pulled out of git by oversikt-historikk.mjs).
   `file` is relative to analytika/. `group` decides how links inside a page are resolved (see oversikt.mjs).
   Status: valgt (chosen), alternativ (an option from the latest rounds), tidligere (earlier), avvist (rejected). */
import { SNAPSHOTS } from './oversikt-historikk.mjs';

export const SECTIONS = [
  { id: 'forsider', title: 'Forsider' },
  { id: 'people', title: 'People' },
  { id: 'insights', title: 'Insights' },
  { id: 'products', title: 'Products' },
  { id: 'about', title: 'About us' },
  { id: 'bibliotek', title: 'Biblioteksideen' },
  { id: 'avvist', title: 'Avvist' },
];

/* sub-headings, in the order they appear; `page` adds an "open the whole page" button */
export const SUBS = {
  r17: { title: 'Runde 17: lab-siden (etter 12ft.studio/lab)', note: 'En Analytika-versjon av en studios lab-side: kjempetittel i vindmølleskrift (hver piksel er en liten vindmølle av fire trekanter som snurrer inn), to svarte kort med tall som teller opp og knapper som filtrerer listen, tiles i 3:4 to og to med hjørner som veksler, hele bredden brede bånd med navnet som rader som beveger seg mot hverandre når du scroller, FAQ som skriver svaret ut bak en blokk-markør, dag/natt-bryter, og en kant av krumt glass langs alle fire sidene. Innholdet er våre fem områder og de fire produktene fra Analytika Ventures.' },
  r16: { title: 'Runde 16: Trekanten som komplett landingsside', note: 'Galton-trekanten gjort til en hel side, der den fallende prikken faller videre nedover siden mens du scroller og lander i hver seksjon. Forklaringen av prikkene er fjernet. Annen oppbygning enn Oslo-lys: en akse midt på siden, fire flater (papir, marine, dyp blå, rosa) og hver seksjon med sin egen komposisjon.' },
  r15: { title: 'Runde 15: Oslo-lys som komplett landingsside', note: 'Oslo-lys-forsiden gjort til en hel side: hero med kurven, People, Insights (de fem områdene med hver sin figur), Products, About us og Join us. Alle forklaringer av kurven er fjernet; kurven står igjen som bilde, og de fire punktene er lenker. Bakgrunnen følger fortsatt sola over Oslo.' },
  r14: { title: 'Runde 14: partikkelskyer som blir figurer (etter remix.run)', note: 'Én fast WebGL-flate bak hele siden. En sky av punkter samler seg til logoen, og mens du scroller blir den til en løpetidstrekant, en tapsfordeling, en dataflyt, en plan, et Galton-brett og til slutt ordmerket. Markøren dytter punktene bort. Åpne siden i full størrelse for å se den (bruker grafikkortet).' },
  r13: { title: 'Runde 13: forge-siden (etter en referanse)', note: 'Fem skjermer etter en startup-studio-side du sendte: flytende pille-meny, enorm høyrejustert overskrift, store tall, liste, kort med kjempebokstaver og en svart sluttskjerm. Gjort til vår, med skarpe kontraster: sort, vår blå (der referansen har neongult), og rosa og brun på noen flater.' },
  r12: { title: 'Runde 12: rapportsiden (etter arttechreport.com)', note: 'En omlaging for Analytika av en rapportside: blå hero med tynne, rundede paneler og tre brikker som tittel, introduksjon og fem kapitler på hvitt, mørk bunn. Bygget etter veiledningene i Modern Web Guidance (scroll-animasjoner, dialog, tekstbalansering).' },
  r11: { title: 'Runde 11: tre sider etter referanser (DATT, Culture Index, rutenettet)', note: 'Gjenskapninger så tett som mulig, med bare det nødvendige byttet: vårt merke, våre ord, våre farger. Ingen slagord og ingen ekstra effekter; de fem områdene er den eneste tilføyelsen. Nettleservinduet og kanten rundt i referansene er skjermbildets, ikke sidens, og er ikke med.' },
  r10: { title: 'Runde 10: papirsiden (etter en referanse)', note: 'En gjenskapning av en side du sendte: bokstaver som er presset inn i og hevet ut av et ark, fin kornet flate, taktile knapper. Gjort til vår: vår blå (eller grå med marine), bare Consulting og Business Development, områdene nederst til høyre og trekanten presset inn i arket.' },
  r9: { title: 'Runde 9: studioforsiden (etter en referanse)', note: 'En gjenskapning av en hero-skisse du sendte: mørk, myk ramme, stor hvit overskrift nederst til venstre, lite glasskort nederst til høyre. Her med kontorbildet bak et tynt slør, «Consulting. Business Development.», trekanten i hjørnet og områdene i den nedre rammen.' },
  r8: { title: 'Runde 8: pikselsiden (etter en referanse)', note: 'En gjenskapning av en nettside du sendte: flat blå flate, lyst kort med en trappeformet figur, tykk tittel og tynne linjer som blir til piksler. Figuren er nå en aktuargraf, og du velger mellom tre med knappene under siden.' },
  r7: { title: 'Runde 7: korridoren (etter en referanse)', note: 'En gjenskapning for Analytika av en hero-skisse du sendte: den mørke skjermen i en lys hall. Først tegnet i vektorgrafikk, så med det bedre bildet du sendte. Gruppe i stedet for én mann, logoen i det svarte rommet, kjølige paletter (knappene under skjermen).' },
  r6: { title: 'Runde 6: forsiden med de nye skillene, og tittelen', note: 'Samme side seks ganger, bare ordet «Analytika» er satt ulikt. GSAP (timeline, ScrollTrigger), transitions.dev (texts reveal, tooltip, bevegelsestokens) og reglene fra make-interfaces-feel-better. Knappen «Spill av» i visningen viser åpningen på nytt.' },
  r5: { title: 'Runde 5: utsnittsanalysen', note: 'Fire utsnitt valgt ut av analysen (concepts/utsnitt/README.md), med simulert dybdeskarphet. Knappene i visningen endrer zoom og uskarphet. Pek på en tavle, så kommer den i fokus.' },
  r4: { title: 'Runde 4: det levende kontoret', note: 'Nytt bilde fra ChatGPT (rotete, uten malerier) og fire måter å sette tittelen på. Zoom-knappene i visningen flytter bildet nærmere tavlene.' },
  r3: { title: 'Runde 3: forsiden med bildet over hele skjermen', note: 'Samme oppbygning med tre ulike bilder.' },
  r2: { title: 'Runde 2: de fem tavlene som områder', note: 'Minimal topp, gradient ned i bildet, klikkbare tavler.' },
  r1: { title: 'Runde 1: fire nye retninger', note: 'Hentet fra Analytika selv: Oslo, matematikken, folkene.' },
  photo: { title: 'Fotokonsepter for variant D', note: 'To av de fem bildene ble tegnet. Resten står i fotobriefen på siden.', page: 'concepts/photo-concepts.html' },
  variants: { title: 'Seks designtyper på samme innhold', note: 'Samme forside i seks utseender. D er den som ble valgt den gang.', page: 'concepts/variants.html' },
  siteIndex: { title: 'Forsiden gjennom versjonene', note: 'Fra første utkast til dagens retning (D). Eldst først.' },
  landing: { title: 'Forside-skisse, hele siden', note: 'Én lang skisse med fjellbilde og fire ord langs en linje.' },
  vision: { title: 'Visjonen, struktur først', note: 'Skisser av forsiden etter din beskrivelse.', page: 'concepts/vision.html' },
  index5: { title: 'Fem designretninger', note: 'Første runde: fem helt ulike forsider.', page: 'concepts/index.html' },
  peopleR1: { title: 'People, runde 1 av de nye retningene', note: 'Samme ankomstrekke i fire verdener.' },
  people2: { title: 'People, ny runde (eldre)', note: 'Tre nye strukturer.', page: 'concepts/people-concepts-2.html' },
  people1: { title: 'People, fire strukturer (eldre)', note: 'Ingen titler, ingen rangering.', page: 'concepts/people-concepts.html' },
  siteHist: { title: 'Gjennom versjonene', note: 'Eldst først, og dagens retning (D) til slutt.' },
  insightsSub: { title: 'Underområder under Actuary (siste versjon)', note: 'Plassholdertekst.' },
  about2: { title: 'About us som tekstside (eldre)', note: 'Tre tekststrukturer.', page: 'concepts/about-concepts-2.html' },
  about1: { title: 'About us, tre strukturer (eldre)', note: 'Tre første skisser.', page: 'concepts/about-concepts.html' },
  lib: { title: 'Biblioteksvegg', note: 'Tegnet plassholder for et foto som aldri ble tatt; ideen ble til rommet med tavler.' },
  taste: { title: 'Laget med en skill du avviste som generisk', note: 'Bygg ikke videre på dem.' },
};

const E = (name, extra = {}) => ({ group: 'explore', file: `concepts/explore/${name}.html`, id: name, ...extra });
const S = (name, extra = {}) => ({ group: 'site', file: `concepts/site/${name}.html`, id: 'site-' + name, ...extra });

export const ITEMS = [
  /* ---------------------------------------------------------------- forsider, nyeste først */
  { section: 'forsider', sub: 'r17', status: 'alternativ', round: 'Runde 17', title: 'Lab-siden: kjempetittel, tiles, bånd og glasskant', text: 'Etter 12ft.studio/lab, gjort til vår: «Insights» i vindmølleskrift (tegnet av oss, fra en 5 x 7-pikselskrift), en ingress, to kort med 005 og 004 som teller opp (Areas og Products; knappene filtrerer listen), de fem områdene som tiles med hver sin figur og beskrivelsen skrevet ut i tilen, «Join us» som sistetile, og de fire produktene som brede bånd der navnet går i rader mot hverandre. FAQ laget av det de tidligere sidene allerede sier, med svar som skrives ut. Dag og natt: blå om dagen og rosa om natten, begge med marine og papir. Kantglasset bøyer innholdet og deler fargene (Chrome og Edge), på andre nettlesere en myk uskarphet.', ...E('lab-insights') },
  { section: 'forsider', sub: 'r16', status: 'alternativ', round: 'Runde 16', title: 'Trekanten: prikken som faller gjennom hele siden', text: 'Trekanten med de 21 prikkene er forsiden, og ballen faller gjennom den én gang og lander på et åpent sted, som i skissen. Så faller den videre: en tynn linje vokser bak den ned en akse midt på siden, og ballen lander i hver seksjon (en ring som fylles) og stiger igjen hvis du scroller opp. People: navnene står på skrå til hver side av aksen som pigger, og de åpne rollene er stiplede brikker. Insights på marine: de fem områdene vekselvis venstre og høyre, hver med en figur. Products på dyp blå: de fire navnene som store ord ballen spretter mellom. About us på papir, og Join us på rosa, der ballen faller ned i det store åpne stedet og fyller det. Hanken Grotesk og Space Mono. På mobil går aksen langs venstre kant.', ...E('forside-trekant') },
  { section: 'forsider', sub: 'r15', status: 'alternativ', round: 'Runde 15', title: 'Oslo-lys: komplett landingsside', text: 'Samme språk som Oslo-lys-skissen (bakgrunnen følger sola over Oslo, lett serif og hårfine linjer, kurven med de fire punktene), uten noen forklaring av kurven. Så følger seksjonene i kurvens rekkefølge: People (21 prikker på en linje og navnene), Insights (de fem områdene som store ord, hver med en figur i kurvens strek: løpetidstrekant, tapsfordeling, dataflyt, plan og Galton-brett), Products (Analytika Ventures og de fire produktene), About us (tre korte tekster og de fem tesene) og Join us på merkets marineblå. Natt er dyp marine, dag er lys, og i overgangen byttes ink etter målt kontrast. Menyen markerer seksjonen du er i, og på mobil blir den en popover.', ...E('forside-oslo'), thumbSuffix: '?at=2026-06-21T10:00:00Z' },
  { section: 'forsider', sub: 'r14', status: 'alternativ', round: 'Runde 14', title: 'Partikkelskyer: sky, logo, figurer mens du scroller', text: 'Samme grep som remix.run, uten bibliotek: én fast WebGL2-flate, 84 000 punkter, og et par buffere per figur. Skyen samler seg til logoen (27 kuler av punkter, tatt fra logoens egne sirkler), og så følger figurene fagområdene: løpetidstrekant (Actuary), tapsfordeling med kvantiler (Pricing), dataflyt gjennom et knutepunkt (Data platforms), plan som staver i tid (Consulting), Galton-brett (Business development) og ordmerket tegnet av punkter (Join us). Glasspaneler tones inn og ut med scrollen. Markøren dytter punktene bort, og bokstavtaster går til sidene.', ...E('forside-partikler') },
  { section: 'forsider', sub: 'r13', status: 'alternativ', round: 'Runde 13', title: 'Forge-siden: sort, blå, rosa og brun', text: 'Fem skjermer som i referansen: Firm (enorm overskrift «Consulting. Business development.», blå flate, spøkelsesmerket bak), Numbers (21 personer, 5 områder, 4 felt, 4 produkter; én kolonne blå, én rosa), Method (de fem tesene som liste og en blå flate), Areas (fem kort med kjempebokstaver i sort, blå, rosa og brun) og Join (svart, «Want to join us?»). Pillemenyen følger seksjonen du er i og blir en meny på mobil. Tallene og teksten er fra tidligere utkast.', ...E('forside-forge') },
  { section: 'forsider', sub: 'r12', status: 'alternativ', round: 'Runde 12', title: 'Rapporten: blå hero, rundede paneler, fem kapitler', text: 'Samme oppbygning som referansen: blå flate med tynne paneler og tre brikker som tittel (Consulting, Business, Development), introduksjon, en People-blokk, og så fem kapitler på hvitt, ett per fagområde, med tall i farget merke, smal fet overskrift og en figur (løpetidstrekant, tapsfordeling, dataflyt, plan, prikkrutenett) som ikke påstår noe. Mellom kapitlene står de fem tesene som store seriflinjer. Menyen er en dialog, og tallene i figurene finnes ikke: alt er illustrasjoner.', ...E('forside-rapport') },
  { section: 'forsider', sub: 'r11', status: 'alternativ', round: 'Runde 11', title: 'Studio: det store merket og to ord', text: 'Flate, meny spredt over hele bredden og tittelen nederst til venstre med siste linje understreket, som i referansen. Det store tegnet øverst til venstre er logoens trekant av prikker i hvitt (referansen har en bokstav). Tittelen er «Consulting.» og «Business development.» (to linjer, ikke tre), og de fem områdene står nederst til høyre i menyens egen skrift. Marine som flate, svart som alternativ (de to prikkene øverst til høyre).', ...E('forside-sort') },
  { section: 'forsider', sub: 'r11', status: 'alternativ', round: 'Runde 11', title: 'Kortstokken: tre ord i tre skrifter', text: 'Lyst kort med prikkrutenett og en liten spiller, ordene «Consulting» (fet), «Business» (kursiv serif, litt uskarp) og «development» (fet), en blå halvtonesiden bak og en tredje side med logotypen som stikker fram nederst. Spilleren blar gjennom de fem områdene (pilene), den blå siden viser neste, og den runde knappen er «Join us». Halvtonen er prikker, som i logoen.', ...E('forside-kort') },
  { section: 'forsider', sub: 'r11', status: 'alternativ', round: 'Runde 11', title: 'Rutenettet: de fem områdene som blå ruter', text: 'Lys side med tynt kvadratisk rutenett, fem blå ruter og to linjer i midten, den andre blå. Rutene er de fem områdene (referansen har fem logoer); linjene er «Consulting» og «Business development». Menyen har språkvalg med norsk flagg og «Join us». Dyp blå (hvit tekst har nok kontrast der, ikke på merkets lysere blå) eller marine, valgt med de to prikkene nederst til høyre.', ...E('forside-rutenett') },
  { section: 'forsider', sub: 'r10', status: 'alternativ', title: 'Papir: presset inn og hevet ut', text: 'Samme teknikk som referansen: «Consulting.» hevet ut av en innpresset boks, «Business Development.» presset inn i arket, fin kornet flate og knapper som trykkes inn. Vår blå (eller grå med marine), de fem områdene som liten liste nederst til høyre, og merket (trekanten) presset inn nederst til venstre. Ingen slagord og ingen avsnitt.', round: 'Runde 10', ...E('forside-papir') },
  { section: 'forsider', sub: 'r9', status: 'alternativ', title: 'Studio: kontoret bak et slør', text: 'Kontorbildet mørklagt bak et tynt slør (ingen, lett eller sterk), med et lysspill over (lysstriper som i referansen: blått, varmt eller av). Overskriften «Consulting. Business Development.» på tre eller to linjer, bare trekanten fra logoen i et glassfelt nederst til høyre, og de fem områdene i den nedre rammen. Rutenettknappen i pillen åpner sidene.', round: 'Runde 9', ...E('forside-studio') },
  { section: 'forsider', sub: 'r8', status: 'alternativ', title: 'Pikselsiden: aktuargraf som piksler', text: 'Vår blå som flate, marine som meny, logoen hvit på det blå. Den trappeformede figuren er en overlevelseskurve, en utviklingskurve eller en utviklingstrekant. «Analytika» i fet skrift, bare Consulting og Business development i de tynne linjene (pikselbokstaver som blir vanlige), og de fem områdene i den mørke pillen nederst til høyre.', round: 'Runde 8', ...E('forside-pixel') },
  { section: 'forsider', sub: 'r7', status: 'alternativ', title: 'Korridoren med bildet ditt, over hele skjermen', text: 'Bildet du sendte fyller hele skjermen, uten ramme: den høye hallen med én mann som ser opp mot trekanten fra logoen, som lyser i det svarte rommet. Bare menyen og de fem områdene ligger over bildet, ingen stor tittel. Blå, blågrå og lilla er et fargeskift på bildet (liten palettvelger nederst til høyre), og originalen (brun) finnes også.', round: 'Runde 7', ...E('forside-korridor-bilde') },
  { section: 'forsider', sub: 'r7', status: 'tidligere', title: 'Korridoren (tegnet): gruppen i hallen', text: 'Samme oppsett som referansen: skjerm i en lys hall, menylinje, overskrift. Her er overskriften bare «Analytika», logoen står hvit og stor i det svarte rommet, en gruppe mennesker står i lyset, og de fem områdene ligger nederst. Tre paletter: varm blå, blågrå, lilla.', round: 'Runde 7', ...E('forside-korridor') },
  { section: 'forsider', sub: 'r6', status: 'alternativ', zoom: true, blur: true, replay: true, title: 'A: Logotypen over hele bredden, nederst', text: 'Firmaets egen logotype (ANALYTIKA) i hvitt fra kant til kant nederst, med en myk skygge under. Stiger opp fra nedre kant. Kontrast 4,8:1 mot det som ligger under.', round: 'Runde 6', ...E('forside-tittel-logotype') },
  { section: 'forsider', sub: 'r6', status: 'alternativ', zoom: true, blur: true, replay: true, title: 'B: Serif over hele bredden, nederst', text: 'Cormorant Garamond fra kant til kant nederst. Mykere og mer eksklusivt enn logotypen, men dekker mer av arbeidsbordet.', round: 'Runde 6', ...E('forside-tittel-serif') },
  { section: 'forsider', sub: 'r6', status: 'alternativ', zoom: true, blur: true, replay: true, title: 'C: Bare logoen, liten, øverst til venstre', text: 'Logo med ordmerke, hvit, 150–190 px. Ingenting annet på bildet. Det stille alternativet.', round: 'Runde 6', ...E('forside-tittel-logo') },
  { section: 'forsider', sub: 'r6', status: 'alternativ', zoom: true, blur: true, replay: true, title: 'D: Liten serif nede til venstre', text: 'Ordet i Cormorant Garamond, ca. 52 px, på den mørke delen av arbeidsbordet (19:1), med merket øverst til venstre.', round: 'Runde 6', ...E('forside-tittel-liten-serif') },
  { section: 'forsider', sub: 'r6', status: 'alternativ', zoom: true, blur: true, replay: true, title: 'E: Ordet som vindu som åpner seg', text: 'Hvit skjerm med logotypen skåret ut som et vindu mot rommet. Vinduet åpnes til bildet fyller skjermen, og ordet hviler som liten logo øverst til venstre. Trykk «Spill av» for å se det.', round: 'Runde 6', ...E('forside-tittel-vindu') },
  { section: 'forsider', sub: 'r6', status: 'alternativ', zoom: true, blur: true, replay: true, title: 'F: Vinduet følger scroll', text: 'Ordet er et vindu mot rommet og forblir det, uten at noe åpner seg av seg selv. De fem områdene står nederst. Scroll drar vinduet over bildet mens det hvite rundt fader bort, til bare bildet fyller skjermen. Scroll videre, og bildet fader ut til radene.', round: 'Runde 6', ...E('forside-vindu-skroll') },
  { section: 'forsider', sub: 'r6', status: 'avvist', zoom: true, blur: true, replay: true, title: 'Tittelen som skilt over tavlene (første forsøk)', text: 'Tittelen svevde midt i bildet over tavlene, hverken sentrert eller i en kant, og konkurrerte med tavlene. Avvist, men resten av siden (åpning, scroll, hover) er den samme som i A–E.', round: 'Runde 6', ...E('forside-fokus') },
  { section: 'forsider', sub: 'r5', status: 'alternativ', zoom: true, blur: true, title: 'Arbeidsbord 1,2×, tavlene myke bak', text: 'Analysens vinner. Arbeidsbordet skarpt nede til venstre, tavlene 37 % av bredden og myke bak, tittelen som skilt over dem.', round: 'Runde 5', ...E('forside-utsnitt-arbeidsbord') },
  { section: 'forsider', sub: 'r5', status: 'alternativ', zoom: true, blur: true, title: 'Arbeidsbord 1,7×, det nærmeste som går', text: 'Nærmest mulig med både bordet og alle fem tavler i bildet. Tavlene er 52 % av bredden, og bildet er strukket 1,6×.', round: 'Runde 5', ...E('forside-utsnitt-naer') },
  { section: 'forsider', sub: 'r5', status: 'alternativ', zoom: true, blur: true, title: 'Spisebordet 1,4× i fokus', text: 'Spisebordet og stolene skarpt rett under tavlene. Høyest score totalt, og mest rom i bildet.', round: 'Runde 5', ...E('forside-utsnitt-spisebord') },
  { section: 'forsider', sub: 'r5', status: 'alternativ', zoom: true, blur: true, title: 'Pulten til høyre 1,3× i fokus', text: 'Pult med skjerm, hjelm og genser skarp til høyre, tavlene myke langt til venstre. Mest filmatisk, men tavlene havner i venstre tredjedel.', round: 'Runde 5', ...E('forside-utsnitt-pult') },
  { section: 'forsider', sub: 'r4', status: 'alternativ', zoom: true, title: 'Tittelen som skilt over tavlene', text: 'Tittelen står på veggen over tavlene, hvit med myk mørk glød. Eneste plassering som holder med ordentlig kontrast uten å dimme bildet (4,6:1 mot det som ligger under).', round: 'Runde 4', ...E('forside-liv-skilt') },
  { section: 'forsider', sub: 'r4', status: 'alternativ', zoom: true, title: 'Stor tittel i senter', text: 'Stor hvit tittel midt på skjermen. Faller sammen med tavlene (hvitt mot hvitt, 1,9:1) og skjuler dem.', round: 'Runde 4', ...E('forside-liv-senter') },
  { section: 'forsider', sub: 'r4', status: 'alternativ', zoom: true, title: 'Stor tittel, invertert mot bildet', text: 'Samme størrelse, men bokstavene er bildet invertert. Mørke over lyse flater, lyse over mørke. Uleselig der veggen er mellomgrå.', round: 'Runde 4', ...E('forside-liv-diff') },
  { section: 'forsider', sub: 'r4', status: 'alternativ', zoom: true, title: 'Tittelen nede til venstre, uten zoom', text: 'Som før: hvit tittel nede til venstre, der genseren på stolen gir en rolig mørk flate. Tavlene er små.', round: 'Runde 4', ...E('forside-liv-venstre') },
  { section: 'forsider', sub: 'r3', status: 'valgt', title: 'Forside med rommet', text: 'Rommet fyller hele skjermen uten ramme. «Analytika» nede til høyre. Scroll tones bildet til hvitt, og fire grå rader tar over. De fem tavlene er klikkbare.', round: 'Runde 3', ...E('forside-rom') },
  { section: 'forsider', sub: 'r3', status: 'alternativ', title: 'Forside med det virkelige kontoret', text: 'Kontoret deres, ryddet av ChatGPT, over hele skjermen. Tavlene fyller bare 28–37 % av bredden, og den hvite tittelen står nede til venstre. Ny kandidat.', round: 'Runde 3', ...E('forside-ekte') },
  { section: 'forsider', sub: 'r3', status: 'alternativ', title: 'Forside med kontoret, 1,3× nærmere', text: 'Samme bilde beskåret 1,3× rundt tavlene (en simulering, ingen ny generering). Tavlene fyller 40 % av bredden, klikkflaten er 108 px, og de to maleriene faller stort sett utenfor.', round: 'Runde 3', ...E('forside-ekte-naer') },
  { section: 'forsider', sub: 'r3', status: 'alternativ', title: 'Forside med første tavlebilde', text: 'Samme oppbygning, men tavlene fyller nesten hele bredden, og bildet må dimmes for at tittelen skal synes.', round: 'Runde 3', ...E('forside') },
  { section: 'forsider', sub: 'r3', status: 'avvist', title: 'Forside med kontoret', text: 'Åpent kontorlandskap. Tavlene fyller 85–94 % av bredden, bildet må dimmes, og det er skrivefeil på tavlene.', round: 'Runde 3', ...E('forside-kontor') },
  { section: 'forsider', sub: 'r2', status: 'alternativ', title: 'Vegg, hvit', text: 'Hvit bunn, bildet toner opp fra hvitt. Tavlene dimmer hverandre ved hover, og områdenavnet står under.', round: 'Runde 2', ...E('vegg-hvit') },
  { section: 'forsider', sub: 'r2', status: 'alternativ', title: 'Vegg, marine', text: 'Bildet toner i logoens marine. Et klikk på en tavle åpner underområdene under bildet. Fire flate felt bærer sidene.', round: 'Runde 2', ...E('vegg-marine') },
  { section: 'forsider', sub: 'r2', status: 'alternativ', title: 'Vegg, zoom', text: 'D-looken med det nye bildet. Et klikk på en tavle zoomer inn og viser underområdene ved siden av.', round: 'Runde 2', ...E('vegg-zoom') },
  { section: 'forsider', sub: 'r1', status: 'alternativ', title: 'Oslo-lys', text: 'Siden lyses av himmelen over Oslo akkurat nå. Bildet er årets dagslyskurve; sidene ligger på jevndøgn og solverv.', round: 'Runde 1', thumbSuffix: '?at=2026-06-21T11:00Z', ...E('oslo') },
  { section: 'forsider', sub: 'r1', status: 'alternativ', title: 'Tabell', text: 'Siden er en trykt aktuartabell, satt som en statistisk årbok. Scroll er å bli eldre.', round: 'Runde 1', ...E('tabell') },
  { section: 'forsider', sub: 'r1', status: 'alternativ', title: 'Trekanten', text: 'Galton-gitteret som firmaet: seks rader er nøyaktig 21 prikker, én per person. En kule faller gjennom.', round: 'Runde 1', waitMs: 6500, ...E('trekant') },
  { section: 'forsider', sub: 'r1', status: 'alternativ', title: 'Tetthet', text: 'Svart og hvitt. Linjer ved kvantilene til en fordeling, så de trenger seg sammen der sannsynligheten er høy.', round: 'Runde 1', ...E('tetthet') },
  { section: 'forsider', sub: 'landing', status: 'tidligere', title: 'Forside-skisse med fjell', text: 'Fjellbilde som toner til hvitt, fire ord langs en linje, med de andre sidene koblet på.', round: 'Første økter', group: 'old', file: 'concepts/landing.html', id: 'old-landing' },

  /* ---------------------------------------------------------------- people */
  { section: 'people', sub: 'peopleR1', status: 'alternativ', title: 'People i Oslo-lys', text: 'Ankomstrekken som prikker på en linje, med navn i tre kolonner.', round: 'Runde 1', ...E('oslo-people', { thumbSuffix: '?at=2026-12-15T11:00Z' }) },
  { section: 'people', sub: 'peopleR1', status: 'alternativ', title: 'People i Tabell', text: 'Ankomstrekken som tabell: nummer, navn og år. Åpne rader er ledige roller.', round: 'Runde 1', ...E('tabell-people') },
  { section: 'people', sub: 'peopleR1', status: 'alternativ', title: 'People i Trekanten', text: 'Samme trekant med navn ved siden av. Peker du på et navn, lyser prikken.', round: 'Runde 1', waitMs: 1500, ...E('trekant-people') },
  { section: 'people', sub: 'peopleR1', status: 'alternativ', title: 'People i Tetthet', text: 'Én linje per person, stiplede linjer for ledige plasser.', round: 'Runde 1', ...E('tetthet-people') },

  /* ---------------------------------------------------------------- insights: the four sub-pages of the latest version */
  ...['risk', 'compliance', 'reserving', 'life-pension'].map((n) => S('insights-actuary-' + n, { section: 'insights', sub: 'insightsSub', status: 'tidligere', title: { risk: 'Risk actuary', compliance: 'Compliance', reserving: 'Reserving', 'life-pension': 'Life and pension' }[n], text: 'Detaljside for et underområde under Actuary. Plassholdertekst.', round: 'Siste versjon' })),

  /* ---------------------------------------------------------------- bibliotek, avvist */
  { section: 'bibliotek', sub: 'lib', status: 'tidligere', title: 'Biblioteksvegg med fem tavler', text: 'Fem tavler på en bibliotekvegg, tegnet i kode. Hver tavle har sin egen matematikk.', round: 'Første økter', group: 'lib', file: 'concepts/library/index.html', id: 'lib-index' },
  { section: 'avvist', sub: 'taste', status: 'avvist', title: 'Taste 1, det stille instrumentet', text: 'En landingsside bygget med den avviste skillen.', round: 'Første økter', group: 'taste', file: 'concepts/taste/1-instrument.html', id: 'taste-1' },
  { section: 'avvist', sub: 'taste', status: 'avvist', title: 'Taste 2, biblioteksveggen', text: 'Samme side som biblioteksveggen over.', round: 'Første økter', group: 'taste', file: 'concepts/taste/2-library-wall.html', id: 'taste-2', same: 'lib-index' },
  { section: 'avvist', sub: 'taste', status: 'avvist', title: 'Taste 3, det trykte årsskriftet', text: 'En landingsside bygget med den avviste skillen.', round: 'Første økter', group: 'taste', file: 'concepts/taste/3-annual.html', id: 'taste-3' },
];

/* files that hold several sketches; each `section.concept` block becomes a card */
export const EXPAND = [
  { file: 'concepts/photo-concepts.html', id: 'photo', section: 'forsider', sub: 'photo', status: 'tidligere', round: 'Første økter' },
  { file: 'concepts/variants.html', id: 'variants', section: 'forsider', sub: 'variants', status: 'tidligere', round: 'Første økter' },
  { file: 'concepts/vision.html', id: 'vision', section: 'forsider', sub: 'vision', status: 'tidligere', round: 'Første økter' },
  { file: 'concepts/index.html', id: 'index5', section: 'forsider', sub: 'index5', status: 'tidligere', round: 'Første økter' },
  { file: 'concepts/people-concepts-2.html', id: 'people2', section: 'people', sub: 'people2', status: 'tidligere', round: 'Første økter' },
  { file: 'concepts/people-concepts.html', id: 'people1', section: 'people', sub: 'people1', status: 'tidligere', round: 'Første økter' },
  { file: 'concepts/about-concepts-2.html', id: 'about2', section: 'about', sub: 'about2', status: 'tidligere', round: 'Første økter' },
  { file: 'concepts/about-concepts.html', id: 'about1', section: 'about', sub: 'about1', status: 'tidligere', round: 'Første økter' },
].map((e) => ({ group: 'old', ...e }));

/* the earlier versions of the five main site pages, then the latest (D) */
const PAGES = [
  ['index', 'forsider', 'siteIndex', 'Forside'],
  ['people', 'people', 'siteHist', 'People'],
  ['insights', 'insights', 'siteHist', 'Insights'],
  ['products', 'products', 'siteHist', 'Products'],
  ['about', 'about', 'siteHist', 'About us'],
];
const LATEST_TEXT = { index: 'Mørk bunn, serif-tittel og Galton-brettet som bilde. Dagens retning (D).', people: 'Ankomstlinjen: en prikk per person, åpne prikker for ledige roller.', insights: 'Fem områdesymboler, hver tegnet fra en ekte kurve. Et klikk åpner underområdene.', products: 'Fire produkter (Indie, N Models, Triangles, AI) som toner inn i bildet.', about: 'Museumsskilt: hvem vi er, hvordan vi jobber, hvem vi jobber for.' };
export const HISTORY = PAGES.flatMap(([name, section, sub, label]) => [
  ...SNAPSHOTS.map((s) => ({ section, sub, status: 'tidligere', title: `${label}, versjon ${s.n}`, text: s.label, round: `Versjon ${s.n}`, group: `hist-${s.n}`, file: `concepts/historikk/${s.n}-${s.hash}/${name}.html`, id: `h${s.n}-${name}` })),
  S(name, { section, sub, status: 'tidligere', title: `${label}, siste versjon`, text: LATEST_TEXT[name], round: 'Siste versjon' }),
]);

/* photographs: `full` = embedded at full size so the card can open it */
export const PHOTOS = [
  { id: 'ekte-kontor-v5-dof-alle-sterk', file: 'assets/photo/ekte-kontor-v5-dof-alle-sterk.jpg', title: 'Kontoret helt uskarpt (åpningen i Fokus)', text: 'Sigma 10 over hele bildet: rommet før fokus har landet. Brukes som første bilde i åpningen.', status: 'alternativ', full: true },
  { id: 'utsnitt-fire-forsider', file: 'concepts/utsnitt/utsnitt-fire-forsider.jpg', title: 'Utsnittsanalysen: de fire sidene', text: 'Arbeidsbord 1,2× og 1,7×, spisebord 1,4× og pult 1,3×, ved 1440 × 900.', status: 'alternativ', full: true },
  { id: 'utsnitt-oversikt', file: 'concepts/utsnitt/utsnitt-oversikt.jpg', title: 'Utsnittsanalysen: vinnerne tegnet inn', text: 'De beste utsnittene for hver forgrunn, med score og hvor ofte de vant da vektene ble rystet.', status: 'alternativ', full: true },
  { id: 'utsnitt-uskarphet', file: 'concepts/utsnitt/utsnitt-uskarphet.jpg', title: 'Hvor mye uskarphet tåler tavlene?', text: 'Sigma 0, 2,5, 4,5, 7 og 10. Fem tegninger kan kjennes igjen til ca. 4,5; ved 7 er det fem hvite felt.', status: 'alternativ', full: true },
  { id: 'utsnitt-score-kart', file: 'concepts/utsnitt/utsnitt-score-kart.jpg', title: 'Utsnittsanalysen: scorekart for arbeidsbordet', text: 'Hvor midtpunktet kan ligge ved 1,2–2,2× (lyst = høy score). Ved 2,0× finnes ingen gyldige utsnitt.', status: 'alternativ', full: true },
  { id: 'ekte-kontor-v5-dof-s1-middels', file: 'assets/photo/ekte-kontor-v5-dof-s1-middels.jpg', title: 'Kontoret med simulert dybdeskarphet (arbeidsbordet)', text: 'Arbeidsbordet skarpt, tavlene sigma 4,5 myke. En simulering til å vurdere utsnitt, ikke et endelig bilde.', status: 'alternativ', full: true },
  { id: 'rom-v2-neutral', file: 'assets/photo/rom-v2-neutral.jpg', title: 'Rommet, nøytral gråtone, lett korn', text: 'Valgt. Generert i ChatGPT, tone og korn lagt på her.', status: 'valgt', full: true },
  { id: 'rom-v2-neutral-korn', file: 'assets/photo/rom-v2-neutral-korn.jpg', title: 'Rommet, tydeligere korn', text: 'Samme bilde med mer korn.', status: 'alternativ' },
  { id: 'rom-v2-chatgpt', file: 'assets/photo/rom-v2-chatgpt.webp', title: 'Rommet, slik ChatGPT leverte det', text: 'Gylden tone.', status: 'tidligere' },
  { id: 'rom-v1-chatgpt', file: 'assets/photo/rom-v1-chatgpt.webp', title: 'Rommet, første forsøk', text: 'Færre ting på bordet og ingen skillevegg.', status: 'tidligere' },
  { id: 'ekte-kontor-v5-neutral', file: 'assets/photo/ekte-kontor-v5-neutral.jpg', title: 'Kontoret, levende versjon, nøytral og med korn', text: 'Nytt: maleriene fjernet, rot og tegn på arbeid. Kameraet er det samme, så tavlene sitter likt.', status: 'alternativ', full: true },
  { id: 'ekte-kontor-v5-chatgpt', file: 'assets/photo/ekte-kontor-v5-chatgpt.png', title: 'Kontoret, levende versjon, slik ChatGPT leverte det', text: 'Lagret som PNG.', status: 'tidligere' },
  { id: 'ekte-kontor-v4-neutral', file: 'assets/photo/ekte-kontor-v4-neutral.jpg', title: 'Det virkelige kontoret, nøytral og med korn', text: 'Ny kandidat. Kontoret deres ryddet av ChatGPT; tone og korn lagt på her.', status: 'alternativ', full: true },
  { id: 'ekte-kontor-v4-chatgpt', file: 'assets/photo/ekte-kontor-v4-chatgpt.webp', title: 'Det virkelige kontoret, slik ChatGPT leverte det', text: 'Svakt varm tone.', status: 'tidligere' },
  { id: 'tavler', file: 'assets/photo/tavler.jpg', title: 'Det første tavlebildet', text: 'Tavlene fyller 86 % av bredden.', status: 'alternativ', full: true },
  { id: 'kontor-v3-neutral', file: 'assets/photo/kontor-v3-neutral.jpg', title: 'Kontoret, nøytral og med korn', text: 'Avvist.', status: 'avvist', full: true },
];

/* inspiration: from analytika/inspiration/README.md */
export const INSPIRATION = [
  { title: 'Dagens nettside', dir: '1-dagens-nettside' },
  { title: 'Referanser, runde 1', note: 'Den brune (nr. 5) falt best i smak.', dir: '2-referanser-runde-1' },
  { title: 'Referanser, runde 2', dir: '3-referanser-runde-2' },
  { title: 'Referanser, runde 3', dir: '4-referanser-runde-3' },
];

/* documents: shown as text (or the logo as a picture) */
export const DOCS = [
  { id: 'utsnitt-readme', title: 'Utsnittsanalysen', text: 'Metode, kriterier, resultat og begrensninger: hvilket utsnitt er best når noe skal være i fokus og tavlene myke bak.', file: 'concepts/utsnitt/README.md', kind: 'md' },
  { id: 'product', title: 'Designkonteksten', text: 'PRODUCT.md: brukere, formål, valg som er tatt (forsiden med rommet) og det som er åpent.', file: 'PRODUCT.md', kind: 'md' },
  { id: 'photo-readme', title: 'Bildene: opphav og prompter', text: 'Hva hvert bilde er, hvordan det er behandlet, og promptene til ChatGPT.', file: 'assets/photo/README.md', kind: 'md' },
  { id: 'logo', title: 'Logoen', text: 'Prikktriangelet og ordmerket. Marine #1E3363, blå #1B92D0, dyp blå #036194.', file: 'assets/logo/logo.svg', kind: 'svg' },
  { id: 'bildebrief', title: 'Bildebrief: biblioteket med fem tavler', text: 'Den første bildebriefen, til biblioteksideen.', file: 'concepts/bildebrief-bibliotek.md', kind: 'md' },
  { id: 'inspo-readme', title: 'Inspirasjon: hva som er samlet', text: 'README for inspirasjonsmappen.', file: 'inspiration/README.md', kind: 'md' },
  { id: 'tools-readme', title: 'Verktøyene', text: 'Hvordan sidene og oversikten bygges, og i hvilken rekkefølge.', file: 'tools/README.md', kind: 'md' },
];
