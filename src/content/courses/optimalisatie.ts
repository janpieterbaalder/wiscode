import type { Course, Lesson } from '../../types';

// Optimalisatie: formuleren, lineair programmeren, simplex, dualiteit, convexiteit, gehele keuzes, heuristieken.

const formules: Lesson = {
  id: 'op-formules',
  title: 'Problemen in formules vangen',
  summary: 'Doel, keuzes en beperkingen opschrijven.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Het beste binnen grenzen',
      body: `Een bakker wil zoveel mogelijk verdienen, maar het meel is beperkt. Een school wil een rooster zonder tussenuren, maar elke docent kan maar op één plek zijn. Jij wilt een leuke vakantie, maar niet meer dan $800$ euro uitgeven.

Steeds hetzelfde patroon: je zoekt het **beste**, maar er zijn **grenzen**. Dat vak heet **optimalisatie**.`,
    },
    {
      kind: 'learn',
      title: 'Drie vragen',
      body: `Elk optimalisatieprobleem begint met drie vragen:

1. **Wat mag je kiezen?** Dat worden de letters, zoals $x$ en $y$.
2. **Wat wil je zo groot of zo klein mogelijk?** Dat is het **doel**.
3. **Wat houdt je tegen?** Dat zijn de **beperkingen**.

Heb je die drie op papier, dan is het moeilijkste denkwerk vaak al gedaan. De rest is rekenen.`,
    },
    {
      kind: 'learn',
      title: 'De bakker',
      body: `Onze bakker maakt twee dingen: bakken met brood en bakken met taartjes.

| per bak | brood | taartjes | in huis |
| --- | --- | --- | --- |
| winst | $4$ euro | $5$ euro | |
| meel | $2$ kg | $1$ kg | $14$ kg |
| oven | $1$ uur | $2$ uur | $16$ uur |
| boter | $0$ kg | $1$ kg | $7$ kg |

Deze bakker blijft de hele cursus bij ons.`,
    },
    {
      kind: 'choice',
      question: 'Wat zijn hier de **keuzes** van de bakker?',
      options: [
        { text: 'Hoeveel bakken brood en hoeveel bakken taartjes', correct: true, why: 'Aan die twee knoppen kan de bakker draaien. Noem ze $x$ en $y$.' },
        { text: 'Hoeveel meel er in huis is', why: 'Dat ligt vast: er is $14$ kg. Het is een grens, geen keuze.' },
        { text: 'De winst', why: 'De winst volgt uit de keuzes. Dat is het doel.' },
      ],
      explain: 'We nemen $x$ voor het aantal bakken brood en $y$ voor het aantal bakken taartjes.',
    },
    {
      kind: 'input',
      question: 'De bakker maakt $3$ bakken brood en $4$ bakken taartjes. Hoeveel euro winst is dat?',
      mode: 'number',
      answer: 32,
      unit: 'euro',
      explain: '$3 \\cdot 4 + 4 \\cdot 5 = 12 + 20 = 32$. In letters is de winst dus $4x + 5y$.',
    },
    {
      kind: 'input',
      question: 'Hoeveel kilo meel kost dat plan?',
      mode: 'number',
      answer: 10,
      unit: 'kg',
      explain: '$3 \\cdot 2 + 4 \\cdot 1 = 10$. In letters: $2x + y$. Er is $14$ kg, dus dit past.',
    },
    {
      kind: 'learn',
      title: 'Van tabel naar formules',
      body: `"Er is $14$ kg meel" betekent: je mag **hoogstens** $14$ kg gebruiken. Dat schrijf je met $\\le$, "kleiner dan of gelijk aan". Zo wordt elke rij van de tabel één regel.

$$\\begin{gathered} \\text{maak } 4x + 5y \\text{ zo groot mogelijk} \\\\ 2x + y \\le 14 \\\\ y \\le 7 \\\\ x \\ge 0, \\quad y \\ge 0 \\end{gathered}$$

De laatste regel is flauw, maar nodig: een computer weet niet dat je geen $-3$ broden kunt bakken. Eén regel ontbreekt nog.`,
    },
    {
      kind: 'choice',
      question: 'Welke regel hoort bij de oven?',
      options: [
        { text: '$x + 2y \\le 16$', correct: true, why: 'Brood kost $1$ uur, taartjes $2$ uur, en er zijn hoogstens $16$ uren.' },
        { text: '$2x + y \\le 16$', why: 'Nu zou brood twee uur kosten. Dat zijn juist de taartjes.' },
        { text: '$x + 2y \\ge 16$', why: 'Dit zegt dat je **minstens** $16$ uur moet bakken.' },
      ],
      explain: 'Lees een regel altijd even hardop terug: "uren voor brood plus uren voor taartjes is hoogstens zestien."',
    },
    {
      kind: 'learn',
      title: 'Een plan is een punt',
      body: `Elk plan bestaat uit twee getallen, dus je kunt het tekenen als een punt. In het blauwe gebied is er van alles genoeg.

Sleep de stip en zoek een plan met veel winst.`,
      widget: { type: 'lpveld', props: { mode0: 'plan' } },
    },
    {
      kind: 'input',
      question: 'Voor $6$ bakken brood en $4$ bakken taartjes is er te weinig meel. Hoeveel kilo komt de bakker tekort?',
      mode: 'number',
      answer: 2,
      unit: 'kg',
      explain: '$2 \\cdot 6 + 4 = 16$, en er is $14$. Er is $2$ kg te weinig.',
    },
    {
      kind: 'choice',
      question: 'Een klant heeft al $3$ bakken brood besteld. Welke regel komt erbij?',
      options: [
        { text: '$x \\ge 3$', correct: true, why: 'Er moeten er **minstens** drie komen. Meer mag.' },
        { text: '$x \\le 3$', why: 'Dan zou de bakker er hoogstens drie mogen maken.' },
        { text: '$x = 3$', why: 'Dan mag de bakker geen extra brood maken voor andere klanten.' },
      ],
      explain: '"Minstens" is $\\ge$ en "hoogstens" is $\\le$. Die twee verwisselen is de meest gemaakte fout.',
    },
    {
      kind: 'choice',
      question: 'De bakker wil **hoogstens twee keer zoveel** taartjes als brood. Welke regel is dat?',
      options: [
        { text: '$y \\le 2x$', correct: true, why: 'Test met een voorbeeld: bij $3$ brood zijn hoogstens $6$ taartjes goed. $6 \\le 2 \\cdot 3$ klopt.' },
        { text: '$2y \\le x$', why: 'Test met $3$ brood en $6$ taartjes: $12 \\le 3$ klopt niet, terwijl dit plan wel mag.' },
        { text: '$x \\le 2y$', why: 'Dit zegt iets over te veel brood, niet over te veel taartjes.' },
      ],
      explain: 'Bij verhoudingen gaat het vaak mis. Vul altijd een voorbeeld in dat wél mag en een dat níet mag.',
    },
    {
      kind: 'choice',
      question: 'Iemand zoekt het **goedkoopste** menu en laat de computer rekenen. Het antwoord: eet niets, kosten $0$ euro. Wat ging er mis?',
      options: [
        { text: 'Er ontbreken beperkingen, zoals genoeg energie en vitamines', correct: true, why: 'De computer gaf het beste antwoord op de vraag die er stond. De vraag klopte niet.' },
        { text: 'De computer heeft een fout gemaakt', why: 'Goedkoper dan $0$ kan niet, dus volgens de opdracht is dit perfect.' },
        { text: 'Zo\'n probleem kun je niet in formules vangen', why: 'Dat kan juist prima. Dit menuprobleem was een van de eerste grote toepassingen.' },
      ],
      explain: 'Een computer doet precies wat er staat. Een raar antwoord wijst meestal op een vergeten regel.',
    },
    {
      kind: 'code',
      title: 'Past dit plan?',
      body: 'Elke beperking is een drietal `(a, b, c)` en betekent $a x + b y \\le c$. Schrijf `past(x, y, regels)`: `True` als het plan aan **alle** regels voldoet en geen negatieve aantallen heeft.',
      lang: 'python',
      starter: `bakker = [(2, 1, 14), (1, 2, 16), (0, 1, 7)]

def past(x, y, regels):
    if x < 0 or y < 0:
        return False
    for a, b, c in regels:
        # is deze regel overtreden? geef dan False
        pass
    return True

print(past(4, 6, bakker), past(6, 4, bakker))
`,
      solution: `bakker = [(2, 1, 14), (1, 2, 16), (0, 1, 7)]

def past(x, y, regels):
    if x < 0 or y < 0:
        return False
    for a, b, c in regels:
        if a * x + b * y > c:
            return False
    return True

print(past(4, 6, bakker), past(6, 4, bakker))
`,
      tests: [
        { name: 'past precies', code: 'assert_equal(past(4, 6, [(2, 1, 14), (1, 2, 16), (0, 1, 7)]), True)' },
        { name: 'te weinig meel', code: 'assert_equal(past(6, 4, [(2, 1, 14), (1, 2, 16), (0, 1, 7)]), False)' },
        { name: 'te weinig oven', code: 'assert_equal(past(3, 7, [(2, 1, 14), (1, 2, 16), (0, 1, 7)]), False)' },
        { name: 'negatief mag niet', code: 'assert_equal(past(-1, 2, [(2, 1, 14)]), False)' },
      ],
      hint: 'Overtreden betekent: `a * x + b * y > c`.',
      explain: 'Eén overtreden regel is genoeg om een plan af te keuren. Pas na de hele lus weet je dat alles klopt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Vraag je af: wat kies ik, wat wil ik, wat houdt me tegen?
- Keuzes worden letters, het **doel** wordt een formule, **beperkingen** worden regels met $\\le$ of $\\ge$.
- Een plan is een punt. Alle plannen die passen vormen samen het **toegestane gebied**.
- Een raar antwoord betekent vaak: een regel vergeten.`,
    },
  ],
};

const lineair: Lesson = {
  id: 'op-lineair',
  title: 'Lineair programmeren',
  summary: 'Het beste hoekpunt van een veelhoek, eerst met een tekening.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Alleen rechte lijnen',
      body: `Bij de bakker komen $x$ en $y$ alleen voor met een getal ervoor: $2x + y$, $4x + 5y$. Nergens staat $x^2$ of $x \\cdot y$. Zulke formules heten **lineair**, en ze horen bij rechte lijnen.

Zoeken naar het beste met alleen lineaire formules heet **lineair programmeren**. "Programmeren" betekent hier *plannen maken*. De naam is ouder dan de meeste computers.`,
    },
    {
      kind: 'learn',
      title: 'Een regel is een streep',
      body: `Neem de meelregel $2x + y \\le 14$. Op de grens is het meel precies op: $2x + y = 14$. Twee punten zijn genoeg om die lijn te tekenen:

- geen brood: $x = 0$, dus $y = 14$;
- geen taartjes: $y = 0$, dus $x = 7$.

Aan de ene kant van de streep is er genoeg meel, aan de andere kant te weinig.`,
    },
    {
      kind: 'input',
      question: 'De ovenlijn is $x + 2y = 16$. Bij welke $y$ snijdt hij de verticale as (geen brood)?',
      mode: 'number',
      answer: 8,
      explain: '$x = 0$ geeft $2y = 16$, dus $y = 8$: met alleen taartjes zijn de ovenuren na $8$ bakken op.',
    },
    {
      kind: 'choice',
      question: 'Hoe weet je snel aan welke kant van een lijn de goede plannen liggen?',
      options: [
        { text: 'Vul een makkelijk punt in, zoals $(0, 0)$', correct: true, why: 'Niets bakken kost geen meel: $0 \\le 14$ klopt. Dus de kant van $(0, 0)$ is goed.' },
        { text: 'Het is altijd de onderkant', why: 'Bij een regel met $\\ge$ is het juist vaak de bovenkant.' },
        { text: 'Dat kun je alleen gokken', why: 'Eén punt testen is genoeg. Aan dezelfde kant van de lijn is het antwoord overal hetzelfde.' },
      ],
      explain: 'Doe dit voor elke regel. Wat overblijft, is een veelhoek: het toegestane gebied.',
    },
    {
      kind: 'learn',
      title: 'Schuif de winstlijn',
      body: `Alle plannen met $20$ euro winst liggen op de lijn $4x + 5y = 20$. Bij $30$ euro hoort een lijn die er **evenwijdig** aan loopt, alleen verder weg.

Schuif de winst omhoog. Bij welke winst raakt de lijn het blauwe gebied nog net?`,
      widget: { type: 'lpveld', props: { mode0: 'lijn' } },
    },
    {
      kind: 'input',
      question: 'Wat is de hoogste winst die de bakker kan halen?',
      mode: 'number',
      answer: 46,
      unit: 'euro',
      explain: 'Bij $46$ raakt de lijn het gebied in precies één punt. Bij $47$ mist hij het helemaal.',
    },
    {
      kind: 'input',
      question: 'Dat punt is de hoek waar meel en oven allebei op zijn: $2x + y = 14$ en $x + 2y = 16$. Wat is $x$?',
      mode: 'number',
      answer: 4,
      hint: 'Uit de eerste volgt $y = 14 - 2x$. Vul dat in de tweede in.',
      explain: '$x + 2(14 - 2x) = 16$ geeft $28 - 3x = 16$, dus $x = 4$ en $y = 6$. Winst: $16 + 30 = 46$.',
    },
    {
      kind: 'learn',
      title: 'Waarom altijd een hoek?',
      body: `Stel dat je middenin het gebied staat. Dan kun je nog een stukje de goede kant op, dus dit is niet het beste.

Sta je op een rand, dan kun je langs die rand schuiven. Meestal stijgt de winst de ene kant op en daalt hij de andere kant op. Dus loop je door tot het niet verder kan: een **hoek**.

> Heeft een lineair probleem een beste plan, dan is er een **hoekpunt** dat het beste is.

(Voorwaarde is dat het gebied hoeken heeft. Met $x \\ge 0$ en $y \\ge 0$ erbij is dat altijd zo.)`,
    },
    {
      kind: 'choice',
      question: 'Wat betekent dat voor het zoekwerk?',
      options: [
        { text: 'Je hoeft alleen de hoekpunten te vergelijken', correct: true, why: 'Van oneindig veel plannen blijven er bij de bakker maar vijf over.' },
        { text: 'Je moet alle punten in het gebied nalopen', why: 'Dat zijn er oneindig veel. Gelukkig hoeft het niet.' },
        { text: 'Het beste plan gebruikt altijd alles op', why: 'Bij het beste plan van de bakker blijft er $1$ kg boter over.' },
      ],
      explain: 'De hoeken zijn $(0,0)$, $(7,0)$, $(4,6)$, $(2,7)$ en $(0,7)$, met winst $0$, $28$, $46$, $43$ en $35$.',
    },
    {
      kind: 'learn',
      title: 'Andere prijs, andere hoek?',
      body: `Wat als brood meer of minder oplevert? Dan **kantelt** de winstlijn. Vaak blijft dezelfde hoek de beste. Maar bij sommige prijzen springt het beste plan ineens naar een andere hoek.

Zoek de twee prijzen waarbij dat gebeurt.`,
      widget: { type: 'lpveld', props: { mode0: 'prijs' } },
    },
    {
      kind: 'input',
      question: 'Bij welke winst per bak brood zijn de hoeken $(4, 6)$ en $(7, 0)$ precies even goed? (Taartjes blijven $5$ euro.)',
      mode: 'number',
      answer: 10,
      unit: 'euro',
      hint: 'Noem de winst per bak brood $p$. Los op: $4p + 30 = 7p$.',
      explain: '$30 = 3p$, dus $p = 10$. Beide plannen leveren dan $70$ euro op, en alle plannen op de rand ertussen ook.',
    },
    {
      kind: 'choice',
      question: 'Bij een ander probleem spreken de regels elkaar tegen: $x \\le 3$ en $x \\ge 5$. Wat dan?',
      options: [
        { text: 'Er is geen enkel plan dat past', correct: true, why: 'Het toegestane gebied is leeg. Er moet eerst een regel versoepeld worden.' },
        { text: 'Kies $x = 4$, netjes ertussenin', why: '$4$ is niet hoogstens $3$ en ook niet minstens $5$. Beide regels worden overtreden.' },
        { text: 'De winst is oneindig', why: 'Dat gebeurt juist als er te **weinig** regels zijn: dan loopt het gebied eindeloos door.' },
      ],
      explain: 'Een leeg gebied komt in het echt vaak voor, bijvoorbeeld bij roosters met te veel wensen.',
    },
    {
      kind: 'code',
      title: 'Alle hoeken langs',
      body: 'Schrijf `beste_hoek(hoeken, p, q)`: geef het hoekpunt `(x, y)` waarbij `p * x + q * y` het grootst is.',
      lang: 'python',
      starter: `hoeken = [(0, 0), (7, 0), (4, 6), (2, 7), (0, 7)]

def beste_hoek(hoeken, p, q):
    beste = hoeken[0]
    for x, y in hoeken:
        # is de winst hier hoger dan bij 'beste'?
        pass
    return beste

print(beste_hoek(hoeken, 4, 5))
`,
      solution: `hoeken = [(0, 0), (7, 0), (4, 6), (2, 7), (0, 7)]

def beste_hoek(hoeken, p, q):
    beste = hoeken[0]
    for x, y in hoeken:
        if p * x + q * y > p * beste[0] + q * beste[1]:
            beste = (x, y)
    return beste

print(beste_hoek(hoeken, 4, 5))
`,
      tests: [
        { name: 'gewone prijzen', code: 'assert_equal(beste_hoek([(0, 0), (7, 0), (4, 6), (2, 7), (0, 7)], 4, 5), (4, 6))' },
        { name: 'duur brood', code: 'assert_equal(beste_hoek([(0, 0), (7, 0), (4, 6), (2, 7), (0, 7)], 12, 5), (7, 0))' },
        { name: 'goedkoop brood', code: 'assert_equal(beste_hoek([(0, 0), (7, 0), (4, 6), (2, 7), (0, 7)], 1, 5), (2, 7))' },
      ],
      hint: 'De winst in `beste` is `p * beste[0] + q * beste[1]`.',
      explain: 'Voor de bakker is dit klaar. Maar hoe vind je de hoeken als er duizend keuzes zijn? Dat is de volgende les.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Elke lineaire regel snijdt met een rechte lijn een stuk van het vlak af. Wat overblijft is een **veelhoek**.
- Plannen met gelijke winst liggen op evenwijdige lijnen. Schuif zo ver mogelijk.
- Het beste plan ligt op een **hoekpunt**.
- Verandert een prijs een beetje, dan blijft het beste plan meestal gelijk, tot het ineens springt.`,
    },
  ],
};

