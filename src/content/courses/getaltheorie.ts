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

const chinees: Lesson = {
  id: 'gt-chinees',
  title: 'De Chinese reststelling',
  summary: 'Stelsels van congruenties, en waarom RSA er vier keer sneller van wordt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een oud raadsel',
      body: `In een Chinees rekenboek, het *Sunzi Suanjing* uit de derde tot vijfde eeuw, staat een raadsel. Er is een aantal dingen. Tel je ze per drie, dan blijven er twee over. Tel je ze per vijf, dan blijven er drie over. Tel je ze per zeven, dan blijven er twee over. Hoeveel dingen zijn het?

In de taal van de klok: zoek een getal $x$ met

$$\\begin{gathered} x \\equiv 2 \\pmod 3 \\\\ x \\equiv 3 \\pmod 5 \\\\ x \\equiv 2 \\pmod 7. \\end{gathered}$$

We beginnen met twee voorwaarden.`,
    },
    {
      kind: 'learn',
      title: 'Twee voorwaarden',
      body: `Zoek een getal met rest $2$ bij delen door $3$ en rest $3$ bij delen door $4$.

Getallen met rest $3$ bij delen door $4$ zijn $3, 7, 11, 15, \\ldots$ Daarvan heeft $11$ rest $2$ bij delen door $3$. Dus $x = 11$.

In de figuur staat elk getal van $0$ tot $11$ in de rij van zijn rest bij $3$ en de kolom van zijn rest bij $4$. Schuif $k$ omhoog: het getal loopt schuin door de tabel.`,
      widget: { type: 'crt', props: { m0: 3, n0: 4 } },
    },
    {
      kind: 'input',
      question: 'Wat is het kleinste positieve getal met rest $2$ bij delen door $3$ en rest $3$ bij delen door $5$?',
      mode: 'number',
      answer: 8,
      hint: 'Loop de getallen met rest $3$ bij delen door $5$ af: $3, 8, 13, \\ldots$',
      explain: '$8 = 2 \\cdot 3 + 2$ en $8 = 5 + 3$.',
    },
    {
      kind: 'learn',
      title: 'Elk vakje precies één keer',
      body: `In de tabel voor $3$ en $4$ landt elk getal van $0$ tot $11$ in een **ander** vakje, en alle $12$ vakjes raken vol. Elke combinatie van resten hoort dus bij precies één getal onder de $12$.

Dat is de **Chinese reststelling**: als $\\text{ggd}(m, n) = 1$, dan is er voor elke rest $a$ bij $m$ en elke rest $b$ bij $n$ precies één $x$ tussen $0$ en $mn - 1$ met

$$x \\equiv a \\pmod m \\quad\\text{en}\\quad x \\equiv b \\pmod n.$$`,
    },
    {
      kind: 'choice',
      question: 'Zet in de figuur de delers op $4$ en $6$. Wat zie je?',
      options: [
        { text: 'Maar $12$ van de $24$ vakjes raken vol', correct: true, why: 'Na $12$ stappen is $k$ weer deelbaar door $4$ en door $6$: het pad begint opnieuw bij het vakje van $0$.' },
        { text: 'Alle $24$ vakjes raken vol', why: 'Dat gebeurt alleen als de delers geen gemeenschappelijke factor hebben. $4$ en $6$ zijn allebei even.' },
        { text: 'Er raakt geen enkel vakje vol', why: 'De getallen $0$ tot $11$ krijgen wel een vakje. Daarna komen er alleen geen nieuwe meer bij.' },
      ],
      explain: 'Bij $\\text{ggd}(m, n) > 1$ werkt de stelling niet. Een voorwaarde als $x \\equiv 1 \\pmod 4$ en $x \\equiv 2 \\pmod 6$ heeft dan geen oplossing: de eerste zegt dat $x$ oneven is, de tweede dat $x$ even is.',
    },
    {
      kind: 'learn',
      title: 'Het raadsel opgelost',
      body: `Met drie voorwaarden combineer je er steeds twee. Uit $x \\equiv 2 \\pmod 3$ en $x \\equiv 3 \\pmod 5$ volgt $x \\equiv 8 \\pmod{15}$: de oplossingen zijn $8, 23, 38, \\ldots$

Zoek daaronder een getal met rest $2$ bij delen door $7$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel dingen zijn het in het raadsel van Sunzi? Geef het kleinste antwoord.',
      mode: 'number',
      answer: 23,
      hint: 'Probeer $8$, $23$, $38$, … en kijk naar de rest bij delen door $7$.',
      explain: '$23 = 3 \\cdot 7 + 2$. Alle antwoorden zijn $23 + 105k$, want $3 \\cdot 5 \\cdot 7 = 105$.',
    },
    {
      kind: 'learn',
      title: 'Rekenen in stukjes',
      body: `Omdat elk getal onder de $15$ precies één paar resten heeft bij $3$ en $5$, kun je ook in stukjes rekenen. Neem $7 \\cdot 13 \\bmod 15$:

- modulo $3$: $7 \\equiv 1$ en $13 \\equiv 1$, dus het product is $1$;
- modulo $5$: $7 \\equiv 2$ en $13 \\equiv 3$, dus het product is $6 \\equiv 1$.

Het getal onder de $15$ met resten $1$ en $1$ is $1$. Klopt: $91 = 6 \\cdot 15 + 1$.`,
    },
    {
      kind: 'input',
      question: 'Bereken $8 \\cdot 11 \\bmod 15$ op deze manier: eerst modulo $3$ en modulo $5$, dan combineren.',
      mode: 'number',
      answer: 13,
      hint: 'Modulo $3$: $2 \\cdot 2 = 4 \\equiv 1$. Modulo $5$: $3 \\cdot 1 = 3$. Welk getal onder de $15$ heeft die resten?',
      explain: '$13$ heeft rest $1$ bij $3$ en rest $3$ bij $5$. Controle: $88 = 5 \\cdot 15 + 13$.',
    },
    {
      kind: 'learn',
      title: 'RSA vier keer sneller',
      body: `Bij RSA ontsleutel je met $c^d \\bmod n$, waarbij $n = pq$ honderden cijfers heeft. Wie de geheime sleutel heeft, kent ook $p$ en $q$, en rekent dus in stukjes: $c^d \\bmod p$ en $c^d \\bmod q$. De twee uitkomsten combineer je met de Chinese reststelling.

De getallen modulo $p$ zijn half zo lang als die modulo $n$. Eén vermenigvuldiging kost dan ongeveer een kwart, en de exponent mag je modulo $p - 1$ nemen: half zo veel stappen. Twee zulke berekeningen samen kosten ongeveer een kwart van één grote. Vrijwel elke RSA-implementatie doet het zo.`,
    },
    {
      kind: 'choice',
      question: 'Waarom kan alleen de eigenaar van de geheime sleutel deze truc gebruiken?',
      options: [
        { text: 'Alleen de eigenaar kent $p$ en $q$', correct: true, why: 'Iedereen kent $n$, maar om modulo $p$ en $q$ te rekenen moet je $n$ kunnen ontbinden.' },
        { text: 'De Chinese reststelling werkt alleen met geheime getallen', why: 'De stelling werkt voor alle getallen met $\\text{ggd}(m, n) = 1$. Het gaat erom wie $p$ en $q$ kent.' },
        { text: 'Omdat $n$ een priemgetal is', why: '$n = pq$ is juist geen priemgetal.' },
      ],
      explain: 'Versleutelen gaat met de openbare exponent $e$, die meestal klein is ($65537$). Daar is de truc niet nodig.',
    },
    {
      kind: 'code',
      title: 'Twee resten combineren',
      body: 'Schrijf `crt(a, m, b, n)`: het kleinste getal $x \\geq 0$ met $x \\equiv a \\pmod m$ en $x \\equiv b \\pmod n$. Neem aan dat $\\text{ggd}(m, n) = 1$. Loop langs $a, a + m, a + 2m, \\ldots$ tot ook de rest bij $n$ klopt.',
      lang: 'python',
      starter: `def crt(a, m, b, n):
    x = a % m
    # loop verder zolang de rest bij n nog niet klopt
    return x

print(crt(2, 3, 3, 4))
`,
      solution: `def crt(a, m, b, n):
    x = a % m
    while x % n != b % n:
        x = x + m
    return x

print(crt(2, 3, 3, 4))
`,
      tests: [
        { name: 'rest 2 bij 3, rest 3 bij 4', code: 'assert_equal(crt(2, 3, 3, 4), 11)' },
        { name: 'rest 2 bij 3, rest 3 bij 5', code: 'assert_equal(crt(2, 3, 3, 5), 8)' },
        { name: 'het raadsel van Sunzi', code: 'assert_equal(crt(crt(2, 3, 3, 5), 15, 2, 7), 23)' },
        { name: 'grotere delers', code: 'x = crt(5, 1009, 7, 1013)\nassert 0 <= x < 1009 * 1013, x\nassert_equal(x % 1009, 5)\nassert_equal(x % 1013, 7)' },
      ],
      hint: 'Gebruik `while x % n != b % n:` en tel in de lus `m` bij `x` op.',
      explain: 'De lus draait hoogstens $n$ keer. Bij getallen van honderden cijfers is dat te veel. Dan reken je met de uitgebreide Euclides direct uit hoeveel stappen van $m$ je nodig hebt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Is $\\text{ggd}(m, n) = 1$, dan hoort bij elk paar resten precies één getal onder $mn$: de **Chinese reststelling**.
- Je vindt het door langs $a, a + m, a + 2m, \\ldots$ te lopen, of sneller met de uitgebreide Euclides.
- Rekenen modulo $mn$ kan in stukjes modulo $m$ en modulo $n$. Zo wordt ontsleutelen bij RSA ongeveer vier keer sneller.`,
    },
  ],
};

