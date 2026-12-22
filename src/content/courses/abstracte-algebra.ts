import type { Course, Lesson } from '../../types';

// Groepen en symmetrie: het vierkant, permutaties, Lagrange, homomorfismen, lichamen, Galois.

const vierkant: Lesson = {
  id: 'gs-vierkant',
  title: 'Symmetrieën van een vierkant',
  summary: 'De dihedrale groep en de groepsaxioma’s.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Doe je ogen even dicht',
      body: `Er ligt een vierkant op tafel. Jij doet je ogen dicht. Iemand draait het een kwartslag. Je kijkt weer, en je ziet **niets** aan het vierkant.

Dat is symmetrie: iets **doen** waarna alles er precies zo uitziet als eerst. Symmetrie is dus geen eigenschap van een plaatje, maar een **beweging**. En bewegingen kun je na elkaar doen. Daar begint deze cursus.`,
    },
    {
      kind: 'learn',
      title: 'Twee knoppen',
      body: `Om te zien wat er gebeurt, geven we de hoeken een letter. Er zijn twee knoppen:

- **r**: draai een kwartslag, met de klok mee;
- **s**: klap om, links wordt rechts.

Druk vier keer op r. Druk daarna twee keer op s. Probeer dan van alles door elkaar.`,
      widget: { type: 'vierkant', props: {} },
    },
    {
      kind: 'input',
      question: 'In hoeveel **verschillende** standen kan het vierkant in het vakje liggen?',
      mode: 'number',
      answer: 8,
      hint: 'Hoeveel standen zijn er met de voorkant boven? En hoeveel met de achterkant boven?',
      explain: 'Vier draaiingen, en elk daarvan ook nog omgeklapt: $4 \\times 2 = 8$. Hoe lang je ook drukt, er komt nooit een negende bij.',
    },
    {
      kind: 'learn',
      title: 'Namen voor de acht',
      body: `We schrijven een reeks van links naar rechts: $rs$ betekent **eerst** $r$, **dan** $s$. Twee keer $r$ schrijven we als $r^2$.

De acht bewegingen zijn dan:

$$e,\\; r,\\; r^2,\\; r^3,\\; s,\\; rs,\\; r^2s,\\; r^3s$$

De letter $e$ is **niets doen**. Dat lijkt flauw, maar hij is net zo belangrijk als de $0$ bij optellen.`,
    },
    {
      kind: 'choice',
      question: 'Vier kwartslagen en daarna twee keer omklappen. Wat is $r^4 s^2$?',
      options: [
        { text: '$e$', correct: true, why: 'Vier kwartslagen is een hele slag. Twee keer omklappen heft elkaar op.' },
        { text: '$rs$', why: 'Dat is één kwartslag en één keer omklappen. Hier ben je helemaal terug.' },
        { text: '$r^2$', why: 'Dat is een halve slag. Vier kwartslagen is een hele.' },
      ],
      explain: '$r^4 = e$ en $s^2 = e$. Met zulke regels kun je rekenen zonder nog een vierkant te tekenen.',
    },
    {
      kind: 'choice',
      question: 'Probeer in de figuur eerst $r$ dan $s$, en daarna opnieuw: eerst $s$ dan $r$. Kom je op dezelfde stand uit?',
      widget: { type: 'vierkant', props: {} },
      options: [
        { text: 'Nee, de volgorde maakt uit', correct: true, why: 'Eerst $r$ dan $s$ is $rs$. Eerst $s$ dan $r$ komt uit op $r^3s$.' },
        { text: 'Ja, net als bij $3 + 5$ en $5 + 3$', why: 'Bij getallen optellen maakt de volgorde niet uit. Bij bewegingen vaak wel.' },
      ],
      explain: 'Je kent het van je kleding: eerst sokken en dan schoenen is iets anders dan eerst schoenen en dan sokken.',
    },
    {
      kind: 'learn',
      title: 'De enige regel die je nodig hebt',
      body: `Ligt het vierkant op zijn kop, dan lijkt een kwartslag rechtsom ineens **linksom** te gaan, zoals een klok in de spiegel. In formule:

$$s\\,r = r^3 s$$

Met $r^4 = e$, $s^2 = e$ en deze ene regel kun je **elke** reeks van $r$'en en $s$'en terugbrengen tot één van de acht namen. De figuur doet niets anders.`,
    },
    {
      kind: 'learn',
      title: 'Een groep',
      body: `De acht bewegingen vormen een **groep**. Dat woord betekent: een verzameling met een manier om twee dingen te **combineren**, en vier afspraken.

1. **Je blijft binnen**: de combinatie hoort er ook weer bij.
2. **Haakjes maken niet uit**: $(ab)c = a(bc)$.
3. **Er is een niets doen**: $ea = ae = a$.
4. **Alles kan terug**: bij elke $a$ hoort een $a^{-1}$ met $a\\,a^{-1} = e$.

Meer niet. Alles in deze cursus volgt uit deze vier regels.`,
    },
    {
      kind: 'choice',
      question: 'Welke van deze is **geen** groep?',
      options: [
        { text: 'De hele getallen met **keer**', correct: true, why: 'Het niets-doen is daar $1$. Maar bij $2$ zou $\\frac12$ de weg terug zijn, en dat is geen heel getal.' },
        { text: 'De hele getallen met **plus**', why: 'Niets doen is $0$, en de weg terug van $5$ is $-5$. Alles klopt.' },
        { text: 'De uren op een klok, met plus', why: 'Vier uur verder en dan acht uur verder is terug bij af. Alles kan terug.' },
      ],
      explain: 'De vierde regel gaat het vaakst mis. Een groep is een wereld waarin je alles ongedaan kunt maken.',
    },
    {
      kind: 'learn',
      title: 'Alles in één tabel',
      body: `Een groep past in een tabel, net als de tafels van vermenigvuldiging. Links staat wat je eerst doet, boven wat je daarna doet.

Schuif, en zoek een paar waarbij de volgorde uitmaakt. Kijk daarna eens naar één rij. Wat valt je op?`,
      widget: { type: 'groepstabel', props: { g0: 'vierkant' } },
    },
    {
      kind: 'choice',
      question: 'In elke rij staat elk element **precies één keer**, zoals in een sudoku. Hoe komt dat?',
      options: [
        { text: 'Omdat alles terug kan', correct: true, why: 'Stond er twee keer hetzelfde, $ab = ac$, dan maak je $a$ ongedaan en volgt $b = c$. Dan was het toch hetzelfde vakje.' },
        { text: 'Toeval, bij grotere groepen gaat het mis', why: 'Het geldt voor elke groep. Kijk maar bij de andere knoppen.' },
        { text: 'Omdat de volgorde uitmaakt', why: 'Bij de klok maakt de volgorde niet uit, en daar klopt het ook.' },
      ],
      explain: 'Dit is het eerste kleine bewijs: uit "alles kan terug" volgt iets over de hele tabel.',
    },
    {
      kind: 'choice',
      question: 'Een groep waarin de volgorde **nooit** uitmaakt heet **abels**. Dat zie je aan de tabel: hij is gespiegeld langs de schuine lijn. Welke groep is abels?',
      widget: { type: 'groepstabel', props: { g0: 'klok6' } },
      options: [
        { text: 'De klok van $6$', correct: true, why: 'Eerst $2$ uur en dan $3$ uur verder is hetzelfde als andersom.' },
        { text: 'De driehoek', why: 'Ook die heeft zes bewegingen, maar $rs$ en $sr$ verschillen.' },
        { text: 'Allebei, want ze zijn even groot', why: 'Even groot is niet hetzelfde als gelijk. Bekijk de tabel van de driehoek.' },
      ],
      explain: 'Twee groepen van zes die echt anders in elkaar zitten. Het woord "abels" komt van de Noor Niels Henrik Abel. Hem kom je in de laatste les weer tegen.',
    },
    {
      kind: 'code',
      title: 'Het vierkant in code',
      body: 'De hoeken staan in een lijst: linksboven, rechtsboven, rechtsonder, linksonder. Bij `r` schuift alles één plek door: `[A,B,C,D]` wordt `[D,A,B,C]`. Bij `s` wisselen links en rechts: `[A,B,C,D]` wordt `[B,A,D,C]`. Schrijf `doe(reeks)`: begin met `ABCD`, voer de letters uit en geef de vier letters als tekst.',
      lang: 'python',
      starter: `def doe(reeks):
    a, b, c, d = "ABCD"
    for letter in reeks:
        if letter == "r":
            pass    # schuif door
        else:
            pass    # klap om
    return a + b + c + d

print(doe("rs"), doe("sr"))
`,
      solution: `def doe(reeks):
    a, b, c, d = "ABCD"
    for letter in reeks:
        if letter == "r":
            a, b, c, d = d, a, b, c
        else:
            a, b, c, d = b, a, d, c
    return a + b + c + d

print(doe("rs"), doe("sr"))
`,
      tests: [
        { name: 'één kwartslag', code: 'assert_equal(doe("r"), "DABC")' },
        { name: 'vier kwartslagen is niets', code: 'assert_equal(doe("rrrr"), "ABCD")\nassert_equal(doe("rs"), "ADCB")' },
        { name: 'de regel sr = rrrs', code: 'assert_equal(doe("sr"), doe("rrrs"))\nassert_equal(doe("sr"), "CBAD")' },
        { name: 'er zijn er precies acht', code: 'from itertools import product\nassert_equal(len({doe(p) for n in range(6) for p in product("rs", repeat=n)}), 8)' },
      ],
      hint: 'In Python kun je alles tegelijk verwisselen: `a, b, c, d = d, a, b, c`.',
      explain: 'De laatste test probeert alle reeksen tot vijf letters. Er komen nooit meer dan acht standen uit.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Symmetrie** is iets doen waarna alles er hetzelfde uitziet.
- Een vierkant heeft **acht** symmetrieën, gemaakt van $r$ en $s$.
- Een **groep**: combineren blijft binnen, haakjes maken niet uit, er is een niets-doen, en alles kan terug.
- Bij een **abelse** groep maakt de volgorde niet uit.

Waarom dit belangrijk is? In $1918$ bewees Emmy Noether dat bij elke vloeiende symmetrie van de natuurwetten iets hoort dat **behouden** blijft. Dat de wetten morgen dezelfde zijn als vandaag, is de reden dat energie niet verdwijnt.`,
    },
  ],
};

const permutaties: Lesson = {
  id: 'gs-permutaties',
  title: 'Permutaties',
  summary: 'Cykels, pariteit en de 15-puzzel.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Husselen',
      body: `Schud een stapel kaarten. Laat zes mensen van stoel wisselen. Zet de boeken op je plank in een andere volgorde. Steeds gebeurt er hetzelfde: dezelfde dingen, op andere plekken.

Zo'n verwisseling heet een **permutatie**. En let op: je kunt ze na elkaar doen, je kunt ze terugdraaien, en niets doen mag ook. Alle verwisselingen samen vormen dus een **groep**.`,
    },
    {
      kind: 'input',
      question: 'Op hoeveel manieren kun je $3$ mensen over $3$ stoelen verdelen?',
      mode: 'number',
      answer: 6,
      explain: '$3 \\cdot 2 \\cdot 1 = 6$. Bij $n$ dingen zijn het er $n!$. De groep van alle verwisselingen van $n$ dingen heet $S_n$.',
    },
    {
      kind: 'learn',
      title: 'Volg de pijlen',
      body: `Hier gaat ding $1$ naar plek $3$, ding $3$ naar plek $5$, en ding $5$ naar plek $1$. Dat is een **rondje**. Zo'n rondje heet een **cykel**, en je schrijft het als $(1\\;3\\;5)$.

Elke kleur in de figuur is één cykel. Elke permutatie valt vanzelf in zulke losse rondjes uiteen.`,
      widget: { type: 'permutatie', props: {} },
    },
    {
      kind: 'choice',
      question: 'Ding $1$ gaat naar plek $2$, ding $2$ naar $4$, ding $4$ naar $1$, en ding $3$ blijft staan. Hoe schrijf je dat?',
      options: [
        { text: '$(1\\;2\\;4)$', correct: true, why: 'Eén gaat naar twee, twee naar vier, en vier weer terug naar één. Wat blijft staan, laat je weg.' },
        { text: '$(1\\;4\\;2)$', why: 'Dat zegt: één gaat naar vier. Dat is precies het rondje de andere kant op.' },
        { text: '$(1\\;2\\;3\\;4)$', why: 'Dan zou ook drie meedoen.' },
      ],
      explain: 'Lees een cykel als "gaat naar". Aan het eind spring je terug naar het begin.',
    },
    {
      kind: 'input',
      question: 'Je doet $(1\\;2\\;3)(4\\;5)$ steeds opnieuw. Na hoeveel keer staat alles **voor het eerst** weer op zijn plek?',
      mode: 'number',
      answer: 6,
      hint: 'Het rondje van drie is terug na $3$, $6$, $9$, … keer. En het rondje van twee?',
      explain: 'Je zoekt het kleinste getal dat door $3$ én door $2$ deelbaar is. Dat is $6$. Dit aantal heet de **orde** van de permutatie.',
    },
    {
      kind: 'learn',
      title: 'De perfecte schudbeurt',
      body: `Splits een spel van $52$ kaarten precies in tweeën, en laat de helften **om en om** in elkaar vallen, met de bovenste kaart steeds bovenop.

Eén keer lijkt dat flink geschud. Maar het is gewoon een permutatie, en die heeft een orde. Na precies **acht** perfecte schudbeurten ligt het hele spel weer in de beginvolgorde. Goochelaars maken daar gebruik van.`,
    },
    {
      kind: 'learn',
      title: 'Alles is wisselen',
      body: `Elke verwisseling kun je maken met kleine stapjes: steeds **twee** dingen omruilen. Voor $(1\\;2\\;3)$ heb je twee wissels nodig.

Er zijn wel veel manieren. Je kunt ook vier wissels gebruiken, of zes. Maar nooit drie of vijf! Kies "Alles terug" en probeer het: tik steeds op twee nummers, en let op **even** en **oneven**.`,
      widget: { type: 'permutatie', props: {} },
    },
    {
      kind: 'choice',
      question: 'Iemand maakt een permutatie met $7$ wissels. Kun jij dezelfde permutatie maken met $4$ wissels?',
      options: [
        { text: 'Nee, nooit', correct: true, why: 'Eén wissel verandert even in oneven en andersom. Na zeven wissels is hij oneven, na vier wissels even.' },
        { text: 'Ja, als je slim wisselt', why: 'Slim wisselen kan het aantal kleiner maken, bijvoorbeeld van $7$ naar $5$ of $3$. Maar het blijft oneven.' },
        { text: 'Dat hangt van de permutatie af', why: 'Bij elke permutatie ligt vast of hij even of oneven is.' },
      ],
      explain: 'Of een permutatie even of oneven is heet de **pariteit**. Precies de helft van alle permutaties is even (bij twee of meer dingen).',
    },
    {
      kind: 'learn',
      title: 'Een puzzel van duizend dollar',
      body: `Rond $1880$ was de hele wereld verslaafd aan een doosje met vijftien schuivende steentjes. De puzzelmaker Sam Loyd loofde later duizend dollar uit voor wie één stand kon oplossen: alles goed, alleen de $14$ en de $15$ **verwisseld**.

Niemand heeft dat geld ooit gekregen. Probeer het maar even.`,
      widget: { type: 'vijftien', props: { start0: 'wissel' } },
    },
    {
      kind: 'learn',
      title: 'Waarom het niet kan',
      body: `Bij elke zet ruilt één steen van plek met het **lege vak**. Dat is één wissel. En het lege vak springt van een blauw naar een grijs vak, of terug.

- Na een **even** aantal zetten is de husseling even, en staat het lege vak op dezelfde kleur als eerst.
- Na een **oneven** aantal zetten is de husseling oneven, en staat het op de andere kleur.

Bij Loyd staat het lege vak op zijn eigen plek, dus even. Maar $14$ en $15$ omruilen is **één** wissel: oneven. Die twee kunnen nooit samengaan.`,
    },
    {
      kind: 'input',
      question: 'Je haalt alle steentjes eruit en legt ze **willekeurig** terug. Hoe groot is de kans dat de puzzel oplosbaar is, in procenten?',
      mode: 'number',
      answer: 50,
      unit: '%',
      explain: 'Precies de helft van de standen klopt met de regel. En al in $1879$ werd bewezen dat die helft ook echt allemaal lukt.',
    },
    {
      kind: 'choice',
      question: 'Van een Rubiks kubus peuter je één hoekblokje los, je draait het een slag, en je drukt het terug. Wat denk je?',
      options: [
        { text: 'De kubus kan nu onoplosbaar zijn', correct: true, why: 'Ook hier is er iets dat bij elke zet gelijk blijft. Met peuteren doorbreek je dat.' },
        { text: 'Met genoeg zetten komt alles goed', why: 'Dat dacht men bij de $14$ en de $15$ ook.' },
      ],
      explain: 'Bij willekeurig in elkaar zetten is maar één op de $12$ kubussen oplosbaar. Wat overblijft zijn nog altijd ruim $43$ triljoen standen ($4{,}3 \\cdot 10^{19}$).',
    },
    {
      kind: 'code',
      title: 'Even of oneven?',
      body: 'Tel hoeveel **paren** in de verkeerde volgorde staan: een groter getal vóór een kleiner. Is dat aantal even, dan is de permutatie even. Schrijf `is_even(p)`.',
      lang: 'python',
      starter: `def is_even(p):
    fout = 0
    for i in range(len(p)):
        for j in range(i + 1, len(p)):
            pass    # staat p[i] verkeerd voor p[j]?
    return fout % 2 == 0

print(is_even([1, 2, 3]), is_even([2, 1, 3]))
`,
      solution: `def is_even(p):
    fout = 0
    for i in range(len(p)):
        for j in range(i + 1, len(p)):
            if p[i] > p[j]:
                fout += 1
    return fout % 2 == 0

print(is_even([1, 2, 3]), is_even([2, 1, 3]))
`,
      tests: [
        { name: 'niets verwisseld', code: 'assert_equal(is_even([1, 2, 3]), True)' },
        { name: 'één wissel', code: 'assert_equal(is_even([2, 1, 3]), False)' },
        { name: 'een rondje van drie', code: 'assert_equal(is_even([2, 3, 1]), True)' },
        { name: 'de puzzel van Loyd', code: 'assert_equal(is_even([1,2,3,4,5,6,7,8,9,10,11,12,13,15,14]), False)' },
        { name: 'precies de helft', code: 'from itertools import permutations\nassert_equal(sum(is_even(p) for p in permutations(range(5))), 60)' },
      ],
      hint: '`if p[i] > p[j]: fout += 1`',
      explain: 'Van de $120$ permutaties van vijf dingen zijn er $60$ even. Die zestig vormen zelf weer een groep, en die speelt in de laatste les de hoofdrol.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **permutatie** is een verwisseling. Alle permutaties van $n$ dingen vormen een groep met $n!$ elementen.
- Elke permutatie bestaat uit losse rondjes: **cykels**.
- De **orde** is hoe vaak je hem moet herhalen tot alles terug is.
- Elke permutatie is **even** of **oneven**, hoe je hem ook maakt.
- Iets dat bij elke zet gelijk blijft, bewijst dat sommige standen onbereikbaar zijn.`,
    },
  ],
};

const lagrange: Lesson = {
  id: 'gs-lagrange',
  title: 'Ondergroepen en Lagrange',
  summary: 'Waarom de orde van een ondergroep de groepsorde deelt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een groep in een groep',
      body: `Neem de acht symmetrieën van het vierkant. Gebruik nu alleen de draaiingen: $e, r, r^2, r^3$. Hoe je die ook combineert, je komt nooit bij een omgeklapte stand uit. Ze vormen **zelf** een groep.

Zo'n kleine groep binnen een grote heet een **ondergroep**.`,
    },
    {
      kind: 'choice',
      question: 'Welke verzameling is ook een ondergroep van de acht?',
      options: [
        { text: '$\\{e, s\\}$', correct: true, why: 'Twee keer omklappen is niets doen. Je blijft binnen, en alles kan terug.' },
        { text: '$\\{e, r\\}$', why: 'Twee keer $r$ is $r^2$, en die zit er niet in.' },
        { text: '$\\{r, r^2, r^3\\}$', why: 'Niets doen ontbreekt. En $r \\cdot r^3 = e$ valt erbuiten.' },
      ],
      explain: 'De snelle controle: zit $e$ erin, en blijf je binnen als je combineert en terugdraait?',
    },
    {
      kind: 'input',
      question: 'Een klok met $12$ uren, van $0$ tot en met $11$. Begin bij $0$ en doe steeds $4$ erbij. Hoeveel **verschillende** uren kom je tegen?',
      mode: 'number',
      answer: 3,
      explain: '$0, 4, 8$, en dan weer $0$. Dit is een ondergroep met $3$ elementen.',
    },
    {
      kind: 'learn',
      title: 'Schuif hem door',
      body: `Rood is die ondergroep $\\{0, 4, 8\\}$. Tel er bij alle drie $1$ bij op, en je krijgt $\\{1, 5, 9\\}$. Dezelfde driehoek, een stukje gedraaid. Nog eens, en nog eens.

Speel met het aantal uren en de stap. Kijk steeds naar de som eronder: **grootte × aantal**.`,
      widget: { type: 'nevenklassen', props: {} },
    },
    {
      kind: 'choice',
      question: 'Hebben al die gekleurde kopieën altijd **even veel** hoekpunten?',
      options: [
        { text: 'Ja, want doorschuiven kun je terugdraaien', correct: true, why: 'Twee verschillende punten blijven na het schuiven verschillend. Er gaat dus niets verloren.' },
        { text: 'Nee, de laatste is soms kleiner', why: 'Zoek maar een voorbeeld in de figuur. Het lukt niet.' },
      ],
      explain: 'En ze **overlappen nooit half**: twee kopieën zijn helemaal gelijk of helemaal los van elkaar.',
    },
    {
      kind: 'learn',
      title: 'De stelling van Lagrange',
      body: `Zet die twee feiten naast elkaar. De hele groep is verdeeld in kopieën die **even groot** zijn en **niet overlappen**. Dan moet gelden:

$$\\text{grootte groep} = \\text{grootte ondergroep} \\times \\text{aantal kopieën}$$

De grootte van een ondergroep is dus altijd een **deler** van de grootte van de groep. Dit geldt voor elke eindige groep, van klokken tot Rubiks kubussen. De kopieën heten **nevenklassen**.`,
    },
    {
      kind: 'order',
      question: 'Zet het bewijs in de goede volgorde.',
      items: [
        'Neem een ondergroep $H$ van een eindige groep.',
        'Verschuif $H$ met elk element van de groep. Zo krijg je kopieën.',
        'Elke kopie is even groot als $H$, want verschuiven kan terug.',
        'Twee kopieën zijn gelijk of helemaal los van elkaar.',
        'De groep valt dus uiteen in stukken die allemaal even groot zijn als $H$.',
        'Dus deelt de grootte van $H$ de grootte van de groep.',
      ],
      explain: 'Nergens gebruik je wát er in de groep zit. Daarom geldt de stelling overal.',
    },
    {
      kind: 'choice',
      question: 'Een groep heeft $8$ elementen. Welke grootte kan een ondergroep **niet** hebben?',
      options: [
        { text: '$3$', correct: true, why: '$3$ is geen deler van $8$. Je hoeft er niet eens naar te zoeken.' },
        { text: '$2$', why: '$2$ deelt $8$. Denk aan $\\{e, s\\}$ bij het vierkant.' },
        { text: '$4$', why: '$4$ deelt $8$. Dat zijn de vier draaiingen.' },
      ],
      explain: 'Zo spaart één stelling je eindeloos proberen uit.',
    },
    {
      kind: 'learn',
      title: 'Niet andersom lezen',
      body: `Lagrange zegt: de grootte **moet** een deler zijn. Hij zegt niet dat er bij elke deler ook echt een ondergroep is.

Het kleinste tegenvoorbeeld: de even permutaties van vier dingen. Dat is een groep met $12$ elementen. Hij heeft ondergroepen van $1$, $2$, $3$, $4$ en $12$. Maar eentje van $6$ bestaat niet.`,
    },
    {
      kind: 'input',
      question: 'Een klok met $11$ uren. Je begint bij $0$ en doet steeds $3$ erbij. Hoeveel verschillende uren kom je tegen?',
      mode: 'number',
      answer: 11,
      hint: 'Welke delers heeft $11$?',
      explain: '$11$ is een priemgetal, met alleen $1$ en $11$ als delers. Je blijft niet op $0$ staan, dus je komt overal.',
    },
    {
      kind: 'learn',
      title: 'Van klokken naar machten',
      body: `Neem de getallen $1, 2, 3, 4, 5, 6$ en **vermenigvuldig** ze op een klok van $7$. Dat is een groep met $6$ elementen.

Neem een getal $a$ en kijk naar $a, a^2, a^3, \\dots$ tot je weer bij $1$ bent. Dat rondje is een ondergroep, dus zijn lengte deelt $6$. Na $6$ stappen ben je dus **zeker** terug bij $1$:

$$a^6 = 1 \\text{ op de klok van } 7$$

Voor elk priemgetal $p$ geldt net zo $a^{p-1} = 1$ (als $a$ geen veelvoud van $p$ is). Dat is de **kleine stelling van Fermat**. Je krijgt hem cadeau van Lagrange.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $3^{100}$ op de klok van $7$? Gebruik dat $3^6 = 1$.',
      mode: 'number',
      answer: 4,
      hint: '$100 = 16 \\cdot 6 + 4$. Alle blokken van zes worden $1$. Wat blijft er over?',
      explain: 'Er blijft $3^4 = 81$ over, en $81 = 11 \\cdot 7 + 4$. Het antwoord is $4$. Dezelfde truc zit in de versleuteling RSA.',
    },
    {
      kind: 'code',
      title: 'Bouw de ondergroep',
      body: 'Schrijf `ondergroep(n, stap)`: begin bij $0$ op een klok met `n` uren, doe steeds `stap` erbij tot je weer bij $0$ bent, en geef de uren als **gesorteerde** lijst.',
      lang: 'python',
      starter: `def ondergroep(n, stap):
    uren = [0]
    x = stap % n
    # ga door tot x weer 0 is
    return sorted(uren)

print(ondergroep(12, 4))
`,
      solution: `def ondergroep(n, stap):
    uren = [0]
    x = stap % n
    while x != 0:
        uren.append(x)
        x = (x + stap) % n
    return sorted(uren)

print(ondergroep(12, 4))
`,
      tests: [
        { name: 'klok van 12, stap 4', code: 'assert_equal(ondergroep(12, 4), [0, 4, 8])' },
        { name: 'stap 8 geeft dezelfde', code: 'assert_equal(ondergroep(12, 8), [0, 4, 8])' },
        { name: 'priem: alles of niets', code: 'assert_equal(len(ondergroep(11, 3)), 11)\nassert_equal(ondergroep(11, 0), [0])' },
        { name: 'Lagrange klopt overal', code: 'assert all(n % len(ondergroep(n, s)) == 0 for n in range(1, 40) for s in range(n))\nassert_equal(len(ondergroep(39, 13)), 3)' },
      ],
      hint: 'Gebruik `while x != 0:`. Zet `x` in de lijst en doe daarna `x = (x + stap) % n`.',
      explain: 'De laatste test controleert Lagrange voor alle klokken tot $39$ uren. Dat is geen bewijs, maar wel een fijne controle.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **ondergroep** is een groep binnen een groep.
- Verschoven kopieën (**nevenklassen**) zijn even groot en overlappen niet.
- **Lagrange**: de grootte van een ondergroep deelt de grootte van de groep.
- Niet bij elke deler hoort een ondergroep.
- Een groep met een **priemgetal** aan elementen heeft alleen de twee flauwe ondergroepen: niets en alles.`,
    },
  ],
};

