import type { Course, Lesson } from '../../types';

// Computergraphics: pixels, lijnen, transformaties, perspectief, licht, raytracer.

const pixels: Lesson = {
  id: 'cg-pixels',
  title: 'Pixels en kleuren',
  summary: 'Een scherm als rooster van getallen; rood, groen en blauw mengen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Kijk heel dichtbij',
      body: `Druk je neus bijna tegen een scherm, en het plaatje valt uit elkaar in kleine vierkantjes. Dat zijn **pixels**. Een scherm is niets anders dan een groot rooster van lampjes.

Elk vakje is één **getal**: hoeveel licht? $0$ is uit, $255$ is voluit. Maak er zelf een plaatje van.`,
      widget: { type: 'pixelbeeld', props: {} },
    },
    {
      kind: 'choice',
      question: 'Wat bewaart een computer dus als hij een foto bewaart?',
      options: [
        { text: 'Een lange lijst getallen', correct: true, why: 'Rij voor rij, van links naar rechts. De computer weet niet dat er een hart op staat.' },
        { text: 'Een beschrijving van wat erop staat', why: 'De computer ziet geen hart. Hij ziet $0, 0, 255, 255, \\ldots$' },
        { text: 'Een hele kleine foto', why: 'Er zijn alleen getallen. Pas het scherm maakt er licht van.' },
      ],
      explain: 'Alles in deze cursus komt neer op één vraag: **welk getal hoort in welk vakje?**',
    },
    {
      kind: 'input',
      question: 'Een gewoon scherm is $1920$ pixels breed en $1080$ hoog. Hoeveel pixels zijn dat samen?',
      mode: 'number',
      answer: 2073600,
      explain: '$1920 \\cdot 1080 = 2\\,073\\,600$. Ruim twee miljoen. Een spel met $60$ beelden per seconde moet dus meer dan $120$ miljoen pixels per seconde bepalen.',
    },
    {
      kind: 'learn',
      title: 'Waar begint het tellen?',
      body: `Bij wiskunde begint een grafiek linksonder, en $y$ gaat omhoog. Op een scherm is dat anders. Het vakje $(0, 0)$ zit **linksboven**, en $y$ telt naar **beneden**.

Dat komt van oude beeldbuizen: die schreven het beeld als een bladzijde, van links naar rechts en van boven naar beneden. Het zorgt nog elke dag voor plaatjes die op hun kop staan.`,
    },
    {
      kind: 'choice',
      question: 'Een plaatje is $100$ breed en $50$ hoog. Welk vakje zit helemaal **rechtsonder**?',
      options: [
        { text: '$(99, 49)$', correct: true, why: 'Je begint bij $0$, dus het laatste nummer is één minder dan het aantal.' },
        { text: '$(100, 50)$', why: 'Dat vakje bestaat niet: tellen begint bij $0$.' },
        { text: '$(99, 0)$', why: 'Dat is rechts**boven**: $y = 0$ is de bovenste rij.' },
      ],
      explain: 'Eén ernaast is hier de meest gemaakte fout.',
    },
    {
      kind: 'learn',
      title: 'Drie lampjes',
      body: `Voor kleur heeft elke pixel **drie** lampjes: rood, groen en blauw. Drie getallen dus, elk van $0$ tot en met $255$.

Speel ermee. Probeer eerst te raden: hoe maak je **geel**?`,
      widget: { type: 'rgb', props: {} },
    },
    {
      kind: 'choice',
      question: 'Rood licht en groen licht samen geven…',
      options: [
        { text: 'geel', correct: true, why: 'Licht telt op. Meer lampjes aan betekent altijd lichter.' },
        { text: 'bruin', why: 'Dat gebeurt met **verf**. Verf slikt licht in, lampjes geven juist licht.' },
        { text: 'blauw', why: 'Blauw is zelf een van de drie lampjes.' },
      ],
      explain: 'Er komt geen geel licht uit je scherm. Je oog heeft drie soorten kegeltjes voor kleur, en rood met groen samen prikkelt ze ongeveer net zo als geel. Een scherm is een slim trucje voor je ogen.',
    },
    {
      kind: 'input',
      question: 'Elk lampje heeft $256$ standen. Hoeveel verschillende kleuren kun je maken?',
      mode: 'number',
      answer: 16777216,
      hint: '$256 \\cdot 256 \\cdot 256$',
      explain: '$256^3 = 16\\,777\\,216$. Vandaar "16 miljoen kleuren".',
    },
    {
      kind: 'learn',
      title: 'Kleurcodes',
      body: `Op websites zie je codes als \`#FF8000\`. Dat zijn gewoon de drie getallen, elk met **twee** tekens, in het zestientallig stelsel. Daar tel je door na $9$: A is $10$, B is $11$, tot en met F, dat is $15$.

$$\\begin{aligned}\\text{FF} &= 15 \\cdot 16 + 15 = 255 \\\\ 80 &= 8 \\cdot 16 + 0 = 128 \\\\ 00 &= 0\\end{aligned}$$

Dus rood $255$, groen $128$, blauw $0$: oranje.`,
    },
    {
      kind: 'input',
      question: 'Welk gewoon getal hoort bij de kleurcode `2A`?',
      mode: 'number',
      answer: 42,
      hint: 'De $2$ telt voor zestien, en A is $10$.',
      explain: '$2 \\cdot 16 + 10 = 42$.',
    },
    {
      kind: 'code',
      title: 'Kleur en grijs',
      body: 'Schrijf `hexcode(r, g, b)`, die bijvoorbeeld `"#FF8000"` geeft. Met `f"{255:02X}"` krijg je twee tekens: `"FF"`. Schrijf ook `grijs(r, g, b)`: $0{,}299$ keer rood plus $0{,}587$ keer groen plus $0{,}114$ keer blauw, afgerond.',
      lang: 'python',
      starter: `def hexcode(r, g, b):
    return "#"

def grijs(r, g, b):
    return 0

print(hexcode(255, 128, 0), grijs(255, 128, 0))
`,
      solution: `def hexcode(r, g, b):
    return f"#{r:02X}{g:02X}{b:02X}"

def grijs(r, g, b):
    return round(0.299 * r + 0.587 * g + 0.114 * b)

print(hexcode(255, 128, 0), grijs(255, 128, 0))
`,
      tests: [
        { name: 'oranje', code: 'assert_equal(hexcode(255, 128, 0), "#FF8000")' },
        { name: 'kleine getallen krijgen een nul', code: 'assert_equal(hexcode(1, 2, 10), "#01020A")' },
        { name: 'grijstinten', code: 'assert_equal([grijs(255, 0, 0), grijs(0, 255, 0), grijs(0, 0, 255)], [76, 150, 29])' },
        { name: 'wit blijft wit', code: 'assert_equal(grijs(255, 255, 255), 255)' },
      ],
      hint: '`f"#{r:02X}{g:02X}{b:02X}"` zet ze achter elkaar.',
      explain: 'Groen telt het zwaarst, omdat je ogen daar het gevoeligst voor zijn. Puur blauw vinden we donker, ook al brandt het lampje even hard.',
    },
    {
      kind: 'learn',
      title: 'Bewerken is rekenen',
      body: `Nu een foto een lijst getallen is, is fotobewerken gewoon rekenen:

- **lichter**: tel bij elk getal iets op (en stop bij $255$);
- **negatief**: vervang $v$ door $255 - v$;
- **spiegelen**: draai elke rij om;
- **vervagen**: neem het gemiddelde van een vakje en zijn buren.

Elk filter op je telefoon is een som die een paar miljoen keer wordt gedaan.`,
    },
    {
      kind: 'code',
      title: 'Twee filters',
      body: 'Een beeld is een lijst van rijen. Schrijf `negatief(beeld)` en `spiegel(beeld)` (links en rechts wisselen). Geef steeds een **nieuw** beeld terug.',
      lang: 'python',
      starter: `def negatief(beeld):
    return beeld

def spiegel(beeld):
    return beeld

foto = [[0, 85, 170],
        [255, 0, 0]]
print(negatief(foto))
print(spiegel(foto))
`,
      solution: `def negatief(beeld):
    return [[255 - v for v in rij] for rij in beeld]

def spiegel(beeld):
    return [rij[::-1] for rij in beeld]

foto = [[0, 85, 170],
        [255, 0, 0]]
print(negatief(foto))
print(spiegel(foto))
`,
      tests: [
        { name: 'negatief', code: 'assert_equal(negatief([[0, 85], [255, 100]]), [[255, 170], [0, 155]])' },
        { name: 'spiegel', code: 'assert_equal(spiegel([[1, 2, 3], [4, 5, 6]]), [[3, 2, 1], [6, 5, 4]])' },
        { name: 'twee keer is terug bij af', code: 'b = [[1, 2], [3, 4]]\nassert_equal(spiegel(spiegel(b)), b)\nassert_equal(negatief(negatief(b)), b)' },
        { name: 'het origineel blijft heel', code: 'b = [[1, 2]]\nnegatief(b)\nspiegel(b)\nassert_equal(b, [[1, 2]])' },
      ],
      hint: '`rij[::-1]` is de rij achterstevoren.',
      explain: 'Je hebt net je eerste fotobewerker gemaakt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een beeld is een rooster van **pixels**. Elke pixel is een paar getallen.
- Kleur is **rood, groen en blauw** licht, elk van $0$ tot en met $255$. Licht telt op.
- $(0, 0)$ zit linksboven, en $y$ telt naar beneden.
- Een filter is een som over alle vakjes.`,
    },
  ],
};

const lijnen: Lesson = {
  id: 'cg-lijnen',
  title: 'Lijnen tekenen',
  summary: 'Welke pixels horen bij een schuine lijn? Het algoritme van Bresenham.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Schuin op ruitjespapier',
      body: `Een lijn is oneindig dun. Een pixel is een blokje. Welke blokjes kleur je om een schuine lijn te laten **lijken** op een lijn?

Sleep de twee punten. De dunne lijn is de echte, de gekleurde vakjes zijn wat de computer ervan maakt.`,
      widget: { type: 'lijnstuk', props: {} },
    },
    {
      kind: 'learn',
      title: 'Eén pixel per kolom',
      body: `Het eerste idee: loop van links naar rechts. Reken in elke kolom uit hoe hoog de echte lijn daar zit, en **rond af** naar het dichtstbijzijnde vakje.

Van $(0, 0)$ naar $(10, 4)$ gaat de lijn per kolom $\\frac{4}{10} = 0{,}4$ vakje omlaag. In kolom $2$ zit hij op $0{,}8$. Dat rond je af naar rij $1$.`,
    },
    {
      kind: 'input',
      question: 'Van $(0, 0)$ naar $(10, 4)$. In welke rij kleur je het vakje in kolom $7$?',
      mode: 'number',
      answer: 3,
      explain: '$7 \\cdot 0{,}4 = 2{,}8$, en dat rondt af naar $3$.',
    },
    {
      kind: 'choice',
      question: 'Deze lijn is **steil**. Wat gaat er mis met "één per kolom"?',
      widget: { type: 'lijnstuk', props: { to: [4, 8] } },
      options: [
        { text: 'Er komen gaten in de lijn', correct: true, why: 'Er zijn maar weinig kolommen, en per kolom kleur je één vakje. De rijen ertussen worden overgeslagen.' },
        { text: 'De lijn wordt te dik', why: 'Juist te dun: er ontbreken vakjes.' },
        { text: 'De lijn komt op de verkeerde plek uit', why: 'De vakjes die er zijn, kloppen wel. Er zijn er alleen te weinig.' },
      ],
      explain: 'De oplossing is simpel: is de lijn steiler dan $45°$, loop dan van **boven naar beneden** en kleur één vakje per **rij**.',
    },
    {
      kind: 'learn',
      title: 'Sneller, zonder breuken',
      body: `In $1962$ werkte Jack Bresenham bij IBM met een tekenmachine. Delen en afronden was voor computers toen erg traag. Hij vond een manier met alleen **optellen, aftrekken en vergelijken** van hele getallen.

Het idee is een **schuld**. Bij elke stap naar rechts blijf je een beetje achter op de echte lijn. Is de schuld groter dan een half vakje, dan ga je één omlaag en trek je een heel vakje van je schuld af.`,
    },
    {
      kind: 'learn',
      title: 'Alles keer twee',
      body: `Een lijn gaat $5$ naar rechts en $2$ omlaag. De schuld groeit dus met $\\frac{2}{5}$ per stap, en de grens ligt bij $\\frac{1}{2}$. Breuken! Vermenigvuldig alles met $2 \\cdot 5 = 10$, en ze zijn weg:

- elke stap naar rechts: tel $4$ op (twee keer $dy$);
- ga je omlaag: trek $10$ af (twee keer $dx$).

We houden $d$ bij: de schuld van de **volgende** kolom, min de grens. Hij begint op $2\\,dy - dx = -1$.

| kolom | rij | $d$ | omlaag? |
| --- | --- | --- | --- |
| $0$ | $0$ | $-1$ | nee |
| $1$ | $0$ | $3$ | ja |
| $2$ | $1$ | $-3$ | nee |
| $3$ | $1$ | $1$ | ja |`,
    },
    {
      kind: 'input',
      question: 'In kolom $3$ is $d = 1$. Je gaat omlaag ($-10$) en naar rechts ($+4$). Wat is $d$ in kolom $4$?',
      mode: 'number',
      answer: -5,
      explain: '$1 - 10 + 4 = -5$. Negatief, dus na kolom $4$ blijf je op dezelfde rij.',
    },
    {
      kind: 'code',
      title: 'Het algoritme van Bresenham',
      body: 'Schrijf `lijn(dx, dy)` voor een lijn van $(0, 0)$ naar $(dx, dy)$, met $0 \\le dy \\le dx$. Geef de lijst van vakjes `(x, y)`. Voor elke kolom: zet het vakje in de lijst. Is `d >= 0`, dan gaat `y` één omhoog en gaat er `2 * dx` van `d` af. Tel daarna altijd `2 * dy` bij `d` op.',
      lang: 'python',
      starter: `def lijn(dx, dy):
    vakjes = []
    y = 0
    d = 2 * dy - dx
    for x in range(dx + 1):
        vakjes.append((x, y))
    return vakjes

print(lijn(5, 2))
`,
      solution: `def lijn(dx, dy):
    vakjes = []
    y = 0
    d = 2 * dy - dx
    for x in range(dx + 1):
        vakjes.append((x, y))
        if d >= 0:
            y += 1
            d -= 2 * dx
        d += 2 * dy
    return vakjes

print(lijn(5, 2))
`,
      tests: [
        { name: 'het voorbeeld', code: 'assert_equal(lijn(5, 2), [(0, 0), (1, 0), (2, 1), (3, 1), (4, 2), (5, 2)])' },
        { name: 'vlak en precies schuin', code: 'assert_equal(lijn(3, 0), [(0, 0), (1, 0), (2, 0), (3, 0)])\nassert_equal(lijn(3, 3), [(0, 0), (1, 1), (2, 2), (3, 3)])' },
        { name: 'hetzelfde als netjes afronden', code: 'for a in range(1, 25):\n    for b in range(a + 1):\n        assert_equal(lijn(a, b), [(x, (2 * x * b + a) // (2 * a)) for x in range(a + 1)])' },
      ],
      hint: 'Binnen de lus, na het toevoegen: `if d >= 0:` met twee regels, en daarna `d += 2 * dy`.',
      explain: 'Precies dezelfde vakjes als met breuken en afronden, maar zonder één deling. Varianten hiervan zitten nog steeds in grafische chips.',
    },
    {
      kind: 'learn',
      title: 'Zachte randen',
      body: `Een lijn van blokjes is een trappetje. Dat ziet er kartelig uit. De truc daartegen heet **anti-aliasing**: kleur vakjes die de lijn maar half raken ook maar **half**.

Van dichtbij wordt het wazig. Van een afstand lijkt het juist scherper. Zet de figuur op "Zachte randen" en knijp je ogen een beetje dicht.`,
      widget: { type: 'lijnstuk', props: { m0: 'zacht' } },
    },
    {
      kind: 'choice',
      question: 'Een vakje wordt voor een kwart door een vlak van kleur $200$ bedekt. De achtergrond is $0$. Welke tint geeft anti-aliasing?',
      options: [
        { text: '$50$', correct: true, why: 'Een kwart van $200$, en drie kwart van $0$.' },
        { text: '$200$', why: 'Dan krijg je weer harde blokjes.' },
        { text: '$0$', why: 'Dan verdwijnt het randje helemaal.' },
      ],
      explain: 'De letters die je nu leest hebben ook zulke zachte randen.',
    },
    {
      kind: 'learn',
      title: 'Alles is een driehoek',
      body: `Met lijnen heb je randen. Maar hoe **vul** je een vorm? Games gebruiken daarvoor bijna altijd driehoeken. Elke vorm kun je erin opknippen, en een driehoek is altijd plat.

Hoe weet je of een punt binnen een driehoek ligt? Loop langs de drie zijden, tegen de klok in. Ligt het punt bij alle drie aan je **linkerhand**, dan is het binnen.`,
    },
    {
      kind: 'learn',
      title: 'Links of rechts?',
      body: `Van $A$ naar $B$ lopen, en aan welke kant ligt $P$? Dat vertelt dit getal:

$$(b_x - a_x)(p_y - a_y) - (b_y - a_y)(p_x - a_x)$$

Positief is links, negatief is rechts, nul is precies op de lijn. (Hier met $y$ omhoog, zoals in de wiskunde. Op een scherm is het precies andersom.)

Dit is de determinant uit de lineaire algebra: de oppervlakte van een parallellogram, met een teken.`,
    },
    {
      kind: 'input',
      question: '$A = (0, 0)$, $B = (4, 0)$ en $P = (1, 2)$. Wat komt eruit?',
      mode: 'number',
      answer: 8,
      explain: '$4 \\cdot 2 - 0 \\cdot 1 = 8$. Positief, dus $P$ ligt links van de weg van $A$ naar $B$.',
    },
    {
      kind: 'code',
      title: 'Binnen of buiten?',
      body: 'Schrijf `kant(a, b, p)` met de formule. Schrijf dan `binnen(p, a, b, c)`. De hoeken mogen met de klok mee **of** ertegenin staan. Dus: binnen als de drie getallen allemaal $\\ge 0$ zijn, of allemaal $\\le 0$.',
      lang: 'python',
      starter: `def kant(a, b, p):
    return 0

def binnen(p, a, b, c):
    return True

A, B, C = (0, 0), (9, 1), (3, 7)
for y in range(8, -1, -1):
    print("".join("#" if binnen((x, y), A, B, C) else "." for x in range(10)))
`,
      solution: `def kant(a, b, p):
    return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])

