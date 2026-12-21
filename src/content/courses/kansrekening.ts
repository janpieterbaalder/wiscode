import type { Course, Lesson } from '../../types';

// Kansrekening: één idee per stap, eerst een klein voorbeeld, dan de regel.

const tellen: Lesson = {
  id: 'ka-tellen',
  title: 'Tellen en kansen',
  summary: 'Gunstig gedeeld door mogelijk, en slim tellen als het er veel zijn.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Gunstig gedeeld door mogelijk',
      body: `Je gooit met een dobbelsteen. Wat is de kans op een even getal? Er zijn $6$ uitkomsten, allemaal even waarschijnlijk. Daarvan zijn er $3$ even: $2$, $4$ en $6$. De kans is dus $\\tfrac36 = \\tfrac12$.

Dat is de **regel van Laplace**: als alle uitkomsten even waarschijnlijk zijn, dan is

$$P(A) = \\frac{\\text{aantal gunstige uitkomsten}}{\\text{totaal aantal uitkomsten}}.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is de kans dat je met één dobbelsteen $5$ of hoger gooit? Een breuk als `1/2` mag.',
      mode: 'number',
      answer: '2/6',
      explain: 'Gunstig zijn $5$ en $6$: twee van de zes. Dus $\\tfrac26 = \\tfrac13$.',
    },
    {
      kind: 'learn',
      title: 'Twee dobbelstenen',
      body: `Gooi je met een rode en een blauwe dobbelsteen, dan zijn er $6 \\cdot 6 = 36$ even waarschijnlijke uitkomsten.

Let op: rood $1$ met blauw $2$ is een **andere** uitkomst dan rood $2$ met blauw $1$. Ook als je de stenen niet uit elkaar kunt houden, telt het zo. Anders zijn de uitkomsten niet meer even waarschijnlijk.`,
    },
    {
      kind: 'input',
      question: 'Je gooit met twee dobbelstenen. Wat is de kans dat de som $7$ is?',
      mode: 'number',
      answer: '6/36',
      explain: '$(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$: zes van de $36$, dus $\\tfrac16$. Geen enkele andere som is zo waarschijnlijk.',
    },
    {
      kind: 'input',
      question: 'En wat is de kans op dubbel: twee keer hetzelfde getal?',
      mode: 'number',
      answer: '6/36',
      explain: '$(1,1), (2,2), \\ldots, (6,6)$: zes van de $36$. Ook $\\tfrac16$.',
    },
    {
      kind: 'learn',
      title: 'De productregel',
      body: `Tellen wordt al snel te veel werk. Gelukkig zijn er trucs. De eerste: de **productregel**.

Je hebt $3$ shirts en $4$ broeken. Bij elk shirt kun je elke broek kiezen: $3 \\cdot 4 = 12$ combinaties. Kies je eerst uit $m$ en daarna uit $n$ mogelijkheden, dan zijn er $m \\cdot n$ combinaties.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel pincodes van $4$ cijfers zijn er (elk cijfer van $0$ tot en met $9$)?',
      mode: 'number',
      answer: 10000,
      explain: '$10 \\cdot 10 \\cdot 10 \\cdot 10 = 10\\,000$: van $0000$ tot en met $9999$. Bij drie pogingen is de kans dat een dief hem raadt $\\tfrac{3}{10\\,000}$.',
    },
    {
      kind: 'learn',
      title: 'Op een rij zetten',
      body: `Op hoeveel manieren zet je $3$ boeken op een plank? Voor de eerste plek heb je $3$ keuzes, voor de tweede nog $2$, voor de laatste $1$:

$$3 \\cdot 2 \\cdot 1 = 6.$$

In het algemeen: $n$ verschillende dingen op een rij kan op $n! = n(n-1)\\cdots 1$ manieren. Spreek uit: "$n$ faculteit".`,
    },
    {
      kind: 'input',
      question: 'Op hoeveel manieren zet je $5$ verschillende boeken op een plank?',
      mode: 'number',
      answer: 120,
      explain: '$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.',
    },
    {
      kind: 'learn',
      title: 'Kiezen zonder volgorde',
      body: `Je kiest $2$ kaarten uit $5$. Met volgorde zijn er $5 \\cdot 4 = 20$ manieren. Maar "eerst A, dan B" geeft dezelfde hand als "eerst B, dan A": elke hand is dubbel geteld. Er zijn dus $\\tfrac{20}{2} = 10$ handen.

In het algemeen kun je $k$ dingen uit $n$ kiezen op

$$\\binom nk = \\frac{n!}{k!\\,(n-k)!}$$

manieren. Spreek uit: "$n$ boven $k$".`,
    },
    {
      kind: 'input',
      question: 'Op hoeveel manieren kies je $3$ kaarten uit $5$?',
      mode: 'number',
      answer: 10,
      hint: 'Met volgorde: $5 \\cdot 4 \\cdot 3$. Hoe vaak is elke hand dan geteld?',
      explain: '$\\frac{5 \\cdot 4 \\cdot 3}{3!} = \\frac{60}{6} = 10$. Net zoveel als $2$ uit $5$: drie kiezen is hetzelfde als twee weglaten.',
    },
    {
      kind: 'learn',
      title: 'Tel het tegendeel',
      body: `Wat is de kans op minstens één zes als je twee keer gooit? "Minstens één" is lastig te tellen. Het **tegendeel**, "geen enkele zes", is makkelijk: $\\tfrac56 \\cdot \\tfrac56 = \\tfrac{25}{36}$.

En omdat $P(\\text{niet } A) = 1 - P(A)$, is de kans op minstens één zes

$$1 - \\frac{25}{36} = \\frac{11}{36}.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is de kans op minstens één zes als je **drie** keer gooit? Een breuk mag.',
      mode: 'number',
      answer: '1 - (5/6)^3',
      tolerance: 0.001,
      explain: '$1 - \\left(\\tfrac56\\right)^3 = 1 - \\tfrac{125}{216} = \\tfrac{91}{216} \\approx 0{,}42$.',
    },
    {
      kind: 'choice',
      question: 'Hoeveel mensen moeten er in een kamer zijn om de kans dat er twee op dezelfde dag jarig zijn groter dan $50\\%$ te maken?',
      options: [
        { text: '$23$', correct: true, why: 'Bij $23$ mensen zijn er al $\\binom{23}{2} = 253$ paren, en elk paar kan een treffer zijn.' },
        { text: '$183$', why: 'Dat is de helft van $365$: de intuïtieve maar verkeerde gedachte.' },
        { text: '$366$', why: 'Pas dan is het **zeker**, maar de $50\\%$ wordt veel eerder bereikt.' },
      ],
      explain: 'Dit is de **verjaardagsparadox**. Hij is meer dan een curiositeit: in de cryptografie bepaalt hij hoe lang een hashfunctie moet zijn om botsingen te vermijden.',
    },
    {
      kind: 'learn',
      title: 'De verjaardagen narekenen',
      body: `Tel weer het tegendeel: "iedereen op een andere dag jarig". De eerste persoon mag elke dag hebben. De tweede moet een van de $364$ andere dagen hebben, de derde een van de $363$ overige, enzovoort:

$$\\frac{365}{365} \\cdot \\frac{364}{365} \\cdot \\frac{363}{365} \\cdots \\frac{365 - n + 1}{365}.$$

De kans op minstens één gedeelde verjaardag is $1$ min dat product.`,
    },
    {
      kind: 'code',
      title: 'De verjaardagsparadox narekenen',
      body: 'Schrijf `verjaardag(n)`: de kans dat er in een groep van `n` mensen minstens twee op dezelfde dag jarig zijn. Neem aan dat er $365$ dagen zijn, allemaal even waarschijnlijk.',
      lang: 'python',
      starter: `def verjaardag(n):
    p_verschillend = 1.0
    return 0.0
`,
      solution: `def verjaardag(n):
    p_verschillend = 1.0
    for i in range(n):
        p_verschillend *= (365 - i) / 365
    return 1 - p_verschillend
`,
      tests: [
        { name: '23 mensen: iets meer dan 50%', code: 'assert abs(verjaardag(23) - 0.5073) < 1e-3' },
        { name: '22 mensen: nog net minder', code: 'assert verjaardag(22) < 0.5' },
        { name: 'één persoon: kans 0', code: 'assert_equal(verjaardag(1), 0)' },
        { name: '400 mensen: zeker', code: 'assert_equal(verjaardag(400), 1)' },
      ],
      hint: 'Een `for i in range(n)`-lus die `p_verschillend` telkens met `(365 - i) / 365` vermenigvuldigt.',
      explain: 'Bij $n = 70$ is de kans al $99{,}9\\%$. Bij $366$ mensen wordt een van de factoren $0$, en is de kans precies $1$.',
    },
  ],
};

const bayes: Lesson = {
  id: 'ka-bayes',
  title: 'Voorwaardelijke kans en Bayes',
  summary: 'Hoe nieuw bewijs een kans verandert, en waarom een positieve test vaak loos alarm is.',
  minutes: 17,
  steps: [
    {
      kind: 'learn',
      title: 'Kans, als je al iets weet',
      body: `Iemand gooit een dobbelsteen en zegt: "het is even". Wat is nu de kans dat het een zes is?

De wereld is kleiner geworden: alleen $2$, $4$ en $6$ zijn nog mogelijk. Daarvan is er één een zes. De kans is $\\tfrac13$.

Dat heet een **voorwaardelijke kans**: $P(\\text{zes} \\mid \\text{even}) = \\tfrac13$. Het streepje spreek je uit als "gegeven dat".`,
    },
    {
      kind: 'input',
      question: 'Het is even. Wat is de kans dat het $4$ of hoger is?',
      mode: 'number',
      answer: '2/3',
      explain: 'Binnen $\\{2, 4, 6\\}$ zijn $4$ en $6$ gunstig: $\\tfrac23$.',
    },
    {
      kind: 'learn',
      title: 'De formule',
      body: `In het algemeen tel je binnen $B$ hoeveel uitkomsten ook in $A$ liggen. Met kansen:

$$P(A \\mid B) = \\frac{P(A \\text{ en } B)}{P(B)}.$$

Controle met de dobbelsteen: $P(\\text{zes en even}) = \\tfrac16$ en $P(\\text{even}) = \\tfrac12$. Dat geeft $\\tfrac{1/6}{1/2} = \\tfrac13$.`,
    },
    {
      kind: 'input',
      question: 'Je gooit twee dobbelstenen en hoort dat de som $8$ is. Wat is de kans dat er een $3$ bij zit?',
      mode: 'number',
      answer: '2/5',
      hint: 'Schrijf alle uitkomsten met som $8$ op.',
      explain: 'Som $8$: $(2,6), (3,5), (4,4), (5,3), (6,2)$. Dat zijn er vijf. Met een $3$: twee. Dus $\\tfrac25$.',
    },
    {
      kind: 'learn',
      title: 'Een positieve test',
      body: `Een ziekte komt voor bij $1\\%$ van de mensen. Een test herkent $90\\%$ van de zieken. Bij gezonde mensen zegt hij in $95\\%$ van de gevallen terecht "negatief", maar in $5\\%$ ten onrechte "positief".

Je test positief. Hoe groot is de kans dat je echt ziek bent? Veel mensen, ook artsen, zeggen $90\\%$. Reken het na met aantallen: stel je $10\\,000$ mensen voor.`,
    },
    {
      kind: 'input',
      question: 'Van de $10\\,000$ mensen is $1\\%$ ziek. Hoeveel daarvan testen positief?',
      mode: 'number',
      answer: 90,
      explain: 'Er zijn $100$ zieken, en de test herkent er $90\\%$ van: $90$ mensen.',
    },
    {
      kind: 'input',
      question: 'Hoeveel **gezonde** mensen testen ten onrechte positief?',
      mode: 'number',
      answer: 495,
      explain: 'Er zijn $9900$ gezonden, en $5\\%$ daarvan test positief: $495$ mensen. Veel meer dan de $90$ zieken!',
    },
    {
      kind: 'input',
      question: 'Wat is dus de kans dat je ziek bent als je positief test? Geef een kans tussen $0$ en $1$, op twee decimalen.',
      mode: 'number',
      answer: '90/585',
      tolerance: 0.005,
      explain: 'Van de $90 + 495 = 585$ positieven zijn er $90$ ziek: $\\tfrac{90}{585} \\approx 0{,}15$. Ruim vijf op de zes positieve uitslagen zijn loos alarm, omdat de ziekte zeldzaam is.',
    },
    {
      kind: 'learn',
      title: 'Zie het voor je',
      body: `Hieronder staan $1000$ mensen. Fel rood is ziek en positief getest, blauw is gezond maar toch positief. Het deel van de zieken dat positief test heet de **sensitiviteit**. Het deel van de gezonden dat terecht negatief test heet de **specificiteit**.

Schuif aan hoe vaak de ziekte voorkomt, en kijk wat er met de kans onder de figuur gebeurt.`,
      widget: { type: 'bayes', props: { prev0: 0.01, sens0: 0.9, spec0: 0.95 } },
    },
    {
      kind: 'learn',
      title: 'De regel van Bayes',
      body: `In formules draait de regel van Bayes een voorwaardelijke kans om:

$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}.$$

