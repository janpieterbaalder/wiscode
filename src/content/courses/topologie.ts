import type { Course, Lesson } from '../../types';

// Topologie: meetkunde waarin je mag rekken en buigen, maar niet knippen of plakken.

const rekken: Lesson = {
  id: 'to-rekken',
  title: 'Rekken zonder scheuren',
  summary: 'Wanneer zijn twee vormen hetzelfde? Letters, kopjes en donuts.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Meetkunde van rubber',
      body: `In de gewone meetkunde draait alles om afstanden en hoeken. Een vierkant is geen cirkel, want het heeft hoeken.

In de **topologie** zijn afstanden en hoeken niet belangrijk. Denk je elke vorm gemaakt van rubber of klei. Je mag hem uitrekken, buigen en indeuken zoveel je wilt. Alleen twee dingen mogen niet: **knippen** en **plakken**.`,
    },
    {
      kind: 'learn',
      title: 'Een cirkel wordt een vierkant',
      body: `Hieronder ligt een rubberen schijf met een raster erop. Rek hem uit tot een vierkant, een ster of een vlek.

Alle lijnen worden krom en de afstanden kloppen niet meer. Maar de twee rode stippen die naast elkaar lagen, liggen nog steeds naast elkaar. Voor een topoloog zijn een cirkel en een vierkant dus **dezelfde** vorm.`,
      widget: { type: 'vervorm', props: {} },
    },
    {
      kind: 'choice',
      question: 'Welke van deze vervormingen mag in de topologie?',
      options: [
        { text: 'Een cirkel uitrekken tot een driehoek', correct: true, why: 'Alleen rekken en buigen: dat mag altijd.' },
        { text: 'Een ring doorknippen en er een recht stuk draad van maken', why: 'Knippen mag niet. Een ring en een stuk draad zijn verschillende vormen.' },
        { text: 'De twee uiteinden van een stuk draad aan elkaar plakken', why: 'Plakken mag niet. Daarmee maak je van een stuk draad een ring.' },
      ],
      explain: 'Twee vormen zijn topologisch hetzelfde als je de ene in de andere kunt vervormen zonder knippen of plakken. Het officiële woord is **homeomorf**.',
    },
    {
      kind: 'learn',
      title: 'Letters van draad',
      body: `Denk je elke hoofdletter gemaakt van buigzaam draad. Een **C** kun je rechtbuigen tot een **I**. Maar een **O** kun je niet tot een **I** maken: daarvoor moet je de ring doorknippen.

Tik op een letter en kijk welke letters dezelfde vorm hebben. Het hangt een beetje af van het lettertype: hier hebben de schuine streepjes van de **K** één gezamenlijk punt.`,
      widget: { type: 'letters', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoeveel letters hebben in de figuur dezelfde vorm als de **L**, de L zelf meegeteld?',
      mode: 'number',
      answer: 12,
      explain: 'C, G, I, J, L, M, N, S, U, V, W en Z: twaalf letters. Het zijn allemaal stukken draad zonder gat en zonder splitsing, met twee uiteinden.',
    },
    {
      kind: 'choice',
      question: 'Waarom hebben **E** en **T** dezelfde vorm?',
      options: [
        { text: 'Allebei zijn het drie armen die uit één punt komen', correct: true, why: 'Bij de E komen de bovenste en onderste arm uit een hoek van de staande streep. Een hoek telt niet: die kun je rechtbuigen. Alleen de middelste arm maakt een splitsing.' },
        { text: 'Allebei hebben ze een liggende streep bovenaan', why: 'Waar een streep zit, maakt niets uit: je mag alles verbuigen.' },
        { text: 'Dat klopt niet: de E heeft meer strepen', why: 'Tel niet de strepen, maar de uiteinden en splitsingen. Die zijn bij allebei gelijk.' },
      ],
      explain: 'Een topoloog kijkt alleen naar wat niet verandert bij buigen: gaten, uiteinden en splitsingspunten.',
    },
    {
      kind: 'choice',
      multi: true,
      question: 'Welke eigenschappen blijven gelijk als je een vorm uitrekt? Kies alle juiste.',
      options: [
        { text: 'Het aantal gaten', correct: true, why: 'Een gat maken of dichten kan alleen door te knippen of te plakken.' },
        { text: 'Het aantal uiteinden', correct: true, why: 'Een uiteinde kun je niet laten verdwijnen zonder iets vast te plakken.' },
        { text: 'De lengte', why: 'Uitrekken verandert de lengte juist.' },
        { text: 'De grootte van de hoeken', why: 'Een hoek kun je rechtbuigen.' },
      ],
      explain: 'Eigenschappen die bij vervormen niet veranderen, heten **topologische invarianten**. Met zo\'n invariant kun je bewijzen dat twee vormen verschillend zijn.',
    },
    {
      kind: 'learn',
      title: 'Een koffiekop is een donut',
      body: `Het werkt ook voor vormen in de ruimte. Neem een koffiekop van klei. Duw het kopje langzaam in tot het een dikke schijf is. Wat overblijft is het oor: een ring. Rek die wat bij, en je hebt een donut.

Beide hebben precies één gat waar je doorheen kunt kijken. Daarom zeggen wiskundigen voor de grap: een topoloog is iemand die het verschil niet weet tussen een koffiekop en een donut.`,
    },
    {
      kind: 'choice',
      question: 'Welk voorwerp heeft dezelfde vorm als een donut?',
      options: [
        { text: 'Een ring om je vinger', correct: true, why: 'Eén gat, net als een donut.' },
        { text: 'Een knikker', why: 'Een knikker heeft geen gat. Hij is hetzelfde als een blokje klei.' },
        { text: 'Een krakeling met drie gaten', why: 'Drie gaten is niet hetzelfde als één: daarvoor moet je plakken.' },
      ],
      explain: 'Voor massieve voorwerpen tel je de gaten waar je doorheen kunt steken. Een bord, een lepel en een knikker hebben er nul, een ring en een kop met oor één.',
    },
    {
      kind: 'input',
      question: 'Een schaar heeft twee ogen voor je vingers. Hoeveel gaten heeft een schaar voor een topoloog?',
      mode: 'number',
      answer: 2,
      explain: 'De twee helften zitten vast aan elkaar met het scharnier, dus het is één voorwerp met twee gaten. Het heeft dezelfde vorm als een bril met twee glazen eruit.',
    },
    {
      kind: 'learn',
      title: 'Kaarten die alleen buren kloppen',
      body: `Topologie zie je elke dag op een metrokaart. Op de metrokaart van Londen van Harry Beck, die in $1933$ verscheen, zijn alle lijnen recht en liggen de stations op gelijke afstanden. De echte afstanden kloppen niet, en de bochten ook niet.

Wat wel klopt: welke stations naast elkaar liggen, en waar je kunt overstappen. Meer heb je niet nodig om je weg te vinden.`,
    },
    {
      kind: 'choice',
      question: 'Wat kun je betrouwbaar van een metrokaart aflezen?',
      options: [
        { text: 'Hoeveel stations je moet rijden en waar je overstapt', correct: true, why: 'Volgorde en verbindingen zijn precies de topologische informatie, en die is bewaard.' },
        { text: 'Hoe ver twee stations uit elkaar liggen', why: 'Afstanden zijn juist weggelaten.' },
        { text: 'In welke richting je kijkt als je bovenkomt', why: 'Ook richtingen kloppen niet op zo\'n kaart.' },
      ],
      explain: 'Weglaten wat er niet toe doet, is de kracht van topologie: zo blijft over wat echt belangrijk is.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- In de topologie mag je rekken en buigen, maar niet **knippen** of **plakken**.
- Twee vormen zijn hetzelfde (**homeomorf**) als je de ene in de andere kunt vervormen.
- Het aantal gaten, uiteinden en splitsingen verandert niet bij vervormen. Zo zie je dat een O geen I is, en een koffiekop wel een donut.`,
    },
  ],
};

const euler: Lesson = {
  id: 'to-euler',
  title: 'De formule van Euler',
  summary: 'Hoekpunten − ribben + vlakken = 2, bij elk veelvlak zonder gaten.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Hoekpunten, ribben, vlakken',
      body: `Een **veelvlak** is een ruimtelijke vorm met platte vlakken, zoals een dobbelsteen of een piramide. Er zijn drie dingen om te tellen:

- **hoekpunten** (H): de punten;
- **ribben** (R): de randen tussen twee vlakken;
- **vlakken** (V): de platte zijden.

Een kubus heeft $8$ hoekpunten en $6$ vlakken.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel ribben heeft een kubus?',
      mode: 'number',
      answer: 12,
      explain: 'Vier bovenaan, vier onderaan en vier staand: $12$.',
    },
    {
      kind: 'input',
      question: 'Reken uit voor de kubus: $H - R + V$.',
      mode: 'number',
      answer: 2,
      explain: '$8 - 12 + 6 = 2$.',
    },
    {
      kind: 'learn',
      title: 'Altijd twee',
      body: `Probeer het hieronder bij andere veelvlakken. De getallen zijn heel verschillend, maar $H - R + V$ komt steeds op hetzelfde uit.

Leonhard Euler ontdekte dit rond $1750$. Het geldt voor **elk** veelvlak zonder gat erdoorheen, hoe scheef of onregelmatig ook.`,
      widget: { type: 'eulerformule', props: { mode0: 'veelvlak' } },
    },
    {
      kind: 'input',
      question: 'Een twaalfvlak heeft $12$ vijfhoeken als vlakken. Elke ribbe hoort bij twee vlakken. Hoeveel ribben heeft het?',
      mode: 'number',
      answer: 30,
      explain: '$12$ vijfhoeken hebben samen $12 \\cdot 5 = 60$ randen. Elke ribbe is van twee vlakken, dus $\\frac{60}{2} = 30$ ribben.',
    },
    {
      kind: 'input',
      question: 'Het twaalfvlak heeft $30$ ribben en $12$ vlakken. Hoeveel hoekpunten heeft het volgens de formule $H - R + V = 2$?',
      mode: 'number',
      answer: 20,
      explain: '$H - 30 + 12 = 2$, dus $H = 20$. Je kunt het in de figuur natellen.',
    },
    {
      kind: 'learn',
      title: 'Een voetbal',
      body: `Een klassieke voetbal is gemaakt van $12$ vijfhoeken en $20$ zeshoeken. In elk hoekpunt komen drie lapjes samen.

Met tellen alleen kun je nu uitrekenen hoeveel naden en hoekpunten de bal heeft.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel ribben (naden) heeft de voetbal? Elke naad hoort bij twee lapjes.',
      mode: 'number',
      answer: 90,
      explain: 'Alle randen samen: $12 \\cdot 5 + 20 \\cdot 6 = 60 + 120 = 180$. Gedeeld door twee: $90$ naden.',
    },
    {
      kind: 'input',
      question: 'En hoeveel hoekpunten? In elk hoekpunt komen drie lapjes samen.',
      mode: 'number',
      answer: 60,
      explain: 'Alle hoeken samen zijn weer $180$, en elk hoekpunt telt drie keer: $\\frac{180}{3} = 60$. Controle: $60 - 90 + 32 = 2$.',
    },
    {
      kind: 'learn',
      title: 'Waarom het werkt',
      body: `Haal één vlak van een veelvlak weg en rek de rest plat op tafel, als een stuk rubber. Je krijgt een tekening met punten, lijnen en gebieden. Het weggehaalde vlak wordt het gebied **buiten** de tekening.

Bouw zo'n tekening op vanaf één punt. Er zijn maar twee soorten stappen. Kijk wat er met $H - R + V$ gebeurt.`,
      widget: { type: 'eulerformule', props: { mode0: 'tekening' } },
    },
    {
      kind: 'choice',
      question: 'Waarom verandert $H - R + V$ niet als je een lijn trekt tussen twee punten die er al zijn?',
      options: [
        { text: 'De lijn snijdt een gebied in tweeën: R en V worden allebei $1$ groter', correct: true, why: 'Er komt $1$ af door de ribbe en $1$ bij door het vlak. Samen verandert er niets.' },
        { text: 'Omdat het aantal punten gelijk blijft', why: 'Dat klopt, maar R verandert wel. Er moet dus ook iets anders veranderen.' },
        { text: 'Dat verandert wel: het wordt $1$ kleiner', why: 'Kijk in de figuur: er komt ook een gebied bij.' },
      ],
      explain: 'En bij een nieuw punt met een lijn worden H en R allebei $1$ groter. Je begint bij $1 - 0 + 1 = 2$, en geen stap verandert dat. Dat is het hele bewijs.',
    },
    {
      kind: 'learn',
      title: 'Met een gat',
      body: `De formule geldt alleen zonder gaten. Kies in de figuur de **lijst**: een vierkante fotolijst, met een gat in het midden.`,
      widget: { type: 'eulerformule', props: { mode0: 'veelvlak' } },
    },
    {
      kind: 'input',
      question: 'De lijst heeft $16$ hoekpunten, $32$ ribben en $16$ vlakken. Wat is $H - R + V$?',
      mode: 'number',
      answer: 0,
      explain: '$16 - 32 + 16 = 0$. Door het gat komt er iets anders uit dan $2$.',
    },
    {
      kind: 'learn',
      title: 'Een getal voor de vorm',
      body: `$H - R + V$ hangt dus niet af van de precieze vorm, maar alleen van het aantal gaten. Het heet het **Euler-getal** $\\chi$ (de Griekse letter chi).

- zonder gat (een bol): $\\chi = 2$;
- met één gat (een donut): $\\chi = 0$;
- elk gat erbij: $2$ minder.

Met $g$ gaten is $\\chi = 2 - 2g$.`,
    },
    {
      kind: 'input',
      question: 'Wat is het Euler-getal van het oppervlak van een krakeling met drie gaten?',
      mode: 'number',
      answer: -4,
      explain: '$\\chi = 2 - 2 \\cdot 3 = -4$.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Bij elk veelvlak zonder gat geldt $H - R + V = 2$.
- Bewijs: maak er een platte tekening van. Een nieuw punt met een lijn, of een lijn die een gebied splitst, verandert $H - R + V$ niet.
- Met $g$ gaten is het Euler-getal $\\chi = 2 - 2g$. Een topologische invariant die je gewoon kunt tellen.`,
    },
  ],
};

const mobius: Lesson = {
  id: 'to-mobius',
  title: 'De Möbiusband',
  summary: 'Een strook met maar één kant, en wat er gebeurt als je hem doorknipt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een strook papier',
      body: `Neem een lange strook papier en plak de uiteinden aan elkaar. Je krijgt een ring met een binnenkant en een buitenkant, en twee randen: boven en onder.

Doe het nog een keer, maar draai één uiteinde een halve slag om voordat je plakt. Dit is de **Möbiusband**. August Möbius en Johann Listing ontdekten hem allebei in $1858$, los van elkaar.`,
    },
    {
      kind: 'learn',
      title: 'Verf één kant',
      body: `Begin ergens met verven en ga in de lengte rond, zonder ooit over de rand te gaan. Probeer het eerst bij de gewone ring, dan bij de Möbiusband.`,
      widget: { type: 'band', props: { twist0: 0 } },
    },
    {
      kind: 'choice',
      question: 'Hoeveel kanten heeft een Möbiusband?',
      options: [
        { text: 'Eén', correct: true, why: 'Na één rondje ben je aan de "andere" kant, en na twee rondjes is alles geverfd. Er is geen andere kant.' },
        { text: 'Twee, net als elk stuk papier', why: 'Een los stuk papier wel. Door de halve slag lopen de twee kanten in elkaar over.' },
        { text: 'Geen', why: 'Je kunt hem wel verven, dus er is een kant: precies één.' },
      ],
      explain: 'De halve slag verbindt de voorkant met de achterkant. Dat is het hele geheim.',
    },
    {
      kind: 'input',
      question: 'Volg met je vinger de rand van een Möbiusband, tot je terug bent bij het begin. Hoeveel losse randen heeft hij?',
      mode: 'number',
      answer: 1,
      explain: 'Bovenrand en onderrand lopen in elkaar over: na twee rondjes ben je terug. Een gewone ring heeft er twee.',
    },
    {
      kind: 'learn',
      title: 'Links wordt rechts',
      body: `Stel je een plat poppetje voor dat in het papier leeft, met een rode stip aan zijn linkerkant. Het wandelt één keer rond de Möbiusband. Als het terugkomt, zit de stip aan zijn rechterkant: het poppetje is **gespiegeld**.

Een oppervlak waarop dat kan, heet **niet-oriënteerbaar**. Op zo'n oppervlak bestaat geen vaste afspraak over wat links en rechts is.`,
    },
    {
      kind: 'choice',
      question: 'Je schuift een platte linkerhandschoen één keer rond de Möbiusband. Wat komt er terug?',
      options: [
        { text: 'Een rechterhandschoen', correct: true, why: 'Eén rondje spiegelt alles wat in het papier ligt.' },
        { text: 'Weer een linkerhandschoen', why: 'Dat geldt voor een gewone ring. Bij de Möbiusband draait de halve slag hem om.' },
        { text: 'Een handschoen die op zijn kop staat', why: 'Ondersteboven is gewoon gedraaid. Hier gebeurt iets wat je met draaien niet kunt bereiken: spiegelen.' },
      ],
      explain: 'Twee rondjes, en hij is weer links.',
    },
    {
      kind: 'learn',
      title: 'Doorknippen',
      body: `Knip een gewone ring in de lengte precies middendoor. Je krijgt twee smallere ringen. Logisch.

Maar wat gebeurt er als je een Möbiusband middendoor knipt? Bedenk het eerst zelf, zonder te kijken.`,
    },
    {
      kind: 'choice',
      question: 'Je knipt een Möbiusband in de lengte precies middendoor. Wat krijg je?',
      options: [
        { text: 'Eén band, twee keer zo lang', correct: true, why: 'Verrassend, maar waar. De snijlijn loopt één keer rond, en de twee helften zitten via de halve slag aan elkaar vast.' },
        { text: 'Twee Möbiusbanden', why: 'Dat is de voor de hand liggende gok, maar er komt maar één stuk uit.' },
        { text: 'Twee gewone ringen', why: 'Er komt geen tweede stuk: de helften lopen in elkaar over.' },
      ],
      explain: 'Je kunt het in de volgende stap zien, en het is leuk om het echt met papier en een schaar te proberen.',
    },
    {
      kind: 'learn',
      title: 'Kijk maar',
      body: `Hieronder is de band doorgeknipt. Elke kleur is één stuk papier. Probeer ook een knip op een derde van de rand, en de bands met nul of twee halve slagen.`,
      widget: { type: 'band', props: { twist0: 1, cut0: 'midden' } },
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er als je een Möbiusband op een derde van de rand doorknipt?',
      options: [
        { text: 'Je krijgt twee stukken die in elkaar haken: een smalle Möbiusband en een lange band', correct: true, why: 'De snijlijn gaat twee keer rond. Het middelste deel blijft een Möbiusband, de buitenste stroken worden samen één lange band.' },
        { text: 'Je krijgt één lange band, net als bij middendoor', why: 'Nu blijft er in het midden een smalle strook over, die er los van is.' },
        { text: 'Je krijgt drie losse ringen', why: 'Je knipt maar één keer, al gaat de schaar twee rondjes. Kijk naar de kleuren in de figuur.' },
      ],
      explain: 'Kies in de figuur "Knip op een derde" om het te zien.',
    },
    {
      kind: 'learn',
      title: 'In het echt',
      body: `De Möbiusband is meer dan een goocheltruc. Een transportband of een drijfriem met een halve slag slijt aan "beide" kanten, want er is maar één kant. Zo gaat hij twee keer zo lang mee. Het bekende recyclinglogo met drie pijlen, ontworpen in $1970$, is ook een Möbiusband.`,
    },
    {
      kind: 'choice',
      question: 'Waarom gaat een transportband met een halve slag langer mee?',
      options: [
        { text: 'De hele oppervlakte slijt, in plaats van één kant', correct: true, why: 'Er is maar één kant, die twee keer zo groot is. De slijtage verdeelt zich over het dubbele oppervlak.' },
        { text: 'Een halve slag maakt het materiaal sterker', why: 'Het materiaal blijft hetzelfde. Het gaat om de vorm.' },
        { text: 'Hij draait langzamer', why: 'De snelheid hangt af van de motor, niet van de slag.' },
      ],
      explain: 'Het is dezelfde reden dat je een Möbiusband in twee rondjes helemaal kunt verven.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **Möbiusband** maak je met een halve slag. Hij heeft maar **één kant** en **één rand**.
- Wie erin rondloopt, komt **gespiegeld** terug. Zo'n oppervlak heet **niet-oriënteerbaar**.
- Middendoor knippen geeft één band die twee keer zo lang is. Op een derde knippen geeft twee stukken die in elkaar haken.`,
    },
  ],
};

const oppervlakken: Lesson = {
  id: 'to-oppervlakken',
  title: 'Oppervlakken',
  summary: 'Bol, torus en de fles van Klein: alle gesloten oppervlakken op een rij.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Van dichtbij plat',
      body: `Op een voetbalveld lijkt de aarde plat. Van dichtbij ziet het aardoppervlak er inderdaad uit als een plat vlak. Pas van ver zie je dat het een bol is.

Een **oppervlak** is precies dat: iets wat er van dichtbij overal uitziet als een stukje plat vlak. Een bol is een oppervlak, en de buitenkant van een donut ook. Die heet een **torus**. Ze zijn **gesloten**: ze hebben geen rand, zoals de Möbiusband wel.`,
    },
    {
      kind: 'learn',
      title: 'Een torus uit een vierkant',
      body: `Je kunt een torus maken van een vierkant stuk rubber. Plak eerst de linker- en rechterrand aan elkaar: een buis. Buig de buis rond en plak de twee uiteinden aan elkaar: een torus.

Je kunt ook gewoon het vierkant laten liggen en **afspreken** dat de randen aan elkaar vastzitten. Wie rechts het vierkant uitloopt, komt links weer binnen, zoals in sommige oude computerspellen.`,
      widget: { type: 'plakken', props: { surf0: 'torus' } },
    },
    {
      kind: 'choice',
      question: 'Op de torus loop je bovenaan het vierkant uit. Waar kom je terug?',
      options: [
        { text: 'Onderaan, recht onder de plek waar je eruit ging', correct: true, why: 'De boven- en onderrand zijn gewoon aan elkaar geplakt, met de pijlen dezelfde kant op.' },
        { text: 'Onderaan, maar gespiegeld', why: 'Dat gebeurt alleen als de pijlen tegen elkaar in wijzen. Bij de torus wijzen ze dezelfde kant op.' },
        { text: 'Nergens: je botst tegen de rand', why: 'Dat is een rand, zoals bij de cilinder. De torus heeft geen randen.' },
      ],
      explain: 'Een mier op een torus merkt dus nooit een rand. Net als een mier op een bol.',
    },
    {
      kind: 'learn',
      title: 'De fles van Klein',
      body: `Plak nu de boven- en onderrand andersom aan elkaar, met de pijlen tegen elkaar in. Wie bovenaan eruit loopt, komt onderaan aan de andere kant binnen, en gespiegeld.

Dat oppervlak heet de **fles van Klein**, naar Felix Klein ($1882$). Kies hem hieronder en laat het poppetje lopen. Let op de rode stip.`,
      widget: { type: 'plakken', props: { surf0: 'klein' } },
    },
    {
      kind: 'choice',
      question: 'Waarom kun je geen echte fles van Klein van glas maken?',
      options: [
        { text: 'In onze ruimte moet hij door zichzelf heen lopen', correct: true, why: 'Om de buis andersom aan zichzelf te plakken, moet hij door zijn eigen wand. In vier dimensies kan het wel zonder.' },
        { text: 'Omdat hij oneindig groot is', why: 'Hij is gewoon eindig: je maakt hem van één vierkant.' },
        { text: 'Omdat glas niet kan buigen', why: 'Met rubber lukt het ook niet. Het probleem is de ruimte, niet het materiaal.' },
      ],
      explain: 'De glazen "flessen van Klein" die je kunt kopen, hebben een gat waar de hals door de wand gaat. Dat is een benadering.',
    },
    {
      kind: 'input',
      question: 'Hoeveel kanten heeft een fles van Klein?',
      mode: 'number',
      answer: 1,
      explain: 'Je komt gespiegeld terug, net als op een Möbiusband. Er zit zelfs een Möbiusband in: neem alleen de middelste strook van het vierkant, van boven naar onder.',
    },
    {
      kind: 'learn',
      title: 'Nog een: het projectieve vlak',
      body: `Er is nog een manier: plak beide paren randen andersom. Dat heet het **projectieve vlak**. Ook dit oppervlak past niet zonder zichzelf te snijden in onze ruimte.

Probeer hieronder ook de cilinder en de Möbiusband. Die hebben wel een rand: daar kaatst het poppetje terug.`,
      widget: { type: 'plakken', props: { surf0: 'projectief' } },
    },
    {
      kind: 'learn',
      title: 'Alle oppervlakken op een rij',
      body: `Het mooie is: er zijn er niet meer. Elk gesloten oppervlak is hetzelfde als een van deze twee rijtjes:

- een bol met $g$ handvatten: bol, torus, dubbele torus, …, met Euler-getal $2 - 2g$;
- een bol met $k$ Möbiusbanden erin geplakt: projectief vlak ($k = 1$), fles van Klein ($k = 2$), …, met Euler-getal $2 - k$.

Het eerste rijtje heeft twee kanten, het tweede één. Twee getallen zeggen dus alles: het **Euler-getal**, en of er **één of twee kanten** zijn.`,
    },
    {
      kind: 'choice',
      question: 'De torus en de fles van Klein hebben allebei Euler-getal $0$. Wat is het verschil?',
      options: [
        { text: 'De torus heeft twee kanten, de fles van Klein één', correct: true, why: 'Zelfde Euler-getal, maar de ene is oriënteerbaar en de andere niet. Daarom zijn het verschillende oppervlakken.' },
        { text: 'De torus heeft een gat, de fles van Klein niet', why: 'Allebei maak je ze uit één vierkant zonder gat. Het verschil zit in hoe de randen geplakt zijn.' },
        { text: 'Er is geen verschil', why: 'Op de fles van Klein kom je gespiegeld terug, op de torus nooit. Dat verschil verdwijnt niet bij vervormen.' },
      ],
      explain: 'Eén getal is niet altijd genoeg. Hier zijn er twee nodig om de oppervlakken uit elkaar te houden.',
    },
    {
      kind: 'input',
      question: 'Wat is het Euler-getal van een bol met $5$ handvatten?',
      mode: 'number',
      answer: -8,
      explain: '$2 - 2 \\cdot 5 = -8$.',
    },
    {
      kind: 'learn',
      title: 'En in drie dimensies?',
      body: `Henri Poincaré vroeg zich in $1904$ af of je ook driedimensionale "oppervlakken" zo kunt herkennen. Zijn vermoeden: als elke lus in zo'n ruimte kan krimpen tot een punt, dan is het een driedimensionale bol.

Het bleef bijna honderd jaar onbewezen. In $2002$ en $2003$ zette Grigori Perelman een bewijs online, en het bleek te kloppen. Hij weigerde daarna zowel de Fields-medaille als een prijs van een miljoen dollar.`,
    },
    {
      kind: 'choice',
      question: 'Een mier wandelt op een gesloten oppervlak en komt een keer gespiegeld terug. Wat weet je zeker?',
      options: [
        { text: 'Het oppervlak is niet-oriënteerbaar: het heeft maar één kant', correct: true, why: 'Op een oppervlak met twee kanten kun je nooit gespiegeld terugkomen.' },
        { text: 'Het is een fles van Klein', why: 'Het kan ook een projectief vlak zijn, of een oppervlak met meer Möbiusbanden.' },
        { text: 'Het oppervlak heeft een rand', why: 'Gesloten betekent zonder rand. Spiegelen heeft met de kanten te maken, niet met de rand.' },
      ],
      explain: 'Om te weten welk oppervlak het precies is, heeft de mier ook het Euler-getal nodig.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **oppervlak** ziet er van dichtbij overal plat uit. Je kunt veel oppervlakken maken door de randen van een vierkant te plakken.
- **Torus**: beide paren gewoon geplakt. **Fles van Klein**: één paar andersom. **Projectief vlak**: beide andersom.
- Elk gesloten oppervlak wordt bepaald door twee dingen: het **Euler-getal** en of het **één of twee kanten** heeft.`,
    },
  ],
};

