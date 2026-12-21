import type { Course, Lesson } from '../../types';

// Meetkunde vanaf nul: eerst kijken en schuiven, dan pas de formule.

const hoeken: Lesson = {
  id: 'mk-hoeken',
  title: 'Hoeken en vormen',
  summary: 'Graden, rechte hoeken en waarom de hoeken van een driehoek samen 180° zijn.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een hoek is een draai',
      body: `Twee lijnen die in één punt beginnen, maken een **hoek**. De hoek zegt hoe ver je moet draaien om van de ene lijn naar de andere te komen.

Hoe lang de lijnen zijn, maakt niet uit. Een hoek gaat alleen over de draai.`,
    },
    {
      kind: 'learn',
      title: 'Graden',
      body: `Een hele draai, helemaal rond, is **360 graden**. Je schrijft $360^\\circ$.

- een halve draai is $180^\\circ$;
- een kwartslag is $90^\\circ$.

Waarom 360? Waarschijnlijk komt het van de Babyloniërs, die in zestigtallen rekenden. Handig is het in elk geval: je kunt 360 eerlijk delen door 2, 3, 4, 5, 6, 8, 9, 10, 12 en nog meer.`,
    },
    {
      kind: 'choice',
      question: 'Je draait een kwartslag naar rechts. Hoeveel graden is dat?',
      options: [
        { text: '$90^\\circ$', correct: true, why: 'Een kwart van $360^\\circ$.' },
        { text: '$25^\\circ$', why: 'Dat zou een kwart van $100$ zijn, maar een rondje is $360^\\circ$.' },
        { text: '$45^\\circ$', why: 'Dat is een achtste rondje.' },
        { text: '$180^\\circ$', why: 'Dat is een halve draai: je kijkt dan de andere kant op.' },
      ],
      explain: '$360 : 4 = 90$.',
    },
    {
      kind: 'learn',
      title: 'Soorten hoeken',
      body: `Een paar hoeken hebben een eigen naam:

- **rechte hoek**: precies $90^\\circ$, zoals de hoek van een vel papier. In een tekening zet je er een vierkantje in;
- **gestrekte hoek**: $180^\\circ$, de twee lijnen vormen samen één rechte lijn;
- **scherpe hoek**: kleiner dan $90^\\circ$;
- **stompe hoek**: tussen $90^\\circ$ en $180^\\circ$.`,
    },
    {
      kind: 'choice',
      question: 'Welke hoeken zijn stomp? Kies alle goede.',
      multi: true,
      options: [
        { text: '$120^\\circ$', correct: true, why: 'Tussen $90^\\circ$ en $180^\\circ$.' },
        { text: '$95^\\circ$', correct: true, why: 'Net iets meer dan een rechte hoek: stomp.' },
        { text: '$45^\\circ$', why: 'Kleiner dan $90^\\circ$: scherp.' },
        { text: '$180^\\circ$', why: 'Dat is een gestrekte hoek.' },
      ],
      explain: 'Stomp betekent: groter dan een rechte hoek, maar nog geen rechte lijn.',
    },
    {
      kind: 'input',
      question: 'De grote wijzer van een klok draait in een uur één keer rond. Hoeveel graden draait hij in $10$ minuten?',
      mode: 'number',
      answer: 60,
      unit: 'graden',
      hint: '$10$ minuten is welk deel van een uur?',
      explain: '$10$ minuten is $\\tfrac16$ uur, dus $\\tfrac16 \\cdot 360^\\circ = 60^\\circ$.',
    },
    {
      kind: 'learn',
      title: 'Twee lijnen die kruisen',
      body: `Twee rechte lijnen die elkaar kruisen, maken vier hoeken.

- Hoeken **naast elkaar** liggen samen op een rechte lijn: samen $180^\\circ$.
- Hoeken **tegenover elkaar** zijn even groot.

Is één hoek $70^\\circ$, dan zijn de buren $110^\\circ$ en is de overkant weer $70^\\circ$.`,
    },
    {
      kind: 'input',
      question: 'Twee rechte lijnen kruisen. Eén van de hoeken is $35^\\circ$. Hoe groot is de hoek ernaast?',
      mode: 'number',
      answer: 145,
      unit: 'graden',
      explain: 'Samen vormen ze een rechte lijn: $180 - 35 = 145$.',
    },
    {
      kind: 'learn',
      title: 'De hoeken van een driehoek',
      body: `Teken een driehoek op papier, scheur de drie hoeken eraf en leg ze met de punten tegen elkaar. Ze vormen samen precies een rechte lijn.

Probeer het hieronder: sleep de hoekpunten zo gek als je wilt. De drie hoeken zijn samen **altijd** $180^\\circ$.`,
      widget: { type: 'hoeksom', props: { torn: true } },
    },
    {
      kind: 'input',
      question: 'Een driehoek heeft hoeken van $50^\\circ$ en $60^\\circ$. Hoe groot is de derde hoek?',
      mode: 'number',
      answer: 70,
      unit: 'graden',
      explain: '$180 - 50 - 60 = 70$.',
    },
    {
      kind: 'choice',
      question: 'Kan een driehoek twee rechte hoeken hebben?',
      options: [
        { text: 'Nee', correct: true, why: 'Twee rechte hoeken zijn samen al $180^\\circ$. Voor de derde hoek blijft niets over.' },
        { text: 'Ja', why: 'Probeer het te tekenen: de twee zijden lopen dan evenwijdig en komen nooit samen.' },
        { text: 'Alleen als hij heel groot is', why: 'De grootte maakt niet uit: de hoeken zijn samen altijd $180^\\circ$.' },
      ],
      explain: 'Om dezelfde reden kan een driehoek ook geen twee stompe hoeken hebben.',
    },
    {
      kind: 'learn',
      title: 'Waarom altijd 180°?',
      body: `Trek door de top een lijn die evenwijdig loopt aan de onderkant.

Een schuine lijn die twee evenwijdige lijnen snijdt, maakt bij allebei dezelfde hoek. Daardoor zie je bij de top de twee onderste hoeken terug, links en rechts van de tophoek. Die drie liggen samen op de nieuwe rechte lijn: $180^\\circ$.

Dit is een **bewijs**: het werkt voor elke driehoek, niet alleen voor de driehoeken die je toevallig getekend hebt.`,
    },
    {
      kind: 'learn',
      title: 'Vierhoeken en meer',
      body: `Een vierhoek kun je met één diagonaal in twee driehoeken knippen. Zijn hoeken zijn dus samen $2 \\cdot 180^\\circ = 360^\\circ$.

Een vijfhoek knip je vanuit één hoekpunt in drie driehoeken: samen $3 \\cdot 180^\\circ = 540^\\circ$. Elke extra hoek geeft er één driehoek bij.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel graden zijn de hoeken van een zeshoek samen?',
      mode: 'number',
      answer: 720,
      unit: 'graden',
      hint: 'In hoeveel driehoeken kun je een zeshoek vanuit één hoekpunt knippen?',
      explain: 'Een zeshoek wordt vier driehoeken: $4 \\cdot 180 = 720$. In het algemeen: een $n$-hoek heeft samen $(n - 2) \\cdot 180^\\circ$.',
    },
    {
      kind: 'input',
      question: 'De cellen van een honingraat zijn regelmatige zeshoeken: alle zes hoeken zijn even groot. Hoe groot is één hoek?',
      mode: 'number',
      answer: 120,
      unit: 'graden',
      explain: '$720 : 6 = 120$. Drie zulke hoeken passen precies rond één punt ($3 \\cdot 120 = 360$): daarom sluiten de cellen naadloos op elkaar aan.',
    },
  ],
};

const oppervlakte: Lesson = {
  id: 'mk-oppervlakte',
  title: 'Oppervlakte en omtrek',
  summary: 'Knippen en plakken: van rechthoek naar driehoek, cirkel en π.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Rand en binnenkant',
      body: `Twee vragen over een tuin:

- Hoeveel meter hek heb je nodig? Dat is de **omtrek**: de lengte van de rand.
- Hoeveel gras moet je zaaien? Dat is de **oppervlakte**: hoeveel ruimte er binnen de rand ligt.

Oppervlakte meet je in vierkantjes. Een vierkantje van $1$ bij $1$ meter heet een **vierkante meter**: $1 \\text{ m}^2$.`,
    },
    {
      kind: 'learn',
      title: 'De rechthoek',
      body: `Een rechthoek van $3$ bij $5$ meter bestaat uit $3$ rijen van $5$ vierkante meters: $3 \\cdot 5 = 15 \\text{ m}^2$.

Dus: **oppervlakte = lengte × breedte**. Schuif hieronder met de maten.`,
      widget: { type: 'area', props: { a0: 3, b0: 5, max: 10 } },
    },
    {
      kind: 'input',
      question: 'Een kamer is $4$ meter bij $5$ meter. Hoeveel vierkante meter vloer heeft hij?',
      mode: 'number',
      answer: 20,
      unit: 'm²',
      explain: '$4 \\cdot 5 = 20$.',
    },
    {
      kind: 'input',
      question: 'En hoe lang is de rand van die kamer, de omtrek?',
      mode: 'number',
      answer: 18,
      unit: 'm',
      explain: 'Loop rond: $4 + 5 + 4 + 5 = 18$ meter.',
    },
    {
      kind: 'choice',
      question: 'Twee tuinen hebben allebei een omtrek van $20$ meter. De ene is $5$ bij $5$, de andere $9$ bij $1$. Welke heeft de meeste grond?',
      options: [
        { text: 'De tuin van $5$ bij $5$', correct: true, why: '$25 \\text{ m}^2$ tegen $9 \\text{ m}^2$.' },
        { text: 'Ze zijn even groot', why: 'Dezelfde omtrek betekent niet dezelfde oppervlakte. Reken ze allebei uit.' },
        { text: 'De tuin van $9$ bij $1$', why: '$9 \\cdot 1 = 9 \\text{ m}^2$: een smalle strook.' },
      ],
      explain: 'Omtrek en oppervlakte zijn echt verschillende dingen. Met een vaste lengte hek krijg je de meeste grond als je tuin zo rond of vierkant mogelijk is.',
    },
    {
      kind: 'learn',
      title: 'Knippen en plakken',
      body: `Een **parallellogram** is een scheefgeduwde rechthoek. Knip aan de linkerkant een driehoekje af en plak het rechts weer aan: je krijgt een gewone rechthoek.

Er is niets bij gekomen en niets af gegaan. Dus:

$$\\text{oppervlakte} = \\text{basis} \\times \\text{hoogte}.$$

Let op: de **hoogte** meet je recht omhoog, loodrecht op de basis. Niet langs de schuine zijkant.`,
    },
    {
      kind: 'input',
      question: 'Een parallellogram heeft een basis van $8$ cm en een hoogte van $3$ cm. De schuine zijkanten zijn $5$ cm. Hoe groot is de oppervlakte?',
      mode: 'number',
      answer: 24,
      unit: 'cm²',
      explain: 'Basis keer hoogte: $8 \\cdot 3 = 24$. De schuine zijde van $5$ cm heb je niet nodig.',
    },
    {
      kind: 'learn',
      title: 'De driehoek is een halve',
      body: `Leg twee dezelfde driehoeken tegen elkaar, de een omgedraaid: samen vormen ze een parallellogram.

Eén driehoek is dus de helft:

$$\\text{oppervlakte} = \\tfrac12 \\times \\text{basis} \\times \\text{hoogte}.$$`,
    },
    {
      kind: 'input',
      question: 'Een driehoek heeft een basis van $10$ cm en een hoogte van $6$ cm. Hoe groot is de oppervlakte?',
      mode: 'number',
      answer: 30,
      unit: 'cm²',
      explain: '$\\tfrac12 \\cdot 10 \\cdot 6 = 30$.',
    },
    {
      kind: 'learn',
      title: 'De cirkel en π',
      body: `Pak een blikje en een touwtje. Meet de rand (de omtrek) en de breedte dwars door het midden (de **diameter**). Deel de omtrek door de diameter.

Bij elk blikje, bord of wiel komt er hetzelfde uit: iets meer dan $3$. Dat getal heet **pi**:

$$\\pi = 3{,}14159\\ldots$$

Dus omtrek $= \\pi \\times$ diameter. De diameter is twee keer de **straal** $r$, dus ook: omtrek $= 2\\pi r$. Archimedes bewees al rond 250 voor Christus dat $\\pi$ tussen $3\\tfrac{10}{71}$ en $3\\tfrac17$ ligt.`,
    },
    {
      kind: 'input',
      question: 'Een fietswiel heeft een diameter van $70$ cm. Hoeveel centimeter rijdt de fiets vooruit als het wiel één keer ronddraait? (Typ gerust `70pi`.)',
      mode: 'number',
      answer: '70*pi',
      tolerance: 0.005,
      unit: 'cm',
      explain: 'Eén omwenteling is één omtrek: $70\\pi \\approx 220$ cm.',
    },
    {
      kind: 'learn',
      title: 'De oppervlakte van een cirkel',
      body: `Snijd een cirkel in taartpunten en leg ze om en om, de punten afwisselend naar boven en naar beneden. Hoe meer stukken, hoe meer het op een rechthoek lijkt.

- De hoogte van die rechthoek is de straal $r$.
- De boven- en onderkant zijn samen de omtrek, dus elk de helft: $\\pi r$.

Oppervlakte $= \\pi r \\times r$:

$$\\text{oppervlakte} = \\pi r^2.$$`,
      widget: { type: 'cirkelstukken', props: { n0: 8 } },
    },
    {
      kind: 'input',
      question: 'Een pizza heeft een straal van $15$ cm. Hoeveel vierkante centimeter pizza is dat?',
      mode: 'number',
      answer: '225*pi',
      tolerance: 0.005,
      unit: 'cm²',
      explain: '$\\pi \\cdot 15^2 = 225\\pi \\approx 707 \\text{ cm}^2$.',
    },
    {
      kind: 'choice',
      question: 'Wat is meer pizza: één pizza met een diameter van $30$ cm, of twee pizza’s met een diameter van $20$ cm?',
      options: [
        { text: 'Eén pizza van $30$ cm', correct: true, why: '$\\pi \\cdot 15^2 \\approx 707$ tegen $2 \\cdot \\pi \\cdot 10^2 \\approx 628 \\text{ cm}^2$.' },
        { text: 'Twee pizza’s van $20$ cm', why: '$20 + 20 = 40$ is meer dan $30$, maar oppervlakte groeit met het kwadraat van de straal.' },
        { text: 'Precies evenveel', why: 'Reken het na met $\\pi r^2$: het scheelt bijna $80 \\text{ cm}^2$.' },
      ],
      explain: 'Een iets grotere straal geeft veel meer oppervlakte, omdat de straal in het kwadraat staat.',
    },
  ],
};

const pythagoras: Lesson = {
  id: 'mk-pythagoras',
  title: 'De stelling van Pythagoras',
  summary: 'Een bewijs met vier driehoeken, en afstanden in het assenstelsel.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'De rechthoekige driehoek',
      body: `Een **rechthoekige driehoek** heeft één rechte hoek. De zijde tegenover de rechte hoek is altijd de langste. Die heet de **schuine zijde**; we noemen hem $c$.

De twee zijden die de rechte hoek maken, noemen we $a$ en $b$.`,
    },
    {
      kind: 'learn',
      title: 'Vierkanten op de zijden',
      body: `Neem een driehoek met $a = 3$, $b = 4$ en $c = 5$. Zet op elke zijde een vierkant:

- op $a$: $3^2 = 9$ hokjes;
- op $b$: $4^2 = 16$ hokjes;
- op $c$: $5^2 = 25$ hokjes.

En $9 + 16 = 25$. Toeval? Nee: het geldt voor **elke** rechthoekige driehoek.`,
    },
    {
      kind: 'learn',
      title: 'Een bewijs zonder woorden',
      body: `Leg vier dezelfde driehoeken in een groot vierkant met zijde $a + b$.

- In **opstelling 1** blijft er in het midden een scheef vierkant over: $c^2$.
- In **opstelling 2** liggen dezelfde vier driehoeken anders. Nu blijven er twee vierkanten over: $a^2$ en $b^2$.

Het grote vierkant is even groot en de driehoeken ook. Dus is ook wat overblijft even groot. Wissel tussen de opstellingen en verander $a$ en $b$.`,
      widget: { type: 'pythagoras', props: { a0: 3, b0: 4 } },
    },
    {
      kind: 'learn',
      title: 'De stelling',
      body: `In elke rechthoekige driehoek geldt:

$$a^2 + b^2 = c^2.$$

Hij is genoemd naar Pythagoras, die rond 500 voor Christus leefde. Babylonische kleitabletten laten zien dat de regel meer dan duizend jaar eerder al werd gebruikt.`,
    },
    {
      kind: 'input',
      question: 'De rechthoekszijden zijn $6$ en $8$. Hoe lang is de schuine zijde?',
      mode: 'number',
      answer: 10,
      explain: '$6^2 + 8^2 = 36 + 64 = 100$, en $\\sqrt{100} = 10$.',
    },
    {
      kind: 'input',
      question: 'De rechthoekszijden zijn $5$ en $12$. Hoe lang is de schuine zijde?',
      mode: 'number',
      answer: 13,
      explain: '$25 + 144 = 169 = 13^2$.',
    },
    {
      kind: 'learn',
      title: 'Andersom rekenen',
      body: `Ken je de schuine zijde en één andere zijde, dan haal je eraf:

$$b^2 = c^2 - a^2.$$

Een ladder van $5$ meter staat met zijn voet $3$ meter van de muur. Hoe hoog komt hij? $5^2 - 3^2 = 25 - 9 = 16$, dus $4$ meter.`,
    },
    {
      kind: 'input',
      question: 'Een ladder van $13$ meter staat met zijn voet $5$ meter van de muur. Hoe hoog tegen de muur komt hij?',
      mode: 'number',
      answer: 12,
      unit: 'm',
      explain: '$13^2 - 5^2 = 169 - 25 = 144$, en $\\sqrt{144} = 12$.',
    },
    {
      kind: 'input',
      question: 'Niet alles komt mooi uit. Hoe lang is de schuine zijde als $a = 1$ en $b = 1$? (Typ `sqrt(2)` of een getal.)',
      mode: 'number',
      answer: 'sqrt(2)',
      tolerance: 0.002,
      explain: '$c^2 = 1 + 1 = 2$, dus $c = \\sqrt2 \\approx 1{,}414$. Dat is de diagonaal van een vierkant met zijde $1$.',
    },
    {
      kind: 'learn',
      title: 'Een rechte hoek controleren',
      body: `Het werkt ook omgekeerd: als $a^2 + b^2 = c^2$, dan **is** de hoek recht.

Bouwvakkers gebruiken dat. Meet langs de ene muur $3$ meter af en langs de andere $4$ meter. Is de afstand tussen de twee merktekens precies $5$ meter, dan staan de muren haaks.`,
    },
    {
      kind: 'choice',
      question: 'Een driehoek heeft zijden $6$, $7$ en $9$. Is hij rechthoekig?',
      options: [
        { text: 'Nee: $6^2 + 7^2 = 85$, maar $9^2 = 81$', correct: true, why: 'De som klopt niet, dus de hoek tegenover $9$ is niet recht.' },
        { text: 'Ja, want $6 + 7$ is groter dan $9$', why: 'Dat zegt alleen dat de driehoek bestaat. Voor een rechte hoek moeten de kwadraten kloppen.' },
        { text: 'Ja, want alle zijden zijn hele getallen', why: 'Bij $6$, $7$, $9$ klopt $a^2 + b^2 = c^2$ niet.' },
      ],
      explain: 'Omdat $85$ groter is dan $81$, is de hoek tegenover de $9$ zelfs iets kleiner dan $90^\\circ$.',
    },
    {
      kind: 'learn',
      title: 'Afstand in een assenstelsel',
      body: `Van het punt $(1, 2)$ naar $(4, 6)$: dat is $3$ opzij en $4$ omhoog. Die twee stappen zijn de rechthoekszijden, de rechte weg ertussen is de schuine zijde: $\\sqrt{9 + 16} = 5$.

In het algemeen:

$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.$$`,
    },
    {
      kind: 'input',
      question: 'Hoe ver ligt het punt $(2, 1)$ van het punt $(8, 9)$?',
      mode: 'number',
      answer: 10,
      explain: '$6$ opzij en $8$ omhoog: $\\sqrt{36 + 64} = 10$.',
    },
    {
      kind: 'code',
      title: 'Afstand in Python',
      body: `Maak de functie \`afstand\` af. In Python is \`x ** 2\` een kwadraat en \`x ** 0.5\` een wortel.`,
      lang: 'python',
      starter: 'def afstand(x1, y1, x2, y2):\n    dx = x2 - x1\n    dy = y2 - y1\n    # gebruik Pythagoras: de wortel uit dx² + dy²\n    return 0\n',
      solution: 'def afstand(x1, y1, x2, y2):\n    dx = x2 - x1\n    dy = y2 - y1\n    return (dx ** 2 + dy ** 2) ** 0.5\n',
      tests: [
        { name: 'van (0, 0) naar (3, 4)', code: 'assert_equal(afstand(0, 0, 3, 4), 5.0)' },
        { name: 'van (1, 2) naar (4, 6)', code: 'assert_equal(afstand(1, 2, 4, 6), 5.0)' },
        { name: 'diagonaal van een vierkantje', code: 'assert abs(afstand(0, 0, 1, 1) - 2 ** 0.5) < 1e-9' },
        { name: 'terug naar links mag ook', code: 'assert_equal(afstand(8, 9, 2, 1), 10.0)' },
      ],
      hint: 'Vervang `return 0` door `return (dx ** 2 + dy ** 2) ** 0.5`.',
      explain: 'Omdat je kwadrateert, maakt het niet uit of `dx` negatief is.',
    },
    {
      kind: 'input',
      question: 'Een A4-vel is $21$ bij $29{,}7$ cm. Hoe lang is de diagonaal, op één decimaal?',
      mode: 'number',
      answer: 36.4,
      tolerance: 0.002,
      unit: 'cm',
      explain: '$\\sqrt{21^2 + 29{,}7^2} = \\sqrt{441 + 882{,}09} \\approx 36{,}4$ cm.',
    },
  ],
};

