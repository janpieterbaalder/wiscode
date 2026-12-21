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

const klassen: Lesson = {
  id: 'py-klassen',
  title: 'Klassen en objecten',
  summary: 'Eigen types maken: een Breuk-klasse met rekenkunde.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Je eigen soort waarde',
      body: `Python kent getallen, tekst, lijsten en dicts. Met \`class\` maak je er zelf een soort bij. Een punt in het vlak, bijvoorbeeld:

\`\`\`python
class Punt:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Punt(3, 4)
p.x      # 3
\`\`\`

\`Punt(3, 4)\` maakt een nieuw **object**. Python roept daarbij meteen \`__init__\` aan: daar geef je het object zijn eigen waarden, de **attributen** \`x\` en \`y\`.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `p.y` na `p = Punt(3, 4)`?',
      options: [
        { text: '`4`', correct: true, why: 'Het tweede getal komt in `y` terecht: `self.y = y`.' },
        { text: '`3`', why: 'Dat is `p.x`, het eerste getal.' },
        { text: '`(3, 4)`', why: '`p.y` is één attribuut, niet het hele punt.' },
      ],
      explain: 'De punt in `p.y` betekent: "het attribuut `y` van het object `p`".',
    },
    {
      kind: 'learn',
      title: 'Wat is self?',
      body: `Een functie binnen een klasse heet een **methode**. De eerste parameter is altijd het object zelf, en heet daarom \`self\`:

\`\`\`python
class Punt:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def afstand(self):
        return (self.x ** 2 + self.y ** 2) ** 0.5

Punt(3, 4).afstand()    # 5.0
\`\`\`

Bij \`p.afstand()\` vult Python \`self\` zelf in met \`p\`. Daarom staan er geen getallen tussen de haakjes.`,
    },
    {
      kind: 'input',
      question: 'Wat is `Punt(6, 8).afstand()`?',
      mode: 'number',
      answer: 10,
      explain: '$\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$. Pythagoras, verpakt in een methode.',
    },
    {
      kind: 'choice',
      body: '```python\na = Punt(1, 2)\nb = Punt(1, 2)\na.x = 5\n```',
      question: 'Wat is `b.x` nu?',
      options: [
        { text: '`1`', correct: true, why: '`a` en `b` zijn twee aparte objecten, elk met hun eigen attributen.' },
        { text: '`5`', why: 'Je verandert alleen `a`. Elke aanroep van `Punt(...)` maakt een nieuw object.' },
      ],
      explain: 'Een klasse is een bouwtekening, een object is een huis dat ermee gebouwd is. Verf je de deur van één huis rood, dan blijven de andere huizen zoals ze waren.',
    },
    {
      kind: 'code',
      title: 'Een spaarrekening',
      body: 'Maak de klasse `Rekening` af. Een nieuwe rekening begint met `saldo` $0$. `stort(bedrag)` doet geld erbij, en `neem_op(bedrag)` haalt het eraf. Opnemen mag alleen als er genoeg op staat: anders gebeurt er niets.',
      lang: 'python',
      starter: `class Rekening:
    def __init__(self):
        self.saldo = 0

    def stort(self, bedrag):
        self.saldo = self.saldo + bedrag

    def neem_op(self, bedrag):
        pass
`,
      solution: `class Rekening:
    def __init__(self):
        self.saldo = 0

    def stort(self, bedrag):
        self.saldo = self.saldo + bedrag

    def neem_op(self, bedrag):
        if bedrag <= self.saldo:
            self.saldo = self.saldo - bedrag
`,
      tests: [
        { name: 'storten en opnemen', code: 'r = Rekening()\nr.stort(100)\nr.neem_op(30)\nassert_equal(r.saldo, 70)' },
        { name: 'niet meer opnemen dan er staat', code: 'r = Rekening()\nr.stort(20)\nr.neem_op(50)\nassert_equal(r.saldo, 20)' },
        { name: 'twee rekeningen zijn los van elkaar', code: 'a = Rekening()\nb = Rekening()\na.stort(10)\nassert_equal(b.saldo, 0)' },
      ],
      hint: 'In `neem_op`: `if bedrag <= self.saldo:` en dan `self.saldo` verlagen.',
      explain: 'Het object bewaakt zijn eigen regels. Wie de klasse gebruikt, hoeft niet te weten hoe dat precies gebeurt.',
    },
    {
      kind: 'learn',
      title: 'Een breuk als object',
      body: `Een computer rekent met kommagetallen, en die zijn niet altijd exact: \`0.1 + 0.2\` geeft \`0.30000000000000004\`. Met een eigen klasse kun je wél exact rekenen, met breuken:

\`\`\`python
import math

class Breuk:
    def __init__(self, teller, noemer):
        g = math.gcd(teller, noemer)
        if noemer < 0:
            g = -g
        self.teller = teller // g
        self.noemer = noemer // g
\`\`\`

\`math.gcd\` geeft de grootste gemene deler. Door beide te delen wordt de breuk meteen vereenvoudigd, en het minteken komt altijd bij de teller.`,
    },
    {
      kind: 'input',
      question: 'Wat wordt `noemer` bij `Breuk(6, 8)`?',
      mode: 'number',
      answer: 4,
      explain: 'De grootste gemene deler van $6$ en $8$ is $2$. Dus $\\frac{6}{8}$ wordt $\\frac{3}{4}$.',
    },
    {
      kind: 'learn',
      title: 'Netjes laten zien',
      body: `\`print(Breuk(1, 2))\` toont iets als \`<__main__.Breuk object at 0x7f3a...>\`: Python weet niet hoe jouw object eruitziet. De methode \`__str__\` vertelt het:

\`\`\`python
    def __str__(self):
        return f"{self.teller}/{self.noemer}"
\`\`\`

Nu toont \`print(Breuk(6, 8))\` gewoon \`3/4\`. Methodes met twee liggende streepjes aan weerszijden heten **dunder-methodes**: Python roept ze zelf aan op speciale momenten.`,
    },
    {
      kind: 'learn',
      title: 'Rekenen met +',
      body: `Ook \`+\` is zo'n speciaal moment. Bij \`a + b\` roept Python \`a.__add__(b)\` aan. Je weet hoe je breuken optelt:

$$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$$

\`\`\`python
    def __add__(self, ander):
        a, b = self.teller, self.noemer
        c, d = ander.teller, ander.noemer
        return Breuk(a * d + b * c, b * d)
\`\`\`

Het resultaat is een nieuwe \`Breuk\`, en die wordt door \`__init__\` meteen vereenvoudigd.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel is $\\frac12 + \\frac13$? Geef een breuk.',
      mode: 'number',
      answer: '5/6',
      explain: '$\\frac{1 \\cdot 3 + 1 \\cdot 2}{2 \\cdot 3} = \\frac{5}{6}$.',
    },
    {
      kind: 'choice',
      question: 'Zonder `__eq__` geeft `Breuk(1, 2) == Breuk(1, 2)` de waarde `False`. Waarom?',
      options: [
        { text: 'Python kijkt dan of het hetzelfde object is, en het zijn twee aparte objecten', correct: true, why: 'Zonder eigen regel vergelijkt `==` of beide namen naar precies hetzelfde object wijzen.' },
        { text: 'Omdat de breuken niet vereenvoudigd zijn', why: 'Ze zijn allebei al $\\frac12$. Het ligt aan hoe `==` vergelijkt.' },
        { text: 'Omdat je breuken nooit kunt vergelijken', why: 'Dat kan wel, als je `__eq__` schrijft.' },
      ],
      explain: 'Met `def __eq__(self, ander): return self.teller == ander.teller and self.noemer == ander.noemer` werkt het wel. Omdat elke breuk vereenvoudigd is, is $\\frac24$ dan gelijk aan $\\frac12$.',
    },
    {
      kind: 'code',
      title: 'Breuken vermenigvuldigen',
      body: 'De klasse `Breuk` kan al optellen en vergelijken. Schrijf nu `__mul__`, zodat `a * b` werkt: $\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd}$.',
      lang: 'python',
      starter: `import math

class Breuk:
    def __init__(self, teller, noemer):
        g = math.gcd(teller, noemer)
        if noemer < 0:
            g = -g
        self.teller = teller // g
        self.noemer = noemer // g

    def __str__(self):
        return f"{self.teller}/{self.noemer}"

    def __eq__(self, ander):
        return self.teller == ander.teller and self.noemer == ander.noemer

    def __add__(self, ander):
        a, b = self.teller, self.noemer
        c, d = ander.teller, ander.noemer
        return Breuk(a * d + b * c, b * d)

    def __mul__(self, ander):
        return self
`,
      solution: `import math

class Breuk:
    def __init__(self, teller, noemer):
        g = math.gcd(teller, noemer)
        if noemer < 0:
            g = -g
        self.teller = teller // g
        self.noemer = noemer // g

    def __str__(self):
        return f"{self.teller}/{self.noemer}"

    def __eq__(self, ander):
        return self.teller == ander.teller and self.noemer == ander.noemer

    def __add__(self, ander):
        a, b = self.teller, self.noemer
        c, d = ander.teller, ander.noemer
        return Breuk(a * d + b * c, b * d)

    def __mul__(self, ander):
        a, b = self.teller, self.noemer
        c, d = ander.teller, ander.noemer
        return Breuk(a * c, b * d)
`,
      tests: [
        { name: '1/2 · 2/3 = 1/3', code: 'assert Breuk(1, 2) * Breuk(2, 3) == Breuk(1, 3), str(Breuk(1, 2) * Breuk(2, 3))' },
        { name: '3/4 · 4/3 = 1', code: 'assert_equal(str(Breuk(3, 4) * Breuk(4, 3)), "1/1")' },
        { name: 'min keer min', code: 'assert_equal(str(Breuk(-1, 2) * Breuk(1, -5)), "1/10")' },
        { name: 'optellen werkt nog: 1 + 1/2 + 1/3 + 1/4', code: 's = Breuk(0, 1)\nfor k in range(1, 5):\n    s = s + Breuk(1, k)\nassert_equal(str(s), "25/12")' },
      ],
      hint: 'Net als `__add__`: `return Breuk(..., ...)` met het product van de tellers en het product van de noemers.',
      explain: 'Python heeft zo\'n klasse al ingebouwd: `from fractions import Fraction`. Nu weet je hoe die vanbinnen werkt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Met \`class\` maak je een eigen soort waarde. Elk **object** heeft zijn eigen **attributen**, zoals \`self.x\`.
- Een **methode** is een functie in de klasse. De eerste parameter, \`self\`, is het object zelf.
- **Dunder-methodes** zoals \`__init__\`, \`__str__\`, \`__add__\` en \`__eq__\` roept Python zelf aan: bij het maken, bij \`print\`, bij \`+\` en bij \`==\`.`,
    },
  ],
};

