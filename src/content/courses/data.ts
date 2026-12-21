import type { Course, Lesson } from '../../types';

// Werken met data in Python. Alles draait om één verzonnen bestand:
// een week verkoop van een ijskraam (verkoop.csv) en een prijslijst (prijzen.csv).

const VERKOOP: [string, string, number][] = [
  ['ma', 'vanille', 12], ['ma', 'chocolade', 9], ['di', 'vanille', 15], ['di', 'aardbei', 7], ['wo', 'chocolade', 11],
  ['wo', 'vanille', 10], ['do', 'aardbei', 6], ['do', 'chocolade', 14], ['vr', 'vanille', 20], ['vr', 'aardbei', 13],
];

/** Het bestand als Python-tekst. */
const DATA_PY = `DATA = """dag,smaak,bolletjes
${VERKOOP.map((r) => r.join(',')).join('\n')}"""
`;

/** De opgeschoonde rijen als lijst van woordenboeken. */
const RIJEN_PY = `RIJEN = [
${VERKOOP.map(([d, s, n]) => `    {'dag': '${d}', 'smaak': '${s}', 'bolletjes': ${n}},`).join('\n')}
]
`;

const PRIJS_PY = `PRIJS = {'vanille': 1.50, 'chocolade': 1.75, 'aardbei': 1.60, 'pistache': 2.00}
`;

const LEES_PY = `def lees(tekst):
    regels = tekst.splitlines()
    return [regel.split(',') for regel in regels[1:]]
`;

const MUNT = "{'dag': 'za', 'smaak': 'munt', 'bolletjes': 4}";

const tabellen: Lesson = {
  id: 'da-tabellen',
  title: 'Tabellen als lijsten van rijen',
  summary: 'Een CSV-bestand lezen en de eerste vragen stellen.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Data is meestal een tabel',
      body: `Metingen, verkopen, cijfers, inschrijvingen: bijna alle data is een **tabel**. Elke rij is één ding of gebeurtenis, elke kolom één eigenschap ervan.

In deze cursus werk je met een verzonnen ijskraam. Een week lang schreef de eigenaar op hoeveel bolletjes er van elke smaak verkocht werden.`,
    },
    {
      kind: 'learn',
      title: 'Een CSV-bestand',
      body: `De eenvoudigste manier om een tabel op te slaan is een **CSV-bestand** (*comma-separated values*): gewone tekst, één rij per regel, met komma's tussen de kolommen. De eerste regel, de **kopregel**, geeft de kolommen een naam.

Schuif door de rijen en bekijk het bestand ook als tabel.`,
      widget: { type: 'csv', props: { mode0: 'tekst' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel rijen met verkopen staan er in het bestand? Tel de kopregel niet mee.',
      mode: 'number',
      answer: 10,
      explain: 'Elf regels, waarvan de eerste de kopregel is: tien verkopen.',
    },
    {
      kind: 'learn',
      title: 'Van tekst naar rijen',
      body: `In Python is het bestand eerst één lange tekst. Twee knipstappen maken er een tabel van:

\`\`\`python
regels = DATA.splitlines()
rijen = [regel.split(',') for regel in regels]
\`\`\`

\`splitlines()\` knipt de tekst bij elke nieuwe regel. \`split(',')\` knipt een regel bij elke komma. Zo krijg je een **lijst van rijen**, en elke rij is een lijst van cellen.`,
      widget: { type: 'csv', props: { mode0: 'rijen' } },
    },
    {
      kind: 'choice',
      question: "Wat geeft `'di,vanille,15'.split(',')`?",
      options: [
        { text: "`['di', 'vanille', '15']`", correct: true, why: 'Drie stukken tekst: de komma’s zelf verdwijnen.' },
        { text: "`['di,vanille,15']`", why: 'Dan was er niet geknipt. `split` knipt bij elke komma.' },
        { text: "`['di', 'vanille', 15]`", why: '`split` geeft altijd stukken tekst. De `15` blijft de tekst `\'15\'`.' },
      ],
      explain: '`split` maakt van één tekst een lijst van kleinere teksten.',
    },
    {
      kind: 'choice',
      question: 'Wat is `rijen[0]`?',
      options: [
        { text: "De kopregel: `['dag', 'smaak', 'bolletjes']`", correct: true, why: 'Python telt vanaf $0$, en de eerste regel van het bestand is de kopregel.' },
        { text: "De eerste verkoop: `['ma', 'vanille', '12']`", why: 'Dat is `rijen[1]`. De kopregel staat ervoor.' },
        { text: 'Een lege lijst', why: 'De eerste regel van het bestand is niet leeg: daar staan de namen van de kolommen.' },
      ],
      explain: 'Bij het rekenen sla je de kopregel meestal over: `rijen[1:]`.',
    },
    {
      kind: 'input',
      question: 'Wat staat er in `rijen[4][2]`? Typ alleen het getal.',
      mode: 'number',
      answer: 7,
      hint: 'Tel vanaf $0$: rij $0$ is de kopregel. Kolom $2$ is de derde kolom.',
      explain: "Rij $4$ is `['di', 'aardbei', '7']`, en kolom $2$ is het aantal bolletjes: de tekst `'7'`.",
    },
    {
      kind: 'learn',
      title: 'Alles is tekst',
      body: `Let op: elke cel is **tekst**, ook als er een getal staat. Met tekst kun je niet rekenen. Een plus plakt twee teksten aan elkaar:

\`\`\`python
'15' + '7'            # '157'
int('15') + int('7')  # 22
\`\`\`

Wil je rekenen, zet de tekst dan eerst om met \`int()\` (gehele getallen) of \`float()\` (kommagetallen).`,
    },
    {
      kind: 'choice',
      question: "Wat geeft `'12' + '9'`?",
      options: [
        { text: "`'129'`", correct: true, why: 'Twee teksten worden aan elkaar geplakt.' },
        { text: '`21`', why: 'Dat krijg je met `int(\'12\') + int(\'9\')`.' },
        { text: 'Een foutmelding', why: 'Twee teksten optellen mag: ze worden aan elkaar geplakt.' },
      ],
      explain: 'Een klassieke fout bij data: getallen die als tekst binnenkomen.',
    },
    {
      kind: 'code',
      title: 'Het bestand lezen',
      body: 'Maak `lees(tekst)` af. De functie geeft een lijst van rijen, zonder de kopregel. Elke rij is een lijst van cellen.',
      lang: 'python',
      starter: `${DATA_PY}
def lees(tekst):
    regels = tekst.splitlines()
    return regels  # knip elke regel nog op, en sla de kopregel over

print(lees(DATA)[:2])
`,
      solution: `${DATA_PY}
${LEES_PY}
print(lees(DATA)[:2])
`,
      tests: [
        { name: 'tien rijen', code: 'assert_equal(len(lees(DATA)), 10)' },
        { name: 'de eerste rij', code: "assert_equal(lees(DATA)[0], ['ma', 'vanille', '12'])" },
        { name: 'de laatste rij', code: "assert_equal(lees(DATA)[-1], ['vr', 'aardbei', '13'])" },
      ],
      hint: "`regels[1:]` slaat de kopregel over. Knip dan elke regel met `regel.split(',')`.",
      explain: 'Twee regels code, en je hebt een tabel waar je mee kunt werken.',
    },
    {
      kind: 'code',
      title: 'Alle bolletjes',
      body: 'Schrijf `totaal(rijen)`: het totale aantal verkochte bolletjes. Vergeet niet dat elke cel tekst is.',
      lang: 'python',
      starter: `${DATA_PY}
${LEES_PY}
def totaal(rijen):
    som = 0
    for rij in rijen:
        som = som + rij[2]  # let op: rij[2] is tekst
    return som
`,
      solution: `${DATA_PY}
${LEES_PY}
def totaal(rijen):
    som = 0
    for rij in rijen:
        som = som + int(rij[2])
    return som

print(totaal(lees(DATA)))
`,
      tests: [
        { name: 'de hele week', code: 'assert_equal(totaal(lees(DATA)), 117)' },
        { name: 'één rij', code: "assert_equal(totaal([['za', 'munt', '4']]), 4)" },
        { name: 'geen rijen', code: 'assert_equal(totaal([]), 0)' },
      ],
      hint: '`int(rij[2])` maakt van de tekst een getal.',
      explain: 'De ijskraam verkocht die week $117$ bolletjes.',
    },
    {
      kind: 'learn',
      title: 'Een komma in een cel',
      body: `Wat als er in een cel zelf een komma staat, zoals \`"Amsterdam, Noord"\`? Dan zet het bestand er aanhalingstekens omheen, en knipt \`split(',')\` op de verkeerde plek.

Python heeft daarom de module \`csv\`, die dat goed doet:

\`\`\`python
import csv, io
rijen = list(csv.reader(io.StringIO(DATA)))
\`\`\`

Een Nederlandse Excel slaat CSV vaak op met **puntkomma's**, omdat de komma hier het decimaalteken is. Dan schrijf je \`csv.reader(..., delimiter=';')\`.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een CSV-bestand is tekst: één rij per regel, komma's tussen de kolommen.
- \`splitlines()\` en \`split(',')\` maken er een lijst van rijen van.
- Rij $0$ is de kopregel; Python telt vanaf $0$.
- Elke cel is tekst: \`int()\` en \`float()\` maken er een getal van.`,
    },
  ],
};

