import type { Course, Lesson } from '../../types';

// Getaltheorie: één idee per stap, eerst een klein voorbeeld, dan de regel.

const ggd: Lesson = {
  id: 'gt-ggd',
  title: 'De grootste gemene deler',
  summary: 'Het oudste algoritme dat nog dagelijks draait.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Gemene delers',
      body: `Welke getallen delen zowel $12$ als $18$?

- delers van $12$: $1, 2, 3, 4, 6, 12$;
- delers van $18$: $1, 2, 3, 6, 9, 18$.

De **gemene** delers zijn $1, 2, 3$ en $6$. De grootste daarvan is $6$. Dat heet de **grootste gemene deler**: $\\text{ggd}(12, 18) = 6$. In het Engels heet hij $\\gcd$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\text{ggd}(84, 36)$?',
      mode: 'number',
      answer: 12,
      hint: 'De delers van $36$ zijn $1, 2, 3, 4, 6, 9, 12, 18, 36$. Welke daarvan delen ook $84$?',
      explain: '$84 = 7 \\cdot 12$ en $36 = 3 \\cdot 12$. Een grotere gemene deler is er niet.',
    },
    {
      kind: 'learn',
      title: 'Via de priemontbinding',
      body: `Ken je de priemontbinding, dan neem je van elk priemgetal de **laagste** macht die in beide voorkomt:

$$\\begin{aligned} 12 &= 2^2 \\cdot 3 \\\\ 18 &= 2 \\cdot 3^2 \\end{aligned}$$

Dat geeft $\\text{ggd} = 2 \\cdot 3 = 6$.`,
    },
    {
      kind: 'input',
      question: 'Er geldt $48 = 2^4 \\cdot 3$ en $180 = 2^2 \\cdot 3^2 \\cdot 5$. Wat is $\\text{ggd}(48, 180)$?',
      mode: 'number',
      answer: 12,
      explain: 'De laagste macht van $2$ is $2^2$, van $3$ is het $3^1$, en $5$ zit niet in $48$. Dus $2^2 \\cdot 3 = 12$.',
    },
    {
      kind: 'learn',
      title: 'Het idee van Euclides',
      body: `Voor getallen van honderden cijfers, zoals in de cryptografie, zijn delerlijstjes en priemontbindingen hopeloos. Rond $300$ v.Chr. beschreef Euclides iets veel beters. Het idee: een gemene deler van $a$ en $b$ deelt ook hun **verschil** $a - b$. Dus

$$\\begin{aligned} \\text{ggd}(21, 9) &= \\text{ggd}(12, 9) \\\\ &= \\text{ggd}(3, 9) = 3. \\end{aligned}$$

Steeds het kleinste getal van het grootste aftrekken maakt de getallen snel kleiner.`,
    },
    {
      kind: 'choice',
      question: 'Waarom geldt $\\text{ggd}(a, b) = \\text{ggd}(a - b, b)$?',
      options: [
        { text: 'Een deler van $a$ en $b$ deelt ook $a - b$, en een deler van $a - b$ en $b$ deelt ook $a = (a - b) + b$', correct: true, why: 'Beide paren hebben dus precies dezelfde gemene delers, en daarmee dezelfde grootste.' },
        { text: 'Omdat $a - b$ kleiner is dan $a$', why: 'Dat verklaart waarom het sneller wordt, niet waarom het klopt.' },
        { text: 'Omdat aftrekken de ggd halveert', why: 'De ggd verandert juist helemaal niet.' },
      ],
      explain: 'Voorbeeld: $6$ deelt $12$ en $18$, en dus ook $18 - 12 = 6$.',
    },
    {
      kind: 'learn',
      title: 'Aftrekken tot het niet meer kan',
      body: `Trek je $b$ zo vaak mogelijk van $a$ af, dan houd je de **rest** over: $a \\bmod b$. Dat geeft het algoritme van Euclides:

$$\\text{ggd}(a, b) = \\text{ggd}(b,\\; a \\bmod b).$$

Herhaal tot de rest $0$ is. Het laatste getal dat niet nul is, is de ggd. Meetkundig: hak van een rechthoek steeds zo veel mogelijk vierkanten af. De zijde van het laatste vierkant is de ggd.`,
      widget: { type: 'euclid', props: { a0: 21, b0: 9 } },
    },
    {
      kind: 'input',
      question: 'Wat is $252 \\bmod 105$, de rest als je $252$ deelt door $105$?',
      mode: 'number',
      answer: 42,
      explain: '$252 = 2 \\cdot 105 + 42$. Dus $\\text{ggd}(252, 105) = \\text{ggd}(105, 42)$.',
    },
    {
      kind: 'order',
      question: 'Zet de stappen van Euclides voor $\\text{ggd}(252, 105)$ in de goede volgorde.',
      items: [
        '$252 = 2 \\cdot 105 + 42$',
        '$105 = 2 \\cdot 42 + 21$',
        '$42 = 2 \\cdot 21 + 0$',
        'De ggd is $21$',
      ],
      explain: 'Elke regel deelt het vorige getal door de vorige rest. Na drie delingen ben je klaar, terwijl $252$ al $18$ delers heeft.',
    },
    {
      kind: 'learn',
      title: 'Terugrekenen',
      body: `Lees je de stappen van onder naar boven, dan schrijf je de ggd als combinatie van de twee getallen:

$$\\begin{aligned} 21 &= 105 - 2 \\cdot 42 \\\\ &= 105 - 2 \\cdot (252 - 2 \\cdot 105) \\\\ &= 5 \\cdot 105 - 2 \\cdot 252 \\end{aligned}$$

**Stelling (Bézout).** Voor alle gehele $a$ en $b$ zijn er gehele $s$ en $t$ met $sa + tb = \\text{ggd}(a, b)$.

Het lijkt een curiositeit, maar zo ga je straks *delen* in modulair rekenen, en daarmee een RSA-sleutel maken.`,
    },
    {
      kind: 'input',
      question: 'Vind $t$ zodat $1 = 17 \\cdot (-2) + 5 \\cdot t$.',
      mode: 'number',
      answer: 7,
      explain: '$-34 + 5t = 1$ geeft $5t = 35$, dus $t = 7$.',
    },
    {
      kind: 'choice',
      question: 'Voor welk paar getallen onder de $100$ heeft Euclides de **meeste** stappen nodig?',
      options: [
        { text: '$(89, 55)$, twee opeenvolgende Fibonaccigetallen', correct: true, why: 'Elk quotiënt is $1$, dus de getallen krimpen zo langzaam mogelijk: $89, 55, 34, 21, 13, 8, 5, 3, 2, 1$.' },
        { text: '$(97, 2)$', why: 'Na één stap is de rest $1$ en ben je bijna klaar.' },
        { text: '$(99, 98)$', why: '$99 = 1 \\cdot 98 + 1$: twee stappen.' },
      ],
      explain: 'Stelling van Lamé ($1844$): het aantal stappen is hooguit ongeveer vijf keer het aantal cijfers van het kleinste getal. Euclides is dus razendsnel, ook voor getallen van honderden cijfers.',
    },
    {
      kind: 'learn',
      title: 'Het kleinste gemene veelvoud',
      body: `Het **kleinste gemene veelvoud** $\\text{kgv}(a, b)$ is het kleinste getal dat zowel door $a$ als door $b$ deelbaar is. De veelvouden van $4$ zijn $4, 8, 12, \\ldots$ en die van $6$ zijn $6, 12, \\ldots$, dus $\\text{kgv}(4, 6) = 12$.

Er geldt een handig verband: $\\text{ggd}(a, b) \\cdot \\text{kgv}(a, b) = a \\cdot b$. Controle: $2 \\cdot 12 = 4 \\cdot 6$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\text{kgv}(6, 10)$?',
      mode: 'number',
      answer: 30,
      explain: '$\\text{ggd}(6, 10) = 2$, dus $\\text{kgv} = \\frac{6 \\cdot 10}{2} = 30$.',
    },
    {
      kind: 'code',
      title: 'Euclides in code',
      body: 'Schrijf `ggd(a, b)` met het algoritme van Euclides (zonder `math.gcd`), en `kgv(a, b)` met het verband hierboven.',
      lang: 'python',
      starter: `def ggd(a, b):
    # herhaal: (a, b) wordt (b, a % b), tot b nul is
    return 1

def kgv(a, b):
    return a * b
`,
      solution: `def ggd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def kgv(a, b):
    return a * b // ggd(a, b)
`,
      tests: [
        { name: 'ggd(252, 105) = 21', code: 'assert_equal(ggd(252, 105), 21)' },
        { name: 'ggd(17, 5) = 1', code: 'assert_equal(ggd(17, 5), 1)' },
        { name: 'ggd(0, 7) = 7', code: 'assert_equal(ggd(0, 7), 7)' },
        { name: 'kgv(4, 6) = 12', code: 'assert_equal(kgv(4, 6), 12)' },
        { name: 'grote getallen', code: 'assert_equal(ggd(2**200 * 3**5, 2**150 * 3**9 * 7), 2**150 * 3**5)' },
      ],
      hint: 'Met `a, b = b, a % b` wissel je in één regel.',
      explain: 'Gebruik `//` voor het kgv: dat is gehele deling. Zo blijft het antwoord een `int`, ook voor getallen met honderden cijfers.',
    },
  ],
};