const gelijkvormig: Lesson = {
  id: 'mk-gelijkvormig',
  title: 'Gelijkvormigheid',
  summary: 'Schaal, schaduwen en hoe Thales de hoogte van een piramide mat.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Vergroten',
      body: `Als je een foto vergroot, wordt alles **even veel keer** zo groot: de breedte, de hoogte, de neus op de foto. De hoeken blijven precies gelijk.

Twee figuren die zo bij elkaar horen, heten **gelijkvormig**. Het getal waarmee je alles vermenigvuldigt, is de **vergrotingsfactor** $k$.`,
    },
    {
      kind: 'choice',
      question: 'Een foto van $10$ bij $15$ cm wordt vergroot tot $20$ bij $30$ cm. Wat is de vergrotingsfactor?',
      options: [
        { text: '$2$', correct: true, why: '$10 \\cdot 2 = 20$ en $15 \\cdot 2 = 30$.' },
        { text: '$10$', why: 'Dat is wat er bij de breedte bij komt, niet waarmee je vermenigvuldigt.' },
        { text: '$15$', why: 'Kijk met welk getal je vermenigvuldigt, niet wat erbij komt.' },
      ],
      explain: 'De factor is nieuw gedeeld door oud: $20 : 10 = 2$.',
    },
    {
      kind: 'choice',
      question: 'Een foto van $10$ bij $15$ cm krijgt overal $3$ cm erbij: $13$ bij $18$ cm. Is dat een vergroting zonder vervorming?',
      options: [
        { text: 'Nee, de foto wordt vervormd', correct: true, why: 'De breedte gaat keer $1{,}3$, de hoogte keer $1{,}2$. De verhoudingen kloppen niet meer.' },
        { text: 'Ja, alles wordt $3$ cm groter', why: 'Bij vergroten vermenigvuldig je. Ergens iets bij optellen vervormt de figuur.' },
      ],
      explain: 'Gelijkvormig betekent: alle lengtes met **hetzelfde getal vermenigvuldigen**.',
    },
    {
      kind: 'learn',
      title: 'Schaal op een kaart',
      body: `Een kaart is een verkleining. Schaal $1 : 25\\,000$ betekent: $1$ cm op de kaart is $25\\,000$ cm in het echt.

$25\\,000$ cm is $250$ meter. Een wandeling van $8$ cm op de kaart is dus $2$ kilometer.`,
    },
    {
      kind: 'input',
      question: 'Op een kaart met schaal $1 : 50\\,000$ meet je $6$ cm. Hoeveel kilometer is dat in het echt?',
      mode: 'number',
      answer: 3,
      unit: 'km',
      hint: 'Eén kilometer is $100\\,000$ cm.',
      explain: '$6 \\cdot 50\\,000 = 300\\,000$ cm $= 3$ km.',
    },
    {
      kind: 'learn',
      title: 'Schaduwen',
      body: `De zon staat zo ver weg dat haar stralen evenwijdig lopen. Een stok en een toren maken daardoor driehoeken met dezelfde hoeken: de ene is een vergroting van de andere.

Daarom is **hoogte gedeeld door schaduw** bij allebei hetzelfde. Verander de stand van de zon en kijk.`,
      widget: { type: 'schaduw', props: { height: 5, angle0: 40 } },
    },
    {
      kind: 'learn',
      title: 'Thales en de piramide',
      body: `Volgens een oud verhaal mat Thales van Milete zo de hoogte van een Egyptische piramide. Hij wachtte tot zijn eigen schaduw precies even lang was als hijzelf. Op dat moment is ook de schaduw van de piramide even lang als de piramide hoog is (gemeten vanaf het midden van de piramide).

Je hoeft nergens op te klimmen: je meet alleen schaduwen op de grond.`,
    },
    {
      kind: 'input',
      question: 'Een stok van $1$ meter geeft een schaduw van $1{,}5$ meter. Een boom geeft op hetzelfde moment een schaduw van $12$ meter. Hoe hoog is de boom?',
      mode: 'number',
      answer: 8,
      unit: 'm',
      explain: 'De schaduw van de boom is $12 : 1{,}5 = 8$ keer zo lang als die van de stok. Dus is de boom $8$ keer zo hoog: $8$ meter.',
      widget: { type: 'schaduw', props: { height: 8, angle0: 33.69, hide: true } },
    },
    {
      kind: 'learn',
      title: 'Zijden die bij elkaar horen',
      body: `In gelijkvormige driehoeken horen de zijden in paren bij elkaar: de kortste bij de kortste, de langste bij de langste. Elk paar heeft dezelfde factor.

Een driehoek met zijden $3$, $4$, $5$, vergroot met $k = 2{,}5$, krijgt zijden $7{,}5$, $10$ en $12{,}5$.`,
    },
    {
      kind: 'input',
      question: 'Een driehoek met zijden $4$, $6$ en $8$ is gelijkvormig met een driehoek waarvan de kortste zijde $10$ is. Hoe lang is daarvan de langste zijde?',
      mode: 'number',
      answer: 20,
      explain: 'De factor is $10 : 4 = 2{,}5$. Dus de langste zijde wordt $8 \\cdot 2{,}5 = 20$.',
    },
    {
      kind: 'learn',
      title: 'Oppervlakte groeit sneller',
      body: `Maak een vierkant van $1$ bij $1$ twee keer zo groot. Je krijgt $2$ bij $2$: dat zijn **vier** vierkantjes.

Bij een vergroting met $k$ gaan lengtes keer $k$, maar oppervlaktes keer $k^2$: je vergroot in twee richtingen tegelijk.`,
    },
    {
      kind: 'choice',
      question: 'Je maakt een tekening drie keer zo groot. Hoeveel keer zoveel verf heb je nodig om hem in te kleuren?',
      options: [
        { text: '$9$ keer', correct: true, why: 'Verf hoort bij oppervlakte: $3^2 = 9$.' },
        { text: '$3$ keer', why: 'Dat geldt voor lengtes. De oppervlakte groeit in twee richtingen.' },
        { text: '$6$ keer', why: 'Je vermenigvuldigt de factoren: $3 \\cdot 3$, niet $3 + 3$.' },
        { text: '$27$ keer', why: 'Dat is $3^3$: dat geldt voor de inhoud van een ruimtelijk voorwerp.' },
      ],
      explain: 'Lengte keer $k$, oppervlakte keer $k^2$.',
    },
    {
      kind: 'learn',
      title: 'En de inhoud?',
      body: `Een kubus twee keer zo groot is $2 \\cdot 2 \\cdot 2 = 8$ keer zo zwaar. Inhoud groeit met $k^3$.

Galilei schreef in 1638 al dat dit grenzen stelt aan dieren. Een reus die tien keer zo groot is als een mens, weegt duizend keer zoveel. Zijn botten zijn maar honderd keer zo dik in doorsnede, dus ze zouden breken.`,
    },
    {
      kind: 'input',
      question: 'Een pizza met een diameter van $40$ cm, vergeleken met een pizza van $20$ cm. Hoeveel keer zoveel pizza is dat?',
      mode: 'number',
      answer: 4,
      unit: 'keer',
      explain: 'De factor is $2$, dus de oppervlakte is $2^2 = 4$ keer zo groot.',
    },
  ],
};

