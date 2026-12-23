// Gegevens van het spel: fases, vrienden, power-ups, appjes, scenes en nieuwsregels.
export interface Phase{name:string;sub:string;need:number}
export interface Crew{id:string;i:string;p:number;n:string;d:string;c:number;r:number;sleeps?:number}
export interface Up{id:string;i:string;p:number;n:string;d:string;c:number;click?:number;pct?:number;g?:string;x?:number;all?:number;app?:number;keep?:number;fast?:number}
export interface Now{id:string;i:string;n:string;d:string;c:number}
export interface Dest{id:string;n:string;b:string}
export type Msg={k:'mc';n:string;t:string;o:string[]}|{k:'act';a:number;n:string;t:string};
export interface Theme{sky:[string,string];gr:string;hill:string;props:[number,number,string,number][];sun:string}

export const PHASES:Phase[]=[
 {name:'Plek kiezen',sub:'"We moeten echt weer eens met z\'n allen weg." Zes duimpjes, veertien bestemmingen.',need:1100},
 {name:'Datumprikken',sub:'Er is een plek. Nu nog een week waarin alle zes kunnen.',need:9000},
 {name:'Boeken',sub:'Airbnb en vlucht. Iemand moet voorschieten.',need:80000},
 {name:'Het vliegveld',sub:'Gate G14. Iedereen is er. Het vliegtuig nog niet.',need:250000},
 {name:'De vakantie',sub:'Eindelijk! Met zwembad.',need:700000},
 {name:'De laatste dag',sub:'Inpakken, schoonmaken, sleutel inleveren.',need:3800000}];
/* vrienden leveren vanzelf motivatie op */
export const CREW:Crew[]=[
 {id:'lil',i:'🛂',p:1,n:'Lilianne regelt iets',d:'Heeft er zó veel zin in. Voorzichtig behandelen.',c:15,r:.3},
 {id:'tja',i:'🧳',p:1,n:'Tjallerino komt mee',d:'Weet niet waarheen, maar zit al in de auto. Goed voor de sfeer.',c:110,r:2},
 {id:'ros',i:'💼',p:1,n:'Rosanus plant het uit',d:'Strak stappenplan. Na 20:00 slaapt ze.',c:900,r:15,sleeps:1},
 {id:'par',i:'🗳️',p:1,n:'Parne lobbyt in de app',d:'Belooft niets en krijgt toch iedereen mee.',c:7000,r:60},
 {id:'fak',i:'⚖️',p:1,n:'Fakaka voert het woord',d:'Onderhandelt de borg weg. Eist wel een zacht matras.',c:55000,r:340},
 {id:'hid',i:'🔬',p:1,n:'Hidster optimaliseert',d:'Heeft de inpakvolgorde bewezen. Er is een grafiek bij.',c:400000,r:2000}];
