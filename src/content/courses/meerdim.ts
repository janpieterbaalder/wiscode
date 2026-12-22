import type { Course, Lesson } from '../../types';

// Analyse in meer dimensies: landschappen, gradiënt, Lagrange, dubbele integralen, vectorvelden.

const landschap: Lesson = {
  id: 'md-landschap',
  title: 'Functies van twee variabelen',
  summary: 'Landschappen, hoogtelijnen en kleurenkaarten.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Twee knoppen',
      body: `Tot nu toe had een functie één knop: je stopt er een getal $x$ in en er komt een getal uit.

Maar hoe koud het buiten **voelt**, hangt af van twee dingen: de temperatuur én de wind. En hoeveel verf je nodig hebt voor een muur, hangt af van de breedte én de hoogte. Zo'n functie heeft **twee knoppen**. Je schrijft $f(x, y)$.`,
    },
    {
      kind: 'learn',
      title: 'Gewoon invullen',
      body: `Neem $f(x, y) = x^2 + y^2$. Je vult twee getallen in en krijgt er één terug:

$$f(1, 2) = 1^2 + 2^2 = 5$$

Er verandert dus niets aan het rekenen. Alleen heb je nu twee getallen nodig in plaats van één.`,
    },
    {
      kind: 'input',
      question: 'Wat is $f(2, 3)$ voor $f(x, y) = x^2 + y^2$?',
      mode: 'number',
      answer: 13,
      explain: '$2^2 + 3^2 = 4 + 9 = 13$.',
    },
    {
      kind: 'learn',
      title: 'Van grafiek naar landschap',
      body: `Een functie van één variabele teken je als een lijn. Bij twee variabelen krijg je een **landschap**: $x$ en $y$ zeggen waar je op de kaart staat, en $f(x, y)$ is de **hoogte** op die plek.

Draai het landschap rond. De kom hoort bij $x^2 + y^2$: in het midden is de hoogte $0$, en naar alle kanten loopt het op.`,
      widget: { type: 'landschap', props: { land0: 'kom', view0: '3d' } },
    },
    {
      kind: 'choice',
      question: 'Welke vorm heeft het landschap van $f(x, y) = x^2 - y^2$?',
      options: [
        { text: 'Een zadel: omhoog in de ene richting, omlaag in de andere', correct: true, why: 'Loop je langs $x$, dan zie je $x^2$: omhoog naar beide kanten. Langs $y$ zie je $-y^2$: omlaag.' },
        { text: 'Een kom', why: 'Dan zou het naar alle kanten omhooggaan. Door het minteken gaat het langs $y$ juist omlaag.' },
        { text: 'Een schuin vlak', why: 'Een vlak krijg je bij formules zonder kwadraten, zoals $x - y$.' },
      ],
      explain: 'Kies in de figuur "Zadel" en draai hem rond. Een bergpas heeft dezelfde vorm.',
    },
    {
      kind: 'learn',
      title: 'Hoogtelijnen',
      body: `Een landschap tekenen op papier is lastig: de ene berg staat voor de andere. Wandelkaarten lossen dat op met **hoogtelijnen**. Zo'n lijn verbindt alle plekken met dezelfde hoogte.

Volg je een hoogtelijn, dan ga je niet omhoog en niet omlaag.`,
      widget: { type: 'landschap', props: { land0: 'heuvels', view0: 'kaart' } },
    },
    {
      kind: 'input',
      question: 'De hoogtelijn $x^2 + y^2 = 25$ is een cirkel. Wat is de straal?',
      mode: 'number',
      answer: 5,
      explain: 'Volgens Pythagoras is $x^2 + y^2$ het kwadraat van de afstand tot het midden. Die afstand is overal $\\sqrt{25} = 5$.',
    },
    {
      kind: 'choice',
      question: 'Op een wandelkaart liggen de hoogtelijnen ergens dicht op elkaar. Hoe is het daar?',
      options: [
        { text: 'Steil', correct: true, why: 'Je kruist in een paar stappen veel lijnen, dus je hoogte verandert snel.' },
        { text: 'Vlak', why: 'Op een vlak stuk kom je juist lang geen lijn tegen.' },
        { text: 'Hoog', why: 'Hoe hoog het is, staat bij de lijnen zelf. De afstand ertussen vertelt hoe steil het is.' },
      ],
      explain: 'De afstand tussen de lijnen is de sleutel tot de rest van deze cursus: hij vertelt je de helling.',
    },
    {
      kind: 'choice',
      question: 'Kunnen de hoogtelijnen van $100$ meter en $150$ meter elkaar kruisen?',
      options: [
        { text: 'Nee: dan zou één plek twee hoogtes hebben', correct: true, why: 'Bij elke $(x, y)$ hoort precies één waarde $f(x, y)$.' },
        { text: 'Ja, op een bergtop', why: 'Ook een top heeft maar één hoogte. Rond een top liggen de lijnen als ringen om elkaar heen.' },
        { text: 'Ja, als het heel steil is', why: 'Dan liggen ze heel dicht bij elkaar, maar ze kruisen niet.' },
      ],
      explain: 'Eén lijn kan zichzelf wel kruisen: bij een zadel lopen twee stukken van dezelfde hoogte door elkaar.',
    },
    {
      kind: 'learn',
      title: 'Kaarten die je al kent',
      body: `Op een weerkaart zie je **isobaren**: lijnen van gelijke luchtdruk. Dichte lijnen betekenen veel wind. De temperatuurkaart met blauw en rood is dezelfde truc, maar dan met **kleur** in plaats van lijnen.

Allebei zijn het plaatjes van een functie $f(x, y)$.`,
    },
    {
      kind: 'choice',
      question: 'Je ziet ringen om elkaar heen. Van buiten naar binnen staat er $10$, $20$, $30$, $40$. Wat zit er in het midden?',
      options: [
        { text: 'Een top', correct: true, why: 'Naar binnen toe wordt het steeds hoger.' },
        { text: 'Een dal', why: 'Dan zouden de getallen naar binnen toe juist kleiner worden.' },
        { text: 'Een zadel', why: 'Bij een zadel zijn de lijnen geen ringen: ze buigen van elkaar weg.' },
      ],
      explain: 'Ringen betekenen een top of een dal. De getallen vertellen welke van de twee.',
    },
    {
      kind: 'learn',
      title: 'Drie knoppen, of een miljoen',
      body: `De temperatuur in een kamer hangt af van drie getallen: $f(x, y, z)$. De fout van een neuraal netwerk hangt af van miljoenen gewichten.

Tekenen lukt dan niet meer. Maar alles wat je in deze cursus leert over heuvels, hellingen en toppen blijft gewoon gelden. Het landschap met twee knoppen is je kompas voor de rest.`,
    },
    {
      kind: 'code',
      title: 'De top op een hoogtekaart',
      body: 'Een hoogtekaart is een lijst met rijen van getallen. Schrijf `top(kaart)`: geef `(rij, kolom)` van het hoogste punt.',
      lang: 'python',
      starter: `def top(kaart):
    beste = (0, 0)
    for r in range(len(kaart)):
        for k in range(len(kaart[r])):
            # is het hier hoger dan bij 'beste'?
            pass
    return beste

print(top([[1, 2, 3], [4, 9, 2], [0, 5, 6]]))
`,
      solution: `def top(kaart):
    beste = (0, 0)
    for r in range(len(kaart)):
        for k in range(len(kaart[r])):
            if kaart[r][k] > kaart[beste[0]][beste[1]]:
                beste = (r, k)
    return beste

print(top([[1, 2, 3], [4, 9, 2], [0, 5, 6]]))
`,
      tests: [
        { name: 'top in het midden', code: 'assert_equal(top([[1, 2, 3], [4, 9, 2], [0, 5, 6]]), (1, 1))' },
        { name: 'top in een hoek', code: 'assert_equal(top([[1, 2], [3, 4]]), (1, 1))' },
        { name: 'onder de zeespiegel', code: 'assert_equal(top([[-5, -2], [-7, -9]]), (0, 1))' },
      ],
      hint: 'De hoogte bij `beste` is `kaart[beste[0]][beste[1]]`.',
      explain: 'Zo kijk je naar élk punt. Bij twee knoppen kan dat nog, bij een miljoen knoppen nooit. Daar heb je de helling voor nodig: de volgende lessen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een functie $f(x, y)$ is een **landschap**: $(x, y)$ is de plek, $f(x, y)$ de hoogte.
- Een **hoogtelijn** verbindt plekken met dezelfde hoogte. Lijnen van verschillende hoogte kruisen nooit.
- Dicht op elkaar betekent **steil**. Ringen betekenen een top of een dal.`,
    },
  ],
};

const partieel: Lesson = {
  id: 'md-partieel',
  title: 'Partiële afgeleiden',
  summary: 'De helling als je maar in één richting loopt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Hoe steil is een berg?',
      body: `Je staat op een berghelling. Hoe steil is het? Daar is geen antwoord op, zolang je niet zegt **welke kant** je op loopt. Recht omhoog is het zwaar, langs de helling loop je vlak.

We beginnen eenvoudig: loop alleen naar het oosten, of alleen naar het noorden.`,
    },
    {
      kind: 'learn',
      title: 'Snijd het landschap door',
      body: `Loop je naar het oosten, dan verandert $x$ en blijft $y$ staan. Het is alsof je de berg langs die lijn doorsnijdt. Op de doorsnede zie je een gewone grafiek met een gewone helling.

Sleep de stip en vergelijk de twee richtingen.`,
      widget: { type: 'partieel', props: { land0: 'heuvels' } },
    },
    {
      kind: 'learn',
      title: 'De regel: doe alsof de rest een getal is',
      body: `De helling naar het oosten heet de **partiële afgeleide** naar $x$. Je schrijft hem met een kromme d: $\\dfrac{\\partial f}{\\partial x}$.

Je rekent hem uit zoals je gewend bent, en doet alsof $y$ een vast getal is. Bij $f(x, y) = x^2 y$:

$$\\frac{\\partial f}{\\partial x} = 2x \\cdot y \\qquad \\frac{\\partial f}{\\partial y} = x^2$$

Links is $y$ een vast getal dat blijft staan, zoals de $7$ in $7x^2$. Rechts is $x^2$ het vaste getal.`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\frac{\\partial f}{\\partial x}$ voor $f(x, y) = 3x^2 + 5y$?',
      mode: 'expr',
      answer: '6x',
      vars: ['x', 'y'],
      hint: 'Voor $x$ is $5y$ gewoon een vast getal.',
      explain: 'De afgeleide van $3x^2$ is $6x$. De term $5y$ verandert niet als je alleen $x$ verandert, dus die levert $0$ op.',
    },
    {
      kind: 'input',
      question: 'En $\\frac{\\partial f}{\\partial y}$ voor dezelfde $f(x, y) = 3x^2 + 5y$?',
      mode: 'number',
      answer: 5,
      explain: 'Nu staat $3x^2$ stil. Van $5y$ is de helling $5$, overal even groot.',
    },
    {
      kind: 'input',
      question: 'Neem de kom $f(x, y) = x^2 + y^2$. Hoe groot is $\\frac{\\partial f}{\\partial x}$ in het punt $(3, 1)$?',
      mode: 'number',
      answer: 6,
      explain: '$\\frac{\\partial f}{\\partial x} = 2x$, en bij $x = 3$ is dat $6$. De waarde van $y$ doet er hier niet toe.',
    },
    {
      kind: 'choice',
      question: 'Ergens is $\\frac{\\partial f}{\\partial x} = 0$ en $\\frac{\\partial f}{\\partial y} = 4$. Wat merk je als je daar loopt?',
      options: [
        { text: 'Naar het oosten is het vlak, naar het noorden gaat het steil omhoog', correct: true, why: '$x$ is de richting oost, $y$ de richting noord.' },
        { text: 'Je staat op een top', why: 'Op een top is het in **alle** richtingen vlak. Hier gaat het naar het noorden omhoog.' },
        { text: 'Het is overal vlak', why: 'Alleen naar het oosten en westen. Naar het noorden is de helling $4$.' },
      ],
      explain: 'Je loopt naar het oosten dus precies langs een hoogtelijn.',
    },
    {
      kind: 'learn',
      title: 'Kleine stappen optellen',
      body: `Een ijskraam verkoopt op een dag $f$ ijsjes. Dat hangt af van de temperatuur $T$ en de prijs $p$. Vandaag geldt:

- $\\frac{\\partial f}{\\partial T} = 20$: een graad warmer geeft $20$ ijsjes meer;
- $\\frac{\\partial f}{\\partial p} = -50$: een euro duurder geeft $50$ ijsjes minder.

Verandert er een beetje aan allebei, dan mag je de gevolgen **optellen**:

$$\\Delta f \\approx \\frac{\\partial f}{\\partial T}\\,\\Delta T + \\frac{\\partial f}{\\partial p}\\,\\Delta p$$`,
    },
    {
      kind: 'input',
      question: 'Morgen wordt het $2$ graden warmer en wordt een ijsje $0{,}50$ euro duurder. Hoeveel ijsjes verkoopt de kraam ongeveer meer?',
      mode: 'number',
      answer: 15,
      explain: '$20 \\cdot 2 - 50 \\cdot 0{,}5 = 40 - 25 = 15$.',
    },
    {
      kind: 'choice',
      question: 'Waarom staat er $\\approx$ en niet $=$?',
      options: [
        { text: 'De hellingen veranderen zelf ook als je verder loopt', correct: true, why: 'Je doet alsof het landschap vlak is, met de helling van hier. Voor kleine stappen klopt dat goed, voor grote niet.' },
        { text: 'Omdat ijsjes hele getallen zijn', why: 'Dat ook, maar het geldt voor elke functie, ook zonder hele getallen.' },
        { text: 'Omdat partiële afgeleiden altijd schattingen zijn', why: 'De afgeleiden zelf zijn precies. De stap die je ermee zet is een benadering.' },
      ],
      explain: 'Je vervangt het kromme landschap even door een schuin **raakvlak**. Dat is de tweedimensionale versie van de raaklijn.',
    },
    {
      kind: 'choice',
      question: 'Op een plek zijn **beide** partiële afgeleiden $0$. Wat weet je dan?',
      options: [
        { text: 'Het is er vlak: een top, een dal of een zadel', correct: true, why: 'Op alle drie is de helling naar oost en noord $0$. Je moet verder kijken om te weten welke het is.' },
        { text: 'Het is zeker een top', why: 'Kijk naar $x^2 - y^2$ in $(0, 0)$: beide afgeleiden zijn $0$, maar het is een zadel.' },
        { text: 'De functie is daar $0$', why: 'De helling is $0$, de hoogte kan van alles zijn.' },
      ],
      explain: 'Zo zoek je toppen: los eerst op waar beide afgeleiden $0$ zijn, en bekijk daarna elk punt dat je vindt.',
    },
    {
      kind: 'input',
      question: 'De functie $f(x, y) = x^2 - 6x + y^2 - 2y$ heeft één dal. Bij welke $x$ ligt het?',
      mode: 'number',
      answer: 3,
      hint: 'Stel $\\frac{\\partial f}{\\partial x} = 0$.',
      explain: '$2x - 6 = 0$ geeft $x = 3$. En $2y - 2 = 0$ geeft $y = 1$. Het dal ligt dus in $(3, 1)$.',
    },
    {
      kind: 'code',
      title: 'Hellingen meten',
      body: 'Een computer kan een helling **meten** door een heel klein stapje te zetten. Schrijf `hellingen(f, x, y)`: geef het paar van beide partiële afgeleiden. Gebruik een stapje `h` naar twee kanten.',
      lang: 'python',
      starter: `def hellingen(f, x, y):
    h = 0.0001
    oost = (f(x + h, y) - f(x - h, y)) / (2 * h)
    noord = 0     # zet nu een stapje in y, en laat x staan
    return (oost, noord)

print(hellingen(lambda x, y: x**2 * y, 3, 2))
`,
      solution: `def hellingen(f, x, y):
    h = 0.0001
    oost = (f(x + h, y) - f(x - h, y)) / (2 * h)
    noord = (f(x, y + h) - f(x, y - h)) / (2 * h)
    return (oost, noord)

print(hellingen(lambda x, y: x**2 * y, 3, 2))
`,
      tests: [
        { name: 'x²y in (3, 2)', code: 'a, b = hellingen(lambda x, y: x**2 * y, 3, 2)\nassert abs(a - 12) < 1e-6 and abs(b - 9) < 1e-6' },
        { name: 'de kom in (1, -2)', code: 'a, b = hellingen(lambda x, y: x**2 + y**2, 1, -2)\nassert abs(a - 2) < 1e-6 and abs(b + 4) < 1e-6' },
        { name: 'schuin vlak', code: 'a, b = hellingen(lambda x, y: 3*x - 7*y, 5, 5)\nassert abs(a - 3) < 1e-6 and abs(b + 7) < 1e-6' },
      ],
      hint: 'Kopieer de regel van `oost` en verplaats `+ h` en `- h` naar `y`.',
      explain: 'Voor $x^2 y$ in $(3, 2)$ horen $2xy = 12$ en $x^2 = 9$ eruit te komen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **partiële afgeleide** is de helling als je één variabele verandert en de rest stil laat staan.
- Reken alsof de andere variabelen vaste getallen zijn.
- Kleine veranderingen mag je bij elkaar optellen.
- Op een top, dal of zadel zijn alle partiële afgeleiden $0$.`,
    },
  ],
};