const simplex: Lesson = {
  id: 'op-simplex',
  title: 'De simplexmethode',
  summary: 'Van hoekpunt naar beter hoekpunt, tot het niet beter kan.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Te veel hoeken',
      body: `Vijf hoeken nalopen is zo gedaan. Maar een echte fabriek heeft geen twee producten, maar honderden. Dan is het gebied geen veelhoek meer, maar een lichaam met heel veel zijden in heel veel dimensies.

Met $50$ keuzes en $50$ grenzen zijn er tot $10^{29}$ kandidaten voor een hoekpunt. Allemaal nalopen kan geen computer ter wereld. Er is een slimmere manier nodig.`,
    },
    {
      kind: 'learn',
      title: 'Loop naar een betere buur',
      body: `In $1947$ bedacht George Dantzig de **simplexmethode**. Het idee is verrassend eenvoudig:

1. begin in een hoek;
2. kijk naar de buren: is er één beter? Loop erheen;
3. is geen enkele buur beter? Klaar.

Probeer het. Je mag kiezen welke kant je op loopt.`,
      widget: { type: 'simplexpad', props: { shape0: 'bakker' } },
    },
    {
      kind: 'input',
      question: 'Je begint in $(0, 0)$ en gaat eerst naar $(0, 7)$. Hoeveel stappen zijn het in totaal tot het maximum?',
      mode: 'number',
      answer: 3,
      explain: '$(0,0) \\to (0,7) \\to (2,7) \\to (4,6)$, met winst $0$, $35$, $43$, $46$. De andere kant om duurt het twee stappen.',
    },
    {
      kind: 'choice',
      question: 'Waarom mag je stoppen zodra geen buur beter is? Misschien ligt er verderop nog een hogere hoek.',
      options: [
        { text: 'Het gebied heeft geen deuken, dus na een top gaat het alleen nog omlaag', correct: true, why: 'Lag er verderop iets hogers, dan zou de rechte weg erheen door het gebied lopen, en steeg de winst al bij de eerste stap.' },
        { text: 'Dat mag eigenlijk niet, maar het gaat meestal goed', why: 'Het gaat bij lineaire problemen **altijd** goed.' },
        { text: 'Omdat je dan alle hoeken gezien hebt', why: 'Vaak sla je juist de meeste hoeken over.' },
      ],
      explain: 'Een gebied zonder deuken heet **convex**. In een latere les zie je wat er misgaat als dat niet zo is.',
    },
    {
      kind: 'learn',
      title: 'Meer hoeken, weinig stappen',
      body: `Kies in de figuur "Meer hoeken". Je hoeft er nooit meer dan een paar te bezoeken, want elke stap gaat omhoog en je komt nooit terug.

Daardoor stopt de methode ook altijd. (Bij gelijke stand tussen buren is wel een extra afspraak nodig, anders zou je rondjes kunnen lopen.)`,
      widget: { type: 'simplexpad', props: { shape0: 'veel' } },
    },
    {
      kind: 'learn',
      title: 'Rekenen zonder tekening',
      body: `In honderd dimensies kun je niet tekenen. De truc: houd per voorraad bij hoeveel er **over** is. Dat heet de **speling**.

- meel over: $m = 14 - 2x - y$
- oven over: $o = 16 - x - 2y$
- boter over: $b = 7 - y$

Alle vijf de getallen $x, y, m, o, b$ moeten $0$ of groter zijn.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel meel is er over bij het plan $(3, 4)$?',
      mode: 'number',
      answer: 4,
      unit: 'kg',
      explain: '$m = 14 - 6 - 4 = 4$.',
    },
    {
      kind: 'choice',
      question: 'In elke hoek zijn **twee** van de vijf getallen precies $0$. Welke twee in de hoek $(2, 7)$?',
      options: [
        { text: 'oven over en boter over', correct: true, why: '$o = 16 - 2 - 14 = 0$ en $b = 7 - 7 = 0$. Meel is er nog $14 - 4 - 7 = 3$.' },
        { text: 'meel over en oven over', why: 'Dat is de hoek $(4, 6)$. Hier is nog $3$ kg meel over.' },
        { text: '$x$ en $y$', why: 'Die zijn alleen in $(0, 0)$ allebei nul.' },
      ],
      explain: 'Een hoek ligt op twee grenslijnen, en op een grenslijn is de speling $0$. Zo herkent de computer een hoek zonder plaatje.',
    },
    {
      kind: 'learn',
      title: 'Eén stap, uitgerekend',
      body: `Begin in $(0, 0)$. De winst is $4x + 5y$. Eén bak taartjes levert het meeste op, dus laat $y$ groeien en houd $x = 0$. Tot hoever?

- meel: $14 - y \\ge 0$, dus $y \\le 14$
- oven: $16 - 2y \\ge 0$, dus $y \\le 8$
- boter: $7 - y \\ge 0$, dus $y \\le 7$`,
    },
    {
      kind: 'input',
      question: 'Hoe ver kan $y$ dus groeien?',
      mode: 'number',
      answer: 7,
      explain: 'De krapste grens telt: na $7$ bakken is de boter op. Je staat nu in $(0, 7)$ met $35$ euro winst.',
    },
    {
      kind: 'learn',
      title: 'Kijk opnieuw',
      body: `In de nieuwe hoek is de boter op. Schrijf alles daarom om met $b$ in plaats van $y$. Uit $b = 7 - y$ volgt $y = 7 - b$, dus

$$4x + 5y = 35 + 4x - 5b$$

Lees dit als een advies: $x$ groter maken helpt ($+4$), boter overhouden kost geld ($-5$). Dus nu mag $x$ groeien.`,
    },
    {
      kind: 'input',
      question: 'Met $y = 7$ is er nog $7$ kg meel en $2$ uur oven over. Hoe ver kan $x$ groeien?',
      mode: 'number',
      answer: 2,
      hint: 'Een bak brood kost $2$ kg meel en $1$ uur oven.',
      explain: 'Meel laat $3{,}5$ bakken toe, de oven maar $2$. Je komt in $(2, 7)$ met $43$ euro.',
    },
    {
      kind: 'learn',
      title: 'Het bewijs zit erin',
      body: `Na nog een stap sta je in $(4, 6)$. Nu zijn meel en oven op. Schrijf je de winst om met $m$ en $o$, dan staat er

$$4x + 5y = 46 - m - 2o$$

Meel of ovenuren overhouden kan alleen maar geld kosten, want $m$ en $o$ zijn nooit negatief. **Meer dan $46$ is dus onmogelijk.**

De methode geeft niet alleen een antwoord, maar ook het bewijs dat het niet beter kan.`,
    },
    {
      kind: 'input',
      question: 'Controleer die formule met het plan $(3, 4)$. Daar is $m = 4$ en $o = 5$. Wat geeft $46 - m - 2o$?',
      mode: 'number',
      answer: 32,
      explain: '$46 - 4 - 10 = 32$, en $4 \\cdot 3 + 5 \\cdot 4 = 32$. Klopt.',
    },
    {
      kind: 'learn',
      title: 'Het huiswerk van Dantzig',
      body: `Als student kwam Dantzig eens te laat op college. Op het bord stonden twee opgaven. Hij dacht dat het huiswerk was, vond ze wat lastiger dan anders en leverde ze een paar weken later in. Het bleken twee **onopgeloste problemen** uit de statistiek te zijn.

Over zijn simplexmethode is ook iets vreemds bekend. In $1972$ vonden Victor Klee en George Minty gemene voorbeelden waarbij hij langs álle hoeken loopt. In de praktijk is hij toch bijna altijd snel, en hij wordt nog elke dag gebruikt.`,
    },
    {
      kind: 'code',
      title: 'Klim langs de hoeken',
      body: 'De lijst `winst` bevat de winst in elke hoek, in de volgorde van een rondje om het gebied. De buren van hoek `i` zijn dus `i - 1` en `i + 1` (en na de laatste komt weer de eerste). Schrijf `klim(winst, i)`: loop steeds naar de **beste** buur, tot geen buur beter is. Geef het nummer van de laatste hoek.',
      lang: 'python',
      starter: `def klim(winst, i):
    n = len(winst)
    while True:
        links = (i - 1) % n
        rechts = (i + 1) % n
        beste = links if winst[links] > winst[rechts] else rechts
        # is de beste buur beter dan hier? ga er dan heen, anders stoppen
        break
    return i

print(klim([0, 28, 46, 43, 35], 0))
`,
      solution: `def klim(winst, i):
    n = len(winst)
    while True:
        links = (i - 1) % n
        rechts = (i + 1) % n
        beste = links if winst[links] > winst[rechts] else rechts
        if winst[beste] <= winst[i]:
            break
        i = beste
    return i

print(klim([0, 28, 46, 43, 35], 0))
`,
      tests: [
        { name: 'de bakker vanaf (0, 0)', code: 'assert_equal(klim([0, 28, 46, 43, 35], 0), 2)' },
        { name: 'al op de top', code: 'assert_equal(klim([0, 28, 46, 43, 35], 2), 2)' },
        { name: 'over de rand van de lijst', code: 'assert_equal(klim([10, 5, 2, 4, 8, 12], 2), 5)' },
      ],
      hint: 'Stop met `break` als `winst[beste] <= winst[i]`. Zet anders `i = beste`.',
      explain: 'Een echte simplexcode doet hetzelfde, maar rekent de buren pas uit als het nodig is, met de speling.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **simplexmethode** loopt van hoek naar betere hoek en stopt als geen buur beter is.
- Dat werkt omdat het gebied geen deuken heeft.
- **Speling** is wat er over is. In een hoek zijn genoeg spelingen en keuzes precies $0$.
- Aan het eind levert de methode ook het **bewijs** dat het niet beter kan.`,
    },
  ],
};

