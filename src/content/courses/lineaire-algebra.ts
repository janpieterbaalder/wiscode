import type { Course, Lesson } from '../../types';

const stelsels: Lesson = {
  id: 'la-stelsels',
  title: 'Stelsels en de veegmethode',
  summary: 'Meerdere vergelijkingen tegelijk oplossen door rijen te vegen — en zien wanneer het niet kan.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Twee vergelijkingen, twee onbekenden',
      body: `Twee koffie en een koek kosten $7$ euro. Eén koffie en een koek kosten $4$ euro. Met $x$ voor de koffie en $y$ voor de koek:

$$\\begin{aligned} 2x + y &= 7 \\\\ x + y &= 4 \\end{aligned}$$

Trek de tweede regel van de eerste af: de koek valt weg en er blijft $x = 3$ over.`,
    },
    {
      kind: 'input',
      question: 'Een koffie kost $3$ euro. Wat kost de koek, als $x + y = 4$?',
      mode: 'number',
      answer: 1,
      unit: 'euro',
      explain: '$3 + y = 4$, dus $y = 1$. Controle in de eerste vergelijking: $2 \\cdot 3 + 1 = 7$.',
    },
    {
      kind: 'learn',
      title: 'Elke vergelijking is een lijn',
      body: `De punten $(x, y)$ die aan $2x + y = 7$ voldoen, vormen een rechte lijn. Net zo voor $x + y = 4$. Een oplossing van **beide** ligt op beide lijnen: het snijpunt $(3, 1)$.

Klik op *Volgende stap*. De lijnen draaien, maar het snijpunt blijft staan.`,
      widget: { type: 'gauss', props: { rows: [[2, 1, 7], [1, 1, 4]] } },
    },
    {
      kind: 'learn',
      title: 'Drie veilige bewerkingen',
      body: `Met deze drie **rijoperaties** veranderen de oplossingen nooit:

1. twee vergelijkingen van plaats wisselen;
2. een vergelijking met een getal $\\neq 0$ vermenigvuldigen;
3. een veelvoud van één vergelijking bij een andere optellen.

Waarom veilig? Elke stap kun je terugdraaien. Wat vóór de stap een oplossing was, is het erna ook, en andersom.`,
    },
    {
      kind: 'choice',
      question: 'Welke bewerking is **niet** veilig?',
      options: [
        { text: 'Een vergelijking met $0$ vermenigvuldigen', correct: true, why: 'Dan staat er $0 = 0$: de informatie is weg en je kunt niet meer terug.' },
        { text: 'Rij 1 en rij 2 wisselen', why: 'De volgorde van de vergelijkingen maakt niet uit.' },
        { text: 'Rij 2 met $-2$ vermenigvuldigen', why: '$-2 \\neq 0$, dus je kunt terug door te delen door $-2$.' },
        { text: '$3$ keer rij 1 bij rij 2 optellen', why: 'Terugdraaien: trek $3$ keer rij 1 er weer af.' },
      ],
      explain: 'Een stap is veilig als je hem ongedaan kunt maken. Met $0$ vermenigvuldigen kan dat niet.',
    },
    {
      kind: 'learn',
      title: 'Alleen de getallen',
      body: `De letters schuiven nooit; alleen de getallen veranderen. Daarom schrijven we het stelsel als een tabel, de **aangevulde matrix**:

$$\\left(\\begin{array}{cc|c} 2 & 1 & 7 \\\\ 1 & 1 & 4 \\end{array}\\right)$$

Elke rij is een vergelijking. Achter de streep staat de rechterkant.`,
    },
    {
      kind: 'learn',
      title: 'De veegmethode',
      body: `Het plan: werk kolom voor kolom. Maak een $1$ op de diagonaal en **veeg** de rest van die kolom leeg. Aan het eind staat er een $1$ per onbekende en lees je de oplossing zo af.

Hier drie vergelijkingen met drie onbekenden. Loop de stappen door.`,
      widget: { type: 'gauss', props: { rows: [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]] } },
    },
    {
      kind: 'input',
      question: 'Wat is $z$ in de oplossing van het stelsel hierboven?',
      mode: 'number',
      answer: 3,
      explain: 'De laatste stap geeft $x = 1$, $y = 2$, $z = 3$. Controle in de eerste vergelijking: $1 + 2 + 3 = 6$.',
    },
    {
      kind: 'order',
      question: 'Los $x + 2y = 5$, $3x + 4y = 11$ op. Zet de stappen in volgorde.',
      items: [
        '$R_2 \\leftarrow R_2 - 3R_1$: rij 2 wordt $(0,\\ -2 \\mid -4)$',
        '$R_2 \\leftarrow R_2 : (-2)$: rij 2 wordt $(0,\\ 1 \\mid 2)$',
        '$R_1 \\leftarrow R_1 - 2R_2$: rij 1 wordt $(1,\\ 0 \\mid 1)$',
        'Aflezen: $x = 1$ en $y = 2$',
      ],
      explain: 'Eerst $x$ wegvegen uit rij 2, dan daar een $1$ maken, dan $y$ wegvegen uit rij 1. Controle: $1 + 4 = 5$ en $3 + 8 = 11$.',
    },
    {
      kind: 'learn',
      title: 'Als het niet kan',
      body: `Neem $x + y = 2$ en $x + y = 5$. Dat zijn twee **evenwijdige** lijnen: ze snijden nooit.

Vegen laat het zien: $R_2 - R_1$ geeft $0 = 3$. Een onmogelijke rij betekent: **geen oplossing**.`,
      widget: { type: 'gauss', props: { rows: [[1, 1, 2], [1, 1, 5]] } },
    },
    {
      kind: 'learn',
      title: 'Als het op oneindig veel manieren kan',
      body: `Neem $x + y = 2$ en $2x + 2y = 4$. De tweede zegt precies hetzelfde als de eerste: het is **dezelfde lijn**.

Vegen geeft een rij $0 = 0$. Die rij is waar, maar zegt niets. Er blijft één vergelijking over voor twee onbekenden: kies $y$ vrij, dan is $x = 2 - y$.`,
      widget: { type: 'gauss', props: { rows: [[1, 1, 2], [2, 2, 4]] } },
    },
    {
      kind: 'choice',
      question: 'Na vegen staat er een rij $(0 \\ \\ 0 \\mid 0)$. Wat betekent dat?',
      options: [
        { text: 'Die vergelijking voegde niets toe: ze volgde uit de andere', correct: true, why: 'Daarom verdween ze tot $0 = 0$.' },
        { text: 'Het stelsel heeft geen oplossing', why: 'Dat geldt voor $0 = c$ met $c \\neq 0$. Maar $0 = 0$ is gewoon waar.' },
        { text: 'De oplossing is $x = y = 0$', why: 'De rij zegt niets over $x$ en $y$; ze is voor elk punt waar.' },
      ],
      explain: 'Een nulrij is een "overbodige" vergelijking. Of er dan één of oneindig veel oplossingen zijn, hangt af van hoeveel echte vergelijkingen er overblijven.',
    },
    {
      kind: 'learn',
      title: 'Rang',
      body: `Het aantal rijen dat na vegen een $1$ (een **spil**) krijgt, heet de **rang**. Het telt de echt verschillende vergelijkingen.

- Rang $=$ aantal onbekenden, en geen tegenspraak: precies **één** oplossing.
- Rang kleiner, en geen tegenspraak: **oneindig veel** oplossingen.
- Een rij $0 = c$ met $c \\neq 0$: **geen** oplossing.

Bij een vierkante matrix is "rang vol" hetzelfde als $\\det \\neq 0$.`,
    },
    {
      kind: 'choice',
      question: 'Drie vergelijkingen met drie onbekenden geven na vegen twee spillen en een rij $0 = 0$. Hoeveel oplossingen zijn er?',
      options: [
        { text: 'Oneindig veel', correct: true, why: 'Rang $2$ bij $3$ onbekenden: één onbekende mag je vrij kiezen.' },
        { text: 'Precies één', why: 'Daarvoor zou je drie spillen nodig hebben.' },
        { text: 'Geen', why: 'Er is geen tegenspraak: $0 = 0$ is waar.' },
      ],
      explain: 'Meetkundig: drie vlakken in de ruimte die elkaar in een hele lijn snijden.',
    },
    {
      kind: 'input',
      question: 'Welke $y$ maakt $(2, y)$ tot een oplossing van $x + 2y = 0$ (en dus ook van $2x + 4y = 0$)?',
      mode: 'number',
      answer: -1,
      explain: '$2 + 2y = 0$ geeft $y = -1$. Alle veelvouden van $(2, -1)$ werken: samen heten ze de **kern** van de matrix. Is de kern alleen de nulvector, dan is elke oplossing uniek.',
    },
    {
      kind: 'code',
      title: 'Programmeer de veegmethode',
      body: `Schrijf \`los_op(A, b)\` voor een vierkant stelsel met precies één oplossing.

Kies als spil in elke kolom de rij met de **grootste** absolute waarde. Dan wissel je ook als er een $0$ op de diagonaal staat, en blijven afrondfouten klein.`,
      lang: 'python',
      starter: `def los_op(A, b):
    n = len(A)
    M = [rij[:] + [b[i]] for i, rij in enumerate(A)]  # aangevulde matrix
    for k in range(n):
        # 1. zoek de rij p >= k met de grootste |M[p][k]| en wissel hem naar plek k
        # 2. deel rij k door M[k][k]
        # 3. veeg kolom k leeg in alle andere rijen
        pass
    return [M[i][n] for i in range(n)]

print(los_op([[2, 1], [1, -1]], [5, 1]))
`,
      solution: `def los_op(A, b):
    n = len(A)
    M = [rij[:] + [b[i]] for i, rij in enumerate(A)]
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(M[i][k]))
        M[k], M[p] = M[p], M[k]
        f = M[k][k]
        M[k] = [v / f for v in M[k]]
        for i in range(n):
            if i != k:
                g = M[i][k]
                M[i] = [vi - g * vk for vi, vk in zip(M[i], M[k])]
    return [M[i][n] for i in range(n)]

print(los_op([[2, 1], [1, -1]], [5, 1]))
`,
      tests: [
        { name: 'twee onbekenden: (2, 1)', code: 'x = los_op([[2, 1], [1, -1]], [5, 1])\nassert all(abs(u - v) < 1e-9 for u, v in zip(x, [2, 1]))' },
        { name: 'drie onbekenden: (1, 2, 3)', code: 'x = los_op([[1, 1, 1], [2, -1, 1], [1, 2, -1]], [6, 3, 2])\nassert all(abs(u - v) < 1e-9 for u, v in zip(x, [1, 2, 3]))' },
        { name: 'een 0 op de diagonaal vraagt om wisselen', code: 'x = los_op([[0, 1], [1, 0]], [3, 4])\nassert all(abs(u - v) < 1e-9 for u, v in zip(x, [4, 3]))' },
      ],
      hint: '`max(range(k, n), key=lambda i: abs(M[i][k]))` geeft de beste spilrij.',
      explain: 'Dit is in essentie wat elke rekenbibliotheek doet. De methode is oud: een Chinees rekenboek, de *Negen hoofdstukken*, beschreef haar al rond het begin van onze jaartelling met rekenstokjes op een bord. Gauss gebruikte haar rond 1810 om de baan van de planetoïde Pallas te berekenen.',
    },
  ],
};

