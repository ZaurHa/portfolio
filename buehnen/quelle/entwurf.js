// Alles, was die Seite ueber ein Gewerbe weiss, dazu Schild und Website-Skizze fuer den Laden des Besuchers. Reine Zeichenflaeche, nichts verlaesst den Browser.
import { FEIN } from './fein.js';
import { WORT, GRUND, FEINER, eigen } from '#sprache';
import { ortAus } from './orte.js';
import { blob } from './basis.js';
const G = (id, kurz, art, farbe, titel, text, knopf, punkte, wer, frage, suche) => ({ id, kurz, art, farbe, titel: (o) => titel.replace('{ort}', o), text: (o) => text.replace('{ort}', o), knopf, punkte, wer, frage, suche });
/** Reihenfolge = Reihenfolge der Auswahl. text: Beschreibung fuer Google und ChatGPT. wer: „Wer …, sucht genau das“. frage: Beispielanfrage an der Tuer. suche: so tippen Leute wirklich */
const ALLE = [
  G('maler', 'Maler', 'Malerbetrieb', '#c8452c', 'Maler in {ort}', 'Maler in {ort} für Räume, Treppenhäuser und Fassaden. Termin per Telefon oder WhatsApp.', 'Termin anfragen', ['Innenräume', 'Fassade', 'Treppenhaus'], 'eine Fassade streichen lassen will', 'Guten Abend, streichen Sie auch Treppenhäuser?', ['Maler {ort}', 'Fassade streichen lassen', 'Treppenhaus streichen', 'Lackierer {ort}', 'Wohnung streichen lassen']),
  G('beauty', 'Kosmetik', 'Kosmetik und Massage', '#8a5a4c', 'Kosmetik in {ort}', 'Kosmetik in {ort}: Gesicht, Hände und Massage. Termin per Telefon oder WhatsApp.', 'Termin anfragen', ['Gesicht', 'Massage', 'Hände'], 'ein Wimpernlifting will', 'Hallo, haben Sie am Freitag noch einen Termin frei?', ['Kosmetik {ort}', 'Wimpernlifting {ort}', 'Microneedling', 'Massage {ort}', 'Maniküre {ort}']),
  G('friseur', 'Friseur', 'Friseur', '#7c3f63', 'Friseur in {ort}', 'Friseur in {ort} für Schnitt, Farbe und Bart. Termin per Telefon oder WhatsApp.', 'Termin anfragen', ['Schnitt', 'Farbe', 'Bart'], 'eine Brautfrisur will', 'Hallo, geht am Samstag noch ein Haarschnitt?', ['Friseur {ort}', 'Brautfrisur {ort}', 'Balayage {ort}', 'Barbier {ort}', 'Haare färben lassen']),
  G('bau', 'Bau', 'Bau und Renovierung', '#b5651d', 'Renovieren in {ort}', 'Trockenbau, Böden und Türen in {ort}. Anfrage per Telefon oder WhatsApp.', 'Anfrage schicken', ['Trockenbau', 'Böden', 'Türen'], 'eine Tür einbauen lassen will', 'Guten Abend, machen Sie auch Trockenbau in {ort}?', ['Trockenbau {ort}', 'Türen einbauen lassen', 'Bad renovieren', 'Boden verlegen lassen', 'Dachausbau {ort}']),
  G('elektro', 'Elektriker', 'Elektriker', '#1f6fb5', 'Elektriker in {ort}', 'Elektriker in {ort} für Reparaturen, Neubau und Wallboxen. Termin per Telefon oder WhatsApp.', 'Termin anfragen', ['Reparatur', 'Neubau', 'Wallbox'], 'eine Wallbox braucht', 'Guten Abend, bei uns fliegt ständig die Sicherung raus. Können Sie kommen?', ['Elektriker {ort}', 'Wallbox installieren', 'Sicherung fliegt raus', 'Lampe anschließen lassen', 'Elektriker in der Nähe']),
  G('kfz', 'Kfz', 'Kfz-Werkstatt', '#3b4a63', 'Werkstatt in {ort}', 'Kfz-Werkstatt in {ort} für Inspektion, Bremsen und Reifen. Termin per Telefon oder WhatsApp.', 'Termin anfragen', ['Inspektion', 'Bremsen', 'Reifen'], 'neue Bremsen braucht', 'Hallo, meine Bremsen quietschen. Geht es diese Woche noch?', ['Werkstatt {ort}', 'Bremsen wechseln', 'Reifenwechsel {ort}', 'Auto springt nicht an', 'Ölwechsel {ort}']),
  G('essen', 'Restaurant', 'Restaurant und Café', '#8f2f23', 'Restaurant in {ort}', 'Restaurant in {ort} mit Mittagstisch und Platz für Feiern. Reservierung per Telefon oder WhatsApp.', 'Tisch anfragen', ['Speisekarte', 'Mittagstisch', 'Feiern'], 'mittags essen gehen will', 'Guten Abend, ein Tisch für vier um 19 Uhr, geht das noch?', ['Restaurant {ort}', 'Mittagstisch {ort}', 'Pizza in der Nähe', 'Restaurant für Feier', 'Catering {ort}']),
  G('umzug', 'Umzug', 'Umzug und Transport', '#2f7d3b', 'Umzug in {ort}', 'Umzug und Transport in {ort} für Wohnungen und Firmen. Anfrage per Telefon oder WhatsApp.', 'Anfrage schicken', ['Privatumzug', 'Firmenumzug', 'Transport'], 'ein Klavier transportieren lassen will', 'Hallo, was kostet ein Umzug mit drei Zimmern?', ['Umzug {ort}', 'Klavier transportieren', 'Entrümpelung {ort}', 'Umzugsfirma in der Nähe', 'Möbel transportieren lassen']),
  G('sanitaer', 'Sanitär', 'Sanitär und Heizung', '#17817c', 'Sanitär in {ort}', 'Sanitär und Heizung in {ort}: Bad, Heizung, Rohre. Termin per Telefon oder WhatsApp.', 'Termin anfragen', ['Bad', 'Heizung', 'Rohre'], 'ein neues Bad will', 'Hallo, unsere Heizung bleibt kalt. Wann hätten Sie Zeit?', ['Klempner {ort}', 'Heizung wird nicht warm', 'Bad sanieren lassen', 'Rohr verstopft', 'Wärmepumpe {ort}']),
  G('reinigung', 'Reinigung', 'Reinigung', '#2a7fa3', 'Reinigung in {ort}', 'Reinigung in {ort} für Büros, Praxen und Treppenhäuser. Anfrage per Telefon oder WhatsApp.', 'Anfrage schicken', ['Büro', 'Praxis', 'Fenster'], 'eine Praxis reinigen lassen will', 'Hallo, reinigen Sie auch Arztpraxen?', ['Büroreinigung {ort}', 'Fensterputzer {ort}', 'Praxis reinigen lassen', 'Treppenhausreinigung', 'Baureinigung {ort}']),
  G('garten', 'Garten', 'Garten und Landschaft', '#3f6f33', 'Gartenbau in {ort}', 'Gartenbau in {ort} für Pflege, Terrassen und Zäune. Termin per Telefon oder WhatsApp.', 'Termin anfragen', ['Pflege', 'Terrasse', 'Zaun'], 'eine Terrasse bauen lassen will', 'Hallo, können Sie unsere Hecke schneiden?', ['Gartenbau {ort}', 'Hecke schneiden lassen', 'Terrasse bauen lassen', 'Rollrasen verlegen', 'Baum fällen {ort}']),
  Object.assign(G('anderes', 'Etwas anderes', 'Betrieb', '#4d4a7c', 'Dein Betrieb in {ort}', 'Hier steht, was du machst, wo du arbeitest und wie man dich erreicht.', 'Jetzt anfragen', ['Leistungen', 'Über uns', 'Kontakt'], 'deine Leistung braucht', 'Hallo, ich habe Sie gerade gefunden. Haben Sie noch Termine?', ['Deine Leistung {ort}', 'Deine Leistung in der Nähe', 'Dein Beruf {ort}', 'Deine Leistung Kosten', 'Dein Nachbarort']), { bild: null, auslage: 'empfang' }),
];
/** Andere Sprachen ueberschreiben die Texte. Kennung, Farbe und Foto bleiben */
export const GEWERBE = ALLE.map((g) => ({ ...g, ...GRUND[g.id] }));
export const finde = (id) => GEWERBE.find((g) => g.id === id) || GEWERBE.at(-1);
/** Der Name ohne den Ort: so wird aus „Bad Tölz“ kein Badezimmer */
const kern = (name) => ortAus(name || '').rest;
/** Berufswoerter ohne eigene Zeile, wie sie im Namen stehen: „Imkerei Huber“ -> Imkerei. Nachnamen zaehlen nur vor einem zweiten Namen („Schuhmacher Lederer“, nicht „Schuster GmbH“) */
const LEIHEN = /(?<!\p{L})(\p{L}{3,}(?:vermietung|verleih)|(?:прокат|аренда)\s+[а-яё]{3,})(?!\p{L})/iu, HAUS = [LEIHEN,
  /(?<![\p{L}-])((?!neumarkt)\p{L}{3,}(?:erei|schule|handlung|handel|geschäft|laden|werkstatt|manufaktur|verkauf|technik|büro|agentur|atelier|zentrum|center|labor|klinik|studio|service|dienst|beratung|akustik|geräte|waren|verlag|markt|bekämpfung|therapie|sitting|training))(?!\p{L})/iu,
  /(?<![\p{L}-])((?:bauern|reiter|ferien|pferde|bio|guts|wein|erdbeer|spargel)hof|weingut|reitstall|imker|hebamme|buchbinder|raumausstatter|sanitätshaus|antiquariat|galerie|atelier|baumarkt|pfandhaus|goldankauf|tankstelle|waschsalon|campingplatz|kino|logopädie|spielwaren|baustoffe|teppiche|matratzen|möbelhaus|trachten)(?!\p{L})/iu,
  /^(schuhmacher|schuster|steinmetz|sattler|töpfer|drechsler|buchbinder|hutmacher|korbmacher|kürschner)(?=\s+(?!gmbh|ug\b|kg\b|ohg|gbr|ag\b|und|&)\p{L}{3,})/iu,
  /(?<![а-яё])((?:[а-яё]{4,}(?:ый|ий|ой|ая)\s+)(?:магазин|студия|центр|школа|клуб|бюро|агентство|мастерская|лаборатория)|магазин|пасека|ферма|мастерская|пивоварня|винодельня|издательство|галерея)(?![а-яё])/iu];
