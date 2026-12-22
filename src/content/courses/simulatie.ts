import type { Course, Lesson } from '../../types';

// Simuleren met toeval: pseudotoeval, Monte Carlo, wandelingen, epidemieën, cellulaire automaten, betrouwbaarheid.

const pseudo: Lesson = {
  id: 'si-pseudotoeval',
  title: 'Toeval uit een rekenmachine',
  summary: 'Pseudotoeval: voorspelbare getallen die er willekeurig uitzien.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een machine kan niet dobbelen',
      body: `Een computer doet precies wat je zegt. Elke keer weer. Dat is zijn kracht.

Maar hoe gooit zo'n machine dan een dobbelsteen? Er rolt niets. Er is geen lot, geen wind, geen trillende hand. Alleen sommen.

Het antwoord is slim en een beetje oneerlijk: hij maakt getallen die er **willekeurig uitzien**, maar het niet zijn.`,
    },
    {
      kind: 'learn',
      title: 'Het midden van een kwadraat',
      body: `Een van de eerste recepten kwam van John von Neumann, in de jaren veertig. Neem een getal van vier cijfers. Doe het in het kwadraat. Zorg dat er acht cijfers staan, en pak de **middelste vier**.

$$\\begin{gathered}1234^2 = 01\\,\\mathbf{5227}\\,56 \\\\ 5227^2 = 27\\,\\mathbf{3215}\\,29\\end{gathered}$$

Zo ga je door: $1234$, $5227$, $3215$, … Dat ziet er lekker rommelig uit.`,
    },
    {
      kind: 'input',
      question: '$3215^2 = 10336225$. Wat is het volgende getal?',
      mode: 'number',
      answer: 3362,
      explain: 'Haal links en rechts twee cijfers weg: $10\\,\\mathbf{3362}\\,25$.',
    },
    {
      kind: 'choice',
      question: 'Begin je met $2100$, dan krijg je $4100$, $8100$, $6100$ en dan weer $2100$. Wat is hier mis mee?',
      options: [
        { text: 'De rij draait in een rondje van vier', correct: true, why: 'Vanaf hier komt er nooit meer iets nieuws. Voor een simulatie met een miljoen worpen is dat waardeloos.' },
        { text: 'De getallen zijn te groot', why: 'Vier cijfers is precies wat we wilden.' },
        { text: 'Niets, dat is ook toeval', why: 'Als je na vier getallen precies weet wat er komt, is het geen toeval.' },
      ],
      explain: 'Elk recept met een vaste som en een beperkt aantal getallen komt ooit weer op dezelfde plek uit. De kunst is om dat rondje **heel lang** te maken.',
    },
    {
      kind: 'learn',
      title: 'Springen op een klok',
      body: `Een beter recept: vermenigvuldig, tel iets op, en neem de **rest** bij delen.

$$x \\to (5x + 3) \\bmod 16$$

Dan krijg je altijd een getal van $0$ tot en met $15$. Spring maar rond. Probeer daarna de andere sommen, en kijk hoeveel getallen je haalt.`,
      widget: { type: 'toevalsrad', props: {} },
    },
    {
      kind: 'input',
      question: 'Reken met $x \\to (5x + 3) \\bmod 16$. Wat komt er na $7$?',
      mode: 'number',
      answer: 6,
      hint: '$5 \\cdot 7 + 3 = 38$. Hoeveel blijft er over als je er zo vaak mogelijk $16$ afhaalt?',
      explain: '$38 - 32 = 6$.',
    },
    {
      kind: 'choice',
      question: 'De som $x + 1$ haalt ook alle zestien getallen. Waarom is dat toch een slechte dobbelsteen?',
      options: [
        { text: 'De volgorde $1, 2, 3, 4, \\ldots$ is meteen te raden', correct: true, why: 'Een lang rondje is nodig, maar niet genoeg. De sprongen moeten ook rommelig lijken.' },
        { text: 'Het rondje is te kort', why: 'Het rondje is juist het langst mogelijke: $16$.' },
        { text: 'Er komt nooit een $0$ voor', why: 'Na $15$ komt $16 \\bmod 16 = 0$.' },
      ],
      explain: 'Goede generatoren hebben een lang rondje **en** geen zichtbaar patroon.',
    },
    {
      kind: 'learn',
      title: 'Het zaad',
      body: `Het getal waarmee je begint heet het **zaad** (*seed*). Hetzelfde zaad geeft altijd dezelfde rij. Daarom heten deze getallen **pseudotoeval**: nep-toeval.

Dat klinkt als een nadeel, maar het is vaak een cadeau:

- gaat er iets mis in je simulatie, dan kun je **precies hetzelfde** nog eens laten gebeuren;
- een spel als Minecraft hoeft geen wereld op te slaan, alleen het zaad waaruit die groeit.`,
    },
    {
      kind: 'code',
      title: 'Bouw je eigen generator',
      body: 'Schrijf `reeks(zaad, n)`. Hij geeft een lijst met de eerste `n` getallen **na** het zaad, volgens $x \\to (5x + 3) \\bmod 16$. De rest reken je uit met `%`.',
      lang: 'python',
      starter: `def reeks(zaad, n):
    lijst = []
    x = zaad
    return lijst

print(reeks(1, 6))
`,
      solution: `def reeks(zaad, n):
    lijst = []
    x = zaad
    for _ in range(n):
        x = (5 * x + 3) % 16
        lijst.append(x)
    return lijst

print(reeks(1, 6))
`,
      tests: [
        { name: 'vanaf 1', code: 'assert_equal(reeks(1, 4), [8, 11, 10, 5])' },
        { name: 'hetzelfde zaad, dezelfde rij', code: 'assert_equal(reeks(7, 10), reeks(7, 10))\nassert_equal(reeks(7, 1), [6])' },
        { name: 'alle zestien getallen', code: 'assert_equal(sorted(reeks(0, 16)), list(range(16)))' },
      ],
      hint: 'In een lus: `x = (5 * x + 3) % 16`, en dan `lijst.append(x)`.',
      explain: 'Met grotere getallen is dit een echte, lang gebruikte generator. Bijvoorbeeld met rest bij delen door $2^{32}$.',
    },
    {
      kind: 'learn',
      title: 'Ziet er willekeurig uit. Is het niet.',
      body: `In de jaren zestig gebruikte bijna iedereen met een IBM-computer de generator **RANDU**. Losse getallen zagen er prima uit.

Neem ze nu eens per **drie**, en teken elk drietal als een punt in een kubus. Dat zou een egale wolk moeten zijn. Draai de kubus langzaam rond, en let op wat er rond $56°$ gebeurt.`,
      widget: { type: 'vlakken', props: {} },
    },
    {
      kind: 'choice',
      question: 'Wat zag je bij RANDU?',
      options: [
        { text: 'Alle punten liggen in een paar platte vlakken', correct: true, why: 'Het zijn er precies $15$. Wie twee getallen kent, houdt voor het derde bijna geen keus over.' },
        { text: 'De punten vormen een bol', why: 'Kijk nog eens rond $56°$: je ziet strakke strepen.' },
        { text: 'De wolk is overal even dicht', why: 'Dat is bij de goede generator zo.' },
      ],
      explain: 'Jaren aan wetenschappelijke simulaties werden hierdoor verdacht. De les: "ziet er willekeurig uit" is geen bewijs. Generatoren worden nu met tientallen statistische proeven getest.',
    },
    {
      kind: 'learn',
      title: 'Van 0 tot 1',
      body: `In Python gebruik je \`random.random()\`. Dat geeft een getal van $0$ tot $1$, en $1$ zelf komt nooit voor. Al het andere toeval **maak** je daaruit.

Een dobbelsteen? Vermenigvuldig met $6$, dan zit je tussen $0$ en $6$. Hak de cijfers achter de komma eraf, dan heb je $0$ tot en met $5$. Tel er $1$ bij op.

$$0{,}73 \\;\\to\\; 4{,}38 \\;\\to\\; 4 \\;\\to\\; 5$$`,
    },
    {
      kind: 'code',
      title: 'Van getal naar gebeurtenis',
      body: 'Je krijgt steeds een getal `u` van $0$ tot $1$. Schrijf `worp(u)`, die er een dobbelsteenworp van maakt. En schrijf `kies(u, kansen)` voor een oneerlijk rad: bij `kansen = [0.5, 0.3, 0.2]` geeft hij `0` als $u < 0{,}5$, `1` als $u$ in de volgende $0{,}3$ valt, en anders `2`.',
      lang: 'python',
      starter: `def worp(u):
    return 1

def kies(u, kansen):
    return 0

print(worp(0.73))
print(kies(0.6, [0.5, 0.3, 0.2]))
`,
      solution: `def worp(u):
    return int(u * 6) + 1

def kies(u, kansen):
    grens = 0
    for i, kans in enumerate(kansen):
        grens += kans
        if u < grens:
            return i
    return len(kansen) - 1

print(worp(0.73))
print(kies(0.6, [0.5, 0.3, 0.2]))
`,
      tests: [
        { name: 'dobbelsteen', code: 'assert_equal([worp(u) for u in (0, 0.1, 0.2, 0.4, 0.73, 0.999)], [1, 1, 2, 3, 5, 6])' },
        { name: 'rad', code: 'k = [0.5, 0.3, 0.2]\nassert_equal([kies(u, k) for u in (0.0, 0.49, 0.5, 0.79, 0.95)], [0, 0, 1, 1, 2])' },
        { name: 'ander rad', code: 'assert_equal([kies(u, [0.1, 0.1, 0.8]) for u in (0.05, 0.15, 0.5)], [0, 1, 2])' },
      ],
      hint: 'Voor `kies`: tel de kansen op tot je voorbij `u` bent.',
      explain: 'Uit één gelijkmatige stroom getallen tussen $0$ en $1$ kun je elk soort toeval maken.',
    },
    {
      kind: 'choice',
      question: 'Je wilt een wachtwoord laten bedenken. Is `random.random()` daar geschikt voor?',
      options: [
        { text: 'Nee, wie genoeg getallen ziet kan de rest uitrekenen', correct: true, why: 'Na $624$ opeenvolgende uitkomsten van $32$ bits ligt de generator van Python helemaal vast. Voor geheimen is er de module `secrets`.' },
        { text: 'Ja, toeval is toeval', why: 'Dit is **pseudo**toeval. Voor simulaties prima, voor geheimen niet.' },
      ],
      explain: 'Voor geheimen verzamelt een computer echt onvoorspelbare dingen: kleine storingen, tijdstippen, ruis in de elektronica.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een computer maakt **pseudotoeval**: een vaste som die rommelige getallen geeft.
- Hetzelfde **zaad** geeft dezelfde rij. Dat maakt een simulatie herhaalbaar.
- Een goede generator heeft een heel lang rondje en geen verborgen patroon.
- Uit getallen tussen $0$ en $1$ maak je elke kans die je wilt.
- Voor wachtwoorden gebruik je iets anders.`,
    },
  ],
};

const monteCarlo: Lesson = {
  id: 'si-monte-carlo',
  title: 'Monte Carlo',
  summary: 'π schatten door stippen te gooien, en hoe de fout krimpt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een zieke wiskundige speelt patience',
      body: `In $1946$ lag Stanisław Ulam ziek op bed en speelde patience. Hij vroeg zich af: hoe groot is de kans dat een spelletje uitkomt?

Hij probeerde het uit te rekenen. Veel te ingewikkeld. Toen bedacht hij: waarom speel ik niet gewoon **honderd keer**, en tel ik hoe vaak het lukt?

Met de eerste computers kon dat ineens duizenden keren. De methode kreeg de naam van een casino: **Monte Carlo**.`,
    },
    {
      kind: 'learn',
      title: 'Een schietschijf',
      body: `We oefenen met iets waarvan we het antwoord kennen. Teken een vierkant van $1$ bij $1$ met daarin een kwart van een cirkel met straal $1$.

De oppervlakte van het vierkant is $1$. Die van het kwart is $\\frac{\\pi}{4} \\approx 0{,}785$. Gooi je stippen op goed geluk, dan komt er dus ongeveer $78{,}5\\%$ in het kwart terecht.

Draai dat om: **tel** de stippen, en je weet $\\pi$.`,
      widget: { type: 'stippen', props: {} },
    },
    {
      kind: 'input',
      question: 'Van $1000$ stippen vallen er $790$ in de kwartcirkel. Wat is je schatting van $\\pi$?',
      mode: 'number',
      answer: 3.16,
      hint: 'Welk deel viel erin? Dat is ongeveer $\\frac{\\pi}{4}$.',
      explain: '$\\frac{790}{1000} = 0{,}79$, en $4 \\cdot 0{,}79 = 3{,}16$. Niet slecht voor wat gegooi.',
    },
    {
      kind: 'learn',
      title: 'Is een punt binnen?',
      body: `Een stip heeft een $x$ en een $y$ tussen $0$ en $1$. Zijn afstand tot de hoek volgt uit Pythagoras: $\\sqrt{x^2 + y^2}$.

Binnen de cirkel betekent: die afstand is kleiner dan $1$. De wortel kun je dan weglaten:

$$x^2 + y^2 < 1$$`,
    },
    {
      kind: 'code',
      title: 'Gooi de stippen',
      body: 'Schrijf `schat_pi(n)`. Gooi `n` stippen met `random.random()`, tel hoeveel er binnen vallen, en geef de schatting van $\\pi$.',
      lang: 'python',
      starter: `import random

def schat_pi(n):
    binnen = 0
    return 4 * binnen / n

print(schat_pi(10000))
`,
      solution: `import random

def schat_pi(n):
    binnen = 0
    for _ in range(n):
        x, y = random.random(), random.random()
        if x * x + y * y < 1:
            binnen += 1
    return 4 * binnen / n

print(schat_pi(10000))
`,
      tests: [
        { name: 'in de buurt van pi', code: 'random.seed(1)\nassert abs(schat_pi(20000) - 3.14159) < 0.06' },
        { name: 'ook met een ander zaad', code: 'random.seed(2)\nassert abs(schat_pi(20000) - 3.14159) < 0.06' },
        { name: 'veelvoud van 4/n', code: 'random.seed(3)\nv = schat_pi(10)\nassert abs(v * 10 / 4 - round(v * 10 / 4)) < 1e-9' },
      ],
      hint: 'Loop `n` keer. Trek `x` en `y`, en tel op als `x*x + y*y < 1`.',
      explain: 'Draai hem een paar keer. Het antwoord is elke keer net iets anders. Dat hoort erbij.',
    },
    {
      kind: 'learn',
      title: 'Hoe snel wordt het beter?',
      body: `Ga terug naar de figuur en kijk naar de onderste grafiek. De trechter van stippellijnen wordt smaller, maar steeds **trager**.

De vuistregel: de fout krimpt met de **wortel** van het aantal.

| stippen | fout is meestal onder |
| --- | --- |
| $100$ | $0{,}33$ |
| $10\\,000$ | $0{,}033$ |
| $1\\,000\\,000$ | $0{,}0033$ |

Honderd keer zoveel werk, tien keer zo precies.`,
    },
    {
      kind: 'input',
      question: 'Je wilt de fout **vier keer** zo klein maken. Hoeveel keer zoveel stippen heb je nodig?',
      mode: 'number',
      answer: 16,
      hint: 'De wortel van het aantal moet vier keer zo groot worden.',
      explain: '$\\sqrt{16} = 4$. Zestien keer zoveel stippen dus.',
    },
    {
      kind: 'choice',
      question: 'Is dit een goede manier om $\\pi$ op tien cijfers nauwkeurig te vinden?',
      options: [
        { text: 'Nee, daarvoor heb je ongeveer $10^{20}$ stippen nodig', correct: true, why: 'Voor elk extra cijfer honderd keer zoveel. Met een goede reeks heb je tien cijfers in een oogwenk.' },
        { text: 'Ja, het klopt steeds beter', why: 'Het wordt wel beter, maar veel te langzaam.' },
      ],
      explain: 'Monte Carlo is een **bijl**, geen scalpel. Je pakt hem als er geen mooie formule is.',
    },
    {
      kind: 'learn',
      title: 'Het recept',
      body: `Waar is de bijl wel goed voor? Voor vragen als deze:

> In elk pak ontbijtgranen zit een van $6$ verschillende plaatjes. Hoeveel pakken moet je gemiddeld kopen voor je ze **alle zes** hebt?

Een formule bedenken is lastig. Naspelen is makkelijk. Het recept is altijd hetzelfde:

1. Speel het **één keer** na.
2. Herhaal dat **heel vaak**.
3. Neem het **gemiddelde**.`,
    },
    {
      kind: 'code',
      title: 'Plaatjes sparen',
      body: 'Schrijf `spaar(soorten)`: koop pakken tot je alle plaatjes hebt, en geef het aantal pakken. Een plaatje trek je met `random.randrange(soorten)`. Schrijf dan `gemiddeld(soorten, keer)`, die `spaar` zo vaak herhaalt en het gemiddelde geeft.',
      lang: 'python',
      starter: `import random

def spaar(soorten):
    gezien = set()
    pakken = 0
    return pakken

def gemiddeld(soorten, keer):
    return 0

print(gemiddeld(6, 2000))
`,
      solution: `import random

def spaar(soorten):
    gezien = set()
    pakken = 0
    while len(gezien) < soorten:
        gezien.add(random.randrange(soorten))
        pakken += 1
    return pakken

def gemiddeld(soorten, keer):
    return sum(spaar(soorten) for _ in range(keer)) / keer

print(gemiddeld(6, 2000))
`,
      tests: [
        { name: 'één soort: één pak', code: 'assert_equal(spaar(1), 1)' },
        { name: 'nooit minder dan het aantal soorten', code: 'random.seed(1)\nassert min(spaar(6) for _ in range(500)) >= 6' },
        { name: 'gemiddeld bijna vijftien', code: 'random.seed(2)\nassert abs(gemiddeld(6, 5000) - 14.7) < 0.5' },
        { name: 'twee soorten: gemiddeld drie', code: 'random.seed(3)\nassert abs(gemiddeld(2, 5000) - 3) < 0.15' },
      ],
      hint: 'Een `while` zolang `len(gezien) < soorten`. Een `set` onthoudt elk plaatje maar één keer.',
      explain: 'Gemiddeld $14{,}7$ pakken. Het laatste plaatje kost alleen al gemiddeld zes pakken.',
    },
    {
      kind: 'learn',
      title: 'Oppervlakte door te proeven',
      body: `Zo reken je ook de oppervlakte onder een grillige grafiek uit. Prik op willekeurige plekken, meet de **hoogte**, en neem het gemiddelde.

$$\\text{oppervlakte} \\approx \\text{gemiddelde hoogte} \\times \\text{breedte}$$

In één dimensie zijn er slimmere manieren. Maar bij tientallen dimensies tegelijk, zoals in de natuurkunde en de bankwereld, wint prikken het van alles.`,
    },
    {
      kind: 'input',
      question: 'Je prikt tussen $x = 0$ en $x = 4$. De gemiddelde hoogte is $2{,}5$. Hoe groot is de oppervlakte ongeveer?',
      mode: 'number',
      answer: 10,
      explain: '$2{,}5 \\times 4 = 10$.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Monte Carlo**: speel het na, heel vaak, en neem het gemiddelde.
- De fout krimpt met de **wortel** van het aantal: honderd keer zoveel werk voor één extra cijfer.
- Gebruik het als een formule te lastig is, niet als er een goede formule bestaat.`,
    },
  ],
};

