import type { Course, Lesson } from '../../types';

// Reële analyse: volledigheid, rijen, continuïteit, uniforme convergentie, monsterfuncties.

const volledig: Lesson = {
  id: 'ra-volledigheid',
  title: 'De volledigheid van ℝ',
  summary: 'Supremum, infimum en waarom ℚ gaten heeft.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een vraag die te makkelijk lijkt',
      body: `Een wandelpad begint onder zeeniveau en eindigt erboven. Kom je onderweg een punt tegen op **precies** zeeniveau?

Natuurlijk, zegt iedereen. Maar waarom eigenlijk? In deze cursus vraag je steeds door tot er een antwoord is dat waterdicht is. En je zult zien: soms klopt je gevoel, en soms totaal niet.`,
    },
    {
      kind: 'learn',
      title: 'Een wereld met alleen breuken',
      body: `Stel dat er alleen **breuken** bestaan. Die liggen heel dicht op elkaar: tussen elke twee zit er altijd nog een.

Neem nu $y = x^2 - 2$. Bij $x = 1$ is dat $-1$, bij $x = 2$ is het $2$. De kromme gaat van onder naar boven. Waar gaat hij door $0$? Daar moet $x^2 = 2$ zijn. Maar je bewees al in Fundamenten dat **geen enkele breuk** dat doet.

In de breukenwereld springt de kromme dus over de nul heen, zonder hem ooit te raken.`,
    },
    {
      kind: 'learn',
      title: 'Zoom in op het gat',
      body: `Zet steeds een cijfer meer achter de komma. Links staan breuken met een kwadraat onder $2$, rechts breuken met een kwadraat boven $2$. Ze komen elkaar steeds dichter tegemoet. Maar ertussen zit niets.

Kies daarna "Alle reële getallen".`,
      widget: { type: 'insluiten', props: {} },
    },
    {
      kind: 'input',
      question: 'Je kent $\\sqrt2$ in $4$ cijfers achter de komma: tussen $1{,}4142$ en $1{,}4143$. Hoe breed is dat stukje?',
      mode: 'number',
      answer: 0.0001,
      explain: '$\\frac{1}{10^4} = 0{,}0001$. Met elk cijfer wordt het tien keer smaller, maar het wordt nooit nul.',
    },
    {
      kind: 'learn',
      title: 'Hoe beschrijf je een gat?',
      body: `Je kunt niet zeggen "het gat zit bij $\\sqrt2$", want dat getal bestaat in de breukenwereld niet. Je hebt een truc nodig die alleen over getallen gaat die er wél zijn.

Die truc is de **bovengrens**. Een getal $b$ is een bovengrens van een verzameling als **niets** in de verzameling groter is dan $b$.`,
    },
    {
      kind: 'learn',
      title: 'Schuif de grens',
      body: `Hier zie je de getallen $1 - \\frac1n$: dus $0$, $\\frac12$, $\\frac23$, $\\frac34$, … Schuif je grens zo ver mogelijk naar links, terwijl hij een bovengrens blijft.

Bekijk ook de andere twee verzamelingen.`,
      widget: { type: 'bovengrens', props: { s0: 'klimt' } },
    },
    {
      kind: 'choice',
      question: 'Is $0{,}999$ een bovengrens van $0, \\frac12, \\frac23, \\frac34, \\dots$?',
      options: [
        { text: 'Nee, want bijvoorbeeld $\\frac{1999}{2000}$ is groter', correct: true, why: '$\\frac{1999}{2000} = 0{,}9995$. Eén zo\'n getal is genoeg.' },
        { text: 'Ja, want de getallen blijven onder $1$', why: 'Onder $1$ blijven is niet hetzelfde als onder $0{,}999$ blijven.' },
        { text: 'Ja, want er zit bijna niets boven', why: 'Bijna niets is niet niets. Er zitten er zelfs oneindig veel boven.' },
      ],
      explain: 'Zo werkt het in deze cursus: één tegenvoorbeeld maakt een bewering kapot.',
    },
    {
      kind: 'learn',
      title: 'De kleinste bovengrens',
      body: `Bij die rij is $5$ een bovengrens, en $2$ ook, en $1$ ook. Alles onder $1$ niet meer. Dus $1$ is de **kleinste** bovengrens.

Die heet het **supremum**, kortweg $\\sup$. Aan de onderkant heet de grootste ondergrens het **infimum**, $\\inf$.`,
    },
    {
      kind: 'choice',
      question: 'Zit het supremum $1$ zelf in de verzameling $\\{0, \\frac12, \\frac23, \\frac34, \\dots\\}$?',
      options: [
        { text: 'Nee, en dat hoeft ook niet', correct: true, why: '$1 - \\frac1n$ wordt nooit precies $1$. Een supremum is een grens, geen deelnemer.' },
        { text: 'Ja, anders is het geen supremum', why: 'Als het supremum er wel in zit, heet het een **maximum**. Dat is een extraatje.' },
      ],
      explain: 'Bij $1, \\frac12, \\frac13, \\dots$ is het supremum $1$ wél een deelnemer. Daar is het ook het maximum.',
    },
    {
      kind: 'input',
      question: 'Wat is het supremum van $0{,}3$; $0{,}33$; $0{,}333$; …?',
      mode: 'number',
      answer: '1/3',
      explain: 'Alle getallen zijn kleiner dan $\\frac13$, en je komt er zo dichtbij als je wilt. Een kleinere bovengrens is er dus niet.',
    },
    {
      kind: 'input',
      question: 'Wat is het **infimum** van $1, \\frac12, \\frac13, \\frac14, \\dots$?',
      mode: 'number',
      answer: 0,
      explain: 'Alles is groter dan $0$, en elke grens boven $0$ wordt ooit gepasseerd.',
    },
    {
      kind: 'learn',
      title: 'Het verschil tussen ℚ en ℝ',
      body: `Neem alle breuken met een kwadraat kleiner dan $2$. Bovengrenzen genoeg: $1{,}5$, $1{,}42$, $1{,}415$, … Maar een **kleinste**? Bij elke breuk boven $\\sqrt2$ is er een die er nog dichter bij ligt. In ℚ is er geen kleinste bovengrens. Dáár zit het gat.

De reële getallen hebben dat probleem niet. Dat is hun belangrijkste eigenschap, de **volledigheid**:

> Elke verzameling reële getallen die niet leeg is en een bovengrens heeft, heeft een **kleinste** bovengrens in ℝ.

Alles in de analyse steunt op deze ene zin.`,
    },
    {
      kind: 'choice',
      question: 'Waarom staat er "die een bovengrens heeft"?',
      options: [
        { text: 'De verzameling $1, 2, 3, \\dots$ heeft er geen, dus zeker geen kleinste', correct: true, why: 'Hoe hoog je de grens ook legt, er komt een heel getal voorbij.' },
        { text: 'Omdat elke verzameling een bovengrens heeft', why: 'Dan zou de voorwaarde overbodig zijn. Denk aan alle hele getallen.' },
        { text: 'Omdat het supremum anders $0$ is', why: 'Zonder bovengrens is er simpelweg geen supremum in ℝ.' },
      ],
      explain: 'Dat de hele getallen voorbij elke grens komen, klinkt vanzelfsprekend. Maar ook dat kun je **bewijzen**.',
    },
    {
      kind: 'order',
      question: 'Bewijs: de hele getallen hebben geen bovengrens. Zet de stappen op volgorde.',
      items: [
        'Stel dat ze wel een bovengrens hebben.',
        'Dan is er door de volledigheid een kleinste bovengrens $S$.',
        '$S - 1$ is kleiner dan $S$, dus dat is geen bovengrens meer.',
        'Dus is er een heel getal $n$ dat groter is dan $S - 1$.',
        'Dan is $n + 1$ groter dan $S$, en $n + 1$ is ook een heel getal.',
        'Maar $S$ was een bovengrens. Dat is een tegenspraak.',
      ],
      explain: 'Hieruit volgt meteen dat $\\frac1n$ onder **elke** positieve grens duikt. Dat heb je in de volgende les nodig.',
    },
    {
      kind: 'code',
      title: 'Steeds beter van onderen',
      body: 'Schrijf `onder(n)`: het grootste hele getal $k$ met $k^2 < 2 \\cdot 100^n$. Dan is $k / 10^n$ de beste benadering van $\\sqrt2$ van onderen met `n` cijfers. Gebruik alleen hele getallen. Zoek cijfer voor cijfer: maak `k` tien keer zo groot, en tel er steeds $1$ bij op zolang het kan.',
      lang: 'python',
      starter: `def onder(n):
    k = 1
    for i in range(1, n + 1):
        k = k * 10
        # verhoog k zolang (k + 1) in het kwadraat onder 2 * 100**i blijft
    return k

print(onder(4))
`,
      solution: `def onder(n):
    k = 1
    for i in range(1, n + 1):
        k = k * 10
        while (k + 1) ** 2 < 2 * 100 ** i:
            k += 1
    return k

print(onder(4))
`,
      tests: [
        { name: 'nul en twee cijfers', code: 'assert_equal(onder(0), 1)\nassert_equal(onder(2), 141)' },
        { name: 'tien cijfers', code: 'assert_equal(onder(10), 14142135623)' },
        { name: 'nooit precies raak', code: 'assert all(onder(n) ** 2 < 2 * 100 ** n < (onder(n) + 1) ** 2 for n in range(40))' },
      ],
      hint: 'Gebruik `while (k + 1) ** 2 < 2 * 100 ** i: k += 1`.',
      explain: 'De laatste test laat zien: ook met veertig cijfers zit $\\sqrt2$ er altijd **tussen**. Met breuken kom je er nooit, met het supremum ben je er in één keer.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- In ℚ zitten **gaten**: $\\sqrt2$ ontbreekt, al liggen de breuken nog zo dicht.
- Een **bovengrens** is minstens zo groot als alles in de verzameling. De kleinste heet het **supremum**.
- Het supremum hoeft niet in de verzameling te zitten.
- **Volledigheid**: in ℝ heeft elke niet-lege verzameling met een bovengrens een supremum.`,
    },
  ],
};

const rijen: Lesson = {
  id: 'ra-rijen',
  title: 'Rijen en de ε-definitie',
  summary: 'Convergentie precies gemaakt.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: '"Steeds dichterbij" is niet genoeg',
      body: `De rij $1{,}1;\\; 1{,}01;\\; 1{,}001;\\; \\dots$ gaat naar $1$. Waarom? "Omdat hij steeds dichter bij $1$ komt."

Maar let op: hij komt óók steeds dichter bij $0$! Elke stap is hij weer een beetje kleiner. Toch gaat hij niet naar $0$. Onze zin deugt dus niet. We hebben een betere nodig.`,
    },
    {
      kind: 'choice',
      question: 'Wat is het echte verschil tussen $1$ en $0$ bij die rij?',
      options: [
        { text: 'Bij $1$ komt hij zo dichtbij als je maar wilt, bij $0$ blijft hij altijd meer dan $1$ weg', correct: true, why: 'Dat is het: elke marge rond $1$ wordt gehaald, hoe klein ook.' },
        { text: 'Bij $1$ komt hij uiteindelijk precies uit', why: 'Geen enkel getal in de rij is precies $1$.' },
        { text: 'Er is geen verschil', why: 'Vraag eens om een marge van $0{,}5$. Rond $1$ lukt dat, rond $0$ nooit.' },
      ],
      explain: '"Zo dichtbij als je maar wilt" is de kern. Nu nog in precieze woorden.',
    },
    {
      kind: 'learn',
      title: 'Een spel voor twee',
      body: `Ik beweer: de rij $a_1, a_2, a_3, \\dots$ gaat naar $L$. Jij gelooft me niet.

1. Jij kiest een marge $\\varepsilon$ (epsilon), zo klein als je wilt, maar groter dan $0$.
2. Ik noem een nummer $N$.
3. Vanaf $N$ moeten **alle** termen minder dan $\\varepsilon$ van $L$ af liggen.

Kan ik op **elke** marge een antwoord geven, dan heb ik gelijk. Dan heet $L$ de **limiet**:

$$|a_n - L| < \\varepsilon \\quad\\text{voor alle } n \\ge N$$`,
    },
    {
      kind: 'learn',
      title: 'Speel het spel',
      body: `De band is de marge. Maak hem smaller, en kijk hoe $N$ naar rechts schuift. Verschuif daarna de kandidaat $L$ een stukje. Dan blijven er rode punten komen: die $L$ is dan niet de limiet.

Probeer ook de rij die om en om $1$ en $-1$ is.`,
      widget: { type: 'epsilonrij', props: { s0: 'slinger' } },
    },
    {
      kind: 'input',
      question: 'Neem $a_n = \\frac1n$ en marge $\\varepsilon = 0{,}01$. Wat is de kleinste $N$ waarvoor alles vanaf $N$ **minder dan** $0{,}01$ van $0$ af ligt?',
      mode: 'number',
      answer: 101,
      hint: 'Bij $n = 100$ is het precies $0{,}01$. Is dat genoeg?',
      explain: '$\\frac{1}{100}$ is precies $0{,}01$, en dat is niet kleiner. Vanaf $101$ klopt het.',
    },
    {
      kind: 'order',
      question: 'Zet het bewijs dat $\\frac1n$ naar $0$ gaat in de goede volgorde.',
      items: [
        'Iemand geeft een willekeurige marge $\\varepsilon > 0$.',
        'De hele getallen hebben geen bovengrens, dus er is een $N$ groter dan $\\frac{1}{\\varepsilon}$.',
        'Neem nu een willekeurige $n \\ge N$.',
        'Dan is $n > \\frac{1}{\\varepsilon}$, en dus $\\frac1n < \\varepsilon$.',
        'De afstand tot $0$ is dus kleiner dan $\\varepsilon$, voor alle $n \\ge N$.',
      ],
      explain: 'Zo ziet bijna elk epsilonbewijs eruit: eerst krijg je $\\varepsilon$, dan kies je $N$, en dan laat je zien dat het werkt.',
    },
    {
      kind: 'input',
      question: 'En voor $a_n = \\frac{1}{\\sqrt n}$ met marge $\\varepsilon = 0{,}1$? Geef de kleinste $N$.',
      mode: 'number',
      answer: 101,
      explain: '$\\frac{1}{\\sqrt n} < \\frac{1}{10}$ betekent $\\sqrt n > 10$, dus $n > 100$. Deze rij is veel trager: voor $0{,}01$ moet je al voorbij de $10\\,000$.',
    },
    {
      kind: 'choice',
      question: 'De rij $-1, 1, -1, 1, \\dots$ heeft geen limiet. Welke marge laat dat meteen zien?',
      widget: { type: 'epsilonrij', props: { s0: 'springt' } },
      options: [
        { text: '$\\varepsilon = 0{,}5$', correct: true, why: 'Een band van $0{,}5$ naar boven en naar beneden is $1$ hoog. De punten liggen $2$ uit elkaar. Ze passen er nooit allebei in, waar je hem ook legt.' },
        { text: '$\\varepsilon = 3$', why: 'In zo\'n brede band rond $0$ past alles. Daarmee bewijs je niets.' },
        { text: 'Dat kan niet met één marge', why: 'Juist wel. Om "voor elke marge" te weerleggen is één slechte marge genoeg.' },
      ],
      explain: 'Een rij die niet naar een limiet gaat, heet **divergent**. Dat hoeft dus niet naar oneindig te zijn.',
    },
    {
      kind: 'choice',
      question: 'De volgorde is belangrijk. Iemand draait het om: "Er is **één** $N$ die werkt voor **elke** marge." Welke rijen voldoen daaraan?',
      options: [
        { text: 'Alleen rijen die vanaf een bepaald punt precies gelijk zijn aan $L$', correct: true, why: 'De afstand moet kleiner zijn dan elk positief getal. Dat kan alleen als hij $0$ is.' },
        { text: 'Dezelfde rijen, het is maar een andere zin', why: 'Neem $\\frac1n$. Voor elke $N$ is er een marge die niet lukt, bijvoorbeeld $\\frac{1}{N}$.' },
        { text: 'Geen enkele rij', why: 'De rij $5, 5, 5, \\dots$ doet het prima.' },
      ],
      explain: '"Elk slot heeft een sleutel" is iets heel anders dan "één sleutel past op elk slot".',
    },
    {
      kind: 'learn',
      title: 'Halve marges',
      body: `Gaat $a_n$ naar $A$ en $b_n$ naar $B$? Dan gaat $a_n + b_n$ naar $A + B$. Maar hoe bewijs je dat?

Iemand vraagt marge $\\varepsilon$ voor de som. Vraag dan bij beide rijen de **halve** marge. Twee fouten van elk minder dan $\\frac{\\varepsilon}{2}$ zijn samen minder dan $\\varepsilon$:

$$\\tfrac{\\varepsilon}{2} + \\tfrac{\\varepsilon}{2} = \\varepsilon$$

Dat werkt omdat je bij elke rij **elke** marge mag vragen, dus ook de helft.`,
    },
    {
      kind: 'input',
      question: 'Je telt **vier** rijen op en wilt een totale fout onder $0{,}1$. Welke marge vraag je bij elke rij, als je ze gelijk verdeelt?',
      mode: 'number',
      answer: 0.025,
      explain: '$0{,}1 : 4 = 0{,}025$. Ingenieurs doen hetzelfde als ze een foutmarge over onderdelen verdelen.',
    },
    {
      kind: 'learn',
      title: 'Een limiet zonder hem te kennen',
      body: `Stel: een rij **stijgt** steeds, maar komt nooit boven de $5$. Heeft hij een limiet?

Ja! Hij heeft een bovengrens, dus door de volledigheid een **kleinste** bovengrens $S$. Neem een marge $\\varepsilon$. Omdat $S - \\varepsilon$ geen bovengrens is, komt er een term boven. En omdat de rij stijgt, blijft alles daarna er ook boven. Alles zit dan tussen $S - \\varepsilon$ en $S$.

Dit is de **stelling van de monotone rij**. Je weet dat er een limiet is, zonder te weten welke.`,
    },
    {
      kind: 'choice',
      question: 'Een rij stijgt en blijft onder $5$. Wat weet je zeker?',
      options: [
        { text: 'Er is een limiet, en die is hoogstens $5$', correct: true, why: 'De limiet is de kleinste bovengrens. Dat kan $5$ zijn, maar ook $3$.' },
        { text: 'De limiet is $5$', why: '$1 - \\frac1n$ stijgt ook en blijft onder $5$. De limiet is $1$.' },
        { text: 'Niets, misschien is er geen limiet', why: 'Stijgend en begrensd is precies genoeg, dankzij de volledigheid.' },
      ],
      explain: 'Hierdoor weet je dat elk oneindig kommagetal echt bestaat. $3$; $3{,}1$; $3{,}14$; $3{,}141$; … stijgt en blijft onder $4$.',
    },
    {
      kind: 'code',
      title: 'Vind N',
      body: 'Schrijf `vanaf(rij, L, eps, tot)`. `rij(n)` geeft de term met nummer `n`. Geef de kleinste `N` zodat **alle** termen van `N` tot en met `tot` minder dan `eps` van `L` af liggen. Ligt de laatste term er nog buiten, geef dan `None`.',
      lang: 'python',
      starter: `def vanaf(rij, L, eps, tot):
    # dit vindt de eerste goede term, maar is dat genoeg?
    for n in range(1, tot + 1):
        if abs(rij(n) - L) < eps:
            return n
    return None

print(vanaf(lambda n: 1 / n, 0, 0.1, 1000))
`,
      solution: `def vanaf(rij, L, eps, tot):
    laatste_fout = 0
    for n in range(1, tot + 1):
        if abs(rij(n) - L) >= eps:
            laatste_fout = n
    if laatste_fout == tot:
        return None
    return laatste_fout + 1

print(vanaf(lambda n: 1 / n, 0, 0.1, 1000))
`,
      tests: [
        { name: 'één gedeeld door n', code: 'assert_equal(vanaf(lambda n: 1 / n, 0, 0.1, 1000), 11)' },
        { name: 'soms toevallig goed', code: 'assert_equal(vanaf(lambda n: 0 if n % 2 == 0 else 1 / n, 0, 0.1, 1000), 10)' },
        { name: 'geen limiet', code: 'assert_equal(vanaf(lambda n: (-1) ** n, 1, 0.5, 1001), None)' },
      ],
      hint: 'Onthoud het nummer van de **laatste** term die buiten de marge valt. Daarna is alles goed.',
      explain: 'Even binnen de marge zijn is niet genoeg. Je moet er **blijven**. Een computer kan dat maar tot een eindig getal nagaan. Voor alle $n$ heb je een bewijs nodig.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een rij gaat naar $L$ als er bij **elke** marge $\\varepsilon$ een $N$ is, zodat vanaf $N$ **alles** binnen de marge blijft.
- Eerst de marge, dan pas $N$. De volgorde telt.
- Marges mag je verdelen: twee keer $\\frac{\\varepsilon}{2}$ is samen $\\varepsilon$.
- Een rij die stijgt en begrensd is, **heeft** een limiet. Dat komt door de volledigheid.`,
    },
  ],
};

