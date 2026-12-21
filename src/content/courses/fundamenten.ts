import type { Course, Lesson } from '../../types';

// Fundamenten: één idee per stap, eerst een klein voorbeeld, dan de regel.

const priem: Lesson = {
  id: 'fu-priem',
  title: 'Priemgetallen',
  summary: 'De atomen van de rekenkunde, en waarom er oneindig veel zijn.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Getallen opsplitsen',
      body: `Veel getallen kun je schrijven als product van kleinere getallen: $12 = 3 \\cdot 4$, en $4$ zelf is weer $2 \\cdot 2$.

Maar $7$ lukt niet: de enige manier is $1 \\cdot 7$. Zo'n getal heet een **priemgetal**: een geheel getal groter dan $1$ dat alleen deelbaar is door $1$ en zichzelf. De eerste zijn

$$2, 3, 5, 7, 11, 13, 17, 19, \\ldots$$

Getallen groter dan $1$ die geen priemgetal zijn, heten **samengesteld**.`,
    },
    {
      kind: 'choice',
      question: 'Welke van deze getallen zijn priemgetallen? Kies alle goede.',
      multi: true,
      options: [
        { text: '$2$', correct: true, why: 'Alleen deelbaar door $1$ en $2$. Het is het enige even priemgetal.' },
        { text: '$9$', why: '$9 = 3 \\cdot 3$.' },
        { text: '$11$', correct: true, why: 'Geen enkel getal van $2$ tot en met $10$ deelt $11$.' },
        { text: '$15$', why: '$15 = 3 \\cdot 5$.' },
        { text: '$17$', correct: true, why: 'Niet deelbaar door $2$, $3$ of iets anders tussen $1$ en $17$.' },
      ],
      explain: 'Elk even getal groter dan $2$ is deelbaar door $2$, en dus samengesteld.',
    },
    {
      kind: 'learn',
      title: 'Ontbinden in priemfactoren',
      body: `Blijf splitsen tot er alleen priemgetallen over zijn:

$$\\begin{aligned} 360 &= 2 \\cdot 180 = 2 \\cdot 2 \\cdot 90 \\\\ &= 2 \\cdot 2 \\cdot 2 \\cdot 45 = 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5 \\end{aligned}$$

Korter: $360 = 2^3 \\cdot 3^2 \\cdot 5$. Dat heet de **priemontbinding** van $360$.`,
    },
    {
      kind: 'input',
      question: 'Er geldt $84 = 2^2 \\cdot 3 \\cdot p$, met $p$ een priemgetal. Wat is $p$?',
      mode: 'number',
      answer: 7,
      explain: '$84 = 4 \\cdot 21 = 4 \\cdot 3 \\cdot 7$.',
    },
    {
      kind: 'learn',
      title: 'Op precies één manier',
      body: `Hoe je ook begint met splitsen, je komt altijd bij dezelfde priemfactoren uit. Dat is de **hoofdstelling van de rekenkunde**: elk geheel getal groter dan $1$ is op precies één manier (op de volgorde na) een product van priemgetallen.

Daarom telt $1$ niet als priemgetal. Anders was ook $360 = 1 \\cdot 1 \\cdot 2^3 \\cdot 3^2 \\cdot 5$ een ontbinding, en was hij niet meer uniek.`,
    },
    {
      kind: 'learn',
      title: 'Is het priem?',
      body: `Is $59$ een priemgetal? Je hoeft alleen te proberen of $59$ deelbaar is door getallen tot en met $\\sqrt{59} \\approx 7{,}7$.

Waarom? Als $59 = a \\cdot b$, dan kunnen $a$ en $b$ niet allebei groter dan $\\sqrt{59}$ zijn: dan zou hun product groter dan $59$ zijn. Probeer $2$, $3$, $5$ en $7$: geen van alle deelt $59$. Dus $59$ is priem.`,
    },
    {
      kind: 'choice',
      question: 'Welk van deze getallen is priem?',
      options: [
        { text: '$53$', correct: true, why: 'Niet deelbaar door $2$, $3$, $5$ of $7$, en $\\sqrt{53} < 8$.' },
        { text: '$51$', why: '$51 = 3 \\cdot 17$. De cijfersom is $6$: deelbaar door $3$.' },
        { text: '$57$', why: '$57 = 3 \\cdot 19$. Grappig genoeg heet het het "priemgetal van Grothendieck", naar een groot wiskundige die zich hier vergiste.' },
        { text: '$91$', why: '$91 = 7 \\cdot 13$.' },
      ],
      explain: 'Tip: een getal is deelbaar door $3$ als de som van zijn cijfers deelbaar is door $3$.',
    },
    {
      kind: 'learn',
      title: 'Delers tellen',
      body: `Uit de priemontbinding kun je alle delers aflezen. Neem $12 = 2^2 \\cdot 3$. Elke deler is $2^a \\cdot 3^b$, met $a \\in \\{0, 1, 2\\}$ en $b \\in \\{0, 1\\}$:

$$1,\\; 2,\\; 4,\\; 3,\\; 6,\\; 12.$$

Dat zijn $3 \\cdot 2 = 6$ delers: drie keuzes voor $a$, keer twee keuzes voor $b$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel delers heeft $360 = 2^3 \\cdot 3^2 \\cdot 5$, inclusief $1$ en $360$?',
      mode: 'number',
      answer: 24,
      hint: 'Een deler is $2^a 3^b 5^c$. Hoeveel keuzes heb je voor $a$, voor $b$ en voor $c$?',
      explain: '$(3 + 1)(2 + 1)(1 + 1) = 24$. Een van de verklaringen waarom de cirkel in $360$ graden is verdeeld: het getal is door bijna alles deelbaar.',
    },
    {
      kind: 'learn',
      title: 'De zeef van Eratosthenes',
      body: `Hoe vind je alle priemgetallen tot $120$? Eratosthenes (derde eeuw v.Chr.) bedacht een slimme manier:

1. Schrijf alle getallen op.
2. Neem het kleinste getal dat nog niet is doorgestreept. Het is priem.
3. Streep al zijn veelvouden door, en ga terug naar stap 2.

Je hoeft alleen te zeven met priemgetallen tot $\\sqrt{120}$. Daarna is alles wat overblijft priem.`,
      widget: { type: 'sieve', props: { max: 120 } },
    },
    {
      kind: 'input',
      question: 'Met welk grootste priemgetal moet je zeven om alle priemgetallen tot $120$ te vinden?',
      mode: 'number',
      answer: 7,
      explain: '$\\sqrt{120} \\approx 10{,}95$, en het grootste priemgetal daaronder is $7$. Na het zeven met $2$, $3$, $5$ en $7$ is alles wat overblijft priem.',
    },
    {
      kind: 'learn',
      title: 'Houden de priemgetallen op?',
      body: `Hoe verder je telt, hoe zeldzamer de priemgetallen worden. Houden ze ergens op? Kijk eens naar

$$2 \\cdot 3 \\cdot 5 + 1 = 31.$$

Deel $31$ door $2$, $3$ of $5$: er blijft steeds rest $1$ over. Want $30$ is deelbaar door elk van die drie, en daarna komt er nog $1$ bij.`,
    },
    {
      kind: 'input',
      question: 'Welke rest krijg je als je $2 \\cdot 3 \\cdot 5 \\cdot 7 + 1 = 211$ deelt door $7$?',
      mode: 'number',
      answer: 1,
      explain: '$210$ is een veelvoud van $7$, dus $211$ geeft rest $1$. Hetzelfde geldt voor deling door $2$, $3$ en $5$.',
    },
    {
      kind: 'learn',
      title: 'Oneindig veel',
      body: `**Stelling (Euclides, ca. 300 v.Chr.).** Er zijn oneindig veel priemgetallen.

**Bewijs.** Stel dat er maar eindig veel zijn: $p_1, p_2, \\ldots, p_n$. Bekijk

$$N = p_1 \\cdot p_2 \\cdots p_n + 1.$$

Delen door elk van de $p_i$ geeft rest $1$. Maar $N$ heeft wel een priemfactor, en die staat dus niet in de lijst. Dat is een tegenspraak. $\\blacksquare$`,
    },
    {
      kind: 'choice',
      question: 'Is $N = 2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30031$ een priemgetal?',
      options: [
        { text: 'Nee: $30031 = 59 \\cdot 509$', correct: true, why: 'Het bewijs zegt niet dat $N$ priem is. Het zegt alleen dat zijn priemfactoren nieuw zijn: hier $59$ en $509$.' },
        { text: 'Ja, dat volgt uit het bewijs van Euclides', why: 'Een veelgemaakte misvatting. Het bewijs gebruikt alleen dat $N$ een priemfactor heeft die niet in de lijst staat.' },
      ],
      explain: 'Bij $2 \\cdot 3 \\cdot 5 + 1 = 31$ was $N$ toevallig wel priem. Dat hoeft niet.',
    },
    {
      kind: 'code',
      title: 'Bouw de zeef',
      body: 'Schrijf `zeef(n)` die een gesorteerde lijst van alle priemgetallen $\\leq n$ teruggeeft. Houd een lijst `is_priem` bij met `True` of `False` per getal. Streep voor elk priemgetal $p$ de veelvouden vanaf $p^2$ weg: kleinere veelvouden zijn al weggestreept.',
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
      explain: 'De zeef is bijna lineair snel: $O(n \\log \\log n)$ stappen. Volgens de priemgetalstelling zijn er ongeveer $n / \\ln n$ priemgetallen onder $n$. Voor $n = 100\\,000$ geeft dat $8686$, tegen $9592$ in werkelijkheid.',
    },
  ],
};

const breuken: Lesson = {
  id: 'fu-breuken',
  title: 'Breuken en irrationale getallen',
  summary: 'Waarom $\\sqrt2$ geen breuk is: het oudste bewijs uit het ongerijmde.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Breuken als kommagetal',
      body: `Een **rationaal** getal is een breuk $\\tfrac pq$ van gehele getallen, met $q \\neq 0$. Als kommagetal stopt zo'n breuk, of hij herhaalt zich eindeloos:

$$\\frac38 = 0{,}375 \\qquad \\frac13 = 0{,}333\\ldots$$

Het streepje in $0{,}\\overline{3}$ betekent: deze cijfers herhalen zich. Zo'n getal heet **repeterend**.`,
    },
    {
      kind: 'input',
      question: 'Schrijf $0{,}375$ als breuk. Typ bijvoorbeeld `3/8` als dat je antwoord is.',
      mode: 'number',
      answer: '3/8',
      explain: '$0{,}375 = \\tfrac{375}{1000}$. Deel teller en noemer door $125$: $\\tfrac38$.',
    },
    {
      kind: 'learn',
      title: 'Waarom het zich herhaalt',
      body: `Reken $\\tfrac17$ uit met een staartdeling. De resten zijn achtereenvolgens

$$1,\\; 3,\\; 2,\\; 6,\\; 4,\\; 5,\\; 1,\\; \\ldots$$

Bij delen door $7$ kan de rest alleen $0$ tot en met $6$ zijn. Dus na hooguit zeven stappen komt er een rest terug, en vanaf dan herhaalt alles zich: $\\tfrac17 = 0{,}\\overline{142857}$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel cijfers telt het herhalende blok van $\\tfrac17 = 0{,}\\overline{142857}$?',
      mode: 'number',
      answer: 6,
      explain: 'Zes cijfers: $142857$. De rest $0$ komt nooit voor, anders zou de deling stoppen. Er zijn dus hooguit $6$ verschillende resten.',
    },
    {
      kind: 'learn',
      title: 'Van repeterend terug naar breuk',
      body: `Het werkt ook andersom. Neem $x = 0{,}121212\\ldots$ Het blok is $2$ cijfers lang, dus vermenigvuldig met $100$:

$$\\begin{aligned} 100x &= 12{,}1212\\ldots \\\\ x &= \\phantom{1}0{,}1212\\ldots \\end{aligned}$$

Trek ze af: $99x = 12$, dus $x = \\tfrac{12}{99} = \\tfrac{4}{33}$. Elk repeterend getal is dus een breuk.`,
    },
    {
      kind: 'input',
      question: 'Schrijf $0{,}777\\ldots$ als breuk.',
      mode: 'number',
      answer: '7/9',
      hint: 'Het blok is één cijfer lang: vermenigvuldig met $10$.',
      explain: '$10x - x = 7{,}777\\ldots - 0{,}777\\ldots = 7$, dus $9x = 7$ en $x = \\tfrac79$.',
    },
    {
      kind: 'learn',
      title: 'Een crisis bij de Pythagoreeërs',
      body: `De Pythagoreeërs geloofden dat alles in de natuur te beschrijven was met verhoudingen van gehele getallen. Maar neem een vierkant met zijde $1$. De diagonaal is $\\sqrt2$. Is dat een breuk?

Je kunt dichtbij komen: $\\left(\\tfrac75\\right)^2 = 1{,}96$ en $\\left(\\tfrac{17}{12}\\right)^2 \\approx 2{,}007$. Maar precies $2$ lukt nooit. Dat gaan we bewijzen.`,
    },
    {
      kind: 'learn',
      title: 'Even en oneven',
      body: `Eerst een hulpfeit. Het kwadraat van een **oneven** getal is oneven:

$$(2k + 1)^2 = 4k^2 + 4k + 1.$$

Dat is een even getal plus $1$. Andersom: is $p^2$ even, dan moet $p$ zelf even zijn. Anders was $p^2$ oneven geweest.`,
    },
    {
      kind: 'choice',
      question: 'Je weet dat $p^2 = 2 \\cdot 50 = 100$. Wat kun je zonder rekenen zeggen over $p$?',
      options: [
        { text: '$p$ is even', correct: true, why: '$p^2$ is even, en het kwadraat van een oneven getal is oneven. Dus $p$ is even (hier $10$).' },
        { text: '$p$ is oneven', why: 'Dan zou $p^2$ oneven zijn. Maar $100$ is even.' },
        { text: 'Dat kun je niet weten', why: 'Het hulpfeit zegt het precies: is $p^2$ even, dan is $p$ even.' },
      ],
      explain: 'Dit feit is de motor van het bewijs in de volgende stap.',
    },
    {
      kind: 'learn',
      title: 'Het bewijs',
      body: `**Stelling.** $\\sqrt 2$ is geen breuk.

**Bewijs.** Stel dat $\\sqrt2 = \\tfrac pq$, met de breuk zo ver mogelijk vereenvoudigd. Kwadrateer: $p^2 = 2q^2$. Dus $p^2$ is even, en daarmee $p$ ook: $p = 2k$.

Vul dat in: $4k^2 = 2q^2$, dus $q^2 = 2k^2$. Nu is ook $q$ even. Maar dan kon de breuk nog door $2$ worden vereenvoudigd. Dat is een tegenspraak. $\\blacksquare$

Een getal dat geen breuk is, heet **irrationaal**.`,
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
      explain: 'Zo werkt een bewijs uit het ongerijmde: neem het tegendeel aan, en laat zien dat er onzin uit volgt.',
    },
    {
      kind: 'choice',
      question: 'Welk getal is irrationaal?',
      options: [
        { text: '$\\sqrt2 + 1$', correct: true, why: 'Was $\\sqrt2 + 1 = r$ een breuk, dan ook $\\sqrt2 = r - 1$.' },
        { text: '$\\sqrt2 \\cdot \\sqrt8$', why: '$\\sqrt2 \\cdot \\sqrt8 = \\sqrt{16} = 4$.' },
        { text: '$0{,}121212\\ldots$', why: 'Repeterend, dus een breuk: $\\tfrac{4}{33}$.' },
        { text: '$\\sqrt{9}$', why: '$\\sqrt9 = 3$.' },
      ],
      explain: 'Een breuk plus een breuk is een breuk. Dus een breuk plus een irrationaal getal is altijd irrationaal.',
    },
    {
      kind: 'learn',
      title: 'Altijd een breuk ertussen',
      body: `Tussen elke twee breuken ligt er nog een: bijvoorbeeld hun gemiddelde. En daartussen weer een. De breuken liggen dus overal op de getallenlijn, zo dicht als je maar wilt.`,
    },
    {
      kind: 'input',
      question: 'Wat is het gemiddelde van $\\tfrac13$ en $\\tfrac12$?',
      mode: 'number',
      answer: '5/12',
      explain: '$\\tfrac12\\left(\\tfrac4{12} + \\tfrac6{12}\\right) = \\tfrac{5}{12}$. Zo vind je tussen elke twee breuken altijd een nieuwe.',
    },
    {
      kind: 'learn',
      title: 'Toch een minderheid',
      body: `Toch zijn de breuken in een precieze zin een kleine minderheid. Georg Cantor bewees in $1874$ dat je de reële getallen niet kunt nummeren als $1, 2, 3, \\ldots$ De breuken kun je wel nummeren.

Er zijn dus "meer" irrationale getallen dan breuken. Kies je een willekeurig punt op de getallenlijn, dan is het met kans $1$ irrationaal.`,
    },
    {
      kind: 'code',
      title: 'Rekenen met breuken',
      body: 'Schrijf zonder de module `fractions` twee functies. `vereenvoudig(p, q)` geeft een breuk als tuple in eenvoudigste vorm terug, met een positieve noemer. `optellen(a, b)` telt twee breuken (tuples) op. Gebruik `math.gcd`, de grootste gemeenschappelijke deler.',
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
      hint: '$\\tfrac ab + \\tfrac cd = \\tfrac{ad + cb}{bd}$. Vereenvoudig daarna.',
      explain: 'Met exacte breuken stapelen er geen afrondingsfouten op, maar tellers en noemers kunnen enorm groeien. Python’s `fractions.Fraction` doet precies dit.',
    },
  ],
};

const machten: Lesson = {
  id: 'fu-machten',
  title: 'Machten en logaritmen',
  summary: 'Exponentiële groei, en het gereedschap om hem te temmen.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Herhaald vermenigvuldigen',
      body: `Een **macht** is herhaald vermenigvuldigen:

$$2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32.$$

Het getal onderaan heet het **grondtal**, het getal bovenaan de **exponent**: hoeveel factoren er zijn.`,
    },
    {
      kind: 'input',
      question: 'Bereken $3^4$.',
      mode: 'number',
      answer: 81,
      explain: '$3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$.',
    },
    {
      kind: 'learn',
      title: 'Factoren tellen',
      body: `Wat is $2^3 \\cdot 2^2$? Schrijf het uit:

$$(2 \\cdot 2 \\cdot 2) \\cdot (2 \\cdot 2) = 2^5.$$

Je telt gewoon de factoren op. In het algemeen: $a^m \\cdot a^n = a^{m+n}$. En $(a^m)^n$ is $n$ keer een blok van $m$ factoren: $a^{mn}$.`,
    },
    {
      kind: 'input',
      question: 'Er geldt $2^3 \\cdot 2^4 = 2^k$. Wat is $k$?',
      mode: 'number',
      answer: 7,
      explain: 'Drie factoren plus vier factoren is zeven factoren: $2^7 = 128$.',
    },
    {
      kind: 'learn',
      title: 'Nul en negatieve exponenten',
      body: `Wat zou $2^0$ moeten zijn? Kijk naar het patroon: bij elke stap omlaag deel je door $2$.

$$\\begin{gathered} 2^3 = 8,\\quad 2^2 = 4,\\quad 2^1 = 2, \\\\ 2^0 = 1,\\quad 2^{-1} = \\tfrac12,\\quad 2^{-2} = \\tfrac14 \\end{gathered}$$

Ga je zo door, dan krijg je $a^0 = 1$ en $a^{-n} = \\dfrac{1}{a^n}$. Met die afspraak blijft de regel $a^m \\cdot a^n = a^{m+n}$ altijd gelden.`,
    },
    {
      kind: 'input',
      question: 'Bereken $2^{-3}$. Een breuk als `1/2` mag.',
      mode: 'number',
      answer: '1/8',
      explain: '$2^{-3} = \\dfrac{1}{2^3} = \\dfrac18$.',
    },
    {
      kind: 'learn',
      title: 'Gebroken exponenten',
      body: `Wat is $9^{1/2}$? Als de rekenregel blijft gelden, dan is

$$9^{1/2} \\cdot 9^{1/2} = 9^1 = 9.$$

Dus $9^{1/2}$ is het getal dat met zichzelf $9$ geeft: $\\sqrt9 = 3$. Zo is $a^{1/n}$ de $n$-de machtswortel van $a$. Bijvoorbeeld $8^{1/3} = 2$, want $2^3 = 8$.`,
    },
    {
      kind: 'input',
      question: 'Bereken $8^{2/3}$.',
      mode: 'number',
      answer: 4,
      hint: 'Schrijf $8^{2/3} = \\left(8^{1/3}\\right)^2$.',
      explain: '$8^{2/3} = \\left(8^{1/3}\\right)^2 = 2^2 = 4$.',
    },
    {
      kind: 'learn',
      title: 'Rente op rente',
      body: `Je zet $€1000$ op een rekening met $5\\%$ rente per jaar. Na een jaar heb je $1000 \\cdot 1{,}05 = 1050$. Het jaar daarna krijg je ook rente over die $50$ euro rente: $1050 \\cdot 1{,}05 = 1102{,}50$.

Na $t$ jaar heb je $1000 \\cdot 1{,}05^t$. Groeit iets elke periode met een vast **percentage**, dan groeit het **exponentieel**: $N(t) = N_0 \\cdot g^t$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel staat er na $10$ jaar op de rekening? Rond af op hele euro’s.',
      mode: 'number',
      answer: '1000*1.05^10',
      tolerance: 0.6,
      unit: '€',
      explain: '$1000 \\cdot 1{,}05^{10} \\approx 1628{,}89$. Niet $1500$: je krijgt ook rente over de rente.',
    },
    {
      kind: 'learn',
      title: 'Exponentieel wint altijd',
      body: `Exponentiële groei begint onschuldig en wordt dan explosief. Schuif aan het grondtal $a$ en vergelijk $a^x$ met de parabool $x^2$. Voor elk $a > 1$ wint de exponentiële functie uiteindelijk, zelfs van $x^{100}$.`,
      widget: { type: 'plot', props: { fns: ['a^x', 'x^2'], params: [{ name: 'a', min: 0.3, max: 3, value: 2, step: 0.05 }], x: [-3, 6], y: [-1, 30], legend: ['aˣ', 'x²'] } },
    },
    {
      kind: 'choice',
      question: 'Een bedrag groeit met $6\\%$ per jaar. Na ongeveer hoeveel jaar is het verdubbeld?',
      options: [
        { text: 'Ongeveer $12$ jaar', correct: true, why: 'Precies is het $11{,}9$ jaar. Een handige vuistregel: deel $72$ door het percentage, $72 / 6 = 12$.' },
        { text: 'Ongeveer $17$ jaar', why: 'Dat zou gelden zonder rente op rente: $100 / 6$.' },
        { text: 'Ongeveer $6$ jaar', why: 'Dan zou je ruim $12\\%$ per jaar nodig hebben.' },
      ],
      explain: 'De vuistregel van $72$ werkt goed voor percentages tussen ongeveer $2$ en $15$.',
    },
    {
      kind: 'learn',
      title: 'De logaritme',
      body: `De **logaritme** beantwoordt de omgekeerde vraag: tot welke macht moet je $a$ verheffen om $x$ te krijgen?

$$\\log_a x = y \\quad\\text{betekent}\\quad a^y = x.$$

Zo is $\\log_2 8 = 3$, want $2^3 = 8$. En $\\log_{10} 1000 = 3$, want $10^3 = 1000$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\log_2 1024$?',
      mode: 'number',
      answer: 10,
      explain: '$2^{10} = 1024$. Daarom heet $1024$ bytes een kilobyte (eigenlijk een kibibyte).',
    },
    {
      kind: 'learn',
      title: 'Van keer naar plus',
      body: `Omdat $a^m \\cdot a^n = a^{m+n}$, maakt de logaritme van vermenigvuldigen optellen:

$$\\begin{gathered} \\log(xy) = \\log x + \\log y \\\\ \\log(x^n) = n \\log x \\end{gathered}$$

John Napier publiceerde de eerste logaritmetafels in $1614$. Eeuwenlang rekenden zeelieden, astronomen en ingenieurs zo: opzoeken, optellen, terugzoeken. Vandaag zie je logaritmen in elke schaal die vele ordes van grootte beslaat: decibel, pH, de schaal van Richter.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel cijfers heeft $2^{100}$? Gebruik $\\log_{10} 2 \\approx 0{,}30103$.',
      mode: 'number',
      answer: 31,
      hint: 'Een getal $x$ met $10^{k} \\leq x < 10^{k+1}$ heeft $k + 1$ cijfers.',
      explain: '$\\log_{10} 2^{100} = 100 \\cdot 0{,}30103 = 30{,}103$. Dus $10^{30} < 2^{100} < 10^{31}$: $31$ cijfers. (Het is $1\\,267\\,650\\,600\\,228\\,229\\,401\\,496\\,703\\,205\\,376$.)',
    },
    {
      kind: 'code',
      title: 'Verdubbelen en tellen',
      body: 'Schrijf `verdubbeltijd(r)`: het aantal perioden (niet per se geheel) waarin iets met groeifactor $1 + r$ verdubbelt. Schrijf ook `aantal_cijfers(n)` die **exact** het aantal cijfers van een positief geheel getal teruggeeft.',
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
      hint: 'Verdubbelen: los $(1 + r)^t = 2$ op met logaritmen. De starter van `aantal_cijfers` klopt wiskundig, maar gaat mis bij $10^{20} - 1$: als kommagetal is dat niet van $10^{20}$ te onderscheiden. Gehele getallen zijn in Python exact: gebruik dat.',
      explain: 'Een formule die wiskundig klopt, kan op een computer toch falen: `math.log10(10**20 - 1)` geeft precies `20.0`. Daarover gaat de cursus over hoe computers rekenen.',
    },
  ],
};

