import type { Course, Lesson } from '../../types';

// Wiskunde van muziek: trillingen, verhoudingen, stemmingen, boventonen en ritme.
// De figuren kunnen klinken; zet je geluid aan.

const trilling: Lesson = {
  id: 'mu-trilling',
  title: 'Geluid is trilling',
  summary: 'Frequentie, toonhoogte en waarom een korte snaar hoger klinkt.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Lucht die beweegt',
      body: `Tokkel je aan een snaar, dan beweegt die snel heen en weer. Bij elke beweging duwt hij tegen de lucht. Die duwtjes reizen door de lucht naar je oor: dat is **geluid**.

Een toon is een trilling die zich heel regelmatig herhaalt.`,
    },
    {
      kind: 'learn',
      title: 'Frequentie',
      body: `Het aantal trillingen per seconde heet de **frequentie**. De eenheid is **hertz** (Hz): $1$ Hz is één trilling per seconde.

Een stemvork voor de toon A trilt $440$ keer per seconde: $440$ Hz. Daarop stemmen orkesten hun instrumenten.`,
    },
    {
      kind: 'learn',
      title: 'Hoog en laag',
      body: `Schuif de frequentie en luister. Zet je geluid wel aan, niet te hard.

Meer trillingen per seconde klinken als een **hogere** toon. Je ziet dan meer golven in hetzelfde stukje tijd.`,
      widget: { type: 'toon', props: { f0: 440 } },
    },
    {
      kind: 'choice',
      question: 'Wat hoor je als de frequentie hoger wordt?',
      options: [
        { text: 'Een hogere toon', correct: true, why: 'Toonhoogte hangt af van het aantal trillingen per seconde.' },
        { text: 'Een hardere toon', why: 'Hoe hard je iets hoort, hangt af van hoe groot de trilling is, niet hoe vaak hij komt.' },
        { text: 'Een langere toon', why: 'Hoe lang een toon duurt, staat los van de frequentie.' },
      ],
      explain: 'Frequentie bepaalt de toonhoogte. De grootte van de trilling, de **amplitude**, bepaalt hoe hard het klinkt.',
    },
    {
      kind: 'input',
      question: 'Een toon van $100$ Hz klinkt $3$ seconden. Hoeveel trillingen zijn dat?',
      mode: 'number',
      answer: 300,
      explain: '$100$ per seconde, drie seconden lang: $300$ trillingen.',
    },
    {
      kind: 'input',
      question: 'Hoeveel milliseconden duurt één trilling van $440$ Hz? Rond af op twee decimalen.',
      mode: 'number',
      answer: '1000/440',
      tolerance: 0.003,
      unit: 'ms',
      hint: 'Een seconde is $1000$ milliseconden. Verdeel die over $440$ trillingen.',
      explain: '$1000 : 440 \\approx 2{,}27$ milliseconden per trilling.',
    },
    {
      kind: 'learn',
      title: 'Wat je kunt horen',
      body: `Mensen horen ongeveer van $20$ Hz tot $20\\,000$ Hz. Hoe ouder je wordt, hoe minder je van de hoogste tonen hoort.

Een piano loopt van $27{,}5$ Hz (de laagste A) tot ongeveer $4186$ Hz (de hoogste C).`,
    },
    {
      kind: 'learn',
      title: 'Een kortere snaar',
      body: `Op een gitaar druk je een snaar op de hals, en dan klinkt hij hoger. Je maakt het trillende deel korter.

Probeer het: de hele snaar klinkt op $220$ Hz. Maak hem half zo lang.`,
      widget: { type: 'snaar', props: {} },
    },
    {
      kind: 'input',
      question: 'Een snaar klinkt op $220$ Hz. Je maakt het trillende deel half zo lang. Welke frequentie hoor je?',
      mode: 'number',
      answer: 440,
      unit: 'Hz',
      explain: 'Half zo lang trilt twee keer zo snel: $440$ Hz.',
    },
    {
      kind: 'input',
      question: 'Dezelfde snaar van $220$ Hz, nu $\\tfrac23$ zo lang. Welke frequentie?',
      mode: 'number',
      answer: 330,
      unit: 'Hz',
      hint: 'De frequentie gaat keer het omgekeerde van de lengte: keer $\\tfrac32$.',
      explain: '$220 \\times \\tfrac32 = 330$. Lengte en frequentie zijn omgekeerd evenredig.',
    },
    {
      kind: 'learn',
      title: 'Golflengte',
      body: `Geluid gaat door de lucht met ongeveer $343$ meter per seconde. In één trilling legt het dus een stukje af: de **golflengte**.

$$\\text{golflengte} = \\frac{\\text{snelheid}}{\\text{frequentie}}$$

Bij $440$ Hz is dat $343 : 440 \\approx 0{,}78$ meter.`,
    },
    {
      kind: 'input',
      question: 'Wat is de golflengte van een toon van $343$ Hz, in meters?',
      mode: 'number',
      answer: 1,
      unit: 'm',
      explain: '$343 : 343 = 1$ meter.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een toon is een regelmatige trilling.
- **Frequentie** (Hz): trillingen per seconde. Hoger is een hogere toon.
- **Amplitude**: hoe groot de trilling is. Groter is harder.
- Half zo lange snaar: twee keer zo hoge frequentie.`,
    },
  ],
};

const verhouding: Lesson = {
  id: 'mu-verhouding',
  title: 'Verhoudingen en samenklank',
  summary: 'Octaaf 2 : 1, kwint 3 : 2: eenvoudige breuken klinken samen mooi.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Twee tonen tegelijk',
      body: `Sommige tonen klinken samen rustig en mooi: ze **smelten samen**. Andere schuren of klinken onrustig.

Volgens de overlevering ontdekte Pythagoras, ruim 2500 jaar geleden, waar dat aan ligt. Hij speelde met een snaar en een verschuifbaar kammetje.`,
    },
    {
      kind: 'learn',
      title: 'Het octaaf',
      body: `Maak een snaar half zo lang en hij klinkt twee keer zo hoog. Die twee tonen klinken bijna als dezelfde toon, alleen hoger. Daarom krijgen ze dezelfde naam: een **octaaf** hoger.

Het octaaf is de verhouding $2 : 1$. Kijk hoe de twee golven samen een patroon maken dat na één trilling van de lage toon opnieuw begint.`,
      widget: { type: 'interval', props: { ratio0: '2:1' } },
    },
    {
      kind: 'learn',
      title: 'Kwint, kwart en terts',
      body: `Andere eenvoudige verhoudingen klinken ook mooi samen:

| interval | verhouding | snaarlengte |
|---|---|---|
| octaaf | $2 : 1$ | $\\tfrac12$ |
| kwint | $3 : 2$ | $\\tfrac23$ |
| kwart | $4 : 3$ | $\\tfrac34$ |
| grote terts | $5 : 4$ | $\\tfrac45$ |

Probeer ze allemaal, en ook de tritonus $45 : 32$. Let op hoe snel het zwarte patroon zich herhaalt.`,
      widget: { type: 'interval', props: { ratio0: '3:2' } },
    },
    {
      kind: 'choice',
      question: 'Wat valt op bij de eenvoudige verhoudingen?',
      options: [
        { text: 'Het samengestelde patroon herhaalt zich snel', correct: true, why: 'Bij $3 : 2$ al na twee trillingen van de lage toon, bij $45 : 32$ pas na tweeëndertig.' },
        { text: 'De hoge toon is altijd twee keer zo hoog', why: 'Dat geldt alleen voor het octaaf.' },
        { text: 'De golven zijn even groot', why: 'Dat zijn ze bij alle intervallen in de figuur.' },
      ],
      explain: 'Een patroon dat zich snel herhaalt, hoort je oor als rustig. Een patroon dat zich nauwelijks herhaalt, klinkt onrustiger.',
    },
    {
      kind: 'input',
      question: 'De A klinkt op $440$ Hz. Welke frequentie heeft de kwint erboven?',
      mode: 'number',
      answer: 660,
      unit: 'Hz',
      explain: '$440 \\times \\tfrac32 = 660$ Hz. Dat is een E.',
    },
    {
      kind: 'input',
      question: 'En de kwart boven $440$ Hz? Rond af op een heel getal.',
      mode: 'number',
      answer: '440*4/3',
      tolerance: 0.002,
      unit: 'Hz',
      explain: '$440 \\times \\tfrac43 \\approx 587$ Hz. Dat is een D.',
    },
    {
      kind: 'input',
      question: 'Een toon klinkt op $264$ Hz. Welke frequentie heeft de grote terts erboven?',
      mode: 'number',
      answer: 330,
      unit: 'Hz',
      explain: '$264 \\times \\tfrac54 = 330$ Hz.',
    },
    {
      kind: 'learn',
      title: 'Intervallen stapelen',
      body: `Ga je eerst een kwint omhoog en dan nog een kwart, dan vermenigvuldig je de verhoudingen:

$$\\tfrac32 \\times \\tfrac43 = 2.$$

Een kwint plus een kwart is precies een octaaf. Bij intervallen tel je niet op, je **vermenigvuldigt**.`,
    },
    {
      kind: 'input',
      question: 'Je gaat twee kwinten omhoog. Met welk getal vermenigvuldig je de frequentie? Een breuk mag.',
      mode: 'number',
      answer: '9/4',
      explain: '$\\tfrac32 \\times \\tfrac32 = \\tfrac94 = 2{,}25$. Dat is iets meer dan een octaaf.',
    },
    {
      kind: 'choice',
      question: 'Een kwint **omlaag**: met welk getal vermenigvuldig je?',
      options: [
        { text: '$\\tfrac23$', correct: true, why: 'Omlaag is delen door $\\tfrac32$, en dat is keer $\\tfrac23$.' },
        { text: '$-\\tfrac32$', why: 'Een frequentie wordt nooit negatief.' },
        { text: '$\\tfrac12$', why: 'Dat is een octaaf omlaag.' },
      ],
      explain: 'Omhoog: keer de verhouding. Omlaag: delen door de verhouding.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een interval is een **verhouding** van frequenties.
- Octaaf $2 : 1$, kwint $3 : 2$, kwart $4 : 3$, grote terts $5 : 4$.
- Eenvoudige verhoudingen klinken samen rustig: het patroon herhaalt zich snel.
- Intervallen stapelen is vermenigvuldigen.`,
    },
  ],
};