Lees het als een update. Je begint met een **voorkans** $P(A)$, hier $1\\%$. Je ziet bewijs $B$: een positieve test. Je eindigt met een **nakans** $P(A \\mid B)$, hier $15\\%$. Het bewijs maakte de kans $15$ keer zo groot, maar vanaf een heel lage start.

Spamfilters en medische diagnoses redeneren allemaal zo.`,
    },
    {
      kind: 'choice',
      question: 'Wat verhoogt het meest de kans dat iemand met een positieve test echt ziek is?',
      options: [
        { text: 'Alleen mensen met klachten testen, zodat de voorkans hoger is', correct: true, why: 'Bij een voorkans van $30\\%$ in plaats van $1\\%$ stijgt de kans op ziek bij een positieve test naar ruim $88\\%$.' },
        { text: 'De test twee keer zo snel uitvoeren', why: 'Snelheid verandert niets aan de kansen.' },
        { text: 'Meer mensen testen', why: 'Het aantal geteste mensen verandert de verhoudingen niet.' },
      ],
      explain: 'Een tweede, onafhankelijke positieve test helpt ook enorm: dan wordt $15\\%$ de nieuwe voorkans.',
    },
    {
      kind: 'code',
      title: 'Bayes als functie',
      body: 'Schrijf `bayes(prior, sens, spec)`: de kans op ziek na een positieve test. Hier is `prior` de voorkans, `sens` het deel van de zieken dat positief test, en `spec` het deel van de gezonden dat negatief test. Gebruik $P(\\text{pos}) = \\text{sens} \\cdot \\text{prior} + (1 - \\text{spec})(1 - \\text{prior})$.',
      lang: 'python',
      starter: `def bayes(prior, sens, spec):
    return sens
`,
      solution: `def bayes(prior, sens, spec):
    p_pos = sens * prior + (1 - spec) * (1 - prior)
    return sens * prior / p_pos
