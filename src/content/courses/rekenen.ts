import type { Course, Lesson } from '../../types';

// Instapcursus: echt vanaf nul. Elke stap één idee, en na bijna elke stap
// meteen iets doen. Geen voorkennis nodig, ook niet van de tafels.

const getallen: Lesson = {
  id: 're-getallen',
  title: 'Tellen en de getallenlijn',
  summary: 'Wat een getal eigenlijk is, en waar het woont: op een lijn.',
  minutes: 8,
  steps: [
    {
      kind: 'learn',
      title: 'Je hoeft niets te weten',
      body: `Deze cursus begint echt bij het begin. Je hoeft geen formules te kennen en je mag alles vergeten zijn wat je ooit op school leerde.

Elke stap is klein. Lees hem, probeer de vraag, en ga door. Fout is helemaal niet erg: je ziet dan meteen waarom.`,
    },
    {
      kind: 'learn',
      title: 'Wat is een getal?',
      body: `Drie appels, drie stoelen, drie stappen. Ze hebben niets met elkaar te maken — behalve **drie**.

Een getal is wat overblijft als je vergeet *wat* je telt en alleen onthoudt *hoeveel*.`,
    },
    {
      kind: 'learn',
      title: 'De getallenlijn',
      body: `Zet de getallen op een rechte lijn, met steeds dezelfde afstand ertussen. Hoe verder naar **rechts**, hoe **groter**.

Optellen wordt dan: sprongen naar rechts. Schuif maar eens met de schuifjes.`,
      widget: { type: 'numberline', props: { min: 0, max: 12, a0: 2, b0: 3, ops: ['+'] } },
    },
    {
      kind: 'choice',
      question: 'Welk getal ligt op de getallenlijn het verst naar rechts?',
      options: [
        { text: '$12$', correct: true, why: 'Het grootste getal ligt het verst naar rechts.' },
        { text: '$9$', why: '$9$ is kleiner dan $12$, dus het ligt verder naar links.' },
        { text: '$7$', why: '$7$ is kleiner dan $9$ en $12$.' },
        { text: '$3$', why: '$3$ is het kleinste getal hier; het ligt het verst naar links.' },
      ],
      explain: 'Op de getallenlijn geldt: rechts is groter, links is kleiner.',
    },
    {
      kind: 'learn',
      title: 'Groter en kleiner als teken',
      body: `Er zijn twee korte tekens:

- $7 > 3$ lees je als "zeven is groter dan drie";
- $3 < 7$ lees je als "drie is kleiner dan zeven".

Ezelsbruggetje: de open kant van het teken hapt naar het **grootste** getal.`,
    },
    {
      kind: 'choice',
      question: 'Welk teken hoort tussen $14$ en $41$?',
      options: [
        { text: '$14 < 41$', correct: true, why: 'Veertien is kleiner dan eenenveertig; de open kant wijst naar $41$.' },
        { text: '$14 > 41$', why: 'Dit zegt dat $14$ groter is. Maar $41$ ligt veel verder naar rechts.' },
        { text: '$14 = 41$', why: 'Dezelfde cijfers, maar op andere plaatsen. Dat maakt een groot verschil — zie de volgende stap.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Groepjes van tien',
      body: `Wij tellen in groepjes van **tien**. Tien losse blokjes vormen samen één staaf: een **tiental**.

Het getal $47$ betekent: $4$ tientallen en $7$ losse blokjes (**eenheden**). Schuif en kijk hoe het getal uit blokjes bestaat.`,
      widget: { type: 'place', props: { n0: 47, max: 99 } },
    },
    {
      kind: 'input',
      question: 'Hoeveel tientallen zitten er in $63$?',
      mode: 'number',
      answer: 6,
      explain: '$63$ is $6$ tientallen en $3$ eenheden: $63 = 60 + 3$.',
    },
    {
      kind: 'learn',
      title: 'De plaats bepaalt de waarde',
      body: `Tien tientallen samen vormen een **honderdtal**. In $247$ staan $2$ honderdtallen, $4$ tientallen en $7$ eenheden:

$$247 = 200 + 40 + 7.$$

Dezelfde $2$ is in $247$ tweehonderd waard, maar in $72$ maar twee. Welke waarde een cijfer heeft, hangt af van **waar** het staat.`,
      widget: { type: 'place', props: { n0: 247, max: 999 } },
    },
    {
      kind: 'choice',
      question: 'Hoeveel is het cijfer $5$ waard in $352$?',
      options: [
        { text: '$50$', correct: true, why: 'De $5$ staat op de plaats van de tientallen: vijf tientallen is vijftig.' },
        { text: '$5$', why: 'Dat zou zo zijn als de $5$ helemaal rechts stond, bij de eenheden.' },
        { text: '$500$', why: 'Op de plaats van de honderdtallen staat de $3$, niet de $5$.' },
      ],
    },
    {
      kind: 'input',
      question: 'Schrijf als één getal: $3$ honderdtallen, $0$ tientallen en $8$ eenheden.',
      mode: 'number',
      answer: 308,
      explain: '$308$. De $0$ houdt de plaats van de tientallen vrij. Zonder die nul zou je $38$ lezen: iets heel anders.',
    },
    {
      kind: 'learn',
      title: 'Waarom de nul zo slim is',
      body: `De Romeinen schreven $308$ als CCCVIII en hadden geen teken voor "niets". Rekenen ging daardoor lastig.

Ons stelsel met tien cijfers en een nul komt uit India en bereikte via Arabische wiskundigen Europa. Leonardo van Pisa (Fibonacci) maakte het hier bekend met zijn rekenboek uit $1202$. Dankzij de nul kun je met tien tekens elk getal opschrijven.`,
    },
    {
      kind: 'order',
      question: 'Zet de getallen van klein naar groot.',
      items: ['$9$', '$19$', '$91$', '$109$', '$190$'],
      explain: 'Kijk eerst naar het aantal cijfers, en bij gelijk aantal naar het cijfer helemaal links.',
    },
  ],
};

const optellen: Lesson = {
  id: 're-optellen',
  title: 'Optellen en aftrekken',
  summary: 'Sprongen naar rechts en naar links — en de truc van de tiensprong.',
  minutes: 10,
  steps: [
    {
      kind: 'learn',
      title: 'Erbij is naar rechts',
      body: `**Optellen** betekent: bij elkaar doen. Op de getallenlijn begin je bij het eerste getal en spring je naar rechts.

$5 + 3$: begin bij $5$, drie sprongen naar rechts, en je staat op $8$.`,
      widget: { type: 'numberline', props: { min: 0, max: 20, a0: 5, b0: 3, ops: ['+'] } },
    },
    {
      kind: 'input',
      question: 'Je hebt $8$ knikkers en krijgt er $5$ bij. Hoeveel heb je er nu?',
      mode: 'number',
      answer: 13,
      unit: 'knikkers',
      explain: '$8 + 5 = 13$.',
    },
    {
      kind: 'learn',
      title: 'De volgorde maakt niet uit',
      body: `Drie rode en vijf blauwe knikkers, of vijf blauwe en drie rode: samen zijn het er acht. Dus

$$3 + 5 = 5 + 3.$$

Handig: begin met het **grootste** getal. $2 + 9$ is hetzelfde als $9 + 2$, en twee sprongen zijn sneller dan negen.`,
    },
    {
      kind: 'choice',
      question: 'Welke som heeft dezelfde uitkomst als $4 + 9$?',
      options: [
        { text: '$9 + 4$', correct: true, why: 'Bij optellen mag je de getallen omdraaien.' },
        { text: '$9 - 4$', why: 'Dat is aftrekken: $9 - 4 = 5$, terwijl $4 + 9 = 13$.' },
        { text: '$4 + 4$', why: 'Dat is $8$.' },
      ],
    },
    {
      kind: 'learn',
      title: 'De tiensprong',
      body: `Hoe reken je $8 + 5$ zonder te tellen? Spring eerst naar de **tien**, dan de rest:

$$8 + 5 = 8 + 2 + 3 = 10 + 3 = 13.$$

Je splitst de $5$ in $2$ (tot de tien) en $3$ (wat overblijft).`,
    },
    {
      kind: 'input',
      question: 'Reken uit met de tiensprong: $7 + 6$.',
      mode: 'number',
      answer: 13,
      hint: 'Hoeveel moet er bij $7$ om op $10$ te komen? Hoeveel blijft er dan van de $6$ over?',
      explain: '$7 + 3 = 10$, en van de $6$ blijft $3$ over: $10 + 3 = 13$.',
    },
    {
      kind: 'learn',
      title: 'Eraf is naar links',
      body: `**Aftrekken** is wegnemen. Op de getallenlijn spring je naar **links**.

$12 - 5$: begin bij $12$, vijf sprongen naar links, en je staat op $7$.`,
      widget: { type: 'numberline', props: { min: 0, max: 20, a0: 12, b0: 5, op0: '−', ops: ['−'] } },
    },
    {
      kind: 'input',
      question: 'Je hebt $15$ euro en geeft er $6$ uit. Hoeveel houd je over?',
      mode: 'number',
      answer: 9,
      unit: 'euro',
      explain: '$15 - 6 = 9$. Met de tiensprong: $15 - 5 = 10$, en dan nog $1$ eraf: $9$.',
    },
    {
      kind: 'learn',
      title: 'Aftrekken is het verschil',
      body: `Je kunt $12 - 5$ ook zo lezen: *hoeveel moet ik bij $5$ doen om op $12$ te komen?* Dat is het **verschil** tussen de twee getallen: $7$.

Zo rekent een kassamedewerker het wisselgeld uit: hij telt op vanaf het bedrag tot wat je gaf.

Let op: bij aftrekken maakt de volgorde **wél** uit.`,
    },
    {
      kind: 'choice',
      question: 'Klopt het dat $9 - 4 = 4 - 9$?',
      options: [
        { text: 'Nee', correct: true, why: '$9 - 4 = 5$. Maar $4 - 9$ kom je onder de nul uit — dat is de volgende les.' },
        { text: 'Ja, net als bij optellen', why: 'Omdraaien mag bij optellen, maar niet bij aftrekken. Wie $9$ euro heeft en $4$ uitgeeft, is anders af dan wie $4$ heeft en $9$ uitgeeft.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Terugrekenen als controle',
      body: `Optellen en aftrekken maken elkaar ongedaan. Als $12 - 5 = 7$, dan moet $7 + 5$ weer $12$ zijn.

Zo kun je elke aftrekking controleren — en ontbrekende getallen vinden.`,
    },
    {
      kind: 'input',
      question: 'Welk getal hoort op de puntjes? $\\ldots + 8 = 15$',
      mode: 'number',
      answer: 7,
      explain: 'Reken terug: $15 - 8 = 7$. Controle: $7 + 8 = 15$.',
    },
    {
      kind: 'learn',
      title: 'Grote getallen: per plaats',
      body: `Bij grotere getallen tel je de tientallen en de eenheden apart op:

$$\\begin{aligned} 34 + 25 &= (30 + 20) + (4 + 5) \\\\ &= 50 + 9 = 59. \\end{aligned}$$

Worden de eenheden samen meer dan tien, dan schuift er een tiental door: $38 + 25 = 50 + 13 = 63$.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $46 + 37$.',
      mode: 'number',
      answer: 83,
      hint: 'Eerst $40 + 30$, dan $6 + 7$, dan die twee samen.',
      explain: '$40 + 30 = 70$ en $6 + 7 = 13$, samen $83$.',
    },
  ],
};

const negatief: Lesson = {
  id: 're-negatief',
  title: 'Onder nul',
  summary: 'Negatieve getallen: kouder dan nul, dieper dan de zeespiegel, rood staan.',
  minutes: 10,
  steps: [
    {
      kind: 'learn',
      title: 'Kouder dan nul',
      body: `Het is $3$ graden en de temperatuur zakt $5$ graden. Na $3$ graden zakken ben je bij $0$, maar je moet nog $2$ verder. Het wordt **twee graden onder nul**: $-2$.

Getallen onder nul heten **negatief**. Je schrijft ze met een minteken ervoor. Op de getallenlijn liggen ze links van de $0$.`,
      widget: { type: 'numberline', props: { min: -10, max: 10, a0: 3, b0: 5, op0: '−', ops: ['−'] } },
    },
    {
      kind: 'input',
      question: 'Het is $2$ graden. De temperatuur daalt $6$ graden. Hoeveel graden is het nu?',
      mode: 'number',
      answer: -4,
      unit: 'graden',
      hint: 'Typ een minteken voor het getal, bijvoorbeeld `-3`.',
      explain: 'Twee graden zakken brengt je op $0$, dan nog vier: $2 - 6 = -4$.',
    },
    {
      kind: 'choice',
      question: 'Wat is kouder: $-8$ graden of $-3$ graden?',
      options: [
        { text: '$-8$ graden', correct: true, why: 'Acht graden onder nul is kouder dan drie graden onder nul.' },
        { text: '$-3$ graden', why: 'Drie onder nul is minder koud dan acht onder nul.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Links is kleiner, ook onder nul',
      body: `Op de getallenlijn ligt $-8$ links van $-3$. Dus $-8 < -3$, ook al is $8$ groter dan $3$.

Het getal $-3$ en het getal $3$ liggen even ver van nul, maar aan verschillende kanten. Ze heten elkaars **tegengestelde**.`,
    },
    {
      kind: 'order',
      question: 'Zet van klein naar groot.',
      items: ['$-10$', '$-4$', '$-1$', '$0$', '$2$', '$7$'],
      explain: 'Hoe verder naar links op de getallenlijn, hoe kleiner. Alle negatieve getallen zijn kleiner dan $0$.',
    },
    {
      kind: 'learn',
      title: 'Een negatief getal erbij',
      body: `Denk aan geld. Een positief getal is wat je hebt, een negatief getal is een **schuld**.

Je hebt $5$ euro en er komt een schuld van $3$ euro bij: $5 + (-3) = 2$. Een negatief getal optellen is dus naar **links** springen. De haakjes zetten we om het minteken, zodat het niet botst met de plus.`,
      widget: { type: 'numberline', props: { min: -10, max: 10, a0: 5, b0: -3, ops: ['+'] } },
    },
    {
      kind: 'input',
      question: 'Reken uit: $4 + (-9)$.',
      mode: 'number',
      answer: -5,
      explain: 'Vanaf $4$ negen naar links: $4 + (-9) = 4 - 9 = -5$.',
    },
    {
      kind: 'learn',
      title: 'Min min wordt plus',
      body: `Aftrekken betekent: de andere kant op dan optellen. Trek je een **negatief** getal af, dan draai je twee keer om — en ga je naar **rechts**.

In geld: als iemand een schuld van $3$ euro bij je weghaalt, word je $3$ euro rijker:

$$2 - (-3) = 2 + 3 = 5.$$`,
      widget: { type: 'numberline', props: { min: -10, max: 10, a0: 2, b0: -3, op0: '−', ops: ['−', '+'] } },
    },
    {
      kind: 'choice',
      question: 'Wat is $1 - (-4)$?',
      options: [
        { text: '$5$', correct: true, why: 'Een negatief getal aftrekken is optellen: $1 + 4 = 5$.' },
        { text: '$-3$', why: 'Dat is $1 - 4$. Hier trek je $-4$ af, en dat is juist vier erbij.' },
        { text: '$-5$', why: 'Dan zou je vijf naar links zijn gegaan. Een schuld weghalen maakt je rijker, niet armer.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Alles op een rij',
      body: `| som | richting | voorbeeld |
|---|---|---|
| plus een positief getal | naar rechts | $2 + 3 = 5$ |
| plus een negatief getal | naar links | $2 + (-3) = -1$ |
| min een positief getal | naar links | $2 - 3 = -1$ |
| min een negatief getal | naar rechts | $2 - (-3) = 5$ |

Kort: twee mintekens naast elkaar worden een plus.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $-6 - (-2)$.',
      mode: 'number',
      answer: -4,
      explain: '$-6 - (-2) = -6 + 2 = -4$: vanaf $-6$ twee naar rechts.',
    },
    {
      kind: 'input',
      question: 'Een duiker zwemt $12$ meter onder water ($-12$) en stijgt $5$ meter. Op welke hoogte zwemt hij nu?',
      mode: 'number',
      answer: -7,
      unit: 'meter',
      explain: '$-12 + 5 = -7$: nog zeven meter onder water.',
    },
  ],
};

const keer: Lesson = {
  id: 're-keer',
  title: 'Vermenigvuldigen',
  summary: 'Keer is herhaald optellen — en een rechthoek vol hokjes.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Groepjes van hetzelfde',
      body: `Drie zakjes met elk vier snoepjes. Hoeveel snoepjes? $4 + 4 + 4 = 12$.

Omdat dat zo vaak voorkomt, is er een korte schrijfwijze: $3 \\times 4 = 12$. Je leest het als "drie keer vier": drie groepjes van vier.`,
    },
    {
      kind: 'learn',
      title: 'Een rechthoek van hokjes',
      body: `Zet de groepjes onder elkaar, dan krijg je een rechthoek: $3$ rijen van $4$ hokjes. Het aantal hokjes is **rijen keer kolommen**.`,
      widget: { type: 'area', props: { a0: 3, b0: 4 } },
    },
    {
      kind: 'input',
      question: 'Een doos eieren heeft $2$ rijen van $6$. Hoeveel eieren passen erin?',
      mode: 'number',
      answer: 12,
      unit: 'eieren',
      explain: '$2 \\times 6 = 6 + 6 = 12$.',
    },
    {
      kind: 'learn',
      title: 'Draaien mag',
      body: `Draai de rechthoek een kwartslag: $3$ rijen van $4$ worden $4$ rijen van $3$. Het aantal hokjes blijft gelijk:

$$3 \\times 4 = 4 \\times 3.$$

Daardoor hoef je maar de helft van de tafels te onthouden.`,
    },
    {
      kind: 'choice',
      question: 'Welke zijn gelijk aan $7 \\times 5$? (Kies alle juiste.)',
      multi: true,
      options: [
        { text: '$5 \\times 7$', correct: true, why: 'Omdraaien mag bij vermenigvuldigen.' },
        { text: '$5 + 5 + 5 + 5 + 5 + 5 + 5$', correct: true, why: 'Zeven keer de $5$: precies wat $7 \\times 5$ betekent.' },
        { text: '$7 + 5$', why: 'Dat is $12$; $7 \\times 5 = 35$.' },
        { text: '$75$', why: 'De cijfers achter elkaar zetten is geen vermenigvuldigen.' },
      ],
      explain: 'Alle drie de schrijfwijzen geven $35$.',
    },
    {
      kind: 'learn',
      title: 'Keer tien',
      body: `$7 \\times 10$ zijn zeven tientallen: $70$. Keer tien betekent dat elk cijfer één plaats naar links schuift. Je ziet het als een **nul erachter**.

Keer honderd: twee nullen erachter. $7 \\times 100 = 700$.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $23 \\times 10$.',
      mode: 'number',
      answer: 230,
    },
    {
      kind: 'learn',
      title: 'Splitsen maakt het makkelijk',
      body: `Hoeveel is $7 \\times 12$? Splits de $12$ in $10$ en $2$. De rechthoek valt dan uiteen in twee stukken die je makkelijk uitrekent:

$$\\begin{aligned} 7 \\times 12 &= 7 \\times 10 + 7 \\times 2 \\\\ &= 70 + 14 = 84. \\end{aligned}$$

Schuif met het schuifje "splits" en zie dat de hokjes samen altijd hetzelfde blijven.`,
      widget: { type: 'area', props: { a0: 7, b0: 12, max: 12, split0: 10 } },
    },
    {
      kind: 'input',
      question: 'Reken uit door te splitsen: $6 \\times 13$.',
      mode: 'number',
      answer: 78,
      hint: 'Splits $13$ in $10 + 3$.',
      explain: '$6 \\times 10 = 60$ en $6 \\times 3 = 18$, samen $78$.',
    },
    {
      kind: 'learn',
      title: 'Keer nul en keer één',
      body: `Vijf lege zakjes bevatten samen niets: $5 \\times 0 = 0$. Eén zakje van vijf is gewoon vijf: $5 \\times 1 = 5$.

Wat je ook met $0$ vermenigvuldigt, er komt $0$ uit.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $0 \\times 1000$?',
      options: [
        { text: '$0$', correct: true, why: 'Nul groepjes van duizend is niets.' },
        { text: '$1000$', why: 'Dat is $1 \\times 1000$.' },
        { text: '$10\\,000$', why: 'Een nul erachter zetten hoort bij keer tien, niet bij keer nul.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Keer een negatief getal',
      body: `Drie schulden van $4$ euro zijn samen een schuld van $12$: $3 \\times (-4) = -12$.

En $(-1) \\times (-4)$? Kijk naar het patroon. Elke stap omlaag komt er $4$ bij:

$$\\begin{aligned} 2 \\times (-4) &= -8 \\\\ 1 \\times (-4) &= -4 \\\\ 0 \\times (-4) &= 0 \\\\ (-1) \\times (-4) &= 4 \\end{aligned}$$

Min keer min is dus **plus**; min keer plus is **min**.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $(-2) \\times (-5)$.',
      mode: 'number',
      answer: 10,
      explain: 'Min keer min is plus: $2 \\times 5 = 10$.',
    },
    {
      kind: 'input',
      question: 'Reken uit: $(-6) \\times 3$.',
      mode: 'number',
      answer: -18,
      explain: 'Min keer plus is min: $-18$. Drie keer een schuld van zes.',
    },
  ],
};

const delen: Lesson = {
  id: 're-delen',
  title: 'Delen en de rest',
  summary: 'Eerlijk verdelen, terugrekenen met keer, en waarom delen door nul niet kan.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Eerlijk verdelen',
      body: `Twaalf snoepjes, drie kinderen, iedereen evenveel. Ieder krijgt er vier. Dat schrijf je als

$$12 : 3 = 4.$$

Je ziet ook $12 / 3$ of $\\tfrac{12}{3}$: het betekent allemaal hetzelfde.`,
    },
    {
      kind: 'learn',
      title: 'Om de beurt',
      body: `Zo verdeel je zonder te rekenen: geef iedereen om de beurt één snoepje, tot ze op zijn. Probeer andere aantallen.`,
      widget: { type: 'share', props: { total0: 12, groups0: 3 } },
    },
    {
      kind: 'input',
      question: '$24$ stoelen worden in $4$ gelijke rijen gezet. Hoeveel stoelen staan er in elke rij?',
      mode: 'number',
      answer: 6,
      unit: 'stoelen',
      explain: '$24 : 4 = 6$, want $4 \\times 6 = 24$.',
    },
    {
      kind: 'learn',
      title: 'Delen is terugrekenen',
      body: `$12 : 3 = 4$ omdat $3 \\times 4 = 12$. Delen stelt de vraag: *welk getal keer $3$ geeft $12$?*

Zo maken delen en vermenigvuldigen elkaar ongedaan, net als aftrekken en optellen.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $56 : 8$.',
      mode: 'number',
      answer: 7,
      hint: 'Welk getal keer $8$ is $56$?',
      explain: '$8 \\times 7 = 56$, dus $56 : 8 = 7$.',
    },
    {
      kind: 'learn',
      title: 'Als het niet precies uitkomt',
      body: `Veertien snoepjes over vier kinderen: ieder krijgt er drie, en er blijven er twee over. Die twee zijn de **rest**:

$$\\begin{gathered} 14 : 4 = 3 \\text{ rest } 2, \\\\ \\text{want } 4 \\times 3 + 2 = 14. \\end{gathered}$$`,
      widget: { type: 'share', props: { total0: 14, groups0: 4 } },
    },
    {
      kind: 'input',
      question: '$17$ koekjes worden eerlijk verdeeld over $5$ kinderen. Hoeveel koekjes blijven er over?',
      mode: 'number',
      answer: 2,
      unit: 'koekjes',
      explain: 'Ieder krijgt er $3$, dat zijn er $5 \\times 3 = 15$. Er blijven $17 - 15 = 2$ over.',
    },
    {
      kind: 'choice',
      question: '$30$ mensen gaan met de auto. In elke auto passen $4$ mensen. Hoeveel auto’s zijn er nodig?',
      options: [
        { text: '$8$', correct: true, why: 'Zeven auto’s vervoeren $28$ mensen. Voor de laatste twee is nog een auto nodig.' },
        { text: '$7$', why: 'Dan blijven er twee mensen achter: $7 \\times 4 = 28$.' },
        { text: '$7$ rest $2$', why: 'Dat is de juiste deling, maar een halve auto bestaat niet. De rest heeft óók een auto nodig.' },
      ],
      explain: 'Wat je met de rest doet, hangt van de vraag af. Hier rond je naar boven af.',
    },
    {
      kind: 'learn',
      title: 'Delen door nul kan niet',
      body: `Wat is $6 : 0$? Dat zou de vraag zijn: *welk getal keer $0$ geeft $6$?* Maar alles keer $0$ is $0$. Er is geen antwoord.

Daarom spreken we af: **delen door nul kan niet**. Je rekenmachine geeft een foutmelding.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $0 : 5$?',
      options: [
        { text: '$0$', correct: true, why: 'Nul koekjes over vijf kinderen: ieder krijgt niets. Controle: $5 \\times 0 = 0$.' },
        { text: '$5$', why: 'Controleer: $5 \\times 5 = 25$, niet $0$.' },
        { text: 'Kan niet', why: 'Delen **door** nul kan niet. Nul delen door een ander getal kan wel.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Delen door tien',
      body: `Delen door tien is het omgekeerde van keer tien: elk cijfer schuift een plaats naar rechts. Bij ronde getallen haal je een **nul weg**: $70 : 10 = 7$.

Delen door honderd: twee nullen weg.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $3600 : 100$.',
      mode: 'number',
      answer: 36,
    },
    {
      kind: 'learn',
      title: 'Delen met mintekens',
      body: `Voor de tekens gelden dezelfde regels als bij keer, omdat delen terugrekenen is:

$$\\begin{gathered} (-12) : 3 = -4, \\\\ \\text{want } 3 \\times (-4) = -12. \\end{gathered}$$

Twee gelijke tekens geven plus, twee verschillende geven min.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $(-20) : (-4)$.',
      mode: 'number',
      answer: 5,
      explain: 'Twee mintekens: plus. Controle: $(-4) \\times 5 = -20$.',
    },
  ],
};

const volgorde: Lesson = {
  id: 're-volgorde',
  title: 'Haakjes en volgorde',
  summary: 'Waarom $2 + 3 \\times 4$ gelijk is aan $14$ en niet aan $20$.',
  minutes: 9,
  steps: [
    {
      kind: 'learn',
      title: 'Eén som, twee uitkomsten?',
      body: `Wat is $2 + 3 \\times 4$? Reken je van links naar rechts, dan krijg je $5 \\times 4 = 20$. Begin je met de keer, dan krijg je $2 + 12 = 14$.

Allebei kan niet. Daarom is er een afspraak, net als in het verkeer: iedereen rekent in dezelfde volgorde.`,
    },
    {
      kind: 'learn',
      title: 'De afspraak',
      body: `1. Eerst wat tussen **haakjes** staat.
2. Dan **keer** en **delen**.
3. Dan **plus** en **min**.

Waarom keer vóór plus? Denk aan geld: "$2$ euro plus $3$ boekjes van $4$ euro" is $2 + 3 \\times 4 = 14$ euro. De keer hoort bij elkaar, als één blok.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $2 + 3 \\times 4$.',
      mode: 'number',
      answer: 14,
      explain: 'Eerst $3 \\times 4 = 12$, dan $2 + 12 = 14$.',
    },
    {
      kind: 'input',
      question: 'Reken uit: $(2 + 3) \\times 4$.',
      mode: 'number',
      answer: 20,
      explain: 'Haakjes gaan voor: $2 + 3 = 5$, dan $5 \\times 4 = 20$. Met haakjes kies je zelf wat eerst gebeurt.',
    },
    {
      kind: 'choice',
      question: 'Hoe reken je $20 - 8 : 2$ uit?',
      options: [
        { text: 'Eerst $8 : 2 = 4$, dan $20 - 4 = 16$', correct: true, why: 'Delen gaat voor aftrekken.' },
        { text: 'Eerst $20 - 8 = 12$, dan $12 : 2 = 6$', why: 'Dat zou kloppen voor $(20 - 8) : 2$, met haakjes.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Gelijke rang: van links naar rechts',
      body: `Keer en delen zijn even sterk; plus en min ook. Staan ze naast elkaar, dan reken je van **links naar rechts**:

$$\\begin{gathered} 10 - 3 + 2 = 7 + 2 = 9, \\\\ 12 : 2 \\times 3 = 6 \\times 3 = 18. \\end{gathered}$$`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $10 - 3 + 2$.',
      mode: 'number',
      answer: 9,
      explain: 'Van links naar rechts: $10 - 3 = 7$, dan $7 + 2 = 9$. (Niet $10 - 5$.)',
    },
    {
      kind: 'input',
      question: 'Reken uit: $12 : 2 \\times 3$.',
      mode: 'number',
      answer: 18,
      explain: 'Van links naar rechts: $12 : 2 = 6$, dan $6 \\times 3 = 18$.',
    },
    {
      kind: 'order',
      question: 'Zet de rekenstappen voor $(6 + 4) \\times 3 - 5$ in de goede volgorde.',
      items: ['$6 + 4 = 10$', '$10 \\times 3 = 30$', '$30 - 5 = 25$'],
      explain: 'Haakjes, dan keer, dan min.',
    },
    {
      kind: 'choice',
      question: 'Een bioscoopkaartje kost $9$ euro, een bak popcorn $4$ euro. Je koopt $3$ kaartjes en $1$ popcorn. Welke berekening geeft wat je betaalt?',
      options: [
        { text: '$3 \\times 9 + 4$', correct: true, why: 'Drie kaartjes ($27$) plus één popcorn ($4$): $31$ euro.' },
        { text: '$3 \\times (9 + 4)$', why: 'Dat zijn drie kaartjes én drie popcorn: $39$ euro.' },
        { text: '$(3 + 9) \\times 4$', why: 'Deze berekening past niet bij het verhaal.' },
      ],
    },
    {
      kind: 'input',
      question: 'Reken uit: $18 - 2 \\times (3 + 4)$.',
      mode: 'number',
      answer: 4,
      explain: 'Haakjes: $3 + 4 = 7$. Keer: $2 \\times 7 = 14$. Min: $18 - 14 = 4$.',
    },
    {
      kind: 'learn',
      title: 'Ook computers houden zich eraan',
      body: `Een rekenmachine en elke programmeertaal gebruiken dezelfde afspraak. In Python geeft \`2 + 3 * 4\` netjes \`14\`.

Twijfel je, zet dan haakjes. Te veel haakjes is nooit fout; te weinig wel.`,
    },
  ],
};

const breuken: Lesson = {
  id: 're-breuken',
  title: 'Breuken: stukken van een geheel',
  summary: 'Teller en noemer als taartpunten — en waarom $\\tfrac12 = \\tfrac24$.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een pizza in stukken',
      body: `Snijd een pizza in $4$ gelijke stukken en neem er $3$. Je hebt dan **drie vierde** pizza:

$$\\frac34.$$

Het getal onder de streep, de **noemer**, zegt in hoeveel gelijke stukken je snijdt. Het getal erboven, de **teller**, zegt hoeveel stukken je neemt.`,
      widget: { type: 'fraction', props: { k0: 3, n0: 4, shapes: ['pie', 'bar'] } },
    },
    {
      kind: 'choice',
      question: 'Een reep chocola heeft $8$ gelijke stukjes. Je eet er $3$. Welk deel van de reep heb je gegeten?',
      options: [
        { text: '$\\tfrac38$', correct: true, why: '$3$ van de $8$ stukjes.' },
        { text: '$\\tfrac83$', why: 'Teller en noemer zijn omgedraaid. De noemer is het totaal aantal stukjes.' },
        { text: '$\\tfrac58$', why: 'Dat is wat er nog over is.' },
        { text: '$\\tfrac35$', why: 'Dat vergelijkt wat je at met wat over is. Een breuk van de reep deelt door het totaal: $8$.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Gelijke stukken',
      body: `Een breuk werkt alleen als de stukken **even groot** zijn. Snijd je een taart in één reuzenpunt en drie kruimels, dan is "een vierde" niets waard.`,
    },
    {
      kind: 'learn',
      title: 'Alle stukken samen',
      body: `Neem je alle $4$ stukken, dan heb je de hele pizza: $\\tfrac44 = 1$. Neem je er $5$, dan heb je meer dan één pizza: $\\tfrac54 = 1\\tfrac14$.`,
      widget: { type: 'fraction', props: { k0: 5, n0: 4, improper: true } },
    },
    {
      kind: 'input',
      question: 'Hoeveel achtsten zijn samen één hele?',
      mode: 'number',
      answer: 8,
      explain: '$\\tfrac88 = 1$: acht stukken van een achtste vormen het geheel.',
    },
    {
      kind: 'learn',
      title: 'Meer stukken, kleinere stukken',
      body: `Deel je een pizza met meer mensen, dan wordt ieders stuk kleiner. Daarom is

$$\\frac12 > \\frac13 > \\frac14.$$

Een **grotere noemer** betekent een **kleiner stuk**. Vergelijk de rode en de blauwe strook.`,
      widget: { type: 'fraction', props: { k0: 1, n0: 2, shape0: 'bar', compare: [1, 3] } },
    },
    {
      kind: 'choice',
      question: 'Wat is meer: $\\tfrac15$ of $\\tfrac18$ van dezelfde taart?',
      options: [
        { text: '$\\tfrac15$', correct: true, why: 'Gedeeld door vijf mensen krijgt ieder meer dan gedeeld door acht.' },
        { text: '$\\tfrac18$', why: 'De $8$ is groter dan de $5$, maar het stuk is juist kleiner: je deelt met meer mensen.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Andere naam, zelfde stuk',
      body: `Snijd elk stuk van $\\tfrac12$ nog eens doormidden. Je hebt dan $2$ van de $4$ stukken: $\\tfrac24$. Maar er ligt precies evenveel pizza:

$$\\frac12 = \\frac24 = \\frac36.$$

Teller en noemer met hetzelfde getal vermenigvuldigen verandert niets aan de hoeveelheid. Probeer het schuifje "snijd elk stuk in".`,
      widget: { type: 'fraction', props: { k0: 1, n0: 2, refine: true } },
    },
    {
      kind: 'input',
      question: 'Welk getal hoort op de puntjes? $\\tfrac34 = \\tfrac{\\ldots}{8}$',
      mode: 'number',
      answer: 6,
      explain: 'De noemer gaat van $4$ naar $8$: keer $2$. Dan moet de teller ook keer $2$: $\\tfrac34 = \\tfrac68$.',
    },
    {
      kind: 'learn',
      title: 'Vereenvoudigen',
      body: `Het kan ook andersom: deel teller en noemer door hetzelfde getal.

$$\\frac68 = \\frac{6 : 2}{8 : 2} = \\frac34.$$

Dat heet **vereenvoudigen**. Kleine getallen rekenen het prettigst.`,
    },
    {
      kind: 'input',
      question: 'Vereenvoudig $\\tfrac{10}{15}$ zo ver mogelijk. Typ je antwoord als breuk, bijvoorbeeld `1/2`.',
      mode: 'text',
      answer: ['2/3', '2 / 3'],
      placeholder: 'bijv. 1/2',
      hint: 'Door welk getal zijn $10$ en $15$ allebei deelbaar?',
      explain: 'Allebei deelbaar door $5$: $\\tfrac{10}{15} = \\tfrac{2}{3}$.',
    },
    {
      kind: 'learn',
      title: 'Een breuk is een deling',
      body: `Drie pizza’s eerlijk verdeeld over vier mensen: ieder krijgt $\\tfrac34$ pizza. Een breuk is dus ook een deling:

$$\\frac34 = 3 : 4 = 0{,}75.$$

De streep in een breuk betekent "gedeeld door".`,
    },
    {
      kind: 'input',
      question: 'Vijf repen worden eerlijk verdeeld over acht kinderen. Welk deel van een reep krijgt ieder? Typ een breuk, bijvoorbeeld `1/2`.',
      mode: 'number',
      answer: '5/8',
      placeholder: 'bijv. 1/2',
      explain: '$5 : 8 = \\tfrac58$ reep per kind.',
    },
    {
      kind: 'order',
      question: 'Zet van klein naar groot.',
      items: ['$\\tfrac{1}{10}$', '$\\tfrac14$', '$\\tfrac13$', '$\\tfrac12$', '$\\tfrac34$'],
      explain: 'Als kommagetal: $0{,}1$, $0{,}25$, $0{,}33\\ldots$, $0{,}5$ en $0{,}75$.',
    },
  ],
};

const breukrekenen: Lesson = {
  id: 're-breukrekenen',
  title: 'Rekenen met breuken',
  summary: 'Optellen met gelijke stukken, "van" betekent keer, en hoe vaak past een halve erin?',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Optellen met dezelfde noemer',
      body: `Een achtste plus drie achtsten zijn samen vier achtsten. Achtsten tel je net als appels:

$$\\frac18 + \\frac38 = \\frac48.$$

De noemer (de stukgrootte) blijft hetzelfde; je telt alleen de **tellers** op.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $\\tfrac27 + \\tfrac37$.',
      mode: 'number',
      answer: '5/7',
      placeholder: 'bijv. 1/2',
      explain: 'Twee zevenden plus drie zevenden: $\\tfrac57$.',
    },
    {
      kind: 'learn',
      title: 'Verschillende stukken eerst gelijk maken',
      body: `$\\tfrac12 + \\tfrac13$ is lastig: halven en derden zijn verschillende stukken. Snijd ze allebei in **zesden**:

$$\\frac12 + \\frac13 = \\frac36 + \\frac26 = \\frac56.$$

Zoek een noemer waar beide noemers in passen ($6$ is $2 \\times 3$), en schrijf beide breuken om.`,
      widget: { type: 'fraction', props: { k0: 1, n0: 2, shape0: 'bar', refine: true } },
    },
    {
      kind: 'input',
      question: 'Reken uit: $\\tfrac14 + \\tfrac12$.',
      mode: 'number',
      answer: '3/4',
      placeholder: 'bijv. 1/2',
      hint: 'Schrijf $\\tfrac12$ als een aantal vierden.',
      explain: '$\\tfrac12 = \\tfrac24$, dus $\\tfrac14 + \\tfrac24 = \\tfrac34$.',
    },
    {
      kind: 'input',
      question: 'Reken uit: $\\tfrac23 - \\tfrac16$.',
      mode: 'number',
      answer: '1/2',
      placeholder: 'bijv. 1/2',
      explain: '$\\tfrac23 = \\tfrac46$, en $\\tfrac46 - \\tfrac16 = \\tfrac36 = \\tfrac12$.',
    },
    {
      kind: 'learn',
      title: '"Van" betekent keer',
      body: `Hoeveel is $\\tfrac34$ van $20$? Verdeel $20$ in $4$ gelijke groepjes (dat zijn er $5$ per groepje) en neem er $3$: $15$.

$$\\frac34 \\text{ van } 20 = \\frac34 \\times 20 = 15.$$`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $\\tfrac25$ van $30$?',
      mode: 'number',
      answer: 12,
      explain: '$30 : 5 = 6$, en twee daarvan: $2 \\times 6 = 12$.',
    },
    {
      kind: 'learn',
      title: 'Breuk keer breuk',
      body: `Wat is de helft van een derde? Snijd een reep in $3$ stukken en halveer één stuk. Zo’n stukje past $6$ keer in de hele reep:

$$\\frac12 \\times \\frac13 = \\frac16.$$

Regel: **teller keer teller, noemer keer noemer**.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $\\tfrac23 \\times \\tfrac34$.',
      mode: 'number',
      answer: '1/2',
      placeholder: 'bijv. 1/2',
      explain: '$\\tfrac{2 \\times 3}{3 \\times 4} = \\tfrac{6}{12} = \\tfrac12$.',
    },
    {
      kind: 'choice',
      question: 'Wordt een positief getal groter of kleiner als je het met $\\tfrac12$ vermenigvuldigt?',
      options: [
        { text: 'Kleiner', correct: true, why: 'Keer $\\tfrac12$ is de helft ervan nemen.' },
        { text: 'Groter', why: 'Vermenigvuldigen maakt alleen groter als je met iets groter dan $1$ vermenigvuldigt.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Delen door een breuk',
      body: `Wat is $3 : \\tfrac12$? Lees het als: *hoe vaak past een halve in $3$?* In elke hele passen er twee, dus $6$ keer.

$$3 : \\frac12 = 3 \\times \\frac21 = 6.$$

Delen door een breuk is vermenigvuldigen met de **omgekeerde** breuk.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel glazen van $\\tfrac14$ liter kun je vullen uit $2$ liter?',
      mode: 'number',
      answer: 8,
      unit: 'glazen',
      explain: '$2 : \\tfrac14 = 2 \\times 4 = 8$.',
    },
    {
      kind: 'input',
      question: 'Reken uit: $\\tfrac34 : \\tfrac38$.',
      mode: 'number',
      answer: 2,
      explain: '$\\tfrac34 = \\tfrac68$, en $\\tfrac38$ past daar twee keer in. Met de regel: $\\tfrac34 \\times \\tfrac83 = \\tfrac{24}{12} = 2$.',
    },
  ],
};

const procent: Lesson = {
  id: 're-procent',
  title: 'Kommagetallen en procenten',
  summary: 'Tienden en honderdsten, en procent als "per honderd".',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Kleiner dan één',
      body: `Snijd $1$ in tien gelijke stukken: elk stuk is een **tiende**, $0{,}1$. Snijd een tiende weer in tien: een **honderdste**, $0{,}01$.

Achter de komma gaan de plaatsen dus verder: tienden, honderdsten, duizendsten. In het Nederlands schrijven we een komma; computers en Engelstalige teksten gebruiken een punt: \`0.5\`.`,
    },
    {
      kind: 'choice',
      question: 'Wat is groter: $0{,}5$ of $0{,}45$?',
      options: [
        { text: '$0{,}5$', correct: true, why: '$0{,}5 = 0{,}50$: vijftig honderdsten, tegen vijfenveertig honderdsten.' },
        { text: '$0{,}45$', why: 'Meer cijfers betekent niet groter. Vergelijk tienden met tienden: $5$ tegen $4$.' },
      ],
      explain: 'Een handige truc: maak de getallen even lang met nullen achteraan, $0{,}50$ en $0{,}45$.',
    },
    {
      kind: 'learn',
      title: 'Kommagetal en breuk',
      body: `Een kommagetal is een breuk met $10$, $100$ of $1000$ als noemer:

$$0{,}75 = \\frac{75}{100} = \\frac34, \\qquad 0{,}5 = \\frac{5}{10} = \\frac12.$$`,
    },
    {
      kind: 'input',
      question: 'Schrijf $\\tfrac14$ als kommagetal.',
      mode: 'number',
      answer: 0.25,
      placeholder: 'bijv. 0,5',
      explain: '$\\tfrac14 = \\tfrac{25}{100} = 0{,}25$. (Of: $1 : 4 = 0{,}25$.)',
    },
    {
      kind: 'input',
      question: 'Schrijf $0{,}2$ als breuk, zo eenvoudig mogelijk. Typ bijvoorbeeld `1/2`.',
      mode: 'text',
      answer: ['1/5', '1 / 5'],
      placeholder: 'bijv. 1/2',
      explain: '$0{,}2 = \\tfrac{2}{10} = \\tfrac15$.',
    },
    {
      kind: 'learn',
      title: 'Procent: per honderd',
      body: `Het woord **procent** betekent "per honderd". $1\\%$ is één honderdste; $25\\%$ is $\\tfrac{25}{100} = \\tfrac14$.

Een honderdveld maakt het zichtbaar: elk hokje is $1\\%$.`,
      widget: { type: 'fraction', props: { k0: 25, n0: 4, shape0: 'grid' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel procent is $\\tfrac12$?',
      mode: 'number',
      answer: 50,
      unit: '%',
      explain: '$\\tfrac12 = \\tfrac{50}{100} = 50\\%$.',
    },
    {
      kind: 'learn',
      title: 'Procent van een bedrag',
      body: `- $10\\%$ is een tiende: deel door $10$. $10\\%$ van $80$ is $8$.
- $1\\%$ is een honderdste: deel door $100$.
- $25\\%$ is een kwart; $50\\%$ de helft.

Met die bouwstenen reken je bijna alles uit je hoofd: $15\\% = 10\\% + 5\\%$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $10\\%$ van $45$ euro?',
      mode: 'number',
      answer: 4.5,
      unit: 'euro',
      placeholder: 'bijv. 2,5',
      explain: '$45 : 10 = 4{,}5$ euro.',
    },
    {
      kind: 'input',
      question: 'Een jas kost $80$ euro. Je krijgt $25\\%$ korting. Hoeveel betaal je?',
      mode: 'number',
      answer: 60,
      unit: 'euro',
      explain: '$25\\%$ is een kwart: $80 : 4 = 20$ euro korting. Je betaalt $80 - 20 = 60$ euro.',
    },
    {
      kind: 'learn',
      title: 'Erbij en eraf achter elkaar',
      body: `Iets wordt $10\\%$ duurder en daarna $10\\%$ goedkoper. Is het dan weer even duur? Reken met $100$ euro:

$$100 \\to 110 \\to 110 - 11 = 99.$$

Nee! De korting van $10\\%$ wordt berekend over het **hogere** bedrag. Procenten hebben altijd een "van wat?".`,
    },
    {
      kind: 'choice',
      question: 'Een aandeel stijgt $50\\%$ en daalt daarna $50\\%$. Wat is er met je geld gebeurd?',
      options: [
        { text: 'Je hebt $25\\%$ verloren', correct: true, why: '$100 \\to 150 \\to 75$. De daling is de helft van $150$.' },
        { text: 'Je hebt weer evenveel', why: 'De $50\\%$ daling gaat over $150$, niet over $100$.' },
        { text: 'Je hebt $25\\%$ gewonnen', why: 'Reken het na met $100$: je eindigt op $75$.' },
      ],
    },
    {
      kind: 'input',
      question: 'Hoeveel procent is $12$ van $48$?',
      mode: 'number',
      answer: 25,
      unit: '%',
      explain: '$\\tfrac{12}{48} = \\tfrac14 = 25\\%$.',
    },
  ],
};

const machten: Lesson = {
  id: 're-machten',
  title: 'Machten en wortels',
  summary: 'Herhaald vermenigvuldigen, vierkanten, en terug van vierkant naar zijde.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Herhaald vermenigvuldigen',
      body: `Herhaald optellen kort je af met keer. Herhaald **vermenigvuldigen** kort je af met een **macht**:

$$2 \\times 2 \\times 2 = 2^3 = 8.$$

Het grote getal ($2$) heet het **grondtal**; het kleine getal rechtsboven ($3$) zegt hoe vaak het grondtal in de vermenigvuldiging staat: de **exponent**.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $3^2$.',
      mode: 'number',
      answer: 9,
      explain: '$3^2 = 3 \\times 3 = 9$. Niet $3 \\times 2$!',
    },
    {
      kind: 'choice',
      question: 'Wat is $2^4$?',
      options: [
        { text: '$16$', correct: true, why: '$2 \\times 2 \\times 2 \\times 2 = 16$.' },
        { text: '$8$', why: 'Dat is $2 \\times 4$. De exponent zegt hoe vaak je vermenigvuldigt, niet waarmee.' },
        { text: '$6$', why: 'Dat is $2 + 4$.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Kwadraat betekent vierkant',
      body: `Een vierkant van $5$ bij $5$ hokjes bevat $5 \\times 5 = 5^2 = 25$ hokjes. Daarom heet $5^2$ "vijf **kwadraat**": het Latijnse *quadratum* betekent vierkant.`,
      widget: { type: 'area', props: { a0: 5, square: true } },
    },
    {
      kind: 'input',
      question: 'Een vierkant terras is $7$ tegels lang en $7$ tegels breed. Hoeveel tegels liggen er?',
      mode: 'number',
      answer: 49,
      unit: 'tegels',
      explain: '$7^2 = 49$.',
    },
    {
      kind: 'learn',
      title: 'De wortel: terug naar de zijde',
      body: `Andersom: een vierkant heeft $49$ hokjes. Hoe lang is de zijde? Dat is de **wortel**:

$$\\sqrt{49} = 7, \\quad \\text{want } 7^2 = 49.$$

De wortel vraagt: *welk getal keer zichzelf geeft dit?*`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $\\sqrt{81}$.',
      mode: 'number',
      answer: 9,
      explain: '$9 \\times 9 = 81$.',
    },
    {
      kind: 'learn',
      title: 'Niet elke wortel is rond',
      body: `$\\sqrt{2}$ is de zijde van een vierkant met oppervlakte $2$. Omdat $1^2 = 1$ en $2^2 = 4$, ligt hij tussen $1$ en $2$. Hij is ongeveer $1{,}414$.

Hij komt nooit precies uit, hoeveel cijfers je ook neemt. Waarom niet, zie je in de cursus Fundamenten.`,
    },
    {
      kind: 'choice',
      question: 'Tussen welke twee hele getallen ligt $\\sqrt{30}$?',
      options: [
        { text: '$5$ en $6$', correct: true, why: '$5^2 = 25$ en $6^2 = 36$; $30$ ligt daartussen.' },
        { text: '$4$ en $5$', why: '$5^2 = 25$ is nog kleiner dan $30$, dus de wortel is groter dan $5$.' },
        { text: '$15$ en $16$', why: 'De wortel is niet de helft. $15^2 = 225$.' },
      ],
    },
    {
      kind: 'learn',
      title: 'Machten van tien',
      body: `$10^1 = 10$, $10^2 = 100$, $10^3 = 1000$. De exponent telt het aantal **nullen**.

Een miljoen is $10^6$, een miljard $10^9$. Zo schrijf je enorme getallen kort op.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel nullen heeft $10^9$?',
      mode: 'number',
      answer: 9,
      explain: '$10^9 = 1\\,000\\,000\\,000$: een miljard.',
    },
    {
      kind: 'learn',
      title: 'Verdubbelen gaat snel',
      body: `Vouw een vel papier van $0{,}1$ mm dik doormidden: $0{,}2$ mm. Nog eens: $0{,}4$ mm. Na tien keer vouwen ligt er $2^{10} = 1024$ keer zoveel: ruim $10$ centimeter.

Verdubbelen lijkt eerst onschuldig, maar machten groeien razendsnel.`,
    },
    {
      kind: 'input',
      question: 'Een bacterie deelt zich elk uur in tweeën. Je begint met $1$ bacterie. Hoeveel zijn er na $5$ uur?',
      mode: 'number',
      answer: 32,
      unit: 'bacteriën',
      explain: '$2^5 = 32$.',
    },
    {
      kind: 'learn',
      title: 'De volledige volgorde',
      body: `Machten passen in de rekenvolgorde **na haakjes en vóór keer**:

1. haakjes, 2. machten en wortels, 3. keer en delen, 4. plus en min.

Dus $2 \\times 3^2 = 2 \\times 9 = 18$, maar $(2 \\times 3)^2 = 6^2 = 36$.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $10 - 2^3$.',
      mode: 'number',
      answer: 2,
      explain: 'Eerst de macht: $2^3 = 8$. Dan $10 - 8 = 2$.',
    },
  ],
};

export const rekenen: Course = {
  id: 'rekenen',
  track: 'wiskunde',
  title: 'Rekenen vanaf nul',
  tagline: 'Begin hier als wiskunde lang geleden is — of nooit echt klikte.',
  description: 'Getallen, de vier bewerkingen, negatieve getallen, breuken, procenten en machten, in heel kleine stappen en met figuren die je zelf verschuift. Je hoeft niets te weten: elke les legt uit waarom iets werkt, niet alleen hoe.',
  level: 'basis',
  art: 'counting',
  lessons: [getallen, optellen, negatief, keer, delen, volgorde, breuken, breukrekenen, procent, machten],
};
