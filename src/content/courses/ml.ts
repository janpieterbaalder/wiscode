import type { Course } from '../../types';

export const ml: Course = {
  id: 'ml',
  track: 'code',
  title: 'Machine learning vanaf nul',
  tagline: 'Van een rechte lijn door punten tot een neuraal netwerk dat je zelf traint.',
  description: 'Achter de hype zit verrassend weinig wiskunde: een foutmaat, afgeleiden en heel veel herhaling. In deze cursus bouw je machine learning op vanaf de grond — zonder bibliotheken. Je fit een lijn met kleinste kwadraten, laat een computer bergaf lopen met gradiëntafdaling, traint één neuron en schrijft tot slot backpropagation voor een netwerk dat XOR leert: het probleem dat een enkel neuron niet kan oplossen.',
  level: 'gevorderd',
  art: 'neuron',
  prereq: ['analyse', 'python'],
  lessons: [
    {
      id: 'ml-regressie',
      title: 'Een lijn door punten',
      summary: 'Lineaire regressie: het eenvoudigste model en de kleinste-kwadratenmethode.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Een model en een foutmaat',
          body: `Machine learning begint met een **model** met instelbare parameters. Het eenvoudigste: een rechte lijn

$$\\hat y = a x + b.$$

Om te zeggen welke lijn het best past, heb je een **foutmaat** (verliesfunctie) nodig. De klassieke keuze is de som van de **gekwadrateerde fouten**:

$$L(a, b) = \\sum_i \\big(y_i - (a x_i + b)\\big)^2.$$

Probeer zelf de lijn met de kleinste fout te vinden. De vierkantjes zijn letterlijk de gekwadrateerde fouten.`,
          widget: { type: 'regression', props: { manual0: true } },
        },
        {
          kind: 'choice',
          question: 'Waarom kwadrateren we de fouten in plaats van ze gewoon op te tellen?',
          options: [
            { text: 'Positieve en negatieve fouten zouden elkaar anders opheffen, en kwadraten zijn netjes differentieerbaar', correct: true, why: 'Een lijn die ver boven het ene punt en ver onder het andere ligt, zou anders een fout van $0$ kunnen hebben.' },
            { text: 'Omdat de fouten dan kleiner worden', why: 'Fouten groter dan $1$ worden juist groter door kwadrateren.' },
            { text: 'Er is geen reden, het is traditie', why: 'Er zijn goede redenen; en als de ruis normaal verdeeld is, is het zelfs de statistisch optimale keuze (Gauss).' },
          ],
          explain: 'Een nadeel: één uitschieter met een grote fout telt enorm zwaar. Daarom bestaan er ook robuustere foutmaten.',
        },
        {
          kind: 'learn',
          title: 'De beste lijn exact',
          body: `Voor een lijn kun je het minimum exact uitrekenen: zet de afgeleiden naar $a$ en $b$ op nul. Met $\\bar x$ en $\\bar y$ de gemiddelden vind je

$$a = \\frac{\\sum_i (x_i - \\bar x)(y_i - \\bar y)}{\\sum_i (x_i - \\bar x)^2}, \\qquad b = \\bar y - a\\bar x.$$

De lijn gaat dus altijd door het **zwaartepunt** $(\\bar x, \\bar y)$. Sleep de punten en zie de beste lijn meebewegen.`,
          widget: { type: 'regression', props: { manual0: false } },
        },
        {
          kind: 'input',
          question: 'Bereken de helling $a$ van de beste lijn door $(1, 2)$, $(2, 3)$ en $(3, 7)$.',
          mode: 'number',
          answer: 2.5,
          hint: '$\\bar x = 2$ en $\\bar y = 4$.',
          explain: 'Teller: $(-1)(-2) + 0 \\cdot (-1) + 1 \\cdot 3 = 5$. Noemer: $1 + 0 + 1 = 2$. Dus $a = 2{,}5$ en $b = 4 - 2{,}5 \\cdot 2 = -1$.',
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
          explain: 'Dezelfde aanpak werkt met duizenden variabelen tegelijk; dan wordt het een stelsel lineaire vergelijkingen, de *normaalvergelijkingen* $X^\\top X \\beta = X^\\top y$.',
        },
      ],
    },
    {
      id: 'ml-gradient',
      title: 'Gradiëntafdaling',
      summary: 'Een minimum vinden door steeds een stapje bergaf te zetten.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Bergaf lopen in de mist',
          body: `Voor de meeste modellen bestaat er geen formule voor de beste parameters. Dan zoek je het minimum **numeriek**. Stel je voor dat je in dichte mist op een berg staat. Je ziet niets, maar je voelt wel welke kant het steilst naar beneden gaat. Zet daar een stapje, en herhaal.

In één dimensie:

$$x_{k+1} = x_k - \\eta\\, f'(x_k).$$

Het getal $\\eta$ heet de **leersnelheid** (learning rate).`,
          widget: { type: 'descent', props: { f: '(x^2 - 1)^2 + 0.3x', x0: 1.9, lr0: 0.05 } },
        },
        {
          kind: 'input',
          question: 'Neem $f(x) = x^2$, start in $x_0 = 3$ en gebruik $\\eta = 0{,}1$. Wat is $x_1$?',
          mode: 'number',
          answer: 2.4,
          explain: '$f\'(3) = 6$, dus $x_1 = 3 - 0{,}1 \\cdot 6 = 2{,}4$. Elke stap vermenigvuldigt $x$ hier met $0{,}8$.',
        },
        {
          kind: 'choice',
          question: 'Wat gebeurt er voor $f(x) = x^2$ als je $\\eta = 1{,}1$ kiest?',
          options: [
            { text: 'Het proces ontspoort: $x$ springt heen en weer en wordt steeds groter', correct: true, why: '$x_{k+1} = x_k - 1{,}1 \\cdot 2x_k = -1{,}2\\,x_k$. Elke stap is $20\\%$ groter, met wisselend teken.' },
            { text: 'Het convergeert sneller dan met $\\eta = 0{,}1$', why: 'Reken één stap uit vanaf $x_0 = 3$: je komt bij $-3{,}6$.' },
            { text: 'Het blijft precies stilstaan', why: 'Dat gebeurt alleen in een punt waar $f\'(x) = 0$.' },
          ],
          explain: 'Te kleine leersnelheid is traag, te grote schiet over. De leersnelheid kiezen is een van de belangrijkste praktische vaardigheden in machine learning. Probeer het in de figuur.',
        },
        {
          kind: 'learn',
          title: 'Meer dimensies: de gradiënt',
          body: `Een neuraal netwerk heeft miljoenen parameters. De afgeleide wordt dan de **gradiënt**: de vector van alle partiële afgeleiden,

$$\\nabla L = \\left(\\frac{\\partial L}{\\partial w_1}, \\ldots, \\frac{\\partial L}{\\partial w_n}\\right).$$

De gradiënt wijst in de richting waarin $L$ het snelst **stijgt**. Gradiëntafdaling zet dus een stap in de tegenovergestelde richting:

$$\\mathbf w \\leftarrow \\mathbf w - \\eta\\,\\nabla L(\\mathbf w).$$`,
        },
        {
          kind: 'input',
          question: 'Voor $L(x, y) = x^2 + 3y^2$: wat is de $y$-component van $\\nabla L$ in het punt $(1, 1)$?',
          mode: 'number',
          answer: 6,
          explain: '$\\nabla L = (2x, 6y)$, dus in $(1, 1)$ is het $(2, 6)$. De functie stijgt veel sneller in de $y$-richting.',
        },
        {
          kind: 'choice',
          question: 'In de figuur heeft de functie twee dalen. Waar eindigt gradiëntafdaling?',
          options: [
            { text: 'Het hangt af van het startpunt: je eindigt in het dal waar je naartoe rolt', correct: true, why: 'Gradiëntafdaling ziet alleen de lokale helling. Sleep het startpunt naar links en kijk.' },
            { text: 'Altijd in het diepste dal', why: 'Gradiëntafdaling kan een lokaal minimum niet van een globaal onderscheiden.' },
            { text: 'Precies in het midden, tussen de twee dalen', why: 'Daar ligt een lokaal maximum; alleen als je er precies op start blijf je staan.' },
          ],
          explain: 'Verrassend genoeg blijken lokale minima bij grote neurale netwerken minder een probleem dan je zou denken: in miljoenen dimensies is er bijna altijd wel een richting die nog naar beneden gaat.',
        },
        {
          kind: 'code',
          title: 'Een lijn fitten met gradiëntafdaling',
          body: `Fit de lijn $\\hat y = ax + b$ met gradiëntafdaling op de **gemiddelde** gekwadrateerde fout $L = \\tfrac1n\\sum (ax_i + b - y_i)^2$. De partiële afgeleiden zijn

$$\\frac{\\partial L}{\\partial a} = \\frac2n\\sum (ax_i + b - y_i)\\,x_i, \\qquad \\frac{\\partial L}{\\partial b} = \\frac2n\\sum (ax_i + b - y_i).$$

Schrijf \`fit(xs, ys, eta, stappen)\` die met $a = b = 0$ begint en \`(a, b)\` teruggeeft.`,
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
          explain: 'Dit is exact het recept waarmee ook taalmodellen met honderden miljarden parameters worden getraind: model, foutmaat, gradiënt, stapje. Daar komt alleen bij dat de gradiënt telkens op een willekeurige deelverzameling van de data wordt geschat (*stochastische* gradiëntafdaling).',
        },
      ],
    },
    {
      id: 'ml-neuron',
      title: 'Eén neuron',
      summary: 'Een gewogen som, een knik, en een lijn die twee klassen scheidt.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'Een kunstmatig neuron',
          body: `Een neuron neemt invoer $x_1, x_2, \\ldots$, vermenigvuldigt elk met een **gewicht**, telt een **bias** op, en stuurt het resultaat door een **activatiefunctie**:

$$z = w_1 x_1 + w_2 x_2 + b, \\qquad \\hat y = \\sigma(z) = \\frac{1}{1 + e^{-z}}.$$

De **sigmoïde** $\\sigma$ drukt elk getal samen tot een waarde tussen $0$ en $1$, die je kunt lezen als een kans: "hoe zeker is het neuron dat dit klasse $1$ is?"`,
        },
        {
          kind: 'input',
          question: 'Gewichten $w = (2, -1)$, bias $b = 0{,}5$, invoer $x = (1, 3)$. Wat is $z$?',
          mode: 'number',
          answer: -0.5,
          explain: '$2 \\cdot 1 + (-1) \\cdot 3 + 0{,}5 = -0{,}5$. Dan is $\\sigma(z) \\approx 0{,}38$: het neuron gokt licht op klasse $0$.',
        },
        {
          kind: 'learn',
          title: 'Een lijn als grens',
          body: `Het neuron zegt "klasse 1" als $\\sigma(z) > \\tfrac12$, dus als $z > 0$. De grens $w_1 x_1 + w_2 x_2 + b = 0$ is een **rechte lijn**. Een neuron is dus een *lineaire classificeerder*: het verdeelt het vlak met één lijn in twee helften.

Draai aan de gewichten en de bias en kijk hoe de lijn beweegt.`,
          widget: { type: 'neuron', props: { w10: 0.4, w20: -0.6, b0: 0.2 } },
        },
        {
          kind: 'choice',
          question: 'Welke van deze functies van twee bits kan één neuron **niet** leren?',
          options: [
            { text: 'XOR: uitvoer $1$ als precies één invoer $1$ is', correct: true, why: 'De punten $(0,1)$ en $(1,0)$ moeten aan de ene kant, $(0,0)$ en $(1,1)$ aan de andere. Geen rechte lijn doet dat.' },
            { text: 'AND', why: 'Een lijn die $(1,1)$ afsnijdt van de rest, zoals $x_1 + x_2 = 1{,}5$, werkt prima.' },
            { text: 'OR', why: 'De lijn $x_1 + x_2 = 0{,}5$ scheidt $(0,0)$ van de rest.' },
          ],
          explain: 'In 1969 bewezen Minsky en Papert deze beperking streng. Het remde het onderzoek naar neurale netwerken jarenlang af — tot bleek dat meerdere lagen het probleem oplossen.',
        },
        {
          kind: 'learn',
          title: 'Leren: een verrassend simpele regel',
          body: `Train het neuron met gradiëntafdaling op de **kruisentropie**, de standaardfoutmaat voor kansen:

$$L = -\\big(y \\log \\hat y + (1 - y)\\log(1 - \\hat y)\\big).$$

Reken de afgeleide uit (met $\\sigma'(z) = \\sigma(z)(1 - \\sigma(z))$) en bijna alles valt weg:

$$\\frac{\\partial L}{\\partial w_i} = (\\hat y - y)\\,x_i, \\qquad \\frac{\\partial L}{\\partial b} = \\hat y - y.$$

**De fout keer de invoer.** Was het neuron te zeker van klasse 1 ($\\hat y > y$), dan worden de gewichten van actieve invoer verlaagd, en omgekeerd.`,
        },
        {
          kind: 'code',
          title: 'Train een neuron',
          body: 'Schrijf `train(data, eta, rondes)` die voor elk voorbeeld `(x1, x2, y)` de gewichten bijwerkt met de regel hierboven, en `(w1, w2, b)` teruggeeft. Alle parameters beginnen op $0$. De laatste test bevestigt dat XOR niet lukt.',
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
          hint: 'Voeg na `p = …` vier regels toe: `fout = p - y`, en daarna `w1`, `w2` en `b` elk verminderen met `eta * fout * (invoer)` — voor `b` is de invoer $1$.',
          explain: 'Dit is *logistische regressie*, nog altijd een van de meest gebruikte modellen in de statistiek en de geneeskunde.',
        },
      ],
    },
    {
      id: 'ml-netwerk',
      title: 'Neurale netwerken en backpropagation',
      summary: 'Lagen van neuronen, de kettingregel, en een netwerk dat XOR leert.',
      minutes: 18,
      steps: [
        {
          kind: 'learn',
          title: 'Lagen',
          body: `Zet een **verborgen laag** neuronen tussen invoer en uitvoer. Elk verborgen neuron trekt zijn eigen lijn; het uitvoerneuron combineert die. Met twee lijnen kun je de XOR-punten wél scheiden: "boven de ene lijn en onder de andere".

In matrixvorm, voor een netwerk met één verborgen laag:

$$\\mathbf h = \\sigma(W_1\\mathbf x + \\mathbf b_1), \\qquad \\hat y = \\sigma(\\mathbf w_2 \\cdot \\mathbf h + b_2).$$

De **universele approximatiestelling** (Cybenko, 1989) zegt zelfs: met genoeg verborgen neuronen kan zo'n netwerk elke continue functie op een begrensd gebied willekeurig goed benaderen.`,
        },
        {
          kind: 'choice',
          question: 'Waarom draaien neurale netwerken op grafische kaarten (GPU’s)?',
          options: [
            { text: 'Het meeste rekenwerk is matrixvermenigvuldiging, en GPU’s doen duizenden van die vermenigvuldigingen parallel', correct: true, why: 'Grafische kaarten zijn gebouwd om voor miljoenen pixels tegelijk hetzelfde te berekenen — precies wat $W\\mathbf x$ nodig heeft.' },
            { text: 'Omdat netwerken plaatjes tekenen', why: 'De meeste netwerken verwerken geen beeld; het gaat om het soort rekenwerk.' },
            { text: 'GPU’s rekenen nauwkeuriger', why: 'Ze rekenen juist vaak met minder precisie (16 of zelfs 8 bits), en dat blijkt voor neurale netwerken genoeg.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Backpropagation: de kettingregel, systematisch',
          body: `Om te trainen heb je de afgeleide van de fout naar **elk** gewicht nodig. Het uitvoerneuron is zoals in de vorige les: $\\delta_{\\text{uit}} = \\hat y - y$.

Voor een gewicht in de verborgen laag gebruik je de **kettingregel**. De fout bereikt verborgen neuron $j$ via gewicht $w_{2,j}$, en gaat dan door de sigmoïde:

$$\\delta_j = \\delta_{\\text{uit}} \\cdot w_{2,j} \\cdot h_j(1 - h_j).$$

Daarna is het weer "fout keer invoer": $\\dfrac{\\partial L}{\\partial W_{1,jk}} = \\delta_j\\, x_k$.

Je stuurt de fout dus **achterwaarts** door het netwerk, laag voor laag — vandaar de naam. Bij tien lagen is het precies hetzelfde recept, tien keer.`,
        },
        {
          kind: 'input',
          question: 'Wat is $\\sigma\'(0)$, de afgeleide van de sigmoïde in $0$?',
          mode: 'number',
          answer: 0.25,
          explain: '$\\sigma(0) = \\tfrac12$, dus $\\sigma\'(0) = \\tfrac12 \\cdot \\tfrac12 = \\tfrac14$. Dit is ook de **grootst mogelijke** waarde. Bij elke laag wordt de fout dus met hooguit $\\tfrac14$ vermenigvuldigd: in diepe netwerken met sigmoïdes verdwijnt het signaal (*vanishing gradients*). Daarom gebruiken moderne netwerken meestal $\\text{ReLU}(z) = \\max(0, z)$.',
        },
        {
          kind: 'code',
          title: 'Train een netwerk op XOR',
          body: `Het netwerk hieronder heeft twee invoeren, vier verborgen neuronen en één uitvoer. De voorwaartse stap en het bijwerken staan er al. Vul de **achterwaartse stap** in: \`d_uit\` en de lijst \`d_h\` met de formules uit de uitleg.`,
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
          hint: '`d_uit = uit - y` en `d_h = [d_uit * w2[j] * h[j] * (1 - h[j]) for j in range(verborgen)]`. Let op: bereken `d_h` vóór je `w2` bijwerkt.',
          explain: 'Probeer in het Lab `train_xor(verborgen=3, seed=3)`: dan blijft het netwerk steken in een lokaal minimum en leert het XOR niet. Dat is waarom echte netwerken meer neuronen krijgen dan strikt nodig, en waarom de willekeurige start ertoe doet. Bibliotheken als PyTorch berekenen deze afgeleiden automatisch (*autograd*), maar doen in wezen precies wat jij net schreef.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Overfitting en regularisatie', summary: 'Waarom een model dat alles onthoudt niets leert.' },
    { title: 'Convolutionele netwerken', summary: 'Hoe een netwerk randen, vormen en gezichten leert zien.' },
    { title: 'Attention en transformers', summary: 'De bouwsteen van moderne taalmodellen.' },
    { title: 'Clustering en dimensiereductie', summary: 'k-means en PCA: structuur vinden zonder labels.' },
  ],
};