const opschonen: Lesson = {
  id: 'da-opschonen',
  title: 'Opschonen',
  summary: 'Lege cellen, tikfouten en getallen die als tekst binnenkomen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Echte data is rommelig',
      body: `Data wordt door mensen ingetypt, en mensen typen verschillend: een spatie te veel, een hoofdletter, een cel overgeslagen, een tikfout, een komma in plaats van een punt.

Voor jou is \` Vanille\` hetzelfde als \`vanille\`. Voor de computer niet.`,
    },
    {
      kind: 'choice',
      question: "Wat geeft `'vanille' == ' Vanille'`?",
      options: [
        { text: '`False`', correct: true, why: 'De spatie en de hoofdletter maken het een andere tekst.' },
        { text: '`True`', why: 'Python vergelijkt teken voor teken. Een spatie en een hoofdletter tellen mee.' },
      ],
      explain: 'Wie zo telt, krijgt drie soorten vanille.',
    },
    {
      kind: 'learn',
      title: 'Opruimen in stappen',
      body: `Hieronder staat een kolom met smaken zoals ze zijn ingetypt. Hoeveel smaken zie jij? En hoeveel verschillende waarden ziet de computer?

Zet de stappen een voor een aan.`,
      widget: { type: 'opschonen' },
    },
    {
      kind: 'input',
      question: 'Hoeveel verschillende waarden staan er in de kolom vóór het opschonen?',
      mode: 'number',
      answer: 10,
      explain: 'Twaalf cellen, maar `vanille` en de lege cel komen elk twee keer voor: $10$ verschillende waarden. Voor de computer zijn dat tien smaken.',
    },
    {
      kind: 'input',
      question: 'En als je alleen "spaties weg" en "kleine letters" aanzet?',
      mode: 'number',
      answer: 5,
      explain: 'Over blijven `vanille`, `chocolade`, `aardbei`, de lege cel en de tikfout `aarbei`: vijf.',
    },
    {
      kind: 'learn',
      title: 'In Python',
      body: `\`strip()\` haalt spaties aan het begin en eind weg, \`lower()\` maakt alles klein. Je kunt ze achter elkaar zetten:

\`\`\`python
' VANILLE '.strip().lower()   # 'vanille'
\`\`\`

Tikfouten herstel je met een woordenboek van verbeteringen. \`VERBETER.get(s, s)\` geeft de verbetering als die er is, en anders \`s\` zelf:

\`\`\`python
VERBETER = {'aarbei': 'aardbei'}
VERBETER.get('aarbei', 'aarbei')     # 'aardbei'
VERBETER.get('vanille', 'vanille')   # 'vanille'
\`\`\``,
    },
    {
      kind: 'code',
      title: 'Een smaak opschonen',
      body: 'Maak `schoon(s)` af: spaties weg, kleine letters, en daarna de tikfouten uit `VERBETER` herstellen.',
      lang: 'python',
      starter: `VERBETER = {'aarbei': 'aardbei', 'choco': 'chocolade'}

def schoon(s):
    return s.strip()

print(schoon(' Vanille'))
`,
      solution: `VERBETER = {'aarbei': 'aardbei', 'choco': 'chocolade'}

def schoon(s):
    s = s.strip().lower()
    return VERBETER.get(s, s)

print(schoon(' Vanille'))
`,
      tests: [
        { name: "' Vanille' wordt 'vanille'", code: "assert_equal(schoon(' Vanille'), 'vanille')" },
        { name: "'VANILLE ' wordt 'vanille'", code: "assert_equal(schoon('VANILLE '), 'vanille')" },
        { name: "'Aarbei ' wordt 'aardbei'", code: "assert_equal(schoon('Aarbei '), 'aardbei')" },
        { name: "'Choco' wordt 'chocolade'", code: "assert_equal(schoon('Choco'), 'chocolade')" },
      ],
      hint: 'Eerst `s = s.strip().lower()`, dan `return VERBETER.get(s, s)`. De volgorde doet ertoe: `Aarbei` staat met een hoofdletter niet in het woordenboek.',
      explain: 'Eerst gelijk maken, dan opzoeken. Andersom zou `Aarbei` niet gevonden worden.',
    },
    {
      kind: 'learn',
      title: 'Een komma in een getal',
      body: `In Nederland schrijf je \`1,50\`. Python verwacht een punt: \`1.50\`. Een prijs uit een Nederlands bestand moet je dus eerst omzetten:

\`\`\`python
float('1,50'.replace(',', '.'))   # 1.5
\`\`\``,
    },
    {
      kind: 'choice',
      question: "Wat geeft `float('1,50')`?",
      options: [
        { text: 'Een foutmelding (`ValueError`)', correct: true, why: 'Python kent alleen de punt als decimaalteken.' },
        { text: '`1.5`', why: 'Dat lukt pas na `.replace(\',\', \'.\')`.' },
        { text: '`150`', why: 'Python slaat de komma niet over: hij weigert de hele tekst.' },
      ],
      explain: 'Gelukkig geeft Python hier een foutmelding. Erger is data die stilletjes verkeerd wordt gelezen.',
    },
    {
      kind: 'learn',
      title: 'Lege cellen',
      body: `Een lege cel betekent: niet bekend. Misschien was de kraam dicht, misschien vergat iemand het op te schrijven. Je kunt de rij **overslaan**, of de cel **invullen**, bijvoorbeeld met $0$.

Die keuze verandert de uitkomst.`,
    },
    {
      kind: 'input',
      question: 'Drie dagen: $10$ bolletjes, $20$ bolletjes en een lege cel. Je vult de lege cel met $0$. Wat is dan het gemiddelde?',
      mode: 'number',
      answer: 10,
      explain: '$(10 + 20 + 0) : 3 = 10$. Sla je de lege cel over, dan is het $(10 + 20) : 2 = 15$. Een lege cel is niet hetzelfde als nul.',
    },
    {
      kind: 'code',
      title: 'Tekst naar getal',
      body: "Schrijf `getal(s)`: zet tekst om in een kommagetal. Een Nederlandse komma mag, spaties eromheen ook. Een lege cel geeft `None` (Pythons woord voor 'niets').",
      lang: 'python',
      starter: `def getal(s):
    return float(s)

print(getal('1.75'))
`,
      solution: `def getal(s):
    s = s.strip()
    if s == '':
        return None
    return float(s.replace(',', '.'))

print(getal('1,50'))
`,
      tests: [
        { name: "'1,50' wordt 1.5", code: "assert_equal(getal('1,50'), 1.5)" },
        { name: "'1.75' blijft 1.75", code: "assert_equal(getal('1.75'), 1.75)" },
        { name: "' 2 ' wordt 2.0", code: "assert_equal(getal(' 2 '), 2.0)" },
        { name: 'een lege cel geeft None', code: "assert getal('') is None, 'verwacht None'" },
        { name: 'alleen spaties geeft ook None', code: "assert getal('  ') is None, 'verwacht None'" },
      ],
      hint: 'Eerst `strip()`. Is er dan niets over, geef `None`. Anders `float(s.replace(\',\', \'.\'))`.',
      explain: 'Zo’n kleine functie schrijf je één keer, en dan gebruik je hem voor elke kolom met getallen.',
    },
    {
      kind: 'choice',
      question: 'Je gooit $30$ van de $200$ rijen weg, omdat er een lege cel in staat. Wat doe je bij je uitkomst?',
      options: [
        { text: 'Erbij zeggen dat $30$ rijen niet meetellen, en waarom', correct: true, why: 'Dan kan de lezer zelf inschatten of dat de uitkomst verandert.' },
        { text: 'Niets: de overige $170$ rijen zijn toch goed', why: 'Misschien zijn de lege rijen juist bijzonder, bijvoorbeeld de drukste dagen. Wie het niet weet, trekt dan een verkeerde conclusie.' },
        { text: 'De lege cellen stilletjes invullen met het gemiddelde', why: 'Dan lijkt het of je $200$ metingen hebt, terwijl $30$ ervan verzonnen zijn.' },
      ],
      explain: 'Opschonen is ook kiezen. Eerlijk is: vertellen welke keuzes je maakte.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- \`strip()\` en \`lower()\` maken teksten gelijk; een woordenboek herstelt tikfouten.
- \`replace(',', '.')\` maakt van een Nederlands kommagetal iets wat \`float()\` begrijpt.
- Een lege cel is niet hetzelfde als nul: kies bewust, en vertel wat je deed.`,
    },
  ],
};

