import type { Course, Lesson } from '../../types';

// Differentiaalvergelijkingen: richtingsvelden, groei, Euler, trillingen, stelsels, chaos.

const richting: Lesson = {
  id: 'dv-richtingsvelden',
  title: 'Richtingsvelden',
  summary: 'Een differentiaalvergelijking als stroming.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'De natuur vertelt je de verandering',
      body: `Zet een kop hete koffie op tafel. Hoe heet is hij over tien minuten? Dat weet je niet meteen. Maar je weet wel iets anders: **hoe heter de koffie, hoe sneller hij afkoelt**.

Zo gaat het vaak. De natuur vertelt niet waar iets naartoe gaat, maar wel hoe snel het op dit moment verandert. Een regel over verandering heet een **differentiaalvergelijking**.`,
    },
    {
      kind: 'learn',
      title: 'Een ander soort onbekende',
      body: `Bij een gewone vergelijking zoek je een **getal**: $2y = 6$, dus $y = 3$.

Bij een differentiaalvergelijking zoek je een hele **functie**. Neem $y' = 2t$. Dat vraagt: welke functie $y(t)$ heeft op elk moment $t$ de helling $2t$?

Eén antwoord is $y = t^2$. De tijd schrijven we met $t$, en $y'$ is de helling: hoe snel $y$ op dat moment verandert.`,
    },
    {
      kind: 'choice',
      question: 'Welke functie is óók een oplossing van $y\' = 2t$?',
      options: [
        { text: '$y = t^2 + 5$', correct: true, why: 'Een getal erbij optellen schuift de grafiek omhoog. De helling blijft overal gelijk.' },
        { text: '$y = 2t$', why: 'De helling daarvan is overal $2$, niet $2t$.' },
        { text: '$y = 5t^2$', why: 'De helling daarvan is $10t$.' },
      ],
      explain: 'Er zijn dus oneindig veel oplossingen: $t^2$ plus een willekeurig getal. Om er één te kiezen heb je een **beginwaarde** nodig.',
    },
    {
      kind: 'input',
      question: 'Van $y\' = 2t$ zoek je de oplossing met $y(0) = 3$. Hoe groot is $y(2)$?',
      mode: 'number',
      answer: 7,
      explain: 'De oplossing is $y = t^2 + 3$, want bij $t = 0$ komt er $3$ uit. Dus $y(2) = 4 + 3 = 7$.',
    },
    {
      kind: 'learn',
      title: 'Streepjes tekenen',
      body: `Je kunt een differentiaalvergelijking **zien** zonder hem op te lossen. Kies een plek $(t, y)$, reken de helling uit en teken daar een klein streepje met die helling. Doe dat op heel veel plekken. Je krijgt een **richtingsveld**.

Een oplossing is een kromme die overal met de streepjes meeloopt, als een blaadje in een beek. Sleep de stip.`,
      widget: { type: 'richtingsveld', props: { f0: 'koffie' } },
    },
    {
      kind: 'input',
      question: 'Neem $y\' = t - y$. Welke helling heeft het streepje op de plek $t = 2$, $y = 0{,}5$?',
      mode: 'number',
      answer: 1.5,
      explain: '$2 - 0{,}5 = 1{,}5$: het streepje loopt daar steil omhoog.',
    },
    {
      kind: 'choice',
      question: 'In een richtingsveld hebben alle streepjes op dezelfde **hoogte** dezelfde helling, waar je ook kijkt van links naar rechts. Wat zegt dat?',
      options: [
        { text: 'De verandering hangt alleen van $y$ af, niet van de tijd', correct: true, why: 'Opschuiven naar rechts is later beginnen. Als dat niets uitmaakt, telt de tijd niet mee.' },
        { text: 'De verandering hangt alleen van de tijd af', why: 'Dan zouden de streepjes **onder elkaar** gelijk zijn. Kijk maar bij "Alleen de tijd telt".' },
        { text: 'Er verandert niets', why: 'Dan zouden alle streepjes plat liggen.' },
      ],
      explain: 'Veel natuurwetten zijn zo: koffie koelt om acht uur \'s ochtends op dezelfde manier af als \'s avonds.',
    },
    {
      kind: 'learn',
      title: 'Evenwicht',
      body: `Waar de helling $0$ is, verandert er niets. Begin je precies daar, dan blijf je daar. Zo'n waarde heet een **evenwicht**.

Kies "Groei met een grens". Daar zijn twee evenwichten: $y = 0$ en $y = 4$. Zet de stip er vlakbij en kijk wat er gebeurt.`,
      widget: { type: 'richtingsveld', props: { f0: 'grens' } },
    },
    {
      kind: 'input',
      question: 'Koffie volgt $y\' = 0{,}1 \\cdot (20 - y)$, met $y$ in graden. Bij welke temperatuur is er evenwicht?',
      mode: 'number',
      answer: 20,
      unit: '°C',
      explain: 'De helling is $0$ als $20 - y = 0$. Dat is de temperatuur van de kamer.',
    },
    {
      kind: 'choice',
      question: 'Een evenwicht heet **stabiel** als je er vanzelf naar terugkeert na een klein duwtje. Welk evenwicht in "Groei met een grens" is stabiel?',
      options: [
        { text: '$y = 4$', correct: true, why: 'Net eronder gaat het omhoog, net erboven omlaag. Beide kanten leiden terug naar $4$.' },
        { text: '$y = 0$', why: 'Net boven $0$ gaat het omhoog, dus van $0$ weg. Eén konijnenpaar is genoeg om de groei te starten.' },
        { text: 'Allebei', why: 'Zet de stip vlak boven $0$ en kijk waar hij heen gaat.' },
      ],
      explain: 'Denk aan een knikker: onder in een kom ligt hij stabiel, boven op een bal niet. Beide zijn evenwichten.',
    },
    {
      kind: 'choice',
      question: 'Kunnen twee verschillende oplossingen van dezelfde vergelijking elkaar **kruisen**?',
      options: [
        { text: 'Nee: op het kruispunt zou er maar één streepje zijn om te volgen', correct: true, why: 'Vanaf die plek is het vervolg helemaal vastgelegd, en het verleden ook. Dan zijn het dezelfde oplossing.' },
        { text: 'Ja, zo vaak als ze willen', why: 'Op een kruispunt zouden ze twee verschillende hellingen hebben, terwijl de vergelijking er maar één geeft.' },
        { text: 'Alleen in een evenwicht', why: 'Een oplossing kan een evenwicht wel steeds dichter naderen, maar komt er niet in eindige tijd aan.' },
      ],
      explain: 'Dit geldt voor alle vergelijkingen in deze cursus. (Bij heel onregelmatige functies kan het toch misgaan.)',
    },
    {
      kind: 'code',
      title: 'Stabiel of niet?',
      body: 'De functie `f(y)` geeft de helling bij waarde `y`. Schrijf `stabiel(f, e)` voor een evenwicht `e`. Kijk een klein stukje **eronder** (daar moet het omhooggaan) en een klein stukje **erboven** (daar moet het omlaaggaan).',
      lang: 'python',
      starter: `def stabiel(f, e):
    d = 0.001
    onder = f(e - d)
    boven = f(e + d)
    return True     # klopt dit altijd?

groei = lambda y: 0.3 * y * (4 - y)
print(stabiel(groei, 4), stabiel(groei, 0))
`,
      solution: `def stabiel(f, e):
    d = 0.001
    onder = f(e - d)
    boven = f(e + d)
    return onder > 0 and boven < 0

groei = lambda y: 0.3 * y * (4 - y)
print(stabiel(groei, 4), stabiel(groei, 0))
`,
      tests: [
        { name: 'de grens is stabiel', code: 'assert_equal(stabiel(lambda y: 0.3 * y * (4 - y), 4), True)' },
        { name: 'nul is niet stabiel', code: 'assert_equal(stabiel(lambda y: 0.3 * y * (4 - y), 0), False)' },
        { name: 'koffie', code: 'assert_equal(stabiel(lambda y: 0.1 * (20 - y), 20), True)' },
        { name: 'half stabiel telt niet', code: 'assert_equal(stabiel(lambda y: y * y, 0), False)' },
      ],
      hint: 'Omhoog betekent `onder > 0`, omlaag betekent `boven < 0`. Allebei moet kloppen.',
      explain: 'Bij de laatste test gaat het aan beide kanten omhoog: van onderen kom je naar $0$ toe, maar daarboven loop je weg.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **differentiaalvergelijking** vertelt hoe snel iets verandert. De oplossing is een functie.
- Er zijn veel oplossingen. De **beginwaarde** kiest er één.
- In een **richtingsveld** zie je de hellingen, en volgen de oplossingen de streepjes.
- Een **evenwicht** is een waarde waar niets verandert. Het is **stabiel** als je er vanzelf naar terugkeert.`,
    },
  ],
};

const groei: Lesson = {
  id: 'dv-groei',
  title: 'Exponentiële groei en verval',
  summary: '$y\' = ky$ en zijn oplossingen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Meer geeft meer',
      body: `Honderd bacteriën krijgen in een uur samen meer nakomelingen dan tien. Twee keer zoveel bacteriën groeien twee keer zo snel. De groei is dus een vast deel van **wat er al is**:

$$y' = k \\cdot y$$

Dit is de belangrijkste differentiaalvergelijking die er bestaat. Hij beschrijft bacteriën, spaargeld en radioactief verval.`,
    },
    {
      kind: 'learn',
      title: 'De oplossing',
      body: `Je zoekt een functie waarvan de helling $k$ keer zichzelf is. Die ken je: de helling van $e^{t}$ is $e^{t}$, en met de kettingregel is de helling van $e^{kt}$ gelijk aan $k \\cdot e^{kt}$. Precies wat er moet staan.

Met een beginwaarde $y(0)$ ervoor is dat de hele oplossing:

$$y(t) = y(0) \\cdot e^{kt}$$`,
    },
    {
      kind: 'input',
      question: 'Los op: $y\' = 3y$ met $y(0) = 5$. Geef $y$ als formule in $t$.',
      mode: 'expr',
      answer: '5*exp(3t)',
      vars: ['t'],
      hint: 'Schrijf een e-macht als e^(3t).',
      explain: '$y = 5e^{3t}$. Controle: de helling is $15e^{3t}$, en dat is $3$ keer $y$.',
    },
    {
      kind: 'learn',
      title: 'Verdubbelen op vaste tijden',
      body: `Schuif aan $k$. De stippellijnen staan steeds even ver uit elkaar, en bij elke lijn is de hoeveelheid **verdubbeld**. Het maakt niet uit hoeveel er al is.

Maak $k$ negatief. Dan wordt het **verval**, en halveert de hoeveelheid op vaste tijden.`,
      widget: { type: 'groeiverval', props: { mode0: 'macht' } },
    },
    {
      kind: 'input',
      question: 'De verdubbelingstijd $T$ volgt uit $e^{kT} = 2$, dus $T = \\frac{\\ln 2}{k}$. Een bedrag groeit met $k = 0{,}07$ per jaar. Na hoeveel jaar is het verdubbeld? (Eén cijfer achter de komma.)',
      mode: 'number',
      answer: 'ln(2)/0.07',
      tolerance: 0.01,
      unit: 'jaar',
      explain: '$\\frac{0{,}693}{0{,}07} \\approx 9{,}9$ jaar. Vuistregel: deel $70$ door het percentage.',
    },
    {
      kind: 'learn',
      title: 'De klok in een oud bot',
      body: `Elk levend wezen bevat een klein beetje radioactieve koolstof: **C-14**. Na de dood komt er niets meer bij en vervalt het. Elke $5730$ jaar **halveert** de hoeveelheid. Dat heet de **halveringstijd**.

Meet hoeveel er nog over is, en je weet hoe oud een bot of een stuk hout is. Willard Libby kreeg daar in $1960$ de Nobelprijs voor.`,
    },
    {
      kind: 'input',
      question: 'In een stuk hout zit nog $25\\%$ van de C-14. Hoe oud is het?',
      mode: 'number',
      answer: 11460,
      unit: 'jaar',
      explain: '$25\\%$ is een helft van een helft: twee halveringstijden. $2 \\cdot 5730 = 11\\,460$ jaar.',
    },
    {
      kind: 'learn',
      title: 'Zelf de oplossing vinden',
      body: `Hoe kom je aan die e-macht als je hem niet kent? Schrijf $y' = \\frac{dy}{dt}$ en zet alles met $y$ links en alles met $t$ rechts:

$$\\frac{dy}{dt} = ky \\quad\\Rightarrow\\quad \\frac{1}{y}\\,dy = k\\,dt$$

Neem aan beide kanten de integraal:

$$\\ln y = kt + c \\quad\\Rightarrow\\quad y = e^{c} \\cdot e^{kt}$$

Deze truc heet **scheiden van variabelen**. (Hier is $y$ positief.)`,
    },
    {
      kind: 'choice',
      question: 'Bij welke vergelijking kun je $y$ en $t$ op deze manier scheiden?',
      options: [
        { text: '$y\' = t \\cdot y$', correct: true, why: 'Deel door $y$: $\\frac{1}{y}\\,dy = t\\,dt$. Links alleen $y$, rechts alleen $t$.' },
        { text: '$y\' = t + y$', why: 'Door de plus krijg je $y$ niet los van $t$. Hiervoor is een andere truc nodig.' },
        { text: '$y\' = \\sin(t \\cdot y)$', why: 'De $t$ en $y$ zitten samen in de sinus opgesloten.' },
      ],
      explain: 'Scheiden lukt als de rechterkant een product is van iets met $t$ en iets met $y$.',
    },
    {
      kind: 'learn',
      title: 'Terug naar de koffie',
      body: `Koffie koelt af tot de temperatuur van de kamer, niet tot $0$. Kijk daarom naar het **verschil** met de kamer. Dát verschil vervalt exponentieel:

$$y' = -k\\,(y - 20)$$

Na elke vaste tijd is het verschil gehalveerd. Isaac Newton beschreef dit al rond $1700$.`,
      widget: { type: 'groeiverval', props: { mode0: 'koffie' } },
    },
    {
      kind: 'input',
      question: 'Koffie van $80$ graden staat in een kamer van $20$ graden. Na $10$ minuten is hij $50$ graden. Hoe warm is hij na $20$ minuten?',
      mode: 'number',
      answer: 35,
      unit: '°C',
      hint: 'Reken met het verschil met de kamer: eerst $60$, dan $30$, dan …',
      explain: 'Het verschil gaat van $60$ naar $30$ naar $15$. De koffie is dus $20 + 15 = 35$ graden.',
    },
    {
      kind: 'learn',
      title: 'Niets groeit eeuwig',
      body: `Een kolonie bacteriën die blijft verdubbelen, zou binnen een paar dagen de hele aarde bedekken. In het echt raakt het voedsel op. Er is een **grens** $M$:

$$y' = k\\,y\\left(1 - \\frac{y}{M}\\right)$$

Is $y$ klein, dan staat er bijna $ky$: gewone groei. Komt $y$ in de buurt van $M$, dan wordt de factor tussen haakjes bijna $0$ en stopt de groei. Je krijgt een **S-kromme**.`,
      widget: { type: 'groeiverval', props: { mode0: 'grens' } },
    },
    {
      kind: 'input',
      question: 'In een vijver is plaats voor $1000$ vissen. Bij hoeveel vissen groeit de groep het **snelst**?',
      mode: 'number',
      answer: 500,
      hint: 'De groei is $y \\cdot (1 - y/1000)$. Dat is een bergparabool met nulpunten $0$ en $1000$.',
      explain: 'De top van de parabool ligt precies in het midden. Bij weinig vissen zijn er te weinig ouders, bij veel vissen is er te weinig ruimte.',
    },
    {
      kind: 'code',
      title: 'Hoe oud is dit bot?',
      body: 'Schrijf `leeftijd(deel)`: `deel` is welk deel van de C-14 nog over is, bijvoorbeeld `0.25`. Los $0{,}5^{\\,t / 5730} =$ `deel` op. Gebruik `math.log2`.',
      lang: 'python',
      starter: `import math

def leeftijd(deel):
    halveringen = 1     # hoe vaak is het gehalveerd?
    return 5730 * halveringen

print(leeftijd(0.25))
`,
      solution: `import math

def leeftijd(deel):
    halveringen = -math.log2(deel)
    return 5730 * halveringen

print(leeftijd(0.25))
`,
      tests: [
        { name: 'een kwart over', code: 'assert abs(leeftijd(0.25) - 11460) < 1e-6' },
        { name: 'alles nog over', code: 'assert abs(leeftijd(1)) < 1e-9' },
        { name: 'een tiende over', code: 'assert abs(leeftijd(0.1) - 19034.65) < 0.1' },
      ],
      hint: '`math.log2(0.25)` is $-2$: twee keer halveren. Het minteken moet eraf.',
      explain: 'Na ongeveer $50\\,000$ jaar is er zo weinig C-14 over dat je het bijna niet meer kunt meten. Voor dinosauriërs heb je andere klokken nodig.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- $y' = ky$ heeft als oplossing $y = y(0)\\,e^{kt}$.
- Verdubbelen of halveren duurt steeds even lang: $\\frac{\\ln 2}{|k|}$.
- **Scheiden van variabelen**: alles met $y$ links, alles met $t$ rechts, en integreren.
- Bij koffie vervalt het **verschil** met de kamer.
- Met een grens erbij wordt groei een **S-kromme**, het steilst halverwege.`,
    },
  ],
};