export const UPS:Up[]=[
 {id:'pen',i:'🖊️',p:1,n:'Vierkleurenpen',d:'Klikken 3× zo sterk.',c:60,click:3},
 {id:'klem',i:'📋',p:2,n:'Klembord met koordje',d:'Klikken 4× zo sterk.',c:1200,click:4},
 {id:'mega',i:'📢',p:3,n:'Klikken met gevoel',d:'Elke klik levert ook 4% van je motivatie per seconde.',c:9000,pct:.04},
 {id:'turbo',i:'🚀',p:5,n:'Parne gaat erachteraan',d:'Elke klik levert nog 8% van je motivatie per seconde.',c:90000,pct:.08},
 {id:'koord',i:'🧷',p:1,n:'Paspoort aan een koordje',d:'Lilianne 3× zo snel.',c:200,g:'lil',x:3},
 {id:'kussen',i:'😴',p:2,n:'Nekkussen voor onderweg',d:'Tjallerino 3× zo snel. Hij slaapt tot aankomst.',c:1600,g:'tja',x:3},
 {id:'belt',i:'🥋',p:3,n:'Green belt in actie',d:'Rosanus 2× zo snel.',c:12000,g:'ros',x:2},
 {id:'scherm',i:'📺',p:5,n:'Tweede scherm voor Parne',d:'Conferentie links, groepsapp rechts. Parne 2× zo snel.',c:80000,g:'par',x:2},
 {id:'matras',i:'🛏️',p:6,n:'Topmatras voor Fakaka',d:'Fakaka 2× zo snel.',c:600000,g:'fak',x:2},
 {id:'plank',i:'🧀',p:2,n:'Borrelplank van Parne',d:'Alle vrienden 1,5× zo snel.',c:2500,all:1.5},
 {id:'draai',i:'📘',n:'Draaiboek van vorig jaar',p:5,d:'Lag bij Lilianne, onder het paspoort. Alle vrienden 2×.',c:150000,all:2},
 {id:'pin',i:'📌',p:1,n:'Vastgepind bericht',d:'Elke golf uit de app 1,5× zo hoog.',c:300,app:1.5},
 {id:'waard',i:'💛',p:2,n:'Lilianne waardeert alles',d:'Een fout antwoord breekt je reeks niet meer.',c:2000,keep:1},
 {id:'auto',i:'👍',p:3,n:'Duimpjesbot',d:'Appjes komen 2× zo snel binnen.',c:20000,fast:1}];
/* eenmalige hulp, telkens opnieuw te koop */
export const NOW:Now[]=[
 {id:'google',i:'🔎',n:'Hidster googelt stiekem',d:'Licht het goede antwoord op in dit appje.',c:40},
 {id:'fix',i:'🚀',n:'Parne lost het op',d:'Beantwoordt dit appje meteen goed.',c:120},
 {id:'lean',i:'🥋',n:'Rosanus schrapt een optie',d:'Haalt één fout antwoord weg. Slaapt na 20:00.',c:70},
 {id:'koffie',i:'☕',n:'Dubbele espresso',d:'30 seconden lang alles 3× zo snel.',c:500}];
export const NAMES:string[]=['Lilianne','Parne','Fakaka','Rosanus','Tjallerino','Hidster'];
export const DESTS:Dest[]=[
 {id:'kreta',n:'Villa op Kreta met zwembad 🏊',b:'alle vrienden +30%'},
 {id:'zip',n:'Glamping met zipline en zwembad 🏊',b:'elke golf uit de app +50%'},
 {id:'kaart',n:'Huisje met kaarttafel en zwembad 🏊',b:'klikken 2× zo sterk'}];
