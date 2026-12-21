import type { Course, Lesson } from '../../types';

// Cijfers kritisch lezen: weinig formules, vooral de juiste vragen stellen.

const gemiddelde: Lesson = {
  id: 'ci-gemiddelde',
  title: 'Gemiddelde en mediaan',
  summary: 'Waarom het gemiddelde inkomen hoger is dan wat de meeste mensen verdienen.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Het gemiddelde',
      body: `Drie vrienden hebben $\\text{€}4$, $\\text{€}6$ en $\\text{€}8$. Leg je alles op één hoop en verdeel je het eerlijk, dan krijgt ieder $\\text{€}6$.

Dat is het **gemiddelde**: alles optellen en delen door het aantal.

$$\\frac{4 + 6 + 8}{3} = 6$$`,
    },
    {
      kind: 'input',
      question: 'Wat is het gemiddelde van $2$, $4$ en $9$?',
      mode: 'number',
      answer: 5,
      explain: '$2 + 4 + 9 = 15$, en $15 : 3 = 5$.',
    },
    {
      kind: 'learn',
      title: 'De mediaan',
      body: `Zet de getallen op volgorde. Het middelste getal heet de **mediaan**.

Bij $3, 9, 4, 1, 7$: op volgorde is dat $1, 3, 4, 7, 9$. De mediaan is $4$. De helft van de getallen zit eronder, de helft erboven.`,
    },
    {
      kind: 'input',
      question: 'Wat is de mediaan van $8, 2, 6, 10, 3$?',
      mode: 'number',
      answer: 6,
      hint: 'Zet ze eerst op volgorde.',
      explain: 'Op volgorde: $2, 3, 6, 8, 10$. Het middelste getal is $6$.',
    },
    {
      kind: 'learn',
      title: 'Een even aantal',
      body: `Bij een even aantal getallen zijn er twee in het midden. Neem dan het gemiddelde van die twee.

Bij $2, 4, 10, 12$ zijn dat $4$ en $10$. De mediaan is $7$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de mediaan van $4, 8, 10, 30$?',
      mode: 'number',
      answer: 9,
      explain: 'De twee middelste zijn $8$ en $10$. Hun gemiddelde is $9$.',
    },
    {
      kind: 'learn',
      title: 'Eén uitschieter',
      body: `Negen mensen in een straat. Schuif het inkomen van de rijkste bewoner omhoog.

De mediaan blijft gewoon staan, want de middelste bewoner verandert niet. Het gemiddelde schuift wel mee, omdat het alle euro's meetelt.`,
      widget: { type: 'gemiddelde', props: {} },
    },
    {
      kind: 'choice',
      question: 'Eén bewoner gaat ineens tien keer zoveel verdienen. Wat gebeurt er?',
      options: [
        { text: 'Het gemiddelde stijgt flink, de mediaan blijft gelijk', correct: true, why: 'De middelste bewoner verdient nog hetzelfde. Het gemiddelde telt het extra geld mee.' },
        { text: 'Gemiddelde en mediaan stijgen evenveel', why: 'De mediaan kijkt alleen naar het midden, niet naar hoe ver een uitschieter weg is.' },
        { text: 'Alleen de mediaan stijgt', why: 'Het is juist andersom.' },
      ],
      explain: 'Het gemiddelde is gevoelig voor uitschieters, de mediaan niet.',
    },
    {
      kind: 'input',
      question: 'Vijf mensen verdienen per maand $\\text{€}2000$, $\\text{€}2500$, $\\text{€}3000$, $\\text{€}3500$ en $\\text{€}30\\,000$. Wat is het gemiddelde?',
      mode: 'number',
      answer: 8200,
      unit: 'euro',
      explain: 'Samen $41\\,000$, gedeeld door $5$ is $8200$. Vier van de vijf verdienen minder dan het gemiddelde. De mediaan is $3000$.',
    },
    {
      kind: 'choice',
      question: 'Welk getal zegt het best wat een gewoon iemand in die groep verdient?',
      options: [
        { text: 'De mediaan, $\\text{€}3000$', correct: true, why: 'Die ligt in het midden van de groep.' },
        { text: 'Het gemiddelde, $\\text{€}8200$', why: 'Bijna niemand in de groep verdient zoveel: één uitschieter trekt het omhoog.' },
      ],
      explain: 'Bij een scheve verdeling is de mediaan het eerlijkste beeld van "gewoon".',
    },
    {
      kind: 'learn',
      title: 'Inkomens in het echt',
      body: `Inkomens zijn scheef verdeeld: veel mensen rond het midden, een paar heel hoge uitschieters, en niemand ver onder nul.

Daardoor ligt het gemiddelde inkomen in Nederland boven het mediane inkomen. Meer dan de helft van de mensen verdient dus minder dan "gemiddeld".`,
    },
    {
      kind: 'choice',
      question: 'Een krant schrijft: "Meer dan de helft van de mensen verdient minder dan gemiddeld." Kan dat?',
      options: [
        { text: 'Ja, bij een scheve verdeling kan dat best', correct: true, why: 'Een paar hoge inkomens trekken het gemiddelde boven het midden.' },
        { text: 'Nee, de helft zit altijd onder het gemiddelde', why: 'Dat geldt voor de mediaan, niet voor het gemiddelde.' },
      ],
      explain: 'Lees je "gemiddeld", vraag je dan af of het om het gemiddelde of de mediaan gaat.',
    },
    {
      kind: 'learn',
      title: 'Wanneer het gemiddelde wél handig is',
      body: `Het gemiddelde is precies goed als je een **totaal** wilt weten.

Drinkt elke collega gemiddeld $2{,}5$ kopje koffie per dag, dan weet je hoeveel kopjes er op een dag doorheen gaan, hoe het ook verdeeld is.`,
    },
    {
      kind: 'input',
      question: 'Acht collega’s drinken gemiddeld $2{,}5$ kopje koffie per dag. Hoeveel kopjes gaan er per dag doorheen?',
      mode: 'number',
      answer: 20,
      explain: '$8 \\times 2{,}5 = 20$. Het maakt niet uit of één collega er tien drinkt en een ander geen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Gemiddelde**: alles optellen en delen. Handig voor totalen, gevoelig voor uitschieters.
- **Mediaan**: het middelste getal. Beter voor wat "gewoon" is als er uitschieters zijn.
- Lees je "gemiddeld"? Vraag dan: welk gemiddelde, en zijn er uitschieters?`,
    },
  ],
};

const grafieken: Lesson = {
  id: 'ci-grafieken',
  title: 'Grafieken die misleiden',
  summary: 'Afgeknipte assen, uitgekozen periodes en plaatjes die te groot zijn.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een plaatje van getallen',
      body: `Een grafiek is een plaatje van getallen. Dat plaatje kan een verkeerde indruk geven, ook als elk getal klopt.

Je ogen vergelijken lengtes en oppervlaktes. Wie de grafiek maakt, bepaalt wat je ziet.`,
    },
    {
      kind: 'learn',
      title: 'De afgeknipte as',
      body: `Een winkel had vorig jaar $50$ duizend euro omzet en dit jaar $52$ duizend. Dat is een kleine stijging.

Laat de as nu eens beginnen bij $49$. Het zijn dezelfde getallen, maar het verschil lijkt enorm.`,
      widget: { type: 'as', props: { a: 50, b: 52 } },
    },
    {
      kind: 'input',
      question: 'De as begint bij $49$. De staven zijn $50$ en $52$. Hoeveel keer zo hoog lijkt de tweede staaf?',
      mode: 'number',
      answer: 3,
      hint: 'Kijk alleen naar het stuk boven de $49$.',
      explain: 'Boven de $49$ is de eerste staaf $1$ hoog en de tweede $3$. Op het oog drie keer zoveel.',
    },
    {
      kind: 'input',
      question: 'En hoeveel procent hoger is $52$ echt dan $50$?',
      mode: 'number',
      answer: 4,
      unit: '%',
      explain: '$2$ is $4\\%$ van $50$.',
    },
    {
      kind: 'choice',
      question: 'Moet een as altijd bij nul beginnen?',
      options: [
        { text: 'Bij staven wel; bij een lijn mag je inzoomen, als dat duidelijk op de as staat', correct: true, why: 'Bij staven vergelijk je lengtes, en die moeten kloppen. Bij een lijn kijk je naar het verloop.' },
        { text: 'Ja, altijd', why: 'Bij een lijn van bijvoorbeeld je lichaamstemperatuur zie je met een as vanaf nul helemaal niets meer bewegen.' },
        { text: 'Nee, het maakt niet uit: de getallen staan er toch bij', why: 'Je ogen kijken naar de lengtes, niet naar de kleine getallen erbij.' },
      ],
      explain: 'Een afgeknipte as hoort te worden aangegeven, bijvoorbeeld met een knik in de as.',
    },
    {
      kind: 'learn',
      title: 'De uitgekozen periode',
      body: `Een fonds over tien jaar. Kies zelf welk stuk je laat zien.

Wie wil laten zien dat het fonds slecht gaat, kiest een periode met een daling. Wie het wil verkopen, kiest een stijging. Allebei kloppen. Zet de as ook eens vanaf $\\text{€}0$: ingezoomd lijkt elke beweging groter.`,
      widget: { type: 'periode', props: {} },
    },
    {
      kind: 'choice',
      question: 'Een advertentie: "De afgelopen 12 maanden: +30%!" Wat vraag je je af?',
      options: [
        { text: 'Hoe het in de jaren daarvoor ging, en waarom juist deze periode gekozen is', correct: true, why: 'Een goede periode uitkiezen is makkelijk. De vraag is wat je níet ziet.' },
        { text: 'Niets: 30% is 30%', why: 'Het getal kan kloppen en toch een verkeerd beeld geven.' },
        { text: 'Of de 30% wel klopt', why: 'Dat kan prima. Het probleem zit in de keuze van de periode.' },
      ],
      explain: 'Vraag bij elke periode: waarom begint en eindigt hij juist hier?',
    },
    {
      kind: 'learn',
      title: 'Plaatjes die te groot zijn',
      body: `Soms staat een getal als plaatje: een huis, een zak geld, een mannetje.

Is B twee keer zo groot als A, en maak je het plaatje twee keer zo hoog **én** twee keer zo breed, dan is het plaatje vier keer zo groot. Je ogen zien die oppervlakte, niet de hoogte.`,
      widget: { type: 'plaatje', props: {} },
    },
    {
      kind: 'input',
      question: 'Een plaatje wordt drie keer zo hoog en drie keer zo breed. Hoeveel keer zoveel oppervlak heeft het?',
      mode: 'number',
      answer: 9,
      explain: '$3 \\times 3 = 9$. Een getal dat drie keer zo groot is, lijkt zo negen keer zo groot.',
    },
    {
      kind: 'learn',
      title: 'Twee assen',
      body: `Soms staan twee lijnen in één grafiek, elk met een eigen as: één links, één rechts.

Door die assen slim te kiezen, kun je twee lijnen precies over elkaar laten lopen, of juist uit elkaar. Zo lijkt er een verband dat er niet hoeft te zijn.`,
    },
    {
      kind: 'choice',
      question: 'Je ziet een opvallende grafiek. Wat controleer je? Kies alle juiste.',
      multi: true,
      options: [
        { text: 'Waar de as begint', correct: true, why: 'Een afgeknipte as maakt kleine verschillen groot.' },
        { text: 'Welke periode is gekozen', correct: true, why: 'Met de juiste periode kun je bijna alles laten zien.' },
        { text: 'Of een plaatje in hoogte én breedte meegroeit', correct: true, why: 'Dan groeit de oppervlakte veel harder dan het getal.' },
        { text: 'Welk lettertype is gebruikt', why: 'Dat zegt niets over de getallen.' },
      ],
      explain: 'Drie snelle controles, en de meeste misleidende grafieken vallen door de mand.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `Bij elke grafiek kun je vragen:

- Waar begint de as?
- Waarom deze periode?
- Groeit een plaatje in twee richtingen?
- Hebben de lijnen elk een eigen as?

Kijk daarna pas naar wat de grafiek je wil laten zien.`,
    },
  ],
};

const risico: Lesson = {
  id: 'ci-risico',
  title: 'Relatief en absoluut risico',
  summary: '"Twee keer zo veel kans" klinkt eng, maar van hoeveel naar hoeveel?',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Kans in mensen',
      body: `Een risico is een kans dat iets gebeurt. "$0{,}1\\%$" is lastig voor te stellen. "Bij $1$ op de $1000$ mensen" is makkelijker: denk aan een zaal met duizend mensen, en één van hen.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel procent is $1$ op de $1000$?',
      mode: 'number',
      answer: 0.1,
      unit: '%',
      explain: '$1 : 1000 = 0{,}001$, en dat is $0{,}1\\%$.',
    },
    {
      kind: 'learn',
      title: 'Verdubbeld!',
      body: `Een medicijn verdubbelt de kans op een bijwerking: van $1$ op de $1000$ naar $2$ op de $1000$.

"Verdubbeld" klinkt eng. Kijk naar de zaal: er komt één persoon bij. Probeer ook andere getallen.`,
      widget: { type: 'risico', props: { base0: 1, with0: 2 } },
    },
    {
      kind: 'learn',
      title: 'Relatief en absoluut',
      body: `Er zijn twee manieren om dezelfde verandering te beschrijven:

- **Relatief**: hoeveel keer zo groot. Van $1$ naar $2$ is twee keer zo groot, of $+100\\%$.
- **Absoluut**: hoeveel mensen erbij. Van $1$ naar $2$ op de $1000$ is $1$ extra op de $1000$.

Beide kloppen. Maar alleen het absolute getal zegt hoeveel mensen het raakt.`,
    },
    {
      kind: 'input',
      question: 'Een risico gaat van $2$ op de $10\\,000$ naar $3$ op de $10\\,000$. Hoeveel procent hoger is het, relatief?',
      mode: 'number',
      answer: 50,
      unit: '%',
      explain: 'Van $2$ naar $3$ is de helft erbij: $+50\\%$.',
    },
    {
      kind: 'input',
      question: 'En absoluut: hoeveel extra gevallen zijn er per $10\\,000$ mensen?',
      mode: 'number',
      answer: 1,
      explain: 'Eén extra geval op de tienduizend. Klinkt heel anders dan "$50\\%$ meer".',
    },
    {
      kind: 'learn',
      title: 'De pilpaniek van 1995',
      body: `In 1995 waarschuwde de Britse overheid dat een nieuwere soort anticonceptiepil de kans op trombose verdubbelde. Dat klopte: van ongeveer $1$ op de $7000$ vrouwen naar $2$ op de $7000$.

Veel vrouwen stopten van schrik met de pil. In het jaar daarna waren er naar schatting zo'n $13\\,000$ extra abortussen in Engeland en Wales.`,
    },
    {
      kind: 'choice',
      question: 'Hoe had die waarschuwing beter gekund?',
      options: [
        { text: 'Met absolute getallen: één extra geval op de $7000$ vrouwen', correct: true, why: 'Dan kun je zelf afwegen hoe groot het risico is.' },
        { text: 'Door het risico weg te laten', why: 'Het risico was echt. Mensen hebben recht op die informatie, maar dan wel begrijpelijk.' },
        { text: 'Door "verdubbeld" nog duidelijker te zeggen', why: 'Juist dat woord maakte mensen bang, zonder te zeggen van hoeveel naar hoeveel.' },
      ],
      explain: 'Een relatief getal zonder het absolute getal erbij geeft geen idee van de omvang.',
    },
    {
      kind: 'learn',
      title: 'Ook bij goed nieuws',
      body: `Een medicijn "halveert de kans op een hartaanval": van $2$ op de $100$ naar $1$ op de $100$. Relatief $-50\\%$, absoluut $1$ op de $100$.

Je moet dus $100$ mensen behandelen om bij één van hen een hartaanval te voorkomen. Dat getal heet het **number needed to treat**: het aantal mensen dat je moet behandelen.`,
    },
    {
      kind: 'input',
      question: 'Met een medicijn daalt een risico van $4\\%$ naar $3\\%$. Hoeveel mensen moet je behandelen om één geval te voorkomen?',
      mode: 'number',
      answer: 100,
      explain: 'Absoluut is het $1$ procentpunt: $1$ op de $100$. Dus $100$ mensen behandelen voor één voorkomen geval.',
    },
    {
      kind: 'input',
      question: 'Zonder een bepaalde gewoonte is je kans $6$ op de $100$. Met de gewoonte is die kans $18\\%$ hoger. Hoeveel op de $100$ wordt het ongeveer? Rond af op een heel getal.',
      mode: 'number',
      answer: 7,
      explain: '$6 \\times 1{,}18 \\approx 7{,}1$: ongeveer $7$ op de $100$. "$18\\%$ hoger" betekent hier één extra geval op de honderd.',
    },
    {
      kind: 'choice',
      question: 'Een reclame: "Met onze tandpasta 50% minder gaatjes!" Wat is de beste vraag?',
      options: [
        { text: 'Van hoeveel naar hoeveel?', correct: true, why: 'Van $2$ naar $1$ gaatje in tien jaar is iets anders dan van $10$ naar $5$.' },
        { text: 'Is $50\\%$ niet te weinig?', why: 'Zonder de absolute getallen weet je niet of het veel of weinig is.' },
        { text: 'Hoeveel kost de tandpasta?', why: 'Ook nuttig, maar het zegt niets over hoe groot het effect is.' },
      ],
      explain: 'Bij elk percentage hoort een vraag: van wat?',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `Hoor je "twee keer zoveel kans" of "$30\\%$ minder risico", vraag dan:

- Van hoeveel naar hoeveel?
- Op hoeveel mensen?
- In welke tijd?`,
    },
  ],
};