const millerRabin: Lesson = {
  id: 'gt-millerrabin',
  title: 'Priemtesten: Miller–Rabin',
  summary: 'Waarschijnlijkheidsbewijzen dat een getal van 300 cijfers priem is.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Delers proberen is te traag',
      body: `Voor een RSA-sleutel heb je priemgetallen van honderden cijfers nodig. Delers proberen tot de wortel kost bij een getal van $300$ cijfers zo'n $10^{150}$ pogingen. Dat lukt geen computer ooit.

Gelukkig heb je de kleine stelling van Fermat: is $n$ priem, dan is $a^{n-1} \\equiv 1 \\pmod n$. Komt er iets anders dan $1$ uit, dan is $n$ **zeker** samengesteld, zonder dat je een deler kent.`,
    },
    {
      kind: 'input',
      question: 'Bereken $2^{14} \\bmod 15$.',
      mode: 'number',
      answer: 4,
      hint: '$2^4 = 16 \\equiv 1 \\pmod{15}$. Schrijf $2^{14} = (2^4)^3 \\cdot 2^2$.',
      explain: '$2^{14} \\equiv 1 \\cdot 4 = 4$. Omdat dat geen $1$ is, weet je zeker dat $15$ geen priemgetal is.',
    },
    {
      kind: 'learn',
      title: 'Leugenaars',
      body: `Andersom werkt het niet. Neem $341 = 11 \\cdot 31$. Toch is $2^{340} \\equiv 1 \\pmod{341}$: de basis $2$ **liegt** over $341$.

Het kan nog erger. Het getal $561 = 3 \\cdot 11 \\cdot 17$ doorstaat de test van Fermat voor elke basis $a$ zonder gemeenschappelijke factor met $561$. Zulke getallen heten **Carmichaelgetallen**, naar Robert Carmichael, die ze in 1910 beschreef. In 1994 werd bewezen dat er oneindig veel van zijn.`,
    },
    {
      kind: 'choice',
      question: 'Wat zegt de test van Fermat met basis $2$ over $561$?',
      options: [
        { text: '"Waarschijnlijk priem", terwijl $561$ samengesteld is', correct: true, why: '$2^{560} \\equiv 1 \\pmod{561}$, en de test van Fermat kijkt alleen daarnaar.' },
        { text: '"Zeker samengesteld"', why: 'Daarvoor zou $2^{560} \\not\\equiv 1$ moeten zijn. Maar $561$ is een Carmichaelgetal.' },
        { text: 'De test werkt niet voor oneven getallen', why: 'De test is juist bedoeld voor oneven getallen. Hier liegt hij alleen.' },
      ],
      explain: 'Er is een strengere test nodig. Die vind je door preciezer te kijken hoe je bij $a^{n-1}$ uitkomt.',
    },
    {
      kind: 'learn',
      title: 'Wortels uit 1',
      body: `Modulo een priemgetal $p$ heeft $1$ maar twee wortels. Als $x^2 \\equiv 1$, dan deelt $p$ het getal $(x - 1)(x + 1)$. Een priemgetal moet dan een van de twee factoren delen. Dus $x \\equiv 1$ of $x \\equiv -1$.

Modulo een samengesteld getal kunnen er meer zijn.`,
    },
    {
      kind: 'input',
      question: 'Noem een getal $x$ tussen $2$ en $13$ met $x^2 \\equiv 1 \\pmod{15}$.',
      mode: 'text',
      answer: ['4', '11'],
      placeholder: 'een getal',
      hint: 'Probeer de kwadraten: $16$, $121$, … Welke hebben rest $1$ bij delen door $15$?',
      explain: '$4^2 = 16 \\equiv 1$ en $11^2 = 121 = 8 \\cdot 15 + 1$. Een wortel uit $1$ die niet $\\pm 1$ is, verraadt dat $15$ samengesteld is.',
    },
    {
      kind: 'learn',
      title: 'Het idee van Miller–Rabin',
      body: `Schrijf $n - 1 = 2^s \\cdot d$ met $d$ oneven. Dan krijg je $a^{n-1}$ door bij $a^d$ te beginnen en $s$ keer te kwadrateren.

Fermat kijkt alleen naar de laatste stap. Miller–Rabin bekijkt de hele reeks. Duikt er ergens een getal op dat niet $\\pm 1$ is, terwijl het kwadraat ervan wel $1$ is? Dan is $n$ zeker samengesteld.

Kies $561$ en verschuif de basis.`,
      widget: { type: 'millerrabin', props: { n0: 561 } },
    },
    {
      kind: 'choice',
      question: 'Bij $561$ en basis $2$ is de reeks $263 \\to 166 \\to 67 \\to 1 \\to 1$. Wat volgt daaruit?',
      options: [
        { text: '$561$ is zeker samengesteld, want $67^2 \\equiv 1$ terwijl $67 \\not\\equiv \\pm 1$', correct: true, why: 'Modulo een priemgetal kan dat niet. Fermat zag alleen de $1$ aan het eind.' },
        { text: '$561$ is waarschijnlijk priem, want de reeks eindigt op $1$', why: 'Dat is precies wat Fermat zou zeggen. Miller–Rabin kijkt ook naar de stap ervoor.' },
        { text: 'Je kunt niets zeggen zonder een andere basis te proberen', why: 'Eén vreemde wortel uit $1$ is al genoeg als bewijs.' },
      ],
      explain: 'Een mooie bijkomstigheid: $\\text{ggd}(67 - 1, 561) = 33$. De vreemde wortel geeft je zelfs een deler.',
    },
    {
      kind: 'learn',
      title: 'Hoe vaak liegt de test?',
      body: `Michael Rabin bewees in 1980 dat bij een samengesteld getal hoogstens een kwart van de bases door Miller–Rabin heen glipt. In de figuur zie je dat het vaak nog veel minder is. Bij $561$ laat Fermat zich door $318$ van de $558$ bases bedriegen, Miller–Rabin door $8$.

Kies daarom een paar bases willekeurig. Elke ronde vangt een samengesteld getal met een kans van minstens $3/4$.`,
    },
    {
      kind: 'input',
      question: 'Na $10$ rondes is de kans dat een samengesteld getal overal doorheen komt hoogstens $(1/4)^{10}$. Dat is $1$ op hoeveel?',
      mode: 'number',
      answer: '4^10',
      tolerance: 0.05,
      explain: '$4^{10} = 1\\,048\\,576$: ongeveer $1$ op een miljoen. Met $40$ rondes is het minder dan $1$ op $10^{24}$, veel kleiner dan de kans dat je computer zich door een storing verrekent.',
    },
    {
      kind: 'choice',
      question: 'Je computer maakt een RSA-sleutel en heeft een priemgetal van $300$ cijfers nodig. Hoe gaat dat?',
      options: [
        { text: 'Kies willekeurige oneven getallen van $300$ cijfers en test ze met Miller–Rabin tot er een slaagt', correct: true, why: 'Ongeveer één op de $350$ oneven getallen van die grootte is priem. Na een paar honderd tests heb je er een.' },
        { text: 'Zoek er een op in een lijst van alle priemgetallen', why: 'Er zijn meer priemgetallen van $300$ cijfers dan atomen in het heelal. Zo’n lijst past nergens.' },
        { text: 'Ontbind willekeurige getallen tot je er een vindt zonder delers', why: 'Ontbinden is juist het moeilijke probleem waar RSA op rust.' },
      ],
      explain: 'Miller–Rabin is een **kanstest**: "priem" betekent "priem, op een verwaarloosbaar kleine foutkans na". Sinds 2002 bestaat er ook een snelle test zonder foutkans (van Agrawal, Kayal en Saxena), maar die is in de praktijk veel trager.',
    },
    {
      kind: 'code',
      title: 'Miller–Rabin in code',
      body: 'Schrijf `miller_rabin(n, bases)` voor oneven $n > 3$. Geef `False` als een van de bases bewijst dat $n$ samengesteld is, anders `True`. De starter doet alleen de test van Fermat.\n\nSchrijf eerst $n - 1 = 2^s \\cdot d$. Bereken voor elke basis `x = pow(a, d, n)`. De basis slaagt als `x` gelijk is aan $1$ of $n - 1$, of als `x` bij nog $s - 1$ keer kwadrateren onderweg gelijk wordt aan $n - 1$.',
      lang: 'python',
      starter: `def miller_rabin(n, bases):
    for a in bases:
        if pow(a, n - 1, n) != 1:
            return False
    return True

print(miller_rabin(561, [2]))
`,
      solution: `def miller_rabin(n, bases):
    d, s = n - 1, 0
    while d % 2 == 0:
        d = d // 2
        s = s + 1
    for a in bases:
        x = pow(a, d, n)
        goed = x == 1 or x == n - 1
        for i in range(s - 1):
            x = x * x % n
            if x == n - 1:
                goed = True
        if not goed:
            return False
    return True

print(miller_rabin(561, [2]))
`,
      tests: [
        { name: '97 is priem', code: 'assert_equal(miller_rabin(97, [2, 3, 5]), True)' },
        { name: 'de pseudopriem 341', code: 'assert_equal(miller_rabin(341, [2]), False)' },
        { name: 'Carmichael: 561', code: 'assert_equal(miller_rabin(561, [2]), False)' },
        { name: 'Carmichael: 1729', code: 'assert_equal(miller_rabin(1729, [2]), False)' },
        { name: 'een groot priemgetal', code: 'assert_equal(miller_rabin(2**61 - 1, [2, 3, 5, 7, 11]), True)' },
      ],
      hint: 'Begin met `d, s = n - 1, 0` en deel `d` door $2$ zolang dat kan, terwijl je `s` ophoogt. Houd per basis een variabele `goed` bij.',
      explain: 'Python’s `pow(a, d, n)` gebruikt herhaald kwadrateren, dus dit werkt ook voor getallen van honderden cijfers in een oogwenk.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De test van Fermat kan liegen, en bij **Carmichaelgetallen** zoals $561$ liegt hij voor bijna elke basis.
- Modulo een priemgetal heeft $1$ alleen de wortels $\\pm 1$. **Miller–Rabin** zoekt in de reeks $a^d, a^{2d}, \\ldots$ naar een andere wortel.
- Bij een samengesteld getal glipt hoogstens een kwart van de bases erdoorheen. Met $40$ willekeurige bases is de foutkans verwaarloosbaar.`,
    },
  ],
};

const diffieHellman: Lesson = {
  id: 'gt-diffie',
  title: 'Diffie–Hellman en discrete logaritmen',
  summary: 'Een geheim afspreken over een openbare lijn.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een geheim zonder ontmoeting',
      body: `Je browser en een website hebben elkaar nooit ontmoet, en alles wat ze naar elkaar sturen kan onderweg worden meegelezen. Toch spreken ze in een fractie van een seconde een geheime sleutel af.

Hoe dat kan, lieten Whitfield Diffie en Martin Hellman in 1976 zien. Bij de Britse inlichtingendienst had Malcolm Williamson het al eerder bedacht, maar dat bleef tot 1997 geheim.`,
    },
    {
      kind: 'learn',
      title: 'Verf mengen',
      body: `Eerst een vergelijking met verf. Alice en Bob spreken openlijk een kleur af: geel. Elk van beiden kiest daarnaast een **geheime** kleur.

1. Alice mengt geel met de eigen geheime kleur en stuurt het mengsel naar Bob. Bob doet hetzelfde.
2. Alice mengt het mengsel van Bob met de eigen geheime kleur. Bob doet hetzelfde met het mengsel van Alice.

Een meelezer ziet het geel en de twee mengsels. Maar verf ontmengen kan niemand.`,
    },
    {
      kind: 'choice',
      question: 'Waarom hebben Alice en Bob aan het eind dezelfde kleur?',
      options: [
        { text: 'Beide eindkleuren bestaan uit geel plus de twee geheime kleuren, en de volgorde van mengen maakt niet uit', correct: true, why: 'Geel + Alice + Bob is hetzelfde als geel + Bob + Alice.' },
        { text: 'Omdat ze toevallig dezelfde geheime kleur kozen', why: 'De geheime kleuren mogen verschillen. Het werkt altijd.' },
        { text: 'Omdat de meelezer de kleuren doorgeeft', why: 'De meelezer doet niets. Alice en Bob sturen alles zelf.' },
      ],
      explain: 'Wiskundig heb je dus iets nodig dat makkelijk te mengen is, waarbij de volgorde niet uitmaakt, en dat moeilijk te ontmengen is.',
    },
    {
      kind: 'learn',
      title: 'Met getallen',
      body: `In plaats van verf neem je machten modulo een priemgetal. Openbaar zijn $p = 23$ en $g = 5$.

- Alice kiest geheim $a = 6$ en stuurt $A = 5^6 \\bmod 23$.
- Bob kiest geheim $b = 15$ en stuurt $B = 5^{15} \\bmod 23 = 19$.

Probeer in de figuur andere geheimen.`,
      widget: { type: 'dh', props: { p0: 23 } },
    },
    {
      kind: 'input',
      question: 'Bereken $A = 5^6 \\bmod 23$.',
      mode: 'number',
      answer: 8,
      hint: '$5^2 = 25 \\equiv 2$. Dan is $5^6 = (5^2)^3 \\equiv 2^3$.',
      explain: '$5^6 \\equiv 2^3 = 8 \\pmod{23}$.',
    },
    {
      kind: 'learn',
      title: 'Het gedeelde geheim',
      body: `Alice rekent $B^a = 19^6 \\bmod 23$. Bob rekent $A^b = 8^{15} \\bmod 23$. Allebei krijgen ze

$$(g^b)^a = g^{ab} = (g^a)^b,$$

hier $5^{90} \\bmod 23$. Machtsverheffen is het "mengen": de volgorde van $a$ en $b$ maakt niet uit.`,
    },
    {
      kind: 'input',
      question: 'Bereken het geheim van Alice: $19^6 \\bmod 23$.',
      mode: 'number',
      answer: 2,
      hint: '$19 \\equiv -4 \\pmod{23}$, dus $19^6 \\equiv 4^6 = 4096$.',
      explain: '$4096 = 178 \\cdot 23 + 2$. Bob vindt met $8^{15} \\bmod 23$ ook $2$.',
    },
    {
      kind: 'learn',
      title: 'Waarom een meelezer vastloopt',
      body: `Eve leest mee en ziet $p$, $g$, $A$ en $B$. Voor het geheim heeft ze $a$ of $b$ nodig. Ze moet dus oplossen:

$$5^x \\equiv 8 \\pmod{23}.$$

Dat heet een **discrete logaritme**. Bij gewone machten is terugrekenen makkelijk: $2^x$ groeit gestaag, dus je kunt gericht zoeken. Modulo $p$ springen de machten alle kanten op. In de figuur staat $p = 1019$: er is geen patroon te zien.

Bij een priemgetal van ruim $600$ cijfers kent niemand een methode die snel genoeg is.`,
      widget: { type: 'dh', props: { p0: 1019 } },
    },
    {
      kind: 'choice',
      question: 'Wat moet Eve kunnen om het geheim te vinden?',
      options: [
        { text: 'De geheime exponent $a$ of $b$ terugvinden: een discrete logaritme', correct: true, why: 'Met $a$ rekent Eve gewoon $B^a$ uit, net als Alice.' },
        { text: 'Het product $A \\cdot B \\bmod p$ uitrekenen', why: '$A \\cdot B = g^{a + b}$, niet $g^{ab}$. Dat helpt Eve niet.' },
        { text: 'Niets: $p$ en $g$ zijn openbaar, dus het geheim ook', why: '$p$ en $g$ kent iedereen. Het geheim hangt ook af van $a$ en $b$.' },
      ],
      explain: 'De veiligheid rust op een vermoeden: discrete logaritmen zijn moeilijk. Een echt bewijs daarvan heeft niemand.',
    },
    {
      kind: 'choice',
      question: 'Mallory zit tussen Alice en Bob in en kan berichten onderscheppen en vervangen. Wat kan er dan misgaan?',
      options: [
        { text: 'Mallory doet met elk van beiden een eigen uitwisseling en leest alles mee', correct: true, why: 'Alice denkt een geheim met Bob te hebben, maar heeft het met Mallory. Bob ook.' },
        { text: 'Niets: Mallory kan geen discrete logaritmen uitrekenen', why: 'Dat hoeft ook niet. Mallory hoeft alleen eigen getallen in te sturen.' },
        { text: 'Mallory kan $p$ veranderen, en dan werkt de wiskunde niet meer', why: 'Het probleem is erger: het werkt prima, maar met de verkeerde partij.' },
      ],
      explain: 'Diffie–Hellman zegt niet met **wie** je een geheim deelt. Daarom ondertekent de website het bericht, met een certificaat dat je browser kan controleren.',
    },
    {
      kind: 'code',
      title: 'Een discrete logaritme zoeken',
      body: 'Schrijf `log_discreet(g, h, p)`: de kleinste $x \\geq 0$ met $g^x \\bmod p = h$, of `None` als die er niet is. Probeer $x = 0, 1, 2, \\ldots$ en houd de macht bij, zodat je niet steeds opnieuw hoeft te rekenen.',
      lang: 'python',
      starter: `def log_discreet(g, h, p):
    # probeer x = 0, 1, 2, ... tot g^x mod p gelijk is aan h
    return None

print(log_discreet(5, 8, 23))
`,
      solution: `def log_discreet(g, h, p):
    macht = 1
    for x in range(p - 1):
        if macht == h % p:
            return x
        macht = macht * g % p
    return None

print(log_discreet(5, 8, 23))
`,
      tests: [
        { name: 'het geheim van Alice', code: 'assert_equal(log_discreet(5, 8, 23), 6)' },
        { name: 'het geheim van Bob', code: 'assert_equal(log_discreet(5, 19, 23), 15)' },
        { name: 'g tot de macht 0', code: 'assert_equal(log_discreet(2, 1, 101), 0)' },
        { name: 'een miljoen mogelijkheden', code: 'assert_equal(log_discreet(2, 155159, 1000003), 654321)' },
      ],
      hint: 'Begin met `macht = 1` (dat is $g^0$). Vergelijk in een lus over `x` en vermenigvuldig daarna `macht` met `g`, modulo `p`.',
      explain: 'Bij een priemgetal van een miljoen is dit nog te doen. Bij $600$ cijfers zou deze lus meer stappen nodig hebben dan er atomen in het heelal zijn, en ook de slimste bekende methodes schieten daar tekort.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Openbaar: een priemgetal $p$ en een grondtal $g$. Alice stuurt $g^a$, Bob stuurt $g^b$.
- Allebei rekenen ze $g^{ab}$ uit, zonder dat $a$ of $b$ ooit over de lijn gaat.
- Een meelezer moet een **discrete logaritme** oplossen. Daar is geen snelle methode voor bekend.
- Diffie–Hellman zegt niet met wie je praat. Daarvoor zijn handtekeningen en certificaten nodig.`,
    },
  ],
};

