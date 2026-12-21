import type { Course, Lesson } from '../../types';

// Oneindigheid: tellen door paren te maken, aftelbaar en overaftelbaar,
// de diagonaaltruc van Cantor, en waar die truc de wiskunde zijn grenzen laat zien.

const hotel: Lesson = {
  id: 'on-hotel',
  title: 'Het hotel van Hilbert',
  summary: 'Een vol hotel waar toch nog een gast bij kan.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Tellen zonder getallen',
      body: `Hoe weet je of een zaal evenveel stoelen als mensen heeft, zonder te tellen? Laat iedereen gaan zitten. Zit iedereen, en is er geen stoel over, dan zijn het er evenveel.

Dat is het hele idee: twee groepen zijn **even groot** als je ze precies in **paren** kunt verdelen, iedereen met precies één partner.`,
    },
    {
      kind: 'choice',
      question: 'In een zaal zitten $30$ mensen. Elke stoel is bezet en niemand staat. Hoeveel stoelen zijn er?',
      options: [
        { text: '$30$', correct: true, why: 'Elke stoel hoort bij precies één persoon, en andersom.' },
        { text: 'Dat kun je niet weten zonder de stoelen te tellen', why: 'Je hoeft de stoelen niet te tellen: ze vormen paren met de mensen.' },
        { text: 'Meer dan $30$', why: 'Dan was er een stoel leeg gebleven.' },
      ],
      explain: 'Paren maken werkt ook als tellen onmogelijk is: bij oneindig grote groepen.',
    },
    {
      kind: 'learn',
      title: 'Een oneindig hotel',
      body: `De Duitse wiskundige David Hilbert vertelde in 1924 over een hotel met **oneindig veel kamers**: kamer $1$, kamer $2$, kamer $3$, en zo eindeloos verder. Elke kamer is bezet.

Er komt een nieuwe gast binnen. "Vol," zou elke gewone receptionist zeggen. Maar de manager van dit hotel heeft een plan: iedereen schuift één kamer op.`,
      widget: { type: 'hotel', props: { case0: 'een' } },
    },
    {
      kind: 'choice',
      question: 'Waarom komt er bij het opschuiven niemand op straat te staan?',
      options: [
        { text: 'Elke kamer heeft een volgende kamer, ook al is het hotel vol', correct: true, why: 'Kamer $n$ heeft altijd kamer $n + 1$ achter zich. Er is geen laatste kamer.' },
        { text: 'De laatste gast gaat naar de lobby', why: 'Er is geen laatste gast: na elke kamer komt nog een kamer.' },
        { text: 'Twee gasten delen een kamer', why: 'Iedereen krijgt zijn eigen kamer: gast $n$ gaat naar kamer $n + 1$.' },
      ],
      explain: 'Bij een eindig hotel valt er iemand af. Bij een oneindig hotel niet: kamer $1$ komt vrij en niemand raakt zijn kamer kwijt.',
    },
    {
      kind: 'input',
      question: 'Naar welke kamer verhuist de gast uit kamer $41$?',
      mode: 'number',
      answer: 42,
      explain: 'Iedereen schuift één kamer op: $41 + 1 = 42$.',
    },
    {
      kind: 'learn',
      title: 'Een paar gasten',
      body: `Er komen vijf nieuwe gasten. Dan schuift iedereen vijf kamers op, en de kamers $1$ tot en met $5$ komen vrij.

Kies in de figuur "een paar" en schuif met het aantal.`,
      widget: { type: 'hotel', props: { case0: 'k' } },
    },
    {
      kind: 'input',
      question: 'Er komen $5$ nieuwe gasten. Naar welke kamer gaat de gast uit kamer $10$?',
      mode: 'number',
      answer: 15,
      explain: '$10 + 5 = 15$. De kamers $1$ tot en met $5$ zijn vrij voor de nieuwkomers.',
    },
    {
      kind: 'learn',
      title: 'Een oneindige bus',
      body: `Nu stopt er een bus met **oneindig veel** passagiers: $1, 2, 3, \\ldots$ Opschuiven helpt niet meer, want "oneindig veel kamers opschuiven" bestaat niet.

Het plan: de gast uit kamer $n$ gaat naar kamer $2n$. Dan zijn alle **oneven** kamers vrij, en passagier $m$ krijgt kamer $2m - 1$.`,
      widget: { type: 'hotel', props: { case0: 'bus' } },
    },
    {
      kind: 'input',
      question: 'Naar welke kamer gaat de gast uit kamer $7$?',
      mode: 'number',
      answer: 14,
      explain: '$2 \\times 7 = 14$: een even kamer.',
    },
    {
      kind: 'input',
      question: 'En welke kamer krijgt passagier $4$ uit de bus?',
      mode: 'number',
      answer: 7,
      explain: '$2 \\times 4 - 1 = 7$. De passagiers vullen de oneven kamers $1, 3, 5, 7, \\ldots$',
    },
    {
      kind: 'learn',
      title: 'Een deel even groot als het geheel',
      body: `Wat het hotel laat zien: de oude gasten passen precies in de **even** kamers. De even getallen zijn dus even talrijk als alle getallen $1, 2, 3, \\ldots$, terwijl ze er maar een deel van zijn.

Galileo Galilei merkte iets vergelijkbaars al op in 1638, met de kwadraten $1, 4, 9, 16, \\ldots$ Hij vond het zo vreemd dat hij concludeerde dat je oneindige hoeveelheden niet kunt vergelijken. Ruim tweehonderd jaar later liet Georg Cantor zien dat het wél kan, als je het met paren doet.`,
    },
    {
      kind: 'choice',
      question: 'Wat is waar voor oneindige verzamelingen?',
      options: [
        { text: 'Een deel kan even groot zijn als het geheel', correct: true, why: 'De even getallen vormen precies paren met alle getallen: $n \\leftrightarrow 2n$.' },
        { text: 'Een deel is altijd kleiner dan het geheel', why: 'Dat geldt voor eindige verzamelingen. Bij oneindige gaat het mis: zie de even getallen.' },
        { text: 'Alle oneindige verzamelingen zijn even groot', why: 'Dat lijkt nu zo, maar in de les over het diagonaalbewijs zie je dat het niet klopt.' },
      ],
      explain: 'Dit is zelfs een definitie van oneindig geworden: een verzameling is oneindig als ze even groot is als een deel van zichzelf.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Twee verzamelingen zijn **even groot** als je ze precies in paren kunt verdelen.
- In het hotel van Hilbert past altijd nog een gast bij, en zelfs een oneindige bus.
- Bij oneindige verzamelingen kan een deel even groot zijn als het geheel.`,
    },
  ],
};

const aftelbaar: Lesson = {
  id: 'on-aftelbaar',
  title: 'Aftelbaar',
  summary: 'Even getallen en breuken: precies evenveel als 1, 2, 3, …',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'In een rij zetten',
      body: `Een verzameling heet **aftelbaar** als je alle elementen in één lijst kunt zetten: een eerste, een tweede, een derde, … zodat elk element ergens in de lijst staat.

Dat is hetzelfde als paren maken met de getallen $1, 2, 3, \\ldots$: het eerste element hoort bij $1$, het tweede bij $2$, enzovoort.`,
      widget: { type: 'paren', props: { case0: 'even' } },
    },
    {
      kind: 'input',
      question: 'De even getallen in een lijst: $2, 4, 6, \\ldots$ Welk even getal staat op plek $37$?',
      mode: 'number',
      answer: 74,
      explain: 'Op plek $n$ staat $2n$: $2 \\times 37 = 74$.',
    },
    {
      kind: 'learn',
      title: 'Ook de negatieve getallen',
      body: `De **gehele getallen** lopen naar twee kanten door: $\\ldots, -2, -1, 0, 1, 2, \\ldots$ Waar begint je lijst dan?

De truc: spring heen en weer. $0, 1, -1, 2, -2, 3, -3, \\ldots$ Kies in de figuur "gehele getallen".`,
      widget: { type: 'paren', props: { case0: 'geheel' } },
    },
    {
      kind: 'input',
      question: 'Op welke plek staat $-3$ in de lijst $0, 1, -1, 2, -2, \\ldots$?',
      mode: 'number',
      answer: 7,
      explain: 'Plek $1$: $0$. Plek $2$: $1$. Plek $3$: $-1$. Plek $4$: $2$. Plek $5$: $-2$. Plek $6$: $3$. Plek $7$: $-3$.',
    },
    {
      kind: 'choice',
      question: 'Waarom werkt de lijst "eerst alle positieve getallen, daarna de negatieve" niet?',
      options: [
        { text: 'De positieve getallen houden nooit op, dus je komt nooit bij de negatieve', correct: true, why: 'Op welke plek zou $-1$ staan? Er is geen plek: alle plekken zijn al vergeven aan positieve getallen.' },
        { text: 'Er zijn meer negatieve dan positieve getallen', why: 'Er zijn er precies evenveel: $n \\leftrightarrow -n$.' },
        { text: 'Hij werkt wel, alleen langzaam', why: 'Een lijst moet elk element een eindige plek geven. $-1$ krijgt in deze lijst nooit een plek.' },
      ],
      explain: 'Een goede lijst geeft elk element een plek met een gewoon getal. Heen en weer springen zorgt daarvoor.',
    },
    {
      kind: 'learn',
      title: 'Breuken',
      body: `Breuken lijken veel talrijker: tussen elke twee breuken liggen er oneindig veel andere. Toch kun je ze aftellen.

Zet ze in een rooster: in rij $p$ en kolom $q$ staat de breuk $\\tfrac{p}{q}$. Elke positieve breuk staat er dan ergens in. Tel ze niet rij voor rij af (de eerste rij houdt nooit op), maar **schuin**: diagonaal na diagonaal.`,
      widget: { type: 'breukenrooster', props: {} },
    },
    {
      kind: 'input',
      question: 'Op welke plek komt $\\tfrac23$ als je niets overslaat?',
      mode: 'number',
      answer: 8,
      hint: 'De diagonalen hebben $1, 2, 3, \\ldots$ breuken. Teller plus noemer is op een diagonaal steeds hetzelfde.',
      explain: 'Diagonalen met $1 + 2 + 3 = 6$ breuken komen eerst. Dan $\\tfrac14$ op plek $7$ en $\\tfrac23$ op plek $8$.',
    },
    {
      kind: 'choice',
      question: '$\\tfrac24$ staat ook in het rooster, maar is hetzelfde als $\\tfrac12$. Is dat een probleem?',
      options: [
        { text: 'Nee: je slaat dubbele gewoon over, de lijst blijft een lijst', correct: true, why: 'Kies in de figuur "dubbele overslaan". Elke breuk krijgt nog steeds een plek.' },
        { text: 'Ja: dan zijn er te veel breuken om af te tellen', why: 'Dubbele maken de lijst niet "te lang". Je laat ze weg, en de rest schuift op.' },
        { text: 'Ja: dan klopt het rooster niet meer', why: 'Het rooster klopt; sommige vakjes zijn alleen een andere schrijfwijze van dezelfde breuk.' },
      ],
      explain: 'Met de negatieve breuken erbij (heen en weer springen) zijn álle breuken aftelbaar.',
    },
    {
      kind: 'code',
      title: 'Breuken aftellen',
      body: 'Schrijf `lijst(k)`: de eerste `k` breuken uit het rooster, als paren `(teller, noemer)`, schuin afgeteld en zonder iets over te slaan. Op een diagonaal is `teller + noemer` gelijk; begin met teller `1`.',
      lang: 'python',
      starter: `def lijst(k):
    # telt alleen de eerste rij af: 1/1, 1/2, 1/3, ...
    return [(1, q) for q in range(1, k + 1)]

print(lijst(6))
`,
      solution: `def lijst(k):
    uit = []
    s = 2
    while len(uit) < k:
        for p in range(1, s):
            uit.append((p, s - p))
        s = s + 1
    return uit[:k]

print(lijst(6))
`,
      tests: [
        { name: 'de eerste drie', code: 'assert_equal(lijst(3), [(1, 1), (1, 2), (2, 1)])' },
        { name: 'plek 6 is 3/1', code: 'assert_equal(lijst(6)[-1], (3, 1))' },
        { name: 'plek 8 is 2/3', code: 'assert_equal(lijst(8)[7], (2, 3))' },
        { name: 'precies k breuken', code: 'assert_equal(len(lijst(10)), 10)' },
      ],
      hint: '`s` is teller plus noemer. Loop met `p` van `1` tot `s - 1`; de noemer is dan `s - p`. Verhoog daarna `s`.',
      explain: 'Met de begincode komt $\\tfrac21$ nooit aan de beurt: de eerste rij is oneindig lang. Schuin aftellen bereikt elk vakje.',
    },
    {
      kind: 'learn',
      title: 'Alef-nul',
      body: `Even getallen, gehele getallen, breuken: allemaal even groot als $1, 2, 3, \\ldots$ Die oneindige grootte heeft een naam: $\\aleph_0$, spreek uit "alef-nul". De $\\aleph$ is de eerste letter van het Hebreeuwse alfabet.

Is elke oneindige verzameling aftelbaar? Dat is de vraag van de volgende les.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Aftelbaar**: alle elementen passen in één lijst, elk met een eigen plek.
- Even getallen, gehele getallen (heen en weer springen) en breuken (schuin door het rooster) zijn aftelbaar.
- Die grootte heet $\\aleph_0$.`,
    },
  ],
};

const diagonaal: Lesson = {
  id: 'on-diagonaal',
  title: 'Het diagonaalbewijs',
  summary: 'Waarom je de reële getallen nooit allemaal kunt opsommen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Rijtjes van nullen en enen',
      body: `Neem rijtjes van nullen en enen die eindeloos doorgaan, zoals $0110100\\ldots$ Hoeveel zijn er daarvan? Oneindig veel, maar zijn ze **aftelbaar**?

Begin klein: met rijtjes van lengte $3$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel verschillende rijtjes van lengte $3$ bestaan er, met alleen $0$ en $1$?',
      mode: 'number',
      answer: 8,
      explain: 'Per plek twee keuzes: $2 \\times 2 \\times 2 = 8$. Van $000$ tot en met $111$.',
    },
    {
      kind: 'learn',
      title: 'Iemand claimt een lijst',
      body: `Stel dat iemand zegt: "Hier is een lijst met **alle** eindeloze rijtjes." Georg Cantor liet in 1891 zien hoe je dan altijd een rijtje vindt dat ontbreekt.

Kijk naar de **diagonaal**: het eerste vakje van rij $1$, het tweede vakje van rij $2$, enzovoort. Maak een nieuw rijtje door elk van die vakjes om te draaien.`,
      widget: { type: 'diagonaal', props: { mode0: 'bits' } },
    },
    {
      kind: 'choice',
      question: 'Waarom kan het nieuwe rijtje niet rij $5$ van de lijst zijn?',
      options: [
        { text: 'Op plek $5$ verschilt het van rij $5$', correct: true, why: 'Het vijfde vakje van het nieuwe rijtje is precies het omgekeerde van het vijfde vakje van rij $5$.' },
        { text: 'Het is korter dan rij $5$', why: 'Het nieuwe rijtje gaat ook eindeloos door, net als elke rij.' },
        { text: 'Het kan wel rij $5$ zijn', why: 'Twee rijtjes zijn alleen gelijk als ze op élke plek gelijk zijn. Op plek $5$ verschillen ze.' },
      ],
      explain: 'Hetzelfde geldt voor elke rij $n$: op plek $n$ verschillen ze. Het nieuwe rijtje staat dus nergens in de lijst.',
    },
    {
      kind: 'input',
      question: 'Een lijst begint zo: rij $1$: $0110\\ldots$, rij $2$: $1010\\ldots$, rij $3$: $0011\\ldots$, rij $4$: $1101\\ldots$ Wat zijn de eerste vier cijfers van het nieuwe rijtje?',
      mode: 'text',
      answer: ['1100'],
      placeholder: 'bijvoorbeeld 0101',
      hint: 'De diagonaal is: vakje $1$ van rij $1$, vakje $2$ van rij $2$, enzovoort. Draai elk vakje om.',
      explain: 'De diagonaal is $0, 0, 1, 1$. Omgedraaid: $1100$.',
    },
    {
      kind: 'choice',
      question: '"Dan zet ik het nieuwe rijtje gewoon bovenaan de lijst." Lost dat het probleem op?',
      options: [
        { text: 'Nee: de nieuwe lijst heeft een nieuwe diagonaal, en weer ontbreekt er een rijtje', correct: true, why: 'Probeer het in de figuur: hoe vaak je ook aanvult, er ontbreekt er steeds weer één.' },
        { text: 'Ja: nu staat het rijtje erin', why: 'Dit rijtje wel, maar de truc werkt op elke lijst. Er ontbreekt meteen een ander rijtje.' },
        { text: 'Ja, als je dat oneindig vaak doet', why: 'Ook dan is het resultaat weer een lijst, en die mist volgens dezelfde truc een rijtje.' },
      ],
      explain: 'Het bewijs werkt voor **elke** lijst. Er bestaat dus geen lijst met alle rijtjes: ze zijn niet aftelbaar.',
    },
    {
      kind: 'learn',
      title: 'De reële getallen',
      body: `Hetzelfde werkt voor getallen tussen $0$ en $1$, met hun oneindige rij cijfers achter de komma. De regel: maak van elk cijfer op de diagonaal een $5$, of een $6$ als het al een $5$ was.

Kies in de figuur "kommagetallen".`,
      widget: { type: 'diagonaal', props: { mode0: 'cijfers' } },
    },
    {
      kind: 'input',
      question: 'Een lijst begint met $0{,}1234\\ldots$, $0{,}5555\\ldots$, $0{,}3141\\ldots$ en $0{,}7777\\ldots$ Wat zijn de eerste vier cijfers achter de komma van het nieuwe getal?',
      mode: 'text',
      answer: ['5655', '0,5655', '0.5655'],
      placeholder: 'vier cijfers',
      hint: 'De diagonaal: het 1e cijfer van het 1e getal, het 2e van het 2e, enzovoort. Geen $5$? Dan wordt het een $5$. Wel een $5$? Dan een $6$.',
      explain: 'De diagonaal is $1, 5, 4, 7$. Dat wordt $5, 6, 5, 5$: het getal $0{,}5655\\ldots$',
    },
    {
      kind: 'choice',
      question: 'Waarom alleen vijven en zessen, en geen nullen of negens?',
      options: [
        { text: 'Omdat $0{,}4999\\ldots$ en $0{,}5000\\ldots$ hetzelfde getal zijn', correct: true, why: 'Sommige getallen hebben twee schrijfwijzen. Met alleen vijven en zessen kan het nieuwe getal niet stiekem een andere schrijfwijze van een getal uit de lijst zijn.' },
        { text: 'Omdat $5$ en $6$ geluksgetallen zijn', why: 'Elk ander paar zonder $0$ en $9$ werkt ook, bijvoorbeeld $3$ en $4$.' },
        { text: 'Het maakt niet uit, nullen en negens mogen ook', why: 'Dan zou het nieuwe getal $0{,}4999\\ldots$ kunnen zijn, terwijl $0{,}5$ al in de lijst staat.' },
      ],
      explain: 'Een klein detail dat het bewijs waterdicht maakt.',
    },
    {
      kind: 'choice',
      question: 'Welke verzameling is **niet** aftelbaar?',
      options: [
        { text: 'De getallen tussen $0$ en $1$', correct: true, why: 'Het diagonaalbewijs: elke lijst mist er een.' },
        { text: 'De breuken', why: 'Die kun je schuin door het rooster aftellen.' },
        { text: 'De gehele getallen', why: 'Die tel je af met $0, 1, -1, 2, -2, \\ldots$' },
      ],
      explain: 'Er zijn dus meer reële getallen dan breuken. Oneindig is niet één grootte.',
    },
    {
      kind: 'code',
      title: 'Het ontbrekende rijtje',
      body: 'Schrijf `nieuw(rijen)`. Je krijgt een lijst van `n` rijtjes (teksten van nullen en enen, minstens `n` lang). Geef een rijtje van lengte `n` terug dat van rij `i` verschilt op plek `i`.',
      lang: 'python',
      starter: `def nieuw(rijen):
    return rijen[0][:len(rijen)]

print(nieuw(['0110', '1010', '0011', '1101']))
`,
      solution: `def nieuw(rijen):
    uit = ''
    for i in range(len(rijen)):
        if rijen[i][i] == '0':
            uit = uit + '1'
        else:
            uit = uit + '0'
    return uit

print(nieuw(['0110', '1010', '0011', '1101']))
`,
      tests: [
        { name: 'het voorbeeld', code: "assert_equal(nieuw(['0110', '1010', '0011', '1101']), '1100')" },
        { name: 'verschilt van elke rij', code: "r = ['000', '111', '010']\nn = nieuw(r)\nfor i in range(3):\n    assert n[i] != r[i][i], 'gelijk aan rij ' + str(i + 1) + ' op plek ' + str(i + 1)" },
        { name: 'staat niet in de lijst', code: "r = ['10', '01']\nassert nieuw(r) not in [x[:2] for x in r], 'het rijtje staat al in de lijst'" },
      ],
      hint: 'Loop met `i` over de rijen en kijk naar `rijen[i][i]`. Is het `\'0\'`, voeg dan `\'1\'` toe, en andersom.',
      explain: 'Vier regels code, en elke lijst die je ooit zult maken, mist het rijtje dat deze functie teruggeeft.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Verzamelingen die niet aftelbaar zijn, heten **overaftelbaar**.
- Het **diagonaalbewijs**: draai de diagonaal om, en je hebt iets wat van elke rij in de lijst verschilt.
- De eindeloze rijtjes van $0$ en $1$ en de reële getallen zijn overaftelbaar: er zijn meer reële getallen dan breuken.`,
    },
  ],
};

const macht: Lesson = {
  id: 'on-macht',
  title: 'Machtsverzamelingen',
  summary: 'Een eindeloze toren van steeds grotere oneindigheden.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Deelverzamelingen',
      body: `Een **deelverzameling** van $\\{a, b\\}$ is een keuze uit die elementen. Dat kan: niets, alleen $a$, alleen $b$, of allebei. Dat zijn er vier: $\\{\\}$, $\\{a\\}$, $\\{b\\}$ en $\\{a, b\\}$.

Alle deelverzamelingen samen heten de **machtsverzameling**.`,
      widget: { type: 'deelverzamelingen', props: { n0: 2 } },
    },
    {
      kind: 'input',
      question: 'Hoeveel deelverzamelingen heeft $\\{a, b, c\\}$?',
      mode: 'number',
      answer: 8,
      explain: 'Schuif in de figuur naar $3$: acht stuks, van $\\{\\}$ tot $\\{a, b, c\\}$.',
    },
    {
      kind: 'learn',
      title: 'Erin of eruit',
      body: `Elke deelverzameling is een rijtje keuzes: voor elk element **erin** ($1$) of **eruit** ($0$). Bij $\\{a, b, c\\}$ is $\\{a, c\\}$ het rijtje $101$.

Met $n$ elementen heb je $n$ keer twee keuzes: $2^n$ deelverzamelingen. Daar komt de naam machtsverzameling vandaan.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel deelverzamelingen heeft een verzameling met $10$ elementen?',
      mode: 'number',
      answer: 1024,
      explain: '$2^{10} = 1024$.',
    },
    {
      kind: 'choice',
      question: 'Een deelverzameling van $\\{1, 2, 3, \\ldots\\}$ is ook een rijtje van nullen en enen, maar dan eindeloos. Wat weet je dus over alle deelverzamelingen van $\\{1, 2, 3, \\ldots\\}$?',
      options: [
        { text: 'Ze zijn niet aftelbaar', correct: true, why: 'Het zijn precies de eindeloze rijtjes van nullen en enen uit de vorige les.' },
        { text: 'Ze zijn aftelbaar, net als de getallen zelf', why: 'Het diagonaalbewijs laat zien dat elke lijst van zulke rijtjes er een mist.' },
        { text: 'Het zijn er $2^\\infty$, en dat is gewoon oneindig', why: 'Het is een grotere oneindigheid dan $\\aleph_0$: overaftelbaar.' },
      ],
      explain: 'De machtsverzameling van de natuurlijke getallen is groter dan de natuurlijke getallen zelf.',
    },
    {
      kind: 'learn',
      title: 'De stelling van Cantor',
      body: `Cantor bewees in 1891 dat dit **altijd** zo is: elke verzameling heeft meer deelverzamelingen dan elementen, ook als ze oneindig is.

Probeer het klein. Elk element van $\\{a, b, c\\}$ kiest een deelverzameling. Lukt het om ze zo te kiezen dat elke deelverzameling gekozen wordt? Kijk naar $D$: de elementen die **niet** in hun eigen keuze zitten.`,
      widget: { type: 'cantor' },
    },
    {
      kind: 'choice',
      question: 'Waarom wordt $D$ door geen enkel element gekozen?',
      options: [
        { text: 'Bij elk element $x$ verschillen $D$ en de keuze van $x$ precies in $x$ zelf', correct: true, why: 'Zit $x$ in zijn eigen keuze, dan niet in $D$. Zit $x$ er niet in, dan wel in $D$.' },
        { text: 'Omdat $D$ leeg is', why: '$D$ is niet altijd leeg. Tik wat vakjes om en kijk.' },
        { text: 'Dat is toeval: met andere keuzes lukt het wel', why: 'Probeer het: welke keuzes je ook maakt, $D$ verschilt altijd van elke keuze.' },
      ],
      explain: 'Herken je de truc? De rode vakjes zijn de diagonaal, en $D$ draait die om. Het is het diagonaalbewijs in een klein rooster.',
    },
    {
      kind: 'learn',
      title: 'Een eindeloze toren',
      body: `De stelling van Cantor kun je steeds opnieuw toepassen. De machtsverzameling van $\\mathbb{N}$ is groter dan $\\mathbb{N}$. De machtsverzameling dáárvan is nog groter. En zo verder:

$$\\mathbb{N} \\;<\\; P(\\mathbb{N}) \\;<\\; P(P(\\mathbb{N})) \\;<\\; \\cdots$$

Er is geen grootste oneindigheid.`,
    },
    {
      kind: 'learn',
      title: 'Iets ertussen?',
      body: `Cantor vroeg zich af of er een oneindigheid ligt **tussen** de natuurlijke getallen en de reële getallen. Hij vermoedde van niet. Dat vermoeden heet de **continuümhypothese**.

Het antwoord is verrassend. Kurt Gödel liet in 1940 zien dat je het vermoeden met de gewone axioma's van de wiskunde niet kunt weerleggen. Paul Cohen liet in 1963 zien dat je het ook niet kunt bewijzen.`,
    },
    {
      kind: 'choice',
      question: 'Wat weten we over de continuümhypothese?',
      options: [
        { text: 'Met de gewone axioma’s is ze niet te bewijzen en niet te weerleggen', correct: true, why: 'Gödel (1940) en Cohen (1963) samen.' },
        { text: 'Ze is bewezen', why: 'Cohen liet juist zien dat een bewijs met de gewone axioma’s onmogelijk is.' },
        { text: 'Ze is weerlegd', why: 'Gödel liet zien dat een weerlegging met de gewone axioma’s onmogelijk is.' },
      ],
      explain: 'Een vraag die de gewone wiskunde niet kan beslissen. In de laatste les zie je dat zulke vragen vaker voorkomen.',
    },
    {
      kind: 'code',
      title: 'Alle deelverzamelingen',
      body: 'Schrijf `deel(lijst)`: een lijst met alle deelverzamelingen van `lijst`, elk als lijst. Idee: neem alle deelverzamelingen van de rest, één keer zonder en één keer mét het eerste element.',
      lang: 'python',
      starter: `def deel(lijst):
    return [lijst]

print(deel(['a', 'b']))
`,
      solution: `def deel(lijst):
    if lijst == []:
        return [[]]
    rest = deel(lijst[1:])
    return rest + [[lijst[0]] + d for d in rest]

print(deel(['a', 'b']))
`,
      tests: [
        { name: 'de lege verzameling heeft er één', code: 'assert_equal(deel([]), [[]])' },
        { name: 'drie elementen geeft er acht', code: "assert_equal(len(deel(['a', 'b', 'c'])), 8)" },
        { name: 'alle vier van {a, b}', code: "assert_equal(sorted(sorted(d) for d in deel(['a', 'b'])), [[], ['a'], ['a', 'b'], ['b']])" },
        { name: 'tien elementen geeft er 1024', code: 'assert_equal(len(deel(list(range(10)))), 1024)' },
      ],
      hint: 'Is de lijst leeg, geef dan `[[]]`. Anders: `rest = deel(lijst[1:])`, en geef `rest` plus elke `d` uit `rest` met `lijst[0]` ervoor.',
      explain: 'Elk element verdubbelt het aantal: zonder of met. Zo zie je $2^n$ in de code terug.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een verzameling met $n$ elementen heeft $2^n$ deelverzamelingen.
- **Stelling van Cantor**: de machtsverzameling is altijd groter dan de verzameling zelf, ook bij oneindig.
- Daarmee bestaat er een eindeloze toren van oneindigheden.
- Of er iets tussen $\\mathbb{N}$ en $\\mathbb{R}$ ligt, is met de gewone axioma's niet te beslissen.`,
    },
  ],
};

