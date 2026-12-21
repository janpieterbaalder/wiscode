import type { Course, Lesson } from '../../types';

// Informatie, compressie en foutcorrectie.

const meten: Lesson = {
  id: 'in-meten',
  title: 'Informatie meten',
  summary: 'Twintig vragen en de bit: hoeveel ja-neevragen heb je nodig?',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Twintig vragen',
      body: `Ken je het spel? Iemand neemt iets in gedachten, en jij mag twintig vragen stellen die alleen met ja of nee beantwoord worden. Verrassend vaak lukt het.

Dat is geen toeval. Met goede vragen kun je met twintig antwoorden meer dan een **miljoen** dingen uit elkaar houden. In deze les zie je waarom, en meteen ook hoe je informatie meet.`,
    },
    {
      kind: 'learn',
      title: 'Steeds de helft weg',
      body: `Kies hieronder een geheim getal en stel de vragen. Elke vraag verdeelt wat over is in twee gelijke helften. Wat het antwoord ook is: de helft valt af.

Kijk ook naar de rij enen en nullen die ontstaat. Dat is een code voor jouw getal.`,
      widget: { type: 'jaennee', props: { n0: 16 } },
    },
    {
      kind: 'input',
      question: 'Hoeveel vragen heb je nodig bij $64$ getallen, als je steeds halveert?',
      mode: 'number',
      answer: 6,
      explain: '$64 \\to 32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1$. Dat zijn zes halveringen.',
    },
    {
      kind: 'choice',
      question: 'Iemand heeft een getal van $1$ tot en met $16$ in gedachten. Wat is de beste eerste vraag?',
      options: [
        { text: 'Is het groter dan $8$?', correct: true, why: 'Wat het antwoord ook is, er blijven er precies $8$ over.' },
        { text: 'Is het $7$?', why: 'Bij ja heb je geluk, maar bijna altijd is het nee. Dan zijn er nog $15$ over.' },
        { text: 'Is het groter dan $12$?', why: 'Bij nee houd je er $12$ over. Een vraag die eerlijk halveert, is in het slechtste geval beter.' },
      ],
      explain: 'Een goede vraag is een vraag waarvan je het antwoord **niet** ziet aankomen: ja en nee even waarschijnlijk.',
    },
    {
      kind: 'learn',
      title: 'De bit',
      body: `Eén antwoord op een eerlijke ja-neevraag is één **bit** informatie. Je schrijft het als $1$ of $0$.

- $1$ bit: $2$ mogelijkheden
- $2$ bits: $2 \\cdot 2 = 4$ mogelijkheden
- $3$ bits: $2 \\cdot 2 \\cdot 2 = 8$ mogelijkheden

Met $k$ bits onderscheid je $2^k$ mogelijkheden. Bij twintig vragen: $2^{20} = 1\\,048\\,576$. Daar is het miljoen.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel verschillende dingen kun je onderscheiden met $5$ bits?',
      mode: 'number',
      answer: 32,
      explain: '$2^5 = 32$. Ruim genoeg voor de $26$ letters van het alfabet.',
    },
    {
      kind: 'learn',
      title: 'Terugrekenen met de logaritme',
      body: `Vaak wil je het andersom weten: er zijn $N$ mogelijkheden, hoeveel bits zijn er nodig? Dan zoek je het getal $k$ met $2^k = N$. Dat getal heet $\\log_2 N$.

Je kunt het lezen als: **hoe vaak kun je $N$ halveren tot er $1$ over is?**

$$\\log_2 8 = 3 \\qquad \\log_2 64 = 6$$`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\log_2 32$?',
      mode: 'number',
      answer: 5,
      explain: '$32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1$: vijf keer halveren.',
    },
    {
      kind: 'input',
      question: 'Een getal tussen $1$ en $1000$. Hoeveel ja-neevragen zijn altijd genoeg?',
      mode: 'number',
      answer: 10,
      hint: '$2^9 = 512$ en $2^{10} = 1024$.',
      explain: 'Met $9$ vragen onderscheid je er maar $512$: te weinig. Met $10$ vragen $1024$: genoeg.',
    },
    {
      kind: 'learn',
      title: 'Halve bits bestaan ook',
      body: `Een dobbelsteen heeft $6$ kanten, en $\\log_2 6 \\approx 2{,}58$. Je kunt geen $2{,}58$ vragen stellen: voor één worp heb je er soms $3$ nodig.

Maar neem tien worpen tegelijk. Dat zijn $6^{10} \\approx 60$ miljoen mogelijkheden, en daarvoor zijn $26$ vragen genoeg. Dat is $2{,}6$ per worp. Hoe meer worpen je samen neemt, hoe dichter je bij $2{,}58$ komt.`,
    },
    {
      kind: 'choice',
      question: 'Je hebt $9$ munten. Eén is iets zwaarder. Je hebt een weegschaal met twee schalen. Hoe vaak moet je wegen?',
      options: [
        { text: 'Twee keer', correct: true, why: 'Een weging heeft drie uitkomsten: links zwaarder, rechts zwaarder of gelijk. Leg $3$ tegen $3$: je houdt er $3$ over. Nog eens $1$ tegen $1$, en je weet het.' },
        { text: 'Vier keer, want $\\log_2 9$ is ruim $3$', why: 'Dat geldt voor ja-neevragen. Een weegschaal geeft drie mogelijke antwoorden, dus meer informatie per keer.' },
        { text: 'Acht keer', why: 'Dat krijg je als je de munten één voor één vergelijkt. Het kan veel slimmer.' },
      ],
      explain: 'Twee wegingen geven $3 \\cdot 3 = 9$ verschillende uitkomsten: precies genoeg voor $9$ munten.',
    },
    {
      kind: 'learn',
      title: 'Wachtwoorden',
      body: `Zo meet je ook hoe sterk een wachtwoord is. Kies je elk teken **willekeurig** uit $26$ letters, dan levert elk teken $\\log_2 26 \\approx 4{,}7$ bits op. Bits van losse keuzes mag je optellen.

Elke bit erbij maakt het raden twee keer zo veel werk.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel bits heeft een wachtwoord van $8$ willekeurige kleine letters? Reken met $4{,}7$ bits per letter.',
      mode: 'number',
      answer: '8*4.7',
      tolerance: 0.01,
      explain: '$8 \\cdot 4{,}7 = 37{,}6$ bits.',
    },
    {
      kind: 'choice',
      question: 'Welk wachtwoord is het moeilijkst te raden?',
      options: [
        { text: 'Vier willekeurige woorden uit een lijst van $7776$ woorden', correct: true, why: 'Elk woord geeft $\\log_2 7776 \\approx 12{,}9$ bits. Vier woorden: ruim $51$ bits.' },
        { text: 'Acht willekeurige kleine letters', why: 'Dat is $37{,}6$ bits. Prima, maar $14$ bits minder: ruim $16\\,000$ keer zo snel geraden.' },
        { text: 'Je achternaam met een uitroepteken erachter', why: 'Het ziet er ingewikkeld uit, maar het is geen willekeurige keuze. Een aanvaller probeert zulke patronen als eerste.' },
      ],
      explain: 'Het gaat niet om hoe vreemd een wachtwoord eruitziet, maar om hoeveel mogelijkheden er waren toen je het koos.',
    },
    {
      kind: 'code',
      title: 'Genoeg vragen',
      body: 'Schrijf `vragen(n)`: het kleinste aantal ja-neevragen waarmee je `n` mogelijkheden altijd uit elkaar kunt houden. Gebruik geen logaritme, maar verdubbel tot je genoeg hebt.',
      lang: 'python',
      starter: `def vragen(n):
    aantal = 0
    mogelijk = 1
    # verdubbel 'mogelijk' tot het minstens n is
    return aantal

print(vragen(1000))
`,
      solution: `def vragen(n):
    aantal = 0
    mogelijk = 1
    while mogelijk < n:
        mogelijk = mogelijk * 2
        aantal = aantal + 1
    return aantal

print(vragen(1000))
`,
      tests: [
        { name: '16 mogelijkheden', code: 'assert_equal(vragen(16), 4)' },
        { name: '17 mogelijkheden', code: 'assert_equal(vragen(17), 5)' },
        { name: '1000 mogelijkheden', code: 'assert_equal(vragen(1000), 10)' },
        { name: 'één mogelijkheid', code: 'assert_equal(vragen(1), 0)' },
      ],
      hint: 'Een `while`-lus: zolang `mogelijk < n`, verdubbel je en tel je er één vraag bij.',
      explain: 'Bij één mogelijkheid hoef je niets te vragen: een antwoord dat je al weet, bevat nul bits.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Eén antwoord op een eerlijke ja-neevraag is één **bit**.
- Met $k$ bits onderscheid je $2^k$ mogelijkheden.
- Voor $N$ even waarschijnlijke mogelijkheden heb je $\\log_2 N$ bits nodig: zo vaak kun je $N$ halveren.
- Bits van losse keuzes tel je op.`,
    },
  ],
};

const entropie: Lesson = {
  id: 'in-entropie',
  title: 'Entropie',
  summary: 'Hoe verrassend is een bericht gemiddeld?',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Nieuws of geen nieuws',
      body: `"Vandaag schijnt de zon in de Sahara." Dat wist je al bijna zeker. "Vandaag sneeuwt het in de Sahara." Dát is nieuws.

Beide zinnen zijn ongeveer even lang. Toch vertelt de tweede je veel meer. Informatie zit niet in de lengte van een bericht, maar in hoe **verrassend** het is.`,
    },
    {
      kind: 'learn',
      title: 'Verrassing in getallen',
      body: `Hoe kleiner de kans $p$, hoe groter de verrassing. Claude Shannon gebruikte in $1948$ deze maat:

$$\\text{verrassing} = \\log_2 \\frac{1}{p} \\ \\text{bits}$$

| kans | verrassing |
|---|---|
| $1$ (zeker) | $0$ bits |
| $\\frac12$ | $1$ bit |
| $\\frac14$ | $2$ bits |
| $\\frac18$ | $3$ bits |

Halveer je de kans, dan komt er één bit bij.`,
    },
    {
      kind: 'input',
      question: 'Iets heeft kans $\\frac{1}{16}$. Hoeveel bits verrassing levert het op als het gebeurt?',
      mode: 'number',
      answer: 4,
      explain: '$\\log_2 16 = 4$. Het is net zo verrassend als vier keer kop achter elkaar.',
    },
    {
      kind: 'choice',
      question: 'Welk bericht bevat de meeste informatie?',
      options: [
        { text: 'Je hebt de hoofdprijs gewonnen', correct: true, why: 'De kans is piepklein, dus de verrassing is enorm.' },
        { text: 'Je hebt niets gewonnen', why: 'Dat verwachtte je al: bijna geen informatie.' },
        { text: 'De trekking was op zaterdag, zoals altijd', why: 'Dat stond al vast: nul bits.' },
      ],
      explain: 'Dit gaat over informatie voor iemand die de kansen al kende. Wie niets wist, leert van elk bericht iets.',
    },
    {
      kind: 'learn',
      title: 'Waarom een logaritme?',
      body: `Gooi twee munten. De kans op twee keer kop is $\\frac12 \\cdot \\frac12 = \\frac14$: kansen **vermenigvuldig** je.

Maar verrassing wil je **optellen**: één bit voor de eerste munt en één bit voor de tweede, samen twee. De logaritme doet precies dat. Hij maakt van keer plus:

$$\\log_2 (2 \\cdot 2) = 1 + 1$$`,
    },
    {
      kind: 'learn',
      title: 'Het gemiddelde: entropie',
      body: `In een stad is het weer met deze kansen: zon $\\frac12$, wolken $\\frac14$, regen $\\frac18$, sneeuw $\\frac18$. Hoeveel informatie geeft het weerbericht **gemiddeld**?

Neem van elk soort weer de verrassing, en weeg die met de kans. Het resultaat heet de **entropie**, met symbool $H$:

$$H = \\sum p \\cdot \\log_2 \\frac{1}{p}$$

Het teken $\\sum$ betekent: tel op over alle mogelijkheden.`,
    },
    {
      kind: 'input',
      question: 'Reken uit voor dit weer: $\\frac12 \\cdot 1 + \\frac14 \\cdot 2 + \\frac18 \\cdot 3 + \\frac18 \\cdot 3$.',
      mode: 'number',
      answer: 1.75,
      explain: '$0{,}5 + 0{,}5 + 0{,}375 + 0{,}375 = 1{,}75$ bit per dag. Minder dan de $2$ bits die je bij vier gelijke kansen zou hebben.',
    },
    {
      kind: 'learn',
      title: 'Speel met het weer',
      body: `Verander de kansen. Kun je de entropie tot $2$ bits krijgen? En tot $0$?`,
      widget: { type: 'entropie', props: { mode0: 'weer' } },
    },
    {
      kind: 'choice',
      question: 'Wanneer is de entropie van vier soorten weer het grootst?',
      options: [
        { text: 'Als alle vier even waarschijnlijk zijn', correct: true, why: 'Dan kun je het slechtst voorspellen, dus is elk bericht nieuws: $\\log_2 4 = 2$ bits.' },
        { text: 'Als één soort heel zeldzaam is', why: 'Dat zeldzame weer is erg verrassend, maar het gebeurt bijna nooit. Gemiddeld levert het weinig op.' },
        { text: 'Als het altijd hetzelfde weer is', why: 'Dan weet je het al: de entropie is $0$.' },
      ],
      explain: 'Entropie meet onvoorspelbaarheid. Meer dan $\\log_2 N$ kan het bij $N$ mogelijkheden nooit worden.',
    },
    {
      kind: 'learn',
      title: 'Een oneerlijke munt',
      body: `Een munt heeft maar twee uitkomsten, met kansen $p$ en $1 - p$. Schuif en kijk hoe de entropie verandert.

Bij een munt die in $90\\,\\%$ van de gevallen op kop valt, is de entropie nog maar $0{,}47$ bit. Elke worp vertelt je minder dan een halve bit.`,
      widget: { type: 'entropie', props: { mode0: 'munt' } },
    },
    {
      kind: 'input',
      question: 'Een munt heeft aan beide kanten kop. Wat is de entropie van een worp?',
      mode: 'number',
      answer: 0,
      explain: 'De uitkomst staat vast. Er is geen verrassing, dus $0$ bits.',
    },
    {
      kind: 'learn',
      title: 'Taal zit vol overbodigs',
      body: `Een tekst met $26$ letters en een spatie zou $\\log_2 27 \\approx 4{,}75$ bits per teken bevatten, als alle tekens even vaak voorkwamen en los van elkaar stonden.

Maar na een **q** komt bijna altijd een **u**, en de **e** komt veel vaker voor dan de **x**. Shannon liet mensen in $1951$ letters van een Engelse tekst raden. Uit hoe vaak dat lukte, schatte hij de echte entropie op ongeveer **één bit per letter**.`,
    },
    {
      kind: 'choice',
      question: 'J_ k_nt d_t w__rsch_jnl_jk g_w__n l_z_n. Waarom lukt dat?',
      options: [
        { text: 'Taal bevat meer letters dan er informatie is, dus er kan wat weg', correct: true, why: 'De weggelaten letters kon je voorspellen uit de rest. Ze voegden dus weinig informatie toe.' },
        { text: 'Klinkers betekenen niets', why: 'Soms wel: boom en been verschillen alleen in hun klinkers. Je raadt ze uit de omgeving.' },
        { text: 'Omdat de zin kort is', why: 'Bij een langere tekst gaat het juist makkelijker: dan is er meer omgeving om uit te raden.' },
      ],
      explain: 'Dat overbodige deel heet **redundantie**. Het is handig bij een tikfout, en het is precies wat compressie weghaalt.',
    },
    {
      kind: 'code',
      title: 'Entropie uitrekenen',
      body: 'Schrijf `entropie(kansen)`. Een kans van $0$ telt niet mee: die gebeurt nooit. Gebruik `log2(1 / p)`.',
      lang: 'python',
      starter: `from math import log2

def entropie(kansen):
    som = 0.0
    for p in kansen:
        som += log2(1 / p)
    return som

print(entropie([0.5, 0.25, 0.125, 0.125]))
`,
      solution: `from math import log2

def entropie(kansen):
    som = 0.0
    for p in kansen:
        if p > 0:
            som += p * log2(1 / p)
    return som

print(entropie([0.5, 0.25, 0.125, 0.125]))
`,
      tests: [
        { name: 'eerlijke munt', code: 'assert_equal(entropie([0.5, 0.5]), 1.0)' },
        { name: 'het weer', code: 'assert_equal(entropie([0.5, 0.25, 0.125, 0.125]), 1.75)' },
        { name: 'kans nul telt niet mee', code: 'assert_equal(entropie([1.0, 0.0]), 0.0)' },
        { name: 'oneerlijke munt', code: 'assert abs(entropie([0.9, 0.1]) - 0.469) < 0.001' },
      ],
      hint: 'Er ontbreken twee dingen: het gewicht `p` voor de logaritme, en een `if` die kans nul overslaat.',
      explain: 'De begincode telde de verrassingen op zonder ze met de kans te wegen.',
    },
    {
      kind: 'choice',
      question: 'Een bladzijde met volstrekt willekeurige letters heeft een hogere entropie dan een gedicht. Wat zegt dat?',
      options: [
        { text: 'Entropie meet onvoorspelbaarheid, niet betekenis', correct: true, why: 'Willekeurige letters zijn het moeilijkst te voorspellen. Dat ze niets betekenen, speelt geen rol.' },
        { text: 'Willekeurige letters zijn waardevoller', why: 'Waarde of betekenis zit niet in deze maat. Shannon liet die er bewust buiten.' },
        { text: 'Dat kan niet kloppen', why: 'Toch wel: in een gedicht kun je veel letters raden, in willekeurige letters niet.' },
      ],
      explain: 'Voor een telefoonmaatschappij maakt het niet uit wat je zegt, wel hoeveel bits ervoor nodig zijn.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **verrassing** van iets met kans $p$ is $\\log_2 \\frac1p$ bits.
- **Entropie** is de gemiddelde verrassing: $H = \\sum p \\log_2 \\frac1p$.
- Ze is het grootst als alles even waarschijnlijk is, en $0$ als de uitkomst vaststaat.
- Taal heeft veel **redundantie**. In de volgende les haal je die eruit.`,
    },
  ],
};

