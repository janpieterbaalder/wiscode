import type { Course, Lesson } from '../../types';

// Quantumcomputing: een qubit als pijl, poorten als spiegels, interferentie, verstrengeling, Deutsch, Grover, en de grenzen.

const qubit: Lesson = {
  id: 'qc-qubit',
  title: 'Een qubit',
  summary: 'Een pijl in plaats van een schakelaar, en kansen bij het meten.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een schakelaar en een pijl',
      body: `Een gewone computer rekent met **bits**. Een bit is een schakelaar: hij staat op $0$ of op $1$. Meer valt er niet te zeggen.

Een **qubit** is een pijl. Hij heeft altijd lengte $1$, maar hij mag elke kant op wijzen. Naar rechts noemen we $0$. Omhoog noemen we $1$. En alles daartussen mag ook.

Dat klinkt als veel meer dan een bit. Maar er zit een addertje onder het gras: je kunt de pijl nooit rechtstreeks **zien**.`,
    },
    {
      kind: 'learn',
      title: 'Meten',
      body: `Je mag de qubit maar één ding vragen: *ben je een $0$ of een $1$?* Dat heet **meten**. En het antwoord is altijd precies één van die twee.

Wijst de pijl bijna naar rechts, dan krijg je bijna altijd een $0$. Wijst hij bijna omhoog, dan bijna altijd een $1$. Ertussenin beslist het **toeval**.

Draai de pijl en meet. Doe het ook eens met honderd verse qubits.`,
      widget: { type: 'qubitpijl', props: {} },
    },
    {
      kind: 'learn',
      title: 'De schaduw in het kwadraat',
      body: `Een pijl beschrijf je met twee getallen: hoe ver naar rechts, en hoe ver omhoog. Dat zijn zijn twee **schaduwen**, $a$ en $b$. De regel is:

$$\\begin{gathered} \\text{kans op } 0 = a^2 \\\\ \\text{kans op } 1 = b^2 \\end{gathered}$$

Waarom het kwadraat? Denk aan Pythagoras. De pijl heeft lengte $1$, dus $a^2 + b^2 = 1$. Zo zijn de kansen samen altijd precies $100\\%$.`,
    },
    {
      kind: 'input',
      question: 'Een pijl is $(0{,}6;\\ 0{,}8)$. Hoe groot is de kans dat je een $1$ meet?',
      mode: 'number',
      answer: 0.64,
      tolerance: 0.005,
      explain: '$0{,}8^2 = 0{,}64$. De kans op een $0$ is $0{,}6^2 = 0{,}36$. Samen $1$.',
    },
    {
      kind: 'choice',
      question: 'Welke van deze paren kan een qubit zijn?',
      options: [
        { text: '$(0{,}6;\\ -0{,}8)$', correct: true, why: '$0{,}36 + 0{,}64 = 1$. Een minteken mag: de pijl wijst dan omlaag.' },
        { text: '$(0{,}5;\\ 0{,}5)$', why: '$0{,}25 + 0{,}25 = 0{,}5$. De pijl is te kort, en de kansen zijn samen maar $50\\%$.' },
        { text: '$(1;\\ 1)$', why: '$1 + 1 = 2$. De pijl is te lang. Kansen van samen $200\\%$ bestaan niet.' },
      ],
      explain: 'De pijl halverwege $0$ en $1$ is $(0{,}71;\\ 0{,}71)$. Precies: $\\frac{1}{\\sqrt 2}$ voor allebei. Dat getal kom je nog vaak tegen.',
    },
    {
      kind: 'code',
      title: 'Kansen uitrekenen',
      body: 'Schrijf `meetkansen(a, b)`. Je krijgt een pijl die misschien nog **niet** lengte $1$ heeft. Maak hem eerst passend, en geef dan de lijst `[kans op 0, kans op 1]`.',
      lang: 'python',
      starter: `def meetkansen(a, b):
    return [a ** 2, b ** 2]

print(meetkansen(0.6, 0.8))
print(meetkansen(1, 1))
`,
      solution: `def meetkansen(a, b):
    totaal = a ** 2 + b ** 2
    return [a ** 2 / totaal, b ** 2 / totaal]

print(meetkansen(0.6, 0.8))
print(meetkansen(1, 1))
`,
      tests: [
        { name: 'al goed', code: 'p = meetkansen(0.6, 0.8)\nassert abs(p[0] - 0.36) < 1e-9 and abs(p[1] - 0.64) < 1e-9' },
        { name: 'te lang', code: 'assert_equal(meetkansen(1, 1), [0.5, 0.5])\nassert_equal(meetkansen(3, 0), [1.0, 0.0])' },
        { name: 'met een minteken', code: 'p = meetkansen(-3, 4)\nassert abs(p[0] - 0.36) < 1e-9 and abs(p[1] - 0.64) < 1e-9' },
      ],
      hint: 'De lengte in het kwadraat is `a ** 2 + b ** 2`. Deel beide kwadraten daardoor.',
      explain: 'Delen door het totaal heet **normeren**. Dan zijn de kansen samen altijd $1$.',
    },
    {
      kind: 'learn',
      title: 'Meten is geen kijken',
      body: `Als je op een thermometer kijkt, verandert het weer niet. Bij een qubit wel!

Meet je een $0$, dan **springt** de pijl naar rechts. Meet je een $1$, dan springt hij omhoog. De oude stand is weg, en die krijg je nooit terug.

Eén qubit geeft je dus maar **één bit** aan antwoord. Wil je weten hoe de pijl stond, dan moet je heel veel qubits op dezelfde manier maken, en ze allemaal meten.`,
    },
    {
      kind: 'choice',
      question: 'Je meet een qubit en krijgt een $1$. Je meet **dezelfde** qubit meteen nog een keer. Wat krijg je?',
      options: [
        { text: 'Zeker weer een $1$', correct: true, why: 'De pijl wijst sinds de eerste meting recht omhoog. De kans op $1$ is nu $100\\%$.' },
        { text: 'Weer dezelfde kansen als de eerste keer', why: 'Die hoorden bij de oude stand van de pijl. En die is weg.' },
        { text: 'Half om half', why: 'Dat zou zo zijn als de pijl precies ertussenin stond. Maar hij is naar $1$ gesprongen.' },
      ],
      explain: 'Na de eerste keer is er niets meer te raden.',
    },
    {
      kind: 'code',
      title: 'Een meting nadoen',
      body: 'Schrijf `meet(a, b, toeval)`. `toeval` is een getal van $0$ tot $1$. Is het **kleiner** dan de kans op $0$, dan is de uitkomst $0$, anders $1$. Geef de uitkomst en de nieuwe pijl: `(0, (1, 0))` of `(1, (0, 1))`.',
      lang: 'python',
      starter: `import random

def meet(a, b, toeval):
    return 0, (a, b)

print([meet(0.6, 0.8, random.random())[0] for _ in range(20)])
`,
      solution: `import random

def meet(a, b, toeval):
    if toeval < a ** 2:
        return 0, (1, 0)
    return 1, (0, 1)

print([meet(0.6, 0.8, random.random())[0] for _ in range(20)])
`,
      tests: [
        { name: 'beide kanten', code: 'assert_equal(meet(0.6, 0.8, 0.2), (0, (1, 0)))\nassert_equal(meet(0.6, 0.8, 0.5), (1, (0, 1)))' },
        { name: 'nog eens meten', code: 'u, (a, b) = meet(0.6, 0.8, 0.9)\nfor t in (0, 0.3, 0.999):\n    assert_equal(meet(a, b, t)[0], u)' },
        { name: 'de verhouding', code: 'n = sum(meet(0.6, 0.8, (i + 0.5) / 100)[0] for i in range(100))\nassert_equal(n, 64)' },
      ],
      hint: 'De kans op $0$ is `a ** 2`. Vergelijk `toeval` daarmee.',
      explain: 'Je hebt nu een complete simulator van één qubit. In de rest van de cursus maak je hem groter.',
    },
    {
      kind: 'learn',
      title: 'Een echte qubit: licht',
      body: `Een zonnebril met **polarisatie** laat alleen licht door dat in de juiste richting trilt. Elk lichtdeeltje is een qubit, en het filter is een meting: erdoor of niet.

Zet je twee filters dwars op elkaar, dan komt er niets doorheen. Zet er nu een derde filter **tussen**. Dan zou het nog donkerder moeten worden, toch?`,
      widget: { type: 'filters', props: {} },
    },
    {
      kind: 'choice',
      question: 'Waarom komt er **meer** licht door als je er een filter tussen zet?',
      widget: { type: 'filters', props: {} },
      options: [
        { text: 'Het middelste filter meet, en draait de pijl daarmee een stuk', correct: true, why: 'Wat erdoor komt, trilt schuin. En van schuin naar dwars is de stap niet meer onmogelijk.' },
        { text: 'Het middelste filter maakt zelf licht', why: 'Dat kan een stukje plastic niet. Er komt ook nooit meer uit dan erin ging.' },
        { text: 'De buitenste filters werken dan niet meer', why: 'Die doen precies hetzelfde als eerst. Alleen krijgen ze ander licht.' },
      ],
      explain: 'Met twee polarisatiefilters en een derde kun je dit thuis nadoen. Meten verandert de qubit, en hier **zie** je dat.',
    },
    {
      kind: 'code',
      title: 'Een rij filters',
      body: `Is het verschil tussen twee filters $h$ graden, dan komt er een deel $\\cos^2 h$ doorheen.

Schrijf \`doorgelaten(hoeken)\`: welk deel van het licht na het **eerste** filter komt door alle andere? Je krijgt de standen op volgorde, zoals \`[0, 45, 90]\`.`,
      lang: 'python',
      starter: `from math import cos, radians

def doorgelaten(hoeken):
    return cos(radians(hoeken[-1] - hoeken[0])) ** 2

print(doorgelaten([0, 45, 90]))
print(doorgelaten(list(range(0, 91, 10))))
`,
      solution: `from math import cos, radians

def doorgelaten(hoeken):
    deel = 1
    for a, b in zip(hoeken, hoeken[1:]):
        deel *= cos(radians(b - a)) ** 2
    return deel

print(doorgelaten([0, 45, 90]))
print(doorgelaten(list(range(0, 91, 10))))
`,
      tests: [
        { name: 'dwars op elkaar', code: 'assert abs(doorgelaten([0, 90])) < 1e-9' },
        { name: 'een filter ertussen', code: 'assert abs(doorgelaten([0, 45, 90]) - 0.25) < 1e-9' },
        { name: 'steeds dertig graden', code: 'assert abs(doorgelaten([0, 30, 60, 90]) - 0.75 ** 3) < 1e-9' },
      ],
      hint: 'Loop langs de buren met `zip(hoeken, hoeken[1:])`, en vermenigvuldig alle delen.',
      explain: 'Met stapjes van $10$ graden komt er $76\\%$ door! Hoe kleiner de stapjes, hoe meer. Zo kun je een pijl draaien door alleen maar te meten.',
    },
    {
      kind: 'choice',
      question: 'In de krant staat: "Een qubit is $0$ en $1$ tegelijk." Wat is een betere zin?',
      options: [
        { text: 'Een qubit is een pijl met een beetje $0$ en een beetje $1$. Bij het meten zie je er één', correct: true, why: 'Net zoals noordoost niet "noord en oost tegelijk" is, maar een eigen richting.' },
        { text: 'Een qubit is stiekem al $0$ of $1$, wij weten het alleen nog niet', why: 'Zo werkt een munt onder een beker. In les 3 zie je dat een qubit echt iets anders doet.' },
        { text: 'Een qubit wisselt heel snel tussen $0$ en $1$', why: 'De pijl staat gewoon stil, tot je er iets mee doet.' },
      ],
      explain: 'De richting ertussenin heet een **superpositie**. Een duur woord voor een schuine pijl.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **qubit** is een pijl met lengte $1$. Rechts is $0$, omhoog is $1$.
- De kans op een uitkomst is de schaduw in het **kwadraat**: $a^2$ en $b^2$.
- **Meten** geeft $0$ of $1$, en de pijl springt daarheen.
- De getallen $a$ en $b$ mogen negatief zijn. Aan de kansen zie je dat niet, maar straks maakt het alles uit.

*In het echt mogen het zelfs complexe getallen zijn. Dan is er nog een draaiing bij. Die gebruiken we in les 3 even.*`,
    },
  ],
};

const poorten: Lesson = {
  id: 'qc-poorten',
  title: 'Poorten',
  summary: 'Draaien en spiegelen met matrices; de Hadamardpoort.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'De pijl verplaatsen',
      body: `Een pijl die stilstaat rekent niets uit. We moeten hem kunnen **bewegen**, zonder te meten.

Zo'n beweging heet een **poort**. Er is één eis: de pijl moet lengte $1$ houden, anders kloppen de kansen niet meer.

Welke bewegingen houden elke pijl even lang? **Draaien** en **spiegelen**. Dat is alles.`,
    },
    {
      kind: 'learn',
      title: 'Drie spiegels',
      body: `Deze drie poorten gebruiken we steeds. Ze zijn alle drie een spiegel:

- **X** verwisselt $0$ en $1$. De spiegel staat schuin, op $45$ graden.
- **Z** maakt het tweede getal negatief. De spiegel ligt plat.
- **H** maakt van een $0$ een schuine pijl. De spiegel staat daar precies tussenin, op $22{,}5$ graden.

Probeer ze uit. Druk ook eens twee keer op dezelfde poort.`,
      widget: { type: 'poortpijl', props: {} },
    },
    {
      kind: 'input',
      question: 'De pijl is $(0{,}6;\\ 0{,}8)$. Je doet poort X. Hoe groot is daarna de kans op een $1$?',
      mode: 'number',
      answer: 0.36,
      tolerance: 0.005,
      explain: 'X verwisselt de getallen: $(0{,}8;\\ 0{,}6)$. De kans op $1$ is $0{,}6^2 = 0{,}36$.',
    },
    {
      kind: 'learn',
      title: 'Een poort is een matrix',
      body: `Je kent dit uit de lineaire algebra: draaien en spiegelen doe je met een **matrix**. De kolommen vertellen waar $0$ en $1$ naartoe gaan.

$$X = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} \\quad Z = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$$