`,
      tests: [
        { name: 'het voorbeeld: ≈ 0,154', code: 'assert abs(bayes(0.01, 0.9, 0.95) - 90 / 585) < 1e-9' },
        { name: 'voorkans 50%, symmetrische test', code: 'assert abs(bayes(0.5, 0.9, 0.9) - 0.9) < 1e-9' },
        { name: 'twee positieve tests na elkaar', code: 'assert abs(bayes(bayes(0.01, 0.9, 0.95), 0.9, 0.95) - 0.766) < 1e-3' },
      ],
      hint: 'Eerst `p_pos` uitrekenen met de formule, dan `sens * prior / p_pos` teruggeven.',
      explain: 'Na twee onafhankelijke positieve tests is de kans al $77\\%$. Zo combineert Bayes bewijs: de uitkomst van de ene update is de voorkans voor de volgende.',
    },
    {
      kind: 'learn',
      title: 'Drie deuren',
      body: `Een spelshow met drie deuren. Achter één staat een auto, achter de andere twee een geit. Je kiest een deur. De presentator weet waar de auto staat. Hij opent een **andere** deur, met een geit erachter. Dan mag je wisselen naar de laatste dichte deur.

Wisselen of niet? Het lijkt $50/50$: twee deuren, één auto.`,
    },
    {
      kind: 'learn',
      title: 'Wat de presentator verraadt',
      body: `Maar de presentator gaf je informatie: hij kón de auto niet tonen.

Met kans $\\tfrac23$ was je eerste keuze een geit. Dan **moest** de presentator de andere geit openen, en staat de auto achter de laatste deur. Alleen als je meteen goed zat (kans $\\tfrac13$), verlies je door te wisselen.`,
    },
    {
      kind: 'input',
      question: 'Wat is je kans op de auto als je **altijd wisselt**?',
      mode: 'number',
      answer: '2/3',
      tolerance: 0.01,
      explain: 'Wisselen wint precies als je eerste keuze fout was: kans $\\tfrac23$. Toen Marilyn vos Savant dit in $1990$ in een tijdschrift uitlegde, schreven duizenden lezers, onder wie wiskundigen, dat ze ongelijk had. Ze had gelijk.',
    },
    {
      kind: 'code',
      title: 'Simuleer het zelf',
      body: 'Nog niet overtuigd? Laat de computer het spel honderdduizenden keren spelen. Schrijf in JavaScript `montyHall(wissel, n)` die `n` spellen simuleert en de fractie gewonnen spellen teruggeeft.',
      lang: 'javascript',
      starter: `function montyHall(wissel, n) {
  let gewonnen = 0;
  for (let i = 0; i < n; i++) {
    const auto = Math.floor(Math.random() * 3);
    let keuze = Math.floor(Math.random() * 3);
    // 1. presentator opent een deur: niet 'auto', niet 'keuze'
    // 2. bij wisselen: kies de deur die niet 'keuze' en niet open is
    // 3. tel de winst
  }
  return gewonnen / n;
}
`,
      solution: `function montyHall(wissel, n) {
  let gewonnen = 0;
  for (let i = 0; i < n; i++) {
    const auto = Math.floor(Math.random() * 3);
    let keuze = Math.floor(Math.random() * 3);
    const open = [0, 1, 2].find((d) => d !== auto && d !== keuze);
    if (wissel) keuze = [0, 1, 2].find((d) => d !== keuze && d !== open);
    if (keuze === auto) gewonnen++;
  }
  return gewonnen / n;
}
`,
      tests: [
        { name: 'wisselen wint ≈ 2/3', code: 'const p = montyHall(true, 200000); assert(Math.abs(p - 2 / 3) < 0.01, "verwacht ongeveer 0,667, kreeg " + p);' },
        { name: 'blijven wint ≈ 1/3', code: 'const p = montyHall(false, 200000); assert(Math.abs(p - 1 / 3) < 0.01, "verwacht ongeveer 0,333, kreeg " + p);' },
      ],
      hint: '`[0, 1, 2].find((d) => d !== auto && d !== keuze)` vindt een deur die de presentator mag openen.',
      explain: 'Met $200\\,000$ spellen zit je schatting meestal binnen ongeveer $0{,}001$ van de echte kans. Simulatie is een krachtige manier om een kansberekening te controleren, of om er een te vinden als de wiskunde te moeilijk wordt.',
    },
  ],
};

const verwachting: Lesson = {
  id: 'ka-verwachting',
  title: 'Verwachting en spreiding',
  summary: 'Wat je op de lange duur gemiddeld krijgt, en hoe ver je daar per keer vanaf zit.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Het gemiddelde op de lange duur',
      body: `Gooi heel vaak met een dobbelsteen en neem het gemiddelde. Elk getal komt ongeveer even vaak voor, dus je komt uit op

$$\\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5.$$