const fouten: Lesson = {
  id: 'py-fouten',
  title: 'Fouten en uitzonderingen',
  summary: 'try/except, en code die zichzelf controleert.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Als het misgaat',
      body: `Soms kan Python iets niet uitvoeren. Dan stopt het programma met een **uitzondering** (*exception*):

\`\`\`python
int("tien")      # ValueError
1 / 0            # ZeroDivisionError
[1, 2][5]        # IndexError
{"a": 1}["b"]    # KeyError
\`\`\`

Achter de naam staat nog een korte uitleg, zoals \`division by zero\`. De hele foutmelding heet een **traceback**. Lees hem van onder naar boven: de laatste regel zegt wat er misging, de regels erboven waar.`,
    },
    {
      kind: 'choice',
      question: 'Welke fout geeft `[1, 2, 3][3]`?',
      options: [
        { text: '`IndexError`', correct: true, why: 'De lijst heeft indices $0$, $1$ en $2$. Index $3$ bestaat niet.' },
        { text: '`KeyError`', why: 'Die hoort bij een dict met een sleutel die ontbreekt.' },
        { text: 'Geen fout: het geeft `3`', why: 'Het getal `3` staat op index $2$. Python telt vanaf $0$.' },
      ],
      explain: 'De naam van de fout zegt meestal al genoeg: *index* buiten de lijst.',
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er bij `int("3.5")`?',
      options: [
        { text: 'Een `ValueError`', correct: true, why: '`int` begrijpt alleen tekst met een geheel getal. Voor `"3.5"` heb je `float` nodig.' },
        { text: 'Het geeft `3`', why: '`int(3.5)` met een getal geeft wel `3`. Maar tekst met een punt kan `int` niet lezen.' },
        { text: 'Het geeft `4`', why: '`int` rondt nooit af, en tekst met een punt leest het niet.' },
      ],
      explain: 'De melding is: `invalid literal for int() with base 10: \'3.5\'`.',
    },
    {
      kind: 'learn',
      title: 'Opvangen met try en except',
      body: `Weet je dat iets mis kan gaan, dan kun je de fout **opvangen**:

\`\`\`python
tekst = input("Hoe oud ben je? ")
try:
    leeftijd = int(tekst)
except ValueError:
    print("Dat is geen getal.")
\`\`\`

Python probeert het \`try\`-blok. Gaat het goed, dan slaat hij \`except\` over. Komt er een \`ValueError\`, dan springt hij naar \`except\` en draait het programma gewoon door.`,
    },
    {
      kind: 'order',
      question: 'Zet in volgorde wat Python doet als er in een `try`-blok een fout optreedt.',
      items: [
        'De regels in `try` één voor één uitvoeren',
        'Bij de fout het `try`-blok meteen verlaten',
        'Een `except` zoeken dat bij die soort fout past',
        'Dat `except`-blok uitvoeren',
        'Verdergaan met de code na de hele `try`',
      ],
      explain: 'Past geen enkel `except` bij de fout, dan stopt het programma alsnog met een traceback.',
    },
    {
      kind: 'choice',
      body: '```python\ntry:\n    print("a")\n    x = 1 / 0\n    print("b")\nexcept ZeroDivisionError:\n    print("c")\nprint("d")\n```',
      question: 'Wat print dit?',
      options: [
        { text: '`a`, `c`, `d`', correct: true, why: 'Na `1 / 0` wordt de rest van `try` overgeslagen, dus `b` komt nooit.' },
        { text: '`a`, `b`, `c`, `d`', why: 'Het `try`-blok stopt direct bij de fout. `print("b")` komt niet meer aan de beurt.' },
        { text: 'Alleen `a`', why: 'De fout wordt opgevangen, dus het programma gaat door met `c` en daarna `d`.' },
      ],
      explain: 'Bij een fout springt Python meteen weg uit `try`, zoals bij een `return`.',
    },
    {
      kind: 'code',
      title: 'Veilig omzetten',
      body: 'Schrijf `naar_getal(tekst)`: geef `int(tekst)` terug, of `None` als de tekst geen geheel getal is.',
      lang: 'python',
      starter: `def naar_getal(tekst):
    return int(tekst)
`,
      solution: `def naar_getal(tekst):
    try:
        return int(tekst)
    except ValueError:
        return None
`,
      tests: [
        { name: '"42" wordt 42', code: 'assert_equal(naar_getal("42"), 42)' },
        { name: '"tien" wordt None', code: 'assert naar_getal("tien") is None' },
        { name: 'spaties mogen', code: 'assert_equal(naar_getal(" 7 "), 7)' },
        { name: 'een kommagetal is geen geheel getal', code: 'assert naar_getal("3.5") is None' },
      ],
      hint: 'Zet de `return int(tekst)` in een `try`, en geef in `except ValueError:` `None` terug.',
      explain: '`None` is Pythons waarde voor "niets". Wie `naar_getal` gebruikt, kan daarop controleren met `is None`.',
    },
    {
      kind: 'learn',
      title: 'Zelf een fout opgooien',
      body: `Je kunt ook zelf een uitzondering maken, met \`raise\`:

\`\`\`python
def wortel(x):
    if x < 0:
        raise ValueError("geen wortel uit een negatief getal")
    return x ** 0.5
\`\`\`

Waarom zou je dat willen? Omdat een duidelijke fout op de juiste plek veel beter is dan een vreemd antwoord dat pas veel later problemen geeft.`,
    },
    {
      kind: 'choice',
      question: 'Wat geeft `(-4) ** 0.5` in Python, zonder zo\'n controle?',
      options: [
        { text: 'Een complex getal, ongeveer `2j`', correct: true, why: 'Python geeft stilletjes $2i$ terug, met een piepklein reëel deel erbij: `(1.2e-16+2j)`.' },
        { text: 'Een `ValueError`', why: 'Dat zou je verwachten, maar `**` stapt zonder waarschuwing over op complexe getallen. `math.sqrt(-4)` geeft wel een `ValueError`.' },
        { text: '`-2`', why: '$(-2)^2 = 4$, maar een wortel uit $-4$ is $2i$ of $-2i$, niet $-2$.' },
      ],
      explain: 'Zo kan een fout ongemerkt doorrekenen. Met een `raise` op de juiste plek merk je het meteen.',
    },
    {
      kind: 'learn',
      title: 'Code die zichzelf controleert',
      body: `Met \`assert\` controleer je iets waarvan je zeker weet dat het moet kloppen:

\`\`\`python
assert len(lijst) > 0, "de lijst is leeg"
\`\`\`

Is de voorwaarde onwaar, dan komt er een \`AssertionError\` met jouw melding. De tests in deze cursus werken precies zo: elke test is een \`assert\` op jouw code.`,
    },
    {
      kind: 'code',
      title: 'Een duidelijke fout',
      body: 'Bij een lege lijst geeft `gemiddelde` nu een `ZeroDivisionError`, en dat zegt weinig. Laat de functie bij een lege lijst een `ValueError` opgooien met een duidelijke melding.',
      lang: 'python',
      starter: `def gemiddelde(lijst):
    return sum(lijst) / len(lijst)
`,
      solution: `def gemiddelde(lijst):
    if len(lijst) == 0:
        raise ValueError("gemiddelde van een lege lijst")
    return sum(lijst) / len(lijst)
`,
      tests: [
        { name: 'gewoon gemiddelde', code: 'assert_equal(gemiddelde([2, 4, 9]), 5)' },
        { name: 'lege lijst geeft ValueError', code: 'try:\n    gemiddelde([])\n    assert False, "er kwam geen fout"\nexcept ValueError:\n    pass' },
      ],
      hint: 'Begin met `if len(lijst) == 0:` en daaronder `raise ValueError("...")`.',
      explain: 'De test vangt alleen `ValueError` op. Een `ZeroDivisionError` glipt erlangs, en dan faalt de test.',
    },
    {
      kind: 'learn',
      title: 'Eerst kijken of gewoon proberen?',
      body: `Je kunt een fout voorkomen met \`if\`, of opvangen met \`try\`. In Python kies je vaak het tweede: het is makkelijker om vergeving te vragen dan toestemming.

Vang wel alleen de fouten op die je verwacht. Een kaal \`except:\` vangt álles, ook een \`NameError\` door een tikfout in je eigen code. Dan verdwijnt je bug uit het zicht. Meerdere soorten mag wel: \`except (ValueError, ZeroDivisionError):\`.`,
    },
    {
      kind: 'choice',
      question: 'Waarom is een kaal `except:` zonder soort fout riskant?',
      options: [
        { text: 'Het vangt ook fouten die je niet verwachtte, zoals een tikfout, en verstopt zo je bugs', correct: true, why: 'Je programma lijkt te werken, maar doet stilletjes iets anders dan je bedoelt.' },
        { text: 'Het is trager', why: 'Het probleem is niet de snelheid, maar dat echte fouten onzichtbaar worden.' },
        { text: 'Het mag niet in Python', why: 'Het mag wel, en daarom is het juist een valkuil.' },
      ],
      explain: 'Een goede vuistregel: vang zo weinig mogelijk op, zo dicht mogelijk bij de plek waar het misgaat.',
    },
    {
      kind: 'code',
      title: 'Rommelige gegevens',
      body: 'Je krijgt een lijst met tekst uit een spreadsheet. Sommige vakjes bevatten geen getal. Schrijf `lees_getallen(vakjes)`: de lijst van alle vakjes die wél een geheel getal zijn, als `int`, in dezelfde volgorde.',
      lang: 'python',
      starter: `def lees_getallen(vakjes):
    return [int(v) for v in vakjes]
`,
      solution: `def lees_getallen(vakjes):
    getallen = []
    for v in vakjes:
        try:
            getallen.append(int(v))
        except ValueError:
            pass
    return getallen
`,
      tests: [
        { name: 'alles goed', code: 'assert_equal(lees_getallen(["1", "2", "3"]), [1, 2, 3])' },
        { name: 'rommel overslaan', code: 'assert_equal(lees_getallen(["3", "x", "10", "", "-2", "n.v.t."]), [3, 10, -2])' },
      ],
      hint: 'Een `for`-lus met daarin `try: getallen.append(int(v))` en `except ValueError: pass`.',
      explain: '`pass` betekent: doe niets. Echte gegevens zijn bijna altijd rommelig, dus zulke code schrijf je vaak.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Gaat er iets mis, dan komt er een **uitzondering** zoals \`ValueError\` of \`IndexError\`. Lees de traceback van onder naar boven.
- Met \`try\` en \`except\` vang je een verwachte fout op, en draait je programma door.
- Met \`raise\` gooi je zelf een fout op, met \`assert\` controleer je wat zeker moet kloppen.
- Vang alleen de soorten fouten op die je verwacht.`,
    },
  ],
};