const huffman: Lesson = {
  id: 'in-huffman',
  title: 'Compressie zonder verlies',
  summary: 'Huffmancodes: korte codes voor tekens die vaak voorkomen.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'De truc van de telegraaf',
      body: `In morsecode is de **E** één punt, en de **Q** twee strepen, een punt en een streep. Dat is geen toeval: de E komt vaak voor, de Q bijna nooit.

Korte codes voor wat vaak voorkomt, lange codes voor wat zeldzaam is. Zo wordt het hele bericht korter. Dat is **compressie zonder verlies**: je krijgt later precies hetzelfde bericht terug.`,
    },
    {
      kind: 'learn',
      title: 'Een probleem: waar houdt een letter op?',
      body: `Stel dat je deze codes kiest: A = $0$, B = $1$, C = $01$. Nu ontvang je $01$. Is dat "AB" of "C"? Je kunt het niet weten.

Morse lost dat op met pauzes. Een computer heeft geen pauzes, alleen enen en nullen. Daarom geldt een regel: **geen enkele code mag het begin zijn van een andere code**. Zo'n code heet **prefixvrij**.`,
    },
    {
      kind: 'choice',
      question: 'Welke codes voor A, B en C zijn prefixvrij?',
      options: [
        { text: '$0$, $10$, $11$', correct: true, why: 'Geen van de drie is het begin van een andere.' },
        { text: '$0$, $01$, $11$', why: '$0$ is het begin van $01$. Na een $0$ weet je niet of de letter al af is.' },
        { text: '$1$, $10$, $100$', why: '$1$ is het begin van beide andere codes.' },
      ],
      explain: 'Bij een prefixvrije code weet je bij elke bit zeker of een letter af is.',
    },
    {
      kind: 'input',
      question: 'Met A $= 0$, N $= 10$ en B $= 11$: welke letters staan er in $110100$?',
      mode: 'text',
      answer: ['BANA'],
      explain: '$11 \\mid 0 \\mid 10 \\mid 0$, dus B, A, N, A. Je leest van links naar rechts en knipt zodra een code klopt.',
    },
    {
      kind: 'learn',
      title: 'Huffmans recept',
      body: `Hoe vind je de **beste** prefixvrije code? David Huffman was in $1951$ student toen zijn docent die vraag als opdracht gaf, zonder te zeggen dat niemand het antwoord wist. Huffman vond het:

1. Tel hoe vaak elke letter voorkomt.
2. Voeg de twee kleinste getallen samen tot één.
3. Herhaal tot er één stuk over is.

Probeer het met BANAAN.`,
      widget: { type: 'huffman', props: { text0: 'BANAAN' } },
    },
    {
      kind: 'input',
      question: 'De code van A is $1$ bit, die van N en B zijn $2$ bits. Hoeveel bits kost BANAAN: drie keer A, twee keer N, één keer B?',
      mode: 'number',
      answer: 9,
      explain: '$3 \\cdot 1 + 2 \\cdot 2 + 1 \\cdot 2 = 9$ bits. Als gewone tekst, met $8$ bits per letter, waren het er $48$.',
    },
    {
      kind: 'choice',
      question: 'In ABRACADABRA komt A $5$ keer voor, B en R $2$ keer, C en D $1$ keer. Wat voeg je als eerste samen?',
      options: [
        { text: 'C en D', correct: true, why: 'Dat zijn de twee kleinste getallen. Zij belanden het diepst in de boom en krijgen lange codes.' },
        { text: 'A en B', why: 'De A komt juist vaak voor. Die wil je zo laat mogelijk samenvoegen, zodat hij een korte code krijgt.' },
        { text: 'B en R', why: 'Er zijn twee nog kleinere getallen.' },
      ],
      explain: 'Elke keer dat een letter wordt samengevoegd, krijgt zijn code er één bit bij. Zeldzame letters kunnen dat het best hebben.',
    },
    {
      kind: 'learn',
      title: 'Bouw de boom',
      body: `Hieronder staat ABRACADABRA. Klik de boom stap voor stap bij elkaar. Typ daarna je eigen naam of een zin.`,
      widget: { type: 'huffman', props: { text0: 'ABRACADABRA' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel bits heeft ABRACADABRA met Huffman volgens de figuur?',
      mode: 'number',
      answer: 23,
      explain: '$5 \\cdot 1 + 6 \\cdot 3 = 23$. Met een vaste lengte van $3$ bits per letter waren het er $33$.',
    },
    {
      kind: 'learn',
      title: 'De bodem is de entropie',
      body: `Kan het nog korter? Bijna niet. De entropie van de letters in ABRACADABRA is $2{,}04$ bits per letter. Voor $11$ letters is dat $22{,}4$ bits.

Shannon bewees dat geen enkele code die elke letter los codeert daar gemiddeld onder kan komen. Huffman zit er altijd minder dan één bit per letter boven. Entropie is dus niet zomaar een getal: het is de **bodem** van compressie.`,
    },
    {
      kind: 'choice',
      question: 'Iemand verkoopt een programma dat **elk** bestand kleiner maakt, zonder verlies. Kan dat?',
      options: [
        { text: 'Nee: er zijn te weinig korte bestanden om alle lange een eigen plek te geven', correct: true, why: 'Er zijn $2^n$ bestanden van $n$ bits, maar samen maar $2^n - 1$ kortere. Minstens twee bestanden krijgen dan dezelfde korte versie, en die kun je niet meer uit elkaar houden.' },
        { text: 'Ja, als de computer snel genoeg is', why: 'Snelheid helpt niet. Het is een telprobleem.' },
        { text: 'Ja, zip doet dat al', why: 'Probeer een zip-bestand nog eens te zippen: het wordt niet kleiner, meestal zelfs iets groter.' },
      ],
      explain: 'Compressie werkt doordat echte bestanden niet willekeurig zijn. Wat veel voorkomt wordt korter, en iets zeldzaams wordt langer.',
    },
    {
      kind: 'learn',
      title: 'Herhaling opzoeken',
      body: `Huffman kijkt naar losse letters. Vaak herhalen zich hele stukken. In $1977$ bedachten Abraham Lempel en Jacob Ziv een slimme manier: schrijf bij een herhaling alleen op **hoe ver terug** het staat en **hoe lang** het is.

"de kat ziet de kat" wordt zoiets als: de kat ziet (ga $12$ terug, neem er $6$).

ZIP-bestanden en PNG-plaatjes doen allebei: eerst herhalingen zoeken, dan Huffman.`,
    },
    {
      kind: 'code',
      title: 'Tellen in plaats van herhalen',
      body: 'De eenvoudigste vorm: tel hoe vaak een teken achter elkaar staat. Schrijf `reeksen(tekst)`, zodat `\'AAAB\'` de lijst `[(\'A\', 3), (\'B\', 1)]` geeft.',
      lang: 'python',
      starter: `def reeksen(tekst):
    uit = []
    for teken in tekst:
        # is het hetzelfde teken als de vorige keer? tel dan op
        uit.append((teken, 1))
    return uit

print(reeksen('AAAB'))
`,
      solution: `def reeksen(tekst):
    uit = []
    for teken in tekst:
        if uit and uit[-1][0] == teken:
            uit[-1] = (teken, uit[-1][1] + 1)
        else:
            uit.append((teken, 1))
    return uit

print(reeksen('AAAB'))
`,
      tests: [
        { name: 'AAAB', code: "assert_equal(reeksen('AAAB'), [('A', 3), ('B', 1)])" },
        { name: 'terugkerend teken', code: "assert_equal(reeksen('WWZWW'), [('W', 2), ('Z', 1), ('W', 2)])" },
        { name: 'lege tekst', code: "assert_equal(reeksen(''), [])" },
      ],
      hint: '`uit[-1]` is het laatste paar. Kijk eerst of `uit` niet leeg is.',
      explain: 'Goed voor een fax met lange witte stukken. Voor gewone tekst is het juist slecht: daar staan zelden drie dezelfde letters achter elkaar.',
    },
    {
      kind: 'code',
      title: 'Huffman zonder boom',
      body: 'Elke samenvoeging geeft alle letters eronder één bit extra. Het totale aantal bits is dus de **som van alle samengevoegde getallen**. Voor BANAAN: $1 + 2 = 3$ en $3 + 3 = 6$, samen $9$. Schrijf `huffman_bits(tekst)`.',
      lang: 'python',
      starter: `import heapq
from collections import Counter

def huffman_bits(tekst):
    stapel = list(Counter(tekst).values())
    heapq.heapify(stapel)      # de kleinste ligt nu bovenop
    totaal = 0
    while len(stapel) > 1:
        a = heapq.heappop(stapel)
        b = heapq.heappop(stapel)
        # leg de som terug en tel hem bij totaal op
    return totaal

print(huffman_bits('BANAAN'))
`,
      solution: `import heapq
from collections import Counter

def huffman_bits(tekst):
    stapel = list(Counter(tekst).values())
    heapq.heapify(stapel)      # de kleinste ligt nu bovenop
    totaal = 0
    while len(stapel) > 1:
        a = heapq.heappop(stapel)
        b = heapq.heappop(stapel)
        heapq.heappush(stapel, a + b)
        totaal += a + b
    return totaal

print(huffman_bits('BANAAN'))
`,
      tests: [
        { name: 'BANAAN', code: "assert_equal(huffman_bits('BANAAN'), 9)" },
        { name: 'ABRACADABRA', code: "assert_equal(huffman_bits('ABRACADABRA'), 23)" },
        { name: 'MISSISSIPPI', code: "assert_equal(huffman_bits('MISSISSIPPI'), 21)" },
      ],
      hint: 'Twee regels: `heapq.heappush(stapel, a + b)` en `totaal += a + b`.',
      explain: 'Een heap geeft steeds snel het kleinste getal. Huffman is een gretig algoritme: steeds de beste stap van dit moment, en hier levert dat ook echt het beste eindresultaat op.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Geef vaak voorkomende tekens een **korte** code en zeldzame een lange.
- Bij een **prefixvrije** code is geen code het begin van een andere, dus je hebt geen pauzes nodig.
- **Huffman**: voeg steeds de twee kleinste samen. Dat geeft de beste code per letter.
- De **entropie** is de bodem. Niet elk bestand kan kleiner.`,
    },
  ],
};

const verlies: Lesson = {
  id: 'in-verlies',
  title: 'Compressie met verlies',
  summary: 'Wat JPEG en MP3 weglaten zonder dat je het merkt.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een foto is groot',
      body: `Een foto van $12$ megapixel bestaat uit $12$ miljoen beeldpunten. Elk punt heeft drie getallen nodig, voor rood, groen en blauw, van elk $1$ byte.

Toch is zo'n foto op je telefoon vaak maar een paar megabyte. Met Huffman alleen lukt dat niet. Er moet iets **weg**.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel megabyte is een foto van $12$ miljoen punten met $3$ bytes per punt?',
      mode: 'number',
      answer: 36,
      unit: 'MB',
      explain: '$12 \\cdot 3 = 36$ miljoen bytes, dus $36$ MB.',
    },
    {
      kind: 'learn',
      title: 'Wat je oog niet ziet',
      body: `Compressie **met verlies** gooit informatie weg die je toch niet opmerkt. Voor foto's gebruikt JPEG ($1992$) twee zwakke plekken van je oog:

- je ziet verschil in **helderheid** veel scherper dan verschil in **kleur**;
- je ziet kleine fouten in heel **fijne** details nauwelijks.`,
    },
    {
      kind: 'learn',
      title: 'Kleur mag grover',
      body: `Reken rood, groen en blauw eerst om naar één getal voor helderheid en twee voor kleur. Dat zijn er nog steeds drie per punt.

Neem nu een blokje van $2$ bij $2$ punten. Bewaar alle $4$ helderheden, maar van elke kleur alleen het gemiddelde: $4 + 1 + 1 = 6$ getallen, in plaats van $12$.`,
    },
    {
      kind: 'choice',
      question: 'Hoeveel scheelt dat grovere bewaren van kleur?',
      options: [
        { text: 'De helft', correct: true, why: 'Van $12$ getallen naar $6$, en bijna niemand ziet het verschil.' },
        { text: 'Een zesde', why: 'Er blijven $6$ van de $12$ getallen over: dat is de helft.' },
        { text: 'Niets, want helderheid blijft gelijk', why: 'De helderheid blijft gelijk, maar van de kleur gooi je drie kwart weg.' },
      ],
      explain: 'En dit is nog maar de eerste stap.',
    },
    {
      kind: 'learn',
      title: 'Een blokje als som van golven',
      body: `Daarna knipt JPEG het beeld in blokjes van $8$ bij $8$ punten. Elk blokje schrijf je als een optelsom van $64$ golfpatronen: van heel traag (het hele blokje één tint) tot heel snel (een fijn schaakbord).

In een stuk lucht doen bijna alleen de trage golven mee. Schuif en kijk hoe weinig golven je nodig hebt.`,
      widget: { type: 'golfblok', props: { block0: 'lucht' } },
    },
    {
      kind: 'choice',
      question: 'Je bewaart alle $64$ golven precies. Hoeveel ben je dan kwijt?',
      options: [
        { text: 'Niets: $64$ punten zijn precies terug te rekenen uit $64$ golven', correct: true, why: 'Omrekenen naar golven is alleen een andere manier van opschrijven. Het verlies komt pas als je golven weglaat of afrondt.' },
        { text: 'De snelle details', why: 'Die zitten in de snelle golven, en die heb je nu juist bewaard.' },
        { text: 'De helft', why: 'Je hebt evenveel getallen als waarmee je begon.' },
      ],
      explain: 'Waarom dan omrekenen? Omdat bij een gewone foto de meeste golven **bijna nul** zijn. Die kun je weglaten.',
    },
    {
      kind: 'learn',
      title: 'Wanneer gaat het mis?',
      body: `Probeer nu de rand, het gezicht en de ruis. Een scherpe rand heeft ook snelle golven nodig. Laat je die weg, dan zie je vage strepen naast de rand. Je kent ze misschien van tekst in een slechte JPEG.

Bij ruis doen alle golven evenveel mee: daar valt niets weg te laten.`,
      widget: { type: 'golfblok', props: { block0: 'rand' } },
    },
    {
      kind: 'choice',
      question: 'Welke foto wordt als JPEG het kleinst, bij dezelfde kwaliteit?',
      options: [
        { text: 'Een strakblauwe lucht', correct: true, why: 'Elk blokje is bijna één tint: een paar golven per blokje is genoeg.' },
        { text: 'Een kiezelstrand', why: 'Vol fijne details, dus veel snelle golven.' },
        { text: 'Een scherm met kleine letters', why: 'Overal scherpe randen. Voor zulke beelden is PNG beter: zonder verlies en vaak ook kleiner.' },
      ],
      explain: 'Hoe voorspelbaarder het beeld, hoe minder er te bewaren is. Dat is weer entropie.',
    },
    {
      kind: 'order',
      question: 'Zet de stappen van JPEG in volgorde.',
      items: [
        'Reken om naar helderheid en kleur, en bewaar de kleur grover',
        'Knip het beeld in blokjes van $8$ bij $8$',
        'Schrijf elk blokje als som van golven',
        'Rond de golven af, de snelle het grofst',
        'Pers de overgebleven getallen samen met Huffman',
      ],
      explain: 'Het verlies zit in de eerste en de vierde stap. De laatste stap is zonder verlies.',
    },
    {
      kind: 'code',
      title: 'Afronden met een stap',
      body: 'JPEG deelt elke golf door een stapgrootte en rondt af. Bij het openen vermenigvuldig je weer. Schrijf `inpakken(golven, stap)` en `uitpakken(getallen, stap)`.',
      lang: 'python',
      starter: `def inpakken(golven, stap):
    return [g / stap for g in golven]

def uitpakken(getallen, stap):
    return [n * stap for n in getallen]

klein = inpakken([812, -97, 41, 6, -3, 2], 20)
print(klein, uitpakken(klein, 20))
`,
      solution: `def inpakken(golven, stap):
    return [round(g / stap) for g in golven]

def uitpakken(getallen, stap):
    return [n * stap for n in getallen]

klein = inpakken([812, -97, 41, 6, -3, 2], 20)
print(klein, uitpakken(klein, 20))
`,
      tests: [
        { name: 'kleine golven worden nul', code: 'assert_equal(inpakken([812, -97, 41, 6, -3, 2], 20), [41, -5, 2, 0, 0, 0])' },
        { name: 'terug, met kleine fouten', code: 'assert_equal(uitpakken(inpakken([812, -97, 41, 6, -3, 2], 20), 20), [820, -100, 40, 0, 0, 0])' },
        { name: 'fout is hoogstens een halve stap', code: 'g = [13, 27, -44, 101]\nt = uitpakken(inpakken(g, 8), 8)\nassert all(abs(a - b) <= 4 for a, b in zip(g, t))' },
      ],
      hint: 'Alleen `inpakken` moet anders: zet `round(...)` om de deling.',
      explain: 'Al die nullen achter elkaar zijn een cadeautje voor de laatste stap. De kwaliteitsknop van JPEG is niets anders dan de stapgrootte.',
    },
    {
      kind: 'learn',
      title: 'Geluid: wat je oor niet hoort',
      body: `MP3 doet hetzelfde met geluid. Klinkt er een harde toon, dan hoor je zachte tonen er vlak naast niet. Dat heet **maskering**. Die zachte tonen mogen dus grof bewaard worden, of helemaal weg.

Een cd bewaart $44\\,100$ metingen per seconde, van $16$ bits, voor links én rechts.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel bits per seconde is dat: $44\\,100 \\cdot 16 \\cdot 2$?',
      mode: 'number',
      answer: '44100*16*2',
      explain: '$1\\,411\\,200$ bits per seconde. Een MP3 van $128\\,000$ bits per seconde is $11$ keer zo klein.',
    },
    {
      kind: 'choice',
      question: 'Waarvoor is compressie met verlies ongeschikt?',
      options: [
        { text: 'Een programma of een bankoverzicht', correct: true, why: 'Eén bit anders en het programma loopt vast of het bedrag klopt niet. Daar moet alles precies terugkomen.' },
        { text: 'Een vakantiefoto', why: 'Een kleine afwijking in een kleur zie je niet.' },
        { text: 'Een podcast', why: 'Zolang je de stem goed verstaat, mogen onhoorbare details weg.' },
      ],
      explain: 'Verlies mag alleen als de ontvanger een mens is die het niet merkt.',
    },
    {
      kind: 'choice',
      question: 'Je opent een JPEG, bewerkt hem en slaat hem weer op als JPEG. En dat tien keer. Wat gebeurt er?',
      options: [
        { text: 'De kwaliteit kan elke keer iets verder achteruitgaan', correct: true, why: 'Bij elke keer opslaan wordt er opnieuw afgerond, en wat weg is komt niet terug.' },
        { text: 'Niets: na de eerste keer is alles al afgerond', why: 'Alleen als er niets verandert en alle instellingen gelijk zijn. Na een bewerking worden de golven anders en opnieuw afgerond.' },
        { text: 'Het bestand wordt elke keer de helft kleiner', why: 'De stapgrootte blijft gelijk, dus het bestand blijft ongeveer even groot.' },
      ],
      explain: 'Bewaar daarom het origineel, en maak de JPEG pas als laatste.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Compressie **met verlies** laat weg wat je oog of oor niet opmerkt.
- JPEG bewaart kleur grover, en schrijft blokjes als **som van golven**. De zwakke golven worden nul.
- Het verlies zit in het **afronden**, niet in het omrekenen.
- Voor tekst, programma's en getallen gebruik je altijd compressie zonder verlies.`,
    },
  ],
};