const gradient: Lesson = {
  id: 'md-gradient',
  title: 'De gradiënt',
  summary: 'De steilste weg omhoog, en waarom die loodrecht op de hoogtelijnen staat.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Twee hellingen in één pijl',
      body: `Je kent nu de helling naar het oosten en de helling naar het noorden. Zet ze samen in een **vector**, een pijl:

$$\\nabla f = \\left( \\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y} \\right)$$

Dit heet de **gradiënt**. Het teken $\\nabla$ spreek je uit als "nabla". Bij elke plek op de kaart hoort zo'n pijl.`,
    },
    {
      kind: 'input',
      question: 'Voor $f(x, y) = x^2 + y^2$ is $\\nabla f = (2x, 2y)$. In het punt $(1, 2)$ is de gradiënt $(2, \\ ?)$. Wat komt er op het vraagteken?',
      mode: 'number',
      answer: 4,
      explain: '$2y = 2 \\cdot 2 = 4$. De gradiënt is $(2, 4)$ en wijst van het midden af, de kom uit.',
    },
    {
      kind: 'learn',
      title: 'Zoek de steilste kant',
      body: `De rode pijl is de gradiënt. Met de schuif draai je de andere pijl: de kant die jij op loopt. Zoek de richting waarin het het **steilst** omhooggaat. En zoek de richting waarin het **vlak** is.`,
      widget: { type: 'gradientkaart', props: { land0: 'heuvels' } },
    },
    {
      kind: 'choice',
      question: 'Wat ontdekte je?',
      options: [
        { text: 'Het steilst is het langs de rode pijl, en vlak is het haaks erop', correct: true, why: 'Haaks op de gradiënt loop je langs de hoogtelijn.' },
        { text: 'Het steilst is het haaks op de rode pijl', why: 'Daar is de helling juist $0$.' },
        { text: 'Het is in elke richting even steil', why: 'Dat geldt alleen op een vlak punt, waar elke helling $0$ is.' },
      ],
      explain: 'In de volgende stappen zie je waarom.',
    },
    {
      kind: 'learn',
      title: 'De helling in elke richting',
      body: `Loop je een stap van lengte $1$ in de richting $(a, b)$, dan ga je $a$ naar het oosten en $b$ naar het noorden. De gevolgen tel je op:

$$\\text{helling} = a \\cdot \\frac{\\partial f}{\\partial x} + b \\cdot \\frac{\\partial f}{\\partial y}$$

Dat is precies het **inproduct** van jouw richting met de gradiënt.`,
    },
    {
      kind: 'input',
      question: 'De gradiënt is $(3, 4)$. Hoe steil is het naar het oosten, in de richting $(1, 0)$?',
      mode: 'number',
      answer: 3,
      explain: '$1 \\cdot 3 + 0 \\cdot 4 = 3$: gewoon de partiële afgeleide naar $x$.',
    },
    {
      kind: 'input',
      question: 'En in de richting $(0{,}6;\\ 0{,}8)$, dezelfde kant op als de gradiënt $(3, 4)$?',
      mode: 'number',
      answer: 5,
      explain: '$0{,}6 \\cdot 3 + 0{,}8 \\cdot 4 = 1{,}8 + 3{,}2 = 5$. Dat is ook precies de lengte van de gradiënt: $\\sqrt{3^2 + 4^2} = 5$.',
    },
    {
      kind: 'learn',
      title: 'Waarom dit het steilst is',
      body: `Een inproduct is $|\\nabla f| \\cdot \\cos\\theta$, met $\\theta$ de hoek tussen jouw richting en de gradiënt.

- Dezelfde kant op: $\\cos 0° = 1$. Steiler kan niet.
- Haaks erop: $\\cos 90° = 0$. Vlak.
- Precies andersom: $\\cos 180° = -1$. Het steilst **omlaag**.

De **richting** van de gradiënt is dus de steilste weg omhoog, en zijn **lengte** zegt hoe steil die is.`,
    },
    {
      kind: 'choice',
      question: 'Ergens is de gradiënt $(2, 0)$. Hoe loopt de hoogtelijn daar?',
      options: [
        { text: 'Van noord naar zuid', correct: true, why: 'De gradiënt wijst naar het oosten, en de hoogtelijn staat daar loodrecht op.' },
        { text: 'Van oost naar west', why: 'Dat is de richting van de gradiënt. Daar gaat het juist het steilst omhoog.' },
        { text: 'Dat kun je niet weten', why: 'Toch wel: langs een hoogtelijn is de helling $0$, en dat is altijd haaks op de gradiënt.' },
      ],
      explain: 'Langs een hoogtelijn verandert de hoogte niet. Het inproduct met de gradiënt is daar $0$, dus ze staan loodrecht op elkaar.',
    },
    {
      kind: 'learn',
      title: 'Water weet de weg',
      body: `Regenwater stroomt langs de steilste weg **omlaag**: de richting $-\\nabla f$. Daarom kruisen beken de hoogtelijnen op een wandelkaart steeds haaks.

Zo leert ook een neuraal netwerk. De hoogte is de fout, en het netwerk zet steeds een stapje in de richting $-\\nabla f$. Dat heet **gradiëntafdaling**.`,
    },
    {
      kind: 'choice',
      question: 'Kies in de figuur een plek links onder en klik op "Klim steeds zo steil mogelijk". Kom je altijd op de hoogste top uit?',
      body: 'Probeer verschillende startplekken.',
      widget: { type: 'gradientkaart', props: { land0: 'heuvels' } },
      options: [
        { text: 'Nee: soms eindig je op de lagere heuvel', correct: true, why: 'Je volgt alleen de helling waar je staat. Op de lagere top is het vlak, dus daar stop je.' },
        { text: 'Ja: steeds omhoog brengt je vanzelf bij het hoogste punt', why: 'Van de lage top moet je eerst **omlaag** om bij de hoge te komen, en dat doet deze methode nooit.' },
        { text: 'Nee: je loopt eeuwig door', why: 'Bij een top wordt de helling $0$ en houdt het op.' },
      ],
      explain: 'De lagere top heet een **lokaal maximum**. In de cursus Optimalisatie zie je trucs om eruit te ontsnappen.',
    },
    {
      kind: 'code',
      title: 'Zelf klimmen',
      body: 'De heuvel $f(x, y) = -(x - 1)^2 - (y + 2)^2$ heeft zijn top in $(1, -2)$. De gradiënt is $(-2(x - 1),\\ -2(y + 2))$. Schrijf `klim(x, y, stap, n)`: zet `n` keer een stap in de richting van de gradiënt.',
      lang: 'python',
      starter: `def gradient(x, y):
    return (-2 * (x - 1), -2 * (y + 2))

def klim(x, y, stap, n):
    for _ in range(n):
        gx, gy = gradient(x, y)
        # verplaats x en y een stukje langs de gradiënt
    return (x, y)

print(klim(5, 5, 0.1, 100))
`,
      solution: `def gradient(x, y):
    return (-2 * (x - 1), -2 * (y + 2))

def klim(x, y, stap, n):
    for _ in range(n):
        gx, gy = gradient(x, y)
        x = x + stap * gx
        y = y + stap * gy
    return (x, y)

print(klim(5, 5, 0.1, 100))
`,
      tests: [
        { name: 'één stap', code: 'x, y = klim(5, 5, 0.1, 1)\nassert abs(x - 4.2) < 1e-9 and abs(y - 3.6) < 1e-9' },
        { name: 'na honderd stappen op de top', code: 'x, y = klim(5, 5, 0.1, 100)\nassert abs(x - 1) < 1e-6 and abs(y + 2) < 1e-6' },
        { name: 'op de top blijf je staan', code: 'assert_equal(klim(1, -2, 0.1, 10), (1, -2))' },
      ],
      hint: 'Tel bij `x` het getal `stap * gx` op, en bij `y` het getal `stap * gy`.',
      explain: 'Verander `stap` eens in `1.1`. Dan spring je steeds over de top heen, elke keer verder weg. De stapgrootte kiezen is een vak apart.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **gradiënt** $\\nabla f$ zet de partiële afgeleiden in één pijl.
- De helling in een richting is het **inproduct** met de gradiënt.
- De gradiënt wijst de **steilste weg omhoog**, en zijn lengte is die helling.
- Hij staat **loodrecht** op de hoogtelijn.`,
    },
  ],
};

const lagrange: Lesson = {
  id: 'md-lagrange',
  title: 'Maxima met een voorwaarde',
  summary: 'Lagrangevermenigvuldigers: het hoogste punt op een wandelpad.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Blijf op het pad',
      body: `Je wandelt door de bergen en mag niet van het pad af. Wat is het hoogste punt dat je bereikt? Meestal niet de top van de berg, want daar loopt het pad niet langs.

Zo gaat het vaak in het echt. Je wilt iets zo groot mogelijk maken, maar er is een **voorwaarde**: een budget, een tijd, een lengte hekwerk.`,
    },
    {
      kind: 'learn',
      title: 'Zoek het hoogste punt',
      body: `Het oranje rondje is het pad. De dikke lijn door de rode stip is de hoogtelijn waar je op dat moment staat. Schuif langs het pad naar het hoogste punt.

Let op hoe het pad en de hoogtelijn daar liggen. En let op de twee pijlen.`,
      widget: { type: 'lagrange', props: { mode0: 'berg' } },
    },
    {
      kind: 'choice',
      question: 'Hoe liggen het pad en de hoogtelijn op het hoogste punt van het pad?',
      options: [
        { text: 'Ze raken elkaar', correct: true, why: 'Ze lopen daar precies dezelfde kant op.' },
        { text: 'Ze kruisen elkaar', why: 'Waar ze kruisen, loop je van lager naar hoger. Dan kun je nog een stukje verder omhoog.' },
        { text: 'Ze hebben niets met elkaar te maken', why: 'Schuif nog eens langzaam langs het hoogste punt.' },
      ],
      explain: 'Kruist het pad de hoogtelijn, dan is het aan de ene kant hoger dan hier. Je bent dan nog niet op het hoogste punt.',
    },
    {
      kind: 'learn',
      title: 'Van raken naar rekenen',
      body: `Zie het pad als een hoogtelijn van een andere functie: $g(x, y) = c$. Voor een cirkel is $g = x^2 + y^2$.

De gradiënt staat loodrecht op een hoogtelijn. Raken de twee lijnen elkaar, dan wijzen hun gradiënten dus langs dezelfde lijn. De ene is een getal keer de andere:

$$\\nabla f = \\lambda \\, \\nabla g$$

Dat getal $\\lambda$ (lambda) heet de **Lagrangevermenigvuldiger**, naar Joseph-Louis Lagrange.`,
    },
    {
      kind: 'choice',
      question: 'Je zoekt $x$, $y$ en $\\lambda$. De regel $\\nabla f = \\lambda \\nabla g$ geeft twee vergelijkingen. Welke is de derde?',
      options: [
        { text: 'De voorwaarde zelf: $g(x, y) = c$', correct: true, why: 'Je moet op het pad staan. Drie onbekenden, drie vergelijkingen.' },
        { text: '$f(x, y) = 0$', why: 'Je zoekt de grootste $f$, die hoeft niet $0$ te zijn.' },
        { text: '$\\lambda = 1$', why: 'De waarde van $\\lambda$ volgt uit de som. Die kies je niet zelf.' },
      ],
      explain: 'De voorwaarde vergeten is de meest gemaakte fout.',
    },
    {
      kind: 'learn',
      title: 'Voorbeeld: een hek',
      body: `Je hebt $20$ meter hek voor een rechthoekige wei van $x$ bij $y$. Dan is $x + y = 10$. Hoe maak je de oppervlakte $f = x \\cdot y$ zo groot mogelijk?

$$\\nabla f = (y, x) \\qquad \\nabla g = (1, 1)$$

Dus $y = \\lambda$ en $x = \\lambda$. Dan zijn $x$ en $y$ **gelijk**. Met $x + y = 10$ is $x = y = 5$: een vierkant.`,
      widget: { type: 'lagrange', props: { mode0: 'hek' } },
    },
    {
      kind: 'input',
      question: 'Hoe groot is de grootste oppervlakte?',
      mode: 'number',
      answer: 25,
      unit: 'm²',
      explain: '$5 \\cdot 5 = 25$.',
    },
    {
      kind: 'learn',
      title: 'Wat is λ eigenlijk?',
      body: `In het voorbeeld is $\\lambda = 5$. Dat getal vertelt iets nuttigs: **hoeveel levert het op als de voorwaarde een beetje ruimer wordt?**

Mag $x + y$ een heel klein beetje groter dan $10$ zijn, dan groeit de oppervlakte ongeveer $5$ keer zo hard mee. In de economie heet dit de **schaduwprijs**: zo veel is een extra beetje hek je waard.`,
    },
    {
      kind: 'input',
      question: 'Je mag $x + y$ van $10$ naar $10{,}1$ vergroten. Hoeveel groter wordt de oppervlakte ongeveer, volgens $\\lambda = 5$?',
      mode: 'number',
      answer: 0.5,
      tolerance: 0.01,
      explain: '$5 \\cdot 0{,}1 = 0{,}5$. Precies uitgerekend: $5{,}05^2 = 25{,}5025$. Dat scheelt bijna niets.',
    },
    {
      kind: 'learn',
      title: 'Nog een: het dichtstbijzijnde punt',
      body: `Welk punt van de lijn $3x + 4y = 25$ ligt het dichtst bij de oorsprong? Maak $f = x^2 + y^2$, het kwadraat van de afstand, zo **klein** mogelijk.

$$2x = 3\\lambda \\qquad 2y = 4\\lambda$$

Dus $x = 1{,}5\\lambda$ en $y = 2\\lambda$. Vul in: $4{,}5\\lambda + 8\\lambda = 25$, dus $\\lambda = 2$. Dat geeft het punt $(3, 4)$.`,
    },
    {
      kind: 'input',
      question: 'Hoe ver ligt $(3, 4)$ van de oorsprong?',
      mode: 'number',
      answer: 5,
      explain: '$\\sqrt{3^2 + 4^2} = 5$. De pijl naar $(3, 4)$ staat loodrecht op de lijn, precies zoals je zou verwachten.',
    },
    {
      kind: 'choice',
      question: 'Lagrange geeft bij een probleem twee punten. Wat doe je?',
      options: [
        { text: 'Reken $f$ uit in beide punten en vergelijk', correct: true, why: 'De methode vindt alle kandidaten: het hoogste punt, het laagste punt, en soms iets ertussenin.' },
        { text: 'Neem het punt met de grootste $\\lambda$', why: '$\\lambda$ zegt hoe gevoelig de uitkomst is, niet hoe goed die is.' },
        { text: 'Eén van de twee is een rekenfout', why: 'Op een rondje heb je altijd een hoogste én een laagste punt. Beide raken een hoogtelijn.' },
      ],
      explain: 'Raken gebeurt bij het maximum én bij het minimum. De regel ziet dat verschil niet.',
    },
    {
      kind: 'input',
      question: 'Maak $f = x \\cdot y^2$ zo groot mogelijk met $x + y = 9$ (allebei positief). Uit Lagrange volgt $y = 2x$. Wat is $x$?',
      mode: 'number',
      answer: 3,
      explain: '$x + 2x = 9$ geeft $x = 3$ en $y = 6$. Dan is $f = 3 \\cdot 36 = 108$. De regel $y = 2x$ komt uit $y^2 = \\lambda$ en $2xy = \\lambda$.',
    },
    {
      kind: 'code',
      title: 'Controleren met rekenkracht',
      body: 'Vertrouw je de formule niet? Probeer dan alles. Schrijf `beste(f, som, n)`: verdeel het stuk van $0$ tot `som` in `n` stapjes, loop met $x$ langs het pad $x + y =$ `som`, en geef de $x$ waarbij `f(x, y)` het grootst is.',
      lang: 'python',
      starter: `def beste(f, som, n):
    beste_x = 0
    for i in range(n + 1):
        x = som * i / n
        y = 0              # welke y hoort hierbij op het pad?
        if f(x, y) > f(beste_x, som - beste_x):
            beste_x = x
    return beste_x

print(beste(lambda x, y: x * y, 10, 1000))
`,
      solution: `def beste(f, som, n):
    beste_x = 0
    for i in range(n + 1):
        x = som * i / n
        y = som - x
        if f(x, y) > f(beste_x, som - beste_x):
            beste_x = x
    return beste_x

print(beste(lambda x, y: x * y, 10, 1000))
`,
      tests: [
        { name: 'het hek', code: 'assert_equal(beste(lambda x, y: x * y, 10, 1000), 5.0)' },
        { name: 'x keer y kwadraat', code: 'assert_equal(beste(lambda x, y: x * y**2, 9, 900), 3.0)' },
        { name: 'liever veel x', code: 'assert_equal(beste(lambda x, y: 2 * x + y, 4, 100), 4.0)' },
      ],
      hint: 'Op het pad is $x + y$ gelijk aan `som`.',
      explain: 'Met één vrije knop is alles proberen prima. Bij tien knoppen en drie voorwaarden heb je Lagrange echt nodig.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Op het hoogste punt van een pad **raakt** het pad een hoogtelijn.
- Dan wijzen de gradiënten langs dezelfde lijn: $\\nabla f = \\lambda \\nabla g$. Samen met de voorwaarde los je dat op.
- $\\lambda$ zegt hoeveel je wint als de voorwaarde iets ruimer wordt.
- De methode vindt **kandidaten**: vergelijk ze zelf.`,
    },
  ],
};