const paradoxen: Lesson = {
  id: 'on-paradoxen',
  title: 'Paradoxen',
  summary: 'De barbier van Russell, en waarom de verzamelingenleer regels kreeg.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Elke verzameling mag',
      body: `In Cantors verzamelingenleer leek alles te mogen: elke beschrijving geeft een verzameling. "Alle even getallen", "alle rode dingen", "alle verzamelingen". De Duitse logicus Gottlob Frege bouwde de hele rekenkunde op precies dat idee: bij elke eigenschap hoort een verzameling.

In 1902 kreeg Frege een brief van de Britse filosoof Bertrand Russell. Daarin stond een probleem dat zijn werk onderuit haalde.`,
    },
    {
      kind: 'learn',
      title: 'De barbier',
      body: `Het probleem wordt vaak uitgelegd met een verhaal. In een dorp scheert de barbier **precies die mannen die zichzelf niet scheren**. Wie zichzelf scheert, komt niet bij hem; wie zichzelf niet scheert, wordt door hem geschoren.

Scheert de barbier zichzelf? Probeer beide antwoorden.`,
      widget: { type: 'paradox', props: { kind: 'barbier' } },
    },
    {
      kind: 'choice',
      question: 'Wat is de conclusie?',
      options: [
        { text: 'Zo’n barbier kan niet bestaan', correct: true, why: 'Elk antwoord leidt tot een tegenspraak. Dan klopt de beschrijving zelf niet.' },
        { text: 'De barbier scheert zichzelf soms wel en soms niet', why: 'Ook dan: op een dag dat hij zichzelf scheert, mag het niet, en op een dag dat hij het niet doet, moet het.' },
        { text: 'De barbier is een vrouw', why: 'Een leuke uitweg, maar dan gaat het verhaal niet meer over de barbier zelf. Russells versie gaat over iets waar geen uitweg is.' },
      ],
      explain: 'Een beschrijving kan klinken als iets wat bestaat, en toch tegenstrijdig zijn.',
    },
    {
      kind: 'learn',
      title: 'De paradox van Russell',
      body: `Nu de echte versie. Sommige verzamelingen bevatten zichzelf, de meeste niet. De verzameling van alle katten is zelf geen kat, dus bevat ze zichzelf niet.

Neem $R$: de verzameling van **alle verzamelingen die zichzelf niet bevatten**. Bevat $R$ zichzelf?`,
      widget: { type: 'paradox', props: { kind: 'russell' } },
    },
    {
      kind: 'choice',
      question: 'Wat volgt hieruit voor Cantors verzamelingenleer?',
      options: [
        { text: 'Niet elke beschrijving geeft een verzameling', correct: true, why: '$R$ is een beschrijving die tot een tegenspraak leidt. Dus mag niet elke beschrijving een verzameling maken.' },
        { text: 'Verzamelingen bestaan niet', why: 'De meeste verzamelingen zijn prima. Alleen sommige beschrijvingen zijn te ruim.' },
        { text: 'Een verzameling mag nooit andere verzamelingen bevatten', why: 'Dat mag wel; de machtsverzameling bestaat uit verzamelingen. Het probleem zit in "alle verzamelingen die …".' },
      ],
      explain: 'De wiskunde moest preciezer vastleggen welke verzamelingen er wel bestaan.',
    },
    {
      kind: 'choice',
      question: 'Aan welke verzameling uit de vorige les doet $R$ denken?',
      options: [
        { text: 'Aan $D$: de elementen die niet in hun eigen keuze zitten', correct: true, why: 'Allebei kijken ze of iets "in zichzelf" zit, en draaien dat om. Het is weer de diagonaaltruc.' },
        { text: 'Aan de machtsverzameling', why: 'De machtsverzameling bevat alle deelverzamelingen. $R$ draait een ja/nee-vraag om, net als $D$.' },
        { text: 'Aan de even getallen', why: 'Die hebben niets met zichzelf bevatten te maken.' },
      ],
      explain: 'Cantor gebruikte de truc om te laten zien dat iets groter is. Russell gebruikte hem om te laten zien dat iets niet kan bestaan.',
    },
    {
      kind: 'learn',
      title: 'De oplossing: regels',
      body: `In 1908 schreef Ernst Zermelo **axioma's** op: regels voor welke verzamelingen er bestaan. Een van de belangrijkste: je mag alleen een deel **afzonderen** uit een verzameling die al bestaat. "Alle verzamelingen die …" mag niet meer zomaar.

Uitgebreid door Abraham Fraenkel en anderen heten die regels nu **ZFC**. Ze vormen de basis van bijna alle wiskunde.`,
    },
    {
      kind: 'learn',
      title: 'Zinnen over zichzelf',
      body: `De oude Grieken kenden al een verwante puzzel: de **leugenaarsparadox**.

> Deze zin is onwaar.

Is die zin waar, dan is hij onwaar. Is hij onwaar, dan klopt wat hij zegt, en is hij waar.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel woorden telt de beschrijving "het kleinste getal dat niet in minder dan twintig woorden te beschrijven is"?',
      mode: 'number',
      answer: 13,
      explain: 'Dertien woorden. Maar dan beschrijft hij in minder dan twintig woorden een getal dat juist níet in minder dan twintig woorden te beschrijven is. Deze paradox van Berry draait weer om een beschrijving die over zichzelf gaat.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **paradox van Russell**: de verzameling van alle verzamelingen die zichzelf niet bevatten, kan niet bestaan.
- Het is de diagonaaltruc: iets wat over zichzelf gaat, omgedraaid.
- Sinds Zermelo (1908) zeggen axioma's welke verzamelingen er bestaan.`,
    },
  ],
};