const basis: Lesson = {
  id: 'la-basis',
  title: 'Basis, dimensie en coördinaten',
  summary: 'Elk rooster is goed, zolang het het hele vlak bedekt zonder dubbelingen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Coördinaten zijn recepten',
      body: `Het punt $(3, 2)$ betekent eigenlijk: neem $3$ keer de pijl $(1, 0)$ en $2$ keer de pijl $(0, 1)$.

Maar niets dwingt je tot die twee pijlen. Je kunt elk paar pijlen als "meetlatten" kiezen.`,
    },
    {
      kind: 'learn',
      title: 'Een scheef rooster',
      body: `Kies als meetlatten $\\mathbf b_1 = (2, 1)$ (rood) en $\\mathbf b_2 = (0, 1)$ (blauw). Het blauwe rooster in de figuur is hun rooster: elke kruising is een combinatie met hele getallen.

Het punt $(4, 5)$ is $2\\mathbf b_1 + 3\\mathbf b_2$, want $2(2, 1) + 3(0, 1) = (4, 5)$. In dit rooster heeft het dus de **coördinaten** $(2, 3)$.`,
      widget: { type: 'matrix', props: { m0: [2, 0, 1, 1], showDet: false } },
    },
    {
      kind: 'input',
      question: 'Neem $\\mathbf b_1 = (1, 0)$ en $\\mathbf b_2 = (1, 1)$. Het punt $(5, 2)$ is $c_1\\mathbf b_1 + c_2\\mathbf b_2$. Wat is $c_1$?',
      mode: 'number',
      answer: 3,
      hint: 'Alleen $\\mathbf b_2$ heeft een $y$-component. Dus $c_2 = 2$.',
      explain: '$c_2 = 2$ levert $(2, 2)$; er ontbreekt nog $(3, 0) = 3\\mathbf b_1$. Controle: $3(1, 0) + 2(1, 1) = (5, 2)$.',
    },
    {
      kind: 'learn',
      title: 'Opspannen',
      body: `Alle combinaties $c_1\\mathbf b_1 + c_2\\mathbf b_2$ samen heten het **opspansel**.

- Twee pijlen die niet op één lijn liggen, spannen het hele vlak op.
- Twee pijlen op één lijn spannen alleen die lijn op: je komt nooit naast de lijn.`,
    },
    {
      kind: 'choice',
      question: 'Welke paren spannen het hele vlak op? Kies alle juiste.',
      multi: true,
      options: [
        { text: '$(1, 0)$ en $(0, 1)$', correct: true, why: 'Het gewone assenstelsel.' },
        { text: '$(1, 1)$ en $(1, -1)$', correct: true, why: 'Twee verschillende richtingen (zelfs loodrecht).' },
        { text: '$(1, 2)$ en $(2, 4)$', why: '$(2, 4) = 2 \\cdot (1, 2)$: dezelfde richting, dus alleen een lijn.' },
        { text: '$(3, 0)$ en $(-1, 0)$', why: 'Beide liggen op de $x$-as. Je komt nooit boven of onder die as.' },
      ],
      explain: 'In het vlak volstaan twee pijlen, zolang ze niet dezelfde (of tegengestelde) richting hebben.',
    },
    {
      kind: 'learn',
      title: 'Onafhankelijk',
      body: `Pijlen heten **lineair onafhankelijk** als geen van hen een combinatie van de andere is. Er zit dan niets dubbels in.

Voor twee pijlen in het vlak is er een snelle test: zet ze als kolommen in een matrix. Ze zijn onafhankelijk precies als de **determinant niet nul** is. (Determinant nul betekent: het vlak klapt in tot een lijn.)`,
    },
    {
      kind: 'input',
      question: 'Voor welke $k$ zijn $(1, 2)$ en $(3, k)$ afhankelijk (liggen ze op één lijn)?',
      mode: 'number',
      answer: 6,
      explain: '$\\det\\begin{pmatrix} 1 & 3 \\\\ 2 & k \\end{pmatrix} = k - 6 = 0$ geeft $k = 6$. Dan is $(3, 6) = 3 \\cdot (1, 2)$.',
    },
    {
      kind: 'learn',
      title: 'Basis',
      body: `Een **basis** is een stel pijlen dat

1. de hele ruimte opspant (je kunt overal komen), en
2. onafhankelijk is (niets dubbels).

Dan heeft elk punt **precies één** stel coördinaten: minstens één dankzij 1, hooguit één dankzij 2.`,
    },
    {
      kind: 'learn',
      title: 'Dimensie',
      body: `Een lijn heeft bases van $1$ pijl, het vlak van $2$, de ruimte van $3$. Elke basis van dezelfde ruimte heeft **evenveel** pijlen. Dat aantal heet de **dimensie**.

Het is dus geen toeval dat je in het vlak twee getallen nodig hebt: minder lukt niet, meer is dubbelop.`,
    },
    {
      kind: 'choice',
      question: 'Je hebt drie pijlen in het vlak. Wat weet je zeker?',
      options: [
        { text: 'Ze zijn afhankelijk: een van hen is een combinatie van de andere', correct: true, why: 'Het vlak heeft dimensie $2$; drie onafhankelijke pijlen passen er niet in.' },
        { text: 'Ze vormen een basis', why: 'Een basis van het vlak heeft precies twee pijlen.' },
        { text: 'Ze spannen het vlak op', why: 'Niet als ze alle drie op één lijn liggen.' },
      ],
      explain: 'Meer pijlen dan de dimensie betekent altijd afhankelijk. Minder pijlen betekent dat je niet alles kunt bereiken.',
    },
    {
      kind: 'learn',
      title: 'Niet alleen pijlen',
      body: `Alles wat je kunt optellen en met getallen vermenigvuldigen, gedraagt zich zo. Neem polynomen van graad hooguit $2$:

$$a + bx + cx^2.$$

Een basis is $1, x, x^2$, dus de dimensie is $3$, en het polynoom hoort bij de coördinaten $(a, b, c)$. Differentiëren wordt dan een matrix: $a + bx + cx^2$ gaat naar $b + 2cx$, oftewel $(a, b, c) \\mapsto (b, 2c, 0)$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de dimensie van de polynomen van graad hooguit $4$?',
      mode: 'number',
      answer: 5,
      explain: 'Een basis is $1, x, x^2, x^3, x^4$: vijf elementen.',
    },
    {
      kind: 'learn',
      title: 'Van basis wisselen',
      body: `Zet de basispijlen als kolommen in een matrix $P$. Dan geldt:

$$\\begin{gathered} \\text{punt} = P \\cdot \\text{coördinaten} \\\\ \\text{coördinaten} = P^{-1} \\cdot \\text{punt} \\end{gathered}$$

Met $\\mathbf b_1 = (2, 1)$ en $\\mathbf b_2 = (0, 1)$ is $P = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix}$, en inderdaad $P\\binom23 = \\binom45$.`,
    },
    {
      kind: 'input',
      question: 'In de basis van eigenvectoren $(1, 1)$ en $(1, -1)$ wordt $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ een diagonaalmatrix. Welk getal staat linksboven?',
      mode: 'number',
      answer: 3,
      hint: 'Wat doet $A$ met $(1, 1)$?',
      explain: '$A\\binom11 = \\binom33 = 3\\binom11$, dus langs de eerste basispijl rekt $A$ met $3$. Linksboven staat de eigenwaarde $3$, rechtsonder $1$. Daarom zoek je eigenvectoren: in de goede basis wordt een matrix zo simpel als rekken langs de assen.',
    },
  ],
};

const orthogonaal: Lesson = {
  id: 'la-orthogonaal',
  title: 'Loodrecht en kleinste kwadraten',
  summary: 'Projecties, orthonormale bases, Gram–Schmidt en de best passende lijn door meetpunten.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Loodrecht is inproduct nul',
      body: `Twee pijlen staan loodrecht precies als hun inproduct nul is:

