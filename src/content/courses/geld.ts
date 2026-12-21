import type { Course, Lesson } from '../../types';

// Rekenen met geld: procenten, groei en risico, in kleine stappen.
// Het gaat om begrijpen en narekenen, niet om financieel advies.

const procenten: Lesson = {
  id: 'ge-procenten',
  title: 'Procenten op procenten',
  summary: 'Waarom 20% erbij en dan 20% eraf niet op het begin uitkomt.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Even opfrissen',
      body: `**Procent** betekent "per honderd". $20\\%$ van iets is $\\tfrac{20}{100}$ deel ervan.

$20\\%$ van $\\text{€}50$ is $0{,}20 \\times 50 = \\text{€}10$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $15\\%$ van $\\text{€}80$?',
      mode: 'number',
      answer: 12,
      unit: 'euro',
      explain: '$0{,}15 \\times 80 = 12$. Of: $10\\%$ is $8$, $5\\%$ is $4$, samen $12$.',
    },
    {
      kind: 'learn',
      title: 'Erbij in één keer',
      body: `Een prijs van $\\text{€}50$ wordt $20\\%$ duurder. Je kunt eerst $20\\%$ uitrekenen en optellen: $50 + 10 = 60$.

Sneller: de nieuwe prijs is $100\\% + 20\\% = 120\\%$ van de oude. Dus keer $1{,}20$:

$$50 \\times 1{,}20 = 60.$$

Dat getal $1{,}20$ heet de **groeifactor**. Bij $20\\%$ eraf is de factor $0{,}80$.`,
    },
    {
      kind: 'input',
      question: 'Een fiets van $\\text{€}400$ wordt $15\\%$ duurder. Wat kost hij nu?',
      mode: 'number',
      answer: 460,
      unit: 'euro',
      explain: '$400 \\times 1{,}15 = 460$.',
    },
    {
      kind: 'choice',
      question: 'Je krijgt $8\\%$ korting. Met welk getal vermenigvuldig je de prijs?',
      options: [
        { text: '$0{,}92$', correct: true, why: 'Je betaalt $100\\% - 8\\% = 92\\%$ van de prijs.' },
        { text: '$0{,}08$', why: 'Dan houd je alleen de korting over, niet de prijs.' },
        { text: '$1{,}08$', why: 'Dat is $8\\%$ erbij, niet eraf.' },
        { text: '$0{,}8$', why: 'Dat is $20\\%$ korting.' },
      ],
      explain: 'Korting van $p\\%$: keer $1 - \\tfrac{p}{100}$.',
    },
    {
      kind: 'learn',
      title: 'Erbij en weer eraf',
      body: `Een winkel verhoogt een prijs van $\\text{€}100$ met $20\\%$: $\\text{€}120$. Daarna geeft hij $20\\%$ korting. Je komt uit op $\\text{€}96$, niet op $\\text{€}100$.

Want de korting is $20\\%$ van $120$: dat is $24$, meer dan de $20$ die erbij kwam. In factoren: $1{,}2 \\times 0{,}8 = 0{,}96$.

Probeer andere percentages, en draai de volgorde om.`,
      widget: { type: 'opaf', props: { up0: 20, down0: 20 } },
    },
    {
      kind: 'choice',
      question: 'Een aandeel stijgt $50\\%$ en daalt daarna $50\\%$. Waar sta je ten opzichte van het begin?',
      options: [
        { text: 'Op $75\\%$', correct: true, why: '$1{,}5 \\times 0{,}5 = 0{,}75$. Je bent een kwart kwijt.' },
        { text: 'Op $100\\%$', why: 'De daling van $50\\%$ gaat over het hogere bedrag, dus je verliest meer dan je won.' },
        { text: 'Op $50\\%$', why: 'Reken het na met €100: eerst €150, dan de helft daarvan.' },
      ],
      explain: 'De volgorde maakt niet uit: $0{,}5 \\times 1{,}5$ is ook $0{,}75$.',
    },
    {
      kind: 'input',
      question: 'Een prijs daalt $20\\%$. Met hoeveel procent moet hij daarna stijgen om weer op de oude prijs te komen?',
      mode: 'number',
      answer: 25,
      unit: '%',
      hint: 'Begin met €100. Na de daling is het €80. Hoeveel procent van €80 moet erbij?',
      explain: 'Van $80$ naar $100$ is $20$ erbij, en $20$ is $25\\%$ van $80$. In factoren: $1 : 0{,}8 = 1{,}25$.',
    },
    {
      kind: 'learn',
      title: 'Procent en procentpunt',
      body: `De rente stijgt van $2\\%$ naar $3\\%$. Is dat $1\\%$ erbij? Dat hangt af van wat je bedoelt.

- Het verschil tussen de twee percentages is $1$ **procentpunt**.
- Maar $3$ is $50\\%$ meer dan $2$: de rente is anderhalf keer zo hoog geworden.

Kranten halen die twee nogal eens door elkaar.`,
    },
    {
      kind: 'choice',
      question: 'Een partij gaat in een peiling van $10\\%$ naar $12\\%$ van de stemmen. Wat is juist?',
      options: [
        { text: '$2$ procentpunt erbij, en dat is $20\\%$ meer kiezers', correct: true, why: '$12$ is $1{,}2$ keer $10$.' },
        { text: '$2\\%$ meer kiezers', why: 'Het verschil van $2$ is in procentpunten. Ten opzichte van $10$ is het $20\\%$.' },
        { text: '$12\\%$ meer kiezers', why: '$12\\%$ is de nieuwe uitslag, niet de groei.' },
      ],
      explain: 'Procentpunten tel je af; procenten groei reken je ten opzichte van het begin.',
    },
    {
      kind: 'learn',
      title: 'Terugrekenen',
      body: `In Nederland zit er op de meeste dingen $21\\%$ btw. Een prijs van $\\text{€}121$ inclusief btw is $121 : 1{,}21 = \\text{€}100$ zonder btw.

Haal je er $21\\%$ af, dan kom je verkeerd uit: $121 \\times 0{,}79 \\approx 95{,}59$. De $21\\%$ ging over de prijs **zonder** btw, dus je moet terug-delen.`,
    },
    {
      kind: 'input',
      question: 'Een jas kost $\\text{€}60{,}50$ inclusief $21\\%$ btw. Wat is de prijs zonder btw?',
      mode: 'number',
      answer: 50,
      unit: 'euro',
      explain: '$60{,}50 : 1{,}21 = 50$.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- $p\\%$ erbij: keer $1 + \\tfrac{p}{100}$.
- $p\\%$ eraf: keer $1 - \\tfrac{p}{100}$.
- Meerdere stappen na elkaar: vermenigvuldig de factoren.
- Terug naar het begin: deel door de factor.

Met deze vier regels reken je in de rest van de cursus alles uit.`,
    },
  ],
};