const schaduw: Lesson = {
  id: 'op-schaduw',
  title: 'Schaduwprijzen',
  summary: 'Wat een extra kilo meel oplevert: dualiteit.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een aanbod aan de deur',
      body: `De bakker heeft het beste plan: $4$ bakken brood, $6$ bakken taartjes, $46$ euro winst. Dan belt er iemand aan die $1$ kilo extra meel wil verkopen.

Hoeveel is die kilo de bakker waard? Niet de winkelprijs, maar: hoeveel **meer winst** kan de bakker ermee maken?`,
    },
    {
      kind: 'input',
      question: 'Met $15$ kg meel wordt het beste plan $x = \\frac{14}{3}$ en $y = \\frac{17}{3}$. Hoeveel winst is $4x + 5y$ dan?',
      mode: 'number',
      answer: 47,
      unit: 'euro',
      explain: '$\\frac{56}{3} + \\frac{85}{3} = \\frac{141}{3} = 47$. Eén euro meer dan eerst. (We doen even alsof je ook een stuk van een bak kunt maken.)',
    },
    {
      kind: 'learn',
      title: 'De schaduwprijs',
      body: `Eén kilo meel erbij levert $1$ euro op. Dat bedrag heet de **schaduwprijs** van meel. Hij staat op geen enkel prijskaartje, maar hij is er wel.

Schuif de voorraad en kijk hoe de hoogste winst meegroeit. De helling van de lijn is de schaduwprijs.`,
      widget: { type: 'schaduwprijs', props: { res0: 0 } },
    },
    {
      kind: 'choice',
      question: 'Hoeveel is een extra kilo **boter** de bakker waard?',
      options: [
        { text: 'Niets', correct: true, why: 'Bij het beste plan gaat er $6$ kg boter op en is er $7$ kg. Er blijft al boter over.' },
        { text: '$5$ euro, de winst van een bak taartjes', why: 'Met meer boter kan de bakker toch niet meer taartjes maken: het meel en de ovenuren zijn op.' },
        { text: '$1$ euro, net als meel', why: 'Meel is op, boter niet. Dat maakt het verschil.' },
      ],
      explain: 'De regel: blijft er iets over, dan is de schaduwprijs **nul**. Alleen wat krap is, is extra geld waard.',
    },
    {
      kind: 'input',
      question: 'Met een extra ovenuur wordt de beste winst $48$ euro. Wat is de schaduwprijs van een ovenuur?',
      mode: 'number',
      answer: 2,
      unit: 'euro',
      explain: '$48 - 46 = 2$. Die $1$ en $2$ heb je eerder gezien: in de vorige les stond $46 - m - 2o$. De simplexmethode geeft de schaduwprijzen er gratis bij.',
    },
    {
      kind: 'choice',
      question: 'De bakker kan extra meel kopen voor $1{,}20$ euro per kilo, of een oven huren voor $1{,}50$ euro per uur. Wat is slim?',
      options: [
        { text: 'De oven huren', correct: true, why: 'Een ovenuur levert $2$ euro op en kost $1{,}50$: elke keer $0{,}50$ winst.' },
        { text: 'Het meel kopen', why: 'Een kilo levert maar $1$ euro op en kost $1{,}20$. Dat is verlies.' },
        { text: 'Allebei', why: 'De oven wel, maar op elke kilo meel verliest de bakker $0{,}20$ euro.' },
      ],
      explain: 'Koop iets extra als het minder kost dan de schaduwprijs. Zo eenvoudig is de vuistregel.',
    },
    {
      kind: 'learn',
      title: 'Niet eindeloos geldig',
      body: `Schuif in de figuur het meel van $0$ naar $36$ kg. De lijn heeft **knikken**: elke keer als het beste plan naar andere grenzen springt, verandert de schaduwprijs.

- tot $7$ kg is een kilo $5$ euro waard;
- van $7$ tot $11$ kg nog $2$ euro;
- van $11$ tot $32$ kg nog $1$ euro;
- daarna niets meer: dan is de oven de enige grens.`,
      widget: { type: 'schaduwprijs', props: { res0: 0 } },
    },
    {
      kind: 'choice',
      question: 'De lijn wordt bij elke knik vlakker, nooit steiler. Hoe komt dat?',
      options: [
        { text: 'De beste besteding komt eerst, daarna blijft minder goeds over', correct: true, why: 'Met weinig meel gebruik je elke kilo voor het allerbeste. Extra kilo\'s krijgen een steeds minder nuttige plek.' },
        { text: 'Meel wordt goedkoper als je veel koopt', why: 'De prijs in de winkel speelt hier niet mee. Het gaat om wat je ermee kunt.' },
        { text: 'Dat is toeval bij deze bakker', why: 'Het geldt bij elk lineair probleem waarbij je iets zo groot mogelijk maakt.' },
      ],
      explain: 'Economen noemen dit **afnemende meeropbrengst**.',
    },
    {
      kind: 'learn',
      title: 'De andere kant van de tafel',
      body: `Stel dat iemand de hele voorraad wil opkopen: $u$ euro per kilo meel, $v$ euro per ovenuur en $w$ euro per kilo boter. Wanneer is dat eerlijk?

Voor de spullen van één bak brood moet minstens $4$ euro betaald worden, anders bakt de bakker liever zelf. Voor taartjes minstens $5$ euro:

$$\\begin{gathered} 2u + v \\ge 4 \\\\ u + 2v + w \\ge 5 \\end{gathered}$$

De koper wil zo **weinig** mogelijk betalen: $14u + 16v + 7w$.`,
    },
    {
      kind: 'input',
      question: 'Neem de schaduwprijzen: $u = 1$, $v = 2$, $w = 0$. Hoeveel betaalt de koper voor alles samen?',
      mode: 'number',
      answer: 46,
      unit: 'euro',
      explain: '$14 \\cdot 1 + 16 \\cdot 2 + 7 \\cdot 0 = 46$. Precies de hoogste winst van de bakker.',
    },
    {
      kind: 'learn',
      title: 'Dualiteit',
      body: `Dat is geen toeval. Elk lineair probleem heeft zo'n spiegelbeeld: het **duale** probleem.

> De hoogste winst van de bakker is gelijk aan de laagste eerlijke prijs voor de koper.

De ene zoekt van onderaf naar boven, de ander van bovenaf naar beneden, en ze komen op precies hetzelfde getal uit. John von Neumann zag dit al in $1947$, meteen toen Dantzig hem over zijn methode vertelde.`,
    },
    {
      kind: 'choice',
      question: 'Iemand noemt de prijzen $u = 2$, $v = 2$, $w = 0$. Die zijn eerlijk ($6 \\ge 4$ en $6 \\ge 5$) en kosten samen $60$ euro. Wat weet je nu, zonder verder te rekenen?',
      options: [
        { text: 'De bakker kan nooit meer dan $60$ euro winst maken', correct: true, why: 'Elke eerlijke prijs is een plafond: de spullen zijn dan minstens zoveel waard als alles wat je ermee bakt.' },
        { text: 'De bakker kan $60$ euro winst maken', why: 'Het is een plafond, geen belofte. De echte top is $46$.' },
        { text: 'Niets', why: 'Je hebt juist een harde bovengrens gevonden.' },
      ],
      explain: 'Dit is heel handig: ook als het beste plan te moeilijk te vinden is, weet je zo hoe ver je er hoogstens vanaf zit.',
    },
    {
      kind: 'code',
      title: 'Een plafond uitrekenen',
      body: 'Schrijf `plafond(u, v, w)`. Zijn de prijzen eerlijk (niet negatief, $2u + v \\ge 4$ en $u + 2v + w \\ge 5$), geef dan $14u + 16v + 7w$. Zijn ze dat niet, geef dan `None`.',
      lang: 'python',
      starter: `def plafond(u, v, w):
    # controleer eerst of de prijzen eerlijk zijn
    return 14 * u + 16 * v + 7 * w

print(plafond(1, 2, 0))
print(plafond(1, 1, 1))
`,
      solution: `def plafond(u, v, w):
    if u < 0 or v < 0 or w < 0:
        return None
    if 2 * u + v < 4 or u + 2 * v + w < 5:
        return None
    return 14 * u + 16 * v + 7 * w

print(plafond(1, 2, 0))
print(plafond(1, 1, 1))
`,
      tests: [
        { name: 'schaduwprijzen', code: 'assert_equal(plafond(1, 2, 0), 46)' },
        { name: 'ook eerlijk, maar duurder', code: 'assert_equal(plafond(2, 2, 0), 60)' },
        { name: 'oneerlijk voor brood', code: 'assert_equal(plafond(1, 1, 5), None)' },
        { name: 'negatieve prijs', code: 'assert_equal(plafond(5, 5, -1), None)' },
        { name: 'nooit onder 46', code: 'c = [plafond(a / 4, b / 4, d / 4) for a in range(25) for b in range(25) for d in range(25)]\nassert_equal(min(p for p in c if p is not None), 46)' },
      ],
      hint: 'Oneerlijk betekent: `2 * u + v < 4` of `u + 2 * v + w < 5`.',
      explain: 'De laatste test probeert ruim vijftienduizend combinaties van prijzen. Geen enkele eerlijke komt onder $46$.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **schaduwprijs** is de extra winst van één eenheid meer.
- Blijft er iets over, dan is de schaduwprijs $0$.
- Hij geldt voor kleine veranderingen: bij een knik verandert hij.
- Elk lineair probleem heeft een **duaal** spiegelbeeld met dezelfde uitkomst. Elke eerlijke prijs geeft een plafond.`,
    },
  ],
};

const convex: Lesson = {
  id: 'op-convex',
  title: 'Convex en niet-convex',
  summary: 'Waarom één dal makkelijk is en een gebergte moeilijk.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Zoeken in de mist',
      body: `Je staat in dichte mist op een helling en zoekt het **laagste** punt. Je voelt alleen welke kant het omlaag gaat. Dus loop je naar beneden tot het niet lager kan.

Sta je in één grote kom, dan ben je er. Sta je in een gebergte, dan zit je misschien in een klein dalletje, terwijl het echte dal drie bergen verderop ligt. Dit verschil bepaalt of een probleem makkelijk of moeilijk is.`,
    },
    {
      kind: 'learn',
      title: 'De proef met het touw',
      body: `Span een touw tussen twee punten van de grafiek. Ligt het touw **overal boven** de grafiek (of er precies op), en geldt dat voor élk tweetal punten? Dan heet de functie **convex**.

Sleep de stippen. Lukt het je om het touw onder de grafiek te krijgen?`,
      widget: { type: 'dalen', props: { mode0: 'koorde', f0: 'kom' } },
    },
    {
      kind: 'choice',
      question: 'Welke van deze functies is **niet** convex?',
      options: [
        { text: 'De golf $\\sin x$', correct: true, why: 'Span een touw onder een bult door: dan ligt het touw onder de grafiek.' },
        { text: 'De parabool $x^2$', why: 'Die is overal hol, als een kom. Elk touw ligt erboven.' },
        { text: 'De rechte lijn $3x + 1$', why: 'Het touw valt er precies op, en dat mag.' },
        { text: 'De knik $|x|$', why: 'Een V-vorm is convex, ook met een scherpe punt.' },
      ],
      explain: 'Een convexe functie heeft nergens een bult. Een punt of een vlak stuk mag wel.',
    },
    {
      kind: 'learn',
      title: 'Waarom één dal genoeg is',
      body: `Stel dat je bij een convexe functie in een dalletje staat, en dat er verderop een punt is dat **lager** ligt. Span een touw daarheen. Het touw loopt meteen omlaag.

De grafiek ligt onder het touw, dus die gaat ook meteen omlaag. Maar dan stond je helemaal niet in een dal!

> Bij een convexe functie is elk dal het laagste punt van allemaal.`,
    },
    {
      kind: 'choice',
      question: 'Twaalf ballen rollen het gebergte af, elk vanaf een andere plek. Wat verwacht je?',
      body: 'Bedenk eerst je antwoord. Laat ze daarna rollen, en doe het ook bij de kom.',
      widget: { type: 'dalen', props: { mode0: 'rollen', f0: 'berg' } },
      options: [
        { text: 'Ze eindigen in verschillende dalen, en maar een paar in het diepste', correct: true, why: 'Elke bal volgt alleen de helling waar hij ligt. Zijn startplek bepaalt waar hij uitkomt.' },
        { text: 'Ze eindigen allemaal in het diepste dal', why: 'Dat gebeurt bij de kom. In het gebergte moet een bal soms eerst omhoog, en dat doet hij niet.' },
        { text: 'Ze blijven eeuwig heen en weer rollen', why: 'Deze ballen hebben geen vaart: ze zakken alleen maar.' },
      ],
      explain: 'Een klein dal dat niet het diepste is, heet een **lokaal minimum**.',
    },
    {
      kind: 'learn',
      title: 'Gebieden zonder deuken',
      body: `Ook een **gebied** kan convex zijn. Teken een recht lijntje tussen twee punten van het gebied. Blijft het hele lijntje binnen, wat je ook kiest? Dan is het gebied convex.

Een cirkelschijf en een driehoek zijn convex. Een halve maan niet: daar loopt het lijntje tussen de twee punten door de lucht.`,
    },
    {
      kind: 'choice',
      question: 'Welke vormen zijn convex? Kies alle juiste.',
      multi: true,
      options: [
        { text: 'Een rechthoek', correct: true, why: 'Geen deuken en geen gaten.' },
        { text: 'Een ring (een schijf met een gat)', why: 'Een lijntje dwars over het gat gaat door de lucht.' },
        { text: 'Een ei', correct: true, why: 'Overal bol naar buiten.' },
        { text: 'Een ster', why: 'Tussen twee punten van de ster loopt het lijntje buitenom.' },
      ],
      explain: 'Denk aan een elastiek eromheen: raakt het de vorm overal aan, dan is hij convex.',
    },
    {
      kind: 'learn',
      title: 'Daarom werkte het bij de bakker',
      body: `Eén lineaire regel houdt een halve vlakte over, en die is convex. Neem je alles wat in **twee** convexe gebieden tegelijk ligt, dan is dat weer convex: het lijntje blijft in het ene én in het andere.

Dus het toegestane gebied van een lineair probleem is **altijd** convex, hoeveel regels je ook hebt. Daarom mocht de simplexmethode stoppen zodra geen buur beter was.`,
    },
    {
      kind: 'choice',
      question: 'En als je twee convexe gebieden **bij elkaar** neemt: alles wat in het ene óf in het andere ligt?',
      options: [
        { text: 'Dat hoeft niet convex te zijn', correct: true, why: 'Neem twee losse eilandjes. Een lijntje van het ene naar het andere gaat door het water.' },
        { text: 'Dat is altijd convex', why: 'Denk aan twee cirkels die elkaar net niet raken.' },
        { text: 'Dat is nooit convex', why: 'Ligt het ene gebied helemaal in het andere, dan is het samen wel convex.' },
      ],
      explain: 'Hier zie je al waarom "of"-keuzes een probleem veel lastiger maken. Daarover gaat de volgende les.',
    },
    {
      kind: 'learn',
      title: 'Bouwen met kommen',
      body: `Tel je twee convexe functies op, dan krijg je weer een convexe functie. Zo kun je ingewikkelde problemen maken die toch makkelijk blijven.

Voorbeeld: een vuilcontainer komt op plek $x$ aan een straat. De ene bewoner woont op plek $2$, de andere op plek $6$. De ergernis is

$$(x - 2)^2 + (x - 6)^2$$

Twee kommen opgeteld is één kom, dus er is maar één dal.`,
    },
    {
      kind: 'input',
      question: 'Op welke $x$ is $(x - 2)^2 + (x - 6)^2$ het kleinst?',
      mode: 'number',
      answer: 4,
      explain: 'Precies in het midden: $4 + 4 = 8$. Vergelijk $x = 3$: $1 + 9 = 10$. Bij kwadraten is het **gemiddelde** altijd de beste plek.',
    },
    {
      kind: 'code',
      title: 'Het dal insluiten',
      body: 'Bij een functie met één dal hoef je de helling niet eens te kennen. Kies twee punten binnen het stuk $[a, b]$, op een derde en op twee derde. Is de functie links **lager** dan rechts, dan kan het rechterstuk weg. Anders kan het linkerstuk weg. Schrijf `dal(f, a, b)` en herhaal dat $100$ keer.',
      lang: 'python',
      starter: `def dal(f, a, b):
    for _ in range(100):
        links = a + (b - a) / 3
        rechts = b - (b - a) / 3
        if f(links) < f(rechts):
            pass     # het dal ligt niet rechts van 'rechts'
        else:
            pass     # het dal ligt niet links van 'links'
    return (a + b) / 2

print(dal(lambda x: (x - 2)**2 + (x - 6)**2, 0, 10))
`,
      solution: `def dal(f, a, b):
    for _ in range(100):
        links = a + (b - a) / 3
        rechts = b - (b - a) / 3
        if f(links) < f(rechts):
            b = rechts
        else:
            a = links
    return (a + b) / 2

print(dal(lambda x: (x - 2)**2 + (x - 6)**2, 0, 10))
`,
      tests: [
        { name: 'de vuilcontainer', code: 'assert abs(dal(lambda x: (x - 2)**2 + (x - 6)**2, 0, 10) - 4) < 1e-4' },
        { name: 'een scherpe punt', code: 'assert abs(dal(lambda x: abs(x - 7), 0, 10) - 7) < 1e-6' },
        { name: 'dal op de rand', code: 'assert abs(dal(lambda x: 3 * x, 2, 9) - 2) < 1e-6' },
      ],
      hint: 'In het eerste geval wordt `b` gelijk aan `rechts`, in het tweede wordt `a` gelijk aan `links`.',
      explain: 'Elke ronde blijft twee derde over. Na $100$ rondes is het stuk zo klein dat de computer het verschil niet meer ziet.',
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er als je dit programma op het gebergte loslaat?',
      options: [
        { text: 'Het vindt meestal wel een dal, maar misschien niet het diepste', correct: true, why: 'Bij het weggooien van een stuk vertrouwt het op één dal. Het diepste dal kan in het weggegooide stuk zitten.' },
        { text: 'Het vindt altijd het diepste dal', why: 'Dat bewijs werkte alleen bij functies met één dal.' },
        { text: 'Het programma loopt vast', why: 'Het stopt gewoon na $100$ rondes. Het geeft geen waarschuwing, en dat is juist het gevaar.' },
      ],
      explain: 'Weet dus welk soort probleem je hebt voordat je een methode kiest.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Convexe functie**: elk touw ligt boven de grafiek. Dan is elk dal het diepste.
- **Convex gebied**: geen deuken en geen gaten. Lineaire regels geven altijd zo'n gebied.
- Convexe problemen zijn meestal goed oplosbaar, zelfs met miljoenen keuzes.
- Zonder convexiteit kun je vastlopen in een **lokaal minimum**.`,
    },
  ],
};