$$H = \\frac{1}{\\sqrt 2} \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$$

De H heet de **Hadamardpoort**. Lees de kolommen: $0$ gaat naar $(0{,}71;\\ 0{,}71)$, en $1$ gaat naar $(0{,}71;\\ -0{,}71)$.`,
    },
    {
      kind: 'code',
      title: 'Een poort toepassen',
      body: 'Schrijf `pas_toe(M, v)`: vermenigvuldig matrix `M` (een lijst van rijen) met pijl `v`. Laat het voor **elke** grootte werken, dan kun je hem later weer gebruiken.',
      lang: 'python',
      starter: `from math import sqrt

s = 1 / sqrt(2)
X = [[0, 1], [1, 0]]
Z = [[1, 0], [0, -1]]
H = [[s, s], [s, -s]]

def pas_toe(M, v):
    return v

print(pas_toe(H, [1, 0]))
`,
      solution: `from math import sqrt

s = 1 / sqrt(2)
X = [[0, 1], [1, 0]]
Z = [[1, 0], [0, -1]]
H = [[s, s], [s, -s]]

def pas_toe(M, v):
    return [sum(m * x for m, x in zip(rij, v)) for rij in M]

print(pas_toe(H, [1, 0]))
`,
      tests: [
        { name: 'X en Z', code: 'assert_equal(pas_toe(X, [0.6, 0.8]), [0.8, 0.6])\nassert_equal(pas_toe(Z, [0.6, 0.8]), [0.6, -0.8])' },
        { name: 'H', code: 'v = pas_toe(H, [0, 1])\nassert abs(v[0] - 0.70710678) < 1e-6 and abs(v[1] + 0.70710678) < 1e-6' },
        { name: 'groter mag ook', code: 'assert_equal(pas_toe([[0, 0, 1], [1, 0, 0], [0, 1, 0]], [5, 6, 7]), [7, 5, 6])' },
      ],
      hint: 'Per rij: vermenigvuldig elk getal met het bijbehorende getal uit `v`, en tel op. Gebruik `zip`.',
      explain: 'Dit is al het rekenwerk dat een quantumcomputer doet: matrix keer vector. Alleen wordt de vector straks heel lang.',
    },
    {
      kind: 'choice',
      question: 'Je begint met een $0$, doet één keer H, en meet. Wat gebeurt er?',
      options: [
        { text: 'Half kans op $0$, half kans op $1$', correct: true, why: 'De pijl is $(0{,}71;\\ 0{,}71)$, en $0{,}71^2 \\approx 0{,}5$.' },
        { text: 'Zeker een $1$', why: 'Dat zou poort X doen. H stopt halverwege.' },
        { text: 'Altijd nog een $0$', why: 'De pijl is wel degelijk verplaatst.' },
      ],
      explain: 'H lijkt dus op het opgooien van een munt. Maar let nu goed op.',
    },
    {
      kind: 'input',
      question: 'Je begint met een $0$, doet **twee** keer H, en meet dan pas. Hoeveel procent kans heb je op een $0$?',
      widget: { type: 'poortpijl', props: {} },
      mode: 'number',
      answer: 100,
      unit: '%',
      explain: '$100\\%$. Twee keer in dezelfde spiegel kijken, en je bent terug waar je begon.',
    },
    {
      kind: 'learn',
      title: 'Een munt doet dat niet',
      body: `Denk hier even over na. Eén keer H geeft een uitkomst van puur toeval. Nog een keer H, en het toeval is **weg**.

Gooi een munt op. Gooi hem nog eens op. Wordt hij nu ineens zeker kop? Natuurlijk niet. Toeval op toeval blijft toeval.

Een schuine pijl is dus iets anders dan "we weten het niet". Er zit nog informatie in: de **richting**. En die richting kun je gebruiken.`,
    },
    {
      kind: 'choice',
      question: 'Begin met een $0$. Maak er met **alleen** H en Z zeker een $1$ van. Wat is de kortste reeks?',
      widget: { type: 'poortpijl', props: { doel: true } },
      options: [
        { text: 'H, Z, H', correct: true, why: 'H zet de pijl op $45°$, Z spiegelt hem naar $-45°$, en H brengt hem naar $90°$: recht omhoog.' },
        { text: 'H, H, Z', why: 'Twee keer H doet niets. En Z verandert een $0$ niet.' },
        { text: 'Z, H, Z', why: 'Dat eindigt schuin omlaag. Je meet dan half om half.' },
      ],
      explain: 'Let op wat hier gebeurde. Z veranderde alleen een **minteken**, en aan de kansen zag je op dat moment niets. Toch maakte het aan het eind het verschil tussen $0$ en $1$.',
    },
    {
      kind: 'code',
      title: 'Een hele schakeling',
      body: 'Een reeks poorten heet een **schakeling**. Schrijf `schakeling(namen, v)`. Bij `"HZH"` doe je eerst H, dan Z, dan H. Geef de pijl aan het eind.',
      lang: 'python',
      starter: `from math import sqrt

s = 1 / sqrt(2)
POORT = {"X": [[0, 1], [1, 0]], "Z": [[1, 0], [0, -1]], "H": [[s, s], [s, -s]]}

def pas_toe(M, v):
    return [sum(m * x for m, x in zip(rij, v)) for rij in M]

def schakeling(namen, v):
    return pas_toe(POORT[namen[0]], v)

print(schakeling("HZH", [1, 0]))
print(schakeling("HXH", [0, 1]))
`,
      solution: `from math import sqrt

s = 1 / sqrt(2)
POORT = {"X": [[0, 1], [1, 0]], "Z": [[1, 0], [0, -1]], "H": [[s, s], [s, -s]]}

def pas_toe(M, v):
    return [sum(m * x for m, x in zip(rij, v)) for rij in M]

def schakeling(namen, v):
    for naam in namen:
        v = pas_toe(POORT[naam], v)
    return v

print(schakeling("HZH", [1, 0]))
print(schakeling("HXH", [0, 1]))
`,
      tests: [
        { name: 'HZH is X', code: 'u, w = schakeling("HZH", [1, 0]), schakeling("HZH", [0, 1])\nassert abs(u[1] - 1) < 1e-9 and abs(w[0] - 1) < 1e-9' },
        { name: 'HXH is Z', code: 'w = schakeling("HXH", [0, 1])\nassert abs(w[0]) < 1e-9 and abs(w[1] + 1) < 1e-9' },
        { name: 'niets doen', code: 'assert_equal(schakeling("", [0.6, 0.8]), [0.6, 0.8])\nassert_equal(schakeling("XX", [0.6, 0.8]), [0.6, 0.8])' },
      ],
      hint: 'Loop langs de letters, en zet het resultaat steeds terug in `v`.',
      explain: 'H, Z, H doet precies hetzelfde als X. En H, X, H is hetzelfde als Z. De H vertaalt tussen "omwisselen" en "van teken veranderen".',
    },
    {
      kind: 'learn',
      title: 'Alles kan terug',
      body: `Elke draai of spiegeling kun je **ongedaan maken**. Een poort gooit dus nooit iets weg.

Gewone schakelingen doen dat wel. Neem *en*: uit $0$ en $1$ komt $0$. Maar uit $0$ en $0$ komt ook $0$. Aan de uitkomst zie je niet meer wat erin ging.

Een quantumcomputer moet zulke stappen dus netter doen: hij bewaart de invoer, en schrijft het antwoord er **naast**. Alleen meten kun je niet terugdraaien.`,
    },
    {
      kind: 'choice',
      question: 'Welke opdracht kan **geen** poort zijn?',
      options: [
        { text: 'Zet de qubit op $0$, wat hij ook was', correct: true, why: 'Alle pijlen komen dan op dezelfde plek uit. Je kunt niet meer terug.' },
        { text: 'Draai de pijl een kwartslag', why: 'Terugdraaien kan gewoon. Dit is een prima poort.' },
        { text: 'Doe niets', why: 'De saaiste poort van allemaal, maar het is er een.' },
      ],
      explain: 'Wissen kan alleen door te meten, en eventueel een X te doen als er een $1$ uitkwam.',
    },
    {
      kind: 'code',
      title: 'Is dit een poort?',
      body: 'Een matrix is een goede poort als zijn kolommen lengte $1$ hebben, en haaks op elkaar staan. Schrijf `is_poort(M)` voor een $2$ bij $2$ matrix. Sta een verschil van `1e-9` toe.',
      lang: 'python',
      starter: `def is_poort(M):
    (a, b), (c, d) = M
    return abs(a * a + c * c - 1) < 1e-9