const homomorfismen: Lesson = {
  id: 'gs-homomorfismen',
  title: 'Homomorfismen',
  summary: 'Structuurbehoudende afbeeldingen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Vergeten zonder iets te breken',
      body: `Gooi van een heel getal bijna alles weg. Onthoud alleen of het **even** of **oneven** is. Kun je dan nog optellen?

Ja! Even plus oneven is oneven. Oneven plus oneven is even. Je hoeft de getallen zelf niet meer te kennen. Je hebt alle hele getallen vertaald naar een wereld met maar **twee** dingen, en het optellen heeft het overleefd.`,
    },
    {
      kind: 'choice',
      question: 'Is $123\\,456\\,789 + 987\\,654\\,321$ even of oneven?',
      options: [
        { text: 'Even', correct: true, why: 'Oneven plus oneven is even. Je hoefde de som niet uit te rekenen.' },
        { text: 'Oneven', why: 'Beide getallen eindigen op een oneven cijfer. Oneven plus oneven is even.' },
      ],
      explain: 'Dat is de kracht: eerst vertalen naar iets kleins, en dan pas rekenen.',
    },
    {
      kind: 'learn',
      title: 'Twee routes, één antwoord',
      body: `Zo'n vertaling $f$ van de ene groep naar de andere heet een **homomorfisme** als het niet uitmaakt of je eerst combineert of eerst vertaalt:

$$f(a \\cdot b) = f(a) \\cdot f(b)$$

Links combineer je in de **oude** groep, rechts in de **nieuwe**. Het woord is Grieks en betekent "gelijke vorm".`,
    },
    {
      kind: 'learn',
      title: 'Volg beide routes',
      body: `De oude groep is de klok van $12$. De vertaling is: neem de **rest bij delen door $4$**. De nieuwe groep is de klok van $4$.

Schuif aan de getallen. Boven langs en onder langs kom je steeds op hetzelfde uit. Probeer daarna de andere vertalingen. Er zit er één tussen die niet deugt.`,
      widget: { type: 'homomorfisme', props: { m0: 'vier' } },
    },
    {
      kind: 'input',
      question: 'Neem de rest bij $4$ van $11$ en van $10$, en tel die op de klok van $4$ bij elkaar op. Wat komt eruit?',
      mode: 'number',
      answer: 1,
      explain: '$3 + 2 = 5$, en dat is $1$ op de klok van $4$. De andere route: $11 + 10 = 21$ is $9$ op de klok van $12$, en de rest bij $4$ is $1$.',
    },
    {
      kind: 'choice',
      question: 'De vertaling "kwadraat" is **geen** homomorfisme voor optellen. Waarom niet?',
      options: [
        { text: '$(a + b)^2$ is meestal niet gelijk aan $a^2 + b^2$', correct: true, why: 'Er komt nog $2ab$ bij. Boven langs krijg je die wel, onder langs niet.' },
        { text: 'Kwadraten worden te groot voor de klok', why: 'Op de klok blijft alles tussen $0$ en $11$. Dat is het probleem niet.' },
        { text: 'Twee getallen kunnen hetzelfde kwadraat hebben', why: 'Bij "rest bij $4$" krijgen ook meerdere getallen hetzelfde antwoord, en daar gaat het wel goed.' },
      ],
      explain: 'De bekende fout $(a+b)^2 = a^2 + b^2$ is dus precies de fout om te denken dat kwadrateren een homomorfisme is.',
    },
    {
      kind: 'learn',
      title: 'Je kent er al een paar',
      body: `| vertaling | wat overleeft |
| --- | --- |
| logaritme | $\\log(ab) = \\log a + \\log b$ |
| e-macht | $e^{a+b} = e^a \\cdot e^b$ |
| determinant | $\\det(AB) = \\det A \\cdot \\det B$ |
| even/oneven | even · oneven = oneven |

De eerste maakt van keer een plus. Eeuwenlang rekenden zeelieden, sterrenkundigen en ingenieurs daarmee, met logaritmetafels en rekenlinialen. De laatste is de pariteit van permutaties uit les $2$.`,
    },
    {
      kind: 'input',
      question: '$\\det A = 3$ en $\\det B = -2$. Hoe groot is $\\det(AB)$?',
      mode: 'number',
      answer: -6,
      explain: '$3 \\cdot (-2) = -6$. Je hoeft de matrices niet eens te zien.',
    },
    {
      kind: 'learn',
      title: 'De kern: wat verdwijnt',
      body: `Sommige elementen worden vertaald naar **niets doen**. Samen heten ze de **kern**. Bij "rest bij $4$" op de klok van $12$ is dat $\\{0, 4, 8\\}$: precies de veelvouden van vier.

Dat is weer een ondergroep. Hij vertelt hoeveel je bij het vertalen vergeet. Is de kern alleen $\\{0\\}$, dan vergeet je niets.`,
      widget: { type: 'homomorfisme', props: { m0: 'vier' } },
    },
    {
      kind: 'input',
      question: 'Kies nu "rest bij $3$" op de klok van $12$. Hoeveel elementen heeft de kern?',
      mode: 'number',
      answer: 4,
      explain: '$\\{0, 3, 6, 9\\}$. Dat zijn alle getallen met rest $0$.',
    },
    {
      kind: 'learn',
      title: 'Een mooie som',
      body: `Kijk naar de aantallen:

- rest bij $4$: kern $3$, uitkomsten $4$, en $3 \\times 4 = 12$;
- rest bij $3$: kern $4$, uitkomsten $3$, en $4 \\times 3 = 12$;
- keer $5$: kern $1$, uitkomsten $12$, en $1 \\times 12 = 12$.

Dat klopt altijd:

$$\\text{grootte groep} = \\text{kern} \\times \\text{uitkomsten}$$

Alles wat dezelfde uitkomst geeft, is een nevenklasse van de kern. Het is Lagrange in een nieuw jasje.`,
    },
    {
      kind: 'choice',
      question: 'Je zoekt een homomorfisme van de klok van $5$ naar de klok van $3$. Wat vind je?',
      options: [
        { text: 'Alleen het flauwe: alles gaat naar $0$', correct: true, why: 'Het aantal uitkomsten moet $5$ delen, én het moet een ondergroep van de klok van $3$ zijn. Alleen $1$ kan allebei.' },
        { text: 'De rest bij $3$', why: 'Probeer $4 + 1$: op de klok van $5$ is dat $0$. Maar de resten zijn $1$ en $1$, samen $2$.' },
        { text: 'Er bestaat er helemaal geen', why: 'Alles naar $0$ sturen mag altijd: $0 + 0 = 0$.' },
      ],
      explain: 'Zonder te zoeken weet je al dat er niets te vinden is.',
    },
    {
      kind: 'choice',
      question: 'Vergeet een vertaling niets en raakt hij alles, dan zijn de groepen eigenlijk **dezelfde** met andere namen. Dat heet **isomorf**. Is de klok van $4$ isomorf met twee lichtschakelaars?',
      widget: { type: 'groepstabel', props: { g0: 'klein' } },
      options: [
        { text: 'Nee: bij de schakelaars is alles na twee keer terug, bij de klok niet', correct: true, why: 'Op de schuine lijn van deze tabel staat overal $00$. Bij de klok van $4$ is $1 + 1 = 2$, niet $0$.' },
        { text: 'Ja, ze hebben allebei vier elementen', why: 'Even groot is niet genoeg. Vergelijk de schuine lijnen van de twee tabellen.' },
        { text: 'Ja, want bij allebei maakt de volgorde niet uit', why: 'Dat is waar, maar ook dat is niet genoeg.' },
      ],
      explain: 'Dit zijn wel meteen **alle** groepen van vier. Elke andere is een van deze twee in vermomming.',
    },
    {
      kind: 'code',
      title: 'Overleeft het optellen?',
      body: 'Schrijf `is_homo(f, n, m)`. Controleer voor **alle** paren `a`, `b` op de klok van `n` of `f((a + b) % n)` gelijk is aan `(f(a) + f(b)) % m`.',
      lang: 'python',
      starter: `def is_homo(f, n, m):
    for a in range(n):
        for b in range(n):
            pass    # vergelijk de twee routes
    return True

print(is_homo(lambda x: x % 4, 12, 4))
print(is_homo(lambda x: x * x % 12, 12, 12))
`,
      solution: `def is_homo(f, n, m):
    for a in range(n):
        for b in range(n):
            if f((a + b) % n) != (f(a) + f(b)) % m:
                return False
    return True

print(is_homo(lambda x: x % 4, 12, 4))
print(is_homo(lambda x: x * x % 12, 12, 12))
`,
      tests: [
        { name: 'rest bij 4', code: 'assert_equal(is_homo(lambda x: x % 4, 12, 4), True)' },
        { name: 'kwadraat gaat mis', code: 'assert_equal(is_homo(lambda x: x * x % 12, 12, 12), False)' },
        { name: 'van 5 naar 3 gaat mis', code: 'assert_equal(is_homo(lambda x: x % 3, 5, 3), False)' },
        { name: 'alles naar nul mag altijd', code: 'assert_equal(is_homo(lambda x: 0, 5, 3), True)' },
      ],
      hint: 'Zodra de twee routes verschillen: `return False`.',
      explain: 'Eén fout paar is genoeg voor "nee". Voor "ja" moet je ze allemaal nalopen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **homomorfisme** is een vertaling waarbij het combineren overleeft: $f(ab) = f(a)f(b)$.
- De **kern** is alles wat vertaald wordt naar niets doen.
- Grootte van de groep = kern × aantal uitkomsten.
- **Isomorf**: dezelfde groep met andere namen.
- Logaritme, determinant en pariteit zijn homomorfismen die je al kende.`,
    },
  ],
};

const lichamen: Lesson = {
  id: 'gs-lichamen',
  title: 'Ringen en lichamen',
  summary: 'Rekenen modulo $p$ en eindige lichamen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Twee knoppen in plaats van één',
      body: `Een groep heeft één manier om te combineren. Getallen hebben er twee: **plus** en **keer**.

Een wereld waarin je kunt optellen, aftrekken en vermenigvuldigen heet een **ring**. De hele getallen zijn er een. **Delen** hoeft niet te kunnen: $3 : 2$ is geen heel getal.

Kan delen wél altijd (behalve door $0$), dan heet het een **lichaam**. De breuken zijn een lichaam. Maar er zijn ook piepkleine.`,
    },
    {
      kind: 'learn',
      title: 'Vermenigvuldigen op een klok',
      body: `Op een klok met $5$ uren kun je niet alleen optellen. Ook $3 \\times 4$ gaat: dat is $12$, en $12$ is $2$ op de klok van $5$.

Zo wordt elke klok een ring. De vraag is: kun je er ook **delen**?`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $5 \\times 5$ op de klok van $6$?',
      mode: 'number',
      answer: 1,
      explain: '$25 = 4 \\cdot 6 + 1$. Dus $5 \\times 5 = 1$. Het getal $5$ is hier zijn eigen omgekeerde!',
    },
    {
      kind: 'learn',
      title: 'Delen is het omgekeerde zoeken',
      body: `Delen door $a$ is hetzelfde als keer het **omgekeerde** van $a$. Dat is het getal waarmee je $a$ vermenigvuldigt om $1$ te krijgen.

Zoek dus de **enen** in de maaltabel. Hier zie je de klok van $6$. In sommige rijen staat geen enkele één. Schuif langs de andere klokken.`,
      widget: { type: 'maaltabel', props: { n0: 6 } },
    },
    {
      kind: 'choice',
      question: 'Op de klok van $6$ is $2 \\times 3 = 0$. Waarom kun je daar niet door $2$ delen?',
      options: [
        { text: 'Als $2$ een omgekeerde had, zou $3$ gelijk zijn aan $0$', correct: true, why: 'Vermenigvuldig $2 \\times 3 = 0$ met dat omgekeerde: links blijft $3$ over, rechts $0$. Onzin, dus het omgekeerde bestaat niet.' },
        { text: 'Omdat $2$ even is', why: 'Op de klok van $5$ kun je prima door $2$ delen: $2 \\times 3 = 1$.' },
        { text: 'Omdat $2$ te klein is', why: 'Ook $3$ en $4$ hebben op deze klok geen omgekeerde.' },
      ],
      explain: 'Twee getallen die samen $0$ geven terwijl ze zelf geen $0$ zijn, heten **nuldelers**. Ze maken delen onmogelijk.',
    },
    {
      kind: 'choice',
      question: 'Welke van deze klokken is een lichaam?',
      widget: { type: 'maaltabel', props: { n0: 9 } },
      options: [
        { text: 'De klok van $7$', correct: true, why: 'In elke rij staat een één, en nergens een rode nul.' },
        { text: 'De klok van $8$', why: '$2 \\times 4 = 0$.' },
        { text: 'De klok van $9$', why: '$3 \\times 3 = 0$.' },
      ],
      explain: 'Het gaat goed bij $3, 5, 7, 11, 13$: de **priemgetallen**. Bij alle andere klokken kun je het aantal uren in tweeën splitsen, en dan heb je een nuldeler.',
    },
    {
      kind: 'learn',
      title: 'Waarom priem altijd werkt',
      body: `Neem een klok van $p$ uren, met $p$ priem, en een getal $a$ dat niet $0$ is. Kijk naar de rij van $a$:

$$a \\cdot 1,\\quad a \\cdot 2,\\quad \\dots,\\quad a \\cdot (p-1)$$

- Nergens een $0$: dan zou $p$ een product delen zonder een van de factoren te delen. Dat kan een priemgetal niet.
- Nergens twee keer hetzelfde: het verschil zou dan weer $0$ zijn.

Er staan dus $p - 1$ **verschillende** getallen die niet $0$ zijn. Dat zijn ze allemaal. De $1$ zit er dus bij.`,
    },
    {
      kind: 'input',
      question: 'Wat is het omgekeerde van $3$ op de klok van $7$?',
      mode: 'number',
      answer: 5,
      hint: 'Zoek een veelvoud van $3$ dat één meer is dan een veelvoud van $7$.',
      explain: '$3 \\times 5 = 15 = 2 \\cdot 7 + 1$. Dus $\\frac13 = 5$ op deze klok.',
    },
    {
      kind: 'input',
      question: 'Los op, op de klok van $7$: $3x = 4$.',
      mode: 'number',
      answer: 6,
      hint: 'Vermenigvuldig beide kanten met het omgekeerde van $3$.',
      explain: '$x = 5 \\cdot 4 = 20$, en dat is $6$. Controle: $3 \\cdot 6 = 18 = 14 + 4$. Vergelijkingen oplossen werkt hier precies zoals je gewend bent.',
    },
    {
      kind: 'learn',
      title: 'Een lichaam met vier getallen?',
      body: `De klok van $4$ mislukt, want $2 \\times 2 = 0$. Toch bestaat er een lichaam met vier elementen. Je moet er alleen een nieuw getal voor **verzinnen**, net zoals bij $i^2 = -1$.

Begin met $0$ en $1$, waarbij $1 + 1 = 0$. Voeg een getal $\\alpha$ toe met de afspraak

$$\\alpha^2 = \\alpha + 1$$

Dan heb je vier getallen: $0$, $1$, $\\alpha$ en $\\alpha + 1$.`,
    },
    {
      kind: 'choice',
      question: 'Reken uit in dit lichaam: $\\alpha \\cdot (\\alpha + 1)$. Bedenk dat $\\alpha + \\alpha = 0$.',
      options: [
        { text: '$1$', correct: true, why: '$\\alpha^2 + \\alpha = (\\alpha + 1) + \\alpha = 1$, want de twee $\\alpha$’s heffen elkaar op.' },
        { text: '$0$', why: 'Dan zou $\\alpha$ een nuldeler zijn, en die zijn er in een lichaam niet.' },
        { text: '$\\alpha$', why: 'Schrijf het uit: $\\alpha^2 + \\alpha$, en vervang $\\alpha^2$ door $\\alpha + 1$.' },
      ],
      explain: '$\\alpha$ en $\\alpha + 1$ zijn dus elkaars omgekeerde. Alles behalve $0$ heeft een omgekeerde: het is echt een lichaam.',
    },
    {
      kind: 'learn',
      title: 'Alle eindige lichamen op een rij',
      body: `Zo kun je doorgaan. De uitkomst is verrassend strak:

> Er is een lichaam met $q$ elementen precies als $q$ een **macht van een priemgetal** is. En voor elke $q$ is er maar één.

Dus $2, 3, 4, 5, 7, 8, 9, 11, 13, 16, \\dots$ kunnen wel. Maar $6$, $10$, $12$ en $14$ kunnen niet, hoe slim je ook bent. Ze heten **Galoislichamen**, naar de hoofdpersoon van de volgende les.`,
    },
    {
      kind: 'input',
      question: 'Wat is het eerste getal **groter dan $13$** waarvoor een lichaam met zoveel elementen bestaat?',
      mode: 'number',
      answer: 16,
      explain: '$14 = 2 \\cdot 7$ en $15 = 3 \\cdot 5$ zijn geen priemmachten. Maar $16 = 2^4$ wel.',
    },
    {
      kind: 'learn',
      title: 'In je broekzak',
      body: `Het lichaam met $256 = 2^8$ elementen gebruik je elke dag. Elk element past precies in één **byte**.

- **QR-codes** herstellen vlekken door er vergelijkingen in op te lossen.
- De versleuteling **AES**, onder andere in wifi en webverkeer, rekent ermee.
- Ook op cd's en dvd's staat zo een reservekopie voor krassen.

Dat werkt omdat je in een lichaam altijd kunt **delen**, en dus elke vergelijking kunt terugrekenen, zonder ooit af te ronden.`,
    },
    {
      kind: 'code',
      title: 'Zoek het omgekeerde',
      body: 'Schrijf `omgekeerde(a, n)`: het getal `b` tussen $1$ en $n - 1$ waarvoor `a * b` gelijk is aan $1$ op de klok van `n`. Bestaat het niet, geef dan `None`.',
      lang: 'python',
      starter: `def omgekeerde(a, n):
    for b in range(1, n):
        pass    # is a * b gelijk aan 1 op deze klok?
    return None

print(omgekeerde(3, 7), omgekeerde(2, 6))
`,
      solution: `def omgekeerde(a, n):
    for b in range(1, n):
        if a * b % n == 1:
            return b
    return None

print(omgekeerde(3, 7), omgekeerde(2, 6))
`,
      tests: [
        { name: 'klok van 7', code: 'assert_equal(omgekeerde(3, 7), 5)' },
        { name: 'klok van 13', code: 'assert_equal(omgekeerde(10, 13), 4)' },
        { name: 'bestaat niet', code: 'assert_equal(omgekeerde(2, 6), None)\nassert_equal(omgekeerde(5, 6), 5)' },
        { name: 'welke klokken zijn een lichaam?', code: 'goed = [n for n in range(2, 20) if all(omgekeerde(a, n) for a in range(1, n))]\nassert_equal(goed, [2, 3, 5, 7, 11, 13, 17, 19])' },
      ],
      hint: '`if a * b % n == 1: return b`',
      explain: 'De laatste test vindt vanzelf de priemgetallen. Voor heel grote getallen gebruik je `pow(a, -1, n)`: dat rekent met het algoritme van Euclides.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **ring** kent plus, min en keer. In een **lichaam** kun je ook altijd delen, behalve door $0$.
- De klok van $n$ is een lichaam precies als $n$ **priem** is.
- **Nuldelers** maken delen onmogelijk.
- Met een verzonnen getal, zoals $\\alpha$ of $i$, maak je een lichaam groter.
- Eindige lichamen bestaan alleen met een **priemmacht** aan elementen.`,
    },
  ],
};