const dubbel: Lesson = {
  id: 'md-dubbel',
  title: 'Dubbele integralen',
  summary: 'Het volume onder een landschap, in plakjes.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Van oppervlakte naar volume',
      body: `Een gewone integraal geeft de **oppervlakte** onder een grafiek. Je telt smalle rechthoekjes op en maakt ze steeds smaller.

Onder een landschap zit een **volume**. Hoeveel zand zit er in een duin? Hoeveel regen viel er op een stad, als het niet overal even hard regende? Het idee is hetzelfde, maar nu tel je **blokken**.`,
    },
    {
      kind: 'input',
      question: 'Een blok heeft een bodem van $0{,}5$ bij $0{,}5$ en is $6$ hoog. Wat is het volume?',
      mode: 'number',
      answer: 1.5,
      explain: '$0{,}5 \\cdot 0{,}5 \\cdot 6 = 1{,}5$: oppervlakte van de bodem keer de hoogte.',
    },
    {
      kind: 'learn',
      title: 'Steeds meer blokken',
      body: `Verdeel de bodem in vierkantjes. Zet op elk vierkantje een blok dat tot het dak reikt, en tel alles op. Hoe kleiner de vierkantjes, hoe beter het past.

Vergelijk ook de twee manieren om de hoogte te kiezen.`,
      widget: { type: 'blokkensom', props: {} },
    },
    {
      kind: 'choice',
      question: 'Met de hoogte in de achterste hoek is de som steeds te groot. Waarom?',
      options: [
        { text: 'Daar is het dak het hoogst van het hele vierkantje', correct: true, why: 'Het dak loopt naar voren toe af, dus elk blok steekt een beetje door het dak.' },
        { text: 'Er zijn te weinig blokken', why: 'Meer blokken helpt, maar de som blijft altijd iets te groot. De oorzaak is de gekozen hoek.' },
        { text: 'Een som van blokken is altijd te groot', why: 'Met de voorste hoek zou hij juist altijd te klein zijn.' },
      ],
      explain: 'In het midden heffen te hoog en te laag elkaar bijna op. Daarom is die som veel sneller goed.',
    },
    {
      kind: 'learn',
      title: 'De notatie',
      body: `Laat je de vierkantjes oneindig klein worden, dan heet de uitkomst een **dubbele integraal**:

$$\\iint_D f(x, y) \\, dA$$

$D$ is het gebied op de bodem, $dA$ is een heel klein stukje oppervlakte daarvan, en $f(x, y)$ is de hoogte.`,
    },
    {
      kind: 'learn',
      title: 'Snijden als een brood',
      body: `Blokken tellen is veel werk. Slimmer: snijd het volume in **plakken**. Elke plak heeft een oppervlakte, en die reken je uit met een gewone integraal. Daarna tel je de plakken op met een tweede integraal.

$$\\int_0^3 \\left( \\int_0^2 f(x, y) \\, dx \\right) dy$$

Werk van **binnen naar buiten**. In de binnenste integraal is $y$ een vast getal, net als bij partiële afgeleiden.`,
    },
    {
      kind: 'input',
      question: 'Neem $f(x, y) = x \\cdot y$. Reken eerst de binnenste uit: $\\int_0^2 x y \\, dx$. Het antwoord bevat nog $y$.',
      mode: 'expr',
      answer: '2y',
      vars: ['y'],
      hint: '$y$ is een vast getal en mag voor de integraal. Van $x$ is de primitieve $\\frac12 x^2$.',
      explain: '$y \\cdot \\left[ \\frac12 x^2 \\right]_0^2 = y \\cdot 2 = 2y$. Dat is de oppervlakte van de plak op plek $y$.',
    },
    {
      kind: 'input',
      question: 'Tel nu de plakken op: $\\int_0^3 2y \\, dy$.',
      mode: 'number',
      answer: 9,
      explain: '$\\left[ y^2 \\right]_0^3 = 9$. Dat is het hele volume.',
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er als je eerst naar $y$ integreert en dan naar $x$?',
      options: [
        { text: 'Er komt weer $9$ uit', correct: true, why: 'Je snijdt het brood in de andere richting. De plakken zijn anders, het brood is hetzelfde.' },
        { text: 'Er komt iets anders uit', why: 'Het volume hangt niet af van hoe je snijdt. Ga na: $\\int_0^3 xy \\, dy = 4{,}5x$ en $\\int_0^2 4{,}5x \\, dx = 9$.' },
        { text: 'Dat mag niet', why: 'Het mag wel, zolang de functie en het gebied netjes zijn. Dit is de stelling van Fubini.' },
      ],
      explain: 'Handig: soms is de ene volgorde veel makkelijker dan de andere.',
    },
    {
      kind: 'learn',
      title: 'Het gemiddelde',
      body: `Wat is de gemiddelde hoogte van een landschap? Stel je voor dat je al het zand gladstrijkt tot het overal even hoog ligt. Het volume blijft gelijk:

$$\\text{gemiddelde} = \\frac{\\text{volume}}{\\text{oppervlakte van de bodem}}$$

Zo rekent een weerdienst de gemiddelde neerslag van een provincie uit.`,
    },
    {
      kind: 'input',
      question: 'Het volume onder $x \\cdot y$ was $9$, boven een bodem van $2$ bij $3$. Wat is de gemiddelde hoogte?',
      mode: 'number',
      answer: 1.5,
      explain: '$\\frac{9}{2 \\cdot 3} = 1{,}5$.',
    },
    {
      kind: 'learn',
      title: 'Ringen in plaats van blokken',
      body: `Is een berg rond, dan zijn vierkantjes onhandig. Neem dan **ringen**. Een dunne ring met straal $r$ en dikte $dr$ kun je openknippen en rechtleggen: een strook van lengte $2\\pi r$. Zijn oppervlakte is dus $2\\pi r \\, dr$.

Voor de klokvorm $e^{-(x^2 + y^2)}$ wordt het volume dan:

$$\\int_0^\\infty e^{-r^2} \\cdot 2\\pi r \\, dr = \\pi$$`,
    },
    {
      kind: 'choice',
      question: 'Waarom staat er een extra $r$ in die integraal?',
      options: [
        { text: 'Een ring verder naar buiten is langer en bedekt dus meer grond', correct: true, why: 'De omtrek is $2\\pi r$: twee keer zo ver weg is twee keer zo lang.' },
        { text: 'Omdat de berg naar buiten toe hoger wordt', why: 'De klokvorm wordt juist lager. De hoogte zit al in $e^{-r^2}$.' },
        { text: 'Het is een afspraak', why: 'Zonder die $r$ klopt het volume niet. Hij volgt uit de vorm van een ring.' },
      ],
      explain: 'Die extra $r$ maakt de som ook nog makkelijk: $2r \\, e^{-r^2}$ is precies de afgeleide van $-e^{-r^2}$.',
    },
    {
      kind: 'learn',
      title: 'Een beroemde toegift',
      body: `De klokberg is ook te schrijven als $e^{-x^2} \\cdot e^{-y^2}$. Zijn volume is daarom het **kwadraat** van de oppervlakte onder één gewone klokkromme. Dat volume was $\\pi$, dus

$$\\int_{-\\infty}^{\\infty} e^{-x^2} \\, dx = \\sqrt{\\pi}$$

In één dimensie lukt deze integraal met de gewone trucs niet. Met een omweg door de tweede dimensie wel. Hier komt de $\\pi$ in de normale verdeling vandaan.`,
    },
    {
      kind: 'code',
      title: 'Volume met blokken',
      body: 'Schrijf `volume(f, a, b, n)`: het volume onder `f` boven $[0, a] \\times [0, b]$, met `n` bij `n` blokken. Neem de hoogte in het **midden** van elk blok.',
      lang: 'python',
      starter: `def volume(f, a, b, n):
    dx = a / n
    dy = b / n
    som = 0
    for i in range(n):
        for j in range(n):
            x = i * dx
            y = j * dy
            som += f(x, y) * dx * dy
    return som

print(volume(lambda x, y: x * y, 2, 3, 100))
`,
      solution: `def volume(f, a, b, n):
    dx = a / n
    dy = b / n
    som = 0
    for i in range(n):
        for j in range(n):
            x = (i + 0.5) * dx
            y = (j + 0.5) * dy
            som += f(x, y) * dx * dy
    return som

print(volume(lambda x, y: x * y, 2, 3, 100))
`,
      tests: [
        { name: 'x keer y', code: 'assert abs(volume(lambda x, y: x * y, 2, 3, 10) - 9) < 1e-9' },
        { name: 'vlak dak', code: 'assert abs(volume(lambda x, y: 5, 2, 3, 4) - 30) < 1e-9' },
        { name: 'koepel', code: 'assert abs(volume(lambda x, y: 8 - x*x - y*y, 2, 2, 50) - 64/3) < 0.01' },
      ],
      hint: 'De begincode gebruikt de hoek van elk blok. Het midden ligt een halve stap verder.',
      explain: 'Voor $x \\cdot y$ is het midden zelfs precies goed, al bij één blok.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **dubbele integraal** is het volume onder een landschap: de grens van een som van blokken.
- Je rekent hem uit in **plakken**: twee gewone integralen, van binnen naar buiten. De volgorde mag je omwisselen.
- Gemiddelde hoogte is volume gedeeld door bodem.
- Bij ronde vormen werk je met ringen van oppervlakte $2\\pi r \\, dr$.`,
    },
  ],
};

const velden: Lesson = {
  id: 'md-velden',
  title: 'Vectorvelden',
  summary: 'Stroming, divergentie en rotatie: bronnen en draaikolken.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Overal een pijl',
      body: `Op een windkaart staat op elke plek een pijl: welke kant de wind op waait, en hoe hard. Zo'n kaart heet een **vectorveld**. In plaats van één getal hoort er bij elke plek een **pijl**:

$$F(x, y) = (P, Q)$$

$P$ is hoe hard het naar het oosten stroomt, $Q$ naar het noorden. Water in een rivier, het magnetische veld van een koelkastmagneet en de gradiënt zijn allemaal vectorvelden.`,
    },
    {
      kind: 'learn',
      title: 'Laat het stromen',
      body: `Bekijk de verschillende velden en laat de deeltjes meedrijven. Welke velden **duwen naar buiten**? In welke velden **draait** het rode schoepenrad?`,
      widget: { type: 'vectorveld', props: { field0: 'bron' } },
    },
    {
      kind: 'input',
      question: 'Neem het veld $F(x, y) = (-y, x)$. In het punt $(2, 0)$ is de pijl $(0, \\ ?)$. Wat komt er op het vraagteken?',
      mode: 'number',
      answer: 2,
      explain: '$Q = x = 2$. Rechts van het midden wijst de pijl recht omhoog: het draait tegen de klok in.',
    },
    {
      kind: 'choice',
      question: 'Hoe ziet het veld $F(x, y) = (x, y)$ eruit?',
      options: [
        { text: 'Alles stroomt van het midden weg', correct: true, why: 'In het punt $(2, 1)$ is de pijl ook $(2, 1)$: precies van de oorsprong af, en verder weg steeds harder.' },
        { text: 'Alles draait om het midden', why: 'Dat is $(-y, x)$. Daar staat de pijl haaks op de lijn naar het midden.' },
        { text: 'Alles stroomt naar rechts', why: 'Dan moest $Q$ overal $0$ zijn en $P$ positief.' },
      ],
      explain: 'Zo\'n veld heet een **bron**: overal komt er een beetje water bij, dus het stroomt steeds harder.',
    },
    {
      kind: 'learn',
      title: 'Divergentie: komt er iets bij?',
      body: `Leg in gedachten een klein ringetje in het water. Stroomt er meer **uit** dan **in**, dan zit er binnen een bron. Hoeveel er per oppervlakte bij komt, heet de **divergentie**:

$$\\text{div}\\, F = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y}$$