print(is_poort([[0.6, -0.8], [0.8, 0.6]]))
print(is_poort([[1, 1], [0, 0]]))
`,
      solution: `def is_poort(M):
    (a, b), (c, d) = M
    lang = abs(a * a + c * c - 1) < 1e-9 and abs(b * b + d * d - 1) < 1e-9
    haaks = abs(a * b + c * d) < 1e-9
    return lang and haaks

print(is_poort([[0.6, -0.8], [0.8, 0.6]]))
print(is_poort([[1, 1], [0, 0]]))
`,
      tests: [
        { name: 'echte poorten', code: 's = 0.5 ** 0.5\nassert is_poort([[0, 1], [1, 0]]) and is_poort([[s, s], [s, -s]]) and is_poort([[0.6, -0.8], [0.8, 0.6]])' },
        { name: 'zet op nul', code: 'assert not is_poort([[1, 1], [0, 0]]), "alles naar 0 kan niet terug"' },
        { name: 'uitrekken', code: 'assert not is_poort([[1, 0], [0, 2]]) and not is_poort([[2, 0], [0, 1]])' },
      ],
      hint: 'De kolommen zijn `(a, c)` en `(b, d)`. Haaks betekent dat het inproduct `a * b + c * d` nul is.',
      explain: 'Zulke matrices heten orthogonaal. Met complexe getallen erbij noem je ze **unitair**.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **poort** draait of spiegelt de pijl. De lengte blijft $1$.
- **X** wisselt om, **Z** verandert een teken, **H** zet de pijl schuin.
- Een poort is een matrix. Een schakeling is een rijtje matrices achter elkaar.
- Twee keer H is niets doen. Een gewone munt kan dat niet.
- Elke poort kan terug. Alleen meten niet.`,
    },
  ],
};