const galois: Lesson = {
  id: 'gs-galois',
  title: 'Galoistheorie in vogelvlucht',
  summary: 'Waarom de vijfdegraadsvergelijking geen formule heeft.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Op zoek naar een formule',
      body: `Voor $ax^2 + bx + c = 0$ ken je de abc-formule. Voor de **derde** en **vierde** graad vonden Italianen in de zestiende eeuw ook formules, met wortels in wortels. Ze stonden in $1545$ in een beroemd boek van Cardano.

Logische volgende vraag: en de **vijfde** graad? Bijna driehonderd jaar zochten de besten van Europa. Tot in $1824$ de $21$-jarige Niels Henrik Abel bewees: die formule **bestaat niet**.`,
    },
    {
      kind: 'learn',
      title: 'Hoe bewijs je dat iets niet bestaat?',
      body: `Je kunt niet alle formules langsgaan. Het antwoord zit in iets onverwachts: de **symmetrie van de oplossingen**. Hoe kun je ze verwisselen?

Dat inzicht is van Évariste Galois. Hij werkte het uit als tiener, schreef de avond voor een duel nog koortsachtig zijn ideeën op, en stierf in $1832$, twintig jaar oud. Hij gebruikte als eerste het woord **groep** zoals wij dat doen.

We volgen hier een route die Vladimir Arnold in de jaren zestig bedacht voor scholieren in Moskou.`,
    },
    {
      kind: 'learn',
      title: 'Laat c een wandeling maken',
      body: `Neem $x^2 = c$. Links zie je het getal $c$, rechts de twee oplossingen. Alles mag complex zijn, dus het zijn punten in een vlak.

Druk op de knop. $c$ loopt één rondje om $0$ en komt **precies** terug waar hij begon. Kijk wat de twee oplossingen doen.`,
      widget: { type: 'wortelrondje', props: { p0: 'twee' } },
    },
    {
      kind: 'choice',
      question: 'Wat is er gebeurd na één rondje van $c$?',
      options: [
        { text: 'De twee oplossingen hebben van plek gewisseld', correct: true, why: '$c$ is een hele slag gedraaid, de wortels maar een halve. De een staat nu waar de ander begon.' },
        { text: 'Alles is weer zoals het was', why: 'De **vergelijking** wel. Maar volg de kleuren: rood staat nu op de plek van blauw.' },
        { text: 'Er zijn twee nieuwe oplossingen', why: 'Er zijn nog steeds dezelfde twee plekken. Alleen staat er iemand anders.' },
      ],
      explain: 'Doe het nog een keer, en alles staat weer op zijn eigen plek.',
    },
    {
      kind: 'learn',
      title: 'Een formule zonder wortel kan dus niet',
      body: `Stel dat iemand beweert: "ik heb een formule voor zo'n oplossing, met alleen plus, min, keer en delen." Vul $c$ in, en laat $c$ zijn rondje lopen.

Zo'n formule geeft bij dezelfde $c$ altijd **dezelfde** uitkomst. Is $c$ terug, dan is de formule ook terug. Maar de oplossing staat op een **andere** plek! Formule en oplossing kunnen dus niet hetzelfde zijn.

Je hebt een teken nodig dat van een rondje kan veranderen: een **wortel**.`,
    },
    {
      kind: 'learn',
      title: 'De derde graad',
      body: `Nu $x^3 - 3x = c$, met drie oplossingen. Er zijn twee bijzondere plekken voor $c$, de kruisjes, waar twee oplossingen samenvallen.

Loop **rondje A** en kijk wie er wisselt. Druk op Opnieuw en loop **rondje B**.`,
      widget: { type: 'wortelrondje', props: { p0: 'drie' } },
    },
    {
      kind: 'input',
      question: 'Rondje A wisselt de linker twee, rondje B de rechter twee. Hoeveel **verschillende** opstellingen van de drie oplossingen kun je met A en B maken?',
      mode: 'number',
      answer: 6,
      explain: 'Alle $3! = 6$. Met wisselen van buren kun je elke volgorde maken. De groep van deze verwisselingen is hier dus $S_3$.',
    },
    {
      kind: 'learn',
      title: 'Een slim rondje',
      body: `Zou één wortel in de formule genoeg zijn? Loop: **A, dan B, dan A achteruit, dan B achteruit**.

Wat doet een wortel hierbij? Wat onder het wortelteken staat, komt na elk rondje terug. De wortel zelf wordt daarbij hoogstens een vaste hoek **gedraaid**. Zeg: $\\alpha$ bij A en $\\beta$ bij B. In totaal:

$$\\alpha + \\beta - \\alpha - \\beta = 0$$

Na zo'n slim rondje is elke wortel dus **altijd** terug op zijn plek. Zo'n heen-en-terug heet een **commutator**.`,
    },
    {
      kind: 'choice',
      question: 'Druk op "A, B, A terug, B terug". Staan de drie oplossingen weer op hun eigen plek? Wat betekent dat?',
      widget: { type: 'wortelrondje', props: { p0: 'drie' } },
      options: [
        { text: 'Nee, ze zijn doorgeschoven. Eén laag wortels is niet genoeg', correct: true, why: 'Elke formule met één laag wortels is wél terug. Dus kan die formule de oplossing niet zijn.' },
        { text: 'Ja, dus één wortel is genoeg', why: 'Kijk naar de kleuren en de ringen: alle drie staan ergens anders.' },
        { text: 'Nee, dus er bestaat geen formule', why: 'Te snel. Er kan nog een formule zijn met een wortel **in** een wortel.' },
      ],
      explain: 'En zo ziet de formule van Cardano er ook uit: een derdemachtswortel met een vierkantswortel erin. Twee lagen.',
    },
    {
      kind: 'learn',
      title: 'Laag voor laag',
      body: `Voor **twee** lagen wortels herhaal je de truc: neem een commutator van commutators. Daarna is ook een wortel in een wortel altijd terug. Enzovoort.

De vraag wordt dus: neem alle verwisselingen. Houd alleen over wat je met commutators kunt maken. En weer. En weer. Blijft er op het laatst alleen "niets doen" over?

| graad | zoveel verwisselingen per laag |
| --- | --- |
| $2$ | $2 \\to 1$ |
| $3$ | $6 \\to 3 \\to 1$ |
| $4$ | $24 \\to 12 \\to 4 \\to 1$ |
| $5$ | $120 \\to 60 \\to 60 \\to 60 \\to \\dots$ |`,
    },
    {
      kind: 'input',
      question: 'Hoeveel lagen wortels heb je volgens de tabel minstens nodig voor de **vierde** graad?',
      mode: 'number',
      answer: 3,
      hint: 'Tel de pijlen tot je bij $1$ bent.',
      explain: 'Drie stappen: $24 \\to 12 \\to 4 \\to 1$. En er bestaat inderdaad een formule met drie lagen.',
    },
    {
      kind: 'choice',
      question: 'Wat zegt de rij $120 \\to 60 \\to 60 \\to 60 \\to \\dots$ over de vijfde graad?',
      options: [
        { text: 'Geen enkel aantal lagen wortels is genoeg', correct: true, why: 'Hoe diep je ook gaat, er is altijd een rondje waarbij de formule terug is en de oplossingen niet.' },
        { text: 'Je hebt $60$ lagen nodig', why: 'Ook na $60$ stappen staat er nog steeds $60$. Hij wordt nooit $1$.' },
        { text: 'Er zijn geen oplossingen', why: 'Er zijn er altijd vijf (als je dubbele dubbel telt). Je kunt ze alleen niet met zo\'n formule opschrijven.' },
      ],
      explain: 'De $60$ even verwisselingen van vijf dingen vormen een groep die je niet verder kunt afbreken. Hier eindigt de zoektocht van drie eeuwen.',
    },
    {
      kind: 'learn',
      title: 'Zie het zelf',
      body: `Dit is $x^5 - 5x = c$. Er zijn vier kruisjes, en elk rondje laat de middelste oplossing wisselen met een buitenste. Daarmee kun je **alle** $120$ opstellingen maken.

Loop een paar rondjes achter elkaar en probeer daarna de commutator.`,
      widget: { type: 'wortelrondje', props: { p0: 'vijf' } },
    },
    {
      kind: 'choice',
      question: 'Welke uitspraak volgt **wel** uit dit verhaal?',
      options: [
        { text: 'Er is geen algemene formule met $+$, $-$, $\\times$, $:$ en wortels voor alle vijfdegraadsvergelijkingen', correct: true, why: 'Dat is precies wat Abel bewees. Het gaat om één formule voor allemaal, met deze gereedschappen.' },
        { text: 'Geen enkele vijfdegraadsvergelijking is met wortels op te lossen', why: 'Neem $x^5 = 2$. De oplossing is gewoon $\\sqrt[5]{2}$.' },
        { text: 'Computers kunnen de oplossingen niet vinden', why: 'Met een benaderingsmethode vind je ze zo nauwkeurig als je wilt. De figuur hierboven doet dat voortdurend.' },
      ],
      explain: 'Galois ging nog verder. Bij **elke** vergelijking hoort een eigen groep, en aan die groep zie je of er een oplossing met wortels bestaat.',
    },
    {
      kind: 'code',
      title: 'Laag voor laag uitrekenen',
      body: 'Een permutatie is hier een rijtje, zoals `(1, 0, 2)`. `na(p, q)` doet eerst `p` en dan `q`, `terug(p)` draait `p` terug, en `sluit(S)` maakt van een verzameling de kleinste groep eromheen. Schrijf `laag(G)`: verzamel alle commutators (eerst `a`, dan `b`, dan `a` terug, dan `b` terug) en sluit ze.',
      lang: 'python',
      starter: `from itertools import permutations

def na(p, q):
    return tuple(q[i] for i in p)

def terug(p):
    r = [0] * len(p)
    for i, v in enumerate(p):
        r[v] = i
    return tuple(r)

def sluit(S):
    S = set(S)
    nieuw = set(S)
    while nieuw:
        nieuw = {na(a, b) for a in nieuw for b in S} - S
        S |= nieuw
    return S

def laag(G):
    C = set(G)      # vervang dit door alle commutators
    return sluit(C)

G = set(permutations(range(3)))
print(len(G), len(laag(G)))
`,
      solution: `from itertools import permutations

def na(p, q):
    return tuple(q[i] for i in p)

def terug(p):
    r = [0] * len(p)
    for i, v in enumerate(p):
        r[v] = i
    return tuple(r)

def sluit(S):
    S = set(S)
    nieuw = set(S)
    while nieuw:
        nieuw = {na(a, b) for a in nieuw for b in S} - S
        S |= nieuw
    return S

def laag(G):
    C = {na(na(a, b), na(terug(a), terug(b))) for a in G for b in G}
    return sluit(C)

G = set(permutations(range(3)))
print(len(G), len(laag(G)))
`,
      tests: [
        { name: 'derde graad: 6, 3, 1', code: 'G = set(permutations(range(3)))\nassert_equal([len(laag(G)), len(laag(laag(G)))], [3, 1])' },
        { name: 'vierde graad: 24, 12, 4, 1', code: 'G = set(permutations(range(4)))\nrij = []\nfor _ in range(3):\n    G = laag(G)\n    rij.append(len(G))\nassert_equal(rij, [12, 4, 1])' },
        { name: 'vijfde graad blijft hangen op 60', code: 'G = laag(set(permutations(range(5))))\nassert_equal(len(G), 60)\nassert_equal(len(laag(G)), 60)' },
      ],
      hint: 'Een commutator is `na(na(a, b), na(terug(a), terug(b)))`. Neem ze voor alle `a` en `b` in `G`.',
      explain: 'Je hebt zojuist de kern van een beroemd bewijs in één regel code uitgerekend.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Laat je $c$ een rondje lopen, dan kunnen de oplossingen van plek **wisselen**.
- Elke laag wortels kan rondjes van een bepaalde diepte niet volgen.
- Bij graad $2$, $3$ en $4$ raakt de groep in stappen op. Bij graad $5$ blijft hij hangen op $60$.
- Daarom is er **geen algemene formule** met wortels voor de vijfde graad.

Je begon met een vierkant op tafel, en eindigt bij een grens aan wat formules kunnen. Dezelfde groepen ordenen ook **kristallen** (er zijn precies $17$ soorten behang) en de **elementaire deeltjes**. Symmetrie is een van de diepste ideeën van de wiskunde.`,
    },
  ],
};

export const abstracteAlgebra: Course = {
  id: 'abstracte-algebra',
  track: 'wiskunde',
  title: 'Groepen en symmetrie',
  tagline: 'De wiskunde van symmetrie — van de Rubiks kubus tot elementaire deeltjes.',
  description: 'Een groep is een verzameling bewegingen die je kunt combineren en terugdraaien. Dat eenvoudige idee verbindt kristallen, cryptografie, puzzels en natuurkunde, en het verklaart waarom er geen formule bestaat voor vergelijkingen van de vijfde graad.',
  level: 'expert',
  art: 'group',
  prereq: ['getaltheorie', 'lineaire-algebra'],
  lessons: [vierkant, permutaties, lagrange, homomorfismen, lichamen, galois],
};