const modulair: Lesson = {
  id: 'gt-modulair',
  title: 'Rekenen met de klok',
  summary: 'Modulair rekenen: optellen, vermenigvuldigen en delen in een eindige wereld.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Klokrekenen',
      body: `Het is $9$ uur. Over $5$ uur is het $2$ uur. Op een klok is dus $9 + 5 = 2$.

Dat heet **modulair rekenen**, hier met modulus $12$. Je kijkt alleen naar de **rest** na deling door $12$: $14 = 12 + 2$ geeft rest $2$. In formules: $14 \\bmod 12 = 2$.`,
    },
    {
      kind: 'input',
      question: 'Het is $9$ uur. Hoe laat is het over $100$ uur, op een $12$-uursklok?',
      mode: 'number',
      answer: 1,
      unit: 'uur',
      explain: '$9 + 100 = 109 = 9 \\cdot 12 + 1$. De rest is $1$, dus het is $1$ uur.',
    },
    {
      kind: 'learn',
      title: 'Congruent',
      body: `We schrijven $a \\equiv b \\pmod n$ als $a$ en $b$ dezelfde rest geven bij deling door $n$. Spreek uit: "$a$ is congruent met $b$ modulo $n$". Hetzelfde: $n$ deelt het verschil $a - b$.

$$\\begin{gathered} 14 \\equiv 2 \\pmod{12} \\\\ 100 \\equiv 1 \\pmod{9} \\\\ -1 \\equiv 6 \\pmod 7 \\end{gathered}$$`,
    },
    {
      kind: 'choice',
      question: 'Welke bewering klopt?',
      options: [
        { text: '$25 \\equiv 4 \\pmod 7$', correct: true, why: '$25 - 4 = 21 = 3 \\cdot 7$.' },
        { text: '$14 \\equiv 4 \\pmod{12}$', why: '$14$ geeft rest $2$, en $4$ geeft rest $4$.' },
        { text: '$-1 \\equiv 1 \\pmod 7$', why: '$-1 - 1 = -2$, en dat is geen veelvoud van $7$. Wel geldt $-1 \\equiv 6$.' },
      ],
      explain: 'Kijk naar het verschil: is het een veelvoud van de modulus, dan zijn de getallen congruent.',
    },
    {
      kind: 'learn',
      title: 'Stappen rond de klok',
      body: `Begin bij $0$ en zet telkens $a$ stappen. Kom je overal langs? Probeer hieronder verschillende stapgroottes.

Je ontdekt: je bezoekt **alle** $n$ posities precies als $\\text{ggd}(a, n) = 1$. Anders bezoek je er maar $n / \\text{ggd}(a, n)$.`,
      widget: { type: 'modclock', props: { n0: 12, a0: 5, op0: 'add' } },
    },
    {
      kind: 'input',
      question: 'Met stappen van $4$ op een klok met $12$ posities: hoeveel verschillende posities bezoek je?',
      mode: 'number',
      answer: 3,
      explain: '$0, 4, 8, 0, \\ldots$ Dat zijn $12 / \\text{ggd}(4, 12) = 12 / 4 = 3$ posities.',
    },
    {
      kind: 'learn',
      title: 'Onderweg al reduceren',
      body: `Je mag op elk moment de rest nemen, ook halverwege een berekening. Wat is $(38 \\cdot 27) \\bmod 5$? Neem eerst de resten: $38 \\equiv 3$ en $27 \\equiv 2$. Dan

$$38 \\cdot 27 \\equiv 3 \\cdot 2 = 6 \\equiv 1 \\pmod 5.$$

Dat werkt voor optellen, aftrekken en vermenigvuldigen. Zo blijven de getallen klein, hoe groot de berekening ook is.`,
    },
    {
      kind: 'input',
      question: 'Wat is $(17 \\cdot 23) \\bmod 5$?',
      mode: 'number',
      answer: 1,
      explain: '$17 \\equiv 2$ en $23 \\equiv 3$, dus $2 \\cdot 3 = 6 \\equiv 1$. Controle: $17 \\cdot 23 = 391$, en dat eindigt op een $1$.',
    },
    {
      kind: 'learn',
      title: 'De negenproef',
      body: `Omdat $10 \\equiv 1 \\pmod 9$, is ook $100 \\equiv 1$, $1000 \\equiv 1$, enzovoort. Elk getal is modulo $9$ dus gelijk aan zijn **cijfersom**:

$$\\begin{aligned} 527 &= 5 \\cdot 100 + 2 \\cdot 10 + 7 \\\\ &\\equiv 5 + 2 + 7 = 14 \\equiv 5 \\pmod 9 \\end{aligned}$$

Zo controleerden boekhouders eeuwenlang hun vermenigvuldigingen.`,
    },
    {
      kind: 'input',
      question: 'Wat is de rest van $1\\,234\\,567 \\times 89$ bij deling door $9$?',
      mode: 'number',
      answer: 8,
      hint: 'Reduceer eerst elk getal apart met de cijfersom.',
      explain: 'De cijfersom van $1234567$ is $28 \\equiv 1$, die van $89$ is $17 \\equiv 8$. Dus het product is $\\equiv 1 \\cdot 8 = 8$. (Het product is $109\\,876\\,463$, cijfersom $44 \\equiv 8$.)',
    },
    {
      kind: 'learn',
      title: 'Delen door vermenigvuldigen',
      body: `Delen bestaat niet direct, maar je kunt vermenigvuldigen met een **inverse**: een getal $a^{-1}$ met $a \\cdot a^{-1} \\equiv 1$.

Modulo $7$ geldt $3 \\cdot 5 = 15 \\equiv 1$. Dus $3^{-1} \\equiv 5$: "delen door $3$" is modulo $7$ hetzelfde als "keer $5$".`,
    },
    {
      kind: 'input',
      question: 'Wat is de inverse van $4$ modulo $11$?',
      mode: 'number',
      answer: 3,
      hint: 'Zoek een getal $k$ tussen $1$ en $10$ met $4k \\equiv 1 \\pmod{11}$.',
      explain: '$4 \\cdot 3 = 12 = 11 + 1 \\equiv 1 \\pmod{11}$.',
    },
    {
      kind: 'learn',
      title: 'Niet altijd',
      body: `Modulo $12$ heeft $4$ geen inverse: $4k$ is altijd $0$, $4$ of $8$, nooit $1$.

**Stelling.** $a$ heeft een inverse modulo $n$ precies als $\\text{ggd}(a, n) = 1$. En Bézout geeft hem: uit $sa + tn = 1$ volgt $sa \\equiv 1 \\pmod n$.

Hieronder zie je vermenigvuldigen met $a$ als pijlen $k \\mapsto ak$. Is $\\text{ggd}(a, n) = 1$, dan komt in elk getal precies één pijl aan.`,
      widget: { type: 'modclock', props: { n0: 10, a0: 3, op0: 'mul' } },
    },
    {
      kind: 'choice',
      question: 'Welke getallen hebben **geen** inverse modulo $12$? Kies alle goede.',
      multi: true,
      options: [
        { text: '$8$', correct: true, why: '$\\text{ggd}(8, 12) = 4$.' },
        { text: '$9$', correct: true, why: '$\\text{ggd}(9, 12) = 3$.' },
        { text: '$7$', why: '$7 \\cdot 7 = 49 = 4 \\cdot 12 + 1$: $7$ is zijn eigen inverse.' },
        { text: '$11$', why: '$11 \\equiv -1$, en $(-1)(-1) = 1$.' },
      ],
      explain: 'Modulo een **priemgetal** $p$ heeft elk getal van $1$ tot en met $p - 1$ een inverse. Daarom rekent cryptografie graag modulo priemgetallen.',
    },
    {
      kind: 'code',
      title: 'Het Luhn-algoritme',
      body: `Het laatste cijfer van een bankpasnummer is een **controlecijfer**, berekend met het Luhn-algoritme ($1954$). Het vangt elke typefout in één cijfer:

1. Neem de cijfers van rechts naar links.
2. Verdubbel elk tweede cijfer (het 2e, 4e, … van rechts). Wordt dat meer dan $9$, trek er dan $9$ af.
3. Tel alles op. Het nummer is geldig als de som $\\equiv 0 \\pmod{10}$.

Schrijf \`luhn_geldig(nummer)\` voor een string die ook spaties mag bevatten.`,
      lang: 'python',
      starter: `def luhn_geldig(nummer):
    cijfers = [int(c) for c in nummer if c.isdigit()]
    return False
`,
      solution: `def luhn_geldig(nummer):
    cijfers = [int(c) for c in nummer if c.isdigit()]
    totaal = 0
    for i, c in enumerate(reversed(cijfers)):
        if i % 2 == 1:
            c *= 2
            if c > 9:
                c -= 9
        totaal += c
    return totaal % 10 == 0
`,
      tests: [
        { name: '79927398713 is geldig', code: 'assert_equal(luhn_geldig("79927398713"), True)' },
        { name: 'één cijfer anders is ongeldig', code: 'assert_equal(luhn_geldig("79927398714"), False)' },
        { name: 'spaties worden genegeerd', code: 'assert_equal(luhn_geldig("4539 1488 0343 6467"), True)' },
        { name: 'twee cijfers verwisseld wordt meestal gevangen', code: 'assert_equal(luhn_geldig("79927398731"), False)' },
      ],
      hint: '`reversed(cijfers)` geeft de cijfers van rechts naar links; `enumerate` geeft de positie erbij.',
      explain: 'Luhn vangt alle fouten in één cijfer en bijna alle verwisselingen van buurcijfers (behalve $09 \\leftrightarrow 90$). Het is geen beveiliging, alleen bescherming tegen typefouten.',
    },
  ],
};