const komma: Lesson = {
  id: 'mu-komma',
  title: 'Het komma van Pythagoras',
  summary: 'Twaalf kwinten zijn bijna, maar net niet, zeven octaven.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Alles uit kwinten',
      body: `Kun je alle tonen maken met alleen zuivere kwinten? Begin bij C. Een kwint hoger is G, dan D, dan A, dan E, enzovoort. Elke keer dat je boven het octaaf uitkomt, ga je een octaaf terug.

Zo maakte men eeuwenlang toonladders. Dat heet de **stemming van Pythagoras**.`,
    },
    {
      kind: 'learn',
      title: 'De cirkel rond',
      body: `Schuif het aantal kwinten op. Na twaalf kwinten heb je alle twaalf tonen gehad en kom je weer bij C uit. Of bijna...

Druk bij twaalf kwinten op "Samen met C". Hoor je het zweven? De twee tonen zijn net niet gelijk.`,
      widget: { type: 'kwinten', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoeveel is $\\left(\\tfrac32\\right)^{12}$? Rond af op twee decimalen. (Typ gerust `1.5^12`.)',
      mode: 'number',
      answer: '1.5^12',
      tolerance: 0.0005,
      explain: '$\\left(\\tfrac32\\right)^{12} \\approx 129{,}75$.',
    },
    {
      kind: 'input',
      question: 'Zeven octaven omhoog is keer $2^7$. Hoeveel is dat?',
      mode: 'number',
      answer: 128,
      explain: '$2^7 = 128$.',
    },
    {
      kind: 'choice',
      question: 'Wat betekent het dat $129{,}75$ net meer is dan $128$?',
      options: [
        { text: 'Twaalf zuivere kwinten komen net boven zeven octaven uit', correct: true, why: 'De cirkel sluit niet precies: je komt een klein beetje te hoog uit.' },
        { text: 'Een van de twee berekeningen is fout', why: 'Allebei kloppen. Het verschil is echt.' },
        { text: 'Het verschil is te klein om te horen', why: 'Het is een kwart van een halve toon. Dat hoor je goed, vooral als de tonen samen klinken.' },
      ],
      explain: 'Dat kleine verschil heet het **komma van Pythagoras**.',
    },
    {
      kind: 'input',
      question: 'Hoeveel procent te hoog kom je uit? Rond af op twee decimalen. (Typ gerust `100*(1.5^12/128-1)`.)',
      mode: 'number',
      answer: '100*(1.5^12/128-1)',
      tolerance: 0.004,
      unit: '%',
      explain: '$129{,}75 : 128 \\approx 1{,}0136$: ongeveer $1{,}36\\%$ te hoog.',
    },
    {
      kind: 'learn',
      title: 'Cent',
      body: `Musici meten kleine verschillen in **cent**. Een octaaf is $1200$ cent, een halve toon op de piano $100$ cent.

Het komma van Pythagoras is ongeveer $23{,}5$ cent: bijna een kwart van een halve toon. Twee tonen die zoveel verschillen, hoor je samen duidelijk zweven.`,
    },
    {
      kind: 'learn',
      title: 'Waarom het nooit klopt',
      body: `Kan een stapel kwinten wel ooit precies op een stapel octaven uitkomen? Dan zou $\\left(\\tfrac32\\right)^k$ gelijk moeten zijn aan $2^m$. Vermenigvuldig beide kanten met $2^k$:

$$3^k = 2^{m+k}.$$

Links staat een oneven getal: drie keer drie keer drie… is altijd oneven. Rechts staat een even getal.`,
    },
    {
      kind: 'choice',
      question: 'Wat volgt daaruit?',
      options: [
        { text: 'Geen enkel aantal zuivere kwinten komt precies op een aantal octaven uit', correct: true, why: 'Een oneven getal is nooit gelijk aan een even getal.' },
        { text: 'Met meer dan twaalf kwinten lukt het wel', why: 'Het bewijs geldt voor elk aantal kwinten $k$.' },
        { text: 'Het lukt alleen niet bij twaalf kwinten', why: 'Het lukt bij geen enkel aantal: $3^k$ is altijd oneven.' },
      ],
      explain: 'Een kort bewijs met een groot gevolg: een stemming met alleen zuivere kwinten kan nooit rond.',
    },
    {
      kind: 'learn',
      title: 'De wolf',
      body: `Wie toch met zuivere kwinten stemt, moet het verschil ergens kwijt. Eén kwint wordt dan een stuk te klein en klinkt huilerig. Musici noemden dat de **wolf**.

Muziek in sommige toonsoorten klinkt dan mooi, in andere vals. Eeuwenlang zochten musici naar een betere oplossing.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel kwinten moet je stapelen om alle twaalf tonen één keer te hebben gehad en (bijna) terug te zijn bij je begintoon?',
      mode: 'number',
      answer: 12,
      explain: 'Twaalf kwinten: daarom heet het ook de **kwintencirkel**.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Twaalf zuivere kwinten: $\\left(\\tfrac32\\right)^{12} \\approx 129{,}75$.
- Zeven octaven: $2^7 = 128$.
- Het verschil, ongeveer $23{,}5$ cent, is het **komma van Pythagoras**.
- Omdat $3^k$ altijd oneven is, gaat het nooit precies op.`,
    },
  ],
};