const wandeling: Lesson = {
  id: 'si-wandeling',
  title: 'De dronkenmanswandeling',
  summary: 'Willekeurige stappen, en hoe ver je gemiddeld komt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Van de lantaarnpaal',
      body: `Iemand heeft te veel gedronken en houdt zich vast aan een lantaarnpaal. Dan begint het lopen. Bij elke stap is het een gok: naar links of naar rechts, allebei even waarschijnlijk.

Waar is die persoon na $100$ stappen? Denk er even over na voordat je verder gaat.`,
    },
    {
      kind: 'choice',
      question: 'Naar links telt als $-1$, naar rechts als $+1$. Wat is de **gemiddelde** plek na $100$ stappen, als je het heel vaak herhaalt?',
      options: [
        { text: '$0$, de lantaarnpaal zelf', correct: true, why: 'Links en rechts zijn even waarschijnlijk. Voor elke wandeling naar rechts is er een gespiegelde naar links.' },
        { text: '$50$', why: 'Dat zou betekenen dat rechts vaker voorkomt.' },
        { text: '$100$', why: 'Dan moet elke stap toevallig naar rechts gaan. Vrijwel onmogelijk.' },
      ],
      explain: 'Maar let op: "gemiddeld bij de paal" is iets anders dan "**dicht** bij de paal". Van twee mensen, één op $-10$ en één op $+10$, is het gemiddelde ook $0$.',
    },
    {
      kind: 'learn',
      title: 'Meet de afstand',
      body: `We willen weten hoe **ver** je komt, naar welke kant dan ook. Daarvoor kwadrateren we de plek. Dan verdwijnt het minteken.

Na twee stappen zijn er vier even waarschijnlijke routes:

| route | plek | kwadraat |
| --- | --- | --- |
| links, links | $-2$ | $4$ |
| links, rechts | $0$ | $0$ |
| rechts, links | $0$ | $0$ |
| rechts, rechts | $2$ | $4$ |

Gemiddeld kwadraat: $\\frac{4 + 0 + 0 + 4}{4} = 2$.`,
    },
    {
      kind: 'input',
      question: 'Na drie stappen zijn er acht routes. Twee eindigen op afstand $3$, en zes op afstand $1$. Wat is het gemiddelde **kwadraat**?',
      mode: 'number',
      answer: 3,
      explain: '$\\frac{2 \\cdot 9 + 6 \\cdot 1}{8} = \\frac{24}{8} = 3$. Twee stappen gaf $2$, drie stappen geeft $3$. Zie je het patroon?',
    },
    {
      kind: 'learn',
      title: 'Elke stap telt er één bij op',
      body: `Stel dat je op plek $x$ staat. Na de volgende stap sta je op $x + 1$ of $x - 1$. Het gemiddelde van die twee kwadraten is

$$\\frac{(x+1)^2 + (x-1)^2}{2} = x^2 + 1$$

De stukken $+2x$ en $-2x$ vallen weg. Waar je ook staat: elke stap maakt het gemiddelde kwadraat precies **één** groter. Na $n$ stappen is het dus $n$.

De typische afstand is dan de wortel: $\\sqrt{n}$.`,
    },
    {
      kind: 'input',
      question: 'Een stap is $1$ meter. Hoe ver van de paal is iemand typisch na $10\\,000$ stappen?',
      mode: 'number',
      answer: 100,
      unit: 'meter',
      explain: '$\\sqrt{10000} = 100$. Tien kilometer gelopen, en maar honderd meter opgeschoten.',
    },
    {
      kind: 'learn',
      title: 'Op een plein',
      body: `Op een plein kun je vier kanten op. Dezelfde regel geldt: de typische afstand is $\\sqrt{n}$.

Kijk eerst naar één wandelaar. Druk een paar keer op "Opnieuw": elke keer een ander verhaal. Zet er dan $300$ neer en schuif aan de stappen. Het toeval van één wordt de **regelmaat** van velen.`,
      widget: { type: 'dronkaard', props: {} },
    },
    {
      kind: 'choice',
      question: 'De wolk van $300$ wandelaars heeft een bepaalde grootte na $100$ stappen. Wanneer is hij twee keer zo groot?',
      widget: { type: 'dronkaard', props: { crowd: true } },
      options: [
        { text: 'Na $400$ stappen', correct: true, why: '$\\sqrt{400} = 20$, en dat is twee keer $\\sqrt{100} = 10$.' },
        { text: 'Na $200$ stappen', why: '$\\sqrt{200} \\approx 14$. Dat is nog lang geen $20$.' },
        { text: 'Na $1000$ stappen', why: '$\\sqrt{1000} \\approx 32$. Dat is al ruim drie keer zo groot.' },
      ],
      explain: 'Twee keer zo ver kost **vier** keer zoveel tijd. Dezelfde wortel als bij Monte Carlo, en dat is geen toeval: de fout daar is zelf een soort wandeling.',
    },
    {
      kind: 'code',
      title: 'Laat ze lopen',
      body: 'Schrijf `wandel(n)`: begin op `0` en doe `n` stappen van $+1$ of $-1$ met `random.choice([-1, 1])`. Geef de eindplek. Schrijf dan `gemiddeld_kwadraat(n, keer)`.',
      lang: 'python',
      starter: `import random

def wandel(n):
    plek = 0
    return plek

def gemiddeld_kwadraat(n, keer):
    return 0

print(gemiddeld_kwadraat(25, 2000))
`,
      solution: `import random

def wandel(n):
    plek = 0
    for _ in range(n):
        plek += random.choice([-1, 1])
    return plek

def gemiddeld_kwadraat(n, keer):
    return sum(wandel(n) ** 2 for _ in range(keer)) / keer

print(gemiddeld_kwadraat(25, 2000))
`,
      tests: [
        { name: 'even stappen: even plek', code: 'random.seed(1)\nassert all(wandel(10) % 2 == 0 for _ in range(200))' },
        { name: 'nooit verder dan n', code: 'random.seed(2)\nassert all(abs(wandel(5)) <= 5 for _ in range(200))\nassert any(wandel(5) < 0 for _ in range(200))\nassert any(wandel(5) > 0 for _ in range(200))' },
        { name: 'gemiddeld kwadraat is ongeveer n', code: 'random.seed(3)\nassert abs(gemiddeld_kwadraat(25, 5000) - 25) < 3' },
      ],
      hint: 'In een lus: `plek += random.choice([-1, 1])`. Vergeet het kwadraat niet: `wandel(n) ** 2`.',
      explain: 'Het klopt: ongeveer $25$ na $25$ stappen.',
    },
    {
      kind: 'learn',
      title: 'Kom je ooit terug?',
      body: `George Pólya bewees in $1921$ iets verrassends. Loop je eindeloos door, dan kom je op een **lijn** en op een **plein** zeker ooit weer bij het begin.

Maar in de **ruimte**, waar je ook omhoog en omlaag kunt, is die kans maar ongeveer $34\\%$.

Een wiskundige grap vat het samen: een dronken mens vindt altijd de weg naar huis, een dronken vogel kan voorgoed verdwalen.`,
    },
    {
      kind: 'learn',
      title: 'Dansende stofjes',
      body: `In $1827$ zag de plantkundige Robert Brown door zijn microscoop korreltjes in water die onrustig heen en weer schokten. Ze leefden niet. Wat duwde ze dan?

Albert Einstein liet in $1905$ zien dat het watermoleculen zijn die van alle kanten tegen het korreltje botsen. Een willekeurige wandeling dus. Uit hoe ver de korreltjes komen kon men berekenen hoe groot moleculen zijn. Het was een van de sterkste bewijzen dat **atomen bestaan**.`,
    },
    {
      kind: 'choice',
      question: 'In een kamer zonder tocht verspreidt geur zich als een willekeurige wandeling. Na $1$ minuut ruik je het op $10$ cm. Wanneer ongeveer op $1$ meter?',
      options: [
        { text: 'Na ongeveer $100$ minuten', correct: true, why: 'Tien keer zo ver kost $10^2 = 100$ keer zoveel tijd.' },
        { text: 'Na $10$ minuten', why: 'Dat zou gelden als de geur rechtdoor liep.' },
        { text: 'Na $1000$ minuten', why: 'Tien keer zo ver kost honderd keer zoveel tijd, niet duizend.' },
      ],
      explain: 'In het echt gaat het sneller, want er is bijna altijd wat luchtstroming. Daarom roer je ook in je koffie.',
    },
    {
      kind: 'learn',
      title: 'De speler en het casino',
      body: `Ook je geld kan zo wandelen. Je hebt $10$ euro en speelt een **eerlijk** spel: steeds $1$ euro winst of verlies. Je stopt bij $100$ euro, of als je blut bent.

Hoe groot is de kans dat je de $100$ haalt? Precies

$$\\frac{\\text{wat je hebt}}{\\text{waar je heen wilt}} = \\frac{10}{100} = 10\\%$$

En dat was een eerlijk spel. In een casino is het nooit helemaal eerlijk, en dan daalt die kans razendsnel.`,
    },
    {
      kind: 'input',
      question: 'Je begint met $30$ euro en stopt bij $50$ euro of bij $0$. Hoeveel procent kans heb je bij een eerlijk spel om de $50$ te halen?',
      mode: 'number',
      answer: 60,
      unit: '%',
      explain: '$\\frac{30}{50} = 60\\%$. Controleer met het gemiddelde: $60\\%$ van $50$ is $30$. Precies wat je al had. Een eerlijk spel maakt je gemiddeld niet rijker of armer.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **willekeurige wandeling** blijft gemiddeld waar hij begon, maar drijft wel weg.
- Elke stap telt $1$ op bij het gemiddelde kwadraat. De typische afstand is dus $\\sqrt{n}$.
- Twee keer zo ver kost vier keer zoveel tijd.
- Het zit overal: in stofjes, geuren, beurskoersen en kansspelen.`,
    },
  ],
};

const epidemie: Lesson = {
  id: 'si-epidemie',
  title: 'Een epidemie simuleren',
  summary: 'Vatbaar, besmet, hersteld: het SIR-model in stappen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Drie hokjes',
      body: `Er gaat een virus rond. Hoe loopt dat af? In $1927$ bedachten Kermack en McKendrick een model dat nog steeds de basis is. Stop iedereen in een van drie hokjes:

- **vatbaar** (S): kan het nog krijgen;
- **ziek** (I): heeft het en geeft het door;
- **hersteld** (R): heeft het gehad en is beschermd.

Mensen schuiven maar één kant op: van S naar I naar R.`,
    },
    {
      kind: 'learn',
      title: 'Een dorp',
      body: `Vierhonderd mensen, één zieke. Elke ronde ontmoet een zieke vier willekeurige mensen, en steekt een deel van hen aan. Druk op "Speel af".

Begin daarna een paar keer **opnieuw**, met dezelfde instellingen. Loopt het altijd hetzelfde af?`,
      widget: { type: 'dorp', props: {} },
    },
    {
      kind: 'choice',
      question: 'Elke zieke steekt gemiddeld $1{,}5$ mensen aan, en toch dooft de ziekte soms meteen uit. Hoe kan dat?',
      options: [
        { text: 'Gemiddeld $1{,}5$ betekent ook: soms $0$', correct: true, why: 'Steekt de eerste zieke toevallig niemand aan, dan is het klaar. In dit dorp dooft het in ongeveer $29\\%$ van de gevallen vroeg uit.' },
        { text: 'De figuur is kapot', why: 'Dit hoort zo. Toeval is het sterkst als er weinig zieken zijn.' },
        { text: 'Er waren te weinig vatbare mensen', why: 'Aan het begin is bijna iedereen vatbaar.' },
      ],
      explain: 'Aan het begin regeert het **toeval**. Zijn er eenmaal honderden zieken, dan regeert het **gemiddelde**.',
    },
    {
      kind: 'learn',
      title: 'Het beroemde getal R₀',
      body: `$R_0$ (zeg: "R nul") is het aantal mensen dat één zieke gemiddeld aansteekt als **iedereen nog vatbaar** is.

- $R_0 < 1$: elke groep zieken is kleiner dan de vorige. Het dooft uit.
- $R_0 > 1$: elke groep is groter. Het groeit als een sneeuwbal.

Voor griep ligt $R_0$ meestal ergens tussen $1$ en $2$. Voor mazelen wordt vaak $12$ tot $18$ genoemd.`,
    },
    {
      kind: 'input',
      question: 'Elke zieke steekt er precies $3$ aan. Er begint er één. Hoeveel nieuwe zieken zijn er in de **vierde** ronde daarna?',
      mode: 'number',
      answer: 81,
      explain: '$3$, $9$, $27$, $81$. Dat is $3^4$.',
    },
    {
      kind: 'learn',
      title: 'De som van één dag',
      body: `Voor een hele stad volgen we geen losse mensen, maar alleen de **aantallen**. Neem $N = 1000$ mensen.

Een zieke zou per dag $b$ mensen aansteken als iedereen vatbaar was. Maar slechts een deel $\\frac{S}{N}$ is dat nog. Alle zieken samen geven dus

$$\\text{nieuw ziek} = b \\cdot I \\cdot \\frac{S}{N}$$

En elke dag geneest een deel $g$ van de zieken: $\\text{beter} = g \\cdot I$.`,
    },
    {
      kind: 'input',
      question: 'Er zijn $1000$ mensen, waarvan $500$ vatbaar en $40$ ziek. Verder is $b = 0{,}3$. Hoeveel nieuwe zieken komen er deze dag bij?',
      mode: 'number',
      answer: 6,
      explain: '$0{,}3 \\cdot 40 \\cdot \\frac{500}{1000} = 12 \\cdot 0{,}5 = 6$. De helft van de besmettingen "mislukt", omdat die mensen het al gehad hebben.',
    },
    {
      kind: 'code',
      title: 'Eén dag vooruit',
      body: 'Schrijf `dag(S, I, R, b, g)` die de drie nieuwe aantallen teruggeeft. Reken eerst `nieuw` en `beter` uit met de **oude** aantallen, en schuif daarna. Schrijf ook `piek(b, g)`: begin met `S, I, R = 999, 1, 0`, reken $200$ dagen door en geef het hoogste aantal zieken, afgerond met `round`.',
      lang: 'python',
      starter: `def dag(S, I, R, b, g):
    N = S + I + R
    return S, I, R

def piek(b, g):
    S, I, R = 999, 1, 0
    hoogste = I
    return round(hoogste)

print(piek(0.4, 0.1))
print(piek(0.2, 0.1))
`,
      solution: `def dag(S, I, R, b, g):
    N = S + I + R
    nieuw = b * I * S / N
    beter = g * I
    return S - nieuw, I + nieuw - beter, R + beter

def piek(b, g):
    S, I, R = 999, 1, 0
    hoogste = I
    for _ in range(200):
        S, I, R = dag(S, I, R, b, g)
        hoogste = max(hoogste, I)
    return round(hoogste)

print(piek(0.4, 0.1))
print(piek(0.2, 0.1))
`,
      tests: [
        { name: 'één dag', code: 'S, I, R = dag(500, 40, 460, 0.3, 0.1)\nassert_equal(round(S, 6), 494)\nassert_equal(round(I, 6), 42)\nassert_equal(round(R, 6), 464)' },
        { name: 'niemand verdwijnt', code: 'assert_equal(round(sum(dag(700, 200, 100, 0.5, 0.2)), 6), 1000)' },
        { name: 'hoge piek', code: 'assert_equal(piek(0.4, 0.1), 424)' },
        { name: 'lage piek', code: 'assert_equal(piek(0.2, 0.1), 158)' },
        { name: 'geen uitbraak', code: 'assert_equal(piek(0.05, 0.1), 1)' },
      ],
      hint: 'Uit S gaat `nieuw` weg. Bij I komt `nieuw` bij en gaat `beter` weg. Bij R komt `beter` bij.',
      explain: 'Half zoveel besmettingen per dag, en de piek is veel minder dan de helft: $158$ in plaats van $424$.',
    },
    {
      kind: 'learn',
      title: 'De golf',
      body: `Hier zijn dezelfde sommen, getekend. Blauw is vatbaar, rood is ziek, grijs is hersteld.

De ziekte houdt niet op omdat iedereen hem gehad heeft. Hij keert om zodra een zieke gemiddeld nog maar **één** ander aansteekt, omdat te veel mensen al beschermd zijn. Schuif aan de besmettingen en kijk naar de piek én naar de stippellijn.`,
      widget: { type: 'epidemie', props: {} },
    },
    {
      kind: 'choice',
      question: 'Zet de besmettingen van $0{,}40$ naar $0{,}20$ per dag. Wat gebeurt er met de golf?',
      widget: { type: 'epidemie', props: {} },
      options: [
        { text: 'Hij wordt lager, komt later, en er worden minder mensen ziek', correct: true, why: 'De piek gaat van $424$ op dag $30$ naar $158$ op dag $70$. En in totaal van ongeveer $985$ naar $803$ zieken.' },
        { text: 'Hij wordt lager, maar komt even snel', why: 'Kijk naar de dag van de piek: die schuift ver op.' },
        { text: 'Er verandert weinig', why: 'De piek wordt bijna drie keer zo laag.' },
      ],
      explain: 'Dit is "de curve afvlakken". Met minder contacten past de golf (bijna) onder de lijn van het ziekenhuis.',
    },
    {
      kind: 'learn',
      title: 'Genoeg mensen beschermd',
      body: `Stel $R_0 = 4$. Een zieke zou $4$ mensen aansteken. Is $75\\%$ al beschermd, dan mislukken er gemiddeld drie van de vier pogingen. Er blijft $1$ over, en de ziekte groeit niet meer.

Zo'n drempel heet **groepsimmuniteit**:

$$1 - \\frac{1}{R_0}$$

Controleer het in de figuur: zet de besmettingen op $0{,}40$ en schuif "vooraf immuun" naar $75\\%$.`,
      widget: { type: 'epidemie', props: {} },
    },
    {
      kind: 'input',
      question: 'Voor mazelen nemen we $R_0 = 15$. Hoeveel procent van de mensen moet dan minstens beschermd zijn? Rond af op een heel getal.',
      mode: 'number',
      answer: 93,
      tolerance: 0.006,
      unit: '%',
      explain: '$1 - \\frac{1}{15} \\approx 0{,}933$. Daarom mikken landen voor mazelen op een vaccinatiegraad van $95\\%$.',
    },
    {
      kind: 'choice',
      multi: true,
      question: 'Wat laat dit model weg? Kies alles wat klopt.',
      options: [
        { text: 'Mensen gaan hun gedrag aanpassen als ze bang worden', correct: true, why: 'In het model blijft $b$ altijd gelijk. In het echt verandert die elke week.' },
        { text: 'Je ontmoet je familie vaker dan een onbekende', correct: true, why: 'Het model husselt iedereen elke dag door elkaar.' },
        { text: 'Bescherming kan na een tijd verdwijnen', correct: true, why: 'Uit het hokje R komt niemand meer terug.' },
        { text: 'Hoe meer mensen beschermd zijn, hoe minder snel het gaat', why: 'Dat zit er juist wel in: daarvoor is de breuk $\\frac{S}{N}$.' },
      ],
      explain: 'De statisticus George Box zei het zo: alle modellen zijn fout, maar sommige zijn nuttig. Een simpel model geeft geen voorspelling op de dag nauwkeurig. Het laat zien **waarom** iets gebeurt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Het **SIR-model** schuift mensen van vatbaar naar ziek naar hersteld.
- $R_0$ bepaalt of een ziekte uitdooft of groeit.
- De golf keert als een zieke nog gemiddeld één ander aansteekt.
- Met een deel $1 - \\frac{1}{R_0}$ beschermd komt er geen golf.
- Bij weinig zieken telt het toeval, bij veel zieken het gemiddelde.`,
    },
  ],
};