De eerste term vraagt: gaat het rechts harder naar rechts dan links? De tweede: gaat het boven harder omhoog dan onder?`,
    },
    {
      kind: 'input',
      question: 'Wat is de divergentie van $F = (x, y)$?',
      mode: 'number',
      answer: 2,
      explain: '$\\frac{\\partial x}{\\partial x} + \\frac{\\partial y}{\\partial y} = 1 + 1 = 2$. Overal even groot, dus overal komt er water bij.',
    },
    {
      kind: 'input',
      question: 'En van de draaikolk $F = (-y, x)$?',
      mode: 'number',
      answer: 0,
      explain: '$-y$ verandert niet met $x$, en $x$ verandert niet met $y$. Alles draait rond: er komt niets bij en er gaat niets weg.',
    },
    {
      kind: 'learn',
      title: 'Rotatie: draait het rad?',
      body: `Zet nu een schoepenradje in het water. Duwt de stroming er aan de ene kant harder tegen dan aan de andere, dan gaat het draaien. Dat meet de **rotatie**:

$$\\text{rot}\\, F = \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}$$

Positief is tegen de klok in, negatief met de klok mee.`,
    },
    {
      kind: 'input',
      question: 'Wat is de rotatie van $F = (-y, x)$?',
      mode: 'number',
      answer: 2,
      explain: '$\\frac{\\partial x}{\\partial x} - \\frac{\\partial (-y)}{\\partial y} = 1 - (-1) = 2$.',
    },
    {
      kind: 'choice',
      question: 'In het veld $F = (y, 0)$ stroomt alles recht opzij: hoe hoger je kijkt, hoe harder naar rechts. Draait een radje daarin?',
      body: 'Voorspel het eerst, en controleer het dan in de figuur bij "Schuivende lagen".',
      widget: { type: 'vectorveld', props: { field0: 'schuif' } },
      options: [
        { text: 'Ja, met de klok mee', correct: true, why: 'Bovenop duwt het water harder naar rechts dan onderaan. De rotatie is $0 - 1 = -1$.' },
        { text: 'Nee, want alle stroomlijnen zijn recht', why: 'Rechte lijnen zijn niet genoeg. Het gaat erom of de duw aan beide kanten van het radje gelijk is.' },
        { text: 'Ja, tegen de klok in', why: 'De bovenkant wordt naar rechts geduwd. Dat is met de klok mee.' },
      ],
      explain: 'Zo ontstaat ook turbulentie: lucht die langs stilstaande lucht schuift, gaat rollen.',
    },
    {
      kind: 'learn',
      title: 'Een landschap draait nooit',
      body: `De gradiënt van een landschap is ook een vectorveld: overal een pijl omhoog. Zo'n veld heeft **altijd rotatie nul**.