const continu: Lesson = {
  id: 'ra-continu',
  title: 'Continuïteit',
  summary: 'De tussenwaardestelling bewezen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Zonder je pen op te tillen?',
      body: `"Een functie is continu als je hem kunt tekenen zonder je pen op te tillen." Dat hoor je vaak. Als eerste idee is het prima.

Maar hoe teken je een kromme die oneindig vaak heen en weer gaat? Hoe weet je dat je pen nergens een gaatje overslaat? Je hebt een regel nodig die je per **punt** kunt controleren.`,
    },
    {
      kind: 'learn',
      title: 'Kleine fout erin, kleine fout eruit',
      body: `Een oven staat op $180$ graden, maar de knop is niet perfect. Hoe precies moet je draaien om hoogstens $5$ graden af te wijken? Bij een goede oven is daar altijd een antwoord op, ook voor $1$ graad of $0{,}1$ graad.

Dat is **continu**. Precies gezegd, in het punt $a$:

> Bij elke marge $\\varepsilon$ voor de uitkomst is er een marge $\\delta$ voor de invoer, zodat: ligt $x$ minder dan $\\delta$ van $a$, dan ligt $f(x)$ minder dan $\\varepsilon$ van $f(a)$.`,
    },
    {
      kind: 'learn',
      title: 'Het kader',
      body: `Iemand kiest de **hoogte** van het kader. Jij kiest de **breedte**. De grafiek mag niet door de boven- of onderkant naar buiten.

Maak de hoogte kleiner en zoek steeds een breedte die past. Lukt dat altijd, dan is de functie continu in dat punt.`,
      widget: { type: 'epsilondelta', props: { f0: 'kwadraat' } },
    },
    {
      kind: 'input',
      question: 'Neem $f(x) = 3x$. De uitkomst mag minder dan $0{,}3$ afwijken. Hoe groot mag $\\delta$ hoogstens zijn?',
      mode: 'number',
      answer: 0.1,
      explain: 'Een fout in $x$ wordt drie keer zo groot. Dus $\\delta = \\frac{0{,}3}{3} = 0{,}1$, en in het algemeen $\\delta = \\frac{\\varepsilon}{3}$.',
    },
    {
      kind: 'choice',
      question: 'Kies hier "Een sprong" en zet $\\varepsilon$ op $0{,}5$. Welke breedte past?',
      widget: { type: 'epsilondelta', props: { f0: 'sprong' } },
      options: [
        { text: 'Geen enkele', correct: true, why: 'Hoe smal ook, er zit altijd een stukje van de linkerkant in, en dat ligt $0{,}8$ lager.' },
        { text: 'Een heel smalle, bijvoorbeeld $0{,}01$', why: 'Ook in dat smalle strookje zit de onderste tak.' },
        { text: 'Elke breedte', why: 'Probeer er een. Links steekt de grafiek onder uit het kader.' },
      ],
      explain: 'Bij $\\varepsilon = 1$ gaat het toevallig wel goed. Maar "continu" betekent dat het bij **elke** marge moet lukken.',
    },
    {
      kind: 'learn',
      title: 'Twee wilde functies',
      body: `Bekijk $\\sin\\frac1x$ in de buurt van $0$. Hij gaat oneindig vaak op en neer, steeds sneller. Geen enkel kader past.

Kies nu $x \\cdot \\sin\\frac1x$. Die gaat ook oneindig vaak op en neer. Teken hem maar eens zonder je pen op te tillen! Toch past er bij elke hoogte een breedte. Hij is **continu** in $0$.`,
      widget: { type: 'epsilondelta', props: { f0: 'golf' } },
    },
    {
      kind: 'choice',
      question: 'Welke $\\delta$ werkt altijd voor $f(x) = x \\cdot \\sin\\frac1x$ in $0$ (met $f(0) = 0$)?',
      options: [
        { text: '$\\delta = \\varepsilon$', correct: true, why: 'Een sinus is hoogstens $1$, dus $|f(x)| \\le |x|$. Ligt $x$ binnen $\\varepsilon$, dan $f(x)$ ook.' },
        { text: '$\\delta = 1$', why: 'Dan zitten er punten in met een uitkomst van meer dan $0{,}8$. Bij een kleine $\\varepsilon$ gaat dat mis.' },
        { text: 'Geen enkele, hij wiebelt te veel', why: 'Het wiebelen wordt platgedrukt doordat je met de kleine $x$ vermenigvuldigt.' },
      ],
      explain: 'Hier wint de definitie van het gevoel. Met de regel is het bewijs maar één zin.',
    },
    {
      kind: 'learn',
      title: 'Terug naar het wandelpad',
      body: `Nu de vraag van het begin. De **tussenwaardestelling** zegt:

> Is $f$ continu op het stuk van $a$ tot $b$, met $f(a) < 0$ en $f(b) > 0$, dan is er ertussen een $c$ met $f(c) = 0$.

Dat klinkt logisch. Maar je weet: in de wereld van de breuken is het **niet waar**. Het bewijs moet dus ergens de volledigheid gebruiken. Let op waar.`,
    },
    {
      kind: 'learn',
      title: 'Halveren',
      body: `Dit is $x^3 - x - 1$. Bij $1$ zit hij onder nul, bij $2$ erboven. Kijk in het **midden**. Zit hij daar onder nul, dan ga je verder met de rechterhelft, anders met de linkerhelft.

Zo houd je steeds een stuk over waar het teken wisselt, en dat elke keer half zo breed is.`,
      widget: { type: 'halveren', props: {} },
    },
    {
      kind: 'input',
      question: 'Je begint met een stuk van breedte $1$. Hoe breed is het na $10$ keer halveren? (Een breuk mag.)',
      mode: 'number',
      answer: '1/1024',
      tolerance: 0.001,
      explain: '$\\left(\\frac12\\right)^{10} = \\frac{1}{1024}$. Elke tien stappen leveren ongeveer drie cijfers achter de komma op.',
    },
    {
      kind: 'order',
      question: 'Van halveren naar een bewijs. Zet de stappen op volgorde.',
      items: [
        'Halveer steeds, en houd het stuk waar $f$ links hoogstens $0$ en rechts minstens $0$ is.',
        'De linkereindpunten gaan nooit terug en blijven onder $b$.',
        'Een stijgende, begrensde rij heeft een limiet. Noem die $c$.',
        'De rechtereindpunten gaan naar dezelfde $c$, want de breedte gaat naar $0$.',
        'Omdat $f$ continu is, is $f(c)$ de limiet van uitkomsten die hoogstens $0$ zijn, én van uitkomsten die minstens $0$ zijn.',
        'Dus is $f(c)$ zowel hoogstens $0$ als minstens $0$: $f(c) = 0$.',
      ],
      explain: 'In stap drie zit de volledigheid. In de breukenwereld kan $c$ precies in een gat vallen, en dan stort het bewijs in.',
    },
    {
      kind: 'learn',
      title: 'Even warm op de evenaar',
      body: `Een verrassend gevolg: er zijn op dit moment twee plekken op de evenaar, **recht tegenover elkaar**, met precies dezelfde temperatuur.

Kijk naar het verschil: $g(x)$ is de temperatuur op plek $x$ min die aan de overkant. Loop een halve ronde. Dan sta je zelf aan de overkant, en is het verschil precies **omgekeerd**. Was $g$ eerst $3$, dan is hij nu $-3$.`,
    },
    {
      kind: 'choice',
      question: 'Waarom volgt hieruit dat er zo\'n paar plekken is?',
      options: [
        { text: '$g$ is continu en wisselt van teken, dus ergens is $g = 0$', correct: true, why: 'Daar is de temperatuur hier en aan de overkant gelijk.' },
        { text: 'Omdat het op de evenaar overal even warm is', why: 'Dat hoeft helemaal niet. Het bewijs werkt voor elke temperatuurverdeling.' },
        { text: 'Omdat de aarde rond is', why: 'De ronde evenaar helpt, maar zonder continuïteit zou je de nul kunnen overslaan.' },
      ],
      explain: 'We nemen wel aan dat temperatuur continu verandert van plek tot plek. Dat is een aanname over de natuur, geen wiskunde.',
    },
    {
      kind: 'choice',
      question: 'Je weet: $f$ is continu, en $f(1)$ en $f(5)$ zijn allebei **positief**. Wat weet je over een nulpunt ertussen?',
      options: [
        { text: 'Niets: het kan wel, het kan niet', correct: true, why: 'De grafiek kan er tussendoor onder nul duiken en terugkomen, maar het hoeft niet.' },
        { text: 'Er is er geen', why: 'Neem $(x - 3)^2 - 1$. Bij $1$ en $5$ is dat $3$, maar bij $2$ en $4$ is het $0$.' },
        { text: 'Er is er minstens één', why: 'Neem $f(x) = 7$. Die wordt nooit nul.' },
      ],
      explain: 'De stelling gaat maar één kant op. Dat is een veelgemaakte fout.',
    },
    {
      kind: 'code',
      title: 'Het bewijs als programma',
      body: 'Schrijf `nulpunt(f, a, b)` voor een continue `f` met `f(a) < 0` en `f(b) > 0`. Halveer $60$ keer en geef het midden van het laatste stuk.',
      lang: 'python',
      starter: `def nulpunt(f, a, b):
    for _ in range(60):
        m = (a + b) / 2
        # welke helft houd je?
        break
    return (a + b) / 2

print(nulpunt(lambda x: x * x - 2, 1, 2))
`,
      solution: `def nulpunt(f, a, b):
    for _ in range(60):
        m = (a + b) / 2
        if f(m) < 0:
            a = m
        else:
            b = m
    return (a + b) / 2

print(nulpunt(lambda x: x * x - 2, 1, 2))
`,
      tests: [
        { name: 'wortel twee', code: 'assert abs(nulpunt(lambda x: x * x - 2, 1, 2) - 2 ** 0.5) < 1e-12' },
        { name: 'de derdegraads', code: 'assert abs(nulpunt(lambda x: x**3 - x - 1, 1, 2) - 1.324717957244746) < 1e-12' },
        { name: 'cosinus is x', code: 'import math\nassert abs(nulpunt(lambda x: x - math.cos(x), 0, 1) - 0.7390851332151607) < 1e-12' },
      ],
      hint: 'Is `f(m) < 0`, dan zit het nulpunt rechts van `m`: zet `a = m`. Anders `b = m`.',
      explain: 'Een goed bewijs is soms ook een goed algoritme. Halveren is langzamer dan Newton, maar het gaat **nooit** mis.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Continu** in $a$: bij elke marge $\\varepsilon$ voor de uitkomst hoort een marge $\\delta$ voor de invoer.
- Een functie kan oneindig vaak wiebelen en toch continu zijn.
- **Tussenwaardestelling**: van onder nul naar boven nul kan alleen via nul.
- Het bewijs is halveren, en het steunt op de volledigheid van ℝ.`,
    },
  ],
};

const uniform: Lesson = {
  id: 'ra-uniform',
  title: 'Uniforme convergentie',
  summary: 'Wanneer je limieten en integralen mag verwisselen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een rij van functies',
      body: `Tot nu toe bestonden rijen uit getallen. Maar je kunt ook een rij van **functies** maken: $f_1, f_2, f_3, \\dots$. Dat doe je bij Taylorreeksen, bij Fourierreeksen, en bij elke computerbenadering die steeds beter wordt.

Wat betekent het dan dat zo'n rij naar een functie $f$ gaat? Het eerste idee: kijk bij elke $x$ apart. Gaat $f_n(x)$ steeds naar $f(x)$, dan heet dat **puntsgewijze** convergentie.`,
    },
    {
      kind: 'input',
      question: 'Neem $f_n(x) = x^n$ op het stuk van $0$ tot $1$. Naar welk getal gaat $f_n(0{,}5)$?',
      mode: 'number',
      answer: 0,
      explain: '$0{,}5;\\; 0{,}25;\\; 0{,}125;\\; \\dots$ gaat naar $0$. Dat geldt voor elke $x$ onder $1$, ook voor $0{,}999$. Alleen bij $x = 1$ blijft er steeds $1$ uitkomen.',
    },
    {
      kind: 'learn',
      title: 'Hier gaat iets stuk',
      body: `Schuif $n$ omhoog. Elke rode kromme is netjes **continu**. Maar de limiet, in blauw, is $0$ en springt helemaal rechts naar $1$. Die is **niet** continu.

Oneindig veel nette functies, en de limiet is kapot. In de negentiende eeuw was dat een schok. Zelfs de grote Cauchy had opgeschreven dat dit niet kon.`,
      widget: { type: 'uniform', props: { f0: 'macht' } },
    },
    {
      kind: 'choice',
      question: 'Bij $x = 0{,}5$ is $x^n$ al snel klein. Bij $x = 0{,}999$ duurt het veel langer. Wat is dus het probleem?',
      options: [
        { text: 'Er is geen $n$ die voor **alle** $x$ tegelijk goed genoeg is', correct: true, why: 'Hoe groot je $n$ ook kiest, vlak bij $1$ is er altijd een $x$ die nog achterloopt.' },
        { text: 'Bij $x = 0{,}999$ gaat hij niet naar $0$', why: 'Jawel. $0{,}999^{10000}$ is ongeveer $0{,}00005$. Het duurt alleen lang.' },
        { text: '$x^n$ is niet continu', why: 'Elke macht is juist mooi continu.' },
      ],
      explain: 'Elke $x$ komt er wel, maar ieder in zijn eigen tempo, en die tempo\'s zijn onbeperkt traag.',
    },
    {
      kind: 'learn',
      title: 'Allemaal tegelijk',
      body: `De oplossing is een strengere eis. Leg een **band** van breedte $\\varepsilon$ boven en onder de limietfunctie. Vanaf een zekere $N$ moet de **hele** grafiek in die band passen:

> Bij elke $\\varepsilon$ is er één $N$ die werkt voor **alle** $x$ tegelijk.

Dit heet **uniforme** convergentie. Anders gezegd: de **grootste afstand** tussen $f_n$ en $f$ gaat naar $0$.`,
    },
    {
      kind: 'choice',
      question: 'Vergelijk de drie rijen in de figuur. Welke convergeert **uniform**?',
      widget: { type: 'uniform', props: { f0: 'golfje' } },
      options: [
        { text: 'De golven die krimpen', correct: true, why: 'De grootste afstand is $\\frac1n$. Vanaf $n = 6$ past alles in de band van $0{,}2$.' },
        { text: '$x^n$', why: 'Vlak voor $1$ steekt hij altijd uit de band. De grootste afstand blijft $1$.' },
        { text: 'De smalle bult', why: 'Die wordt juist steeds hoger.' },
      ],
      explain: 'De golven worden steeds wilder, maar ook steeds lager. Voor uniforme convergentie telt alleen de hoogte.',
    },
    {
      kind: 'input',
      question: 'De krimpende golven hebben hoogte $\\frac1n$. Vanaf welke $n$ past alles in een band van $\\varepsilon = 0{,}05$? (Strikt kleiner dan.)',
      mode: 'number',
      answer: 21,
      explain: '$\\frac1n < \\frac{1}{20}$ betekent $n > 20$. En dat ene getal werkt voor alle $x$ tegelijk.',
    },
    {
      kind: 'learn',
      title: 'De reparatie',
      body: `Nu klopt de stelling die Cauchy bedoelde:

> Is elke $f_n$ continu, en is de convergentie **uniform**, dan is de limiet $f$ ook continu.

Het bewijs gebruikt een omweg in drie stukjes. Je wilt van $f(x)$ naar $f(a)$. Loop via een $f_n$ die overal dichtbij ligt:

$$f(x) \\to f_n(x) \\to f_n(a) \\to f(a)$$

De eerste en laatste stap zijn klein door de **uniforme** convergentie, de middelste doordat $f_n$ **continu** is. Geef elk stukje een marge van $\\frac{\\varepsilon}{3}$, en je bent klaar.`,
    },
    {
      kind: 'choice',
      question: 'Waarom lukt dit bewijs niet met alleen puntsgewijze convergentie?',
      options: [
        { text: 'Je hebt één $n$ nodig die goed is bij $a$ én bij alle $x$ eromheen', correct: true, why: 'Bij puntsgewijs kan elke $x$ een andere $n$ eisen. Dan heb je niet één vaste $f_n$ om via te lopen.' },
        { text: 'De middelste stap gaat dan mis', why: 'De middelste stap gebruikt alleen dat $f_n$ continu is. Die blijft goed.' },
        { text: '$\\frac{\\varepsilon}{3}$ is dan te groot', why: 'Je mag elke marge kiezen. Het gaat om de volgorde: eerst $n$, dan pas $x$.' },
      ],
      explain: 'Weer die ene sleutel die op alle sloten moet passen.',
    },
    {
      kind: 'learn',
      title: 'De bult die ontsnapt',
      body: `Mag je een limiet en een oppervlakte omwisselen? Kies de smalle bult en schuif $n$ omhoog.

Elke bult is een driehoek met breedte $\\frac2n$ en hoogte $n$. Hij wordt steeds smaller en hoger, en schuift naar links. Kies een vaste $x$: op den duur is de bult daar **voorbij**, en is de functie er $0$. De limiet is dus overal $0$.`,
      widget: { type: 'uniform', props: { f0: 'bult' } },
    },
    {
      kind: 'input',
      question: 'Hoe groot is de oppervlakte onder **elke** bult?',
      mode: 'number',
      answer: 1,
      hint: 'Oppervlakte van een driehoek: half keer basis keer hoogte.',
      explain: '$\\frac12 \\cdot \\frac2n \\cdot n = 1$. De oppervlaktes zijn $1, 1, 1, \\dots$ en de limiet daarvan is $1$. Maar de oppervlakte onder de limietfunctie is $0$. Omwisselen mag hier dus **niet**.',
    },
    {
      kind: 'learn',
      title: 'Wanneer mag het wel?',
      body: `Bij uniforme convergentie. Stel dat de grootste afstand tussen $f_n$ en $f$ gelijk is aan $d$. Op een stuk van lengte $\\ell$ kan het verschil in oppervlakte dan hoogstens een **rechthoek** zijn van $\\ell$ bij $d$:

$$\\text{verschil in oppervlakte} \\le \\ell \\cdot d$$

Gaat $d$ naar $0$, dan gaat het verschil mee. Bij de bult is $d = n$, en gaat het mis.`,
    },
    {
      kind: 'input',
      question: 'Je benadert een functie op een stuk van lengte $2$. De afwijking is nergens groter dan $0{,}01$. Hoe groot is de fout in de oppervlakte **hoogstens**?',
      mode: 'number',
      answer: 0.02,
      explain: '$2 \\cdot 0{,}01 = 0{,}02$. Zo weet je iets over je fout zonder het echte antwoord te kennen.',
    },
    {
      kind: 'choice',
      question: 'De Fourierreeks van een **blokgolf** gaat puntsgewijs naar de blokgolf. Kan dat ook uniform zijn?',
      options: [
        { text: 'Nee, want de blokgolf springt en de sommen van golven zijn continu', correct: true, why: 'Een uniforme limiet van continue functies is continu. De blokgolf is dat niet.' },
        { text: 'Ja, als je genoeg golven neemt', why: 'Bij de sprong blijft er altijd een puntje uitsteken, hoeveel golven je ook neemt.' },
        { text: 'Ja, want sinussen zijn netjes', why: 'Elke som is netjes, maar de limiet niet.' },
      ],
      explain: 'Dat uitstekende puntje ken je misschien uit de cursus over reeksen: het verschijnsel van Gibbs, ongeveer $9\\%$ van de sprong.',
    },
    {
      kind: 'code',
      title: 'Meet de grootste afstand',
      body: 'Schrijf `afstand(f, g)`: de grootste waarde van $|f(x) - g(x)|$ op de $1001$ punten $0;\\ 0{,}001;\\ 0{,}002;\\ \\dots;\\ 1$.',
      lang: 'python',
      starter: `def afstand(f, g):
    grootste = 0
    for i in range(1001):
        x = i / 1000
        # vergelijk f(x) en g(x)
    return grootste

print(afstand(lambda x: x, lambda x: x * x))
`,
      solution: `def afstand(f, g):
    grootste = 0
    for i in range(1001):
        x = i / 1000
        grootste = max(grootste, abs(f(x) - g(x)))
    return grootste

print(afstand(lambda x: x, lambda x: x * x))
`,
      tests: [
        { name: 'x en x kwadraat', code: 'assert_equal(afstand(lambda x: x, lambda x: x * x), 0.25)' },
        { name: 'krimpende golf', code: 'import math\nassert abs(afstand(lambda x: math.sin(20 * math.pi * x) / 10, lambda x: 0) - 0.1) < 1e-6' },
        { name: 'x tot de macht n blijft ver weg', code: 'g = lambda x: 1 if x == 1 else 0\nassert afstand(lambda x: x ** 50, g) > 0.9' },
      ],
      hint: '`grootste = max(grootste, abs(f(x) - g(x)))`',
      explain: 'Pas op: met $1001$ punten kun je een smalle piek missen. Bij $x^{100000}$ zou je denken dat hij overal klein is, terwijl er tussen $0{,}999$ en $1$ nog van alles gebeurt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Puntsgewijs**: elke $x$ komt er, in zijn eigen tempo.
- **Uniform**: de hele grafiek past vanaf één $N$ in de band. De grootste afstand gaat naar $0$.
- Een uniforme limiet van continue functies is **continu**.
- Bij uniforme convergentie op een eindig stuk mag je limiet en integraal **omwisselen**. Anders kan het misgaan.`,
    },
  ],
};

const monsters: Lesson = {
  id: 'ra-monsters',
  title: 'Monsterfuncties',
  summary: 'Overal continu, nergens differentieerbaar: de functie van Weierstrass.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'De plaag',
      body: `In de negentiende eeuw doken er functies op die niemand voor mogelijk had gehouden. Sommige wiskundigen waren er kapot van. Charles Hermite schreef in $1893$ dat hij zich vol afschuw afkeerde van deze betreurenswaardige plaag. Anderen noemden ze **monsters**.

In deze les ontmoet je er vier. Ze zijn allemaal echt. En met de definities die je nu kent, kun je ze temmen.`,
    },
    {
      kind: 'learn',
      title: 'Monster één: aan of uit',
      body: `Dirichlet bedacht deze regel:

- is $x$ een **breuk**, dan is $f(x) = 1$;
- is $x$ **geen** breuk, dan is $f(x) = 0$.

Tussen elke twee getallen zitten breuken én niet-breuken. In elk kadertje, hoe smal ook, springt de functie dus tussen $0$ en $1$.`,
    },
    {
      kind: 'choice',
      question: 'In welke punten is de functie van Dirichlet continu?',
      options: [
        { text: 'Nergens', correct: true, why: 'Kies $\\varepsilon = 0{,}5$. In elk strookje rond $a$ zitten waarden $0$ en $1$. Eén van die twee ligt altijd te ver van $f(a)$.' },
        { text: 'In alle breuken', why: 'Vlak naast elke breuk liggen getallen die geen breuk zijn, met uitkomst $0$.' },
        { text: 'In alle getallen die geen breuk zijn', why: 'Vlak daarnaast liggen breuken, met uitkomst $1$.' },
      ],
      explain: 'Een functie die in geen enkel punt continu is. Tekenen kan niet: je zou twee doorgetrokken lijnen zien.',
    },
    {
      kind: 'learn',
      title: 'Monster twee: popcorn',
      body: `Maak hem iets vriendelijker. Bij de breuk $\\frac pq$ (vereenvoudigd) is de uitkomst $\\frac1q$. Bij alle andere getallen $0$.

Dus $\\frac12$ springt hoog op, $\\frac13$ en $\\frac23$ iets lager, en $\\frac{17}{100}$ nauwelijks. Schuif de lijn en tel de punten erboven.`,
      widget: { type: 'popcorn', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoeveel punten liggen er **op of boven** de hoogte $\\frac14$? (Tussen $0$ en $1$, zonder de uiteinden.)',
      mode: 'number',
      answer: 5,
      hint: 'Welke vereenvoudigde breuken hebben een noemer van hoogstens $4$?',
      explain: '$\\frac12$, $\\frac13$, $\\frac23$, $\\frac14$ en $\\frac34$. ($\\frac24$ is gewoon $\\frac12$.)',
    },
    {
      kind: 'choice',
      question: 'Boven elke lijn, hoe laag ook, liggen maar **eindig veel** punten. Wat volgt daaruit voor een getal $a$ dat geen breuk is?',
      options: [
        { text: 'De functie is continu in $a$', correct: true, why: 'Eindig veel hoge punten kun je ontwijken: kies het strookje smaller dan de afstand tot het dichtstbijzijnde. Dan blijft alles onder de lijn.' },
        { text: 'De functie springt in $a$', why: '$f(a) = 0$, en vlakbij zijn de uitkomsten klein: breuken dicht bij $a$ hebben grote noemers.' },
        { text: 'Daarover weet je niets', why: 'Vertaal "de lijn" naar $\\varepsilon$ en "het strookje" naar $\\delta$.' },
      ],
      explain: 'In elke breuk springt hij wél. Dus: continu in alle niet-breuken, en in geen enkele breuk. Dat teken je niet zonder je pen op te tillen.',
    },
    {
      kind: 'learn',
      title: 'Monster drie: overal hoekig',
      body: `Een grafiek als $|x|$ heeft één hoek. Daar is geen helling. Tot $1872$ dacht vrijwel iedereen: een continue functie heeft hoogstens hier en daar zo'n hoek.

Toen kwam Karl Weierstrass. Hij stapelde golven: elke volgende is half zo hoog, maar trilt drie keer zo snel.

$$W(x) = \\cos(\\pi x) + \\tfrac12\\cos(3\\pi x) + \\tfrac14\\cos(9\\pi x) + \\dots$$

Zet het aantal golven op $1$ en voeg ze één voor één toe.`,
      widget: { type: 'monster', props: { m0: 'weier', k0: 1 } },
    },
    {
      kind: 'choice',
      question: 'Waarom is $W$ continu, ook met oneindig veel golven?',
      options: [
        { text: 'De golven worden snel lager, dus de som convergeert uniform', correct: true, why: 'Elke deelsom is continu, en wat er nog bij komt is overal klein. Een uniforme limiet van continue functies is continu.' },
        { text: 'Omdat een som van cosinussen altijd continu is', why: 'Bij eindig veel wel. Bij oneindig veel kan het misgaan, denk aan de blokgolf.' },
        { text: 'Omdat hij er glad uitziet', why: 'Hij ziet er juist erg ruw uit.' },
      ],
      explain: 'Precies hiervoor had je de vorige les nodig.',
    },
    {
      kind: 'input',
      question: 'Je neemt de eerste $10$ golven, met hoogtes $1, \\frac12, \\frac14, \\dots, \\frac{1}{512}$. Hoeveel kan de hele rest er **hoogstens** nog aan veranderen? (Een breuk mag.)',
      mode: 'number',
      answer: '1/512',
      tolerance: 0.001,
      hint: 'Tel op: $\\frac{1}{1024} + \\frac{1}{2048} + \\frac{1}{4096} + \\dots$',
      explain: 'Die reeks is samen $\\frac{1}{512}$. Dat geldt voor alle $x$ tegelijk, dus dit is meteen de breedte van de band.',
    },
    {
      kind: 'learn',
      title: 'Onder de loep',
      body: `Een helling vind je door in te zoomen. Bij een **gewone kromme** wordt het beeld steeds rechter, tot je een lijn ziet. Het getal voor de helling komt tot rust.

Kies eerst "Gewone kromme" en zoom in. Kies daarna **Weierstrass**. Hij wordt nooit recht. Er komen steeds nieuwe kartels, en de helling komt niet tot rust: op den duur wordt hij steeds steiler.`,
      widget: { type: 'monster', props: { m0: 'glad' } },
    },
    {
      kind: 'choice',
      question: 'Zet bij Weierstrass het aantal golven op $4$ en zoom helemaal in. Nu wordt hij wél een rechte lijn. Hoe kan dat?',
      widget: { type: 'monster', props: { m0: 'weier', k0: 4 } },
      options: [
        { text: 'Elke **eindige** som is glad. Alleen de limiet heeft nergens een helling', correct: true, why: 'De snelste van vier golven is ooit uitvergroot tot een recht lijntje. Bij oneindig veel is er altijd een snellere.' },
        { text: 'De computer rekent niet nauwkeurig genoeg', why: 'Met vier golven is de grafiek echt glad. Dit is geen rekenfout.' },
        { text: 'Dan is de stelling dus niet waar', why: 'De stelling gaat over de oneindige som, niet over een deelsom.' },
      ],
      explain: 'Continu zijn blijft over in een uniforme limiet, maar een helling hebben **niet**.',
    },
    {
      kind: 'learn',
      title: 'Monster vier: de duivelstrap',
      body: `Deze trap loopt van $0$ naar $1$, zonder één sprong. Maar kijk goed: hij bestaat uit **platte** stukken. In het midden één van lengte $\\frac13$. Links en rechts ervan twee van $\\frac19$. Dan vier van $\\frac{1}{27}$. Enzovoort.

Zoom in op het begin, en je ziet **precies** dezelfde trap. Er lijkt niets te gebeuren! Alleen het getal voor de helling groeit.`,
      widget: { type: 'monster', props: { m0: 'trap' } },
    },
    {
      kind: 'input',
      question: 'Tel de lengtes van alle platte stukken op: $\\frac13 + \\frac29 + \\frac{4}{27} + \\frac{8}{81} + \\dots$ Wat komt eruit?',
      mode: 'number',
      answer: 1,
      hint: 'Een meetkundige reeks: begin bij $\\frac13$, en steeds keer $\\frac23$. De som is $\\frac{1/3}{1 - 2/3}$.',
      explain: '$\\frac{1/3}{1/3} = 1$. De platte stukken vullen samen de **hele** lengte! En toch komt de trap boven.',
    },
    {
      kind: 'choice',
      question: 'Welke bewering is hiermee weerlegd?',
      options: [
        { text: '"Is de helling bijna overal $0$, dan is een continue functie constant"', correct: true, why: 'De trap is continu, bijna overal plat, en klimt toch van $0$ naar $1$.' },
        { text: '"Is de helling **overal** $0$, dan is de functie constant"', why: 'Die blijft waar. De trap heeft punten waar geen helling bestaat, en daar gebeurt het klimmen.' },
        { text: '"Een continue functie slaat geen waarden over"', why: 'Dat is de tussenwaardestelling, en die klopt ook hier.' },
      ],
      explain: 'Al het klimmen gebeurt op de verzameling van Cantor: een stof van punten met totale lengte $0$.',
    },
    {
      kind: 'code',
      title: 'Bouw een monster',
      body: 'Schrijf `W(x, golven)`: tel voor $k = 0$ tot en met `golven - 1` de golf $0{,}5^k \\cdot \\cos(3^k \\cdot \\pi \\cdot x)$ op. Met `helling(x, h, golven)` kun je daarna zelf inzoomen.',
      lang: 'python',
      starter: `import math

def W(x, golven):
    som = 0
    for k in range(golven):
        som += 0    # de golf met nummer k
    return som

def helling(x, h, golven=25):
    return (W(x + h, golven) - W(x, golven)) / h

for z in range(1, 8):
    print(z, round(helling(0.3, 3 ** -z), 1))
`,
      solution: `import math

def W(x, golven):
    som = 0
    for k in range(golven):
        som += 0.5 ** k * math.cos(3 ** k * math.pi * x)
    return som

def helling(x, h, golven=25):
    return (W(x + h, golven) - W(x, golven)) / h

for z in range(1, 8):
    print(z, round(helling(0.3, 3 ** -z), 1))
`,
      tests: [
        { name: 'één golf', code: 'assert abs(W(0.25, 1) - math.cos(math.pi / 4)) < 1e-12' },
        { name: 'in nul zijn alle golven hoog', code: 'assert abs(W(0, 10) - (2 - 1/512)) < 1e-12' },
        { name: 'in één zijn alle golven laag', code: 'assert abs(W(1, 10) + (2 - 1/512)) < 1e-9' },
        { name: 'de rest is klein', code: 'assert all(abs(W(i / 97, 20) - W(i / 97, 10)) <= 1/512 for i in range(98))\nassert abs(W(0.5, 5)) < 1e-9 and W(0.1, 3) > 1' },
      ],
      hint: '`som += 0.5 ** k * math.cos(3 ** k * math.pi * x)`',
      explain: 'Kijk naar de uitvoer: de hellingen komen niet tot rust. Op den duur worden ze steeds steiler. Weierstrass bewees dit voor andere getallen. Dat het ook met $\\frac12$ en $3$ klopt, bewees Hardy in $1916$.',
    },
    {
      kind: 'learn',
      title: 'De monsters winnen',
      body: `Zijn dit rare uitzonderingen? Juist niet. In $1931$ liet Stefan Banach zien dat "de meeste" continue functies **nergens** een helling hebben. De nette krommen uit het schoolboek zijn de uitzondering.

Je komt ze ook tegen: het trillende pad van een stofje in water en het model achter beurskoersen (**Brownse beweging**) zijn zulke krommen.

Wat je meeneemt uit deze cursus:

- een definitie is geen muggenzifterij, maar een lamp in het donker;
- de **volledigheid** van ℝ draagt het hele gebouw;
- bij oneindig is je gevoel een goede gids, maar geen bewijs.`,
    },
  ],
};

export const reeleAnalyse: Course = {
  id: 'reele-analyse',
  track: 'wiskunde',
  title: 'Reële analyse',
  tagline: 'Epsilon en delta: calculus, maar dan waterdicht.',
  description: 'Wat is een limiet nu precies? Waarom bestaat $\\sqrt2$ wel in de reële getallen maar niet in de rationale? Reële analyse zet de calculus op een fundament van precieze definities en bewijzen, en laat zien hoe vreemd functies kunnen zijn.',
  level: 'expert',
  art: 'epsilon',
  prereq: ['analyse', 'discreet'],
  lessons: [volledig, rijen, continu, uniform, monsters],
};