const geheel: Lesson = {
  id: 'op-geheel',
  title: 'Gehele keuzes',
  summary: 'Ja of nee, één of twee: waarom roosters zo lastig zijn.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een halve machine bestaat niet',
      body: `Een werkplaats koopt machines. Er zijn $11$ mensen en er is $35$ duizend euro.

| | handmachine | automaat |
| --- | --- | --- |
| mensen | $2$ | $1$ |
| prijs (× 1000 euro) | $4$ | $7$ |
| productie per uur | $3$ | $5$ |

Koop je $x$ handmachines en $y$ automaten, dan wil je $3x + 5y$ zo groot mogelijk. Maar nu moeten $x$ en $y$ **hele getallen** zijn.`,
    },
    {
      kind: 'learn',
      title: 'Zoek het zelf',
      body: `Alleen de stippen tellen nog. Sleep naar het beste hele plan. Vergelijk het daarna met het beste plan als komma's wél zouden mogen.`,
      widget: { type: 'geheel', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoe hoog is de productie van het beste **hele** plan?',
      mode: 'number',
      answer: 25,
      explain: 'Vijf automaten en geen handmachines: $5 \\cdot 5 = 25$. Met komma\'s zou $(4{,}2;\\ 2{,}6)$ het beste zijn, met $25{,}6$.',
    },
    {
      kind: 'choice',
      question: 'Iemand rondt $(4{,}2;\\ 2{,}6)$ gewoon af naar $(4, 3)$. Wat is het probleem?',
      options: [
        { text: 'Dat plan is te duur', correct: true, why: '$4 \\cdot 4 + 3 \\cdot 7 = 37$, en er is maar $35$.' },
        { text: 'Er zijn te weinig mensen', why: '$2 \\cdot 4 + 3 = 11$ mensen. Dat past precies.' },
        { text: 'Er is geen probleem', why: 'Reken de kosten na.' },
      ],
      explain: 'Afronden kan je zomaar buiten het toegestane gebied brengen.',
    },
    {
      kind: 'input',
      question: 'Dan maar naar beneden afronden: $(4, 2)$. Dat past wel. Wat is de productie?',
      mode: 'number',
      answer: 22,
      explain: '$3 \\cdot 4 + 5 \\cdot 2 = 22$. Dat is duidelijk minder dan $25$. En het beste plan $(0, 5)$ lijkt er totaal niet op.',
    },
    {
      kind: 'learn',
      title: 'De hoeken zijn weg',
      body: `Bij lineaire problemen kon je van hoek naar hoek lopen. Nu bestaat het gebied uit **losse stippen**. Er is geen rand om langs te lopen, en een buur die slechter is zegt niets over de stippen verderop.

Voor zulke problemen kent niemand een methode die altijd snel is. Dat is geen gebrek aan inspanning: het is een van de grote open vragen van de informatica.`,
    },
    {
      kind: 'learn',
      title: 'Ja of nee',
      body: `Veel keuzes zijn niet "hoeveel", maar "**wel of niet**". Dan mag een letter alleen $0$ (nee) of $1$ (ja) zijn.

Pak een rugzak in. Hij houdt $10$ kilo, en elk ding heeft een gewicht en een aantal punten. Hoeveel punten haal je?`,
      widget: { type: 'rugzak', props: {} },
    },
    {
      kind: 'input',
      question: 'Wat is de hoogste score die in de rugzak past?',
      mode: 'number',
      answer: 46,
      explain: 'Slaapzak en kookset: $5 + 5 = 10$ kg en $24 + 22 = 46$ punten.',
    },
    {
      kind: 'choice',
      question: 'De gretige manier pakt eerst wat de meeste punten per kilo geeft. Dat is de tent, met $5$ punten per kilo. Waarom levert dat maar $41$ op?',
      options: [
        { text: 'De tent laat een gat van $4$ kg over waar niets goeds in past', correct: true, why: 'Elk ding moet er heel in of helemaal niet. Dan telt ook hoe de stukken **samen** passen.' },
        { text: 'De tent heeft te weinig punten', why: 'De tent heeft juist de meeste punten, ook per kilo.' },
        { text: 'De gretige manier maakt een rekenfout', why: 'De sommen kloppen. Het probleem is dat hij niet vooruitkijkt.' },
      ],
      explain: 'Mocht je spullen doorzagen, dan was gretig wél altijd het beste.',
    },
    {
      kind: 'input',
      question: 'Vijf spullen, elk wel of niet mee. Hoeveel verschillende combinaties zijn er?',
      mode: 'number',
      answer: 32,
      explain: '$2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 2^5 = 32$.',
    },
    {
      kind: 'learn',
      title: 'De explosie',
      body: `Bij elk extra ding **verdubbelt** het aantal combinaties. Stel dat een computer er een miljard per seconde nakijkt:

| spullen | tijd |
| --- | --- |
| $30$ | $1$ seconde |
| $50$ | $13$ dagen |
| $100$ | $40$ biljoen jaar |

Het heelal is ongeveer $14$ miljard jaar oud. Alles proberen is dus geen plan.`,
    },
    {
      kind: 'learn',
      title: 'Logica in formules',
      body: `Met nullen en enen kun je ook **regels** opschrijven. Neem $t$ voor de tent en $s$ voor de slaapzak:

- hoogstens één van de twee: $t + s \\le 1$
- minstens één van de twee: $t + s \\ge 1$
- de slaapzak alleen als de tent ook meegaat: $s \\le t$

Controleer de laatste: is $t = 0$, dan moet $s$ ook $0$ zijn. Is $t = 1$, dan mag $s$ alles zijn.`,
    },
    {
      kind: 'choice',
      question: 'Een docent geeft op uur $1$ les aan klas A ($a = 1$) of klas B ($b = 1$), maar niet aan allebei. Het mag ook een vrij uur zijn. Welke regel is dat?',
      options: [
        { text: '$a + b \\le 1$', correct: true, why: 'Alleen de combinatie $a = b = 1$ is verboden, en die geeft $2$.' },
        { text: '$a + b = 1$', why: 'Dan is een vrij uur verboden.' },
        { text: '$a \\le b$', why: 'Dit zegt: klas A alleen als klas B ook les krijgt.' },
      ],
      explain: 'Een schoolrooster bestaat uit duizenden van zulke regeltjes.',
    },
    {
      kind: 'learn',
      title: 'Slim uitsluiten',
      body: `Hoe lossen computers dit dan toch op? Met een **plafond**. Doe eerst alsof komma's mogen. Dat is makkelijk, en het gaf $25{,}6$. Een heel plan kan nooit beter zijn dan dat.

De productie van een heel plan is een heel getal, dus hoogstens $25$. Zodra je een heel plan met $25$ vindt, ben je **klaar**: je hoeft de rest niet te bekijken.

Vind je zo'n plan niet meteen, dan splits je het probleem in twee takken, bijvoorbeeld $x \\le 4$ en $x \\ge 5$, en doe je hetzelfde in elke tak.`,
    },
    {
      kind: 'choice',
      question: 'Je hebt al een heel plan met productie $24$. In een andere tak is het plafond (met komma\'s) $23{,}8$. Wat doe je met die tak?',
      options: [
        { text: 'Overslaan', correct: true, why: 'Alles in die tak is hoogstens $23{,}8$, dus slechter dan wat je al hebt.' },
        { text: 'Verder zoeken, je weet maar nooit', why: 'Je weet het juist wel: boven het plafond zit niets.' },
        { text: 'Afronden naar $24$', why: 'Een plafond rond je nooit naar boven af. Meer dan $23{,}8$ bestaat daar niet.' },
      ],
      explain: 'Deze aanpak heet **branch and bound**: vertakken en begrenzen. Hele stukken van de zoekboom vallen in één keer weg.',
    },
    {
      kind: 'learn',
      title: 'De trein die erop rijdt',
      body: `Eind $2006$ voerde de Nederlandse Spoorwegen een compleet nieuwe dienstregeling in. Duizenden treinen, sporen en personeelsdiensten moesten passen. Wiskundigen hielpen daarbij met programma's voor precies dit soort hele keuzes. In $2008$ kregen ze er een grote internationale prijs voor, de Franz Edelman Award.`,
    },
    {
      kind: 'code',
      title: 'De rugzak, met alles proberen',
      body: 'Schrijf `rugzak(spullen, ruimte)`. Elk ding is een paar `(gewicht, punten)`. Geef de hoogste score. Voor elk ding zijn er twee mogelijkheden: **niet** mee, of **wel** mee (als het past).',
      lang: 'python',
      starter: `def rugzak(spullen, ruimte):
    if not spullen:
        return 0
    gewicht, punten = spullen[0]
    rest = spullen[1:]
    niet = rugzak(rest, ruimte)
    # en als het eerste ding wel meegaat? (alleen als het past)
    return niet

print(rugzak([(6, 30), (5, 24), (5, 22), (3, 9), (1, 2)], 10))
`,
      solution: `def rugzak(spullen, ruimte):
    if not spullen:
        return 0
    gewicht, punten = spullen[0]
    rest = spullen[1:]
    niet = rugzak(rest, ruimte)
    if gewicht > ruimte:
        return niet
    wel = punten + rugzak(rest, ruimte - gewicht)
    return max(niet, wel)

print(rugzak([(6, 30), (5, 24), (5, 22), (3, 9), (1, 2)], 10))
`,
      tests: [
        { name: 'de rugzak uit de les', code: 'assert_equal(rugzak([(6, 30), (5, 24), (5, 22), (3, 9), (1, 2)], 10), 46)' },
        { name: 'niets past', code: 'assert_equal(rugzak([(6, 30)], 5), 0)' },
        { name: 'alles past', code: 'assert_equal(rugzak([(1, 2), (2, 3), (3, 4)], 6), 9)' },
      ],
      hint: 'Gaat het mee, dan is de score `punten + rugzak(rest, ruimte - gewicht)`. Neem het maximum van `wel` en `niet`.',
      explain: 'Dit loopt alle takken af, dus het verdubbelt per ding. Met een tabel van tussenresultaten gaat het bij kleine gewichten veel sneller.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Moeten keuzes **hele getallen** zijn, dan mag je niet zomaar afronden.
- Ja-of-nee-keuzes schrijf je met $0$ en $1$, en daarmee ook regels als "alleen als".
- Het aantal combinaties **verdubbelt** per keuze.
- **Branch and bound** gebruikt het probleem met komma's als plafond en slaat kansloze takken over.`,
    },
  ],
};