const generatoren: Lesson = {
  id: 'py-generatoren',
  title: 'Generatoren en iterators',
  summary: 'Oneindige reeksen, lui uitgerekend.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Wat doet for eigenlijk?',
      body: `Een \`for\`-lus werkt met lijsten, tekst, \`range\` en dicts. Dat kan omdat ze allemaal een **iterator** kunnen geven: iets dat steeds het volgende element levert.

\`\`\`python
it = iter([10, 20, 30])
next(it)    # 10
next(it)    # 20
next(it)    # 30
next(it)    # StopIteration
\`\`\`

Een \`for\`-lus doet precies dit: steeds \`next\`, tot er een \`StopIteration\` komt. Die uitzondering vangt de lus zelf op.`,
    },
    {
      kind: 'choice',
      question: 'Na `it = iter("abc")` roep je twee keer `next(it)` aan. Wat geeft de tweede keer?',
      options: [
        { text: '`"b"`', correct: true, why: 'De eerste keer `"a"`, de tweede keer `"b"`. Een iterator onthoudt waar hij was.' },
        { text: '`"a"`', why: 'Elke `next` gaat een stap verder. Hij begint niet opnieuw.' },
        { text: '`"abc"`', why: 'Een iterator over tekst levert de letters één voor één.' },
      ],
      explain: 'Een iterator is eenmalig: is hij op, dan moet je met `iter` een nieuwe maken.',
    },
    {
      kind: 'learn',
      title: 'Lui rekenen',
      body: `\`range(10**12)\` maakt geen lijst van een biljoen getallen: die zou duizenden gigabytes geheugen kosten. Een \`range\` onthoudt alleen begin, eind en stap, en rekent elk getal pas uit als je erom vraagt.

Dat heet **lui** rekenen. Je kunt het zelf ook, met een **generator**.`,
    },
    {
      kind: 'learn',
      title: 'yield',
      body: `Een functie met \`yield\` erin is een generator:

\`\`\`python
def aftellen(n):
    while n > 0:
        yield n
        n = n - 1

for x in aftellen(3):
    print(x)        # 3, 2, 1
\`\`\`

\`yield\` geeft een waarde af en **pauzeert** de functie. Bij de volgende \`next\` gaat ze verder vlak na de \`yield\`, met alle variabelen nog zoals ze waren.`,
    },
    {
      kind: 'choice',
      question: 'Wat is `list(aftellen(4))`?',
      options: [
        { text: '`[4, 3, 2, 1]`', correct: true, why: 'De generator levert $4$, $3$, $2$ en $1$. Bij $n = 0$ stopt de `while`.' },
        { text: '`[4, 3, 2, 1, 0]`', why: 'Bij $n = 0$ is `n > 0` onwaar, dus $0$ wordt niet meer afgegeven.' },
        { text: '`4`', why: 'Een generator geeft niet één waarde terug, maar levert ze één voor één. `list` verzamelt ze.' },
      ],
      explain: '`list(...)` haalt een generator helemaal leeg en zet alles in een lijst.',
    },
    {
      kind: 'choice',
      body: '```python\ndef g():\n    print("start")\n    yield 1\n    print("verder")\n    yield 2\n\nit = g()\n```',
      question: 'Wat staat er op het scherm na alleen de regel `it = g()`?',
      options: [
        { text: 'Niets', correct: true, why: 'Een generator begint pas bij de eerste `next`. `g()` maakt hem alleen klaar.' },
        { text: '`start`', why: 'Dat komt pas bij `next(it)`. Daarna pauzeert hij bij `yield 1`.' },
        { text: '`start` en `verder`', why: 'Zelfs bij `next` stopt hij al bij de eerste `yield`.' },
      ],
      explain: 'Dat is luiheid in het echt: er gebeurt niets tot er om een waarde gevraagd wordt.',
    },
    {
      kind: 'code',
      title: 'De rij van Collatz',
      body: 'Weet je nog, de rij van Collatz uit de les over lussen? Is $n$ even, dan wordt het $n/2$, anders $3n + 1$. Schrijf de generator `collatz(n)` die alle getallen van de rij levert, van `n` tot en met `1`.',
      lang: 'python',
      starter: `def collatz(n):
    yield n
`,
      solution: `def collatz(n):
    while n != 1:
        yield n
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
    yield 1
`,
      tests: [
        { name: 'collatz(6)', code: 'assert_equal(list(collatz(6)), [6, 3, 10, 5, 16, 8, 4, 2, 1])' },
        { name: 'collatz(1) is alleen 1', code: 'assert_equal(list(collatz(1)), [1])' },
        { name: 'de top van 27 is 9232', code: 'assert_equal(max(collatz(27)), 9232)' },
      ],
      hint: 'Een `while n != 1:` met daarin `yield n` en de stap. Na de lus nog `yield 1`.',
      explain: 'Vanaf $27$ duurt het $111$ stappen, en de rij komt tussendoor tot $9232$. `max` werkt direct op de generator, zonder lijst.',
    },
    {
      kind: 'learn',
      title: 'Oneindig, en toch geen probleem',
      body: `Een generator mag eeuwig doorgaan:

\`\`\`python
def natuurlijke_getallen():
    n = 0
    while True:
        yield n
        n = n + 1
\`\`\`

Dat is geen probleem zolang je er maar een eindig aantal opvraagt. Daar is \`islice\` voor:

\`\`\`python
from itertools import islice
list(islice(natuurlijke_getallen(), 5))    # [0, 1, 2, 3, 4]
\`\`\``,
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er bij `list(natuurlijke_getallen())`?',
      options: [
        { text: 'Het programma blijft eeuwig bezig, tot het geheugen vol is', correct: true, why: '`list` wil de generator helemaal leeghalen, maar hij raakt nooit leeg.' },
        { text: 'Python geeft een `StopIteration`', why: 'Die komt alleen als de generator ophoudt, en deze houdt nooit op.' },
        { text: 'Je krijgt een lijst van alle natuurlijke getallen', why: 'Daar is geen computer groot genoeg voor.' },
      ],
      explain: 'Bij een oneindige generator vraag je altijd een stukje op, met `islice` of een lus met `break`.',
    },
    {
      kind: 'code',
      title: 'Fibonacci, eindeloos',
      body: 'Schrijf de oneindige generator `fib()`: $0, 1, 1, 2, 3, 5, 8, \\ldots$, waarbij elk getal de som is van de twee vorige.',
      lang: 'python',
      starter: `from itertools import islice

def fib():
    a, b = 0, 1
    yield a
`,
      solution: `from itertools import islice

def fib():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
`,
      tests: [
        { name: 'de eerste tien', code: 'assert_equal(list(islice(fib(), 10)), [0, 1, 1, 2, 3, 5, 8, 13, 21, 34])' },
        { name: 'nummer 100', code: 'assert_equal(next(islice(fib(), 100, None)), 354224848179261915075)' },
      ],
      hint: 'Zet `yield a` in een `while True:`-lus, en schuif daarna op met `a, b = b, a + b`.',
      explain: '`islice(fib(), 100, None)` slaat de eerste honderd over. De generator onthoudt alleen twee getallen, hoe ver je ook gaat.',
    },
    {
      kind: 'learn',
      title: 'Generatoren in één regel',
      body: `Met ronde haken in plaats van vierkante krijg je een generator in plaats van een lijst:

\`\`\`python
sum(x * x for x in range(1000000))
\`\`\`

Dit telt een miljoen kwadraten op zonder ooit een lijst van een miljoen getallen te maken. Elk kwadraat wordt uitgerekend, opgeteld en weer vergeten.`,
    },
    {
      kind: 'input',
      question: 'Wat is `sum(x for x in range(101))`?',
      mode: 'number',
      answer: 5050,
      explain: '$0 + 1 + \\cdots + 100 = \\frac{100 \\cdot 101}{2} = 5050$. Het verhaal gaat dat de jonge Gauss dit op school in een paar tellen uitrekende.',
    },
    {
      kind: 'code',
      title: 'Alle priemgetallen',
      body: 'Maak de oneindige generator `priemgetallen()` af. Hij onthoudt de priemgetallen die hij al vond. Een getal `n` is priem als geen enkel eerder gevonden priemgetal `p` het deelt. Je hoeft alleen `p` te proberen met `p * p <= n`.',
      lang: 'python',
      starter: `from itertools import islice

def priemgetallen():
    gevonden = []
    n = 2
    while True:
        priem = True
        # controleer hier of n deelbaar is door een eerder gevonden priemgetal
        if priem:
            gevonden.append(n)
            yield n
        n = n + 1
`,
      solution: `from itertools import islice

def priemgetallen():
    gevonden = []
    n = 2
    while True:
        priem = True
        for p in gevonden:
            if p * p > n:
                break
            if n % p == 0:
                priem = False
                break
        if priem:
            gevonden.append(n)
            yield n
        n = n + 1
`,
      tests: [
        { name: 'de eerste tien', code: 'assert_equal(list(islice(priemgetallen(), 10)), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29])' },
        { name: 'het duizendste priemgetal', code: 'assert_equal(next(islice(priemgetallen(), 999, None)), 7919)' },
      ],
      hint: 'Een `for p in gevonden:` met twee `if`s: bij `p * p > n` mag je stoppen (`break`), bij `n % p == 0` is `n` niet priem.',
      explain: 'Waarom stoppen bij $p^2 > n$? Als $n = a \\cdot b$, dan is de kleinste van de twee hoogstens $\\sqrt n$. Een deler groter dan $\\sqrt n$ heeft dus altijd een kleinere partner, die je al geprobeerd hebt.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een \`for\`-lus vraagt steeds \`next\` aan een **iterator**, tot er een \`StopIteration\` komt.
- Een functie met \`yield\` is een **generator**: hij levert waarden één voor één en pauzeert tussendoor.
- Generatoren zijn **lui**: ze rekenen pas als je erom vraagt. Daarom mogen ze zelfs oneindig zijn, zolang je er met \`islice\` een stukje van neemt.`,
    },
  ],
};

export const python: Course = {
  id: 'python',
  track: 'code',
  title: 'Python: denken in code',
  tagline: 'Je eerste programma\'s, en de denkgewoonten die bij elke taal horen.',
  description: 'Programmeren is precies opschrijven wat je bedoelt. In deze cursus leer je de bouwstenen van Python: waarden en variabelen, functies, beslissingen, herhalingen en lijsten. Daarna maak je eigen klassen, vang je fouten op en reken je lui met generatoren. Elke oefening draait echt in je browser en wordt automatisch getest.',
  level: 'basis',
  art: 'python',
  lessons: [waarden, functies, beslissingen, lussen, lijsten, klassen, fouten, generatoren],
};
