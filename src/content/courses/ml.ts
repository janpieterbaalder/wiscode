import type { Course, Lesson } from '../../types';

// Machine learning: één idee per stap, eerst een klein voorbeeld, dan de formule.

const regressie: Lesson = {
  id: 'ml-regressie',
  title: 'Een lijn door punten',
  summary: 'Lineaire regressie: het eenvoudigste model en de kleinste-kwadratenmethode.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Leren uit voorbeelden',
      body: `Machine learning betekent: een regel vinden uit **voorbeelden**. Je hebt bijvoorbeeld van een paar leerlingen het aantal uren studie $x$ en hun cijfer $y$. Welke regel voorspelt het cijfer uit de uren?

De eenvoudigste regel is een rechte lijn:

$$\\hat y = a x + b.$$

Het dakje op $\\hat y$ betekent "voorspelling". De **parameters** $a$ (de helling) en $b$ (waar de lijn de $y$-as snijdt) moet de computer zelf vinden.`,
    },
    {
      kind: 'input',
      question: 'Het model is $\\hat y = 2x + 1$. Wat voorspelt het voor $x = 3$?',
      mode: 'number',
      answer: 7,
      explain: '$2 \\cdot 3 + 1 = 7$.',
    },
    {
      kind: 'learn',
      title: 'De fout per punt',
      body: `Een voorspelling klopt zelden precies. Het verschil tussen de echte waarde en de voorspelling is de **fout**: $y - \\hat y$.

Ligt het punt $(3, 8)$ in je gegevens, dan voorspelt $\\hat y = 2x + 1$ daar $7$. De fout is $8 - 7 = 1$: het punt ligt $1$ boven de lijn.`,
    },
    {
      kind: 'input',
      question: 'Het model is $\\hat y = 2x + 1$. Wat is de fout $y - \\hat y$ in het punt $(2, 4)$?',
      mode: 'number',
      answer: -1,
      explain: 'Het model voorspelt $2 \\cdot 2 + 1 = 5$. De fout is $4 - 5 = -1$: het punt ligt onder de lijn.',
    },
    {
      kind: 'learn',
      title: 'Eén getal voor de hele lijn',
      body: `Hoe goed past een lijn bij **alle** punten? Kwadrateer elke fout en tel ze op:

$$L(a, b) = \\sum_i \\big(y_i - (a x_i + b)\\big)^2.$$

Dat heet de **foutmaat** of verliesfunctie. Hoe kleiner $L$, hoe beter de lijn. Probeer hieronder zelf de lijn met de kleinste fout te vinden. De vierkantjes zijn letterlijk de gekwadrateerde fouten.`,
      widget: { type: 'regression', props: { manual0: true } },
    },
    {
      kind: 'input',
      question: 'Neem de lijn $\\hat y = x$ en de punten $(1, 2)$, $(2, 2)$ en $(3, 4)$. Wat is $L$?',
      mode: 'number',
      answer: 2,
      explain: 'De fouten zijn $2 - 1 = 1$, $2 - 2 = 0$ en $4 - 3 = 1$. Gekwadrateerd en opgeteld: $1 + 0 + 1 = 2$.',
    },
    {
      kind: 'choice',
      question: 'Waarom kwadrateren we de fouten, in plaats van ze gewoon op te tellen?',
      options: [
        { text: 'Anders heffen positieve en negatieve fouten elkaar op', correct: true, why: 'Een lijn die ver boven het ene punt en ver onder het andere ligt, zou anders een fout van $0$ kunnen hebben.' },
        { text: 'Omdat de fouten dan kleiner worden', why: 'Fouten groter dan $1$ worden juist groter door kwadrateren.' },
        { text: 'Er is geen reden, het is traditie', why: 'Er zijn goede redenen. Kwadraten zijn ook makkelijk te differentiëren, en als de ruis normaal verdeeld is, is het zelfs de beste keuze (Gauss).' },
      ],
      explain: 'Een nadeel: één uitschieter met een grote fout telt enorm zwaar. Daarom bestaan er ook robuustere foutmaten.',
    },
    {
      kind: 'learn',
      title: 'Het zwaartepunt',
      body: `Voor een rechte lijn kun je de beste $a$ en $b$ exact uitrekenen. Begin met de gemiddelden $\\bar x$ en $\\bar y$ van alle $x$- en $y$-waarden.

Het punt $(\\bar x, \\bar y)$ heet het **zwaartepunt** van de punten. De beste lijn gaat daar altijd doorheen. Dat geeft meteen $b$:

$$b = \\bar y - a\\,\\bar x.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\bar y$ voor de punten $(1, 2)$, $(2, 3)$ en $(3, 7)$?',
      mode: 'number',
      answer: 4,
      explain: '$\\frac{2 + 3 + 7}{3} = 4$. En $\\bar x = \\frac{1 + 2 + 3}{3} = 2$: het zwaartepunt is $(2, 4)$.',
    },
    {
      kind: 'learn',
      title: 'De beste helling',
      body: `De beste helling vind je door de afgeleiden van $L$ naar $a$ en $b$ nul te stellen. Na wat rekenwerk:

$$a = \\frac{\\sum_i (x_i - \\bar x)(y_i - \\bar y)}{\\sum_i (x_i - \\bar x)^2}.$$

Lees het zo: elk punt telt mee met hoe ver het rechts van het zwaartepunt ligt, keer hoe ver het erboven ligt. Sleep hieronder de punten en zie de beste lijn meebewegen.`,
      widget: { type: 'regression', props: { manual0: false } },
    },
    {
      kind: 'input',
      question: 'Bereken de helling $a$ van de beste lijn door $(1, 2)$, $(2, 3)$ en $(3, 7)$.',
      mode: 'number',
      answer: 2.5,
      hint: 'Het zwaartepunt is $(2, 4)$. De afstanden tot het zwaartepunt zijn $(-1, -2)$, $(0, -1)$ en $(1, 3)$.',
      explain: 'Teller: $(-1)(-2) + 0 \\cdot (-1) + 1 \\cdot 3 = 5$. Noemer: $1 + 0 + 1 = 2$. Dus $a = 2{,}5$.',
    },
    {
      kind: 'input',
      question: 'En wat is $b$ voor die lijn?',
      mode: 'number',
      answer: -1,
      explain: '$b = \\bar y - a\\,\\bar x = 4 - 2{,}5 \\cdot 2 = -1$. De beste lijn is $\\hat y = 2{,}5x - 1$.',
    },
    {
      kind: 'code',
      title: 'Kleinste kwadraten',
      body: 'Schrijf `beste_lijn(xs, ys)` die `(a, b)` teruggeeft volgens de formules hierboven.',
      lang: 'python',
      starter: `def beste_lijn(xs, ys):
    n = len(xs)
    xg = sum(xs) / n
    yg = sum(ys) / n
    return 0, yg
`,
      solution: `def beste_lijn(xs, ys):
    n = len(xs)
    xg = sum(xs) / n
    yg = sum(ys) / n
    teller = sum((x - xg) * (y - yg) for x, y in zip(xs, ys))
    noemer = sum((x - xg) ** 2 for x in xs)
    a = teller / noemer
    return a, yg - a * xg
`,
      tests: [
        { name: 'het voorbeeld', code: 'a, b = beste_lijn([1, 2, 3], [2, 3, 7])\nassert abs(a - 2.5) < 1e-9 and abs(b + 1) < 1e-9' },
        { name: 'punten precies op een lijn', code: 'a, b = beste_lijn([0, 1, 2, 3], [1, 3, 5, 7])\nassert abs(a - 2) < 1e-9 and abs(b - 1) < 1e-9' },
        { name: 'ruis rond y = −x + 4', code: 'import random\nrandom.seed(7)\nxs = [i / 10 for i in range(200)]\nys = [-x + 4 + random.gauss(0, 0.3) for x in xs]\na, b = beste_lijn(xs, ys)\nassert abs(a + 1) < 0.05 and abs(b - 4) < 0.15' },
      ],
      hint: 'Bereken `teller` en `noemer` met `sum(...)` over `zip(xs, ys)`, dan `a = teller / noemer` en `b = yg - a * xg`.',
      explain: 'Dezelfde aanpak werkt met duizenden variabelen tegelijk. Dan wordt het een stelsel lineaire vergelijkingen, de *normaalvergelijkingen* $X^\\top X \\beta = X^\\top y$.',
    },
  ],
};

const gradient: Lesson = {
  id: 'ml-gradient',
  title: 'Gradiëntafdaling',
  summary: 'Een minimum vinden door steeds een stapje bergaf te zetten.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Bergaf lopen in de mist',
      body: `Voor een rechte lijn bestaat er een formule voor de beste parameters. Voor bijna alle andere modellen niet. Dan zoek je het minimum stap voor stap.

Stel je voor dat je in dichte mist op een berg staat. Je ziet niets, maar je voelt wel welke kant het naar beneden gaat. Zet daar een stapje, en herhaal. Zo kom je vanzelf in een dal.`,
    },
    {
      kind: 'learn',
      title: 'De afgeleide wijst de weg',
      body: `In één dimensie vertelt de afgeleide $f'(x)$ hoe het terrein loopt. Is $f'(x) > 0$, dan gaat het naar rechts omhoog: stap naar **links**. Is $f'(x) < 0$, stap dan naar **rechts**. De regel is

$$x_{\\text{nieuw}} = x - \\eta\\, f'(x).$$

Het getal $\\eta$ (de Griekse letter eta) heet de **leersnelheid**: hoe groot je stappen zijn. Druk hieronder op "1 stap" en kijk.`,
      widget: { type: 'descent', props: { f: 'x^2', x0: 3, lr0: 0.1, x: [-3.5, 3.5], y: [-1, 12] } },
    },
    {
      kind: 'choice',
      question: 'In het punt waar je staat is $f\'(x) = -2$. Welke kant zet gradiëntafdaling een stap?',
      options: [
        { text: 'Naar rechts: $x$ wordt groter', correct: true, why: '$x - \\eta \\cdot (-2) = x + 2\\eta$. Een negatieve helling betekent: rechts is het lager.' },
        { text: 'Naar links: $x$ wordt kleiner', why: 'Links gaat het juist omhoog, want de helling is negatief.' },
        { text: 'Je blijft staan', why: 'Alleen als $f\'(x) = 0$ blijf je staan.' },
      ],
      explain: 'Het minteken in de regel zorgt ervoor dat je altijd tegen de helling in loopt: bergaf.',
    },
    {
      kind: 'input',
      question: 'Neem $f(x) = x^2$, start in $x = 3$ en gebruik $\\eta = 0{,}1$. Waar sta je na één stap?',
      mode: 'number',
      answer: 2.4,
      hint: 'De afgeleide van $x^2$ is $2x$.',
      explain: '$f\'(3) = 6$, dus $3 - 0{,}1 \\cdot 6 = 2{,}4$.',
    },
    {
      kind: 'input',
      question: 'Zet nog een stap vanaf $x = 2{,}4$. Waar sta je nu?',
      mode: 'number',
      answer: 1.92,
      explain: '$f\'(2{,}4) = 4{,}8$, dus $2{,}4 - 0{,}48 = 1{,}92$. Elke stap vermenigvuldigt $x$ hier met $0{,}8$: je nadert $0$, het minimum.',
    },
    {
      kind: 'learn',
      title: 'De leersnelheid kiezen',
      body: `Met een te kleine $\\eta$ zet je piepkleine stapjes: het duurt eindeloos. Met een te grote $\\eta$ schiet je over het dal heen, naar de andere helling.

Schuif in de figuur hierboven aan de leersnelheid en kijk wat er gebeurt.`,
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er voor $f(x) = x^2$ als je $\\eta = 1{,}1$ kiest?',
      options: [
        { text: 'Het ontspoort: $x$ springt heen en weer en wordt steeds groter', correct: true, why: '$x - 1{,}1 \\cdot 2x = -1{,}2\\,x$. Elke stap is $20\\%$ groter, met wisselend teken.' },
        { text: 'Het komt sneller bij het minimum dan met $\\eta = 0{,}1$', why: 'Reken één stap uit vanaf $x = 3$: je komt bij $-3{,}6$, verder weg dan je begon.' },
        { text: 'Het blijft precies stilstaan', why: 'Dat gebeurt alleen in een punt waar $f\'(x) = 0$.' },
      ],
      explain: 'Een goede leersnelheid kiezen is een van de belangrijkste praktische vaardigheden in machine learning.',
    },
    {
      kind: 'learn',
      title: 'Twee dalen',
      body: `De functie hieronder heeft twee dalen, en het linker is dieper. Gradiëntafdaling ziet alleen de helling waar je nu staat. Druk een paar keer op "10 stappen", sleep dan het startpunt naar links en probeer opnieuw.`,
      widget: { type: 'descent', props: { f: '(x^2 - 1)^2 + 0.3x', x0: 1.9, lr0: 0.05 } },
    },
    {
      kind: 'choice',
      question: 'Waar eindigt gradiëntafdaling bij een functie met twee dalen?',
      options: [
        { text: 'Dat hangt af van het startpunt: in het dal waar je naartoe rolt', correct: true, why: 'Gradiëntafdaling kijkt alleen naar de helling waar je staat.' },
        { text: 'Altijd in het diepste dal', why: 'Gradiëntafdaling kan een ondiep dal (een *lokaal* minimum) niet van het diepste onderscheiden.' },
        { text: 'Precies tussen de twee dalen in', why: 'Daar ligt een top. Alleen als je er precies op start, blijf je staan.' },
      ],
      explain: 'Bij grote neurale netwerken blijken slechte lokale minima minder een probleem dan je zou denken: in miljoenen dimensies is er bijna altijd nog een richting die naar beneden gaat.',
    },
    {
      kind: 'learn',
      title: 'Meer dimensies: de gradiënt',
      body: `Een model heeft vaak veel parameters. Neem $L(x, y) = x^2 + 3y^2$. Je kunt de helling in elke richting apart bekijken: doe alsof $y$ vast staat en differentieer naar $x$. Dat geeft $2x$. Doe hetzelfde voor $y$: $6y$.

Samen vormen ze de **gradiënt**:

$$\\nabla L = (2x,\\; 6y).$$`,
    },
    {
      kind: 'input',
      question: 'Wat is de $y$-component van $\\nabla L$ in het punt $(1, 1)$?',
      mode: 'number',
      answer: 6,
      explain: '$\\nabla L(1, 1) = (2, 6)$. De functie stijgt in de $y$-richting drie keer zo snel als in de $x$-richting.',
    },
    {
      kind: 'learn',
      title: 'Een stap in alle richtingen tegelijk',
      body: `De gradiënt wijst in de richting waarin $L$ het snelst **stijgt**. Gradiëntafdaling stapt dus de andere kant op, met alle parameters tegelijk:

$$\\mathbf w_{\\text{nieuw}} = \\mathbf w - \\eta\\,\\nabla L(\\mathbf w).$$`,
    },
    {
      kind: 'input',
      question: 'Zet vanaf $(1, 1)$ één stap met $\\eta = 0{,}1$. Wat wordt de nieuwe $y$?',
      mode: 'number',
      answer: 0.4,
      explain: '$y_{\\text{nieuw}} = 1 - 0{,}1 \\cdot 6 = 0{,}4$. En $x_{\\text{nieuw}} = 1 - 0{,}1 \\cdot 2 = 0{,}8$.',
    },
    {
      kind: 'learn',
      title: 'Een lijn fitten, stap voor stap',
      body: `Zo kun je ook een lijn $\\hat y = ax + b$ vinden, zonder de exacte formule. Neem als foutmaat het **gemiddelde** van de gekwadrateerde fouten, $L = \\tfrac1n\\sum (ax_i + b - y_i)^2$. De afgeleiden naar $a$ en $b$ zijn

$$\\begin{aligned} \\frac{\\partial L}{\\partial a} &= \\frac2n\\sum (ax_i + b - y_i)\\,x_i \\\\ \\frac{\\partial L}{\\partial b} &= \\frac2n\\sum (ax_i + b - y_i) \\end{aligned}$$`,
    },
    {
      kind: 'code',
      title: 'Een lijn fitten met gradiëntafdaling',
      body: 'Schrijf `fit(xs, ys, eta, stappen)` die met $a = b = 0$ begint, `stappen` keer een stap zet, en `(a, b)` teruggeeft.',
      lang: 'python',
      starter: `def fit(xs, ys, eta=0.05, stappen=2000):
    a, b = 0.0, 0.0
    n = len(xs)
    for _ in range(stappen):
        da = 0.0
        db = 0.0
        a -= eta * da
        b -= eta * db
    return a, b
`,
      solution: `def fit(xs, ys, eta=0.05, stappen=2000):
    a, b = 0.0, 0.0
    n = len(xs)
    for _ in range(stappen):
        fouten = [a * x + b - y for x, y in zip(xs, ys)]
        da = 2 / n * sum(f * x for f, x in zip(fouten, xs))
        db = 2 / n * sum(fouten)
        a -= eta * da
        b -= eta * db
    return a, b
`,
      tests: [
        { name: 'vindt y = 2x + 1', code: 'a, b = fit([0, 1, 2, 3], [1, 3, 5, 7])\nassert abs(a - 2) < 1e-3 and abs(b - 1) < 1e-3, (a, b)' },
        { name: 'zelfde antwoord als de exacte formule', code: 'a, b = fit([1, 2, 3], [2, 3, 7])\nassert abs(a - 2.5) < 1e-3 and abs(b + 1) < 1e-3, (a, b)' },
      ],
      hint: 'Bereken eerst de lijst `fouten` met $ax_i + b - y_i$, en daarmee beide afgeleiden.',
      explain: 'Dit is het recept waarmee ook taalmodellen met honderden miljarden parameters worden getraind: model, foutmaat, gradiënt, stapje. Daar komt alleen bij dat de gradiënt telkens op een willekeurig deel van de gegevens wordt geschat (*stochastische* gradiëntafdaling).',
    },
  ],
};

const neuron: Lesson = {
  id: 'ml-neuron',
  title: 'Eén neuron',
  summary: 'Een gewogen som, een knik, en een lijn die twee klassen scheidt.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Ja of nee',
      body: `Veel vragen hebben twee antwoorden: is dit mailtje spam of niet? Staat er een kat op de foto of niet? Zo'n vraag heet **classificatie**, met klasse $1$ (ja) en klasse $0$ (nee).

Een kunstmatig **neuron** weegt de aanwijzingen af. Elke invoer $x_i$ krijgt een **gewicht** $w_i$: hoe belangrijk is deze aanwijzing? Daarbij komt een vast getal $b$, de **bias**:

$$z = w_1 x_1 + w_2 x_2 + b.$$`,
    },
    {
      kind: 'input',
      question: 'Gewichten $w = (2, -1)$, bias $b = 0{,}5$, invoer $x = (1, 3)$. Wat is $z$?',
      mode: 'number',
      answer: -0.5,
      explain: '$2 \\cdot 1 + (-1) \\cdot 3 + 0{,}5 = -0{,}5$.',
    },
    {
      kind: 'learn',
      title: 'Van som naar kans',
      body: `Het getal $z$ kan alles zijn. Om er een kans van te maken, gaat het door de **sigmoïde**:

$$\\hat y = \\sigma(z) = \\frac{1}{1 + e^{-z}}.$$

Die drukt elk getal samen tot iets tussen $0$ en $1$. Een grote positieve $z$ geeft bijna $1$, een grote negatieve bijna $0$, en $\\sigma(0) = \\tfrac12$. Je leest $\\hat y$ als: "zo zeker is het neuron dat dit klasse $1$ is".`,
      widget: { type: 'plot', props: { fns: ['1/(1+exp(-x))'], x: [-6, 6], y: [-0.2, 1.2], caption: 'De sigmoïde σ(z): van bijna 0 naar bijna 1. Hier staat z op de horizontale as.' } },
    },
    {
      kind: 'choice',
      question: 'Wat is ongeveer $\\sigma(-0{,}5)$?',
      options: [
        { text: '$0{,}38$', correct: true, why: 'Iets onder $\\tfrac12$, want $z$ is een beetje negatief.' },
        { text: '$-0{,}5$', why: 'De sigmoïde geeft nooit iets negatiefs: de uitkomst ligt altijd tussen $0$ en $1$.' },
        { text: '$0{,}62$', why: 'Dat is $\\sigma(0{,}5)$. Bij negatieve $z$ kom je onder $\\tfrac12$.' },
      ],
      explain: 'Bij $z = -0{,}5$ gokt het neuron dus licht op klasse $0$.',
    },
    {
      kind: 'learn',
      title: 'Een lijn als grens',
      body: `Het neuron zegt "klasse 1" als $\\hat y > \\tfrac12$, en dat is precies als $z > 0$. De grens tussen de klassen is dus

$$w_1 x_1 + w_2 x_2 + b = 0,$$

en dat is een **rechte lijn**. Een neuron verdeelt het vlak met één lijn in twee helften. Draai aan de gewichten en de bias en kijk hoe de lijn beweegt.`,
      widget: { type: 'neuron', props: { w10: 0.4, w20: -0.6, b0: 0.2 } },
    },
    {
      kind: 'choice',
      question: 'Een neuron heeft $w = (1, 1)$ en $b = -1{,}5$. Welke van de punten $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$ krijgen klasse $1$?',
      options: [
        { text: 'Alleen $(1, 1)$', correct: true, why: '$z = 1 + 1 - 1{,}5 = 0{,}5 > 0$. Bij de andere punten is $z$ hooguit $-0{,}5$.' },
        { text: '$(0, 1)$, $(1, 0)$ en $(1, 1)$', why: 'Bij $(0, 1)$ is $z = 1 - 1{,}5 = -0{,}5 < 0$.' },
        { text: 'Geen enkel punt', why: 'Bij $(1, 1)$ is $z = 0{,}5$, en dat is positief.' },
      ],
      explain: 'Dit neuron rekent dus de logische **AND** uit: alleen als beide invoeren $1$ zijn, zegt het ja.',
    },
    {
      kind: 'choice',
      question: 'Welke van deze functies van twee bits kan één neuron **niet** leren?',
      options: [
        { text: 'XOR: uitvoer $1$ als precies één invoer $1$ is', correct: true, why: 'De punten $(0,1)$ en $(1,0)$ moeten aan de ene kant, $(0,0)$ en $(1,1)$ aan de andere. Geen rechte lijn doet dat.' },
        { text: 'AND', why: 'Dat zag je net: de lijn $x_1 + x_2 = 1{,}5$ snijdt $(1,1)$ af van de rest.' },
        { text: 'OR', why: 'De lijn $x_1 + x_2 = 0{,}5$ scheidt $(0,0)$ van de rest.' },
      ],
      explain: 'Minsky en Papert bewezen deze beperking in $1969$ in hun boek *Perceptrons*. Het remde het onderzoek naar neurale netwerken jarenlang af, tot bleek dat meerdere lagen het probleem oplossen.',
    },
    {
      kind: 'learn',
      title: 'Hoe meet je de fout?',
      body: `Om te leren heeft het neuron een foutmaat nodig. Voor kansen gebruik je de **kruisentropie**. Is het goede antwoord $y = 1$, dan is de fout

$$L = -\\ln \\hat y.$$

Zegt het neuron $\\hat y = 0{,}99$, dan is $L \\approx 0{,}01$: bijna geen straf. Zegt het $\\hat y = 0{,}01$, dan is $L \\approx 4{,}6$: een flinke straf voor een zelfverzekerde vergissing. (Bij $y = 0$ is het $-\\ln(1 - \\hat y)$.)`,
    },
    {
      kind: 'input',
      question: 'Het goede antwoord is $y = 1$ en het neuron zegt $\\hat y = 0{,}5$. Wat is de fout $L = -\\ln \\hat y$?',
      mode: 'number',
      answer: 0.693,
      tolerance: 0.005,
      explain: '$-\\ln 0{,}5 = \\ln 2 \\approx 0{,}693$. Twijfelen kost iets, maar veel minder dan zeker zijn van het verkeerde antwoord.',
    },
    {
      kind: 'learn',
      title: 'Leren: een verrassend simpele regel',
      body: `Gebruik weer gradiëntafdaling. Als je de afgeleide van de kruisentropie uitrekent, valt bijna alles weg:

$$\\frac{\\partial L}{\\partial w_i} = (\\hat y - y)\\,x_i, \\qquad \\frac{\\partial L}{\\partial b} = \\hat y - y.$$

**De fout keer de invoer.** Was het neuron te zeker van klasse $1$ ($\\hat y > y$), dan gaan de gewichten van actieve invoer omlaag. Was het te voorzichtig, dan omhoog.`,
    },
    {
      kind: 'choice',
      question: 'Het neuron zegt $\\hat y = 0{,}9$, maar het goede antwoord is $y = 0$. De invoer $x_1$ is $1$. Wat doet gradiëntafdaling met $w_1$?',
      options: [
        { text: '$w_1$ wordt kleiner', correct: true, why: 'De afgeleide is $(0{,}9 - 0) \\cdot 1 = 0{,}9 > 0$, en je stapt tegen de afgeleide in.' },
        { text: '$w_1$ wordt groter', why: 'Dan zou het neuron nog zekerder worden van het verkeerde antwoord.' },
        { text: '$w_1$ blijft gelijk', why: 'Alleen als $x_1 = 0$ verandert $w_1$ niet: dan droeg deze invoer niets bij aan de fout.' },
      ],
      explain: 'Een kleiner gewicht maakt $z$ kleiner, en dus $\\hat y$ ook: dichter bij het goede antwoord $0$.',
    },
    {
      kind: 'code',
      title: 'Train een neuron',
      body: 'Schrijf `train(data, eta, rondes)` die voor elk voorbeeld `(x1, x2, y)` de gewichten bijwerkt met de regel hierboven, en `(w1, w2, b)` teruggeeft. Alle parameters beginnen op $0$. De laatste test controleert dat XOR niet lukt.',
      lang: 'python',
      starter: `import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def train(data, eta=0.5, rondes=2000):
    w1 = w2 = b = 0.0
    for _ in range(rondes):
        for x1, x2, y in data:
            p = sigmoid(w1 * x1 + w2 * x2 + b)
            # werk w1, w2 en b bij
    return w1, w2, b
`,
      solution: `import math

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def train(data, eta=0.5, rondes=2000):
    w1 = w2 = b = 0.0
    for _ in range(rondes):
        for x1, x2, y in data:
            p = sigmoid(w1 * x1 + w2 * x2 + b)
            fout = p - y
            w1 -= eta * fout * x1
            w2 -= eta * fout * x2
            b -= eta * fout
    return w1, w2, b
`,
      tests: [
        { name: 'leert AND', code: 'AND = [(0, 0, 0), (0, 1, 0), (1, 0, 0), (1, 1, 1)]\nw1, w2, b = train(AND)\nassert all((sigmoid(w1 * x1 + w2 * x2 + b) > 0.5) == (y == 1) for x1, x2, y in AND)' },
        { name: 'leert OR', code: 'OR = [(0, 0, 0), (0, 1, 1), (1, 0, 1), (1, 1, 1)]\nw1, w2, b = train(OR)\nassert all((sigmoid(w1 * x1 + w2 * x2 + b) > 0.5) == (y == 1) for x1, x2, y in OR)' },
        { name: 'faalt op XOR', code: 'XOR = [(0, 0, 0), (0, 1, 1), (1, 0, 1), (1, 1, 0)]\nw1, w2, b = train(XOR)\nassert not all((sigmoid(w1 * x1 + w2 * x2 + b) > 0.5) == (y == 1) for x1, x2, y in XOR)' },
      ],
      hint: 'Voeg na `p = …` vier regels toe: `fout = p - y`, en daarna `w1`, `w2` en `b` elk verminderen met `eta * fout * (invoer)`. Voor `b` is de invoer $1$.',
      explain: 'Dit model heet *logistische regressie*. Het is nog altijd een van de meest gebruikte modellen in de statistiek en de geneeskunde.',
    },
  ],
};

const netwerk: Lesson = {
  id: 'ml-netwerk',
  title: 'Neurale netwerken en backpropagation',
  summary: 'Lagen van neuronen, de kettingregel, en een netwerk dat XOR leert.',
  minutes: 18,
  steps: [
    {
      kind: 'learn',
      title: 'XOR met twee lagen',
      body: `Eén neuron kan XOR niet. Maar kijk: XOR is "OR, maar niet AND". En OR en AND kan een neuron wel!

Zet dus twee neuronen naast elkaar: $h_1$ rekent OR uit en $h_2$ rekent AND uit. Een derde neuron combineert ze: het zegt ja als $h_1$ ja zegt en $h_2$ nee. De neuronen in het midden heten samen de **verborgen laag**.`,
    },
    {
      kind: 'input',
      question: 'Wat geeft dit netwerk voor de invoer $(1, 1)$? Vul $0$ of $1$ in.',
      mode: 'number',
      answer: 0,
      explain: 'OR geeft $h_1 = 1$ en AND geeft $h_2 = 1$. Het laatste neuron wil "$h_1$ ja en $h_2$ nee", dus zegt het $0$. Precies wat XOR moet doen.',
    },
    {
      kind: 'learn',
      title: 'Lagen in formules',
      body: `Elk verborgen neuron trekt zijn eigen lijn, en het uitvoerneuron combineert die lijnen. Voor een netwerk met één verborgen laag schrijf je dat zo:

$$\\begin{gathered} \\mathbf h = \\sigma(W_1\\mathbf x + \\mathbf b_1) \\\\ \\hat y = \\sigma(\\mathbf w_2 \\cdot \\mathbf h + b_2) \\end{gathered}$$

Hier is $W_1$ een matrix: rij $j$ bevat de gewichten van verborgen neuron $j$. De sigmoïde werkt op elk getal apart.`,
    },
    {
      kind: 'learn',
      title: 'Hoeveel kan zo\'n netwerk?',
      body: `Heel veel. De **universele approximatiestelling** (George Cybenko, $1989$) zegt: met genoeg verborgen neuronen kan zo'n netwerk elke continue functie op een begrensd gebied zo goed benaderen als je wilt.

Het lastige is niet óf het kan, maar de juiste gewichten **vinden**. Daarover gaat de rest van deze les.`,
    },
    {
      kind: 'choice',
      question: 'Waarom draaien neurale netwerken meestal op grafische kaarten (GPU’s)?',
      options: [
        { text: 'Het meeste rekenwerk is matrixvermenigvuldiging, en een GPU doet duizenden vermenigvuldigingen tegelijk', correct: true, why: 'Grafische kaarten zijn gebouwd om voor miljoenen pixels tegelijk hetzelfde te berekenen. Dat is precies wat $W\\mathbf x$ nodig heeft.' },
        { text: 'Omdat netwerken plaatjes tekenen', why: 'De meeste netwerken verwerken geen beeld. Het gaat om het soort rekenwerk.' },
        { text: 'GPU’s rekenen nauwkeuriger', why: 'Ze rekenen juist vaak met minder precisie (16 of zelfs 8 bits), en dat blijkt voor neurale netwerken genoeg.' },
      ],
      explain: 'Een matrix keer een vector is een heleboel losse vermenigvuldigingen die niet op elkaar wachten. Zulk werk kun je perfect verdelen over duizenden kleine rekenkernen.',
    },
    {
      kind: 'learn',
      title: 'De fout bij de uitvoer',
      body: `Om te trainen heb je voor **elk** gewicht de afgeleide van de fout nodig. Begin bij het uitvoerneuron. Dat is een gewoon neuron, net als in de vorige les. Zijn fout is

$$\\delta_{\\text{uit}} = \\hat y - y,$$

en de afgeleide naar gewicht $w_{2,j}$ is weer "fout keer invoer": $\\delta_{\\text{uit}} \\cdot h_j$.`,
    },
    {
      kind: 'learn',
      title: 'De fout terugsturen',
      body: `Hoeveel schuld heeft verborgen neuron $j$? Zijn uitvoer $h_j$ bereikte de uitvoer via gewicht $w_{2,j}$. Met de **kettingregel**:

$$\\delta_j = \\delta_{\\text{uit}} \\cdot w_{2,j} \\cdot h_j(1 - h_j).$$

De laatste factor is de afgeleide van de sigmoïde: $\\sigma'(z) = \\sigma(z)\\big(1 - \\sigma(z)\\big)$. Daarna is het weer fout keer invoer: de afgeleide naar $W_{1,jk}$ is $\\delta_j\\, x_k$.`,
    },
    {
      kind: 'input',
      question: 'Stel $\\delta_{\\text{uit}} = 0{,}5$, $w_{2,j} = 2$ en $h_j = 0{,}5$. Wat is $\\delta_j$?',
      mode: 'number',
      answer: 0.25,
      explain: '$0{,}5 \\cdot 2 \\cdot 0{,}5 \\cdot (1 - 0{,}5) = 0{,}25$.',
    },
    {
      kind: 'learn',
      title: 'Backpropagation',
      body: `Je stuurt de fout dus **achterwaarts** door het netwerk, laag voor laag. Vandaar de naam: *backpropagation*. Bij tien lagen is het precies hetzelfde recept, tien keer.

Het idee werd in $1986$ beroemd door Rumelhart, Hinton en Williams. Het is nog steeds hoe vrijwel elk neuraal netwerk leert.`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\sigma\'(0)$, de afgeleide van de sigmoïde in $0$?',
      mode: 'number',
      answer: 0.25,
      hint: 'Gebruik $\\sigma\'(z) = \\sigma(z)\\big(1 - \\sigma(z)\\big)$ en $\\sigma(0) = \\tfrac12$.',
      explain: '$\\tfrac12 \\cdot \\tfrac12 = \\tfrac14$. Dit is ook de **grootst mogelijke** waarde. Bij elke laag wordt de fout dus met hooguit $\\tfrac14$ vermenigvuldigd: in diepe netwerken met sigmoïdes verdwijnt het signaal (*vanishing gradients*). Daarom gebruiken moderne netwerken meestal $\\text{ReLU}(z) = \\max(0, z)$.',
    },
    {
      kind: 'code',
      title: 'Train een netwerk op XOR',
      body: 'Het netwerk hieronder heeft twee invoeren, vier verborgen neuronen en één uitvoer. De voorwaartse stap en het bijwerken staan er al. Vul de **achterwaartse stap** in: `d_uit` en de lijst `d_h`, met de formules uit de uitleg.',
      lang: 'python',
      starter: `import math, random

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def train_xor(rondes=5000, eta=1.0, verborgen=4, seed=1):
    random.seed(seed)
    X = [(0, 0), (0, 1), (1, 0), (1, 1)]
    Y = [0, 1, 1, 0]
    W1 = [[random.uniform(-1, 1) for _ in range(2)] for _ in range(verborgen)]
    b1 = [0.0] * verborgen
    w2 = [random.uniform(-1, 1) for _ in range(verborgen)]
    b2 = 0.0

    def vooruit(x1, x2):
        h = [sigmoid(W1[j][0] * x1 + W1[j][1] * x2 + b1[j]) for j in range(verborgen)]
        uit = sigmoid(sum(w2[j] * h[j] for j in range(verborgen)) + b2)
        return h, uit

    for _ in range(rondes):
        for (x1, x2), y in zip(X, Y):
            h, uit = vooruit(x1, x2)
            # achterwaarts: vul deze twee regels in
            d_uit = 0.0
            d_h = [0.0 for j in range(verborgen)]
            # bijwerken
            for j in range(verborgen):
                w2[j] -= eta * d_uit * h[j]
                W1[j][0] -= eta * d_h[j] * x1
                W1[j][1] -= eta * d_h[j] * x2
                b1[j] -= eta * d_h[j]
            b2 -= eta * d_uit

    return lambda x1, x2: vooruit(x1, x2)[1]
`,
      solution: `import math, random

def sigmoid(z):
    return 1 / (1 + math.exp(-z))

def train_xor(rondes=5000, eta=1.0, verborgen=4, seed=1):
    random.seed(seed)
    X = [(0, 0), (0, 1), (1, 0), (1, 1)]
    Y = [0, 1, 1, 0]
    W1 = [[random.uniform(-1, 1) for _ in range(2)] for _ in range(verborgen)]
    b1 = [0.0] * verborgen
    w2 = [random.uniform(-1, 1) for _ in range(verborgen)]
    b2 = 0.0

    def vooruit(x1, x2):
        h = [sigmoid(W1[j][0] * x1 + W1[j][1] * x2 + b1[j]) for j in range(verborgen)]
        uit = sigmoid(sum(w2[j] * h[j] for j in range(verborgen)) + b2)
        return h, uit

    for _ in range(rondes):
        for (x1, x2), y in zip(X, Y):
            h, uit = vooruit(x1, x2)
            d_uit = uit - y
            d_h = [d_uit * w2[j] * h[j] * (1 - h[j]) for j in range(verborgen)]
            for j in range(verborgen):
                w2[j] -= eta * d_uit * h[j]
                W1[j][0] -= eta * d_h[j] * x1
                W1[j][1] -= eta * d_h[j] * x2
                b1[j] -= eta * d_h[j]
            b2 -= eta * d_uit

    return lambda x1, x2: vooruit(x1, x2)[1]
`,
      tests: [
        { name: 'XOR geleerd', code: 'f = train_xor()\nfor (x1, x2), y in zip([(0, 0), (0, 1), (1, 0), (1, 1)], [0, 1, 1, 0]):\n    assert abs(f(x1, x2) - y) < 0.1, f"f({x1}, {x2}) = {f(x1, x2):.3f}, verwacht {y}"' },
        { name: 'werkt ook met een andere start', code: 'f = train_xor(seed=5)\nassert all(abs(f(a, b) - (a ^ b)) < 0.1 for a in (0, 1) for b in (0, 1))' },
      ],
      hint: '`d_uit = uit - y` en `d_h = [d_uit * w2[j] * h[j] * (1 - h[j]) for j in range(verborgen)]`. Bereken `d_h` vóór je `w2` bijwerkt.',
      explain: 'Probeer in het Lab `train_xor(verborgen=3, seed=3)`: dan blijft het netwerk steken in een lokaal minimum en leert het XOR niet. Daarom krijgen echte netwerken meer neuronen dan strikt nodig, en doet de willekeurige start ertoe. Bibliotheken als PyTorch berekenen deze afgeleiden automatisch (*autograd*), maar doen in wezen precies wat jij net schreef.',
    },
  ],
};

export const ml: Course = {
  id: 'ml',
  track: 'code',
  title: 'Machine learning vanaf nul',
  tagline: 'Van een rechte lijn door punten tot een neuraal netwerk dat je zelf traint.',
  description: 'Achter de hype zit verrassend weinig wiskunde: een foutmaat, afgeleiden en heel veel herhaling. In deze cursus bouw je machine learning op vanaf de grond, zonder bibliotheken. Je fit een lijn met kleinste kwadraten, laat een computer bergaf lopen met gradiëntafdaling, traint één neuron en schrijft tot slot backpropagation voor een netwerk dat XOR leert: het probleem dat een enkel neuron niet kan oplossen.',
  level: 'gevorderd',
  art: 'neuron',
  prereq: ['analyse', 'python'],
  lessons: [regressie, gradient, neuron, netwerk],
  planned: [
    { title: 'Overfitting en regularisatie', summary: 'Waarom een model dat alles onthoudt niets leert.' },
    { title: 'Convolutionele netwerken', summary: 'Hoe een netwerk randen, vormen en gezichten leert zien.' },
    { title: 'Clustering en dimensiereductie', summary: 'k-means en PCA: structuur vinden zonder labels.' },
  ],
};