$$\\mathbf a \\cdot \\mathbf b = a_1 b_1 + a_2 b_2 = 0.$$

Sleep de pijlen in de figuur tot $\\theta = 90^\\circ$ en kijk naar $\\mathbf a \\cdot \\mathbf b$.`,
      widget: { type: 'vectors', props: { a0: [3, 1], b0: [-1, 2.5], mode0: 'dot' } },
    },
    {
      kind: 'choice',
      question: 'Staan $(2, 3)$ en $(3, -2)$ loodrecht op elkaar?',
      options: [
        { text: 'Ja', correct: true, why: '$2 \\cdot 3 + 3 \\cdot (-2) = 6 - 6 = 0$.' },
        { text: 'Nee', why: 'Reken het inproduct uit: $6 - 6 = 0$.' },
      ],
      explain: 'Wissel de twee getallen om en zet een min voor één ervan: dan krijg je altijd een loodrechte pijl.',
    },
    {
      kind: 'input',
      question: 'Voor welke $k$ staat $(1, k)$ loodrecht op $(4, 2)$?',
      mode: 'number',
      answer: -2,
      explain: '$4 + 2k = 0$ geeft $k = -2$.',
    },
    {
      kind: 'learn',
      title: 'Een orthonormale basis',
      body: `Een basis heet **orthonormaal** als de pijlen lengte $1$ hebben en onderling loodrecht staan. Voorbeeld:

$$\\mathbf q_1 = (0{,}6;\\ 0{,}8), \\qquad \\mathbf q_2 = (-0{,}8;\\ 0{,}6).$$

Het voordeel: coördinaten vinden kost geen stelsel meer. De coördinaat langs $\\mathbf q_i$ is gewoon $\\mathbf v \\cdot \\mathbf q_i$.`,
    },
    {
      kind: 'input',
      question: 'Met $\\mathbf q_1 = (0{,}6;\\ 0{,}8)$: wat is de coördinaat van $\\mathbf v = (5, 0)$ langs $\\mathbf q_1$?',
      mode: 'number',
      answer: 3,
      explain: '$\\mathbf v \\cdot \\mathbf q_1 = 5 \\cdot 0{,}6 + 0 \\cdot 0{,}8 = 3$. Langs $\\mathbf q_2$: $5 \\cdot (-0{,}8) = -4$. Controle: $3\\mathbf q_1 - 4\\mathbf q_2 = (1{,}8 + 3{,}2;\\ 2{,}4 - 2{,}4) = (5, 0)$.',
    },
    {
      kind: 'learn',
      title: 'Projectie: het dichtstbijzijnde punt',
      body: `Welk punt op de lijn door $\\mathbf a$ ligt het dichtst bij $\\mathbf b$? Laat een loodlijn vallen:

$$\\text{proj}_{\\mathbf a}\\mathbf b = \\frac{\\mathbf a \\cdot \\mathbf b}{\\mathbf a \\cdot \\mathbf a}\\,\\mathbf a.$$

Het verschil $\\mathbf b - \\text{proj}$ staat loodrecht op $\\mathbf a$. Dat is geen toeval: de kortste weg naar een lijn is altijd loodrecht.`,
    },
    {
      kind: 'input',
      question: 'Projecteer $\\mathbf b = (2, 4)$ op de lijn door $\\mathbf a = (1, 1)$. Wat is de eerste coördinaat van de projectie?',
      mode: 'number',
      answer: 3,
      explain: '$\\mathbf a \\cdot \\mathbf b = 6$ en $\\mathbf a \\cdot \\mathbf a = 2$, dus de projectie is $3(1, 1) = (3, 3)$. Het verschil $(-1, 1)$ staat inderdaad loodrecht op $(1, 1)$.',
    },
    {
      kind: 'learn',
      title: 'Gram–Schmidt',
      body: `Van elke basis maak je een orthonormale:

1. Neem $\\mathbf a_1$ en maak hem lengte $1$: dat is $\\mathbf q_1$.
2. Haal van $\\mathbf a_2$ zijn projectie op $\\mathbf q_1$ af. Wat overblijft staat loodrecht op $\\mathbf q_1$. Maak het lengte $1$: dat is $\\mathbf q_2$.

Voorbeeld: $\\mathbf a_1 = (3, 4)$ geeft $\\mathbf q_1 = (0{,}6;\\ 0{,}8)$. Dan $\\mathbf a_2 = (1, 0)$ min $0{,}6\\,\\mathbf q_1$ is $(0{,}64;\\ -0{,}48)$, met lengte $0{,}8$.`,
    },
    {
      kind: 'input',
      question: 'Deel $(0{,}64;\\ -0{,}48)$ door zijn lengte $0{,}8$. Wat is de tweede coördinaat van $\\mathbf q_2$?',
      mode: 'number',
      answer: -0.6,
      explain: '$\\mathbf q_2 = (0{,}8;\\ -0{,}6)$. Controle: $\\mathbf q_1 \\cdot \\mathbf q_2 = 0{,}48 - 0{,}48 = 0$ en de lengte is $\\sqrt{0{,}64 + 0{,}36} = 1$.',
    },
    {
      kind: 'learn',
      title: 'Te veel vergelijkingen',
      body: `Je meet drie punten: $(1, 2)$, $(2, 3)$ en $(3, 7)$. Geen rechte lijn $y = c + mx$ gaat door alle drie. Het stelsel

$$\\begin{aligned} c + m &= 2 \\\\ c + 2m &= 3 \\\\ c + 3m &= 7 \\end{aligned}$$

heeft geen oplossing. Wat nu? Zoek de lijn waarvoor de **som van de gekwadrateerde fouten** zo klein mogelijk is. Sleep de punten en kijk hoe die lijn meebeweegt.`,
      widget: { type: 'regression', props: { pts0: [[1, 2], [2, 3], [3, 7]] } },
    },
    {
      kind: 'learn',
      title: 'Kleinste kwadraten is projecteren',
      body: `Schrijf het stelsel als $A\\mathbf x = \\mathbf b$. Alle mogelijke $A\\mathbf x$ vormen een vlak; $\\mathbf b$ ligt ernaast. De beste benadering is de **projectie** van $\\mathbf b$ op dat vlak. De fout staat dan loodrecht op elke kolom van $A$:

$$\\begin{aligned} & A^{\\mathsf T}(\\mathbf b - A\\mathbf x) = \\mathbf 0 \\\\ \\Longleftrightarrow\\quad & A^{\\mathsf T}A\\,\\mathbf x = A^{\\mathsf T}\\mathbf b. \\end{aligned}$$