Dat heet de **verwachtingswaarde** $E[X]$. Hier is $X$ de worp: een getal dat van het toeval afhangt. Zo'n getal heet een **stochastische variabele**. Let op: $3{,}5$ gooi je nooit, maar het is wel het gemiddelde op de lange duur.`,
    },
    {
      kind: 'learn',
      title: 'Gewogen gemiddelde',
      body: `Zijn de uitkomsten niet even waarschijnlijk, dan weeg je elke waarde met zijn kans:

$$E[X] = \\sum_x x \\cdot P(X = x).$$

Een rad geeft €$10$ met kans $\\tfrac14$, en anders niets. Dan is $E[X] = 10 \\cdot \\tfrac14 + 0 \\cdot \\tfrac34 = 2{,}50$. Op de lange duur win je gemiddeld €$2{,}50$ per draai.`,
    },
    {
      kind: 'input',
      question: 'Een spel: je betaalt €$1$, gooit een dobbelsteen en krijgt €$3$ bij een zes (anders niets). Wat is je verwachte winst per spel, in euro?',
      mode: 'number',
      answer: -0.5,
      unit: '€',
      explain: '$3 \\cdot \\tfrac16 - 1 = -0{,}5$. Op de lange duur verlies je vijftig cent per spel. Elk casinospel is zo ontworpen dat de verwachting voor jou negatief is.',
    },
    {
      kind: 'learn',
      title: 'Verwachtingen optellen',
      body: `Wat is de verwachte som van twee dobbelstenen? Je kunt alle $36$ uitkomsten afgaan. Maar het kan veel sneller:

$$\\begin{aligned} E[X + Y] &= E[X] + E[Y] \\\\ &= 3{,}5 + 3{,}5 = 7. \\end{aligned}$$

Deze regel heet **lineariteit**. Hij geldt altijd, ook als $X$ en $Y$ van elkaar afhangen. Net zo is $E[cX] = c\\,E[X]$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de verwachte som van $10$ dobbelstenen?',
      mode: 'number',
      answer: 35,
      explain: '$10 \\cdot 3{,}5 = 35$.',
    },
    {
      kind: 'learn',
      title: 'De garderobe',
      body: `Een klassieke puzzel. $n$ mensen geven hun jas af bij de garderobe. De jassen worden willekeurig teruggegeven. Hoeveel mensen krijgen gemiddeld hun eigen jas terug?

Laat $X_i = 1$ als persoon $i$ zijn eigen jas krijgt, en anders $0$. Persoon $i$ krijgt een willekeurige jas van de $n$, dus $E[X_i] = \\tfrac1n$. Het aantal mensen met hun eigen jas is $X_1 + X_2 + \\cdots + X_n$.`,
    },
    {
      kind: 'choice',
      question: 'Hoeveel mensen krijgen gemiddeld hun eigen jas terug, bij $n$ mensen?',
      options: [
        { text: 'Precies $1$, hoe groot $n$ ook is', correct: true, why: '$n \\cdot \\tfrac1n = 1$. De $X_i$ hangen van elkaar af, maar voor lineariteit maakt dat niets uit.' },
        { text: '$n/2$', why: 'Dan zou elke persoon kans $\\tfrac12$ hebben.' },
        { text: 'Bijna $0$ voor grote $n$', why: 'Elke persoon afzonderlijk heeft minder kans, maar er zijn ook meer personen.' },
      ],
      explain: 'Lineariteit maakt een moeilijke telling tot één regel rekenwerk.',
    },
    {
      kind: 'learn',
      title: 'Spreiding',
      body: `Twee spellen hebben allebei verwachting $0$. Bij het eerste win of verlies je €$1$. Bij het tweede win of verlies je €$100$. Even gemiddeld, maar heel anders!

De **variantie** meet hoe ver $X$ gemiddeld van zijn verwachting $\\mu = E[X]$ ligt, in het kwadraat:

$$\\text{Var}(X) = E\\big[(X - \\mu)^2\\big] = E[X^2] - \\mu^2.$$`,
    },
    {
      kind: 'input',
      question: 'Een munt: $X = 1$ bij kop, $X = 0$ bij munt. Wat is $\\text{Var}(X)$?',
      mode: 'number',
      answer: 0.25,
      hint: 'Bereken $E[X]$ en $E[X^2]$. Let op: $0^2 = 0$ en $1^2 = 1$.',
      explain: '$E[X] = \\tfrac12$ en $E[X^2] = \\tfrac12$. Dus $\\text{Var}(X) = \\tfrac12 - \\tfrac14 = \\tfrac14$.',
    },
    {
      kind: 'learn',
      title: 'De standaardafwijking',
      body: `De variantie is een kwadraat. Was $X$ in euro's, dan is de variantie in euro's in het kwadraat. Daarom neem je vaak de wortel: de **standaardafwijking**

$$\\sigma = \\sqrt{\\text{Var}(X)}.$$

Die heeft weer dezelfde eenheid als $X$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de standaardafwijking van de munt hierboven?',
      mode: 'number',
      answer: 0.5,
      explain: '$\\sqrt{0{,}25} = 0{,}5$. Logisch: $X$ ligt altijd precies $\\tfrac12$ van zijn verwachting $\\tfrac12$ af.',
    },
    {
      kind: 'learn',
      title: 'De wet van de grote aantallen',
      body: `Gooi je vaak genoeg, dan komt het **gemiddelde** van je worpen heel dicht bij de verwachting. Dat is de **wet van de grote aantallen**.

Preciezer: het gemiddelde van $n$ worpen heeft standaardafwijking $\\sigma / \\sqrt n$. Wil je twee keer zo nauwkeurig, dan heb je vier keer zoveel worpen nodig. Kijk hoe grillig het pad in het begin is, en hoe het daarna tot rust komt.`,
      widget: { type: 'lln', props: { die0: 'die' } },
    },
    {
      kind: 'choice',
      question: 'Een eerlijke munt valt vijf keer achter elkaar op kop. Wat is de kans op kop bij de zesde worp?',
      options: [
        { text: '$\\tfrac12$', correct: true, why: 'De munt heeft geen geheugen. De worpen zijn onafhankelijk.' },
        { text: 'Kleiner dan $\\tfrac12$, want munt is "aan de beurt"', why: 'Dit is de *gokkersdrogreden*. De wet van de grote aantallen werkt door verdunning, niet door compensatie.' },
        { text: 'Groter dan $\\tfrac12$, want kop is "warm"', why: 'Bij een eerlijke munt is er geen reeks die doorzet.' },
      ],
      explain: 'In $1913$ viel de bal in het casino van Monte Carlo $26$ keer achter elkaar op zwart. Gokkers verloren een fortuin door steeds hoger op rood te zetten.',
    },
    {
      kind: 'code',
      title: 'Verwachting en variantie berekenen',
      body: 'Een verdeling geven we als dictionary `{waarde: kans}`. Schrijf `verwachting(v)` en `variantie(v)`.',
      lang: 'python',
      starter: `def verwachting(v):
    return 0

def variantie(v):
    return 0
`,
      solution: `def verwachting(v):
    return sum(x * p for x, p in v.items())

def variantie(v):
    mu = verwachting(v)
    return sum((x - mu) ** 2 * p for x, p in v.items())
`,
      tests: [
        { name: 'dobbelsteen: E = 3,5', code: 'd = {k: 1/6 for k in range(1, 7)}\nassert abs(verwachting(d) - 3.5) < 1e-9' },
        { name: 'dobbelsteen: Var = 35/12', code: 'd = {k: 1/6 for k in range(1, 7)}\nassert abs(variantie(d) - 35/12) < 1e-9' },
        { name: 'het casinospel', code: 'assert abs(verwachting({2: 1/6, -1: 5/6}) + 0.5) < 1e-9' },
      ],
      hint: '`v.items()` geeft paren `(waarde, kans)`. Voor de variantie: bereken eerst `mu`, dan de som van `(x - mu) ** 2 * p`.',
      explain: 'De variantie van een dobbelsteen is $\\tfrac{35}{12} \\approx 2{,}92$, dus de standaardafwijking is ongeveer $1{,}7$.',
    },
  ],
};

