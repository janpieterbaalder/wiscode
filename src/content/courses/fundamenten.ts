import type { Course } from '../../types';

export const fundamenten: Course = {
  id: 'fundamenten',
  track: 'wiskunde',
  title: 'Fundamenten',
  tagline: 'Priemgetallen, breuken, machten en functies — het gereedschap voor al het andere.',
  description: 'Elke cursus op Wiscode bouwt op een handvol ideeën: priemgetallen als bouwstenen van de gehele getallen, het verschil tussen rationale en irrationale getallen, machten en logaritmen, en functies als machines die getallen omzetten. Ook als je dit al kent: hier leer je het waarom, met bewijzen die je in één minuut kunt navertellen.',
  level: 'basis',
  art: 'numbers',
  prereq: ['algebra'],
  lessons: [
    {
      id: 'fu-priem',
      title: 'Priemgetallen',
      summary: 'De atomen van de rekenkunde — en waarom er oneindig veel zijn.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Bouwstenen',
          body: `Een **priemgetal** is een geheel getal groter dan $1$ dat alleen deelbaar is door $1$ en zichzelf: $2, 3, 5, 7, 11, 13, \\ldots$ Alle andere getallen groter dan $1$ heten **samengesteld**: ze zijn een product van kleinere getallen.

Waarom is $1$ geen priemgetal? Omdat we dan de mooiste stelling van de rekenkunde zouden verliezen.

**Hoofdstelling van de rekenkunde.** Elk geheel getal groter dan $1$ is op precies één manier (op de volgorde na) te schrijven als product van priemgetallen:

$$360 = 2^3 \\cdot 3^2 \\cdot 5.$$

Telde $1$ mee, dan was ook $360 = 1 \\cdot 1 \\cdot 2^3 \\cdot 3^2 \\cdot 5$ een ontbinding, en was hij niet meer uniek.`,
        },
        {
          kind: 'choice',
          question: 'Welk van deze getallen is priem?',
          options: [
            { text: '$59$', correct: true, why: 'Niet deelbaar door $2, 3, 5$ of $7$, en $\\sqrt{59} < 8$.' },
            { text: '$51$', why: '$51 = 3 \\cdot 17$. Cijfersom $6$: deelbaar door $3$.' },
            { text: '$57$', why: '$57 = 3 \\cdot 19$ — het beroemde "Grothendieck-priemgetal", naar een wiskundige die zich vergiste.' },
            { text: '$91$', why: '$91 = 7 \\cdot 13$.' },
          ],
        },
        {
          kind: 'input',
          question: 'Hoeveel delers heeft $360 = 2^3 \\cdot 3^2 \\cdot 5$ (inclusief $1$ en $360$)?',
          mode: 'number',
          answer: 24,
          hint: 'Een deler is $2^a 3^b 5^c$ met $0 \\leq a \\leq 3$, $0 \\leq b \\leq 2$ en $0 \\leq c \\leq 1$.',
          explain: '$(3 + 1)(2 + 1)(1 + 1) = 24$. Een van de verklaringen waarom de cirkel in $360$ graden is verdeeld: het getal is door bijna alles deelbaar.',
        },
        {
          kind: 'learn',
          title: 'De zeef van Eratosthenes',
          body: `Hoe vind je alle priemgetallen tot $N$? Rond 240 v.Chr. bedacht Eratosthenes: schrijf alle getallen op, en streep van elk priemgetal $p$ de veelvouden $2p, 3p, \\ldots$ door. Wat overblijft is priem.

Je hoeft alleen te zeven met priemgetallen tot $\\sqrt N$: een samengesteld getal $n = ab$ heeft altijd een factor $\\leq \\sqrt n$.`,
          widget: { type: 'sieve', props: { max: 120 } },
        },
        {
          kind: 'input',
          question: 'Met welk grootste priemgetal moet je zeven om alle priemgetallen tot $120$ te vinden?',
          mode: 'number',
          answer: 7,
          explain: '$\\sqrt{120} \\approx 10{,}95$, en het grootste priemgetal daaronder is $7$. Na het zeven met $2, 3, 5$ en $7$ is alles wat overblijft priem.',
        },
        {
          kind: 'learn',
          title: 'Oneindig veel',
          body: `**Stelling (Euclides, ca. 300 v.Chr.).** Er zijn oneindig veel priemgetallen.

**Bewijs.** Stel dat er maar eindig veel zijn: $p_1, p_2, \\ldots, p_n$. Bekijk

$$N = p_1 \\cdot p_2 \\cdots p_n + 1.$$

Deling van $N$ door elk van de $p_i$ laat rest $1$. Maar $N > 1$ heeft wel een priemfactor — en die staat dus niet in de lijst. Tegenspraak. $\\blacksquare$`,
        },
        {
          kind: 'choice',
          question: 'Is $N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031$ priem?',
          options: [
            { text: 'Nee: $30031 = 59 \\cdot 509$', correct: true, why: 'Het bewijs zegt niet dat $N$ priem is, alleen dat zijn priemfactoren nieuw zijn. Hier zijn dat $59$ en $509$.' },
            { text: 'Ja, dat volgt uit het bewijs van Euclides', why: 'Een veelgemaakte misvatting. Het bewijs gebruikt alleen dat $N$ een priemfactor heeft die niet in de lijst staat.' },
          ],
        },
        {
          kind: 'code',
          title: 'Bouw de zeef',
          body: 'Schrijf `zeef(n)` die een gesorteerde lijst van alle priemgetallen $\\leq n$ teruggeeft. Begin met een lijst `is_priem` van booleans en streep voor elk priemgetal $p$ de veelvouden vanaf $p^2$ weg (kleinere veelvouden zijn al weggestreept).',
          lang: 'python',
          starter: `def zeef(n):
    if n < 2:
        return []
    is_priem = [True] * (n + 1)
    is_priem[0] = is_priem[1] = False
    return []
`,
          solution: `def zeef(n):
    if n < 2:
        return []
    is_priem = [True] * (n + 1)
    is_priem[0] = is_priem[1] = False
    p = 2
    while p * p <= n:
        if is_priem[p]:
            for k in range(p * p, n + 1, p):
                is_priem[k] = False
        p += 1
    return [k for k in range(n + 1) if is_priem[k]]
`,
          tests: [
            { name: 'tot 30', code: 'assert_equal(zeef(30), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29])' },
            { name: 'randgevallen', code: 'assert zeef(1) == [] and zeef(2) == [2]' },
            { name: '9592 priemgetallen onder de 100 000', code: 'assert_equal(len(zeef(100000)), 9592)' },
          ],
          hint: '`range(p * p, n + 1, p)` loopt over $p^2, p^2 + p, p^2 + 2p, \\ldots$',
          explain: 'De zeef kost $O(n \\log \\log n)$ stappen: bijna lineair. Volgens de priemgetalstelling zijn er ongeveer $n / \\ln n$ priemgetallen onder $n$; voor $n = 100\\,000$ geeft dat $8686$, tegen $9592$ in werkelijkheid.',
        },
      ],
    },
    {
      id: 'fu-breuken',
      title: 'Breuken en irrationale getallen',
      summary: 'Waarom $\\sqrt2$ geen breuk is — het oudste bewijs uit het ongerijmde.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Rationale getallen',
          body: `Een **rationaal** getal is een breuk $\\tfrac pq$ van gehele getallen met $q \\neq 0$. Hun decimale schrijfwijze is altijd **eindig** of **repeterend**:

$$\\frac38 = 0{,}375, \\qquad \\frac17 = 0{,}\\overline{142857}.$$

Waarom repeterend? Bij een staartdeling door $q$ zijn er maar $q$ mogelijke resten. Na hooguit $q$ stappen komt er een rest terug, en vanaf dan herhaalt alles zich.`,
        },
        {
          kind: 'input',
          question: 'Schrijf $0{,}375$ als breuk. (Typ bijvoorbeeld `3/8` als dat je antwoord is.)',
          mode: 'number',
          answer: '3/8',
          explain: '$0{,}375 = \\tfrac{375}{1000} = \\tfrac38$.',
        },
        {
          kind: 'learn',
          title: 'Een crisis bij de Pythagoreeërs',
          body: `De Pythagoreeërs geloofden dat alles in de natuur te beschrijven was met verhoudingen van gehele getallen. Toen bleek dat de diagonaal van een vierkant met zijde $1$ — lengte $\\sqrt2$ — geen breuk is.

**Stelling.** $\\sqrt 2$ is irrationaal.

**Bewijs.** Stel $\\sqrt2 = \\tfrac pq$, met de breuk volledig vereenvoudigd. Dan $p^2 = 2q^2$, dus $p^2$ is even, dus $p$ is even: $p = 2k$. Invullen: $4k^2 = 2q^2$, dus $q^2 = 2k^2$, dus ook $q$ is even. Maar dan was de breuk niet vereenvoudigd. Tegenspraak. $\\blacksquare$`,
        },
        {
          kind: 'order',
          question: 'Zet de stappen van het bewijs in de goede volgorde.',
          items: [
            'Stel $\\sqrt2 = \\tfrac pq$ met $p$ en $q$ zonder gemeenschappelijke factor',
            'Dan is $p^2 = 2q^2$, dus $p$ is even',
            'Schrijf $p = 2k$; dan is $q^2 = 2k^2$, dus $q$ is even',
            '$p$ en $q$ hebben dus factor $2$ gemeen: tegenspraak',
          ],
        },
        {
          kind: 'choice',
          question: 'Welk getal is irrationaal?',
          options: [
            { text: '$\\sqrt2 + 1$', correct: true, why: 'Was $\\sqrt2 + 1 = r$ rationaal, dan ook $\\sqrt2 = r - 1$.' },
            { text: '$\\sqrt2 \\cdot \\sqrt8$', why: '$\\sqrt{16} = 4$.' },
            { text: '$0{,}121212\\ldots$', why: 'Repeterend, dus rationaal: $\\tfrac{12}{99} = \\tfrac{4}{33}$.' },
            { text: '$\\sqrt{9}$', why: '$= 3$.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Meer gaten dan getallen',
          body: `Tussen elke twee rationale getallen ligt er nog een (bijvoorbeeld hun gemiddelde), dus de rationale getallen liggen overal **dicht**. Toch zijn ze in een precieze zin een verwaarloosbare minderheid.

Georg Cantor bewees in 1874 dat je de rationale getallen kunt nummeren — $1, 2, 3, \\ldots$ — maar de reële getallen niet. Er zijn "meer" irrationale getallen dan rationale: kies je een willekeurig punt op de getallenlijn, dan is het met kans $1$ irrationaal.`,
        },
        {
          kind: 'input',
          question: 'Wat is het gemiddelde van $\\tfrac13$ en $\\tfrac12$?',
          mode: 'number',
          answer: '5/12',
          explain: '$\\tfrac12\\left(\\tfrac4{12} + \\tfrac6{12}\\right) = \\tfrac{5}{12}$. Zo vind je tussen elke twee breuken altijd een nieuwe.',
        },
        {
          kind: 'code',
          title: 'Rekenen met breuken',
          body: 'Schrijf zonder de module `fractions`: `vereenvoudig(p, q)` die een breuk als tuple in eenvoudigste vorm teruggeeft (met positieve noemer), en `optellen(a, b)` voor twee breuken als tuples. Gebruik `math.gcd`.',
          lang: 'python',
          starter: `import math

def vereenvoudig(p, q):
    return (p, q)

def optellen(a, b):
    return (0, 1)
`,
          solution: `import math

def vereenvoudig(p, q):
    g = math.gcd(p, q)
    p, q = p // g, q // g
    if q < 0:
        p, q = -p, -q
    return (p, q)

def optellen(a, b):
    return vereenvoudig(a[0] * b[1] + b[0] * a[1], a[1] * b[1])
`,
          tests: [
            { name: '375/1000 = 3/8', code: 'assert_equal(vereenvoudig(375, 1000), (3, 8))' },
            { name: 'teken in de teller', code: 'assert_equal(vereenvoudig(4, -6), (-2, 3))' },
            { name: '1/3 + 1/6 = 1/2', code: 'assert_equal(optellen((1, 3), (1, 6)), (1, 2))' },
            { name: '1/2 + 1/3 + … + 1/10', code: 'som = (0, 1)\nfor q in range(2, 11):\n    som = optellen(som, (1, q))\nassert_equal(som, (4861, 2520))' },
          ],
          explain: 'Met exacte breuken stapelen er geen afrondingsfouten op, maar tellers en noemers kunnen enorm groeien. Python’s `fractions.Fraction` doet precies dit.',
        },
      ],
    },
    {
      id: 'fu-machten',
      title: 'Machten en logaritmen',
      summary: 'Exponentiële groei, en het gereedschap om hem te temmen.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Rekenregels voor machten',
          body: `$a^n$ is $a$ keer zichzelf, $n$ keer. Daaruit volgen de rekenregels

$$a^m \\cdot a^n = a^{m+n}, \\qquad (a^m)^n = a^{mn}, \\qquad (ab)^n = a^n b^n.$$

Wil je dat die regels blijven gelden voor $0$, negatieve en gebroken exponenten, dan ligt alles vast:

$$a^0 = 1, \\qquad a^{-n} = \\frac{1}{a^n}, \\qquad a^{1/n} = \\sqrt[n]{a}.$$

Bijvoorbeeld: $a^{1/2} \\cdot a^{1/2} = a^1$, dus $a^{1/2}$ moet $\\sqrt a$ zijn.`,
        },
        {
          kind: 'input',
          question: 'Bereken $8^{2/3}$.',
          mode: 'number',
          answer: 4,
          explain: '$8^{2/3} = \\left(8^{1/3}\\right)^2 = 2^2 = 4$.',
        },
        {
          kind: 'learn',
          title: 'Exponentiële groei',
          body: `Groeit iets elke periode met een vast **percentage**, dan groeit het exponentieel: $N(t) = N_0 \\cdot g^t$. Exponentiële groei begint onschuldig en wordt dan explosief.

Schuif aan het grondtal $a$ en vergelijk $a^x$ met de parabool $x^2$. Voor elk $a > 1$ wint de exponentiële functie uiteindelijk — ook van $x^{100}$.`,
          widget: { type: 'plot', props: { fns: ['a^x', 'x^2'], params: [{ name: 'a', min: 0.3, max: 3, value: 2, step: 0.05 }], x: [-3, 6], y: [-1, 30], legend: ['aˣ', 'x²'] } },
        },
        {
          kind: 'input',
          question: 'Je zet €1000 op een rekening met $5\\%$ rente per jaar. Hoeveel staat er na $10$ jaar (afgerond op hele euro’s)?',
          mode: 'number',
          answer: '1000*1.05^10',
          tolerance: 0.6,
          unit: '€',
          explain: '$1000 \\cdot 1{,}05^{10} \\approx 1628{,}89$. Niet $1500$: je krijgt ook rente over de rente.',
        },
        {
          kind: 'learn',
          title: 'De logaritme',
          body: `De **logaritme** beantwoordt de omgekeerde vraag: tot welke macht moet je $a$ verheffen om $x$ te krijgen?

$$\\log_a x = y \\iff a^y = x.$$

Dus $\\log_{10} 1000 = 3$ en $\\log_2 1024 = 10$. De rekenregels volgen uit die voor machten:

$$\\log(xy) = \\log x + \\log y, \\qquad \\log(x^n) = n \\log x.$$

Logaritmen maken van vermenigvuldigen optellen. Eeuwenlang rekenden zeelieden, astronomen en ingenieurs daarom met logaritmetafels en rekenlinialen. Vandaag zie je ze in elke schaal die vele ordes van grootte bestrijkt: decibel, pH, de schaal van Richter, sterrenmagnitudes.`,
        },
        {
          kind: 'input',
          question: 'Hoeveel cijfers heeft $2^{100}$? Gebruik $\\log_{10} 2 \\approx 0{,}30103$.',
          mode: 'number',
          answer: 31,
          hint: 'Een getal $x$ met $10^{k} \\leq x < 10^{k+1}$ heeft $k + 1$ cijfers.',
          explain: '$\\log_{10} 2^{100} = 100 \\cdot 0{,}30103 = 30{,}103$, dus $10^{30} < 2^{100} < 10^{31}$: $31$ cijfers. (Het is $1\\,267\\,650\\,600\\,228\\,229\\,401\\,496\\,703\\,205\\,376$.)',
        },
        {
          kind: 'choice',
          question: 'Een kapitaal groeit met $6\\%$ per jaar. Na ongeveer hoeveel jaar is het verdubbeld?',
          options: [
            { text: 'Ongeveer $12$ jaar', correct: true, why: 'Exact: $\\log 2 / \\log 1{,}06 \\approx 11{,}9$. De vuistregel van $72$: $72 / 6 = 12$.' },
            { text: 'Ongeveer $17$ jaar', why: 'Dat zou gelden zonder rente-op-rente: $100 / 6$.' },
            { text: 'Ongeveer $6$ jaar', why: 'Dan zou je ruim $12\\%$ per jaar nodig hebben.' },
          ],
        },
        {
          kind: 'code',
          title: 'Verdubbelen en tellen',
          body: 'Schrijf `verdubbeltijd(r)`: het (niet noodzakelijk gehele) aantal perioden waarin iets met groeifactor $1 + r$ verdubbelt. En schrijf `aantal_cijfers(n)` die **exact** het aantal cijfers van een positief geheel getal teruggeeft.',
          lang: 'python',
          starter: `import math

def verdubbeltijd(r):
    return 72 / (100 * r)

def aantal_cijfers(n):
    return math.floor(math.log10(n)) + 1
`,
          solution: `import math

def verdubbeltijd(r):
    return math.log(2) / math.log(1 + r)

def aantal_cijfers(n):
    return len(str(n))
`,
          tests: [
            { name: '6% per jaar', code: 'assert abs(verdubbeltijd(0.06) - 11.8957) < 1e-3' },
            { name: '100% per periode verdubbelt in 1', code: 'assert abs(verdubbeltijd(1.0) - 1) < 1e-12' },
            { name: '2^100 heeft 31 cijfers', code: 'assert_equal(aantal_cijfers(2**100), 31)' },
            { name: 'twintig negens', code: 'assert_equal(aantal_cijfers(10**20 - 1), 20)' },
          ],
          hint: 'De starter van `aantal_cijfers` is wiskundig correct, maar gaat mis bij $10^{20} - 1$: als kommagetal is dat niet van $10^{20}$ te onderscheiden. Gehele getallen zijn in Python exact — gebruik dat.',
          explain: 'Een les die terugkomt in de cursus over hoe computers rekenen: een formule die wiskundig klopt kan numeriek falen. `math.log10(10**20 - 1)` geeft precies `20.0`.',
        },
      ],
    },
    {
      id: 'fu-functies',
      title: 'Functies',
      summary: 'Machines die getallen omzetten: verschuiven, rekken, samenstellen en omkeren.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Een machine met een invoer en een uitvoer',
          body: `Een **functie** $f$ koppelt aan elke invoer $x$ precies één uitvoer $f(x)$. De **grafiek** is de verzameling punten $(x, f(x))$.

Met drie knoppen kun je een grafiek vervormen. Neem $f(x) = x^2$ en bekijk

$$g(x) = a\\,(x - b)^2 + c.$$

- $a$ rekt verticaal uit (en spiegelt als $a < 0$);
- $b$ schuift naar **rechts** — let op het minteken;
- $c$ schuift omhoog.`,
          widget: { type: 'plot', props: { fns: ['a*(x-b)^2+c'], params: [{ name: 'a', min: -3, max: 3, value: 1, step: 0.1 }, { name: 'b', min: -4, max: 4, value: 0, step: 0.1 }, { name: 'c', min: -3, max: 3, value: 0, step: 0.1 }], x: [-6, 6], y: [-4, 6] } },
        },
        {
          kind: 'choice',
          question: 'Hoe verschuif je de grafiek van $f$ drie eenheden naar **rechts**?',
          options: [
            { text: '$f(x - 3)$', correct: true, why: 'De nieuwe functie bereikt bij $x = 3$ wat $f$ bij $0$ bereikte: alles gebeurt drie eenheden later.' },
            { text: '$f(x + 3)$', why: 'Die schuift naar **links**: alles gebeurt drie eenheden eerder.' },
            { text: '$f(x) + 3$', why: 'Die schuift **omhoog**.' },
          ],
        },
        {
          kind: 'input',
          question: 'Bij welke $x$ ligt de top van de parabool $2(x - 3)^2 + 1$?',
          mode: 'number',
          answer: 3,
          explain: 'De top van $x^2$ ligt in $(0, 0)$; die schuift naar $(3, 1)$.',
        },
        {
          kind: 'learn',
          title: 'Samenstellen en omkeren',
          body: `Functies kun je achter elkaar schakelen. De **samenstelling** $f \\circ g$ voert eerst $g$ uit en dan $f$:

$$(f \\circ g)(x) = f(g(x)).$$

De **inverse** $f^{-1}$ draait $f$ terug: $f^{-1}(f(x)) = x$. Je vindt hem door $y = f(x)$ op te lossen naar $x$. Grafisch is de inverse het spiegelbeeld van de grafiek in de lijn $y = x$ — en de logaritme is zo de inverse van de exponentiële functie.`,
        },
        {
          kind: 'input',
          question: 'Neem $f(x) = 2x + 1$ en $g(x) = x^2$. Wat is $f(g(3))$?',
          mode: 'number',
          answer: 19,
          explain: '$g(3) = 9$ en $f(9) = 19$. Andersom: $g(f(3)) = g(7) = 49$. Volgorde doet ertoe.',
        },
        {
          kind: 'input',
          question: 'Wat is de inverse van $f(x) = 2x + 1$? Typ een uitdrukking in $x$.',
          mode: 'expr',
          vars: ['x'],
          answer: '(x - 1)/2',
          placeholder: 'f⁻¹(x) = …',
          explain: '$y = 2x + 1$ geeft $x = \\tfrac{y - 1}{2}$. Hernoem de variabele: $f^{-1}(x) = \\tfrac{x - 1}{2}$. Controle: $f^{-1}(f(x)) = \\tfrac{2x + 1 - 1}{2} = x$.',
        },
        {
          kind: 'learn',
          title: 'Nulpunten',
          body: `Waar snijdt een grafiek de $x$-as? Voor een tweedegraadsfunctie $ax^2 + bx + c$ geeft de **abc-formule** het antwoord:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}.$$

De **discriminant** $D = b^2 - 4ac$ vertelt hoeveel nulpunten er zijn: twee als $D > 0$, één als $D = 0$, geen (reële) als $D < 0$. Dat laatste geval leidt tot de complexe getallen.`,
        },
        {
          kind: 'input',
          question: 'Wat is het grootste nulpunt van $x^2 - 5x + 6$?',
          mode: 'number',
          answer: 3,
          explain: '$x^2 - 5x + 6 = (x - 2)(x - 3)$, dus de nulpunten zijn $2$ en $3$.',
        },
        {
          kind: 'code',
          title: 'Functies als waarden',
          body: 'In Python zijn functies gewone waarden: je kunt ze doorgeven en teruggeven. Schrijf `samenstellen(f, g)` die de functie $f \\circ g$ teruggeeft, en `herhaal(f, n)` die de functie teruggeeft die $f$ precies $n$ keer toepast.',
          lang: 'python',
          starter: `def samenstellen(f, g):
    return f

def herhaal(f, n):
    return f
`,
          solution: `def samenstellen(f, g):
    return lambda x: f(g(x))

def herhaal(f, n):
    def h(x):
        for _ in range(n):
            x = f(x)
        return x
    return h
`,
          tests: [
            { name: 'f(g(3)) = 19', code: 'assert_equal(samenstellen(lambda x: 2 * x + 1, lambda x: x * x)(3), 19)' },
            { name: 'volgorde doet ertoe', code: 'assert_equal(samenstellen(lambda x: x * x, lambda x: 2 * x + 1)(3), 49)' },
            { name: 'tien keer verdubbelen', code: 'assert_equal(herhaal(lambda x: 2 * x, 10)(1), 1024)' },
            { name: 'nul keer is de identiteit', code: 'assert_equal(herhaal(lambda x: x + 1, 0)(5), 5)' },
            { name: 'naar √2 met Newton', code: 'stap = lambda x: (x + 2 / x) / 2\nassert abs(herhaal(stap, 6)(1.0) - 2 ** 0.5) < 1e-12' },
          ],
          hint: 'Een `lambda` maakt ter plekke een functie: `lambda x: f(g(x))`.',
          explain: 'Functies die functies maken heten **hogere-ordefuncties**. Ze zijn de kern van functioneel programmeren, en het laatste voorbeeld — Newtons methode voor $\\sqrt2$ — verdubbelt bij elke stap het aantal correcte cijfers.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Logica en bewijzen', summary: 'Implicaties, kwantoren, en bewijs uit het ongerijmde en met inductie.' },
    { title: 'Verzamelingen en afbeeldingen', summary: 'Injectief, surjectief, en Cantors oneindigheden.' },
    { title: 'Goniometrie', summary: 'Sinus, cosinus en de eenheidscirkel.' },
  ],
};