Dit zijn de **normaalvergelijkingen**.`,
    },
    {
      kind: 'input',
      question: 'Voor de punten $(1, 2)$, $(2, 3)$, $(3, 7)$ zijn de normaalvergelijkingen $3c + 6m = 12$ en $6c + 14m = 29$. Wat is de helling $m$ van de best passende lijn?',
      mode: 'number',
      answer: 2.5,
      hint: 'Haal $c$ weg: trek $2$ keer de eerste vergelijking van de tweede af.',
      explain: '$2m = 5$, dus $m = 2{,}5$ en dan $c = -1$: de lijn $y = -1 + 2{,}5x$. De fouten zijn $0{,}5$, $-1$ en $0{,}5$; ze tellen op tot nul.',
    },
    {
      kind: 'learn',
      title: 'Een planeet terugvinden',
      body: `Op 1 januari 1801 ontdekte Giuseppe Piazzi de dwergplaneet Ceres. Na een paar weken verdween ze achter de zon. Uit de weinige metingen berekende de 24-jarige Gauss een baan, en eind 1801 werd Ceres precies daar teruggevonden. Zijn geheime wapen: kleinste kwadraten. Legendre publiceerde de methode als eerste, in 1805.`,
    },
    {
      kind: 'code',
      title: 'De best passende lijn',
      body: `Schrijf \`fit(xs, ys)\` die $(c, m)$ teruggeeft voor de lijn $y = c + mx$ met de kleinste kwadratensom. Meet je $x$ vanaf het gemiddelde $\\bar x$, dan staan de kolommen van $A$ loodrecht en splitsen de normaalvergelijkingen vanzelf. Dat geeft

$$\\begin{gathered} m = \\frac{\\sum (x - \\bar x)(y - \\bar y)}{\\sum (x - \\bar x)^2}, \\\\ c = \\bar y - m\\bar x. \\end{gathered}$$`,
      lang: 'python',
      starter: `def fit(xs, ys):
    n = len(xs)
    gx = sum(xs) / n
    gy = sum(ys) / n
    m = 0.0
    # bereken m met de formule
    c = gy - m * gx
    return c, m

print(fit([1, 2, 3], [2, 3, 7]))
`,
      solution: `def fit(xs, ys):
    n = len(xs)
    gx = sum(xs) / n
    gy = sum(ys) / n
    teller = sum((x - gx) * (y - gy) for x, y in zip(xs, ys))
    noemer = sum((x - gx) ** 2 for x in xs)
    m = teller / noemer
    c = gy - m * gx
    return c, m

print(fit([1, 2, 3], [2, 3, 7]))
`,
      tests: [
        { name: 'drie punten: y = −1 + 2,5x', code: 'c, m = fit([1, 2, 3], [2, 3, 7])\nassert abs(c + 1) < 1e-9 and abs(m - 2.5) < 1e-9' },
        { name: 'punten op een lijn: precies die lijn', code: 'c, m = fit([0, 1, 2, 3], [1, 3, 5, 7])\nassert abs(c - 1) < 1e-9 and abs(m - 2) < 1e-9' },
        { name: 'de fouten staan loodrecht op de x-kolom', code: 'xs, ys = [1, 2, 4, 7], [2, 3, 3, 8]\nc, m = fit(xs, ys)\nassert abs(sum(x * (y - c - m * x) for x, y in zip(xs, ys))) < 1e-9' },
      ],
      hint: 'Gebruik `zip(xs, ys)` om de paren langs te lopen.',
      explain: 'Dezelfde formule zit achter elke trendlijn in een spreadsheet. In de cursus Machine learning zie je dezelfde lijn terug, gevonden met gradiëntafdaling.',
    },
  ],
};

const svd: Lesson = {
  id: 'la-svd',
  title: 'De singuliere-waardenontbinding',
  summary: 'Elke matrix is draaien, rekken, draaien — met beeldcompressie als toepassing.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Wat een matrix met een cirkel doet',
      body: `Teken de cirkel met straal $1$ en pas een matrix toe. Er komt altijd een **ellips** uit (of, als de matrix het vlak platdrukt, een lijnstuk).

Kies een paar voorbeelden met de knoppen onder de figuur.`,
      widget: { type: 'svd', props: { m0: [1, 1, 0, 1] } },
    },
    {
      kind: 'learn',
      title: 'Draaien, rekken, draaien',
      body: `Schuif de fase terug naar $0$ en dan langzaam vooruit. Je ziet drie eenvoudige stappen:

1. $V^{\\mathsf T}$: **draaien**, zodat twee speciale loodrechte richtingen op de assen komen;
2. $\\Sigma$: **rekken** langs de assen, met factoren $\\sigma_1 \\geq \\sigma_2 \\geq 0$;
3. $U$: nog een keer **draaien** (of spiegelen).

Samen: $M = U\\Sigma V^{\\mathsf T}$. Dit kan voor **elke** matrix, ook voor niet-vierkante.`,
      widget: { type: 'svd', props: { m0: [2, 1, 1, 1] } },
    },
    {
      kind: 'choice',
      question: 'Wat zijn $\\sigma_1$ en $\\sigma_2$ meetkundig?',
      options: [
        { text: 'De halve lange en halve korte as van de ellips', correct: true, why: 'Het rekken in stap 2 maakt van de cirkel een ellips met die halve assen; draaien verandert hun lengte niet.' },
        { text: 'De eigenwaarden van $M$', why: 'Alleen bij symmetrische matrices met positieve eigenwaarden is dat hetzelfde. Een draaiing heeft $\\sigma_1 = \\sigma_2 = 1$ maar complexe eigenwaarden.' },
        { text: 'De lengtes van de kolommen van $M$', why: 'Die kolommen zijn de beelden van $(1, 0)$ en $(0, 1)$, en dat zijn meestal niet de assen van de ellips.' },
      ],
      explain: 'Singuliere waarden meten hoeveel de matrix maximaal en minimaal rekt.',
    },
    {
      kind: 'learn',
      title: 'Twee makkelijke gevallen',
      body: `- $\\begin{pmatrix} 3 & 0 \\\\ 0 & 1 \\end{pmatrix}$ rekt al langs de assen: $\\sigma_1 = 3$, $\\sigma_2 = 1$, en er hoeft niets gedraaid.
- Een draaiing rekt niets: $\\sigma_1 = \\sigma_2 = 1$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de grootste singuliere waarde van $\\begin{pmatrix} 0 & 2 \\\\ -3 & 0 \\end{pmatrix}$?',
      mode: 'number',
      answer: 3,
      hint: 'De kolommen $(0, -3)$ en $(2, 0)$ staan al loodrecht.',
      explain: 'De matrix stuurt $(1, 0)$ naar een pijl van lengte $3$ en $(0, 1)$ naar een pijl van lengte $2$, en die beelden staan loodrecht. Dus $\\sigma_1 = 3$ en $\\sigma_2 = 2$.',
    },
    {
      kind: 'learn',
      title: 'Uitrekenen',
      body: `De kwadraten $\\sigma^2$ zijn de eigenwaarden van $M^{\\mathsf T}M$. Voor de afschuiving $M = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$:

$$\\begin{gathered} M^{\\mathsf T}M = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}, \\\\ \\lambda^2 - 3\\lambda + 1 = 0. \\end{gathered}$$

Dus $\\lambda = \\tfrac{3 \\pm \\sqrt5}{2}$, en $\\sigma_1 = \\sqrt{\\lambda_1}$.`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\sigma_1 = \\sqrt{(3 + \\sqrt5)/2}$ voor de afschuiving. (Een uitdrukking of een decimaal getal mag.)',
      mode: 'number',
      answer: '(1+sqrt(5))/2',
      tolerance: 1e-3,
      explain: '$\\sigma_1 \\approx 1{,}618$: de gulden snede $\\varphi$, want $\\varphi^2 = \\varphi + 1 = \\tfrac{3 + \\sqrt5}{2}$. En $\\sigma_2 = 1/\\varphi \\approx 0{,}618$.',
    },
    {
      kind: 'choice',
      question: 'Voor de afschuiving is $\\sigma_1 \\cdot \\sigma_2 = \\varphi \\cdot \\tfrac1\\varphi = 1$. Met welk getal komt dat overeen?',
      options: [
        { text: 'De absolute waarde van de determinant', correct: true, why: 'Draaien verandert oppervlakte niet; rekken met $\\sigma_1$ en $\\sigma_2$ vermenigvuldigt haar met $\\sigma_1\\sigma_2$.' },
        { text: 'Het spoor', why: 'Het spoor van de afschuiving is $2$.' },
        { text: 'De rang', why: 'De rang telt het aantal $\\sigma$ dat niet nul is: hier $2$.' },
      ],
      explain: 'Altijd geldt $|\\det M| = \\sigma_1\\sigma_2$. Een afschuiving houdt de oppervlakte gelijk, ook al rekt ze in de ene richting met $1{,}618$.',
    },
    {
      kind: 'learn',
      title: 'Lagen van rang 1',
      body: `Je kunt $M = U\\Sigma V^{\\mathsf T}$ ook uitschrijven als een som van lagen:

$$M = \\sigma_1\\,\\mathbf u_1\\mathbf v_1^{\\mathsf T} + \\sigma_2\\,\\mathbf u_2\\mathbf v_2^{\\mathsf T} + \\cdots$$

Elke laag $\\mathbf u\\mathbf v^{\\mathsf T}$ is een matrix waarin elke rij een veelvoud is van dezelfde rij $\\mathbf v^{\\mathsf T}$. Bijvoorbeeld $\\binom12(3\\ \\ 1) = \\begin{pmatrix} 3 & 1 \\\\ 6 & 2 \\end{pmatrix}$.`,
    },
    {
      kind: 'input',
      question: 'Wat staat er in de tweede rij, eerste kolom van $\\binom{2}{5}\\,(4\\ \\ 1)$?',
      mode: 'number',
      answer: 20,
      explain: 'Element $(i, j)$ is $u_i v_j$: $5 \\cdot 4 = 20$. De hele matrix is $\\begin{pmatrix} 8 & 2 \\\\ 20 & 5 \\end{pmatrix}$.',
    },
    {
      kind: 'learn',
      title: 'Beeldcompressie',
      body: `Een zwart-witfoto is een matrix met grijswaarden. Bij echte foto's zijn de eerste paar $\\sigma$'s groot en de rest klein. Houd je alleen de $k$ grootste lagen, dan zie je bijna hetzelfde beeld.

Een foto van $1000 \\times 1000$ pixels heeft een miljoen getallen. Met $k = 50$ lagen bewaar je per laag $\\mathbf u$ ($1000$ getallen), $\\mathbf v$ ($1000$) en $\\sigma$ ($1$): samen $50 \\cdot 2001 = 100\\,050$ getallen, ongeveer $10\\%$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel getallen bewaar je voor $k = 20$ lagen van een foto van $500 \\times 800$ pixels?',
      mode: 'number',
      answer: 26020,
      explain: '$20 \\cdot (500 + 800 + 1) = 26\\,020$ getallen, tegen $400\\,000$ voor de hele foto: ongeveer $6{,}5\\%$.',
    },
    {
      kind: 'code',
      title: 'De grootste σ vinden',
      body: `Herhaal $\\mathbf v \\leftarrow M^{\\mathsf T}M\\,\\mathbf v$ en maak $\\mathbf v$ steeds weer lengte $1$. Dan draait $\\mathbf v$ naar de richting die het meest gerekt wordt. Daarna is $\\sigma_1 = |M\\mathbf v|$. Dit heet **machtsiteratie**.`,
      lang: 'python',
      starter: `import math

def sigma1(M, stappen=100):
    n = len(M[0])
    v = [1.0] * n
    for _ in range(stappen):
        # w = M v, dan v = Mᵀ w, en maak v weer lengte 1
        pass
    Mv = [sum(M[i][j] * v[j] for j in range(n)) for i in range(len(M))]
    return math.sqrt(sum(x * x for x in Mv))

print(sigma1([[1, 1], [0, 1]]))
`,
      solution: `import math

def sigma1(M, stappen=100):
    n = len(M[0])
    v = [1.0] * n
    for _ in range(stappen):
        w = [sum(M[i][j] * v[j] for j in range(n)) for i in range(len(M))]
        v = [sum(M[i][j] * w[i] for i in range(len(M))) for j in range(n)]
        lengte = math.sqrt(sum(x * x for x in v))
        v = [x / lengte for x in v]
    Mv = [sum(M[i][j] * v[j] for j in range(n)) for i in range(len(M))]
    return math.sqrt(sum(x * x for x in Mv))

print(sigma1([[1, 1], [0, 1]]))
`,
      tests: [
        { name: 'afschuiving: σ₁ = φ', code: 'import math\nassert abs(sigma1([[1, 1], [0, 1]]) - (1 + math.sqrt(5)) / 2) < 1e-9' },
        { name: 'diagonaal: σ₁ = 3', code: 'assert abs(sigma1([[3, 0], [0, 1]]) - 3) < 1e-9' },
        { name: 'niet-vierkant (3 × 2)', code: 'import math\nassert abs(sigma1([[1, 2], [3, 4], [5, 6]]) - math.sqrt((91 + math.sqrt(8185)) / 2)) < 1e-9' },
      ],
      hint: '`w[i] = Σⱼ M[i][j]·v[j]` en daarna `v[j] = Σᵢ M[i][j]·w[i]`.',
      explain: 'Machtsiteratie is eenvoudig en verrassend krachtig: dezelfde truc vindt de grootste eigenvector in PageRank. De SVD zelf zit in compressie, aanbevelingssystemen, ruisonderdrukking en in PCA uit de cursus Machine learning.',
    },
  ],
};

// De vijf meetkundige basislessen: één idee per stap, eerst een voorbeeld, dan de regel.

const vectoren: Lesson = {
  id: 'la-vectoren',
  title: 'Vectoren',
  summary: 'Pijlen met lengte en richting: optellen, schalen en combineren.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een verplaatsing',
      body: `Een **vector** in het vlak is een verplaatsing: zoveel naar rechts, zoveel omhoog. "Drie naar rechts en één omhoog" schrijf je als

$$\\mathbf a = \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}.$$

Je tekent hem als een pijl. Waar de pijl begint, maakt niet uit: alleen de lengte en de richting tellen.`,
    },
    {
      kind: 'choice',
      question: 'Welke vector is "twee naar links en vier omhoog"?',
      options: [
        { text: '$\\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$', correct: true, why: 'Eerst de beweging naar rechts (negatief is naar links), dan de beweging omhoog.' },
        { text: '$\\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$', why: 'De volgorde is omgedraaid: bovenaan staat de horizontale beweging.' },
        { text: '$\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$', why: 'Dit is twee naar **rechts**.' },
      ],
      explain: 'Bovenaan de horizontale coördinaat, onderaan de verticale.',
    },
    {
      kind: 'learn',
      title: 'Optellen',
      body: `Twee verplaatsingen na elkaar zijn samen weer een verplaatsing. Eerst $\\mathbf a$ lopen, dan $\\mathbf b$: "kop aan staart". In getallen tel je per coördinaat op:

$$\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}.$$

Sleep de punten van de pijlen hieronder.`,
      widget: { type: 'vectors', props: { mode0: 'sum' } },
    },
    {
      kind: 'input',
      question: 'Wat is de eerste coördinaat van $\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} -5 \\\\ 2 \\end{pmatrix}$?',
      mode: 'number',
      answer: -2,
      explain: '$3 + (-5) = -2$. De tweede coördinaat is $1 + 2 = 3$.',
    },
    {
      kind: 'learn',
      title: 'Schalen',
      body: `Vermenigvuldig je een vector met een getal $k$, dan wordt hij $k$ keer zo lang:

$$2\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 2 \\end{pmatrix}.$$

Is $k$ negatief, dan draait de pijl bovendien om. Zo'n getal heet een **scalair**: het schaalt.`,
      widget: { type: 'vectors', props: { mode0: 'scale' } },
    },
    {
      kind: 'input',
      question: 'Wat is de eerste coördinaat van $-2\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$?',
      mode: 'number',
      answer: -6,
      explain: '$-2 \\cdot 3 = -6$. De hele vector is $\\binom{-6}{-2}$: twee keer zo lang, en omgedraaid.',
    },
    {
      kind: 'learn',
      title: 'De lengte',
      body: `De lengte van een vector vind je met Pythagoras. De pijl is de schuine zijde van een rechthoekige driehoek:

$$\\left\\| \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} \\right\\| = \\sqrt{3^2 + 4^2} = 5.$$`,
    },
    {
      kind: 'input',
      question: 'Hoe lang is de vector $\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$?',
      mode: 'number',
      answer: 10,
      explain: '$\\sqrt{36 + 64} = \\sqrt{100} = 10$. Logisch: het is twee keer $\\binom34$.',
    },
    {
      kind: 'learn',
      title: 'Lineaire combinaties',
      body: `Met optellen en schalen samen maak je **lineaire combinaties**: $s\\,\\mathbf a + t\\,\\mathbf b$, met getallen $s$ en $t$. Een centrale vraag van het hele vak:

> Welke vectoren kun je maken als combinatie van $\\mathbf a$ en $\\mathbf b$?

Wijzen $\\mathbf a$ en $\\mathbf b$ in verschillende richtingen, dan bereik je **elk** punt in het vlak: ze **overspannen** het vlak. Liggen ze op één lijn, dan blijf je op die lijn steken.`,
    },
    {
      kind: 'choice',
      question: 'Welk paar vectoren overspant het vlak **niet**?',
      options: [
        { text: '$\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$ en $\\begin{pmatrix} -1 \\\\ -2 \\end{pmatrix}$', correct: true, why: 'De tweede is $-\\tfrac12$ keer de eerste: ze liggen op één lijn.' },
        { text: '$\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ en $\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$', why: 'Hiermee maak je elk punt: $\\binom xy = x\\binom10 + y\\binom01$.' },
        { text: '$\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ en $\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$', why: 'Twee loodrechte richtingen: die overspannen alles.' },
      ],
      explain: 'Vectoren die op één lijn liggen, heten **lineair afhankelijk**: de een is een veelvoud van de ander.',
    },
    {
      kind: 'input',
      title: 'Een combinatie zoeken',
      body: 'Schrijf $\\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix} = s \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$. Per coördinaat geeft dat $s + t = 5$ en $s - t = 1$.',
      question: 'Wat is $s$?',
      mode: 'number',
      answer: 3,
      hint: 'Tel de twee vergelijkingen bij elkaar op.',
      explain: 'Optellen geeft $2s = 6$, dus $s = 3$ en $t = 2$. Een combinatie zoeken is een stelsel vergelijkingen oplossen: de kern van het vak.',
    },
  ],
};