const euler: Lesson = {
  id: 'dv-euler',
  title: 'De methode van Euler',
  summary: 'Numeriek oplossen in een paar regels code.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Meestal is er geen formule',
      body: `Voor $y' = ky$ vonden we een mooie formule. Dat is een uitzondering. Voor het weer, een raket of een epidemie bestaat zo'n formule bijna nooit.

Toch kun je de toekomst uitrekenen. Je weet waar je bent, en de vergelijking vertelt welke kant je op gaat. Dus zet je een klein stapje. Dan kijk je opnieuw.`,
    },
    {
      kind: 'learn',
      title: 'Eén stapje',
      body: `Doe alsof de helling even gelijk blijft. In een stapje van lengte $h$ verander je dan met $h$ keer de helling:

$$y_{\\text{nieuw}} = y + h \\cdot y'$$

Dat is alles. Leonhard Euler schreef het in $1768$ op, lang voordat er computers waren.`,
    },
    {
      kind: 'input',
      question: 'Neem $y\' = y$ met $y(0) = 1$ en stapgrootte $h = 0{,}5$. Hoe groot is $y$ na één stap?',
      mode: 'number',
      answer: 1.5,
      explain: 'De helling is $y = 1$. Dus $1 + 0{,}5 \\cdot 1 = 1{,}5$.',
    },
    {
      kind: 'input',
      question: 'En na nog een stap?',
      mode: 'number',
      answer: 2.25,
      hint: 'De helling is nu $1{,}5$.',
      explain: '$1{,}5 + 0{,}5 \\cdot 1{,}5 = 2{,}25$. Je staat nu op $t = 1$. Het echte antwoord is $e \\approx 2{,}718$.',
    },
    {
      kind: 'learn',
      title: 'Meer stapjes',
      body: `Rood is de wandeling van Euler, blauw is de echte oplossing. Zet meer stappen en kijk hoe het rood naar het blauw kruipt.`,
      widget: { type: 'eulerstap', props: { p0: 'groei' } },
    },
    {
      kind: 'choice',
      question: 'Waarom zit de rode lijn hier steeds **onder** de blauwe?',
      options: [
        { text: 'De helling wordt tijdens elke stap groter, maar Euler gebruikt de helling van het begin', correct: true, why: 'De echte kromme buigt omhoog. Euler merkt dat pas bij de volgende stap.' },
        { text: 'Er zit een rekenfout in', why: 'De sommen kloppen. De aanname "de helling blijft even gelijk" klopt niet helemaal.' },
        { text: 'Euler zit altijd onder de echte oplossing', why: 'Bij een kromme die omlaag buigt, zit hij er juist boven.' },
      ],
      explain: 'De fout komt dus van de kromming. Hoe kleiner de stap, hoe minder de helling onderweg verandert.',
    },
    {
      kind: 'learn',
      title: 'Hoe snel wordt het beter?',
      body: `Zo groot is de fout aan het eind, bij $t = 3$:

| stappen | fout |
| --- | --- |
| $10$ | $6{,}30$ |
| $20$ | $3{,}72$ |
| $40$ | $2{,}04$ |

Twee keer zoveel stappen geeft ongeveer een **twee** keer zo kleine fout. Dat is eerlijk, maar traag.`,
    },
    {
      kind: 'input',
      question: 'Bij een ander probleem is de fout $0{,}2$ met $100$ stappen. Hoe groot is hij ongeveer met $400$ stappen?',
      mode: 'number',
      answer: 0.05,
      tolerance: 0.02,
      explain: 'Vier keer zoveel stappen, dus vier keer zo klein: $0{,}2 / 4 = 0{,}05$.',
    },
    {
      kind: 'learn',
      title: 'Kijk eerst halverwege',
      body: `Een slimme verbetering: zet eerst een **proefstap** van een halve $h$. Kijk welke helling daar geldt. Ga dan terug, en zet de hele stap met díe helling.

De helling in het midden is een veel betere schatting voor de hele stap. Kies "Midden" in de figuur en vergelijk de fout.`,
      widget: { type: 'eulerstap', props: { p0: 'groei' } },
    },
    {
      kind: 'input',
      question: 'Doe één middenstap voor $y\' = y$ met $y(0) = 1$ en $h = 1$. De proefstap komt uit op $1{,}5$. Waar eindig je?',
      mode: 'number',
      answer: 2.5,
      explain: 'De helling in het midden is $1{,}5$. Dus $1 + 1 \\cdot 1{,}5 = 2{,}5$. Gewone Euler geeft $2$, en het echte antwoord is $2{,}718$.',
    },
    {
      kind: 'learn',
      title: 'Kwadratisch beter',
      body: `Met de middenmethode wordt de fout bij twee keer zoveel stappen ongeveer **vier** keer zo klein: $0{,}71$, dan $0{,}20$, dan $0{,}05$.

Met nog meer proefstappen gaat het nog sneller. De bekendste methode, **Runge-Kutta 4**, kijkt vier keer per stap. Dan maakt twee keer zoveel stappen de fout ongeveer zestien keer zo klein. De bewegende figuren in deze cursus rekenen daarmee.`,
    },
    {
      kind: 'learn',
      title: 'Als het ontploft',
      body: `Neem $y' = -3y$. De echte oplossing zakt rustig naar $0$. Zet het aantal stappen eens op $3$, zodat $h = 1$. En schuif dan langzaam omhoog.`,
      widget: { type: 'eulerstap', props: { p0: 'daling' } },
    },
    {
      kind: 'input',
      question: 'Bij $y\' = -3y$, $y(0) = 1$ en $h = 1$: wat geeft de eerste Euler-stap?',
      mode: 'number',
      answer: -2,
      explain: '$1 + 1 \\cdot (-3) = -2$. Je schiet ver door de nul heen. De volgende stappen zijn $4$, $-8$, $16$, …',
    },
    {
      kind: 'choice',
      question: 'Een simulatie geeft ineens enorme getallen die heen en weer springen. Wat probeer je als eerste?',
      options: [
        { text: 'Een kleinere stapgrootte', correct: true, why: 'Bij $y\' = -3y$ gaat het goed zodra $h$ kleiner is dan $\\frac{2}{3}$. Te grote stappen schieten door.' },
        { text: 'Een grotere stapgrootte, dan is het sneller klaar', why: 'Dan schiet hij nog verder door.' },
        { text: 'De natuur is blijkbaar onvoorspelbaar', why: 'De echte oplossing zakt rustig naar nul. De methode is hier het probleem, niet de natuur.' },
      ],
      explain: 'Vuistregel: halveer de stap en reken opnieuw. Verandert het antwoord bijna niet, dan mag je het vertrouwen.',
    },
    {
      kind: 'code',
      title: 'Euler in vijf regels',
      body: 'Schrijf `euler(f, y, t, h, n)`: zet `n` stappen van grootte `h`, beginnend op tijd `t` met waarde `y`. De helling is `f(t, y)`. Geef de laatste `y`.',
      lang: 'python',
      starter: `def euler(f, y, t, h, n):
    for _ in range(n):
        helling = f(t, y)
        # werk y bij, en daarna t
    return y

print(euler(lambda t, y: y, 1, 0, 0.5, 2))
`,
      solution: `def euler(f, y, t, h, n):
    for _ in range(n):
        helling = f(t, y)
        y = y + h * helling
        t = t + h
    return y

print(euler(lambda t, y: y, 1, 0, 0.5, 2))
`,
      tests: [
        { name: 'twee stappen', code: 'assert_equal(euler(lambda t, y: y, 1, 0, 0.5, 2), 2.25)' },
        { name: 'de tijd telt mee', code: 'assert_equal(euler(lambda t, y: 2 * t, 3, 0, 0.5, 4), 6.0)' },
        { name: 'veel stappen', code: 'import math\nassert abs(euler(lambda t, y: y, 1, 0, 0.0001, 10000) - math.e) < 0.001' },
      ],
      hint: 'Bereken eerst de helling, dan pas `y` en `t`. De volgorde maakt uit.',
      explain: 'Met deze paar regels kun je in principe elke gewone differentiaalvergelijking aan. De rest is verfijning.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Euler**: $y_{\\text{nieuw}} = y + h \\cdot y'$, steeds opnieuw.
- De fout halveert als je de stap halveert.
- Eerst halverwege kijken maakt de fout veel kleiner: per halvering vier keer.
- Te grote stappen kunnen de berekening laten **ontploffen**. Halveer de stap om te controleren.`,
    },
  ],
};

const oscillator: Lesson = {
  id: 'dv-oscillator',
  title: 'De harmonische oscillator',
  summary: 'Veren, slingers en complexe exponenten.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Alles trilt',
      body: `Een gitaarsnaar, een schommel, een brug in de wind, atomen in een kristal: ze trillen allemaal. En bijna altijd met dezelfde vergelijking.

De reden is eenvoudig. Trek je iets een beetje uit zijn evenwicht, dan is er een kracht die het **terugtrekt**. Hoe verder weg, hoe harder.`,
    },
    {
      kind: 'learn',
      title: 'De veer',
      body: `Hang een blok met massa $m$ aan een veer. Noem $u$ de uitwijking uit de ruststand. De kracht is $-ku$: een minteken, want hij wijst terug.

Newton zegt: kracht is massa keer versnelling. En versnelling is de verandering van de snelheid, dus de **tweede** afgeleide $u''$:

$$m\\,u'' = -k\\,u$$`,
    },
    {
      kind: 'learn',
      title: 'Kijk ernaar',
      body: `Laat het blok trillen. Maak de massa groter, en daarna de veer stijver. Laat de demping nog even op $0$ staan.`,
      widget: { type: 'veer', props: { c0: 0 } },
    },
    {
      kind: 'choice',
      question: 'We zoeken een functie waarvan de tweede afgeleide **min zichzelf** is: $u\'\' = -u$. Welke past?',
      options: [
        { text: '$u = \\cos t$', correct: true, why: 'Eén keer afleiden geeft $-\\sin t$, nog een keer $-\\cos t$. Dat is min zichzelf.' },
        { text: '$u = e^{t}$', why: 'De tweede afgeleide is $e^{t}$: **plus** zichzelf. Dat groeit weg in plaats van terug te komen.' },
        { text: '$u = t^2$', why: 'De tweede afgeleide is $2$. Dat lijkt niet op $-t^2$.' },
      ],
      explain: 'Ook $\\sin t$ past. Daarom zie je overal in de natuur sinusgolven.',
    },
    {
      kind: 'learn',
      title: 'Hoe snel trilt hij?',
      body: `Probeer $u = \\cos(\\omega t)$. Twee keer afleiden geeft $-\\omega^2 \\cos(\\omega t)$. Vul in: $-m\\omega^2 = -k$, dus

$$\\omega = \\sqrt{\\frac{k}{m}} \\qquad T = \\frac{2\\pi}{\\omega}$$

$T$ is de **trillingstijd**: hoe lang één slag duurt. Een stijvere veer trilt sneller, een zwaarder blok langzamer. Hoe ver je hem uitrekt, maakt **niets** uit.`,
    },
    {
      kind: 'input',
      question: 'Los op: $u\'\' = -9u$. Hoe groot is $\\omega$?',
      mode: 'number',
      answer: 3,
      explain: '$\\omega^2 = 9$, dus $\\omega = 3$. Bijvoorbeeld $u = \\cos 3t$.',
    },
    {
      kind: 'input',
      question: 'Je maakt de massa **vier** keer zo groot. Hoeveel keer zo lang duurt één slag?',
      mode: 'number',
      answer: 2,
      explain: '$T = 2\\pi\\sqrt{m/k}$. Een factor $4$ onder de wortel wordt een factor $2$. Controleer het in de figuur: van $1$ naar $4$ kg.',
    },
    {
      kind: 'learn',
      title: 'De slinger',
      body: `Een slinger met lengte $L$ volgt bijna dezelfde vergelijking. Voor kleine uitslagen is

$$u'' = -\\frac{g}{L}\\,u \\qquad T = 2\\pi\\sqrt{\\frac{L}{g}}$$

met $g \\approx 9{,}81$ m/s². De massa valt eruit! Een kind en een volwassene op dezelfde schommel gaan ongeveer even snel heen en weer.`,
    },
    {
      kind: 'input',
      question: 'Hoe lang duurt één slag (heen en terug) van een slinger van $1$ meter? (Eén cijfer achter de komma.)',
      mode: 'number',
      answer: '2*pi*sqrt(1/9.81)',
      tolerance: 0.01,
      unit: 's',
      explain: '$2\\pi\\sqrt{1/9{,}81} \\approx 2{,}0$ seconde. Heen duurt dus één tel. Daarom hebben veel staande klokken een slinger van ongeveer een meter.',
    },
    {
      kind: 'learn',
      title: 'Eén sleutel voor alle sloten',
      body: `Er is een truc die altijd werkt: **probeer** $u = e^{\\lambda t}$. Elke afgeleide levert een factor $\\lambda$ op. Bij $u'' = -u$ krijg je

$$\\lambda^2 = -1 \\quad\\Rightarrow\\quad \\lambda = \\pm i$$

Een e-macht met een imaginair getal is een draaiing: $e^{it} = \\cos t + i\\sin t$. De trilling komt er vanzelf uit. Een differentiaalvergelijking is zo een gewone vergelijking geworden.`,
    },
    {
      kind: 'learn',
      title: 'Met demping',
      body: `Echte trillingen sterven uit door wrijving. Die is evenredig met de snelheid: $u'' + c\\,u' + k\\,u = 0$ (met $m = 1$). Probeer weer $e^{\\lambda t}$. Neem $c = 2$ en $k = 10$:

$$\\lambda^2 + 2\\lambda + 10 = 0 \\quad\\Rightarrow\\quad \\lambda = -1 \\pm 3i$$

Het getal vertelt alles. Het **reële** deel $-1$ zegt: het dooft uit als $e^{-t}$. Het **imaginaire** deel $3$ zegt: het trilt met $\\omega = 3$.`,
    },
    {
      kind: 'choice',
      question: 'Bij een andere veer vind je $\\lambda = -0{,}1 \\pm 5i$. Wat zie je?',
      options: [
        { text: 'Snelle trillingen die heel langzaam uitdoven', correct: true, why: '$5$ is de trilling, $-0{,}1$ is het langzame uitdoven.' },
        { text: 'Langzame trillingen die snel uitdoven', why: 'Je hebt de twee getallen verwisseld.' },
        { text: 'Trillingen die steeds groter worden', why: 'Dan zou het reële deel positief moeten zijn.' },
      ],
      explain: 'Zo klinkt een bel: snel trillen, lang naklinken.',
    },
    {
      kind: 'learn',
      title: 'Drie soorten',
      body: `Schuif de demping langzaam omhoog.

- **Weinig**: hij trilt en dooft uit.
- **Precies genoeg**: hij keert zo snel mogelijk terug, zonder door te schieten. Dat gebeurt bij $c = 2\\sqrt{km}$.
- **Te veel**: hij kruipt traag terug, als door stroop.`,
      widget: { type: 'veer', props: { c0: 1 } },
    },
    {
      kind: 'choice',
      question: 'Je ontwerpt een deur die vanzelf dichtvalt. Welke demping kies je?',
      options: [
        { text: 'Ongeveer precies genoeg', correct: true, why: 'Dan gaat hij vlot dicht en slaat hij niet door.' },
        { text: 'Zo weinig mogelijk', why: 'Dan klapt de deur heen en weer, zoals de deurtjes van een saloon.' },
        { text: 'Zo veel mogelijk', why: 'Dan duurt het een eeuwigheid voordat hij dicht is.' },
      ],
      explain: 'Ook schokdempers van een auto zitten daar in de buurt.',
    },
    {
      kind: 'learn',
      title: 'Duwen op het goede moment',
      body: `Duw een schommel steeds op het juiste moment, en hij gaat hoger en hoger, ook met kleine duwtjes. Duw je in het verkeerde ritme, dan werk je hem de helft van de tijd tegen.

Een duw in het **eigen ritme** heet **resonantie**. Een radio gebruikt dat om één zender uit alle andere te vissen. En het is waarom je een glas kunt laten zingen met een natte vinger.`,
    },
    {
      kind: 'code',
      title: 'Een veer simuleren',
      body: 'De veer heeft twee getallen: de uitwijking `u` en de snelheid `v`. Per stap verandert `v` met `h * (-k * u)` en `u` met `h * v`. Schrijf `veer(u, v, k, h, n)` en geef het paar `(u, v)` na `n` stappen. Werk **eerst** `v` bij en gebruik daarna de **nieuwe** `v` voor `u`.',
      lang: 'python',
      starter: `def veer(u, v, k, h, n):
    for _ in range(n):
        # eerst de snelheid, dan de plek
        pass
    return (u, v)

print(veer(1, 0, 1, 0.01, 628))
`,
      solution: `def veer(u, v, k, h, n):
    for _ in range(n):
        v = v + h * (-k * u)
        u = u + h * v
    return (u, v)

print(veer(1, 0, 1, 0.01, 628))
`,
      tests: [
        { name: 'één stap', code: 'u, v = veer(1, 0, 1, 0.1, 1)\nassert abs(v + 0.1) < 1e-12 and abs(u - 0.99) < 1e-12' },
        { name: 'na een hele slag weer terug', code: 'u, v = veer(1, 0, 1, 0.01, 628)\nassert abs(u - 1) < 0.01 and abs(v) < 0.02' },
        { name: 'na honderd slagen nog even groot', code: 'u, v = veer(1, 0, 1, 0.01, 62832)\nassert 0.97 < (u*u + v*v) ** 0.5 < 1.03' },
      ],
      hint: 'Twee regels: `v = v + h * (-k * u)` en dan `u = u + h * v`.',
      explain: 'Gebruik je de oude `v`, dan wordt de trilling bij elke stap een beetje groter en ontploft hij uiteindelijk. De volgorde omdraaien lost dat op. Spelletjes en planeetsimulaties gebruiken deze truc.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een terugtrekkende kracht geeft $u'' = -\\omega^2 u$, met sinusgolven als oplossing.
- De trillingstijd hangt niet af van hoe ver je uitrekt: $T = 2\\pi\\sqrt{m/k}$.
- **Probeer** $e^{\\lambda t}$: het reële deel van $\\lambda$ is uitdoven of groeien, het imaginaire deel is trillen.
- Demping kent drie soorten: te weinig, precies genoeg, te veel.
- Duwen in het eigen ritme geeft **resonantie**.`,
    },
  ],
};