export const wortAus = (name, muster = HAUS) => { const n = kern(name); for (const r of muster) { const m = n.match(r); if (m) return m[1][0].toUpperCase() + m[1].slice(1).toLowerCase(); } return ''; };
/** „Huber GmbH & Co. KG“ -> „Huber“: fuer die grosse Zeile ohne Rechtsform. „in“ im Namen darf die Zeile nicht trennen */
const ohneForm = (n) => (n.replace(/(?:[\s,]+(?:gmbh|mbh|ug|ag|kgaa|kg|ohg|gbr|se|eg|e\.\s?k(?:fr|fm)?\.?|e\.\s?v\.?|ltd\.?|&\s*co\.?|und co\.?|\(?haftungsbeschränkt\)?))+\s*$/iu, '').replace(/^(?:ооо|ип|тоо)\s+/iu, '').trim() || n).replace(/ (?=in )/g, '\u00a0');
/** Grundgewerbe, verfeinert durch den Namen oder das selbst geschriebene Wort: Schreinerei, Massage, Dachdecker … */
export const genau = (art, name, beruf = '') => {
  const g = finde(art), f = [beruf, kern(name)].map((w) => w && FEIN.find((f) => f.id === g.id && f.r.test(w))).find(Boolean); if (f) return { ...g, ...f.g, ...FEINER[f.g.art], fein: true };
  const w = g.id === 'anderes' && ((beruf && beruf[0].toUpperCase() + beruf.slice(1)) || wortAus(name)); if (w) return { ...g, ...eigen(w), fein: true, wort: w }; const n = g.id === 'anderes' && kern(name).trim(); return n ? { ...g, titel: (o) => WORT.fremd(ohneForm(n), o) } : g;      // kein Beruf bekannt: der eigene Name ist die Ueberschrift
};
export const suche = (art, ort, name, beruf) => genau(art, name, beruf).suche.map((s) => s.replace('{ort}', ort || WORT.ort));
/** Gewerbe aus dem Firmennamen lesen: „Elektro Maier“ ist ein Elektriker. Die Reihenfolge zaehlt, Gartenbau ist kein Bau */
const WORTE = [
  ['garten', /(?<!bier|kinder|schul)garten|gärt(?!ringer)|landschaftsb|galabau|hecke|baumpfl|baumfäll|rollrasen|садовн|(?<!детский )(?<![а-яё])сад(?![а-яё])|ландшафт|газон|озеленен/i],
  ['elektro', /elektr|\bstrom|wallbox|photovolt|solar|\bpv\b|(?<!авто)электр(?!он)|проводк|фотовольт|солнечн(ые|ая|ых) (панел|батаре|энерг|станц)/i],
  ['sanitaer', /sanit|heizung|klempn|spengl|installat|haustechnik|rohr|\bshk\b|\bbad\b|\bbäder|сантех|отоплен|водопровод|котельн|(?<![а-яё])котёл|тепловы?[ей] насос/i],
  ['reinigung', /wäscherei|textilrein|прачечн/i],
  ['maler', /maler|(?<!(auto|kfz).*)lackier(?!.*(auto|kfz))|anstrich|\bfarben?\b|маляр|покраск(?!а? (авто|машин))|обои/i],
  ['kfz', /abschlepp|pannenhilfe|autohaus|autohandel|gebrauchtwagen|(kfz|unfall|auto).*(gutacht|sachverst)|(gutacht|sachverst).*(kfz|unfall|auto)|эвакуатор/i],
  ['umzug', /umzug|umzüg|transport|spedition|entrümpel|haushaltsaufl|logisti|kurier|paketdienst|переезд|перевоз|груз(?!и)|логист|вывоз|курьер|хлам|мувинг/i],
  ['beauty', /haarentf|permanent|make.?up/i],
  ['friseur', /fris(eu|ö)r|\bhaar|\bhair|barber|barbier|coiff|парикмах|барбер|прич[её]с|стрижк|волос/i],
  ['beauty', /kosmet|cosmet|beauty|nails?\b|nagel|massage|\bspa\b|wellness|wimper|\blash|\bbrow|(?<!g)laser|podolog|fu(ß|ss)pfl|\bhaut|\bskin|derma|(ä|ae)sthet|\besthet|waxing|sugaring|facial|\bpmu\b|microblad|glow|массаж|маникюр|педикюр|ногт|космет|красот|эстетик|ресниц|(?<![а-яё])бров(и|ист)|визаж|макияж|перманент|эпиляц|депиляц|шугаринг|татуаж|подолог|(?<![а-яё])спа(?![а-яё])/i],
  ['kfz', /kfz|\bauto(?!vermiet|verleih|mat|r\b|ren\b)|(?<![a-zäöüß])werkstatt|(auto|motorrad|lkw|meister|fahrzeug)werkstatt|reifen|karosser|garage|fahrzeug|\bmotor|\bdpf|partikelfilter|авто(?!р(?![а-яё])|мат)|(?<![а-яё])сто(?![а-яё])|шиномонтаж|(?<![а-яё])шин[ыа](?![а-яё])|кузов|сажев|покраск|дпф/i],
  ['essen', /restaurant|pizz|caf[eé]|imbiss|gasth|gastst|wirts|bistro|kebab|döner|bäck(?!er\b)|^bäcker\b|konditor|eisdiele|gelat|kaffee|catering|partyservice|biergarten|metzgerei|^metzger\b|fleischerei|^fleischer\b|schlachterei|wurstwaren|feinkost|lebensmittel|\bobst|gemüse|hofladen|bioladen|getränke|kiosk|trattoria|osteria|ristorante|(?<![a-zäöüß])bar\b|(eis|saft|snack|tapas|wein|cocktail|milch|sushi|burger|kaffee)bar\b|\bgrill|\bburger (bar|haus|king|laden)|sushi|ресторан|кафе|пекарн|пицц|(?<![а-яё])кухня|кондитер|хлеб|(?<![а-яё])торт|шашлы|(?<![а-яё])бар(?![а-яё])|суши|хинкал|пельмен|блин|кофе|бистро|закусоч|гриль|кейтеринг|банкет|шаурм|донер|хачапур|мясник|мясн(ая|ой)|колбас|продукт|овощ|фрукт|гастроном|русский магазин/i],
  ['reinigung', /reinig|(?<!ver)putz|clean|gebäudeserv|hausmeister|winterdienst|клининг|уборк|химчистк|мойк[аи] (окон|фасад)|чистк[аи] (ковр|мебел|диван|окон|фасад)|чистый дом|чистот/i],
  ['bau', /bau(?!er\b|ern|mann|m(?!eister|asch)|stoff|markt)|trocken|holzwerkst|möbel(bau|werkst|manufakt)|fliesen|boden(?!stein|see)|böden|parkett|schrein|tischler|zimmer(er|ei|meist)|dach(?!au\b)|renov|sanier|türen|fenster|estrich|gerüst|maurer|verputz|stuck|küche|glaserei|^glaser\b|glastechnik|glasbruch|metallb|schlosserei|stahlbau|(?<!gold)schmiede\b|schwei(ß|ss)|bagger|pflaster|asphalt|abbruch|abriss|erdarbeit|ремонт(?! (одеж|обув|авто|машин|телефон|комп|ноут|техник|часов|iphone|холодильн|стиральн|бытов|велосип))|(?<![а-яё])строй(?!н)|(?<![а-яё])строит|плитк|плиточ|отделк|гипсокартон|паркет|штукатур|потолк|сварк|сварщ|металл(?!олом)|ковк|кован|бетон|фундамент|каменщик|демонтаж|экскаватор|брусчатк|стекл|зеркал|санузел|на час(?![а-яё])/i],
];
/** Schwache Hinweise, nur wenn sonst nichts passt */
const WEICH = [['friseur', /\bsalon\b/i], ['beauty', /(?<!(?:свадебн|цветочн|мебельн|мехов|обувн|модн|дверн|кухонн|ковр)[а-яё]* )(?<![а-яё])салон(?! (связи|цвет|букет|штор|мебел|авто|опти|тату|двер|кух|одежд|обув|мех|подар|свад|плать|ковр|свет|люстр|окон|плитк|сантех|памят))/i]];
export const erkenne = (name) => { const n = kern(name); return n ? FEIN.find((f) => f.vor && f.r.test(n))?.id ?? (wortAus(name, [LEIHEN]) ? 'anderes' : undefined) ?? WORTE.find(([, r]) => r.test(n))?.[0] ?? FEIN.find((f) => f.r.test(n))?.id ?? (wortAus(name) ? 'anderes' : undefined) ?? WEICH.find(([, r]) => r.test(n))?.[0] : undefined; };
const hell = (h, k) => { const n = parseInt(h.slice(1), 16), f = (v) => Math.round(Math.min(255, Math.max(0, k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
function passend(c, t, breit, gross, schnitt) { let g = gross; do { c.font = `${schnitt} ${g}px Schild`; g -= 2; } while (c.measureText(t).width > breit && g > 12); return g + 2; }

export function schild(c, name, farbe, grund = hell(farbe, -.72), schrift = '#fff1da') {
  const x = c.getContext('2d'), W = c.width, H = c.height; x.lang = 'ru'; x.fillStyle = grund; x.fillRect(0, 0, W, H);      // lang: russische statt bulgarische Buchstabenformen
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.letterSpacing = '4px';
  const g = passend(x, name, W * .92, H * .86, 800); x.fillStyle = schrift; x.fillText(name, W / 2, H / 2 + g * .345); x.letterSpacing = '0px';
}

/** Foto des Gewerbes, wird beim ersten Mal geholt. fertig() meldet sich, wenn es da ist. Fehlt es, bleibt es bei der Skizze aus Schrift */
const DA = new Set('maler beauty friseur bau elektro kfz essen umzug sanitaer reinigung garten holz brot kaffee nadel hantel kamera fueller blumen schluessel physio stetho anderes'.split(' '));
const FOTOS = {};
function foto(id, fertig) {
  let f = FOTOS[id]; if (f?.weg) return null; if (f?.bild) return f.bild; if (f) { if (fertig) f.ruf.add(fertig); return null; }      // wer waehrend des Ladens fragt (weiter tippt), wird auch benachrichtigt
  f = FOTOS[id] = { bild: null, ruf: new Set(fertig ? [fertig] : []) }; const alle = () => { const l = [...f.ruf]; f.ruf.clear(); for (const r of l) r(); };
  blob(`seiten/foto-${id}.webp`).then((b) => createImageBitmap(b)).then((b) => { f.bild = b; alle(); }).catch(() => { f.weg = true; alle(); }); return null;
}

/** Buchstabe hinter der Schriftskizze: aus dem Firmennamen, nicht aus dem Beruf („Glaserei Sommer“ -> S) */
function marke(name, r, wort = '') { const w = kern(name).split(/[\s&+,./-]+/).filter((w) => /^\p{L}/u.test(w) && !/^(gmbh|ug|kg|ohg|gbr|ag|und|der|die|das|im|am|von|by|ооо|ип)$/i.test(w)); return (w.find((w) => !r?.test(w) && !wort.toLowerCase().includes(w.toLowerCase())) || w[0] || '')[0]?.toUpperCase() || ''; }
/** Die Website-Skizze im Schaufenster: Foto des Handwerks, links die Ueberschrift, unten drei Leistungen. Ohne passendes Foto traegt die Schrift allein */
export function seite(c, { name, ort, art, beruf }, fertig) {
  const x = c.getContext('2d'), W = c.width, H = c.height, g = genau(art, name, beruf), b = g.bild === null || !DA.has(g.bild || g.id) ? null : foto(g.bild || g.id, fertig), dunkel = g.id === 'beauty' && b, schrift = dunkel ? '#2a1d18' : '#fffaf0', unten = H * .835, [w, o] = g.titel(ort).split(WORT.trenner), knopf = dunkel ? '#2a1d18' : '#ffbf00', aufKnopf = dunkel ? '#fffaf0' : '#17171b'; x.lang = 'ru';
  x.fillStyle = hell(g.farbe, b ? -.42 : -.12); x.fillRect(0, 0, W, H); x.textBaseline = 'alphabetic'; x.textAlign = 'left';
  if (b) { const s = Math.max(W / b.width, unten / b.height); x.drawImage(b, W - b.width * s, (unten - b.height * s) / 2, b.width * s, b.height * s); }
  else { const m = marke(name, FEIN.find((f) => f.id === g.id && f.r.test(kern(name)))?.r, g.wort); x.save(); x.beginPath(); x.rect(0, 0, W, unten); x.clip(); x.font = '900 1180px Schild'; x.fillStyle = hell(g.farbe, -.30); x.textAlign = 'right'; x.fillText(m, W + 36, unten + 96); x.restore(); }
  if (b) { const v = x.createLinearGradient(0, 0, 0, 168), f = dunkel ? '246,228,208' : [1, 3, 5].map((i) => Math.round(parseInt(g.farbe.slice(i, i + 2), 16) * .34)).join(); v.addColorStop(0, `rgba(${f},.88)`); v.addColorStop(.5, `rgba(${f},.70)`); v.addColorStop(1, `rgba(${f},0)`); x.fillStyle = v; x.fillRect(0, 0, W, 168); }      // Ruhe hinter dem kleinen Menue
  x.fillStyle = schrift; passend(x, name, W * .5, 50, 800); x.fillText(name, 54, 76); x.font = '650 24px "Sofia Sans"'; x.textAlign = 'right'; x.fillText(WORT.menue, W - 54, 72); x.textAlign = 'left';
  const kopf = (y) => { x.font = '750 28px "Sofia Sans"'; const kb = x.measureText(g.knopf).width + 60; return [kb, (px) => { x.fillStyle = knopf; x.beginPath(); x.roundRect(px, y, kb, 70, 6); x.fill(); x.fillStyle = aufKnopf; x.fillText(g.knopf, px + 30, y + 45); }]; };
  if (b) {
    const gr = Math.min(passend(x, w, W * .425, 150, 850), passend(x, o, W * .425, 150, 850)); x.font = `850 ${gr}px Schild`; const y0 = H * .355; x.fillText(w, 50, y0); x.fillText(o, 50, y0 + gr * .92);
    let gt = 29; do x.font = `550 ${--gt}px "Sofia Sans"`; while (gt > 23 && brich(x, g.text(ort), W * .40).length > 3); const y1 = umbruch(x, g.text(ort), 54, y0 + gr * .92 + 56, W * .40, gt + 9); kopf(Math.min(y1 + 2, unten - 96))[1](54);
  } else {                                                                                                                // Schrift ueber die ganze Breite
    const passt = (z, g) => Math.min(...z.map((t) => passend(x, t, W - 104, g, 850))); let z = [w, o], gr = passt(z, /[а-я]/i.test(o) ? 214 : 236);
    if (gr < 150 && w.includes(' ')) { const t = w.split(' '), n = t.map((_, i) => i).slice(1).sort((a, b) => Math.abs(t.slice(0, a).join(' ').length - t.slice(a).join(' ').length) - Math.abs(t.slice(0, b).join(' ').length - t.slice(b).join(' ').length))[0], drei = [t.slice(0, n).join(' '), t.slice(n).join(' '), o], g3 = passt(drei, 156); if (g3 > gr * 1.12) { z = drei; gr = g3; } }      // langer Name: lieber drei grosse Zeilen als zwei kleine
    const y0 = 150 + gr * .74; x.font = `850 ${gr}px Schild`; z.forEach((t, i) => { x.fillStyle = i === z.length - 1 ? '#ffd766' : schrift; x.fillText(t, 50, y0 + i * gr * .9); }); x.fillStyle = schrift;
    const [kb, malen] = kopf(unten - 118); x.font = '550 28px "Sofia Sans"'; umbruch(x, g.text(ort), 54, unten - 116 + 28, Math.min(W * .56, W - kb - 160), 37); x.font = '750 28px "Sofia Sans"'; malen(W - 54 - kb);
  }
  x.fillStyle = '#fffaf0'; x.fillRect(0, unten, W, H - unten); x.fillStyle = '#17171b'; const dr = (W - 60) / 3, pg = Math.min(...g.punkte.map((p) => passend(x, p, dr - 56, 52, 850))); x.font = `850 ${pg}px Schild`; g.punkte.forEach((p, i) => { const px = 54 + i * dr; if (i) x.fillRect(px - 32, unten + 34, 3, H - unten - 68); x.fillText(p, px, unten + (H - unten) / 2 + 17); });
}
function brich(x, t, b) { const z = ['']; for (const w of t.split(' ')) { const r = z.at(-1); if (r && x.measureText(r + w).width > b) z.push(w + ' '); else z[z.length - 1] = r + w + ' '; } return z; }
function umbruch(x, t, l, o, b, z) { const r = brich(x, t, b); r.forEach((s, i) => x.fillText(s, l, o + i * z)); return o + (r.length - 1) * z + z * .8; }
