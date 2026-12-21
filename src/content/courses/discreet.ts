import type { Course, Lesson } from '../../types';

// Logica, bewijs en grafen: redeneren in kleine stappen.

const uitspraken: Lesson = {
  id: 'di-uitspraken',
  title: 'Uitspraken en waarheidstabellen',
  summary: 'En, of, niet en als-dan: hoe je precies zegt wat je bedoelt, en waar je hoofd je voor de gek houdt.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Waar of niet waar',
      body: `Een **uitspraak** is een zin die waar of onwaar is. "$7$ is een priemgetal" is een uitspraak (waar). "$2 + 2 = 5$" ook (onwaar).

Geen uitspraken zijn: een vraag ("Hoe laat is het?"), een opdracht ("Doe de deur dicht") en een zin met een onbekende ("$x + 1 = 5$"), want die hangt af van $x$.`,
    },
    {
      kind: 'choice',
      question: 'Welke zinnen zijn uitspraken? Kies alle juiste.',
      multi: true,
      options: [
        { text: 'Amsterdam is de hoofdstad van Nederland.', correct: true, why: 'Waar of onwaar? Waar. Dus een uitspraak.' },
        { text: '$10$ is deelbaar door $3$.', correct: true, why: 'Onwaar, maar wel een uitspraak: ze heeft een waarheidswaarde.' },
        { text: 'Doe de deur dicht.', why: 'Een opdracht is niet waar of onwaar.' },
        { text: '$x + 1 = 5$', why: 'Dat hangt af van $x$. Pas als je $x$ kiest, wordt het een uitspraak.' },
      ],
      explain: 'Een uitspraak hoeft niet waar te zijn. Ze moet alleen waar óf onwaar zijn.',
    },
    {
      kind: 'learn',
      title: 'En, of',
      body: `Uit twee uitspraken $P$ en $Q$ maak je nieuwe:

- "$P$ **en** $Q$" is alleen waar als ze allebei waar zijn;
- "$P$ **of** $Q$" is waar als minstens één waar is. Ook als ze allebei waar zijn!

Zet de schakelaars om en kijk welke rij oplicht.`,
      widget: { type: 'truth', props: { op0: 'en', ops: ['en', 'of'], p: 'ik heb honger', q: 'ik heb dorst' } },
    },
    {
      kind: 'choice',
      question: 'Iemand zegt: "Ik neem koffie of thee." Hij neemt allebei. Was de uitspraak in de wiskunde waar?',
      options: [
        { text: 'Ja', correct: true, why: 'Het wiskundige "of" is ook waar als beide delen waar zijn.' },
        { text: 'Nee', why: 'In de omgangstaal bedoelen we soms "het een of het ander". In de wiskunde niet: "of" sluit "allebei" niet uit.' },
      ],
      explain: 'Wiskundigen kiezen het **inclusieve** of. Bedoel je "precies één van de twee", dan zeg je dat er expliciet bij.',
    },
    {
      kind: 'learn',
      title: 'Als … dan: een belofte',
      body: `"Als het regent, dan is de straat nat." Zie het als een **belofte**. Wanneer is die gebroken? Alleen als het regent en de straat toch droog blijft.

Regent het niet, dan belooft de zin niets. Of de straat dan nat is (een sproeier) of droog, de belofte is niet geschonden.`,
      widget: { type: 'truth', props: { op0: 'als', ops: ['als'] } },
    },
    {
      kind: 'choice',
      question: 'In welke situatie is "als $P$, dan $Q$" onwaar?',
      options: [
        { text: '$P$ waar en $Q$ onwaar', correct: true, why: 'Dan is de belofte gebroken.' },
        { text: '$P$ onwaar en $Q$ waar', why: 'De voorwaarde is niet vervuld, dus de belofte is niet geschonden.' },
        { text: '$P$ onwaar en $Q$ onwaar', why: 'Ook hier is de voorwaarde niet vervuld.' },
        { text: '$P$ waar en $Q$ waar', why: 'Precies wat er beloofd werd.' },
      ],
      explain: 'Een als-dan-uitspraak is in drie van de vier rijen waar. Alleen "waar ⇒ onwaar" is fout.',
    },
    {
      kind: 'learn',
      title: 'Omdraaien mag niet',
      body: `"Als het regent, is de straat nat" zegt **niet** "als de straat nat is, regent het". Dat heet de **omkering**, en die kan onwaar zijn (de sproeier).

Wat wél hetzelfde zegt, is de **contrapositie**: "als de straat niet nat is, dan regent het niet". Klopt de eerste, dan klopt deze ook.`,
    },
    {
      kind: 'choice',
      question: 'Welke zin zegt hetzelfde als "Als een getal deelbaar is door $4$, dan is het even"?',
      options: [
        { text: 'Als een getal oneven is, dan is het niet deelbaar door $4$.', correct: true, why: 'Dit is de contrapositie: "niet $Q$ ⇒ niet $P$".' },
        { text: 'Als een getal even is, dan is het deelbaar door $4$.', why: 'Dit is de omkering, en die is onwaar: $6$ is even maar niet deelbaar door $4$.' },
        { text: 'Als een getal niet deelbaar is door $4$, dan is het oneven.', why: 'Ook onwaar: $6$ is niet deelbaar door $4$ en toch even.' },
      ],
      explain: 'Contrapositie: draai om **en** ontken beide delen. Dat is altijd gelijkwaardig.',
    },
    {
      kind: 'learn',
      title: 'Ontkennen: de regels van De Morgan',
      body: `Wat is het tegendeel van "ik ben moe **en** ik heb honger"? Niet "ik ben niet moe en ik heb geen honger", maar:

$$\\text{niet}(P \\text{ en } Q) = (\\text{niet } P) \\text{ of } (\\text{niet } Q).$$

Om "en" onwaar te maken is één onware helft genoeg. Andersom: $\\text{niet}(P \\text{ of } Q) = (\\text{niet } P) \\text{ en } (\\text{niet } Q)$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is de ontkenning van "Het is koud en het regent"?',
      options: [
        { text: 'Het is niet koud, of het regent niet.', correct: true, why: 'De Morgan: "en" wordt "of", en beide delen worden ontkend.' },
        { text: 'Het is niet koud en het regent niet.', why: 'Te sterk. Bij warm weer met regen is de oorspronkelijke zin al onwaar.' },
        { text: 'Het is warm en droog.', why: 'Dat is maar één van de manieren waarop de zin onwaar kan zijn.' },
      ],
      explain: 'Een "en"-zin is al onwaar zodra één helft faalt. Daarom wordt de ontkenning een "of".',
    },
    {
      kind: 'learn',
      title: 'Vier kaarten',
      body: `Op elke kaart staat aan de ene kant een letter en aan de andere kant een getal. Je ziet:

$$\\fbox{E} \\quad \\fbox{K} \\quad \\fbox{4} \\quad \\fbox{7}$$

De regel: "Als er een klinker op de ene kant staat, dan staat er een even getal op de andere kant." Welke kaarten moet je omdraaien om de regel te controleren? De psycholoog Peter Wason bedacht deze puzzel in $1966$. De meeste mensen kiezen fout.`,
    },
    {
      kind: 'choice',
      question: 'Welke kaarten moet je omdraaien? Kies alle juiste.',
      multi: true,
      options: [
        { text: 'E', correct: true, why: 'Een klinker: als er een oneven getal achter staat, is de regel gebroken.' },
        { text: '7', correct: true, why: 'Oneven: als er een klinker achter staat, is de regel gebroken. Dit is de contrapositie.' },
        { text: '4', why: 'De regel zegt niets over wat er achter een even getal staat. Een medeklinker mag ook.' },
        { text: 'K', why: 'Een medeklinker valt buiten de regel: de belofte gaat alleen over klinkers.' },
      ],
      explain: 'Zoek alleen naar "waar ⇒ onwaar": een klinker met een oneven getal. Die kan achter E of achter 7 zitten. De 4 omdraaien is de bekende valkuil van de omkering.',
    },
  ],
};

const kwantoren: Lesson = {
  id: 'di-kwantoren',
  title: 'Voor alle en er bestaat',
  summary: 'Uitspraken over oneindig veel gevallen tegelijk, en hoe één tegenvoorbeeld ze onderuit haalt.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Twee kleine woordjes',
      body: `Veel wiskunde gaat over **alle** getallen tegelijk, of over het **bestaan** van een getal:

- "**voor alle** $n$ is $n + 0 = n$", met het teken $\\forall$;
- "**er bestaat** een $n$ met $n^2 = 49$", met het teken $\\exists$.

Deze woordjes heten **kwantoren**.`,
    },
    {
      kind: 'learn',
      title: 'Eén zwarte zwaan',
      body: `Eeuwenlang gold in Europa: "alle zwanen zijn wit". In $1697$ zag de Nederlandse expeditie van Willem de Vlamingh in West-Australië zwarte zwanen. Eén waarneming was genoeg.

Zo werkt het ook in de wiskunde: duizend voorbeelden bewijzen een "voor alle" niet, maar **één tegenvoorbeeld** weerlegt hem.`,
    },
    {
      kind: 'choice',
      question: 'Hoe weerleg je "Elk oneven getal groter dan $1$ is een priemgetal"?',
      options: [
        { text: 'Met $9 = 3 \\times 3$', correct: true, why: '$9$ is oneven en geen priemgetal. Eén tegenvoorbeeld volstaat.' },
        { text: 'Met $3$, $5$ en $7$', why: 'Dat zijn voorbeelden waarvoor het wél klopt. Die weerleggen niets.' },
        { text: 'Met $2$', why: '$2$ is even, dus valt buiten de bewering.' },
      ],
      explain: 'Een "voor alle"-bewering valt met één geval waarin ze faalt.',
    },
    {
      kind: 'learn',
      title: 'Ontkennen met kwantoren',
      body: `Het tegendeel van "**alle** zwanen zijn wit" is niet "geen zwaan is wit", maar "**er is** een zwaan die niet wit is". In het algemeen:

$$\\begin{aligned} \\text{niet}(\\forall x: P) &= \\exists x: \\text{niet } P \\\\ \\text{niet}(\\exists x: P) &= \\forall x: \\text{niet } P \\end{aligned}$$

Bij ontkennen wisselt "alle" met "er is", en schuift de "niet" naar binnen.`,
    },
    {
      kind: 'choice',
      question: 'Wat is de ontkenning van "Alle studenten hebben het boek gelezen"?',
      options: [
        { text: 'Er is een student die het boek niet gelezen heeft.', correct: true, why: 'Eén uitzondering is genoeg om "alle" onwaar te maken.' },
        { text: 'Geen enkele student heeft het boek gelezen.', why: 'Veel te sterk. Als één student het niet gelezen heeft, is de oorspronkelijke zin al onwaar.' },
        { text: 'Sommige studenten hebben het boek gelezen.', why: 'Dat kan prima samen met de oorspronkelijke zin waar zijn.' },
      ],
      explain: '"Niet alle" betekent "minstens één niet".',
    },
    {
      kind: 'learn',
      title: 'De volgorde telt',
      body: `Vergelijk:

- "Iedereen heeft een moeder": voor elke persoon bestaat er een moeder. Waar.
- "Er is een moeder van iedereen": er bestaat één persoon die moeder is van alle mensen. Onwaar.

Dezelfde woorden, andere volgorde, totaal andere betekenis. In formules: $\\forall x\\,\\exists y$ is iets anders dan $\\exists y\\,\\forall x$.`,
    },
    {
      kind: 'choice',
      question: 'Welke uitspraak over de gehele getallen is waar?',
      options: [
        { text: 'Voor elk getal $n$ bestaat er een getal $m$ met $m > n$.', correct: true, why: 'Kies gewoon $m = n + 1$.' },
        { text: 'Er bestaat een getal $m$ dat groter is dan elk getal $n$.', why: 'Zo\'n grootste getal bestaat niet: $m + 1$ zou nog groter zijn, en $m$ zou groter moeten zijn dan zichzelf.' },
      ],
      explain: 'Bij de eerste mag $m$ afhangen van $n$. Bij de tweede moet één $m$ voor alle $n$ tegelijk werken.',
    },
    {
      kind: 'learn',
      title: 'Veertig keer raak',
      body: `Euler merkte in $1772$ op dat $n^2 + n + 41$ een priemgetal is voor $n = 0, 1, 2, \\ldots$ heel lang achter elkaar: $41, 43, 47, 53, 61, \\ldots$

Is het dus altijd een priemgetal? Probeer $n = 40$: dan staat er $40^2 + 40 + 41 = 40 \\cdot 41 + 41 = 41 \\cdot 41$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $41 \\times 41$?',
      mode: 'number',
      answer: 1681,
      explain: '$1681 = 41^2$: geen priemgetal. Veertig goede voorbeelden op rij, en toch is de bewering onwaar.',
    },
    {
      kind: 'code',
      title: 'Laat de computer zoeken',
      body: 'Een computer is goed in tegenvoorbeelden zoeken. Schrijf `eersteTegenvoorbeeld()`: de kleinste $n \\geq 0$ waarvoor $n^2 + n + 41$ **geen** priemgetal is.',
      lang: 'javascript',
      starter: `function isPriem(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

function eersteTegenvoorbeeld() {
  // probeer n = 0, 1, 2, ... tot n*n + n + 41 geen priemgetal is
  return -1;
}

console.log(eersteTegenvoorbeeld());
`,
      solution: `function isPriem(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

function eersteTegenvoorbeeld() {
  for (let n = 0; ; n++) {
    if (!isPriem(n * n + n + 41)) return n;
  }
}

console.log(eersteTegenvoorbeeld());
`,
      tests: [
        { name: 'het kleinste tegenvoorbeeld is 40', code: 'assertEqual(eersteTegenvoorbeeld(), 40);' },
        { name: 'voor n = 0 … 39 is het wél priem', code: 'for (let n = 0; n < 40; n++) assert(isPriem(n * n + n + 41), "n = " + n);' },
      ],
      hint: 'Een `for`-lus zonder eindvoorwaarde, met `return` zodra `isPriem` onwaar geeft.',
      explain: 'Zoeken vindt tegenvoorbeelden, maar kan nooit bewijzen dat er géén zijn: daarvoor heb je een bewijs nodig. Daarover gaat de volgende les.',
    },
  ],
};