export const DEST_FX:Record<string,Record<string,number>>={kreta:{all:1.3},zip:{app:1.5},kaart:{click:2}};
export const mc=(n:string,t:string,...o:string[]):Msg=>({k:'mc',n,t,o});
export const act=(a:number,n:string,t:string):Msg=>({k:'act',a,n,t});
/* a: 0 = antwoorden (VRAAG), 1 = duimpje (INFO), 2 = bellen (GEDOE) */
export const MSGS:Msg[][]=[[mc("Lilianne","Kijk deze!! Huisje nummer 10. Echt de laatste. Denk ik.","Prachtig! Zwembad erbij?","Nee.","Stuur er nog tien."),
 mc("Parne","Willen we toch niet naar Griekenland?","Alleen als jij een overtuigende presentatie kan verzorgen","We stemmen opnieuw over alles","Griekenland bestaat niet"),
 mc("Fakaka","Kunnen we iets met een zipline? En zachte bedden?","Adrenaline overdag, traagschuim 's nachts","We gaan wildkamperen","Alleen een harde mat"),
 mc("Rosanus","Is er daar ergens ruimte om te dansen? Ik heb een choreo.","Op het terras. Je krijgt een eigen podium","Nee, we blijven binnen","Alleen na 20:00"),
 act(1,"Lilianne","IK HEB ER ZO VEEL ZIN IN!!"),
 act(0,"Hidster","Ik heb alle bestemmingen gescoord op 23 variabelen. Wil je de top drie?"),
 act(2,"Tjallerino","Ik zeg misschien toe. Onder voorbehoud van misschien."),
 act(0,"Fakaka","Even serieus: weet je zeker dat er geen buren zijn? En is het zwembad niet wat klein?"),
 mc("Fakaka","Geen wandelvakantie. En niet kamperen. Dat is mijn enige eis.","Geen wandelen, geen tent. Alleen zwembad","Wandelen is gezond","Kamperen op de mat dan?")],
[mc("Tjallerino","Eh, kleine kans dat ik toch niet kan dit jaar.","Kleine kans dat je wél kunt is ook goed. Welke dag wringt?","Prima, dan zonder jou","Dan verzetten we alles"),
 mc("Lilianne","Grappig. Heel grappig. Er haakt niemand af. TOCH?","Niemand haakt af. Beloofd. 🙂","Nou, eigenlijk...","Dreig je nou?"),
 act(1,"Rosanus","Mijn advies: vroeg boeken. En vroeg slapen. Dat laatste geldt altijd."),
 mc("Parne","Ik kan altijd! Maar alleen als de Kamer in reces is. En er internet is, voor de NOS-livestream.","Reces gaat voor. Wifi regelen we erbij","Kan het ook in oktober?","Dan gaan we toch naar Griekenland, zonder wifi"),
 act(1,"Lilianne","Weet niet of ik het al zei maar ik heb er zin in."),
 act(1,"Tjallerino","Wat een goed plan! Ik ben er helemaal klaar voor.")],
[mc("Hidster","Zullen we videobellen om te boeken?","Ja, zet maar een link neer","Ik boek liever alleen","Tjallerino zit dan weer dubbel"),
 mc("Parne","Wat is het eindbesluit? Dan boek ik het meteen.","Het huisje met zwembad. Boeken!","We wachten nog op de Excel","Toch maar Griekenland?"),
 mc("Fakaka","Ik las “rustiek”. Dat is advertentietaal voor schimmel, een bed als een plank en een spin met huurcontract.","Met zwembad én recente schoonmaakfoto's. Gecheckt","Rustiek is gezellig vies","Neem je eigen bed mee"),
 mc("Lilianne","Niet schrikken: ik denk dat ik mijn naam verkeerd op het ticket heb gezet.","Kijk nog eens goed. Het staat vast gewoon goed","Dan blijf je thuis","Weer?!"),
 mc("Tjallerino","Allemaal bedankt voor het uitzoeken! Ik kom gewoon mee.","Graag gedaan. Jij hoeft alleen in te stappen","Je hebt zelf niks gedaan","Dan betaal jij de borg"),
 mc("Rosanus","Sinds de douanemedewerker mijn string omhoog hield, doe ik geen ondergoed meer in mijn handbagage.","Sorry. Dat doen we nooit meer","Wij nemen een reservestring voor je mee","Dan vlieg je zonder"),
 act(1,"Tjallerino","Doe mij een stoel bij het raam. Waar vliegen we eigenlijk heen?"),
 act(2,"Lilianne","De betaallink doet het niet. Of ik doe iets fout. Waarschijnlijk ik."),
 mc("Hidster","Wie huurt de auto? Parne heeft geen rijbewijs. Ik heb voor de zekerheid de alles-in verzekering afgesloten.","Dan rijd jij. Zonder zorgen","Parne mag de route voorlezen","Dan lopen we")],
[mc("Lilianne","Ik sta bij de gate! Ik heb mijn paspoort!! Of... even kijken.","Even rustig ademen. Kijk in je handtas.","Dan vlieg je zonder","Is het nog nodig dan?"),
 act(0,"Hidster","Mijn berekening: 73% kans op vertraging. Wil je de formule?"),
 act(1,"Rosanus","Ik ben er. Ik ga even liggen op de bagagekar. Gate is G14."),
 act(2,"Parne","Ik zit in de lounge en kijk naar de partijconferentie."),
 mc("Fakaka","Zullen we bij de balie onderhandelen over onze stoelen?","Ja, jij praat, wij kijken","Nee, we zitten waar ze ons zetten","Ik wil per se bij het raam"),
 mc("Tjallerino","Ik begon net in het Japans tegen de balie te praten. Ik weet niet waarom.","Ga maar door, misschien krijgen we een upgrade","Niet doen","Vlieg je dan naar Tokio?"),
 act(1,"Hidster","Ik zit bij hoofdstuk 7 van mijn boek. De vertraging is dus uit te zitten."),
 act(1,"Fakaka","De steward vond mij ook leuk. Hij drinkt zelf niet, maar we krijgen allemaal een gratis snack."),
 mc("Rosanus","Jullie zijn toch niet weer zonder mij vertrokken? Ik zat nog in het café.","Nee joh, we staan bij de deur te wachten","Welk café?","We hebben je gemist, maar het vliegtuig niet"),
 act(2,"Parne","Mijn scharrel antwoordt al vier dagen niet. Ik heb voor de zekerheid een persbericht opgesteld.")],
[mc("Lilianne","Deze macaron komt van een tankstation en is de BESTE VAN DE WERELD.","Ongelooflijk. Mag ik een hapje?","Het is een tankstationmacaron","Heb je je paspoort nog?"),
 mc("Fakaka","Morgen bungeejumpen! Iedereen mee?","Ik ben erbij, haal de touwen maar","Eerst even de verzekering lezen","Niemand. We drinken allemaal aperol"),
 act(1,"Lilianne","Kijk die steen! Wat een geweldige steen!"),
 act(1,"Rosanus","Zullen we een film kijken? Dan slaap ik lekker."),
 act(0,"Hidster","De klaverjasstand staat in een grafiek. Wil je hem zien?"),
 act(2,"Fakaka","Er zit zand in mijn bed. ZAND."),
 act(1,"Lilianne","Ik ben chef boodschappen en dit is de mooiste supermarkt waar ik ooit ben geweest."),
 act(1,"Hidster","De Eiffeltoren is in de zomer hoger. Dat weet ik gewoon. (googelt even)"),
 act(0,"Lilianne","Ik heb snackjes gemaakt voor bij het zwembad!! Hier, dat is lekker voor je."),
 mc("Parne","Mijn zwembroek is er bij het springen afgevallen. Sorry, iedereen.","We hebben niks gezien. Echt niet","We hebben alles gezien","Dit gaat de groepsfoto in"),
 act(1,"Parne","Er brandde een vuurtje buiten het huis. Iedereen was bang. Ik heb hem geblust."),
 act(0,"Tjallerino","Kan iemand mij insmeren? En mijn hand kriebelen?"),
 act(1,"Hidster","Ik ben met stoel en al omgevallen. Ik ben oké. De stoel overweegt een rechtszaak.")],
[mc("Lilianne","Niet schrikken maar ik ben de huissleutel kwijt.","Rustig ademen, we zoeken samen","LILIANNE!!","Dan blijven we hier wonen (huil)"),
 mc("Tjallerino","Brengt iemand mij onderweg naar het vliegveld? Ik heb daarna nog een andere vakantie.","Instappen maar, de achterbank is voor jou 👑","Loop maar achter de taxi aan","Welke andere vakantie?"),
 mc("Rosanus","Vertrek is 21:00. Dat is na mijn bedtijd.","Nekkussen en oogmasker liggen klaar","Blijf wakker, slappeling","We vertrekken zonder jou"),
 mc("Lilianne","Zelfs de vertrekhal is zo gezellig. Volgend jaar weer??","JA. Excel is al open","Eerst even bijkomen voor vijf jaar","Nee"),
 act(2,"Parne","De taxi is geannuleerd. Geen zorgen, ik ben al aan het bellen."),
 act(0,"Hidster","De eindafrekening is klaar, 14 pagina's. Zal ik hem voorlezen?"),
 act(1,"Fakaka","De buren zwaaien. Ze vonden ons blijkbaar toch leuk."),
 act(1,"Hidster","Ik heb de hele keuken gedaan. Iedereen mag ontspannen. Ik heb een checklist.")]];