const automaten: Lesson = {
  id: 'si-automaten',
  title: 'Cellulaire automaten',
  summary: 'Conways Game of Life: leven uit een paar regels.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Vakjes die op hun buren letten',
      body: `Een zwerm spreeuwen heeft geen leider. Een file ontstaat zonder dat iemand hem bedenkt. Hoe komt er patroon uit losse deeltjes die alleen op hun **buren** letten?

Het simpelste model daarvan is een **cellulaire automaat**. Een rooster met vakjes. Elk vakje staat aan of uit. En elke tel kijkt elk vakje alleen naar zijn buren om te bepalen wat het wordt.`,
    },
    {
      kind: 'learn',
      title: 'Eén rij',
      body: `We beginnen met één rij vakjes. Een vakje kijkt naar drie dingen: zijn linkerbuur, zichzelf, en zijn rechterbuur. Dat zijn $2 \\cdot 2 \\cdot 2 = 8$ mogelijke situaties. De acht tegeltjes hieronder zeggen wat het vakje in elke situatie wordt.

De nieuwe rij tekenen we **onder** de oude. Schuif het aantal rijen van $1$ omhoog en zie het patroon groeien.`,
      widget: { type: 'regelrij', props: { r0: 90 } },
    },
    {
      kind: 'choice',
      question: 'Regel $90$ zegt: het vakje wordt aan als **precies één** van de twee buren aan staat. De rij is `0 1 1 0 0`. Wat wordt het middelste vakje?',
      options: [
        { text: 'Aan', correct: true, why: 'Links van het midden staat een $1$, rechts een $0$. Dat is er precies één.' },
        { text: 'Uit', why: 'Kijk naar de buren van het middelste vakje: links $1$, rechts $0$.' },
      ],
      explain: 'Uit die ene zin groeit de driehoek van Sierpiński, een figuur die uit kopieën van zichzelf bestaat.',
    },
    {
      kind: 'input',
      question: 'Er zijn acht situaties, en voor elke situatie kies je aan of uit. Hoeveel verschillende regels zijn er?',
      mode: 'number',
      answer: 256,
      explain: '$2^8 = 256$. Daarom hebben ze nummers van $0$ tot en met $255$. Het nummer is gewoon de rij van acht antwoorden, gelezen als tweetallig getal.',
    },
    {
      kind: 'learn',
      title: 'Van saai tot chaos',
      body: `Probeer de vier knoppen onder de figuur.

- **Regel 250**: een keurig schaakbord. Saai.
- **Regel 90**: een ingewikkeld patroon, maar regelmatig.
- **Regel 30**: chaos. De middelste kolom ziet er zo willekeurig uit dat hij als toevalsgenerator is gebruikt.
- **Regel 110**: orde en chaos door elkaar. Men heeft bewezen dat je er **elke** berekening mee kunt doen.`,
      widget: { type: 'regelrij', props: { r0: 30 } },
    },
    {
      kind: 'code',
      title: 'De volgende rij',
      body: 'Schrijf `volgende(rij)` voor regel $90$: een vakje wordt `1` als precies één van zijn twee buren `1` is, en anders `0`. Buiten de rij is alles `0`. Geef een nieuwe lijst terug.',
      lang: 'python',
      starter: `def volgende(rij):
    return rij

rij = [0, 0, 0, 0, 1, 0, 0, 0, 0]
for _ in range(5):
    print("".join(".#"[v] for v in rij))
    rij = volgende(rij)
`,
      solution: `def volgende(rij):
    breed = [0] + rij + [0]
    return [1 if breed[i - 1] != breed[i + 1] else 0 for i in range(1, len(rij) + 1)]

rij = [0, 0, 0, 0, 1, 0, 0, 0, 0]
for _ in range(5):
    print("".join(".#"[v] for v in rij))
    rij = volgende(rij)
`,
      tests: [
        { name: 'eerste stap', code: 'assert_equal(volgende([0, 0, 1, 0, 0]), [0, 1, 0, 1, 0])' },
        { name: 'tweede stap', code: 'assert_equal(volgende([0, 1, 0, 1, 0]), [1, 0, 0, 0, 1])' },
        { name: 'de rand', code: 'assert_equal(volgende([1, 1, 0]), [1, 1, 1])' },
        { name: 'de oude rij blijft heel', code: 'r = [0, 1, 0]\nvolgende(r)\nassert_equal(r, [0, 1, 0])' },
      ],
      hint: 'Plak aan beide kanten een `0`: `breed = [0] + rij + [0]`. Vergelijk dan `breed[i - 1]` en `breed[i + 1]`.',
      explain: 'Belangrijk: alle vakjes veranderen **tegelijk**. Daarom maak je een nieuwe lijst en verander je de oude niet.',
    },
    {
      kind: 'learn',
      title: 'Het spel van het leven',
      body: `Nu een heel veld. In $1970$ bedacht John Conway de **Game of Life**. Elk vakje heeft acht buren, ook schuin. De regels:

- een **levende** cel met $2$ of $3$ levende buren blijft leven;
- een **dode** cel met precies $3$ levende buren wordt levend;
- in alle andere gevallen is de cel straks dood.

Te weinig buren is eenzaam, te veel is vol. Kijk wat deze vier vormpjes doen.`,
      widget: { type: 'leven', props: { s0: 'klein' } },
    },
    {
      kind: 'choice',
      question: 'Drie levende cellen liggen naast elkaar op een rij. Wat gebeurt er met de **middelste** en met het vakje **erboven**?',
      options: [
        { text: 'De middelste blijft leven, en het vakje erboven wordt levend', correct: true, why: 'De middelste heeft twee buren. Het vakje erboven ziet alle drie de cellen, precies drie dus.' },
        { text: 'De middelste sterft, het vakje erboven blijft dood', why: 'De middelste heeft twee levende buren. Dat is genoeg om te blijven.' },
        { text: 'Alles blijft zoals het was', why: 'De twee uiteinden hebben maar één buur. Die sterven.' },
      ],
      explain: 'De liggende streep wordt een staande streep, en dan weer een liggende. Dit vormpje heet een *blinker*.',
    },
    {
      kind: 'learn',
      title: 'Iets dat loopt',
      body: `Vijf cellen, en er gebeurt iets wonderlijks. Druk op "Speel af".

De **zwever** (*glider*) kruipt schuin over het veld. Toch beweegt er niets: cellen gaan alleen aan en uit. Niemand heeft "lopen" in de regels gezet.`,
      widget: { type: 'leven', props: { s0: 'glider' } },
    },
    {
      kind: 'input',
      question: 'Een zwever heeft na $4$ generaties weer dezelfde vorm, één vakje schuin verder. Hoeveel vakjes schuin is hij na $60$ generaties verder?',
      mode: 'number',
      answer: 15,
      explain: '$60 : 4 = 15$.',
    },
    {
      kind: 'learn',
      title: 'Vijftig dollar',
      body: `Conway loofde vijftig dollar uit voor wie kon bewijzen dat een patroon **eeuwig kan blijven groeien**, of juist dat dat niet kan.

Nog in $1970$ won een groep van MIT rond Bill Gosper het geld met dit **kanon**. Elke $30$ generaties vuurt het een nieuwe zwever af. Kijk maar.

Probeer ook "Vijf cellen". Dat kleine groepje komt pas na $1103$ generaties tot rust.`,
      widget: { type: 'leven', props: { s0: 'kanon' } },
    },
    {
      kind: 'learn',
      title: 'Een computer van vakjes',
      body: `Zwevers kunnen botsen. En met botsende stromen zwevers kun je "en", "of" en "niet" maken. Dat zijn precies de poorten waar een computer uit bestaat.

In de Game of Life kun je dus een **hele computer** bouwen. Mensen hebben dat ook echt gedaan.

Dat heeft een vreemd gevolg: er bestaat geen truc die van elk patroon vooraf vertelt of het ooit ophoudt. Je moet het gewoon laten lopen.`,
    },
    {
      kind: 'code',
      title: 'Bouw het zelf',
      body: 'We bewaren alleen de **levende** cellen, als een `set` van paren `(x, y)`. Schrijf `buren(levend, x, y)`: het aantal levende buren van een vakje, zonder het vakje zelf. Schrijf dan `stap(levend)`, die de volgende generatie als `set` geeft.',
      lang: 'python',
      starter: `def buren(levend, x, y):
    return 0

def stap(levend):
    # alleen levende cellen en hun buren kunnen straks leven
    kandidaten = {(x + dx, y + dy) for x, y in levend
                  for dx in (-1, 0, 1) for dy in (-1, 0, 1)}
    return set()

print(sorted(stap({(0, 0), (1, 0), (2, 0)})))
`,
      solution: `def buren(levend, x, y):
    return sum((x + dx, y + dy) in levend
               for dx in (-1, 0, 1) for dy in (-1, 0, 1)
               if (dx, dy) != (0, 0))

def stap(levend):
    # alleen levende cellen en hun buren kunnen straks leven
    kandidaten = {(x + dx, y + dy) for x, y in levend
                  for dx in (-1, 0, 1) for dy in (-1, 0, 1)}
    nieuw = set()
    for x, y in kandidaten:
        n = buren(levend, x, y)
        if n == 3 or (n == 2 and (x, y) in levend):
            nieuw.add((x, y))
    return nieuw

print(sorted(stap({(0, 0), (1, 0), (2, 0)})))
`,
      tests: [
        { name: 'buren tellen', code: 'rij = {(0, 0), (1, 0), (2, 0)}\nassert_equal([buren(rij, 1, 0), buren(rij, 1, 1), buren(rij, 0, 0), buren(rij, 5, 5)], [2, 3, 1, 0])' },
        { name: 'een blok blijft liggen', code: 'blok = {(0, 0), (1, 0), (0, 1), (1, 1)}\nassert_equal(stap(blok), blok)' },
        { name: 'de blinker draait', code: 'assert_equal(stap({(0, 0), (1, 0), (2, 0)}), {(1, -1), (1, 0), (1, 1)})' },
        { name: 'de zwever kruipt', code: 'z = {(1, 0), (2, 1), (0, 2), (1, 2), (2, 2)}\nw = z\nfor _ in range(4):\n    w = stap(w)\nassert_equal(w, {(x + 1, y + 1) for x, y in z})' },
      ],
      hint: 'Een cel leeft straks als `n == 3`, of als `n == 2` **en** hij nu al leeft.',
      explain: 'Een heel universum in vijftien regels.',
    },
    {
      kind: 'choice',
      question: 'Nergens in de regels staat het woord "zwever". Hoe noem je zo\'n eigenschap van het geheel die je niet in de onderdelen terugvindt?',
      options: [
        { text: 'Emergentie', correct: true, why: 'Eén vogel heeft geen zwerm, één auto geen file, en één hersencel geen gedachte.' },
        { text: 'Een programmeerfout', why: 'Alles volgt precies uit de regels.' },
        { text: 'Toeval', why: 'Er zit geen greintje toeval in. Dezelfde start geeft altijd hetzelfde verloop.' },
      ],
      explain: 'Onderzoekers gebruiken dezelfde aanpak voor files, bosbranden, zandduinen en vluchtende mensenmassa\'s.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- In een **cellulaire automaat** kijkt elk vakje alleen naar zijn buren.
- Alle vakjes veranderen **tegelijk**.
- Simpele regels kunnen saai, regelmatig, chaotisch of verbluffend rijk gedrag geven.
- In de **Game of Life** kruipen er dingen rond die niemand in de regels heeft gezet.
- Soms is er geen kortere weg dan het laten lopen.`,
    },
  ],
};

const vertrouwen: Lesson = {
  id: 'si-vertrouwen',
  title: 'Kun je het vertrouwen?',
  summary: 'Hoeveel herhalingen genoeg zijn, en hoe je een simulatie controleert.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Er komt altijd een getal uit',
      body: `Een simulatie geeft altijd een antwoord. Met een hele rij cijfers achter de komma. Dat ziet er indrukwekkend uit.

Maar het kan op twee manieren mis zijn:

1. **Ruis**: je hebt te weinig herhaald, en het toeval speelt je parten.
2. **Een verkeerd model**: je hebt iets anders nagespeeld dan je dacht.

Voor die twee heb je heel verschillende medicijnen nodig.`,
    },
    {
      kind: 'learn',
      title: 'Doe het dertig keer',
      body: `Eerst de ruis. Hoe zie je of je antwoord wiebelt? Simpel: doe de **hele simulatie** opnieuw.

Hieronder gooien we twee dobbelstenen. Hoe vaak is het samen $9$ of meer? Elke stip is een complete simulatie. Druk een paar keer op "Alles opnieuw".`,
      widget: { type: 'herhalingen', props: {} },
    },
    {
      kind: 'choice',
      question: 'Iemand simuleert $10$ worpen en meldt: "De kans is $0{,}4$." Wat vind je daarvan?',
      options: [
        { text: 'Bij $10$ worpen kan er net zo goed $0{,}1$ of $0{,}5$ uitkomen', correct: true, why: 'Kijk naar de bovenste rij: de stippen liggen overal. Dit getal zegt bijna niets.' },
        { text: 'De computer heeft het berekend, dus het klopt', why: 'De computer heeft tien keer gegooid. Meer niet.' },
        { text: 'De kans is echt $0{,}4$', why: 'De echte kans is $\\frac{10}{36} \\approx 0{,}28$: de rechte lijn in de figuur.' },
      ],
      explain: 'Een simulatie zonder foutmarge is een mening met cijfers erachter.',
    },
    {
      kind: 'learn',
      title: 'De foutmarge',
      body: `Voor een **kans** $p$, geschat met $n$ herhalingen, ligt het antwoord in ongeveer $95$ van de $100$ gevallen binnen deze marge:

$$\\pm\\, 2\\sqrt{\\frac{p(1-p)}{n}}$$

Dat is de blauwe balk in de figuur. In het ergste geval ($p = 0{,}5$) wordt het heel eenvoudig:

$$\\pm\\, \\frac{1}{\\sqrt{n}}$$

Die onthoud je. Je kunt hem uit je hoofd gebruiken.`,
    },
    {
      kind: 'input',
      question: 'Je herhaalt een simulatie $400$ keer. Hoe groot is de marge volgens de vuistregel $\\frac{1}{\\sqrt{n}}$, in **procent**?',
      mode: 'number',
      answer: 5,
      unit: '%',
      explain: '$\\frac{1}{\\sqrt{400}} = \\frac{1}{20} = 5\\%$. Zeg dus: "ongeveer $28\\%$, plus of min $5$".',
    },
    {
      kind: 'input',
      question: 'Je wilt een marge van hoogstens $1\\%$. Hoe vaak moet je herhalen?',
      mode: 'number',
      answer: 10000,
      hint: '$\\frac{1}{\\sqrt{n}} = \\frac{1}{100}$',
      explain: '$\\sqrt{n} = 100$, dus $n = 10\\,000$. Je kunt dus **vooraf** uitrekenen hoeveel werk je nodig hebt.',
    },
    {
      kind: 'code',
      title: 'Een schatting met een marge',
      body: 'Schrijf `schat(proef, n)`. De functie `proef()` geeft `True` of `False`. Herhaal hem `n` keer, en geef een paar terug: de geschatte kans `p`, en de marge $2\\sqrt{p(1-p)/n}$.',
      lang: 'python',
      starter: `import random
from math import sqrt

def schat(proef, n):
    return 0, 0

def negen():
    return random.randint(1, 6) + random.randint(1, 6) >= 9

p, marge = schat(negen, 10000)
print(round(p, 3), "plus of min", round(marge, 3))
`,
      solution: `import random
from math import sqrt

def schat(proef, n):
    p = sum(proef() for _ in range(n)) / n
    return p, 2 * sqrt(p * (1 - p) / n)

def negen():
    return random.randint(1, 6) + random.randint(1, 6) >= 9

p, marge = schat(negen, 10000)
print(round(p, 3), "plus of min", round(marge, 3))
`,
      tests: [
        { name: 'zekere dingen hebben geen marge', code: 'assert_equal(schat(lambda: True, 50), (1.0, 0.0))\nassert_equal(schat(lambda: False, 50), (0.0, 0.0))' },
        { name: 'om en om', code: 's = iter([True, False] * 50)\np, m = schat(lambda: next(s), 100)\nassert_equal(p, 0.5)\nassert_equal(m, 0.1)' },
        { name: 'dobbelstenen', code: 'random.seed(1)\np, m = schat(negen, 10000)\nassert abs(p - 10 / 36) < 0.02\nassert 0.008 < m < 0.010' },
      ],
      hint: '`sum(proef() for _ in range(n))` telt hoe vaak het `True` is.',
      explain: 'Vanaf nu is elk antwoord een **paar**: een getal en hoe zeker je ervan bent.',
    },
    {
      kind: 'learn',
      title: 'Precies fout',
      body: `Nu het tweede gevaar. Een verkeerd model wordt niet beter van herhalen. Je krijgt dan steeds **nauwkeuriger het verkeerde antwoord**.

Een beroemd voorbeeld: de quiz met **drie deuren**. Achter één staat een auto, achter de andere twee een geit. Jij kiest een deur. De presentator, die **weet** waar de auto staat, opent een andere deur met een geit. Je mag nu wisselen. Moet je dat doen?

Ja! Je eerste keuze is goed met kans $\\frac{1}{3}$. In alle andere gevallen wint wisselen: kans $\\frac{2}{3}$.`,
    },
    {
      kind: 'code',
      title: 'De slordige presentator',
      body: 'Deze simulatie zegt dat wisselen maar $33\\%$ oplevert. Ook na een miljoen herhalingen. Er zit een fout in het **model**. Zoek hem en repareer hem.',
      lang: 'python',
      starter: `import random

def spel(wisselen):
    auto = random.randrange(3)
    keuze = random.randrange(3)
    # de presentator opent een andere deur
    open_deur = random.choice([d for d in range(3) if d != keuze])
    if wisselen:
        keuze = [d for d in range(3) if d != keuze and d != open_deur][0]
    return keuze == auto

n = 10000
print(sum(spel(True) for _ in range(n)) / n)
`,
      solution: `import random

def spel(wisselen):
    auto = random.randrange(3)
    keuze = random.randrange(3)
    # de presentator opent een andere deur, met een geit
    open_deur = random.choice([d for d in range(3) if d != keuze and d != auto])
    if wisselen:
        keuze = [d for d in range(3) if d != keuze and d != open_deur][0]
    return keuze == auto

n = 10000
print(sum(spel(True) for _ in range(n)) / n)
`,
      tests: [
        { name: 'wisselen: twee derde', code: 'random.seed(1)\nassert abs(sum(spel(True) for _ in range(6000)) / 6000 - 2 / 3) < 0.03' },
        { name: 'blijven: één derde', code: 'random.seed(2)\nassert abs(sum(spel(False) for _ in range(6000)) / 6000 - 1 / 3) < 0.03' },
      ],
      hint: 'Wat weet de presentator? Zou hij ooit de deur met de auto openen?',
      explain: 'De presentator opende soms de deur met de auto. Dat ene vergeten zinnetje, "hij weet waar de auto staat", verandert het hele antwoord.',
    },
    {
      kind: 'learn',
      title: 'Hoe vang je een verkeerd model?',
      body: `Niet door te herhalen, wel door te **controleren**:

- **Bekend geval**: draai een versie waarvan je het antwoord weet. Drie stappen wandelen moet gemiddeld kwadraat $3$ geven.
- **Uiterste geval**: zet een knop helemaal dicht. Zonder besmettingen hoort niemand ziek te worden.
- **Kijk naar één keer**: print een enkele ronde en speel hem met de hand mee.
- **Tweede paar ogen**: laat iemand anders het opnieuw bouwen, zonder jouw code te zien.`,
    },
    {
      kind: 'choice',
      question: 'Je simuleert een epidemie. Met $R_0 = 0{,}5$ wordt toch bijna iedereen ziek. Wat is je conclusie?',
      options: [
        { text: 'Er zit een fout in mijn model of mijn code', correct: true, why: 'Bij $R_0 < 1$ moet de ziekte uitdoven. Dat is een uiterst geval waarvan je het antwoord kent.' },
        { text: 'Ik moet vaker herhalen', why: 'Dit is geen ruis. Je zult het verkeerde antwoord alleen maar nauwkeuriger krijgen.' },
        { text: 'De ziekte is gevaarlijker dan gedacht', why: 'Eerst je simulatie wantrouwen, dan pas de wereld.' },
      ],
      explain: 'Een goede simulatie begint met saaie gevallen die kloppen.',
    },
    {
      kind: 'learn',
      title: 'Draai aan de knoppen',
      body: `Bijna elk model bevat getallen die je hebt moeten **schatten**. Verander ze een beetje. Verandert je conclusie mee?

Weermensen doen dit elke dag. Ze draaien hun model tientallen keren, steeds met een iets andere begintoestand. Het Europese weercentrum doet dat $51$ keer. Lopen alle versies gelijk op, dan is de voorspelling zeker. Waaieren ze uit, dan weet niemand het.

Zo ontstaat "$70\\%$ kans op regen": in ongeveer $70\\%$ van de versies regent het.`,
    },
    {
      kind: 'choice',
      question: 'Twee plannen worden doorgerekend. Bij elke redelijke waarde van de onzekere getallen wint plan A. Hoeveel het precies scheelt, wisselt enorm. Wat mag je zeggen?',
      options: [
        { text: 'A is beter, maar hoeveel beter weten we niet', correct: true, why: 'De **conclusie** staat stevig, het **getal** niet. Dat onderscheid eerlijk melden is de kunst.' },
        { text: 'Het model is waardeloos', why: 'Voor de keuze tussen A en B is het juist heel bruikbaar.' },
        { text: 'A levert precies het gemiddelde van alle uitkomsten op', why: 'Als de uitkomsten zo uiteenlopen, is één getal misleidend.' },
      ],
      explain: 'Vraag bij elk model: welke uitkomst blijft overeind als ik aan de knoppen draai?',
    },
    {
      kind: 'order',
      question: 'Zet de stappen van een betrouwbare simulatie op volgorde.',
      items: [
        'Schrijf op welke vraag je wilt beantwoorden, en wat je weglaat.',
        'Speel het één keer na en controleer die ene keer met de hand.',
        'Test op gevallen waarvan je het antwoord al kent.',
        'Reken uit hoeveel herhalingen je nodig hebt, en draai ze.',
        'Verander de geschatte getallen, en kijk of je conclusie blijft staan.',
        'Meld je antwoord met de marge, de aannames en het zaad.',
      ],
      explain: 'Met het zaad erbij kan iedereen jouw resultaat precies nadoen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Ruis** bestrijd je met herhalen. De marge is ongeveer $\\frac{1}{\\sqrt{n}}$.
- Een **verkeerd model** bestrijd je met controleren: bekende gevallen, uitersten, één keer met de hand.
- Draai aan de knoppen, en kijk wat er overeind blijft.
- Meld altijd: het getal, de marge en de aannames.

Je kunt nu vragen beantwoorden waar geen formule voor is. En minstens zo belangrijk: je weet wanneer je je eigen antwoord mag geloven.`,
    },
  ],
};

export const simulatie: Course = {
  id: 'simulatie',
  track: 'code',
  title: 'Simuleren met toeval',
  tagline: 'Laat de computer duizend keer dobbelen en ontdek wat formules moeilijk vertellen.',
  description: 'Sommige vragen zijn met formules lastig en met een simulatie kinderspel. Je leert hoe een computer toeval maakt, schat π met willekeurige stippen, laat een dronkenman wandelen, modelleert hoe een virus zich verspreidt en bouwt werelden uit een paar simpele regels, zoals Conways Game of Life. En je leert wanneer je een simulatie mag vertrouwen.',
  level: 'midden',
  art: 'walk',
  prereq: ['python', 'kansrekening'],
  lessons: [pseudo, monteCarlo, wandeling, epidemie, automaten, vertrouwen],
};