const fermat: Lesson = {
  id: 'gt-fermat',
  title: 'Machten en de stelling van Fermat',
  summary: 'Waarom machten modulo een priemgetal altijd terugkeren naar 1, en hoe je ze snel uitrekent.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Machten draaien rond',
      body: `Bereken $3^0, 3^1, 3^2, \\ldots$ modulo $7$. Je hoeft elke keer alleen de vorige rest met $3$ te vermenigvuldigen:

$$1,\\; 3,\\; 2,\\; 6,\\; 4,\\; 5,\\; 1,\\; 3,\\; \\ldots$$

Na zes stappen ben je terug bij $1$, en dan herhaalt alles zich. Speel met andere grondtallen en moduli.`,
      widget: { type: 'modclock', props: { n0: 7, a0: 3, op0: 'pow' } },
    },
    {
      kind: 'input',
      question: 'Reken $2^1, 2^2, 2^3, \\ldots$ modulo $7$ uit. Bij welke exponent kom je voor het eerst terug bij $1$?',
      mode: 'number',
      answer: 3,
      explain: '$2, 4, 8 \\equiv 1$. Dus al bij $2^3$. Ook dan geldt $2^6 = (2^3)^2 \\equiv 1$.',
    },
    {
      kind: 'learn',
      title: 'De kleine stelling van Fermat',
      body: `Modulo $7$ kwam elke macht na hooguit zes stappen terug bij $1$. Dat is geen toeval.

**Stelling (Fermat, $1640$).** Is $p$ een priemgetal en is $a$ geen veelvoud van $p$, dan

$$a^{p-1} \\equiv 1 \\pmod p.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is $2^{10} \\bmod 11$?',
      mode: 'number',
      answer: 1,
      explain: 'Volgens Fermat is $2^{10} \\equiv 1 \\pmod{11}$. Controle: $2^{10} = 1024 = 93 \\cdot 11 + 1$.',
    },
    {
      kind: 'learn',
      title: 'Waarom? Husselen',
      body: `Vermenigvuldig de getallen $1$ tot en met $6$ met $3$, modulo $7$:

$$1, 2, 3, 4, 5, 6 \\;\\to\\; 3, 6, 2, 5, 1, 4.$$

Dezelfde zes getallen, alleen door elkaar gehusseld! Dat komt doordat $3$ een inverse heeft: twee verschillende getallen kunnen nooit op hetzelfde uitkomen.`,
    },
    {
      kind: 'learn',
      title: 'Het bewijs',
      body: `Omdat het dezelfde getallen zijn, is hun product modulo $7$ ook gelijk:

$$(3 \\cdot 1)(3 \\cdot 2)\\cdots(3 \\cdot 6) \\equiv 1 \\cdot 2 \\cdots 6.$$

Links staat $3^6 \\cdot 6!$, rechts $6!$. Deel beide kanten door $6!$; dat mag, want $6!$ heeft een inverse modulo $7$. Wat overblijft is $3^6 \\equiv 1$. Met $p$ en $a$ in plaats van $7$ en $3$ werkt precies hetzelfde. $\\blacksquare$`,
    },
    {
      kind: 'input',
      question: 'Bereken $3^{2026} \\bmod 7$.',
      mode: 'number',
      answer: 4,
      hint: 'Volgens Fermat is $3^6 \\equiv 1$. Wat is $2026 \\bmod 6$?',
      explain: '$2026 = 6 \\cdot 337 + 4$, dus $3^{2026} = (3^6)^{337} \\cdot 3^4 \\equiv 3^4 = 81 \\equiv 4 \\pmod 7$.',
    },
    {
      kind: 'choice',
      question: 'Je rekent uit dat $2^{n-1} \\bmod n = 1$. Weet je dan zeker dat $n$ priem is?',
      options: [
        { text: 'Nee: er bestaan samengestelde getallen die de test doorstaan', correct: true, why: 'Het kleinste voorbeeld met grondtal $2$ is $341 = 11 \\cdot 31$: toch is $2^{340} \\equiv 1 \\pmod{341}$.' },
        { text: 'Ja, dat zegt de stelling van Fermat', why: 'Fermat zegt: als $p$ priem is, dan $a^{p-1} \\equiv 1$. Het omgekeerde staat er niet, en is ook niet waar.' },
        { text: 'Ja, als $n$ oneven is', why: '$341$ is oneven en toch samengesteld.' },
      ],
      explain: 'Andersom werkt het wel: is $a^{n-1} \\not\\equiv 1$, dan is $n$ **zeker** samengesteld, zonder dat je één factor kent. Verfijningen hiervan (Miller–Rabin) testen getallen van honderden cijfers in milliseconden.',
    },
    {
      kind: 'learn',
      title: 'Snel machtsverheffen',
      body: `Voor RSA moet je dingen als $m^{65537} \\bmod n$ uitrekenen, met $n$ van honderden cijfers. $65536$ keer vermenigvuldigen is te traag. Het kan veel sneller met **kwadrateren**:

$$a^2 = a \\cdot a, \\quad a^4 = (a^2)^2, \\quad a^8 = (a^4)^2.$$

Drie keer kwadrateren in plaats van zeven keer vermenigvuldigen.`,
    },
    {
      kind: 'input',
      question: 'Hoe vaak moet je kwadrateren om van $a$ bij $a^{1024}$ te komen?',
      mode: 'number',
      answer: 10,
      explain: 'Elke keer kwadrateren verdubbelt de exponent: $1, 2, 4, \\ldots, 1024 = 2^{10}$. Tien keer.',
    },
    {
      kind: 'learn',
      title: 'Elke exponent',
      body: `Is de exponent geen macht van $2$, schrijf hem dan **binair**. Bijvoorbeeld $13 = 8 + 4 + 1$:

$$a^{13} = a^8 \\cdot a^4 \\cdot a.$$

Per bit van de exponent kost het hooguit één kwadraat en één vermenigvuldiging. En na elke stap neem je de rest modulo $n$, zodat de getallen nooit groter worden dan $n^2$.`,
    },
    {
      kind: 'choice',
      question: 'Ongeveer hoeveel vermenigvuldigingen kost $a^e \\bmod n$ met herhaald kwadrateren, als $e$ een getal van $2048$ bits is?',
      options: [
        { text: 'Hooguit ongeveer $4096$', correct: true, why: 'Per bit één kwadraat plus eventueel één vermenigvuldiging.' },
        { text: 'Ongeveer $2^{2048}$', why: 'Dat zou het naïeve aantal zijn: veel meer dan er atomen in het heelal zijn.' },
        { text: 'Ongeveer $2048^2$', why: 'Het aantal stappen groeit lineair met het aantal bits, niet kwadratisch.' },
      ],
      explain: 'Herhaald kwadrateren maakt van een onmogelijke berekening een die in een fractie van een seconde klaar is.',
    },
    {
      kind: 'code',
      title: 'Machten modulo n',
      body: 'Schrijf `machtmod(a, e, n)` die $a^e \\bmod n$ berekent met herhaald kwadrateren, zonder de ingebouwde `pow`. Loop door de bits van `e`, van laag naar hoog. Is het laagste bit $1$, vermenigvuldig dan het resultaat met `a`. Kwadrateer daarna `a`, en schuif `e` één bit op met `e //= 2`.',
      lang: 'python',
      starter: `def machtmod(a, e, n):
    resultaat = 1 % n
    a = a % n
    # jouw lus hier
    return resultaat
`,
      solution: `def machtmod(a, e, n):
    resultaat = 1 % n
    a = a % n
    while e > 0:
        if e % 2 == 1:
            resultaat = resultaat * a % n
        a = a * a % n
        e //= 2
    return resultaat
`,
      tests: [
        { name: '3^2026 mod 7 = 4', code: 'assert_equal(machtmod(3, 2026, 7), 4)' },
        { name: '341 is een pseudopriem', code: 'assert_equal(machtmod(2, 340, 341), 1)' },
        { name: 'enorme exponent', code: 'assert_equal(machtmod(7, 10**30, 1000000007), pow(7, 10**30, 1000000007))' },
        { name: 'exponent 0', code: 'assert_equal(machtmod(5, 0, 13), 1)' },
      ],
      hint: 'Drie regels in een `while e > 0`-lus: een `if` op `e % 2`, het kwadraat van `a`, en `e //= 2`.',
      explain: 'De exponent $10^{30}$ heeft maar $100$ bits, dus je lus draait $100$ keer. Python’s ingebouwde `pow(a, e, n)` doet precies dit.',
    },
  ],
};