Dat is logisch. Loop je een rondje door de bergen en kom je terug waar je begon, dan ben je evenveel gestegen als gedaald. In een draaikolk zou je elk rondje mee omhooggaan. Dat is de onmogelijke trap uit de tekeningen van Escher.`,
    },
    {
      kind: 'choice',
      question: 'Kan $F = (-y, x)$ de gradiënt van een landschap zijn?',
      options: [
        { text: 'Nee: de rotatie is $2$, en die van een gradiënt is altijd $0$', correct: true, why: 'Je zou rondjes kunnen lopen die steeds omhooggaan. Zo\'n landschap bestaat niet.' },
        { text: 'Ja, van een ronde heuvel', why: 'Bij een ronde heuvel wijst de gradiënt naar het midden, niet eromheen.' },
        { text: 'Ja, elk vectorveld is een gradiënt', why: 'Alleen velden zonder rotatie. (En in een gebied met een gat moet je zelfs dan nog oppassen.)' },
      ],
      explain: 'Zwaartekracht heeft zo\'n landschap wel: de hoogte. Fiets je een rondje, dan geeft de zwaartekracht bij het dalen precies terug wat het klimmen kostte.',
    },
    {
      kind: 'learn',
      title: 'Wat eruit stroomt, moet erin zitten',
      body: `Teken een hek om een weiland met bronnetjes. Hoeveel water stroomt er per seconde over de rand? Precies zoveel als alle bronnen binnen samen geven.

