import type { Course, Lesson } from '../../types';

// Python: denken in code. Eén bouwsteen per stap, met direct een kleine vraag of oefening.

const waarden: Lesson = {
  id: 'py-waarden',
  title: 'Waarden en variabelen',
  summary: 'Getallen, tekst en waar/onwaar, en namen om ze te onthouden.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een computer volgt instructies',
      body: `Een programma is een lijstje instructies. De computer voert ze **letterlijk** uit, van boven naar beneden.

\`\`\`python
print("Hallo, wereld")
\`\`\`

\`print\` laat iets zien op het scherm. Tekst zet je tussen aanhalingstekens, zodat Python weet waar hij begint en eindigt.`,
    },
    {
      kind: 'choice',
      question: 'Wat laat `print("2 + 3")` zien?',
      options: [
        { text: '`2 + 3`', correct: true, why: 'Tussen aanhalingstekens is het tekst. Python rekent er niet mee.' },
        { text: '`5`', why: 'Dat krijg je met `print(2 + 3)`, zonder aanhalingstekens.' },
        { text: 'Een foutmelding', why: 'Er is niets mis: het is gewoon een stukje tekst.' },
      ],
      explain: 'Aanhalingstekens betekenen: "neem dit letterlijk over". Zonder aanhalingstekens rekent Python.',
    },
    {
      kind: 'learn',
      title: 'Python als rekenmachine',
      body: `Zonder aanhalingstekens rekent Python:

\`\`\`python
print(2 + 3 * 4)     # 14
print((2 + 3) * 4)   # 20
\`\`\`

Vermenigvuldigen is \`*\` en delen is \`/\`. De gewone rekenvolgorde geldt: eerst keer en gedeeld door, dan plus en min. Met haakjes bepaal je zelf de volgorde.

Alles achter een \`#\` is commentaar: een notitie voor mensen, die Python overslaat.`,
    },
    {
      kind: 'input',
      question: 'Wat laat `print(10 - 2 * 3)` zien?',
      mode: 'number',
      answer: 4,
      explain: 'Eerst $2 \\cdot 3 = 6$, dan $10 - 6 = 4$. Wil je eerst aftrekken, schrijf dan `(10 - 2) * 3`.',
    },
    {
      kind: 'learn',
      title: 'Drie soorten delen',
      body: `Je hebt $7$ eieren en dozen voor $2$ eieren. Python kent drie manieren van delen:

\`\`\`python
7 / 2    # 3.5  gewone deling
7 // 2   # 3    hoeveel volle dozen
7 % 2    # 1    hoeveel eieren blijven over
\`\`\`

\`//\` heet **gehele deling**, \`%\` heet **modulo**: de rest. En \`**\` is machtsverheffen: \`2 ** 3\` is $2^3 = 8$.`,
    },
    {
      kind: 'choice',
      question: 'Wat levert `17 % 5` op?',
      options: [
        { text: '`2`', correct: true, why: '$17 = 3 \\cdot 5 + 2$. Er blijven $2$ over.' },
        { text: '`3`', why: 'Dat is `17 // 5`: het aantal keer dat $5$ erin past.' },
        { text: '`3.4`', why: 'Dat is `17 / 5`, de gewone deling.' },
      ],
      explain: 'Met `%` test je ook of iets deelbaar is: `n % 2 == 0` betekent "$n$ is even".',
    },
    {
      kind: 'input',
      question: 'Wat is de waarde van `2 ** 10`?',
      mode: 'number',
      answer: 1024,
      explain: '$2^{10} = 1024$. Daarom is een kilobyte in de informatica soms $1024$ bytes.',
    },
    {
      kind: 'learn',
      title: 'Soorten waarden',
      body: `Elke waarde in Python heeft een **type**:

| voorbeeld | type | betekenis |
|---|---|---|
| \`42\` | \`int\` | geheel getal |
| \`3.14\` | \`float\` | kommagetal |
| \`"kat"\` | \`str\` | tekst (string) |
| \`True\` | \`bool\` | waar of onwaar |

Let op: kommagetallen schrijf je met een **punt**. En \`"3"\` is tekst, terwijl \`3\` een getal is.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `"3" + "3"`?',
      options: [
        { text: '`"33"`', correct: true, why: 'Plus op twee stukken tekst plakt ze aan elkaar.' },
        { text: '`6`', why: 'Dat geeft `3 + 3`, met getallen. Hier staan aanhalingstekens omheen.' },
        { text: 'Een foutmelding', why: 'Tekst plus tekst mag. Tekst plus getal, zoals `"3" + 3`, geeft wel een fout.' },
      ],
      explain: 'Hetzelfde teken doet iets anders bij een ander type. Daarom is het belangrijk te weten wat voor waarde je in handen hebt.',
    },
    {
      kind: 'learn',
      title: 'Variabelen zijn namen',
      body: `Met \`=\` geef je een waarde een naam:

\`\`\`python
uren = 3
minuten = uren * 60
\`\`\`

Lees \`=\` als **"wordt"**, niet als "is gelijk aan". Python rekent eerst de rechterkant uit en hangt dan het naamkaartje links aan het resultaat. Hier wordt \`minuten\` dus $180$.`,
    },
    {
      kind: 'choice',
      body: '```python\nx = 5\nx = x + 1\n```',
      question: 'Wat is `x` na deze twee regels?',
      options: [
        { text: '`6`', correct: true, why: 'Rechts staat de oude $x$ plus één: $5 + 1 = 6$. Dat wordt de nieuwe $x$.' },
        { text: '`5`', why: 'De tweede regel geeft $x$ een nieuwe waarde.' },
        { text: 'Een foutmelding, want $x$ kan niet gelijk zijn aan $x + 1$', why: 'In Python betekent `=` "wordt", geen gelijkheid. Dus: $x$ wordt de oude $x$ plus één.' },
      ],
      explain: '`x = x + 1` is heel gewoon in programmeren: het verhoogt $x$ met één.',
    },
    {
      kind: 'code',
      title: 'Reken om',
      body: 'Een film duurt `2` uur en `17` minuten. Reken met de variabelen `uren` en `minuten` de totale duur in minuten uit, in de variabele `totaal`.',
      lang: 'python',
      starter: `uren = 2
minuten = 17
totaal = 0  # pas deze regel aan

print(totaal)
`,
      solution: `uren = 2
minuten = 17
totaal = uren * 60 + minuten

print(totaal)
`,
      tests: [
        { name: 'totaal is 137', code: 'assert_equal(totaal, 137)' },
      ],
      hint: 'Een uur heeft $60$ minuten: `uren * 60`, en daar komen de losse minuten bij.',
      explain: '`totaal = uren * 60 + minuten` werkt ook als je `uren` of `minuten` later verandert. Dat is de kracht van namen.',
    },
    {
      kind: 'choice',
      title: 'Een klassieke valkuil',
      body: '```python\na = 5\nb = a\na = 7\n```',
      question: 'Wat is `b` na deze drie regels?',
      options: [
        { text: '`5`', correct: true, why: 'Bij `b = a` was de waarde $5$. Daarna krijgt alleen `a` een nieuw kaartje.' },
        { text: '`7`', why: '`b = a` koppelt `b` niet blijvend aan `a`. Het neemt alleen de waarde van dat moment.' },
        { text: 'Een foutmelding', why: 'Er is niets mis met deze code.' },
      ],
      explain: 'Variabelen zijn naamkaartjes op waarden, geen formules die steeds opnieuw worden uitgerekend. Bij lijsten wordt dit subtieler; daar komen we op terug.',
    },
    {
      kind: 'learn',
      title: 'Tekst samenstellen',
      body: `Met een **f-string** zet je waarden midden in tekst. Zet een \`f\` voor de aanhalingstekens:

\`\`\`python
naam = "Ada"
jaar = 1843
zin = f"{naam} schreef in {jaar} code."
\`\`\`

Alles tussen \`{ }\` wordt uitgerekend en ingevoegd. (Ada Lovelace schreef in $1843$ het eerste gepubliceerde computerprogramma.) Nog een paar handige dingen: \`len(zin)\` is de lengte, \`zin.upper()\` zet alles in hoofdletters.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `f"Ik heb {2 + 3} katten"`?',
      options: [
        { text: '`"Ik heb 5 katten"`', correct: true, why: 'Wat tussen accolades staat, rekent Python uit.' },
        { text: '`"Ik heb {2 + 3} katten"`', why: 'Dat krijg je zonder de `f` ervoor.' },
        { text: '`"Ik heb 2 + 3 katten"`', why: 'De accolades zeggen: reken dit uit en zet de uitkomst hier.' },
      ],
      explain: 'De `f` staat voor "format": de tekst wordt ingevuld met waarden.',
    },
    {
      kind: 'code',
      title: 'Een begroeting',
      body: 'Maak de variabele `begroeting` met de tekst `Hallo, Ada!`. Gebruik een f-string met de variabele `naam`.',
      lang: 'python',
      starter: `naam = "Ada"
begroeting = ""

print(begroeting)
`,
      solution: `naam = "Ada"
begroeting = f"Hallo, {naam}!"

print(begroeting)
`,
      tests: [
        { name: 'begroeting is "Hallo, Ada!"', code: 'assert_equal(begroeting, "Hallo, Ada!")' },
      ],
      hint: '`f"Hallo, {naam}!"`',
      explain: 'Verander `naam` in `"Alan"` en de begroeting verandert mee.',
    },
  ],
};

const functies: Lesson = {
  id: 'py-functies',
  title: 'Functies',
  summary: 'Een stukje code een naam geven, en het steeds opnieuw gebruiken.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een eigen bewerking',
      body: `Een **functie** is een recept: er gaat iets in, er komt iets uit.

\`\`\`python
def kwadraat(x):
    return x * x

print(kwadraat(7))   # 49
\`\`\`

- \`def\` begint het recept, met daarna de naam en tussen haakjes de invoer \`x\`;
- \`return\` geeft de uitkomst terug.

\`kwadraat(7)\` voert het recept uit met \`x\` gelijk aan $7$.`,
    },
    {
      kind: 'input',
      question: 'Wat is `kwadraat(3) + 1`?',
      mode: 'number',
      answer: 10,
      explain: '`kwadraat(3)` geeft $9$ terug, en $9 + 1 = 10$. Een functieaanroep gedraagt zich als de waarde die eruit komt.',
    },
    {
      kind: 'learn',
      title: 'Inspringen telt',
      body: `Wat bij de functie hoort, staat **ingesprongen**: vier spaties naar rechts. De dubbele punt na \`def ...\` kondigt dat blok aan.

\`\`\`python
def dubbel(x):
    y = 2 * x
    return y

print(dubbel(4))
\`\`\`

De twee ingesprongen regels vormen samen de functie. De laatste regel staat weer tegen de kantlijn, en hoort er dus niet bij.`,
    },
    {
      kind: 'choice',
      question: 'Wat laat het programma hierboven zien?',
      options: [
        { text: '`8`', correct: true, why: 'De laatste regel roept `dubbel(4)` aan: $y$ wordt $8$ en dat komt terug.' },
        { text: 'Niets: de functie wordt alleen gedefinieerd', why: 'Het definiëren alleen doet inderdaad niets, maar de laatste regel roept de functie aan.' },
        { text: '`4`', why: 'De functie verdubbelt: $2 \\cdot 4 = 8$.' },
      ],
      explain: 'Een functie definiëren is het recept opschrijven. Pas bij een aanroep zoals `dubbel(4)` wordt het uitgevoerd.',
    },
    {
      kind: 'code',
      title: 'Celsius naar Fahrenheit',
      body: 'Schrijf `fahrenheit(c)` die een temperatuur in graden Celsius omrekent naar Fahrenheit: $F = \\tfrac{9}{5}C + 32$.',
      lang: 'python',
      starter: `def fahrenheit(c):
    pass  # vervang dit door return ...

print(fahrenheit(100))
`,
      solution: `def fahrenheit(c):
    return 9 / 5 * c + 32

print(fahrenheit(100))
`,
      tests: [
        { name: '100 °C = 212 °F', code: 'assert_equal(fahrenheit(100), 212)' },
        { name: '0 °C = 32 °F', code: 'assert_equal(fahrenheit(0), 32)' },
        { name: '−40 °C = −40 °F', code: 'assert_equal(fahrenheit(-40), -40)' },
      ],
      hint: '`return 9 / 5 * c + 32`',
      explain: 'Bij $-40$ komen de schalen samen: $\\tfrac95 \\cdot (-40) + 32 = -40$.',
    },
    {
      kind: 'learn',
      title: 'print of return?',
      body: `\`print\` laat iets zien aan **mensen**. \`return\` geeft een waarde terug aan de rest van het **programma**, zodat je er verder mee kunt rekenen.

Een functie zonder \`return\` geeft de speciale waarde \`None\` terug: "niets".`,
    },
    {
      kind: 'choice',
      body: '```python\ndef a(x):\n    print(x * 2)\n\ndef b(x):\n    return x * 2\n```',
      question: 'Wat gebeurt er bij `a(3) + 1` en bij `b(3) + 1`?',
      options: [
        { text: '`b(3) + 1` geeft `7`; `a(3) + 1` geeft een fout', correct: true, why: '`a` laat $6$ zien, maar geeft `None` terug. En `None + 1` kan niet.' },
        { text: 'Beide geven `7`', why: '`print` laat iets zien, maar geeft geen waarde terug aan de rest van het programma.' },
        { text: 'Beide geven een fout', why: '`b` geeft netjes $6$ terug, en $6 + 1 = 7$.' },
      ],
      explain: '`print` is voor mensen, `return` is voor de rest van je code.',
    },
    {
      kind: 'learn',
      title: 'Meer invoer',
      body: `Een functie kan meer invoerwaarden hebben, gescheiden door komma's:

\`\`\`python
def oppervlakte(breedte, hoogte):
    return breedte * hoogte

print(oppervlakte(3, 5))   # 15
\`\`\`

De waarden gaan op volgorde naar binnen: \`breedte\` wordt $3$ en \`hoogte\` wordt $5$.`,
    },
    {
      kind: 'code',
      title: 'Pythagoras',
      body: 'Schrijf `hypotenusa(a, b)`: de lengte van de schuine zijde van een rechthoekige driehoek met rechthoekszijden `a` en `b`. Volgens Pythagoras is dat $\\sqrt{a^2 + b^2}$. In Python is $\\sqrt{x}$ hetzelfde als `x ** 0.5`.',
      lang: 'python',
      starter: `def hypotenusa(a, b):
    return 0

print(hypotenusa(3, 4))
`,
      solution: `def hypotenusa(a, b):
    return (a * a + b * b) ** 0.5

print(hypotenusa(3, 4))
`,
      tests: [
        { name: '3-4-5', code: 'assert_equal(hypotenusa(3, 4), 5.0)' },
        { name: '5-12-13', code: 'assert_equal(hypotenusa(5, 12), 13.0)' },
        { name: '1-1-√2', code: 'assert abs(hypotenusa(1, 1) - 2 ** 0.5) < 1e-12' },
      ],
      hint: 'Zet haakjes om de som: `(a * a + b * b) ** 0.5`. Anders trekt Python alleen de wortel uit `b * b`.',
      explain: 'Machtsverheffen gaat vóór optellen, dus de haakjes zijn nodig.',
    },
    {
      kind: 'learn',
      title: 'Functies gebruiken functies',
      body: `Kleine functies met duidelijke namen kun je combineren tot grotere:

\`\`\`python
def afstand(x1, y1, x2, y2):
    return hypotenusa(x2 - x1, y2 - y1)
\`\`\`

Een invoerwaarde kan ook een **standaardwaarde** krijgen:

\`\`\`python
def macht(x, n=2):
    return x ** n
\`\`\`

Geef je \`n\` niet mee, dan is \`n\` gewoon $2$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `macht(3)` met de functie hierboven?',
      options: [
        { text: '`9`', correct: true, why: '`n` krijgt de standaardwaarde $2$, dus $3^2 = 9$.' },
        { text: '`27`', why: 'Dat is `macht(3, 3)`. Zonder tweede waarde is `n` gelijk aan $2$.' },
        { text: 'Een foutmelding', why: 'Dankzij `n=2` mag je de tweede waarde weglaten.' },
      ],
      explain: 'Standaardwaarden maken functies makkelijk in het gewone geval, en flexibel als het nodig is.',
    },
    {
      kind: 'code',
      title: 'Gemiddelde en afwijking',
      body: 'Schrijf `gemiddelde3(a, b, c)`: het gemiddelde van drie getallen. Schrijf daarna `afwijking(a, b, c)`: hoeveel `a` van dat gemiddelde afwijkt (`a` min het gemiddelde). Gebruik in `afwijking` je eigen `gemiddelde3`.',
      lang: 'python',
      starter: `def gemiddelde3(a, b, c):
    return 0

def afwijking(a, b, c):
    return 0
`,
      solution: `def gemiddelde3(a, b, c):
    return (a + b + c) / 3

def afwijking(a, b, c):
    return a - gemiddelde3(a, b, c)
`,
      tests: [
        { name: 'gemiddelde3(1, 2, 3) = 2', code: 'assert_equal(gemiddelde3(1, 2, 3), 2)' },
        { name: 'gemiddelde3(10, 0, 5) = 5', code: 'assert_equal(gemiddelde3(10, 0, 5), 5)' },
        { name: 'afwijking(10, 0, 5) = 5', code: 'assert_equal(afwijking(10, 0, 5), 5)' },
        { name: 'afwijking(1, 2, 3) = −1', code: 'assert_equal(afwijking(1, 2, 3), -1)' },
      ],
      hint: 'Let op de haakjes: `(a + b + c) / 3`.',
      explain: 'Werkt `gemiddelde3`, dan hoeft `afwijking` zich nergens meer druk om te maken. Zo bouw je grote programma\'s uit kleine, betrouwbare stukken.',
    },
    {
      kind: 'learn',
      title: 'Wat in de functie gebeurt, blijft in de functie',
      body: `Een variabele die je **binnen** een functie maakt, is een nieuw naamkaartje dat alleen daar bestaat. Dat heet een **lokale** variabele.

Zo kun je een functie begrijpen zonder te weten welke namen de rest van het programma gebruikt.`,
    },
    {
      kind: 'choice',
      body: '```python\nx = 10\n\ndef f():\n    x = 99\n    return x\n\nf()\nprint(x)\n```',
      question: 'Wat laat dit programma zien?',
      options: [
        { text: '`10`', correct: true, why: 'De `x` binnen `f` is lokaal: een ander kaartje dat alleen in de functie bestaat.' },
        { text: '`99`', why: 'De `x = 99` binnen `f` raakt de `x` buiten de functie niet.' },
        { text: 'Een foutmelding', why: 'De code is geldig.' },
      ],
      explain: 'Dit heet **scope**: elke functie heeft haar eigen namen.',
    },
  ],
};

const beslissingen: Lesson = {
  id: 'py-beslissingen',
  title: 'Beslissingen',
  summary: 'Met `if`, `elif` en `else` laat je je programma kiezen.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Waar of niet waar',
      body: `Een vergelijking levert \`True\` of \`False\` op:

\`\`\`python
3 < 5     # True
2 == 3    # False: is 2 gelijk aan 3?
2 != 3    # True: is 2 ongelijk aan 3?
\`\`\`

Verder zijn er \`>\`, \`<=\` (kleiner of gelijk) en \`>=\`. Let op: één \`=\` geeft een naam, twee \`==\` vergelijkt.`,
    },
    {
      kind: 'choice',
      question: 'Met welke code vraag je: "is `x` gelijk aan $5$?"',
      options: [
        { text: '`x == 5`', correct: true, why: 'Twee is-tekens: vergelijken.' },
        { text: '`x = 5`', why: 'Dat geeft `x` de waarde $5$. Het stelt geen vraag.' },
        { text: '`x != 5`', why: 'Dat vraagt juist of `x` ongelijk is aan $5$.' },
      ],
      explain: 'Een veelgemaakte fout. Onthoud: `=` is "wordt", `==` is "is gelijk aan?".',
    },
    {
      kind: 'learn',
      title: 'Als … dan',
      body: `Met \`if\` kiest je programma een pad:

\`\`\`python
def advies(temperatuur):
    if temperatuur < 15:
        return "jas aan"
    return "geen jas"
\`\`\`

Is de voorwaarde waar, dan voert Python het ingesprongen blok uit. Zo niet, dan slaat hij het over.`,
    },
    {
      kind: 'choice',
      question: 'Wat geeft `advies(20)`?',
      options: [
        { text: '`"geen jas"`', correct: true, why: '$20 < 15$ is onwaar, dus het blok wordt overgeslagen.' },
        { text: '`"jas aan"`', why: 'Dat geldt alleen als de temperatuur onder de $15$ is.' },
        { text: 'Beide', why: 'Een `return` stopt de functie. Er komt altijd precies één antwoord uit.' },
      ],
      explain: 'Na `return "jas aan"` is de functie klaar. Daarom is er geen `else` nodig voor het tweede geval.',
    },
    {
      kind: 'code',
      title: 'Absolute waarde',
      body: 'Schrijf `absoluut(x)`: de afstand van `x` tot $0$. Dus `absoluut(-7)` is `7` en `absoluut(3)` is `3`. Gebruik geen ingebouwde functie `abs`, maar een `if`.',
      lang: 'python',
      starter: `def absoluut(x):
    return x
`,
      solution: `def absoluut(x):
    if x < 0:
        return -x
    return x
`,
      tests: [
        { name: 'absoluut(-7) = 7', code: 'assert_equal(absoluut(-7), 7)' },
        { name: 'absoluut(3) = 3', code: 'assert_equal(absoluut(3), 3)' },
        { name: 'absoluut(0) = 0', code: 'assert_equal(absoluut(0), 0)' },
      ],
      hint: 'Is `x` negatief, geef dan `-x` terug.',
      explain: 'Net als bij `advies`: na `return -x` stopt de functie al, dus een `else` is niet nodig.',
    },
    {
      kind: 'learn',
      title: 'Meer paden: elif en else',
      body: `\`elif\` ("else if") voegt een extra voorwaarde toe, \`else\` vangt de rest op:

\`\`\`python
def oordeel(cijfer):
    if cijfer >= 8:
        return "goed"
    elif cijfer >= 5.5:
        return "voldoende"
    else:
        return "onvoldoende"
\`\`\`

Python test van boven naar beneden en neemt de **eerste** voorwaarde die klopt.`,
    },
    {
      kind: 'choice',
      question: 'Wat geeft `oordeel(9)`?',
      options: [
        { text: '`"goed"`', correct: true, why: 'De eerste voorwaarde, $9 \\geq 8$, klopt al. De rest wordt niet meer bekeken.' },
        { text: '`"voldoende"`', why: '$9 \\geq 5{,}5$ klopt ook, maar Python neemt de eerste voorwaarde die waar is.' },
        { text: '`"onvoldoende"`', why: '`else` geldt alleen als geen enkele voorwaarde klopt.' },
      ],
      explain: 'De volgorde van de voorwaarden doet ertoe. Zet je de $5{,}5$ bovenaan, dan krijgt niemand meer een "goed".',
    },
    {
      kind: 'learn',
      title: 'Combineren met and, or, not',
      body: `- \`a and b\` is waar als **beide** waar zijn;
- \`a or b\` is waar als **minstens één** waar is;
- \`not a\` draait waar en onwaar om.

Bijvoorbeeld: \`leeftijd >= 12 and leeftijd < 18\` is waar voor tieners.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `not (True and False) or False`?',
      options: [
        { text: '`True`', correct: true, why: '`True and False` is `False`; `not False` is `True`; `True or False` is `True`.' },
        { text: '`False`', why: 'Werk het stap voor stap uit, met de haakjes eerst.' },
      ],
      explain: 'Net als bij rekenen: eerst de haakjes, dan van binnen naar buiten.',
    },
    {
      kind: 'learn',
      title: 'Schrikkeljaren',
      body: `Een jaar is een schrikkeljaar als het deelbaar is door $4$, **behalve** als het deelbaar is door $100$, **tenzij** het ook deelbaar is door $400$.

- $2024$: deelbaar door $4$, niet door $100$. Schrikkeljaar.
- $1900$: deelbaar door $100$, niet door $400$. Geen schrikkeljaar.
- $2000$: deelbaar door $400$. Wel een schrikkeljaar.`,
    },
    {
      kind: 'choice',
      question: 'Is $2100$ een schrikkeljaar?',
      options: [
        { text: 'Nee', correct: true, why: '$2100$ is deelbaar door $100$, maar niet door $400$.' },
        { text: 'Ja', why: 'Deelbaar door $4$ is niet genoeg: eeuwjaren zijn alleen schrikkeljaar als ze deelbaar zijn door $400$.' },
      ],
      explain: 'Deze regel komt uit de gregoriaanse kalender van $1582$. Een jaar duurt gemiddeld ongeveer $365{,}2425$ dagen, en $365 + \\tfrac14 - \\tfrac1{100} + \\tfrac1{400} = 365{,}2425$.',
    },
    {
      kind: 'code',
      title: 'Schrikkeljaren in code',
      body: 'Schrijf `schrikkeljaar(j)` die `True` of `False` teruggeeft. Tip: `j % 4 == 0` test of `j` deelbaar is door $4$.',
      lang: 'python',
      starter: `def schrikkeljaar(j):
    return j % 4 == 0
`,
      solution: `def schrikkeljaar(j):
    return (j % 4 == 0 and j % 100 != 0) or j % 400 == 0
`,
      tests: [
        { name: '2024 is een schrikkeljaar', code: 'assert schrikkeljaar(2024)' },
        { name: '2023 niet', code: 'assert not schrikkeljaar(2023)' },
        { name: '1900 niet', code: 'assert not schrikkeljaar(1900)' },
        { name: '2000 wel', code: 'assert schrikkeljaar(2000)' },
      ],
      hint: '"Deelbaar door $4$ en niet door $100$" of "deelbaar door $400$".',
      explain: 'Eén regel met `and` en `or` vangt alle drie de gevallen.',
    },
    {
      kind: 'code',
      title: 'De grootste van drie',
      body: 'Schrijf `grootste(a, b, c)` die de grootste van de drie teruggeeft, zonder `max`. Een handig plan: onthoud de grootste tot nu toe in een variabele `g`. Begin met `a` en vervang `g` als je iets groters tegenkomt.',
      lang: 'python',
      starter: `def grootste(a, b, c):
    g = a
    return g
`,
      solution: `def grootste(a, b, c):
    g = a
    if b > g:
        g = b
    if c > g:
        g = c
    return g
`,
      tests: [
        { name: 'grootste(1, 2, 3) = 3', code: 'assert_equal(grootste(1, 2, 3), 3)' },
        { name: 'grootste(9, 2, 3) = 9', code: 'assert_equal(grootste(9, 2, 3), 9)' },
        { name: 'grootste(4, 8, 8) = 8', code: 'assert_equal(grootste(4, 8, 8), 8)' },
        { name: 'negatieve getallen', code: 'assert_equal(grootste(-5, -2, -9), -2)' },
      ],
      hint: 'Twee losse `if`-regels: één voor `b`, één voor `c`.',
      explain: 'Het patroon "houd de beste tot nu toe bij" kom je overal tegen. In de volgende les doe je het met een lus, voor willekeurig veel getallen.',
    },
  ],
};

const lussen: Lesson = {
  id: 'py-lussen',
  title: 'Herhalen met lussen',
  summary: '`for` en `while`: dezelfde instructies vaak uitvoeren zonder ze vaak te schrijven.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'De for-lus',
      body: `Een **lus** herhaalt een blok code. De \`for\`-lus loopt een rij getallen af:

\`\`\`python
for i in range(4):
    print(i)
\`\`\`

Dit laat \`0\`, \`1\`, \`2\` en \`3\` zien. \`range(4)\` levert vier getallen, maar begint bij $0$. Het ingesprongen blok wordt voor elk getal één keer uitgevoerd.`,
    },
    {
      kind: 'choice',
      question: 'Welke getallen levert `range(3)`?',
      options: [
        { text: '`0`, `1`, `2`', correct: true, why: 'Drie getallen, te beginnen bij $0$.' },
        { text: '`1`, `2`, `3`', why: 'Python begint met tellen bij $0$.' },
        { text: '`0`, `1`, `2`, `3`', why: 'Dat zijn er vier. De $3$ zelf doet niet mee.' },
      ],
      explain: '`range(n)` levert $0, 1, \\ldots, n-1$: precies $n$ getallen.',
    },
    {
      kind: 'learn',
      title: 'Begin, eind en stap',
      body: `\`range\` kan ook met een begin en een stapgrootte:

\`\`\`python
range(1, 6)       # 1, 2, 3, 4, 5
range(2, 10, 3)   # 2, 5, 8
\`\`\`

Het begin doet mee, het eind **niet**: je stopt er net vóór.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel getallen levert `range(0, 20, 5)`?',
      mode: 'number',
      answer: 4,
      explain: '$0, 5, 10, 15$. De $20$ zelf doet niet mee.',
    },
    {
      kind: 'learn',
      title: 'Optellen in een lus',
      body: `Zo tel je $1 + 2 + \\cdots + 10$ op:

\`\`\`python
som = 0
for i in range(1, 11):
    som = som + i
print(som)   # 55
\`\`\`

Volg \`som\` ronde na ronde: $0 \\to 1 \\to 3 \\to 6 \\to 10 \\to \\cdots \\to 55$. Begin met een startwaarde, en werk die in elke ronde bij. Dat heet het **accumulatorpatroon**.`,
    },
    {
      kind: 'input',
      question: 'Begin met `som = 0` en voer `for i in range(1, 5): som = som + i` uit. Wat is `som`?',
      mode: 'number',
      answer: 10,
      explain: '$1 + 2 + 3 + 4 = 10$. De $5$ doet niet mee.',
    },
    {
      kind: 'code',
      title: 'Faculteit',
      body: 'Schrijf `faculteit(n)` die $n! = 1 \\cdot 2 \\cdot 3 \\cdots n$ berekent met een `for`-lus. Spreek af: $0! = 1$. Tip: `resultaat *= k` is een afkorting van `resultaat = resultaat * k`.',
      lang: 'python',
      starter: `def faculteit(n):
    resultaat = 1
    # vermenigvuldig met 1, 2, ..., n
    return resultaat
`,
      solution: `def faculteit(n):
    resultaat = 1
    for k in range(1, n + 1):
        resultaat *= k
    return resultaat
`,
      tests: [
        { name: '0! = 1', code: 'assert_equal(faculteit(0), 1)' },
        { name: '5! = 120', code: 'assert_equal(faculteit(5), 120)' },
        { name: '20! klopt (Python-getallen zijn onbegrensd)', code: 'assert_equal(faculteit(20), 2432902008176640000)' },
      ],
      hint: 'Je wilt $k = 1$ tot en met $n$, dus `range(1, n + 1)`.',
      explain: 'Bij een product begin je met $1$, bij een som met $0$. Python rekent met willekeurig grote gehele getallen: `faculteit(100)` heeft $158$ cijfers.',
    },
    {
      kind: 'order',
      question: 'Zet de onderdelen van het accumulatorpatroon in de goede volgorde.',
      items: [
        'Kies een startwaarde voor het resultaat (bijv. `0` voor een som, `1` voor een product)',
        'Loop over alle elementen',
        'Werk binnen de lus het resultaat bij met het huidige element',
        'Geef na de lus het resultaat terug',
      ],
      explain: 'Een veelgemaakte fout is de `return` binnen de lus zetten. Dan stopt de functie al na de eerste ronde.',
    },
    {
      kind: 'learn',
      title: 'De while-lus',
      body: `Soms weet je niet van tevoren hoe vaak je moet herhalen. Dan gebruik je \`while\`: herhaal **zolang** een voorwaarde waar is.

\`\`\`python
n = 1
while n < 100:
    n = n * 2
\`\`\`

Python controleert de voorwaarde vóór elke ronde. Is ze onwaar, dan gaat hij verder na de lus.`,
    },
    {
      kind: 'input',
      question: 'Wat is `n` na de lus hierboven?',
      mode: 'number',
      answer: 128,
      explain: '$1, 2, 4, 8, 16, 32, 64, 128$. Bij $128$ is $n < 100$ onwaar en stopt de lus.',
    },
    {
      kind: 'learn',
      title: 'Het vermoeden van Collatz',
      body: `Neem een positief geheel getal. Is het even, halveer het. Is het oneven, neem $3n + 1$. Herhaal dat. Vanaf $6$:

$$\\begin{gathered} 6 \\to 3 \\to 10 \\to 5 \\to 16 \\\\ \\to 8 \\to 4 \\to 2 \\to 1 \\end{gathered}$$

Iedereen die het probeert, komt uiteindelijk bij $1$ uit. Maar niemand heeft ooit bewezen dat dat voor **elk** getal zo is.`,
    },
    {
      kind: 'input',
      question: 'Wat komt er na $7$ in de rij van Collatz?',
      mode: 'number',
      answer: 22,
      explain: '$7$ is oneven, dus $3 \\cdot 7 + 1 = 22$. Daarna $11, 34, 17, 52, \\ldots$',
    },
    {
      kind: 'code',
      title: 'Collatz-stappen tellen',
      body: 'Schrijf `collatz_stappen(n)` die telt hoeveel stappen het duurt om van `n` bij $1$ te komen. Voor $6$ zijn dat er $8$.',
      lang: 'python',
      starter: `def collatz_stappen(n):
    stappen = 0
    return stappen
`,
      solution: `def collatz_stappen(n):
    stappen = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        stappen += 1
    return stappen
`,
      tests: [
        { name: 'collatz_stappen(1) = 0', code: 'assert_equal(collatz_stappen(1), 0)' },
        { name: 'collatz_stappen(6) = 8', code: 'assert_equal(collatz_stappen(6), 8)' },
        { name: 'collatz_stappen(27) = 111', code: 'assert_equal(collatz_stappen(27), 111)' },
      ],
      hint: '`while n != 1:` en binnen de lus een `if` voor even of oneven. Tel bij elke ronde één stap op.',
      explain: 'Het getal $27$ klimt onderweg tot $9232$ voordat het naar $1$ zakt. Het vermoeden is met computers gecontroleerd tot ver voorbij $10^{20}$, maar nog altijd onbewezen.',
    },
    {
      kind: 'learn',
      title: 'Priemgetallen testen',
      body: `Een **priemgetal** is groter dan $1$ en alleen deelbaar door $1$ en zichzelf. Om $n$ te testen, probeer je delers $2, 3, 4, \\ldots$

Je hoeft niet verder te zoeken dan $\\sqrt n$. Als $n = a \\cdot b$, dan is één van de twee hoogstens $\\sqrt n$. Bijvoorbeeld $91 = 7 \\cdot 13$: de deler $7$ vind je al voordat je bij $\\sqrt{91} \\approx 9{,}5$ bent.`,
    },
    {
      kind: 'choice',
      question: 'Tot welke deler moet je zoeken om te weten of $97$ een priemgetal is?',
      options: [
        { text: 'Tot en met $9$', correct: true, why: '$9 \\cdot 9 = 81 \\leq 97$, maar $10 \\cdot 10 = 100 > 97$.' },
        { text: 'Tot en met $48$', why: 'Dat is de helft van $97$. Veel verder dan nodig.' },
        { text: 'Tot en met $96$', why: 'Dat werkt wel, maar het is tien keer zoveel werk.' },
      ],
      explain: 'In code: blijf zoeken zolang `d * d <= n`. Dat is sneller en preciezer dan met wortels rekenen.',
    },
    {
      kind: 'code',
      title: 'Priemtest',
      body: 'Schrijf `is_priem(n)`: `True` als `n` een priemgetal is, anders `False`. Probeer delers `d` vanaf $2$, zolang `d * d <= n`.',
      lang: 'python',
      starter: `def is_priem(n):
    return True
`,
      solution: `def is_priem(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True
`,
      tests: [
        { name: '0 en 1 zijn geen priemgetal', code: 'assert not is_priem(0) and not is_priem(1)' },
        { name: '2, 3 en 97 zijn priem', code: 'assert is_priem(2) and is_priem(3) and is_priem(97)' },
        { name: '91 = 7 · 13 niet', code: 'assert not is_priem(91)' },
        { name: 'er zijn 25 priemgetallen onder de 100', code: 'assert_equal(sum(1 for k in range(100) if is_priem(k)), 25)' },
      ],
      hint: 'Vang eerst `n < 2` af. Gooi daarna `False` terug zodra `n % d == 0`.',
      explain: 'Vind je geen deler tot en met $\\sqrt n$, dan bestaat er ook geen grotere: die zou een partner kleiner dan $\\sqrt n$ hebben, en die had je al getest.',
    },
  ],
};