const rsa: Lesson = {
  id: 'gt-rsa',
  title: 'RSA: geheimschrift met een openbare sleutel',
  summary: 'Bouw het cryptosysteem dat het internet beveiligde, van sleutel tot ontsleuteling.',
  minutes: 18,
  steps: [
    {
      kind: 'learn',
      title: 'Een slot dat iedereen mag dichtklikken',
      body: `Klassiek geheimschrift gebruikt één geheime sleutel, om te versleutelen én te ontsleutelen. Maar hoe spreek je die sleutel af met een webwinkel die je nooit hebt ontmoet?

In $1977$ bedachten Rivest, Shamir en Adleman een oplossing: een **openbare sleutel** waarmee iedereen een bericht kan versleutelen, en een **privésleutel** waarmee alleen jij het kunt ontsleutelen. Denk aan open hangsloten die je uitdeelt: iedereen kan er een dichtklikken, alleen jij hebt het sleuteltje.`,
    },
    {
      kind: 'learn',
      title: 'Makkelijk heen, moeilijk terug',
      body: `RSA berust op een asymmetrie:

- twee priemgetallen van $300$ cijfers vermenigvuldigen kost een fractie van een milliseconde;
- het product weer **ontbinden** lukt, voor zover bekend, geen enkele bestaande computer binnen redelijke tijd.

Je voelt het verschil al bij kleine getallen: $17 \\cdot 23$ reken je zo uit. Maar welke twee priemgetallen geven samen $391$?`,
    },
    {
      kind: 'input',
      question: 'Het getal $391$ is het product van twee priemgetallen. Wat is de kleinste?',
      mode: 'number',
      answer: 17,
      hint: 'Probeer delen door $2, 3, 5, 7, 11, 13, \\ldots$',
      explain: '$391 = 17 \\cdot 23$. Je moest zeven priemgetallen proberen. Bij $600$ cijfers zijn het er meer dan er atomen in het heelal zijn.',
    },
    {
      kind: 'learn',
      title: 'Sleutels maken (1)',
      body: `We rekenen een speelgoedvoorbeeld door met $p = 5$ en $q = 11$. Echte sleutels werken precies zo, met priemgetallen van honderden cijfers.

1. Kies twee priemgetallen $p$ en $q$ en bereken $n = pq$.
2. Bereken $\\varphi(n) = (p - 1)(q - 1)$.

Het getal $\\varphi(n)$ telt hoeveel getallen onder $n$ geen gemeenschappelijke factor met $n$ hebben.`,
    },
    {
      kind: 'input',
      question: 'Met $p = 5$ en $q = 11$: wat is $\\varphi(n)$?',
      mode: 'number',
      answer: 40,
      explain: '$n = 55$ en $\\varphi(n) = 4 \\cdot 10 = 40$.',
    },
    {
      kind: 'learn',
      title: 'Sleutels maken (2)',
      body: `3. Kies een getal $e$ met $\\text{ggd}(e, \\varphi(n)) = 1$. In de praktijk is dat bijna altijd $e = 65537$.
4. Bereken $d = e^{-1} \\bmod \\varphi(n)$, met de uitgebreide Euclides.

**Openbaar** zijn $n$ en $e$. **Geheim** is $d$, en ook $p$ en $q$.`,
    },
    {
      kind: 'input',
      question: 'Neem $e = 3$. Wat is $d = 3^{-1} \\bmod 40$?',
      mode: 'number',
      answer: 27,
      hint: 'Zoek een getal $d$ met $3d = 40k + 1$. Probeer $k = 1, 2, \\ldots$',
      explain: '$3 \\cdot 27 = 81 = 2 \\cdot 40 + 1$. De privésleutel is $d = 27$.',
    },
    {
      kind: 'learn',
      title: 'Versleutelen en ontsleutelen',
      body: `Een bericht is een getal $m$ kleiner dan $n$. Versleutelen en ontsleutelen zijn allebei één machtsverheffing:

$$\\begin{gathered} c = m^e \\bmod n \\\\ m = c^d \\bmod n \\end{gathered}$$

Iedereen kan versleutelen, want $n$ en $e$ zijn openbaar. Ontsleutelen kan alleen wie $d$ kent.`,
    },
    {
      kind: 'input',
      question: 'Versleutel het bericht $m = 7$ met de openbare sleutel $(n, e) = (55, 3)$. Wat is $c$?',
      mode: 'number',
      answer: 13,
      explain: '$7^3 = 343 = 6 \\cdot 55 + 13$. Ontsleutelen geeft $13^{27} \\bmod 55 = 7$. Reken het na in het Lab met `pow(13, 27, 55)`.',
    },
    {
      kind: 'choice',
      question: 'Waarom geeft ontsleutelen het oorspronkelijke bericht terug?',
      options: [
        { text: 'Omdat $ed = 1 + k\\varphi(n)$, en $m^{\\varphi(n)} \\equiv 1$ (de stelling van Euler). Dus $m^{ed} = m \\cdot (m^{\\varphi(n)})^k \\equiv m$', correct: true, why: 'De stelling van Euler breidt die van Fermat uit naar elke modulus $n$: $m^{\\varphi(n)} \\equiv 1$ als $\\text{ggd}(m, n) = 1$. Met de Chinese reststelling werkt het zelfs voor alle $m$.' },
        { text: 'Omdat $d = 1/e$ als gewone breuk', why: '$d$ is een geheel getal: de inverse **modulo** $\\varphi(n)$.' },
        { text: 'Omdat $n$ priem is', why: '$n = pq$ is juist niet priem. Anders kon iedereen $\\varphi(n) = n - 1$ uitrekenen.' },
      ],
      explain: 'Versleutelen is "tot de macht $e$", ontsleutelen "tot de macht $d$". Samen is dat "tot de macht $ed$", en dat doet modulo $n$ niets.',
    },
    {
      kind: 'choice',
      question: 'Een aanvaller kent alleen $n$ en $e$. Wat is genoeg om $d$ te vinden?',
      options: [
        { text: 'De ontbinding $n = pq$', correct: true, why: 'Dan ken je $\\varphi(n) = (p-1)(q-1)$, en volgt $d$ met de uitgebreide Euclides in een fractie van een seconde.' },
        { text: 'Het getal $e$ ontbinden', why: '$e$ is openbaar en meestal gewoon $65537$. Dat helpt niet.' },
        { text: 'Eén versleuteld bericht onderscheppen', why: 'Daarmee alleen kom je niet aan $d$.' },
      ],
      explain: 'RSA met $n$ van $2048$ bits ($617$ cijfers) geldt als veilig tegen gewone computers. Een grote kwantumcomputer zou $n$ met het algoritme van Shor wél kunnen ontbinden. Daarom stapt de wereld over op *post-kwantum* cryptografie.',
    },
    {
      kind: 'learn',
      title: 'De uitgebreide Euclides',
      body: `Om $d$ te vinden zoek je $s$ met $s \\cdot e \\equiv 1 \\pmod \\varphi$. Doe Euclides, en houd naast elke rest bij hoeveel keer $e$ erin zit:

| rest $r$ | $s$ (aantal keer $e$) |
|---|---|
| $\\varphi$ | $0$ |
| $e$ | $1$ |
| $r_{k-1} - q\\,r_k$ | $s_{k-1} - q\\,s_k$ |

Is de rest $1$ bereikt, dan is de bijbehorende $s$ (modulo $\\varphi$) de inverse van $e$.`,
    },
    {
      kind: 'code',
      title: 'Bouw RSA',
      body: `Schrijf:

- \`inverse(e, m)\`: de inverse van $e$ modulo $m$, met de uitgebreide Euclides;
- \`sleutels(p, q, e)\`: geeft het paar \`(n, d)\`;
- \`versleutel(m, e, n)\` en \`ontsleutel(c, d, n)\`. Hier mag je de ingebouwde \`pow(x, k, n)\` gebruiken.

De tests gebruiken onder andere het klassieke voorbeeld $p = 61$, $q = 53$, $e = 17$.`,
      lang: 'python',
      starter: `def inverse(e, m):
    r0, r1 = m, e
    s0, s1 = 0, 1
    # zolang r1 niet 0 is: q = r0 // r1, en werk beide paren bij
    return 1

def sleutels(p, q, e):
    n = p * q
    phi = 0
    d = 0
    return n, d

def versleutel(m, e, n):
    return m

def ontsleutel(c, d, n):
    return c
`,
      solution: `def inverse(e, m):
    r0, r1 = m, e
    s0, s1 = 0, 1
    while r1 != 0:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        s0, s1 = s1, s0 - q * s1
    if r0 != 1:
        raise ValueError("geen inverse")
    return s0 % m

def sleutels(p, q, e):
    n = p * q
    phi = (p - 1) * (q - 1)
    d = inverse(e, phi)
    return n, d

def versleutel(m, e, n):
    return pow(m, e, n)

def ontsleutel(c, d, n):
    return pow(c, d, n)
`,
      tests: [
        { name: 'inverse(3, 40) = 27', code: 'assert_equal(inverse(3, 40), 27)' },
        { name: 'inverse(17, 3120) = 2753', code: 'assert_equal(inverse(17, 3120), 2753)' },
        { name: 'sleutels(61, 53, 17)', code: 'assert_equal(sleutels(61, 53, 17), (3233, 2753))' },
        { name: 'versleutelen: 65 → 2790', code: 'assert_equal(versleutel(65, 17, 3233), 2790)' },
        { name: 'heen en terug met grotere priemen', code: 'n, d = sleutels(1000003, 999983, 65537)\nassert_equal(ontsleutel(versleutel(123456789, 65537, n), d, n), 123456789)' },
      ],
      hint: 'In de lus: `q = r0 // r1`, dan `r0, r1 = r1, r0 - q * r1`, en precies hetzelfde voor `s0, s1`. Geef aan het eind `s0 % m` terug.',
      explain: 'Dit is "schoolboek-RSA". Echte implementaties voegen willekeurige opvulling toe (OAEP). Zonder opvulling geeft hetzelfde bericht altijd dezelfde versleuteling, en dat lekt informatie. Gebruik voor echte beveiliging dus altijd een beproefde bibliotheek.',
    },
  ],
};

