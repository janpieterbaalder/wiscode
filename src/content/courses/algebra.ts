import type { Course, Lesson } from '../../types';

// Tweede instapcursus: van rekenen met getallen naar rekenen met letters.
// Bouwt alleen op "Rekenen vanaf nul". Elke stap één idee.

const letters: Lesson = {
  id: 'ag-letters',
  title: 'Een letter voor een getal',
  summary: 'Waarom we letters gebruiken, wat $3x$ betekent en welke termen je mag samennemen.',
  minutes: 9,
  steps: [
    {
      kind: 'learn',
      title: 'Een doos met knikkers',
      body: `Je krijgt een dichte doos met knikkers. Je weet niet hoeveel erin zitten. Toch kun je er al over praten: "het aantal knikkers in de doos".

Dat is lang. Daarom geven we het een korte naam: $x$. Een letter is een **getal dat je (nog) niet kent**, of een getal dat kan veranderen.`,
    },
    {
      kind: 'learn',
      title: 'Drie dozen',
      body: `Heb je drie van die dozen, dan heb je $x + x + x$ knikkers. Korter: $3x$.

Tussen een getal en een letter laten we het keerteken weg. $3x$ betekent dus $3 \\times x$.`,
    },
    {
      kind: 'input',
      question: 'Er zitten $4$ knikkers in elke doos, dus $x = 4$. Hoeveel is $3x$?',
      mode: 'number',
      answer: 12,
      explain: '$3x = 3 \\times 4 = 12$. Drie dozen met elk vier knikkers.',
    },
    {
      kind: 'learn',
      title: 'Een formule is een recept',
      body: `Een pizzeria rekent $2$ euro per pizza plus $3$ euro bezorgkosten. Met $a$ voor het aantal pizza's is de prijs:

$$p = 2a + 3.$$

Vul je een getal in voor $a$, dan rekent de formule de prijs uit. Eerst keer, dan plus — net als bij gewoon rekenen.`,
    },
    {
      kind: 'input',
      question: 'Je bestelt $5$ pizza\'s. Wat is de prijs $p = 2a + 3$ in euro?',
      mode: 'number',
      answer: 13,
      explain: '$p = 2 \\times 5 + 3 = 10 + 3 = 13$ euro.',
    },
    {
      kind: 'choice',
      question: 'Hoeveel is $2x + 1$ als $x = 10$?',
      options: [
        { text: '$21$', correct: true, why: '$2 \\times 10 = 20$, plus $1$ is $21$.' },
        { text: '$211$', why: 'Je hebt de cijfers aan elkaar geplakt. $2x$ betekent $2$ keer $x$, niet "een $2$ met $x$ erachter".' },
        { text: '$30$', why: 'Dat is $2 \\times 10 + 10$. Er staat $+1$, niet $+x$.' },
        { text: '$22$', why: 'Dat is $2 \\times (10 + 1)$. Zonder haakjes gaat keer vóór plus.' },
      ],
      explain: 'Vervang $x$ door $10$ en reken zoals altijd: eerst keer, dan plus. $2 \\times 10 + 1 = 21$.',
    },
    {
      kind: 'learn',
      title: 'Appels bij appels',
      body: `$3$ appels en $2$ appels zijn samen $5$ appels. Zo is ook

$$3x + 2x = 5x.$$

Maar $3$ appels en $2$ peren kun je niet samen "$5$ appelperen" noemen. Daarom blijft $3x + 2$ gewoon $3x + 2$: de $x$-en en de losse getallen tel je apart.`,
    },
    {
      kind: 'input',
      question: 'Schrijf korter: $4x + 3x$.',
      mode: 'text',
      answer: ['7x'],
      placeholder: 'bijv. 2x',
      explain: '$4$ dozen en nog $3$ dozen zijn $7$ dozen: $4x + 3x = 7x$.',
    },
    {
      kind: 'choice',
      question: 'Welke kun je samennemen tot één term? Kies alle juiste.',
      multi: true,
      options: [
        { text: '$2x + 5x$', correct: true, why: 'Beide zijn $x$-en: samen $7x$.' },
        { text: '$x + x$', correct: true, why: 'Eén doos plus één doos: $2x$.' },
        { text: '$3x + 3$', why: 'Een $x$-term en een los getal. Die tel je niet samen: $3x + 3$ is niet $6x$.' },
        { text: '$4 + x$', why: 'Een los getal en een $x$. Dat blijft $4 + x$.' },
      ],
      explain: 'Alleen gelijksoortige termen tel je samen: $x$-en bij $x$-en, losse getallen bij losse getallen.',
    },
    {
      kind: 'input',
      question: 'Schrijf zo kort mogelijk: $5x + 2 + 3x + 4$.',
      mode: 'text',
      answer: ['8x + 6', '6 + 8x'],
      placeholder: 'bijv. 2x + 1',
      hint: 'Tel eerst de $x$-en bij elkaar op, dan de losse getallen.',
      explain: '$x$-en: $5x + 3x = 8x$. Losse getallen: $2 + 4 = 6$. Samen $8x + 6$.',
    },
    {
      kind: 'learn',
      title: 'x keer x',
      body: `Wat is $x \\times x$? Dat is een vierkant met zijde $x$, dus schrijven we $x^2$ ("$x$ kwadraat").

Let op het verschil:

- $2x = x + x$ (twee keer $x$ **erbij**);
- $x^2 = x \\times x$ ($x$ **keer zichzelf**).

Met $x = 3$: $2x = 6$, maar $x^2 = 9$.`,
    },
    {
      kind: 'input',
      question: 'Neem $x = 5$. Hoeveel is $x^2 - 2x$?',
      mode: 'number',
      answer: 15,
      explain: '$x^2 = 25$ en $2x = 10$, dus $25 - 10 = 15$.',
    },
    {
      kind: 'learn',
      title: 'Eén regel voor alle getallen',
      body: `Letters laten ook iets zien wat voor **alle** getallen geldt. Bijvoorbeeld:

$$a + b = b + a.$$

Dat is één zin, maar hij zegt iets over $3 + 5$, over $100 + 7$, en over elk ander paar getallen tegelijk.`,
    },
    {
      kind: 'choice',
      question: 'Welke regels gelden voor alle getallen $a$ en $b$? Kies alle juiste.',
      multi: true,
      options: [
        { text: '$a + b = b + a$', correct: true, why: 'De volgorde maakt bij optellen niet uit.' },
        { text: '$a \\times b = b \\times a$', correct: true, why: 'Een rechthoek van $3$ bij $4$ is gedraaid een rechthoek van $4$ bij $3$.' },
        { text: '$a - b = b - a$', why: 'Probeer $a = 5$, $b = 3$: links $2$, rechts $-2$.' },
        { text: '$a : b = b : a$', why: 'Probeer $a = 6$, $b = 2$: links $3$, rechts een derde.' },
      ],
      explain: 'Bij optellen en vermenigvuldigen mag je omwisselen, bij aftrekken en delen niet. Eén tegenvoorbeeld is genoeg om een regel te laten vallen.',
    },
  ],
};