const grenzen: Lesson = {
  id: 'on-grenzen',
  title: 'De grenzen van bewijzen',
  summary: 'Gödel in vogelvlucht: ware uitspraken zonder bewijs.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'De droom van Hilbert',
      body: `Na de paradoxen wilde David Hilbert de wiskunde stevig funderen. Zijn droom, in de jaren 1920: een stel axioma's waaruit **elke ware uitspraak** te bewijzen is, en een vaste **methode** die voor elke uitspraak beslist of ze waar is.

Binnen tien jaar bleek dat geen van beide kan. Het bewijs: weer de diagonaaltruc.`,
    },
    {
      kind: 'learn',
      title: 'Stopt dit programma?',
      body: `Sommige programma's stoppen, andere lopen eindeloos door. Stel dat iemand een programma \`stopt(p, x)\` schrijft dat voor elk programma \`p\` en elke invoer \`x\` zegt of \`p(x)\` ooit stopt.

Dan kun je dit programma maken:

\`\`\`python
def omgekeerd(p):
    if stopt(p, p):
        while True:
            pass      # eindeloos doorlopen
    else:
        return        # meteen stoppen
\`\`\`

Het doet het omgekeerde van wat \`stopt\` voorspelt, als je een programma op zichzelf loslaat.`,
    },
    {
      kind: 'learn',
      title: 'Op zichzelf losgelaten',
      body: `Wat doet \`omgekeerd(omgekeerd)\`? Probeer beide antwoorden.`,
      widget: { type: 'paradox', props: { kind: 'stop' } },
    },
    {
      kind: 'choice',
      question: 'Wat is de conclusie?',
      options: [
        { text: 'Een programma dat voor elk programma goed voorspelt of het stopt, kan niet bestaan', correct: true, why: 'Bestond `stopt`, dan bestond ook `omgekeerd`, en dat leidt tot een tegenspraak.' },
        { text: 'Het programma `omgekeerd` heeft een fout', why: '`omgekeerd` doet precies wat er staat. Het probleem zit in de aanname dat `stopt` bestaat.' },
        { text: 'Met een snellere computer lukt het wel', why: 'Het gaat niet om snelheid. Het bewijs werkt voor elke computer.' },
      ],
      explain: 'Alan Turing bewees dit in 1936. Het heet het **stopprobleem**: geen enkel programma kan het voor alle programma’s oplossen.',
    },
    {
      kind: 'choice',
      question: 'Waar zit de diagonaal in dit bewijs?',
      options: [
        { text: 'Een programma wordt op zichzelf losgelaten, en het antwoord wordt omgedraaid', correct: true, why: 'Net als bij Cantor: rij $p$, plek $p$, en dan het omgekeerde doen.' },
        { text: 'In de `while`-lus', why: 'De lus zorgt alleen voor het eindeloos doorlopen. De truc zit in `stopt(p, p)` en het omdraaien.' },
        { text: 'Er zit geen diagonaal in', why: 'Zet alle programma’s in een rooster: rij $p$, kolom $x$, en in elk vakje of $p(x)$ stopt. `omgekeerd` draait de diagonaal om.' },
      ],
      explain: 'Programma’s kun je aftellen, net als breuken. Dus kun je ze in een lijst zetten, en dan werkt de diagonaaltruc.',
    },
    {
      kind: 'learn',
      title: 'Niemand weet het',
      body: `Een voorbeeld waarvan echt niemand weet of het altijd stopt. Begin met een getal. Is het even, deel door $2$; is het oneven, neem $3n + 1$. Herhaal tot je bij $1$ bent.

Vanaf $6$: $6, 3, 10, 5, 16, 8, 4, 2, 1$. Dat zijn $8$ stappen. Het **vermoeden van Collatz** zegt dat je altijd bij $1$ uitkomt. Computers hebben het gecontroleerd voor alle beginwaarden tot boven de $10^{20}$, maar een bewijs is er niet.`,
    },
    {
      kind: 'code',
      title: 'Stoppen met een grens',
      body: 'Je kunt niet altijd voorspellen of iets stopt, maar wel een grens stellen. Schrijf `collatz(n, grens)`: het aantal stappen tot `1`, of `None` als je meer dan `grens` stappen nodig hebt.',
      lang: 'python',
      starter: `def collatz(n, grens):
    stappen = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        stappen = stappen + 1
    return stappen  # let nog niet op de grens

print(collatz(6, 100))
`,
      solution: `def collatz(n, grens):
    stappen = 0
    while n != 1:
        if stappen >= grens:
            return None
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        stappen = stappen + 1
    return stappen

print(collatz(6, 100))
`,
      tests: [
        { name: 'vanaf 6: 8 stappen', code: 'assert_equal(collatz(6, 100), 8)' },
        { name: 'vanaf 1: geen stappen', code: 'assert_equal(collatz(1, 10), 0)' },
        { name: '27 past niet binnen 100 stappen', code: "assert collatz(27, 100) is None, 'verwacht None'" },
        { name: '27 heeft 111 stappen nodig', code: 'assert_equal(collatz(27, 200), 111)' },
      ],
      hint: 'Zet bovenin de lus: `if stappen >= grens: return None`.',
      explain: 'Zo werkt elke praktische controle: "stopte binnen de grens" of "weet ik niet". Een eerlijk "stopt nooit" kan zo’n programma niet geven.',
    },
    {
      kind: 'learn',
      title: 'Gödel',
      body: `Al in 1931 had de Oostenrijkse logicus Kurt Gödel iets vergelijkbaars bewezen over **bewijzen**. Hij liet zien hoe je in de rekenkunde een uitspraak kunt maken die over zichzelf zegt:

> Deze uitspraak is niet te bewijzen.

Het lijkt op de leugenaar, maar met "bewijsbaar" in plaats van "waar". En dat maakt het verschil.`,
    },
    {
      kind: 'choice',
      question: 'Stel dat het systeem alleen ware dingen bewijst. Wat weet je dan over "Deze uitspraak is niet te bewijzen"?',
      options: [
        { text: 'Ze is waar, en niet te bewijzen', correct: true, why: 'Was ze te bewijzen, dan bewees het systeem iets onwaars. Dus is ze niet te bewijzen, en dat is precies wat ze zegt: ze is waar.' },
        { text: 'Ze is onwaar', why: 'Dan zou ze te bewijzen zijn, en dan bewees het systeem iets onwaars.' },
        { text: 'Ze is te bewijzen', why: 'Dan bewees het systeem een uitspraak die zegt dat ze niet te bewijzen is: iets onwaars.' },
      ],
      explain: 'Dat is de **onvolledigheidsstelling** van Gödel: elk betrouwbaar systeem dat sterk genoeg is voor de rekenkunde, heeft ware uitspraken die het niet kan bewijzen.',
    },
    {
      kind: 'choice',
      question: 'Wat zegt de onvolledigheidsstelling **niet**?',
      options: [
        { text: 'Dat je in de wiskunde niets zeker kunt weten', correct: true, why: 'Bewezen stellingen blijven bewezen. Gödel zegt alleen dat niet álles wat waar is, ook te bewijzen is.' },
        { text: 'Dat er ware uitspraken zijn zonder bewijs in het systeem', why: 'Dat zegt de stelling juist wel.' },
        { text: 'Dat de droom van Hilbert niet uitkomt', why: 'Dat zegt de stelling ook: geen stel axioma’s bewijst elke ware uitspraak.' },
      ],
      explain: 'Gödel wordt vaak te breed uitgelegd. Zijn stelling gaat over formele systemen, niet over zekerheid in het algemeen.',
    },
    {
      kind: 'order',
      question: 'Zet deze ontdekkingen in de volgorde waarin ze gedaan werden.',
      items: [
        'Cantor: de reële getallen zijn niet aftelbaar',
        'Russell: de verzameling van alle verzamelingen die zichzelf niet bevatten',
        'Gödel: ware uitspraken zonder bewijs',
        'Turing: het stopprobleem is onoplosbaar',
      ],
      explain: 'Cantor 1891 (het diagonaalbewijs), Russell 1901, Gödel 1931, Turing 1936. Vier keer dezelfde truc, steeds in een nieuw gebied.',
    },
    {
      kind: 'learn',
      title: 'Wat je nu kunt',
      body: `Eén truc, vier grote ontdekkingen:

| wie | wat de diagonaal laat zien |
|---|---|
| Cantor | er zijn meer reële getallen dan breuken |
| Cantor | elke machtsverzameling is groter |
| Russell | niet elke beschrijving is een verzameling |
| Turing | niet elke vraag is door een computer te beslissen |
| Gödel | niet alles wat waar is, is te bewijzen |

En je weet nu dat oneindig geen getal is maar een hele toren van groottes, die je met paren maken kunt vergelijken.`,
    },
  ],
};

export const oneindig: Course = {
  id: 'oneindig',
  track: 'wiskunde',
  title: 'Oneindigheid',
  tagline: 'Sommige oneindigheden zijn groter dan andere — en dat kun je bewijzen.',
  description: 'Oneindig lijkt één ding, maar Georg Cantor ontdekte in de jaren 1870 dat er verschillende maten van bestaan. Je checkt in bij een hotel met oneindig veel kamers, telt alle breuken af, bewijst met een diagonaal dat de reële getallen niet af te tellen zijn, en ziet hoe precies die truc laat zien dat sommige vragen voor geen enkele computer oplosbaar zijn.',
  level: 'midden',
  art: 'diagonal',
  prereq: ['discreet'],
  lessons: [hotel, aftelbaar, diagonaal, macht, paradoxen, grenzen],
};