const normaal: Lesson = {
  id: 'ka-normaal',
  title: 'De normale verdeling',
  summary: 'Waarom de klokvorm overal opduikt: de centrale limietstelling.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Het bord van Galton',
      body: `Een bal valt door rijen pinnen. Bij elke pin gaat hij met kans $\\tfrac12$ naar links of naar rechts. Het vak waarin hij eindigt, hangt af van **hoe vaak hij naar rechts** ging.

Laat de ballen vallen en kijk welke vorm er ontstaat.`,
      widget: { type: 'galton', props: { rows0: 10 } },
    },
    {
      kind: 'learn',
      title: 'Paden tellen',
      body: `Neem $3$ rijen. Elk pad is een rijtje van links (L) en rechts (R), zoals LRL. Er zijn $2^3 = 8$ paden, allemaal even waarschijnlijk.

Precies één keer rechts kan op $3$ manieren: RLL, LRL en LLR. Dat zijn de $\\binom31 = 3$ manieren om te kiezen bij welke pin je rechts gaat.`,
    },
    {
      kind: 'input',
      question: 'Bij $3$ rijen: wat is de kans dat een bal precies één keer naar rechts gaat?',
      mode: 'number',
      answer: '3/8',
      explain: '$3$ gunstige paden van de $8$: $\\tfrac38$.',
    },
    {
      kind: 'learn',
      title: 'De binomiale verdeling',
      body: `Bij $n$ rijen is de kans op precies $k$ keer rechts

$$P(k) = \\binom nk \\left(\\tfrac12\\right)^n.$$

Er zijn $\\binom nk$ paden die $k$ keer rechts gaan, en elk pad heeft kans $\\left(\\tfrac12\\right)^n$. Dit heet de **binomiale verdeling**.`,
    },
    {
      kind: 'input',
      question: 'Bij $10$ rijen: wat is de kans dat een bal in het middelste vak valt ($5$ keer rechts)? Geef drie decimalen.',
      mode: 'number',
      answer: '252/1024',
      tolerance: 0.002,
      explain: '$\\binom{10}{5} / 2^{10} = 252 / 1024 \\approx 0{,}246$. Zelfs het waarschijnlijkste vak krijgt minder dan een kwart van de ballen.',
    },
    {
      kind: 'learn',
      title: 'De centrale limietstelling',
      body: `Het vak van een bal is een **som** van veel kleine, onafhankelijke toevalsstapjes: links telt $0$, rechts telt $1$. De **centrale limietstelling** zegt: zo'n som heeft altijd bij benadering dezelfde klokvorm, wat de losse stapjes ook zijn. Die klok heet de **normale verdeling**.

Daarom zie je hem bij lichaamslengte (veel genen en omgevingsfactoren), bij meetfouten (veel kleine verstoringen) en bij examencijfers.`,
    },
    {
      kind: 'learn',
      title: 'De klok in formule',
      body: `De normale verdeling heeft twee knoppen: het gemiddelde $\\mu$ (waar de top ligt) en de standaardafwijking $\\sigma$ (hoe breed de klok is). De formule is

$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}.$$

Die hoef je niet te onthouden. Belangrijker is wat de klok over aantallen zegt: dat zie je in de volgende stap.`,
    },
    {
      kind: 'learn',
      title: 'De 68–95–99,7-regel',
      body: `Bij elke normale verdeling ligt

- ongeveer $68\\%$ binnen $1\\sigma$ van het gemiddelde;
- ongeveer $95\\%$ binnen $2\\sigma$;
- ongeveer $99{,}7\\%$ binnen $3\\sigma$.

Probeer het in de figuur.`,
      widget: { type: 'normal', props: { mu0: 0, sigma0: 1 } },
    },
    {
      kind: 'choice',
      question: 'Welk deel ligt **buiten** $1\\sigma$ van het gemiddelde, aan de bovenkant?',
      options: [
        { text: 'Ongeveer $16\\%$', correct: true, why: 'Buiten $1\\sigma$ ligt $100 - 68 = 32\\%$. Dat verdeelt zich gelijk over boven en onder: $16\\%$ elk.' },
        { text: 'Ongeveer $32\\%$', why: 'Dat is boven en onder samen.' },
        { text: 'Ongeveer $68\\%$', why: 'Dat ligt juist **binnen** $1\\sigma$.' },
      ],
      explain: 'De klok is symmetrisch: wat aan de ene kant ligt, ligt ook aan de andere kant.',
    },
    {
      kind: 'learn',
      title: 'Hoe uitzonderlijk is het?',
      body: `Om te zien hoe bijzonder een waarde is, reken je uit hoeveel standaardafwijkingen hij van het gemiddelde ligt. Dat heet de **$z$-score**:

$$z = \\frac{x - \\mu}{\\sigma}.$$

Bij $z = 0$ ben je precies gemiddeld. Bij $z = 2$ zit je twee standaardafwijkingen boven het gemiddelde.`,
    },
    {
      kind: 'input',
      question: 'De lengte van volwassen mannen is ongeveer normaal verdeeld met $\\mu = 183$ cm en $\\sigma = 7$ cm. Wat is de $z$-score van iemand van $197$ cm?',
      mode: 'number',
      answer: 2,
      explain: '$z = \\dfrac{197 - 183}{7} = \\dfrac{14}{7} = 2$.',
    },
    {
      kind: 'choice',
      question: 'Ongeveer welk deel van deze mannen is langer dan $197$ cm?',
      options: [
        { text: 'Ongeveer $2{,}5\\%$', correct: true, why: '$95\\%$ ligt binnen $2\\sigma$. De overige $5\\%$ verdeelt zich gelijk over beide kanten. (Precies is het $2{,}3\\%$.)' },
        { text: 'Ongeveer $5\\%$', why: 'Dat is beide kanten samen: langer dan $197$ cm of korter dan $169$ cm.' },
        { text: 'Ongeveer $16\\%$', why: 'Dat geldt voor meer dan $1\\sigma$ boven het gemiddelde.' },
      ],
      explain: 'Ongeveer één op de veertig mannen is dus langer dan $1{,}97$ m.',
    },
    {
      kind: 'code',
      title: 'De binomiale verdeling exact',
      body: 'Ook als een stapje niet $\\tfrac12$ is maar $p$, geldt $P(k) = \\binom nk p^k (1-p)^{n-k}$. Schrijf `binomiaal(n, p)` die een lijst met $P(0), P(1), \\ldots, P(n)$ teruggeeft. Gebruik `math.comb(n, k)` voor $\\binom nk$.',
      lang: 'python',
      starter: `import math

def binomiaal(n, p):
    return [0] * (n + 1)
`,
      solution: `import math

def binomiaal(n, p):
    return [math.comb(n, k) * p ** k * (1 - p) ** (n - k) for k in range(n + 1)]
`,
      tests: [
        { name: 'kansen tellen op tot 1', code: 'assert abs(sum(binomiaal(20, 0.3)) - 1) < 1e-9' },
        { name: 'Galton: middelste vak', code: 'assert abs(binomiaal(10, 0.5)[5] - 252 / 1024) < 1e-12' },
        { name: 'verwachting is n·p', code: 'b = binomiaal(40, 0.25)\nassert abs(sum(k * pk for k, pk in enumerate(b)) - 10) < 1e-9' },
      ],
      hint: 'Een lijst-comprehensie: `[... for k in range(n + 1)]`.',
      explain: '`binomiaal(100, 0.5)` is een vrijwel perfecte klok rond $50$, met $\\sigma = \\sqrt{100 \\cdot \\tfrac12 \\cdot \\tfrac12} = 5$. Dat is de centrale limietstelling aan het werk.',
    },
  ],
};