const opsporen: Lesson = {
  id: 'in-opsporen',
  title: 'Fouten opsporen',
  summary: 'Pariteitsbits, de elfproef en het controlegetal in je IBAN.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Er gaat altijd iets mis',
      body: `Een kras op een cd, een storing op de lijn, een tikfout in een rekeningnummer. Bits vallen om en cijfers raken verwisseld.

Bij compressie haalde je alles weg wat overbodig is. Nu doe je het omgekeerde: je voegt juist iets overbodigs **toe**, zo slim dat een fout opvalt.`,
    },
    {
      kind: 'learn',
      title: 'De pariteitsbit',
      body: `Neem zeven bits, bijvoorbeeld $1011001$. Tel de enen: vier. Zet er één bit achter, zodat het totale aantal enen **even** is. Hier is dat een $0$.

De ontvanger telt opnieuw. Is het aantal enen oneven, dan is er onderweg iets omgevallen. Die extra bit heet een **pariteitsbit**.`,
    },
    {
      kind: 'input',
      question: 'Welke pariteitsbit hoort achter $1101000$?',
      mode: 'number',
      answer: 1,
      explain: 'Er zijn drie enen. Met nog een $1$ erbij zijn het er vier: even.',
    },
    {
      kind: 'learn',
      title: 'Laat bits omvallen',
      body: `Tik op één bit en kijk of de fout wordt ontdekt. Laat er daarna nog een omvallen.`,
      widget: { type: 'controlecijfer', props: { mode0: 'pariteit' } },
    },
    {
      kind: 'choice',
      question: 'Welke fouten ziet een pariteitsbit?',
      options: [
        { text: 'Elk oneven aantal omgevallen bits', correct: true, why: 'Elke omgevallen bit wisselt even en oneven. Bij een oneven aantal klopt het niet meer.' },
        { text: 'Alle fouten', why: 'Vallen er twee bits om, dan is het aantal enen weer even. Dat zie je niet.' },
        { text: 'Alleen fouten in de pariteitsbit zelf', why: 'Het maakt niet uit welke bit omvalt. De pariteitsbit telt gewoon mee.' },
      ],
      explain: 'Als fouten zeldzaam zijn, zijn twee fouten tegelijk nog veel zeldzamer. Voor één extra bit is dit een prima controle.',
    },
    {
      kind: 'learn',
      title: 'De streepjescode',
      body: `Op bijna elk product staat een code van $13$ cijfers. Het laatste is een **controlecijfer**. Zo werkt het: vermenigvuldig de cijfers om en om met $1$ en $3$, en tel alles op. De som moet een **tienvoud** zijn.

Waarom die $3$? Zonder gewichten zou je twee verwisselde cijfers nooit zien: de som blijft dan gelijk.`,
    },
    {
      kind: 'input',
      question: 'De eerste twaalf cijfers van een streepjescode geven samen $89$. Het controlecijfer telt één keer mee. Wat moet het zijn?',
      mode: 'number',
      answer: 1,
      explain: '$89 + 1 = 90$, en dat is een tienvoud.',
    },
    {
      kind: 'learn',
      title: 'Maak een tikfout',
      body: `Kies een cijfer en verander het, of wissel het met zijn rechterbuur. Zoek een wissel die **niet** wordt opgemerkt. Er is er in deze code precies één (gelijke buren tellen niet mee).`,
      widget: { type: 'controlecijfer', props: { mode0: 'ean' } },
    },
    {
      kind: 'choice',
      question: 'Waarom ziet de streepjescode de wissel van $3$ en $8$ niet?',
      options: [
        { text: 'De som verandert met twee keer het verschil, en dat is hier $10$', correct: true, why: 'Bij het wisselen gaat het ene cijfer van gewicht $1$ naar $3$ en het andere andersom. De som verandert met $2 \\cdot (8 - 3) = 10$: weer een tienvoud.' },
        { text: 'Omdat $3$ en $8$ er een beetje op elkaar lijken', why: 'Voor een mens misschien, maar de controle rekent alleen.' },
        { text: 'Omdat ze in het midden staan', why: 'De plek maakt niet uit. Alleen het verschil van $5$ telt.' },
      ],
      explain: 'Elke wissel van twee buren die $5$ schelen glipt erdoor, zoals $1$ en $6$, of $2$ en $7$.',
    },
    {
      kind: 'learn',
      title: 'De elfproef',
      body: `Kan het beter? Ja, met $11$ in plaats van $10$. Het burgerservicenummer heeft negen cijfers, met de gewichten $9, 8, 7, 6, 5, 4, 3, 2$ en $-1$. De som moet deelbaar zijn door $11$. Dat heet de **elfproef**.

Het getal $11$ is een **priemgetal**. Een product is alleen deelbaar door $11$ als een van de factoren dat is. Bij de streepjescode ging het mis doordat $10 = 2 \\cdot 5$: het gewicht leverde de $2$ en het verschil de $5$.`,
    },
    {
      kind: 'input',
      question: 'Test het nummer $111222333$: $9 + 8 + 7 + 12 + 10 + 8 + 9 + 6 - 3$. Wat is de som?',
      mode: 'number',
      answer: 66,
      explain: '$66 = 6 \\cdot 11$, dus het nummer is in orde. Dit is een bekend testnummer, niet van een echt persoon.',
    },
    {
      kind: 'learn',
      title: 'Probeer hem te foppen',
      body: `Verander één cijfer, of wissel twee verschillende buren. Het lukt je niet om ongezien weg te komen. Pas bij twee veranderingen kan het misgaan.`,
      widget: { type: 'controlecijfer', props: { mode0: 'elf' } },
    },
    {
      kind: 'choice',
      question: 'Een willekeurig getal van negen cijfers. Hoe groot is ongeveer de kans dat het toevallig door de elfproef komt?',
      options: [
        { text: '$1$ op $11$', correct: true, why: 'Er zijn elf mogelijke resten, en maar één daarvan is goed.' },
        { text: '$1$ op $9$', why: 'Het aantal cijfers doet er niet toe, het aantal mogelijke resten wel.' },
        { text: 'Nul', why: 'Een controlegetal kan nooit alles zien. Het maakt fouten alleen onwaarschijnlijk.' },
      ],
      explain: 'Wil je meer zekerheid, dan heb je een groter getal nodig om door te delen.',
    },
    {
      kind: 'learn',
      title: 'Je IBAN',
      body: `De twee cijfers na de landcode, zoals $91$ in NL**91**, zijn het controlegetal. De controle gaat zo:

1. zet de eerste vier tekens achteraan;
2. vervang letters door getallen: A $= 10$, B $= 11$, …, Z $= 35$;
3. deel door $97$: de rest moet $1$ zijn.

$97$ is het grootste priemgetal onder de honderd. Een willekeurige fout glipt er maar in ongeveer $1$ op de $97$ gevallen doorheen.`,
    },
    {
      kind: 'code',
      title: 'Streepjescode controleren',
      body: 'Schrijf `streepjescode_ok(code)`. `code` is een tekst van $13$ cijfers. De gewichten zijn om en om $1$ en $3$, en de som moet een tienvoud zijn.',
      lang: 'python',
      starter: `def streepjescode_ok(code):
    som = 0
    for i, cijfer in enumerate(code):
        gewicht = 1
        som += gewicht * int(cijfer)
    return som % 10 == 0

print(streepjescode_ok('4006381333931'))
`,
      solution: `def streepjescode_ok(code):
    som = 0
    for i, cijfer in enumerate(code):
        gewicht = 3 if i % 2 == 1 else 1
        som += gewicht * int(cijfer)
    return som % 10 == 0

print(streepjescode_ok('4006381333931'))
`,
      tests: [
        { name: 'geldige code', code: "assert_equal(streepjescode_ok('4006381333931'), True)" },
        { name: 'één cijfer fout', code: "assert_equal(streepjescode_ok('4006381333941'), False)" },
        { name: 'wissel die wel opvalt', code: "assert_equal(streepjescode_ok('4060381333931'), False)" },
        { name: 'wissel van 3 en 8 glipt erdoor', code: "assert_equal(streepjescode_ok('4006831333931'), True)" },
      ],
      hint: 'Python telt vanaf nul: de cijfers met oneven `i` krijgen gewicht $3$.',
      explain: 'De kassa doet dit bij elke piep. Klopt het niet, dan hoor je geen piep en moet het product nog een keer langs de scanner.',
    },
    {
      kind: 'code',
      title: 'IBAN controleren',
      body: 'Schrijf `iban_ok(iban)`. Handig: `int(\'A\', 36)` is $10$ en `int(\'Z\', 36)` is $35$, en voor een cijfer krijg je gewoon het cijfer.',
      lang: 'python',
      starter: `def iban_ok(iban):
    iban = iban.replace(' ', '')
    gedraaid = iban          # zet de eerste vier tekens achteraan
    getal = int(''.join(str(int(teken, 36)) for teken in gedraaid))
    return getal % 97 == 1

print(iban_ok('NL91 ABNA 0417 1643 00'))
`,
      solution: `def iban_ok(iban):
    iban = iban.replace(' ', '')
    gedraaid = iban[4:] + iban[:4]
    getal = int(''.join(str(int(teken, 36)) for teken in gedraaid))
    return getal % 97 == 1

print(iban_ok('NL91 ABNA 0417 1643 00'))
`,
      tests: [
        { name: 'het bekende voorbeeldnummer', code: "assert_equal(iban_ok('NL91 ABNA 0417 1643 00'), True)" },
        { name: 'één cijfer fout', code: "assert_equal(iban_ok('NL91 ABNA 0417 1643 01'), False)" },
        { name: 'twee cijfers verwisseld', code: "assert_equal(iban_ok('NL91 ABNA 0471 1643 00'), False)" },
      ],
      hint: '`iban[4:]` is alles vanaf het vijfde teken, `iban[:4]` zijn de eerste vier.',
      explain: 'Python rekent zonder moeite met een getal van twintig cijfers of meer. In andere talen moet je dat in stukjes doen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Voeg iets overbodigs toe en een fout valt op.
- Een **pariteitsbit** ziet elk oneven aantal omgevallen bits.
- De **elfproef** ziet elke fout in één cijfer en elke wissel van twee verschillende buren, doordat $11$ een priemgetal is.
- Een controlegetal zegt dat er iets mis is, niet **waar**. In de volgende les los je dat op.`,
    },
  ],
};

const herstellen: Lesson = {
  id: 'in-herstellen',
  title: 'Fouten herstellen',
  summary: 'Hammingcodes: een bericht dat zichzelf repareert.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Opnieuw vragen kan niet altijd',
      body: `Ontdekt de kassa een fout, dan scan je het product nog een keer. Maar wat als dat niet kan? Een bekraste cd kun je niet vragen het nog eens te zeggen. Een ruimtesonde bij Saturnus heeft ruim een uur nodig om je vraag te horen, en nog een uur om te antwoorden.

Dan moet het bericht zichzelf kunnen **repareren**.`,
    },
    {
      kind: 'learn',
      title: 'Zeg alles drie keer',
      body: `Het eenvoudigste idee: stuur elke bit drie keer. Een $1$ wordt $111$ en een $0$ wordt $000$. De ontvanger kijkt wat het vaakst voorkomt.

Krijg je $101$, dan was het waarschijnlijk $111$: er hoeft maar één bit om te vallen, tegen twee bij $000$.`,
    },
    {
      kind: 'input',
      question: 'Je ontvangt $001$. Welke bit werd er waarschijnlijk gestuurd?',
      mode: 'number',
      answer: 0,
      explain: 'Er zijn twee nullen en één $1$. De meerderheid wint: $000$, dus een $0$.',
    },
    {
      kind: 'choice',
      question: 'Wat is het grootste nadeel van drie keer herhalen?',
      options: [
        { text: 'Het bericht wordt drie keer zo lang', correct: true, why: 'Voor elke bit bericht stuur je er twee extra. Dat is erg duur.' },
        { text: 'Eén omgevallen bit maakt het bericht al kapot', why: 'Juist niet: één fout per drietal wordt hersteld.' },
        { text: 'De ontvanger weet niet wat er gestuurd is', why: 'De meerderheid vertelt het, zolang er per drietal hoogstens één bit omvalt.' },
      ],
      explain: 'De vraag van deze les: kan het met minder extra bits?',
    },
    {
      kind: 'learn',
      title: 'De kaartentruc',
      body: `Leg zestien kaarten in een vierkant, sommige met de blauwe kant boven. Voeg nu een rij en een kolom toe, zodat er in **elke** rij en elke kolom een even aantal blauwe kaarten ligt. Draai je om, laat iemand één kaart omkeren, en jij wijst hem aan.

Probeer het. Waar kruisen de oneven rij en de oneven kolom?`,
      widget: { type: 'kaartenrooster', props: {} },
    },
    {
      kind: 'input',
      question: 'Voor $16$ kaarten bericht leg je er $9$ bij. Hoeveel procent van alle kaarten is dan bericht?',
      mode: 'number',
      answer: 64,
      unit: '%',
      explain: '$\\frac{16}{25} = 64\\,\\%$. Bij drie keer herhalen was het maar $33\\,\\%$, en beide herstellen één fout.',
    },
    {
      kind: 'learn',
      title: 'Hammings ergernis',
      body: `Richard Hamming werkte rond $1947$ bij Bell Labs met een computer die in het weekend zonder toezicht draaide. Vond de machine een fout in de invoer, dan sloeg hij de klus over. Twee weekenden achter elkaar was zijn werk voor niets.

"Als de machine een fout kan ontdekken," dacht hij, "waarom kan ze dan niet uitzoeken waar hij zit, en hem herstellen?" In $1950$ publiceerde hij zijn antwoord.`,
    },
    {
      kind: 'learn',
      title: 'Drie kringen',
      body: `Zet vier bits bericht in de overlappingen van drie kringen. Vul daarna in elke kring één blauwe controlebit in, zo dat elke kring een **even** aantal enen heeft.

Tik op een bit om hem te laten omvallen. Welke kringen worden rood? Probeer alle zeven bits: elke bit geeft een andere combinatie.`,
      widget: { type: 'hamming', props: {} },
    },
    {
      kind: 'choice',
      question: 'Alle drie de kringen zijn rood. Welke bit is omgevallen?',
      options: [
        { text: 'De bit in het midden, die in alle drie de kringen ligt', correct: true, why: 'Alleen die bit verandert de telling in alle kringen tegelijk.' },
        { text: 'Een van de blauwe controlebits', why: 'Een controlebit ligt in maar één kring, dus dan was er één kring rood.' },
        { text: 'Dat kun je niet weten', why: 'Ga ervan uit dat er één bit omviel. Dan is er maar één kandidaat.' },
      ],
      explain: 'Drie kringen, elk goed of fout: $2^3 = 8$ combinaties. Zeven voor de zeven bits, en één voor "alles in orde". Het past precies.',
    },
    {
      kind: 'learn',
      title: 'De fout wijst zichzelf aan',
      body: `Er zit nog iets moois in. Geef de bits de nummers $1$ tot en met $7$, en de kringen de getallen $1$, $2$ en $4$. Een bit ligt in de kringen die samen zijn nummer vormen:

- bit $5 = 4 + 1$ ligt in kring $4$ en kring $1$;
- bit $7 = 4 + 2 + 1$ ligt in alle drie.

Tel de getallen van de rode kringen op, en je hebt het nummer van de foute bit.`,
    },
    {
      kind: 'input',
      question: 'Kring $2$ en kring $4$ zijn rood, kring $1$ klopt. Welke bit moet je omdraaien?',
      mode: 'number',
      answer: 6,
      explain: '$2 + 4 = 6$.',
    },
    {
      kind: 'choice',
      question: 'Er vallen **twee** bits om. Wat doet de Hammingcode met zeven bits?',
      options: [
        { text: 'Hij wijst een verkeerde bit aan en maakt het erger', correct: true, why: 'De rode kringen passen bij één andere bit. Die wordt omgedraaid, en nu zijn er drie fouten. Probeer het in de figuur.' },
        { text: 'Hij herstelt ze allebei', why: 'Met drie kringen is er alleen ruimte voor één fout.' },
        { text: 'Hij merkt niets', why: 'Er wordt altijd minstens één kring rood. Hij merkt het wel, maar trekt de verkeerde conclusie.' },
      ],
      explain: 'Een code belooft alleen iets als er niet te veel fouten zijn. Vaak voegt men nog één pariteitsbit toe, om twee fouten in elk geval te herkennen.',
    },
    {
      kind: 'learn',
      title: 'Ruimte tussen de woorden',
      body: `Waarom werkt het? Van alle $2^7 = 128$ rijtjes van zeven bits zijn er maar $2^4 = 16$ geldig. Die zestien liggen ver uit elkaar: om van het ene naar het andere te komen, moet je minstens **drie** bits omdraaien.

Valt er één bit om, dan ben je nog maar één stap van het goede woord, en minstens twee van elk ander. Je kiest gewoon het dichtstbijzijnde. Dat aantal stappen heet de **Hammingafstand**.`,
    },
    {
      kind: 'input',
      question: 'Bij een andere code verschillen geldige woorden altijd in minstens $5$ bits. Hoeveel fouten kun je altijd herstellen?',
      mode: 'number',
      answer: 2,
      hint: 'Na de fouten moet je nog steeds dichter bij het goede woord zijn dan bij elk ander.',
      explain: 'Na twee fouten ben je twee stappen van het goede woord en minstens drie van elk ander. Bij drie fouten kan een ander woord dichterbij zijn.',
    },
    {
      kind: 'code',
      title: 'De foute bit vinden',
      body: 'Met een truc is het één regel. Neem de nummers van alle bits die $1$ zijn en combineer ze met `^` (de exclusieve of). Een kring met een even aantal enen valt dan weg. Komt er $0$ uit, dan klopt alles; anders is het het nummer van de foute bit. Schrijf `foute_bit(bits)`.',
      lang: 'python',
      starter: `def foute_bit(bits):
    uit = 0
    for nummer, bit in enumerate(bits, start=1):
        # doe uit = uit ^ nummer, maar alleen als de bit 1 is
        pass
    return uit

print(foute_bit([0, 1, 1, 0, 0, 1, 1]))
`,
      solution: `def foute_bit(bits):
    uit = 0
    for nummer, bit in enumerate(bits, start=1):
        if bit == 1:
            uit = uit ^ nummer
    return uit

print(foute_bit([0, 1, 1, 0, 0, 1, 1]))
`,
      tests: [
        { name: 'geldig woord', code: 'assert_equal(foute_bit([0, 1, 1, 0, 0, 1, 1]), 0)' },
        { name: 'bit 5 omgevallen', code: 'assert_equal(foute_bit([0, 1, 1, 0, 1, 1, 1]), 5)' },
        { name: 'elke bit wordt gevonden', code: 'for k in range(7):\n    w = [0, 1, 1, 0, 0, 1, 1]\n    w[k] = 1 - w[k]\n    assert_equal(foute_bit(w), k + 1)' },
      ],
      hint: 'Vervang `pass` door een `if bit == 1:` met daaronder `uit = uit ^ nummer`.',
      explain: '`^` telt per kring of het aantal enen even of oneven is. Precies de drie kringen, in één keer.',
    },
    {
      kind: 'learn',
      title: 'QR-codes en krassen',
      body: `Een kras maakt niet één bit kapot, maar een heel stuk achter elkaar. Daarvoor gebruiken cd's, dvd's en QR-codes **Reed–Solomoncodes** ($1960$). Die rekenen niet met losse bits maar met groepjes, en gebruiken veeltermen: door genoeg punten van een kromme kun je de rest terugrekenen.

Een QR-code op de hoogste stand kan ongeveer $30\\,\\%$ schade hebben.`,
    },
    {
      kind: 'choice',
      question: 'Er staat een logo midden in een QR-code, en hij werkt toch. Hoe kan dat?',
      options: [
        { text: 'De scanner ziet het logo als schade en herstelt die', correct: true, why: 'De foutcorrectie rekent de bedekte blokjes terug uit de rest.' },
        { text: 'In het midden van een QR-code staat nooit informatie', why: 'Daar staat gewoon data. Alleen de hoekvierkanten en een paar vaste lijnen zijn bijzonder.' },
        { text: 'De telefoon zoekt de code op internet op', why: 'Het lezen gebeurt helemaal op je telefoon, ook zonder internet.' },
      ],
      explain: 'Er blijft dan wel minder reserve over voor een echte kras of vlek.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Drie keer herhalen herstelt één fout per drietal, maar is duur.
- Controles die elkaar **kruisen**, wijzen aan waar de fout zit.
- De **Hammingcode** beschermt $4$ bits met $3$ controlebits. De rode kringen vormen samen het nummer van de foute bit.
- Liggen geldige woorden minstens $3$ stappen uit elkaar, dan kun je één fout herstellen; bij $5$ stappen twee.`,
    },
  ],
};

