import type { Course, Lesson } from '../../types';

// Hoe een computer rekent: van schakelaar tot optelmachine, één idee per stap.

const binair: Lesson = {
  id: 'co-binair',
  title: 'Binair en hexadecimaal',
  summary: 'Tellen met alleen nullen en enen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Plaatswaarde',
      body: `In het getal $347$ is elke positie tien keer zoveel waard als de positie rechts ervan:

$$347 = 3 \\cdot 100 + 4 \\cdot 10 + 7 \\cdot 1.$$

Dat heet het **tientallig** stelsel: tien cijfers, $0$ tot en met $9$, en posities die $1$, $10$, $100$, $1000$, … waard zijn.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is de $5$ waard in $2536$?',
      mode: 'number',
      answer: 500,
      explain: 'De $5$ staat op de plek van de honderdtallen: $5 \\cdot 100 = 500$.',
    },
    {
      kind: 'learn',
      title: 'Tellen met twee cijfers',
      body: `Een computer is gebouwd uit schakelaars die aan of uit staan. Hij heeft dus maar twee cijfers: $0$ en $1$.

In het **binaire** stelsel is elke positie **twee** keer zoveel waard als die rechts ervan: $1, 2, 4, 8, 16, \\ldots$ Het kleine $_2$ zegt dat het binair is:

$$1011_2 = 1 \\cdot 8 + 0 \\cdot 4 + 1 \\cdot 2 + 1 \\cdot 1 = 11.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is $110_2$ in het tientallig stelsel?',
      mode: 'number',
      answer: 6,
      explain: '$1 \\cdot 4 + 1 \\cdot 2 + 0 \\cdot 1 = 6$.',
    },
    {
      kind: 'learn',
      title: 'Bits en bytes',
      body: `Eén binair cijfer heet een **bit**. Acht bits samen vormen een **byte**.

Tik hieronder op de bits om ze aan en uit te zetten. Onder elk bit staat wat het waard is. Kijk hoe het getal verandert.`,
      widget: { type: 'bits', props: { n: 8, signed0: false, start: 89 } },
    },
    {
      kind: 'input',
      question: 'Wat is $101101_2$ in het tientallig stelsel?',
      mode: 'number',
      answer: 45,
      explain: 'De posities zijn van rechts $1, 2, 4, 8, 16, 32$. Tel op waar een $1$ staat: $32 + 8 + 4 + 1 = 45$.',
    },
    {
      kind: 'input',
      question: 'Wat is het grootste getal dat in één byte (8 bits) past?',
      mode: 'number',
      answer: 255,
      explain: '$11111111_2 = 128 + 64 + \\cdots + 1 = 255$. Met $8$ bits maak je $2^8 = 256$ verschillende waarden: $0$ tot en met $255$.',
    },
    {
      kind: 'learn',
      title: 'Van gewoon getal naar binair',
      body: `Deel steeds door $2$ en schrijf de rest op. Voor $13$:

$$\\begin{aligned} 13 &= 2 \\cdot 6 + \\mathbf 1 \\\\ 6 &= 2 \\cdot 3 + \\mathbf 0 \\\\ 3 &= 2 \\cdot 1 + \\mathbf 1 \\\\ 1 &= 2 \\cdot 0 + \\mathbf 1 \\end{aligned}$$

Lees de resten van **onder naar boven**: $13 = 1101_2$. Controle: $8 + 4 + 1 = 13$.`,
    },
    {
      kind: 'input',
      question: 'Schrijf $6$ binair.',
      mode: 'text',
      answer: ['110', '0110', '00000110'],
      placeholder: 'nullen en enen',
      explain: '$6 = 2 \\cdot 3 + 0$, $3 = 2 \\cdot 1 + 1$, $1 = 2 \\cdot 0 + 1$. Van onder naar boven: $110$. Controle: $4 + 2 = 6$.',
    },
    {
      kind: 'code',
      title: 'Zelf omrekenen naar binair',
      body: 'Schrijf `naar_binair(n)` die een geheel getal $\\geq 0$ omzet naar een tekst van nullen en enen, met de methode van het steeds delen door $2$. Gebruik niet de ingebouwde `bin`.',
      lang: 'python',
      starter: `def naar_binair(n):
    if n == 0:
        return "0"
    cijfers = ""
    return cijfers
`,
      solution: `def naar_binair(n):
    if n == 0:
        return "0"
    cijfers = ""
    while n > 0:
        cijfers = str(n % 2) + cijfers
        n //= 2
    return cijfers
`,
      tests: [
        { name: '13 → 1101', code: 'assert_equal(naar_binair(13), "1101")' },
        { name: '6 → 110', code: 'assert_equal(naar_binair(6), "110")' },
        { name: '0 → 0', code: 'assert_equal(naar_binair(0), "0")' },
        { name: '255 → acht enen', code: 'assert_equal(naar_binair(255), "11111111")' },
      ],
      hint: 'Zolang `n > 0`: zet `str(n % 2)` **vóór** de tekst, en deel `n` door twee met `n //= 2`.',
      explain: 'Door elke nieuwe rest vooraan te zetten, lees je de resten vanzelf van onder naar boven.',
    },
    {
      kind: 'learn',
      title: 'Van links naar rechts lezen',
      body: `Andersom kan het ook zonder machten van $2$. Lees de bits van links naar rechts en begin met $0$. Bij elk bit: **verdubbel** wat je hebt en tel het bit op. Voor $1101_2$:

$$0 \\to 1 \\to 3 \\to 6 \\to 13$$

Verdubbelen schuift alles één positie op, net zoals een $0$ erachter zetten bij gewone getallen alles tien keer zo groot maakt.`,
    },
    {
      kind: 'code',
      title: 'En weer terug',
      body: 'Schrijf `van_binair(s)` die een tekst van nullen en enen omzet naar een getal, met "verdubbel en tel op". Gebruik niet `int(s, 2)`.',
      lang: 'python',
      starter: `def van_binair(s):
    waarde = 0
    return waarde
`,
      solution: `def van_binair(s):
    waarde = 0
    for c in s:
        waarde = 2 * waarde + int(c)
    return waarde
`,
      tests: [
        { name: '1101 → 13', code: 'assert_equal(van_binair("1101"), 13)' },
        { name: '101101 → 45', code: 'assert_equal(van_binair("101101"), 45)' },
        { name: 'heen en terug', code: 'def naar(n):\n    return bin(n)[2:]\nassert all(van_binair(naar(k)) == k for k in range(1000))' },
      ],
      hint: '`for c in s:` en dan `waarde = 2 * waarde + int(c)`.',
      explain: 'Deze truc heet de **regel van Horner**. Zo reken je ook elke veelterm uit met zo min mogelijk vermenigvuldigingen.',
    },
    {
      kind: 'learn',
      title: 'Hexadecimaal',
      body: `Lange rijen bits zijn lastig te lezen. Daarom schrijven programmeurs ze vaak in het **zestientallig** stelsel, **hexadecimaal**. Dat heeft zestien cijfers: $0$ tot en met $9$, en dan $A = 10$, $B = 11$, …, $F = 15$.

Posities zijn $1, 16, 256, \\ldots$ waard. Bijvoorbeeld $\\text{2A}_{16} = 2 \\cdot 16 + 10 = 42$.

Eén hexcijfer is precies vier bits: $\\text{F}_{16} = 1111_2$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\text{1F}_{16}$ in het tientallig stelsel?',
      mode: 'number',
      answer: 31,
      explain: '$1 \\cdot 16 + 15 = 31$.',
    },
    {
      kind: 'learn',
      title: 'Kleuren in hex',
      body: `Op een scherm is elke kleur een mengsel van rood, groen en blauw, elk een byte: $0$ tot en met $255$. In hex zijn dat twee cijfers per kleur.

Het signaalrood van deze app (in de lichte stand) is \`#E4002B\`:

- rood $= \\text{E4}_{16} = 14 \\cdot 16 + 4 = 228$;
- groen $= \\text{00}_{16} = 0$;
- blauw $= \\text{2B}_{16} = 2 \\cdot 16 + 11 = 43$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $\\text{FF}_{16}$?',
      mode: 'number',
      answer: 255,
      explain: '$15 \\cdot 16 + 15 = 255$: het grootste getal in een byte. Dus `#FFFFFF` is alles op vol: wit.',
    },
  ],
};

