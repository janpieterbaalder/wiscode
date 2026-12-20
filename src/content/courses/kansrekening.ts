import type { Course } from '../../types';

export const kansrekening: Course = {
  id: 'kansrekening',
  track: 'wiskunde',
  title: 'Kansrekening en statistiek',
  tagline: 'Redeneren onder onzekerheid — en ontdekken waar je intuïtie je bedriegt.',
  description: 'Kansrekening is de wiskunde van het onvoorspelbare, en het vak waarin intuïtie het vaakst faalt. Je leert systematisch tellen, voorwaardelijke kansen en de regel van Bayes, verwachting en spreiding, en waarom de normale verdeling overal opduikt. Onderweg simuleer je de beroemdste paradoxen zelf in code.',
  level: 'midden',
  art: 'galton',
  prereq: ['fundamenten'],
  lessons: [
    {
      id: 'ka-tellen',
      title: 'Tellen en kansen',
      summary: 'Gunstig gedeeld door mogelijk — en slim tellen als het er veel zijn.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'De regel van Laplace',
          body: `Als alle uitkomsten van een experiment **even waarschijnlijk** zijn, dan is de kans op een gebeurtenis $A$

$$P(A) = \\frac{\\text{aantal uitkomsten in } A}{\\text{totaal aantal uitkomsten}}.$$

Met twee dobbelstenen zijn er $6 \\times 6 = 36$ even waarschijnlijke uitkomsten (onderscheid de rode en de blauwe steen!). Kansrekening begint dus met **tellen**.`,
        },
        {
          kind: 'input',
          question: 'Je gooit met twee dobbelstenen. Wat is de kans dat de som $7$ is?',
          mode: 'number',
          answer: '6/36',
          explain: '$(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$: zes van de $36$, dus $\\tfrac16$. Geen enkele andere som is zo waarschijnlijk.',
        },
        {
          kind: 'learn',
          title: 'Slim tellen',
          body: `- **Productregel.** Kies je eerst uit $m$ en daarna uit $n$ mogelijkheden, dan zijn er $m \\cdot n$ combinaties.
- **Permutaties.** $n$ verschillende dingen op een rij zetten kan op $n! = n(n-1)\\cdots 1$ manieren.
- **Combinaties.** $k$ dingen kiezen uit $n$, zonder op de volgorde te letten, kan op
$$\\binom nk = \\frac{n!}{k!\\,(n-k)!}$$
manieren. Spreek uit: "$n$ boven $k$".`,
        },
        {
          kind: 'input',
          question: 'Op hoeveel manieren zet je $5$ verschillende boeken op een plank?',
          mode: 'number',
          answer: 120,
          explain: '$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.',
        },
        {
          kind: 'input',
          question: 'Hoeveel verschillende handen van $2$ kaarten kun je trekken uit $5$ kaarten?',
          mode: 'number',
          answer: 10,
          explain: '$\\binom52 = \\dfrac{5 \\cdot 4}{2} = 10$. Delen door $2$ omdat "eerst A dan B" dezelfde hand is als "eerst B dan A".',
        },
        {
          kind: 'choice',
          question: 'Hoeveel mensen moeten er in een kamer zijn voor de kans dat er twee op dezelfde dag jarig zijn groter is dan $50\\%$?',
          options: [
            { text: '$23$', correct: true, why: 'Bij $23$ mensen zijn er al $\\binom{23}{2} = 253$ paren, en elk paar kan een treffer zijn.' },
            { text: '$183$', why: 'Dat is de helft van $365$ — de intuïtieve maar verkeerde gedachte.' },
            { text: '$366$', why: 'Pas dan is het **zeker** (duivenhokprincipe), maar de $50\\%$ wordt veel eerder bereikt.' },
          ],
          explain: 'Dit is de **verjaardagsparadox**. Hij is geen curiositeit: in de cryptografie bepaalt hij hoe lang een hashfunctie moet zijn om botsingen te vermijden.',
        },
        {
          kind: 'learn',
          title: 'Tel het tegendeel',
          body: `"Minstens twee jarig op dezelfde dag" is lastig te tellen. Het **complement** — "allemaal verschillend" — is makkelijk:

$$P(\\text{allemaal verschillend}) = \\frac{365}{365} \\cdot \\frac{364}{365} \\cdot \\frac{363}{365} \\cdots \\frac{365 - n + 1}{365}.$$

En $P(\\text{niet } A) = 1 - P(A)$. Deze truc — tel wat je niet wilt — is een van de nuttigste in het hele vak.`,
        },
        {
          kind: 'code',
          title: 'De verjaardagsparadox narekenen',
          body: 'Schrijf `verjaardag(n)`: de kans dat er in een groep van `n` mensen minstens twee op dezelfde dag jarig zijn (365 dagen, alle even waarschijnlijk).',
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
          explain: 'Bij $n = 70$ is de kans al $99{,}9\\%$. Bij $366$ mensen wordt een van de factoren $0$, en is de kans precies $1$.',
        },
      ],
    },
    {
      id: 'ka-bayes',
      title: 'Voorwaardelijke kans en Bayes',
      summary: 'Hoe nieuw bewijs een kans verandert — en waarom een positieve test vaak loos alarm is.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Kans, gegeven dat…',
          body: `De **voorwaardelijke kans** $P(A \\mid B)$ is de kans op $A$ als je al weet dat $B$ is gebeurd. Je beperkt je wereld tot $B$:

$$P(A \\mid B) = \\frac{P(A \\text{ en } B)}{P(B)}.$$

Bij even waarschijnlijke uitkomsten: tel binnen $B$ hoeveel er ook in $A$ liggen.`,
        },
        {
          kind: 'input',
          question: 'Je gooit twee dobbelstenen en hoort dat de som $8$ is. Wat is de kans dat er een $3$ bij zit?',
          mode: 'number',
          answer: '2/5',
          explain: 'Som $8$: $(2,6), (3,5), (4,4), (5,3), (6,2)$ — vijf uitkomsten. Met een $3$: twee. Dus $\\tfrac25$.',
        },
        {
          kind: 'learn',
          title: 'De testparadox',
          body: `Een ziekte komt voor bij $1\\%$ van de mensen. Een test herkent $90\\%$ van de zieken (**sensitiviteit**) en geeft bij $95\\%$ van de gezonden terecht "negatief" (**specificiteit**). Je test positief. Hoe groot is de kans dat je ziek bent?

De meeste mensen — ook veel artsen in onderzoeken — zeggen $90\\%$. Denk in aantallen. Van $10\\,000$ mensen zijn er $100$ ziek; daarvan testen er $90$ positief. Van de $9900$ gezonden testen er $5\\% \\cdot 9900 = 495$ **ook** positief.

Speel met de schuiven en kijk hoe klein het rode deel van de positieven is.`,
          widget: { type: 'bayes', props: { prev0: 0.01, sens0: 0.9, spec0: 0.95 } },
        },
        {
          kind: 'input',
          question: 'Wat is de kans dat je ziek bent als je positief test? (Geef een kans tussen $0$ en $1$, op twee decimalen.)',
          mode: 'number',
          answer: '90/585',
          tolerance: 0.005,
          explain: 'Van de $90 + 495 = 585$ positieven zijn er $90$ ziek: $\\tfrac{90}{585} \\approx 0{,}15$. Ruim vijf op de zes positieve uitslagen zijn loos alarm — omdat de ziekte zeldzaam is.',
        },
        {
          kind: 'learn',
          title: 'De regel van Bayes',
          body: `In formulevorm draait de regel van Bayes een voorwaardelijke kans om:

$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}.$$

Lees het als een update: je begint met een **a-priorikans** $P(A)$ (hier: $1\\%$), je ziet bewijs $B$ (een positieve test), en je eindigt met een **a-posteriorikans** $P(A \\mid B)$ (hier: $15\\%$). Het bewijs vermenigvuldigde je overtuiging met een factor $15$ — maar vanaf een heel lage start.

Spamfilters, medische diagnose, zoekmachines en zelfrijdende auto's redeneren allemaal zo.`,
        },
        {
          kind: 'choice',
          question: 'Wat verhoogt de kans dat een positief geteste persoon echt ziek is het meest?',
          options: [
            { text: 'Alleen mensen met klachten testen, zodat de a-priorikans hoger is', correct: true, why: 'Bij een prevalentie van $30\\%$ in plaats van $1\\%$ stijgt de kans op ziek-bij-positief naar ruim $88\\%$.' },
            { text: 'De test twee keer zo snel uitvoeren', why: 'Snelheid verandert niets aan de kansen.' },
            { text: 'Meer mensen testen', why: 'Het aantal geteste mensen verandert de verhoudingen niet.' },
          ],
          explain: 'Een tweede, onafhankelijke positieve test helpt ook enorm: dan wordt $15\\%$ de nieuwe a-priorikans. Dat reken je zo zelf uit.',
        },
        {
          kind: 'code',
          title: 'Bayes als functie',
          body: 'Schrijf `bayes(prior, sens, spec)`: de kans op ziek na een positieve test. Gebruik $P(\\text{pos}) = \\text{sens} \\cdot \\text{prior} + (1 - \\text{spec})(1 - \\text{prior})$.',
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
            { name: 'prior 50%, symmetrische test', code: 'assert abs(bayes(0.5, 0.9, 0.9) - 0.9) < 1e-9' },
            { name: 'twee positieve tests na elkaar', code: 'assert abs(bayes(bayes(0.01, 0.9, 0.95), 0.9, 0.95) - 0.766) < 1e-3' },
          ],
          explain: 'Na twee onafhankelijke positieve tests is de kans al $77\\%$. Zo combineert Bayes bewijs: de uitkomst van de ene update is de prior voor de volgende.',
        },
        {
          kind: 'learn',
          title: 'Het Monty Hall-probleem',
          body: `Een spelshow met drie deuren: achter één staat een auto, achter twee een geit. Je kiest een deur. De presentator, die weet waar de auto staat, opent een **andere** deur met een geit. Je mag wisselen naar de laatste dichte deur.

Wisselen of niet? Het lijkt $50/50$ — twee deuren, één auto. Maar de presentator gaf je informatie: hij kón niet de deur met de auto openen.

Bedenk: met kans $\\tfrac23$ was je eerste keuze een geit. Dan **moest** de presentator de andere geit tonen, en staat de auto achter de laatste deur.`,
        },
        {
          kind: 'input',
          question: 'Wat is je winkans als je **altijd wisselt**?',
          mode: 'number',
          answer: '2/3',
          tolerance: 0.01,
          explain: 'Wisselen wint precies als je eerste keuze fout was: kans $\\tfrac23$. Toen Marilyn vos Savant dit in 1990 publiceerde, schreven duizenden lezers — onder wie wiskundigen — dat ze ongelijk had. Ze had gelijk.',
        },
        {
          kind: 'code',
          title: 'Simuleer het zelf',
          body: 'Overtuigd? Laat de computer het spel honderdduizenden keren spelen. Schrijf in JavaScript `montyHall(wissel, n)` die `n` spellen simuleert en de fractie gewonnen spellen teruggeeft.',
          lang: 'javascript',
          starter: `function montyHall(wissel, n) {
  let gewonnen = 0;
  for (let i = 0; i < n; i++) {
    const auto = Math.floor(Math.random() * 3);
    let keuze = Math.floor(Math.random() * 3);
    // 1. de presentator opent een deur die niet 'auto' en niet 'keuze' is
    // 2. als wissel: kies de deur die niet 'keuze' en niet open is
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
          explain: 'Met $200\\,000$ spellen is de standaardafwijking van je schatting ongeveer $0{,}001$. Simulatie is een krachtige manier om een kansberekening te controleren — of om er een te vinden als de wiskunde te moeilijk wordt.',
        },
      ],
    },
    {
      id: 'ka-verwachting',
      title: 'Verwachting en spreiding',
      summary: 'Wat je op de lange duur gemiddeld krijgt, en hoe ver je daar per keer vanaf zit.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'De verwachtingswaarde',
          body: `Een **stochastische variabele** $X$ is een getal dat van het toeval afhangt, zoals de worp van een dobbelsteen. De **verwachtingswaarde** is het gewogen gemiddelde van de mogelijke waarden:

$$E[X] = \\sum_x x \\cdot P(X = x).$$

Voor een dobbelsteen: $E[X] = (1 + 2 + 3 + 4 + 5 + 6) \\cdot \\tfrac16 = 3{,}5$ — een waarde die je nooit gooit, maar wel het langetermijngemiddelde.`,
        },
        {
          kind: 'input',
          question: 'Een spel: je betaalt €1, gooit een dobbelsteen en krijgt €3 bij een zes (anders niets). Wat is je verwachte winst per spel in euro?',
          mode: 'number',
          answer: -0.5,
          unit: '€',
          explain: '$3 \\cdot \\tfrac16 - 1 = -0{,}5$. Op de lange duur verlies je vijftig cent per spel. Elk casinospel is zo ontworpen dat de verwachting voor jou negatief is.',
        },
        {
          kind: 'learn',
          title: 'Lineariteit: de stille superkracht',
          body: `Voor **alle** stochastische variabelen — ook afhankelijke — geldt

$$E[X + Y] = E[X] + E[Y], \\qquad E[cX] = c\\,E[X].$$

Een klassiek voorbeeld. $n$ mensen geven hun jas af bij de garderobe; de jassen worden willekeurig teruggegeven. Hoeveel mensen krijgen gemiddeld hun eigen jas terug?

Laat $X_i = 1$ als persoon $i$ zijn eigen jas krijgt, anders $0$. Dan is $E[X_i] = \\tfrac1n$, en het totaal is $X_1 + \\cdots + X_n$.`,
        },
        {
          kind: 'choice',
          question: 'Hoeveel mensen krijgen gemiddeld hun eigen jas terug, bij $n$ mensen?',
          options: [
            { text: 'Precies $1$, ongeacht $n$', correct: true, why: '$n \\cdot \\tfrac1n = 1$. De $X_i$ zijn afhankelijk, maar voor lineariteit maakt dat niets uit.' },
            { text: '$n/2$', why: 'Dan zou elke persoon kans $\\tfrac12$ hebben.' },
            { text: 'Bijna $0$ voor grote $n$', why: 'Elke persoon afzonderlijk wordt minder kansrijk, maar er zijn ook meer personen.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Variantie en standaardafwijking',
          body: `De verwachting zegt niets over de spreiding. Daarvoor is er de **variantie**, de verwachte gekwadrateerde afwijking van het gemiddelde $\\mu = E[X]$:

$$\\text{Var}(X) = E\\big[(X - \\mu)^2\\big] = E[X^2] - \\mu^2.$$

De **standaardafwijking** $\\sigma = \\sqrt{\\text{Var}(X)}$ heeft dezelfde eenheid als $X$ zelf.`,
        },
        {
          kind: 'input',
          question: 'Een munt: $X = 1$ bij kop, $X = 0$ bij munt. Wat is $\\text{Var}(X)$?',
          mode: 'number',
          answer: 0.25,
          explain: '$E[X] = \\tfrac12$ en $E[X^2] = \\tfrac12$ (want $0^2 = 0$ en $1^2 = 1$). Dus $\\text{Var}(X) = \\tfrac12 - \\tfrac14 = \\tfrac14$.',
        },
        {
          kind: 'learn',
          title: 'De wet van de grote aantallen',
          body: `Gooi je vaak genoeg, dan komt het **gemiddelde** van je worpen willekeurig dicht bij de verwachting. Dat is de **wet van de grote aantallen**. Preciezer: het gemiddelde van $n$ worpen heeft standaardafwijking $\\sigma / \\sqrt n$. Wil je twee keer zo nauwkeurig, dan heb je vier keer zoveel worpen nodig.

Kijk hoe grillig het pad in het begin is, en hoe het daarna tot rust komt.`,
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
          explain: 'In 1913 viel de bal in het casino van Monte Carlo $26$ keer achter elkaar op zwart. Gokkers verloren miljoenen door steeds hoger op rood te zetten.',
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
          hint: '`v.items()` geeft paren `(waarde, kans)`.',
        },
      ],
    },
    {
      id: 'ka-normaal',
      title: 'De normale verdeling',
      summary: 'Waarom de klokvorm overal opduikt: de centrale limietstelling.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Het bord van Galton',
          body: `Een bal valt door rijen pinnen en gaat bij elke pin met kans $\\tfrac12$ naar links of rechts. Het vak waarin hij eindigt is het **aantal keer rechts**.

Na $n$ rijen is de kans op precies $k$ keer rechts

$$P(k) = \\binom nk \\left(\\tfrac12\\right)^n,$$

de **binomiale verdeling**: er zijn $\\binom nk$ paden die $k$ keer rechts gaan, elk met kans $2^{-n}$.`,
          widget: { type: 'galton', props: { rows0: 10 } },
        },
        {
          kind: 'input',
          question: 'Bij $10$ rijen: wat is de kans dat een bal precies in het middelste vak ($5$ keer rechts) valt? (Op drie decimalen.)',
          mode: 'number',
          answer: '252/1024',
          tolerance: 0.002,
          explain: '$\\binom{10}{5} / 2^{10} = 252 / 1024 \\approx 0{,}246$. Zelfs het waarschijnlijkste vak krijgt minder dan een kwart van de ballen.',
        },
        {
          kind: 'learn',
          title: 'De centrale limietstelling',
          body: `Elk vak is een **som** van veel kleine, onafhankelijke toevalsstapjes (links $= 0$, rechts $= 1$). De **centrale limietstelling** zegt: zo'n som is bij benadering **normaal verdeeld**, wat de afzonderlijke stapjes ook zijn:

$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}.$$