const grens: Lesson = {
  id: 'in-shannon',
  title: 'De grens van Shannon',
  summary: 'Hoe snel je hooguit betrouwbaar kunt communiceren over een kanaal met ruis.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een plaatje door de storing',
      body: `Hieronder gaat een plaatje door een kanaal met ruis: elke bit valt om met een kans die je zelf kiest. Vergelijk de codes. Let op twee dingen: hoeveel er fout blijft, en hoeveel bits je moest versturen.`,
      widget: { type: 'ruiskanaal', props: { mode0: 'beeld' } },
    },
    {
      kind: 'input',
      question: 'De **snelheid** van een code is het aantal bits bericht gedeeld door het aantal verstuurde bits. Wat is de snelheid van $5$ keer herhalen?',
      mode: 'number',
      answer: '1/5',
      explain: 'Voor elke bit bericht verstuur je er vijf: $\\frac15$.',
    },
    {
      kind: 'learn',
      title: 'Hoe goed werkt herhalen?',
      body: `Elke bit valt om met kans $0{,}1$. Bij drie keer herhalen gaat het mis als er twee of drie omvallen:

$$3 \\cdot 0{,}1^2 \\cdot 0{,}9 + 0{,}1^3$$

De $3$ staat er omdat er drie manieren zijn om twee van de drie bits te kiezen.`,
    },
    {
      kind: 'input',
      question: 'Reken die kans uit.',
      mode: 'number',
      answer: 0.028,
      tolerance: 0.01,
      explain: '$0{,}027 + 0{,}001 = 0{,}028$. Van $10\\,\\%$ fouten naar $2{,}8\\,\\%$.',
    },
    {
      kind: 'learn',
      title: 'Betrouwbaar, maar steeds trager',
      body: `Vaker herhalen helpt, maar kijk wat het kost:

| herhalen | kans op een fout | snelheid |
|---|---|---|
| $1\\times$ | $10\\,\\%$ | $1$ |
| $3\\times$ | $2{,}8\\,\\%$ | $\\frac13$ |
| $5\\times$ | $0{,}86\\,\\%$ | $\\frac15$ |
| $7\\times$ | $0{,}27\\,\\%$ | $\\frac17$ |

Wil je bijna nooit een fout, dan zakt de snelheid naar nul.`,
    },
    {
      kind: 'choice',
      question: 'Wat dacht men vóór $1948$ over een kanaal met ruis?',
      options: [
        { text: 'Bijna foutloos versturen kan alleen als je steeds trager wordt', correct: true, why: 'Dat leek logisch, want bij herhalen is het zo.' },
        { text: 'Fouten zijn altijd te voorkomen met een sterker signaal', why: 'Dat helpt, maar er blijft altijd wat ruis over.' },
        { text: 'Ruis bestaat niet bij digitale signalen', why: 'Ook telegrafen hadden last van storing.' },
      ],
      explain: 'Claude Shannon liet zien dat deze gedachte **fout** is. Dat was een schok.',
    },
    {
      kind: 'learn',
      title: 'Shannons verrassing',
      body: `Elk kanaal heeft een vaste **capaciteit** $C$. Blijf je met je snelheid onder $C$, dan bestaan er codes met zo weinig fouten als je maar wilt, **zonder verder te vertragen**. Ga je erboven, dan lukt het nooit.

Schuif de foutkans en kijk waar de codes liggen. Alles in het blauwe gebied is haalbaar.`,
      widget: { type: 'ruiskanaal', props: { mode0: 'grens' } },
    },
    {
      kind: 'learn',
      title: 'De formule',
      body: `Voor een kanaal waarin elke bit omvalt met kans $p$ is

$$C = 1 - H(p)$$

Hier is $H(p)$ de entropie van een munt met kans $p$, uit les twee. Dat is te begrijpen: bij elke bit komt er $H(p)$ bit onzekerheid bij ("viel hij om of niet?"). Die moet je van de volle bit aftrekken. Wat overblijft, is voor jouw bericht.`,
    },
    {
      kind: 'input',
      question: 'Elke bit valt om met kans $\\frac12$. Wat is de capaciteit?',
      mode: 'number',
      answer: 0,
      explain: '$H(\\frac12) = 1$, dus $C = 0$. Wat je ontvangt is een muntworp en heeft niets meer met het bericht te maken.',
    },
    {
      kind: 'input',
      question: 'Voor $p = 0{,}1$ is $H(p) \\approx 0{,}47$. Wat is de capaciteit?',
      mode: 'number',
      answer: 0.53,
      tolerance: 0.01,
      explain: '$1 - 0{,}47 = 0{,}53$. In theorie kan ruim de helft van de bits bericht zijn, en toch bijna foutloos. Vergelijk dat met de $\\frac17$ van zeven keer herhalen.',
    },
    {
      kind: 'choice',
      question: 'Een heel vreemd kanaal draait **elke** bit om, altijd. Wat is de capaciteit?',
      options: [
        { text: '$1$: draai alles weer terug en je hebt het bericht', correct: true, why: 'Er is geen onzekerheid: $H(1) = 0$. Voorspelbare fouten zijn geen probleem.' },
        { text: '$0$: alles is fout', why: 'Alles is fout, maar op een voorspelbare manier. Je kunt het zo herstellen.' },
        { text: '$\\frac12$', why: 'Het ergste kanaal is dat met kans $\\frac12$. Hier weet je precies wat er gebeurt.' },
      ],
      explain: 'Niet fouten zijn het probleem, maar **onzekerheid** over de fouten.',
    },
    {
      kind: 'learn',
      title: 'Waarom het kan: lange blokken',
      body: `Het geheim zit in de lengte. Gooi tien keer met een munt die in $10\\,\\%$ van de gevallen op munt valt. Het kan best gebeuren dat er drie keer munt valt. Gooi je een miljoen keer, dan zijn het er bijna precies $100\\,000$.

Zo ook met ruis: over een lang blok is het **aantal** fouten bijna zeker bekend. Codeer je lange blokken in één keer, dan kun je daar precies op rekenen. Shannon bewees dat zelfs een **willekeurig** gekozen code dan bijna altijd goed is.`,
    },
    {
      kind: 'choice',
      question: 'Shannon bewees dat goede codes bestaan. Waarom had men daar in $1948$ nog weinig aan?',
      options: [
        { text: 'Hij zei niet hoe je er een maakt die je ook snel kunt ontcijferen', correct: true, why: 'Een willekeurige code met lange blokken ontcijfer je alleen door alle mogelijkheden af te gaan. Dat duurt eeuwen.' },
        { text: 'Er was een fout in het bewijs', why: 'Het bewijs is later op details aangescherpt, maar het resultaat staat.' },
        { text: 'De grens geldt alleen voor telefoonlijnen', why: 'Hij geldt voor elk kanaal met ruis: radio, glasvezel, een harde schijf.' },
      ],
      explain: 'Het duurde tot $1993$ voordat **turbocodes** dicht bij de grens kwamen. Codes die Robert Gallager al rond $1960$ bedacht, bleken even goed. Je telefoon gebruikt ze nu voor 5G.',
    },
    {
      kind: 'learn',
      title: 'Radio en glasvezel',
      body: `Voor een signaal met bandbreedte $B$ (in hertz), en een signaal dat $S/N$ keer zo sterk is als de ruis, geldt:

$$C = B \\cdot \\log_2\\left(1 + \\frac{S}{N}\\right)$$

Meer **ruimte** ($B$) helpt recht evenredig. Meer **zendkracht** helpt steeds minder: verdubbel je een al sterk signaal, dan komt er maar ongeveer één bit per hertz bij.`,
    },
    {
      kind: 'input',
      question: 'Een oude telefoonlijn: $B = 3100$ hertz en $S/N = 1000$. Reken met $\\log_2 1001 \\approx 10$. Hoeveel bits per seconde kan er hooguit door?',
      mode: 'number',
      answer: 31000,
      tolerance: 0.01,
      explain: '$3100 \\cdot 10 = 31\\,000$. De laatste modems voor een gewone telefoonlijn haalden $33\\,600$ bits per seconde, op lijnen met iets minder ruis. Ze zaten vlak bij de grens van de natuur.',
    },
    {
      kind: 'code',
      title: 'De capaciteit uitrekenen',
      body: 'Schrijf `capaciteit(p)` voor een kanaal dat elke bit omdraait met kans `p`. Bij `p` gelijk aan $0$ of $1$ is de entropie $0$.',
      lang: 'python',
      starter: `from math import log2

def entropie(p):
    if p == 0 or p == 1:
        return 0.0
    return -p * log2(p) - (1 - p) * log2(1 - p)

def capaciteit(p):
    return 1 - p

print(capaciteit(0.1))
`,
      solution: `from math import log2

def entropie(p):
    if p == 0 or p == 1:
        return 0.0
    return -p * log2(p) - (1 - p) * log2(1 - p)

def capaciteit(p):
    return 1 - entropie(p)

print(capaciteit(0.1))
`,
      tests: [
        { name: 'zonder ruis', code: 'assert_equal(capaciteit(0), 1.0)' },
        { name: 'alles omgedraaid', code: 'assert_equal(capaciteit(1), 1.0)' },
        { name: 'puur toeval', code: 'assert_equal(capaciteit(0.5), 0.0)' },
        { name: 'kans 0,1', code: 'assert abs(capaciteit(0.1) - 0.531) < 0.001' },
      ],
      hint: 'De functie `entropie` is al af. Gebruik haar in `capaciteit`.',
      explain: 'Zonder ruis en met alleen maar fouten is de capaciteit even groot. Het gaat om de onzekerheid.',
    },
    {
      kind: 'learn',
      title: 'Een fluistering uit de ruimte',
      body: `De ruimtesonde Voyager $1$ vertrok in $1977$ en is nu ruim $25$ miljard kilometer ver. Een signaal doet er ongeveer een etmaal over, en het komt hier onvoorstelbaar zwak aan. Toch lezen we de metingen vrijwel foutloos, met ongeveer $160$ bits per seconde.

Dat is precies wat Shannon voorspelde: ook door heel veel ruis kan een bericht heel aankomen, als je maar onder de grens blijft.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **snelheid** van een code is bericht gedeeld door verstuurd.
- Herhalen maakt betrouwbaar, maar steeds trager.
- Elk kanaal heeft een **capaciteit**. Eronder kun je zo foutloos versturen als je wilt, erboven nooit. Valt elke bit om met kans $p$, dan is $C = 1 - H(p)$.
- Het werkt door **lange blokken**: over veel bits is de ruis voorspelbaar.`,
    },
  ],
};

export const informatie: Course = {
  id: 'informatie',
  track: 'wiskunde',
  title: 'Informatie, compressie en foutcorrectie',
  tagline: 'Hoeveel informatie zit er in een bericht, en hoe krijg je het foutloos over?',
  description: 'Claude Shannon legde in 1948 de basis voor het digitale tijdperk met één vraag: wat is informatie, en hoe meet je die? Je leert informatie tellen in bits, bestanden kleiner maken zonder iets te verliezen, en berichten zo versturen dat ze een kras of storing overleven: van barcodes en QR-codes tot ruimtesondes.',
  level: 'midden',
  art: 'hamming',
  prereq: ['kansrekening', 'computers'],
  lessons: [meten, entropie, huffman, verlies, opsporen, herstellen, grens],
};