const lijsten: Lesson = {
  id: 'py-lijsten',
  title: 'Lijsten en woordenboeken',
  summary: 'Verzamelingen van waarden: ordenen, filteren, tellen.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Lijsten',
      body: `Een **lijst** bewaart meerdere waarden op volgorde, tussen vierkante haken:

\`\`\`python
p = [2, 3, 5, 7, 11]
p[0]     # 2   tellen begint bij 0!
p[1]     # 3
len(p)   # 5
\`\`\`

Het getal tussen haken heet de **index**: de plek in de lijst.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `p[2]` voor `p = [2, 3, 5, 7, 11]`?',
      options: [
        { text: '`5`', correct: true, why: 'Index $0$ is `2`, index $1$ is `3`, index $2$ is `5`.' },
        { text: '`3`', why: 'Dat is `p[1]`. Python telt vanaf $0$.' },
        { text: '`2`', why: 'Dat is `p[0]`, het eerste element.' },
      ],
      explain: 'Het derde element heeft index $2$. Even wennen, maar je went eraan.',
    },
    {
      kind: 'learn',
      title: 'Van achteren en in stukjes',
      body: `\`\`\`python
p = [2, 3, 5, 7, 11]
p[-1]    # 11      de laatste
p[1:3]   # [3, 5]  index 1 en 2
\`\`\`

Een negatieve index telt van achteren. Het stukje \`p[1:3]\` heet een **slice**: van index $1$ tot (niet tot en met) $3$. Net als bij \`range\` doet het eind niet mee.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `[3, 1, 4, 1, 5, 9][2:5]`?',
      options: [
        { text: '`[4, 1, 5]`', correct: true, why: 'Indices $2$, $3$ en $4$. Index $5$ doet niet mee.' },
        { text: '`[1, 4, 1]`', why: 'Je begint bij index $2$: het **derde** element.' },
        { text: '`[4, 1, 5, 9]`', why: 'Het eind van een slice doet nooit mee.' },
      ],
      explain: 'Handig: `p[a:b]` heeft precies $b - a$ elementen.',
    },
    {
      kind: 'learn',
      title: 'Toevoegen en doorlopen',
      body: `Met \`append\` voeg je achteraan iets toe. En een \`for\`-lus kan direct over een lijst lopen:

\`\`\`python
boodschappen = ["melk", "brood"]
boodschappen.append("kaas")
for ding in boodschappen:
    print(ding)
\`\`\`

Dit laat \`melk\`, \`brood\` en \`kaas\` zien, in die volgorde.`,
    },
    {
      kind: 'input',
      question: 'Na `p = [1, 2]` en `p.append(5)`: wat is `len(p)`?',
      mode: 'number',
      answer: 3,
      explain: 'De lijst is nu `[1, 2, 5]`: drie elementen.',
    },
    {
      kind: 'code',
      title: 'Gemiddelde van een lijst',
      body: 'Schrijf `gemiddelde(lijst)`: het gemiddelde van een niet-lege lijst getallen. Tel met een lus alles op, en deel door `len(lijst)`.',
      lang: 'python',
      starter: `def gemiddelde(lijst):
    totaal = 0
    return totaal
`,
      solution: `def gemiddelde(lijst):
    totaal = 0
    for x in lijst:
        totaal += x
    return totaal / len(lijst)
`,
      tests: [
        { name: 'gemiddelde([1, 2, 3, 4]) = 2,5', code: 'assert_equal(gemiddelde([1, 2, 3, 4]), 2.5)' },
        { name: 'één element', code: 'assert_equal(gemiddelde([7]), 7)' },
        { name: 'negatieve getallen', code: 'assert_equal(gemiddelde([-3, 3, 6]), 2)' },
      ],
      hint: 'Het accumulatorpatroon: `for x in lijst: totaal += x`.',
      explain: 'Python heeft hier ook `sum(lijst)` voor. Maar nu weet je wat er binnenin gebeurt.',
    },
    {
      kind: 'learn',
      title: 'Lijsten bouwen in één regel',
      body: `Een **list comprehension** bouwt een nieuwe lijst uit een oude:

\`\`\`python
[x * x for x in range(5)]
# [0, 1, 4, 9, 16]

[x for x in range(10) if x % 2 == 0]
# [0, 2, 4, 6, 8]
\`\`\`

Lees het als: "$x \\cdot x$ voor elke $x$ uit \`range(5)\`". Met \`if\` aan het eind houd je alleen de waarden die aan een voorwaarde voldoen.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `[x for x in range(10) if x % 3 == 0]`?',
      options: [
        { text: '`[0, 3, 6, 9]`', correct: true, why: 'Alle getallen van $0$ tot en met $9$ die deelbaar zijn door $3$.' },
        { text: '`[3, 6, 9]`', why: 'Ook $0$ is deelbaar door $3$: $0 \\,\\%\\, 3 = 0$.' },
        { text: '`[0, 1, 2]`', why: 'Dat zijn de resten. Het `if`-deel filtert juist op rest nul.' },
      ],
      explain: 'De notatie lijkt op de wiskundige verzamelingennotatie: $\\{x \\mid 0 \\leq x < 10,\\ 3 \\text{ deelt } x\\}$.',
    },
    {
      kind: 'code',
      title: 'Delers',
      body: 'Schrijf `delers(n)` die een lijst geeft van alle positieve delers van `n`, van klein naar groot. Gebruik een list comprehension.',
      lang: 'python',
      starter: `def delers(n):
    return []
`,
      solution: `def delers(n):
    return [d for d in range(1, n + 1) if n % d == 0]
`,
      tests: [
        { name: 'delers(12)', code: 'assert_equal(delers(12), [1, 2, 3, 4, 6, 12])' },
        { name: 'delers(13)', code: 'assert_equal(delers(13), [1, 13])' },
        { name: 'perfect getal: 28 = som van zijn echte delers', code: 'assert_equal(sum(delers(28)) - 28, 28)' },
      ],
      hint: 'Probeer `d` van $1$ tot en met `n` en houd de `d` met `n % d == 0`.',
      explain: 'Een getal dat gelijk is aan de som van zijn delers (zonder zichzelf) heet **perfect**: $6$, $28$, $496$, $8128$. Of er ook oneven perfecte getallen bestaan, weet na meer dan $2000$ jaar nog niemand.',
    },
    {
      kind: 'learn',
      title: 'Woordenboeken',
      body: `Een **dict** (woordenboek) koppelt sleutels aan waarden:

\`\`\`python
leeftijd = {"Ada": 36, "Alan": 41}
leeftijd["Ada"]          # 36
leeftijd["Grace"] = 85   # toevoegen
"Alan" in leeftijd       # True
\`\`\`

Je zoekt niet op plek, maar op naam. Dat gaat razendsnel, ook bij miljoenen sleutels.`,
    },
    {
      kind: 'choice',
      body: '```python\nprijs = {"appel": 1}\nprijs["appel"] = 2\n```',
      question: 'Wat is `prijs["appel"]` nu?',
      options: [
        { text: '`2`', correct: true, why: 'Een bestaande sleutel krijgt een nieuwe waarde. De oude verdwijnt.' },
        { text: '`1`', why: 'De tweede regel overschrijft de waarde.' },
        { text: '`[1, 2]`', why: 'Elke sleutel hoort bij precies één waarde.' },
      ],
      explain: 'In een dict komt elke sleutel maar één keer voor.',
    },
    {
      kind: 'learn',
      title: 'Tellen met een dict',
      body: `\`tekst.split()\` knipt tekst in woorden: \`"de kat en de hond".split()\` geeft \`["de", "kat", "en", "de", "hond"]\`.

En \`telling.get(w, 0)\` geeft de waarde bij \`w\`, of $0$ als \`w\` er nog niet in staat. Zo tel je zonder foutmelding:

\`\`\`python
telling[w] = telling.get(w, 0) + 1
\`\`\``,
    },
    {
      kind: 'code',
      title: 'Woorden tellen',
      body: 'Schrijf `tel_woorden(tekst)`: een dict met voor elk woord hoe vaak het voorkomt. Gebruik `tekst.lower().split()`, zodat hoofdletters niet uitmaken.',
      lang: 'python',
      starter: `def tel_woorden(tekst):
    telling = {}
    return telling
`,
      solution: `def tel_woorden(tekst):
    telling = {}
    for w in tekst.lower().split():
        telling[w] = telling.get(w, 0) + 1
    return telling
`,
      tests: [
        { name: 'eenvoudige zin', code: 'assert_equal(tel_woorden("de kat en de hond"), {"de": 2, "kat": 1, "en": 1, "hond": 1})' },
        { name: 'hoofdletters tellen niet mee', code: 'assert_equal(tel_woorden("Ja ja JA"), {"ja": 3})' },
        { name: 'lege tekst', code: 'assert_equal(tel_woorden(""), {})' },
      ],
      hint: 'Een `for`-lus over `tekst.lower().split()`, met daarin de regel met `telling.get`.',
      explain: 'Zo tellen zoekmachines en spellingscontroles woorden, alleen dan met miljarden teksten.',
    },
    {
      kind: 'choice',
      title: 'Naamkaartjes, opnieuw',
      body: '```python\na = [1, 2]\nb = a\nb.append(3)\n```',
      question: 'Wat is `a` nu?',
      options: [
        { text: '`[1, 2, 3]`', correct: true, why: '`a` en `b` zijn twee kaartjes op **dezelfde** lijst. `append` verandert die lijst zelf.' },
        { text: '`[1, 2]`', why: 'Anders dan bij getallen maakt `b = a` hier geen kopie.' },
      ],
      explain: 'Een lijst kun je veranderen, een getal of tekst niet. Wil je een kopie, schrijf dan `b = a.copy()`.',
    },
  ],
};

export const python: Course = {
  id: 'python',
  track: 'code',
  title: 'Python: denken in code',
  tagline: 'Je eerste programma\'s, en de denkgewoonten die bij elke taal horen.',
  description: 'Programmeren is precies opschrijven wat je bedoelt. In deze cursus leer je de bouwstenen van Python: waarden en variabelen, functies, beslissingen, herhalingen en lijsten. Elke oefening draait echt in je browser en wordt automatisch getest.',
  level: 'basis',
  art: 'python',
  lessons: [waarden, functies, beslissingen, lussen, lijsten],
  planned: [
    { title: 'Klassen en objecten', summary: 'Eigen types maken: een Breuk-klasse met rekenkunde.' },
    { title: 'Fouten en uitzonderingen', summary: 'try/except, en code die zichzelf controleert.' },
    { title: 'Generatoren en iterators', summary: 'Oneindige reeksen, lui uitgerekend.' },
  ],
};