export const ACTS:{l:string;h:string}[]=[{l:'💬 Antwoorden',h:'bij een VRAAG'},{l:'👍 Duimpje',h:'bij INFO'},{l:'📞 Bellen',h:'bij GEDOE'}];
export const TAGS:string[]=['VRAAG','INFO','GEDOE'];

export const THEMES:Theme[]=[
 {sky:['#cfe3f2','#eaf3fa'],gr:'#9bbf8a',hill:'#b4d3a4',props:[[60,78,'🗺️',44],[540,86,'🪧',40],[300,30,'☁️',30]],sun:'🌤️'},
 {sky:['#f3e3b8','#fbf1d6'],gr:'#b9c98a',hill:'#cbd8a0',props:[[70,80,'📅',46],[530,86,'✏️',34],[300,30,'☁️',30]],sun:'☀️'},
 {sky:['#cddff2','#e9f1fa'],gr:'#9cc08f',hill:'#b7d5a8',props:[[70,80,'🏠',46],[530,30,'✈️',40],[300,30,'💳',30]],sun:'☀️'},
 {sky:['#b9c7dc','#e3e9f2'],gr:'#8f959e',hill:'#a9b1bd',props:[[70,82,'🛫',46],[530,82,'🛄',44],[300,30,'🕙',30]],sun:'☁️'},
 {sky:['#7fd0f0','#d6f1fb'],gr:'#e8d49a',hill:'#a8dcc0',props:[[70,82,'🌴',46],[530,82,'🌴',46],[300,28,'🏖️',30]],sun:'🌞'},
 {sky:['#f0b98a','#fbe2c2'],gr:'#c7a77e',hill:'#d9b98c',props:[[70,82,'🧳',44],[530,82,'🔑',40],[300,30,'🌇',30]],sun:'🌅'}];