export const getaltheorie: Course = {
  id: 'getaltheorie',
  track: 'wiskunde',
  title: 'Getaltheorie en cryptografie',
  tagline: 'Van het algoritme van Euclides tot de wiskunde achter elke beveiligde verbinding.',
  description: 'Getaltheorie heette eeuwenlang de zuiverste en nutteloosste tak van de wiskunde. Tot in 1977 bleek dat je er geheimschrift mee kunt bouwen waarbij iedereen mag weten hoe je versleutelt. In deze cursus bouw je stap voor stap alles op wat je nodig hebt om RSA zelf te programmeren: delers, de ggd, modulair rekenen, de kleine stelling van Fermat en snel machtsverheffen.',
  level: 'midden',
  art: 'clock',
  prereq: ['fundamenten'],
  lessons: [ggd, modulair, fermat, rsa],
  planned: [
    { title: 'De Chinese reststelling', summary: 'Stelsels van congruenties, en waarom RSA er vier keer sneller van wordt.' },
    { title: 'Priemtesten: Miller–Rabin', summary: 'Waarschijnlijkheidsbewijzen dat een getal van 300 cijfers priem is.' },
    { title: 'Diffie–Hellman en discrete logaritmen', summary: 'Een geheim afspreken over een openbare lijn.' },
    { title: 'Elliptische krommen', summary: 'De meetkunde achter moderne sleutels en handtekeningen.' },
  ],
};
