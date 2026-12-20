import type { Course } from '../../types';

export const reeksen: Course = {
  id: 'reeksen',
  track: 'wiskunde',
  title: 'Oneindige reeksen en Fourier',
  tagline: 'Oneindig veel termen optellen — en elke golf ontleden in zuivere tonen.',
  description: 'Kun je oneindig veel getallen optellen en een eindig antwoord krijgen? Ja — maar niet altijd, en het verschil is subtiel. Je begint bij meetkundige reeksen, ontdekt waarom $1 + \\tfrac12 + \\tfrac13 + \\cdots$ toch oneindig is, benadert functies met Taylorpolynomen, en eindigt bij Fourierreeksen: de wiskunde achter mp3, jpeg en de draaiende cirkels op de startpagina.',
  level: 'gevorderd',
  art: 'fourier',
  prereq: ['analyse'],
  lessons: [
    {
      id: 're-meetkundig',
      title: 'Oneindig optellen',
      summary: 'Meetkundige reeksen, de harmonische reeks en het Bazelprobleem.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'De paradox van Zeno',
          body: `Om een kamer over te steken moet je eerst de helft afleggen, dan de helft van wat overblijft, dan weer de helft… Oneindig veel stappen. Kom je ooit aan?

$$\\frac12 + \\frac14 + \\frac18 + \\frac1{16} + \\cdots = \\;?$$

De **deelsommen** zijn $\\tfrac12, \\tfrac34, \\tfrac78, \\tfrac{15}{16}, \\ldots$ — na $n$ termen precies $1 - 2^{-n}$. Ze komen willekeurig dicht bij $1$. Daarom **definiëren** we de som van de reeks als de limiet van de deelsommen: hier dus $1$.`,
        },
        {
          kind: 'learn',
          title: 'De meetkundige reeks',
          body: `Een reeks waarin elke term $r$ keer de vorige is, heet **meetkundig**. Truc: noem de som $S$ en trek $rS$ ervan af.

$$\\begin{aligned} S &= 1 + r + r^2 + r^3 + \\cdots \\\\ rS &= \\phantom{1 + {}} r + r^2 + r^3 + \\cdots \\\\ S - rS &= 1 \\end{aligned} \\qquad\\Rightarrow\\qquad \\sum_{k=0}^{\\infty} r^k = \\frac{1}{1 - r} \\quad (|r| < 1).$$

Voor $|r| \\geq 1$ groeien de termen niet naar nul en is er geen som. Hieronder zie je de deelsommen als veeltermen in $x$, tegen de functie $\\frac1{1-x}$. Buiten $|x| < 1$ waaieren ze uit.`,
          widget: { type: 'taylor', props: { fn: 'geo', n0: 4 } },
        },
        {
          kind: 'input',
          question: 'Bereken $\\displaystyle\\sum_{k=0}^{\\infty} \\left(\\tfrac23\\right)^k$.',
          mode: 'number',
          answer: 3,
          explain: '$\\dfrac{1}{1 - \\frac23} = 3$.',
        },
        {
          kind: 'input',
          question: 'Schrijf $0{,}999\\ldots = \\tfrac{9}{10} + \\tfrac{9}{100} + \\tfrac{9}{1000} + \\cdots$ als meetkundige reeks. Wat is de som?',
          mode: 'number',
          answer: 1,
          explain: '$\\dfrac{9/10}{1 - 1/10} = 1$. Dus $0{,}999\\ldots = 1$ — niet "bijna", maar precies. Het zijn twee schrijfwijzen voor hetzelfde getal.',
        },
        {
          kind: 'choice',
          question: 'De termen van $1 + \\tfrac12 + \\tfrac13 + \\tfrac14 + \\cdots$ gaan naar nul. Wat is de som?',
          options: [
            { text: 'Oneindig: de reeks divergeert', correct: true, why: 'Groepeer: $\\tfrac13 + \\tfrac14 > \\tfrac12$, $\\tfrac15 + \\cdots + \\tfrac18 > \\tfrac12$, $\\tfrac19 + \\cdots + \\tfrac1{16} > \\tfrac12$, … Er komen oneindig veel halven bij.' },
            { text: 'Ongeveer $2$', why: 'Na $4$ termen ben je al boven $2$.' },
            { text: '$\\pi^2/6$', why: 'Dat is de som van de **kwadraten** $1 + \\tfrac14 + \\tfrac19 + \\cdots$.' },
          ],
          explain: 'Dit bewijs van Nicole Oresme (rond 1350) laat zien dat "termen naar nul" niet genoeg is. De harmonische reeks groeit wel heel traag, als $\\ln n$: na een miljoen termen zit je pas op ongeveer $14{,}4$.',
        },
        {
          kind: 'learn',
          title: 'Het Bazelprobleem',
          body: `Wat is $1 + \\tfrac14 + \\tfrac19 + \\tfrac1{16} + \\cdots$? Deze termen dalen snel genoeg: de reeks convergeert. Maar naar welk getal? De beste wiskundigen van Europa zochten er bijna een eeuw naar, tot Leonhard Euler in 1734 het verbluffende antwoord gaf:

$$\\sum_{k=1}^{\\infty} \\frac1{k^2} = \\frac{\\pi^2}{6}.$$

Waarom duikt $\\pi$ — het getal van de cirkel — op in een som van breuken? In de laatste les van deze cursus zie je een bewijs met Fourierreeksen.`,
        },
        {
          kind: 'code',
          title: 'π uit breuken',
          body: 'Schrijf `pi_bazel(n)` die $\\pi$ schat via $\\pi = \\sqrt{6 \\sum_{k=1}^n 1/k^2}$, en `repeterend(blok)` die een repeterende decimale breuk $0{,}\\overline{\\text{blok}}$ als exacte breuk teruggeeft. Gebruik `Fraction` en het feit dat $0{,}\\overline{abc} = \\dfrac{abc}{999}$ (een meetkundige reeks!).',
          lang: 'python',
          starter: `import math
from fractions import Fraction

def pi_bazel(n):
    return 3

def repeterend(blok):
    return Fraction(0)
`,
          solution: `import math
from fractions import Fraction

def pi_bazel(n):
    return math.sqrt(6 * sum(1 / k**2 for k in range(1, n + 1)))

def repeterend(blok):
    return Fraction(int(blok), 10 ** len(blok) - 1)
`,
          tests: [
            { name: 'π op 3 decimalen met 10 000 termen', code: 'assert abs(pi_bazel(10000) - math.pi) < 1e-3' },
            { name: 'meer termen is beter', code: 'assert abs(pi_bazel(1000) - math.pi) > abs(pi_bazel(100000) - math.pi)' },
            { name: '0,333… = 1/3', code: 'assert_equal(repeterend("3"), Fraction(1, 3))' },
            { name: '0,142857142857… = 1/7', code: 'assert_equal(repeterend("142857"), Fraction(1, 7))' },
            { name: '0,999… = 1', code: 'assert_equal(repeterend("9"), 1)' },
          ],
          explain: 'De Bazelreeks convergeert traag: de fout na $n$ termen is ongeveer $1/n$. Voor $\\pi$ op honderd decimalen gebruik je betere reeksen, zoals die van Ramanujan, die per term ongeveer acht nieuwe cijfers oplevert.',
        },
      ],
    },
    {
      id: 're-taylor',
      title: 'Taylorreeksen',
      summary: 'Elke nette functie als oneindige veelterm — en waar dat ophoudt te werken.',
      minutes: 16,
      steps: [
        {
          kind: 'learn',
          title: 'Benaderen met veeltermen',
          body: `De raaklijn benadert een functie in de buurt van een punt met een veelterm van graad $1$. Waarom daar stoppen? Kies de veelterm van graad $n$ waarvan de eerste $n$ afgeleiden in $0$ gelijk zijn aan die van $f$:

$$f(x) \\approx f(0) + f'(0)\\,x + \\frac{f''(0)}{2!}x^2 + \\cdots + \\frac{f^{(n)}(0)}{n!}x^n.$$

Laat je $n \\to \\infty$ gaan, dan krijg je de **Taylorreeks**. Voor $\\sin x$ zijn de afgeleiden in $0$ achtereenvolgens $0, 1, 0, -1, 0, 1, \\ldots$, dus

$$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!} + \\cdots$$

Verhoog de graad en zie de benadering zich steeds verder om de sinus wikkelen.`,
          widget: { type: 'taylor', props: { fn: 'sin', n0: 3 } },
        },
        {
          kind: 'choice',
          question: 'Natuurkundigen gebruiken voor een slinger de benadering $\\sin\\theta \\approx \\theta$. Wanneer is die goed?',
          options: [
            { text: 'Voor kleine hoeken (in radialen)', correct: true, why: 'De volgende term is $-\\theta^3/6$. Bij $\\theta = 0{,}1$ is dat ongeveer $0{,}00017$: een fout van $0{,}17\\%$.' },
            { text: 'Voor alle hoeken', why: 'Bij $\\theta = \\pi$ geeft de benadering $3{,}14$ terwijl $\\sin\\pi = 0$.' },
            { text: 'Alleen als de hoek in graden is', why: 'De Taylorreeks geldt juist alleen in radialen: alleen dan is de afgeleide van $\\sin$ gelijk aan $\\cos$.' },
          ],
        },
        {
          kind: 'input',
          question: 'Benader $\\sin(0{,}1)$ met de eerste twee termen $x - x^3/6$. (Geef minstens zes decimalen.)',
          mode: 'number',
          answer: '0.1 - 0.001/6',
          tolerance: 0.000001,
          explain: '$0{,}1 - 0{,}000166\\ldots = 0{,}0998333\\ldots$, terwijl $\\sin(0{,}1) = 0{,}0998334\\ldots$. Met twee termen is de fout al kleiner dan $10^{-7}$. Rekenmachines berekenen sinussen ongeveer zo.',
        },
        {
          kind: 'learn',
          title: 'De reeks van $e^x$',
          body: `Alle afgeleiden van $e^x$ zijn $e^x$, en in $0$ dus $1$. De Taylorreeks is daarom

$$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots = \\sum_{k=0}^{\\infty} \\frac{x^k}{k!}.$$

Vul $x = 1$ in en je hebt een formule voor $e$ zelf. Omdat $k!$ zo snel groeit, convergeert hij razendsnel: twintig termen geven alle cijfers die een double kan bevatten.`,
          widget: { type: 'taylor', props: { fn: 'exp', n0: 2 } },
        },
        {
          kind: 'input',
          question: 'Bereken $1 + 1 + \\tfrac12 + \\tfrac16$, de eerste vier termen voor $e$.',
          mode: 'number',
          answer: '8/3',
          explain: '$\\tfrac{8}{3} \\approx 2{,}667$. De echte waarde is $e = 2{,}71828\\ldots$; met tien termen klopt hij al op zes decimalen.',
        },
        {
          kind: 'learn',
          title: 'Waar het misgaat: de convergentiestraal',
          body: `Niet elke Taylorreeks klopt overal. De reeks van $\\ln(1 + x)$,

$$\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots,$$

convergeert alleen voor $-1 < x \\leq 1$. Daarbuiten blazen de termen op, hoeveel je er ook neemt. Elke Taylorreeks heeft zo'n **convergentiestraal**.

Vul $x = 1$ in de verwante reeks van $\\arctan x$ in en je krijgt de reeks van Leibniz:

$$\\frac\\pi4 = 1 - \\frac13 + \\frac15 - \\frac17 + \\cdots$$

Prachtig, maar tergend traag: duizend termen geven nog maar twee correcte decimalen.`,
          widget: { type: 'taylor', props: { fn: 'ln', n0: 5 } },
        },
        {
          kind: 'choice',
          question: 'De functie $\\dfrac{1}{1 + x^2}$ is op heel $\\mathbb R$ glad en begrensd. Toch convergeert haar Taylorreeks $1 - x^2 + x^4 - \\cdots$ alleen voor $|x| < 1$. Waarom?',
          options: [
            { text: 'In het complexe vlak heeft de functie polen bij $x = \\pm i$, op afstand $1$ van $0$', correct: true, why: 'De convergentiestraal is de afstand tot de dichtstbijzijnde singulariteit — ook als die niet op de reële as ligt. Reële analyse wordt pas echt begrijpelijk vanuit de complexe getallen.' },
            { text: 'Omdat de functie bij $x = 1$ niet bestaat', why: 'Bij $x = 1$ is de functie gewoon $\\tfrac12$.' },
            { text: 'Omdat de afgeleiden van de functie te groot worden', why: 'Dat is een gevolg, niet de oorzaak.' },
          ],
        },
        {
          kind: 'code',
          title: 'Zelf exp en sin uitrekenen',
          body: 'Schrijf `exp_reeks(x, n)` en `sin_reeks(x, n)` met de eerste `n` termen van de Taylorreeks. Bereken elke term uit de vorige, in plaats van steeds een nieuwe faculteit: van $\\frac{x^k}{k!}$ naar de volgende is "keer $\\frac{x}{k+1}$".',
          lang: 'python',
          starter: `import math

def exp_reeks(x, n):
    som, term = 0.0, 1.0
    return som

def sin_reeks(x, n):
    som, term = 0.0, x
    return som
`,
          solution: `import math

def exp_reeks(x, n):
    som, term = 0.0, 1.0
    for k in range(n):
        som += term
        term *= x / (k + 1)
    return som

def sin_reeks(x, n):
    som, term = 0.0, x
    for k in range(n):
        som += term
        term *= -x * x / ((2 * k + 2) * (2 * k + 3))
    return som
`,
          tests: [
            { name: 'e met 20 termen', code: 'assert abs(exp_reeks(1, 20) - math.e) < 1e-15' },
            { name: 'e^−2', code: 'assert abs(exp_reeks(-2, 30) - math.exp(-2)) < 1e-12' },
            { name: 'sin(1)', code: 'assert abs(sin_reeks(1, 10) - math.sin(1)) < 1e-12' },
            { name: 'sin(π) ≈ 0', code: 'assert abs(sin_reeks(math.pi, 20)) < 1e-9' },
          ],
          hint: 'Voor de sinus gaan de machten met twee tegelijk omhoog en wisselt het teken: van $\\frac{x^{2k+1}}{(2k+1)!}$ naar de volgende term is "keer $\\frac{-x^2}{(2k+2)(2k+3)}$".',
          explain: 'Voor grote $x$ is dit numeriek gevaarlijk: $\\sin(100)$ via de reeks telt termen van orde $10^{42}$ op die elkaar bijna opheffen. Echte bibliotheken brengen $x$ eerst terug naar $[-\\pi/4, \\pi/4]$ en gebruiken daar een kort, geoptimaliseerd polynoom.',
        },
      ],
    },
    {
      id: 're-fourier',
      title: 'Fourierreeksen',
      summary: 'Elke periodieke functie als som van sinussen — van muziek tot jpeg.',
      minutes: 18,
      steps: [
        {
          kind: 'learn',
          title: 'Een golf uit zuivere tonen',
          body: `In 1807 beweerde Joseph Fourier iets wat zijn tijdgenoten absurd vonden: **elke** periodieke functie — ook een met hoeken en sprongen — is te schrijven als som van sinussen en cosinussen:

$$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\big(a_n \\cos nx + b_n \\sin nx\\big).$$

Een blokgolf bijvoorbeeld is

$$\\text{blok}(x) = \\frac4\\pi\\left(\\sin x + \\frac{\\sin 3x}{3} + \\frac{\\sin 5x}{5} + \\cdots\\right).$$

Voeg termen toe en kijk hoe gladde golven samen een hoekige vorm maken.`,
          widget: { type: 'fourier', props: { wave: 'square', n0: 3 } },
        },
        {
          kind: 'input',
          question: 'Wat is de coëfficiënt van $\\sin 5x$ in de blokgolf? (Op drie decimalen.)',
          mode: 'number',
          answer: '4/(5*pi)',
          tolerance: 0.001,
          explain: '$\\dfrac{4}{5\\pi} \\approx 0{,}255$. De coëfficiënten nemen af als $\\tfrac1n$: hoge tonen dragen steeds minder bij.',
        },
        {
          kind: 'choice',
          question: 'Kijk naar de sprong in de blokgolf terwijl je meer termen toevoegt. Wat zie je?',
          options: [
            { text: 'Er blijft een overschot van ongeveer $9\\%$ bij de sprong, hoeveel termen je ook neemt — het piekje wordt alleen smaller', correct: true, why: 'Dit is het **Gibbs-verschijnsel**. Je ziet het als "ringing" rond scherpe randen in sterk gecomprimeerde jpeg-foto’s.' },
            { text: 'Het overschot verdwijnt geleidelijk', why: 'Het wordt smaller, maar niet lager. Probeer veel termen.' },
            { text: 'De som wordt bij de sprong oneindig', why: 'De deelsommen blijven begrensd.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Functies als vectoren',
          body: `Hoe vind je de coëfficiënten? Met een idee uit de lineaire algebra. Definieer een **inproduct** tussen functies:

$$\\langle f, g \\rangle = \\int_{-\\pi}^{\\pi} f(x)\\,g(x)\\,dx.$$

Dan staan de functies $\\sin x, \\sin 2x, \\cos x, \\ldots$ allemaal **loodrecht** op elkaar: voor $m \\neq n$ is $\\int_{-\\pi}^{\\pi} \\sin mx \\sin nx\\,dx = 0$. Ze vormen een assenstelsel met oneindig veel assen.

Een coëfficiënt is dan gewoon een **projectie** op één as, net als bij gewone vectoren:

$$b_n = \\frac{\\langle f, \\sin nx \\rangle}{\\langle \\sin nx, \\sin nx \\rangle} = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x) \\sin nx\\,dx.$$`,
          widget: { type: 'fourier', props: { wave: 'saw', n0: 5 } },
        },
        {
          kind: 'choice',
          question: 'De zaagtand $f(x) = x$ op $(-\\pi, \\pi)$ is een **oneven** functie. Welke coëfficiënten zijn nul?',
          options: [
            { text: 'Alle $a_n$ (de cosinustermen)', correct: true, why: '$x \\cos nx$ is oneven, dus de integraal over $(-\\pi, \\pi)$ is nul. Een oneven functie bestaat alleen uit sinussen.' },
            { text: 'Alle $b_n$ (de sinustermen)', why: 'Dat geldt voor **even** functies, zoals de driehoeksgolf.' },
            { text: 'Geen enkele', why: 'Symmetrie maakt de helft van het werk overbodig.' },
          ],
          explain: 'Uitrekenen (partieel integreren) geeft $b_n = \\dfrac{2(-1)^{n+1}}{n}$, dus $x = 2\\left(\\sin x - \\tfrac{\\sin 2x}{2} + \\tfrac{\\sin 3x}{3} - \\cdots\\right)$.',
        },
        {
          kind: 'learn',
          title: 'Euler ontmaskerd',
          body: `De **identiteit van Parseval** is Pythagoras voor functies: de "lengte in het kwadraat" van $f$ is de som van de kwadraten van zijn coördinaten,

$$\\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)^2\\,dx = \\frac{a_0^2}{2} + \\sum_{n=1}^\\infty \\big(a_n^2 + b_n^2\\big).$$

Pas dit toe op de zaagtand $f(x) = x$ met $b_n = \\tfrac{2(-1)^{n+1}}{n}$. Links: $\\tfrac1\\pi \\cdot \\tfrac{2\\pi^3}{3} = \\tfrac{2\\pi^2}{3}$. Rechts: $\\sum \\tfrac{4}{n^2}$. Dus

$$\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}.$$

Het Bazelprobleem uit de eerste les, opgelost met lineaire algebra in een oneindig-dimensionale ruimte.`,
        },
        {
          kind: 'learn',
          title: 'De discrete Fouriertransformatie',
          body: `Een computer heeft geen functie maar $N$ meetwaarden $x_0, \\ldots, x_{N-1}$. De **discrete Fouriertransformatie** (DFT) zet die om in $N$ frequentiecomponenten:

$$X_k = \\sum_{n=0}^{N-1} x_n\\, e^{-2\\pi i k n / N}.$$

$|X_k|$ zegt hoe sterk frequentie $k$ in het signaal zit. Zo herkent een app een liedje, filtert een telefoon ruis weg, en gooit mp3 de tonen weg die je toch niet hoort. De epicykels op de startpagina zijn een DFT van de omtrek van $\\pi$: elke cirkel is één $X_k$.

Direct uitrekenen kost $O(N^2)$. De **Fast Fourier Transform** (Cooley en Tukey, 1965) doet het in $O(N \\log N)$ — een van de belangrijkste algoritmen ooit.`,
        },
        {
          kind: 'code',
          title: 'Een DFT schrijven',
          body: 'Schrijf `dft(x)` die de lijst $X_0, \\ldots, X_{N-1}$ teruggeeft volgens de formule hierboven. Gebruik `cmath.exp`.',
          lang: 'python',
          starter: `import cmath, math

def dft(x):
    N = len(x)
    return [0] * N
`,
          solution: `import cmath, math

def dft(x):
    N = len(x)
    return [sum(x[n] * cmath.exp(-2j * math.pi * k * n / N) for n in range(N)) for k in range(N)]
`,
          tests: [
            { name: 'een impuls bevat alle frequenties even sterk', code: 'X = dft([1, 0, 0, 0])\nassert all(abs(v - 1) < 1e-12 for v in X)' },
            { name: 'een constante heeft alleen frequentie 0', code: 'X = dft([2, 2, 2, 2])\nassert abs(X[0] - 8) < 1e-12 and all(abs(v) < 1e-12 for v in X[1:])' },
            { name: 'cosinus met frequentie 3 vinden', code: 'N = 16\nX = dft([math.cos(2 * math.pi * 3 * n / N) for n in range(N)])\nsterk = [k for k in range(N) if abs(X[k]) > 1]\nassert_equal(sterk, [3, 13])\nassert abs(abs(X[3]) - 8) < 1e-9' },
          ],
          hint: 'Twee geneste "lussen" in één list comprehension: buiten over `k`, binnen een `sum` over `n`.',
          explain: 'Waarom ook $k = 13$? Voor een reëel signaal is $X_{N-k}$ de geconjugeerde van $X_k$: frequentie $13$ is "frequentie $-3$". De cosinus is de som van twee tegengesteld draaiende cirkels, $\\cos\\theta = \\tfrac12(e^{i\\theta} + e^{-i\\theta})$.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Convergentietoetsen', summary: 'Vergelijkings-, quotiënt- en integraaltoets.' },
    { title: 'Machtreeksen en analytische functies', summary: 'Rekenen met reeksen als met veeltermen.' },
    { title: 'De Fast Fourier Transform', summary: 'Verdeel-en-heers op eenheidswortels: van $O(N^2)$ naar $O(N \\log N)$.' },
    { title: 'Golven en de warmtevergelijking', summary: 'Waar Fourier zijn reeksen eigenlijk voor bedacht.' },
  ],
};