def binnen(p, a, b, c):
    k = [kant(a, b, p), kant(b, c, p), kant(c, a, p)]
    return min(k) >= 0 or max(k) <= 0

A, B, C = (0, 0), (9, 1), (3, 7)
for y in range(8, -1, -1):
    print("".join("#" if binnen((x, y), A, B, C) else "." for x in range(10)))
`,
      tests: [
        { name: 'kant', code: 'assert_equal(kant((0, 0), (4, 0), (1, 2)), 8)\nassert_equal(kant((0, 0), (4, 0), (1, -2)), -8)' },
        { name: 'binnen en buiten', code: 'd = ((0, 0), (4, 0), (0, 4))\nassert_equal(binnen((1, 1), *d), True)\nassert_equal(binnen((3, 3), *d), False)\nassert_equal(binnen((-1, 1), *d), False)' },
        { name: 'andere draairichting', code: 'assert_equal(binnen((1, 1), (0, 0), (0, 4), (4, 0)), True)\nassert_equal(binnen((5, 5), (0, 0), (0, 4), (4, 0)), False)' },
        { name: 'op de rand telt mee', code: 'assert_equal(binnen((2, 0), (0, 0), (4, 0), (0, 4)), True)' },
      ],
      hint: '`k = [kant(a, b, p), kant(b, c, p), kant(c, a, p)]`, en kijk dan naar `min(k)` en `max(k)`.',
      explain: 'Een grafische kaart stelt deze vraag miljarden keren per seconde, voor heel veel pixels tegelijk.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een lijn op een scherm is een **trappetje** van pixels.
- Loop per kolom, of per rij als de lijn steil is. Dan komen er geen gaten.
- **Bresenham** doet het met alleen hele getallen, door een schuld bij te houden.
- **Anti-aliasing** kleurt half geraakte vakjes half.
- Vlakken vul je met **driehoeken**.`,
    },
  ],
};

