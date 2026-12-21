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

const overfitting: Lesson = {
  id: 'ml-overfitting',
  title: 'Overfitting en regularisatie',
  summary: 'Waarom een model dat alles onthoudt niets leert.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Uit je hoofd leren',
      body: `Een leerling die alle antwoorden van de oefentoets uit het hoofd leert, haalt op die oefentoets een tien. Maar op de echte toets, met nieuwe vragen, valt die leerling door de mand.

Een model kan precies hetzelfde doen. Het onthoudt de voorbeelden in plaats van het patroon erachter. Dat heet **overfitting**: het model past te goed op de data waarop het getraind is.`,
    },
    {
      kind: 'learn',
      title: 'Een veelterm door tien punten',
      body: `Hieronder staan tien meetpunten met wat ruis. Er gaat een veelterm doorheen, gevonden met kleinste kwadraten, net als de lijn uit de eerste les. Een veelterm van graad $d$ heeft $d + 1$ getallen die het model kan kiezen.

Schuif de graad van $0$ naar $9$. Kijk wat er met de **trainfout** gebeurt: de gemiddelde gekwadrateerde fout op deze tien punten.`,
      widget: { type: 'overfit', props: {} },
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er bij graad $9$?',
      options: [
        { text: 'De kromme gaat precies door alle tien punten, met wilde uitschieters ertussen', correct: true, why: 'Tien getallen kiezen voor tien punten: dan past het altijd precies. De trainfout is $0$.' },
        { text: 'De kromme wordt een rechte lijn', why: 'Dat is graad $1$. Bij graad $9$ heeft de kromme veel ruimte om te kronkelen.' },
        { text: 'De kromme volgt het patroon het best', why: 'Hij volgt de punten het best, inclusief de ruis. Het patroon zelf is veel rustiger.' },
      ],
      explain: 'Een trainfout van $0$ klinkt perfect, maar het model heeft ook de toevallige ruis geleerd.',
    },
    {
      kind: 'input',
      question: 'Hoeveel getallen heeft een veelterm van graad $9$?',
      mode: 'number',
      answer: 10,
      explain: '$a_0 + a_1x + a_2x^2 + \\dots + a_9x^9$: de getallen $a_0$ tot en met $a_9$, dat zijn er $10$. Precies genoeg om door tien punten te gaan.',
    },
    {
      kind: 'learn',
      title: 'Toets met nieuwe punten',
      body: `De enige eerlijke toets is: hoe goed doet het model het op punten die het **nooit gezien** heeft? Daarom houd je een deel van je data apart, de **testset**. Daar train je niet op.

Hieronder staan ook twintig nieuwe punten, als rode ringen. Onder de figuur zie je per graad de trainfout (blauw) en de testfout (rood).`,
      widget: { type: 'overfit', props: { test0: true } },
    },
    {
      kind: 'choice',
      question: 'Hoe verlopen de trainfout en de testfout als de graad stijgt?',
      options: [
        { text: 'De trainfout daalt steeds, de testfout daalt eerst en stijgt daarna', correct: true, why: 'Een complexer model past altijd beter op de training, maar vanaf een punt gaat het de ruis volgen en wordt het slechter op nieuwe punten.' },
        { text: 'Allebei dalen ze steeds', why: 'Kijk naar graad $9$: daar schiet de testfout omhoog.' },
        { text: 'Allebei stijgen ze steeds', why: 'Bij lage graad dalen ze allebei: een lijn is beter dan een constante.' },
      ],
      explain: 'Het beste model zit in het dal van de rode lijn. Hier is dat rond graad $3$ tot $5$, een golfje zoals de sinus waar de punten van komen.',
    },
    {
      kind: 'learn',
      title: 'Te simpel en te complex',
      body: `Er zijn twee manieren om het fout te doen:

- **Underfitting**: het model is te simpel. Een rechte lijn kan geen golf volgen. De trainfout en de testfout zijn allebei hoog.
- **Overfitting**: het model is te complex. Het volgt de ruis. De trainfout is laag, maar de testfout is hoog.

Over een model met veel vrijheid zei John von Neumann al: met vier parameters kan ik een olifant tekenen, en met vijf laat ik hem met zijn slurf zwaaien.`,
    },
    {
      kind: 'choice',
      question: 'Een model heeft een trainfout van $0{,}01$ en een testfout van $2{,}5$. Wat is er aan de hand?',
      options: [
        { text: 'Overfitting', correct: true, why: 'Bijna perfect op de training, slecht op nieuwe data: het model heeft de voorbeelden onthouden.' },
        { text: 'Underfitting', why: 'Dan zou ook de trainfout hoog zijn. Die is hier bijna $0$.' },
        { text: 'Niets: een lage trainfout is goed', why: 'Wat telt is hoe het model het doet op nieuwe data. De testfout is $250$ keer zo groot.' },
      ],
      explain: 'Een groot gat tussen trainfout en testfout is het kenmerk van overfitting.',
    },
    {
      kind: 'code',
      title: 'Het model dat alles onthoudt',
      body: 'Schrijf `onthoud(train, x)`: het meest extreme model. Het zoekt in `train` (een lijst van paren `(x, y)`) het punt waarvan de x het dichtst bij `x` ligt, en geeft de y daarvan. `mse` staat er al. De tests vergelijken het met een gewone lijn.',
      lang: 'python',
      starter: `def onthoud(train, x):
    # zoek het trainingspunt met de dichtstbijzijnde x
    return 0

def mse(voorspel, punten):
    return sum((voorspel(x) - y) ** 2 for x, y in punten) / len(punten)
`,
      solution: `def onthoud(train, x):
    dichtst = min(train, key=lambda p: abs(p[0] - x))
    return dichtst[1]

def mse(voorspel, punten):
    return sum((voorspel(x) - y) ** 2 for x, y in punten) / len(punten)
`,
      tests: [
        { name: 'het dichtstbijzijnde punt', code: 'assert_equal(onthoud([(0, 5), (10, 7)], 3), 5)\nassert_equal(onthoud([(0, 5), (10, 7)], 8), 7)' },
        { name: 'perfect op de training', code: 'train = [(0, 0.3), (1, 0.7), (2, 2.4), (3, 2.6), (4, 4.5), (5, 4.6), (6, 6.3), (7, 6.8)]\nassert_equal(mse(lambda x: onthoud(train, x), train), 0)' },
        { name: 'slechter dan een lijn op nieuwe punten', code: 'train = [(0, 0.3), (1, 0.7), (2, 2.4), (3, 2.6), (4, 4.5), (5, 4.6), (6, 6.3), (7, 6.8)]\ntest = [(0.4, 0.3), (1.6, 1.9), (2.4, 2.4), (3.6, 3.9), (4.4, 4.3), (5.6, 5.9), (6.4, 6.4)]\nfout_onthoud = mse(lambda x: onthoud(train, x), test)\nfout_lijn = mse(lambda x: x + 0.1, test)\nassert fout_onthoud > 3 * fout_lijn' },
      ],
      hint: '`min(train, key=lambda p: abs(p[0] - x))` geeft het paar met de kleinste afstand. Geef daarvan `[1]` terug.',
      explain: 'Op de training is dit model perfect, en toch voorspelt de simpele lijn nieuwe punten bijna vier keer zo goed. Een trainfout van $0$ zegt dus niets.',
    },
    {
      kind: 'learn',
      title: 'Grote gewichten straffen',
      body: `Een veelterm die overfit, heeft vaak enorme getallen die elkaar net opheffen. Daar kun je iets aan doen: tel bij de fout een **straf** op voor grote gewichten,

$$\\text{verlies} = \\text{fout} + \\lambda \\sum_i w_i^2.$$

Met $\\lambda$ (lambda) kies je hoe zwaar de straf telt. Dit heet **regularisatie**, of in deze vorm **ridge**. Het model mag nog steeds kronkelen, maar alleen als dat de fout echt veel kleiner maakt.

Hieronder staat de graad op $9$. Probeer verschillende waarden van $\\lambda$.`,
      widget: { type: 'overfit', props: { test0: true, ridge: true } },
    },
    {
      kind: 'input',
      question: 'Een model heeft fout $0{,}5$ en gewichten $3$ en $-4$. Wat is het verlies met $\\lambda = 0{,}1$?',
      mode: 'number',
      answer: 3,
      explain: '$0{,}5 + 0{,}1 \\cdot (3^2 + (-4)^2) = 0{,}5 + 0{,}1 \\cdot 25 = 3$. De straf weegt hier zwaarder dan de fout zelf.',
    },
    {
      kind: 'learn',
      title: 'Ridge voor één helling',
      body: `Neem een lijn door de oorsprong, $\\hat y = wx$. Zonder straf is de beste helling

$$w = \\frac{\\sum x_i y_i}{\\sum x_i^2}.$$

Met straf $\\lambda w^2$ komt er in de noemer $\\lambda$ bij:

$$w = \\frac{\\sum x_i y_i}{\\sum x_i^2 + \\lambda}.$$

Hoe groter $\\lambda$, hoe dichter $w$ bij $0$ komt. Je trekt het gewicht als het ware naar nul toe.`,
    },
    {
      kind: 'input',
      question: 'De punten zijn $(1, 2)$, $(2, 4)$ en $(3, 6)$. Wat wordt de helling met $\\lambda = 14$?',
      mode: 'number',
      answer: 1,
      explain: '$\\sum x_i y_i = 2 + 8 + 18 = 28$ en $\\sum x_i^2 = 1 + 4 + 9 = 14$. Zonder straf is $w = \\frac{28}{14} = 2$, met straf $w = \\frac{28}{14 + 14} = 1$.',
    },
    {
      kind: 'code',
      title: 'Ridge schrijven',
      body: 'Maak `ridge_helling(xs, ys, lam)` af: de helling van de lijn door de oorsprong met straf `lam`. Nu negeert de functie de straf nog.',
      lang: 'python',
      starter: `def ridge_helling(xs, ys, lam):
    teller = sum(x * y for x, y in zip(xs, ys))
    noemer = sum(x * x for x in xs)
    return teller / noemer
`,
      solution: `def ridge_helling(xs, ys, lam):
    teller = sum(x * y for x, y in zip(xs, ys))
    noemer = sum(x * x for x in xs) + lam
    return teller / noemer
`,
      tests: [
        { name: 'zonder straf', code: 'assert_equal(ridge_helling([1, 2, 3], [2, 4, 6], 0), 2.0)' },
        { name: 'met straf 14', code: 'assert_equal(ridge_helling([1, 2, 3], [2, 4, 6], 14), 1.0)' },
        { name: 'een enorme straf', code: 'assert abs(ridge_helling([1, 2, 3], [2, 4, 6], 10000)) < 0.01' },
      ],
      hint: 'Tel `lam` op bij de noemer.',
      explain: 'Bij een netwerk met miljoenen gewichten werkt het net zo: elke stap van gradiëntafdaling trekt de gewichten ook een klein beetje naar nul. Dat heet daar **weight decay**.',
    },
    {
      kind: 'choice',
      question: 'Je probeert tien waarden van $\\lambda$ en kiest de waarde met de laagste fout op de testset. Wat is daar mis mee?',
      options: [
        { text: 'Dan heb je de testset gebruikt om te kiezen, en is hij geen eerlijke toets meer', correct: true, why: 'Je hebt het model dan een beetje op de testset afgesteld. Zijn testfout is te optimistisch.' },
        { text: 'Niets: daar is de testset voor', why: 'De testset is voor de laatste meting. Kiezen doe je op een aparte validatieset.' },
        { text: 'Je moet altijd $\\lambda = 0$ nemen', why: 'Dan heb je geen regularisatie, en overfit het model juist.' },
      ],
      explain: 'Daarom splits je de data in drie stukken: **training** om te leren, **validatie** om te kiezen, en **test** voor de eindmeting. Of je wisselt de stukken af: **kruisvalidatie**.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Overfitting**: het model onthoudt de training, met ruis en al. De trainfout is laag, de testfout hoog.
- **Underfitting**: het model is te simpel. Beide fouten zijn hoog.
- Meet altijd op data die het model niet gezien heeft. Kies instellingen op een **validatieset**, en meet aan het eind op de **testset**.
- **Regularisatie** straft grote gewichten met $\\lambda \\sum w_i^2$, zodat het model alleen ingewikkeld wordt als het echt helpt.
- Ook **meer data** helpt: hoe meer punten, hoe moeilijker het is om ze allemaal uit het hoofd te leren.`,
    },
  ],
};

const cnn: Lesson = {
  id: 'ml-cnn',
  title: 'Convolutionele netwerken',
  summary: 'Hoe een netwerk randen, vormen en gezichten leert zien.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Een plaatje is een tabel getallen',
      body: `Voor een computer is een zwart-witfoto een tabel van getallen: per pixel hoe licht hij is, bijvoorbeeld van $0$ (zwart) tot $1$ (wit). Een kleurenfoto heeft drie zulke tabellen, voor rood, groen en blauw.

Een bekende verzameling handgeschreven cijfers, MNIST, bestaat uit plaatjes van $28$ bij $28$ pixels.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel getallen heeft een plaatje van $28$ bij $28$ pixels?',
      mode: 'number',
      answer: 784,
      explain: '$28 \\cdot 28 = 784$. Een gewoon netwerk krijgt dus $784$ invoerwaarden.',
    },
    {
      kind: 'learn',
      title: 'Het probleem met een gewoon netwerk',
      body: `In een gewoon netwerk is elk neuron verbonden met **alle** invoer. Een laag van $100$ neuronen op $784$ pixels heeft dan $78\\,400$ gewichten. Voor een foto van een miljoen pixels worden dat er honderd miljoen.

Erger: zo'n netwerk weet niet dat pixels die naast elkaar liggen bij elkaar horen. Schuif een kat één pixel op, en voor het netwerk zijn bijna alle invoerwaarden anders. Het moet een kat links en een kat rechts apart leren herkennen.`,
    },
    {
      kind: 'learn',
      title: 'Een klein filter dat schuift',
      body: `De oplossing is een **convolutie**. Neem een klein **filter** van $3$ bij $3$ getallen. Leg het op een stukje van het plaatje, vermenigvuldig de negen pixels met de negen getallen van het filter, en tel alles op. Dat is één uitvoercel. Schuif het filter één pixel op en herhaal.

In de figuur is elk gekleurd vakje een $1$ en elk leeg vakje een $0$. Het filter heeft links $-1$ en rechts $+1$. Het geeft dus een groot getal waar rechts meer enen staan dan links: de linkerkant van een staande streep. Zo'n filter vindt **verticale randen**.`,
      widget: { type: 'convolutie', props: { kernel0: 'vert' } },
    },
    {
      kind: 'input',
      question: 'Een stukje plaatje heeft de rijen $2, 3, 1$ en $4, 6, 2$ en $1, 5, 3$. Het filter is $\\begin{smallmatrix} 0 & -1 & 0 \\\\ -1 & 5 & -1 \\\\ 0 & -1 & 0 \\end{smallmatrix}$. Wat komt eruit?',
      mode: 'number',
      answer: 16,
      explain: 'Alleen het midden en de vier buren tellen mee: $5 \\cdot 6 - 3 - 4 - 2 - 5 = 30 - 14 = 16$. Dit filter verscherpt: het middelste pixel telt zwaar, de buren worden ervan afgetrokken.',
    },
    {
      kind: 'choice',
      question: 'In de figuur staat nu het filter voor horizontale randen. Waar wordt de uitvoer groot?',
      body: 'Het filter heeft bovenaan $-1$ en onderaan $+1$.',
      options: [
        { text: 'Waar onder enen staan en boven nullen: de bovenkant van een liggende streep', correct: true, why: 'Daar vallen de $+1$-en op de streep en de $-1$-en ernaast.' },
        { text: 'Overal waar een $1$ staat', why: 'Midden in een egaal stuk heffen de $-1$-en en $+1$-en elkaar op: de uitvoer is daar $0$.' },
        { text: 'Langs de staande strepen', why: 'Daar staan boven en onder evenveel enen, dus geeft dit filter $0$.' },
      ],
      explain: 'Elk filter is een **detector** voor één patroon. Waar het patroon zit, wordt de uitvoer groot.',
      widget: { type: 'convolutie', props: { kernel0: 'hor' } },
    },
    {
      kind: 'input',
      question: 'Het plaatje is $28$ bij $28$, het filter $3$ bij $3$. Het filter moet helemaal op het plaatje passen. Hoe breed is de uitvoer?',
      mode: 'number',
      answer: 26,
      explain: 'Het filter kan op $28 - 3 + 1 = 26$ plaatsen beginnen. In de figuur wordt een plaatje van $10$ bij $10$ dus een kaart van $8$ bij $8$.',
    },
    {
      kind: 'learn',
      title: 'Het netwerk kiest zelf de filters',
      body: `Tot nu toe kozen wij de filters. In een **convolutioneel netwerk** zijn de negen getallen van elk filter juist de **gewichten** die het netwerk leert, met backpropagation, net als in de vorige les.

En hetzelfde filter wordt overal op het plaatje gebruikt. Dat scheelt enorm: een filter van $3$ bij $3$ heeft $9$ gewichten (plus een bias), hoe groot het plaatje ook is. Een kat linksboven en een kat rechtsonder activeren dezelfde filters.`,
    },
    {
      kind: 'input',
      question: 'Een laag heeft $32$ filters van $3$ bij $3$ op een zwart-witplaatje, en elk filter heeft ook een bias. Hoeveel gewichten zijn dat samen?',
      mode: 'number',
      answer: 320,
      explain: 'Elk filter: $9 + 1 = 10$ getallen. Dat is $32 \\cdot 10 = 320$ in totaal, tegen $78\\,400$ voor een gewone laag van $100$ neuronen.',
    },
    {
      kind: 'learn',
      title: 'Pooling',
      body: `Na een convolutie maakt een netwerk de kaart vaak kleiner met **max-pooling**. Neem blokken van $2$ bij $2$ en houd van elk blok alleen de grootste waarde. De kaart wordt dan vier keer zo klein. Of een rand nu één pixel naar links of rechts zit, maakt daarna weinig meer uit.

Druk in de figuur op "Max-pooling".`,
      widget: { type: 'convolutie', props: { kernel0: 'vert' } },
    },
    {
      kind: 'input',
      question: 'Een blok van $2$ bij $2$ heeft de waarden $1$, $5$, $3$ en $2$. Wat blijft er over na max-pooling?',
      mode: 'number',
      answer: 5,
      explain: 'Alleen de grootste waarde blijft over: $5$.',
    },
    {
      kind: 'learn',
      title: 'Laag op laag',
      body: `Een convolutioneel netwerk stapelt zulke lagen. De eerste laag vindt randen. De tweede laag kijkt naar de kaarten van de eerste, en vindt combinaties van randen: hoeken, rondjes. Diepere lagen vinden ogen, wielen, gezichten. Niemand programmeert dat: het ontstaat tijdens het trainen.

Yann LeCun liet in $1989$ zo'n netwerk handgeschreven postcodes lezen. In $2012$ won AlexNet de grote ImageNet-wedstrijd: het maakte $15\\%$ fouten bij de beste vijf gokken, tegen $26\\%$ voor de nummer twee. Sindsdien draait vrijwel alle beeldherkenning op dit idee.`,
    },
    {
      kind: 'code',
      title: 'Een convolutie schrijven',
      body: 'Maak `convolutie(beeld, kern)` af. `beeld` en `kern` zijn lijsten van rijen. De uitvoer heeft een rij voor elke plek waar de kern helemaal past. De lussen staan er al: tel in het midden de producten `kern[a][c] * beeld[i + a][j + c]` op.',
      lang: 'python',
      starter: `def convolutie(beeld, kern):
    k = len(kern)
    uit = []
    for i in range(len(beeld) - k + 1):
        rij = []
        for j in range(len(beeld[0]) - k + 1):
            som = 0
            # tel hier de k * k producten op
            rij.append(som)
        uit.append(rij)
    return uit
`,
      solution: `def convolutie(beeld, kern):
    k = len(kern)
    uit = []
    for i in range(len(beeld) - k + 1):
        rij = []
        for j in range(len(beeld[0]) - k + 1):
            som = 0
            for a in range(k):
                for c in range(k):
                    som += kern[a][c] * beeld[i + a][j + c]
            rij.append(som)
        uit.append(rij)
    return uit
`,
      tests: [
        { name: 'het voorbeeld uit de les', code: 'kern = [[0, -1, 0], [-1, 5, -1], [0, -1, 0]]\nassert_equal(convolutie([[2, 3, 1], [4, 6, 2], [1, 5, 3]], kern), [[16]])' },
        { name: 'een verticale rand', code: 'beeld = [[0, 0, 1, 1, 1]] * 4\nkern = [[-1, 0, 1]] * 3\nassert_equal(convolutie(beeld, kern), [[3, 3, 0], [3, 3, 0]])' },
        { name: 'de goede grootte', code: 'uit = convolutie([[1] * 6 for _ in range(5)], [[1, 1], [1, 1]])\nassert_equal(len(uit), 4)\nassert_equal(len(uit[0]), 5)\nassert_equal(uit[0][0], 4)' },
      ],
      hint: 'Twee lussen in het midden: `for a in range(k):` en daarbinnen `for c in range(k):`, met `som += kern[a][c] * beeld[i + a][j + c]`.',
      explain: 'Vier lussen in elkaar, en elke uitvoercel kost $k^2$ vermenigvuldigingen. Een netwerk doet dat miljarden keren. Daarom draaien zulke netwerken op grafische kaarten, die heel veel van deze sommen tegelijk kunnen doen.',
    },
    {
      kind: 'code',
      title: 'Max-pooling schrijven',
      body: 'Schrijf `max_pool(kaart)`: neem blokken van $2$ bij $2$ (beginnend bij rij en kolom $0$, $2$, $4$, …) en houd van elk blok de grootste waarde. Een oneven laatste rij of kolom valt weg.',
      lang: 'python',
      starter: `def max_pool(kaart):
    return kaart
`,
      solution: `def max_pool(kaart):
    uit = []
    for i in range(0, len(kaart) - 1, 2):
        rij = []
        for j in range(0, len(kaart[0]) - 1, 2):
            rij.append(max(kaart[i][j], kaart[i][j + 1], kaart[i + 1][j], kaart[i + 1][j + 1]))
        uit.append(rij)
    return uit
`,
      tests: [
        { name: 'vier blokken', code: 'assert_equal(max_pool([[1, 5, 0, 2], [3, 2, 1, 1], [0, 0, 7, 4], [6, 1, 3, 8]]), [[5, 2], [6, 8]])' },
        { name: 'oneven grootte', code: 'assert_equal(max_pool([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), [[5]])' },
      ],
      hint: '`range(0, len(kaart) - 1, 2)` geeft $0, 2, 4, \\dots$ en stopt op tijd, zodat `i + 1` nog bestaat.',
      explain: 'Een plaatje van $28$ bij $28$ wordt na twee keer pooling $7$ bij $7$. Elke cel van die kleine kaart "ziet" dan een flink stuk van het oorspronkelijke plaatje.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een plaatje is een tabel getallen. Een gewoon netwerk heeft daar te veel gewichten voor, en weet niet welke pixels naast elkaar liggen.
- Een **convolutie** schuift een klein **filter** over het plaatje. Elk filter herkent één patroon, zoals een rand.
- Het netwerk **leert** de filters zelf, en gebruikt elk filter op elke plek. Dat scheelt gewichten en werkt overal op het plaatje.
- **Max-pooling** maakt de kaarten kleiner. Laag op laag ontstaan zo detectoren voor randen, vormen en ten slotte gezichten.`,
    },
  ],
};

const clustering: Lesson = {
  id: 'ml-clustering',
  title: 'Clustering en dimensiereductie',
  summary: 'k-means en PCA: structuur vinden zonder labels.',
  minutes: 17,
  steps: [
    {
      kind: 'learn',
      title: 'Leren zonder antwoorden',
      body: `Tot nu toe had elk voorbeeld een juist antwoord: een $y$-waarde, of een label als "kat". Dat heet **gesuperviseerd** leren. Vaak heb je die antwoorden niet. Een webwinkel heeft duizenden klanten, maar niemand heeft ze in groepen ingedeeld.

Bij **ongesuperviseerd** leren zoek je zelf structuur in de data. Bijvoorbeeld groepjes punten die dicht bij elkaar liggen: **clusters**.`,
    },
    {
      kind: 'learn',
      title: 'k-means',
      body: `Het bekendste algoritme is **k-means**. Je kiest zelf het aantal groepen $k$.

1. Zet $k$ centra op willekeurige plekken.
2. **Toewijzen**: elk punt hoort bij het centrum dat het dichtst bij ligt.
3. **Verplaatsen**: zet elk centrum in het gemiddelde van zijn punten.
4. Herhaal stap 2 en 3 tot er niets meer verandert.

Druk afwisselend op de knop en kijk hoe de centra hun plek vinden.`,
      widget: { type: 'kmeans', props: { k0: 3 } },
    },
    {
      kind: 'input',
      question: 'Een centrum krijgt de punten $(1, 2)$, $(3, 4)$ en $(5, 0)$. Wat wordt de $x$-coördinaat van het nieuwe centrum?',
      mode: 'number',
      answer: 3,
      explain: '$\\frac{1 + 3 + 5}{3} = 3$. De $y$-coördinaat is $\\frac{2 + 4 + 0}{3} = 2$. Het nieuwe centrum is $(3, 2)$.',
    },
    {
      kind: 'choice',
      question: 'Waarom stopt k-means altijd?',
      options: [
        { text: 'Elke stap maakt de som van de gekwadrateerde afstanden kleiner of gelijk, en er zijn maar eindig veel indelingen', correct: true, why: 'Toewijzen aan het dichtstbijzijnde centrum en verplaatsen naar het gemiddelde verkleinen allebei die som. Een indeling kan dus nooit terugkomen.' },
        { text: 'Omdat je het aantal rondes vooraf vastlegt', why: 'Dat mag, maar het hoeft niet: het algoritme stopt vanzelf.' },
        { text: 'Omdat de centra steeds dichter bij elkaar komen', why: 'De centra gaan juist elk naar hun eigen groep.' },
      ],
      explain: 'Het gemiddelde is precies het punt met de kleinste som van gekwadrateerde afstanden. Dat is waarom stap 3 het gemiddelde neemt.',
    },
    {
      kind: 'choice',
      question: 'Druk een paar keer op "Nieuwe start" en daarna op "Tot het stopt". Vindt k-means altijd de drie groepjes?',
      options: [
        { text: 'Nee: soms komen twee centra in hetzelfde groepje terecht, en blijft het daar steken', correct: true, why: 'k-means vindt een indeling die niet meer beter wordt met kleine stappen, maar niet altijd de beste.' },
        { text: 'Ja, altijd', why: 'Probeer meer starts: bij sommige ligt de som van de afstanden veel hoger.' },
        { text: 'Nee, want het algoritme stopt soms niet', why: 'Het stopt wel altijd, alleen niet altijd op de beste plek.' },
      ],
      explain: 'Daarom draai je k-means meestal een paar keer met verschillende starts, en houd je de indeling met de kleinste som. Of je kiest de startpunten slim verspreid: **k-means++**.',
      widget: { type: 'kmeans', props: { k0: 3 } },
    },
    {
      kind: 'choice',
      question: 'Waarom kun je $k$ niet kiezen door de kleinste som van afstanden te nemen?',
      options: [
        { text: 'Met meer centra wordt de som altijd kleiner; met $k$ gelijk aan het aantal punten is hij $0$', correct: true, why: 'Dan is elk punt zijn eigen groepje. Dat is perfect, maar zinloos: weer een soort overfitting.' },
        { text: 'Omdat de som dan negatief wordt', why: 'Een som van kwadraten is nooit negatief.' },
        { text: 'Dat kan wel: de kleinste som is altijd de beste $k$', why: 'Probeer $k = 5$ in de figuur: de som wordt kleiner, maar er zijn maar drie echte groepjes.' },
      ],
      explain: 'Een vuistregel is de **elleboogmethode**: kijk waar de som ineens veel minder snel daalt. Vaak beslist ook gewoon wat bruikbaar is, zoals drie soorten klanten.',
    },
    {
      kind: 'code',
      title: 'Eén ronde k-means',
      body: 'Maak `dichtstbij(punt, centra)` af: de index van het centrum dat het dichtst bij `punt` ligt. Maak ook `nieuwe_centra` af: geef voor elke groep het gemiddelde van zijn punten. Een groep zonder punten houdt zijn oude centrum.',
      lang: 'python',
      starter: `def dichtstbij(punt, centra):
    return 0

def nieuwe_centra(punten, centra):
    groepen = [[] for _ in centra]
    for p in punten:
        groepen[dichtstbij(p, centra)].append(p)
    uit = []
    for groep, oud in zip(groepen, centra):
        # het gemiddelde van de groep, of het oude centrum als de groep leeg is
        uit.append(oud)
    return uit
`,
      solution: `def dichtstbij(punt, centra):
    afstanden = [(punt[0] - c[0]) ** 2 + (punt[1] - c[1]) ** 2 for c in centra]
    return afstanden.index(min(afstanden))

def nieuwe_centra(punten, centra):
    groepen = [[] for _ in centra]
    for p in punten:
        groepen[dichtstbij(p, centra)].append(p)
    uit = []
    for groep, oud in zip(groepen, centra):
        if groep:
            n = len(groep)
            uit.append((sum(p[0] for p in groep) / n, sum(p[1] for p in groep) / n))
        else:
            uit.append(oud)
    return uit
`,
      tests: [
        { name: 'dichtstbijzijnde centrum', code: 'assert_equal(dichtstbij((1, 1), [(0, 0), (5, 5)]), 0)\nassert_equal(dichtstbij((4, 4), [(0, 0), (5, 5)]), 1)' },
        { name: 'twee groepjes', code: 'assert_equal(nieuwe_centra([(0, 0), (0, 2), (10, 0), (10, 2)], [(1, 1), (9, 1)]), [(0, 1), (10, 1)])' },
        { name: 'een lege groep', code: 'assert_equal(nieuwe_centra([(0, 0), (2, 0)], [(1, 0), (50, 50)]), [(1, 0), (50, 50)])' },
      ],
      hint: 'Voor `dichtstbij`: maak een lijst met de gekwadrateerde afstand tot elk centrum, en zoek met `.index(min(...))` de plek van de kleinste. De wortel is niet nodig: die verandert niets aan welke de kleinste is.',
      explain: 'Herhaal `nieuwe_centra` tot de uitkomst niet meer verandert, en je hebt het hele algoritme.',
    },
    {
      kind: 'learn',
      title: 'Te veel kenmerken',
      body: `Soms heeft elk voorbeeld honderden kenmerken: de prijs, oppervlakte, bouwjaar en tientallen andere eigenschappen van een huis, of de activiteit van duizend genen in een cel. Zulke data kun je niet tekenen.

**Dimensiereductie** zoekt een paar nieuwe kenmerken die het meeste van de verschillen bewaren. Hieronder het eenvoudigste geval: van twee kenmerken naar één. Je projecteert elk punt op een lijn, en houdt alleen zijn plek op die lijn over.`,
      widget: { type: 'pca', props: {} },
    },
    {
      kind: 'choice',
      question: 'Welke richting van de lijn bewaart het meeste?',
      options: [
        { text: 'De richting waarin de punten het meest uit elkaar liggen', correct: true, why: 'Dan liggen de geprojecteerde stipjes ook het verst uit elkaar, en blijven de verschillen tussen de punten het best zichtbaar.' },
        { text: 'Een horizontale lijn', why: 'Dat kan toevallig goed zijn, maar hier liggen de punten schuin.' },
        { text: 'De richting waarin de punten het dichtst bij elkaar liggen', why: 'Dan vallen de stipjes bijna op elkaar, en ben je de meeste verschillen kwijt.' },
      ],
      explain: 'Deze richting heet de **eerste hoofdcomponent**. Het hele idee heet **hoofdcomponentenanalyse**, in het Engels **PCA**. Karl Pearson beschreef het al in $1901$.',
    },
    {
      kind: 'input',
      question: 'Drie punten komen op de lijn terecht op $-2$, $0$ en $2$. Wat is hun spreiding, het gemiddelde van de kwadraten?',
      mode: 'number',
      answer: '8/3',
      tolerance: 0.01,
      explain: 'Het gemiddelde is $0$, dus de spreiding is $\\frac{4 + 0 + 4}{3} = \\frac{8}{3} \\approx 2{,}67$. Dit is de **variantie** langs de lijn.',
    },
    {
      kind: 'learn',
      title: 'De wiskunde erachter',
      body: `Hoe vind je de beste richting zonder te draaien? Zet de spreidingen in een tabel van $2$ bij $2$, de **covariantiematrix**:

$$C = \\begin{pmatrix} \\operatorname{var}(x) & \\operatorname{cov}(x, y) \\\\ \\operatorname{cov}(x, y) & \\operatorname{var}(y) \\end{pmatrix}.$$

De beste richting is de **eigenvector** van $C$ met de grootste **eigenwaarde**, en die eigenwaarde is precies de spreiding langs die richting. De andere eigenwaarde is wat er verloren gaat.

Een eenvoudige manier om die eigenvector te vinden: begin met een willekeurige richting $v$ en vervang hem steeds door $Cv$, op lengte $1$ gebracht. Na een tijdje wijst $v$ vanzelf de goede kant op.`,
    },
    {
      kind: 'input',
      question: 'De eigenwaarden van de covariantiematrix zijn $9$ en $1$. Welk deel van de spreiding bewaart de eerste hoofdcomponent? (Geef een getal tussen $0$ en $1$.)',
      mode: 'number',
      answer: 0.9,
      explain: '$\\frac{9}{9 + 1} = 0{,}9$. Met één getal in plaats van twee bewaar je dus $90\\%$ van de spreiding.',
    },
    {
      kind: 'code',
      title: 'De hoofdrichting vinden',
      body: 'De covariantiematrix van de punten staat er al: `a`, `b` en `c` in $\\begin{smallmatrix} a & b \\\\ b & c \\end{smallmatrix}$. Maak `hoofdrichting` af: begin met `v = (1.0, 0.3)` en vervang $100$ keer `v` door $Cv$, gedeeld door zijn lengte.',
      lang: 'python',
      starter: `import math

def hoofdrichting(punten):
    n = len(punten)
    mx = sum(p[0] for p in punten) / n
    my = sum(p[1] for p in punten) / n
    a = sum((x - mx) ** 2 for x, y in punten) / n
    b = sum((x - mx) * (y - my) for x, y in punten) / n
    c = sum((y - my) ** 2 for x, y in punten) / n
    v = (1.0, 0.3)
    # herhaal: v wordt C * v, op lengte 1
    return (1.0, 0.0)
`,
      solution: `import math

def hoofdrichting(punten):
    n = len(punten)
    mx = sum(p[0] for p in punten) / n
    my = sum(p[1] for p in punten) / n
    a = sum((x - mx) ** 2 for x, y in punten) / n
    b = sum((x - mx) * (y - my) for x, y in punten) / n
    c = sum((y - my) ** 2 for x, y in punten) / n
    v = (1.0, 0.3)
    for _ in range(100):
        w = (a * v[0] + b * v[1], b * v[0] + c * v[1])
        lengte = math.hypot(w[0], w[1])
        v = (w[0] / lengte, w[1] / lengte)
    return v
`,
      tests: [
        { name: 'schuin omhoog', code: 'v = hoofdrichting([(0, 0.2), (1, 0.8), (2, 2.2), (3, 2.8), (4, 4.1), (5, 4.9)])\nassert abs(math.hypot(v[0], v[1]) - 1) < 1e-9\nassert abs(v[0] + v[1]) / math.sqrt(2) > 0.99' },
        { name: 'rechtop', code: 'v = hoofdrichting([(0, 1), (0, -1), (0, 3), (0, -3), (0.5, 0), (-0.5, 0)])\nassert abs(v[1]) > 0.99' },
        { name: 'schuin omlaag', code: 'v = hoofdrichting([(0, 5), (1, 4.2), (2, 2.9), (3, 2.1), (4, 1), (5, 0.1)])\nassert abs(v[0] - v[1]) / math.sqrt(2) > 0.99' },
      ],
      hint: 'In de lus: `w = (a * v[0] + b * v[1], b * v[0] + c * v[1])`, dan `lengte = math.hypot(w[0], w[1])` en `v = (w[0] / lengte, w[1] / lengte)`.',
      explain: 'Dit heet de **machtsmethode**. Elke vermenigvuldiging met $C$ rekt de grootste richting het meest uit, dus die gaat steeds meer overheersen. Google gebruikte hetzelfde idee voor PageRank, met een matrix van miljarden webpagina\'s.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Ongesuperviseerd leren** zoekt structuur in data zonder antwoorden.
- **k-means** wisselt af tussen toewijzen aan het dichtstbijzijnde centrum en centra naar het gemiddelde verplaatsen. Het stopt altijd, maar niet altijd in de beste indeling.
- **PCA** zoekt de richtingen met de meeste spreiding: de eigenvectoren van de covariantiematrix. Zo maak je van veel kenmerken een paar, met zo min mogelijk verlies.`,
    },
  ],
};

export const ml: Course = {
  id: 'ml',
  track: 'code',
  title: 'Machine learning vanaf nul',
  tagline: 'Van een rechte lijn door punten tot netwerken die plaatjes leren zien.',
  description: 'Achter de hype zit verrassend weinig wiskunde: een foutmaat, afgeleiden en heel veel herhaling. In deze cursus bouw je machine learning op vanaf de grond, zonder bibliotheken. Je fit een lijn met kleinste kwadraten, laat een computer bergaf lopen met gradiëntafdaling, traint één neuron en schrijft tot slot backpropagation voor een netwerk dat XOR leert: het probleem dat een enkel neuron niet kan oplossen. Daarna zie je waarom een model dat alles onthoudt niets leert, hoe een convolutioneel netwerk plaatjes leert zien, en hoe k-means en PCA structuur vinden in data zonder labels.',
  level: 'gevorderd',
  art: 'neuron',
  prereq: ['analyse', 'python'],
  lessons: [regressie, gradient, neuron, netwerk, overfitting, cnn, clustering],
};