const stelsels: Lesson = {
  id: 'dv-stelsels',
  title: 'Stelsels en eigenwaarden',
  summary: 'Roofdier en prooi, en de stabiliteit van evenwichten.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Alles hangt aan elkaar',
      body: `Op een eiland leven konijnen en vossen. Meer konijnen betekent meer eten voor de vossen. Meer vossen betekent minder konijnen. Je kunt de één niet begrijpen zonder de ander.

Dan heb je **twee** vergelijkingen tegelijk nodig: een **stelsel**.`,
    },
    {
      kind: 'learn',
      title: 'De regels van het eiland',
      body: `Noem $K$ het aantal konijnen en $V$ het aantal vossen (in honderden).

$$\\begin{aligned} K' &= K - 0{,}5\\,K V \\\\ V' &= 0{,}25\\,K V - 0{,}5\\,V \\end{aligned}$$

- Zonder vossen groeien de konijnen vanzelf ($K$).
- Zonder konijnen sterven de vossen uit ($-0{,}5V$).
- $KV$ telt de **ontmoetingen**: slecht voor de één, goed voor de ander.`,
    },
    {
      kind: 'choice',
      question: 'Waarom staat er $K \\cdot V$ en niet $K + V$ voor de ontmoetingen?',
      options: [
        { text: 'Elk konijn kan elke vos tegenkomen', correct: true, why: 'Twee keer zoveel vossen én twee keer zoveel konijnen geeft vier keer zoveel ontmoetingen.' },
        { text: 'Omdat het makkelijker rekent', why: 'Plus rekent juist makkelijker. Maar dan zouden er ook ontmoetingen zijn als er geen vossen zijn.' },
        { text: 'Omdat vossen meerdere konijnen eten', why: 'Dat zit in de getallen $0{,}5$ en $0{,}25$, niet in het maalteken.' },
      ],
      explain: 'Is één van de twee $0$, dan is het product $0$: geen ontmoetingen. Dezelfde term zit in modellen van epidemieën.',
    },
    {
      kind: 'learn',
      title: 'Rondjes in het vlak',
      body: `Teken konijnen naar rechts en vossen omhoog. Elk moment is dan één **punt**, en de tijd trekt een spoor. Zo'n plaatje heet een **faseplaatje**.

Volg de kleine stip die meeloopt. Kijk daaronder hoe de twee golven bij elkaar horen.`,
      widget: { type: 'jagers', props: {} },
    },
    {
      kind: 'choice',
      question: 'Welke piek komt steeds het **eerst**?',
      options: [
        { text: 'Die van de konijnen', correct: true, why: 'Eerst zijn er veel konijnen. Daardoor groeien de vossen. Dan nemen de konijnen af, en pas daarna de vossen.' },
        { text: 'Die van de vossen', why: 'Vossen kunnen pas toenemen als er genoeg te eten is.' },
        { text: 'Ze pieken tegelijk', why: 'Kijk naar de onderste grafiek: de toppen liggen naast elkaar, niet onder elkaar.' },
      ],
      explain: 'De jager loopt altijd achter zijn prooi aan, ook in de statistieken.',
    },
    {
      kind: 'input',
      question: 'In het evenwicht verandert er niets. Uit $K - 0{,}5KV = 0$ volgt (met $K \\ne 0$) hoeveel $V$ is. Hoeveel?',
      mode: 'number',
      answer: 2,
      hint: 'Deel door $K$: $1 - 0{,}5V = 0$.',
      explain: '$V = 2$, dus $200$ vossen. Uit de tweede regel volgt $0{,}25K = 0{,}5$, dus ook $K = 2$. Dat is de groene stip.',
    },
    {
      kind: 'learn',
      title: 'Het raadsel van de haaien',
      body: `Tijdens de Eerste Wereldoorlog werd er in de Adriatische Zee weinig gevist. Daarna bleek het aandeel **haaien** en andere roofvissen flink gestegen. De bioloog Umberto D'Ancona vroeg de wiskundige Vito Volterra waarom.

Volterra vond dit stelsel. Vissen doodt prooi én jager. Reken je dat door, dan verschuift het evenwicht in het voordeel van de **prooi**. Stop je met vissen, dan profiteren de jagers. De Amerikaan Alfred Lotka had dezelfde vergelijkingen kort daarvoor gevonden.`,
    },
    {
      kind: 'learn',
      title: 'Zoom in op een evenwicht',
      body: `Heel dicht bij een evenwicht lijkt elk stelsel op een **lineair** stelsel, net zoals een kromme van dichtbij op een rechte lijn lijkt. Zo'n lineair stelsel schrijf je met een matrix:

$$\\begin{pmatrix} x' \\\\ y' \\end{pmatrix} = A \\begin{pmatrix} x \\\\ y \\end{pmatrix}$$

Er zijn maar een paar soorten. Bekijk ze alle vijf en sleep de ring.`,
      widget: { type: 'stelsel', props: { s0: 'put' } },
    },
    {
      kind: 'learn',
      title: 'Eigenrichtingen zijn rechte wegen',
      body: `De blauwe lijnen zijn bijzonder. Begin je op zo'n lijn, dan blijf je erop. Dat zijn de **eigenvectoren** uit de lineaire algebra: $A\\vec v = \\lambda \\vec v$. De verandering wijst precies langs de lijn zelf.

Op die lijn geldt dus gewoon $x' = \\lambda x$, en dat ken je: $e^{\\lambda t}$. De **eigenwaarde** $\\lambda$ zegt wat er gebeurt:

- negatief: je loopt naar het midden;
- positief: je loopt weg.`,
    },
    {
      kind: 'choice',
      question: 'Een stelsel heeft eigenwaarden $2$ en $-3$. Welk plaatje hoort erbij?',
      options: [
        { text: 'Een zadel', correct: true, why: 'Langs de ene lijn ga je weg ($2$), langs de andere kom je eraan ($-3$).' },
        { text: 'Een put', why: 'Dan moeten beide eigenwaarden negatief zijn.' },
        { text: 'Een spiraal', why: 'Een spiraal hoort bij complexe eigenwaarden. Deze zijn gewoon reëel.' },
      ],
      explain: 'Een zadel is niet stabiel: het kleinste duwtje opzij groeit als $e^{2t}$.',
    },
    {
      kind: 'input',
      question: 'Van de matrix $\\begin{pmatrix} 0 & 1 \\\\ -2 & -3 \\end{pmatrix}$ volgen de eigenwaarden uit $\\lambda^2 + 3\\lambda + 2 = 0$. Wat is de **grootste** van de twee?',
      mode: 'number',
      answer: -1,
      explain: '$(\\lambda + 1)(\\lambda + 2) = 0$, dus $-1$ en $-2$. Beide negatief: een put, dus een stabiel evenwicht.',
    },
    {
      kind: 'choice',
      question: 'De eigenwaarden zijn $0{,}2 \\pm 2i$. Wat doet het stelsel?',
      options: [
        { text: 'Het draait en spiraalt naar buiten', correct: true, why: 'Het imaginaire deel $2$ geeft de draaiing. Het reële deel $0{,}2$ is positief, dus het groeit.' },
        { text: 'Het draait en spiraalt naar binnen', why: 'Dan moet het reële deel negatief zijn.' },
        { text: 'Het draait in een vaste kring', why: 'Dat gebeurt alleen als het reële deel precies $0$ is.' },
      ],
      explain: 'Net als bij de veer: reëel is groeien of doven, imaginair is draaien.',
    },
    {
      kind: 'learn',
      title: 'De snelle test',
      body: `Je hoeft de eigenwaarden niet eens uit te rekenen. Van een matrix $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is het **spoor** $a + d$ de som van de eigenwaarden, en de **determinant** $ad - bc$ hun product.

- determinant negatief: verschillende tekens, dus een **zadel**;
- determinant positief en spoor negatief: **stabiel**;
- determinant positief en spoor positief: **niet stabiel**.`,
    },
    {
      kind: 'code',
      title: 'Welk soort evenwicht?',
      body: 'Schrijf `soort(a, b, c, d)` met de snelle test. Geef `"zadel"`, `"stabiel"`, `"onstabiel"`, of `"grensgeval"` als de determinant of het spoor precies $0$ is.',
      lang: 'python',
      starter: `def soort(a, b, c, d):
    spoor = a + d
    det = a * d - b * c
    if det < 0:
        return "zadel"
    # en de andere gevallen?
    return "grensgeval"

print(soort(0, 1, -2, -3))
`,
      solution: `def soort(a, b, c, d):
    spoor = a + d
    det = a * d - b * c
    if det < 0:
        return "zadel"
    if det == 0 or spoor == 0:
        return "grensgeval"
    if spoor < 0:
        return "stabiel"
    return "onstabiel"

print(soort(0, 1, -2, -3))
`,
      tests: [
        { name: 'een put', code: 'assert_equal(soort(0, 1, -2, -3), "stabiel")' },
        { name: 'een zadel', code: 'assert_equal(soort(0, 1, 1, 0), "zadel")' },
        { name: 'spiraal naar buiten', code: 'assert_equal(soort(0.2, -2, 2, 0.2), "onstabiel")' },
        { name: 'een kring', code: 'assert_equal(soort(0, -1, 1, 0), "grensgeval")' },
      ],
      hint: 'Vang eerst de nullen af, en kijk daarna naar het teken van `spoor`.',
      explain: 'Het evenwicht van konijnen en vossen is zo\'n grensgeval: een kring, precies op de rand tussen stabiel en niet stabiel.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **stelsel** beschrijft grootheden die elkaar beïnvloeden.
- In een **faseplaatje** is elk moment een punt en de tijd een spoor.
- Bij roofdier en prooi loopt de jager achter de prooi aan, in een rondje.
- Dicht bij een evenwicht telt alleen een matrix. De **eigenwaarden** vertellen of het stabiel is.
- Reëel deel negatief is stabiel. Een imaginair deel betekent draaien.`,
    },
  ],
};

const chaos: Lesson = {
  id: 'dv-chaos',
  title: 'Chaos',
  summary: 'De Lorenz-attractor en het vlindereffect.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Drie cijfers te weinig',
      body: `In $1961$ liet de weerkundige Edward Lorenz een computer een klein weermodel uitrekenen. Hij wilde een stuk nog eens zien en typte een getal over van de afdruk: $0{,}506$. In het geheugen stond $0{,}506127$.

Hij ging koffie halen. Toen hij terugkwam, leek het weer eerst op dat van de vorige keer, en daarna **helemaal niet meer**. Dezelfde regels, een verschil van een paar tienduizendsten, en een totaal andere toekomst.`,
    },
    {
      kind: 'learn',
      title: 'Een heel eenvoudige regel',
      body: `Je hoeft niet naar het weer om dit te zien. Neem een getal $x$ tussen $0$ en $1$: hoe vol een vijver zit met vissen. Elk jaar geldt:

$$x_{\\text{nieuw}} = r \\cdot x \\cdot (1 - x)$$

Weinig vissen: ze groeien met een factor $r$. Veel vissen: te weinig voedsel, en het jaar erop zijn er minder.`,
    },
    {
      kind: 'input',
      question: 'Neem $r = 3$ en $x = 0{,}1$. Hoe vol is de vijver volgend jaar?',
      mode: 'number',
      answer: 0.27,
      explain: '$3 \\cdot 0{,}1 \\cdot 0{,}9 = 0{,}27$.',
    },
    {
      kind: 'learn',
      title: 'Schuif aan r',
      body: `Begin bij $r = 2{,}8$ en schuif langzaam omhoog. Let op wat er gebeurt rond $3$, rond $3{,}45$ en rond $3{,}57$.`,
      widget: { type: 'logistisch', props: { view0: 'tijd', r0: 2.8 } },
    },
    {
      kind: 'choice',
      question: 'Wat doet de vijver bij $r = 3{,}2$, na een paar jaar?',
      options: [
        { text: 'Hij springt heen en weer tussen twee waarden', correct: true, why: 'Een vol jaar, een leeg jaar, een vol jaar, …' },
        { text: 'Hij komt tot rust op één waarde', why: 'Dat gebeurt bij $r$ tussen $1$ en $3$.' },
        { text: 'Er is geen patroon te zien', why: 'Dat begint pas voorbij ongeveer $3{,}57$.' },
      ],
      explain: 'Bij $r = 3{,}5$ zijn het er vier, daarna acht, zestien, … Steeds sneller verdubbelt het, en dan breekt de chaos uit.',
    },
    {
      kind: 'learn',
      title: 'De hele boom',
      body: `Teken voor **elke** $r$ de waarden waar de vijver op den duur tussen springt. Dan zie je de verdubbelingen als vertakkingen, en daarna een wolk.

Midden in de wolk zitten lichte stroken: daar is ineens weer orde. Zoek de strook bij $r = 3{,}83$. Hoeveel waarden zijn het daar?`,
      widget: { type: 'logistisch', props: { view0: 'boom', r0: 3.5 } },
    },
    {
      kind: 'input',
      question: 'Hoeveel waarden zijn het bij $r = 3{,}83$?',
      mode: 'number',
      answer: 3,
      explain: 'Drie. De bekende stelling "periode drie betekent chaos" (Li en Yorke, $1975$) gaat hierover: een regel die een rondje van drie heeft, heeft ook rondjes van elke andere lengte.',
    },
    {
      kind: 'learn',
      title: 'Wat is chaos precies?',
      body: `**Chaos** betekent niet "rommel" en ook niet "toeval". Het betekent twee dingen tegelijk:

1. de regels liggen **helemaal vast**: hetzelfde begin geeft precies dezelfde toekomst;
2. een **piepklein** verschil in het begin groeit steeds verder, tot de toekomsten niets meer met elkaar te maken hebben.

Ga terug naar "Jaar na jaar", zet $r$ op $3{,}9$ en zet de tweede start aan.`,
      widget: { type: 'logistisch', props: { view0: 'tijd', r0: 3.9 } },
    },
    {
      kind: 'choice',
      question: 'Is een chaotisch systeem hetzelfde als een dobbelsteen?',
      options: [
        { text: 'Nee: bij chaos ligt alles vast, maar je kunt het begin nooit precies genoeg meten', correct: true, why: 'Het probleem zit in onze kennis van het begin, niet in de regels.' },
        { text: 'Ja, allebei zijn puur toeval', why: 'Start je de vijver twee keer met precies $0{,}2$, dan gebeurt er twee keer precies hetzelfde.' },
        { text: 'Nee: bij chaos zijn er geen regels', why: 'Er is juist één regel, en die is heel eenvoudig.' },
      ],
      explain: 'Een eerlijke kanttekening: ook een echte dobbelsteen volgt natuurwetten. Hij is zo gevoelig dat we het toeval noemen.',
    },
    {
      kind: 'learn',
      title: 'De vlinder',
      body: `Lorenz maakte zijn model steeds kleiner, tot er drie vergelijkingen over waren:

$$\\begin{aligned} x' &= 10\\,(y - x) \\\\ y' &= x\\,(28 - z) - y \\\\ z' &= x y - \\tfrac{8}{3} z \\end{aligned}$$

Druk op Start. Blauw en rood beginnen bijna op dezelfde plek. Kijk hoe lang ze samenblijven.`,
      widget: { type: 'lorenz', props: {} },
    },
    {
      kind: 'choice',
      question: 'Probeer ook een **honderd keer** kleiner verschil: $0{,}00001$. Hoeveel langer blijven de twee bij elkaar?',
      options: [
        { text: 'Maar ongeveer anderhalf keer zo lang', correct: true, why: 'Het verschil groeit exponentieel. Honderd keer kleiner beginnen koopt je steeds hetzelfde **vaste** stukje tijd.' },
        { text: 'Honderd keer zo lang', why: 'Dat zou kloppen als het verschil met een vaste hoeveelheid per seconde groeide. Maar het groeit met een vaste **factor**.' },
        { text: 'Voor altijd', why: 'Alleen als het verschil precies $0$ is.' },
      ],
      explain: 'In de figuur lopen ze uit elkaar rond tijd $8$ of $9$, en met het kleinere verschil rond $13$.',
    },
    {
      kind: 'input',
      question: 'Stel dat een fout in het weerbericht elke $2$ dagen **verdubbelt**. Hoeveel keer groter is hij na $10$ dagen?',
      mode: 'number',
      answer: 32,
      explain: 'Vijf verdubbelingen: $2^5 = 32$. Meet je twee keer zo nauwkeurig, dan win je maar $2$ dagen.',
    },
    {
      kind: 'learn',
      title: 'Hoe het weerbericht hiermee omgaat',
      body: `Weerkundigen rekenen het weer niet één keer uit, maar tientallen keren, elke keer met een **iets ander begin**. Blijven de uitkomsten bij elkaar, dan is de verwachting betrouwbaar. Waaieren ze uit, dan niet. Dat is de "pluim" die je weleens in een weerbericht ziet.

Verder dan ongeveer **twee weken** vooruit lukt het niet, hoe goed de computers ook worden.`,
    },
    {
      kind: 'choice',
      question: 'Iemand zegt: "Ze kunnen het weer over drie weken niet voorspellen, dus over het klimaat in $2050$ weten ze al helemaal niets." Klopt dat?',
      options: [
        { text: 'Nee: klimaat is het gemiddelde, en dat kan voorspelbaar zijn als de losse dagen dat niet zijn', correct: true, why: 'Kijk naar de vlinder: waar de stip over een minuut is, weet je niet. Dat hij ergens op de vlinder zit, weet je zeker.' },
        { text: 'Ja, dat volgt uit chaos', why: 'Je weet ook niet welke dag het in juli regent, maar wel dat juli warmer is dan januari.' },
        { text: 'Nee, want het klimaat is niet ingewikkeld', why: 'Het klimaat is heel ingewikkeld. Het gaat om het verschil tussen één verloop en het gemiddelde.' },
      ],
      explain: 'De vorm waar alles naartoe trekt, heet een **attractor**. Die blijft gelijk, ook als het pad erover onvoorspelbaar is.',
    },
    {
      kind: 'learn',
      title: 'Het vlindereffect',
      body: `In $1972$ gaf Lorenz een lezing met de titel: *kan de vleugelslag van een vlinder in Brazilië een tornado in Texas veroorzaken?* Zo kwam het **vlindereffect** aan zijn naam.

Het gaat niet om de kracht van die vlinder. Het gaat erom dat je hem niet kunt weglaten uit de berekening, en alle andere vlinders ook niet.

Zelfs ons zonnestelsel is een beetje chaotisch. Alleen duurt het daar miljoenen jaren voordat je het merkt.`,
    },
    {
      kind: 'code',
      title: 'Hoe lang blijven ze samen?',
      body: 'Twee vijvers volgen dezelfde regel, met bijna hetzelfde begin. Schrijf `uiteen(x, y, r)`: na hoeveel jaar verschillen ze voor het eerst meer dan $0{,}1$? Stop bij $1000$ jaar.',
      lang: 'python',
      starter: `def uiteen(x, y, r):
    jaren = 0
    while abs(x - y) <= 0.1 and jaren < 1000:
        # laat beide vijvers één jaar verder gaan
        jaren += 1
    return jaren

print(uiteen(0.2, 0.2001, 3.9))
print(uiteen(0.2, 0.200001, 3.9))
`,
      solution: `def uiteen(x, y, r):
    jaren = 0
    while abs(x - y) <= 0.1 and jaren < 1000:
        x = r * x * (1 - x)
        y = r * y * (1 - y)
        jaren += 1
    return jaren

print(uiteen(0.2, 0.2001, 3.9))
print(uiteen(0.2, 0.200001, 3.9))
`,
      tests: [
        { name: 'verschil van een tienduizendste', code: 'assert_equal(uiteen(0.2, 0.2001, 3.9), 16)' },
        { name: 'honderd keer kleiner', code: 'assert_equal(uiteen(0.2, 0.200001, 3.9), 22)' },
        { name: 'zonder chaos blijven ze samen', code: 'assert_equal(uiteen(0.2, 0.2001, 2.8), 1000)' },
      ],
      hint: 'Gebruik twee keer de regel `r * x * (1 - x)`: één keer voor `x` en één keer voor `y`.',
      explain: 'Honderd keer nauwkeuriger beginnen levert maar $6$ jaar extra op. Bij $r = 2{,}8$ is er geen chaos: daar krimpt het verschil juist.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Chaos**: de regels liggen vast, maar kleine verschillen groeien exponentieel.
- Heel eenvoudige regels kunnen al chaotisch zijn, zoals $r\\,x\\,(1 - x)$.
- Nauwkeuriger meten helpt maar een klein beetje.
- De **attractor** blijft wel voorspelbaar: niet het weer, wel het klimaat.

Je hebt nu gezien hoe de natuur met verandering werkt: soms met een formule, vaak met stapjes, en soms met een grens aan wat we kunnen weten.`,
    },
  ],
};

export const dv: Course = {
  id: 'dv',
  track: 'wiskunde',
  title: 'Differentiaalvergelijkingen',
  tagline: 'De wetten van de natuur, geschreven als verandering.',
  description: 'Van vallende appels tot epidemieën en klimaatmodellen: bijna elke natuurwet is een differentiaalvergelijking. Je leert ze oplossen, maar vooral begrijpen met richtingsvelden en simulaties — en waarom het weer onvoorspelbaar is.',
  level: 'gevorderd',
  art: 'ode',
  prereq: ['analyse', 'lineaire-algebra'],
  lessons: [richting, groei, euler, oscillator, stelsels, chaos],
};