const oorzaak: Lesson = {
  id: 'ci-oorzaak',
  title: 'Samenhang en oorzaak',
  summary: 'IJsjes en verdrinkingen: de verborgen derde factor.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Samen omhoog',
      body: `Op dagen dat er veel ijsjes worden verkocht, verdrinken er ook meer mensen.

Dat heet **samenhang**: is het ene hoog, dan is het andere vaak ook hoog. Zorgen ijsjes dan voor verdrinkingen?`,
    },
    {
      kind: 'learn',
      title: 'Kijk naar het weer',
      body: `Elk punt is een dag. De kleur is de temperatuur: blauw is koud, rood is warm.

Kies daarna "één temperatuur" en bekijk alleen dagen die ongeveer even warm zijn. Wat gebeurt er met de samenhang?`,
      widget: { type: 'samenhang', props: {} },
    },
    {
      kind: 'choice',
      question: 'Waarom gaan ijsjes en verdrinkingen samen omhoog?',
      options: [
        { text: 'Op warme dagen eten mensen meer ijs én gaan ze vaker zwemmen', correct: true, why: 'Het weer zit achter allebei.' },
        { text: 'Wie ijs eet, zwemt slechter', why: 'Bij dagen met dezelfde temperatuur verdwijnt de samenhang bijna helemaal.' },
        { text: 'Het is puur toeval', why: 'Daarvoor is de samenhang te sterk. Er zit iets achter, maar het zijn niet de ijsjes.' },
      ],
      explain: 'Houd je de temperatuur vast, dan blijft er bijna geen samenhang over.',
    },
    {
      kind: 'learn',
      title: 'De derde factor',
      body: `Een **derde factor** beïnvloedt allebei de dingen die je meet. Hier is dat het weer.

Wie alleen naar ijsjes en verdrinkingen kijkt, ziet het weer niet. Toch zit het er wel achter.`,
    },
    {
      kind: 'choice',
      question: 'In Europese landen met meer ooievaars worden meer baby’s geboren. De statisticus Robert Matthews liet dat in 2000 zien met gegevens van zeventien landen. Wat is de derde factor?',
      options: [
        { text: 'De grootte van het land: grote landen hebben meer ooievaars én meer inwoners', correct: true, why: 'Meer ruimte, meer ooievaars. Meer mensen, meer geboortes.' },
        { text: 'Ooievaars brengen baby’s', why: 'Een oud sprookje. De samenhang heeft een saaiere verklaring.' },
        { text: 'Er is geen derde factor nodig', why: 'Zonder derde factor zou je moeten geloven dat ooievaars baby’s brengen.' },
      ],
      explain: 'Matthews schreef het juist om te laten zien hoe makkelijk je een overtuigende samenhang vindt die niets betekent.',
    },
    {
      kind: 'learn',
      title: 'Andersom',
      body: `Soms is de oorzaak andersom. Bij grote branden zijn meer brandweerlieden. Toch maken brandweerlieden het vuur niet groter: grote branden trekken meer brandweer aan.`,
    },
    {
      kind: 'choice',
      question: 'Kinderen die meer gamen, halen gemiddeld lagere cijfers. Welke verklaringen zijn mogelijk? Kies alle juiste.',
      multi: true,
      options: [
        { text: 'Gamen kost tijd die anders naar huiswerk zou gaan', correct: true, why: 'Kan: dan is gamen een oorzaak.' },
        { text: 'Kinderen die school moeilijk vinden, zoeken vaker afleiding in games', correct: true, why: 'Andersom: de lage cijfers komen eerst.' },
        { text: 'Iets anders, zoals te weinig slaap, speelt bij allebei mee', correct: true, why: 'Een derde factor.' },
        { text: 'De samenhang bewijst dat gamen de oorzaak is', why: 'Alle drie de andere verklaringen passen bij dezelfde cijfers.' },
      ],
      explain: 'Bij een samenhang zijn er altijd meerdere verklaringen. De cijfers alleen kiezen er niet één.',
    },
    {
      kind: 'learn',
      title: 'Toeval',
      body: `Wie genoeg dingen met elkaar vergelijkt, vindt altijd wel twee die toevallig samen op en neer gaan.

Tyler Vigen verzamelde zulke verbanden. Zo liepen het margarinegebruik in de Verenigde Staten en het aantal scheidingen in de staat Maine jarenlang bijna gelijk op. Niemand denkt dat margarine huwelijken stukmaakt.`,
    },
    {
      kind: 'learn',
      title: 'Hoe sterk?',
      body: `Statistici geven samenhang een getal $r$ tussen $-1$ en $1$:

- $r$ dicht bij $1$: samen omhoog;
- $r$ dicht bij $-1$: gaat het ene omhoog, dan gaat het andere omlaag;
- $r$ rond $0$: geen samenhang langs een rechte lijn.

In de figuur van de ijsjes zakte $r$ naar ongeveer nul toen je de temperatuur vasthield.`,
    },
    {
      kind: 'choice',
      question: 'Tussen de buitentemperatuur en de stookkosten is $r \\approx -0{,}8$. Wat betekent dat?',
      options: [
        { text: 'Hoe warmer het is, hoe lager de stookkosten meestal zijn', correct: true, why: 'Een sterke samenhang in tegengestelde richting.' },
        { text: 'Er is bijna geen verband', why: '$-0{,}8$ ligt dicht bij $-1$: een sterk verband, alleen dalend.' },
        { text: 'Warmte veroorzaakt $80\\%$ van de stookkosten', why: '$r$ zegt hoe sterk de samenhang is, niet hoeveel procent iets veroorzaakt.' },
      ],
      explain: 'Het teken zegt welke kant op, de grootte hoe sterk.',
    },
    {
      kind: 'choice',
      question: 'Hoe kom je er wél achter of iets een oorzaak is?',
      options: [
        { text: 'Met een experiment: verdeel mensen door loting in twee groepen en laat alleen één groep het doen', correct: true, why: 'Door te loten zijn de groepen gelijk, ook in derde factoren die je niet kent.' },
        { text: 'Door meer gegevens te verzamelen over dezelfde samenhang', why: 'Meer gegevens maken een derde factor niet kleiner.' },
        { text: 'Door een deskundige te vragen', why: 'Ook een deskundige heeft een goed onderzoek nodig.' },
      ],
      explain: 'In de laatste les van deze cursus zie je waarom loten zo goed werkt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `Zie je een samenhang, vraag dan:

- Is er een **derde factor** die allebei beïnvloedt?
- Kan het **andersom** zijn?
- Kan het **toeval** zijn?

Pas als die drie zijn uitgesloten, wordt "oorzaak" aannemelijk.`,
    },
  ],
};

const simpson: Lesson = {
  id: 'ci-simpson',
  title: 'De paradox van Simpson',
  summary: 'Een verband dat omdraait zodra je groepen samenvoegt.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Twee behandelingen',
      body: `In 1986 vergeleken Britse artsen twee manieren om nierstenen te verwijderen: een open operatie (**A**) en een kijkoperatie door een klein gaatje (**B**).

Ze telden bij hoeveel patiënten de behandeling slaagde.`,
    },
    {
      kind: 'learn',
      title: 'Alle patiënten samen',
      body: `- A slaagde bij $273$ van de $350$ patiënten: $78\\%$.
- B slaagde bij $289$ van de $350$ patiënten: $83\\%$.

B lijkt beter.`,
    },
    {
      kind: 'learn',
      title: 'Splits ze op',
      body: `Splits de patiënten nu op naar de grootte van hun steen: klein of groot.`,
      widget: { type: 'simpson', props: {} },
    },
    {
      kind: 'choice',
      question: 'Welke behandeling werkte beter bij kleine stenen?',
      options: [
        { text: 'A', correct: true, why: '$93\\%$ tegen $87\\%$.' },
        { text: 'B', why: 'Kijk in de figuur bij "kleine": A slaagt vaker.' },
      ],
      explain: 'Bij kleine stenen wint A.',
    },
    {
      kind: 'choice',
      question: 'En bij grote stenen?',
      options: [
        { text: 'A', correct: true, why: '$73\\%$ tegen $69\\%$.' },
        { text: 'B', why: 'Kijk in de figuur bij "grote": ook daar slaagt A vaker.' },
      ],
      explain: 'A wint in beide groepen, en toch verliest A in het totaal.',
    },
    {
      kind: 'choice',
      question: 'A is in beide groepen beter, maar samen slechter. Hoe kan dat?',
      options: [
        { text: 'A kreeg vooral de moeilijke gevallen: patiënten met grote stenen', correct: true, why: 'A kreeg $263$ grote stenen, B maar $80$. Grote stenen mislukken vaker.' },
        { text: 'Er is een rekenfout gemaakt', why: 'Alle getallen kloppen. Reken ze gerust na.' },
        { text: 'Het totaal klopt niet', why: 'Het totaal klopt wel. Het geeft alleen geen eerlijke vergelijking.' },
      ],
      explain: 'Het totaal mengt makkelijke en moeilijke gevallen, en die mix is bij A en B heel anders.',
    },
    {
      kind: 'input',
      question: 'A slaagde bij $81$ van de $87$ kleine stenen. Hoeveel procent is dat, op één decimaal?',
      mode: 'number',
      answer: '81/87*100',
      tolerance: 0.005,
      unit: '%',
      explain: '$81 : 87 \\approx 0{,}931$, dus ongeveer $93{,}1\\%$.',
    },
    {
      kind: 'learn',
      title: 'Wat er gebeurt',
      body: `Het totaal is een gemengd gemiddelde. Een behandeling die vooral moeilijke gevallen krijgt, scoort in totaal lager, ook als ze in elke groep beter werkt.

Dit heet de **paradox van Simpson**, naar de statisticus Edward Simpson die er in 1951 over schreef.`,
    },
    {
      kind: 'learn',
      title: 'Toelating in Berkeley',
      body: `In 1973 leek de universiteit van Berkeley vrouwen te benadelen. Van de mannen die zich aanmeldden, werd $44\\%$ toegelaten, van de vrouwen $35\\%$.

Per studierichting was er nauwelijks verschil; bij een aantal kregen vrouwen zelfs vaker een plek. Vrouwen meldden zich vaker aan bij richtingen waar veel mensen werden afgewezen.`,
    },
    {
      kind: 'learn',
      title: 'Zelf proberen',
      body: `Twee basketballers.

| | dichtbij | van ver |
|---|---|---|
| **Ann** | $40$ van $50$ ($80\\%$) | $3$ van $10$ ($30\\%$) |
| **Bo** | $9$ van $10$ ($90\\%$) | $14$ van $40$ ($35\\%$) |

Bo is van dichtbij beter en van ver ook.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel procent van al zijn pogingen scoort Bo?',
      mode: 'number',
      answer: 46,
      unit: '%',
      explain: 'Bo scoort $9 + 14 = 23$ keer in $10 + 40 = 50$ pogingen: $46\\%$.',
    },
    {
      kind: 'choice',
      question: 'Ann scoort in totaal $43$ van de $60$ keer. Wie scoort in totaal het best?',
      options: [
        { text: 'Ann, met ongeveer $72\\%$', correct: true, why: '$43 : 60 \\approx 0{,}72$. Ann schiet vooral van dichtbij, en dat is makkelijker.' },
        { text: 'Bo, want hij is in allebei beter', why: 'Bo schiet vooral van ver, en dat mislukt vaker. Daardoor zakt zijn totaal.' },
      ],
      explain: 'Hetzelfde patroon als bij de nierstenen: de mix van makkelijk en moeilijk bepaalt het totaal.',
    },
    {
      kind: 'choice',
      question: 'Wanneer moet je opletten voor deze paradox?',
      options: [
        { text: 'Als de groepen anders zijn samengesteld, en die samenstelling zelf de uitkomst beïnvloedt', correct: true, why: 'Zoals steengrootte bij de nierstenen en afstand bij het basketbal.' },
        { text: 'Altijd als je percentages ziet', why: 'Alleen als er een factor is die zowel de verdeling als de uitkomst beïnvloedt.' },
        { text: 'Alleen in de geneeskunde', why: 'Berkeley en het basketbal laten zien dat het overal kan.' },
      ],
      explain: 'Vraag bij elke vergelijking: zijn de groepen wel vergelijkbaar?',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `Een verband in het totaal kan omdraaien als je opsplitst in groepen. Kijk dus niet alleen naar het totaal, maar vraag:

- Hoe zijn de groepen samengesteld?
- Is er een factor die de uitkomst beïnvloedt en ongelijk verdeeld is?`,
    },
  ],
};