const filteren: Lesson = {
  id: 'da-filteren',
  title: 'Filteren en sorteren',
  summary: 'Alleen de rijen die ertoe doen, in de goede volgorde.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Rijen met namen',
      body: `\`rij[1]\` is lastig te lezen: welke kolom was dat ook alweer? Daarom maak je van elke rij liever een **woordenboek**, met de kolomnamen als sleutels:

\`\`\`python
{'dag': 'ma', 'smaak': 'vanille', 'bolletjes': 12}
\`\`\`

Nu schrijf je \`rij['smaak']\`, en dat lees je meteen. De module \`csv\` doet dit voor je met \`csv.DictReader\`. In de rest van de cursus zijn de rijen al opgeschoond, en is \`bolletjes\` een getal.`,
    },
    {
      kind: 'learn',
      title: 'Filteren',
      body: `**Filteren** is alleen de rijen houden die aan een voorwaarde voldoen. Dat gaat met een lijst-expressie met \`if\`:

\`\`\`python
[r for r in rijen if r['smaak'] == 'vanille']
\`\`\`

Probeer het: kies een smaak, of een minimum aantal bolletjes.`,
      widget: { type: 'filteren', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoeveel rijen hebben minstens $12$ bolletjes?',
      mode: 'number',
      answer: 5,
      explain: '$12, 15, 14, 20$ en $13$: vijf rijen.',
    },
    {
      kind: 'input',
      question: 'En hoeveel rijen zijn vanille **én** hebben minstens $12$ bolletjes?',
      mode: 'number',
      answer: 3,
      explain: 'Vanille: $12, 15, 10, 20$. Daarvan zijn er drie minstens $12$.',
    },
    {
      kind: 'input',
      question: "Met `or` in plaats van `and`: `r['smaak'] == 'vanille' or r['bolletjes'] >= 12`. Hoeveel rijen blijven er over?",
      mode: 'number',
      answer: 6,
      hint: 'Alle vier de vanillerijen, plus de andere rijen met minstens $12$.',
      explain: 'De vier vanillerijen, plus chocolade op donderdag ($14$) en aardbei op vrijdag ($13$): zes. Met `or` hou je meer rijen over, met `and` minder.',
    },
    {
      kind: 'learn',
      title: 'Sorteren',
      body: `\`sorted\` zet een lijst op volgorde. Bij rijen moet je zeggen **waarop** je sorteert. Dat doe je met \`key\`:

\`\`\`python
sorted(rijen, key=lambda r: r['bolletjes'])
\`\`\`

\`lambda r: r['bolletjes']\` is een minifunctie: geef haar een rij, en ze geeft het aantal bolletjes terug. Met \`reverse=True\` komt het grootste bovenaan.

Kies in de figuur een volgorde. Sorteren verandert de volgorde, maar niet welke rijen er zijn.`,
      widget: { type: 'filteren', props: {} },
    },
    {
      kind: 'choice',
      question: "Welke rij staat bovenaan na `sorted(rijen, key=lambda r: r['bolletjes'], reverse=True)`?",
      options: [
        { text: 'vrijdag, vanille, $20$', correct: true, why: 'Met `reverse=True` komt het grootste aantal bovenaan.' },
        { text: 'donderdag, aardbei, $6$', why: 'Dat is de kleinste. Zonder `reverse=True` stond die bovenaan.' },
        { text: 'maandag, vanille, $12$', why: 'Dat is de eerste rij van het bestand. `sorted` verandert de volgorde juist.' },
      ],
      explain: 'Aflopend sorteren en de eerste paar nemen: zo maak je een top-lijst.',
    },
    {
      kind: 'input',
      question: 'Hoeveel bolletjes zijn de drie beste rijen samen?',
      mode: 'number',
      answer: 49,
      explain: '$20 + 15 + 14 = 49$. In Python: `sorted(...)[:3]` neemt de eerste drie.',
    },
    {
      kind: 'order',
      question: 'Je wilt weten hoeveel bolletjes vanille er verkocht zijn, uit een rommelig bestand. Zet de stappen in een goede volgorde.',
      items: ['Lees het bestand', 'Maak de smaken schoon', 'Hou alleen de vanillerijen', 'Tel de bolletjes op'],
      explain: 'Opschonen moet vóór het filteren. Anders vindt `== \'vanille\'` de rijen met ` Vanille` en `VANILLE ` niet, en tel je te weinig.',
    },
    {
      kind: 'code',
      title: 'Eén smaak',
      body: 'Schrijf `van_smaak(rijen, smaak)`: alleen de rijen van die smaak, in de volgorde van het bestand.',
      lang: 'python',
      starter: `${RIJEN_PY}
def van_smaak(rijen, smaak):
    return rijen

print(len(van_smaak(RIJEN, 'vanille')))
`,
      solution: `${RIJEN_PY}
def van_smaak(rijen, smaak):
    return [r for r in rijen if r['smaak'] == smaak]

print(len(van_smaak(RIJEN, 'vanille')))
`,
      tests: [
        { name: 'vier keer vanille', code: "assert_equal(len(van_smaak(RIJEN, 'vanille')), 4)" },
        { name: 'aardbei op di, do en vr', code: "assert_equal([r['dag'] for r in van_smaak(RIJEN, 'aardbei')], ['di', 'do', 'vr'])" },
        { name: 'geen munt', code: "assert_equal(van_smaak(RIJEN, 'munt'), [])" },
      ],
      hint: "`[r for r in rijen if r['smaak'] == smaak]`",
      explain: 'Een filter is één regel code. De rijen blijven in dezelfde volgorde.',
    },
    {
      kind: 'code',
      title: 'Een top-lijst',
      body: 'Schrijf `top(rijen, n)`: de `n` rijen met de meeste bolletjes, de grootste eerst.',
      lang: 'python',
      starter: `${RIJEN_PY}
def top(rijen, n):
    return sorted(rijen, key=lambda r: r['bolletjes'])[:n]

print(top(RIJEN, 3))
`,
      solution: `${RIJEN_PY}
def top(rijen, n):
    return sorted(rijen, key=lambda r: r['bolletjes'], reverse=True)[:n]

print(top(RIJEN, 3))
`,
      tests: [
        { name: 'de top drie', code: "assert_equal([r['bolletjes'] for r in top(RIJEN, 3)], [20, 15, 14])" },
        { name: 'nummer één is vrijdag', code: "assert_equal(top(RIJEN, 1)[0]['dag'], 'vr')" },
        { name: 'een top nul is leeg', code: 'assert_equal(top(RIJEN, 0), [])' },
      ],
      hint: 'Er ontbreekt één ding: `reverse=True`.',
      explain: 'Sorteren en afknippen met `[:n]`: de top-lijst staat er.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Rijen als woordenboeken: \`rij['smaak']\` in plaats van \`rij[1]\`.
- Filteren: \`[r for r in rijen if ...]\`; \`and\` houdt minder over, \`or\` meer.
- Sorteren: \`sorted(rijen, key=lambda r: ..., reverse=True)\`, en \`[:n]\` voor een top-lijst.`,
    },
  ],
};