const interferentie: Lesson = {
  id: 'qc-interferentie',
  title: 'Interferentie',
  summary: 'Kansen die elkaar opheffen: het verschil met gewoon toeval.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Geluid plus geluid is stilte',
      body: `Een koptelefoon met ruisonderdrukking doet iets geks. Hij maakt **extra** geluid, en daardoor wordt het stiller.

Dat kan omdat geluid een golf is. Waar de ene golf omhoog gaat, gaat de andere omlaag. Samen: niets.

Met **kansen** kan dat niet. Kansen zijn nooit negatief. Komt er een extra manier bij waarop iets kan gebeuren, dan wordt de kans groter, nooit kleiner. Maar de getallen van een qubit kunnen wél negatief zijn.`,
    },
    {
      kind: 'learn',
      title: 'Twee wegen',
      body: `Begin met een $0$, en doe twee keer H. Er zijn twee wegen naar elk eindpunt: via $0$, en via $1$. De regels:

1. **langs** een weg vermenigvuldig je de getallen;
2. over verschillende wegen **tel** je ze op;
3. pas helemaal aan het eind neem je het **kwadraat**.

Eén lijn heeft een minteken. Kijk wat dat doet bij eindpunt $1$.`,
      widget: { type: 'tweewegen', props: {} },
    },
    {
      kind: 'input',
      question: 'Naar eindpunt $1$ is de weg via $0$ gelijk aan $0{,}71 \\cdot 0{,}71 = 0{,}5$. De weg via $1$ is $0{,}71 \\cdot (-0{,}71) = -0{,}5$. Hoe groot is de **kans** op $1$?',
      mode: 'number',
      answer: 0,
      explain: '$0{,}5 + (-0{,}5) = 0$, en $0^2 = 0$. Twee wegen die elk best zouden kunnen, heffen elkaar op.',
    },
    {
      kind: 'choice',
      question: 'En als het gewone munten waren? Elke stap is half om half. Hoe groot is dan de kans op eindpunt $1$?',
      options: [
        { text: '$50\\%$', correct: true, why: 'Twee wegen van elk $\\frac12 \\cdot \\frac12 = \\frac14$. Samen $\\frac12$.' },
        { text: '$0\\%$', why: 'Kansen kunnen elkaar niet opheffen. Er is geen kans van $-\\frac14$.' },
        { text: '$25\\%$', why: 'Dat is maar één van de twee wegen.' },
      ],
      explain: 'Dit is het hele verschil. Een munt telt **kansen** op. Een qubit telt **getallen met een teken** op, en kwadrateert daarna pas. Dat heet **interferentie**.',
    },
    {
      kind: 'code',
      title: 'Munt tegen qubit',
      body: `Bereken de kans om van $0$ in \`eind\` te komen, met twee stappen. \`M[naar][van]\` is het getal bij een lijn.

- \`qubit(M, eind)\`: tel de wegen op, neem daarna het kwadraat.
- \`munt(M, eind)\`: neem van elke lijn meteen het kwadraat, en tel dan de wegen op.`,
      lang: 'python',
      starter: `from math import sqrt

s = 1 / sqrt(2)
H = [[s, s], [s, -s]]

def qubit(M, eind):
    return 0

def munt(M, eind):
    return 0

for eind in (0, 1):
    print(eind, round(qubit(H, eind), 3), round(munt(H, eind), 3))
`,
      solution: `from math import sqrt

s = 1 / sqrt(2)
H = [[s, s], [s, -s]]

def qubit(M, eind):
    return sum(M[via][0] * M[eind][via] for via in (0, 1)) ** 2

def munt(M, eind):
    return sum(M[via][0] ** 2 * M[eind][via] ** 2 for via in (0, 1))

for eind in (0, 1):
    print(eind, round(qubit(H, eind), 3), round(munt(H, eind), 3))
`,
      tests: [
        { name: 'qubit met H', code: 's = 0.5 ** 0.5\nH = [[s, s], [s, -s]]\nassert abs(qubit(H, 0) - 1) < 1e-9 and abs(qubit(H, 1)) < 1e-9' },
        { name: 'munt met H', code: 's = 0.5 ** 0.5\nH = [[s, s], [s, -s]]\nassert abs(munt(H, 0) - 0.5) < 1e-9 and abs(munt(H, 1) - 0.5) < 1e-9' },
        { name: 'een andere draai', code: 'D = [[0.6, -0.8], [0.8, 0.6]]\nassert abs(qubit(D, 1) - 0.96 ** 2) < 1e-9 and abs(munt(D, 1) - 0.4608) < 1e-9' },
      ],
      hint: 'De weg via `via` heeft getal `M[via][0] * M[eind][via]`. Het enige verschil is **waar** je kwadrateert.',
      explain: 'Eén haakje op een andere plek, en je hebt een andere wereld.',
    },
    {
      kind: 'learn',
      title: 'Even spieken',
      body: `Wat nu als je **halverwege** meet? Dan weet je of de qubit via $0$ of via $1$ ging.

Druk op de knop, en kijk wat er met de kansen gebeurt.`,
      widget: { type: 'tweewegen', props: { meet: true } },
    },
    {
      kind: 'choice',
      question: 'Waarom is het opheffen weg zodra je onderweg meet?',
      widget: { type: 'tweewegen', props: { meet: true } },
      options: [
        { text: 'De pijl springt naar $0$ of $1$. Er is dan nog maar één weg over', correct: true, why: 'En één weg heeft niets om zich tegen weg te strepen.' },
        { text: 'De meting was niet nauwkeurig genoeg', why: 'Juist een heel precieze meting haalt de interferentie weg.' },
        { text: 'Het apparaat gaat ervan stuk', why: 'Alles werkt. Alleen weet je nu welke weg het was.' },
      ],
      explain: 'Dit is ook waarom quantumcomputers zo lastig te bouwen zijn. Elke botsing met de buitenwereld werkt als een kleine meting. Eén verdwaald deeltje dat "ziet" hoe het zit, en de interferentie is weg.',
    },
    {
      kind: 'learn',
      title: 'Een draai in plaats van een min',
      body: `Een minteken is een halve draai. Maar je kunt ook een **stukje** draaien. Daarvoor zijn de complexe getallen: een weg is dan een pijltje met een richting.

Draai de weg via $1$. Leg de pijltjes achter elkaar, en kijk hoe lang de som is.`,
      widget: { type: 'tweewegen', props: { fase: true } },
    },
    {
      kind: 'input',
      question: 'Draai de weg via $1$ een kwartslag, dus $90$ graden. Hoeveel procent is de kans op eindpunt $0$?',
      widget: { type: 'tweewegen', props: { fase: true } },
      mode: 'number',
      answer: 50,
      unit: '%',
      explain: 'Twee pijltjes van $0{,}5$ staan haaks op elkaar. Pythagoras: $0{,}5^2 + 0{,}5^2 = 0{,}5$. Dus $50\\%$.',
    },
    {
      kind: 'code',
      title: 'De draai uitrekenen',
      body: 'Schrijf `kans_op_nul(graden)`. De ene weg is het getal $0{,}5$. De andere is $0{,}5$, gedraaid over de hoek. Tel op, en neem de lengte in het kwadraat. In Python draai je met `cmath.exp(1j * hoek)`, met de hoek in radialen.',
      lang: 'python',
      starter: `import cmath
from math import radians

def kans_op_nul(graden):
    som = 0.5 + 0.5
    return abs(som) ** 2

for g in (0, 60, 90, 120, 180):
    print(g, round(kans_op_nul(g), 3))
`,
      solution: `import cmath
from math import radians

def kans_op_nul(graden):
    som = 0.5 + 0.5 * cmath.exp(1j * radians(graden))
    return abs(som) ** 2

for g in (0, 60, 90, 120, 180):
    print(g, round(kans_op_nul(g), 3))
`,
      tests: [
        { name: 'samen en tegen', code: 'assert abs(kans_op_nul(0) - 1) < 1e-9 and abs(kans_op_nul(180)) < 1e-9' },
        { name: 'ertussenin', code: 'assert abs(kans_op_nul(60) - 0.75) < 1e-9 and abs(kans_op_nul(90) - 0.5) < 1e-9' },
        { name: 'helemaal rond', code: 'assert abs(kans_op_nul(360) - 1) < 1e-9 and abs(kans_op_nul(-120) - 0.25) < 1e-9' },
      ],
      hint: 'Vermenigvuldig de tweede $0{,}5$ met `cmath.exp(1j * radians(graden))`.',
      explain: 'Hiermee kun je heel precies **meten**. Een piepklein verschil tussen twee wegen verandert de kans. Zo werken de apparaten die zwaartekrachtgolven opvangen: met licht dat twee wegen van kilometers lang aflegt.',
    },
    {
      kind: 'learn',
      title: 'Het bestaat echt',
      body: `Rond $1800$ liet Thomas Young licht door twee smalle spleten vallen. Op het scherm erachter zag hij strepen: licht, donker, licht, donker. Op de donkere plekken heffen de twee wegen elkaar op.

Later deed men het met elektronen, **één voor één**. Elk elektron geeft één stipje op het scherm. Maar na duizenden stipjes verschijnen er weer strepen.

Elk elektron doet dit dus in zijn eentje. Er was niemand anders in de buurt om mee samen te werken.`,
    },
    {
      kind: 'choice',
      question: 'Hoe gebruikt een quantumcomputer dit?',
      options: [
        { text: 'Hij zorgt dat de wegen naar foute antwoorden elkaar opheffen', correct: true, why: 'Dan blijft bij het meten bijna alleen het goede antwoord over.' },
        { text: 'Hij probeert alle antwoorden, en leest ze daarna allemaal uit', why: 'Meten geeft maar één antwoord. Zonder interferentie is dat een willekeurig antwoord.' },
        { text: 'Hij gooit heel snel met munten', why: 'Dat kan een gewone computer ook. Daar is geen qubit voor nodig.' },
      ],
      explain: 'Onthoud deze zin, want hier draait alles om: **laat de foute antwoorden uitdoven**. De kunst is om zulke wegen te bedenken. Dat lukt maar voor een paar soorten problemen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Langs een weg **vermenigvuldig** je, over wegen **tel** je op, en aan het eind neem je het **kwadraat**.
- Getallen met een verschillend teken heffen elkaar op. Dat heet **interferentie**.
- Kansen kunnen dat niet. Daarom is een qubit meer dan een munt.
- Meet je onderweg, dan is de interferentie weg.
- Een quantumalgoritme laat de foute antwoorden uitdoven.`,
    },
  ],
};

const verstrengeling: Lesson = {
  id: 'qc-verstrengeling',
  title: 'Twee qubits en verstrengeling',
  summary: 'Het tensorproduct, en metingen die met elkaar samenhangen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Vier uitkomsten',
      body: `Neem twee qubits, A en B. Meet je ze allebei, dan zijn er vier uitkomsten: $00$, $01$, $10$ en $11$.

Bij elke uitkomst hoort weer een getal. Dus **vier** getallen, met vier kwadraten die samen $1$ zijn.

Bij drie qubits zijn het er acht, en bij tien al $1024$. Elke qubit erbij **verdubbelt** het aantal getallen. Daar komt straks de kracht vandaan, en ook de moeilijkheid.`,
    },
    {
      kind: 'learn',
      title: 'Twee losse pijlen samenvoegen',
      body: `Stel dat A en B elk hun eigen pijl hebben: $(a_0, a_1)$ en $(b_0, b_1)$. Hoe vind je de vier getallen? Gewoon **vermenigvuldigen**, zoals bij kansen:

$$(a_0 b_0,\\ a_0 b_1,\\ a_1 b_0,\\ a_1 b_1)$$

Zo is het getal bij $10$ dus: A geeft $1$, keer B geeft $0$. Deze manier van samenvoegen heet het **tensorproduct**.`,
    },
    {
      kind: 'input',
      question: 'A is $(0{,}6;\\ 0{,}8)$ en B is $(0{,}8;\\ 0{,}6)$. Welk getal hoort bij de uitkomst $11$?',
      mode: 'number',
      answer: 0.48,
      tolerance: 0.005,
      explain: '$0{,}8 \\cdot 0{,}6 = 0{,}48$. De kans is dan $0{,}48^2 \\approx 0{,}23$.',
    },
    {
      kind: 'code',
      title: 'Het tensorproduct',
      body: 'Schrijf `tensor(v, w)` voor twee lijsten van willekeurige lengte. De volgorde: eerst alles met het eerste getal van `v`, dan alles met het tweede, en zo verder.',
      lang: 'python',
      starter: `def tensor(v, w):
    return [a * b for a, b in zip(v, w)]

print(tensor([0.6, 0.8], [1, 0]))
`,
      solution: `def tensor(v, w):
    return [a * b for a in v for b in w]

print(tensor([0.6, 0.8], [1, 0]))
`,
      tests: [
        { name: 'twee qubits', code: 'assert_equal(tensor([1, 2], [3, 5]), [3, 5, 6, 10])' },
        { name: 'drie qubits', code: 'q = [1, 0]\nassert_equal(tensor(tensor([0, 1], q), [0, 1]), [0, 0, 0, 0, 0, 1, 0, 0])' },
        { name: 'de kansen kloppen', code: 'assert abs(sum(x * x for x in tensor([0.6, 0.8], [0.8, -0.6])) - 1) < 1e-9' },
      ],
      hint: 'Je hebt **elke** combinatie nodig, dus twee lussen in elkaar: `for a in v for b in w`.',
      explain: 'Bij drie qubits stond de $1$ op plaats $5$. En $101$ is in het tweetallig stelsel precies $5$. De plaats in de lijst **is** de uitkomst.',
    },
    {
      kind: 'learn',
      title: 'Een poort voor twee',
      body: `Tot nu toe deed elke qubit zijn eigen ding. Er is nog één poort nodig die ze laat **samenwerken**.

De **CNOT** kijkt naar A. Is A een $1$, dan draait hij B om. Is A een $0$, dan doet hij niets.

In onze lijst van vier betekent dat: $00$ en $01$ blijven staan, en $10$ en $11$ wisselen van plaats. Meer is het niet.`,
    },
    {
      kind: 'learn',
      title: 'Verstrengeld',
      body: `Doe nu dit: eerst **H op A**, en dan **CNOT**.

Meet daarna alles eens $100$ keer. Welke uitkomsten zie je nooit? Druk vervolgens op Opnieuw, maak hetzelfde nog eens, en meet dan alleen A.`,
      widget: { type: 'tweequbits', props: {} },
    },
    {
      kind: 'choice',
      question: 'De twee qubits staan op $(0{,}71;\\ 0;\\ 0;\\ 0{,}71)$. Je meet A en krijgt een $1$. Wat weet je over B?',
      options: [
        { text: 'B geeft zeker ook een $1$', correct: true, why: 'Alleen $11$ past nog bij wat je zag. Voor $10$ stond er een nul.' },
        { text: 'Niets, B is nog half om half', why: 'Dat klopte vóór de meting. Nu is alleen $11$ nog over.' },
        { text: 'B geeft zeker een $0$', why: 'Dan was de uitkomst $10$. Daar hoorde het getal $0$ bij, dus die kan niet.' },
      ],
      explain: 'Dit heet **verstrengeling**. Elke qubit apart is puur toeval. Maar samen zijn ze het altijd eens, ook als je ze eerst kilometers uit elkaar brengt.',
    },
    {
      kind: 'code',
      title: 'Los of verstrengeld?',
      body: `Bij losse qubits is de lijst een tensorproduct: $(a_0b_0,\\ a_0b_1,\\ a_1b_0,\\ a_1b_1)$. Vermenigvuldig dan eens de buitenste twee, en de binnenste twee. In beide staat $a_0 a_1 b_0 b_1$!

Schrijf \`verstrengeld(v)\`: \`True\` als die twee producten **niet** gelijk zijn. Sta een verschil van \`1e-9\` toe.`,
      lang: 'python',
      starter: `def verstrengeld(v):
    return v[1] == 0 and v[2] == 0

s = 0.5 ** 0.5
print(verstrengeld([s, 0, 0, s]))
print(verstrengeld([0.5, 0.5, 0.5, 0.5]))
`,
      solution: `def verstrengeld(v):
    return abs(v[0] * v[3] - v[1] * v[2]) > 1e-9

s = 0.5 ** 0.5
print(verstrengeld([s, 0, 0, s]))
print(verstrengeld([0.5, 0.5, 0.5, 0.5]))
`,
      tests: [
        { name: 'het beroemde paar', code: 's = 0.5 ** 0.5\nassert verstrengeld([s, 0, 0, s]) and verstrengeld([0, s, -s, 0])' },
        { name: 'losse qubits', code: 'assert not verstrengeld([1, 0, 0, 0])\nassert not verstrengeld([a * b for a in (0.6, 0.8) for b in (0.8, -0.6)])' },
        { name: 'één min maakt verschil', code: 'assert verstrengeld([0.5, 0.5, 0.5, -0.5]) and not verstrengeld([0.5, 0.5, 0.5, 0.5])' },
      ],
      hint: 'Vergelijk `v[0] * v[3]` met `v[1] * v[2]`.',
      explain: 'Zie je dat dit de **determinant** is van een $2$ bij $2$ tabel? Nul betekent: de tabel is een simpele vermenigvuldiging van een rij en een kolom.',
    },
    {
      kind: 'learn',
      title: 'Gewoon een paar handschoenen?',
      body: `Is dit wel zo bijzonder? Stop een linker- en een rechterhandschoen in twee dozen, en stuur ze de wereld over. Open je er een, dan weet je meteen wat er in de andere zit. Niks geks aan: het lag al vast.

Albert Einstein dacht dat het bij qubits ook zo moest zitten. Er is vast iets wat we nog niet zien, en wat alles al bepaalde.

In $1964$ bedacht John Bell een manier om dat te **testen**. Met een spelletje.`,
    },
    {
      kind: 'learn',
      title: 'Het spel',
      body: `Anna en Bo zitten ver uit elkaar en kunnen niet praten. Elk krijgt een vraag: $0$ of $1$, op toeval. Elk zegt meteen $0$ of $1$ terug.

- Kregen ze **allebei** vraag $1$? Dan winnen ze als hun antwoorden **verschillen**.
- In alle andere gevallen winnen ze als de antwoorden **gelijk** zijn.

Vooraf mogen ze een plan maken. Zoek het beste plan. Probeer daarna de qubits.`,
      widget: { type: 'kansspel', props: {} },
    },
    {
      kind: 'code',
      title: 'Alle plannen langs',
      body: 'Een plan is: wat zegt Anna bij vraag $0$ en bij vraag $1$, en wat zegt Bo? Schrijf `beste_plan()`. Ga alle $16$ plannen langs, en geef de hoogste kans om te winnen.',
      lang: 'python',
      starter: `def wint(vraag_a, vraag_b, zegt_a, zegt_b):
    moet_verschillen = vraag_a == 1 and vraag_b == 1
    return (zegt_a != zegt_b) == moet_verschillen

def beste_plan():
    return 0.5

print(beste_plan())
`,
      solution: `def wint(vraag_a, vraag_b, zegt_a, zegt_b):
    moet_verschillen = vraag_a == 1 and vraag_b == 1
    return (zegt_a != zegt_b) == moet_verschillen

def beste_plan():
    beste = 0
    for a in [(0, 0), (0, 1), (1, 0), (1, 1)]:
        for b in [(0, 0), (0, 1), (1, 0), (1, 1)]:
            goed = sum(wint(x, y, a[x], b[y]) for x in (0, 1) for y in (0, 1))
            beste = max(beste, goed / 4)
    return beste

print(beste_plan())
`,
      tests: [
        { name: 'het maximum', code: 'assert_equal(beste_plan(), 0.75)' },
        { name: 'het rekent echt', code: 'oud = wint\ndef wint(x, y, a, b):\n    return a == b\nr = beste_plan()\nwint = oud\nassert_equal(r, 1.0)' },
      ],
      hint: 'Laat `a` en `b` elk langs `[(0, 0), (0, 1), (1, 0), (1, 1)]` lopen. Bij vraag `x` zegt Anna dan `a[x]`.',
      explain: 'Beter dan $75\\%$ kan niet, wat er ook in de dozen zit. Ook toeval helpt niet: dat is alleen loten tussen plannen die zelf hoogstens $75\\%$ halen.',
    },
    {
      kind: 'learn',
      title: 'En toch 85 procent',
      body: `Met een verstrengeld paar winnen ze $\\cos^2(22{,}5°) \\approx 85\\%$. Elk draait de eigen qubit een beetje, afhankelijk van de vraag, en meet dan.

Dat is geen theorie. Het is gemeten, steeds strenger. In $2015$ deden onderzoekers in Delft de proef met twee diamanten op $1{,}3$ kilometer van elkaar. In $2022$ kregen Alain Aspect, John Clauser en Anton Zeilinger er de Nobelprijs voor.

De handschoenen zijn dus van tafel. De antwoorden lagen **niet** allemaal van tevoren vast in de dozen.`,
    },
    {
      kind: 'choice',
      question: 'Kan Anna hiermee sneller dan het licht een bericht naar Bo sturen?',
      options: [
        { text: 'Nee. Bo ziet alleen toeval, wat Anna ook doet', correct: true, why: 'Pas als ze hun lijstjes naast elkaar leggen, zie je het verband. En die lijstjes gaan gewoon per telefoon.' },
        { text: 'Ja, want haar meting verandert zijn qubit', why: 'Ze kan niet kiezen **wat** ze meet. Ze krijgt een willekeurige $0$ of $1$, en Bo dus ook.' },
        { text: 'Ja, maar alleen als ze dicht bij elkaar zijn', why: 'De afstand maakt niets uit. Het lukt nooit.' },
      ],
      explain: 'Er is wel verband, maar geen boodschap. Voor geheime sleutels is dat juist handig: Anna en Bo krijgen dezelfde toevallige cijfers, en merken het als iemand meekijkt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Twee qubits hebben **vier** getallen. Elke qubit erbij verdubbelt dat.
- Losse qubits voeg je samen met het **tensorproduct**: alles keer alles.
- **CNOT** draait B om als A een $1$ is.
- Bij **verstrengelde** qubits is elk apart toeval, maar samen hangen ze samen.
- Bells spel laat zien dat dit meer is dan een paar handschoenen. Berichten sturen kun je er niet mee.`,
    },
  ],
};

const deutsch: Lesson = {
  id: 'qc-deutsch',
  title: 'Het algoritme van Deutsch',
  summary: 'Eén vraag in plaats van twee: het eerste voorbeeld van quantumvoordeel.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Echt of nep?',
      body: `Je krijgt een munt. Een **echte** munt heeft kop en munt. Een **neppe** heeft twee dezelfde kanten.

Hoe vaak moet je kijken om te weten of hij echt is? Eén kant zegt niets: je ziet kop, maar wat zit er op de achterkant? Je moet **beide** kanten bekijken. Twee keer dus.

Een quantumcomputer kan het in één keer. Dit was het allereerste voorbeeld waarin een quantumcomputer echt iets beter doet.`,
    },
    {
      kind: 'learn',
      title: 'De zwarte doos',
      body: `We maken er een rekenprobleem van. Een doos krijgt een $0$ of een $1$, en geeft een $0$ of een $1$ terug. We noemen dat $f(0)$ en $f(1)$. Er zijn maar vier dozen mogelijk:

| $f(0)$ | $f(1)$ | |
|---|---|---|
| 0 | 0 | gelijk |
| 1 | 1 | gelijk |
| 0 | 1 | verschillend |
| 1 | 0 | verschillend |

De vraag is alleen: zijn de twee antwoorden **gelijk** of **verschillend**?`,
    },
    {
      kind: 'choice',
      question: 'Je vraagt de doos $f(0)$ en krijgt $1$. Weet je nu of de antwoorden gelijk zijn?',
      options: [
        { text: 'Nee, $f(1)$ kan nog $0$ of $1$ zijn', correct: true, why: 'Er blijven twee dozen over: een van elke soort.' },
        { text: 'Ja, ze zijn gelijk', why: 'Dat weet je pas als $f(1)$ ook $1$ blijkt te zijn.' },
        { text: 'Ja, ze zijn verschillend', why: 'De doos die altijd $1$ geeft, bestaat ook.' },
      ],
      explain: 'Met gewone vragen heb je er dus altijd **twee** nodig. Slimmer vragen helpt niet, want er valt maar één ding te vragen.',
    },
    {
      kind: 'learn',
      title: 'De doos als stempel',
      body: `Een quantumdoos moet terug te draaien zijn. Met een handigheidje kun je hem zo bouwen dat hij het antwoord in het **teken** zet:

- is $f(x) = 0$, dan blijft het getal bij $x$ staan;
- is $f(x) = 1$, dan krijgt het getal bij $x$ een **minteken**.

Een stempel dus. En let op: staat de pijl schuin, met een getal bij $0$ én bij $1$, dan stempelt de doos ze **allebei** in één keer.`,
    },
    {
      kind: 'input',
      question: 'Hoe komt dat antwoord in het teken? De doos schrijft het in een hulpqubit: bij een $1$ draait hij die om, met X. De hulpqubit staat op $(0{,}71;\\ -0{,}71)$. Na X staat er iets anders. Hoeveel keer het oude is dat?',
      mode: 'number',
      answer: -1,
      hint: 'X verwisselt de twee getallen. Vergelijk het resultaat met wat er stond.',
      explain: 'X geeft $(-0{,}71;\\ 0{,}71)$, en dat is $-1$ keer het oude. De hulpqubit is niet echt veranderd: er is alleen een min bijgekomen. En die min hoort net zo goed bij $x$.',
    },
    {
      kind: 'learn',
      title: 'H, doos, H',
      body: `Nu het hele recept:

1. doe **H**, zodat $0$ en $1$ allebei meedoen;
2. laat de doos één keer **stempelen**;
3. doe weer **H**, en meet.

Speel eerst met gewone vragen. Kies dan de quantumvraag, en loop de stappen langs met verschillende dozen.`,
      widget: { type: 'zwartedoos', props: {} },
    },
    {
      kind: 'choice',
      question: 'Na de doos staat er $(-0{,}71;\\ 0{,}71)$. Wat gebeurt er bij de laatste H?',
      options: [
        { text: 'Bij $0$ heffen de getallen elkaar op, dus je meet zeker een $1$', correct: true, why: 'Bij $0$: $-0{,}5 + 0{,}5 = 0$. Bij $1$: $-0{,}5 - 0{,}5 = -1$. In het kwadraat $100\\%$.' },
        { text: 'Bij $1$ heffen ze elkaar op, dus je meet zeker een $0$', why: 'Dat gebeurt als beide getallen **hetzelfde** teken hebben.' },
        { text: 'Je meet half om half', why: 'Dat was vóór de laatste H zo. Die H laat de wegen juist samenkomen.' },
      ],
      explain: 'Verschillende tekens geven een $1$, gelijke tekens een $0$. En de tekens waren de antwoorden.',
    },
    {
      kind: 'code',
      title: 'Het algoritme van Deutsch',
      body: 'Schrijf `deutsch(f)`. Begin met `[1, 0]`, doe H, laat de doos stempelen, doe H, en kijk welke uitkomst kans $1$ heeft. Geef `"gelijk"` of `"verschillend"`.',
      lang: 'python',
      starter: `s = 0.5 ** 0.5

def hadamard(v):
    return [s * (v[0] + v[1]), s * (v[0] - v[1])]

def stempel(f, v):
    return [(-1) ** f(x) * v[x] for x in (0, 1)]

def deutsch(f):
    v = [1, 0]
    return "gelijk" if v[0] ** 2 > 0.5 else "verschillend"

dozen = [lambda x: 0, lambda x: 1, lambda x: x, lambda x: 1 - x]
print([deutsch(f) for f in dozen])
`,
      solution: `s = 0.5 ** 0.5

def hadamard(v):
    return [s * (v[0] + v[1]), s * (v[0] - v[1])]

def stempel(f, v):
    return [(-1) ** f(x) * v[x] for x in (0, 1)]

def deutsch(f):
    v = hadamard([1, 0])
    v = stempel(f, v)
    v = hadamard(v)
    return "gelijk" if v[0] ** 2 > 0.5 else "verschillend"

dozen = [lambda x: 0, lambda x: 1, lambda x: x, lambda x: 1 - x]
print([deutsch(f) for f in dozen])
`,
      tests: [
        { name: 'neppe munten', code: 'assert_equal([deutsch(lambda x: 0), deutsch(lambda x: 1)], ["gelijk", "gelijk"])' },
        { name: 'echte munten', code: 'assert_equal([deutsch(lambda x: x), deutsch(lambda x: 1 - x)], ["verschillend", "verschillend"])' },
        { name: 'één keer stempelen', code: 'n = []\noud = stempel\ndef stempel(f, v):\n    n.append(1)\n    return oud(f, v)\ndeutsch(lambda x: x)\nstempel = oud\nassert_equal(len(n), 1)' },
      ],
      hint: 'Drie regels: `v = hadamard(v)`, `v = stempel(f, v)`, `v = hadamard(v)`.',
      explain: 'Eerlijk is eerlijk: onze **simulatie** roept `f` wel twee keer aan, want een gewone computer moet elk getal apart uitrekenen. Een echte quantumdoos doet beide in één keer.',
    },
    {
      kind: 'choice',
      question: 'De quantumvraag zegt: verschillend. Weet je nu ook wat $f(0)$ is?',
      options: [
        { text: 'Nee, dat kan nog $0$ of $1$ zijn', correct: true, why: 'Je hebt één bit gemeten, en dus één ding geleerd: gelijk of verschillend.' },
        { text: 'Ja, want de doos heeft $f(0)$ uitgerekend', why: 'Dat zat in de tekens. Maar bij het meten krijg je maar één bit te zien.' },
        { text: 'Ja, dat is dan $0$', why: 'De doos met $f(0) = 1$ en $f(1) = 0$ geeft precies dezelfde uitkomst.' },
      ],
      explain: 'Dit is belangrijk. Je krijgt **niet** alle antwoorden. Je krijgt één eigenschap van de antwoorden samen, en alleen als je een slimme interferentie weet te bedenken.',
    },
    {
      kind: 'learn',
      title: 'Groter maken',
      body: `Van twee naar één vraag, is dat nu alles? Neem een doos met $n$ bits als invoer. Er is beloofd dat hij óf altijd **hetzelfde** antwoord geeft, óf precies bij de **helft** van de invoer een $1$.

Met gewone vragen kun je pech hebben. Je vraagt en vraagt, en krijgt steeds hetzelfde antwoord. Pas als je er één **meer dan de helft** hebt gehad, weet je het zeker.

De quantumversie, van Deutsch en Jozsa, heeft nog steeds genoeg aan **één** vraag.`,
    },
    {
      kind: 'input',
      question: 'Een doos heeft $10$ bits invoer, dus $1024$ mogelijke vragen. Hoeveel gewone vragen heb je in het slechtste geval nodig om het **zeker** te weten?',
      mode: 'number',
      answer: 513,
      explain: 'De helft is $512$. Zijn die allemaal hetzelfde, dan kan de andere helft nog anders zijn. Bij vraag $513$ is het beslist.',
    },
    {
      kind: 'code',
      title: 'Deutsch en Jozsa',
      body: `Doe H op alle $n$ qubits, stempel, en doe weer H op alle qubits. Het getal bij de uitkomst $00\\ldots0$ blijkt dan het **gemiddelde van alle tekens** te zijn.

Schrijf \`kans_op_nullen(f, n)\`: dat gemiddelde in het kwadraat. De invoer \`x\` loopt van $0$ tot $2^n$.`,
      lang: 'python',
      starter: `def kans_op_nullen(f, n):
    tekens = [1 for x in range(2 ** n)]
    return (sum(tekens) / len(tekens)) ** 2

print(kans_op_nullen(lambda x: 1, 5))
print(kans_op_nullen(lambda x: x % 2, 5))
`,
      solution: `def kans_op_nullen(f, n):
    tekens = [(-1) ** f(x) for x in range(2 ** n)]
    return (sum(tekens) / len(tekens)) ** 2

print(kans_op_nullen(lambda x: 1, 5))
print(kans_op_nullen(lambda x: x % 2, 5))
`,
      tests: [
        { name: 'altijd hetzelfde', code: 'assert_equal([kans_op_nullen(lambda x: 0, 4), kans_op_nullen(lambda x: 1, 4)], [1.0, 1.0])' },
        { name: 'half om half', code: 'assert_equal(kans_op_nullen(lambda x: x % 2, 4), 0.0)\nassert_equal(kans_op_nullen(lambda x: bin(x).count("1") % 2, 6), 0.0)' },
        { name: 'belofte gebroken', code: 'assert_equal(kans_op_nullen(lambda x: x == 3, 2), 0.25)' },
      ],
      hint: 'Het teken bij `x` is `(-1) ** f(x)`.',
      explain: 'Meet je allemaal nullen, dan is de doos saai. Meet je iets anders, dan is hij half om half. Zeker weten, met één vraag.',
    },
    {
      kind: 'choice',
      question: 'Is dit in de praktijk een enorm voordeel?',
      options: [
        { text: 'Niet echt. Een paar willekeurige gewone vragen geven je al bijna zekerheid', correct: true, why: 'Bij $20$ keer hetzelfde antwoord is de kans dat je je vergist kleiner dan één op $500\\,000$.' },
        { text: 'Ja, hiermee kraak je alle codes', why: 'Zulke dozen komen in het echt niet voor. Het is een speelgoedprobleem.' },
        { text: 'Nee, want het werkt alleen in theorie', why: 'Het is vaak gedaan, op echte qubits. Alleen heb je er weinig aan.' },
      ],
      explain: 'David Deutsch bedacht het idee in $1985$. De nette versie die je hier maakte, kwam later. Het belang zit niet in het probleem, maar in het bewijs dat het **kan**. Daarna gingen mensen zoeken naar problemen die er wél toe doen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De vraag: zijn $f(0)$ en $f(1)$ **gelijk**? Gewoon kost dat twee vragen.
- Een quantumdoos zet zijn antwoord in het **teken**.
- H, doos, H: de tekens laten één van de twee uitkomsten uitdoven.
- Je leert één **eigenschap** van alle antwoorden samen, niet de antwoorden zelf.
- H, iets met tekens, H: dit patroon zit in bijna elk quantumalgoritme.`,
    },
  ],
};

const grover: Lesson = {
  id: 'qc-grover',
  title: 'Zoeken met Grover',
  summary: 'Een naald in een hooiberg van $N$ strootjes in ongeveer $\\sqrt N$ stappen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een naald in een hooiberg',
      body: `Er staan $N$ dichte doosjes. In één zit een naald. Er is geen volgorde, en geen enkele aanwijzing.

Dan zit er niets anders op dan ze een voor een openmaken. Gemiddeld ben je halverwege klaar, en met pech pas bij de laatste. Bij een miljoen doosjes zijn dat er een half miljoen.

Lov Grover vond in $1996$ een quantumalgoritme dat er ongeveer $\\sqrt N$ stappen over doet. Bij een miljoen doosjes: minder dan $800$.`,
    },
    {
      kind: 'learn',
      title: 'Eerlijk beginnen',
      body: `We weten niets, dus alle doosjes krijgen hetzelfde getal. Bij $N$ doosjes is dat $\\frac{1}{\\sqrt N}$, want dan zijn alle kwadraten samen $1$.

Meet je nu, dan krijg je een willekeurig doosje. De kans op de naald is $\\frac1N$. Net zo goed als gokken.

We moeten dus zorgen dat het getal bij de naald **groeit**, en de rest krimpt. Dat gaat in twee stappen, die we steeds herhalen.`,
    },
    {
      kind: 'input',
      question: 'Er zijn $16$ doosjes, allemaal met hetzelfde getal. Welk getal staat er bij elk doosje?',
      mode: 'number',
      answer: 0.25,
      explain: '$\\frac{1}{\\sqrt{16}} = \\frac14$. Controle: $16 \\cdot \\left(\\frac14\\right)^2 = 1$.',
    },
    {
      kind: 'learn',
      title: 'Stap 1: een stempel',
      body: `Er is een doos die een oplossing kan **herkennen**. Net als bij Deutsch zet hij het antwoord in het teken: bij de naald komt een min, en bij de rest gebeurt niets.

Meten heeft nu nog geen zin. Een min verandert het kwadraat niet, dus alle kansen zijn nog gelijk.

Maar het **gemiddelde** van alle getallen is wel een beetje gezakt. En dat gaan we gebruiken.`,
    },
    {
      kind: 'learn',
      title: 'Stap 2: spiegelen',
      body: `Spiegel nu elk getal om het **gemiddelde**. Wat er net boven zat, komt er net onder. En wat er ver onder zat, komt er ver boven:

$$\\text{nieuw} = 2 \\cdot \\text{gemiddelde} - \\text{oud}$$

De naald stond ver onder het gemiddelde, door die min. Dus schiet hij omhoog! Doe eerst rustig de twee losse stappen. Doe daarna een paar hele rondes.`,
      widget: { type: 'naald', props: {} },
    },
    {
      kind: 'input',
      question: 'Met $4$ doosjes: na het stempel staan er $\\frac12, \\frac12, -\\frac12, \\frac12$. Het gemiddelde is $\\frac14$. Wat wordt het getal bij de naald na het spiegelen?',
      mode: 'number',
      answer: 1,
      explain: '$2 \\cdot \\frac14 - \\left(-\\frac12\\right) = \\frac12 + \\frac12 = 1$. En de andere worden $\\frac12 - \\frac12 = 0$. Eén ronde, en je vindt de naald **zeker**.',
    },
    {
      kind: 'code',
      title: 'Spiegelen',
      body: 'Schrijf `spiegel(v)`: elk getal wordt twee keer het gemiddelde, min het oude getal.',
      lang: 'python',
      starter: `def spiegel(v):
    return v

print(spiegel([0.5, 0.5, -0.5, 0.5]))
`,
      solution: `def spiegel(v):
    gemiddelde = sum(v) / len(v)
    return [2 * gemiddelde - x for x in v]

print(spiegel([0.5, 0.5, -0.5, 0.5]))
`,
      tests: [
        { name: 'vier doosjes', code: 'assert_equal(spiegel([0.5, 0.5, -0.5, 0.5]), [0.0, 0.0, 1.0, 0.0])' },
        { name: 'alles gelijk blijft gelijk', code: 'assert_equal(spiegel([0.25] * 16), [0.25] * 16)' },
        { name: 'de lengte blijft 1', code: 'assert abs(sum(x * x for x in spiegel([0.6, 0.0, -0.8])) - 1) < 1e-9' },
      ],
      hint: 'Reken het gemiddelde één keer uit, vóór de lijst.',
      explain: 'De lengte blijft $1$, dus het is een echte poort: een spiegeling. Je maakt hem uit H-poorten, een stempel bij $00\\ldots0$, en weer H-poorten.',
    },
    {
      kind: 'code',
      title: 'Het hele algoritme',
      body: 'Schrijf `grover(N, naald, rondes)`. Begin gelijk, en doe in elke ronde: draai het teken bij `naald` om, en spiegel. Geef de **kans** dat je de naald meet.',
      lang: 'python',
      starter: `from math import sqrt

def spiegel(v):
    gemiddelde = sum(v) / len(v)
    return [2 * gemiddelde - x for x in v]

def grover(N, naald, rondes):
    v = [1 / sqrt(N)] * N
    return v[naald] ** 2

for r in range(7):
    print(r, round(grover(16, 9, r), 3))
`,
      solution: `from math import sqrt

def spiegel(v):
    gemiddelde = sum(v) / len(v)
    return [2 * gemiddelde - x for x in v]

def grover(N, naald, rondes):
    v = [1 / sqrt(N)] * N
    for _ in range(rondes):
        v[naald] = -v[naald]
        v = spiegel(v)
    return v[naald] ** 2

for r in range(7):
    print(r, round(grover(16, 9, r), 3))
`,
      tests: [
        { name: 'nog niets gedaan', code: 'assert abs(grover(16, 3, 0) - 1 / 16) < 1e-9' },
        { name: 'vier doosjes, één ronde', code: 'assert abs(grover(4, 2, 1) - 1) < 1e-9' },
        { name: 'zestien doosjes', code: 'assert abs(grover(16, 0, 3) - 0.96131897) < 1e-6 and abs(grover(16, 15, 1) - 0.47265625) < 1e-6' },
        { name: 'duizend doosjes', code: 'assert grover(1024, 700, 25) > 0.999' },
      ],
      hint: 'In de lus: `v[naald] = -v[naald]`, en dan `v = spiegel(v)`.',
      explain: 'Bij $16$ doosjes is de kans na drie rondes $96\\%$. Kijk ook wat er daarna gebeurt in je uitvoer!',
    },
    {
      kind: 'choice',
      question: 'Kies $16$ doosjes, en doe zes hele rondes. Wat gebeurt er met de kans?',
      widget: { type: 'naald', props: {} },
      options: [
        { text: 'Hij stijgt tot $96\\%$ bij ronde $3$, en zakt daarna weer', correct: true, why: 'Bij ronde $6$ is hij nog maar $2\\%$. Slechter dan gokken!' },
        { text: 'Hij wordt steeds groter', why: 'Dat zou je verwachten. Maar kijk eens wat er na ronde $3$ gebeurt.' },
        { text: 'Hij blijft op $96\\%$ staan', why: 'Er is geen rem. Elke ronde draait gewoon door.' },
      ],
      explain: 'Je moet dus op het **juiste moment** stoppen. En je mag tussendoor niet kijken, want meten maakt alles kapot.',
    },
    {
      kind: 'learn',
      title: 'Het is weer een pijl',
      body: `Waarom gaat het heen en weer? Teken een pijl met maar twee richtingen: **omhoog** is de naald, **naar rechts** is al het andere.

In het begin wijst de pijl bijna naar rechts, met een kleine hoek $\\alpha$ omhoog. Elke ronde is twee keer spiegelen. En twee spiegels achter elkaar zijn samen een **draai**, van $2\\alpha$.

De pijl draait dus rustig rond. Je stopt als hij zo goed mogelijk omhoog wijst. Ga je door, dan draait hij er weer voorbij.`,
    },
    {
      kind: 'input',
      question: 'Bij $4$ doosjes is de beginhoek $30$ graden, en elke ronde komt er $60$ graden bij. Hoeveel graden is de hoek na **twee** rondes?',
      mode: 'number',
      answer: 150,
      explain: '$30 + 60 + 60 = 150$. Na één ronde stond hij op $90$, precies goed. Nu is hij er voorbij: $\\sin^2(150°) = 0{,}25$. Terug bij gokken.',
    },
    {
      kind: 'learn',
      title: 'Waarom een wortel?',
      body: `Bij veel doosjes is de beginhoek klein, ongeveer $\\frac{1}{\\sqrt N}$ (in radialen). Elke ronde komt er twee keer zoveel bij: $\\frac{2}{\\sqrt N}$.

Je moet naar een kwartslag, en dat is $\\frac{\\pi}{2}$. Dus:

$$\\text{aantal rondes} \\approx \\frac{\\pi}{2} : \\frac{2}{\\sqrt N} = \\frac{\\pi}{4} \\sqrt N$$

Bij $100$ keer zo veel doosjes heb je dus maar $10$ keer zo veel rondes nodig.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel rondes zijn dat bij een miljoen doosjes? Rond af op een geheel getal.',
      mode: 'number',
      answer: '1000*pi/4',
      tolerance: 0.005,
      explain: '$\\frac{\\pi}{4} \\cdot 1000 \\approx 785$. Zonder quantum zijn het er gemiddeld $500\\,000$.',
    },
    {
      kind: 'code',
      title: 'Het juiste moment',
      body: 'Schrijf `beste_rondes(N)`. Doe steeds een ronde erbij, zolang de kans nog **groter** wordt. Geef hoeveel rondes het beste was. Je hoeft geen lange lijst bij te houden: alle doosjes zonder naald hebben hetzelfde getal.',
      lang: 'python',
      starter: `from math import sqrt, pi

def ronde(naald, rest, N):
    naald = -naald
    gemiddelde = (naald + (N - 1) * rest) / N
    return 2 * gemiddelde - naald, 2 * gemiddelde - rest

def beste_rondes(N):
    naald = rest = 1 / sqrt(N)
    return 0

for N in (4, 16, 64, 1024):
    print(N, beste_rondes(N), round(pi / 4 * sqrt(N), 1))
`,
      solution: `from math import sqrt, pi

def ronde(naald, rest, N):
    naald = -naald
    gemiddelde = (naald + (N - 1) * rest) / N
    return 2 * gemiddelde - naald, 2 * gemiddelde - rest

def beste_rondes(N):
    naald = rest = 1 / sqrt(N)
    aantal = 0
    while True:
        volgende, rest = ronde(naald, rest, N)
        if volgende ** 2 <= naald ** 2:
            return aantal
        naald = volgende
        aantal += 1

for N in (4, 16, 64, 1024):
    print(N, beste_rondes(N), round(pi / 4 * sqrt(N), 1))
`,
      tests: [
        { name: 'klein', code: 'assert_equal([beste_rondes(N) for N in (4, 8, 16, 64)], [1, 2, 3, 6])' },
        { name: 'groter', code: 'assert_equal(beste_rondes(1024), 25)' },
        { name: 'een miljoen', code: 'assert abs(beste_rondes(10 ** 6) - 785) <= 1' },
      ],
      hint: 'Bewaar de nieuwe waarden apart. Is de nieuwe kans niet groter dan de oude, geef dan het aantal van daarvoor.',
      explain: 'De formule zit er steeds vlakbij. Je hoeft dus alleen $N$ te kennen, en kunt van tevoren uitrekenen wanneer je stopt.',
    },
    {
      kind: 'choice',
      question: 'Waarvoor zou Grover het **meest** zinvol zijn?',
      options: [
        { text: 'Een puzzel waarbij je een oplossing snel kunt controleren, maar niet weet waar te zoeken', correct: true, why: 'De "doosjes" zijn dan alle mogelijke oplossingen. Die hoef je nergens op te slaan.' },
        { text: 'Een naam opzoeken in een telefoonboek', why: 'Eerst alle namen inladen kost al $N$ stappen. En in een gesorteerde lijst vind je hem gewoon in een paar stappen.' },
        { text: 'Zoeken op internet', why: 'Daar staat een kant-en-klare index voor klaar. Eén opzoeking, en je hebt het.' },
      ],
      explain: 'Bedenk wel: een wortel is mooi, maar geen wonder. Bij $2^{128}$ sleutels blijven er $2^{64}$ rondes over. En er is **bewezen** dat het niet sneller kan dan dit.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Begin met alle getallen gelijk. Dan herhaal je twee stappen.
- **Stempel**: de naald krijgt een minteken. **Spiegel** om het gemiddelde: de naald schiet omhoog.
- Eigenlijk draait er een pijl, elke ronde een vast stukje.
- Na ongeveer $\\frac{\\pi}{4}\\sqrt N$ rondes moet je **stoppen**. Doorgaan maakt het slechter.
- Dit is een wortel sneller dan gewoon zoeken. Meer zit er niet in.`,
    },
  ],
};

const grenzen: Lesson = {
  id: 'qc-grenzen',
  title: 'Wat het niet kan',
  summary: 'Shor, cryptografie en waarom quantumcomputers geen wondermachines zijn.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'De mythe',
      body: `Je leest het overal: *"Een quantumcomputer probeert alle mogelijkheden tegelijk."*

Er zit iets waars in. Met $50$ qubits kun je meer dan een biljard getallen tegelijk laten meedoen. Maar aan het eind **meet** je, en dan krijg je er één. Zomaar een.

Je weet nu wat er nog bij moet: een slimme interferentie, die alle foute antwoorden laat uitdoven. Voor de meeste problemen heeft niemand zo'n truc gevonden.`,
    },
    {
      kind: 'choice',
      question: 'Iemand zegt: "Met $300$ qubits kun je alle routes langs $50$ steden tegelijk uitrekenen, dus dan heb je meteen de kortste." Wat klopt er niet?',
      options: [
        { text: 'Je kunt er maar één uitlezen, en dat is een willekeurige', correct: true, why: 'Alles uitrekenen is niet het probleem. Het **eruit halen** wel.' },
        { text: 'Zoveel routes bestaan er niet', why: 'Het zijn er juist gigantisch veel. Meer dan er atomen op aarde zijn.' },
        { text: 'Qubits kunnen niet met afstanden rekenen', why: 'Alles wat een gewone computer kan uitrekenen, kan een quantumcomputer ook.' },
      ],
      explain: 'Met Grover wordt het zoeken wel wat sneller, een wortel. Maar de wortel uit iets onmogelijks is meestal nog steeds onmogelijk.',
    },
    {
      kind: 'learn',
      title: 'Een ritme in de resten',
      body: `Er is één groot probleem waar het wél lukt: getallen **ontbinden in factoren**. Peter Shor vond in $1994$ hoe. Het begint met gewone getaltheorie.

Neem $N = 15$ en $a = 7$. Vermenigvuldig steeds met $7$, en neem de rest bij delen door $15$: $1, 7, 4, 13, 1, 7, 4, 13, \\ldots$ Er zit een **ritme** in, van $4$ stappen.

Kies andere getallen. Uit dat ritme rollen soms zomaar de factoren!`,
      widget: { type: 'restritme', props: {} },
    },
    {
      kind: 'input',
      question: 'Neem $N = 21$ en $a = 2$. Na hoeveel stappen begint het ritme opnieuw?',
      widget: { type: 'restritme', props: { n0: 21, a0: 2 } },
      mode: 'number',
      answer: 6,
      explain: '$1, 2, 4, 8, 16, 11$, en dan weer $1$. Want $2 \\cdot 11 = 22$, en dat is $1$ meer dan $21$.',
    },
    {
      kind: 'learn',
      title: 'Van ritme naar factoren',
      body: `Hoe werkt dat? Bij $7$ en $15$ is het ritme $4$. Dus $7^4 - 1$ is deelbaar door $15$. Maar dat kun je splitsen, met het merkwaardige product:

$$7^4 - 1 = (7^2 - 1)(7^2 + 1) = 48 \\cdot 50$$

Samen zijn $48$ en $50$ deelbaar door $15$. Los van elkaar niet! Dan moet elk een **stukje** van $15$ hebben. Met de grootste gemene deler haal je dat eruit:

$$\\begin{aligned} \\text{ggd}(48, 15) &= 3 \\\\ \\text{ggd}(50, 15) &= 5 \\end{aligned}$$`,
    },
    {
      kind: 'code',
      title: 'Het ritme vinden',
      body: 'Schrijf `periode(a, N)`: het kleinste aantal stappen waarna de rest weer $1$ is. Neem aan dat `a` en `N` geen deler gemeen hebben.',
      lang: 'python',
      starter: `def periode(a, N):
    return 1

print([(a, periode(a, 15)) for a in (2, 4, 7, 11)])
`,
      solution: `def periode(a, N):
    rest, stappen = a % N, 1
    while rest != 1:
        rest = rest * a % N
        stappen += 1
    return stappen

print([(a, periode(a, 15)) for a in (2, 4, 7, 11)])
`,
      tests: [
        { name: 'bij 15', code: 'assert_equal([periode(a, 15) for a in (2, 4, 7, 11)], [4, 2, 4, 2])' },
        { name: 'bij 21 en 35', code: 'assert_equal([periode(2, 21), periode(4, 21), periode(2, 35)], [6, 3, 12])' },
        { name: 'iets groter', code: 'assert_equal(periode(2, 101 * 103), 5100)' },
      ],
      hint: 'Begin met `rest = a % N` en één stap. Vermenigvuldig met `a` tot de rest $1$ is.',
      explain: 'Voor kleine getallen gaat dit prima. Maar bij een getal van $600$ cijfers kan het ritme zelf ook honderden cijfers lang zijn. Dan ben je er niet meer voor het einde van het heelal.',
    },
    {
      kind: 'code',
      title: 'Ontbinden',
      body: 'Schrijf `factoren(N)`. Probeer `a = 2, 3, 4, …`. Heeft `a` al een deler gemeen met `N`, dan ben je klaar. Zoek anders het ritme `r`. Is `r` even, bereken dan `ggd(a ** (r // 2) - 1, N)`. Is dat niet $1$ en niet `N`, dan heb je een factor. Geef `(kleinste, grootste)`.',
      lang: 'python',
      starter: `from math import gcd

def periode(a, N):
    rest, stappen = a % N, 1
    while rest != 1:
        rest = rest * a % N
        stappen += 1
    return stappen

def factoren(N):
    for a in range(2, N):
        d = gcd(a, N)
        if d > 1:
            return tuple(sorted((d, N // d)))
        d = 1
        if 1 < d < N:
            return tuple(sorted((d, N // d)))

print(factoren(15), factoren(3233))
`,
      solution: `from math import gcd

def periode(a, N):
    rest, stappen = a % N, 1
    while rest != 1:
        rest = rest * a % N
        stappen += 1
    return stappen

def factoren(N):
    for a in range(2, N):
        d = gcd(a, N)
        if d > 1:
            return tuple(sorted((d, N // d)))
        r = periode(a, N)
        if r % 2 == 0:
            d = gcd(pow(a, r // 2, N) - 1, N)
        if 1 < d < N:
            return tuple(sorted((d, N // d)))

print(factoren(15), factoren(3233))
`,
      tests: [
        { name: 'kleine getallen', code: 'assert_equal([factoren(15), factoren(21), factoren(35)], [(3, 5), (3, 7), (5, 7)])' },
        { name: 'via het ritme', code: 'n = []\noud = periode\ndef periode(a, N):\n    n.append(a)\n    return oud(a, N)\nu = factoren(3233)\nperiode = oud\nassert_equal(u, (53, 61))\nassert len(n) >= 1 and len(n) < 10, "gebruik het ritme, en stop zodra je een factor hebt"' },
      ],
      hint: 'Vul de plek van `d = 1` aan: `r = periode(a, N)`, en als `r` even is `d = gcd(pow(a, r // 2, N) - 1, N)`.',
      explain: 'Dit is het hele algoritme van Shor, op één stap na. `pow(a, r // 2, N)` rekent de macht meteen met resten uit, dan blijven de getallen klein.',
    },
    {
      kind: 'learn',
      title: 'Het quantumstukje',
      body: `Alleen het **ritme zoeken** is moeilijk. En daar is interferentie voor gemaakt.

Laat alle machten tegelijk meedoen. Tel de wegen dan op met steeds een beetje draai, zoals bij de Fourierreeks van een geluid. Past de draai niet bij het ritme, dan wijzen de pijltjes alle kanten op en heffen ze elkaar op. Past hij wel, dan versterken ze elkaar.

Wat overblijft, verklapt het ritme. Zoals je uit een geluid de toonhoogte haalt. In $2001$ ontbond een quantumcomputer zo het getal $15$.`,
    },
    {
      kind: 'learn',
      title: 'Wat er dan breekt',
      body: `Veel beveiliging op internet steunt erop dat factoren zoeken te lang duurt. Een grote quantumcomputer haalt dat onderuit: RSA, en ook de sleuteluitwisseling van Diffie en Hellman en die met krommen.

Zover is het nog niet. De machines van nu hebben honderden tot een paar duizend qubits, die nog vaak fouten maken. Voor een echte RSA-sleutel zijn er naar schatting honderdduizenden tot miljoenen nodig.

Toch wordt er al overgestapt. In $2024$ kwamen de eerste officiële standaarden uit van methoden die hier **wel** tegen kunnen. Want wie vandaag geheime berichten opslaat, kan ze later alsnog openmaken.`,
    },
    {
      kind: 'choice',
      question: 'Een wachtwoordkluis gebruikt een gewone geheime sleutel van $256$ bits, zonder factoren of krommen. Wat doet een quantumcomputer daarmee?',
      options: [
        { text: 'Hoogstens Grover: het voelt dan als $128$ bits. Nog steeds veilig', correct: true, why: '$\\sqrt{2^{256}} = 2^{128}$. Dat is nog steeds onvoorstelbaar veel.' },
        { text: 'Die is meteen gekraakt met Shor', why: 'Shor heeft een ritme nodig. Een goede geheime sleutel heeft er geen.' },
        { text: 'Niets, quantumcomputers kunnen niet zoeken', why: 'Grover helpt wel iets. Daarom kiest men liever $256$ dan $128$ bits.' },
      ],
      explain: 'Niet **alle** beveiliging breekt dus. Alleen de soort die op een verborgen ritme steunt.',
    },
    {
      kind: 'learn',
      title: 'Ruis',
      body: `Het grootste probleem is praktisch. Een qubit is ontzettend gevoelig. Een beetje warmte, een beetje straling, en de pijl draait een stukje.

Stel dat elke stap met kans $0{,}999$ goed gaat. Dat klinkt prima. Na $1000$ stappen is de kans dat alles goed ging nog maar $0{,}999^{1000} \\approx 37\\%$. En Shor heeft er **miljarden** nodig.

De oplossing ken je uit de informatietheorie: **herhalen en stemmen**. Bouw één goede qubit uit een heleboel slechte.`,
    },
    {
      kind: 'code',
      title: 'Stemmen tegen ruis',
      body: 'Sla één bit $n$ keer op, met $n$ oneven. Elke kopie gaat met kans `p` fout, los van de andere. Schrijf `stemfout(p, n)`: de kans dat de **meerderheid** fout is.',
      lang: 'python',
      starter: `from math import comb

def stemfout(p, n):
    return p ** n

for n in (1, 3, 5, 7):
    print(n, stemfout(0.1, n), stemfout(0.6, n))
`,
      solution: `from math import comb

def stemfout(p, n):
    return sum(comb(n, k) * p ** k * (1 - p) ** (n - k)
               for k in range(n // 2 + 1, n + 1))

for n in (1, 3, 5, 7):
    print(n, stemfout(0.1, n), stemfout(0.6, n))
`,
      tests: [
        { name: 'één kopie', code: 'assert abs(stemfout(0.1, 1) - 0.1) < 1e-9' },
        { name: 'drie kopieën', code: 'assert abs(stemfout(0.1, 3) - 0.028) < 1e-9 and abs(stemfout(0.01, 3) - 0.000298) < 1e-9' },
        { name: 'te veel ruis', code: 'assert stemfout(0.6, 7) > stemfout(0.6, 3) > 0.6' },
      ],
      hint: 'Precies `k` fouten heeft kans `comb(n, k) * p ** k * (1 - p) ** (n - k)`. Tel op voor alle `k` boven de helft.',
      explain: 'Bij $10\\%$ ruis helpt het stemmen: $10\\% \\to 2{,}8\\% \\to 0{,}9\\% \\to 0{,}3\\%$. Bij $60\\%$ wordt het juist slechter. Er is een **grens**: pas als de qubits goed genoeg zijn, helpt het om er meer te gebruiken.',
    },
    {
      kind: 'learn',
      title: 'Maar je mag toch niet kijken?',
      body: `Goed opgelet! Kopieën vergelijken is meten, en meten maakt de pijl kapot. Je kunt een onbekende qubit zelfs helemaal niet **kopiëren**. Dat is bewezen.

Er is een uitweg. Je vraagt niet: *wat ben je?* Je vraagt: *zijn jullie nog **gelijk**?* Net als bij Deutsch leer je dan alleen iets over het verband, en niets over de pijl zelf. Genoeg om een fout te vinden en te herstellen.

De prijs is hoog: honderden tot duizenden echte qubits voor één betrouwbare.`,
    },
    {
      kind: 'input',
      question: 'Waarom doen we het niet gewoon met een simulator, zoals in deze cursus? Voor $30$ qubits heb je $2^{30}$ getallen nodig, ongeveer $16$ gigabyte. Hoeveel **keer** zoveel is er nodig voor $40$ qubits?',
      mode: 'number',
      answer: 1024,
      explain: '$2^{10} = 1024$. Dus zo\'n $16\\,000$ gigabyte. Bij $50$ qubits zijn het er $16$ miljoen, en bij $300$ zijn er meer getallen dan atomen in het heelal.',
    },
    {
      kind: 'learn',
      title: 'Waar het wel goed voor is',
      body: `Draai dat laatste eens om. De natuur **doet** dit de hele dag. Elk molecuul is een quantumsysteem dat gewone computers nauwelijks kunnen narekenen.

Richard Feynman stelde daarom in $1981$ voor: bouw een computer die zelf uit quantumdeeltjes bestaat. Daarmee kun je moleculen nabootsen. Denk aan betere batterijen, kunstmest die minder energie kost, of nieuwe materialen.

Dat was het eerste idee, en het is misschien nog steeds het beste.`,
    },
    {
      kind: 'choice',
      multi: true,
      question: 'Wat past bij wat we **nu** weten over quantumcomputers? Kies alles wat klopt.',
      options: [
        { text: 'Moleculen en materialen nabootsen kan er veel beter mee gaan', correct: true, why: 'Daar is het ooit voor bedacht.' },
        { text: 'Grote getallen ontbinden gaat er veel sneller mee, als hij groot en betrouwbaar genoeg is', correct: true, why: 'Dat is het algoritme van Shor.' },
        { text: 'Ze lossen alle NP-volledige problemen snel op', why: 'Daar is geen enkel bewijs voor, en de meeste onderzoekers denken van niet. Grover geeft alleen een wortel.' },
        { text: 'Ze gaan je laptop vervangen', why: 'Voor mail, video en spelletjes is een gewone computer beter, goedkoper en minder koud.' },
      ],
      explain: 'Zie het als een heel bijzonder stuk gereedschap naast de gewone computer. Fantastisch voor een paar klussen, en onhandig voor de rest.',
    },
    {
      kind: 'learn',
      title: 'De hele cursus in één keer',
      body: `1. Een **qubit** is een pijl. Bij het meten geven de kwadraten de kansen.
2. **Poorten** spiegelen en draaien. Alles kan terug, behalve meten.
3. Getallen met een teken kunnen elkaar opheffen: **interferentie**.
4. Meer qubits kunnen **verstrengeld** zijn. Dan hebben ze samen een toestand, en apart niet.
5. **Deutsch**: één vraag vertelt iets over twee antwoorden samen.
6. **Grover**: zoeken in $\\sqrt N$ stappen, als je op tijd stopt.
7. **Shor** vindt een ritme, en daarmee factoren. Voor de meeste andere problemen is er geen truc bekend.

Je hebt het allemaal zelf nagebouwd, met gewoon vermenigvuldigen en optellen.`,
    },
  ],
};

export const quantum: Course = {
  id: 'quantum',
  track: 'code',
  title: 'Quantumcomputing',
  tagline: 'Rekenen met qubits: lineaire algebra waarin kansen elkaar kunnen uitdoven.',
  description: 'Een quantumcomputer rekent niet met bits maar met qubits: vectoren met complexe getallen, waarvan je bij het meten alleen een kans ziet. Je bouwt een kleine simulator in Python, leert poorten kennen als matrices, ontdekt superpositie en verstrengeling zonder mystiek, en ziet waarom het algoritme van Grover sneller zoekt. Ook wat quantumcomputers níet kunnen komt aan bod.',
  level: 'gevorderd',
  art: 'qubit',
  prereq: ['lineaire-algebra', 'complexe-getallen'],
  lessons: [qubit, poorten, interferentie, verstrengeling, deutsch, grover, grenzen],
};