const vergelijkingen: Lesson = {
  id: 'ag-vergelijkingen',
  title: 'Vergelijkingen als weegschaal',
  summary: 'Een onbekende vinden door aan beide kanten hetzelfde te doen.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Een raadsel met een isgelijkteken',
      body: `"Ik denk aan een getal. Tel ik er $3$ bij op, dan krijg ik $7$." Met een letter:

$$x + 3 = 7.$$

Dit heet een **vergelijking**. Ze is waar voor één bepaald getal. Welk? $4$, want $4 + 3 = 7$. Het getal vinden heet de vergelijking **oplossen**.`,
    },
    {
      kind: 'input',
      question: 'Los op: $x + 5 = 12$.',
      mode: 'number',
      answer: 7,
      placeholder: 'x = …',
      explain: '$7 + 5 = 12$, dus $x = 7$.',
    },
    {
      kind: 'learn',
      title: 'Een weegschaal in evenwicht',
      body: `Het isgelijkteken werkt als een weegschaal in evenwicht. Links ligt een doos $x$ en $3$ blokjes, rechts $7$ blokjes.

Haal je aan **beide** kanten een blokje weg, dan blijft hij in evenwicht. Doe dat tot de doos alleen staat. Probeer het.`,
      widget: { type: 'balance', props: { a0: 1, b0: 3, c0: 7, xmax: 10 } },
    },
    {
      kind: 'learn',
      title: 'De gouden regel',
      body: `Wat je aan de ene kant doet, doe je ook aan de andere kant. Dan blijft het isgelijkteken waar.

Het woord **algebra** komt van *al-jabr* uit een rekenboek van al-Khwarizmi, rond $820$ in Bagdad. Hij beschreef precies dit: een vergelijking oplossen door aan beide kanten te herstellen en weg te strepen.`,
    },
    {
      kind: 'learn',
      title: 'Twee dozen',
      body: `Nu: $2x + 3 = 11$. Twee dozen en drie blokjes wegen evenveel als elf blokjes.

1. Haal aan beide kanten $3$ blokjes weg: $2x = 8$.
2. Twee dozen wegen $8$, dus één doos weegt de helft: $x = 4$.

Doe het zelf met de knoppen, of zoek $x$ met het schuifje.`,
      widget: { type: 'balance', props: { a0: 2, b0: 3, c0: 11, xmax: 10 } },
    },
    {
      kind: 'input',
      question: 'Controleer: is $x = 4$ echt de oplossing van $2x + 3 = 11$? Reken $2 \\times 4 + 3$ uit.',
      mode: 'number',
      answer: 11,
      explain: '$2 \\times 4 + 3 = 8 + 3 = 11$. Klopt. Invullen en narekenen is altijd een goede controle.',
    },
    {
      kind: 'order',
      question: 'Zet de stappen voor $3x + 5 = 20$ in de goede volgorde.',
      items: ['$3x + 5 = 20$', '$3x = 15$ (aan beide kanten $5$ eraf)', '$x = 5$ (beide kanten delen door $3$)', 'Controle: $3 \\times 5 + 5 = 20$'],
      explain: 'Eerst het losse getal weg, dan delen door het getal voor de $x$, en tot slot narekenen.',
    },
    {
      kind: 'learn',
      title: 'Doe het omgekeerde',
      body: `Elke bewerking heeft een tegenhanger die haar ongedaan maakt:

- $+4$ maak je ongedaan met $-4$, en andersom;
- $\\times 5$ maak je ongedaan met $: 5$, en andersom.

Bij $x - 4 = 6$ tel je dus aan beide kanten $4$ op: $x = 10$.`,
    },
    {
      kind: 'input',
      question: 'Los op: $x - 4 = 6$.',
      mode: 'number',
      answer: 10,
      placeholder: 'x = …',
      explain: 'Aan beide kanten $+4$: $x = 6 + 4 = 10$. Controle: $10 - 4 = 6$.',
    },
    {
      kind: 'input',
      question: 'Los op: $5x = 35$.',
      mode: 'number',
      answer: 7,
      placeholder: 'x = …',
      explain: 'Beide kanten delen door $5$: $x = 35 : 5 = 7$.',
    },
    {
      kind: 'input',
      question: 'Los op: $x : 2 = 9$.',
      mode: 'number',
      answer: 18,
      placeholder: 'x = …',
      explain: 'Delen door $2$ maak je ongedaan met keer $2$: $x = 9 \\times 2 = 18$.',
    },
    {
      kind: 'input',
      question: 'Los op: $4x - 7 = 13$.',
      mode: 'number',
      answer: 5,
      placeholder: 'x = …',
      hint: 'Maak eerst de $-7$ ongedaan.',
      explain: 'Aan beide kanten $+7$: $4x = 20$. Delen door $4$: $x = 5$. Controle: $4 \\times 5 - 7 = 13$.',
    },
    {
      kind: 'choice',
      question: 'Sam lost $2x + 6 = 14$ op door eerst te delen door $2$ en schrijft $x + 6 = 7$. Wat gaat er mis?',
      options: [
        { text: 'Hij moet de hele linkerkant delen: ook de $6$ wordt $3$.', correct: true, why: 'Juist: $(2x + 6) : 2 = x + 3$. Dan $x + 3 = 7$, dus $x = 4$.' },
        { text: 'Je mag nooit eerst delen.', why: 'Het mag wel, als je de hele kant deelt. Eerst aftrekken is alleen vaak makkelijker.' },
        { text: 'Er gaat niets mis.', why: 'Vul zijn antwoord in: uit $x + 6 = 7$ volgt $x = 1$, en $2 \\times 1 + 6 = 8$, niet $14$.' },
      ],
      explain: '"Beide kanten delen door $2$" betekent: alles aan die kant. De goede weg: $2x + 6 = 14 \\Rightarrow 2x = 8 \\Rightarrow x = 4$.',
    },
    {
      kind: 'learn',
      title: 'x aan twee kanten',
      body: `Soms staan er aan beide kanten dozen: $5x + 2 = 3x + 10$.

Haal aan beide kanten $3$ dozen weg:

$$2x + 2 = 10.$$

Nu ken je het: $2x = 8$, dus $x = 4$. Controle: $5 \\times 4 + 2 = 22$ en $3 \\times 4 + 10 = 22$.`,
    },
    {
      kind: 'input',
      question: 'Los op: $7x + 1 = 4x + 13$.',
      mode: 'number',
      answer: 4,
      placeholder: 'x = …',
      hint: 'Haal eerst aan beide kanten $4x$ weg.',
      explain: 'Min $4x$: $3x + 1 = 13$. Min $1$: $3x = 12$. Delen door $3$: $x = 4$. Controle: $29 = 29$.',
    },
    {
      kind: 'learn',
      title: 'Van verhaal naar vergelijking',
      body: `Een taxi kost $3$ euro instap plus $2$ euro per kilometer. De rit kostte $19$ euro. Hoe ver was hij?

Noem het aantal kilometers $k$. Dan $2k + 3 = 19$, dus $2k = 16$ en $k = 8$ kilometer.`,
    },
    {
      kind: 'input',
      question: 'Een sportschool vraagt $25$ euro inschrijfgeld plus $15$ euro per maand. Je hebt in totaal $130$ euro betaald. Hoeveel maanden ben je lid?',
      mode: 'number',
      answer: 7,
      unit: 'maanden',
      hint: 'Stel op: $15m + 25 = 130$.',
      explain: '$15m + 25 = 130 \\Rightarrow 15m = 105 \\Rightarrow m = 7$. Controle: $7 \\times 15 + 25 = 130$.',
    },
  ],
};