const negatief: Lesson = {
  id: 'co-negatief',
  title: 'Negatieve getallen',
  summary: "Two's complement: waarom −1 uit allemaal enen bestaat.",
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een minteken in bits?',
      body: `Een computer heeft alleen nullen en enen. Hoe sla je dan $-5$ op?

Het eerste idee: gebruik het linkerbit als minteken. Maar dat werkt slecht. Je krijgt twee nullen, $+0$ en $-0$. En de gewone optelschakeling geeft verkeerde antwoorden, zodat je voor negatieve getallen een aparte schakeling nodig hebt.`,
    },
    {
      kind: 'learn',
      title: "Two's complement",
      body: `Vrijwel elke computer gebruikt een slimmere truc, **two's complement**: het linkerbit telt **negatief**. Bij $8$ bits is het niet $+128$ waard, maar $-128$.

$$11111111_2 = -128 + 127 = -1,$$

want de zeven andere bits zijn samen $64 + 32 + 16 + 8 + 4 + 2 + 1 = 127$.

Zet hieronder de schakelaar op *Two's complement* en speel met de bits.`,
      widget: { type: 'bits', props: { n: 8, signed0: true, start: 251 } },
    },
    {
      kind: 'input',
      question: "Wat is $10000001_2$ in 8 bits two's complement?",
      mode: 'number',
      answer: -127,
      explain: '$-128 + 1 = -127$.',
    },
    {
      kind: 'input',
      question: "Wat is het kleinste getal dat in 8 bits two's complement past?",
      mode: 'number',
      answer: -128,
      explain: '$10000000_2 = -128$. Het bereik is $-128$ tot en met $127$. Er is één negatief getal meer dan positief, omdat $0$ bij de "positieve" helft hoort.',
    },
    {
      kind: 'learn',
      title: 'Omdraaien en één erbij',
      body: `Zo vind je $-x$: draai alle bits om en tel er $1$ bij op.

Waarom werkt dat? Een getal plus zijn omgedraaide versie geeft altijd allemaal enen, en dat is $-1$:

$$\\begin{aligned} x + \\bar x &= 11111111_2 = -1 \\\\ \\text{dus } -x &= \\bar x + 1. \\end{aligned}$$

Hier is $\\bar x$ het getal $x$ met alle bits omgedraaid.`,
    },
    {
      kind: 'input',
      question: "Hoe schrijf je $-5$ in 8 bits two's complement? (Typ acht nullen en enen.)",
      mode: 'text',
      answer: ['11111011'],
      placeholder: '8 bits',
      hint: '$5 = 00000101_2$. Draai alle bits om en tel er $1$ bij op.',
      explain: '$00000101 \\to 11111010 \\to 11111011$. Controle: $-128 + 64 + 32 + 16 + 8 + 2 + 1 = -5$.',
    },
    {
      kind: 'learn',
      title: 'Dezelfde schakeling',
      body: `Het mooie van two's complement: optellen gaat precies zoals bij getallen zonder teken. Tel $-5$ en $3$ op:

$$\\begin{aligned} & 11111011 \\quad (-5) \\\\ + \\; & 00000011 \\quad (3) \\\\ = \\; & 11111110 \\quad (-2) \\end{aligned}$$

Zonder teken is dat $251 + 3 = 254$. Met teken is het $-5 + 3 = -2$. Dezelfde bits, hetzelfde optellen.`,
    },
    {
      kind: 'choice',
      question: "Waarom gebruiken processors two's complement?",
      options: [
        { text: 'Optellen werkt met dezelfde schakeling als voor getallen zonder teken', correct: true, why: 'De processor hoeft het verschil niet eens te weten.' },
        { text: 'Je kunt er meer getallen mee opslaan', why: 'Met $8$ bits heb je altijd $256$ waarden. Two\'s complement verschuift ze alleen.' },
        { text: 'Het heeft twee nullen', why: 'Juist niet: dat was het probleem van het minteken-idee.' },
      ],
      explain: 'Minder schakelingen betekent kleinere, snellere en zuinigere chips.',
    },
    {
      kind: 'learn',
      title: 'Overloop',
      body: `Wat gebeurt er als je bij $127$ (in $8$ bits) $1$ optelt?

$$01111111 + 1 = 10000000 = -128.$$

Het getal **loopt over** en springt naar de andere kant, zoals een kilometerteller die van $999999$ naar $000000$ springt.`,
    },
    {
      kind: 'choice',
      question: "Wat is $100 + 100$ in 8 bits two's complement?",
      options: [
        { text: '$-56$', correct: true, why: '$200$ past niet. De bits van $200$ betekenen met teken $200 - 256 = -56$.' },
        { text: '$200$', why: 'Het grootste getal is $127$. Groter kan niet in $8$ bits met teken.' },
        { text: '$127$', why: 'Een processor blijft niet hangen bij het maximum. Hij loopt over.' },
      ],
      explain: 'Twee positieve getallen die samen negatief worden: een typisch teken van overloop.',
    },
    {
      kind: 'learn',
      title: 'Overloop in het echt',
      body: `Overloop heeft echte gevolgen gehad:

- In $1996$ ontplofte de eerste Ariane 5-raket kort na de start, onder meer doordat een te grote snelheidswaarde in een $16$-bits geheel getal moest.
- In $2014$ moest YouTube zijn teller aanpassen, omdat *Gangnam Style* bijna vaker bekeken was dan $2^{31} - 1$ keer.
- Veel systemen tellen de tijd in seconden sinds $1$ januari $1970$, in een $32$-bits getal met teken. Dat loopt over op $19$ januari $2038$.`,
    },
    {
      kind: 'input',
      question: "Wat is het grootste getal in 32 bits two's complement? (`2^31 - 1` mag ook.)",
      mode: 'number',
      answer: 2147483647,
      tolerance: 0.5,
      explain: '$2^{31} - 1 = 2\\,147\\,483\\,647$: iets meer dan twee miljard. Daarom gebruiken tellers en klokken tegenwoordig $64$ bits.',
    },
    {
      kind: 'code',
      title: 'Een byte lezen met teken',
      body: "Schrijf in JavaScript `alsSigned8(b)`: lees een byte `b` (een getal van $0$ tot en met $255$) als getal in two's complement ($-128$ tot en met $127$). Tip: is het linkerbit $1$, dan is `b` minstens $128$, en telt dat bit $256$ minder.",
      lang: 'javascript',
      starter: `function alsSigned8(b) {
  return b;
}
`,
      solution: `function alsSigned8(b) {
  return b >= 128 ? b - 256 : b;
}
`,
      tests: [
        { name: '255 → −1', code: 'assertEqual(alsSigned8(255), -1);' },
        { name: '128 → −128 en 127 → 127', code: 'assertEqual(alsSigned8(128), -128); assertEqual(alsSigned8(127), 127);' },
        { name: '251 → −5', code: 'assertEqual(alsSigned8(251), -5);' },
      ],
      hint: '`b >= 128 ? b - 256 : b` betekent: als `b >= 128`, dan `b - 256`, anders `b`.',
      explain: 'Het linkerbit telt als $+128$ zonder teken en als $-128$ met teken: een verschil van precies $256$.',
    },
    {
      kind: 'code',
      title: 'Optellen als een 8-bitsprocessor',
      body: 'Schrijf `optellen8(a, b)`: tel twee getallen met teken op zoals een 8-bitsprocessor, dus mét overloop. `x & 0xff` houdt alleen de laagste $8$ bits van `x` over, ook als `x` negatief is.',
      lang: 'javascript',
      starter: `function alsSigned8(b) {
  return b >= 128 ? b - 256 : b;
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
        { name: '127 + 1 loopt over', code: 'assertEqual(optellen8(127, 1), -128);' },
        { name: '100 + 100 loopt over', code: 'assertEqual(optellen8(100, 100), -56);' },
        { name: '−100 + −100 loopt over', code: 'assertEqual(optellen8(-100, -100), 56);' },
        { name: 'gewone som', code: 'assertEqual(optellen8(-5, 3), -2);' },
      ],
      hint: 'Eerst `(a + b) & 0xff`, en dat resultaat door `alsSigned8`.',
      explain: 'Precies zo rekent een processor: de som past in $8$ bits, en wat niet past, valt eraf.',
    },
  ],
};

const kommagetallen: Lesson = {
  id: 'co-float',
  title: 'Kommagetallen',
  summary: 'Waarom $0{,}1 + 0{,}2 \\neq 0{,}3$, en hoe je daarmee omgaat.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een beroemde verrassing',
      body: `Typ in vrijwel elke programmeertaal \`0.1 + 0.2\` en je krijgt:

\`\`\`
0.30000000000000004
\`\`\`

Is de computer kapot? Nee. Het probleem zit in hoe kommagetallen in bits worden opgeslagen.`,
    },
    {
      kind: 'learn',
      title: 'Breuken die nooit ophouden',
      body: `Schrijf $\\tfrac13$ als kommagetal: $0{,}333\\ldots$ Dat houdt nooit op. Met een eindig aantal cijfers moet je afronden.

In het binaire stelsel gebeurt hetzelfde, maar bij andere breuken. Alleen breuken met een macht van $2$ in de noemer houden op, zoals $\\tfrac12 = 0{,}1_2$ en $\\tfrac38 = 0{,}011_2$. En $\\tfrac1{10}$? Die herhaalt eindeloos:

$$0{,}1 = 0{,}0\\overline{0011}_2 = 0{,}000110011\\ldots_2$$`,
    },
    {
      kind: 'choice',
      question: 'Welk getal kan een computer **exact** opslaan?',
      options: [
        { text: '$0{,}375$', correct: true, why: '$0{,}375 = \\tfrac38 = 0{,}011_2$: de noemer is een macht van $2$.' },
        { text: '$0{,}1$', why: '$\\tfrac1{10}$ heeft een factor $5$ in de noemer, en herhaalt daardoor binair eindeloos.' },
        { text: '$\\tfrac13$', why: 'Dat herhaalt zowel decimaal als binair eindeloos.' },
      ],
      explain: 'Een breuk is binair eindig precies als de noemer (na vereenvoudigen) een macht van $2$ is. Daarom rekenen banken met hele centen, niet met kommagetallen.',
    },
    {
      kind: 'learn',
      title: 'Wat er echt wordt opgeslagen',
      body: `Typ je $0{,}1$, dan rondt de computer af naar het dichtstbijzijnde getal dat hij wél kan opslaan. Hieronder zie je welk getal dat precies is. Probeer ook $0{,}5$ en de knop $0{,}1 + 0{,}2$.`,
      widget: { type: 'float', props: { start: '0.1' } },
    },
    {
      kind: 'choice',
      question: 'Het opgeslagen getal voor $0{,}1$ is …',
      options: [
        { text: 'een heel klein beetje groter dan $0{,}1$', correct: true, why: 'Het is $0{,}1000000000000000055511\\ldots$' },
        { text: 'precies $0{,}1$', why: 'Dat kan niet: $0{,}1$ herhaalt binair eindeloos.' },
        { text: 'ongeveer $0{,}09$', why: 'Zo groot is de fout niet. Het verschil zit pas in het zeventiende cijfer.' },
      ],
      explain: 'Dezelfde kleine fouten zitten in $0{,}2$ en $0{,}3$. Bij het optellen komen ze net anders uit, en zo ontstaat $0{,}30000000000000004$.',
    },
    {
      kind: 'learn',
      title: 'Wetenschappelijke notatie in bits',
      body: `Natuurkundigen schrijven grote en kleine getallen als $6{,}02 \\cdot 10^{23}$: een paar cijfers en een macht van $10$. Een computer doet hetzelfde met machten van $2$. Een **double** gebruikt $64$ bits:

- $1$ bit voor het teken;
- $11$ bits voor de macht van $2$, de **exponent**;
- $52$ bits voor de cijfers, de **mantisse**.

Dat geeft ongeveer $16$ betrouwbare decimalen, voor getallen van ongeveer $10^{-308}$ tot $10^{308}$.`,
    },
    {
      kind: 'choice',
      question: 'Je slaat het getal $123\\,456\\,789{,}123\\,456\\,789$ op als double. Wat blijft er over?',
      options: [
        { text: 'Ongeveer de eerste $16$ cijfers kloppen', correct: true, why: 'De mantisse heeft maar $52$ bits: goed voor ongeveer $16$ decimalen.' },
        { text: 'Alle $18$ cijfers', why: 'Daarvoor is de mantisse te kort.' },
        { text: 'Alleen het deel voor de komma', why: 'Een double kan prima kommagetallen opslaan, maar heeft in totaal maar zo\'n $16$ cijfers.' },
      ],
      explain: 'Het gaat om het totaal aantal cijfers, niet om de plek van de komma. Daarom heet het een **zwevendekommagetal** (*floating point*).',
    },
    {
      kind: 'learn',
      title: 'Gaten tussen de getallen',
      body: `Omdat er maar $52$ bits voor de cijfers zijn, liggen de getallen die een double kan opslaan met **gaten** ertussen.

Bij $1$ is het gat naar het volgende getal $2^{-52} \\approx 2{,}2 \\cdot 10^{-16}$. Bij grotere getallen worden de gaten groter. Boven $2^{53}$ is het gat al $2$: daar kun je niet eens elk geheel getal meer opslaan.`,
    },
    {
      kind: 'choice',
      question: 'In JavaScript zijn alle getallen doubles. Wat geeft `2 ** 53 + 1 === 2 ** 53`?',
      options: [
        { text: '`true`', correct: true, why: 'Het getal $2^{53} + 1$ valt in een gat en wordt afgerond naar $2^{53}$.' },
        { text: '`false`', why: 'Wiskundig wel, maar $2^{53} + 1$ bestaat niet als double. Probeer het in het Lab!' },
      ],
      explain: 'Daarom heeft JavaScript `Number.MAX_SAFE_INTEGER` $= 2^{53} - 1$, en `BigInt` voor grotere gehele getallen.',
    },
    {
      kind: 'learn',
      title: 'Vergelijk nooit met ==',
      body: `Twee berekeningen die wiskundig hetzelfde zijn, kunnen in de laatste bits verschillen. Vraag daarom niet "zijn ze gelijk?", maar "liggen ze **dicht genoeg** bij elkaar?":

\`\`\`javascript
Math.abs(a - b) < 1e-9
\`\`\`

Hier is \`1e-9\` een kleine marge: $10^{-9}$. Kies die marge passend bij de grootte van je getallen.`,
    },
    {
      kind: 'choice',
      question: 'Hoe test je in code of `0.1 + 0.2` gelijk is aan `0.3`?',
      options: [
        { text: '`Math.abs((0.1 + 0.2) - 0.3) < 1e-9`', correct: true, why: 'Het verschil is ongeveer $5{,}5 \\cdot 10^{-17}$: ruim binnen de marge.' },
        { text: '`0.1 + 0.2 === 0.3`', why: 'Dat geeft `false`, door het kleine afrondingsverschil.' },
        { text: '`(0.1 + 0.2).toString() === "0.3"`', why: 'De tekst is `"0.30000000000000004"`. Ook dat gaat dus mis.' },
      ],
      explain: 'Bij kommagetallen is "bijna gelijk" de enige eerlijke vraag.',
    },
    {
      kind: 'learn',
      title: 'Pas op met aftrekken',
      body: `Trek je twee bijna gelijke getallen af, dan vallen de voorste cijfers weg. Wat overblijft, zijn vooral de afrondingsfouten. Dat heet **catastrofale annulering**.

Een klassiek voorbeeld is de abc-formule voor $x^2 - 10^8 x + 1 = 0$. De kleine oplossing is ongeveer $10^{-8}$. Maar de computer trekt twee bijna gelijke getallen af en geeft $7{,}45 \\cdot 10^{-9}$: een fout van $25\\%$.`,
    },
    {
      kind: 'choice',
      question: 'Tel je met een gewone lus tien keer $0{,}1$ op, wat krijg je dan?',
      options: [
        { text: '`0.9999999999999999`', correct: true, why: 'Bij elke optelling wordt er een klein beetje afgerond, en die fouten stapelen zich op.' },
        { text: 'Precies `1`', why: 'Dat zou mooi zijn. Maar $0{,}1$ is al niet exact, en elke optelling rondt opnieuw af.' },
        { text: '`1.0000000000000002`', why: 'De fouten gaan hier toevallig net de andere kant op.' },
      ],
      explain: 'Na een miljoen keer $0{,}1$ is de fout al gegroeid tot ongeveer $10^{-6}$.',
    },
    {
      kind: 'code',
      title: 'Optellen zonder fouten op te stapelen',
      body: `William Kahan bedacht in $1965$ een truc: houd in \`c\` bij wat er bij elke optelling verloren ging, en tel dat de volgende keer weer mee.

\`\`\`
y = x - c         // gecorrigeerd getal
t = som + y       // hier gaat iets verloren
c = (t - som) - y // wat er verloren ging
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
      explain: 'Wiskundig is `(t - som) - y` gewoon nul. Maar op de computer is het precies het stukje dat bij de optelling wegviel. Python heeft `math.fsum`, dat nog verder gaat.',
    },
  ],
};

const poorten: Lesson = {
  id: 'co-poorten',
  title: 'Logische poorten',
  summary: 'Van AND, OR en NOT naar een schakeling die getallen optelt.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Rekenen met waar en onwaar',
      body: `In $1854$ beschreef George Boole een algebra met maar twee waarden: $0$ (onwaar) en $1$ (waar). In $1937$ liet Claude Shannon zien dat je daarmee elektrische schakelingen kunt ontwerpen.

Elke processor is opgebouwd uit **logische poorten**: kleine schakelingen met één of twee ingangen en één uitgang, elk $0$ of $1$.`,
    },
    {
      kind: 'learn',
      title: 'AND, OR en NOT',
      body: `De drie basispoorten:

| poort | uitgang is $1$ als … |
|---|---|
| NOT | de ingang $0$ is |
| AND | **beide** ingangen $1$ zijn |
| OR | **minstens één** ingang $1$ is |

Tik op de ingangen $A$ en $B$ en kies een poort.`,
      widget: { type: 'gates', props: { mode0: 'gate' } },
    },
    {
      kind: 'choice',
      question: 'Een AND-poort krijgt $A = 1$ en $B = 0$. Wat is de uitgang?',
      options: [
        { text: '$0$', correct: true, why: 'AND wil dat **beide** ingangen $1$ zijn. $B$ is $0$.' },
        { text: '$1$', why: 'Dat zou een OR-poort geven: daar is één ingang genoeg.' },
      ],
      explain: 'AND is streng, OR is toegeeflijk.',
    },
    {
      kind: 'learn',
      title: 'XOR en NAND',
      body: `Twee poorten die vaak voorkomen:

- **XOR** ("exclusief of"): $1$ als **precies één** ingang $1$ is;
- **NAND** ("niet-en"): $1$ als **niet beide** ingangen $1$ zijn. Het is AND, met de uitgang omgedraaid.

Kies ze hieronder en probeer alle vier de combinaties van $A$ en $B$.`,
      widget: { type: 'gates', props: { mode0: 'gate' } },
    },
    {
      kind: 'choice',
      question: 'Een XOR-poort krijgt $A = 1$ en $B = 1$. Wat is de uitgang?',
      options: [
        { text: '$0$', correct: true, why: 'Er zijn twee enen, niet precies één.' },
        { text: '$1$', why: 'Dat geeft OR. XOR sluit "allebei" juist uit.' },
      ],
      explain: 'XOR is $1$ als de ingangen **verschillen**. Dat maakt hem handig om bits te vergelijken, en om op te tellen.',
    },
    {
      kind: 'input',
      question: 'Een poort met $3$ ingangen. Hoeveel rijen heeft de waarheidstabel?',
      mode: 'number',
      answer: 8,
      explain: 'Elke ingang kan $0$ of $1$ zijn: $2 \\cdot 2 \\cdot 2 = 2^3 = 8$ combinaties.',
    },
    {
      kind: 'learn',
      title: 'Eén poort is genoeg',
      body: `De NAND-poort is **universeel**: elke andere poort kun je ermee bouwen. Bijvoorbeeld NOT: sluit dezelfde draad op beide ingangen aan.

$$\\text{NOT } A = A \\text{ NAND } A$$

Chipfabrikanten maken daar dankbaar gebruik van: een NAND-poort is met vier transistors te bouwen.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $1 \\text{ NAND } 1$?',
      options: [
        { text: '$0$', correct: true, why: 'Beide ingangen zijn $1$, dus AND geeft $1$ en NAND draait dat om: $0$.' },
        { text: '$1$', why: 'NAND is alleen $0$ als beide ingangen $1$ zijn. Dat is hier zo.' },
      ],
      explain: 'Zo zie je dat $A \\text{ NAND } A$ precies NOT is: $1$ wordt $0$, en $0 \\text{ NAND } 0 = 1$.',
    },
    {
      kind: 'learn',
      title: 'De wetten van De Morgan',
      body: `"Niet (A en B)" is hetzelfde als "(niet A) of (niet B)":

$$\\begin{aligned} &\\text{NOT}(A \\text{ AND } B) \\\\ &\\quad = (\\text{NOT } A) \\text{ OR } (\\text{NOT } B) \\end{aligned}$$

Om "en" onwaar te maken, is één onware helft genoeg. Er is ook een tweede wet, waarin AND en OR van rol wisselen. Bij het ontkennen wordt AND dus OR, en OR wordt AND.`,
    },
    {
      kind: 'choice',
      question: 'Welke uitdrukking is gelijk aan $\\text{NOT}(A \\text{ OR } B)$?',
      options: [
        { text: '$(\\text{NOT } A) \\text{ AND } (\\text{NOT } B)$', correct: true, why: '"Geen van beide" betekent: niet $A$ en ook niet $B$.' },
        { text: '$(\\text{NOT } A) \\text{ OR } (\\text{NOT } B)$', why: 'Dat is $\\text{NOT}(A \\text{ AND } B)$. Probeer $A = 1$, $B = 0$.' },
        { text: '$A \\text{ XOR } B$', why: 'XOR is $1$ bij precies één ingang $1$. Dan moet de uitgang hier juist $0$ zijn.' },
      ],
      explain: 'De Morgan geldt overal: in logica, in Python (`not (a or b)`) en in chips.',
    },
    {
      kind: 'learn',
      title: 'Twee bits optellen',
      body: `Tel twee bits op: $0 + 0 = 0$, $0 + 1 = 1$, en $1 + 1 = 2 = 10_2$. Het antwoord heeft dus twee bits: een **som**-bit en een **overdracht** (carry), net als "$1$ onthouden" bij gewoon optellen.

Vergelijk met de poorten:

- de som is $A \\text{ XOR } B$;
- de overdracht is $A \\text{ AND } B$.

Deze schakeling heet een **halve opteller**.`,
      widget: { type: 'gates', props: { mode0: 'adder' } },
    },
    {
      kind: 'choice',
      question: 'De halve opteller krijgt $A = 1$ en $B = 1$. Wat komt eruit?',
      options: [
        { text: 'Som $0$, overdracht $1$', correct: true, why: '$1 + 1 = 10_2$: de som is $0$ en er gaat $1$ naar de volgende positie.' },
        { text: 'Som $1$, overdracht $1$', why: 'Dat is $11_2 = 3$. Hier tel je maar $1 + 1$ op.' },
        { text: 'Som $1$, overdracht $0$', why: 'Dat geldt voor $1 + 0$.' },
      ],
      explain: 'XOR geeft $0$ (de bits zijn gelijk) en AND geeft $1$ (beide zijn $1$).',
    },
    {
      kind: 'learn',
      title: 'De volledige opteller',
      body: `Bij langere getallen komt er ook een overdracht van rechts binnen. Een **volledige opteller** telt daarom **drie** bits op: $A$, $B$ en de binnenkomende overdracht $C$.

- de som is $1$ als er een oneven aantal enen is: $A \\text{ XOR } B \\text{ XOR } C$;
- er gaat een overdracht door als minstens twee van de drie $1$ zijn.

Zet er acht naast elkaar, elk met de overdracht van zijn rechterbuur, en je telt $8$-bitsgetallen op.`,
    },
    {
      kind: 'choice',
      question: 'Een volledige opteller krijgt $A = 1$, $B = 1$ en overdracht $1$ binnen. Wat komt eruit?',
      options: [
        { text: 'Som $1$, overdracht $1$', correct: true, why: '$1 + 1 + 1 = 3 = 11_2$.' },
        { text: 'Som $0$, overdracht $1$', why: 'Dat is $1 + 1 + 0 = 10_2$.' },
        { text: 'Som $1$, overdracht $0$', why: 'Drie enen samen is meer dan $1$.' },
      ],
      explain: 'Drie enen: een oneven aantal, dus som $1$. En minstens twee enen, dus overdracht $1$.',
    },
    {
      kind: 'code',
      title: 'Een volledige opteller van poorten',
      body: 'Schrijf `volledige_opteller(a, b, c)` die `(som, overdracht)` teruggeeft voor drie bits. Gebruik alleen de bitoperatoren `&` (AND), `|` (OR) en `^` (XOR).',
      lang: 'python',
      starter: `def volledige_opteller(a, b, c):
    som = 0
    overdracht = 0
    return som, overdracht
`,
      solution: `def volledige_opteller(a, b, c):
    som = a ^ b ^ c
    overdracht = (a & b) | (c & (a ^ b))
    return som, overdracht
`,
      tests: [
        { name: '1 + 1 + 1', code: 'assert_equal(volledige_opteller(1, 1, 1), (1, 1))' },
        { name: '1 + 0 + 0', code: 'assert_equal(volledige_opteller(1, 0, 0), (1, 0))' },
        { name: '0 + 1 + 1', code: 'assert_equal(volledige_opteller(0, 1, 1), (0, 1))' },
        { name: 'alle acht gevallen', code: 'for a in (0, 1):\n    for b in (0, 1):\n        for c in (0, 1):\n            s, o = volledige_opteller(a, b, c)\n            assert 2 * o + s == a + b + c, f"{a} + {b} + {c}"' },
      ],
      hint: 'Som: `a ^ b ^ c`. Overdracht: $A$ en $B$ zijn allebei $1$, **of** $C$ is $1$ en precies één van $A$, $B$ is $1$.',
      explain: 'Andere schrijfwijzen kunnen ook, zoals `(a & b) | (a & c) | (b & c)`: "minstens twee van de drie".',
    },
    {
      kind: 'code',
      title: 'Optellers aan elkaar rijgen',
      body: 'Schrijf `optellen(xs, ys)`: tel twee getallen op die gegeven zijn als lijst bits, met het **rechterbit eerst** (dus `[1, 0, 1, 1]` is $1101_2 = 13$). Geef het resultaat terug als lijst die één bit langer is. Begin met overdracht $0$.',
      lang: 'python',
      starter: `def volledige_opteller(a, b, c):
    som = a ^ b ^ c
    overdracht = (a & b) | (c & (a ^ b))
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
        { name: '1 + 1 = 2', code: 'assert_equal(optellen([1, 0], [1, 0]), [0, 1, 0])' },
        {
          name: 'alle 4-bitssommen',
          code: `bits = lambda n, k: [(n >> i) & 1 for i in range(k)]
waarde = lambda bs: sum(b << i for i, b in enumerate(bs))
for x in range(16):
    for y in range(16):
        assert waarde(optellen(bits(x, 4), bits(y, 4))) == x + y, f"{x} + {y}"`,
        },
      ],
      hint: '`for a, b in zip(xs, ys):` loopt de bits paarsgewijs af. Geef de overdracht `c` door aan de volgende ronde, en zet de laatste `c` achteraan.',
      explain: 'Deze schakeling heet een **ripple-carry adder**: de overdracht "rimpelt" van rechts naar links. Echte processors berekenen de overdrachten slimmer en sneller, maar het idee is hetzelfde.',
    },
  ],
};

export const computers: Course = {
  id: 'computers',
  track: 'code',
  title: 'Hoe een computer rekent',
  tagline: 'Bits, negatieve getallen, kommagetallen en logische poorten: van schakelaar tot optelmachine.',
  description: 'Waarom geeft $0{,}1 + 0{,}2$ in bijna elke programmeertaal $0{,}30000000000000004$? Waarom sprong de YouTube-teller van Gangnam Style ooit bijna uit zijn voegen? In deze cursus daal je af naar de bodem van de computer: hoe getallen in bits worden opgeslagen, hoe negatieve en gebroken getallen werken, en hoe je met een handvol logische poorten een rekenmachine bouwt.',
  level: 'basis',
  art: 'bits',
  lessons: [binair, negatief, kommagetallen, poorten],
  planned: [
    { title: 'Geheugen: flipflops en registers', summary: 'Hoe een schakeling een bit onthoudt.' },
    { title: 'Een processor van binnen', summary: 'Instructies, de ALU en de fetch-decode-execute-cyclus.' },
    { title: 'Tekst en Unicode', summary: 'Van ASCII tot UTF-8 en emoji.' },
  ],
};