const inproduct: Lesson = {
  id: 'la-inproduct',
  title: 'Het inproduct',
  summary: 'Eén getal dat lengte, hoek en loodrechtheid vangt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Vermenigvuldigen en optellen',
      body: `Het **inproduct** van twee vectoren is één getal. Vermenigvuldig de coördinaten paarsgewijs en tel op:

$$\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} \\cdot \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = 3 \\cdot 1 + 1 \\cdot 2 = 5.$$

In het algemeen: $\\mathbf a \\cdot \\mathbf b = a_1 b_1 + a_2 b_2$.`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix} \\cdot \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix}$.',
      mode: 'number',
      answer: 5,
      explain: '$2 \\cdot 4 + (-3) \\cdot 1 = 8 - 3 = 5$.',
    },
    {
      kind: 'learn',
      title: 'Wat het meet',
      body: `Meetkundig blijkt hetzelfde getal ook gelijk aan

$$\\mathbf a \\cdot \\mathbf b = \\|\\mathbf a\\|\\,\\|\\mathbf b\\| \\cos\\theta,$$

met $\\theta$ de hoek tussen de pijlen. Het inproduct meet dus hoeveel de twee pijlen dezelfde kant op wijzen. Sleep hieronder en zie beide uitkomsten samen bewegen.`,
      widget: { type: 'vectors', props: { mode0: 'dot', a0: [3, 1], b0: [1, 2.5] } },
    },
    {
      kind: 'choice',
      question: 'Wanneer is $\\mathbf a \\cdot \\mathbf b = 0$, voor vectoren die niet nul zijn?',
      options: [
        { text: 'Als ze loodrecht op elkaar staan', correct: true, why: '$\\cos 90^\\circ = 0$.' },
        { text: 'Als ze in tegengestelde richting wijzen', why: 'Dan is $\\cos 180^\\circ = -1$: het inproduct is juist zo negatief mogelijk.' },
        { text: 'Als ze even lang zijn', why: 'De lengte zegt niets over de hoek.' },
      ],
      explain: 'Loodrecht heet ook **orthogonaal**. Dit eenvoudige criterium kom je overal tegen.',
    },
    {
      kind: 'input',
      question: 'Voor welke $k$ staat $\\begin{pmatrix} 2 \\\\ k \\end{pmatrix}$ loodrecht op $\\begin{pmatrix} 3 \\\\ -6 \\end{pmatrix}$?',
      mode: 'number',
      answer: 1,
      explain: 'Het inproduct moet $0$ zijn: $2 \\cdot 3 + k \\cdot (-6) = 6 - 6k = 0$, dus $k = 1$.',
    },
    {
      kind: 'choice',
      question: 'Het inproduct van twee vectoren is **negatief**. Wat weet je over de hoek ertussen?',
      options: [
        { text: 'Hij is groter dan $90^\\circ$', correct: true, why: 'Lengtes zijn positief, dus het teken komt van $\\cos\\theta$. Die is negatief tussen $90^\\circ$ en $180^\\circ$.' },
        { text: 'Hij is kleiner dan $90^\\circ$', why: 'Dan is $\\cos\\theta$ positief, en het inproduct ook.' },
        { text: 'Hij is precies $180^\\circ$', why: 'Dat kan, maar elke hoek boven $90^\\circ$ geeft een negatief inproduct.' },
      ],
      explain: 'Positief: ongeveer dezelfde kant op. Nul: loodrecht. Negatief: ongeveer tegengesteld.',
    },
    {
      kind: 'learn',
      title: 'Hoeken uitrekenen',
      body: `Andersom kun je met het inproduct een hoek vinden:

$$\\cos\\theta = \\frac{\\mathbf a \\cdot \\mathbf b}{\\|\\mathbf a\\|\\,\\|\\mathbf b\\|}.$$

Voorbeeld: $\\binom10$ en $\\binom01$ hebben inproduct $0$, dus $\\cos\\theta = 0$ en $\\theta = 90^\\circ$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de hoek (in graden) tussen $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ en $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$?',
      mode: 'number',
      answer: 45,
      unit: '°',
      hint: 'Het inproduct is $1$, de lengtes zijn $1$ en $\\sqrt2$.',
      explain: '$\\cos\\theta = \\dfrac{1}{1 \\cdot \\sqrt2} \\approx 0{,}707$, dus $\\theta = 45^\\circ$.',
    },
    {
      kind: 'learn',
      title: 'Projectie',
      body: `Het inproduct vertelt ook hoeveel van $\\mathbf a$ in de richting van $\\mathbf b$ wijst. Die "schaduw" van $\\mathbf a$ op $\\mathbf b$, als het licht loodrecht op $\\mathbf b$ valt, heet de **projectie**:

$$\\text{proj}_{\\mathbf b}\\,\\mathbf a = \\frac{\\mathbf a \\cdot \\mathbf b}{\\mathbf b \\cdot \\mathbf b}\\,\\mathbf b.$$

In de figuur hierboven is dat de zwarte pijl langs $\\mathbf b$.`,
    },
    {
      kind: 'input',
      question: 'Projecteer $\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ op $\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$. Wat is de eerste coördinaat van de projectie?',
      mode: 'number',
      answer: 3,
      explain: '$\\dfrac{3}{1}\\binom10 = \\binom30$. De schaduw op de horizontale as is gewoon de horizontale coördinaat.',
    },
    {
      kind: 'code',
      title: 'Hoeken uitrekenen',
      body: 'Schrijf `inproduct(a, b)` voor vectoren van willekeurige lengte (als lijsten), en `hoek(a, b)` die de hoek in graden teruggeeft. Gebruik `math.acos` en `math.degrees`.',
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
      hint: '`zip(a, b)` loopt de twee lijsten gelijk op. De lengte van `a` is `math.sqrt(inproduct(a, a))`.',
      explain: 'Zo meet je ook "hoeken" tussen documenten of zoekvragen in duizend dimensies: de **cosinusgelijkenis** in zoekmachines en taalmodellen is precies deze formule.',
    },
  ],
};

const matrices: Lesson = {
  id: 'la-matrices',
  title: 'Matrices als transformaties',
  summary: 'Een matrix vertelt waar de basisvectoren heen gaan; de rest volgt vanzelf.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Het vlak vervormen',
      body: `Stel je het vlak voor als een rubberen vel met een ruitjespatroon. Een **lineaire transformatie** rekt, draait, spiegelt of schuift dat vel, maar zo dat

- rechte lijnen recht blijven;
- evenwijdige lijnen evenwijdig blijven, op gelijke afstanden;
- de oorsprong op zijn plek blijft.

Schuif hieronder aan "van identiteit naar M" en kijk hoe het raster vervormt.`,
      widget: { type: 'matrix', props: { m0: [1, 1, 0, 1], showDet: false } },
    },
    {
      kind: 'learn',
      title: 'Twee pijlen zijn genoeg',
      body: `Omdat het raster recht blijft, ligt alles vast zodra je weet waar twee pijlen heen gaan: $\\hat\\imath = \\binom10$ (rood) en $\\hat\\jmath = \\binom01$ (blauw).

Neem $\\binom{4}{-1}$: dat is $4\\hat\\imath - \\hat\\jmath$. Gaat $\\hat\\imath$ naar $\\binom20$ en $\\hat\\jmath$ naar $\\binom13$, dan gaat $\\binom{4}{-1}$ naar

$$4\\binom20 - \\binom13 = \\binom{7}{-3}.$$`,
    },
    {
      kind: 'input',
      question: 'Met dezelfde transformatie: waar gaat $\\binom{1}{1}$ heen? Geef de tweede coördinaat.',
      mode: 'number',
      answer: 3,
      explain: '$\\binom11 = \\hat\\imath + \\hat\\jmath$ gaat naar $\\binom20 + \\binom13 = \\binom33$.',
    },
    {
      kind: 'learn',
      title: 'De matrix',
      body: `Zet de beelden van $\\hat\\imath$ en $\\hat\\jmath$ als kolommen naast elkaar, en je hebt de **matrix**:

$$M = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}.$$