const inductie: Lesson = {
  id: 'di-inductie',
  title: 'Volledige inductie',
  summary: 'Eén domino, en de rest valt vanzelf: zo bewijs je iets voor alle getallen tegelijk.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een rij dominostenen',
      body: `Een oneindige rij dominostenen. Je weet twee dingen:

1. de **eerste** steen valt om;
2. **elke** steen die valt, gooit de volgende om.

Dan vallen ze allemaal. Niet omdat je ze allemaal bekeken hebt, maar omdat de twee feiten samen geen steen overslaan.`,
    },
    {
      kind: 'learn',
      title: 'Een som zonder optellen',
      body: `Volgens een bekend (maar niet zeker waar) verhaal moest de jonge Gauss in de klas $1 + 2 + \\cdots + 100$ uitrekenen. Hij schreef de rij ook achterstevoren eronder: elk paar telt op tot $101$, en er zijn $100$ paren. Dat is twee keer de som, dus

$$1 + 2 + \\cdots + n = \\frac{n(n + 1)}{2}.$$`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $1 + 2 + \\cdots + 100$?',
      mode: 'number',
      answer: 5050,
      explain: '$\\tfrac{100 \\cdot 101}{2} = 5050$.',
    },
    {
      kind: 'learn',
      title: 'Het bewijs met dominostenen',
      body: `Noem de bewering voor een bepaalde $n$ even $B(n)$.

1. **Basis**: $B(1)$ klopt, want $1 = \\tfrac{1 \\cdot 2}{2}$.
2. **Stap**: stel dat $B(n)$ klopt. Tel er $n + 1$ bij op:

$$\\frac{n(n + 1)}{2} + (n + 1) = \\frac{(n + 1)(n + 2)}{2}.$$

Dat is precies $B(n + 1)$. De eerste steen valt, en elke steen gooit de volgende om: de formule klopt voor elke $n$.`,
    },
    {
      kind: 'order',
      question: 'Zet de onderdelen van een inductiebewijs in de goede volgorde.',
      items: [
        'Controleer de bewering voor $n = 1$ (de basis)',
        'Neem aan dat de bewering geldt voor een zekere $n$',
        'Laat zien dat ze dan ook geldt voor $n + 1$',
        'Concludeer: de bewering geldt voor alle $n \\geq 1$',
      ],
      explain: 'Basis, aanname, stap, conclusie. Zonder basis valt de eerste steen niet; zonder stap valt er na de eerste niets meer.',
    },
    {
      kind: 'learn',
      title: 'Oneven getallen vormen vierkanten',
      body: `Tel oneven getallen op: $1 = 1$, $1 + 3 = 4$, $1 + 3 + 5 = 9$, $1 + 3 + 5 + 7 = 16$. Telkens een kwadraat:

$$1 + 3 + 5 + \\cdots + (2n - 1) = n^2.$$

Plaatje: elk volgend oneven getal is een hoekje van blokjes dat een vierkant één maat groter maakt. De inductiestap is precies dat hoekje: $n^2 + (2n + 1) = (n + 1)^2$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de som van de eerste $10$ oneven getallen?',
      mode: 'number',
      answer: 100,
      explain: '$10^2 = 100$. Controle: $1 + 3 + 5 + 7 + 9 + 11 + 13 + 15 + 17 + 19 = 100$.',
    },
    {
      kind: 'input',
      question: 'Vanaf welke $n$ geldt $2^n > n^2$ voor die $n$ en alle grotere? (Probeer $n = 1, 2, 3, 4, 5$.)',
      mode: 'number',
      answer: 5,
      explain: '$n = 1$: $2 > 1$, maar $n = 2, 3, 4$ geven $4 \\not> 4$, $8 \\not> 9$, $16 \\not> 16$. Vanaf $n = 5$ ($32 > 25$) blijft het waar, en dat bewijs je met inductie met basis $n = 5$. De eerste domino hoeft niet bij $1$ te staan.',
    },
    {
      kind: 'choice',
      question: '"Alle paarden hebben dezelfde kleur", met inductie: neem $n + 1$ paarden, haal er één weg (dezelfde kleur), zet hem terug en haal een ander weg (weer dezelfde kleur). Waar gaat het mis?',
      options: [
        { text: 'De stap van $1$ naar $2$ paarden werkt niet: de twee groepjes van één hebben geen paard gemeen', correct: true, why: 'De redenering heeft een overlap nodig om de kleuren te verbinden. Bij twee paarden is die er niet.' },
        { text: 'De basis klopt niet', why: 'Eén paard heeft wel degelijk één kleur.' },
        { text: 'Inductie werkt niet voor paarden', why: 'Inductie werkt prima. Deze stap is alleen niet voor élke $n$ geldig.' },
      ],
      explain: 'De stap moet voor **elke** $n$ werken. Eén kapotte schakel en de dominorij stopt. Deze grap is van George Pólya.',
    },
    {
      kind: 'code',
      title: 'Controleren is geen bewijzen',
      body: `De som van de kwadraten heeft ook een formule:

$$1^2 + 2^2 + \\cdots + n^2 = \\frac{n(n + 1)(2n + 1)}{6}.$$

Schrijf \`som_kwadraten(n)\` met een lus, en \`formule(n)\`. De tests vergelijken ze voor de eerste duizend $n$.`,
      lang: 'python',
      starter: `def som_kwadraten(n):
    totaal = 0
    # tel 1², 2², ..., n² op
    return totaal

def formule(n):
    return 0

print(som_kwadraten(10), formule(10))
`,
      solution: `def som_kwadraten(n):
    totaal = 0
    for k in range(1, n + 1):
        totaal += k * k
    return totaal

def formule(n):
    return n * (n + 1) * (2 * n + 1) // 6

print(som_kwadraten(10), formule(10))
`,
      tests: [
        { name: 'som tot 10 is 385', code: 'assert_equal(som_kwadraten(10), 385)' },
        { name: 'formule tot 10 is 385', code: 'assert_equal(formule(10), 385)' },
        { name: 'gelijk voor n = 1 … 1000', code: 'assert all(som_kwadraten(n) == formule(n) for n in range(1, 1001))' },
      ],
      hint: 'Gebruik `//` voor gehele deling: $n(n + 1)(2n + 1)$ is altijd deelbaar door $6$.',
      explain: 'Duizend gevallen zijn overtuigend, maar geen bewijs (denk aan $n^2 + n + 41$). Met inductie wel: de stap is $\\tfrac{n(n+1)(2n+1)}{6} + (n+1)^2 = \\tfrac{(n+1)(n+2)(2n+3)}{6}$.',
    },
  ],
};