const steekproef: Lesson = {
  id: 'ci-steekproef',
  title: 'Steekproeven en toeval',
  summary: 'Wie je vraagt bepaalt wat je hoort, en hoe groot de foutmarge is.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een deel vragen',
      body: `Wie wil weten wat heel Nederland denkt, kan niet iedereen vragen. Een **peiling** vraagt een deel van de mensen: een **steekproef**.

De vraag is hoe goed dat deel op het geheel lijkt.`,
    },
    {
      kind: 'learn',
      title: 'Honderd peilingen',
      body: `Stel dat precies $40\\%$ van alle mensen voor een plan is. Elk bolletje is een peiling onder willekeurig gekozen mensen.

Vraag eerst $25$ mensen per peiling. Maak de peilingen dan groter.`,
      widget: { type: 'steekproef', props: { k0: 1 } },
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er als je meer mensen per peiling vraagt?',
      options: [
        { text: 'De uitkomsten liggen dichter bij elkaar, en dichter bij de echte $40\\%$', correct: true, why: 'Bij meer mensen middelt het toeval meer uit.' },
        { text: 'De uitkomsten worden hoger', why: 'Ze liggen nog steeds rond de $40\\%$, alleen dichter erbij.' },
        { text: 'Er verandert niets', why: 'Kijk naar de breedte van de stapel bolletjes.' },
      ],
      explain: 'Een grotere steekproef geeft minder toevalsfouten.',
    },
    {
      kind: 'learn',
      title: 'De foutmarge',
      body: `Hoe ver een peiling er meestal naast zit, heet de **foutmarge**. Een handige vuistregel, met $n$ het aantal mensen:

$$\\text{foutmarge} \\approx \\frac{1}{\\sqrt{n}}$$

Bij $1000$ mensen is dat ongeveer $0{,}03$: zo'n $3$ procentpunt naar boven of naar beneden. Ongeveer $95$ van de $100$ peilingen vallen binnen die marge.`,
    },
    {
      kind: 'input',
      question: 'Hoe groot is de foutmarge bij een peiling onder $100$ mensen, in procentpunten?',
      mode: 'number',
      answer: 10,
      explain: '$\\tfrac{1}{\\sqrt{100}} = \\tfrac{1}{10} = 0{,}1$: ongeveer $10$ procentpunt.',
    },
    {
      kind: 'input',
      question: 'Hoeveel mensen moet je ongeveer vragen voor een foutmarge van $1$ procentpunt?',
      mode: 'number',
      answer: 10000,
      hint: 'Je wilt $\\tfrac{1}{\\sqrt{n}} = 0{,}01$.',
      explain: '$\\sqrt{n} = 100$, dus $n = 10\\,000$. Twee keer zo precies kost vier keer zoveel mensen.',
    },
    {
      kind: 'choice',
      question: 'Een peiling onder $1000$ mensen: partij A $21\\%$, partij B $19\\%$. Is A groter?',
      options: [
        { text: 'Dat weet je niet zeker: het verschil valt binnen de foutmarge', correct: true, why: 'Beide getallen kunnen zo’n $3$ procentpunt naast de echte waarde liggen.' },
        { text: 'Ja, $21$ is meer dan $19$', why: 'In deze peiling wel, maar de echte verhouding kan andersom zijn.' },
        { text: 'Nee, B is groter', why: 'Dat weet je net zo min.' },
      ],
      explain: 'Een verschil kleiner dan de foutmarge zegt weinig.',
    },
    {
      kind: 'learn',
      title: 'De peiling van 1936',
      body: `In 1936 stuurde het Amerikaanse tijdschrift *Literary Digest* tien miljoen stembriefjes rond, vooral naar abonnees, telefoonbezitters en autobezitters. Ruim twee miljoen mensen stuurden er een terug.

De voorspelling: Landon zou de presidentsverkiezing winnen. Het werd Roosevelt, met ongeveer $61\\%$ van de stemmen. Landon won maar twee staten. George Gallup voorspelde de winst van Roosevelt wel goed, met een veel kleinere steekproef.`,
    },
    {
      kind: 'learn',
      title: 'Wat ging er mis?',
      body: `Niet iedereen had evenveel kans om mee te doen. In 1936 hadden vooral rijkere Amerikanen een telefoon of een auto, en die stemden vaker op Landon. Ook stuurden tegenstanders van Roosevelt hun briefje vaker terug.

In de figuur reageren voorstanders twee keer zo vaak als tegenstanders. Maak de peilingen groter en kijk waar ze uitkomen.`,
      widget: { type: 'steekproef', props: { k0: 3, bias0: true, choose: true } },
    },
    {
      kind: 'choice',
      question: 'Waarom hielp een steekproef van ruim twee miljoen mensen niet?',
      options: [
        { text: 'Een grote steekproef verkleint het toeval, maar niet een scheve selectie', correct: true, why: 'Al die mensen leken op elkaar, en niet op alle kiezers.' },
        { text: 'Twee miljoen is nog te weinig', why: 'Al bij duizend willekeurig gekozen mensen is de foutmarge zo’n $3$ procentpunt.' },
        { text: 'Mensen logen over hun stem', why: 'Het probleem zat in wie er gevraagd werd en wie antwoordde.' },
      ],
      explain: 'Willekeurig kiezen is belangrijker dan veel kiezen.',
    },
    {
      kind: 'learn',
      title: 'Wie je niet ziet',
      body: `Volgens een bekend verhaal bekeek de wiskundige Abraham Wald in de Tweede Wereldoorlog vliegtuigen die terugkwamen van een missie. De kogelgaten zaten vooral in de vleugels. Moest daar extra bepantsering komen?

Nee, zei Wald: juist waar de teruggekomen vliegtuigen géén gaten hadden. Vliegtuigen die dáár geraakt werden, kwamen niet terug. Dit heet **overlevingsbias**: je ziet alleen wie het gehaald heeft.`,
    },
    {
      kind: 'choice',
      question: 'Een nieuwssite: "82% van onze lezers is tegen het plan." Wat zegt dat over alle Nederlanders?',
      options: [
        { text: 'Weinig: alleen lezers die zelf willen stemmen doen mee', correct: true, why: 'Wie zich er druk over maakt, stemt vaker. En lezers van één site lijken op elkaar.' },
        { text: 'Dat $82\\%$ van alle Nederlanders tegen is', why: 'De stemmers zijn niet willekeurig gekozen.' },
        { text: 'Niets, want er deden te weinig mensen mee', why: 'Ook met heel veel stemmers blijft het een scheve selectie.' },
      ],
      explain: 'Bij een peiling vraag je eerst: wie is er gevraagd, en wie heeft geantwoord?',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `Een peiling kan er op twee manieren naast zitten:

- door **toeval**: dat wordt kleiner met meer mensen, ongeveer $\\tfrac{1}{\\sqrt{n}}$;
- door een **scheve selectie**: dat wordt níet kleiner met meer mensen.

Een kleine, willekeurige steekproef is beter dan een grote, scheve.`,
    },
  ],
};