const rente: Lesson = {
  id: 'ge-rente',
  title: 'Rente op rente',
  summary: 'Exponentiële groei, en de vuistregel van 72.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Rente',
      body: `Je zet $\\text{€}1000$ op een spaarrekening met $5\\%$ rente per jaar. Na een jaar krijg je $5\\%$ van $1000$ erbij: $\\text{€}50$. Je hebt dan $\\text{€}1050$.`,
    },
    {
      kind: 'learn',
      title: 'Het tweede jaar',
      body: `In het tweede jaar krijg je $5\\%$ over $\\text{€}1050$: dat is $\\text{€}52{,}50$. Je krijgt nu ook rente over de rente van vorig jaar.

Elk jaar gaat het bedrag keer $1{,}05$. Na $n$ jaar heb je

$$1000 \\times 1{,}05^n.$$`,
    },
    {
      kind: 'input',
      question: 'Je zet $\\text{€}1000$ vast tegen $10\\%$ rente per jaar. Hoeveel staat er na $2$ jaar?',
      mode: 'number',
      answer: 1210,
      unit: 'euro',
      explain: '$1000 \\times 1{,}1 = 1100$, en $1100 \\times 1{,}1 = 1210$. Het tweede jaar levert $110$ op in plaats van $100$.',
    },
    {
      kind: 'learn',
      title: 'Rente op rente in beeld',
      body: `Grijs is wat je inlegde. Blauw is de rente die je zou krijgen als je alleen rente over je inleg kreeg. Rood is de rente over eerdere rente: in het begin bijna niets, na dertig jaar het grootste stuk.

Zet de rente eens op $8\\%$ en de looptijd op $40$ jaar.`,
      widget: { type: 'rente', props: { amount: 1000, rate0: 5, years0: 30 } },
    },
    {
      kind: 'choice',
      question: 'Waarom groeit het bedrag elk jaar met méér euro’s, terwijl het percentage gelijk blijft?',
      options: [
        { text: 'Omdat de rente over een steeds groter bedrag gaat', correct: true, why: '$5\\%$ van een groter bedrag is meer geld.' },
        { text: 'Omdat de bank de rente elk jaar verhoogt', why: 'De rente blijft hier gewoon $5\\%$.' },
        { text: 'Dat klopt niet: het groeit elk jaar evenveel', why: 'Dat zou gelden als je alleen rente over je inleg kreeg (de blauwe strook).' },
      ],
      explain: 'Een vast percentage per stap geeft **exponentiële groei**: steeds sneller, in euro’s.',
    },
    {
      kind: 'input',
      question: 'Hoeveel is $\\text{€}1000$ na $10$ jaar tegen $5\\%$? Je mag de berekening intypen, zoals `1000*1.05^10`.',
      mode: 'number',
      answer: '1000*1.05^10',
      tolerance: 0.001,
      unit: 'euro',
      explain: '$1000 \\times 1{,}05^{10} \\approx 1628{,}89$. Zonder rente op rente was het $1500$.',
    },
    {
      kind: 'learn',
      title: 'De vuistregel van 72',
      body: `Hoe lang duurt het voor je geld verdubbelt? Deel $72$ door het rentepercentage:

$$\\text{verdubbeltijd} \\approx \\frac{72}{\\text{rente in }\\%}.$$

Bij $6\\%$: ongeveer $72 : 6 = 12$ jaar. Controle: $1{,}06^{12} \\approx 2{,}01$.`,
    },
    {
      kind: 'input',
      question: 'Na hoeveel jaar is je geld ongeveer verdubbeld bij $8\\%$ rente?',
      mode: 'number',
      answer: 9,
      unit: 'jaar',
      explain: '$72 : 8 = 9$. En inderdaad: $1{,}08^9 \\approx 2{,}00$.',
    },
    {
      kind: 'input',
      question: 'En bij $3\\%$?',
      mode: 'number',
      answer: 24,
      unit: 'jaar',
      explain: '$72 : 3 = 24$. Precies uitgerekend is het $23{,}4$ jaar: de regel is een handige benadering.',
    },
    {
      kind: 'learn',
      title: 'Waarom juist 72?',
      body: `De precieze verdubbeltijd reken je uit met logaritmen. Voor gewone rentes komt dat dicht bij $72$ gedeeld door het percentage uit.

$72$ is gekozen omdat het zo goed deelbaar is: door $2, 3, 4, 6, 8, 9$ en $12$. Zo kun je het uit je hoofd doen.`,
    },
    {
      kind: 'choice',
      question: 'Bij $7\\%$ rente: hoeveel meer heb je op je 65e als je op je 25e $\\text{€}1000$ inlegt, in plaats van op je 35e?',
      options: [
        { text: 'Ongeveer twee keer zoveel', correct: true, why: 'Tien jaar extra bij $7\\%$ is ongeveer één verdubbeling ($72 : 7 \\approx 10$): ruim $\\text{€}14\\,900$ tegen ruim $\\text{€}7600$.' },
        { text: 'Ongeveer $\\text{€}700$ meer', why: 'Dat zou tien jaar rente over alleen de inleg zijn. Rente op rente doet veel meer.' },
        { text: 'Evenveel: het is dezelfde inleg', why: 'De vroege inleg heeft tien jaar langer om te groeien.' },
      ],
      explain: 'Bij exponentiële groei is tijd het belangrijkste ingrediënt.',
    },
    {
      kind: 'code',
      title: 'Jaar na jaar in Python',
      body: `Maak de functie \`saldo\` af: begin met \`bedrag\` en tel er elk jaar de rente bij op. \`rente\` is een percentage, zoals \`5\`.`,
      lang: 'python',
      starter: 'def saldo(bedrag, rente, jaren):\n    for jaar in range(jaren):\n        pass  # vervang dit: het bedrag groeit met de rente\n    return bedrag\n',
      solution: 'def saldo(bedrag, rente, jaren):\n    for jaar in range(jaren):\n        bedrag = bedrag * (1 + rente / 100)\n    return bedrag\n',
      tests: [
        { name: '€1000, 10%, 2 jaar', code: 'assert abs(saldo(1000, 10, 2) - 1210) < 1e-6' },
        { name: '€500, 4%, 3 jaar', code: 'assert abs(saldo(500, 4, 3) - 562.432) < 1e-6' },
        { name: '0 jaar: niets veranderd', code: 'assert_equal(saldo(1000, 5, 0), 1000)' },
      ],
      hint: 'In de lus: `bedrag = bedrag * (1 + rente / 100)`.',
      explain: 'Dit is precies $\\text{bedrag} \\times (1 + \\tfrac{r}{100})^{\\text{jaren}}$, maar dan stap voor stap.',
    },
  ],
};