Eerste kolom: waar $\\hat\\imath$ heen gaat. Tweede kolom: waar $\\hat\\jmath$ heen gaat.`,
    },
    {
      kind: 'learn',
      title: 'Matrix keer vector',
      body: `Algemeen gaat $\\binom xy = x\\,\\hat\\imath + y\\,\\hat\\jmath$ naar $x$ keer de eerste kolom plus $y$ keer de tweede:

$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\binom xy = \\binom{ax + by}{cx + dy}.$$

Dat is matrix-vectorvermenigvuldiging. Geen trucje, maar gewoon een lineaire combinatie van de kolommen.`,
    },
    {
      kind: 'input',
      question: 'Bereken de eerste coördinaat van $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\binom{5}{1}$.',
      mode: 'number',
      answer: 7,
      explain: '$5\\binom13 + 1\\binom24 = \\binom{5 + 2}{15 + 4} = \\binom{7}{19}$.',
    },
    {
      kind: 'choice',
      question: 'Welke matrix draait het vlak $90^\\circ$ tegen de klok in?',
      options: [
        { text: '$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$', correct: true, why: '$\\hat\\imath$ gaat naar $\\binom01$ (omhoog) en $\\hat\\jmath$ naar $\\binom{-1}0$ (links).' },
        { text: '$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$', why: 'Deze draait $90^\\circ$ **met** de klok mee.' },
        { text: '$\\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$', why: 'Dit is een draaiing over $180^\\circ$.' },
      ],
      explain: 'Kijk gewoon waar $\\hat\\imath$ en $\\hat\\jmath$ heen moeten. Algemeen is draaien over hoek $\\theta$ de matrix $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$. Probeer de knop *Draaiing 45°* in de figuur.',
    },
    {
      kind: 'learn',
      title: 'Na elkaar uitvoeren',
      body: `Eerst $B$ toepassen en dan $A$ is weer een lineaire transformatie. De matrix daarvan heet het **product** $AB$. Lees van rechts naar links, net als bij functies $f(g(x))$.

De kolommen van $AB$ zijn $A$ toegepast op de kolommen van $B$. Zo komt de regel "rij keer kolom" tevoorschijn: element $(i, j)$ van $AB$ is rij $i$ van $A$ maal kolom $j$ van $B$.`,
    },
    {
      kind: 'input',
      question: 'Bereken het element linksboven van $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}$.',
      mode: 'number',
      answer: 19,
      explain: 'Rij 1 maal kolom 1: $1 \\cdot 5 + 2 \\cdot 7 = 19$. Het hele product is $\\begin{pmatrix} 19 & 22 \\\\ 43 & 50 \\end{pmatrix}$.',
    },
    {
      kind: 'choice',
      question: 'Is eerst draaien en dan afschuiven hetzelfde als eerst afschuiven en dan draaien?',
      options: [
        { text: 'Nee: bij matrices is $AB$ meestal niet gelijk aan $BA$', correct: true, why: 'Probeer het met een boek: eerst kantelen en dan duwen geeft iets anders dan eerst duwen en dan kantelen.' },
        { text: 'Ja: vermenigvuldigen mag je altijd omdraaien', why: 'Bij gewone getallen wel, bij matrices niet.' },
        { text: 'Alleen als beide matrices draaiingen zijn', why: 'Twee draaiingen in het vlak mag je inderdaad omwisselen, maar een afschuiving is geen draaiing.' },
      ],
      explain: 'Matrixvermenigvuldiging is **niet commutatief**. De volgorde doet ertoe.',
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
      hint: 'Twee lussen over `i` en `j`, en daarbinnen `sum(A[i][k] * B[k][j] for k in range(m))`.',
      explain: 'Drie geneste lussen: $n \\cdot m \\cdot p$ vermenigvuldigingen. Voor grote matrices bestaan slimmere algoritmen (Strassen, $1969$), en grafische kaarten zijn in wezen machines voor precies deze bewerking.',
    },
  ],
};

const determinant: Lesson = {
  id: 'la-determinant',
  title: 'De determinant',
  summary: 'Hoeveel keer groter of kleiner wordt oppervlakte?',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Hoeveel groter?',
      body: `Neem de matrix $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$. Die rekt alles $2$ keer uit in de breedte en $3$ keer in de hoogte. Het eenheidsvierkant wordt een rechthoek van $2$ bij $3$: oppervlakte $6$.

Omdat het raster recht blijft, wordt **elk** gebied $6$ keer zo groot. Dat getal heet de **determinant**.`,
    },
    {
      kind: 'learn',
      title: 'De formule',
      body: `Volg het rode eenheidsvierkant hieronder. Na de transformatie is het een parallellogram. Zijn oppervlakte is

$$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc.$$

Controle: bij $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ geeft dat $2 \\cdot 3 - 0 \\cdot 0 = 6$.`,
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
      kind: 'input',
      question: 'Wat is de determinant van de afschuiving $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$?',
      mode: 'number',
      answer: 1,
      explain: '$1 \\cdot 1 - 1 \\cdot 0 = 1$. Het vierkant wordt scheef geduwd, maar houdt dezelfde oppervlakte: zelfde basis, zelfde hoogte.',
    },
    {
      kind: 'choice',
      question: 'Wat betekent een **negatieve** determinant?',
      options: [
        { text: 'De ruimte wordt gespiegeld: de oriëntatie draait om', correct: true, why: 'Na de transformatie ligt $\\hat\\jmath$ rechts van $\\hat\\imath$ in plaats van links.' },
        { text: 'De oppervlakte wordt negatief', why: 'Oppervlakte wordt geschaald met $|\\det|$; het teken gaat over spiegelen.' },
        { text: 'De matrix is fout', why: 'Een spiegeling heeft gewoon $\\det = -1$.' },
      ],
      explain: 'Probeer de knop *Spiegeling* in de figuur: $\\det = -1$.',
    },
    {
      kind: 'learn',
      title: 'Determinant nul',
      body: `Is $\\det M = 0$, dan wordt het eenheidsvierkant platgedrukt tot een lijnstuk of een punt. Het hele vlak valt op een lijn. Probeer de knop *Projectie*.

Gevolgen:

- Verschillende punten komen op dezelfde plek terecht. Je kunt de transformatie dus niet terugdraaien: $M$ heeft **geen inverse**.
- De kolommen liggen op één lijn: ze zijn **lineair afhankelijk**.`,
    },
    {
      kind: 'input',
      question: 'Voor welke $k$ is $\\begin{pmatrix} 2 & 6 \\\\ 1 & k \\end{pmatrix}$ niet terug te draaien?',
      mode: 'number',
      answer: 3,
      explain: '$2k - 6 = 0$ geeft $k = 3$. Dan is de tweede kolom $3$ keer de eerste.',
    },
    {
      kind: 'choice',
      question: 'Welke eigenschap volgt direct uit "de determinant is de oppervlaktefactor"?',
      options: [
        { text: '$\\det(AB) = \\det A \\cdot \\det B$', correct: true, why: 'Eerst schaalt $B$ de oppervlakte met $\\det B$, dan $A$ nog eens met $\\det A$.' },
        { text: '$\\det(A + B) = \\det A + \\det B$', why: 'Dit is in het algemeen onwaar. Probeer $A = B = I$: links $4$, rechts $2$.' },
        { text: '$\\det(2A) = 2\\det A$', why: 'In het vlak is $\\det(2A) = 4 \\det A$: beide richtingen worden verdubbeld.' },
      ],
      explain: 'Met alleen algebra is $\\det(AB) = \\det A \\det B$ een vervelende berekening. Met het meetkundige beeld is het vanzelfsprekend.',
    },
    {
      kind: 'learn',
      title: 'De inverse',
      body: `Is $\\det M \\neq 0$, dan kun je $M$ terugdraaien. De **inverse** $M^{-1}$ doet precies het omgekeerde:

$$M^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}.$$

Je ziet meteen waarom $\\det M = 0$ niet mag: dan zou je door nul delen.`,
    },
    {
      kind: 'input',
      question: 'Wat is het element linksboven van de inverse van $\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$?',
      mode: 'number',
      answer: '4/10',
      explain: '$\\dfrac{d}{\\det} = \\dfrac{4}{10} = 0{,}4$.',
    },
  ],
};

const eigen: Lesson = {
  id: 'la-eigen',
  title: 'Eigenvectoren en eigenwaarden',
  summary: 'De richtingen die een transformatie alleen uitrekt, en wat je ermee kunt.',
  minutes: 18,
  steps: [
    {
      kind: 'learn',
      title: 'Richtingen die blijven',
      body: `De meeste vectoren worden door een matrix van richting veranderd. Maar sommige blijven op hun eigen lijn liggen. Ze worden alleen uitgerekt, gekrompen of omgedraaid:

$$A\\mathbf v = \\lambda\\mathbf v.$$

Zo'n $\\mathbf v \\neq \\mathbf 0$ heet een **eigenvector**, en de rekfactor $\\lambda$ (lambda) de **eigenwaarde**. In de figuur blijven de zwarte pijlen op de gestippelde lijnen.`,
      widget: { type: 'matrix', props: { m0: [2, 1, 1, 2], showEigen: true } },
    },
    {
      kind: 'choice',
      question: 'Voor $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$: wat is $A\\binom11$?',
      options: [
        { text: '$\\binom33$, dus $\\binom11$ is een eigenvector met $\\lambda = 3$', correct: true, why: 'Rij maal vector: $2 + 1 = 3$ en $1 + 2 = 3$. Dat is $3\\binom11$.' },
        { text: '$\\binom21$, dus het is geen eigenvector', why: 'Reken rij maal vector: $2 + 1 = 3$ voor beide rijen.' },
        { text: '$\\binom11$, dus $\\lambda = 1$', why: 'De vector wordt wel degelijk uitgerekt.' },
      ],
      explain: 'De pijl blijft op zijn lijn en wordt drie keer zo lang.',
    },
    {
      kind: 'input',
      question: 'Bereken $A\\binom{1}{-1}$ voor dezelfde $A$. Met welke eigenwaarde is $\\binom{1}{-1}$ een eigenvector?',
      mode: 'number',
      answer: 1,
      explain: '$\\binom{2 - 1}{1 - 2} = \\binom{1}{-1}$: de vector blijft precies gelijk, dus $\\lambda = 1$.',
    },
    {
      kind: 'learn',
      title: 'Eigenwaarden vinden',
      body: `Hoe vind je eigenwaarden zonder te raden? $A\\mathbf v = \\lambda\\mathbf v$ kun je schrijven als

$$(A - \\lambda I)\\mathbf v = \\mathbf 0, \\qquad \\mathbf v \\neq \\mathbf 0.$$

Hier is $I$ de eenheidsmatrix. Er wordt dus een vector die geen nul is op nul afgebeeld. Dat kan alleen als $A - \\lambda I$ de ruimte platdrukt. Dus moet $\\det(A - \\lambda I) = 0$.`,
    },
    {
      kind: 'learn',
      title: 'De karakteristieke vergelijking',
      body: `Voor $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ is $\\det(A - \\lambda I) = (a - \\lambda)(d - \\lambda) - bc$. Uitgewerkt:

$$\\lambda^2 - (a + d)\\lambda + (ad - bc) = 0.$$

Het getal $a + d$ heet het **spoor**: de som van de eigenwaarden. De determinant $ad - bc$ is hun product.`,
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
        { text: 'Elke vector verandert van richting, dus geen enkele lijn blijft liggen', correct: true, why: 'De eigenwaarden zijn complex: $e^{\\pm i\\pi/4}$. Complexe getallen en draaiingen horen bij elkaar; zie de cursus Complexe getallen.' },
        { text: 'Omdat de determinant nul is', why: 'Een draaiing heeft $\\det = 1$.' },
        { text: 'Omdat alle vectoren eigenvectoren zijn', why: 'Dat geldt alleen voor een veelvoud van de eenheidsmatrix.' },
      ],
      explain: 'De karakteristieke vergelijking heeft dan geen reële oplossingen.',
    },
    {
      kind: 'learn',
      title: 'Fibonacci als matrix',
      body: `De Fibonaccigetallen $0, 1, 1, 2, 3, 5, 8, \\ldots$ voldoen aan $F_{n+1} = F_n + F_{n-1}$: elk getal is de som van de vorige twee. Met een matrix:

$$\\binom{F_{n+1}}{F_n} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}\\binom{F_n}{F_{n-1}}.$$

Elke stap in de rij is dus één keer vermenigvuldigen met dezelfde matrix $A$. Na $n$ stappen staat er $A^n \\binom10$.`,
      widget: { type: 'matrix', props: { m0: [1, 1, 1, 0], showEigen: true } },
    },
    {
      kind: 'learn',
      title: 'Langs de eigenvectoren',
      body: `De eigenwaarden van $A$ zijn de oplossingen van $\\lambda^2 - \\lambda - 1 = 0$:

$$\\begin{gathered} \\varphi = \\frac{1 + \\sqrt5}{2} \\approx 1{,}618, \\\\ \\psi = \\frac{1 - \\sqrt5}{2} \\approx -0{,}618. \\end{gathered}$$

Langs de eigenvectoren is $n$ keer vermenigvuldigen met $A$ gewoon $n$ keer rekken: met $\\varphi^n$ en $\\psi^n$. Dat geeft de **formule van Binet**: $F_n = \\dfrac{\\varphi^n - \\psi^n}{\\sqrt5}$.`,
    },
    {
      kind: 'input',
      question: 'De verhouding $F_{n+1}/F_n$ nadert voor grote $n$ een vast getal. Welk? Typ een uitdrukking of een kommagetal.',
      mode: 'number',
      answer: '(1+sqrt(5))/2',
      tolerance: 1e-4,
      explain: 'De gulden snede $\\varphi$. Omdat $|\\psi| < 1$, verdwijnt $\\psi^n$, en groeit $F_n$ als $\\varphi^n / \\sqrt5$. De grootste eigenwaarde bepaalt het gedrag op de lange duur. Hetzelfde principe zit achter PageRank van Google.',
    },
    {
      kind: 'code',
      title: 'Snel machtsverheffen',
      body: `Bereken $F_n$ via $A^n$ met **herhaald kwadrateren**: $A^{2k} = (A^k)^2$ en $A^{2k+1} = A \\cdot A^{2k}$. Zo heb je maar ongeveer $2\\log_2 n$ vermenigvuldigingen nodig, in plaats van $n$.

Schrijf \`mat_macht(A, n)\` voor $2 \\times 2$-matrices. De functie \`fib(n)\` gebruikt hem al.`,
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
      explain: 'Dit algoritme, herhaald kwadrateren, gebruik je ook in RSA om enorme machten modulo $n$ te berekenen.',
    },
  ],
};

export const linalg: Course = {
  id: 'lineaire-algebra',
  track: 'wiskunde',
  title: 'Lineaire algebra als meetkunde',
  tagline: 'Vectoren, matrices en eigenwaarden, gezien als bewegingen van de ruimte.',
  description: 'Lineaire algebra is de taal van computergraphics, kwantummechanica, statistiek en machine learning. Hier leer je haar zoals ze bedoeld is: een matrix is een transformatie van de ruimte, de determinant meet hoeveel oppervlakte er verandert, en eigenvectoren zijn de richtingen die niet van koers veranderen. Daarna los je stelsels op met de veegmethode, zoek je de best passende lijn door meetpunten en ontleed je elke matrix in draaien, rekken en draaien.',
  level: 'midden',
  art: 'matrix',
  prereq: ['fundamenten'],
  lessons: [vectoren, inproduct, matrices, stelsels, determinant, basis, eigen, orthogonaal, svd],
};