Daarom zie je de klokvorm bij lichaamslengte (veel genen en omgevingsfactoren), meetfouten (veel kleine verstoringen) en examencijfers. En daarom werkt statistiek: gemiddelden gedragen zich voorspelbaar, ook als individuele metingen dat niet doen.`,
        },
        {
          kind: 'learn',
          title: 'De 68–95–99,7-regel',
          body: `Bij elke normale verdeling ligt:

- ongeveer $68\\%$ binnen $1\\sigma$ van het gemiddelde;
- ongeveer $95\\%$ binnen $2\\sigma$;
- ongeveer $99{,}7\\%$ binnen $3\\sigma$.

Om waarden te vergelijken **standaardiseer** je: $z = \\dfrac{x - \\mu}{\\sigma}$ vertelt hoeveel standaardafwijkingen $x$ van het gemiddelde ligt.`,
          widget: { type: 'normal', props: { mu0: 0, sigma0: 1 } },
        },
        {
          kind: 'input',
          question: 'Lengtes van volwassen mannen zijn ongeveer normaal verdeeld met $\\mu = 183$ cm en $\\sigma = 7$ cm. Wat is de $z$-score van iemand van $197$ cm?',
          mode: 'number',
          answer: 2,
          explain: '$z = \\dfrac{197 - 183}{7} = 2$.',
        },
        {
          kind: 'choice',
          question: 'Ongeveer welk deel van deze mannen is langer dan $197$ cm?',
          options: [
            { text: 'Ongeveer $2{,}5\\%$', correct: true, why: '$95\\%$ ligt binnen $2\\sigma$; de overige $5\\%$ verdeelt zich gelijk over beide staarten. (Precies: $2{,}3\\%$.)' },
            { text: 'Ongeveer $5\\%$', why: 'Dat is beide staarten samen: zowel langer dan $197$ als korter dan $169$ cm.' },
            { text: 'Ongeveer $16\\%$', why: 'Dat geldt voor langer dan $1\\sigma$ boven het gemiddelde.' },
          ],
        },
        {
          kind: 'code',
          title: 'De binomiale verdeling exact',
          body: 'Schrijf `binomiaal(n, p)` die een lijst teruggeeft met $P(k) = \\binom nk p^k (1-p)^{n-k}$ voor $k = 0, \\ldots, n$. Gebruik `math.comb`.',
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
          explain: 'Plot `binomiaal(100, 0.5)` in je hoofd: een vrijwel perfecte klok rond $50$ met $\\sigma = \\sqrt{100 \\cdot \\tfrac12 \\cdot \\tfrac12} = 5$. Dat is de centrale limietstelling aan het werk.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Markovketens', summary: 'Toevalswandelingen, stationaire verdelingen en PageRank.' },
    { title: 'Schatten en betrouwbaarheidsintervallen', summary: 'Hoe zeker is een peiling van 1000 mensen?' },
    { title: 'Hypothesetoetsen', summary: 'p-waarden, en waarom $p < 0{,}05$ minder zegt dan je denkt.' },
    { title: 'Informatie en entropie', summary: 'Shannon: hoeveel bits zit er in een bericht?' },
  ],
};