const inflatie: Lesson = {
  id: 'ge-inflatie',
  title: 'Inflatie',
  summary: 'Wat een euro over twintig jaar nog waard is.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Alles wordt duurder',
      body: `**Inflatie** betekent dat prijzen gemiddeld stijgen. Bij $2\\%$ inflatie kost wat nu $\\text{€}100$ kost, over een jaar $\\text{€}102$.

Het is dezelfde rekensom als rente, maar dan voor prijzen: elk jaar keer $1{,}02$.`,
    },
    {
      kind: 'learn',
      title: 'Hoeveel inflatie is normaal?',
      body: `De Europese Centrale Bank probeert de inflatie rond $2\\%$ per jaar te houden. Soms gaat het mis: in 2022 stegen de prijzen in Nederland met ongeveer $10\\%$.`,
    },
    {
      kind: 'input',
      question: 'Een boodschappenmand kost $\\text{€}50$. Wat kost hij na een jaar met $10\\%$ inflatie?',
      mode: 'number',
      answer: 55,
      unit: 'euro',
      explain: '$50 \\times 1{,}1 = 55$.',
    },
    {
      kind: 'learn',
      title: 'Koopkracht',
      body: `Andersom kun je vragen: wat is $\\text{€}100$ over tien jaar nog waard, in prijzen van nu?

Bij $2\\%$ inflatie zijn de prijzen dan keer $1{,}02^{10} \\approx 1{,}22$. Je $\\text{€}100$ koopt dan wat nu $100 : 1{,}22 \\approx \\text{€}82$ kost.`,
      widget: { type: 'rente', props: { amount: 100, rate0: 2, years0: 10, mode: 'koopkracht' } },
    },
    {
      kind: 'input',
      question: 'De inflatie is $3\\%$. Hoeveel is $\\text{€}100$ na een jaar nog waard, in prijzen van nu? Rond af op centen.',
      mode: 'number',
      answer: 97.09,
      tolerance: 0.0005,
      unit: 'euro',
      explain: '$100 : 1{,}03 \\approx 97{,}09$.',
    },
    {
      kind: 'choice',
      question: 'Waarom is het antwoord net niet $\\text{€}97$?',
      options: [
        { text: 'Je moet door $1{,}03$ delen, niet $3\\%$ eraf halen', correct: true, why: 'Prijzen gingen keer $1{,}03$. Terug ga je dus met delen, net als bij de btw.' },
        { text: 'Door afrondingsfouten', why: 'Het verschil zit in de rekenregel, niet in het afronden.' },
        { text: 'Het is wel €97', why: 'Reken na: $97 \\times 1{,}03 = 99{,}91$, niet $100$.' },
      ],
      explain: '"Erbij" en "eraf" zijn niet elkaars tegenovergestelde. Vermenigvuldigen en delen wel.',
    },
    {
      kind: 'learn',
      title: 'Echte rente',
      body: `Krijg je $3\\%$ rente bij $2\\%$ inflatie, dan groeit je geld keer $1{,}03$ maar de prijzen keer $1{,}02$. Wat je kunt kopen, groeit keer $1{,}03 : 1{,}02 \\approx 1{,}0098$: bijna $1\\%$.

Is de rente lager dan de inflatie, dan kun je ondanks de rente steeds minder kopen.`,
    },
    {
      kind: 'choice',
      question: 'Je krijgt $1\\%$ spaarrente en de inflatie is $4\\%$. Wat gebeurt er met wat je van je spaargeld kunt kopen?',
      options: [
        { text: 'Het daalt met bijna $3\\%$ per jaar', correct: true, why: '$1{,}01 : 1{,}04 \\approx 0{,}971$.' },
        { text: 'Het stijgt met $1\\%$ per jaar', why: 'Het bedrag stijgt, maar de prijzen stijgen harder.' },
        { text: 'Het blijft gelijk', why: 'Alleen als rente en inflatie gelijk zijn.' },
      ],
      explain: 'Wat telt is rente tegenover inflatie.',
    },
    {
      kind: 'learn',
      title: 'Halveren',
      body: `De regel van 72 werkt ook andersom. Bij $3\\%$ inflatie zijn de prijzen na ongeveer $72 : 3 = 24$ jaar verdubbeld. Een euro is dan nog maar ongeveer de helft waard.`,
    },
    {
      kind: 'input',
      question: 'Bij $6\\%$ inflatie: na hoeveel jaar is geld ongeveer de helft waard?',
      mode: 'number',
      answer: 12,
      unit: 'jaar',
      explain: '$72 : 6 = 12$ jaar.',
    },
    {
      kind: 'input',
      question: 'Iets kostte twintig jaar geleden $\\text{€}1$. De inflatie was al die tijd $2\\%$ per jaar. Wat kost het nu, op centen afgerond? (Typ gerust `1.02^20`.)',
      mode: 'number',
      answer: 1.49,
      tolerance: 0.004,
      unit: 'euro',
      explain: '$1{,}02^{20} \\approx 1{,}486$, dus ongeveer $\\text{€}1{,}49$.',
    },
  ],
};