const transformaties: Lesson = {
  id: 'cg-transformaties',
  title: 'Verplaatsen, draaien, schalen',
  summary: 'Transformaties als matrices, en waarom de volgorde telt.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een vorm is een lijst punten',
      body: `Een huisje in een game is geen plaatje, maar een lijst **hoekpunten** met lijnen ertussen. Wil je het huisje bewegen, dan hoef je alleen de punten te bewegen. De lijnen gaan vanzelf mee.

Er zijn drie basisbewegingen: **schuiven**, **schalen** en **draaien**. In deze les tellen we $y$ weer gewoon omhoog.`,
      widget: { type: 'omvormen', props: {} },
    },
    {
      kind: 'learn',
      title: 'Schuiven en schalen',
      body: `**Schuiven** is optellen. $3$ naar rechts en $1$ omhoog: $(x, y) \\to (x + 3, y + 1)$.

**Schalen** is vermenigvuldigen. Twee keer zo groot: $(x, y) \\to (2x, 2y)$.

Let op: bij schalen bewegen punten **van de oorsprong af**. Staat je huisje niet bij de oorsprong, dan wordt het niet alleen groter, maar verschuift het ook.`,
    },
    {
      kind: 'input',
      question: 'Een vierkantje loopt van $x = 4$ tot $x = 5$. Je maakt alles $3$ keer zo groot vanuit de oorsprong. Waar **begint** het vierkantje nu?',
      mode: 'number',
      answer: 12,
      explain: 'Het loopt nu van $12$ tot $15$. Drie keer zo breed, maar ook een heel eind verplaatst.',
    },
    {
      kind: 'learn',
      title: 'Draaien',
      body: `Draai je een kwartslag tegen de klok in, dan wordt $(1, 0)$ het punt $(0, 1)$. En $(0, 1)$ wordt $(-1, 0)$. Een punt $(x, y)$ komt dan uit op $(-y, x)$.

Voor een willekeurige hoek $\\theta$ heb je sinus en cosinus nodig:

$$\\begin{aligned}x' &= x\\cos\\theta - y\\sin\\theta \\\\ y' &= x\\sin\\theta + y\\cos\\theta\\end{aligned}$$`,
    },
    {
      kind: 'input',
      question: 'Draai $(3, 1)$ een kwartslag tegen de klok in. Wat is de nieuwe **$x$**?',
      mode: 'number',
      answer: -1,
      explain: '$(x, y) \\to (-y, x)$ geeft $(-1, 3)$.',
    },
    {
      kind: 'learn',
      title: 'Eén matrix per beweging',
      body: `Draaien en schalen zijn matrices, zoals in de lineaire algebra:

$$\\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix} \\quad \\begin{pmatrix}k & 0 \\\\ 0 & k\\end{pmatrix}$$

Maar schuiven past er niet in. Een matrix houdt de oorsprong altijd op zijn plaats, en schuiven doet dat juist niet.

Jammer, want we willen alles graag op **één manier** doen.`,
    },
    {
      kind: 'learn',
      title: 'De truc met de extra 1',
      body: `De oplossing is verrassend simpel. Geef elk punt een derde getal, dat altijd $1$ is: $(x, y, 1)$. Dan lukt schuiven wel met een matrix:

$$\\begin{pmatrix}1 & 0 & 3 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 1\\end{pmatrix}\\begin{pmatrix}x \\\\ y \\\\ 1\\end{pmatrix} = \\begin{pmatrix}x + 3 \\\\ y + 1 \\\\ 1\\end{pmatrix}$$

Die $1$ zorgt ervoor dat de laatste kolom gewoon wordt opgeteld. Dit heten **homogene coördinaten**. Elke game gebruikt ze.`,
    },
    {
      kind: 'input',
      question: 'De bovenste rij van een matrix is $(2, 0, 5)$. Wat is de nieuwe $x$ van het punt $(3, 4)$?',
      mode: 'number',
      answer: 11,
      hint: 'Het punt is $(3, 4, 1)$.',
      explain: '$2 \\cdot 3 + 0 \\cdot 4 + 5 \\cdot 1 = 11$. Eerst twee keer zo groot, dan vijf naar rechts.',
    },
    {
      kind: 'learn',
      title: 'De volgorde telt',
      body: `Zet de hoek op $90°$ en de verschuiving op $3$. Wissel nu tussen de twee knoppen.

"Eerst draaien, dan schuiven" en "eerst schuiven, dan draaien" geven iets **anders**. Draaien gaat namelijk altijd om de oorsprong (de stip). Staat het huisje daar al niet meer, dan zwaait het in een grote boog mee.`,
      widget: { type: 'omvormen', props: { o0: 'td' } },
    },
    {
      kind: 'choice',
      question: 'Neem het punt $(1, 0)$. Je draait een kwartslag, en schuift **daarna** $3$ naar rechts. Waar kom je uit?',
      options: [
        { text: '$(3, 1)$', correct: true, why: 'Draaien geeft $(0, 1)$, en dan $3$ naar rechts: $(3, 1)$.' },
        { text: '$(0, 4)$', why: 'Dat is de andere volgorde: eerst naar $(4, 0)$, en dan een kwartslag.' },
        { text: '$(4, 0)$', why: 'Dan ben je het draaien vergeten.' },
      ],
      explain: 'Als matrix schrijf je $T \\cdot R$: de beweging die je **eerst** doet staat **rechts**, het dichtst bij het punt. Je leest dus van rechts naar links.',
    },
    {
      kind: 'order',
      question: 'Je wilt een wiel om zijn **eigen as** draaien. Het wiel staat ergens midden op het scherm. Wat doe je?',
      items: [
        'Schuif het wiel zo dat de as in de oorsprong ligt.',
        'Draai het wiel.',
        'Schuif het wiel terug naar zijn oude plek.',
      ],
      explain: 'Heen, draaien, terug. In één matrix: $T^{-1}$ eerst, dan $R$, dan $T$, dus $T \\cdot R \\cdot T^{-1}$. Dezelfde vorm kom je overal in de wiskunde tegen.',
    },
    {
      kind: 'code',
      title: 'Een kleine matrixmachine',
      body: 'Schrijf `maal(A, B)`: het product van twee matrices van $3$ bij $3$ (lijsten van rijen). Schrijf dan `om_punt(graden, mx, my)`: de matrix die draait om het punt `(mx, my)`. Gebruik `schuif` en `draai`, die staan al klaar.',
      lang: 'python',
      starter: `from math import cos, sin, radians

def schuif(dx, dy):
    return [[1, 0, dx], [0, 1, dy], [0, 0, 1]]

def draai(graden):
    c, s = cos(radians(graden)), sin(radians(graden))
    return [[c, -s, 0], [s, c, 0], [0, 0, 1]]

def pas_toe(M, x, y):
    return tuple(round(r[0] * x + r[1] * y + r[2], 6) for r in M[:2])

def maal(A, B):
    return A

def om_punt(graden, mx, my):
    return draai(graden)

print(pas_toe(om_punt(90, 5, 5), 7, 5))   # moet (5, 7) zijn
`,
      solution: `from math import cos, sin, radians

def schuif(dx, dy):
    return [[1, 0, dx], [0, 1, dy], [0, 0, 1]]

def draai(graden):
    c, s = cos(radians(graden)), sin(radians(graden))
    return [[c, -s, 0], [s, c, 0], [0, 0, 1]]

def pas_toe(M, x, y):
    return tuple(round(r[0] * x + r[1] * y + r[2], 6) for r in M[:2])

def maal(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)] for i in range(3)]

def om_punt(graden, mx, my):
    return maal(schuif(mx, my), maal(draai(graden), schuif(-mx, -my)))

print(pas_toe(om_punt(90, 5, 5), 7, 5))   # moet (5, 7) zijn
`,
      tests: [
        { name: 'twee keer schuiven', code: 'assert_equal(maal(schuif(1, 2), schuif(3, 4)), schuif(4, 6))' },
        { name: 'volgorde telt', code: 'assert_equal(pas_toe(maal(schuif(3, 0), draai(90)), 1, 0), (3, 1))\nassert_equal(pas_toe(maal(draai(90), schuif(3, 0)), 1, 0), (0, 4))' },
        { name: 'het middelpunt blijft staan', code: 'assert_equal(pas_toe(om_punt(37, 5, 5), 5, 5), (5, 5))' },
        { name: 'draaien om een punt', code: 'assert_equal(pas_toe(om_punt(90, 5, 5), 7, 5), (5, 7))\nassert_equal(pas_toe(om_punt(180, 1, 0), 3, 0), (-1, 0))' },
      ],
      hint: 'Element `[i][j]` van het product is rij `i` van A maal kolom `j` van B. Voor `om_punt`: wat je eerst doet, staat rechts.',
      explain: 'Drie bewegingen zijn samengesmolten tot één matrix.',
    },
    {
      kind: 'choice',
      question: 'Een draak bestaat uit een miljoen punten. Je wilt hem schalen, draaien en schuiven. Waarom vermenigvuldig je **eerst** de drie matrices met elkaar?',
      options: [
        { text: 'Dan doe je per punt nog maar één vermenigvuldiging in plaats van drie', correct: true, why: 'De matrices combineren doe je één keer. Daarna gaan alle miljoen punten er in één stap doorheen.' },
        { text: 'Omdat de volgorde dan niet meer uitmaakt', why: 'De volgorde maakt nog steeds uit. Die zit in de volgorde van vermenigvuldigen.' },
        { text: 'Omdat het anders niet kan', why: 'Het kan ook los. Het is alleen drie keer zoveel werk.' },
      ],
      explain: 'Grafische kaarten zijn hiervoor gebouwd: dezelfde matrix keer heel veel punten, allemaal tegelijk.',
    },
    {
      kind: 'choice',
      question: 'Welke beweging hoort bij $(x, y) \\to (-x, y)$?',
      options: [
        { text: 'Spiegelen: links en rechts wisselen', correct: true, why: 'Alleen de $x$ draait om. Een R wordt een spiegel-R.' },
        { text: 'Een halve slag draaien', why: 'Dan draaien **allebei** om: $(-x, -y)$. Probeer het in de figuur met vergroten op $-1$.' },
        { text: 'Naar links schuiven', why: 'Dan zou er iets van $x$ af gaan, voor elk punt evenveel.' },
      ],
      explain: 'Schalen met een negatief getal is spiegelen. In games loopt een figuurtje zo de andere kant op, zonder nieuwe tekening.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Je beweegt een vorm door zijn **hoekpunten** te bewegen.
- Schalen en draaien zijn matrices. Met een extra $1$ past schuiven er ook in.
- De **volgorde telt**. Wat je eerst doet, staat rechts.
- Draaien om een eigen middelpunt: heen, draaien, terug.
- Meerdere bewegingen worden samen één matrix.`,
    },
  ],
};

const perspectief: Lesson = {
  id: 'cg-perspectief',
  title: 'Perspectief',
  summary: 'Verder weg is kleiner: 3D afbeelden op een plat vlak.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Teken op het raam',
      body: `Ga voor een raam staan, doe één oog dicht, en trek met een stift op het glas na wat je ziet. Je krijgt een perfecte tekening. Een boom ver weg wordt een klein boompje.

Schilders in Florence ontdekten rond $1415$ de regels erachter. Een computer doet precies hetzelfde: het raam is je **scherm**.`,
    },
    {
      kind: 'learn',
      title: 'Van opzij bekeken',
      body: `Trek een lijn van je oog naar de top van de boom. Waar die lijn door het scherm gaat, teken je de top.

Er zijn nu twee driehoeken met dezelfde vorm: een kleine tot aan het scherm, en een grote tot aan de boom. Schuif de boom weg en kijk wat er met het rode stukje gebeurt.`,
      widget: { type: 'ooglijn', props: {} },
    },
    {
      kind: 'learn',
      title: 'Delen door de afstand',
      body: `De twee driehoeken zijn **gelijkvormig**. Staat het scherm op afstand $1$, dan geldt:

$$\\text{hoogte op het scherm} = \\frac{\\text{echte hoogte}}{\\text{afstand}}$$

Voor opzij werkt het precies zo. Een punt $(x, y, z)$, waarbij $z$ de afstand is, komt op het scherm op

$$\\left(\\frac{x}{z},\\; \\frac{y}{z}\\right)$$

Dat is het hele geheim van 3D: **deel door de diepte**.`,
    },
    {
      kind: 'input',
      question: 'Een toren van $30$ meter staat op $200$ meter afstand. Hoe hoog wordt hij op een scherm op afstand $1$?',
      mode: 'number',
      answer: 0.15,
      explain: '$\\frac{30}{200} = 0{,}15$.',
    },
    {
      kind: 'choice',
      question: 'Een boom van $2$ meter op $10$ meter, en een toren van $20$ meter op $100$ meter. Hoe zien ze eruit?',
      options: [
        { text: 'Even hoog', correct: true, why: '$\\frac{2}{10} = \\frac{20}{100} = 0{,}2$. Aan het beeld alleen zie je het verschil niet.' },
        { text: 'De toren is hoger', why: 'In het echt wel. Maar hij staat ook tien keer zo ver weg.' },
        { text: 'De boom is hoger', why: 'De boom is tien keer zo dichtbij, maar ook tien keer zo klein.' },
      ],
      explain: 'Bij het afbeelden gaat de diepte **verloren**. Daarmee kun je op een foto iemand de toren van Pisa laten tegenhouden.',
    },
    {
      kind: 'learn',
      title: 'Rails die elkaar raken',
      body: `Twee rails liggen op $x = -1$ en $x = 1$, en lopen recht van je af. In het echt blijven ze altijd even ver uit elkaar. Op het scherm staat de rechter rail op $\\frac{1}{z}$:

| afstand $z$ | rechter rail | linker rail |
| --- | --- | --- |
| $1$ | $1$ | $-1$ |
| $10$ | $0{,}1$ | $-0{,}1$ |
| $1000$ | $0{,}001$ | $-0{,}001$ |

Ze kruipen naar elkaar toe, naar het **verdwijnpunt**. Niemand heeft dat erin gestopt. Het volgt gewoon uit het delen.`,
    },
    {
      kind: 'learn',
      title: 'Een kubus',
      body: `Een kubus heeft acht hoekpunten. Deel ze alle acht door hun diepte, trek de lijnen ertussen, en je hebt 3D.

Zet het perspectief eens uit, en weer aan. Schuif de kubus daarna heel dichtbij en heel ver weg. Wanneer zie je het verschil bijna niet meer?`,
      widget: { type: 'kubus', props: {} },
    },
    {
      kind: 'choice',
      question: 'Wanneer lijkt een kubus met perspectief bijna op een kubus zonder perspectief?',
      options: [
        { text: 'Als hij ver weg staat', correct: true, why: 'Dan is de achterkant naar verhouding bijna even ver als de voorkant. Delen door $100$ of door $102$ scheelt weinig.' },
        { text: 'Als hij dichtbij staat', why: 'Dan is het verschil juist het grootst. Daarom ziet je neus er op een selfie zo groot uit.' },
      ],
      explain: 'Tekenen **zonder** perspectief gebruik je voor bouwtekeningen en veel strategiespellen: daar wil je dat even grote dingen even groot blijven.',
    },
    {
      kind: 'learn',
      title: 'Draaien in 3D',
      body: `Een ding laten ronddraaien is niet moeilijker dan in 2D. Kies een **as**. De coördinaat langs die as blijft hetzelfde, en de andere twee draaien precies als vroeger.

Om de verticale as ($y$ blijft):

$$\\begin{aligned}x' &= x\\cos\\theta + z\\sin\\theta \\\\ z' &= -x\\sin\\theta + z\\cos\\theta\\end{aligned}$$

En een **camera** die beweegt? Die bestaat eigenlijk niet. Je schuift en draait de hele **wereld** de andere kant op.`,
    },
    {
      kind: 'choice',
      question: 'In een game loop je $2$ stappen naar **rechts**. Wat doet de computer met alle punten van de wereld?',
      options: [
        { text: 'Hij schuift ze $2$ naar links', correct: true, why: 'Voor het beeld maakt dat geen verschil. Net als in een trein: het landschap trekt langs.' },
        { text: 'Hij schuift ze $2$ naar rechts', why: 'Dan zou alles met je meelopen, en zou je niets zien veranderen.' },
        { text: 'Niets, alleen de camera beweegt', why: 'De berekening gaat ervan uit dat je oog altijd in $(0, 0, 0)$ zit.' },
      ],
      explain: 'Oog in de oorsprong, altijd. Dat maakt de deling $\\frac{x}{z}$ zo simpel.',
    },
    {
      kind: 'code',
      title: 'Van 3D naar 2D',
      body: 'Schrijf `projecteer(punt, afstand)`. Schuif het punt eerst `afstand` naar achteren (tel op bij $z$). Geef dan $\\left(\\frac{x}{z}, \\frac{y}{z}\\right)$. Ligt het punt niet **voor** je ($z \\le 0$), geef dan `None`.',
      lang: 'python',
      starter: `def projecteer(punt, afstand):
    x, y, z = punt
    return (x, y)

kubus = [(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
for hoek in kubus:
    print(hoek, projecteer(hoek, 4))
`,
      solution: `def projecteer(punt, afstand):
    x, y, z = punt
    z += afstand
    if z <= 0:
        return None
    return (x / z, y / z)

kubus = [(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)]
for hoek in kubus:
    print(hoek, projecteer(hoek, 4))
`,
      tests: [
        { name: 'een punt', code: 'assert_equal(projecteer((3, 6, 0), 3), (1.0, 2.0))' },
        { name: 'verder weg is kleiner', code: 'assert_equal(projecteer((1, 1, 1), 4), (0.2, 0.2))\nassert_equal(projecteer((1, 1, 1), 9), (0.1, 0.1))' },
        { name: 'achter je', code: 'assert_equal(projecteer((1, 1, -5), 4), None)\nassert_equal(projecteer((1, 1, -4), 4), None)' },
      ],
      hint: '`z += afstand`, dan de controle, en dan pas delen.',
      explain: 'Die controle is niet voor niets. Zonder dat verschijnen dingen achter je **ondersteboven** op het scherm, want een min gedeeld door een min draait alles om.',
    },
    {
      kind: 'learn',
      title: 'Wie staat vooraan?',
      body: `Twee dingen komen op dezelfde pixel uit. Welke zie je? De voorste, natuurlijk. Maar hoe weet de computer dat?

De oplossing is lomp en geweldig. Onthoud per pixel niet alleen de kleur, maar ook de **diepte**. Komt er iets nieuws op die pixel? Alleen tekenen als het **dichterbij** is dan wat er al stond.

Dit heet een **dieptebuffer** (*z-buffer*). De volgorde van tekenen maakt nu niets meer uit.`,
    },
    {
      kind: 'code',
      title: 'De dieptebuffer',
      body: 'We tekenen op één rij pixels. Elk stuk is `(begin, eind, diepte, letter)` en bedekt de pixels van `begin` tot en met `eind`. Schrijf `teken(breedte, stukken)`, die de rij als tekst geeft. Lege pixels zijn `"."`. Het dichtstbijzijnde stuk wint.',
      lang: 'python',
      starter: `def teken(breedte, stukken):
    kleur = ["."] * breedte
    diepte = [float("inf")] * breedte
    for begin, eind, d, letter in stukken:
        for x in range(begin, eind + 1):
            kleur[x] = letter
    return "".join(kleur)

print(teken(10, [(1, 5, 2, "A"), (4, 8, 7, "B")]))
`,
      solution: `def teken(breedte, stukken):
    kleur = ["."] * breedte
    diepte = [float("inf")] * breedte
    for begin, eind, d, letter in stukken:
        for x in range(begin, eind + 1):
            if d < diepte[x]:
                diepte[x] = d
                kleur[x] = letter
    return "".join(kleur)

print(teken(10, [(1, 5, 2, "A"), (4, 8, 7, "B")]))
`,
      tests: [
        { name: 'A staat voor B', code: 'assert_equal(teken(10, [(1, 5, 2, "A"), (4, 8, 7, "B")]), ".AAAAABBB.")' },
        { name: 'andere volgorde, zelfde beeld', code: 'assert_equal(teken(10, [(4, 8, 7, "B"), (1, 5, 2, "A")]), ".AAAAABBB.")' },
        { name: 'drie op een rij', code: 'assert_equal(teken(7, [(0, 6, 9, "c"), (1, 5, 5, "b"), (2, 4, 1, "a")]), "cbaaabc")\nassert_equal(teken(7, [(2, 4, 1, "a"), (1, 5, 5, "b"), (0, 6, 9, "c")]), "cbaaabc")' },
      ],
      hint: 'Kleur alleen als `d < diepte[x]`. Vergeet niet om dan ook `diepte[x]` bij te werken.',
      explain: 'Bijna elke 3D-game werkt zo. Het kost extra geheugen, maar je hoeft nooit iets te sorteren.',
    },
    {
      kind: 'order',
      question: 'Zet de lopende band van een 3D-game op volgorde.',
      items: [
        'Zet elk ding op zijn plek in de wereld (schalen, draaien, schuiven).',
        'Schuif en draai de hele wereld, zodat je oog in de oorsprong zit.',
        'Deel $x$ en $y$ door de diepte.',
        'Bepaal welke pixels in elke driehoek liggen.',
        'Houd per pixel het dichtstbijzijnde over, en geef het een kleur.',
      ],
      explain: 'Dit gebeurt $60$ keer per seconde of vaker. De enige stap die we nog missen is die laatste: welke **kleur**?',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Perspectief is **delen door de diepte**: $(x, y, z) \\to \\left(\\frac{x}{z}, \\frac{y}{z}\\right)$.
- Evenwijdige lijnen lopen vanzelf naar een **verdwijnpunt**.
- Je oog zit altijd in de oorsprong. De wereld beweegt.
- Een **dieptebuffer** onthoudt per pixel wat het dichtst bij is.`,
    },
  ],
};