const knopen: Lesson = {
  id: 'to-knopen',
  title: 'Knopen',
  summary: 'Hoe bewijs je dat een knoop echt geknoopt is? Kleuren als kenmerk.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een touw met de uiteinden vast',
      body: `Een knoop in je veter kun je altijd uithalen: trek het uiteinde terug door de lus. Daarom plakken wiskundigen de twee uiteinden van het touw aan elkaar. Een **wiskundige knoop** is een gesloten lus in de ruimte.

De eenvoudigste is een gewone ring zonder knoop: de **onknoop**. De eenvoudigste echte knoop is het **klaverblad**.`,
    },
    {
      kind: 'learn',
      title: 'Knopen tekenen',
      body: `Je tekent een knoop van bovenaf. Waar het touw onder een ander stuk door gaat, laat je een gaatje in de lijn. Zo'n plek heet een **kruising**.

De stukken tussen twee gaatjes heten **bogen**. Bij het klaverblad hieronder zijn er drie kruisingen.`,
      widget: { type: 'knoop', props: { knot0: 'klaver' } },
    },
    {
      kind: 'input',
      question: 'Elke kruising onderbreekt één stuk touw. Hoeveel bogen heeft een tekening met $5$ kruisingen?',
      mode: 'number',
      answer: 5,
      explain: 'Elke kruising maakt één onderbreking, en tussen twee onderbrekingen ligt één boog. Vijf kruisingen geven dus vijf bogen.',
    },
    {
      kind: 'learn',
      title: 'Bedrieglijke tekeningen',
      body: `Twee knopen zijn hetzelfde als je de ene in de andere kunt schuiven, zonder het touw te knippen. Dat is lastig te zien. Deze tekening heeft een kruising, maar het is gewoon een ring met een draai erin: trek eraan en hij is weg.

Kurt Reidemeister bewees in $1927$ dat je met drie kleine soorten stapjes in de tekening elke vervorming kunt maken: een draai erin of eruit, een stuk touw over een ander stuk heen schuiven, en een stuk touw over een kruising heen schuiven.`,
      widget: { type: 'knoop', props: { knot0: 'lus' } },
    },
    {
      kind: 'choice',
      question: 'Je probeert een uur lang het klaverblad uit te halen, en het lukt niet. Is het dan bewezen dat het niet kan?',
      options: [
        { text: 'Nee: misschien heb je de goede manier nog niet gevonden', correct: true, why: 'Niet lukken is geen bewijs. Je hebt iets nodig wat bij elke vervorming gelijk blijft.' },
        { text: 'Ja: als het een uur niet lukt, kan het niet', why: 'Er zijn knopen die er heel ingewikkeld uitzien maar toch de onknoop zijn. Zoeken bewijst niets.' },
        { text: 'Ja: hij heeft meer kruisingen dan een ring', why: 'De gedraaide ring heeft ook een kruising, en is toch geen knoop.' },
      ],
      explain: 'Je zoekt een **invariant**: een eigenschap van de tekening die bij elk Reidemeister-stapje hetzelfde blijft.',
    },
    {
      kind: 'learn',
      title: 'Kleuren met drie kleuren',
      body: `Ralph Fox bedacht zo'n invariant. Kleur elke boog met een van drie kleuren, volgens twee regels:

1. Bij elke kruising zijn de drie bogen óf allemaal **dezelfde** kleur, óf allemaal **verschillend**.
2. Je gebruikt minstens **twee** kleuren.

Lukt dat, dan heet de tekening **driekleurbaar**. Je kunt bewijzen dat geen enkel Reidemeister-stapje dat verandert. Probeer het bij het klaverblad.`,
      widget: { type: 'knoop', props: { knot0: 'klaver' } },
    },
    {
      kind: 'choice',
      question: 'Hoe kleur je het klaverblad?',
      options: [
        { text: 'Elke boog een andere kleur', correct: true, why: 'Bij elke kruising komen dan drie verschillende kleuren samen. Beide regels kloppen.' },
        { text: 'Alle bogen dezelfde kleur', why: 'Dan klopt regel 1, maar je gebruikt maar één kleur.' },
        { text: 'Twee bogen rood, één blauw', why: 'Bij een kruising komen dan twee rood en één blauw samen: niet gelijk en niet allemaal verschillend.' },
      ],
      explain: 'Het klaverblad is dus driekleurbaar.',
    },
    {
      kind: 'choice',
      question: 'Kan de gewone ring (de onknoop) driekleurbaar zijn?',
      options: [
        { text: 'Nee: hij heeft maar één boog, dus maar één kleur', correct: true, why: 'Zonder kruisingen is het touw één stuk. Regel 2 kan dan nooit kloppen.' },
        { text: 'Ja, met drie kleuren naast elkaar', why: 'Een boog heeft één kleur. De ring is één boog.' },
        { text: 'Alleen als je hem eerst draait', why: 'Draaien is een Reidemeister-stapje, en dat verandert de driekleurbaarheid niet. Probeer het maar met de gedraaide ring.' },
      ],
      explain: 'Het klaverblad is driekleurbaar en de onknoop niet. Omdat vervormen dat nooit verandert, is het klaverblad **echt geknoopt**. Dat is een bewijs.',
    },
    {
      kind: 'learn',
      title: 'De achtknoop',
      body: `Probeer nu de **achtknoop**, met vier kruisingen.`,
      widget: { type: 'knoop', props: { knot0: 'acht' } },
    },
    {
      kind: 'choice',
      question: 'De achtknoop blijkt niet driekleurbaar. Wat volgt daaruit?',
      options: [
        { text: 'Niets: deze test kan het verschil met de onknoop hier niet zien', correct: true, why: 'Driekleurbaar bewijst dat iets geknoopt is. Niet driekleurbaar bewijst niets. De achtknoop is wel echt geknoopt, maar dat heb je een andere invariant voor nodig.' },
        { text: 'Dat de achtknoop geen echte knoop is', why: 'Dat zou alleen volgen als elke echte knoop driekleurbaar was. Dat is niet zo.' },
        { text: 'Dat de achtknoop hetzelfde is als het klaverblad', why: 'Het klaverblad is wel driekleurbaar en de achtknoop niet. Ze zijn dus juist verschillend.' },
      ],
      explain: 'Daar bewijst de test toch nog iets mee: de achtknoop is **niet** hetzelfde als het klaverblad. Wiskundigen gebruiken veel sterkere invarianten, zoals knoopveeltermen.',
    },
    {
      kind: 'learn',
      title: 'Knopen in de natuur',
      body: `In $1867$ dacht Lord Kelvin dat atomen kleine knopen in de ether waren: elk element een andere knoop. Dat bleek niet waar, maar zijn collega Peter Tait maakte daarom de eerste tabellen met knopen.

Tegenwoordig zie je knopen in de biologie. Het DNA in een cel raakt in de knoop als het zich kopieert. Speciale eiwitten knippen het dan door, schuiven een stuk erdoorheen en plakken het weer dicht.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **wiskundige knoop** is een gesloten lus in de ruimte. Je tekent hem met **kruisingen**, en de stukken ertussen heten **bogen**.
- Twee tekeningen zijn dezelfde knoop als je ze met **Reidemeister-stapjes** in elkaar kunt veranderen.
- **Driekleurbaarheid** verandert niet bij die stapjes. Het klaverblad is driekleurbaar en de onknoop niet, dus het klaverblad is echt geknoopt.`,
    },
  ],
};