const lenen: Lesson = {
  id: 'ge-lenen',
  title: 'Lenen en aflossen',
  summary: 'Annuïteiten: waarom je in het begin vooral rente betaalt.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Lenen kost rente',
      body: `Wie geld leent, betaalt rente aan wie het uitleent. Leen je $\\text{€}1000$ tegen $1\\%$ per maand, dan ben je na een maand $\\text{€}10$ rente verschuldigd.

Rente betaal je altijd over wat je **nog** schuldig bent.`,
    },
    {
      kind: 'learn',
      title: 'Een vast bedrag per maand',
      body: `Vaak betaal je elke maand hetzelfde bedrag. Daarvan gaat eerst de rente af; de rest is **aflossing** en maakt je schuld kleiner.

$\\text{€}1000$ lenen tegen $1\\%$ per maand, en elke maand $\\text{€}100$ betalen:

- maand 1: rente $10$, aflossing $90$, schuld nog $910$;
- maand 2: rente $9{,}10$, aflossing $90{,}90$, schuld nog $819{,}10$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel rente betaal je in maand 3?',
      mode: 'number',
      answer: 8.19,
      tolerance: 0.002,
      unit: 'euro',
      explain: '$1\\%$ van $819{,}10$ is $8{,}19$. De rente wordt elke maand kleiner, dus de aflossing groter.',
    },
    {
      kind: 'learn',
      title: 'Een hypotheek',
      body: `Een **annuïteit** is zo’n vast maandbedrag. Voor een lening van $\\text{€}200\\,000$ tegen $4\\%$ per jaar in $30$ jaar is dat ongeveer $\\text{€}955$ per maand.

In de eerste maand is daarvan ongeveer $\\text{€}667$ rente: $4\\%$ per jaar is $\\tfrac{4}{12}\\%$ per maand over de hele schuld. Aan het eind is bijna alles aflossing. Verander de rente en de looptijd.`,
      widget: { type: 'annuiteit', props: { loan: 200000, rate0: 4, years0: 30 } },
    },
    {
      kind: 'choice',
      question: 'Waarom betaal je in het begin vooral rente?',
      options: [
        { text: 'De rente gaat over de schuld die nog over is, en die is in het begin het grootst', correct: true, why: 'Pas als de schuld kleiner wordt, blijft er meer over voor aflossing.' },
        { text: 'Banken rekenen in het begin een hogere rente', why: 'Het rentepercentage blijft hier gelijk.' },
        { text: 'Dat is een afspraak, het zou ook andersom kunnen', why: 'Het volgt uit de som: rente over een grote schuld is veel geld.' },
      ],
      explain: 'Dezelfde rekenregel als bij sparen, maar nu werkt rente op rente tegen je.',
    },
    {
      kind: 'input',
      question: 'Je betaalt $30$ jaar lang $\\text{€}955$ per maand. Hoeveel betaal je in totaal?',
      mode: 'number',
      answer: 343800,
      unit: 'euro',
      explain: '$955 \\times 360 = 343\\,800$. Daarvan was $200\\,000$ de lening; de rest, bijna $\\text{€}144\\,000$, is rente.',
    },
    {
      kind: 'learn',
      title: 'De formule van de bank',
      body: `Het vaste maandbedrag $M$ volgt uit het geleende bedrag $L$, de rente per maand $r$ (als getal, dus $0{,}04 : 12$) en het aantal maanden $n$:

$$M = \\frac{L \\cdot r}{1 - (1 + r)^{-n}}.$$

Je hoeft hem niet uit je hoofd te kennen. Het idee is wat telt: het bedrag is precies zo gekozen dat de schuld na $n$ maanden op nul staat.`,
    },
    {
      kind: 'learn',
      title: 'Lineair aflossen',
      body: `Je kunt ook elke maand **hetzelfde bedrag aflossen**, plus de rente van die maand. Dat heet **lineair** aflossen. Bij $\\text{€}200\\,000$ in $30$ jaar los je elke maand $\\text{€}555{,}56$ af.

In het begin betaal je dan meer per maand (ongeveer $\\text{€}1222$), maar het bedrag daalt elke maand. Wissel in de figuur naar lineair.`,
      widget: { type: 'annuiteit', props: { loan: 200000, rate0: 4, years0: 30, kind0: 'lineair' } },
    },
    {
      kind: 'choice',
      question: 'Bij lineair aflossen betaal je in totaal minder rente. Waarom?',
      options: [
        { text: 'Je lost in het begin sneller af, dus je bent minder lang veel schuldig', correct: true, why: 'Rente gaat over de schuld. Is die eerder klein, dan betaal je minder rente.' },
        { text: 'De rente is bij lineair lager', why: 'Het percentage is gelijk. Het verschil zit in hoe snel de schuld daalt.' },
        { text: 'Je leent minder', why: 'Het geleende bedrag is in beide gevallen $\\text{€}200\\,000$.' },
      ],
      explain: 'In dit voorbeeld ongeveer $\\text{€}120\\,000$ rente bij lineair, tegen $\\text{€}144\\,000$ bij annuïtair.',
    },
    {
      kind: 'learn',
      title: 'Rente per maand is meer dan je denkt',
      body: `$1\\%$ rente per maand klinkt als $12\\%$ per jaar. Maar elke maand komt er rente op de rente:

$$1{,}01^{12} \\approx 1{,}127.$$

Dat is $12{,}7\\%$ per jaar. Daarom moeten aanbieders van leningen de rente ook als **effectieve jaarrente** opgeven.`,
    },
    {
      kind: 'input',
      question: 'Een lening kost $2\\%$ rente per maand. Hoeveel procent is dat effectief per jaar, op één decimaal? (Typ gerust `1.02^12`.)',
      mode: 'number',
      answer: 26.8,
      tolerance: 0.004,
      unit: '%',
      explain: '$1{,}02^{12} \\approx 1{,}268$: ongeveer $26{,}8\\%$ per jaar, niet $24\\%$.',
    },
    {
      kind: 'learn',
      title: 'Rekenen, geen advies',
      body: `Met deze sommen kun je een aanbod narekenen en vergelijken: wat betaal je per maand, hoeveel in totaal, en hoeveel daarvan is rente?

Of een lening verstandig is, hangt van veel meer af dan de rekensom. Daarover geeft deze cursus geen advies.`,
    },
  ],
};

const rendement: Lesson = {
  id: 'ge-rendement',
  title: 'Gemiddeld rendement',
  summary: 'Waarom +50% en daarna −50% niet gemiddeld 0% is.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Rendement',
      body: `Het **rendement** is hoeveel procent een belegging in een jaar groeit of krimpt. $+10\\%$ is een goed jaar, $-20\\%$ een slecht.`,
    },
    {
      kind: 'learn',
      title: 'Het verraderlijke gemiddelde',
      body: `Een belegging doet het ene jaar $+50\\%$ en het volgende jaar $-50\\%$. Het gemiddelde van $+50$ en $-50$ is $0$. Toch:

$$100 \\to 150 \\to 75.$$

Je bent een kwart kwijt. Een daling van $50\\%$ kost meer dan een stijging van $50\\%$ oplevert.`,
    },
    {
      kind: 'input',
      question: 'Je begint met $\\text{€}100$. Het eerste jaar $+100\\%$, het tweede jaar $-50\\%$. Hoeveel heb je dan?',
      mode: 'number',
      answer: 100,
      unit: 'euro',
      explain: '$100 \\times 2 \\times 0{,}5 = 100$. Gemiddeld $+25\\%$ per jaar, en toch ben je niets opgeschoten.',
    },
    {
      kind: 'learn',
      title: 'Wat echt telt: de factoren',
      body: `Reken met groeifactoren: $1{,}5 \\times 0{,}5 = 0{,}75$ in twee jaar.

Welk vast percentage geeft na twee jaar hetzelfde? Een factor $g$ met $g \\times g = 0{,}75$, dus $g = \\sqrt{0{,}75} \\approx 0{,}866$. Dat is ongeveer $-13{,}4\\%$ per jaar. Dit heet het **meetkundig gemiddelde**.`,
    },
    {
      kind: 'input',
      question: 'Een belegging groeit in twee jaar in totaal $44\\%$. Welk vast percentage per jaar geeft hetzelfde?',
      mode: 'number',
      answer: 20,
      unit: '%',
      hint: 'Zoek een factor $g$ met $g \\times g = 1{,}44$.',
      explain: '$\\sqrt{1{,}44} = 1{,}2$, dus $20\\%$ per jaar. Niet $22\\%$, de helft van $44$.',
    },
    {
      kind: 'choice',
      question: 'Fonds A doet twee jaar $+10\\%$. Fonds B doet $+30\\%$ en dan $-10\\%$. Beide hebben gemiddeld $+10\\%$. Welk fonds eindigt hoger?',
      options: [
        { text: 'Fonds A', correct: true, why: 'A: $1{,}1 \\times 1{,}1 = 1{,}21$. B: $1{,}3 \\times 0{,}9 = 1{,}17$.' },
        { text: 'Fonds B', why: 'Reken de factoren uit: het grote jaar van B weegt niet op tegen de daling.' },
        { text: 'Ze eindigen gelijk', why: 'Dat zou zo zijn als je rendementen mocht optellen. Je moet vermenigvuldigen.' },
      ],
      explain: 'Bij hetzelfde gemiddelde wint wat minder schommelt.',
    },
    {
      kind: 'learn',
      title: 'Een vreemd spel',
      body: `Een munt beslist elk jaar over je geld: **kop** is keer $1{,}5$, **munt** is keer $0{,}6$.

Gemiddeld per worp: $\\tfrac12 \\cdot 1{,}5 + \\tfrac12 \\cdot 0{,}6 = 1{,}05$. Dat klinkt als $+5\\%$ per jaar. Maar één keer kop en één keer munt geeft $1{,}5 \\times 0{,}6 = 0{,}9$: verlies.

Hieronder spelen tienduizend mensen het spel, twintig jaar lang.`,
      widget: { type: 'spreiding', props: { coins0: 1, years0: 20, choose: false } },
    },
    {
      kind: 'choice',
      question: 'Het gemiddelde bedrag stijgt, maar driekwart van de spelers verliest. Hoe kan dat?',
      options: [
        { text: 'Een paar spelers met veel geluk worden enorm rijk en trekken het gemiddelde omhoog', correct: true, why: 'Twintig keer kop is $1{,}5^{20}$: ruim drieduizend keer je inleg. Zulke uitschieters tillen het gemiddelde op.' },
        { text: 'De munt is niet eerlijk', why: 'Kop en munt zijn even waarschijnlijk.' },
        { text: 'Het gemiddelde is verkeerd uitgerekend', why: 'Het klopt: alleen zegt het weinig over een gewone speler.' },
      ],
      explain: 'De **mediaan**, de middelste speler, vertelt hier veel meer over wat jou waarschijnlijk overkomt.',
    },
    {
      kind: 'input',
      question: 'Je begint met $\\text{€}100$ en gooit één keer kop en één keer munt. Hoeveel heb je dan?',
      mode: 'number',
      answer: 90,
      unit: 'euro',
      explain: '$100 \\times 1{,}5 \\times 0{,}6 = 90$. Een gewone speler gooit ongeveer evenveel kop als munt, en verliest dus elke twee jaar $10\\%$.',
    },
    {
      kind: 'learn',
      title: 'Gemiddelde en mediaan',
      body: `Bij geld zijn er vaak een paar uitschieters naar boven. Dan ligt het gemiddelde ver boven wat de meeste mensen meemaken.

In de cursus *Cijfers kritisch lezen* komt dit terug, bijvoorbeeld bij inkomens. In de volgende les zie je hoe je dit spel toch kunt winnen.`,
    },
  ],
};

const risico: Lesson = {
  id: 'ge-risico',
  title: 'Risico en spreiding',
  summary: 'Verwachting en spreiding toegepast op geld.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Risico',
      body: `Bij **risico** weet je de uitkomst niet van tevoren. Je kunt er wel twee dingen over zeggen:

- de **verwachting**: wat je gemiddeld krijgt als je het heel vaak zou doen;
- de **spreiding**: hoe ver de uitkomsten uit elkaar liggen.`,
    },
    {
      kind: 'learn',
      title: 'Verwachting uitrekenen',
      body: `Een spel: bij kop win je $\\text{€}10$, bij munt verlies je $\\text{€}5$. Gemiddeld per worp:

$$\\tfrac12 \\cdot 10 + \\tfrac12 \\cdot (-5) = 2{,}50.$$

Speel je het honderd keer, dan win je ongeveer $\\text{€}250$. Eén keer spelen kan nog steeds verlies geven.`,
    },
    {
      kind: 'input',
      question: 'Een lot kost $\\text{€}5$. Met kans $1$ op $1000$ win je $\\text{€}2000$, anders niets. Wat is je verwachte winst per lot?',
      mode: 'number',
      answer: -3,
      unit: 'euro',
      explain: 'Gemiddeld win je $2000 : 1000 = 2$ euro per lot, en je betaalt $5$. Dus $-3$: per lot verlies je gemiddeld $\\text{€}3$.',
    },
    {
      kind: 'choice',
      question: 'Keuze A: je krijgt zeker $\\text{€}50$. Keuze B: met kans $\\tfrac12$ krijg je $\\text{€}120$, anders niets. Welke heeft de hoogste verwachting?',
      options: [
        { text: 'B', correct: true, why: '$\\tfrac12 \\cdot 120 = 60$, meer dan $50$.' },
        { text: 'A', why: 'A is zekerder, maar de verwachting van B is hoger.' },
        { text: 'Ze zijn gelijk', why: 'Reken B uit: de helft van $120$.' },
      ],
      explain: 'Toch kiezen veel mensen A. Dat is niet dom: zekerheid is ook iets waard. De verwachting is één kant van het verhaal, de spreiding de andere.',
    },
    {
      kind: 'learn',
      title: 'Spreiden',
      body: `Terug naar het muntspel: kop is keer $1{,}5$, munt keer $0{,}6$. Op één munt verliest de meerderheid.

Verdeel je geld nu elk jaar over **tien munten** tegelijk. Je groeifactor is dan het gemiddelde van tien worpen. De verwachting blijft $1{,}05$, maar de uitschieters middelen uit. Wissel hieronder tussen de twee manieren.`,
      widget: { type: 'spreiding', props: { coins0: 10, years0: 20 } },
    },
    {
      kind: 'choice',
      question: 'Waarom helpt het om over tien munten te spreiden?',
      options: [
        { text: 'Pech met de ene munt wordt vaak goedgemaakt door geluk met een andere', correct: true, why: 'Elk jaar ligt je groeifactor dichter bij het gemiddelde van $1{,}05$. Dan wint rente op rente het van de schommelingen.' },
        { text: 'Tien munten geven meer kans op kop', why: 'Elke munt heeft nog steeds kans $\\tfrac12$ op kop.' },
        { text: 'De verwachting wordt hoger', why: 'De verwachting blijft $1{,}05$. Alleen de schommelingen worden kleiner.' },
      ],
      explain: 'Kleinere schommelingen betekenen een hoger meetkundig gemiddelde, en dat is wat een gewone speler krijgt.',
    },
    {
      kind: 'input',
      question: 'Je verdeelt $\\text{€}100$ over twee munten, elk $\\text{€}50$. De ene gooit kop ($\\times 1{,}5$), de andere munt ($\\times 0{,}6$). Hoeveel heb je samen?',
      mode: 'number',
      answer: 105,
      unit: 'euro',
      explain: '$75 + 30 = 105$. Op één munt had je na kop en munt $\\text{€}90$ gehad.',
    },
    {
      kind: 'input',
      question: 'Je doet dat twee jaar, en verdeelt elk jaar opnieuw over twee munten. Elk jaar gooit de ene kop en de andere munt. Hoeveel heb je na twee jaar?',
      mode: 'number',
      answer: 110.25,
      tolerance: 0.0005,
      unit: 'euro',
      explain: 'Elk jaar keer $1{,}05$: $100 \\times 1{,}05 \\times 1{,}05 = 110{,}25$.',
    },
    {
      kind: 'choice',
      question: 'Wanneer helpt spreiden niet?',
      options: [
        { text: 'Als alle beleggingen tegelijk omhoog en omlaag gaan', correct: true, why: 'Dan middelt er niets uit: het is alsof je nog steeds op één munt speelt.' },
        { text: 'Als je meer dan tien beleggingen hebt', why: 'Meer onafhankelijke beleggingen helpt juist nog meer.' },
        { text: 'Spreiden helpt altijd', why: 'Het werkt alleen als de uitkomsten niet allemaal samen bewegen.' },
      ],
      explain: 'Spreiding werkt door onafhankelijkheid. In een crisis dalen veel dingen tegelijk, en dan helpt het minder.',
    },
    {
      kind: 'learn',
      title: 'Wat je nu kunt',
      body: `Je kunt nu procenten correct stapelen, rente op rente en inflatie uitrekenen, een lening narekenen en zien waarom het gemiddelde rendement misleidt.

Dit is rekenen, geen financieel advies. Wat bij jou past, hangt af van je situatie, je tijd en hoeveel schommeling je kunt hebben.`,
    },
  ],
};

export const geld: Course = {
  id: 'geld',
  track: 'wiskunde',
  title: 'Rekenen met geld en groei',
  tagline: 'Procenten, rente op rente en inflatie: de wiskunde achter je bankrekening.',
  description: 'Iedereen rekent met geld, en bijna iedereen wordt weleens verrast door procenten. Je leert waarom 20% erbij en daarna 20% eraf niet op hetzelfde uitkomt, hoe rente op rente uitgroeit tot iets enorms, wat inflatie met spaargeld doet en hoe een lening met vaste maandlasten werkt. Het gaat om begrijpen en narekenen, niet om financieel advies.',
  level: 'basis',
  art: 'growth',
  prereq: ['rekenen'],
  lessons: [procenten, rente, inflatie, lenen, rendement, risico],
};