const haakjes: Lesson = {
  id: 'ag-haakjes',
  title: 'Haakjes wegwerken',
  summary: 'Haakjes uitwerken met een rechthoek, en het omgekeerde: buiten haakjes halen.',
  minutes: 10,
  steps: [
    {
      kind: 'learn',
      title: 'Twee manieren, één antwoord',
      body: `Hoeveel is $3 \\times (4 + 2)$? Eerst de haakjes: $3 \\times 6 = 18$.

Maar je kunt ook de rechthoek in twee stukken knippen: $3 \\times 4 + 3 \\times 2 = 12 + 6 = 18$. Zelfde aantal hokjes.`,
      widget: { type: 'area', props: { a0: 3, b0: 6, split0: 4, max: 10 } },
    },
    {
      kind: 'learn',
      title: 'Met een letter',
      body: `Zet nu een $x$ op de plek van de $4$. Een rechthoek van $3$ hoog en $x + 2$ breed bestaat uit een stuk van $3$ bij $x$ en een stuk van $3$ bij $2$:

$$3(x + 2) = 3x + 6.$$

Het getal voor de haakjes vermenigvuldig je met **alles** wat binnen de haakjes staat.`,
    },
    {
      kind: 'input',
      question: 'Werk de haakjes weg: $4(x + 5)$.',
      mode: 'text',
      answer: ['4x + 20', '20 + 4x'],
      placeholder: 'bijv. 2x + 3',
      explain: '$4 \\times x = 4x$ en $4 \\times 5 = 20$: samen $4x + 20$.',
    },
    {
      kind: 'choice',
      question: 'Wat is $2(x + 7)$?',
      options: [
        { text: '$2x + 14$', correct: true, why: 'Beide termen keer $2$.' },
        { text: '$2x + 7$', why: 'De $7$ moet ook keer $2$. Controle met $x = 1$: $2 \\times 8 = 16$, maar $2 + 7 = 9$.' },
        { text: '$x + 14$', why: 'Nu is de $x$ vergeten. Ook die gaat keer $2$.' },
        { text: '$2x + 9$', why: 'Je hebt $2$ opgeteld bij $7$ in plaats van vermenigvuldigd.' },
      ],
      explain: '$2(x + 7) = 2x + 14$. Twijfel je? Vul een getal in voor $x$ en vergelijk beide kanten.',
    },
    {
      kind: 'input',
      question: 'Werk de haakjes weg: $5(2x - 1)$.',
      mode: 'text',
      answer: ['10x - 5', '-5 + 10x'],
      placeholder: 'bijv. 2x - 3',
      explain: '$5 \\times 2x = 10x$ en $5 \\times (-1) = -5$: samen $10x - 5$.',
    },
    {
      kind: 'learn',
      title: 'Een min voor de haakjes',
      body: `Een min voor de haakjes slaat ook op alles erbinnen. En min keer min is plus:

$$-2(x - 4) = -2x + 8.$$

Controle met $x = 5$: links $-2 \\times 1 = -2$, rechts $-10 + 8 = -2$.`,
    },
    {
      kind: 'input',
      question: 'Werk de haakjes weg: $-3(x - 2)$.',
      mode: 'text',
      answer: ['-3x + 6', '6 - 3x'],
      placeholder: 'bijv. -2x + 1',
      explain: '$-3 \\times x = -3x$ en $-3 \\times -2 = +6$: samen $-3x + 6$.',
    },
    {
      kind: 'learn',
      title: 'Andersom: buiten haakjes halen',
      body: `Je kunt ook terug. In $6x + 9$ zit in beide termen een factor $3$:

$$6x + 9 = 3(2x + 3).$$

Dat heet **ontbinden**. Het is handig om later vergelijkingen op te lossen.`,
    },
    {
      kind: 'choice',
      question: 'Welke is gelijk aan $4x + 12$?',
      options: [
        { text: '$4(x + 3)$', correct: true, why: '$4 \\times x + 4 \\times 3 = 4x + 12$.' },
        { text: '$4(x + 12)$', why: 'Dat geeft $4x + 48$.' },
        { text: '$2(x + 6)$', why: 'Dat geeft $2x + 12$: de $x$ krijgt maar factor $2$.' },
        { text: '$4x(1 + 3)$', why: 'Dat is $4x \\times 4 = 16x$.' },
      ],
      explain: 'Zoek wat beide termen gemeen hebben ($4$), haal het naar voren en kijk wat er binnen overblijft.',
    },
    {
      kind: 'learn',
      title: 'Twee keer haakjes',
      body: `$(x + 2)(x + 3)$ is een rechthoek met zijden $x + 2$ en $x + 3$. Knip hem in vier stukken:

$$\\begin{aligned} (x + 2)(x + 3) &= x^2 + 3x + 2x + 6 \\\\ &= x^2 + 5x + 6. \\end{aligned}$$

Controle met $x = 10$: $12 \\times 13 = 156$ en $100 + 50 + 6 = 156$.`,
    },
    {
      kind: 'input',
      question: 'Werk uit: $(x + 1)(x + 4)$.',
      mode: 'text',
      answer: ['x^2 + 5x + 4'],
      placeholder: 'bijv. x^2 + 2x + 1',
      hint: 'Elke term uit de eerste haakjes keer elke term uit de tweede: $x \\cdot x$, $x \\cdot 4$, $1 \\cdot x$, $1 \\cdot 4$.',
      explain: '$x^2 + 4x + x + 4 = x^2 + 5x + 4$.',
    },
    {
      kind: 'learn',
      title: 'Pas op met het kwadraat',
      body: `Een veelgemaakte fout: $(x + 3)^2 = x^2 + 9$. Dat klopt niet. Het vierkant heeft vier stukken:

$$(x + 3)^2 = x^2 + 6x + 9.$$

Controle met $x = 1$: $4^2 = 16$, en $1 + 6 + 9 = 16$. De foute versie geeft $10$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $(x + 5)^2$?',
      options: [
        { text: '$x^2 + 10x + 25$', correct: true, why: 'Twee rechthoeken van $5x$ en een vierkantje van $25$.' },
        { text: '$x^2 + 25$', why: 'De twee middenstukken ($5x$ en $5x$) ontbreken. Met $x = 1$: $36$ tegen $26$.' },
        { text: '$x^2 + 5x + 25$', why: 'Er zijn twee middenstukken van $5x$, dus samen $10x$.' },
        { text: '$2x + 10$', why: 'Dat is $(x + 5) + (x + 5)$: optellen in plaats van vermenigvuldigen.' },
      ],
      explain: '$(x + 5)(x + 5) = x^2 + 5x + 5x + 25 = x^2 + 10x + 25$.',
    },
    {
      kind: 'input',
      question: 'Gebruik de truc om $23^2$ uit je hoofd te rekenen: $(20 + 3)^2 = 400 + 2 \\times 60 + 9$.',
      mode: 'number',
      answer: 529,
      explain: '$400 + 120 + 9 = 529$. Controle: $23 \\times 23 = 529$.',
    },
  ],
};

const assenstelsel: Lesson = {
  id: 'ag-assenstelsel',
  title: 'Het assenstelsel',
  summary: 'Elk punt als twee getallen, en een formule als een rij punten.',
  minutes: 9,
  steps: [
    {
      kind: 'learn',
      title: 'Twee getallen voor een plek',
      body: `Op een getallenlijn heb je één getal nodig om een plek aan te wijzen. Op een plat vlak heb je er twee: hoeveel **opzij** en hoeveel **omhoog**.

Teken twee getallenlijnen loodrecht op elkaar: de liggende $x$-as en de staande $y$-as. Ze snijden in de **oorsprong** $(0, 0)$.`,
    },
    {
      kind: 'learn',
      title: 'Eerst opzij, dan omhoog',
      body: `Het punt $(3, 2)$ vind je zo: vanaf de oorsprong $3$ naar rechts, dan $2$ omhoog. Het eerste getal is altijd de $x$, het tweede de $y$.

Sleep het punt rond en kijk hoe de getallen meeveranderen.`,
      widget: { type: 'coords', props: { p0: [3, 2], range: 5 } },
    },
    {
      kind: 'learn',
      title: 'Negatief is links of omlaag',
      body: `Een negatieve $x$ betekent naar **links**, een negatieve $y$ naar **beneden**. Sleep het punt naar $(-2, 3)$.`,
      widget: { type: 'coords', props: { p0: [1, 1], range: 5, target: [-2, 3] } },
    },
    {
      kind: 'choice',
      question: 'Waar ligt het punt $(-4, -1)$?',
      options: [
        { text: 'Linksonder', correct: true, why: '$x$ negatief: links. $y$ negatief: onder.' },
        { text: 'Rechtsonder', why: 'Rechts zou een positieve $x$ vragen.' },
        { text: 'Linksboven', why: 'Boven zou een positieve $y$ vragen.' },
        { text: 'Rechtsboven', why: 'Beide getallen zijn negatief, dus allebei de "negatieve" kant op.' },
      ],
      explain: 'Het eerste getal kiest links of rechts, het tweede boven of onder.',
    },
    {
      kind: 'choice',
      question: 'Op welke as ligt het punt $(5, 0)$?',
      options: [
        { text: 'Op de $x$-as', correct: true, why: 'Je gaat $5$ naar rechts en $0$ omhoog: je blijft op de liggende as.' },
        { text: 'Op de $y$-as', why: 'Op de $y$-as is juist de $x$ gelijk aan $0$, zoals bij $(0, 5)$.' },
        { text: 'Op geen van beide', why: 'Een van de twee getallen is $0$, dus het punt ligt op een as.' },
      ],
      explain: 'Is $y = 0$, dan lig je op de $x$-as. Is $x = 0$, dan lig je op de $y$-as.',
    },
    {
      kind: 'learn',
      title: 'Van formule naar punten',
      body: `Neem de formule $y = 2x$. Kies een paar waarden voor $x$ en reken $y$ uit:

| $x$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $y$ | $0$ | $2$ | $4$ | $6$ |

Elk paar is een punt: $(0, 0)$, $(1, 2)$, $(2, 4)$, $(3, 6)$. Teken je ze, dan liggen ze op één rechte lijn.`,
    },
    {
      kind: 'input',
      question: 'Bij de formule $y = 2x + 1$: welke $y$ hoort bij $x = 3$?',
      mode: 'number',
      answer: 7,
      explain: '$y = 2 \\times 3 + 1 = 7$. Het punt is $(3, 7)$.',
    },
    {
      kind: 'learn',
      title: 'De grafiek',
      body: `Reken je de formule uit voor álle $x$, dan krijg je een doorgetrokken lijn: de **grafiek**. Hier is die van $y = 2x + 1$.

Een grafiek is een plaatje van een formule. Wie de grafiek ziet, ziet in één oogopslag hoe $y$ verandert als $x$ verandert.`,
      widget: { type: 'plot', props: { fns: ['2*x + 1'], x: [-3, 4], y: [-4, 9], caption: 'De grafiek van y = 2x + 1.' } },
    },
    {
      kind: 'choice',
      question: 'Ligt het punt $(2, 5)$ op de lijn $y = 2x + 1$?',
      options: [
        { text: 'Ja', correct: true, why: 'Met $x = 2$ geeft de formule $y = 5$. Precies het punt.' },
        { text: 'Nee', why: 'Vul $x = 2$ in: $2 \\times 2 + 1 = 5$. Dat is de $y$ van het punt.' },
      ],
      explain: 'Een punt ligt op de grafiek als de formule bij zijn $x$ precies zijn $y$ oplevert.',
    },
    {
      kind: 'choice',
      question: 'Ligt het punt $(1, 4)$ op de lijn $y = 2x + 1$?',
      options: [
        { text: 'Nee', correct: true, why: 'Bij $x = 1$ geeft de formule $y = 3$, niet $4$.' },
        { text: 'Ja', why: 'Reken na: $2 \\times 1 + 1 = 3$. Het punt ligt er $1$ boven.' },
      ],
      explain: 'Invullen beslist: $2 \\times 1 + 1 = 3 \\neq 4$.',
    },
    {
      kind: 'input',
      question: 'Bij $y = 3x - 2$: welke $y$ hoort bij $x = 4$?',
      mode: 'number',
      answer: 10,
      explain: '$3 \\times 4 - 2 = 12 - 2 = 10$. Het punt $(4, 10)$ ligt op de grafiek.',
    },
    {
      kind: 'learn',
      title: 'Waar het vandaan komt',
      body: `René Descartes beschreef in $1637$ hoe je meetkunde kunt vertalen naar rekenen met twee getallen. Daarom heet dit een **cartesisch** assenstelsel. Van hem komt ook de gewoonte om onbekenden $x$, $y$ en $z$ te noemen.

Pierre de Fermat had rond dezelfde tijd hetzelfde idee.`,
    },
  ],
};

const lijnen: Lesson = {
  id: 'ag-lijnen',
  title: 'Rechte lijnen',
  summary: 'Wat de getallen in $y = ax + b$ betekenen, en hoe je met lijnen rekent.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Elke stap evenveel erbij',
      body: `Een taxi kost $3$ euro instap en $2$ euro per kilometer. Na $x$ kilometer betaal je $y = 2x + 3$ euro:

| km | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| euro | $3$ | $5$ | $7$ | $9$ |

Elke kilometer komt er **precies evenveel** bij. Daardoor is de grafiek een rechte lijn.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel kost een taxirit van $10$ kilometer, met $y = 2x + 3$?',
      mode: 'number',
      answer: 23,
      unit: 'euro',
      explain: '$2 \\times 10 + 3 = 23$ euro.',
    },
    {
      kind: 'learn',
      title: 'Twee knoppen: a en b',
      body: `Elke rechte lijn (behalve een staande) kun je schrijven als

$$y = ax + b.$$

Draai aan de schuifjes. Wat doet $a$? Wat doet $b$?`,
      widget: { type: 'plot', props: { fns: ['a*x + b'], params: [{ name: 'a', min: -3, max: 3, step: 0.5, value: 2, label: 'helling a' }, { name: 'b', min: -4, max: 4, step: 1, value: 1, label: 'startgetal b' }], x: [-5, 5], y: [-6, 6] } },
    },
    {
      kind: 'learn',
      title: 'Helling en startgetal',
      body: `- $b$ is het **startgetal**: de $y$ bij $x = 0$. Daar snijdt de lijn de $y$-as.
- $a$ is de **helling**: hoeveel de lijn stijgt als je één stap naar rechts gaat.

Bij de taxi is $b = 3$ (de instap) en $a = 2$ (per kilometer).`,
    },
    {
      kind: 'choice',
      question: 'Wat is de helling van $y = 3x - 2$?',
      options: [
        { text: '$3$', correct: true, why: 'Het getal voor de $x$ is de helling.' },
        { text: '$-2$', why: 'Dat is het startgetal: waar de lijn de $y$-as snijdt.' },
        { text: '$1$', why: 'Je hebt $3$ en $-2$ opgeteld. De helling is alleen het getal voor $x$.' },
      ],
      explain: 'In $y = ax + b$ staat de helling $a$ voor de $x$. Hier $a = 3$: per stap naar rechts $3$ omhoog.',
    },
    {
      kind: 'input',
      question: 'Op welke hoogte snijdt $y = 4x + 7$ de $y$-as?',
      mode: 'number',
      answer: 7,
      explain: 'Op de $y$-as is $x = 0$, dus $y = 4 \\times 0 + 7 = 7$.',
    },
    {
      kind: 'learn',
      title: 'Een dalende lijn',
      body: `Is de helling negatief, dan daalt de lijn. Een kaars van $6$ cm wordt elk uur $2$ cm korter:

$$y = -2x + 6.$$

Wanneer is hij op? Als $y = 0$: $-2x + 6 = 0$, dus $2x = 6$ en $x = 3$ uur.`,
      widget: { type: 'plot', props: { fns: ['-2*x + 6'], x: [-0.5, 4], y: [-1, 7], caption: 'Lengte van de kaars (cm) tegen de tijd (uur).' } },
    },
    {
      kind: 'input',
      question: 'Een kaars van $20$ cm wordt elk uur $4$ cm korter. Na hoeveel uur is hij op?',
      mode: 'number',
      answer: 5,
      unit: 'uur',
      explain: '$-4x + 20 = 0 \\Rightarrow 4x = 20 \\Rightarrow x = 5$ uur.',
    },
    {
      kind: 'learn',
      title: 'Helling uit twee punten',
      body: `Een lijn gaat door $(1, 3)$ en $(4, 9)$. Van het ene naar het andere punt ga je $3$ opzij en $6$ omhoog. Per stap opzij is dat

$$a = \\frac{6}{3} = 2.$$

Helling $=$ **omhoog gedeeld door opzij**.`,
    },
    {
      kind: 'input',
      question: 'Wat is de helling van de lijn door $(0, 1)$ en $(2, 7)$?',
      mode: 'number',
      answer: 3,
      explain: 'Opzij $2$, omhoog $6$. Helling $= 6 : 2 = 3$.',
    },
    {
      kind: 'learn',
      title: 'Twee abonnementen',
      body: `Een fietsverhuur heeft twee tarieven:

- **A**: $5$ euro vast plus $2$ euro per uur;
- **B**: $11$ euro vast plus $1$ euro per uur.

Waar de lijnen elkaar kruisen, zijn ze even duur. Links daarvan is A goedkoper, rechts B.`,
      widget: { type: 'plot', props: { fns: ['5 + 2*x', '11 + x'], x: [-0.8, 10], y: [-3, 26], legend: ['A: 5 + 2u', 'B: 11 + u'] } },
    },
    {
      kind: 'input',
      question: 'Na hoeveel uur zijn A ($5 + 2u$) en B ($11 + u$) even duur?',
      mode: 'number',
      answer: 6,
      unit: 'uur',
      hint: 'Stel ze gelijk: $5 + 2u = 11 + u$.',
      explain: '$5 + 2u = 11 + u \\Rightarrow u = 6$. Beide kosten dan $17$ euro.',
    },
    {
      kind: 'choice',
      question: 'Je huurt de fiets $8$ uur. Welk tarief is goedkoper?',
      options: [
        { text: 'B', correct: true, why: 'A kost $5 + 16 = 21$ euro, B kost $11 + 8 = 19$ euro.' },
        { text: 'A', why: 'Reken na: A is $5 + 2 \\times 8 = 21$, B is $11 + 8 = 19$.' },
        { text: 'Even duur', why: 'Dat is alleen bij precies $6$ uur.' },
      ],
      explain: 'Na het kruispunt bij $6$ uur ligt de lijn van B onder die van A: B wordt steeds voordeliger.',
    },
  ],
};