const elliptisch: Lesson = {
  id: 'gt-elliptisch',
  title: 'Elliptische krommen',
  summary: 'De meetkunde achter moderne sleutels en handtekeningen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een nieuwe kromme',
      body: `Een **elliptische kromme** is de grafiek van een vergelijking

$$y^2 = x^3 + ax + b.$$

Het is geen ellips: de naam komt van berekeningen aan de omtrek van ellipsen, waarin zulke vergelijkingen opdoken. In de figuur staat $y^2 = x^3 - x + 1$. Omdat er $y^2$ staat, is de kromme symmetrisch in de $x$-as.`,
      widget: { type: 'kromme', props: { mode0: 'reeel' } },
    },
    {
      kind: 'input',
      question: 'Bereken $x^3 - x + 1$ voor $x = 3$.',
      mode: 'number',
      answer: 25,
      explain: '$27 - 3 + 1 = 25 = 5^2$. Dus $(3, 5)$ en $(3, -5)$ liggen op de kromme.',
    },
    {
      kind: 'learn',
      title: 'Punten optellen',
      body: `Op de kromme kun je punten **optellen**. Trek een lijn door $P$ en $Q$. Die snijdt de kromme nog in precies één punt. Spiegel dat punt in de $x$-as: het resultaat heet $P + Q$.

Een vreemde definitie, maar ze gedraagt zich als optellen: $P + Q = Q + P$, en $(P + Q) + R = P + (Q + R)$. Dat laatste is lastig om te bewijzen.

In de figuur staan $P = (0, 1)$ en $Q = (1, 1)$. Verschuif ze.`,
      widget: { type: 'kromme', props: { mode0: 'reeel' } },
    },
    {
      kind: 'choice',
      question: 'De lijn door $P = (0, 1)$ en $Q = (1, 1)$ is $y = 1$. Dan wordt $x^3 - x + 1 = 1$, met oplossingen $x = 0$, $1$ en $-1$. Wat is $P + Q$?',
      options: [
        { text: '$(-1, -1)$', correct: true, why: 'Het derde snijpunt is $(-1, 1)$. Spiegelen in de $x$-as geeft $(-1, -1)$.' },
        { text: '$(-1, 1)$', why: 'Dat is het derde snijpunt. Je moet het nog spiegelen.' },
        { text: '$(1, 2)$', why: 'Coördinaten optellen werkt hier niet: $(1, 2)$ ligt niet eens op de kromme.' },
      ],
      explain: 'Controle: $(-1)^3 - (-1) + 1 = 1 = (-1)^2$.',
    },
    {
      kind: 'learn',
      title: 'Het punt in het oneindige',
      body: `Wat als $Q$ het spiegelbeeld van $P$ is? Dan is de lijn verticaal en is er geen derde snijpunt. Daarom voeg je een extra punt $O$ toe, "in het oneindige": het punt waar alle verticale lijnen samenkomen.

- $P + (-P) = O$;
- $P + O = P$: $O$ speelt de rol van nul.

En $P + P$? Dan neem je de raaklijn in $P$. Schuif in de figuur $Q$ naar $P$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $P + O$?',
      options: [
        { text: '$P$', correct: true, why: '$O$ is het nulpunt van de optelling.' },
        { text: '$O$', why: 'Dan zou elk punt plus $O$ hetzelfde geven. $O$ gedraagt zich juist als $0$.' },
        { text: '$-P$', why: 'Dat is het punt dat je bij $P$ optelt om $O$ te krijgen.' },
      ],
      explain: 'Met $O$ erbij vormen de punten van de kromme een **groep**: je kunt optellen, er is een nul, en elk punt heeft een tegengestelde.',
    },
    {
      kind: 'learn',
      title: 'Modulo een priemgetal',
      body: `Voor geheimschrift gebruik je dezelfde formules, maar je rekent modulo een priemgetal. Dan blijven er maar eindig veel punten over.

In de figuur staat $y^2 = x^3 + 2x + 2$ modulo $17$: $18$ roosterpunten plus $O$. Begin bij $P = (5, 1)$ en tel steeds $P$ op. De veelvouden $2P, 3P, \\ldots$ springen alle kanten op.`,
      widget: { type: 'kromme', props: { mode0: 'mod' } },
    },
    {
      kind: 'input',
      question: 'Bereken $5^3 + 2 \\cdot 5 + 2 \\bmod 17$.',
      mode: 'number',
      answer: 1,
      explain: '$125 + 10 + 2 = 137 = 8 \\cdot 17 + 1$. En $1 = 1^2$, dus $(5, 1)$ ligt op de kromme.',
    },
    {
      kind: 'input',
      question: 'Schuif $k$ op. Voor welke $k$ is $kP$ voor het eerst gelijk aan $O$?',
      mode: 'number',
      answer: 19,
      explain: '$19P = O$. Daarna begint het weer: $20P = P$. Alle $19$ punten van de kromme zijn veelvouden van $P$.',
    },
    {
      kind: 'learn',
      title: 'Het moeilijke probleem',
      body: `Uit $P$ en $k$ bereken je $kP$ snel, met verdubbelen en optellen, net als bij snel machtsverheffen. Maar uit $P$ en $kP$ het getal $k$ terugvinden kan niemand snel: de **discrete logaritme op een elliptische kromme**.

Daarmee werkt Diffie–Hellman ook op krommen. Alice stuurt $aP$, Bob stuurt $bP$, en allebei berekenen ze $abP$.`,
    },
    {
      kind: 'choice',
      question: 'Alice heeft geheim $a$ en krijgt van Bob het punt $B = bP$. Wat rekent Alice uit?',
      options: [
        { text: '$aB$, en dat is $abP$', correct: true, why: 'Bob rekent $bA = baP$. Dat is hetzelfde punt.' },
        { text: '$A + B$', why: '$A + B = (a + b)P$. Dat kan iedereen uitrekenen die $A$ en $B$ ziet.' },
        { text: '$a + B$', why: 'Je kunt geen getal bij een punt optellen. Wel een punt een aantal keer bij zichzelf.' },
      ],
      explain: 'Dit heet ECDH: Diffie–Hellman met elliptische krommen.',
    },
    {
      kind: 'learn',
      title: 'Kleinere sleutels',
      body: `Neal Koblitz en Victor Miller stelden rond 1985, onafhankelijk van elkaar, voor om krommen te gebruiken. Het voordeel: de beste aanvallen op krommen zijn veel trager dan die op RSA. Een sleutel van $256$ bits op een kromme is ongeveer even veilig als een RSA-sleutel van $3072$ bits.

Je gebruikt krommen dagelijks: bij beveiligde websites, in berichtenapps als Signal en WhatsApp, en in Bitcoin, dat de kromme $y^2 = x^3 + 7$ gebruikt.`,
    },
    {
      kind: 'code',
      title: 'Punten optellen modulo p',
      body: 'Schrijf `optellen(P, Q, a, p)` voor de kromme $y^2 = x^3 + ax + b$ modulo $p$. Een punt is een paar `(x, y)`; `None` is het punt $O$. In de starter ontbreekt het verdubbelen.\n\nDe helling is $\\lambda = (y_2 - y_1)/(x_2 - x_1)$. Bij verdubbelen ($P = Q$) neem je de raaklijn: $\\lambda = (3x_1^2 + a)/(2y_1)$. Delen modulo $p$ is vermenigvuldigen met `pow(noemer, -1, p)`. Daarna is $x_3 = \\lambda^2 - x_1 - x_2$ en $y_3 = \\lambda(x_1 - x_3) - y_1$, allebei modulo $p$.',
      lang: 'python',
      starter: `def optellen(P, Q, a, p):
    if P is None:
        return Q
    if Q is None:
        return P
    x1, y1 = P
    x2, y2 = Q
    if x1 == x2 and (y1 + y2) % p == 0:
        return None
    if P == Q:
        return None   # raaklijn: nog te doen
    l = (y2 - y1) * pow(x2 - x1, -1, p) % p
    x3 = (l * l - x1 - x2) % p
    y3 = (l * (x1 - x3) - y1) % p
    return (x3, y3)

print(optellen((5, 1), (5, 1), 2, 17))
`,
      solution: `def optellen(P, Q, a, p):
    if P is None:
        return Q
    if Q is None:
        return P
    x1, y1 = P
    x2, y2 = Q
    if x1 == x2 and (y1 + y2) % p == 0:
        return None
    if P == Q:
        l = (3 * x1 * x1 + a) * pow(2 * y1, -1, p) % p
    else:
        l = (y2 - y1) * pow(x2 - x1, -1, p) % p
    x3 = (l * l - x1 - x2) % p
    y3 = (l * (x1 - x3) - y1) % p
    return (x3, y3)

print(optellen((5, 1), (5, 1), 2, 17))
`,
      tests: [
        { name: 'P + 2P = 3P', code: 'assert_equal(optellen((5, 1), (6, 3), 2, 17), (10, 6))' },
        { name: 'verdubbelen: 2P', code: 'assert_equal(optellen((5, 1), (5, 1), 2, 17), (6, 3))' },
        { name: 'P plus het spiegelbeeld', code: 'assert_equal(optellen((5, 1), (5, 16), 2, 17), None)' },
        { name: '19P = O', code: 'R = None\nfor k in range(19):\n    R = optellen(R, (5, 1), 2, 17)\nassert_equal(R, None)' },
      ],
      hint: 'Vervang `return None` bij `P == Q` door de helling van de raaklijn: `l = (3 * x1 * x1 + a) * pow(2 * y1, -1, p) % p`. Zet de gewone helling in een `else`, zodat de laatste drie regels voor beide gevallen gelden.',
      explain: 'Met deze ene functie, plus verdubbelen-en-optellen voor $kP$, heb je de kern van ECDH en van de handtekeningen die Bitcoin gebruikt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **elliptische kromme** is $y^2 = x^3 + ax + b$. Punten tel je op met een lijn en spiegelen; $O$ is het nulpunt.
- Modulo een priemgetal heeft de kromme eindig veel punten. $kP$ berekenen is snel, $k$ terugvinden uit $kP$ is moeilijk.
- Daarop rusten **ECDH** en moderne handtekeningen, met veel kortere sleutels dan RSA.`,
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
  lessons: [ggd, modulair, fermat, rsa, chinees, millerRabin, diffieHellman, elliptisch],
};