export const TICK:string[][]=[['Lilianne heeft er heel veel zin in. Zegt ze.','Hidster heeft een grafiek gemaakt van de grafieken.','Rosanus sliep al om 20:01.','Parne heeft de borrelplank alvast ingepakt.','Fakaka stelt bungeejumpen voor. Rosanus heeft hoogtevrees.','Het zwembad is niet onderhandelbaar.','Fakaka heeft alweer een praatje gemaakt met een vreemde.','Hidster ruimt alles op. Dat doet hij altijd.','Lilianne maakt snackjes. Iedereen is blij.','Tjallerino is enthousiast over het plan. Welk plan?'],
 ['Excel met alle opties: 11 van de 14 reacties binnen.','Parne vraagt of we toch niet naar Griekenland willen.','Lilianne stuurt huisje nummer 10. De laatste. Denk ik.'],
 ['Parne kan alleen tijdens het zomerreces.','Datumprikken: 4 van de 6 hebben gestemd. Lilianne stemde twee keer.'],
 ['Hidster is de enige met een creditcard. Hij weet het.','Lilianne weet vrij zeker waar haar paspoort ligt.','Airbnb zonder zwembad? Paniek in de groepsapp.'],
 ['Gate G14: nog geen vliegtuig. Wel veel koffie.','Rosanus ligt op de bagagekar. Het is nog maar 15:00.','Hidster: de kans op vertraging is nu 91%.'],
 ['Mini-onderdeel van de dag: de sportactiviteit. Parne wil niet verliezen.','Fakaka vraagt of de buren ons ook zo leuk vinden.','Rosanus gaat vroeg slapen. Haar dag was lang.'],
 ['Sleutel inleveren: wie heeft hem?','Het beste macaron ter wereld lag bij het tankstation.','Lilianne appt: volgend jaar weer??']];
