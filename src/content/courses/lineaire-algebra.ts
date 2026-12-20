import type { Course } from '../../types';

export const linalg: Course = {
  id: 'lineaire-algebra',
  track: 'wiskunde',
  title: 'Lineaire algebra als meetkunde',
  tagline: 'Vectoren, matrices en eigenwaarden — gezien als bewegingen van de ruimte.',
  description: 'Lineaire algebra is de taal van computergraphics, kwantummechanica, statistiek en machine learning. Hier leer je haar zoals ze bedoeld is: een matrix is een transformatie van de ruimte, de determinant meet hoeveel oppervlakte er verandert, en eigenvectoren zijn de richtingen die niet van koers veranderen.',
  level: 'midden',
  art: 'matrix',
  prereq: ['fundamenten'],
  lessons: [
    {
      id: 'la-vectoren',
      title: 'Vectoren',
      summary: 'Pijlen met lengte en richting: optellen, schalen en combineren.',
      minutes: 11,
      steps: [
        {
          kind: 'learn',
          title: 'Een pijl, of een lijstje getallen',
          body: `Een **vector** in het vlak is een verplaatsing: zoveel naar rechts, zoveel omhoog. We schrijven

$$\\mathbf a = \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}.$$

Natuurkundigen zien een pijl, informatici een lijst van twee getallen, wiskundigen een element van $\\mathbb R^2$. Het mooie is dat al die beelden hetzelfde rekenwerk geven.

**Optellen** doe je coördinaat voor coördinaat, en meetkundig is het "kop aan staart": eerst $\\mathbf a$ lopen, dan $\\mathbf b$.`,
          widget: { type: 'vectors', props: { mode0: 'sum' } },
        },
        {
          kind: 'input',
          question: 'Wat is de eerste coördinaat van $\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} -5 \\\\ 2 \\end{pmatrix}$?',
          mode: 'number',
          answer: -2,
          explain: '$3 + (-5) = -2$; de tweede coördinaat is $1 + 2 = 3$.',
        },
        {
          kind: 'learn',
          title: 'Schalen',
          body: `Vermenigvuldig je een vector met een getal $k$ (een **scalair**), dan wordt hij $|k|$ keer zo lang. Is $k$ negatief, dan draait hij bovendien om:

$$k\\,\\mathbf a = \\begin{pmatrix} k a_1 \\\\ k a_2 \\end{pmatrix}.$$`,
          widget: { type: 'vectors', props: { mode0: 'scale' } },
        },
        {
          kind: 'learn',
          title: 'Lineaire combinaties',
          body: `Met optellen en schalen samen maak je **lineaire combinaties**: $s\\,\\mathbf a + t\\,\\mathbf b$. Een centrale vraag van het hele vak:

> Welke vectoren kun je bereiken als combinatie van $\\mathbf a$ en $\\mathbf b$?

Wijzen $\\mathbf a$ en $\\mathbf b$ in verschillende richtingen, dan bereik je **elk** punt in het vlak: ze **overspannen** $\\mathbb R^2$. Liggen ze op één lijn, dan blijf je op die lijn steken.`,
        },
        {
          kind: 'choice',
          question: 'Welk paar vectoren overspant het vlak **niet**?',
          options: [
            { text: '$\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$ en $\\begin{pmatrix} -1 \\\\ -2 \\end{pmatrix}$', correct: true, why: 'De tweede is $-\\tfrac12$ keer de eerste: ze liggen op één lijn.' },
            { text: '$\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ en $\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$', why: 'Dit is de standaardbasis: alles is $x\\,\\mathbf e_1 + y\\,\\mathbf e_2$.' },
            { text: '$\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ en $\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$', why: 'Twee loodrechte richtingen: die overspannen alles.' },
          ],
          explain: 'Vectoren die op één lijn liggen heten **lineair afhankelijk**: de een is een veelvoud van de ander.',
        },
        {
          kind: 'input',
          title: 'Een combinatie zoeken',
          body: 'Schrijf $\\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix} = s \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$. Dat geeft $s + t = 5$ en $s - t = 1$.',
          question: 'Wat is $s$?',
          mode: 'number',
          answer: 3,
          explain: 'Optellen geeft $2s = 6$, dus $s = 3$ en $t = 2$. Dit is het oplossen van een stelsel van twee lineaire vergelijkingen — de kern van het vak.',
        },
        {
          kind: 'input',
          question: 'Hoe lang is de vector $\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$?',
          mode: 'number',
          answer: 10,
          explain: 'Met Pythagoras: $\\|\\mathbf v\\| = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$.',
        },
      ],
    },
    {
      id: 'la-inproduct',
      title: 'Het inproduct',
      summary: 'Eén getal dat lengte, hoek en loodrechtheid vangt.',
      minutes: 11,
      steps: [
        {
          kind: 'learn',
          title: 'Twee definities die hetzelfde zijn',
          body: `Het **inproduct** (dot product) van twee vectoren is

$$\\mathbf a \\cdot \\mathbf b = a_1 b_1 + a_2 b_2.$$

Algebraïsch is dat simpel vermenigvuldigen en optellen. Meetkundig blijkt

$$\\mathbf a \\cdot \\mathbf b = \\|\\mathbf a\\|\\,\\|\\mathbf b\\| \\cos\\theta,$$

waarbij $\\theta$ de hoek tussen de pijlen is. Sleep hieronder en zie beide uitkomsten samen bewegen.`,
          widget: { type: 'vectors', props: { mode0: 'dot', a0: [3, 1], b0: [1, 2.5] } },
        },
        {
          kind: 'input',
          question: 'Bereken $\\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix} \\cdot \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix}$.',
          mode: 'number',
          answer: 5,
          explain: '$2 \\cdot 4 + (-3) \\cdot 1 = 8 - 3 = 5$.',
        },
        {
          kind: 'choice',
          question: 'Wanneer is $\\mathbf a \\cdot \\mathbf b = 0$ (voor vectoren die niet nul zijn)?',
          options: [
            { text: 'Als ze loodrecht op elkaar staan', correct: true, why: '$\\cos 90^\\circ = 0$.' },
            { text: 'Als ze in tegengestelde richting wijzen', why: 'Dan is $\\cos 180^\\circ = -1$: het inproduct is juist zo negatief mogelijk.' },
            { text: 'Als ze even lang zijn', why: 'De lengte zegt niets over de hoek.' },
          ],
          explain: 'Loodrecht staan heet **orthogonaal**. Dit eenvoudige criterium is overal: van kleinste-kwadratenregressie tot de kolommen van een rotatiematrix.',
        },
        {
          kind: 'learn',
          title: 'Projectie',
          body: `Het inproduct vertelt hoeveel van $\\mathbf a$ in de richting van $\\mathbf b$ wijst. De **projectie** van $\\mathbf a$ op $\\mathbf b$ is

$$\\text{proj}_{\\mathbf b}\\,\\mathbf a = \\frac{\\mathbf a \\cdot \\mathbf b}{\\mathbf b \\cdot \\mathbf b}\\,\\mathbf b.$$

In de figuur hierboven is dat de zwarte pijl langs $\\mathbf b$: de "schaduw" van $\\mathbf a$ als het licht loodrecht op $\\mathbf b$ valt.`,
        },
        {
          kind: 'input',
          question: 'Wat is de hoek (in graden) tussen $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ en $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$?',
          mode: 'number',
          answer: 45,
          unit: '°',
          explain: '$\\cos\\theta = \\dfrac{1}{1 \\cdot \\sqrt2}$, dus $\\theta = 45^\\circ$.',
        },
        {
          kind: 'code',
          title: 'Hoeken uitrekenen',
          body: 'Schrijf `inproduct(a, b)` voor vectoren van willekeurige lengte (als lijsten) en `hoek(a, b)` die de hoek in graden teruggeeft. Gebruik `math.acos` en `math.degrees`.',
          lang: 'python',
          starter: `import math

def inproduct(a, b):
    return 0

def hoek(a, b):
    return 0
`,
          solution: `import math

def inproduct(a, b):
    return sum(x * y for x, y in zip(a, b))

def hoek(a, b):
    c = inproduct(a, b) / math.sqrt(inproduct(a, a) * inproduct(b, b))
    return math.degrees(math.acos(max(-1.0, min(1.0, c))))
`,
          tests: [
            { name: 'inproduct in 2D', code: 'assert_equal(inproduct([2, -3], [4, 1]), 5)' },
            { name: 'inproduct in 3D', code: 'assert_equal(inproduct([1, 2, 3], [4, 5, 6]), 32)' },
            { name: 'loodrecht = 90°', code: 'assert abs(hoek([1, 0], [0, 5]) - 90) < 1e-9' },
            { name: '45°', code: 'assert abs(hoek([1, 0], [1, 1]) - 45) < 1e-9' },
          ],
          hint: '`zip(a, b)` loopt de twee lijsten gelijk op.',
          explain: 'Zo meet je ook "hoeken" tussen documenten of zoekvragen in 1000 dimensies: de **cosinusgelijkenis** in zoekmachines en taalmodellen is precies deze formule.',
        },
      ],
    },
    {
      id: 'la-matrices',
      title: 'Matrices als transformaties',
      summary: 'Een matrix vertelt waar de basisvectoren heen gaan; de rest volgt vanzelf.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'Lineair betekent: het raster blijft recht',
          body: `Een **lineaire transformatie** van het vlak vervormt de ruimte zó dat

- rechte lijnen recht blijven;
- evenwijdige lijnen evenwijdig blijven, met gelijke onderlinge afstanden;
- de oorsprong op zijn plek blijft.

Daardoor ligt alles vast zodra je weet waar twee basisvectoren heen gaan: $\\hat\\imath = \\binom10$ en $\\hat\\jmath = \\binom01$.`,
          widget: { type: 'matrix', props: { m0: [1, 1, 0, 1], showDet: false } },
        },
        {
          kind: 'learn',
          title: 'De kolommen zijn de beelden',
          body: `Schrijf die twee beelden als kolommen naast elkaar en je hebt de **matrix**:

$$M = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}, \\qquad \\hat\\imath \\mapsto \\binom{a}{c}, \\quad \\hat\\jmath \\mapsto \\binom{b}{d}.$$

Een willekeurige vector $\\binom xy = x\\,\\hat\\imath + y\\,\\hat\\jmath$ gaat dus naar $x\\binom ac + y\\binom bd$:

$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\binom xy = \\binom{ax + by}{cx + dy}.$$

Dat is matrix-vectorvermenigvuldiging — geen trucje, maar gewoon *lineaire combinatie van de kolommen*.`,
        },
        {
          kind: 'input',
          question: 'Bereken de eerste coördinaat van $\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}\\binom{4}{-1}$.',
          mode: 'number',
          answer: 7,
          explain: '$4 \\binom20 + (-1)\\binom13 = \\binom{8 - 1}{0 - 3} = \\binom{7}{-3}$.',
        },
        {
          kind: 'choice',
          question: 'Welke matrix draait het vlak $90^\\circ$ tegen de klok in?',
          options: [
            { text: '$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$', correct: true, why: '$\\hat\\imath$ gaat naar $\\binom01$ (omhoog) en $\\hat\\jmath$ naar $\\binom{-1}0$ (links).' },
            { text: '$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$', why: 'Deze draait $90^\\circ$ **met** de klok mee.' },
            { text: '$\\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$', why: 'Dit is een draaiing over $180^\\circ$.' },
          ],
          explain: 'Algemeen: draaien over hoek $\\theta$ is $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$. Probeer de knop *Draaiing 45°* in de figuur.',
        },
        {
          kind: 'learn',
          title: 'Na elkaar uitvoeren = vermenigvuldigen',
          body: `Eerst $B$ toepassen en dan $A$ is weer lineair. De matrix daarvan is het **product** $AB$ (let op: van rechts naar links lezen, net als bij functies $f(g(x))$).

De kolommen van $AB$ zijn $A$ toegepast op de kolommen van $B$. Daarom is matrixvermenigvuldiging **niet commutatief**: eerst draaien en dan afschuiven is iets anders dan eerst afschuiven en dan draaien.`,
        },
        {
          kind: 'input',
          question: 'Bereken het element linksboven van $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
          mode: 'number',
          answer: 19,
          explain: 'Rij 1 maal kolom 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$. Het hele product is $\\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$.',
        },
        {
          kind: 'code',
          title: 'Matrixvermenigvuldiging',
          body: 'Schrijf `matmul(A, B)` voor matrices als lijsten van rijen. Element $(i, j)$ van het product is het inproduct van rij $i$ van $A$ met kolom $j$ van $B$.',
          lang: 'python',
          starter: `def matmul(A, B):
    n, m, p = len(A), len(B), len(B[0])
    C = [[0] * p for _ in range(n)]
    # vul C[i][j] in
    return C
`,
          solution: `def matmul(A, B):
    n, m, p = len(A), len(B), len(B[0])
    C = [[0] * p for _ in range(n)]
    for i in range(n):
        for j in range(p):
            C[i][j] = sum(A[i][k] * B[k][j] for k in range(m))
    return C
`,
          tests: [
            { name: '2×2-voorbeeld', code: 'assert_equal(matmul([[1, 2], [3, 4]], [[5, 6], [7, 8]]), [[19, 22], [43, 50]])' },
            { name: 'niet commutatief', code: 'assert matmul([[1, 1], [0, 1]], [[0, -1], [1, 0]]) != matmul([[0, -1], [1, 0]], [[1, 1], [0, 1]])' },
            { name: 'niet-vierkant: (2×3)(3×1)', code: 'assert_equal(matmul([[1, 2, 3], [4, 5, 6]], [[1], [0], [-1]]), [[-2], [-2]])' },
          ],
          explain: 'Drie geneste lussen: $n \\cdot m \\cdot p$ vermenigvuldigingen. Voor grote matrices bestaan slimmere algoritmen (Strassen, 1969), en GPU’s zijn in wezen machines voor precies deze bewerking.',
        },
      ],
    },
    {
      id: 'la-determinant',
      title: 'De determinant',
      summary: 'Hoeveel keer groter of kleiner wordt oppervlakte?',
      minutes: 11,
      steps: [
        {
          kind: 'learn',
          title: 'De oppervlaktefactor',
          body: `Volg het rode eenheidsvierkant. Na de transformatie is het een parallellogram. Omdat de transformatie lineair is, worden **alle** oppervlaktes met dezelfde factor vermenigvuldigd. Die factor heet de **determinant**:

$$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc.$$`,
          widget: { type: 'matrix', props: { m0: [2, 1, 0.5, 1.5], showDet: true } },
        },
        {
          kind: 'input',
          question: 'Bereken $\\det\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$.',
          mode: 'number',
          answer: 10,
          explain: '$3 \\cdot 4 - 1 \\cdot 2 = 10$: elk gebied wordt tien keer zo groot.',
        },
        {
          kind: 'choice',
          question: 'Wat betekent een **negatieve** determinant?',
          options: [
            { text: 'De ruimte wordt gespiegeld: de oriëntatie draait om', correct: true, why: 'Na de transformatie ligt $\\hat\\jmath$ rechts van $\\hat\\imath$ in plaats van links.' },
            { text: 'De oppervlakte wordt negatief', why: 'Oppervlakte wordt geschaald met $|\\det|$; het teken gaat over oriëntatie.' },
            { text: 'De matrix is fout', why: 'Een spiegeling heeft gewoon $\\det = -1$.' },
          ],
          explain: 'Probeer de knop *Spiegeling* in de figuur: $\\det = -1$.',
        },
        {
          kind: 'learn',
          title: 'Determinant nul: de ruimte klapt in',
          body: `Is $\\det M = 0$, dan wordt het eenheidsvierkant platgedrukt tot een lijnstuk (of een punt). Het hele vlak valt op een lijn. Gevolgen:

- er zijn verschillende vectoren met hetzelfde beeld, dus je kunt de transformatie niet terugdraaien: $M$ heeft **geen inverse**;
- de kolommen liggen op één lijn: ze zijn **lineair afhankelijk**;
- het stelsel $M\\mathbf x = \\mathbf b$ heeft geen of oneindig veel oplossingen.

Probeer de knop *Projectie*.`,
        },
        {
          kind: 'input',
          question: 'Voor welke $k$ is $\\begin{pmatrix} 2 & 6 \\\\ 1 & k \\end{pmatrix}$ niet inverteerbaar?',
          mode: 'number',
          answer: 3,
          explain: '$2k - 6 = 0$ geeft $k = 3$. Dan is de tweede kolom $3$ keer de eerste.',
        },
        {
          kind: 'choice',
          question: 'Welke eigenschap volgt direct uit "de determinant is de oppervlaktefactor"?',
          options: [
            { text: '$\\det(AB) = \\det A \\cdot \\det B$', correct: true, why: 'Eerst schaalt $B$ de oppervlakte met $\\det B$, dan $A$ nog eens met $\\det A$.' },
            { text: '$\\det(A + B) = \\det A + \\det B$', why: 'Dit is in het algemeen onwaar; probeer $A = B = I$.' },
            { text: '$\\det(2A) = 2\\det A$', why: 'In 2D is $\\det(2A) = 4 \\det A$: beide richtingen worden verdubbeld.' },
          ],
          explain: 'Met algebra alleen is $\\det(AB) = \\det A \\det B$ een vervelende berekening. Met het meetkundige beeld is het vanzelfsprekend.',
        },
        {
          kind: 'input',
          title: 'De inverse',
          body: 'Voor $\\det M \\neq 0$ geldt $M^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.',
          question: 'Wat is het element linksboven van de inverse van $\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$?',
          mode: 'number',
          answer: '4/10',
          explain: '$\\dfrac{d}{\\det} = \\dfrac{4}{10} = 0{,}4$.',
        },
      ],
    },
    {
      id: 'la-eigen',
      title: 'Eigenvectoren en eigenwaarden',
      summary: 'De richtingen die een transformatie alleen uitrekt — en wat je ermee kunt.',
      minutes: 16,
      steps: [
        {
          kind: 'learn',
          title: 'Richtingen die blijven',
          body: `De meeste vectoren worden door een matrix van richting veranderd. Maar sommige blijven op hun eigen lijn liggen en worden alleen uitgerekt (of gekrompen, of omgedraaid):

$$A\\mathbf v = \\lambda\\mathbf v.$$

Zo'n $\\mathbf v \\neq \\mathbf 0$ heet een **eigenvector**, en de rekfactor $\\lambda$ de **eigenwaarde**. Zet *Eigenvectoren* aan en kijk: de zwarte pijlen blijven op de gestippelde lijnen.`,
          widget: { type: 'matrix', props: { m0: [2, 1, 1, 2], showEigen: true } },
        },
        {
          kind: 'choice',
          question: 'Voor $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$: wat is $A\\binom11$?',
          options: [
            { text: '$\\binom33$, dus $\\binom11$ is een eigenvector met $\\lambda = 3$', correct: true },
            { text: '$\\binom21$, dus het is geen eigenvector', why: 'Reken rij maal vector: $2 + 1 = 3$ voor beide rijen.' },
            { text: '$\\binom11$, dus $\\lambda = 1$', why: 'De vector wordt wel degelijk uitgerekt.' },
          ],
          explain: 'En $\\binom{1}{-1}$ gaat naar $\\binom{1}{-1}$: een eigenvector met $\\lambda = 1$.',
        },
        {
          kind: 'learn',
          title: 'Eigenwaarden uitrekenen',
          body: `$A\\mathbf v = \\lambda\\mathbf v$ betekent $(A - \\lambda I)\\mathbf v = \\mathbf 0$ met $\\mathbf v \\neq \\mathbf 0$. Dat kan alleen als $A - \\lambda I$ de ruimte platdrukt, dus

$$\\det(A - \\lambda I) = 0.$$

Voor een $2 \\times 2$-matrix is dat een kwadratische vergelijking, de **karakteristieke vergelijking**:

$$\\lambda^2 - (a + d)\\lambda + (ad - bc) = 0.$$

Het **spoor** $a + d$ is de som van de eigenwaarden; de **determinant** hun product.`,
        },
        {
          kind: 'input',
          question: 'Wat is de grootste eigenwaarde van $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$?',
          mode: 'number',
          answer: 5,
          hint: 'Spoor $7$, determinant $10$: $\\lambda^2 - 7\\lambda + 10 = 0$.',
          explain: '$(\\lambda - 5)(\\lambda - 2) = 0$, dus $\\lambda = 5$ en $\\lambda = 2$. Controle: $5 + 2 = 7$ en $5 \\cdot 2 = 10$.',
        },
        {
          kind: 'choice',
          question: 'Een draaiing over $45^\\circ$ heeft geen reële eigenvectoren. Waarom niet?',
          options: [
            { text: 'Elke vector verandert van richting, dus geen enkele lijn blijft liggen', correct: true, why: 'De eigenwaarden zijn complex: $e^{\\pm i\\pi/4}$. Complexe getallen en draaiingen horen bij elkaar — zie de cursus Complexe getallen.' },
            { text: 'Omdat de determinant nul is', why: 'Een draaiing heeft $\\det = 1$.' },
            { text: 'Omdat alle vectoren eigenvectoren zijn', why: 'Dat geldt alleen voor veelvouden van de identiteit.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Toepassing: Fibonacci in één formule',
          body: `De Fibonaccigetallen $0, 1, 1, 2, 3, 5, 8, \\ldots$ voldoen aan $F_{n+1} = F_n + F_{n-1}$. In matrixvorm:

$$\\binom{F_{n+1}}{F_n} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}\\binom{F_n}{F_{n-1}}.$$

Dus $\\binom{F_{n+1}}{F_n} = A^n \\binom10$. De eigenwaarden van $A$ zijn de wortels van $\\lambda^2 - \\lambda - 1 = 0$:

$$\\varphi = \\frac{1 + \\sqrt5}{2} \\approx 1{,}618, \\qquad \\psi = \\frac{1 - \\sqrt5}{2} \\approx -0{,}618.$$

Langs de eigenvectoren is $A^n$ gewoon $\\varphi^n$ en $\\psi^n$. Dat geeft de **formule van Binet**: $F_n = \\dfrac{\\varphi^n - \\psi^n}{\\sqrt5}$.`,
          widget: { type: 'matrix', props: { m0: [1, 1, 1, 0], showEigen: true } },
        },
        {
          kind: 'input',
          question: 'De verhouding $F_{n+1}/F_n$ nadert voor grote $n$ een vast getal. Welk? (Typ een uitdrukking of een decimaal getal.)',
          mode: 'number',
          answer: '(1+sqrt(5))/2',
          tolerance: 1e-4,
          explain: 'De gulden snede $\\varphi$. Omdat $|\\psi| < 1$ verdwijnt $\\psi^n$, en groeit $F_n$ als $\\varphi^n / \\sqrt5$. De grootste eigenwaarde bepaalt het langetermijngedrag — hetzelfde principe zit achter Google’s PageRank.',
        },
        {
          kind: 'code',
          title: 'Snel machtsverheffen',
          body: `Bereken $F_n$ via $A^n$ met **herhaald kwadrateren**: $A^{2k} = (A^k)^2$ en $A^{2k+1} = A \\cdot A^{2k}$. Zo heb je maar $\\approx 2\\log_2 n$ vermenigvuldigingen nodig, in plaats van $n$.

Schrijf \`mat_macht(A, n)\` voor $2 \\times 2$-matrices en daarmee \`fib(n)\`.`,
          lang: 'python',
          starter: `def mat_mul(A, B):
    return [[A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
            [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]]

def mat_macht(A, n):
    resultaat = [[1, 0], [0, 1]]  # identiteit
    # herhaald kwadrateren
    return resultaat

def fib(n):
    return mat_macht([[1, 1], [1, 0]], n)[0][1]
`,
          solution: `def mat_mul(A, B):
    return [[A[0][0]*B[0][0] + A[0][1]*B[1][0], A[0][0]*B[0][1] + A[0][1]*B[1][1]],
            [A[1][0]*B[0][0] + A[1][1]*B[1][0], A[1][0]*B[0][1] + A[1][1]*B[1][1]]]

def mat_macht(A, n):
    resultaat = [[1, 0], [0, 1]]
    while n > 0:
        if n % 2 == 1:
            resultaat = mat_mul(resultaat, A)
        A = mat_mul(A, A)
        n //= 2
    return resultaat

def fib(n):
    return mat_macht([[1, 1], [1, 0]], n)[0][1]
`,
          tests: [
            { name: 'fib(10) = 55', code: 'assert_equal(fib(10), 55)' },
            { name: 'fib(0) = 0 en fib(1) = 1', code: 'assert fib(0) == 0 and fib(1) == 1' },
            { name: 'fib(300) exact (63 cijfers)', code: 'assert_equal(fib(300), 222232244629420445529739893461909967206666939096499764990979600)' },
          ],
          hint: 'Kijk naar de bits van `n`: is het laagste bit 1, vermenigvuldig dan het resultaat met `A`. Kwadrateer daarna `A` en halveer `n`.',
          explain: 'Dit algoritme — *exponentiation by squaring* — gebruik je straks opnieuw om in RSA enorme machten modulo $n$ te berekenen.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Stelsels en Gauss-eliminatie', summary: 'Lineaire vergelijkingen systematisch oplossen; rang en kern.' },
    { title: 'Basis, dimensie en coördinaten', summary: 'Abstracte vectorruimten en basiswissels.' },
    { title: 'Orthogonaliteit en kleinste kwadraten', summary: 'Gram–Schmidt, projecties en regressie.' },
    { title: 'De singuliere-waardenontbinding', summary: 'Elke matrix is draaien, rekken, draaien — met toepassing op beeldcompressie.' },
  ],
};