const licht: Lesson = {
  id: 'cg-licht',
  title: 'Licht en schaduw',
  summary: 'Het inproduct bepaalt hoe fel een vlak oplicht.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een bol of een stip?',
      body: `Kleur een bol overal even rood, en je ziet een platte schijf. Pas als er licht op valt, zie je dat hij rond is.

Druk de knoppen een voor een in en kijk wat elk stukje toevoegt. In deze les bouwen we ze na.`,
      widget: { type: 'bollicht', props: {} },
    },
    {
      kind: 'learn',
      title: 'Recht of schuin',
      body: `Waarom is het 's middags warmer dan 's avonds? De zon staat hoger. Dezelfde bundel licht valt dan op een kleiner stukje grond.

Draai de lamp hieronder schuin. De bundel blijft even breed, maar de vlek op het vlak wordt groter. Hetzelfde licht over een groter stuk: dus **minder fel**.`,
      widget: { type: 'invalshoek', props: {} },
    },
    {
      kind: 'learn',
      title: 'De cosinus',
      body: `De pijl die loodrecht op een vlak staat heet de **normaal**. Is $\\theta$ de hoek tussen de normaal en de richting naar de lamp, dan is de felheid precies

$$\\cos\\theta$$

Recht erop is $\\cos 0° = 1$: vol licht. Langs het vlak scheren is $\\cos 90° = 0$: geen licht. Deze regel is van Johann Lambert, uit $1760$.`,
    },
    {
      kind: 'input',
      question: 'Het licht valt in onder een hoek van $60°$ met de normaal. Hoe groot is de felheid?',
      mode: 'number',
      answer: 0.5,
      explain: '$\\cos 60° = 0{,}5$. Half zo fel als recht erop.',
    },
    {
      kind: 'learn',
      title: 'Zonder hoeken',
      body: `Hoeken uitrekenen is gedoe. Gelukkig kennen we het **inproduct**. Hebben de normaal $n$ en de lichtrichting $l$ allebei lengte $1$, dan is

$$\\cos\\theta = n \\cdot l = n_x l_x + n_y l_y + n_z l_z$$

Drie keer vermenigvuldigen, twee keer optellen. Dit ene sommetje is misschien wel het meest uitgerekende van de hele computerwereld.`,
    },
    {
      kind: 'input',
      question: 'Een vloer heeft normaal $n = (0, 1, 0)$. De lamp staat in de richting $l = (0{,}6;\\ 0{,}8;\\ 0)$. Hoe fel is de vloer?',
      mode: 'number',
      answer: 0.8,
      explain: '$0 \\cdot 0{,}6 + 1 \\cdot 0{,}8 + 0 \\cdot 0 = 0{,}8$.',
    },
    {
      kind: 'choice',
      question: 'Bij een ander vlak komt er $n \\cdot l = -0{,}3$ uit. Wat betekent dat?',
      options: [
        { text: 'De lamp staat achter het vlak, dus er valt geen licht op', correct: true, why: 'De hoek is groter dan $90°$. We maken er $0$ van.' },
        { text: 'Het vlak geeft $0{,}3$ donker licht', why: 'Donker licht bestaat niet. Een negatieve felheid heeft geen betekenis.' },
        { text: 'Er is een rekenfout gemaakt', why: 'Dit komt juist heel vaak voor: elke bol heeft een kant die van de lamp af ligt.' },
      ],
      explain: 'Daarom staat er in elk programma $\\max(0,\\, n \\cdot l)$.',
    },
    {
      kind: 'learn',
      title: 'De normaal van een bol',
      body: `Bij een vloer wijst de normaal overal omhoog. Bij een bol is hij op elke plek anders: hij wijst **van het middelpunt af**.

Trek dus het middelpunt $C$ van het punt $P$ af, en deel door de straal. Dan is de lengte precies $1$:

$$n = \\frac{P - C}{r}$$`,
    },
    {
      kind: 'input',
      question: 'Een bol heeft middelpunt $(0, 0, 0)$ en straal $2$. Het punt $(1{,}2;\\ 1{,}6;\\ 0)$ ligt erop. Wat is de **$y$** van de normaal?',
      mode: 'number',
      answer: 0.8,
      explain: '$\\frac{1{,}6 - 0}{2} = 0{,}8$. De hele normaal is $(0{,}6;\\ 0{,}8;\\ 0)$, en die heeft inderdaad lengte $1$.',
    },
    {
      kind: 'learn',
      title: 'Licht uit de kamer',
      body: `Met alleen de lamp is de achterkant van de bol pikdonker. In een echte kamer is dat niet zo: licht kaatst tegen de muren en komt overal een beetje.

Dat precies uitrekenen is heel veel werk. De goedkope truc: geef alles alvast een beetje **omgevingslicht**, bijvoorbeeld $0{,}1$.

$$\\text{felheid} = 0{,}1 + 0{,}9 \\cdot \\max(0,\\, n \\cdot l)$$

Zo blijft het totaal altijd tussen $0{,}1$ en $1$.`,
    },
    {
      kind: 'code',
      title: 'Hoe fel is het hier?',
      body: 'Schrijf `felheid(n, l, omgeving)`. De vectoren zijn drietallen, maar hebben misschien nog **geen** lengte $1$: maak daar dus eerst eenheidsvectoren van met `eenheid`. Gebruik dan de formule, met `omgeving` in plaats van $0{,}1$.',
      lang: 'python',
      starter: `from math import sqrt

def eenheid(v):
    return v

def felheid(n, l, omgeving):
    return 1

print(felheid((0, 2, 0), (3, 4, 0), 0.1))
`,
      solution: `from math import sqrt

def eenheid(v):
    lengte = sqrt(sum(c * c for c in v))
    return tuple(c / lengte for c in v)

def felheid(n, l, omgeving):
    n, l = eenheid(n), eenheid(l)
    inproduct = sum(a * b for a, b in zip(n, l))
    return omgeving + (1 - omgeving) * max(0, inproduct)

print(felheid((0, 2, 0), (3, 4, 0), 0.1))
`,
      tests: [
        { name: 'eenheidsvector', code: 'assert_equal(eenheid((3, 4, 0)), (0.6, 0.8, 0.0))' },
        { name: 'recht erop', code: 'assert_equal(felheid((0, 1, 0), (0, 5, 0), 0), 1.0)' },
        { name: 'schuin', code: 'assert_equal(round(felheid((0, 2, 0), (3, 4, 0), 0.1), 6), 0.82)' },
        { name: 'achter het vlak', code: 'assert_equal(felheid((0, 1, 0), (0, -1, 0), 0.1), 0.1)' },
      ],
      hint: 'De lengte is `sqrt(x*x + y*y + z*z)`. Deel elk getal door de lengte.',
      explain: 'Vermenigvuldig rood, groen en blauw met dit getal, en je pixel heeft licht.',
    },
    {
      kind: 'learn',
      title: 'Glans',
      body: `Een gepoetste appel heeft een wit vlekje. Daar kaatst de lamp bijna recht in je oog.

Bereken in welke richting het licht **terugkaatst**, en vergelijk die met de richting naar je oog. Hoe beter ze kloppen, hoe witter. Bui Tuong Phong bedacht in de jaren zeventig om die overeenkomst tot een **hoge macht** te verheffen. Dan blijft er alleen een klein, scherp vlekje over.

Zet "+ glans" aan en schuif aan "hoe glad".`,
      widget: { type: 'bollicht', props: { k0: 3 } },
    },
    {
      kind: 'choice',
      question: 'De overeenkomst is ergens $0{,}9$. Wat gebeurt er als je de macht verhoogt van $2$ naar $50$?',
      options: [
        { text: 'De glans op die plek verdwijnt bijna, dus het vlekje wordt kleiner', correct: true, why: '$0{,}9^2 = 0{,}81$, maar $0{,}9^{50} \\approx 0{,}005$. Alleen waar het bijna precies $1$ is, blijft er iets over.' },
        { text: 'De glans wordt overal sterker', why: 'Machten van een getal onder de $1$ worden juist kleiner.' },
        { text: 'Er verandert niets', why: 'Reken na: $0{,}81$ tegen $0{,}005$.' },
      ],
      explain: 'Een lage macht lijkt op rubber, een hoge macht op gepolijst metaal.',
    },
    {
      kind: 'input',
      question: 'Licht van een lampje spreidt zich uit. Sta je $3$ keer zo ver weg, dan wordt het over een $9$ keer zo groot vlak verdeeld. Hoe fel is het nog, vergeleken met eerst? Geef een breuk of een kommagetal.',
      mode: 'number',
      answer: '1/9',
      tolerance: 0.02,
      explain: '$\\frac{1}{3^2} = \\frac{1}{9}$. Dit is de **kwadratenwet**. Hij geldt ook voor geluid en zwaartekracht.',
    },
    {
      kind: 'learn',
      title: 'Schaduw',
      body: `Tot nu toe keken we alleen of een vlak naar de lamp **toe** staat. Maar er kan ook iets **tussen** staan.

De vraag is eigenlijk heel gewoon: ga in gedachten op het punt staan en kijk naar de lamp. Zie je hem? Dan is er licht. Zit er iets voor? Dan sta je in de schaduw, en telt alleen het omgevingslicht.

Hoe je "kijken" programmeert, is precies waar de laatste les over gaat.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **normaal** staat loodrecht op een vlak. Bij een bol wijst hij van het midden af.
- De felheid is $\\max(0,\\, n \\cdot l)$: het inproduct van twee eenheidsvectoren.
- Een beetje **omgevingslicht** voorkomt pikdonkere kanten.
- **Glans** is terugkaatsing tot een hoge macht.
- Licht neemt af met het **kwadraat** van de afstand.`,
    },
  ],
};

