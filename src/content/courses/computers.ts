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

const geheugen: Lesson = {
  id: 'co-geheugen',
  title: 'Geheugen: flipflops en registers',
  summary: 'Hoe een schakeling een bit onthoudt.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Iets onthouden',
      body: `De schakelingen uit de vorige les hebben geen geheugen: de uitgang hangt alleen af van wat er **nu** binnenkomt. Haal je de ingangen weg, dan is het antwoord ook weg.

Een computer moet juist dingen onthouden: tussenantwoorden, de instructie waar hij is, alles wat in het geheugen staat. Daarvoor heb je een schakeling nodig waarvan de uitgang ook afhangt van wat er **eerder** gebeurde.`,
    },
    {
      kind: 'learn',
      title: 'Een rondje terug',
      body: `De truc is **terugkoppeling**: sluit de uitgang van een poort weer aan op een ingang. Neem twee NOR-poorten ("niet-of": alleen $1$ als beide ingangen $0$ zijn) en geef elk de uitgang van de ander.

Is $Q = 1$, dan krijgt de onderste poort een $1$ binnen en geeft hij $0$. Die $0$ gaat terug naar de bovenste poort, die daardoor $1$ blijft geven. De schakeling houdt zichzelf in stand.

Tik op $R$ en $S$, en zet ze daarna weer op $0$.`,
      widget: { type: 'latch', props: { mode0: 'sr' } },
    },
    {
      kind: 'choice',
      question: 'Je zet $S$ even op $1$ en daarna weer op $0$. $R$ blijft $0$. Wat is $Q$ nu?',
      options: [
        { text: '$1$', correct: true, why: 'Met $S = 1$ wordt $Q$ gelijk aan $1$, en de terugkoppeling houdt dat vast als $S$ weer $0$ is.' },
        { text: '$0$', why: 'Dat zou gelden zonder geheugen. Hier onthoudt de lus de $1$.' },
      ],
      explain: 'Dat is een **SR-latch**: $S$ (set) zet hem op $1$, $R$ (reset) op $0$, en met beide op $0$ onthoudt hij wat hij was.',
    },
    {
      kind: 'choice',
      question: 'Wat is $Q$ na deze rij: eerst $S$ even $1$, dan $R$ even $1$, en daarna niets meer?',
      options: [
        { text: '$0$', correct: true, why: 'De reset kwam als laatste. Daarna onthoudt de latch die $0$.' },
        { text: '$1$', why: 'Na de set kwam nog een reset, en die zette $Q$ terug op $0$.' },
      ],
      explain: 'De latch onthoudt alleen het laatste commando. Wat daarvoor kwam, is vergeten.',
    },
    {
      kind: 'choice',
      question: 'Waarom mogen $S$ en $R$ niet tegelijk $1$ zijn?',
      options: [
        { text: 'Dan zijn $Q$ en "niet $Q$" allebei $0$, en wat er daarna gebeurt hangt af van welke poort net iets sneller is', correct: true, why: 'Laat je ze tegelijk los, dan ontstaat er een wedloop tussen de twee poorten. De uitkomst is onvoorspelbaar.' },
        { text: 'Dan gaat de chip kapot', why: 'Er gaat niets kapot. Alleen is de toestand daarna niet te voorspellen.' },
        { text: 'Dan wordt $Q$ gelijk aan $2$', why: 'Een draad is altijd $0$ of $1$. Probeer het in de figuur.' },
      ],
      explain: 'Een goede schakeling zorgt dat die toestand nooit kan voorkomen. Dat is precies wat de volgende versie doet.',
    },
    {
      kind: 'learn',
      title: 'De D-latch',
      body: `Twee knoppen die nooit allebei aan mogen, is onhandig. Daarom maak je $S$ en $R$ uit één **data**-ingang $D$ en een schakelaar $C$:

$$S = D \\text{ AND } C, \\qquad R = (\\text{NOT } D) \\text{ AND } C.$$

Zolang $C = 1$, volgt $Q$ de ingang $D$. Is $C = 0$, dan zijn $S$ en $R$ allebei $0$ en onthoudt de latch. Ze kunnen nu nooit tegelijk $1$ zijn.`,
      widget: { type: 'latch', props: { mode0: 'd' } },
    },
    {
      kind: 'choice',
      question: 'Bij een D-latch is $C = 0$. Je zet $D$ van $0$ op $1$. Wat gebeurt er met $Q$?',
      options: [
        { text: 'Niets: $Q$ houdt zijn oude waarde', correct: true, why: 'Met $C = 0$ zijn $S$ en $R$ allebei $0$. De latch luistert even niet naar $D$.' },
        { text: '$Q$ wordt $1$', why: 'Dat gebeurt pas als $C$ ook $1$ wordt.' },
        { text: '$Q$ wordt $0$', why: '$Q$ verandert helemaal niet zolang $C = 0$.' },
      ],
      explain: 'Met $C$ bepaal je dus **wanneer** de latch iets nieuws opslaat.',
    },
    {
      kind: 'learn',
      title: 'De klok',
      body: `In een processor bepaalt een **klok** dat moment: een signaal dat razendsnel wisselt tussen $0$ en $1$. Een **flipflop** is een geheugencel die $D$ alleen overneemt op het moment dat de klok van $0$ naar $1$ springt.

Zo werken miljarden flipflops in een chip precies tegelijk, stap voor stap, in de maat van de klok. Bij $3$ GHz tikt de klok drie miljard keer per seconde.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel nanoseconden duurt één tik bij $3$ GHz? (Eén nanoseconde is $10^{-9}$ seconde.)',
      mode: 'number',
      answer: '1/3',
      tolerance: 0.02,
      explain: '$\\frac{1}{3 \\cdot 10^9}$ seconde is ongeveer $0{,}33$ nanoseconde. Zelfs licht komt in die tijd maar zo\'n $10$ centimeter ver.',
    },
    {
      kind: 'learn',
      title: 'Een register',
      body: `Zet een paar flipflops naast elkaar met dezelfde klok, en je hebt een **register**: een cel die een heel getal onthoudt. Bij elke tik nemen ze allemaal tegelijk de bits van $D$ over.

Zet hieronder de bits van $D$ en tik dan pas op de klok.`,
      widget: { type: 'latch', props: { mode0: 'register' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel verschillende getallen kan een register van $8$ flipflops onthouden?',
      mode: 'number',
      answer: 256,
      explain: 'Elke flipflop is $0$ of $1$: $2^8 = 256$ mogelijkheden, de getallen $0$ tot en met $255$.',
    },
    {
      kind: 'code',
      title: 'Een latch nabootsen',
      body: 'Schrijf `latch(s, r, q)`: de nieuwe $Q$ als je $S$ en $R$ instelt, vanuit de oude $Q$. Laat de terugkoppeling een paar keer rondgaan: `q = nor(r, niet_q)` en daarna `niet_q = nor(s, q)`.',
      lang: 'python',
      starter: `def nor(a, b):
    return 1 - (a | b)

def latch(s, r, q):
    niet_q = 1 - q
    # laat de terugkoppeling hier een paar keer rondgaan
    return q
`,
      solution: `def nor(a, b):
    return 1 - (a | b)

def latch(s, r, q):
    niet_q = 1 - q
    for _ in range(4):
        q = nor(r, niet_q)
        niet_q = nor(s, q)
    return q
`,
      tests: [
        { name: 'set', code: 'assert_equal(latch(1, 0, 0), 1)' },
        { name: 'reset', code: 'assert_equal(latch(0, 1, 1), 0)' },
        { name: 'onthouden', code: 'assert_equal(latch(0, 0, 1), 1)\nassert_equal(latch(0, 0, 0), 0)' },
        { name: 'een rij commando\'s', code: 'q = 0\nfor s, r in [(1, 0), (0, 0), (0, 0), (0, 1), (0, 0)]:\n    q = latch(s, r, q)\nassert_equal(q, 0)' },
      ],
      hint: 'Een `for _ in range(4):` met daarin de twee regels uit de opdracht.',
      explain: 'In een echte chip gaat dat rondje vanzelf, in een fractie van een nanoseconde. Na twee keer rond is de lus al tot rust gekomen.',
    },
    {
      kind: 'code',
      title: 'Een teller',
      body: 'Een register dat bij elke tik $1$ optelt, heet een **teller**. Schrijf `volgende(bits)`: de lijst bits (links het grootste) plus $1$. Gebruik halve optellers van rechts naar links, met een overdracht die begint bij $1$. Na $1111$ komt weer $0000$.',
      lang: 'python',
      starter: `def volgende(bits):
    uit = bits[:]
    overdracht = 1
    return uit
`,
      solution: `def volgende(bits):
    uit = bits[:]
    overdracht = 1
    for i in range(len(bits) - 1, -1, -1):
        uit[i] = bits[i] ^ overdracht
        overdracht = bits[i] & overdracht
    return uit
`,
      tests: [
        { name: '0111 + 1 = 1000', code: 'assert_equal(volgende([0, 1, 1, 1]), [1, 0, 0, 0])' },
        { name: '1111 + 1 = 0000', code: 'assert_equal(volgende([1, 1, 1, 1]), [0, 0, 0, 0])' },
        { name: 'elf tikken vanaf 0', code: 'b = [0, 0, 0, 0]\nfor _ in range(11):\n    b = volgende(b)\nassert_equal(b, [1, 0, 1, 1])' },
      ],
      hint: 'Loop met `range(len(bits) - 1, -1, -1)` van rechts naar links. De som is `bits[i] ^ overdracht`, de nieuwe overdracht `bits[i] & overdracht`.',
      explain: 'Na $1111$ "loopt de teller over" naar $0000$: de laatste overdracht past nergens meer in. Hetzelfde gebeurt met de getallen uit de les over negatieve getallen.',
    },
    {
      kind: 'learn',
      title: 'Van register tot werkgeheugen',
      body: `Een processor heeft maar een handvol registers, maar die zijn razendsnel. Het **werkgeheugen** (RAM) bevat miljarden bits, en is anders gebouwd: elk bit is een piepkleine condensator met wel of geen lading.

Die lading lekt weg. Daarom wordt het hele geheugen ongeveer elke $64$ milliseconden opnieuw gelezen en teruggeschreven. Zonder stroom lukt dat niet, en daarom is alles in het werkgeheugen weg als je de computer uitzet.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Terugkoppeling** geeft geheugen: twee NOR-poorten die elkaars uitgang krijgen, onthouden één bit. Dat is een **SR-latch**.
- Een **D-latch** maakt $S$ en $R$ uit $D$ en $C$. Zo neemt hij $D$ alleen over als $C = 1$.
- Een **flipflop** neemt $D$ over op de tik van de **klok**. Een rij flipflops met één klok is een **register**.`,
    },
  ],
};

const processor: Lesson = {
  id: 'co-processor',
  title: 'Een processor van binnen',
  summary: 'Instructies, de ALU en de fetch-decode-execute-cyclus.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Wat een processor eigenlijk doet',
      body: `Een processor kan maar heel eenvoudige dingen: een getal in een register zetten, twee getallen optellen, kijken of iets nul is, naar een andere instructie springen. Maar hij doet er miljarden per seconde.

Een **programma** is een lijst van zulke **instructies**, die in het geheugen staat. De processor werkt die lijst één voor één af.`,
    },
    {
      kind: 'learn',
      title: 'Een mini-processor',
      body: `Hieronder staat een mini-processor met drie registers, $A$, $B$ en $C$. Het speciale register **PC** (programmateller) onthoudt bij welke instructie hij is. Hij kent deze instructies:

| instructie | betekenis |
|---|---|
| \`LOAD A 2\` | zet $2$ in $A$ |
| \`ADD A B\` | tel $B$ op bij $A$ |
| \`SUB A 1\` | trek $1$ af van $A$ |
| \`JUMP 1\` | ga verder bij instructie $1$ |
| \`JZ A 5\` | als $A$ nul is: ga naar $5$ |
| \`OUT A\` | laat $A$ zien |
| \`HALT\` | stop |

Druk een paar keer op "Hele instructie".`,
      widget: { type: 'cpu', props: { prog0: 'optellen' } },
    },
    {
      kind: 'input',
      question: 'Wat staat er in register $A$ na `LOAD A 2`, `LOAD B 3` en `ADD A B`?',
      mode: 'number',
      answer: 5,
      explain: '$A$ wordt $2$, $B$ wordt $3$, en `ADD A B` telt $B$ op bij $A$: $2 + 3 = 5$. $B$ blijft $3$.',
    },
    {
      kind: 'learn',
      title: 'Ophalen, ontcijferen, uitvoeren',
      body: `Elke instructie gaat in drie fasen, steeds weer:

1. **Ophalen** (*fetch*): lees de instructie op het adres in de PC, en zet de PC alvast één verder.
2. **Ontcijferen** (*decode*): zoek uit welke bewerking het is en welke registers erbij horen.
3. **Uitvoeren** (*execute*): doe het, en schrijf het resultaat weg.

Druk nu op "Volgende fase" om ze één voor één te zien.`,
      widget: { type: 'cpu', props: { prog0: 'optellen' } },
    },
    {
      kind: 'order',
      question: 'Zet de stappen voor één instructie in de goede volgorde.',
      items: [
        'Lees de instructie op het adres in de programmateller',
        'Verhoog de programmateller met $1$',
        'Ontcijfer welke bewerking het is',
        'Voer de bewerking uit en sla het resultaat op',
      ],
      explain: 'Deze cyclus heet de **fetch-decode-execute-cyclus**. Een processor doet hem zolang hij aanstaat, op het ritme van de klok.',
    },
    {
      kind: 'learn',
      title: 'De ALU',
      body: `Het rekenen gebeurt in de **ALU** (*arithmetic logic unit*). Die is gebouwd uit precies de schakelingen van eerder: volledige optellers naast elkaar, plus AND-, OR- en XOR-poorten voor bewerkingen met bits.

Aftrekken heeft geen eigen schakeling nodig. Weet je nog uit de les over negatieve getallen? $A - B = A + (\\text{NOT } B) + 1$. De ALU draait alle bits van $B$ om en telt op, met een extra overdracht van $1$.`,
    },
    {
      kind: 'choice',
      question: 'Hoe trekt de ALU $B$ af van $A$?',
      options: [
        { text: 'Hij telt $A$ op bij het two\'s complement van $B$', correct: true, why: 'Het two\'s complement van $B$ is $-B$. Dus $A + (-B) = A - B$, met dezelfde optellers.' },
        { text: 'Met een aparte aftrekschakeling die van links naar rechts leent', why: 'Dat kan, maar het is niet nodig: optellen met het two\'s complement doet hetzelfde.' },
        { text: 'Hij telt $1$ af, $B$ keer', why: 'Dat zou veel te traag zijn bij grote getallen.' },
      ],
      explain: 'Dat is de echte reden dat computers two\'s complement gebruiken: optellen en aftrekken worden dezelfde schakeling.',
    },
    {
      kind: 'learn',
      title: 'Springen',
      body: `Met \`JUMP\` en \`JZ\` kan het programma terugspringen of een stuk overslaan. Daarmee maak je lussen en beslissingen: de \`while\` en de \`if\` uit Python worden in de processor allemaal sprongen.

Het programma "Aftellen" laat $5, 4, 3, 2, 1$ zien. Volg wat de PC doet bij \`JUMP 1\`.`,
      widget: { type: 'cpu', props: { prog0: 'aftellen' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel instructies voert de processor in totaal uit bij "Aftellen", de `HALT` meegeteld?',
      mode: 'number',
      answer: 21,
      hint: 'Eén `LOAD`, dan rondes van `OUT`, `SUB`, `JZ` en `JUMP`. In de laatste ronde springt `JZ` naar `HALT`. Controleer met "Tot HALT" in de figuur.',
      explain: '`LOAD` ($1$), vier volle rondes bij $A = 5, 4, 3, 2$ ($4 \\cdot 4 = 16$), bij $A = 1$ nog `OUT`, `SUB` en een `JZ` die springt ($3$), en `HALT` ($1$): samen $21$.',
    },
    {
      kind: 'learn',
      title: 'Vermenigvuldigen zonder vermenigvuldiger',
      body: `Veel oude processors, zoals de 6502 uit de Apple II en de Commodore 64, hadden geen instructie om te vermenigvuldigen. Je deed het met een lus: steeds optellen.

Het programma "4 × 3" telt drie keer $4$ op bij $A$. Register $C$ telt af hoe vaak dat nog moet.`,
      widget: { type: 'cpu', props: { prog0: 'keer' } },
    },
    {
      kind: 'input',
      question: 'Hoe vaak voert de processor in "4 × 3" de instructie `ADD A 4` uit?',
      mode: 'number',
      answer: 3,
      explain: '$C$ begint bij $3$ en gaat na elke optelling $1$ omlaag. Bij $C = 0$ springt `JZ C 6` uit de lus, na drie keer optellen.',
    },
    {
      kind: 'learn',
      title: 'Programma en gegevens in één geheugen',
      body: `In een echte processor is elke instructie een getal: \`LOAD\` is bijvoorbeeld code $1$, \`ADD\` code $2$. Het programma staat dus als getallen in hetzelfde geheugen als de gegevens. John von Neumann beschreef dat ontwerp in $1945$, en vrijwel elke computer werkt nog zo.

Een **compiler** vertaalt code als \`x = x + 1\` naar zulke instructies. Python doet iets vergelijkbaars, met een eigen lijst instructies voor een "virtuele" processor.`,
    },
    {
      kind: 'code',
      title: 'Zelf een processor bouwen',
      body: 'Hieronder staat een processor in Python die `LOAD`, `ADD`, `OUT` en `HALT` al kent. Elke instructie is een tuple, zoals `("ADD", "A", 4)`. Voeg `SUB`, `JUMP` en `JZ` toe. Let op: bij een sprong verander je `pc`.',
      lang: 'python',
      starter: `def waarde(reg, x):
    if isinstance(x, str):
        return reg[x]
    return x

def voer_uit(programma):
    reg = {"A": 0, "B": 0, "C": 0}
    uitvoer = []
    pc = 0
    stappen = 0
    while pc < len(programma) and stappen < 10000:
        stappen += 1
        op, *args = programma[pc]
        pc += 1
        if op == "LOAD":
            reg[args[0]] = args[1]
        elif op == "ADD":
            reg[args[0]] += waarde(reg, args[1])
        elif op == "OUT":
            uitvoer.append(reg[args[0]])
        elif op == "HALT":
            break
        # voeg hier SUB, JUMP en JZ toe
    return uitvoer
`,
      solution: `def waarde(reg, x):
    if isinstance(x, str):
        return reg[x]
    return x

def voer_uit(programma):
    reg = {"A": 0, "B": 0, "C": 0}
    uitvoer = []
    pc = 0
    stappen = 0
    while pc < len(programma) and stappen < 10000:
        stappen += 1
        op, *args = programma[pc]
        pc += 1
        if op == "LOAD":
            reg[args[0]] = args[1]
        elif op == "ADD":
            reg[args[0]] += waarde(reg, args[1])
        elif op == "OUT":
            uitvoer.append(reg[args[0]])
        elif op == "HALT":
            break
        elif op == "SUB":
            reg[args[0]] -= waarde(reg, args[1])
        elif op == "JUMP":
            pc = args[0]
        elif op == "JZ":
            if reg[args[0]] == 0:
                pc = args[1]
    return uitvoer
`,
      tests: [
        { name: '2 + 3', code: 'p = [("LOAD", "A", 2), ("LOAD", "B", 3), ("ADD", "A", "B"), ("OUT", "A"), ("HALT",)]\nassert_equal(voer_uit(p), [5])' },
        { name: 'aftellen', code: 'p = [("LOAD", "A", 5), ("OUT", "A"), ("SUB", "A", 1), ("JZ", "A", 5), ("JUMP", 1), ("HALT",)]\nassert_equal(voer_uit(p), [5, 4, 3, 2, 1])' },
        { name: '4 × 3', code: 'p = [("LOAD", "A", 0), ("LOAD", "C", 3), ("ADD", "A", 4), ("SUB", "C", 1), ("JZ", "C", 6), ("JUMP", 2), ("OUT", "A"), ("HALT",)]\nassert_equal(voer_uit(p), [12])' },
      ],
      hint: 'Drie extra `elif`s. `SUB` lijkt op `ADD` met `-=`. `JUMP` zet `pc = args[0]`. `JZ` doet dat alleen `if reg[args[0]] == 0`, met `args[1]`.',
      explain: 'Een programma dat een processor nabootst heet een **emulator**. Zo draaien oude spelcomputers nu in je browser.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een processor voert eenvoudige **instructies** uit, met **registers** als kladblok en de **programmateller** als bladwijzer.
- Elke instructie doorloopt **ophalen, ontcijferen, uitvoeren**: de fetch-decode-execute-cyclus.
- De **ALU** rekent met optellers en poorten; aftrekken is optellen met het two's complement.
- **Sprongen** maken lussen en beslissingen mogelijk. Programma en gegevens staan samen in het geheugen.`,
    },
  ],
};

const unicode: Lesson = {
  id: 'co-unicode',
  title: 'Tekst en Unicode',
  summary: 'Van ASCII tot UTF-8 en emoji.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Letters zijn getallen',
      body: `Een computer kan alleen getallen opslaan. Voor tekst spreek je dus af welk getal bij welk teken hoort. De bekendste afspraak is **ASCII**, uit $1963$: $128$ tekens, genummerd van $0$ tot en met $127$. Daar passen het Engelse alfabet, cijfers, leestekens en een paar besturingstekens in, zoals "nieuwe regel".

In ASCII is \`A\` het getal $65$, \`B\` is $66$, enzovoort. In Python geeft \`ord("A")\` het getal $65$ en \`chr(65)\` weer \`"A"\`.`,
    },
    {
      kind: 'input',
      question: 'In ASCII is `A` gelijk aan $65$. Welk getal hoort bij `E`?',
      mode: 'number',
      answer: 69,
      explain: '`E` is de vijfde letter: $65 + 4 = 69$.',
    },
    {
      kind: 'learn',
      title: 'Hoofdletters en kleine letters',
      body: `De kleine \`a\` is $97$, precies $32$ meer dan \`A\`. Dat geldt voor elke letter. En $32 = 2^5$: binair verschillen \`A\` en \`a\` in maar één bit.

$$\\texttt{A} = 1000001_2, \\qquad \\texttt{a} = 1100001_2$$

Zo konden oude computers met één bitbewerking van kleine naar hoofdletters gaan.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `chr(ord("g") - 32)`?',
      options: [
        { text: '`"G"`', correct: true, why: 'Trek $32$ af van een kleine letter en je krijgt dezelfde hoofdletter.' },
        { text: '`"g"`', why: '`- 32` verandert de letter wel: van klein naar groot.' },
        { text: '`"F"`', why: 'Je gaat niet één letter terug in het alfabet, maar van het kleine naar het grote alfabet.' },
      ],
      explain: 'Werkt alleen voor `a` tot en met `z`. Voor `é` of `ß` zijn de regels ingewikkelder, en daarom heeft Python `upper()`.',
    },
    {
      kind: 'learn',
      title: 'Te weinig plaats',
      body: `In ASCII zit geen \`é\`, geen \`ë\`, geen \`€\`, geen Grieks, Arabisch of Chinees. Elk land bedacht daarom zijn eigen uitbreiding voor de getallen $128$ tot en met $255$, en die uitbreidingen spraken elkaar tegen.

Lees je tekst met de verkeerde afspraak, dan krijg je wartaal. Een bekend voorbeeld: \`café\` dat verschijnt als \`cafÃ©\`.`,
    },
    {
      kind: 'learn',
      title: 'Unicode: één lijst voor alles',
      body: `**Unicode** (versie 1.0 in $1991$) geeft elk teken uit elk schrift een eigen nummer: een **code point**. Je schrijft het hexadecimaal met \`U+\` ervoor: \`A\` is \`U+0041\`, \`é\` is \`U+00E9\`, \`€\` is \`U+20AC\`.

Er is ruimte voor $1\\,114\\,112$ code points, en ruim $150\\,000$ daarvan zijn in gebruik: letters, cijfers, wiskundige tekens, oude schriften en emoji.`,
    },
    {
      kind: 'input',
      question: '`é` is `U+00E9`. Wat is hexadecimaal $\\text{E9}$ in het tientallig stelsel?',
      mode: 'number',
      answer: 233,
      hint: '$\\text{E} = 14$, dus $\\text{E9} = 14 \\cdot 16 + 9$.',
      explain: '$14 \\cdot 16 + 9 = 233$. In Python: `ord("é")` is $233$.',
    },
    {
      kind: 'learn',
      title: 'UTF-8',
      body: `Hoe sla je die getallen op? Overal $4$ bytes gebruiken kan, maar dan wordt Engelse tekst vier keer zo groot. **UTF-8** (Ken Thompson en Rob Pike, $1992$) gebruikt $1$ tot $4$ bytes:

| code point | bytes |
|---|---|
| tot \`U+007F\` | \`0xxxxxxx\` |
| tot \`U+07FF\` | \`110xxxxx 10xxxxxx\` |
| tot \`U+FFFF\` | \`1110xxxx\` + 2 keer \`10xxxxxx\` |
| daarboven | \`11110xxx\` + 3 keer \`10xxxxxx\` |

De bits van het code point komen op de plaatsen van de \`x\`. ASCII-tekst blijft precies wat hij was: één byte per teken. Typ hieronder zelf iets.`,
      widget: { type: 'utf8', props: { text0: 'café' } },
    },
    {
      kind: 'choice',
      question: 'Hoeveel bytes heeft `€` (`U+20AC`) in UTF-8?',
      options: [
        { text: '$3$', correct: true, why: '`U+20AC` ligt tussen `U+0800` en `U+FFFF`, dus drie bytes: `11100010 10000010 10101100`.' },
        { text: '$2$', why: 'Twee bytes is genoeg tot `U+07FF`. `U+20AC` is groter.' },
        { text: '$1$', why: 'Eén byte is alleen voor ASCII, tot `U+007F`.' },
      ],
      explain: 'Kies `€` in de figuur om de drie bytes te zien.',
    },
    {
      kind: 'choice',
      question: 'Een byte begint met `10`. Wat weet je dan?',
      options: [
        { text: 'Het is een vervolgbyte: het eerste byte van dit teken staat eerder', correct: true, why: 'Alleen vervolgbytes beginnen met `10`. Een teken begint altijd met `0` of `11`.' },
        { text: 'Het teken is $10$ bytes lang', why: 'Een teken heeft hoogstens $4$ bytes. Het aantal enen vooraan het eerste byte zegt hoeveel.' },
        { text: 'Het is het getal $2$', why: 'De kopbits zijn geen getal: ze zeggen welke rol de byte heeft.' },
      ],
      explain: 'Daardoor kun je midden in een bestand altijd terugvinden waar een teken begint. Eén kapotte byte verpest maar één teken, niet de rest van de tekst.',
    },
    {
      kind: 'input',
      question: 'Hoeveel bytes is `café` in UTF-8?',
      mode: 'number',
      answer: 5,
      explain: '`c`, `a` en `f` zijn ASCII: $1$ byte elk. `é` (`U+00E9`) heeft er $2$. Samen $5$.',
    },
    {
      kind: 'learn',
      title: 'Emoji',
      body: `Ook emoji zijn code points: 😀 is \`U+1F600\` en heeft $4$ bytes. Sommige emoji bestaan uit meerdere code points die samen één plaatje vormen. 👍🏽 is een duim (\`U+1F44D\`) plus een teken voor de huidskleur (\`U+1F3FD\`).

Wat jij als één teken ziet, kan voor de computer dus uit meerdere code points bestaan. Kies 👍🏽 in de figuur.`,
      widget: { type: 'utf8', props: { text0: '👍🏽' } },
    },
    {
      kind: 'choice',
      question: 'Wat geeft `len("👍🏽")` in Python?',
      options: [
        { text: '$2$', correct: true, why: 'Python telt code points, en dit emoji bestaat uit twee code points.' },
        { text: '$1$', why: 'Je ziet één plaatje, maar Python telt de code points: de duim en de huidskleur.' },
        { text: '$8$', why: 'Dat is het aantal bytes in UTF-8. `len` op tekst telt code points, niet bytes.' },
      ],
      explain: 'Daarom is "hoeveel tekens heeft deze tekst?" lastiger dan het lijkt. Een tekst knippen midden in zo\'n emoji geeft een losse duim en een los kleurvlak.',
    },
    {
      kind: 'code',
      title: 'Hoofdletters zelf maken',
      body: 'Schrijf `hoofdletters(tekst)` zonder `upper()`: zet elke letter van `a` tot en met `z` om naar de hoofdletter, met `ord` en `chr`. Andere tekens blijven zoals ze zijn.',
      lang: 'python',
      starter: `def hoofdletters(tekst):
    uit = ""
    for c in tekst:
        uit += c
    return uit
`,
      solution: `def hoofdletters(tekst):
    uit = ""
    for c in tekst:
        if "a" <= c <= "z":
            uit += chr(ord(c) - 32)
        else:
            uit += c
    return uit
`,
      tests: [
        { name: 'een woord', code: 'assert_equal(hoofdletters("hallo"), "HALLO")' },
        { name: 'cijfers en leestekens blijven', code: 'assert_equal(hoofdletters("Wiskunde 101!"), "WISKUNDE 101!")' },
        { name: 'é blijft é', code: 'assert_equal(hoofdletters("café"), "CAFé")' },
      ],
      hint: 'Controleer `if "a" <= c <= "z":` en voeg dan `chr(ord(c) - 32)` toe.',
      explain: 'De `é` blijft staan, want die valt buiten `a` tot en met `z`. `"café".upper()` geeft wel `CAFÉ`: Python kent de regels voor alle schriften.',
    },
    {
      kind: 'code',
      title: 'Bytes tellen',
      body: 'Schrijf `utf8_lengte(tekst)`: hoeveel bytes de tekst in UTF-8 kost, zonder `encode`. Tel per code point `ord(c)`: tot `0x7F` is het $1$ byte, tot `0x7FF` $2$, tot `0xFFFF` $3$, en daarboven $4$.',
      lang: 'python',
      starter: `def utf8_lengte(tekst):
    return len(tekst)
`,
      solution: `def utf8_lengte(tekst):
    n = 0
    for c in tekst:
        p = ord(c)
        if p <= 0x7F:
            n += 1
        elif p <= 0x7FF:
            n += 2
        elif p <= 0xFFFF:
            n += 3
        else:
            n += 4
    return n
`,
      tests: [
        { name: 'ASCII', code: 'assert_equal(utf8_lengte("hallo"), 5)' },
        { name: 'café', code: 'assert_equal(utf8_lengte("café"), 5)' },
        { name: 'Grieks, Japans en emoji', code: 'for t in ["Ελληνικά", "日本語", "😀", "👍🏽", "€ 5"]:\n    assert_equal(utf8_lengte(t), len(t.encode("utf-8")))' },
      ],
      hint: 'Een lus over de tekst met `p = ord(c)` en een rij `if`/`elif` voor de vier gevallen.',
      explain: 'Grieks kost $2$ bytes per letter, Japans $3$. UTF-8 is zuinig voor talen met het Latijnse alfabet, en wordt nu door bijna alle websites gebruikt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Tekst is een rij getallen. **ASCII** had er $128$, genoeg voor Engels maar niet voor de rest van de wereld.
- **Unicode** geeft elk teken een **code point**, zoals \`U+00E9\` voor \`é\`.
- **UTF-8** schrijft een code point in $1$ tot $4$ bytes. De kopbits zeggen hoe lang een teken is, en ASCII blijft $1$ byte.
- Wat jij als één teken ziet, kan uit meerdere code points bestaan.`,
    },
  ],
};

export const computers: Course = {
  id: 'computers',
  track: 'code',
  title: 'Hoe een computer rekent',
  tagline: 'Bits, getallen, poorten, geheugen en tekst: van schakelaar tot processor.',
  description: 'Waarom geeft $0{,}1 + 0{,}2$ in bijna elke programmeertaal $0{,}30000000000000004$? Waarom sprong de YouTube-teller van Gangnam Style ooit bijna uit zijn voegen? In deze cursus daal je af naar de bodem van de computer: hoe getallen in bits worden opgeslagen, hoe negatieve en gebroken getallen werken, en hoe je met een handvol logische poorten een rekenmachine bouwt. Daarna maak je geheugen uit poorten, kijk je hoe een processor een programma afwerkt, en ontdek je hoe tekst en emoji als bytes worden opgeslagen.',
  level: 'basis',
  art: 'bits',
  lessons: [binair, negatief, kommagetallen, poorten, geheugen, processor, unicode],
};