In formules: de stroming door de **rand** is de dubbele integraal van de divergentie over het **gebied**. Dit heet de stelling van **Gauss**. Zijn broertje, de stelling van **Green**, zegt hetzelfde over rotatie.

Het lijkt op wat je al kent: ook bij een gewone integraal zegt de rand (het begin- en eindpunt) alles over het binnenste.`,
    },
    {
      kind: 'input',
      question: 'Een veld heeft overal divergentie $2$. Hoeveel stroomt er per seconde uit een gebied met oppervlakte $10$?',
      mode: 'number',
      answer: 20,
      explain: '$2 \\cdot 10 = 20$. De vorm van het gebied maakt niet uit.',
    },
    {
      kind: 'code',
      title: 'Divergentie en rotatie meten',
      body: 'Schrijf `div_rot(F, x, y)`. `F(x, y)` geeft een paar `(P, Q)`. Meet met kleine stapjes, zoals bij de partiële afgeleiden, en geef `(div, rot)`.',
      lang: 'python',
      starter: `def div_rot(F, x, y):
    h = 0.001
    # verandering van P en Q als x verandert
    Px = (F(x + h, y)[0] - F(x - h, y)[0]) / (2 * h)
    Qx = (F(x + h, y)[1] - F(x - h, y)[1]) / (2 * h)
    # en als y verandert
    Py = (F(x, y + h)[0] - F(x, y - h)[0]) / (2 * h)
    Qy = (F(x, y + h)[1] - F(x, y - h)[1]) / (2 * h)
    return (0, 0)