const duivenhok: Lesson = {
  id: 'di-duivenhok',
  title: 'Het duivenhokprincipe',
  summary: 'Meer duiven dan hokjes: een kinderlijk idee met verrassend sterke gevolgen.',
  minutes: 10,
  steps: [
    {
      kind: 'learn',
      title: 'Tien duiven, negen hokjes',
      body: `Tien duiven vliegen naar binnen in een til met negen hokjes. Dan zit er in minstens één hokje meer dan één duif.

Dat is alles. Je weet niet **welk** hokje, maar je weet zeker dat er een is. Dit heet het **duivenhokprincipe** (of ladenprincipe).`,
    },
    {
      kind: 'input',
      question: 'Hoeveel mensen heb je minstens nodig om zeker te weten dat er twee in dezelfde maand jarig zijn?',
      mode: 'number',
      answer: 13,
      explain: 'Twaalf maanden zijn twaalf hokjes. Met $12$ mensen kan iedereen in een andere maand jarig zijn; met $13$ niet meer.',
    },
    {
      kind: 'input',
      question: 'In een donkere la liggen zwarte en witte sokken door elkaar. Hoeveel sokken moet je pakken om zeker een paar van dezelfde kleur te hebben?',
      mode: 'number',
      answer: 3,
      explain: 'Twee kleuren zijn twee hokjes. Bij drie sokken zitten er zeker twee in hetzelfde hokje.',
    },
    {
      kind: 'input',
      question: 'Een mens heeft hooguit $150\\,000$ haren op het hoofd. Hoeveel mensen heb je minstens nodig zodat er zeker twee precies evenveel haren hebben?',
      mode: 'number',
      answer: 150002,
      hint: 'Tel de hokjes goed: van $0$ tot en met $150\\,000$ haren.',
      explain: 'Er zijn $150\\,001$ mogelijke aantallen ($0$ tot en met $150\\,000$). Met $150\\,002$ mensen zitten er zeker twee in hetzelfde hokje. Een grote stad heeft dus gegarandeerd twee mensen met precies evenveel haren.',
    },
    {
      kind: 'learn',
      title: 'De slimheid zit in de hokjes',
      body: `Kies $6$ verschillende getallen uit $1$ tot en met $10$. Dan zijn er altijd twee die samen $11$ zijn. Waarom?

Maak vijf hokjes: $\\{1, 10\\}$, $\\{2, 9\\}$, $\\{3, 8\\}$, $\\{4, 7\\}$, $\\{5, 6\\}$. Zes getallen in vijf hokjes: twee zitten in hetzelfde hokje, en die tellen op tot $11$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel getallen uit $1$ tot en met $10$ kun je hoogstens kiezen zonder dat er twee samen $11$ zijn?',
      mode: 'number',
      answer: 5,
      explain: 'Uit elk hokje één, bijvoorbeeld $1, 2, 3, 4, 5$. Het zesde getal is altijd teveel.',
    },
    {
      kind: 'learn',
      title: 'Punten in een vierkant',
      body: `Zet $5$ punten in een vierkant met zijde $2$. Dan liggen er altijd twee op afstand hooguit $\\sqrt2$ van elkaar.

Verdeel het vierkant in vier vierkantjes met zijde $1$. Vijf punten, vier vierkantjes: twee punten delen een vierkantje.`,
    },
    {
      kind: 'choice',
      question: 'Waarom staat er juist $\\sqrt2$ in deze stelling?',
      options: [
        { text: 'Het is de diagonaal van een vierkantje met zijde $1$: de grootste afstand binnen zo\'n vierkantje', correct: true, why: 'Volgens Pythagoras is die diagonaal $\\sqrt{1 + 1} = \\sqrt2$.' },
        { text: 'Omdat er $5$ punten zijn', why: 'Het aantal punten bepaalt hoeveel hokjes je mag maken, niet de afstand.' },
        { text: 'Toeval', why: 'Het volgt rechtstreeks uit de hokjes: twee punten in hetzelfde vierkantje liggen hooguit een diagonaal uit elkaar.' },
      ],
      explain: 'De kunst is hokjes te kiezen waarin "samen in een hokje" precies de eigenschap geeft die je wilt bewijzen.',
    },
    {
      kind: 'learn',
      title: 'Zeker of waarschijnlijk',
      body: `Om **zeker** te weten dat twee mensen op dezelfde dag jarig zijn, heb je $367$ mensen nodig ($366$ dagen, met $29$ februari). Maar al bij $23$ mensen is de **kans** daarop ruim $50\\%$. Dat is de verjaardagsparadox, uit de cursus Kansrekening.

Het duivenhokprincipe geeft zekerheid; kansrekening zegt hoe snel het waarschijnlijk wordt.`,
    },
    {
      kind: 'choice',
      question: 'Een computer slaat van elk bestand een vingerafdruk van $32$ bits op. Wat volgt uit het duivenhokprincipe?',
      options: [
        { text: 'Bij meer dan $2^{32}$ verschillende bestanden hebben er zeker twee dezelfde vingerafdruk', correct: true, why: 'Er zijn maar $2^{32}$ mogelijke vingerafdrukken: dat zijn de hokjes.' },
        { text: 'Twee verschillende bestanden hebben nooit dezelfde vingerafdruk', why: 'Er zijn veel meer mogelijke bestanden dan vingerafdrukken, dus botsingen moeten bestaan.' },
        { text: 'Er volgt niets uit', why: 'Er volgt wel iets: met meer bestanden dan hokjes zijn botsingen onvermijdelijk.' },
      ],
      explain: 'Daarom kan geen hashfunctie botsingsvrij zijn. Goede hashfuncties maken botsingen alleen extreem onwaarschijnlijk en moeilijk te vinden.',
    },
  ],
};

const grafen: Lesson = {
  id: 'di-grafen',
  title: 'Grafen: in één lijn tekenen',
  summary: 'Het huis van Sinterklaas, de bruggen van Koningsbergen en de eerste stelling uit de grafentheorie.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Punten en lijnen',
      body: `Een **graaf** is een verzameling punten (**knopen**) met lijnen ertussen (**kanten**). Alleen wat met wat verbonden is telt. Hoe je het tekent, maakt niet uit.

Een metrokaart, vriendschappen op sociale media, de onderdelen van een chip: allemaal grafen.`,
    },
    {
      kind: 'learn',
      title: 'Dit is het huis van Sinterklaas',
      body: `Teken het huisje in één keer, zonder de pen op te tillen en zonder een lijn twee keer te gebruiken. Bij elke lijn zeg je een lettergreep: "Dit - is - het - huis - van - Sin - ter - klaas". Acht lijnen, acht lettergrepen.

Tik de punten aan in de volgorde van je pad. Lukt het vanuit elk punt?`,
      widget: { type: 'eulerpad', props: { graph0: 'huisje', graphs: ['huisje'] } },
    },
    {
      kind: 'learn',
      title: 'Zeven bruggen',
      body: `In de stad Koningsbergen lagen twee eilanden in de rivier, met zeven bruggen. Kun je een wandeling maken die elke brug precies één keer oversteekt?

Leonhard Euler bewees in $1736$ dat het niet kan, en begon daarmee de grafentheorie. Elk stuk land werd een punt, elke brug een lijn. Probeer het zelf.`,
      widget: { type: 'eulerpad', props: { graph0: 'koningsberg', graphs: ['koningsberg'] } },
    },
    {
      kind: 'learn',
      title: 'Tel de lijnen per punt',
      body: `Het aantal lijnen bij een punt heet zijn **graad**. Eulers inzicht: als je onderweg door een punt **heen** loopt, gebruik je er twee lijnen (erin en eruit).

Dus elk punt dat niet het begin of het eind is, heeft een **even** graad nodig. Alleen begin- en eindpunt mogen oneven zijn. Zet *Toon graden* aan.`,
      widget: { type: 'eulerpad', props: { graph0: 'huisje', degrees0: true } },
    },
    {
      kind: 'choice',
      question: 'Waarom lukt de wandeling in Koningsbergen niet?',
      options: [
        { text: 'Alle vier de punten hebben een oneven graad, en er mogen er hooguit twee oneven zijn', correct: true, why: 'Begin en eind samen zijn maar twee punten. De andere twee oneven punten blokkeren.' },
        { text: 'Er zijn te veel bruggen', why: 'Het aantal maakt niet uit; het gaat om even en oneven bij elk punt.' },
        { text: 'De eilanden liggen te ver uit elkaar', why: 'Afstanden spelen in een graaf geen rol.' },
      ],
      explain: 'Graden in Koningsbergen: $5, 3, 3, 3$. Vier oneven punten, dus geen wandeling.',
    },
    {
      kind: 'input',
      question: 'Hoeveel punten van het huis van Sinterklaas hebben een oneven graad?',
      mode: 'number',
      answer: 2,
      explain: 'De twee onderste hoeken hebben graad $3$. Daarom moet je in een onderhoek beginnen en eindig je in de andere.',
    },
    {
      kind: 'learn',
      title: 'De handdrukstelling',
      body: `Tel alle graden bij elkaar op. Elke lijn heeft twee uiteinden, dus wordt twee keer geteld:

$$\\text{som van de graden} = 2 \\times \\text{aantal lijnen}.$$

Gevolg: de som is altijd even, dus het aantal punten met een **oneven** graad is altijd even. Een graaf met precies één oneven punt bestaat niet.`,
    },
    {
      kind: 'input',
      question: 'Een graaf heeft punten met graden $3, 3, 2, 2, 4$. Hoeveel lijnen heeft hij?',
      mode: 'number',
      answer: 7,
      explain: '$3 + 3 + 2 + 2 + 4 = 14$, en $14 : 2 = 7$ lijnen.',
    },
    {
      kind: 'choice',
      question: 'Kunnen $7$ mensen op een feest elk precies $3$ anderen een hand geven?',
      options: [
        { text: 'Nee', correct: true, why: 'Dan is de som van de graden $7 \\times 3 = 21$, en die moet even zijn.' },
        { text: 'Ja', why: 'Probeer het gerust: het lukt nooit, omdat $21$ handdrukuiteinden geen hele handdrukken vormen.' },
      ],
      explain: 'Elke handdruk heeft twee handen. Het totaal aantal handen moet dus even zijn.',
    },
    {
      kind: 'learn',
      title: 'Makkelijk en moeilijk',
      body: `Elke **lijn** precies één keer (een Eulerpad): daarvoor heb je alleen de graden nodig. Een computer beslist het in een oogwenk, ook bij miljoenen punten.

Elk **punt** precies één keer (een Hamiltonpad) lijkt erop, maar daarvoor kent niemand een snelle methode. Het is verwant aan het handelsreizigersprobleem en aan de grote open vraag P tegen NP.`,
    },
    {
      kind: 'choice',
      question: 'Welke vraag kan een computer snel beantwoorden voor een enorme graaf?',
      options: [
        { text: 'Is er een wandeling die elke lijn precies één keer gebruikt?', correct: true, why: 'Tel de oneven graden (en controleer dat de graaf samenhangt). Dat gaat razendsnel.' },
        { text: 'Is er een wandeling die elk punt precies één keer bezoekt?', why: 'Voor dit Hamiltonprobleem is geen snelle methode bekend.' },
      ],
      explain: 'Twee vragen die bijna hetzelfde klinken, kunnen wiskundig mijlenver uit elkaar liggen.',
    },
  ],
};

const bomen: Lesson = {
  id: 'di-bomen',
  title: 'Bomen en kleuringen',
  summary: 'De vierkleurenstelling en wat een computer bewees.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Bomen',
      body: `Een **boom** is een graaf die samenhangt en geen **kring** heeft: je kunt nergens rondlopen en op je beginpunt terugkomen zonder een lijn twee keer te gebruiken.

Je kent ze al: een stamboom, de mappen op je computer, het schema van een knock-outtoernooi.`,
      widget: { type: 'kleuren', props: { graph0: 'boom', graphs: ['boom'] } },
    },
    {
      kind: 'learn',
      title: 'Tel de lijnen',
      body: `De boom in de figuur heeft $9$ punten en $8$ lijnen. Dat is geen toeval. Begin met één punt en bouw de boom op door steeds een nieuw punt met één lijn vast te maken. Elke stap geeft precies één punt en één lijn erbij.

Een boom met $n$ punten heeft dus altijd $n - 1$ lijnen.`,
    },
    {
      kind: 'input',
      question: 'Een boom heeft $10$ punten. Hoeveel lijnen heeft hij?',
      mode: 'number',
      answer: 9,
      explain: '$n - 1 = 10 - 1 = 9$.',
    },
    {
      kind: 'choice',
      question: 'Je trekt in een boom één extra lijn tussen twee punten die nog niet verbonden waren. Wat gebeurt er?',
      options: [
        { text: 'Er ontstaat een kring', correct: true, why: 'Tussen die twee punten liep al een pad. Met de nieuwe lijn erbij kun je rondlopen.' },
        { text: 'Er gebeurt niets bijzonders: het blijft een boom', why: 'Een boom met $n$ punten heeft precies $n - 1$ lijnen. Met een lijn meer kan het geen boom meer zijn.' },
        { text: 'De graaf valt in twee delen uiteen', why: 'Een lijn erbij kan niets losmaken. Een lijn weghalen uit een boom doet dat wel.' },
      ],
      explain: 'In een boom loopt tussen elk tweetal punten precies één pad. Daarom zijn bomen zo handig voor mappenstructuren en netwerken.',
    },
    {
      kind: 'learn',
      title: 'Kleuren',
      body: `Geef elk punt een kleur, zo dat twee punten met een lijn ertussen nooit dezelfde kleur hebben. Hoeveel kleuren heb je minstens nodig?

Dat klinkt als een spelletje, maar het is een echt planningsprobleem. Zet een punt voor elk examen en een lijn tussen twee examens die een leerling allebei moet maken. Een kleur is dan een tijdstip: examens met dezelfde kleur kunnen tegelijk.

Probeer de boom te kleuren met zo weinig mogelijk kleuren.`,
      widget: { type: 'kleuren', props: { graph0: 'boom', graphs: ['boom'] } },
    },
    {
      kind: 'choice',
      question: 'Waarom kun je elke boom met twee kleuren kleuren?',
      options: [
        { text: 'Kleur de punten om en om, laag voor laag vanaf één punt', correct: true, why: 'Elke lijn verbindt een laag met de volgende. Omdat er geen kring is, kom je nooit een punt van de verkeerde kleur tegen.' },
        { text: 'Omdat een boom weinig lijnen heeft', why: 'Een kring van drie heeft ook weinig lijnen, maar heeft drie kleuren nodig. Het gaat erom dat een boom geen kringen heeft.' },
        { text: 'Dat kan niet altijd', why: 'Het kan altijd: begin ergens en wissel bij elke stap van kleur.' },
      ],
      explain: 'Een boom met minstens één lijn heeft precies twee kleuren nodig.',
    },
    {
      kind: 'learn',
      title: 'Een kring',
      body: `Kies in de figuur "kring van vijf". Rondom wisselen lukt nu niet: na vijf stappen kom je terug bij het begin, en vijf is oneven.`,
      widget: { type: 'kleuren', props: { graph0: 'kring', graphs: ['kring'] } },
    },
    {
      kind: 'input',
      question: 'Hoeveel kleuren heb je minstens nodig voor een kring van vijf punten?',
      mode: 'number',
      answer: 3,
      explain: 'Met twee kleuren om en om lopen de laatste en de eerste dezelfde kleur. Met een derde kleur voor één punt lukt het wel.',
    },
    {
      kind: 'learn',
      title: 'Landkaarten',
      body: `Een landkaart kun je ook als graaf zien: elk land is een punt, en twee landen die een grens delen krijgen een lijn. Buurlanden moeten op de kaart verschillende kleuren krijgen.

In de figuur staan Nederland, België, Luxemburg, Duitsland en Frankrijk. België, Luxemburg, Duitsland en Frankrijk grenzen alle vier aan elkaar.`,
      widget: { type: 'kleuren', props: { graph0: 'benelux', graphs: ['benelux'] } },
    },
    {
      kind: 'input',
      question: 'Hoeveel kleuren zijn minstens nodig voor deze vijf landen?',
      mode: 'number',
      answer: 4,
      hint: 'Vier landen grenzen allemaal aan elkaar. Die moeten allemaal een andere kleur hebben.',
      explain: 'België, Luxemburg, Duitsland en Frankrijk hebben elk een eigen kleur nodig. Nederland kan daarna de kleur van Frankrijk of Luxemburg krijgen.',
    },
    {
      kind: 'learn',
      title: 'De vierkleurenstelling',
      body: `In 1852 merkte Francis Guthrie op dat hij de graafschappen van Engeland met vier kleuren kon kleuren. Zou dat bij **elke** landkaart lukken?

Meer dan honderd jaar lang vond niemand een bewijs. In 1976 lukte het Kenneth Appel en Wolfgang Haken, met hulp van een computer. Ze lieten zien dat elke kaart terug te brengen is tot een van bijna tweeduizend gevallen, en lieten de computer die gevallen één voor één controleren.`,
    },
    {
      kind: 'choice',
      question: 'Waarom was het bewijs van Appel en Haken omstreden?',
      options: [
        { text: 'Geen mens kon alle gevallen met de hand nalopen', correct: true, why: 'Wiskundigen moesten erop vertrouwen dat het programma klopte. Dat was nieuw.' },
        { text: 'Er bleek later een kaart te bestaan met vijf kleuren', why: 'Zo’n kaart is nooit gevonden. Het bewijs is later zelfs volledig door een computer gecontroleerd.' },
        { text: 'Het gold alleen voor Engeland', why: 'Het geldt voor elke kaart in het platte vlak, waarbij elk land één aaneengesloten stuk is.' },
      ],
      explain: 'In 2005 controleerde Georges Gonthier het hele bewijs met een programma dat elke redeneerstap nagaat. Sindsdien twijfelt bijna niemand meer.',
    },
    {
      kind: 'code',
      title: 'Gretig kleuren',
      body: 'Een eenvoudige manier: loop de punten in een vaste volgorde af en geef elk punt de **laagste** kleur (0, 1, 2, …) die geen al gekleurde buur heeft. Schrijf `kleur(buren, volgorde)`, waarbij `buren` voor elk punt een lijst buren geeft. Geef een dictionary van punt naar kleur.',
      lang: 'python',
      starter: `def kleur(buren, volgorde):
    kleuren = {}
    for p in volgorde:
        kleuren[p] = 0   # kijkt nog niet naar de buren
    return kleuren

kaart = {'NL': ['BE', 'DE'], 'BE': ['NL', 'DE', 'LU', 'FR'], 'DE': ['NL', 'BE', 'LU', 'FR'],
         'LU': ['BE', 'DE', 'FR'], 'FR': ['BE', 'LU', 'DE']}
print(kleur(kaart, ['NL', 'BE', 'DE', 'LU', 'FR']))
`,
      solution: `def kleur(buren, volgorde):
    kleuren = {}
    for p in volgorde:
        bezet = set()
        for q in buren[p]:
            if q in kleuren:
                bezet.add(kleuren[q])
        k = 0
        while k in bezet:
            k = k + 1
        kleuren[p] = k
    return kleuren

kaart = {'NL': ['BE', 'DE'], 'BE': ['NL', 'DE', 'LU', 'FR'], 'DE': ['NL', 'BE', 'LU', 'FR'],
         'LU': ['BE', 'DE', 'FR'], 'FR': ['BE', 'LU', 'DE']}
print(kleur(kaart, ['NL', 'BE', 'DE', 'LU', 'FR']))
`,
      tests: [
        { name: 'een pad: om en om', code: "assert_equal(kleur({'a': ['b'], 'b': ['a', 'c'], 'c': ['b', 'd'], 'd': ['c']}, ['a', 'b', 'c', 'd']), {'a': 0, 'b': 1, 'c': 0, 'd': 1})" },
        { name: 'een driehoek: drie kleuren', code: "assert_equal(kleur({'a': ['b', 'c'], 'b': ['a', 'c'], 'c': ['a', 'b']}, ['a', 'b', 'c']), {'a': 0, 'b': 1, 'c': 2})" },
        { name: 'de kaart: geldig, vier kleuren', code: "k = kleur(kaart, ['NL', 'BE', 'DE', 'LU', 'FR'])\nfor p in kaart:\n    for q in kaart[p]:\n        assert k[p] != k[q], p + ' en ' + q + ' hebben dezelfde kleur'\nassert_equal(len(set(k.values())), 4)" },
      ],
      hint: 'Verzamel eerst in `bezet` de kleuren van buren die al een kleur hebben. Begin dan bij `k = 0` en verhoog `k` zolang `k in bezet`.',
      explain: 'Gretig kleuren geeft altijd een geldige kleuring, maar niet altijd met zo weinig mogelijk kleuren: de volgorde maakt uit. De kleinste kleuring vinden is voor grote grafen erg moeilijk.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **boom** is samenhangend en heeft geen kringen. Met $n$ punten heeft hij $n - 1$ lijnen.
- **Kleuren**: buren krijgen verschillende kleuren. Bomen hebben er twee nodig, een kring van vijf drie.
- **Vierkleurenstelling** (1976): elke landkaart kan met vier kleuren, bewezen met hulp van een computer.`,
    },
  ],
};

export const discreet: Course = {
  id: 'discreet',
  track: 'wiskunde',
  title: 'Logica, bewijs en grafen',
  tagline: 'Leer bewijzen lezen en schrijven — de taal van alle hogere wiskunde.',
  description: 'Discrete wiskunde is de wiskunde van de informatica: logica, kwantoren, inductie, het duivenhokprincipe en grafen. Je leert niet alleen rekenen, maar vooral redeneren: hoe je zeker weet dat iets waar is, en hoe je ziet dat een redenering niet klopt.',
  level: 'midden',
  art: 'logic',
  prereq: ['algebra'],
  lessons: [uitspraken, kwantoren, inductie, duivenhok, grafen, bomen],
};
