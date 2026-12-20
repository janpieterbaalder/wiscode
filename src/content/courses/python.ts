import type { Course } from '../../types';

export const python: Course = {
  id: 'python',
  track: 'code',
  title: 'Python: denken in code',
  tagline: 'Je eerste programma’s — en de denkgewoonten die bij elke taal horen.',
  description: 'Programmeren is precies opschrijven wat je bedoelt. In deze cursus leer je de bouwstenen van Python: waarden en variabelen, functies, beslissingen, herhalingen en lijsten. Elke oefening draait echt in je browser en wordt automatisch getest.',
  level: 'basis',
  art: 'python',
  lessons: [
    {
      id: 'py-waarden',
      title: 'Waarden en variabelen',
      summary: 'Getallen, tekst en waar/onwaar — en namen om ze te onthouden.',
      minutes: 10,
      steps: [
        {
          kind: 'learn',
          title: 'Een computer volgt instructies',
          body: `Een programma is een reeks instructies die de computer **letterlijk** uitvoert, van boven naar beneden. Python is een taal die leest bijna als Engels:

\`\`\`python
print("Hallo, wereld")
print(2 + 3 * 4)
\`\`\`

Dit drukt \`Hallo, wereld\` af en daarna \`14\` — Python kent de gewone rekenvolgorde: eerst vermenigvuldigen, dan optellen.`,
        },
        {
          kind: 'learn',
          title: 'Soorten waarden',
          body: `Elke waarde in Python heeft een **type**:

| voorbeeld | type | betekenis |
|---|---|---|
| \`42\` | \`int\` | geheel getal (willekeurig groot) |
| \`3.14\` | \`float\` | kommagetal |
| \`"kat"\` | \`str\` | tekst (string) |
| \`True\` | \`bool\` | waar of onwaar |

Let op: \`"3"\` is tekst en \`3\` is een getal. \`"3" + "3"\` geeft \`"33"\`, terwijl \`3 + 3\` gewoon \`6\` geeft.`,
        },
        {
          kind: 'choice',
          question: 'Wat levert `7 // 2` op in Python?',
          options: [
            { text: '`3`', correct: true, why: '`//` is deling met afronden naar beneden (*floor division*).' },
            { text: '`3.5`', why: 'Dat geeft `7 / 2`: gewone deling geeft altijd een float.' },
            { text: '`1`', why: 'Dat is de rest: `7 % 2`.' },
          ],
          explain: 'Drie verwante operatoren: `/` (gewone deling), `//` (gehele deling) en `%` (rest, *modulo*). Er geldt altijd `a == (a // b) * b + a % b`.',
        },
        {
          kind: 'input',
          question: 'Wat is de waarde van `2 ** 10`? (`**` is machtsverheffen.)',
          mode: 'number',
          answer: 1024,
          explain: '$2^{10} = 1024$. Daarom is een kilobyte in de informatica soms 1024 bytes.',
        },
        {
          kind: 'learn',
          title: 'Variabelen zijn namen',
          body: `Met \`=\` geef je een waarde een naam:

\`\`\`python
uren = 3
minuten = uren * 60
\`\`\`

Lees \`=\` als **"wordt"**, niet als "is gelijk aan". De rechterkant wordt eerst uitgerekend; daarna hangt het label links aan het resultaat. Daarom is \`x = x + 1\` heel gewoon: *x wordt de oude x plus één*.`,
        },
        {
          kind: 'code',
          title: 'Reken om',
          body: 'Een film duurt `2` uur en `17` minuten. Maak de variabelen `uren` en `minuten` en reken daarmee de totale duur in minuten uit in de variabele `totaal`.',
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
          explain: '`totaal = uren * 60 + minuten` werkt ook als je `uren` of `minuten` later verandert. Dat is de kracht van namen.',
        },
        {
          kind: 'learn',
          title: 'Tekst samenstellen',
          body: `Met een **f-string** zet je waarden midden in tekst:

\`\`\`python
naam = "Ada"
jaar = 1843
zin = f"{naam} schreef in {jaar} het eerste algoritme."
\`\`\`

Alles tussen \`{ }\` wordt uitgerekend en ingevoegd. Handige functies op tekst: \`len(zin)\` geeft de lengte, \`zin.upper()\` hoofdletters, \`zin[0]\` het eerste teken.`,
        },
        {
          kind: 'code',
          body: 'Maak een variabele `begroeting` met de tekst `Hallo, Ada!` door een f-string te gebruiken met de variabele `naam`.',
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
        },
        {
          kind: 'choice',
          title: 'Een klassieke valkuil',
          body: '```python\na = 5\nb = a\na = 7\n```',
          question: 'Wat is de waarde van `b` na deze drie regels?',
          options: [
            { text: '`5`', correct: true, why: 'Op het moment van `b = a` was de waarde 5. Daarna krijgt alleen `a` een nieuw label.' },
            { text: '`7`', why: '`b = a` koppelt `b` niet blijvend aan `a`; het kopieert alleen de huidige waarde.' },
            { text: 'Een foutmelding', why: 'Er is niets mis met deze code.' },
          ],
          explain: 'Variabelen zijn labels op waarden, geen formules. Voor lijsten wordt dit subtieler — daar komen we op terug.',
        },
      ],
    },
    {
      id: 'py-functies',
      title: 'Functies',
      summary: 'Een stukje code een naam geven, en het steeds opnieuw gebruiken.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Een eigen bewerking',
          body: `Een **functie** is een recept met invoer (parameters) en uitvoer (de returnwaarde):

\`\`\`python
def kwadraat(x):
    return x * x

print(kwadraat(7))   # 49
\`\`\`

- \`def\` begint de definitie, gevolgd door de naam en de parameters;
- de **inspringing** (vier spaties) bepaalt wat bij de functie hoort;
- \`return\` geeft een waarde terug en stopt de functie.`,
        },
        {
          kind: 'code',
          body: 'Schrijf een functie `fahrenheit(c)` die een temperatuur in graden Celsius omrekent naar Fahrenheit: $F = \\tfrac{9}{5}C + 32$.',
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
          explain: 'Bij −40 komen de schalen samen: $\\tfrac95(-40) + 32 = -40$.',
        },
        {
          kind: 'choice',
          title: 'print of return?',
          body: '```python\ndef a(x):\n    print(x * 2)\n\ndef b(x):\n    return x * 2\n```',
          question: 'Wat is het verschil tussen `a(3) + 1` en `b(3) + 1`?',
          options: [
            { text: '`b(3) + 1` geeft 7; `a(3) + 1` geeft een fout, want `a` geeft niets (`None`) terug', correct: true },
            { text: 'Beide geven 7', why: '`print` laat iets zien, maar geeft geen waarde terug aan de rest van het programma.' },
            { text: 'Beide geven een fout', why: '`b` geeft netjes 6 terug.' },
          ],
          explain: '`print` is voor mensen, `return` is voor de rest van je code. Een functie zonder `return` geeft `None`.',
        },
        {
          kind: 'code',
          title: 'Pythagoras',
          body: 'Schrijf `hypotenusa(a, b)` die de lengte van de schuine zijde van een rechthoekige driehoek met rechthoekszijden `a` en `b` teruggeeft. Tip: $\\sqrt{x}$ is `x ** 0.5`.',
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
        },
        {
          kind: 'learn',
          title: 'Functies gebruiken functies',
          body: `Functies worden pas echt krachtig als je ze combineert. Kleine, goed benoemde functies maken een groot probleem leesbaar:

\`\`\`python
def afstand(x1, y1, x2, y2):
    return hypotenusa(x2 - x1, y2 - y1)
\`\`\`

Parameters kunnen ook een **standaardwaarde** hebben: \`def groet(naam, taal="nl")\`. Roep je \`groet("Ada")\` aan, dan is \`taal\` automatisch \`"nl"\`.`,
        },
        {
          kind: 'code',
          body: 'Schrijf `gemiddelde3(a, b, c)` die het gemiddelde van drie getallen teruggeeft, en daarna `afwijking(a, b, c)` die teruggeeft hoeveel `a` van dat gemiddelde afwijkt (`a` min het gemiddelde). Gebruik in `afwijking` je eigen `gemiddelde3`.',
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
        },
        {
          kind: 'choice',
          body: '```python\nx = 10\ndef f():\n    x = 99\n    return x\nf()\nprint(x)\n```',
          question: 'Wat drukt dit programma af?',
          options: [
            { text: '`10`', correct: true, why: 'De `x` binnen `f` is een **lokale** variabele: een nieuw label dat alleen binnen de functie bestaat.' },
            { text: '`99`', why: 'De toewijzing in `f` raakt de buitenste `x` niet.' },
            { text: 'Een foutmelding', why: 'De code is geldig.' },
          ],
          explain: 'Dit heet **scope**. Functies hebben hun eigen naamruimte; daardoor kun je ze los van elkaar begrijpen.',
        },
      ],
    },
    {
      id: 'py-beslissingen',
      title: 'Beslissingen',
      summary: 'Met `if`, `elif` en `else` laat je je programma kiezen.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Waar of niet waar',
          body: `Vergelijkingen leveren een \`bool\` op: \`3 < 5\` is \`True\`, \`2 == 3\` is \`False\`. (Eén \`=\` is toewijzen, twee \`==\` is vergelijken.)

Daarmee kies je welk pad je programma neemt:

\`\`\`python
def oordeel(cijfer):
    if cijfer >= 8:
        return "goed"
    elif cijfer >= 5.5:
        return "voldoende"
    else:
        return "onvoldoende"
\`\`\`

Python test de voorwaarden van boven naar beneden en neemt de **eerste** die klopt.`,
        },
        {
          kind: 'code',
          body: 'Schrijf `absoluut(x)` die de absolute waarde van `x` teruggeeft, **zonder** de ingebouwde functie `abs` te gebruiken.',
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
          explain: 'Er is geen `else` nodig: na `return -x` stopt de functie al.',
        },
        {
          kind: 'learn',
          title: 'Combineren met and, or, not',
          body: `- \`a and b\` is waar als **beide** waar zijn;
- \`a or b\` is waar als **minstens één** waar is;
- \`not a\` draait om.

De regels van De Morgan gelden ook hier: \`not (a and b)\` is hetzelfde als \`(not a) or (not b)\`.`,
        },
        {
          kind: 'code',
          title: 'Schrikkeljaren',
          body: `Een jaar is een schrikkeljaar als het deelbaar is door 4, **behalve** als het deelbaar is door 100 — **tenzij** het ook deelbaar is door 400. Dus 2024 en 2000 wel, 1900 niet.

Schrijf \`schrikkeljaar(j)\`. Tip: \`j % 4 == 0\` test deelbaarheid door 4.`,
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
          explain: 'Deze regel komt uit de gregoriaanse kalender (1582): een jaar duurt ongeveer 365,2425 dagen, en $365 + \\tfrac14 - \\tfrac1{100} + \\tfrac1{400} = 365{,}2425$.',
        },
        {
          kind: 'choice',
          question: 'Wat is `not (True and False) or False`?',
          options: [
            { text: '`True`', correct: true, why: '`True and False` is `False`; `not False` is `True`; `True or False` is `True`.' },
            { text: '`False`', why: 'Werk het stap voor stap uit, binnen de haakjes eerst.' },
          ],
        },
        {
          kind: 'code',
          title: 'De grootste van drie',
          body: 'Schrijf `grootste(a, b, c)` die de grootste van de drie teruggeeft, zonder `max` te gebruiken.',
          lang: 'python',
          starter: `def grootste(a, b, c):
    return a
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
          explain: 'Het patroon "houd de beste tot nu toe bij" kom je overal tegen. In de volgende les doen we het met een lus, voor willekeurig veel getallen.',
        },
      ],
    },
    {
      id: 'py-lussen',
      title: 'Herhalen met lussen',
      summary: '`for` en `while`: dezelfde instructies vaak uitvoeren zonder ze vaak te schrijven.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'De for-lus',
          body: `\`range(n)\` levert de getallen $0, 1, \\ldots, n-1$. Een \`for\`-lus loopt ze één voor één af:

\`\`\`python
som = 0
for i in range(1, 11):
    som = som + i
print(som)   # 55
\`\`\`

Dit **accumulatorpatroon** — begin met een startwaarde en werk hem in elke ronde bij — is een van de meest gebruikte bouwstenen in programmeren.

\`range(start, stop, stap)\` begint bij \`start\`, stopt **vóór** \`stop\` en springt met \`stap\`.`,
        },
        {
          kind: 'input',
          question: 'Hoeveel getallen levert `range(2, 10, 3)`?',
          mode: 'number',
          answer: 3,
          explain: '2, 5 en 8. De 11 valt buiten het bereik: `stop` doet zelf nooit mee.',
        },
        {
          kind: 'code',
          body: 'Schrijf `faculteit(n)` die $n! = 1 \\cdot 2 \\cdot 3 \\cdots n$ berekent met een `for`-lus. Spreek af: $0! = 1$.',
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
          explain: '`resultaat *= k` is een afkorting van `resultaat = resultaat * k`. Python rekent met willekeurig grote gehele getallen: `faculteit(100)` heeft 158 cijfers.',
        },
        {
          kind: 'learn',
          title: 'De while-lus',
          body: `Soms weet je niet van tevoren hoe vaak je moet herhalen. Dan gebruik je \`while\`: herhaal **zolang** een voorwaarde waar is.

Het beroemde **Collatz-vermoeden**: neem een positief geheel getal. Is het even, halveer het; is het oneven, neem $3n + 1$. Herhaal. Iedereen die het probeert komt uiteindelijk bij 1 uit — maar niemand heeft ooit bewezen dat dat voor *elk* getal zo is.

\`\`\`python
n = 6
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
\`\`\``,
        },
        {
          kind: 'code',
          body: 'Schrijf `collatz_stappen(n)` die teruggeeft hoeveel stappen het duurt om van `n` bij 1 te komen. Bijvoorbeeld 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 is 8 stappen.',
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
          hint: 'Tel bij elke ronde van de `while`-lus één stap op.',
          explain: 'Het getal 27 klimt onderweg tot 9232 voordat het naar 1 zakt. Het vermoeden is gecontroleerd tot ver voorbij $10^{20}$, maar onbewezen.',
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
        },
        {
          kind: 'code',
          title: 'Priemtest',
          body: 'Schrijf `is_priem(n)`: `True` als `n` een priemgetal is, anders `False`. Een priemgetal is groter dan 1 en alleen deelbaar door 1 en zichzelf. Je hoeft delers maar te proberen tot $\\sqrt n$ — waarom?',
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
            { name: '0 en 1 zijn geen priem', code: 'assert not is_priem(0) and not is_priem(1)' },
            { name: '2, 3, 97 zijn priem', code: 'assert is_priem(2) and is_priem(3) and is_priem(97)' },
            { name: '91 = 7 · 13 niet', code: 'assert not is_priem(91)' },
            { name: 'er zijn 25 priemgetallen onder de 100', code: 'assert_equal(sum(1 for k in range(100) if is_priem(k)), 25)' },
          ],
          explain: 'Als $n = a \\cdot b$ met $a \\le b$, dan is $a \\le \\sqrt n$. Een deler groter dan $\\sqrt n$ heeft dus altijd een partner kleiner dan $\\sqrt n$, die je al getest hebt.',
        },
      ],
    },
    {
      id: 'py-lijsten',
      title: 'Lijsten en woordenboeken',
      summary: 'Verzamelingen van waarden: ordenen, filteren, tellen.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Lijsten',
          body: `Een **lijst** bewaart meerdere waarden in volgorde:

\`\`\`python
p = [2, 3, 5, 7, 11]
p[0]       # 2   (tellen begint bij 0!)
p[-1]      # 11  (negatief telt van achteren)
p[1:3]     # [3, 5]  (van index 1 tot, niet tot en met, 3)
len(p)     # 5
p.append(13)
\`\`\`

Een \`for\`-lus kan direct over een lijst lopen: \`for x in p:\`.`,
        },
        {
          kind: 'choice',
          question: 'Wat is `[3, 1, 4, 1, 5, 9][2:5]`?',
          options: [
            { text: '`[4, 1, 5]`', correct: true, why: 'Indices 2, 3 en 4. Index 5 doet niet mee.' },
            { text: '`[1, 4, 1]`', why: 'Je begint bij index 2, het **derde** element.' },
            { text: '`[4, 1, 5, 9]`', why: 'Het eindpunt van een slice doet nooit mee.' },
          ],
        },
        {
          kind: 'code',
          body: 'Schrijf `gemiddelde(lijst)` die het gemiddelde van een niet-lege lijst getallen teruggeeft. Probeer het eerst met een lus, niet met `sum`.',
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
        },
        {
          kind: 'learn',
          title: 'List comprehensions',
          body: `Python heeft een compacte notatie om een lijst te bouwen uit een andere — bijna letterlijk de wiskundige verzamelingennotatie $\\{x^2 \\mid x \\in \\{0..9\\},\\ x \\text{ even}\\}$:

\`\`\`python
[x * x for x in range(10) if x % 2 == 0]
# [0, 4, 16, 36, 64]
\`\`\``,
        },
        {
          kind: 'code',
          body: 'Schrijf `delers(n)` die een gesorteerde lijst teruggeeft van alle positieve delers van `n`. Gebruik een list comprehension.',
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
          explain: 'Een getal dat gelijk is aan de som van zijn echte delers heet **perfect**: 6, 28, 496, 8128. Euclides en Euler bewezen samen precies welke even getallen perfect zijn; of er oneven perfecte getallen bestaan, is na 2000 jaar nog onbekend.',
        },
        {
          kind: 'learn',
          title: 'Woordenboeken',
          body: `Een **dict** koppelt sleutels aan waarden:

\`\`\`python
leeftijd = {"Ada": 36, "Alan": 41}
leeftijd["Ada"]          # 36
leeftijd["Grace"] = 85   # toevoegen
"Alan" in leeftijd       # True
\`\`\`

Opzoeken in een dict kost (vrijwel) even veel tijd, of er nu tien of tien miljoen sleutels in staan. Dat komt door **hashing** — een onderwerp voor de cursus Datastructuren.`,
        },
        {
          kind: 'code',
          title: 'Woorden tellen',
          body: 'Schrijf `tel_woorden(tekst)` die een dict teruggeeft met voor elk woord hoe vaak het voorkomt. Gebruik `tekst.lower().split()` om de woorden te krijgen.',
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
          hint: '`telling.get(w, 0)` geeft de huidige telling, of 0 als het woord nog niet bestaat.',
        },
        {
          kind: 'choice',
          title: 'Labels, opnieuw',
          body: '```python\na = [1, 2]\nb = a\nb.append(3)\n```',
          question: 'Wat is `a` nu?',
          options: [
            { text: '`[1, 2, 3]`', correct: true, why: '`a` en `b` zijn twee labels op **dezelfde** lijst. `append` verandert die lijst zelf.' },
            { text: '`[1, 2]`', why: 'Anders dan bij getallen maakt `b = a` hier geen kopie.' },
          ],
          explain: 'Lijsten zijn **veranderlijk** (*mutable*), getallen en strings niet. Wil je een kopie, schrijf dan `b = a.copy()` of `b = a[:]`.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Klassen en objecten', summary: 'Eigen types maken: een Breuk-klasse met rekenkunde.' },
    { title: 'Fouten en uitzonderingen', summary: 'try/except, en code die zichzelf controleert.' },
    { title: 'Generatoren en iterators', summary: 'Oneindige reeksen, lui uitgerekend.' },
  ],
};