const onderzoek: Lesson = {
  id: 'ci-onderzoek',
  title: 'Goed onderzoek herkennen',
  summary: 'Controlegroepen, loting en waarom één studie weinig zegt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Werkt de pil?',
      body: `Een nieuwe pil tegen griep. Van de mensen die hem namen, was $80\\%$ binnen een week beter. Werkt hij?

Dat weet je pas als je weet hoeveel mensen **zonder** pil binnen een week beter waren. Daarvoor heb je een **controlegroep** nodig.`,
    },
    {
      kind: 'choice',
      question: 'Zonder pil is ook $80\\%$ binnen een week beter. Wat zegt dat?',
      options: [
        { text: 'De pil lijkt niets te doen', correct: true, why: 'Met en zonder pil komt hetzelfde eruit.' },
        { text: 'De pil werkt bij $80\\%$ van de mensen', why: 'Die mensen waren ook zonder pil beter geworden.' },
      ],
      explain: 'Een uitkomst zegt pas iets als je hem kunt vergelijken.',
    },
    {
      kind: 'learn',
      title: 'Zelf kiezen',
      body: `In deze figuur doet de pil helemaal niets. Eerst kiezen de patiënten zelf of ze hem nemen. Mensen die zich fitter voelen, kiezen vaker de nieuwe pil.

Kijk naar het percentage dat beter wordt, en naar de conditie vooraf.`,
      widget: { type: 'loting', props: { way0: 'zelf' } },
    },
    {
      kind: 'choice',
      question: 'Waarom lijkt de pil te werken als patiënten zelf kiezen?',
      options: [
        { text: 'Fittere patiënten kozen vaker de pil, en fittere mensen worden sneller beter', correct: true, why: 'De groepen waren vooraf al verschillend.' },
        { text: 'De pil werkt toch een beetje', why: 'In deze figuur doet de pil echt niets.' },
        { text: 'Door toeval', why: 'Druk een paar keer op "nieuwe patiënten": het verschil blijft steeds terugkomen.' },
      ],
      explain: 'Een derde factor, conditie, zit achter zowel de keuze als de uitkomst.',
    },
    {
      kind: 'learn',
      title: 'Loten',
      body: `Laat het toeval beslissen wie de pil krijgt: **loten**. Dan komen fitte en minder fitte mensen ongeveer evenveel in beide groepen. Hetzelfde geldt voor jong en oud, rokers en niet-rokers, en alles wat je niet eens gemeten hebt.

Zet de figuur op loten: het verschil verdwijnt.`,
      widget: { type: 'loting', props: { way0: 'loten' } },
    },
    {
      kind: 'learn',
      title: 'Blind',
      body: `Wie weet dat hij een pil krijgt, voelt zich soms al beter: het **placebo-effect**. Daarom krijgt de controlegroep een neppil die er precies hetzelfde uitziet.

Weet ook de arts niet wie wat kreeg, dan heet het onderzoek **dubbelblind**.`,
    },
    {
      kind: 'choice',
      question: 'Waarom mag ook de arts niet weten wie de echte pil kreeg?',
      options: [
        { text: 'Anders beoordeelt de arts patiënten met de echte pil, zonder het te willen, gunstiger', correct: true, why: 'Verwachtingen kleuren wat je ziet, ook bij artsen.' },
        { text: 'Zodat de arts het niet kan doorvertellen', why: 'Het gaat erom dat de beoordeling eerlijk is.' },
        { text: 'Dat hoeft niet; alleen de patiënt moet het niet weten', why: 'Ook de arts kan zich laten beïnvloeden.' },
      ],
      explain: 'Dubbelblind beschermt tegen de verwachtingen van patiënten én onderzoekers.',
    },
    {
      kind: 'learn',
      title: 'Toevalstreffers',
      body: `Stel dat de pil echt niets doet. Toch "vindt" een onderzoek soms een effect, door toeval. Bij de gebruikelijke grens gebeurt dat in ongeveer $1$ op de $20$ onderzoeken.

Hieronder doen twintig onderzoekers elk een onderzoek. Druk een paar keer op "nieuwe onderzoeken".`,
      widget: { type: 'studies', props: {} },
    },
    {
      kind: 'input',
      question: 'Twintig onderzoeken naar een pil die niets doet. Elk heeft $5\\%$ kans op een toevallige "ontdekking". Hoeveel procent kans is er dat minstens één iets vindt? Rond af op een heel getal. (Typ gerust `100*(1-0.95^20)`.)',
      mode: 'number',
      answer: '100*(1-0.95^20)',
      tolerance: 0.01,
      unit: '%',
      hint: 'Reken eerst de kans uit dat géén enkel onderzoek iets vindt.',
      explain: 'Geen enkele treffer: $0{,}95^{20} \\approx 0{,}36$. Dus ongeveer $64\\%$ kans op minstens één toevalstreffer.',
    },
    {
      kind: 'learn',
      title: 'Chocola',
      body: `In 2015 zette journalist John Bohannon expres een slecht onderzoek op, met een handvol proefpersonen en achttien verschillende metingen. Eén meting kwam door toeval gunstig uit: chocola zou helpen bij afvallen.

Kranten en tijdschriften in meerdere landen namen het nieuws over. Bohannon wilde laten zien hoe makkelijk dat gaat.`,
    },
    {
      kind: 'choice',
      question: 'Je leest: "Onderzoek toont aan: koffie maakt slimmer." Wat wil je weten? Kies alle juiste.',
      multi: true,
      options: [
        { text: 'Hoeveel mensen er meededen', correct: true, why: 'Bij een handvol mensen is toeval groot.' },
        { text: 'Of er een controlegroep was, en of er geloot is', correct: true, why: 'Anders kan een derde factor het verschil verklaren.' },
        { text: 'Of andere onderzoeken hetzelfde vonden', correct: true, why: 'Eén onderzoek kan een toevalstreffer zijn.' },
        { text: 'Of de onderzoekers zelf koffie drinken', why: 'Dat zegt niets over de kwaliteit van het onderzoek.' },
      ],
      explain: 'Met deze drie vragen haal je de meeste zwakke onderzoeken eruit.',
    },
    {
      kind: 'learn',
      title: 'Eén onderzoek is geen bewijs',
      body: `Een goed resultaat komt in andere onderzoeken terug. Dat heet **herhalen**, of replicatie. Een **meta-analyse** zet alle onderzoeken naar dezelfde vraag op een rij.

Eén opvallend onderzoek is een begin, geen eindpunt.`,
    },
    {
      kind: 'order',
      question: 'Zet van zwak naar sterk bewijs.',
      items: [
        'Het verhaal van één persoon',
        'Een samenhang in gegevens',
        'Eén onderzoek met loting',
        'Meerdere onderzoeken met loting, samen bekeken',
      ],
      explain: 'Een verhaal kan toeval zijn, een samenhang kan een derde factor hebben, en één onderzoek kan een toevalstreffer zijn. Meerdere goede onderzoeken samen zijn het sterkst.',
    },
    {
      kind: 'learn',
      title: 'Wat je nu kunt',
      body: `Je weet nu welke vragen je stelt bij cijfers in het nieuws:

- Welk gemiddelde, en zijn er uitschieters?
- Waar begint de as, en waarom deze periode?
- Van hoeveel naar hoeveel?
- Derde factor, andersom of toeval?
- Zijn de groepen wel vergelijkbaar?
- Wie is er gevraagd, en hoeveel?
- Was er loting, en is het herhaald?`,
    },
  ],
};

export const cijfers: Course = {
  id: 'cijfers',
  track: 'wiskunde',
  title: 'Cijfers kritisch lezen',
  tagline: 'Gemiddelden, grafieken en onderzoeken: zo zie je wanneer cijfers misleiden.',
  description: 'Nieuws, reclame en beleid staan vol getallen. Deze cursus leert je ze lezen zoals een statisticus: wat een gemiddelde wel en niet zegt, hoe een grafiek kan misleiden zonder één fout getal, waarom samenhang nog geen oorzaak is en hoe een goed onderzoek eruitziet. Je hebt geen formules nodig; je leert vooral de juiste vragen stellen.',
  level: 'basis',
  art: 'bars',
  prereq: ['rekenen'],
  lessons: [gemiddelde, grafieken, risico, oorzaak, simpson, steekproef, onderzoek],
};