const groeperen: Lesson = {
  id: 'da-groeperen',
  title: 'Groeperen en samenvatten',
  summary: 'Totalen en gemiddelden per categorie met een woordenboek.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Per smaak',
      body: `Welke smaak verkocht het best? Je wilt geen tien rijen zien, maar drie getallen: één per smaak. Dat heet **groeperen**: rijen met dezelfde waarde in één kolom bij elkaar nemen, en ze samenvatten tot één getal.`,
    },
    {
      kind: 'learn',
      title: 'Bakjes vullen',
      body: `Druk steeds op **Volgende rij**. Elke rij gaat naar het bakje van haar smaak, en het totaal in dat bakje groeit.`,
      widget: { type: 'groeperen', props: { agg0: 'som' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel bolletjes vanille zijn er die week verkocht?',
      mode: 'number',
      answer: 57,
      explain: '$12 + 15 + 10 + 20 = 57$.',
    },
    {
      kind: 'learn',
      title: 'In Python',
      body: `De bakjes zijn een woordenboek. Voor elke rij tel je de bolletjes op bij het bakje van haar smaak:

\`\`\`python
totaal = {}
for r in rijen:
    s = r['smaak']
    totaal[s] = totaal.get(s, 0) + r['bolletjes']
\`\`\`

\`totaal.get(s, 0)\` geeft wat er al in het bakje zit, of $0$ als het bakje nog niet bestaat.`,
    },
    {
      kind: 'choice',
      question: "Wat gaat er mis met `totaal[s] = totaal[s] + r['bolletjes']`?",
      options: [
        { text: 'Een foutmelding (`KeyError`) bij de eerste rij van elke smaak', correct: true, why: 'Bij een nieuwe smaak staat er nog niets in het woordenboek, dus `totaal[s]` bestaat niet.' },
        { text: 'Niets, het werkt hetzelfde', why: 'Vierkante haken geven een foutmelding als de sleutel er niet in staat. `.get(s, 0)` niet.' },
        { text: 'De eerste rij wordt twee keer geteld', why: 'Er wordt niets dubbel geteld. Het probleem is dat de sleutel nog niet bestaat.' },
      ],
      explain: 'Daarom `.get(s, 0)`: begin bij nul als het bakje nog leeg is.',
    },
    {
      kind: 'learn',
      title: 'Tellen en middelen',
      body: `Een bakje hoeft niet op te tellen. Het kan ook **tellen**: hoeveel rijen er in zitten. En met allebei maak je een **gemiddelde**: totaal gedeeld door aantal.

Kies in de figuur "aantal" en "gemiddelde".`,
      widget: { type: 'groeperen', props: { agg0: 'aantal' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel bolletjes aardbei werden er gemiddeld per rij verkocht? Rond af op twee decimalen.',
      mode: 'number',
      answer: '26/3',
      tolerance: 0.001,
      explain: '$7 + 6 + 13 = 26$ bolletjes in $3$ rijen: $26 : 3 \\approx 8{,}67$.',
    },
    {
      kind: 'input',
      question: 'Groepeer nu per **dag** in plaats van per smaak. Hoeveel bolletjes werden er op vrijdag verkocht?',
      mode: 'number',
      answer: 33,
      explain: 'Vrijdag: $20$ vanille en $13$ aardbei, samen $33$. Groeperen kan op elke kolom.',
    },
    {
      kind: 'code',
      title: 'Totaal per kolom',
      body: "Schrijf `totaal_per(rijen, kolom)`: een woordenboek met voor elke waarde in `kolom` het totale aantal bolletjes. `totaal_per(RIJEN, 'smaak')` geeft het totaal per smaak, `totaal_per(RIJEN, 'dag')` per dag.",
      lang: 'python',
      starter: `${RIJEN_PY}
def totaal_per(rijen, kolom):
    totaal = {}
    for r in rijen:
        totaal[r[kolom]] = r['bolletjes']  # telt nog niet op
    return totaal

print(totaal_per(RIJEN, 'smaak'))
`,
      solution: `${RIJEN_PY}
def totaal_per(rijen, kolom):
    totaal = {}
    for r in rijen:
        k = r[kolom]
        totaal[k] = totaal.get(k, 0) + r['bolletjes']
    return totaal

print(totaal_per(RIJEN, 'smaak'))
`,
      tests: [
        { name: 'per smaak', code: "assert_equal(totaal_per(RIJEN, 'smaak'), {'vanille': 57, 'chocolade': 34, 'aardbei': 26})" },
        { name: 'vrijdag', code: "assert_equal(totaal_per(RIJEN, 'dag')['vr'], 33)" },
        { name: 'geen rijen', code: "assert_equal(totaal_per([], 'smaak'), {})" },
      ],
      hint: "`totaal[k] = totaal.get(k, 0) + r['bolletjes']`, met `k = r[kolom]`.",
      explain: 'Eén functie voor elke vraag van de vorm "hoeveel per …".',
    },
    {
      kind: 'code',
      title: 'Gemiddelde per kolom',
      body: 'Maak `gemiddelde_per(rijen, kolom)` af. De som en het aantal per groep worden al bijgehouden. Geef een woordenboek terug met per groep het gemiddelde.',
      lang: 'python',
      starter: `${RIJEN_PY}
def gemiddelde_per(rijen, kolom):
    som = {}
    aantal = {}
    for r in rijen:
        k = r[kolom]
        som[k] = som.get(k, 0) + r['bolletjes']
        aantal[k] = aantal.get(k, 0) + 1
    return som  # deel nog door het aantal

print(gemiddelde_per(RIJEN, 'smaak'))
`,
      solution: `${RIJEN_PY}
def gemiddelde_per(rijen, kolom):
    som = {}
    aantal = {}
    for r in rijen:
        k = r[kolom]
        som[k] = som.get(k, 0) + r['bolletjes']
        aantal[k] = aantal.get(k, 0) + 1
    gem = {}
    for k in som:
        gem[k] = som[k] / aantal[k]
    return gem

print(gemiddelde_per(RIJEN, 'smaak'))
`,
      tests: [
        { name: 'vanille gemiddeld 14,25', code: "assert_equal(gemiddelde_per(RIJEN, 'smaak')['vanille'], 14.25)" },
        { name: 'aardbei gemiddeld 26/3', code: "assert_equal(gemiddelde_per(RIJEN, 'smaak')['aardbei'], 26 / 3)" },
        { name: 'maandag gemiddeld 10,5', code: "assert_equal(gemiddelde_per(RIJEN, 'dag')['ma'], 10.5)" },
      ],
      hint: 'Maak een nieuw woordenboek `gem`, en vul het met `gem[k] = som[k] / aantal[k]` voor elke `k in som`.',
      explain: 'Twee bakjes per groep, één deling aan het eind. Zo werkt elk gemiddelde per groep.',
    },
    {
      kind: 'choice',
      question: 'Vanille heeft het hoogste totaal. Welke vraag stel je voordat je zegt dat vanille het populairst is?',
      options: [
        { text: 'Was vanille op meer dagen te koop dan de andere smaken?', correct: true, why: 'Vanille staat op vier dagen in de lijst, de andere smaken op drie. Een eerlijkere vergelijking is het gemiddelde per dag dat de smaak er was.' },
        { text: 'Geen: het totaal zegt alles', why: 'Een totaal hangt ook af van hoe vaak iets meedeed. Vanille staat vier keer in de lijst, de rest drie keer.' },
        { text: 'Zijn de aantallen gehele getallen?', why: 'Dat verandert niets aan de vergelijking.' },
      ],
      explain: 'Ook per dag dat de smaak er was, wint vanille: gemiddeld $14{,}25$, tegen $11{,}33$ en $8{,}67$. Maar dat moet je wel even nagaan.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Groeperen: rijen met dezelfde waarde in een kolom samennemen.
- Een woordenboek houdt per groep één getal bij; \`.get(k, 0)\` begint bij nul.
- Totaal, aantal en gemiddelde (totaal gedeeld door aantal) zijn de meest gebruikte samenvattingen.
- Vergelijk groepen eerlijk: let op hoe vaak elke groep meedoet.`,
    },
  ],
};

const koppelen: Lesson = {
  id: 'da-koppelen',
  title: 'Tabellen koppelen',
  summary: 'Twee bestanden samenvoegen via een gemeenschappelijke sleutel.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Twee bestanden',
      body: `Hoeveel geld leverde de week op? In de verkoop staan geen prijzen. Die staan in een tweede bestand:

| smaak | prijs |
|---|---|
| vanille | € 1,50 |
| chocolade | € 1,75 |
| aardbei | € 1,60 |
| pistache | € 2,00 |

Beide bestanden hebben de kolom \`smaak\`. Via die **sleutel** kun je ze koppelen.`,
    },
    {
      kind: 'learn',
      title: 'Een opzoektabel',
      body: `Maak van de prijslijst een woordenboek, met de smaak als sleutel:

\`\`\`python
prijs = {r['smaak']: r['prijs'] for r in prijsrijen}
# {'vanille': 1.5, 'chocolade': 1.75, ...}
\`\`\`

Nu zoek je voor elke verkoop de prijs op met \`prijs[r['smaak']]\`.`,
    },
    {
      kind: 'input',
      question: 'Wat leverde vanille die week op? Er gingen $57$ bolletjes over de toonbank.',
      mode: 'number',
      answer: '57*1.5',
      tolerance: 0.0001,
      unit: '€',
      explain: '$57 \\times 1{,}50 = 85{,}50$ euro.',
    },
    {
      kind: 'input',
      question: 'En alle smaken samen? Chocolade: $34$ bolletjes, aardbei: $26$.',
      mode: 'number',
      answer: '57*1.5+34*1.75+26*1.6',
      tolerance: 0.0001,
      unit: '€',
      explain: '$85{,}50 + 59{,}50 + 41{,}60 = 186{,}60$ euro.',
    },
    {
      kind: 'learn',
      title: 'Wat niet past',
      body: `Op zaterdag verkocht de kraam een nieuwe smaak: munt. Die staat nog niet in de prijslijst. En pistache staat wel in de prijslijst, maar is niet verkocht.

Er zijn drie manieren om te koppelen. Probeer ze alle drie.`,
      widget: { type: 'koppelen', props: { how0: 'links' } },
    },
    {
      kind: 'choice',
      question: "Wat gebeurt er bij `prijs['munt']`?",
      options: [
        { text: 'Een foutmelding (`KeyError`)', correct: true, why: 'Munt staat niet in het woordenboek.' },
        { text: 'Je krijgt $0$', why: 'Python verzint geen waarde. Een prijs van nul zou ook verkeerd zijn.' },
        { text: 'Je krijgt `None`', why: "Dat doet `prijs.get('munt')`, niet de vierkante haken." },
      ],
      explain: 'Een foutmelding is hier eigenlijk nuttig: je merkt dat er iets ontbreekt.',
    },
    {
      kind: 'choice',
      question: 'Je wilt per verkochte smaak de omzet weten. Welke manier van koppelen past daarbij?',
      options: [
        { text: 'Alle verkopen', correct: true, why: 'Elke verkoop blijft staan. Munt verschijnt met een lege prijs, zodat je ziet dat die prijs nog ontbreekt.' },
        { text: 'Alleen in allebei', why: 'Dan verdwijnt munt stilletjes. Niemand ziet dat er vier bolletjes geen prijs hebben.' },
        { text: 'Alles', why: 'Dan komt pistache erbij, die niet verkocht is. Die rij hoort niet bij een omzetoverzicht.' },
      ],
      explain: 'De manier van koppelen hangt af van je vraag. Kies er een waarbij niets ongemerkt verdwijnt.',
    },
    {
      kind: 'learn',
      title: 'Vaktaal',
      body: `De drie manieren hebben vaste namen. Je komt ze tegen in databases (SQL) en in de Python-bibliotheek pandas:

| in de figuur | naam |
|---|---|
| alleen in allebei | *inner join* |
| alle verkopen | *left join* |
| alles | *outer join* |`,
    },
    {
      kind: 'choice',
      question: "In de prijslijst staat vanille per ongeluk twee keer: eerst voor € 1,50, daarna voor € 1,60. Wat geeft `{r['smaak']: r['prijs'] for r in prijsrijen}`?",
      options: [
        { text: 'Vanille kost € 1,60: de laatste wint', correct: true, why: 'Elke sleutel komt maar één keer voor. De tweede keer overschrijft de eerste.' },
        { text: 'Een foutmelding', why: 'Python waarschuwt niet. Het overschrijven gebeurt ongemerkt.' },
        { text: 'Vanille kost € 1,55, het gemiddelde', why: 'Een woordenboek middelt niet. Het onthoudt alleen de laatste waarde.' },
      ],
      explain: 'Controleer daarom of je sleutel echt uniek is, bijvoorbeeld door te kijken of het aantal sleutels gelijk is aan het aantal rijen.',
    },
    {
      kind: 'code',
      title: 'De omzet',
      body: 'Schrijf `omzet(rijen, prijs)`: het totale bedrag van alle verkopen. Smaken zonder prijs sla je over.',
      lang: 'python',
      starter: `${RIJEN_PY}${PRIJS_PY}
def omzet(rijen, prijs):
    totaal = 0
    for r in rijen:
        totaal = totaal + r['bolletjes']  # nog zonder prijs
    return totaal

print(omzet(RIJEN, PRIJS))
`,
      solution: `${RIJEN_PY}${PRIJS_PY}
def omzet(rijen, prijs):
    totaal = 0
    for r in rijen:
        if r['smaak'] in prijs:
            totaal = totaal + r['bolletjes'] * prijs[r['smaak']]
    return totaal

print(round(omzet(RIJEN, PRIJS), 2))
`,
      tests: [
        { name: 'de hele week: € 186,60', code: 'assert_equal(round(omzet(RIJEN, PRIJS), 2), 186.6)' },
        { name: 'munt zonder prijs telt niet mee', code: `assert_equal(round(omzet(RIJEN + [${MUNT}], PRIJS), 2), 186.6)` },
        { name: 'geen verkopen', code: 'assert_equal(omzet([], PRIJS), 0)' },
      ],
      hint: "`if r['smaak'] in prijs:` en dan `r['bolletjes'] * prijs[r['smaak']]` optellen.",
      explain: '`in` controleert of een sleutel in het woordenboek staat, en voorkomt zo de `KeyError`. We ronden af op centen, omdat kommagetallen in een computer net niet exact zijn.',
    },
    {
      kind: 'code',
      title: 'Wat ontbreekt er?',
      body: 'Overslaan is goed, maar je wilt wel weten **wat** je oversloeg. Schrijf `zonder_prijs(rijen, prijs)`: de smaken die geen prijs hebben, elk één keer, in de volgorde waarin ze voor het eerst voorkomen.',
      lang: 'python',
      starter: `${RIJEN_PY}${PRIJS_PY}
def zonder_prijs(rijen, prijs):
    missen = []
    return missen
`,
      solution: `${RIJEN_PY}${PRIJS_PY}
def zonder_prijs(rijen, prijs):
    missen = []
    for r in rijen:
        if r['smaak'] not in prijs and r['smaak'] not in missen:
            missen.append(r['smaak'])
    return missen

print(zonder_prijs(RIJEN + [${MUNT}], PRIJS))
`,
      tests: [
        { name: 'in de week ontbreekt niets', code: 'assert_equal(zonder_prijs(RIJEN, PRIJS), [])' },
        { name: 'munt ontbreekt', code: `assert_equal(zonder_prijs(RIJEN + [${MUNT}], PRIJS), ['munt'])` },
        { name: 'munt maar één keer', code: `assert_equal(zonder_prijs(RIJEN + [${MUNT}, ${MUNT}], PRIJS), ['munt'])` },
      ],
      hint: "Loop door de rijen. Voeg `r['smaak']` toe als die `not in prijs` is en ook nog `not in missen`.",
      explain: 'Met deze lijst kun je je uitkomst eerlijk melden: "€ 186,60, zonder de munt, waarvan nog geen prijs bekend is."',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Twee tabellen koppel je via een gemeenschappelijke **sleutel**.
- Een woordenboek is een opzoektabel: \`prijs[smaak]\`.
- Kies hoe je koppelt: alleen wat in allebei staat, alles van links, of alles.
- Controleer of sleutels uniek zijn, en meld wat niet gekoppeld kon worden.`,
    },
  ],
};