const heuristiek: Lesson = {
  id: 'op-heuristiek',
  title: 'Heuristieken',
  summary: 'Gesimuleerd uitgloeien en andere manieren om goed genoeg te zoeken.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Goed genoeg',
      body: `Een pakketbezorger heeft vandaag $120$ adressen. De perfecte route uitrekenen kan dagen duren, en over tien minuten moet de bus weg.

Dan wil je geen perfect antwoord, maar een **goed antwoord op tijd**. Een slimme vuistregel die dat meestal levert, heet een **heuristiek**.`,
    },
    {
      kind: 'input',
      question: 'Je begint thuis en bezoekt drie vrienden: A, B en C. Daarna ga je naar huis. Een route achterstevoren telt als dezelfde. Hoeveel verschillende routes zijn er?',
      mode: 'number',
      answer: 3,
      hint: 'Schrijf alle volgordes van A, B en C op. Welke zijn elkaars omgekeerde?',
      explain: 'Er zijn $6$ volgordes. ABC en CBA zijn dezelfde ronde, dus er blijven er $3$ over.',
    },
    {
      kind: 'learn',
      title: 'De handelsreiziger',
      body: `Dit heet het **handelsreizigersprobleem**: bezoek alle plaatsen één keer, kom terug en maak de ronde zo kort mogelijk. Met meer plaatsen loopt het snel uit de hand:

| plaatsen | routes |
| --- | --- |
| $4$ | $3$ |
| $10$ | $181\\,440$ |
| $13$ | $239\\,500\\,800$ |
| $20$ | ongeveer $6 \\cdot 10^{16}$ |`,
    },
    {
      kind: 'learn',
      title: 'Gretig beginnen',
      body: `De eenvoudigste heuristiek: ga steeds naar het **dichtstbijzijnde** adres waar je nog niet was. Zo'n methode die alleen naar de volgende stap kijkt, heet **gretig**.

De rode stip is het begin. Bekijk de gretige route. Waar gaat het mis?`,
      widget: { type: 'rondreis', props: { start0: 'gretig' } },
    },
    {
      kind: 'choice',
      question: 'Waarom zitten er in een gretige route vaak een paar heel lange stukken?',
      options: [
        { text: 'Vergeten adressen moeten aan het eind alsnog bezocht worden', correct: true, why: 'Eerst zijn alle stappen kort. Aan het eind liggen de overgebleven adressen ver uit elkaar, en je moet ook nog terug.' },
        { text: 'De methode kiest expres verre adressen', why: 'Hij kiest juist steeds het dichtstbijzijnde. Aan het eind is dat gewoon ver weg.' },
        { text: 'Er zit een fout in de figuur', why: 'De methode doet precies wat hij belooft. Hij kijkt alleen niet vooruit.' },
      ],
      explain: 'In de figuur is de gretige route $387$ km, terwijl $285$ mogelijk is: ruim een derde te lang.',
    },
    {
      kind: 'learn',
      title: 'Verbeteren door om te draaien',
      body: `Heb je een route, dan kun je hem vaak beter maken. Knip hem op twee plekken door, draai het stuk ertussen om en plak het weer vast. Wordt de route korter? Houd hem dan zo. Herhaal dat tot geen enkele draai meer helpt.

Klik eerst op **Gretig** en dan op **Stukken omdraaien**.`,
      widget: { type: 'rondreis', props: { start0: 'gretig' } },
    },
    {
      kind: 'choice',
      question: 'Een route kruist zichzelf. Wat weet je dan zeker?',
      options: [
        { text: 'Hij kan korter', correct: true, why: 'Draai het stuk tussen de kruisende wegen om. De twee nieuwe wegen zijn samen korter dan de twee die elkaar kruisten.' },
        { text: 'Hij is de langste route', why: 'Er zijn meestal nog veel slechtere.' },
        { text: 'Niets', why: 'Toch wel: een kruising kun je altijd weghalen, en daar wordt de route korter van.' },
      ],
      explain: 'De kortste route in een plat vlak kruist zichzelf nooit. Dat komt doordat een rechte weg altijd korter is dan een omweg.',
    },
    {
      kind: 'choice',
      question: 'Vanaf de gretige route stopt het omdraaien bij $322$ km. De kortste is $285$. Waarom gaat het niet verder?',
      options: [
        { text: 'Je zit in een lokaal minimum: elke draai maakt het eerst slechter', correct: true, why: 'Om bij de beste route te komen, moet je tijdelijk een langere accepteren. Dat doet deze methode niet.' },
        { text: 'De computer is te langzaam', why: 'Hij heeft alle draaien geprobeerd. Geen enkele hielp.' },
        { text: 'Korter dan $322$ kan niet', why: 'De route van $285$ km bestaat echt.' },
      ],
      explain: 'Dit is het gebergte in de mist uit de les over convexiteit, maar dan met routes.',
    },
    {
      kind: 'learn',
      title: 'Afgekeken van de smid',
      body: `Een smid laat gloeiend metaal **langzaam** afkoelen. De atomen trillen eerst wild, vinden dan een rustige plek en vormen een sterk geheel. Koelt het te snel, dan raken ze vast in een rommelige stand.

Drie onderzoekers van IBM gebruikten dat idee in $1983$ voor zoekproblemen: **gesimuleerd uitgloeien**. Je accepteert soms een **verslechtering**, en steeds minder vaak naarmate de temperatuur daalt.`,
    },
    {
      kind: 'learn',
      title: 'De kans op een stap terug',
      body: `Wordt de route $d$ langer en is de temperatuur $T$, dan accepteer je hem met kans

$$e^{-d/T}$$

- Hoge $T$: de kans is bijna $1$. Je zwerft vrij rond.
- Lage $T$: de kans is bijna $0$. Je accepteert alleen nog verbeteringen.
- Een grote verslechtering is altijd onwaarschijnlijker dan een kleine.`,
    },
    {
      kind: 'input',
      question: 'Een draai maakt de route $10$ km langer, en $T = 10$. Hoe groot is de kans dat je hem accepteert? (Rond af op twee cijfers achter de komma.)',
      mode: 'number',
      answer: 'e^(-1)',
      tolerance: 0.02,
      hint: 'Reken $e^{-10/10} = e^{-1}$ uit, met $e \\approx 2{,}718$.',
      explain: '$1 / 2{,}718 \\approx 0{,}37$. Bij $T = 2$ zou het $e^{-5} \\approx 0{,}007$ zijn.',
    },
    {
      kind: 'order',
      question: 'Zet de stappen van gesimuleerd uitgloeien in de goede volgorde.',
      items: [
        'Begin met een willekeurige route en een hoge temperatuur',
        'Draai een willekeurig stuk van de route om',
        'Korter? Houden. Langer? Alleen houden als het lot het toestaat',
        'Verlaag de temperatuur een beetje en herhaal',
        'Is het koud? Geef de beste route die je onderweg zag',
      ],
      explain: 'Bewaar altijd de beste route die je tegenkwam. De laatste hoeft niet de beste te zijn.',
    },
    {
      kind: 'learn',
      title: 'Kijk hoe het gloeit',
      body: `Klik op **Uitgloeien** en kijk naar de temperatuur. Eerst is het chaos, daarna worden de grote lijnen duidelijk, en op het laatst verdwijnen de kleine foutjes.

Doe het een paar keer. Kom je vaak op $285$ uit?`,
      widget: { type: 'rondreis', props: { start0: 'willekeurig' } },
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er als je de temperatuur veel te **snel** laat dalen?',
      options: [
        { text: 'Je raakt vast in een lokaal minimum', correct: true, why: 'Er is te weinig tijd om uit slechte dalen te klimmen. Net als bij te snel gekoeld metaal.' },
        { text: 'Je vindt sneller het beste antwoord', why: 'Je bent wel sneller klaar, maar vaak met een slechter antwoord.' },
        { text: 'Er verandert niets', why: 'Het tempo van afkoelen is juist de belangrijkste knop.' },
      ],
      explain: 'Hoe langzamer, hoe beter de kans op een goed antwoord. Je ruilt tijd voor kwaliteit.',
    },
    {
      kind: 'input',
      question: 'Een heuristiek vindt een route van $322$ km. Een berekening bewijst dat elke route minstens $280$ km is. Hoeveel procent zit je hoogstens boven het beste?',
      mode: 'number',
      answer: 15,
      unit: '%',
      tolerance: 0.01,
      explain: '$\\frac{322 - 280}{280} = 0{,}15$. Een heuristiek plus een **ondergrens** geeft dus toch een garantie. (Zo\'n grens is het spiegelbeeld van het plafond uit eerdere lessen.)',
    },
    {
      kind: 'code',
      title: 'Stukken omdraaien',
      body: 'Schrijf `verbeter(route, lengte)`: probeer elke draai. Wordt de route korter, houd hem dan en begin opnieuw. Stop als niets meer helpt. De functie `lengte(route)` krijg je erbij. Een stuk omdraaien doe je met `route[i:j][::-1]`.',
      lang: 'python',
      starter: `def verbeter(route, lengte):
    doorgaan = True
    while doorgaan:
        doorgaan = False
        for i in range(len(route) - 1):
            for j in range(i + 2, len(route) + 1):
                nieuw = route[:i] + route[i:j][::-1] + route[j:]
                # is 'nieuw' korter? bewaar hem dan, en zet doorgaan op True
    return route

def lengte(route):
    return sum(abs(route[k] - route[k - 1]) for k in range(len(route)))

print(verbeter([0, 5, 2, 8, 1], lengte))
`,
      solution: `def verbeter(route, lengte):
    doorgaan = True
    while doorgaan:
        doorgaan = False
        for i in range(len(route) - 1):
            for j in range(i + 2, len(route) + 1):
                nieuw = route[:i] + route[i:j][::-1] + route[j:]
                if lengte(nieuw) < lengte(route) - 1e-9:
                    route = nieuw
                    doorgaan = True
    return route

def lengte(route):
    return sum(abs(route[k] - route[k - 1]) for k in range(len(route)))

print(verbeter([0, 5, 2, 8, 1], lengte))
`,
      tests: [
        { name: 'huizen langs een weg', code: 'L = lambda r: sum(abs(r[k] - r[k-1]) for k in range(len(r)))\nassert_equal(L(verbeter([0, 5, 2, 8, 1], L)), 16)' },
        { name: 'een kruising verdwijnt', code: 'import math\nL = lambda r: sum(math.dist(r[k], r[k-1]) for k in range(len(r)))\nassert_equal(L(verbeter([(0,0), (1,1), (1,0), (0,1)], L)), 4)' },
        { name: 'elk adres blijft erin', code: 'L = lambda r: sum(abs(r[k] - r[k-1]) for k in range(len(r)))\nr = verbeter([3, 9, 1, 7, 4, 0], L)\nassert_equal(sorted(r), [0, 1, 3, 4, 7, 9])\nassert_equal(L(r), 18)' },
      ],
      hint: 'Vergelijk `lengte(nieuw)` met `lengte(route) - 1e-9`. Dat piepkleine getal voorkomt dat afrondingsfouten het programma eindeloos laten doorgaan.',
      explain: 'Deze methode heet **2-opt**: je vervangt steeds twee wegen door twee andere.',
    },
    {
      kind: 'learn',
      title: 'En de perfecte route?',
      body: `Vuistregels en exact rekenen werken samen. De heuristiek levert een goede route, branch and bound bewijst hoe ver die nog van het beste kan zitten.

Zo is al in $2006$ een ronde langs $85\\,900$ punten bewezen kortst, voor het maken van een computerchip. "Moeilijk" betekent dus niet "onmogelijk". Het betekent dat niemand een methode kent die **altijd** snel is.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **heuristiek** geeft snel een goed antwoord, zonder garantie dat het het beste is.
- **Gretig** kijkt alleen naar de volgende stap en betaalt daar later voor.
- Stap voor stap verbeteren loopt vast in een **lokaal minimum**.
- **Uitgloeien** accepteert soms een verslechtering, met kans $e^{-d/T}$, en steeds minder vaak.
- Een ondergrens vertelt hoe ver je er hoogstens naast zit.`,
    },
  ],
};

export const optimalisatie: Course = {
  id: 'optimalisatie',
  track: 'wiskunde',
  title: 'Optimalisatie: het beste kiezen',
  tagline: 'Roosters, routes en recepten: de wiskunde van de beste keuze binnen grenzen.',
  description: 'Een bakker met beperkt meel, een vervoerder met honderd adressen, een ziekenhuis dat diensten moet roosteren: allemaal zoeken ze het beste binnen grenzen. Je leert zulke problemen in wiskunde vertalen, ziet waarom het beste antwoord van een lineair probleem altijd op een hoekpunt ligt, en ontdekt wanneer zoeken makkelijk is en wanneer je slimme benaderingen nodig hebt.',
  level: 'midden',
  art: 'polytope',
  prereq: ['lineaire-algebra'],
  lessons: [formules, lineair, simplex, schaduw, convex, geheel, heuristiek],
};
