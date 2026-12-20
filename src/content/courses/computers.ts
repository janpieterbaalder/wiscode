import type { Course } from '../../types';

export const computers: Course = {
  id: 'computers',
  track: 'code',
  title: 'Hoe een computer rekent',
  tagline: 'Bits, negatieve getallen, kommagetallen en logische poorten — van schakelaar tot optelmachine.',
  description: 'Waarom geeft $0{,}1 + 0{,}2$ in bijna elke programmeertaal $0{,}30000000000000004$? Waarom sprong de YouTube-teller van Gangnam Style ooit bijna uit zijn voegen? In deze cursus daal je af naar de bodem van de computer: hoe getallen in bits worden opgeslagen, hoe negatieve en gebroken getallen werken, en hoe je met een handvol logische poorten een rekenmachine bouwt.',
  level: 'basis',
  art: 'bits',
  lessons: [
    {
      id: 'co-binair',
      title: 'Binair en hexadecimaal',
      summary: 'Tellen met alleen nullen en enen.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Plaatswaarde',
          body: `In ons tientallig stelsel is elke positie tien keer zoveel waard als de positie rechts ervan: $347 = 3 \\cdot 100 + 4 \\cdot 10 + 7 \\cdot 1$.

Een computer werkt met schakelaars die aan of uit staan, dus met twee cijfers: $0$ en $1$. In het **binaire** stelsel is elke positie **twee** keer zoveel waard:

$$1011_2 = 1 \\cdot 8 + 0 \\cdot 4 + 1 \\cdot 2 + 1 \\cdot 1 = 11.$$

Eén binair cijfer heet een **bit**; acht bits vormen een **byte**. Tik op de bits hieronder.`,
          widget: { type: 'bits', props: { n: 8, signed0: false, start: 89 } },
        },
        {
          kind: 'input',
          question: 'Wat is $101101_2$ in het tientallig stelsel?',
          mode: 'number',
          answer: 45,
          explain: '$32 + 8 + 4 + 1 = 45$.',
        },
        {
          kind: 'input',
          question: 'Wat is het grootste getal dat in één byte (8 bits, zonder teken) past?',
          mode: 'number',
          answer: 255,
          explain: '$11111111_2 = 2^8 - 1 = 255$. Met $n$ bits kun je $2^n$ verschillende waarden maken: $0$ tot en met $2^n - 1$.',
        },
        {
          kind: 'learn',
          title: 'Van decimaal naar binair',
          body: `Deel herhaald door $2$ en noteer de resten. Lees de resten van **onder naar boven**. Voor $13$:

$$\\begin{aligned} 13 &= 2 \\cdot 6 + \\mathbf 1 \\\\ 6 &= 2 \\cdot 3 + \\mathbf 0 \\\\ 3 &= 2 \\cdot 1 + \\mathbf 1 \\\\ 1 &= 2 \\cdot 0 + \\mathbf 1 \\end{aligned} \\qquad\\Rightarrow\\qquad 13 = 1101_2.$$

**Hexadecimaal** (grondtal $16$) gebruikt de cijfers $0$–$9$ en $A$–$F$. Eén hexcijfer is precies vier bits, dus het is een compacte schrijfwijze voor binaire data. De rode kleur van deze app is \`#E4002B\`: rood $= \\text{E4}_{16} = 228$, groen $= 0$, blauw $= \\text{2B}_{16} = 43$.`,
        },
        {
          kind: 'input',
          question: 'Wat is $\\text{2A}_{16}$ in het tientallig stelsel?',
          mode: 'number',
          answer: 42,
          explain: '$2 \\cdot 16 + 10 = 42$.',
        },
        {
          kind: 'code',
          title: 'Zelf omrekenen',
          body: 'Schrijf `naar_binair(n)` die een niet-negatief geheel getal omzet naar een string van nullen en enen, en `van_binair(s)` die het omgekeerde doet. Gebruik niet de ingebouwde `bin` of `int(s, 2)`.',
          lang: 'python',
          starter: `def naar_binair(n):
    return ""

def van_binair(s):
    return 0
`,
          solution: `def naar_binair(n):
    if n == 0:
        return "0"
    cijfers = ""
    while n > 0:
        cijfers = str(n % 2) + cijfers
        n //= 2
    return cijfers

def van_binair(s):
    waarde = 0
    for c in s:
        waarde = 2 * waarde + int(c)
    return waarde
`,
          tests: [
            { name: '13 → 1101', code: 'assert_equal(naar_binair(13), "1101")' },
            { name: '0 → 0', code: 'assert_equal(naar_binair(0), "0")' },
            { name: '255 → acht enen', code: 'assert_equal(naar_binair(255), "11111111")' },
            { name: '101101 → 45', code: 'assert_equal(van_binair("101101"), 45)' },
            { name: 'heen en terug', code: 'assert all(van_binair(naar_binair(k)) == k for k in range(1000))' },
          ],
          hint: 'In `van_binair`: elk nieuw cijfer schuift de vorige waarde één positie op, dus `waarde = 2 * waarde + cijfer`.',
          explain: 'Die laatste truc heet de **regel van Horner**: zo evalueer je elke veelterm met zo min mogelijk vermenigvuldigingen.',
        },
      ],
    },
    {
      id: 'co-negatief',
      title: 'Negatieve getallen',
      summary: "Two's complement: waarom −1 uit allemaal enen bestaat.",
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Een minteken in bits',
          body: `Het simpelste idee: gebruik het linkerbit als minteken. Maar dan heb je twee nullen ($+0$ en $-0$), en de gewone optelschakeling geeft verkeerde antwoorden.

Vrijwel elke computer gebruikt daarom **two's complement**: het linkerbit telt niet als $+2^{n-1}$ maar als $-2^{n-1}$. Bij 8 bits:

$$11111111_2 = -128 + 127 = -1,$$

want de zeven andere bits zijn samen $64 + 32 + \\cdots + 1 = 127$.

Zet de schakelaar op *two's complement* en speel met de bits.`,
          widget: { type: 'bits', props: { n: 8, signed0: true, start: 251 } },
        },
        {
          kind: 'input',
          question: "Wat is het kleinste getal dat in 8 bits two's complement past?",
          mode: 'number',
          answer: -128,
          explain: '$10000000_2 = -128$. Het bereik is $-128$ tot en met $127$: er is één negatief getal meer dan positief, omdat $0$ bij de "positieve" helft hoort.',
        },
        {
          kind: 'learn',
          title: 'Tegengestelde nemen: inverteren plus één',
          body: `Om $-x$ te vinden draai je alle bits om en tel je $1$ op. Waarom? Een getal plus zijn omgedraaide versie geeft altijd allemaal enen:

$$x + \\bar x = 11111111_2 = -1 \\qquad\\Rightarrow\\qquad -x = \\bar x + 1.$$

Het mooie van two's complement: optellen en aftrekken werken met **precies dezelfde schakeling** als voor getallen zonder teken. De processor hoeft het verschil niet eens te weten.`,
        },
        {
          kind: 'input',
          question: 'Hoe schrijf je $-5$ in 8 bits two\'s complement? (Typ acht nullen en enen.)',
          mode: 'text',
          answer: ['11111011'],
          placeholder: '8 bits',
          hint: '$5 = 00000101_2$. Draai alle bits om en tel er $1$ bij op.',
          explain: '$00000101 \\to 11111010 \\to 11111011$. Controle: $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -5$.',
        },
        {
          kind: 'learn',
          title: 'Overloop',
          body: `Wat gebeurt er als je bij $127$ (in 8 bits) $1$ optelt? $01111111 + 1 = 10000000$, en dat is $-128$. Het getal "loopt over" en springt naar de andere kant, zoals een kilometerteller.

Dat heeft echte gevolgen gehad:

- In 1996 explodeerde de eerste Ariane 5-raket 37 seconden na de start, onder meer doordat een te grote snelheidswaarde werd omgezet naar een 16-bits geheel getal.
- In 2014 moest YouTube zijn teller aanpassen omdat *Gangnam Style* bijna meer dan $2^{31} - 1$ keer bekeken was.
- Veel systemen tellen de tijd als seconden sinds 1 januari 1970 in een 32-bits getal met teken. Dat loopt over op 19 januari 2038.`,
        },
        {
          kind: 'input',
          question: "Wat is het grootste getal in 32 bits two's complement? (Een uitdrukking als `2^31 - 1` mag ook.)",
          mode: 'number',
          answer: 2147483647,
          tolerance: 0.5,
          explain: '$2^{31} - 1 = 2\\,147\\,483\\,647$: iets meer dan twee miljard.',
        },
        {
          kind: 'code',
          title: 'Rekenen als een 8-bitsprocessor',
          body: `Schrijf in JavaScript:

- \`alsSigned8(b)\`: interpreteer een byte \`b\` ($0$–$255$) als getal in two's complement ($-128$–$127$);
- \`optellen8(a, b)\`: tel twee 8-bitsgetallen met teken op zoals een 8-bitsprocessor dat doet, inclusief overloop.`,
          lang: 'javascript',
          starter: `function alsSigned8(b) {
  return b;
}

function optellen8(a, b) {
  return a + b;
}
`,
          solution: `function alsSigned8(b) {
  return b >= 128 ? b - 256 : b;
}

function optellen8(a, b) {
  const som = (a + b) & 0xff;   // houd alleen de laagste 8 bits
  return alsSigned8(som);
}
`,
          tests: [
            { name: '255 → −1', code: 'assertEqual(alsSigned8(255), -1);' },
            { name: '128 → −128 en 127 → 127', code: 'assertEqual(alsSigned8(128), -128); assertEqual(alsSigned8(127), 127);' },
            { name: '127 + 1 loopt over', code: 'assertEqual(optellen8(127, 1), -128);' },
            { name: '−100 + −100 loopt over', code: 'assertEqual(optellen8(-100, -100), 56);' },
            { name: 'gewone som', code: 'assertEqual(optellen8(-5, 3), -2);' },
          ],
          hint: '`x & 0xff` houdt de laagste 8 bits van `x` over, ook als `x` negatief is.',
          explain: 'Een kortere truc die je in echte code tegenkomt: `(x << 24) >> 24` schuift de 8 bits naar links en met behoud van teken weer terug.',
        },
      ],
    },
    {
      id: 'co-float',
      title: 'Kommagetallen',
      summary: 'Waarom $0{,}1 + 0{,}2 \\neq 0{,}3$, en hoe je daarmee omgaat.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Een beroemde verrassing',
          body: `Typ in vrijwel elke programmeertaal \`0.1 + 0.2\` en je krijgt \`0.30000000000000004\`. Is de computer kapot?

Nee. Het getal $0{,}1$ is in het binaire stelsel een **oneindig repeterende breuk**, net zoals $\\tfrac13 = 0{,}333\\ldots$ dat decimaal is:

$$0{,}1 = 0{,}0\\overline{0011}_2.$$

Met een eindig aantal bits moet de computer afronden. Hieronder zie je welk getal er **echt** wordt opgeslagen als je $0{,}1$ typt.`,
          widget: { type: 'float', props: { start: '0.1' } },
        },
        {
          kind: 'learn',
          title: 'Wetenschappelijke notatie in bits',
          body: `Een **double** (IEEE 754, 64 bits) slaat een getal op als

$$(-1)^s \\times 1{,}m_2 \\times 2^{e - 1023},$$

met $1$ tekenbit $s$, $11$ bits exponent $e$ en $52$ bits mantisse $m$. Dat geeft ongeveer $15$ à $17$ significante decimalen, en een bereik van ongeveer $10^{-308}$ tot $10^{308}$.

De afstand tussen $1$ en het eerstvolgende getal is $2^{-52} \\approx 2{,}2 \\cdot 10^{-16}$, de **machine-epsilon**. Elke bewerking kan een relatieve fout van die orde introduceren.`,
        },
        {
          kind: 'choice',
          question: 'Welk getal kan **exact** als double worden opgeslagen?',
          options: [
            { text: '$0{,}375$', correct: true, why: '$0{,}375 = \\tfrac38 = 0{,}011_2$: de noemer is een macht van $2$.' },
            { text: '$0{,}1$', why: '$\\tfrac1{10}$ heeft een factor $5$ in de noemer: binair repeterend.' },
            { text: '$\\tfrac13$', why: 'Repeterend in elk stelsel waarvan het grondtal geen factor $3$ bevat.' },
          ],
          explain: 'Een breuk is binair eindig precies als de noemer (na vereenvoudigen) een macht van $2$ is. Daarom rekenen banken met gehele centen, niet met kommagetallen.',
        },
        {
          kind: 'choice',
          question: 'In JavaScript zijn alle getallen doubles. Wat geeft `2 ** 53 + 1 === 2 ** 53`?',
          options: [
            { text: '`true`', correct: true, why: 'Boven $2^{53}$ is de afstand tussen opeenvolgende doubles $2$. Het getal $2^{53} + 1$ bestaat niet en wordt afgerond naar $2^{53}$.' },
            { text: '`false`', why: 'Probeer het in het Lab!' },
          ],
          explain: 'Daarom bestaat `Number.MAX_SAFE_INTEGER` $= 2^{53} - 1$, en heeft JavaScript `BigInt` voor grotere gehele getallen.',
        },
        {
          kind: 'learn',
          title: 'Vergelijk nooit met ==',
          body: `Twee berekeningen die wiskundig hetzelfde zijn, kunnen in de laatste bits verschillen. Test daarom op **bijna gelijk**:

$$|a - b| \\leq \\varepsilon \\cdot \\max(|a|, |b|).$$

En wees voorzichtig met het aftrekken van bijna gelijke getallen (**catastrofale annulering**): de voorste cijfers vallen weg en alleen de afrondingsfouten blijven over. Een klassiek geval is de abc-formule voor $x^2 - 10^8 x + 1 = 0$: de kleine wortel is ongeveer $10^{-8}$, maar de schoolformule geeft $7{,}45 \\cdot 10^{-9}$ — een fout van $25\\%$.`,
        },
        {
          kind: 'code',
          title: 'Optellen zonder fouten op te stapelen',
          body: `Tel je een miljoen keer $0{,}1$ op, dan stapelen de afrondingsfouten zich op tot ongeveer $10^{-6}$. William Kahan bedacht in 1965 een truc: houd een **correctieterm** \`c\` bij voor wat er bij elke optelling verloren ging, en tel die de volgende keer weer mee.

\`\`\`
y = x - c          // het nieuwe getal, gecorrigeerd
t = som + y        // hier gaat precisie verloren
c = (t - som) - y  // wat er verloren ging (algebraïsch 0!)
som = t
\`\`\`

Schrijf \`kahanSom(getallen)\` in JavaScript.`,
          lang: 'javascript',
          starter: `function kahanSom(getallen) {
  let som = 0;
  let c = 0;
  for (const x of getallen) {
    som += x;
  }
  return som;
}
`,
          solution: `function kahanSom(getallen) {
  let som = 0;
  let c = 0;
  for (const x of getallen) {
    const y = x - c;
    const t = som + y;
    c = (t - som) - y;
    som = t;
  }
  return som;
}
`,
          tests: [
            { name: 'tien keer 0,1 is precies 1', code: 'assert(kahanSom(Array(10).fill(0.1)) === 1, "kreeg " + kahanSom(Array(10).fill(0.1)));' },
            { name: 'een miljoen keer 0,1', code: 'const s = kahanSom(Array(1000000).fill(0.1)); assert(Math.abs(s - 100000) < 1e-9, "fout " + Math.abs(s - 100000));' },
            { name: 'lege lijst', code: 'assertEqual(kahanSom([]), 0);' },
          ],
          hint: 'Vervang `som += x` door de vier regels uit de uitleg.',
          explain: 'Pas op met "slimme" compilers: algebraïsch is `(t - som) - y` gelijk aan nul, en een te agressieve optimalisatie zou de correctie wegstrepen. Python’s `math.fsum` gaat nog verder en geeft een exact afgeronde som.',
        },
      ],
    },
    {
      id: 'co-poorten',
      title: 'Logische poorten',
      summary: 'Van AND, OR en NOT naar een schakeling die getallen optelt.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'Rekenen met waar en onwaar',
          body: `In 1854 beschreef George Boole een algebra met maar twee waarden, $0$ (onwaar) en $1$ (waar). In 1937 liet Claude Shannon zien dat je daarmee elektrische schakelingen kunt ontwerpen. Elke processor is opgebouwd uit **logische poorten**:

| poort | uitgang is $1$ als… |
|---|---|
| NOT | de ingang $0$ is |
| AND | beide ingangen $1$ zijn |
| OR | minstens één ingang $1$ is |
| XOR | precies één ingang $1$ is |
| NAND | niet beide ingangen $1$ zijn |

Tik op de ingangen en probeer elke poort.`,
          widget: { type: 'gates', props: { mode0: 'gate' } },
        },
        {
          kind: 'input',
          question: 'Een poort met $3$ ingangen. Hoeveel rijen heeft de waarheidstabel?',
          mode: 'number',
          answer: 8,
          explain: 'Elke ingang kan $0$ of $1$ zijn: $2^3 = 8$ combinaties. En er zijn $2^8 = 256$ verschillende poorten met drie ingangen.',
        },
        {
          kind: 'learn',
          title: 'Eén poort is genoeg',
          body: `De NAND-poort is **universeel**: elke andere poort kun je ermee bouwen.

$$\\begin{aligned} \\text{NOT } A &= A \\text{ NAND } A \\\\ A \\text{ AND } B &= \\text{NOT}(A \\text{ NAND } B) \\\\ A \\text{ OR } B &= (\\text{NOT } A) \\text{ NAND } (\\text{NOT } B) \\end{aligned}$$

De laatste regel is een van de **wetten van De Morgan**: "niet (A en B)" is "(niet A) of (niet B)". Chipfabrikanten maken daar dankbaar gebruik van: een NAND-poort is met vier transistors te bouwen.`,
        },
        {
          kind: 'choice',
          question: 'Welke uitdrukking is gelijk aan $\\text{NOT}(A \\text{ OR } B)$?',
          options: [
            { text: '$(\\text{NOT } A) \\text{ AND } (\\text{NOT } B)$', correct: true, why: 'De andere wet van De Morgan: "geen van beide" is "niet A en ook niet B".' },
            { text: '$(\\text{NOT } A) \\text{ OR } (\\text{NOT } B)$', why: 'Dat is $\\text{NOT}(A \\text{ AND } B)$. Probeer $A = 1, B = 0$.' },
            { text: '$A \\text{ XOR } B$', why: 'XOR is $1$ bij precies één ingang $1$; hier moet de uitgang dan $0$ zijn.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Een opteller bouwen',
          body: `Twee bits optellen: $0 + 0 = 0$, $0 + 1 = 1$, $1 + 1 = 10_2$. Je hebt een **som**-bit en een **overdracht** (carry). Kijk naar de tabel:

- som $= A \\text{ XOR } B$;
- overdracht $= A \\text{ AND } B$.

Dat is de **halve opteller**. Een **volledige opteller** telt drie bits op (twee getallen plus de overdracht van rechts). Zet er $n$ naast elkaar, elk met de overdracht van zijn buur, en je kunt $n$-bitsgetallen optellen.`,
          widget: { type: 'gates', props: { mode0: 'adder' } },
        },
        {
          kind: 'choice',
          question: 'Een volledige opteller krijgt $A = 1$, $B = 1$ en overdracht $1$ binnen. Wat komt eruit?',
          options: [
            { text: 'Som $1$, overdracht $1$', correct: true, why: '$1 + 1 + 1 = 3 = 11_2$.' },
            { text: 'Som $0$, overdracht $1$', why: 'Dat is $1 + 1 + 0 = 10_2$.' },
            { text: 'Som $1$, overdracht $0$', why: 'Drie enen opgeteld is meer dan $1$.' },
          ],
        },
        {
          kind: 'code',
          title: 'Een 8-bits opteller van poorten',
          body: `Schrijf met alleen de bitoperatoren \`&\` (AND), \`|\` (OR) en \`^\` (XOR):

- \`volledige_opteller(a, b, c)\`: geeft \`(som, overdracht)\` voor drie bits;
- \`optellen(xs, ys)\`: telt twee getallen op die als lijst van bits zijn gegeven, **minst significante bit eerst**. Het resultaat is een lijst die één bit langer is.

De test vergelijkt je schakeling met gewoon optellen voor alle paren van 4-bitsgetallen.`,
          lang: 'python',
          starter: `def volledige_opteller(a, b, c):
    som = 0
    overdracht = 0
    return som, overdracht

def optellen(xs, ys):
    resultaat = []
    c = 0
    return resultaat
`,
          solution: `def volledige_opteller(a, b, c):
    som = a ^ b ^ c
    overdracht = (a & b) | (c & (a ^ b))
    return som, overdracht

def optellen(xs, ys):
    resultaat = []
    c = 0
    for a, b in zip(xs, ys):
        s, c = volledige_opteller(a, b, c)
        resultaat.append(s)
    resultaat.append(c)
    return resultaat
`,
          tests: [
            { name: '1 + 1 + 1', code: 'assert_equal(volledige_opteller(1, 1, 1), (1, 1))' },
            { name: '1 + 0 + 0', code: 'assert_equal(volledige_opteller(1, 0, 0), (1, 0))' },
            { name: '0 + 1 + 1', code: 'assert_equal(volledige_opteller(0, 1, 1), (0, 1))' },
            {
              name: 'alle 4-bitssommen',
              code: `bits = lambda n, k: [(n >> i) & 1 for i in range(k)]
waarde = lambda bs: sum(b << i for i, b in enumerate(bs))
for x in range(16):
    for y in range(16):
        assert waarde(optellen(bits(x, 4), bits(y, 4))) == x + y, f"{x} + {y}"`,
            },
          ],
          hint: 'De som is $1$ bij een oneven aantal enen: `a ^ b ^ c`. Er is een overdracht als minstens twee van de drie bits $1$ zijn.',
          explain: 'Deze **ripple-carry adder** moet wachten tot de overdracht door alle bits is "gerimpeld". Echte processors gebruiken slimmere schakelingen (carry-lookahead) die de overdrachten parallel berekenen: $O(\\log n)$ in plaats van $O(n)$ poortvertragingen.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Geheugen: flipflops en registers', summary: 'Hoe een schakeling een bit onthoudt.' },
    { title: 'Een processor van binnen', summary: 'Instructies, de ALU en de fetch-decode-execute-cyclus.' },
    { title: 'Tekst en Unicode', summary: 'Van ASCII tot UTF-8 en emoji.' },
    { title: 'Compressie', summary: 'Huffmancodes en waarom een zip-bestand kleiner is.' },
  ],
};