const functies: Lesson = {
  id: 'fu-functies',
  title: 'Functies',
  summary: 'Machines die getallen omzetten: verschuiven, rekken, samenstellen en omkeren.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een machine',
      body: `Een **functie** is een machine: je stopt er een getal in, en er komt een getal uit. Neem de machine "verdubbel en tel $1$ op":

$$f(x) = 2x + 1.$$

Stop je er $3$ in, dan komt er $f(3) = 7$ uit. Belangrijk: bij elke invoer hoort **precies één** uitvoer.`,
    },
    {
      kind: 'input',
      question: 'Neem $f(x) = x^2 - 1$. Wat is $f(4)$?',
      mode: 'number',
      answer: 15,
      explain: '$4^2 - 1 = 16 - 1 = 15$.',
    },
    {
      kind: 'choice',
      question: 'Een machine geeft bij invoer $4$ soms $2$ en soms $-2$. Is dat een functie?',
      options: [
        { text: 'Nee, bij een functie hoort bij elke invoer precies één uitvoer', correct: true, why: 'Bij invoer $4$ zijn er hier twee mogelijke uitvoeren.' },
        { text: 'Ja, want beide uitvoeren zijn juiste wortels van $4$', why: 'Dat ze allebei kloppen, maakt het nog geen functie. Daarom is $\\sqrt4$ afgesproken als alleen $2$.' },
      ],
      explain: 'Een functie mag wel verschillende invoeren op dezelfde uitvoer sturen: $(-2)^2 = 2^2 = 4$.',
    },
    {
      kind: 'learn',
      title: 'De grafiek',
      body: `Teken voor elke invoer $x$ het punt $(x, f(x))$. Samen vormen die punten de **grafiek**. Voor $f(x) = x^2$:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|---|
| $f(x)$ | $4$ | $1$ | $0$ | $1$ | $4$ |

Die punten liggen op een **parabool** met de top in $(0, 0)$.`,
      widget: { type: 'plot', props: { fns: ['x^2'], x: [-4, 4], y: [-1, 8] } },
    },
    {
      kind: 'learn',
      title: 'Omhoog en omlaag',
      body: `Tel je bij elke uitvoer $3$ op, dan schuift de hele grafiek $3$ omhoog. De grafiek van $x^2 + 3$ is dus de parabool met de top in $(0, 3)$.

Zo schuift $f(x) + c$ de grafiek $c$ omhoog (en bij negatieve $c$ omlaag).`,
    },
    {
      kind: 'input',
      question: 'Op welke hoogte ligt de top van de grafiek van $x^2 - 2$?',
      mode: 'number',
      answer: -2,
      explain: 'De top van $x^2$ ligt op hoogte $0$. Alles schuift $2$ omlaag: de top ligt in $(0, -2)$.',
    },
    {
      kind: 'learn',
      title: 'Naar links en rechts',
      body: `Bekijk $(x - 3)^2$. Waar ligt de top? Het kwadraat is het kleinst als wat erin staat nul is: bij $x = 3$. De parabool is dus $3$ naar **rechts** geschoven.

Let op het minteken: $f(x - 3)$ doet bij $x = 3$ wat $f$ bij $0$ deed. Alles gebeurt drie eenheden later.`,
    },
    {
      kind: 'choice',
      question: 'Hoe verschuif je de grafiek van $f$ twee eenheden naar **links**?',
      options: [
        { text: '$f(x + 2)$', correct: true, why: 'Bij $x = -2$ doet de nieuwe functie wat $f$ bij $0$ deed: alles gebeurt twee eenheden eerder.' },
        { text: '$f(x - 2)$', why: 'Die schuift naar **rechts**.' },
        { text: '$f(x) - 2$', why: 'Die schuift **omlaag**.' },
      ],
      explain: 'Iets bij $x$ optellen schuift naar links, iets aftrekken naar rechts. Het voelt omgekeerd, maar de top laat zien waarom.',
    },
    {
      kind: 'learn',
      title: 'Uitrekken',
      body: `Vermenigvuldig je de uitvoer met $a$, dan rek je de grafiek verticaal uit. Bij $a < 0$ klapt hij bovendien om. Probeer alle drie de knoppen in

$$g(x) = a\\,(x - b)^2 + c.$$`,
      widget: { type: 'plot', props: { fns: ['a*(x-b)^2+c'], params: [{ name: 'a', min: -3, max: 3, value: 1, step: 0.1 }, { name: 'b', min: -4, max: 4, value: 0, step: 0.1 }, { name: 'c', min: -3, max: 3, value: 0, step: 0.1 }], x: [-6, 6], y: [-4, 6] } },
    },
    {
      kind: 'input',
      question: 'Bij welke $x$ ligt de top van de parabool $2(x - 3)^2 + 1$?',
      mode: 'number',
      answer: 3,
      explain: 'De top van $x^2$ ligt in $(0, 0)$. Die schuift $3$ naar rechts en $1$ omhoog, naar $(3, 1)$. De $2$ maakt de parabool alleen smaller.',
    },
    {
      kind: 'learn',
      title: 'Machines achter elkaar',
      body: `Je kunt twee machines achter elkaar zetten. De **samenstelling** $f \\circ g$ voert eerst $g$ uit, en dan $f$:

$$(f \\circ g)(x) = f(g(x)).$$

Lees van binnen naar buiten: eerst wat het dichtst bij $x$ staat.`,
    },
    {
      kind: 'input',
      question: 'Neem $f(x) = 2x + 1$ en $g(x) = x^2$. Wat is $f(g(3))$?',
      mode: 'number',
      answer: 19,
      explain: '$g(3) = 9$ en $f(9) = 19$. Andersom: $g(f(3)) = g(7) = 49$. De volgorde doet ertoe.',
    },
    {
      kind: 'learn',
      title: 'De machine terugdraaien',
      body: `De **inverse** $f^{-1}$ draait een functie terug. De machine $f(x) = 2x + 1$ verdubbelt en telt dan $1$ op. Terugdraaien gaat in omgekeerde volgorde: eerst $1$ eraf, dan halveren.

Dus $f(3) = 7$, en $f^{-1}(7) = 3$.`,
    },
    {
      kind: 'input',
      question: 'Nog steeds $f(x) = 2x + 1$. Wat is $f^{-1}(11)$?',
      mode: 'number',
      answer: 5,
      explain: '$11 - 1 = 10$, en de helft is $5$. Controle: $f(5) = 11$.',
    },
    {
      kind: 'input',
      question: 'Schrijf de inverse van $f(x) = 2x + 1$ als formule in $x$.',
      mode: 'expr',
      vars: ['x'],
      answer: '(x - 1)/2',
      placeholder: 'f⁻¹(x) = …',
      explain: 'Eerst $1$ eraf, dan halveren: $f^{-1}(x) = \\tfrac{x - 1}{2}$. Controle: $f^{-1}(f(x)) = \\tfrac{2x + 1 - 1}{2} = x$.',
    },
    {
      kind: 'learn',
      title: 'Spiegelen',
      body: `Wisselt de inverse invoer en uitvoer om, dan wisselen ook de coördinaten van elk punt: $(3, 7)$ wordt $(7, 3)$. De grafiek van $f^{-1}$ is dus het **spiegelbeeld** van die van $f$ in de lijn $y = x$.

Hieronder zie je $2^x$ en zijn inverse $\\log_2 x$, gespiegeld in de stippellijn $y = x$.`,
      widget: { type: 'plot', props: { fns: ['2^x', 'log2(x)', 'x'], x: [-4, 6], y: [-4, 6], legend: ['2ˣ', 'log₂ x', 'y = x'] } },
    },
    {
      kind: 'learn',
      title: 'Nulpunten',
      body: `Waar snijdt een grafiek de $x$-as? Daar is $f(x) = 0$: dat heet een **nulpunt**.

Neem $x^2 - 5x + 6$. Dat is hetzelfde als $(x - 2)(x - 3)$; reken maar na. Een product is alleen nul als een van de factoren nul is. Dus $x = 2$ of $x = 3$.`,
    },
    {
      kind: 'input',
      question: 'Wat is het grootste nulpunt van $(x + 1)(x - 4)$?',
      mode: 'number',
      answer: 4,
      explain: '$x + 1 = 0$ geeft $x = -1$, en $x - 4 = 0$ geeft $x = 4$. Het grootste is $4$.',
    },
    {
      kind: 'learn',
      title: 'De abc-formule',
      body: `Lukt ontbinden niet, dan geeft de **abc-formule** de nulpunten van $ax^2 + bx + c$:

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}.$$

Het stuk onder de wortel heet de **discriminant**: $D = b^2 - 4ac$. Is $D > 0$, dan zijn er twee nulpunten. Bij $D = 0$ één. Bij $D < 0$ geen: je kunt geen wortel trekken uit een negatief getal. Dat laatste geval leidt later tot de complexe getallen.`,
    },
    {
      kind: 'input',
      question: 'Wat is de discriminant van $x^2 + 2x + 5$?',
      mode: 'number',
      answer: -16,
      explain: '$D = 2^2 - 4 \\cdot 1 \\cdot 5 = 4 - 20 = -16$. Negatief, dus de parabool raakt de $x$-as nergens: hij zweeft erboven.',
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
      hint: 'Een `lambda` maakt ter plekke een functie: `lambda x: f(g(x))`. Voor `herhaal` kun je binnen de functie een nieuwe functie `h` definiëren met een `for`-lus, en `h` teruggeven.',
      explain: 'Functies die functies maken heten **hogere-ordefuncties**. Het laatste voorbeeld is de methode van Newton voor $\\sqrt2$: elke stap verdubbelt ongeveer het aantal goede cijfers.',
    },
  ],
};