print(div_rot(lambda x, y: (-y, x), 1, 1))
`,
      solution: `def div_rot(F, x, y):
    h = 0.001
    # verandering van P en Q als x verandert
    Px = (F(x + h, y)[0] - F(x - h, y)[0]) / (2 * h)
    Qx = (F(x + h, y)[1] - F(x - h, y)[1]) / (2 * h)
    # en als y verandert
    Py = (F(x, y + h)[0] - F(x, y - h)[0]) / (2 * h)
    Qy = (F(x, y + h)[1] - F(x, y - h)[1]) / (2 * h)
    return (Px + Qy, Qx - Py)

print(div_rot(lambda x, y: (-y, x), 1, 1))
`,
      tests: [
        { name: 'draaikolk', code: 'd, r = div_rot(lambda x, y: (-y, x), 1, 1)\nassert abs(d) < 1e-6 and abs(r - 2) < 1e-6' },
        { name: 'bron', code: 'd, r = div_rot(lambda x, y: (x, y), 1, 1)\nassert abs(d - 2) < 1e-6 and abs(r) < 1e-6' },
        { name: 'schuivende lagen', code: 'd, r = div_rot(lambda x, y: (y, 0), 3, 2)\nassert abs(d) < 1e-6 and abs(r + 1) < 1e-6' },
        { name: 'gradiënt draait niet', code: 'd, r = div_rot(lambda x, y: (2*x*y, x*x), 1.5, 0.5)\nassert abs(r) < 1e-6' },
      ],
      hint: 'Vul alleen de laatste regel in: `Px + Qy` en `Qx - Py`.',
      explain: 'De laatste test gebruikt de gradiënt van $x^2 y$. En inderdaad: rotatie nul.',
    },
    {
      kind: 'learn',
      title: 'De taal van de natuur',
      body: `James Clerk Maxwell vatte in de jaren $1860$ alle elektriciteit en magnetisme samen. In moderne schrijfwijze zijn het vier regels, en ze gaan allemaal over divergentie en rotatie:

- elektrische ladingen zijn **bronnen** van het elektrische veld;
- magnetische velden hebben **geen bronnen**;
- een veranderend magnetisch veld laat het elektrische veld **draaien**, en andersom.

Uit de laatste twee volgt dat er golven bestaan. Dat is licht.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **vectorveld** zet op elke plek een pijl.
- **Divergentie** meet of er iets bij komt: $\\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y}$.
- **Rotatie** meet of een radje gaat draaien: $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}$.
- Een **gradiëntveld** heeft rotatie nul.
- Wat over de rand stroomt, is de som van alle bronnen binnen.`,
    },
  ],
};

export const meerdim: Course = {
  id: 'meerdim',
  track: 'wiskunde',
  title: 'Analyse in meer dimensies',
  tagline: 'Hellingen, bergen en dalen als er meer dan één knop is om aan te draaien.',
  description: 'De echte wereld hangt zelden van één getal af. Temperatuur hangt af van plaats én tijd, de fout van een neuraal netwerk van miljoenen gewichten. Je leert landschappen lezen met hoogtelijnen, de gradiënt vinden als de steilste weg omhoog, optimaliseren met een voorwaarde erbij, en volumes uitrekenen met meervoudige integralen.',
  level: 'gevorderd',
  art: 'contour',
  prereq: ['analyse', 'lineaire-algebra'],
  lessons: [landschap, partieel, gradient, lagrange, dubbel, velden],
};