const kwadraten: Lesson = {
  id: 'ag-kwadraten',
  title: 'Kwadraten en parabolen',
  summary: 'De grafiek van $x^2$, waarom $x^2 = 9$ twee oplossingen heeft, en de nulregel.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Geen rechte lijn meer',
      body: `Neem $y = x^2$:

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $y$ | $9$ | $4$ | $1$ | $0$ | $1$ | $4$ | $9$ |

Er komt niet elke stap evenveel bij, dus de grafiek buigt. Deze vorm heet een **parabool**.`,
      widget: { type: 'plot', props: { fns: ['x^2'], x: [-4, 4], y: [-1, 10] } },
    },
    {
      kind: 'choice',
      question: 'Waarom komt de grafiek van $y = x^2$ nooit onder de $x$-as?',
      options: [
        { text: 'Een getal keer zichzelf is nooit negatief.', correct: true, why: 'Plus keer plus is plus, en min keer min is ook plus.' },
        { text: 'Omdat $x$ nooit negatief mag zijn.', why: '$x$ mag best negatief zijn, zoals $-3$. Alleen $x^2$ is dan weer positief: $9$.' },
        { text: 'Dat is toeval bij deze tabel.', why: 'Het geldt voor elk getal: min keer min is plus.' },
      ],
      explain: '$(-3)^2 = (-3) \\times (-3) = 9$. Een kwadraat is $0$ of positief.',
    },
    {
      kind: 'learn',
      title: 'Twee antwoorden',
      body: `Los op: $x^2 = 9$. Je denkt meteen aan $3$. Maar ook $(-3)^2 = 9$.

Dus $x = 3$ **of** $x = -3$. In de grafiek: de horizontale lijn op hoogte $9$ raakt de parabool op twee plekken.`,
    },
    {
      kind: 'choice',
      question: 'Welke getallen zijn oplossingen van $x^2 = 16$? Kies alle juiste.',
      multi: true,
      options: [
        { text: '$4$', correct: true, why: '$4 \\times 4 = 16$.' },
        { text: '$-4$', correct: true, why: '$(-4) \\times (-4) = 16$.' },
        { text: '$8$', why: '$8 \\times 8 = 64$. Je hebt door $2$ gedeeld in plaats van de wortel genomen.' },
        { text: '$-8$', why: '$(-8)^2 = 64$, niet $16$.' },
      ],
      explain: '$x^2 = 16$ geeft $x = 4$ of $x = -4$.',
    },
    {
      kind: 'choice',
      question: 'Hoeveel oplossingen heeft $x^2 = -4$?',
      options: [
        { text: 'Geen', correct: true, why: 'Een kwadraat is nooit negatief, dus geen enkel getal geeft $-4$.' },
        { text: 'Twee: $2$ en $-2$', why: 'Beide geven $+4$, niet $-4$.' },
        { text: 'Eén: $-2$', why: '$(-2)^2 = +4$. Min keer min is plus.' },
      ],
      explain: 'Met gewone getallen kan het niet. In de cursus Complexe getallen maken wiskundigen er toch een oplossing voor: $i$.',
    },
    {
      kind: 'learn',
      title: 'De parabool verschuiven',
      body: `Tel je er een getal bij op, $y = x^2 + c$, dan schuift de hele parabool omhoog of omlaag. Probeer het: bij welke $c$ raakt hij de $x$-as niet meer?`,
      widget: { type: 'plot', props: { fns: ['x^2 + c'], params: [{ name: 'c', min: -4, max: 4, step: 1, value: -4, label: 'verschuiving c' }], x: [-4, 4], y: [-5, 8] } },
    },
    {
      kind: 'learn',
      title: 'De nulregel',
      body: `Als twee getallen keer elkaar $0$ geven, dan **moet** een van de twee $0$ zijn. Want als geen van beide $0$ is, is hun product ook niet $0$.

Dus uit $(x - 2)(x + 5) = 0$ volgt:

$$x - 2 = 0 \\ \\text{of} \\ x + 5 = 0,$$

oftewel $x = 2$ of $x = -5$.`,
    },
    {
      kind: 'input',
      question: 'Los op: $(x - 3)(x - 7) = 0$. Geef de grootste oplossing.',
      mode: 'number',
      answer: 7,
      explain: '$x - 3 = 0$ of $x - 7 = 0$, dus $x = 3$ of $x = 7$. De grootste is $7$.',
    },
    {
      kind: 'input',
      question: 'Los op: $(x + 4)(x - 1) = 0$. Geef de kleinste oplossing.',
      mode: 'number',
      answer: -4,
      explain: '$x + 4 = 0$ geeft $x = -4$; $x - 1 = 0$ geeft $x = 1$. De kleinste is $-4$.',
    },
    {
      kind: 'learn',
      title: 'Haakjes terugzoeken',
      body: `In de les over haakjes zag je $(x + 2)(x + 3) = x^2 + 5x + 6$. Lees het nu andersom: om

$$x^2 + 5x + 6 = 0$$

op te lossen, zoek je twee getallen die **opgeteld** $5$ en **vermenigvuldigd** $6$ geven: $2$ en $3$. Dan $(x + 2)(x + 3) = 0$, dus $x = -2$ of $x = -3$. In de grafiek: daar snijdt hij de $x$-as.`,
      widget: { type: 'plot', props: { fns: ['x^2 + 5*x + 6'], x: [-5.5, 0.5], y: [-1, 4] } },
    },
    {
      kind: 'choice',
      question: 'Welke ontbinding hoort bij $x^2 + 7x + 12$?',
      options: [
        { text: '$(x + 3)(x + 4)$', correct: true, why: '$3 + 4 = 7$ en $3 \\times 4 = 12$.' },
        { text: '$(x + 2)(x + 6)$', why: '$2 \\times 6 = 12$, maar $2 + 6 = 8$, niet $7$.' },
        { text: '$(x + 1)(x + 12)$', why: 'Product klopt, maar de som is $13$.' },
        { text: '$(x + 7)(x + 12)$', why: 'Dat geeft $x^2 + 19x + 84$.' },
      ],
      explain: 'Zoek twee getallen met som $7$ en product $12$: dat zijn $3$ en $4$.',
    },
    {
      kind: 'input',
      question: 'Los op: $x^2 + 7x + 12 = 0$. Geef de kleinste oplossing.',
      mode: 'number',
      answer: -4,
      explain: '$(x + 3)(x + 4) = 0$, dus $x = -3$ of $x = -4$. De kleinste is $-4$.',
    },
    {
      kind: 'learn',
      title: 'Een bal omhoog',
      body: `Gooi je een bal recht omhoog met $20$ meter per seconde, dan is hij na $t$ seconden ongeveer

$$h = 20t - 5t^2$$

meter hoog. (De $5$ komt van de zwaartekracht, afgerond.) Wanneer is hij terug? Als $h = 0$: $5t(4 - t) = 0$, dus $t = 0$ (de worp) of $t = 4$ seconden.`,
      widget: { type: 'plot', props: { fns: ['20*x - 5*x^2'], x: [-0.3, 4.5], y: [-2, 24], caption: 'Hoogte (m) tegen tijd (s).' } },
    },
    {
      kind: 'input',
      question: 'De top ligt precies halverwege, bij $t = 2$. Hoe hoog is de bal dan, met $h = 20t - 5t^2$?',
      mode: 'number',
      answer: 20,
      unit: 'meter',
      explain: '$20 \\times 2 - 5 \\times 2^2 = 40 - 20 = 20$ meter.',
    },
  ],
};

export const algebra: Course = {
  id: 'algebra',
  track: 'wiskunde',
  title: 'Algebra vanaf nul',
  tagline: 'Rekenen met letters: vergelijkingen, haakjes, lijnen en parabolen.',
  description: 'De brug tussen rekenen en de rest van de wiskunde. Je leert wat een letter in een formule doet, lost vergelijkingen op met een weegschaal, werkt haakjes weg met rechthoeken en tekent formules als lijnen en parabolen. Alles wat je nodig hebt, staat in Rekenen vanaf nul.',
  level: 'basis',
  art: 'algebra',
  prereq: ['rekenen'],
  lessons: [letters, vergelijkingen, haakjes, assenstelsel, lijnen, kwadraten],
};