const vastePunten: Lesson = {
  id: 'to-vaste-punten',
  title: 'Vaste punten',
  summary: 'Roer in je koffie en één punt staat stil: de stelling van Brouwer.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een wandelaar op een berg',
      body: `Je vertrekt om $8$ uur 's ochtends onderaan een berg en bent om $18$ uur boven. Je loopt in je eigen tempo, met pauzes. De volgende dag ga je langs hetzelfde pad terug, weer van $8$ tot $18$ uur.

Is er een plek op het pad waar je op beide dagen op precies **hetzelfde tijdstip** was?`,
    },
    {
      kind: 'choice',
      question: 'Is er altijd zo\'n plek?',
      options: [
        { text: 'Ja: stel je twee wandelaars op dezelfde dag voor, één omhoog en één omlaag. Ze moeten elkaar tegenkomen', correct: true, why: 'Waar ze elkaar tegenkomen, is de plek. Het maakt niet uit hoe snel of langzaam je loopt.' },
        { text: 'Alleen als je beide dagen even snel loopt', why: 'Het tempo maakt niet uit: twee wandelaars die elkaar tegemoet lopen, komen elkaar altijd tegen.' },
        { text: 'Nee, dat is toeval', why: 'Het is geen toeval: het moet altijd zo zijn.' },
      ],
      explain: 'Dit is een **vast punt**: iets wat na een verandering op dezelfde plek uitkomt. Je hebt niets uitgerekend, alleen gebruikt dat je niet kunt "springen".',
    },
    {
      kind: 'learn',
      title: 'Een grafiek die de diagonaal raakt',
      body: `Neem een functie $f$ die elk getal tussen $0$ en $1$ weer op een getal tussen $0$ en $1$ afbeeldt, zonder sprongen. Een **vast punt** is een $x$ met $f(x) = x$: op de grafiek is dat een punt op de diagonaal.

Bij $x = 0$ zit de grafiek op of boven de diagonaal, bij $x = 1$ eronder of erop. Zonder sprongen moet hij de diagonaal dus ergens raken. Sleep de punten en probeer het te vermijden.`,
      widget: { type: 'vastpunt', props: { mode0: 'lijn' } },
    },
    {
      kind: 'input',
      question: 'Wat is het vaste punt van $f(x) = 1 - x$?',
      mode: 'number',
      answer: 0.5,
      explain: '$1 - x = x$ geeft $x = \\frac12$. Inderdaad: $f(0{,}5) = 0{,}5$.',
    },
    {
      kind: 'input',
      question: 'Hoeveel vaste punten heeft $f(x) = x^2$ op het stuk van $0$ tot $1$?',
      mode: 'number',
      answer: 2,
      explain: '$x^2 = x$ geeft $x = 0$ of $x = 1$. Er kunnen er dus ook meer dan één zijn. De stelling zegt alleen: minstens één.',
    },
    {
      kind: 'choice',
      question: 'Waarom is "zonder sprongen" nodig?',
      options: [
        { text: 'Met een sprong kan de grafiek over de diagonaal heen springen', correct: true, why: 'Bijvoorbeeld $f(x) = 1$ voor $x < \\frac12$ en $f(x) = 0$ daarna. Die raakt de diagonaal nergens.' },
        { text: 'Omdat functies met sprongen niet bestaan', why: 'Ze bestaan wel, zoals een trap. Alleen werkt de stelling er niet voor.' },
        { text: 'Dat is niet nodig', why: 'Zonder die eis kun je een tegenvoorbeeld maken. Probeer er een te bedenken.' },
      ],
      explain: 'Een functie zonder sprongen heet **continu**. Dat is precies "rekken zonder scheuren".',
    },
    {
      kind: 'learn',
      title: 'Een kaart op de vloer',
      body: `Nu in twee dimensies. Leg een kaart van de kamer ergens op de vloer van die kamer, kleiner en gedraaid. Dan is er precies één punt op de kaart dat recht boven de plek ligt die het voorstelt.

Sleep de kaart, verander de schaal en de draaiing. Het rode punt is er altijd.`,
      widget: { type: 'vastpunt', props: { mode0: 'kaart' } },
    },
    {
      kind: 'learn',
      title: 'De stelling van Brouwer',
      body: `De Nederlandse wiskundige L.E.J. Brouwer bewees rond $1910$ de algemene versie: elke continue afbeelding van een schijf naar zichzelf heeft een vast punt. Hetzelfde geldt voor een massieve bol in drie dimensies, en zelfs in meer dimensies.

Het koffie-voorbeeld: roer in je kopje (zonder te morsen, en zonder dat de koffie uit elkaar spat). Als alles weer stil staat, is er minstens één druppel die op precies dezelfde plek zit als ervoor.`,
    },
    {
      kind: 'choice',
      question: 'De kaart steekt voor de helft buiten de kamer. Wat zegt de stelling dan?',
      options: [
        { text: 'Niets meer: het vaste punt hoeft dan niet op de kaart te liggen', correct: true, why: 'De stelling gaat over een afbeelding van de kamer naar zichzelf. Een kaart die buiten de kamer steekt, voldoet daar niet aan.' },
        { text: 'Dat er nu twee vaste punten zijn', why: 'Er komen geen punten bij. Je bent alleen de garantie kwijt.' },
        { text: 'Hetzelfde: er is altijd een vast punt op de kaart', why: 'Schuif de kaart in de figuur half buiten de kamer: dan wordt het punt niet meer getoond.' },
      ],
      explain: 'Elke stelling heeft voorwaarden. Hier: de afbeelding moet binnen hetzelfde gebied blijven.',
    },
    {
      kind: 'choice',
      question: 'Werkt de stelling ook voor een ring, het gebied tussen twee cirkels?',
      options: [
        { text: 'Nee: draai de ring een stukje rond, dan blijft geen enkel punt op zijn plek', correct: true, why: 'Een draaiing om het midden heeft zijn vaste punt in het gat, en dat hoort niet bij de ring.' },
        { text: 'Ja, voor elke vorm', why: 'Het gat maakt het verschil. Draaien is een tegenvoorbeeld.' },
        { text: 'Alleen als de ring klein is', why: 'De grootte doet er niet toe: het gaat om het gat.' },
      ],
      explain: 'Hier zie je weer waarom topologie over gaten gaat: één gat, en de stelling geldt niet meer.',
    },
    {
      kind: 'learn',
      title: 'Een harige bal',
      body: `Een familielid van de stelling van Brouwer: je kunt een harige bal nooit helemaal glad kammen. Er blijft altijd ergens een kruin, een punt waar het haar rechtop staat of in een kringetje draait.

Daardoor is er op aarde op elk moment minstens één plek waar het horizontaal niet waait. En in de speltheorie gebruikte John Nash een stelling over vaste punten om te bewijzen dat elk spel een evenwicht heeft.`,
    },
    {
      kind: 'choice',
      question: 'Kun je een harige donut glad kammen?',
      options: [
        { text: 'Ja: kam alle haren dezelfde kant op, rondom de ring', correct: true, why: 'Op een torus kan het wel. De haarbalstelling geldt alleen voor de bol, met Euler-getal $2$.' },
        { text: 'Nee, net als bij de bol', why: 'Kam de haren in de richting van de ring: nergens ontstaat een kruin.' },
        { text: 'Alleen als hij heel dun is', why: 'De dikte doet er niet toe: het Euler-getal van de torus is $0$, en dat is wat telt.' },
      ],
      explain: 'Je kunt een oppervlak glad kammen precies als het Euler-getal $0$ is. Weer dat getal van Euler.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **vast punt** van $f$ is een $x$ met $f(x) = x$.
- Elke continue functie van $[0, 1]$ naar $[0, 1]$ heeft er een. De **stelling van Brouwer** zegt hetzelfde voor een schijf, een massieve bol, en elke dimensie.
- Zonder sprongen, en zonder gat: anders kan het misgaan.
- Je kunt een harige bal niet glad kammen, een harige donut wel. Het Euler-getal beslist.`,
    },
  ],
};

export const topologie: Course = {
  id: 'topologie',
  track: 'wiskunde',
  title: 'Topologie: de wiskunde van vorm',
  tagline: 'Een koffiekop is een donut: meetkunde waarin alleen gaten tellen.',
  description: 'In de topologie mag je een vorm uitrekken en buigen, maar niet scheuren of plakken. Wat dan overblijft zijn de diepste eigenschappen van een vorm: hoeveel gaten, hoeveel kanten, links- of rechtsom. Je telt hoeken, ribben en vlakken met de formule van Euler, knipt een Möbiusband door, bewijst dat een knoop echt geknoopt is en ontdekt waarom er bij het roeren in je koffie altijd een punt stil blijft staan.',
  level: 'midden',
  art: 'mobius',
  prereq: ['discreet'],
  lessons: [rekken, euler, mobius, oppervlakken, knopen, vastePunten],
};