const sinus: Lesson = {
  id: 'mk-sinus',
  title: 'Sinus en cosinus',
  summary: 'De eenheidscirkel: een draaiend punt en zijn schaduw.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Dezelfde hoek, dezelfde vorm',
      body: `Neem alle rechthoekige driehoeken met een hoek van $30^\\circ$. De derde hoek is dan altijd $60^\\circ$. Ze hebben dus dezelfde hoeken: ze zijn **gelijkvormig**.

Grote of kleine, de **verhoudingen** van de zijden zijn bij allemaal hetzelfde. Die verhoudingen hangen alleen van de hoek af.`,
    },
    {
      kind: 'learn',
      title: 'Overstaand gedeeld door schuin',
      body: `Kijk vanuit de hoek. De zijde aan de overkant heet de **overstaande** zijde, de zijde ernaast heet de **aanliggende** zijde.

Maak de driehoek groter of kleiner: overstaand gedeeld door schuin blijft gelijk. Verander de hoek: dan verandert het wel. Dat getal heet de **sinus** van de hoek.`,
      widget: { type: 'verhouding', props: { angle0: 35, size0: 6, show: ['sin'] } },
    },
    {
      kind: 'input',
      question: 'Bij een hoek van $30^\\circ$ is de overstaande zijde precies de helft van de schuine zijde. Hoeveel is $\\sin 30^\\circ$?',
      mode: 'number',
      answer: 0.5,
      explain: 'Overstaand gedeeld door schuin is $\\tfrac12$. Je ziet het als je een gelijkzijdige driehoek doormidden knipt: de helften hebben hoeken van $30^\\circ$, $60^\\circ$ en $90^\\circ$, en de korte zijde is de helft van de schuine.',
    },
    {
      kind: 'learn',
      title: 'Cosinus en tangens',
      body: `Er zijn nog twee verhoudingen met een naam:

- **sinus**: overstaand gedeeld door schuin;
- **cosinus**: aanliggend gedeeld door schuin;
- **tangens**: overstaand gedeeld door aanliggend.

Een ezelsbruggetje: **SOS CAS TOA**. S is sinus, O is overstaand, enzovoort.`,
      widget: { type: 'verhouding', props: { angle0: 50, size0: 7 } },
    },
    {
      kind: 'choice',
      question: 'Een rechthoekige driehoek heeft bij hoek $A$ een overstaande zijde van $3$, een aanliggende zijde van $4$ en een schuine zijde van $5$. Wat is $\\cos A$?',
      options: [
        { text: '$\\tfrac45$', correct: true, why: 'Aanliggend gedeeld door schuin.' },
        { text: '$\\tfrac35$', why: 'Dat is overstaand gedeeld door schuin: de sinus.' },
        { text: '$\\tfrac34$', why: 'Dat is overstaand gedeeld door aanliggend: de tangens.' },
        { text: '$\\tfrac54$', why: 'Andersom: de schuine zijde staat onder de streep.' },
      ],
      explain: 'CAS: cosinus is aanliggend gedeeld door schuin.',
    },
    {
      kind: 'learn',
      title: 'Rekenen met de sinus',
      body: `Ken je de hoek en de schuine zijde, dan vind je de overstaande zijde:

$$\\text{overstaand} = \\text{schuin} \\times \\sin(\\text{hoek}).$$

Een ladder van $5$ meter staat onder $70^\\circ$ tegen een muur. Met $\\sin 70^\\circ \\approx 0{,}94$ komt hij $5 \\cdot 0{,}94 \\approx 4{,}7$ meter hoog. De sinus van een hoek vind je met een rekenmachine; hier geven we hem steeds.`,
    },
    {
      kind: 'input',
      question: 'Een vlieger hangt aan een strak touw van $50$ meter dat een hoek van $40^\\circ$ maakt met de grond. Hoe hoog vliegt hij? Gebruik $\\sin 40^\\circ \\approx 0{,}64$.',
      mode: 'number',
      answer: 32,
      tolerance: 0.01,
      unit: 'm',
      explain: '$50 \\cdot 0{,}64 = 32$ meter (preciezer: $32{,}1$).',
    },
    {
      kind: 'learn',
      title: 'Een draaiend wiel',
      body: `Maak de schuine zijde precies $1$ lang en laat hem ronddraaien. Het uiteinde loopt dan over een cirkel met straal $1$: de **eenheidscirkel**.

- De **hoogte** van het punt is de sinus van de hoek.
- De **breedte** is de cosinus.

Zo bestaan sinus en cosinus ook voor hoeken groter dan $90^\\circ$. Links van het midden wordt de cosinus negatief, onder het midden de sinus.`,
      widget: { type: 'unitcircle', props: { angle: 0.6 } },
    },
    {
      kind: 'choice',
      question: 'Bij welke hoek is de sinus het grootst?',
      options: [
        { text: '$90^\\circ$', correct: true, why: 'Het punt staat dan bovenaan de cirkel: hoogte $1$.' },
        { text: '$45^\\circ$', why: 'Daar is de hoogte ongeveer $0{,}71$. Draai verder.' },
        { text: '$180^\\circ$', why: 'Dan staat het punt links, op hoogte $0$.' },
        { text: '$360^\\circ$', why: 'Dan ben je rond en staat het punt weer rechts, op hoogte $0$.' },
      ],
      explain: 'Een sinus kan nooit groter dan $1$ worden: het punt komt niet hoger dan de cirkel.',
    },
    {
      kind: 'input',
      question: 'Hoeveel is $\\cos 180^\\circ$?',
      mode: 'number',
      answer: -1,
      explain: 'Bij $180^\\circ$ staat het punt helemaal links op de cirkel: breedte $-1$.',
    },
    {
      kind: 'learn',
      title: 'Pythagoras op de cirkel',
      body: `Het punt op de eenheidscirkel, het midden en de voet van de hoogte vormen een rechthoekige driehoek. De zijden zijn $\\cos$, $\\sin$ en $1$. Pythagoras geeft:

$$\\sin^2 A + \\cos^2 A = 1.$$

Dit geldt voor elke hoek.`,
    },
    {
      kind: 'input',
      question: 'Voor een scherpe hoek $A$ is $\\sin A = 0{,}6$. Hoeveel is $\\cos A$?',
      mode: 'number',
      answer: 0.8,
      explain: '$\\cos^2 A = 1 - 0{,}36 = 0{,}64$, dus $\\cos A = 0{,}8$. Het is de $3$-$4$-$5$-driehoek, verkleind.',
    },
    {
      kind: 'choice',
      question: 'Een weg stijgt $10$ meter over $100$ meter horizontaal: een helling van $10$ procent. Wat is waar?',
      options: [
        { text: 'De tangens van de hellingshoek is $0{,}1$; de hoek is ongeveer $5{,}7^\\circ$', correct: true, why: 'Overstaand ($10$) gedeeld door aanliggend ($100$). Met een rekenmachine zoek je de hoek terug.' },
        { text: 'De hellingshoek is $10^\\circ$', why: 'Een percentage is geen aantal graden. $10^\\circ$ is steiler: ongeveer $17{,}6$ procent.' },
        { text: 'De hellingshoek is $36^\\circ$', why: 'Dat is $10$ procent van $360^\\circ$, maar een helling meet je niet als deel van een rondje.' },
      ],
      explain: 'Hellingspercentages op verkeersborden zijn tangenswaarden keer $100$.',
    },
  ],
};