const stemming: Lesson = {
  id: 'mu-stemming',
  title: 'Gelijkzwevende stemming',
  summary: 'Elke halve toon keer $2^{1/12}$: logaritmen op het toetsenbord.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Het octaaf eerlijk verdelen',
      body: `De oplossing die bijna alle piano’s nu gebruiken: verdeel het octaaf in twaalf **gelijke** stappen. Niet gelijk in hertz, maar gelijk in verhouding: elke halve toon is keer hetzelfde getal $r$.

Twaalf halve tonen samen moeten een octaaf zijn:

$$r^{12} = 2, \\quad\\text{dus}\\quad r = \\sqrt[12]{2} = 2^{1/12}.$$`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $2^{1/12}$, op vier decimalen? (Typ gerust `2^(1/12)`.)',
      mode: 'number',
      answer: '2^(1/12)',
      tolerance: 0.00005,
      explain: '$2^{1/12} \\approx 1{,}0595$. Elke halve toon is ongeveer $6\\%$ hoger dan de vorige.',
    },
    {
      kind: 'learn',
      title: 'Op de toetsen',
      body: `Tik op de toetsen. Elke stap naar rechts, wit of zwart, is keer $2^{1/12}$.

Speel ook het akkoord C–E–G, eerst gelijkzwevend en dan rein gestemd. Hoor je dat het reine akkoord rustiger klinkt?`,
      widget: { type: 'toetsen', props: {} },
    },
    {
      kind: 'input',
      question: 'De A klinkt op $440$ Hz. Hoe hoog klinkt de Ais, een halve toon hoger? Rond af op een heel getal.',
      mode: 'number',
      answer: '440*2^(1/12)',
      tolerance: 0.002,
      unit: 'Hz',
      explain: '$440 \\times 1{,}0595 \\approx 466$ Hz.',
    },
    {
      kind: 'input',
      question: 'De C erboven ligt drie halve tonen boven de A van $440$ Hz. Welke frequentie? Rond af op een heel getal.',
      mode: 'number',
      answer: '440*2^(3/12)',
      tolerance: 0.002,
      unit: 'Hz',
      explain: '$440 \\times 2^{3/12} \\approx 523$ Hz.',
    },
    {
      kind: 'learn',
      title: 'Bijna zuiver',
      body: `Een kwint is zeven halve tonen: $2^{7/12} \\approx 1{,}4983$. Zuiver is $1{,}5$. Het scheelt maar $2$ cent: dat hoort bijna niemand.

Een grote terts is vier halve tonen: $2^{4/12} \\approx 1{,}2599$. Zuiver is $1{,}25$. Dat scheelt bijna $14$ cent. In een akkoord hoor je dat als een licht zweven.`,
    },
    {
      kind: 'choice',
      question: 'Welk interval wijkt in de gelijkzwevende stemming het meest af van zuiver?',
      options: [
        { text: 'De grote terts', correct: true, why: 'Bijna $14$ cent te hoog.' },
        { text: 'De kwint', why: 'Die wijkt maar $2$ cent af.' },
        { text: 'Het octaaf', why: 'Het octaaf is precies zuiver: $2^{12/12} = 2$.' },
      ],
      explain: 'Gelijkzwevend is een compromis: alle intervallen een beetje vals, maar geen enkel echt vals.',
    },
    {
      kind: 'learn',
      title: 'Een logaritmische schaal',
      body: `Elke toets is keer hetzelfde getal. Het toetsenbord is dus een **logaritmische** schaal: gelijke stappen op de toetsen zijn gelijke verhoudingen, geen gelijke aantallen hertz.

Daarom rekenen musici in cent: verhoudingen vermenigvuldigen is cent optellen.

$$\\text{cent} = 1200 \\cdot \\log_2(\\text{verhouding})$$`,
    },
    {
      kind: 'input',
      question: 'De laagste A van een piano klinkt op $27{,}5$ Hz, de A zeven octaven hoger op $3520$ Hz. Hoeveel keer zo hoog is dat?',
      mode: 'number',
      answer: 128,
      explain: '$3520 : 27{,}5 = 128 = 2^7$. Zeven octaven: zeven keer verdubbelen.',
    },
    {
      kind: 'learn',
      title: 'Wie het uitrekende',
      body: `Rond 1600 rekenden twee mensen, onafhankelijk van elkaar, de twaalfdemachtswortel van $2$ nauwkeurig uit: de Chinese prins **Zhu Zaiyu** en de Nederlandse wiskundige **Simon Stevin**.

Het duurde daarna nog eeuwen voordat bijna alle toetsinstrumenten gelijkzwevend werden gestemd.`,
    },
    {
      kind: 'choice',
      question: 'Wat is het grote voordeel van de gelijkzwevende stemming?',
      options: [
        { text: 'Elke toonsoort klinkt even goed, dus je kunt vrij van toonsoort wisselen', correct: true, why: 'Alle halve tonen zijn gelijk, dus elk stuk klinkt in elke toonsoort hetzelfde.' },
        { text: 'Alle intervallen zijn precies zuiver', why: 'Alleen het octaaf is zuiver; de rest wijkt een beetje af.' },
        { text: 'De piano heeft minder toetsen nodig', why: 'Het aantal toetsen per octaaf is gewoon twaalf.' },
      ],
      explain: 'Een beetje vals overal, in ruil voor vrijheid overal.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Gelijkzwevend: elke halve toon keer $2^{1/12} \\approx 1{,}0595$.
- Het octaaf is zuiver, de kwint bijna, de terts een beetje te hoog.
- Het toetsenbord is een logaritmische schaal; cent maakt van vermenigvuldigen optellen.`,
    },
  ],
};

const boventonen: Lesson = {
  id: 'mu-boventonen',
  title: 'Boventonen en klankkleur',
  summary: 'Waarom een fluit en een viool anders klinken: Fourier in je oor.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een snaar trilt op veel manieren tegelijk',
      body: `Een snaar trilt als geheel, maar ook in twee helften, in drie stukken, in vier… Elk van die trillingen geeft een eigen toon:

$$f, \\; 2f, \\; 3f, \\; 4f, \\; \\ldots$$

De laagste, $f$, heet de **grondtoon**. De andere heten **boventonen**. Samen heten ze de **harmonische reeks**.`,
    },
    {
      kind: 'input',
      question: 'Een snaar heeft een grondtoon van $110$ Hz. Welke frequentie heeft de derde toon in de reeks ($3f$)?',
      mode: 'number',
      answer: 330,
      unit: 'Hz',
      explain: '$3 \\times 110 = 330$ Hz.',
    },
    {
      kind: 'choice',
      question: 'Welk interval ligt tussen $2f$ en $3f$?',
      options: [
        { text: 'Een kwint', correct: true, why: 'De verhouding is $3 : 2$.' },
        { text: 'Een octaaf', why: 'Een octaaf is $2 : 1$, zoals tussen $f$ en $2f$.' },
        { text: 'Een kwart', why: 'Een kwart is $4 : 3$, zoals tussen $3f$ en $4f$.' },
      ],
      explain: 'De harmonische reeks bevat de mooie intervallen vanzelf: octaaf, kwint, kwart, grote terts ($5 : 4$)…',
    },
    {
      kind: 'learn',
      title: 'Waarom de kwint mooi klinkt',
      body: `Twee tonen met een eenvoudige verhouding hebben veel boventonen gemeen. Bij $100$ Hz en $150$ Hz valt de $3f$ van de lage toon precies samen met de $2f$ van de hoge.

Vallen de boventonen samen, dan zweven ze niet tegen elkaar in. Dat klinkt rustig. De Duitse natuurkundige Hermann von Helmholtz werkte dat idee in de negentiende eeuw uit.`,
    },
    {
      kind: 'input',
      question: 'Wat is de laagste frequentie die in de reeks van $100$ Hz én in de reeks van $150$ Hz zit?',
      mode: 'number',
      answer: 300,
      unit: 'Hz',
      explain: 'De reeks van $100$: $100, 200, 300, \\ldots$ De reeks van $150$: $150, 300, \\ldots$ Ze ontmoeten elkaar bij $300$ Hz.',
    },
    {
      kind: 'learn',
      title: 'Klankkleur',
      body: `Een fluit en een viool kunnen dezelfde toon spelen en toch heel anders klinken. Het verschil zit in de **boventonen**: hoe sterk elke boventoon meeklinkt. Dat heet de **klankkleur**.

Bouw hieronder een klank op. Begin met één toon en voeg er steeds een boventoon bij. Luister naar het verschil.`,
      widget: { type: 'klankkleur', props: { shape0: 'zaagtand', n0: 1 } },
    },
    {
      kind: 'choice',
      question: 'Wat verandert er als je meer boventonen toevoegt?',
      options: [
        { text: 'De klankkleur: de toon wordt scherper, de toonhoogte blijft gelijk', correct: true, why: 'De grondtoon bepaalt de toonhoogte. De boventonen kleuren de klank.' },
        { text: 'De toon wordt hoger', why: 'Je hoort nog steeds dezelfde toonhoogte, de grondtoon.' },
        { text: 'Er gebeurt niets', why: 'Kijk naar de golfvorm en luister: de klank verandert duidelijk.' },
      ],
      explain: 'Met genoeg boventonen wordt een zachte sinus een scherpe zaagtand.',
    },
    {
      kind: 'learn',
      title: 'Blokgolf',
      body: `Kies nu "blokgolf". Daarin zitten alleen de **oneven** boventonen: $f, 3f, 5f, \\ldots$ Hoe meer je er neemt, hoe hoekiger de golf.

Een klarinet heeft in het lage register vooral oneven boventonen, daarom klinkt hij wat hol. Een strijkstok maakt van een snaar eerder een zaagtand, met alle boventonen. Een fluit klinkt het zuiverst: weinig boventonen.`,
      widget: { type: 'klankkleur', props: { shape0: 'blokgolf', n0: 9 } },
    },
    {
      kind: 'choice',
      question: 'Welke boventonen zitten in een blokgolf?',
      options: [
        { text: 'Alleen de oneven: $f, 3f, 5f, \\ldots$', correct: true, why: 'De even boventonen ontbreken: daardoor ontstaat de hoekige vorm.' },
        { text: 'Alle boventonen', why: 'Dat is de zaagtand.' },
        { text: 'Alleen de even: $2f, 4f, \\ldots$', why: 'Zonder grondtoon $f$ zou je een octaaf hoger horen.' },
      ],
      explain: 'Elke vorm van trilling heeft zijn eigen recept van boventonen.',
    },
    {
      kind: 'learn',
      title: 'Fourier in je oor',
      body: `Elke zich herhalende golf is te schrijven als een som van sinussen op $f, 2f, 3f, \\ldots$ Dat ontdekte de Franse wiskundige Joseph Fourier.

Je oor doet dat ook. In je slakkenhuis trilt elke plek mee met een andere frequentie. Zo hoort je oor niet één golf, maar de boventonen afzonderlijk. Meer hierover in de cursus over reeksen en Fourier.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een toon bestaat uit een grondtoon $f$ en boventonen $2f, 3f, 4f, \\ldots$
- De boventonen bevatten de mooie intervallen: octaaf, kwint, kwart, terts.
- **Klankkleur** is hoe sterk elke boventoon meeklinkt.
- Je oor ontleedt klank in frequenties, net als Fourier.`,
    },
  ],
};

const ritme: Lesson = {
  id: 'mu-ritme',
  title: 'Ritme en delers',
  summary: 'Maatsoorten, polyritmes en het kleinste gemene veelvoud.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Noten zijn breuken',
      body: `Een **hele** noot duurt een hele maat (in vier vierde). De rest zijn breuken daarvan:

| noot | duur |
|---|---|
| hele | $1$ |
| halve | $\\tfrac12$ |
| kwart | $\\tfrac14$ |
| achtste | $\\tfrac18$ |
| zestiende | $\\tfrac1{16}$ |`,
    },
    {
      kind: 'input',
      question: 'Hoeveel achtste noten passen in een halve noot?',
      mode: 'number',
      answer: 4,
      explain: '$\\tfrac12 : \\tfrac18 = 4$.',
    },
    {
      kind: 'input',
      question: 'Een maat bevat een halve noot, een kwart en twee achtsten. Hoe lang is dat samen, als breuk van een hele?',
      mode: 'number',
      answer: 1,
      explain: '$\\tfrac12 + \\tfrac14 + \\tfrac18 + \\tfrac18 = 1$: precies een hele maat.',
    },
    {
      kind: 'learn',
      title: 'Maatsoorten',
      body: `Boven aan een stuk staat de **maatsoort**, zoals een breuk zonder streep:

- $4/4$: vier kwarten per maat, de meeste popmuziek;
- $3/4$: drie kwarten, de wals;
- $6/8$: zes achtsten, in twee groepjes van drie.`,
    },
    {
      kind: 'choice',
      question: 'Een maat in $3/4$ en een maat in $6/8$: wat is waar?',
      options: [
        { text: 'Ze duren even lang, maar de tellen zijn anders gegroepeerd', correct: true, why: '$\\tfrac34 = \\tfrac68$. Bij $3/4$ tel je 1-2-3, bij $6/8$ tel je 1-2-3-4-5-6 met de nadruk op 1 en 4.' },
        { text: '$6/8$ duurt twee keer zo lang', why: '$\\tfrac68$ is gelijk aan $\\tfrac34$.' },
        { text: 'Ze klinken precies hetzelfde', why: 'De breuk is gelijk, maar de nadruk valt op andere plekken.' },
      ],
      explain: 'Als breuk gelijk, als ritme anders: wiskunde zegt niet alles.',
    },
    {
      kind: 'learn',
      title: 'De punt',
      body: `Een **punt** achter een noot maakt hem anderhalf keer zo lang. Een gepunteerde halve duurt $\\tfrac12 \\times \\tfrac32 = \\tfrac34$.`,
    },
    {
      kind: 'input',
      question: 'Hoe lang duurt een gepunteerde kwart? Een breuk mag.',
      mode: 'number',
      answer: '3/8',
      explain: '$\\tfrac14 \\times \\tfrac32 = \\tfrac38$: een kwart plus een achtste.',
    },
    {
      kind: 'learn',
      title: 'Twee ritmes tegelijk',
      body: `Een **polyritme** is twee ritmes tegelijk: bijvoorbeeld drie slagen met de ene hand en twee met de andere, in dezelfde tijd.

Om ze samen op te schrijven, heb je een raster nodig waarin allebei passen. Speel het af en probeer andere getallen.`,
      widget: { type: 'ritme', props: { a0: 3, b0: 2 } },
    },
    {
      kind: 'input',
      question: 'Hoeveel vakjes heeft het kleinste raster voor drie slagen tegen vier?',
      mode: 'number',
      answer: 12,
      explain: 'Het kleinste getal dat deelbaar is door $3$ én door $4$: $12$. Dat is het **kleinste gemene veelvoud**.',
    },
    {
      kind: 'input',
      question: 'En voor vier slagen tegen zes?',
      mode: 'number',
      answer: 12,
      hint: 'Niet $24$: zoek het kleinste getal dat door allebei deelbaar is.',
      explain: '$12$ is deelbaar door $4$ en door $6$. Omdat $4$ en $6$ de deler $2$ delen, is het raster kleiner dan $4 \\times 6$.',
    },
    {
      kind: 'code',
      title: 'Het raster uitrekenen',
      body: `Schrijf \`kgv(a, b)\`: het kleinste gemene veelvoud. Gebruik dat $\\text{kgv}(a, b) = a \\cdot b : \\text{ggd}(a, b)$, met \`ggd\` uit de module \`math\` (\`math.gcd\`).`,
      lang: 'python',
      starter: 'import math\n\ndef kgv(a, b):\n    return a * b  # klopt alleen als a en b geen deler delen\n',
      solution: 'import math\n\ndef kgv(a, b):\n    return a * b // math.gcd(a, b)\n',
      tests: [
        { name: '3 tegen 2', code: 'assert_equal(kgv(3, 2), 6)' },
        { name: '3 tegen 4', code: 'assert_equal(kgv(3, 4), 12)' },
        { name: '4 tegen 6', code: 'assert_equal(kgv(4, 6), 12)' },
        { name: '5 tegen 5', code: 'assert_equal(kgv(5, 5), 5)' },
      ],
      hint: '`a * b // math.gcd(a, b)`',
      explain: 'Delen door de grootste gemene deler haalt de dubbel getelde factoren weg.',
    },
    {
      kind: 'learn',
      title: 'Slagen eerlijk verdelen',
      body: `Wil je $3$ slagen zo gelijk mogelijk verdelen over $8$ tellen? Dat gaat niet precies, want $8$ is niet deelbaar door $3$. Zo gelijk mogelijk geeft:

**x · · x · · x ·**

Dat ritme hoor je overal in Latijns-Amerikaanse en Afrikaanse muziek. De informaticus Godfried Toussaint liet in 2005 zien dat veel traditionele ritmes zo’n eerlijke verdeling zijn. Kies "verdeeld" en probeer andere getallen.`,
      widget: { type: 'ritme', props: { mode0: 'verdeeld', k0: 3, n0: 8 } },
    },
    {
      kind: 'choice',
      question: 'Hoe verdeel je $4$ slagen zo gelijk mogelijk over $8$ tellen?',
      options: [
        { text: 'x · x · x · x ·', correct: true, why: '$8 : 4 = 2$: om de twee tellen een slag.' },
        { text: 'x x x x · · · ·', why: 'Alle slagen staan dan op een kluitje.' },
        { text: 'x · · x · · x x', why: 'De afstanden zijn dan $3, 3$ en $1$: niet gelijk.' },
      ],
      explain: 'Als het precies deelbaar is, krijg je gewoon gelijke afstanden.',
    },
    {
      kind: 'learn',
      title: 'Wat je nu kunt',
      body: `Je hebt muziek als wiskunde gezien:

- toonhoogte is frequentie, en een snaar volgt een omgekeerde evenredigheid;
- mooie samenklanken zijn eenvoudige breuken;
- het komma van Pythagoras laat zien waarom een stemming altijd een compromis is;
- de piano rekent met $2^{1/12}$;
- klankkleur is een recept van boventonen;
- ritme draait om breuken, delers en veelvouden.`,
    },
  ],
};

export const muziek: Course = {
  id: 'muziek',
  track: 'wiskunde',
  title: 'Wiskunde van muziek',
  tagline: 'Trillingen, verhoudingen en twaalf tonen: waarom muziek klinkt zoals ze klinkt.',
  description: 'Muziek is wiskunde die je kunt horen. Een toon is een trilling, een octaaf is een verdubbeling, en de twaalf tonen van de piano zijn een slim compromis waar sinds Pythagoras over wordt gepuzzeld. Je ontdekt waarom sommige samenklanken mooi klinken, waarom een fluit en een viool dezelfde toon anders laten klinken, en hoe ritmes werken met breuken en delers.',
  level: 'basis',
  art: 'wave',
  prereq: ['rekenen'],
  lessons: [trilling, verhouding, komma, stemming, boventonen, ritme],
};
