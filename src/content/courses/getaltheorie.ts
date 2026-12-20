import type { Course } from '../../types';

export const getaltheorie: Course = {
  id: 'getaltheorie',
  track: 'wiskunde',
  title: 'Getaltheorie en cryptografie',
  tagline: 'Van het algoritme van Euclides tot de wiskunde achter elke beveiligde verbinding.',
  description: 'Getaltheorie heette eeuwenlang de zuiverste en nutteloosste tak van de wiskunde. Tot in 1977 bleek dat je er geheimschrift mee kunt bouwen waarbij iedereen mag weten hoe je versleutelt. In deze cursus bouw je stap voor stap alles op wat je nodig hebt om RSA zelf te programmeren: delers, de ggd, modulair rekenen, de kleine stelling van Fermat en snel machtsverheffen.',
  level: 'midden',
  art: 'clock',
  prereq: ['fundamenten'],
  lessons: [
    {
      id: 'gt-ggd',
      title: 'De grootste gemene deler',
      summary: 'Het oudste algoritme dat nog dagelijks draait.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Gemene delers',
          body: `De **grootste gemene deler** $\\gcd(a, b)$ — in het Nederlands $\\text{ggd}(a, b)$ — is het grootste getal dat zowel $a$ als $b$ deelt.

De delers van $84$ zijn $1, 2, 3, 4, 6, 7, 12, 14, 21, 28, 42, 84$. De delers van $36$ zijn $1, 2, 3, 4, 6, 9, 12, 18, 36$. Het grootste getal dat in beide lijstjes staat is $12$.

Voor kleine getallen werkt dat lijstje prima. Voor getallen van honderden cijfers — zoals in de cryptografie — is het hopeloos. We hebben iets beters nodig.`,
        },
        {
          kind: 'input',
          question: 'Wat is $\\text{ggd}(48, 180)$?',
          mode: 'number',
          answer: 12,
          hint: '$48 = 2^4 \\cdot 3$ en $180 = 2^2 \\cdot 3^2 \\cdot 5$.',
          explain: 'Neem van elk priemgetal de laagste macht die in beide voorkomt: $2^2 \\cdot 3 = 12$.',
        },
        {
          kind: 'learn',
          title: 'Het idee van Euclides',
          body: `Rond 300 v.Chr. beschreef Euclides een veel snellere methode. De sleutel:

$$\\text{ggd}(a, b) = \\text{ggd}(b,\\; a \\bmod b).$$

Hier is $a \\bmod b$ de rest bij deling van $a$ door $b$. Je herhaalt dit tot de rest $0$ is; het laatste getal dat niet nul is, is de ggd.

Meetkundig: hak van een rechthoek van $a \\times b$ steeds zo veel mogelijk vierkanten af. Het kleinste vierkant dat overblijft past precies, en de zijde daarvan is de ggd.`,
          widget: { type: 'euclid', props: { a0: 21, b0: 9 } },
        },
        {
          kind: 'choice',
          question: 'Waarom geldt $\\text{ggd}(a, b) = \\text{ggd}(b, r)$ als $a = qb + r$?',
          options: [
            { text: 'Elke gemene deler van $a$ en $b$ deelt ook $r = a - qb$, en omgekeerd deelt elke gemene deler van $b$ en $r$ ook $a = qb + r$', correct: true, why: 'Beide paren hebben dus precies dezelfde gemene delers — en daarmee dezelfde grootste.' },
            { text: 'Omdat $r$ kleiner is dan $b$', why: 'Dat verklaart waarom het algoritme stopt, niet waarom het klopt.' },
            { text: 'Omdat $q$ altijd $1$ is', why: '$q$ kan elk positief geheel getal zijn.' },
          ],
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
          explain: 'Elke regel deelt het vorige getal door de vorige rest. Na drie delingen ben je klaar, waar het lijstje met delers van $252$ al $18$ getallen telt.',
        },
        {
          kind: 'learn',
          title: 'Terugrekenen: de identiteit van Bézout',
          body: `Lees je de stappen van onder naar boven, dan kun je de ggd schrijven als combinatie van de twee getallen:

$$\\begin{aligned} 21 &= 105 - 2 \\cdot 42 \\\\ &= 105 - 2 \\cdot (252 - 2 \\cdot 105) \\\\ &= 5 \\cdot 105 - 2 \\cdot 252. \\end{aligned}$$

**Stelling (Bézout).** Voor alle gehele $a, b$ bestaan gehele $s, t$ met $sa + tb = \\text{ggd}(a, b)$.

Dit lijkt een curiositeit, maar het is precies wat je straks nodig hebt om in modulair rekenen te *delen* — en daarmee om een RSA-sleutel te maken.`,
        },
        {
          kind: 'input',
          question: 'Vind $t$ zodat $\\text{ggd}(17, 5) = 1 = 17 \\cdot (-2) + 5 \\cdot t$.',
          mode: 'number',
          answer: 7,
          explain: '$-34 + 5t = 1$ geeft $t = 7$. Controle: $-34 + 35 = 1$.',
        },
        {
          kind: 'choice',
          question: 'Voor welk paar getallen onder de $100$ heeft Euclides de **meeste** stappen nodig?',
          options: [
            { text: '$(89, 55)$ — twee opeenvolgende Fibonaccigetallen', correct: true, why: 'Elk quotiënt is $1$, dus de getallen krimpen zo langzaam mogelijk: $89, 55, 34, 21, 13, 8, 5, 3, 2, 1$.' },
            { text: '$(97, 2)$', why: 'Na één stap is de rest $1$ en ben je bijna klaar.' },
            { text: '$(99, 98)$', why: '$99 = 1 \\cdot 98 + 1$: twee stappen.' },
          ],
          explain: 'Stelling van Lamé (1844): het aantal stappen is hooguit ongeveer vijf keer het aantal decimalen van het kleinste getal. Euclides is dus razendsnel, ook voor getallen van honderden cijfers.',
        },
        {
          kind: 'code',
          title: 'Euclides in code',
          body: 'Schrijf `ggd(a, b)` met het algoritme van Euclides (zonder `math.gcd`), en `kgv(a, b)`, het kleinste gemene veelvoud. Gebruik dat $\\text{ggd}(a, b) \\cdot \\text{kgv}(a, b) = a \\cdot b$.',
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
          hint: 'Met tuple-toekenning `a, b = b, a % b` wissel je in één regel.',
          explain: 'Gebruik `//` voor het kgv: dat is gehele deling, zodat het antwoord een `int` blijft, ook voor getallen met honderden cijfers.',
        },
      ],
    },
    {
      id: 'gt-modulair',
      title: 'Rekenen met de klok',
      summary: 'Modulair rekenen: optellen, vermenigvuldigen en delen in een eindige wereld.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Congruentie',
          body: `Op een klok is $9 + 5 = 2$. Dat is **modulair rekenen** met modulus $12$: je kijkt alleen naar de rest na deling door $12$.

We schrijven $a \\equiv b \\pmod n$ (spreek uit: *$a$ is congruent met $b$ modulo $n$*) als $a$ en $b$ dezelfde rest geven bij deling door $n$ — oftewel: als $n$ een deler is van $a - b$.

$$\\begin{gathered} 14 \\equiv 2 \\pmod{12} \\\\ 100 \\equiv 1 \\pmod{9} \\\\ -1 \\equiv 6 \\pmod 7 \\end{gathered}$$`,
        },
        {
          kind: 'input',
          question: 'Het is 9 uur. Hoe laat is het over 100 uur (op een 12-uursklok)?',
          mode: 'number',
          answer: 1,
          unit: 'uur',
          explain: '$9 + 100 = 109 = 9 \\cdot 12 + 1$, dus $109 \\equiv 1 \\pmod{12}$.',
        },
        {
          kind: 'learn',
          title: 'Stappen rond de klok',
          body: `Begin bij $0$ en zet telkens $a$ stappen. Kom je overal langs?

Probeer verschillende waarden. Je ontdekt: je bezoekt **alle** $n$ getallen precies als $\\text{ggd}(a, n) = 1$. Anders bezoek je er maar $n / \\text{ggd}(a, n)$.`,
          widget: { type: 'modclock', props: { n0: 12, a0: 5, op0: 'add' } },
        },
        {
          kind: 'input',
          question: 'Met stappen van $4$ op een klok met $12$ posities: hoeveel verschillende posities bezoek je?',
          mode: 'number',
          answer: 3,
          explain: '$0, 4, 8, 0, \\ldots$ — dat zijn $12 / \\text{ggd}(4, 12) = 12 / 4 = 3$ posities.',
        },
        {
          kind: 'learn',
          title: 'Rekenregels',
          body: `Modulair rekenen is betrouwbaar omdat je op elk moment mag reduceren:

$$(a + b) \\bmod n = \\big((a \\bmod n) + (b \\bmod n)\\big) \\bmod n,$$

en net zo voor $-$ en $\\times$. Zo houd je de getallen klein, hoe groot de berekening ook is.

**De negenproef.** Omdat $10 \\equiv 1 \\pmod 9$, is elk getal modulo $9$ gelijk aan zijn cijfersom. Zo controleerden boekhouders eeuwenlang hun vermenigvuldigingen.`,
        },
        {
          kind: 'input',
          question: 'Wat is de rest van $1\\,234\\,567 \\times 89$ bij deling door $9$?',
          mode: 'number',
          answer: 8,
          hint: 'Reduceer eerst elk getal afzonderlijk via de cijfersom.',
          explain: 'Cijfersom van $1234567$ is $28 \\equiv 1$, van $89$ is $17 \\equiv 8$. Dus het product is $\\equiv 1 \\cdot 8 = 8 \\pmod 9$. (Het product is $109\\,876\\,463$, cijfersom $44 \\equiv 8$.)',
        },
        {
          kind: 'learn',
          title: 'Delen bestaat (soms)',
          body: `Delen door $a$ modulo $n$ betekent: vermenigvuldigen met een **inverse** $a^{-1}$, een getal met $a \\cdot a^{-1} \\equiv 1 \\pmod n$.

Modulo $7$ is $3 \\cdot 5 = 15 \\equiv 1$, dus $3^{-1} \\equiv 5$. Maar modulo $12$ heeft $4$ geen inverse: $4k$ is altijd $0$, $4$ of $8$.

**Stelling.** $a$ heeft een inverse modulo $n$ precies als $\\text{ggd}(a, n) = 1$. En Bézout geeft hem: uit $sa + tn = 1$ volgt $sa \\equiv 1 \\pmod n$.

Hieronder zie je vermenigvuldigen met $a$ als pijlen $k \\mapsto ak$. Is $\\text{ggd}(a, n) = 1$, dan komt in elk getal precies één pijl aan.`,
          widget: { type: 'modclock', props: { n0: 10, a0: 3, op0: 'mul' } },
        },
        {
          kind: 'input',
          question: 'Wat is de inverse van $4$ modulo $11$?',
          mode: 'number',
          answer: 3,
          explain: '$4 \\cdot 3 = 12 = 11 + 1 \\equiv 1 \\pmod{11}$.',
        },
        {
          kind: 'choice',
          question: 'Welke getallen hebben **geen** inverse modulo $12$?',
          multi: true,
          options: [
            { text: '$8$', correct: true, why: '$\\text{ggd}(8, 12) = 4$.' },
            { text: '$9$', correct: true, why: '$\\text{ggd}(9, 12) = 3$.' },
            { text: '$7$', why: '$7 \\cdot 7 = 49 = 4 \\cdot 12 + 1$: $7$ is zijn eigen inverse.' },
            { text: '$11$', why: '$11 \\equiv -1$, en $(-1)(-1) = 1$.' },
          ],
          explain: 'Modulo een **priemgetal** $p$ heeft elk getal $1, \\ldots, p - 1$ een inverse. Daarom rekent cryptografie zo graag modulo priemgetallen.',
        },
        {
          kind: 'code',
          title: 'Het Luhn-algoritme',
          body: `Het laatste cijfer van elke bankpas is een **controlecijfer**, berekend met het Luhn-algoritme (1954). Het vangt elke typefout in één cijfer:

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
          explain: 'Luhn vangt alle fouten in één cijfer en bijna alle verwisselingen van buurcijfers (behalve $09 \\leftrightarrow 90$). Het is geen beveiliging — alleen bescherming tegen typefouten.',
        },
      ],
    },
    {
      id: 'gt-fermat',
      title: 'Machten en de stelling van Fermat',
      summary: 'Waarom machten modulo een priemgetal altijd terugkeren naar 1 — en hoe je ze snel uitrekent.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'Machten draaien rond',
          body: `Bereken $3^0, 3^1, 3^2, \\ldots$ modulo $7$:

$$1,\\; 3,\\; 2,\\; 6,\\; 4,\\; 5,\\; 1,\\; 3,\\; \\ldots$$

Na zes stappen ben je terug bij $1$ en herhaalt alles zich. Speel met andere grondtallen en moduli.`,
          widget: { type: 'modclock', props: { n0: 7, a0: 3, op0: 'pow' } },
        },
        {
          kind: 'learn',
          title: 'De kleine stelling van Fermat',
          body: `**Stelling (Fermat, 1640).** Is $p$ priem en $p \\nmid a$, dan

$$a^{p-1} \\equiv 1 \\pmod p.$$

**Bewijs in drie regels.** Vermenigvuldigen met $a$ husselt de getallen $1, 2, \\ldots, p-1$ alleen door elkaar (want $a$ is inverteerbaar). Het product van alle getallen blijft dus gelijk:

$$(a \\cdot 1)(a \\cdot 2)\\cdots(a(p-1)) \\equiv 1 \\cdot 2 \\cdots (p-1).$$

Links staat $a^{p-1} \\cdot (p-1)!$. Deel beide kanten door $(p-1)!$ (dat mag, het is inverteerbaar modulo $p$) en je bent klaar. $\\blacksquare$`,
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
            { text: 'Nee: er bestaan samengestelde getallen die de test doorstaan', correct: true, why: 'Het kleinste voorbeeld met grondtal 2 is $341 = 11 \\cdot 31$: toch is $2^{340} \\equiv 1 \\pmod{341}$.' },
            { text: 'Ja, dat zegt de stelling van Fermat', why: 'Fermat zegt: priem ⇒ $a^{p-1} \\equiv 1$. Het omgekeerde is niet beweerd, en ook niet waar.' },
            { text: 'Ja, als $n$ oneven is', why: '$341$ is oneven en toch samengesteld.' },
          ],
          explain: 'Andersom werkt het wel: is $a^{n-1} \\not\\equiv 1$, dan is $n$ **zeker** samengesteld — zonder dat je één factor kent. Verfijningen hiervan (Miller–Rabin) testen getallen van honderden cijfers in milliseconden.',
        },
        {
          kind: 'learn',
          title: 'Snel machtsverheffen',
          body: `Voor RSA moet je dingen als $m^{65537} \\bmod n$ uitrekenen met $n$ van $600$ cijfers. Gewoon $65536$ keer vermenigvuldigen is te traag; eerst $m^{65537}$ uitrekenen en dan reduceren is onmogelijk (dat getal heeft miljoenen cijfers).

**Herhaald kwadrateren.** Schrijf de exponent binair. Bijvoorbeeld $13 = 1101_2 = 8 + 4 + 1$:

$$a^{13} = a^8 \\cdot a^4 \\cdot a^1, \\qquad a^2 = (a)^2,\\; a^4 = (a^2)^2,\\; a^8 = (a^4)^2.$$

Per bit van de exponent hooguit één kwadraat en één vermenigvuldiging — en na elke stap reduceer je modulo $n$, zodat de getallen nooit groter worden dan $n^2$.`,
        },
        {
          kind: 'choice',
          question: 'Ongeveer hoeveel vermenigvuldigingen kost $a^e \\bmod n$ met herhaald kwadrateren, als $e$ een getal van $2048$ bits is?',
          options: [
            { text: 'Hooguit ongeveer $4096$', correct: true, why: 'Per bit één kwadraat plus eventueel één vermenigvuldiging.' },
            { text: 'Ongeveer $2^{2048}$', why: 'Dat zou het naïeve aantal zijn: meer dan er atomen in het heelal zijn.' },
            { text: 'Ongeveer $2048^2$', why: 'Het aantal stappen groeit lineair in het aantal bits, niet kwadratisch.' },
          ],
        },
        {
          kind: 'code',
          title: 'Machten modulo n',
          body: 'Schrijf `machtmod(a, e, n)` die $a^e \\bmod n$ berekent met herhaald kwadrateren (zonder de ingebouwde `pow`). Loop door de bits van `e` van laag naar hoog: is het laagste bit $1$, vermenigvuldig dan het resultaat met `a`; kwadrateer daarna `a` en schuif `e` één bit op met `e //= 2`.',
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
          hint: 'Drie regels in de lus: een `if` op `e % 2`, het kwadraat van `a`, en `e //= 2`.',
          explain: 'De exponent $10^{30}$ heeft maar $100$ bits, dus je lus draait $100$ keer. Python’s ingebouwde `pow(a, e, n)` doet precies dit.',
        },
      ],
    },
    {
      id: 'gt-rsa',
      title: 'RSA: geheimschrift met een openbare sleutel',
      summary: 'Bouw het cryptosysteem dat het internet beveiligde, van sleutel tot ontsleuteling.',
      minutes: 18,
      steps: [
        {
          kind: 'learn',
          title: 'Een slot dat iedereen mag dichtklikken',
          body: `Klassieke versleuteling heeft één geheime sleutel voor versleutelen én ontsleutelen. Maar hoe spreek je die sleutel af met een webwinkel die je nooit hebt ontmoet?

In 1977 publiceerden Rivest, Shamir en Adleman een oplossing: een **openbare sleutel** waarmee iedereen een bericht kan versleutelen, en een **privésleutel** waarmee alleen jij het kunt ontsleutelen. Denk aan een open hangslot dat je uitdeelt: iedereen kan het dichtklikken, alleen jij hebt het sleuteltje.

Het berust op een asymmetrie:
- twee priemgetallen van $300$ cijfers vermenigvuldigen kost een fractie van een milliseconde;
- het product terug **ontbinden** kan voor zover bekend met geen enkele bestaande computer binnen redelijke tijd.`,
        },
        {
          kind: 'learn',
          title: 'Sleutels maken',
          body: `1. Kies twee grote priemgetallen $p$ en $q$ en bereken $n = pq$.
2. Bereken $\\varphi(n) = (p - 1)(q - 1)$.
3. Kies $e$ met $\\text{ggd}(e, \\varphi(n)) = 1$. In de praktijk vrijwel altijd $e = 65537$.
4. Bereken $d = e^{-1} \\bmod \\varphi(n)$ — met de uitgebreide Euclides.

**Openbaar:** $(n, e)$. **Geheim:** $d$ (en $p$, $q$).

Versleutelen en ontsleutelen zijn allebei één machtsverheffing:

$$c = m^e \\bmod n, \\qquad m = c^d \\bmod n.$$

We rekenen een speelgoedvoorbeeld door met $p = 5$ en $q = 11$.`,
        },
        {
          kind: 'input',
          question: 'Met $p = 5$ en $q = 11$: wat is $\\varphi(n)$?',
          mode: 'number',
          answer: 40,
          explain: '$n = 55$ en $\\varphi(n) = 4 \\cdot 10 = 40$: er zijn $40$ getallen onder de $55$ zonder gemeenschappelijke factor met $55$.',
        },
        {
          kind: 'input',
          question: 'Neem $e = 3$. Wat is $d = 3^{-1} \\bmod 40$?',
          mode: 'number',
          answer: 27,
          hint: 'Zoek een veelvoud van $40$ dat één minder is dan een veelvoud van $3$.',
          explain: '$3 \\cdot 27 = 81 = 2 \\cdot 40 + 1$. Dus de privésleutel is $d = 27$.',
        },
        {
          kind: 'input',
          question: 'Versleutel het bericht $m = 7$ met de openbare sleutel $(n, e) = (55, 3)$. Wat is $c$?',
          mode: 'number',
          answer: 13,
          explain: '$7^3 = 343 = 6 \\cdot 55 + 13$. Ontsleutelen: $13^{27} \\bmod 55 = 7$ — reken het na in het Lab met `pow(13, 27, 55)`.',
        },
        {
          kind: 'choice',
          question: 'Waarom geeft ontsleutelen het oorspronkelijke bericht terug?',
          options: [
            { text: 'Omdat $ed = 1 + k\\varphi(n)$, en volgens de stelling van Euler is $m^{\\varphi(n)} \\equiv 1$, dus $m^{ed} = m \\cdot (m^{\\varphi(n)})^k \\equiv m$', correct: true, why: 'Euler’s stelling veralgemeent Fermat naar elke modulus $n$: $m^{\\varphi(n)} \\equiv 1$ als $\\text{ggd}(m, n) = 1$. (Met de Chinese reststelling werkt het zelfs voor alle $m$.)' },
            { text: 'Omdat $d = 1/e$ als gewone breuk', why: '$d$ is een geheel getal; het is de inverse **modulo** $\\varphi(n)$.' },
            { text: 'Omdat $n$ priem is', why: '$n = pq$ is juist niet priem — anders kon iedereen $\\varphi(n) = n - 1$ uitrekenen.' },
          ],
        },
        {
          kind: 'choice',
          question: 'Een aanvaller kent alleen $(n, e)$. Wat is genoeg om $d$ te vinden?',
          options: [
            { text: 'De ontbinding $n = pq$', correct: true, why: 'Dan ken je $\\varphi(n) = (p-1)(q-1)$ en volgt $d$ met de uitgebreide Euclides, in een fractie van een seconde.' },
            { text: 'Het getal $e$ ontbinden', why: '$e$ is openbaar en meestal gewoon $65537$; dat helpt niet.' },
            { text: 'Eén versleuteld bericht onderscheppen', why: 'Daarmee alleen kom je niet aan $d$.' },
          ],
          explain: 'RSA met $n$ van $2048$ bits ($617$ cijfers) geldt als veilig tegen klassieke computers. Een grote kwantumcomputer zou $n$ met het algoritme van Shor wél kunnen ontbinden; daarom stapt de wereld over op *post-kwantum* cryptografie.',
        },
        {
          kind: 'learn',
          title: 'De uitgebreide Euclides',
          body: `Om $d$ te vinden heb je $s$ en $t$ nodig met $s \\cdot e + t \\cdot \\varphi = 1$. Houd tijdens Euclides naast elke rest bij hoe die rest uit de twee beginwaarden is opgebouwd:

| rest $r$ | $s$ (coëfficiënt van $e$) |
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
          hint: 'In de lus: `q = r0 // r1`, dan `r0, r1 = r1, r0 - q * r1` en precies hetzelfde voor `s0, s1`. Geef aan het eind `s0 % m` terug.',
          explain: 'Dit is "schoolboek-RSA". Echte implementaties voegen willekeurige opvulling toe (OAEP), want zonder opvulling geeft hetzelfde bericht altijd dezelfde versleuteling — en dat lekt informatie. Gebruik voor echte beveiliging dus altijd een beproefde bibliotheek.',
        },
      ],
    },
  ],
  planned: [
    { title: 'De Chinese reststelling', summary: 'Stelsels van congruenties, en waarom RSA er vier keer sneller van wordt.' },
    { title: 'Priemtesten: Miller–Rabin', summary: 'Waarschijnlijkheidsbewijzen dat een getal van 300 cijfers priem is.' },
    { title: 'Diffie–Hellman en discrete logaritmen', summary: 'Een geheim afspreken over een openbare lijn.' },
    { title: 'Elliptische krommen', summary: 'De meetkunde achter moderne sleutels en handtekeningen.' },
  ],
};