const markov: Lesson = {
  id: 'ka-markov',
  title: 'Markovketens',
  summary: 'Toevalswandelingen, stationaire verdelingen en PageRank.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Het weer van morgen',
      body: `Een eenvoudig weermodel: na een zonnige dag is het de volgende dag in $80\\%$ van de gevallen weer zonnig en in $20\\%$ regenachtig. Na een regendag is het $50/50$.

Het weer van morgen hangt in dit model **alleen** af van het weer van vandaag, niet van eerdere dagen. Zo'n toevalsproces heet een **Markovketen**, naar de Russische wiskundige Andrej Markov, die ze rond 1906 begon te bestuderen.`,
    },
    {
      kind: 'input',
      question: 'Vandaag schijnt de zon. Hoe groot is de kans dat het **overmorgen** regent?',
      mode: 'number',
      answer: 0.26,
      hint: 'Er zijn twee routes: zon, zon, regen en zon, regen, regen. Vermenigvuldig langs elke route en tel op.',
      explain: '$0{,}8 \\cdot 0{,}2 + 0{,}2 \\cdot 0{,}5 = 0{,}16 + 0{,}10 = 0{,}26$.',
    },
    {
      kind: 'learn',
      title: 'Lang laten lopen',
      body: `Laat de keten in de figuur een tijd lopen. Het lopende aandeel zonnige dagen schommelt eerst, en komt dan steeds dichter bij één getal: het rode streepje.

Schuif ook met de kansen. Het streepje verschuift mee.`,
      widget: { type: 'markov', props: { mode0: 'weer' } },
    },
    {
      kind: 'learn',
      title: 'Evenwicht',
      body: `Op den duur is het weer in **evenwicht**: van zon naar regen gaat even vaak als van regen naar zon. Noem het aandeel zonnige dagen $\\pi_z$ en het aandeel regendagen $\\pi_r$. Dan geldt

$$\\pi_z \\cdot 0{,}2 = \\pi_r \\cdot 0{,}5.$$

Samen met $\\pi_z + \\pi_r = 1$ volgt daaruit de **stationaire verdeling**.`,
    },
    {
      kind: 'input',
      question: 'Welk deel van de dagen is op den duur zonnig? Geef een kans in twee decimalen.',
      mode: 'number',
      answer: '5/7',
      tolerance: 0.01,
      hint: 'Uit de vergelijking volgt $\\pi_r = 0{,}4 \\, \\pi_z$. Vul in bij $\\pi_z + \\pi_r = 1$.',
      explain: '$\\pi_z + 0{,}4\\pi_z = 1$, dus $\\pi_z = 1/1{,}4 = 5/7 \\approx 0{,}71$.',
    },
    {
      kind: 'choice',
      question: 'Maakt het voor dat aandeel op den duur uit of je begint op een zonnige of een regenachtige dag?',
      options: [
        { text: 'Nee, de beginsituatie wordt vergeten', correct: true, why: 'Na een paar weken weet de keten niet meer waar ze begon. Dat geldt voor elke keten waarin je overal kunt komen en die geen vast ritme heeft.' },
        { text: 'Ja, je blijft in de buurt van het begin', why: 'Laat de figuur lang lopen: het aandeel komt op hetzelfde uit, waar je ook begint.' },
      ],
      explain: 'Daarom kun je de stationaire verdeling zien als "waar de keten op den duur gemiddeld is".',
    },
    {
      kind: 'learn',
      title: 'PageRank',
      body: `In 1998 bedachten Larry Page en Sergey Brin, de oprichters van Google, een manier om webpagina's te rangschikken. Stel je een surfer voor die op een willekeurige link klikt, en af en toe ($15\\%$ van de keren) naar een willekeurige pagina springt.

Dat is een Markovketen. Het deel van de tijd dat de surfer op een pagina doorbrengt, is de **PageRank** van die pagina. Kies "Vier webpagina's" en laat de surfer lopen.`,
      widget: { type: 'markov', props: { mode0: 'web' } },
    },
    {
      kind: 'choice',
      question: 'Welke pagina heeft de hoogste PageRank?',
      options: [
        { text: 'C', correct: true, why: 'Drie pagina’s linken naar C. Ongeveer $39\\%$ van de tijd is de surfer daar.' },
        { text: 'A', why: 'A komt dicht in de buurt (ongeveer $37\\%$), maar C is net hoger.' },
        { text: 'D', why: 'Niemand linkt naar D. De surfer komt er alleen bij een willekeurige sprong: $15\\%$ gedeeld door $4$ pagina’s is ongeveer $4\\%$.' },
      ],
      explain: 'De evenwichtsverdeling is ongeveer A $0{,}37$, B $0{,}20$, C $0{,}39$ en D $0{,}04$.',
    },
    {
      kind: 'choice',
      question: 'Naar A wijst maar één link, en toch is de PageRank van A bijna zo hoog als die van C. Hoe kan dat?',
      options: [
        { text: 'De ene link komt van C, de belangrijkste pagina, en C linkt nergens anders naar', correct: true, why: 'Bijna alles wat bij C binnenkomt, stroomt door naar A.' },
        { text: 'A staat bovenaan in het alfabet', why: 'De namen doen er niet toe. Alleen de links tellen.' },
        { text: 'A linkt zelf naar twee pagina’s', why: 'Uitgaande links geven juist weg. Het gaat om wat er binnenkomt, en van wie.' },
      ],
      explain: 'Dat is het idee van PageRank: een link van een belangrijke pagina telt zwaarder.',
    },
    {
      kind: 'choice',
      question: 'Waarom springt de surfer af en toe naar een willekeurige pagina?',
      options: [
        { text: 'Anders kan de surfer vastlopen, en komt nooit op pagina’s waar geen link naartoe gaat', correct: true, why: 'Een pagina zonder uitgaande links, of een groepje pagina’s dat alleen naar elkaar linkt, zou de surfer anders voor altijd vasthouden.' },
        { text: 'Om de berekening sneller te maken', why: 'Het gaat erom dat de keten een eerlijk evenwicht heeft, niet om snelheid.' },
        { text: 'Omdat echte mensen nooit op links klikken', why: 'Echte mensen klikken wel, maar typen ook weleens zelf een adres in. Daar staat de sprong voor.' },
      ],
      explain: 'Met de sprong kun je overal komen, en dan bestaat er precies één stationaire verdeling.',
    },
    {
      kind: 'code',
      title: 'De stationaire verdeling uitrekenen',
      body: 'Een verdeling `v` is een lijst kansen, één per toestand. `P[i][j]` is de kans om van `i` naar `j` te gaan. Na één stap is de kans op `j` gelijk aan de som van `v[i] * P[i][j]` over alle `i`. Die stap is gegeven. Schrijf `stationair(P, stappen)`: begin bij de gelijke verdeling en doe het gegeven aantal stappen.',
      lang: 'python',
      starter: `def stap(v, P):
    n = len(v)
    return [sum(v[i] * P[i][j] for i in range(n)) for j in range(n)]

def stationair(P, stappen=200):
    n = len(P)
    v = [1 / n] * n
    # herhaal hier de stap
    return v

weer = [[0.8, 0.2], [0.5, 0.5]]
print(stationair(weer))
`,
      solution: `def stap(v, P):
    n = len(v)
    return [sum(v[i] * P[i][j] for i in range(n)) for j in range(n)]

def stationair(P, stappen=200):
    n = len(P)
    v = [1 / n] * n
    for k in range(stappen):
        v = stap(v, P)
    return v

weer = [[0.8, 0.2], [0.5, 0.5]]
print(stationair(weer))
`,
      tests: [
        { name: 'één stap vanaf zon', code: 'assert_equal(stap([1, 0], weer), [0.8, 0.2])' },
        { name: 'het weer: 5/7 zon', code: 'v = stationair(weer)\nassert abs(v[0] - 5 / 7) < 1e-9, v\nassert abs(v[1] - 2 / 7) < 1e-9, v' },
        { name: 'drie toestanden in een kring', code: 'v = stationair([[0.5, 0.5, 0], [0, 0.5, 0.5], [0.5, 0, 0.5]])\nfor x in v:\n    assert abs(x - 1 / 3) < 1e-9, v' },
        { name: 'een ongelijke keten', code: 'v = stationair([[0.9, 0.1], [0.3, 0.7]])\nassert abs(v[0] - 0.75) < 1e-9, v' },
      ],
      hint: 'Een `for`-lus over `range(stappen)` met daarin `v = stap(v, P)`.',
      explain: 'Herhaald vermenigvuldigen heet de **machtsmethode**. Google deed in essentie dit, met een tabel van miljarden pagina’s.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- In een **Markovketen** hangt de volgende stap alleen af van de huidige toestand.
- Kansen over meer stappen vind je door langs alle routes te vermenigvuldigen en op te tellen.
- Op den duur raakt de keten in **evenwicht**: de stationaire verdeling, los van het begin.
- **PageRank** is de stationaire verdeling van een surfer die links volgt en af en toe willekeurig springt.`,
    },
  ],
};

const schatten: Lesson = {
  id: 'ka-schatten',
  title: 'Schatten en betrouwbaarheidsintervallen',
  summary: 'Hoe zeker is een peiling van 1000 mensen?',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een peiling',
      body: `Een bureau vraagt $1000$ willekeurige kiezers of ze op partij X stemmen. $400$ zeggen ja. De schatting is dus $\\hat p = 0{,}40$: het dakje betekent "geschat".

Een ander bureau trekt andere mensen en vindt misschien $0{,}42$. Hoe ver kan de echte waarde $p$ van de schatting af liggen?`,
    },
    {
      kind: 'learn',
      title: 'De standaardfout',
      body: `Elke ondervraagde is als een muntworp: $1$ (ja) met kans $p$, anders $0$. Zo'n worp heeft standaardafwijking $\\sqrt{p(1 - p)}$. Het gemiddelde van $n$ worpen heeft dan, zoals je eerder zag, standaardafwijking

$$\\text{standaardfout} = \\sqrt{\\frac{p(1 - p)}{n}}.$$

Dat is de typische afstand tussen de schatting en de echte waarde.`,
    },
    {
      kind: 'input',
      question: 'Hoe groot is de standaardfout bij $p = 0{,}5$ en $n = 100$?',
      mode: 'number',
      answer: 0.05,
      explain: '$\\sqrt{0{,}25 / 100} = \\sqrt{0{,}0025} = 0{,}05$: zo’n $5$ procentpunt.',
    },
    {
      kind: 'learn',
      title: 'Het interval',
      body: `Bij veel ondervraagden is de schatting ongeveer normaal verdeeld rond $p$. Dan ligt in $95\\%$ van de peilingen de schatting binnen $1{,}96$ standaardfouten van $p$.

Draai het om: het interval

$$\\hat p \\pm 1{,}96 \\sqrt{\\frac{\\hat p(1 - \\hat p)}{n}}$$

bevat in $95\\%$ van de peilingen de echte waarde. Dat heet een **95%-betrouwbaarheidsinterval**. Omdat je $p$ niet kent, vul je de schatting $\\hat p$ in.`,
    },
    {
      kind: 'input',
      question: 'Wat is de marge $1{,}96 \\sqrt{0{,}4 \\cdot 0{,}6 / 1000}$, in procentpunten? Geef één decimaal.',
      mode: 'number',
      answer: 3.0,
      tolerance: 0.02,
      unit: 'procentpunt',
      explain: '$\\sqrt{0{,}00024} \\approx 0{,}0155$, en $1{,}96 \\cdot 0{,}0155 \\approx 0{,}030$. Het interval loopt van ongeveer $37\\%$ tot $43\\%$.',
    },
    {
      kind: 'learn',
      title: 'Honderd peilingen',
      body: `In de figuur kies je zelf de echte waarde. Laat telkens $20$ peilingen tegelijk doen. Elke lijn is een interval; rood zijn de intervallen die de echte waarde missen.

Tel hoe vaak het misgaat.`,
      widget: { type: 'intervallen', props: { p0: 0.4 } },
    },
    {
      kind: 'choice',
      question: 'Wat betekent "95% betrouwbaar"?',
      options: [
        { text: 'Als je de peiling heel vaak herhaalt, vangt ongeveer $95\\%$ van de intervallen de echte waarde', correct: true, why: 'Het gaat over de methode: zo vaak gaat het goed. Elk afzonderlijk interval zit er wel of niet naast.' },
        { text: '$95\\%$ van de ondervraagden stemt binnen het interval', why: 'Het interval gaat over het aandeel kiezers van X, niet over individuele mensen.' },
        { text: 'De peiling zit er hooguit $5$ procentpunt naast', why: 'De marge is hier zo’n $3$ procentpunt. En in $5\\%$ van de peilingen zit je er zelfs verder naast.' },
      ],
      explain: 'Eén op de twintig peilingen zit er dus gewoon naast, zonder dat iemand iets fout deed.',
    },
    {
      kind: 'learn',
      title: 'Vier keer zoveel mensen',
      body: `In de standaardfout staat $n$ onder een wortel. Om de marge te halveren heb je dus **vier keer** zoveel mensen nodig.

Bij $\\hat p = 0{,}5$ is de marge $1{,}96 \\cdot 0{,}5 / \\sqrt n \\approx 1/\\sqrt n$. Dat is de vuistregel uit de cursus over cijfers.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel mensen moet je ongeveer ondervragen voor een marge van $1$ procentpunt, bij $\\hat p = 0{,}5$?',
      mode: 'number',
      answer: 9604,
      tolerance: 0.05,
      hint: 'Los $1{,}96 \\cdot 0{,}5 / \\sqrt n = 0{,}01$ op naar $n$.',
      explain: '$\\sqrt n = 98$, dus $n = 9604$: bijna tien keer zoveel als bij een gewone peiling.',
    },
    {
      kind: 'choice',
      question: 'Heb je voor een peiling in een land met $1{,}4$ miljard inwoners meer mensen nodig dan in Nederland, voor dezelfde marge?',
      options: [
        { text: 'Nee, de marge hangt af van het aantal ondervraagden, niet van het aantal inwoners', correct: true, why: 'In de formule staat alleen $n$. Zolang je een klein deel van de bevolking ondervraagt, maakt de grootte van het land niet uit.' },
        { text: 'Ja, ongeveer tachtig keer zoveel', why: 'Een soeplepel uit een grote pan is net zo representatief als uit een kleine, mits je goed roert.' },
      ],
      explain: 'Goed roeren is hier het punt: de steekproef moet echt willekeurig zijn.',
    },
    {
      kind: 'choice',
      question: 'Een bureau peilt via een website waar iedereen zich kan aanmelden. Wat vangt het betrouwbaarheidsinterval dan **niet** op?',
      options: [
        { text: 'Dat de deelnemers anders kunnen zijn dan de kiezers in het algemeen', correct: true, why: 'Het interval rekent alleen met toevallige afwijkingen. Een scheve steekproef blijft scheef, hoe groot ook.' },
        { text: 'Toevallige schommelingen door wie er toevallig meedoet', why: 'Juist die vangt het interval wel op.' },
      ],
      explain: 'Dit heet een **systematische fout**. Meer mensen ondervragen maakt het interval smaller, maar niet eerlijker.',
    },
    {
      kind: 'code',
      title: 'Een interval berekenen',
      body: 'Schrijf `interval(ja, n)`: het 95%-betrouwbaarheidsinterval als paar `(laag, hoog)`, als `ja` van de `n` ondervraagden ja zeggen. Gebruik `math.sqrt`.',
      lang: 'python',
      starter: `import math

def interval(ja, n):
    p = ja / n
    marge = 1.96 * p * (1 - p) / n
    return (p - marge, p + marge)

print(interval(400, 1000))
`,
      solution: `import math

def interval(ja, n):
    p = ja / n
    marge = 1.96 * math.sqrt(p * (1 - p) / n)
    return (p - marge, p + marge)

print(interval(400, 1000))
`,
      tests: [
        { name: '400 van de 1000', code: 'lo, hi = interval(400, 1000)\nassert abs(lo - 0.36964) < 1e-4 and abs(hi - 0.43036) < 1e-4, (lo, hi)' },
        { name: '50 van de 100', code: 'lo, hi = interval(50, 100)\nassert abs(lo - 0.402) < 1e-9 and abs(hi - 0.598) < 1e-9, (lo, hi)' },
        { name: 'vier keer zoveel mensen, half zo breed', code: 'a = interval(50, 100)\nb = interval(200, 400)\nassert abs((a[1] - a[0]) / (b[1] - b[0]) - 2) < 1e-9' },
      ],
      hint: 'De marge mist een wortel: `1.96 * math.sqrt(p * (1 - p) / n)`.',
      explain: 'Bij heel kleine of heel grote aandelen, of weinig mensen, werkt deze formule minder goed. Dan gebruiken statistici verfijnde varianten.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een schatting $\\hat p$ schommelt rond de echte waarde, met **standaardfout** $\\sqrt{p(1 - p)/n}$.
- Het **95%-betrouwbaarheidsinterval** is $\\hat p \\pm 1{,}96$ standaardfouten. Eén op de twintig keer mist het de echte waarde.
- Twee keer zo nauwkeurig kost vier keer zoveel mensen. De grootte van de bevolking doet er niet toe, een scheve steekproef wel.`,
    },
  ],
};

const toetsen: Lesson = {
  id: 'ka-toetsen',
  title: 'Hypothesetoetsen',
  summary: 'p-waarden, en waarom $p < 0{,}05$ minder zegt dan je denkt.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Is deze munt eerlijk?',
      body: `Je gooit een munt $100$ keer en krijgt $60$ keer kop. Toeval, of is de munt scheef?

Een **hypothesetoets** pakt dat zo aan. Je neemt eerst de saaiste verklaring aan, de **nulhypothese**: de munt is eerlijk. Daarna reken je uit hoe verrassend je uitkomst zou zijn als dat waar is.`,
    },
    {
      kind: 'learn',
      title: 'De p-waarde',
      body: `De **p-waarde** is de kans dat je, als de nulhypothese klopt, een uitkomst krijgt die minstens zo extreem is als de jouwe. Bij $60$ keer kop zijn dat $60$ of meer, of $40$ of minder.

In de figuur zijn dat de rode staafjes. Schuif met het aantal keer kop.`,
      widget: { type: 'toets', props: { mode0: 'munt', n0: 100, k0: 60 } },
    },
    {
      kind: 'input',
      question: 'Lees af: hoe groot is de p-waarde bij $60$ keer kop uit $100$? Geef drie decimalen.',
      mode: 'number',
      answer: 0.057,
      tolerance: 0.02,
      explain: 'Ongeveer $0{,}057$. Bij een eerlijke munt krijg je in bijna $6\\%$ van de gevallen een uitkomst die minstens zo scheef is.',
    },
    {
      kind: 'learn',
      title: 'De grens van 0,05',
      body: `Sinds de statisticus Ronald Fisher in 1925 een vuistregel voorstelde, noemen onderzoekers een resultaat **significant** als $p < 0{,}05$. Dan verwerpen ze de nulhypothese.

$60$ keer kop geeft $p \\approx 0{,}057$: net niet significant. Bij $61$ keer kop is $p \\approx 0{,}035$: wel significant. Eén worp verschil.`,
    },
    {
      kind: 'choice',
      question: 'Bij $61$ keer kop is $p \\approx 0{,}035$. Wat betekent dat?',
      options: [
        { text: 'Als de munt eerlijk is, krijg je in ongeveer $3{,}5\\%$ van de gevallen een uitkomst die minstens zo scheef is', correct: true, why: 'Precies de definitie: een kans over uitkomsten, uitgerekend alsof de munt eerlijk is.' },
        { text: 'De kans dat de munt eerlijk is, is $3{,}5\\%$', why: 'Een heel gewone vergissing. De p-waarde rekent met een eerlijke munt; hij zegt niet hoe waarschijnlijk dat is. Daarvoor heb je Bayes nodig, en een kans vooraf.' },
        { text: 'De munt valt in $3{,}5\\%$ van de worpen op kop', why: 'De munt valt in ongeveer $61\\%$ van de worpen op kop. De $3{,}5\\%$ is iets heel anders.' },
      ],
      explain: 'Bij een munt die je net uit je portemonnee haalt, is een eerlijke munt nog steeds verreweg het waarschijnlijkst, ook bij $p = 0{,}035$.',
    },
    {
      kind: 'learn',
      title: 'Klein effect, grote steekproef',
      body: `Een p-waarde zegt ook niet hoe **groot** een effect is. Met genoeg worpen wordt elk verschil significant, hoe klein ook.

Bij $10\\,000$ worpen met een eerlijke munt is de standaardafwijking van het aantal kop $\\sqrt{10\\,000} / 2 = 50$. Een uitkomst ligt dan in $95\\%$ van de gevallen binnen $1{,}96 \\cdot 50$ van $5000$.`,
    },
    {
      kind: 'input',
      question: 'Vanaf ongeveer hoeveel keer kop uit $10\\,000$ is het resultaat significant?',
      mode: 'number',
      answer: 5098,
      tolerance: 0.0005,
      explain: '$5000 + 1{,}96 \\cdot 50 = 5098$. Een munt die $51\\%$ van de keren kop geeft, is dus "significant scheef", terwijl je er in de praktijk niets van merkt.',
    },
    {
      kind: 'learn',
      title: 'Twintig onderzoeken',
      body: `Stel dat twintig onderzoekers elk een effect onderzoeken dat **niet bestaat**: twintig kleuren snoep, en of elke kleur puistjes veroorzaakt. Bij een effect dat niet bestaat, is elke p-waarde even waarschijnlijk. Een kleine dus ook.

Kies "Twintig onderzoeken" en druk een paar keer op de knop.`,
      widget: { type: 'toets', props: { mode0: 'veel' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel van de twintig onderzoeken geven gemiddeld een significant resultaat?',
      mode: 'number',
      answer: 1,
      explain: '$20 \\cdot 0{,}05 = 1$. Gemiddeld één kleur snoep "veroorzaakt" puistjes, puur door toeval.',
    },
    {
      kind: 'input',
      question: 'Hoe groot is de kans dat minstens één van de twintig significant is? Geef twee decimalen.',
      mode: 'number',
      answer: '1 - 0.95^20',
      tolerance: 0.02,
      hint: 'Reken eerst de kans uit dat er **geen enkele** significant is: $0{,}95^{20}$.',
      explain: '$1 - 0{,}95^{20} \\approx 0{,}64$. En juist dat ene resultaat haalt de krant.',
    },
    {
      kind: 'learn',
      title: 'De replicatiecrisis',
      body: `In 2015 herhaalde een groot project honderd gepubliceerde psychologische onderzoeken. Bijna alle oorspronkelijke studies hadden een significant resultaat; bij de herhaling was dat maar ruim een derde.

Een deel van de verklaring: er wordt veel getoetst, en vooral significante resultaten worden gepubliceerd. Wie lang genoeg zoekt, vindt altijd wel ergens $p < 0{,}05$. Dat heet **p-hacking**.`,
    },
    {
      kind: 'choice',
      question: 'Welke werkwijze maakt valse ontdekkingen juist **waarschijnlijker**?',
      options: [
        { text: 'Blijven analyseren, op steeds andere manieren, tot er iets significants uitkomt', correct: true, why: 'Elke extra toets is een nieuwe kans op toeval. Na twintig pogingen is de kans op een "vondst" al $64\\%$.' },
        { text: 'Vooraf vastleggen welke toets je gaat doen', why: 'Dat heet **preregistratie**, en het beschermt juist tegen p-hacking.' },
        { text: 'Een grotere steekproef nemen en ook de grootte van het effect melden', why: 'Dat maakt een onderzoek juist betrouwbaarder.' },
      ],
      explain: 'Een betrouwbaarheidsinterval voor de grootte van het effect zegt vaak meer dan één p-waarde.',
    },
    {
      kind: 'code',
      title: 'Een p-waarde uitrekenen',
      body: 'Schrijf `p_waarde(kop, n)` voor een tweezijdige toets van een eerlijke munt. Tel de kansen op van alle uitkomsten $j$ die minstens zo ver van $n/2$ liggen als `kop`. De kans op precies $j$ keer kop is `math.comb(n, j) / 2 ** n`. De starter telt alleen de kant van `kop` zelf.',
      lang: 'python',
      starter: `import math

def p_waarde(kop, n):
    totaal = 0
    for j in range(kop, n + 1):
        totaal = totaal + math.comb(n, j) / 2 ** n
    return totaal

print(p_waarde(60, 100))
`,
      solution: `import math

def p_waarde(kop, n):
    afstand = abs(kop - n / 2)
    totaal = 0
    for j in range(n + 1):
        if abs(j - n / 2) >= afstand:
            totaal = totaal + math.comb(n, j) / 2 ** n
    return totaal

print(p_waarde(60, 100))
`,
      tests: [
        { name: '60 uit 100', code: 'assert abs(p_waarde(60, 100) - 0.0569) < 1e-3, p_waarde(60, 100)' },
        { name: '61 uit 100 is significant', code: 'assert p_waarde(61, 100) < 0.05, p_waarde(61, 100)' },
        { name: 'beide kanten', code: 'assert abs(p_waarde(40, 100) - p_waarde(60, 100)) < 1e-12' },
        { name: 'precies de helft', code: 'assert abs(p_waarde(50, 100) - 1) < 1e-12' },
      ],
      hint: 'Bereken eerst `afstand = abs(kop - n / 2)`. Loop dan over alle `j` van $0$ tot en met $n$ en tel mee als `abs(j - n / 2) >= afstand`.',
      explain: 'Dit is de **binomiale toets**. Voor grote $n$ benaderen statistici de staafjes met de normale verdeling.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **hypothesetoets** neemt de nulhypothese aan en meet hoe verrassend de uitkomst dan is: de **p-waarde**.
- $p < 0{,}05$ heet significant. Het is **niet** de kans dat de nulhypothese waar is, en het zegt niets over hoe groot een effect is.
- Wie veel toetst, vindt door toeval altijd wel iets. Vooraf vastleggen wat je toetst, en effecten met intervallen melden, helpt daartegen.`,
    },
  ],
};

export const kansrekening: Course = {
  id: 'kansrekening',
  track: 'wiskunde',
  title: 'Kansrekening en statistiek',
  tagline: 'Redeneren onder onzekerheid, en ontdekken waar je intuïtie je bedriegt.',
  description: 'Kansrekening is de wiskunde van het onvoorspelbare, en het vak waarin intuïtie het vaakst faalt. Je leert systematisch tellen, voorwaardelijke kansen en de regel van Bayes, verwachting en spreiding, en waarom de normale verdeling overal opduikt. Onderweg simuleer je de beroemdste paradoxen zelf in code.',
  level: 'midden',
  art: 'galton',
  prereq: ['fundamenten'],
  lessons: [tellen, bayes, verwachting, normaal, markov, schatten, toetsen],
};