const radialen: Lesson = {
  id: 'mk-radialen',
  title: 'Radialen en golven',
  summary: 'Hoeken meten in stukjes straal, en de grafiek van een sinus.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een hoek meten met de straal',
      body: `Er is een tweede manier om hoeken te meten. Loop langs de rand van een cirkel een stuk dat precies even lang is als de straal. De hoek die je dan gedraaid hebt, heet **één radiaal**.

Eén radiaal is ongeveer $57{,}3^\\circ$: iets minder dan een zesde rondje.`,
    },
    {
      kind: 'learn',
      title: 'Een rondje is 2π',
      body: `De hele omtrek is $2\\pi r$: dat zijn $2\\pi$ stukken ter lengte van de straal. Dus:

$$360^\\circ = 2\\pi \\text{ radialen}, \\qquad 180^\\circ = \\pi \\text{ radialen}.$$

Omrekenen gaat met die tweede regel: $90^\\circ$ is de helft van $180^\\circ$, dus $\\tfrac{\\pi}{2}$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel radialen is $45^\\circ$? (Typ bijvoorbeeld `pi/4`.)',
      mode: 'number',
      answer: 'pi/4',
      tolerance: 0.002,
      explain: '$45^\\circ$ is een kwart van $180^\\circ$, dus $\\tfrac{\\pi}{4} \\approx 0{,}785$.',
    },
    {
      kind: 'input',
      question: 'Hoeveel graden is $\\tfrac{\\pi}{3}$ radialen?',
      mode: 'number',
      answer: 60,
      unit: 'graden',
      explain: '$\\pi$ is $180^\\circ$, dus een derde daarvan is $60^\\circ$.',
    },
    {
      kind: 'choice',
      question: 'Waarom rekenen wiskundigen het liefst in radialen?',
      options: [
        { text: 'Op een cirkel met straal $1$ is de hoek dan precies de lengte van de boog', correct: true, why: 'Hoek en afstand worden hetzelfde getal. Daardoor worden veel formules eenvoudiger, zoals de afgeleide van $\\sin x$.' },
        { text: 'Omdat graden fout zijn', why: 'Graden kloppen prima; $360$ is alleen een gekozen getal.' },
        { text: 'Omdat je met $360$ niet goed kunt delen', why: 'Juist wel: $360$ is erg goed deelbaar. Dat is een reden vóór graden.' },
      ],
      explain: 'Een radiaal is geen afspraak zoals een graad: hij volgt uit de cirkel zelf.',
    },
    {
      kind: 'learn',
      title: 'Van cirkel naar golf',
      body: `Laat het punt op de eenheidscirkel rondlopen en teken bij elke hoek de hoogte uit. Zet de hoek (in radialen) naar rechts en de hoogte omhoog.

Er ontstaat een **golf**: omhoog tot $1$, omlaag tot $-1$, en na $2\\pi$ begint alles opnieuw.`,
      widget: { type: 'plot', props: { fns: ['sin(x)'], x: [-0.3, 6.6], y: [-1.6, 1.6], piTicks: true, caption: 'De grafiek van sin x: de hoogte van het draaiende punt.' } },
    },
    {
      kind: 'choice',
      question: 'Na hoeveel radialen herhaalt de grafiek van $\\sin x$ zich?',
      options: [
        { text: '$2\\pi$', correct: true, why: 'Na een heel rondje staat het punt weer op dezelfde plek.' },
        { text: '$\\pi$', why: 'Na $\\pi$ is de golf halverwege: hij gaat dan naar beneden in plaats van omhoog.' },
        { text: '$360$', why: 'Dat is in graden. Op deze as staan radialen.' },
      ],
      explain: 'Die lengte heet de **periode**.',
    },
    {
      kind: 'learn',
      title: 'Hoger en sneller',
      body: `Met twee getallen kun je de golf vervormen: $a \\sin(bx)$.

- $a$ maakt de golf **hoger**: hij gaat tot $a$ en $-a$. Dat heet de **amplitude**.
- $b$ maakt de golf **sneller**: hij past $b$ keer zo vaak in hetzelfde stuk. De periode wordt $\\tfrac{2\\pi}{b}$.`,
      widget: { type: 'plot', props: { fns: ['a*sin(b*x)'], params: [{ name: 'a', min: 0.5, max: 3, step: 0.5, value: 2 }, { name: 'b', min: 0.5, max: 4, step: 0.5, value: 1 }], x: [-0.3, 6.6], y: [-3.4, 3.4], piTicks: true } },
    },
    {
      kind: 'input',
      question: 'Wat is de hoogste waarde van $3 \\sin x$?',
      mode: 'number',
      answer: 3,
      explain: '$\\sin x$ komt tot $1$, dus $3 \\sin x$ tot $3$.',
    },
    {
      kind: 'input',
      question: 'Hoe lang duurt één golf van $\\sin(2x)$? (Typ `pi` voor $\\pi$.)',
      mode: 'number',
      answer: 'pi',
      tolerance: 0.002,
      explain: 'De golf gaat twee keer zo snel, dus de periode is $\\tfrac{2\\pi}{2} = \\pi$.',
    },
    {
      kind: 'learn',
      title: 'Golven overal',
      body: `Alles wat heen en weer gaat of ronddraait, maakt een sinusgolf: een slinger, een veer, een snaar, de spanning in het stopcontact.

Bij geluid hoor je de snelheid van de golf als toonhoogte en de hoogte als hard of zacht. In de cursus *Wiskunde van muziek* komt dat terug.`,
    },
    {
      kind: 'choice',
      question: 'De spanning in een Nederlands stopcontact gaat $50$ keer per seconde op en neer ($50$ hertz). Hoe lang duurt één golf?',
      options: [
        { text: '$0{,}02$ seconde', correct: true, why: '$1 : 50 = 0{,}02$ s, dus $20$ milliseconde.' },
        { text: '$50$ seconde', why: 'Andersom: $50$ golven passen in één seconde.' },
        { text: '$0{,}5$ seconde', why: 'Dan zouden er maar $2$ golven per seconde zijn.' },
      ],
      explain: 'Periode $= 1 \\div$ frequentie.',
    },
  ],
};

const aarde: Lesson = {
  id: 'mk-aarde',
  title: 'De aarde meten',
  summary: 'Eratosthenes, driehoeksmeting en hoe gps je plek uitrekent.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een stok in Egypte',
      body: `Rond 240 voor Christus werkte Eratosthenes in de bibliotheek van Alexandrië. Hij had gehoord dat in Syene, het huidige Aswan, de zon op de langste dag van het jaar 's middags recht boven stond. Een rechtopstaande stok gaf daar geen schaduw.

In Alexandrië, verder naar het noorden, gaf een stok op hetzelfde moment wél een schaduw. Als de aarde plat was, zou dat niet kunnen: evenwijdige zonnestralen geven op een plat vlak overal dezelfde schaduw.`,
    },
    {
      kind: 'learn',
      title: 'De hoek in het midden',
      body: `De zonnestralen lopen evenwijdig. De stok in Alexandrië wijst naar het middelpunt van de aarde. Daardoor is de **schaduwhoek** even groot als de hoek in het middelpunt tussen de twee steden.

Eratosthenes mat ongeveer $7{,}2^\\circ$: een vijftigste van een rondje. De afstand tussen de steden is dus een vijftigste van de omtrek. In het figuur rekenen we met een afstand van $800$ km; in werkelijkheid is het iets meer.`,
      widget: { type: 'eratosthenes', props: { angle0: 7.2, dist: 800 } },
    },
    {
      kind: 'input',
      question: 'Stel dat de schaduwhoek $6^\\circ$ was en de afstand $700$ km. Hoe groot zou de omtrek van de aarde dan zijn?',
      mode: 'number',
      answer: 42000,
      unit: 'km',
      hint: 'Welk deel van $360^\\circ$ is $6^\\circ$?',
      explain: '$6^\\circ$ is $\\tfrac{1}{60}$ rondje, dus de omtrek is $60 \\cdot 700 = 42\\,000$ km.',
    },
    {
      kind: 'learn',
      title: 'Hoe goed was het?',
      body: `Eratosthenes rekende in stadiën, een oude lengtemaat. Hoe lang één stadion precies was, weten we niet zeker. Met de gangbare schattingen kom je uit tussen ongeveer $39\\,000$ en $46\\,000$ km.

De echte omtrek is ongeveer $40\\,000$ km. Met een stok, een afstand en één hoek zat hij dus in de goede orde van grootte, meer dan tweeduizend jaar geleden.`,
    },
    {
      kind: 'input',
      question: 'De omtrek van de aarde is ongeveer $40\\,000$ km. Hoe groot is dan de straal, afgerond op honderd km?',
      mode: 'number',
      answer: 6400,
      tolerance: 0.01,
      unit: 'km',
      hint: 'Omtrek $= 2\\pi r$.',
      explain: '$r = 40\\,000 : (2\\pi) \\approx 6366$ km, afgerond $6400$ km.',
    },
    {
      kind: 'learn',
      title: 'Hoogte meten met een hoek',
      body: `Je staat $30$ meter van een toren en ziet de top onder een hoek van $50^\\circ$ boven de grond. De afstand is de aanliggende zijde, de hoogte de overstaande. Dus:

$$\\text{hoogte} = 30 \\times \\tan 50^\\circ \\approx 30 \\times 1{,}19 \\approx 36 \\text{ m}.$$

(Tel daar nog je ooghoogte bij op.)`,
    },
    {
      kind: 'input',
      question: 'Je staat $40$ meter van een boom en ziet de top onder $30^\\circ$. Hoe hoog is de boom, zonder je ooghoogte? Gebruik $\\tan 30^\\circ \\approx 0{,}58$.',
      mode: 'number',
      answer: 23.2,
      tolerance: 0.01,
      unit: 'm',
      explain: '$40 \\cdot 0{,}58 = 23{,}2$ meter.',
    },
    {
      kind: 'learn',
      title: 'Driehoeksmeting',
      body: `Ken je van een driehoek één zijde en de twee hoeken die eraan liggen, dan ligt de hele driehoek vast. Zo kun je grote afstanden uitrekenen door alleen hoeken te meten.

In 1615 deed Willebrord Snellius uit Leiden dat voor een keten van driehoeken tussen Alkmaar en Bergen op Zoom. Hij mat één basislijn echt na. De rest volgde uit hoeken, gemeten vanaf kerktorens.`,
    },
    {
      kind: 'choice',
      question: 'Waarom is één echt gemeten afstand genoeg voor een hele keten van driehoeken?',
      options: [
        { text: 'Twee hoeken en de zijde ertussen leggen een driehoek helemaal vast', correct: true, why: 'Elke nieuwe driehoek deelt een zijde met de vorige, en die zijde is dan al bekend.' },
        { text: 'Omdat alle driehoeken gelijkvormig zijn', why: 'De driehoeken in de keten hebben allemaal andere hoeken.' },
        { text: 'Omdat Nederland plat is', why: 'Dat maakt het meten makkelijker, maar het is niet de reden.' },
      ],
      explain: 'Met hoeken alleen ken je alleen de vorm. Eén lengte bepaalt de maat van alles.',
    },
    {
      kind: 'learn',
      title: 'Hoe gps werkt',
      body: `Een gps-satelliet zendt steeds uit hoe laat het bij hem is. Je telefoon ziet hoe lang het signaal onderweg was. Het signaal gaat met de lichtsnelheid, ongeveer $300\\,000$ km per seconde, dus dat geeft de afstand.

- Eén afstand: je bent ergens op een bol rond de satelliet.
- Twee afstanden: je bent ergens op de cirkel waar twee bollen elkaar snijden.
- Drie afstanden: nog maar twee punten over, en één ervan ligt ver in de ruimte.

Een vierde satelliet is nodig omdat de klok in je telefoon niet precies genoeg is.`,
    },
    {
      kind: 'input',
      question: 'Een signaal is $0{,}07$ seconde onderweg. Hoe ver weg is de satelliet?',
      mode: 'number',
      answer: 21000,
      unit: 'km',
      explain: '$0{,}07 \\cdot 300\\,000 = 21\\,000$ km. Gps-satellieten vliegen op ongeveer $20\\,000$ km hoogte.',
    },
    {
      kind: 'choice',
      question: 'De klok van je telefoon loopt een miljoenste seconde verkeerd. Hoeveel scheelt dat in de berekende afstand?',
      options: [
        { text: 'Ongeveer $300$ meter', correct: true, why: '$300\\,000$ km per seconde is $300$ meter per miljoenste seconde.' },
        { text: 'Ongeveer $30$ centimeter', why: 'Dat is wat licht aflegt in een miljardste seconde.' },
        { text: 'Niets: een miljoenste seconde is te kort', why: 'Licht is zo snel dat elk heel klein tijdsverschil al honderden meters scheelt.' },
      ],
      explain: 'Daarom rekent je telefoon de klokfout uit met een extra satelliet, in plaats van op zijn eigen klok te vertrouwen.',
    },
  ],
};

export const meetkunde: Course = {
  id: 'meetkunde',
  track: 'wiskunde',
  title: 'Meetkunde en goniometrie',
  tagline: 'Hoeken, driehoeken en cirkels — en waarom sinus en cosinus gewoon een draaiend wiel zijn.',
  description: 'Meetkunde is de oudste tak van de wiskunde en zit nog steeds overal in: kaarten, games, bouwtekeningen en gps. Je begint bij hoeken en oppervlakte, bewijst de stelling van Pythagoras met een plaatje, ontdekt gelijkvormigheid en leert sinus en cosinus kennen als de schaduw van een draaiend wiel. Daarna meet je de wereld: hoogtes, afstanden en de omtrek van de aarde.',
  level: 'basis',
  art: 'triangle',
  prereq: ['algebra'],
  lessons: [hoeken, oppervlakte, pythagoras, gelijkvormig, sinus, radialen, aarde],
};