const verzamelingen: Lesson = {
  id: 'fu-verzamelingen',
  title: 'Verzamelingen en afbeeldingen',
  summary: 'Injectief, surjectief en bijectief: wanneer twee verzamelingen even groot zijn.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een verzameling',
      body: `Een **verzameling** is een groep dingen, de **elementen**. Je schrijft ze tussen accolades: $\\{1, 2, 3\\}$. De volgorde doet er niet toe, en elk element telt maar één keer: $\\{3, 1, 2\\}$ en $\\{1, 2, 2, 3\\}$ zijn dezelfde verzameling als $\\{1, 2, 3\\}$.

$2 \\in A$ betekent: $2$ is een element van $A$. Het aantal elementen van $A$ schrijf je als $|A|$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel elementen heeft $\\{3, 1, 3, 2, 1\\}$?',
      mode: 'number',
      answer: 3,
      explain: 'De elementen zijn $1$, $2$ en $3$. Dubbele tellen niet mee.',
    },
    {
      kind: 'learn',
      title: 'Doorsnede en vereniging',
      body: `Neem $A = \\{1, 2, 3, 4\\}$ en $B = \\{3, 4, 5\\}$.

- De **doorsnede** $A \\cap B$ bevat wat in allebei zit: $\\{3, 4\\}$.
- De **vereniging** $A \\cup B$ bevat wat in minstens één van de twee zit: $\\{1, 2, 3, 4, 5\\}$.

Bij het tellen van de vereniging tel je $3$ en $4$ maar één keer:

$$|A \\cup B| = |A| + |B| - |A \\cap B|.$$`,
    },
    {
      kind: 'input',
      question: 'In een klas doen $18$ leerlingen aan voetbal, $12$ aan hockey en $5$ aan allebei. Hoeveel leerlingen doen aan minstens één van de twee?',
      mode: 'number',
      answer: 25,
      explain: '$18 + 12 - 5 = 25$. De $5$ die allebei doen, zou je anders dubbel tellen.',
    },
    {
      kind: 'learn',
      title: 'Afbeeldingen',
      body: `Een **afbeelding** of **functie** $f: A \\to B$ geeft elk element van $A$ precies één element van $B$. Teken het als pijlen: uit elk element van $A$ vertrekt precies één pijl.

In $B$ mag van alles gebeuren: een element kan meer pijlen krijgen, of geen enkele.`,
      widget: { type: 'afbeelding', props: { preset0: 'injectief' } },
    },
    {
      kind: 'learn',
      title: 'Injectief',
      body: `Een afbeelding is **injectief** als verschillende elementen van $A$ ook bij verschillende elementen van $B$ uitkomen: geen enkel element van $B$ krijgt twee pijlen.

Kies in de figuur "voorbeeld 4".`,
      widget: { type: 'afbeelding', props: { preset0: 'geen' } },
    },
    {
      kind: 'choice',
      question: 'Waarom is voorbeeld 4 niet injectief?',
      options: [
        { text: 'Element $a$ krijgt twee pijlen: van $1$ en van $2$', correct: true, why: '$1$ en $2$ zijn verschillend, maar komen bij hetzelfde element uit.' },
        { text: 'Element $c$ krijgt geen pijl', why: 'Dat zegt iets over surjectief, niet over injectief.' },
        { text: 'Er zijn evenveel elementen in $A$ als in $B$', why: 'Dat staat los van injectief. Het gaat erom of twee pijlen op hetzelfde element uitkomen.' },
      ],
      explain: 'Verleg in de figuur de pijl van $2$ naar $c$: dan is de afbeelding wel injectief.',
    },
    {
      kind: 'learn',
      title: 'Surjectief',
      body: `Een afbeelding is **surjectief** als elk element van $B$ minstens één pijl krijgt: niets in $B$ wordt overgeslagen.

Voorbeeld 2 is surjectief: $a$, $b$ en $c$ worden alle drie geraakt, $b$ zelfs twee keer.`,
      widget: { type: 'afbeelding', props: { preset0: 'surjectief' } },
    },
    {
      kind: 'choice',
      question: '$A$ heeft $3$ elementen en $B$ heeft $4$. Kan een afbeelding $f: A \\to B$ surjectief zijn?',
      options: [
        { text: 'Nee', correct: true, why: 'Er zijn maar $3$ pijlen. Die kunnen hoogstens $3$ van de $4$ elementen van $B$ raken.' },
        { text: 'Ja', why: 'Probeer het: met $3$ pijlen blijft er altijd een element van $B$ over.' },
      ],
      explain: 'Surjectief kan alleen als $|A| \\geq |B|$.',
    },
    {
      kind: 'choice',
      question: '$A$ heeft $5$ elementen en $B$ heeft $3$. Kan $f: A \\to B$ injectief zijn?',
      options: [
        { text: 'Nee', correct: true, why: '$5$ pijlen naar $3$ elementen: minstens één element krijgt er twee. Het duivenhokprincipe.' },
        { text: 'Ja', why: 'Met $5$ pijlen en maar $3$ doelen moeten er twee op hetzelfde uitkomen.' },
      ],
      explain: 'Injectief kan alleen als $|A| \\leq |B|$.',
    },
    {
      kind: 'learn',
      title: 'Bijectief',
      body: `Een afbeelding die injectief **en** surjectief is, heet **bijectief**. Dan krijgt elk element van $B$ precies één pijl: de elementen vormen keurige paren. Zie voorbeeld 3.

Een bijectie tussen $A$ en $B$ bestaat precies als $A$ en $B$ evenveel elementen hebben. Bij oneindige verzamelingen is dat zelfs de definitie van "even groot": zo kun je oneindigheden vergelijken.`,
      widget: { type: 'afbeelding', props: { preset0: 'bijectief' } },
    },
    {
      kind: 'choice',
      question: 'Bekijk $f(n) = 2n$ van de gehele getallen naar de gehele getallen. Wat geldt?',
      options: [
        { text: 'Injectief, niet surjectief', correct: true, why: 'Verschillende $n$ geven verschillende $2n$. Maar oneven getallen zoals $3$ worden nooit geraakt.' },
        { text: 'Bijectief', why: 'Welke $n$ geeft $2n = 3$? Geen enkel geheel getal.' },
        { text: 'Surjectief, niet injectief', why: 'Uit $2n = 2m$ volgt $n = m$: dus wel injectief. En $3$ wordt niet geraakt.' },
      ],
      explain: 'Alleen de even getallen worden geraakt.',
    },
    {
      kind: 'choice',
      question: 'En $f(x) = x^2$ van de reële getallen naar de reële getallen?',
      options: [
        { text: 'Injectief noch surjectief', correct: true, why: '$f(-2) = f(2) = 4$, dus niet injectief. Negatieve getallen worden nooit geraakt, dus niet surjectief.' },
        { text: 'Injectief, niet surjectief', why: '$-2$ en $2$ komen allebei bij $4$ uit.' },
        { text: 'Bijectief', why: '$x^2 = -1$ heeft geen reële oplossing, en $-2$ en $2$ geven hetzelfde.' },
      ],
      explain: 'Beperk je tot $x \\geq 0$ en uitkomsten $\\geq 0$, dan wordt $x^2$ wel bijectief. De omgekeerde functie is dan $\\sqrt{x}$.',
    },
    {
      kind: 'learn',
      title: 'Terugrekenen',
      body: `Een functie heeft een **inverse** $f^{-1}$ als je alle pijlen kunt omdraaien en weer een functie krijgt. Dat lukt precies als $f$ bijectief is:

- niet injectief: een element van $B$ krijgt twee pijlen terug, dus weet je niet waarheen;
- niet surjectief: een element van $B$ heeft geen pijl terug.`,
    },
    {
      kind: 'code',
      title: 'Wat voor afbeelding?',
      body: 'Een afbeelding op een eindige verzameling kun je als dictionary schrijven: `{1: \'a\', 2: \'c\'}`. Schrijf `soort(f, B)`. Geef `\'bijectief\'`, `\'injectief\'`, `\'surjectief\'` of `\'geen van beide\'` terug.',
      lang: 'python',
      starter: `def soort(f, B):
    beelden = list(f.values())
    injectief = len(set(beelden)) == len(beelden)
    if injectief:
        return 'bijectief'   # kijkt nog niet of alles in B geraakt wordt
    return 'geen van beide'

print(soort({1: 'a', 2: 'c', 3: 'd'}, ['a', 'b', 'c', 'd']))
`,
      solution: `def soort(f, B):
    beelden = list(f.values())
    injectief = len(set(beelden)) == len(beelden)
    surjectief = set(beelden) == set(B)
    if injectief and surjectief:
        return 'bijectief'
    if injectief:
        return 'injectief'
    if surjectief:
        return 'surjectief'
    return 'geen van beide'

print(soort({1: 'a', 2: 'c', 3: 'd'}, ['a', 'b', 'c', 'd']))
`,
      tests: [
        { name: 'voorbeeld 1', code: "assert_equal(soort({1: 'a', 2: 'c', 3: 'd'}, ['a', 'b', 'c', 'd']), 'injectief')" },
        { name: 'voorbeeld 2', code: "assert_equal(soort({1: 'a', 2: 'b', 3: 'b', 4: 'c'}, ['a', 'b', 'c']), 'surjectief')" },
        { name: 'voorbeeld 3', code: "assert_equal(soort({1: 'b', 2: 'a', 3: 'd', 4: 'c'}, ['a', 'b', 'c', 'd']), 'bijectief')" },
        { name: 'voorbeeld 4', code: "assert_equal(soort({1: 'a', 2: 'a', 3: 'b'}, ['a', 'b', 'c']), 'geen van beide')" },
      ],
      hint: 'Surjectief: de verzameling van alle beelden is gelijk aan `set(B)`.',
      explain: '`set` gooit dubbele weg. Zijn er na `set` evenveel beelden als ervoor, dan kwam niets dubbel voor: injectief.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **verzameling** telt elk element één keer. $|A \\cup B| = |A| + |B| - |A \\cap B|$.
- Een **afbeelding** $f: A \\to B$: uit elk element van $A$ precies één pijl.
- **Injectief**: geen twee pijlen op hetzelfde element. **Surjectief**: alles in $B$ wordt geraakt.
- **Bijectief**: allebei. Dan zijn $A$ en $B$ even groot, en bestaat de inverse $f^{-1}$.`,
    },
  ],
};

export const fundamenten: Course = {
  id: 'fundamenten',
  track: 'wiskunde',
  title: 'Fundamenten',
  tagline: 'Priemgetallen, breuken, machten en functies: het gereedschap voor al het andere.',
  description: 'Elke cursus op Wiscode bouwt op een handvol ideeën: priemgetallen als bouwstenen van de gehele getallen, het verschil tussen rationale en irrationale getallen, machten en logaritmen, en functies als machines die getallen omzetten. Ook als je dit al kent: hier leer je het waarom, met bewijzen die je in één minuut kunt navertellen.',
  level: 'basis',
  art: 'numbers',
  prereq: ['algebra'],
  lessons: [priem, breuken, machten, functies, verzamelingen],
};