const tonen: Lesson = {
  id: 'da-laten-zien',
  title: 'Laten zien',
  summary: 'Een grafiek in tekst, en de regels voor een eerlijke figuur.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Begin met het antwoord',
      body: `Wie jouw uitkomst leest, wil eerst het antwoord, in één zin:

> Vanille verkocht het best: 57 van de 117 bolletjes.

Pas daarna komt een tabel of figuur, als bewijs.`,
    },
    {
      kind: 'input',
      question: 'Welk percentage van alle bolletjes was vanille? Rond af op één decimaal.',
      mode: 'number',
      answer: '57/117*100',
      tolerance: 0.002,
      unit: '%',
      explain: '$57 : 117 \\approx 0{,}487$: bijna de helft, $48{,}7\\%$.',
    },
    {
      kind: 'learn',
      title: 'Een grafiek van tekens',
      body: `Een staafdiagram kun je ook met tekst maken: elke balk is een rij tekens. Jij kiest hoeveel bolletjes één teken waard is.

Kies een schaal waarbij de balken goed te vergelijken zijn en toch op het scherm passen.`,
      widget: { type: 'tekstgrafiek', props: { data0: 'smaak', scale0: 3 } },
    },
    {
      kind: 'input',
      question: 'Eén teken is $5$ bolletjes. Hoeveel tekens lang wordt de balk van vanille ($57$)? Rond af op een heel getal.',
      mode: 'number',
      answer: 11,
      explain: '$57 : 5 = 11{,}4$, afgerond $11$ tekens.',
    },
    {
      kind: 'learn',
      title: 'Netjes onder elkaar',
      body: `Met een f-string zet je de namen netjes in een kolom. \`{smaak:<10}\` vult de naam aan met spaties tot $10$ tekens:

\`\`\`python
for smaak, n in totaal.items():
    print(f"{smaak:<10} {'█' * round(n / 3)} {n}")
\`\`\`

\`\`\`
vanille    ███████████████████ 57
chocolade  ███████████ 34
aardbei    █████████ 26
\`\`\``,
    },
    {
      kind: 'code',
      title: 'Eén balk',
      body: "Schrijf `balk(n, schaal)`: een rij `'#'`-tekens, één per `schaal` bolletjes, afgerond op een heel getal.",
      lang: 'python',
      starter: `def balk(n, schaal):
    return '#' * n

print(balk(57, 3))
`,
      solution: `def balk(n, schaal):
    return '#' * round(n / schaal)

print(balk(57, 3))
`,
      tests: [
        { name: 'vanille op schaal 3', code: "assert_equal(balk(57, 3), '#' * 19)" },
        { name: 'aardbei op schaal 3', code: "assert_equal(balk(26, 3), '#' * 9)" },
        { name: 'nul geeft een lege balk', code: "assert_equal(balk(0, 5), '')" },
      ],
      hint: "`'#' * round(n / schaal)`",
      explain: 'Tekst keer een getal herhaalt de tekst: `\'#\' * 3` is `\'###\'`.',
    },
    {
      kind: 'code',
      title: 'De hele grafiek',
      body: "Schrijf `grafiek(totaal, schaal)`: een lijst van regels, één per sleutel van `totaal`, in de vorm `'vanille ' + balk`. Een woordenboek doorloop je met `totaal.items()`.",
      lang: 'python',
      starter: `def balk(n, schaal):
    return '#' * round(n / schaal)

def grafiek(totaal, schaal):
    regels = []
    return regels

for regel in grafiek({'vanille': 57, 'chocolade': 34, 'aardbei': 26}, 3):
    print(regel)
`,
      solution: `def balk(n, schaal):
    return '#' * round(n / schaal)

def grafiek(totaal, schaal):
    regels = []
    for smaak, n in totaal.items():
        regels.append(smaak + ' ' + balk(n, schaal))
    return regels

for regel in grafiek({'vanille': 57, 'chocolade': 34, 'aardbei': 26}, 3):
    print(regel)
`,
      tests: [
        { name: 'één smaak', code: "assert_equal(grafiek({'munt': 6}, 3), ['munt ##'])" },
        { name: 'twee smaken', code: "assert_equal(grafiek({'vanille': 57, 'aardbei': 26}, 3), ['vanille ' + '#' * 19, 'aardbei ' + '#' * 9])" },
        { name: 'leeg', code: 'assert_equal(grafiek({}, 1), [])' },
      ],
      hint: "`for smaak, n in totaal.items():` en dan `regels.append(smaak + ' ' + balk(n, schaal))`.",
      explain: 'Lees, schoon, groepeer, teken: je hebt nu de hele weg van bestand tot figuur zelf geschreven.',
    },
    {
      kind: 'learn',
      title: 'Eerlijke figuren',
      body: `Een figuur kan misleiden zonder dat er één getal fout is. Hieronder staan aardbei en chocolade, maar de as begint bij $24$. Schuif hem naar $0$.

De belangrijkste regels:

- Bij een staafdiagram begint de as bij **nul**.
- Figuren die je vergelijkt, krijgen **dezelfde schaal**.
- Vermeld de **eenheid** en waar de data vandaan komt.
- Vertel wat je **wegliet** bij het opschonen.`,
      widget: { type: 'as', props: { a: 26, b: 34, labels: ['aardbei', 'chocolade'], start0: 24 } },
    },
    {
      kind: 'choice',
      question: 'Met de as vanaf $24$ lijkt chocolade vijf keer zo goed te verkopen als aardbei. Hoeveel procent meer is het echt? Kies het beste antwoord.',
      options: [
        { text: 'Ongeveer $31\\%$ meer', correct: true, why: '$34 : 26 \\approx 1{,}31$.' },
        { text: '$400\\%$ meer', why: 'Dat suggereert de afgeknotte as: $(34 - 24) : (26 - 24) = 5$. Het echte verschil is veel kleiner.' },
        { text: '$8\\%$ meer', why: 'Het verschil is $8$ bolletjes, maar dat is $8$ van de $26$: ruim $30\\%$.' },
      ],
      explain: 'Een staaf staat voor een hoeveelheid. Als je de onderkant wegknipt, kloppen de verhoudingen niet meer.',
    },
    {
      kind: 'choice',
      question: 'Wat zet je bij een eerlijke uitkomst? Kies alles wat klopt.',
      multi: true,
      options: [
        { text: 'Hoeveel rijen je wegliet, en waarom', correct: true, why: 'Zo kan de lezer inschatten of dat de uitkomst verandert.' },
        { text: 'Waar de data vandaan komt', correct: true, why: 'Een verzonnen ijskraam is iets anders dan de kassa van een echte.' },
        { text: 'De eenheid: bolletjes, euro’s, procenten', correct: true, why: 'Zonder eenheid kan een getal alles betekenen.' },
        { text: 'Alleen de figuur die je conclusie het best steunt', why: 'Dan laat je de lezer niet zelf oordelen. Laat ook zien wat niet in je verhaal past.' },
      ],
      explain: 'Een goede figuur laat de lezer zelf controleren wat jij concludeert.',
    },
    {
      kind: 'learn',
      title: 'Wat pandas voor je doet',
      body: `Alles wat je in deze cursus met de hand deed, doet de bibliotheek **pandas** in één regel per stap:

\`\`\`python
import pandas as pd
df = pd.read_csv('verkoop.csv')
df['smaak'] = df['smaak'].str.strip().str.lower()
df[df['bolletjes'] >= 12]
df.groupby('smaak')['bolletjes'].sum()
df.merge(prijzen, on='smaak', how='left')
\`\`\`

Lezen, opschonen, filteren, groeperen, koppelen: je herkent elke regel. Omdat je weet wat er onder de motorkap gebeurt, snap je ook wanneer het misgaat.`,
    },
    {
      kind: 'learn',
      title: 'Wat je nu kunt',
      body: `Je hebt de hele weg afgelegd van bestand tot antwoord:

- een CSV-bestand **lezen** als lijst van rijen;
- **opschonen**: spaties, hoofdletters, tikfouten, kommagetallen, lege cellen;
- **filteren** en **sorteren**;
- **groeperen**: totalen en gemiddelden per groep;
- **koppelen** via een sleutel, zonder dat er iets ongemerkt verdwijnt;
- het antwoord **laten zien**, eerlijk en leesbaar.`,
    },
  ],
};

export const data: Course = {
  id: 'data',
  track: 'code',
  title: 'Werken met data in Python',
  tagline: 'Van een rommelig bestand naar een helder antwoord, in een paar regels Python.',
  description: 'De meeste code ter wereld verwerkt data: metingen, verkopen, temperaturen, inschrijvingen. Je leert een CSV-bestand inlezen, gegevens opschonen, filteren, groeperen en samenvatten, en de uitkomst zo laten zien dat een ander hem begrijpt. Alles in gewoon Python, zodat je ziet wat bibliotheken als pandas voor je doen.',
  level: 'basis',
  art: 'table',
  prereq: ['python'],
  lessons: [tabellen, opschonen, filteren, groeperen, koppelen, tonen],
};