const raytracer: Lesson = {
  id: 'cg-raytracer',
  title: 'Een raytracer',
  summary: 'Een straal door elke pixel sturen en kijken wat hij raakt.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Het licht achterstevoren',
      body: `In het echt vertrekt licht bij een lamp, kaatst tegen dingen, en een heel klein beetje belandt in je oog.

Een **raytracer** draait dat om. Hij stuurt door elke pixel een straal **vanuit je oog** de wereld in, en kijkt wat die raakt. Dit plaatje wordt nu op jouw apparaat berekend. Speel ermee, en maak de scherpte ook eens laag.`,
      widget: { type: 'raytracer', props: {} },
    },
    {
      kind: 'choice',
      question: 'Waarom volgen we het licht niet gewoon van lamp naar oog?',
      options: [
        { text: 'Bijna al dat licht komt nooit in je oog terecht', correct: true, why: 'Je zou miljarden stralen uitrekenen voor één pixel. Achterstevoren is elke straal raak.' },
        { text: 'Omdat licht in het echt ook uit je ogen komt', why: 'Dat dachten sommige oude Grieken. Het is niet zo.' },
        { text: 'Omdat het andersom een spiegelbeeld geeft', why: 'De weg van het licht is in beide richtingen hetzelfde.' },
      ],
      explain: 'Het pad van een lichtstraal werkt twee kanten op. Daarom mag je het omdraaien.',
    },
    {
      kind: 'learn',
      title: 'Een straal als formule',
      body: `Een straal begint in je oog $O$ en gaat in richting $D$. Loop $t$ stappen, en je bent op

$$P = O + t \\cdot D$$

Zit je oog in $(0, 0, 0)$ en is $D = (1, 2, 2)$, dan ben je na $t = 2$ in $(2, 4, 4)$. Een kleine $t$ is dichtbij, een grote ver weg, en een negatieve $t$ ligt achter je.`,
    },
    {
      kind: 'input',
      question: '$O = (0, 1, 0)$ en $D = (1, 2, 2)$. Wat is de **$y$** van het punt bij $t = 3$?',
      mode: 'number',
      answer: 7,
      explain: '$1 + 3 \\cdot 2 = 7$.',
    },
    {
      kind: 'learn',
      title: 'Raakt hij de bol?',
      body: `Een punt ligt op de bol als zijn afstand tot het middelpunt precies $r$ is. Zoek dus de $t$ waarvoor dat klopt.

Draai aan de straal. Hij gaat door de bol heen (twee punten), scheert erlangs (één punt), of mist hem (geen punt). Dat ken je van de **kwadratische vergelijking**: twee, één of nul oplossingen. En de grens zit bij het getal onder de wortel.`,
      widget: { type: 'straalbol', props: {} },
    },
    {
      kind: 'learn',
      title: 'De formule',
      body: `Neem het oog in de oorsprong en zorg dat $D$ lengte $1$ heeft. Schrijf $b = D \\cdot C$. Dat is hoever je moet lopen tot je het **dichtst** bij het middelpunt bent. Dan:

$$t = b \\pm \\sqrt{b^2 - |C|^2 + r^2}$$

- Onder de wortel negatief: **mis**.
- Anders: de **kleinste** $t$ die groter dan $0$ is. Dat is de voorkant van de bol.`,
    },
    {
      kind: 'input',
      question: 'Een bol met straal $2$ heeft middelpunt $C = (0, 0, 5)$. Je kijkt recht vooruit: $D = (0, 0, 1)$. Bij welke $t$ raak je hem het eerst?',
      mode: 'number',
      answer: 3,
      explain: '$b = 5$, en onder de wortel staat $25 - 25 + 4 = 4$. Dus $t = 5 \\pm 2$: eerst $3$, en aan de achterkant $7$.',
    },
    {
      kind: 'code',
      title: 'Raak of mis',
      body: 'Schrijf `raak(D, C, r)` met het oog in de oorsprong en $|D| = 1$. Geef de kleinste $t$ die groter dan $0$ is, of `None` als de straal mist.',
      lang: 'python',
      starter: `from math import sqrt

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def raak(D, C, r):
    return None

print(raak((0, 0, 1), (0, 0, 5), 2))
`,
      solution: `from math import sqrt

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def raak(D, C, r):
    b = dot(D, C)
    onder = b * b - dot(C, C) + r * r
    if onder < 0:
        return None
    for t in (b - sqrt(onder), b + sqrt(onder)):
        if t > 0:
            return t
    return None

print(raak((0, 0, 1), (0, 0, 5), 2))
`,
      tests: [
        { name: 'recht erop', code: 'assert_equal(raak((0, 0, 1), (0, 0, 5), 2), 3.0)' },
        { name: 'ernaast', code: 'assert_equal(raak((0, 0, 1), (4, 0, 5), 2), None)' },
        { name: 'schuin', code: 'assert_equal(raak((0.6, 0.8, 0), (3, 4, 0), 1), 4.0)' },
        { name: 'achter je', code: 'assert_equal(raak((0, 0, 1), (0, 0, -5), 2), None)' },
        { name: 'je zit in de bol', code: 'assert_equal(raak((0, 0, 1), (0, 0, 0), 2), 2.0)' },
      ],
      hint: 'Probeer eerst `b - sqrt(onder)`. Is die niet positief, dan `b + sqrt(onder)`. Is die het ook niet, dan `None`.',
      explain: 'Het hart van een raytracer is tien regels.',
    },
    {
      kind: 'learn',
      title: 'Wat je per pixel doet',
      body: `Nu komt alles bij elkaar. Voor elke pixel:

1. Maak de **straal** door die pixel.
2. Bereken $t$ voor **elk** ding, en houd de kleinste over.
3. Bereken het punt $P$ en de **normaal**.
4. Stuur een tweede straal van $P$ naar de **lamp**. Zit er iets tussen? Dan schaduw.
5. Zo niet: felheid is $\\max(0,\\, n \\cdot l)$.
6. Glimt het? Stuur een straal in de **gekaatste** richting, en meng de kleur die je daar vindt.`,
    },
    {
      kind: 'code',
      title: 'Een bol van letters',
      body: 'We tekenen met letters: donker is `.`, licht is `@`. De bol staat er al, maar is nog plat. Bereken in `beeld` het raakpunt $P = t \\cdot D$, dan de normaal $\\frac{P - C}{r}$, en dan de felheid $\\max(0,\\, n \\cdot l)$ met de richting `LAMP`. Geef die aan `teken`.',
      lang: 'python',
      starter: `from math import sqrt

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def eenheid(v):
    n = sqrt(dot(v, v))
    return tuple(c / n for c in v)

def raak(D, C, r):
    b = dot(D, C)
    onder = b * b - dot(C, C) + r * r
    return b - sqrt(onder) if onder >= 0 else None

def teken(f):
    return ".:-=+*#%@"[min(8, int(f * 9))]

C, R = (0, 0, 4), 1.1
LAMP = eenheid((-1, 1, -1))      # links, boven, aan jouw kant

def beeld(n):
    rijen = []
    for i in range(n):
        rij = ""
        for j in range(2 * n):
            x, y = (j + 0.5) / n - 1, 1 - (i + 0.5) / n * 2
            D = eenheid((x, y, 3))
            t = raak(D, C, R)
            if t is None:
                rij += " "
            else:
                rij += teken(1)      # hier moet licht komen
        rijen.append(rij)
    return rijen

print("\\n".join(beeld(16)))
`,
      solution: `from math import sqrt

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def eenheid(v):
    n = sqrt(dot(v, v))
    return tuple(c / n for c in v)

def raak(D, C, r):
    b = dot(D, C)
    onder = b * b - dot(C, C) + r * r
    return b - sqrt(onder) if onder >= 0 else None

def teken(f):
    return ".:-=+*#%@"[min(8, int(f * 9))]

C, R = (0, 0, 4), 1.1
LAMP = eenheid((-1, 1, -1))      # links, boven, aan jouw kant

def beeld(n):
    rijen = []
    for i in range(n):
        rij = ""
        for j in range(2 * n):
            x, y = (j + 0.5) / n - 1, 1 - (i + 0.5) / n * 2
            D = eenheid((x, y, 3))
            t = raak(D, C, R)
            if t is None:
                rij += " "
            else:
                P = tuple(t * d for d in D)
                normaal = tuple((p - c) / R for p, c in zip(P, C))
                rij += teken(max(0, dot(normaal, LAMP)))
        rijen.append(rij)
    return rijen

print("\\n".join(beeld(16)))
`,
      tests: [
        { name: 'de vorm blijft', code: 'b = beeld(16)\nassert_equal(len(b), 16)\nassert_equal(set(len(r) for r in b), {32})\nassert_equal(b[0][0], " ")\nassert b[8][16] != " "' },
        { name: 'linksboven is het lichtst', code: 'b = beeld(16)\nlicht = lambda i, j: ".:-=+*#%@".index(b[i][j])\nassert licht(4, 11) >= 7' },
        { name: 'rechtsonder is het donker', code: 'b = beeld(16)\nassert_equal(b[12][21], ".")' },
      ],
      hint: '`P = tuple(t * d for d in D)`, en `normaal = tuple((p - c) / R for p, c in zip(P, C))`.',
      explain: 'Een bol met licht, uitgerekend in een paar honderd stralen. Verander `LAMP` en kijk wat er gebeurt.',
    },
    {
      kind: 'choice',
      question: 'Zet in de figuur "+ spiegeling" aan en uit. In de zilveren bol zie je de andere bollen. Wat moet een straal daarvoor doen?',
      widget: { type: 'raytracer', props: { s0: 2 } },
      options: [
        { text: 'Doorgaan: vanaf het raakpunt gaat er een nieuwe straal in de gekaatste richting', correct: true, why: 'En die doet precies hetzelfde als de eerste. De functie roept zichzelf aan.' },
        { text: 'Niets, de computer plakt er een foto op', why: 'Schuif de lamp: de spiegeling verandert gewoon mee.' },
      ],
      explain: 'Dit is **recursie**. Turner Whitted liet het in $1980$ voor het eerst zien. Twee spiegels tegenover elkaar kaatsen eindeloos, dus je stopt na een vast aantal keer. Deze figuur doet er hoogstens drie.',
    },
    {
      kind: 'input',
      question: 'Een scherm van $1920$ bij $1080$, met $60$ beelden per seconde. Hoeveel **miljoen** stralen uit je oog zijn dat per seconde? Rond af op een heel getal.',
      mode: 'number',
      answer: 124,
      tolerance: 0.005,
      unit: 'miljoen',
      explain: '$1920 \\cdot 1080 \\cdot 60 \\approx 124$ miljoen. Plus schaduwstralen, plus spiegelingen. Daarom kunnen games dit pas sinds een paar jaar, met speciale chips.',
    },
    {
      kind: 'learn',
      title: 'Naar de bioscoop',
      body: `Echt licht kaatst alle kanten op, van muur naar vloer naar gezicht. Films rekenen dat na door per pixel **honderden** stralen in willekeurige richtingen te sturen, en het gemiddelde te nemen.

Dat is Monte Carlo. En het heeft dezelfde kwaal: te weinig stralen geeft **ruis**, een korrelig beeld. Eén filmbeeld kan daardoor uren rekenen kosten.

Wiskunde, natuurkunde en toeval, samen in één plaatje.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een raytracer stuurt stralen $P = O + tD$ **vanuit je oog**.
- Straal tegen bol is een kwadratische vergelijking. De kleinste positieve $t$ is wat je ziet.
- Een straal naar de lamp geeft **schaduw**, een gekaatste straal geeft **spiegeling**.
- Hoe meer stralen, hoe echter. En hoe langer het duurt.

Je begon met één vakje en een getal. Nu weet je hoe daar een hele wereld uit komt.`,
    },
  ],
};

export const graphics: Course = {
  id: 'graphics',
  track: 'code',
  title: 'Computergraphics: van pixel tot 3D',
  tagline: 'Hoe een computer met alleen getallen een driedimensionale wereld op je scherm tovert.',
  description: 'Elke game, film en kaartapp rekent met vectoren en matrices. Je begint bij één pixel en een kleur, tekent lijnen en vormen, draait en schaalt ze met matrices, brengt 3D terug naar een plat scherm met perspectief, en schrijft tot slot een kleine raytracer die licht en schaduw uitrekent.',
  level: 'midden',
  art: 'cube',
  prereq: ['lineaire-algebra', 'python'],
  lessons: [pixels, lijnen, transformaties, perspectief, licht, raytracer],
};
