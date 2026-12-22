import type { Course, Lesson } from '../../types';

// Functioneel programmeren: zuivere functies, map/filter/reduce, closures, delen, sporen, lambdacalculus.

const zuiver: Lesson = {
  id: 'fn-zuiver',
  title: 'Zuivere functies',
  summary: 'Waarom geen bijwerkingen code begrijpelijk maakt.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een machine met een geheim',
      body: `In de wiskunde is een functie een machine: je stopt er iets in, en er komt iets uit. Stop je er **hetzelfde** in, dan komt er altijd **hetzelfde** uit.

In een programma is dat niet vanzelf zo. Hieronder staan er twee. Stop een paar keer achter elkaar hetzelfde getal erin.`,
      widget: { type: 'zuiver', props: {} },
    },
    {
      kind: 'learn',
      title: 'Zuiver',
      body: `De eerste machine is **zuiver**. Dat betekent twee dingen:

1. de uitkomst hangt **alleen** af van wat je erin stopt;
2. er gebeurt verder **niets**. Er wordt niets stiekem veranderd.

De tweede machine houdt buiten zichzelf een teller bij. Wie de code \`g(5)\` leest, kan niet zeggen wat eruit komt. Daarvoor moet je weten wat er **eerder** is gebeurd, in het hele programma.`,
    },
    {
      kind: 'choice',
      question: 'Welke functie is zuiver?',
      options: [
        { text: 'Een functie die van een woord de lengte geeft', correct: true, why: 'Hetzelfde woord, altijd dezelfde lengte. En er verandert niets.' },
        { text: 'Een functie die een dobbelsteen gooit', why: 'Er gaat niets in, en er komt steeds iets anders uit.' },
        { text: 'Een functie die zegt hoe laat het is', why: 'Dezelfde vraag, elke keer een ander antwoord.' },
        { text: 'Een functie die iets op het scherm zet', why: 'Er gebeurt iets buiten de functie. Dat heet een bijwerking.' },
      ],
      explain: 'Handig om te weten: iets op het scherm zetten, een bestand schrijven, een mail versturen, een variabele van buiten veranderen, dat zijn allemaal **bijwerkingen**.',
    },
    {
      kind: 'learn',
      title: 'Invullen mag',
      body: `Een zuivere functie heeft een heerlijke eigenschap: je mag een aanroep altijd **vervangen door de uitkomst**. Net als in de wiskunde.

Is $f(x) = x^2 + 1$, dan is $f(3) = 10$. Dus

$$f(3) + f(3) = 10 + 10 = 2 \\cdot f(3).$$

Zo kun je code lezen zonder te hoeven onthouden wat er eerder gebeurde. Je rekent gewoon van binnen naar buiten.`,
    },
    {
      kind: 'input',
      question: 'Nu een onzuivere. `teller` begint op $0$. De functie `g(x)` doet eerst `teller = teller + 1`, en geeft dan `x + teller`. Hoeveel is `g(3) + g(3)`?',
      mode: 'number',
      answer: 9,
      explain: 'De eerste keer $3 + 1 = 4$, de tweede keer $3 + 2 = 5$. Samen $9$. En `2 * g(3)` had $8$ gegeven. De gewone rekenregels gelden niet meer!',
    },
    {
      kind: 'learn',
      title: 'De stiekemste soort',
      body: `Deze ziet er onschuldig uit:

\`\`\`python
def met_btw(prijzen):
    for i in range(len(prijzen)):
        prijzen[i] = prijzen[i] * 1.21
    return prijzen
\`\`\`

Er komt een nette lijst uit. Maar de **oude** lijst is ook veranderd! Wie de functie twee keer aanroept, rekent dubbel btw. Zulke fouten zoek je uren, omdat het probleem ergens heel anders zichtbaar wordt.`,
    },
    {
      kind: 'choice',
      question: 'Python kent `sorted(lijst)` en `lijst.sort()`. Welke is zuiver?',
      options: [
        { text: '`sorted(lijst)`', correct: true, why: 'Die geeft een **nieuwe** gesorteerde lijst, en laat de oude met rust.' },
        { text: '`lijst.sort()`', why: 'Die sorteert de lijst zelf. De oude volgorde ben je kwijt.' },
      ],
      explain: 'Een aardige gewoonte: een functie **doet** iets, of ze **geeft** iets terug. Liever niet allebei.',
    },
    {
      kind: 'code',
      title: 'Zuiver maken',
      body: 'Deze functie verandert de mand die je meegeeft. Maak er een zuivere van: geef een **nieuwe** lijst van paren `(naam, prijs)`, waarbij elke prijs boven de `grens` gehalveerd is. De oude lijst blijft zoals hij was.',
      lang: 'python',
      starter: `def korting(mand, grens):
    for i in range(len(mand)):
        naam, prijs = mand[i]
        if prijs > grens:
            mand[i] = (naam, prijs / 2)
    return mand

mand = [("brood", 3), ("kaas", 12)]
print(korting(mand, 10))
print(mand)   # deze hoort niet te veranderen
`,
      solution: `def korting(mand, grens):
    return [(naam, prijs / 2 if prijs > grens else prijs) for naam, prijs in mand]

mand = [("brood", 3), ("kaas", 12)]
print(korting(mand, 10))
print(mand)   # deze hoort niet te veranderen
`,
      tests: [
        { name: 'goede uitkomst', code: 'assert_equal(korting([("brood", 3), ("kaas", 12)], 10), [("brood", 3), ("kaas", 6.0)])' },
        { name: 'de oude mand blijft heel', code: 'm = [("kaas", 12)]\nkorting(m, 10)\nassert_equal(m, [("kaas", 12)])' },
        { name: 'twee keer is hetzelfde', code: 'm = [("wijn", 40), ("zout", 1)]\nassert_equal(korting(m, 10), korting(m, 10))' },
      ],
      hint: 'Bouw een nieuwe lijst: `[(naam, ...) for naam, prijs in mand]`.',
      explain: 'Korter, en je kunt hem zo vaak aanroepen als je wilt.',
    },
    {
      kind: 'learn',
      title: 'Kern en rand',
      body: `Een programma **zonder** bijwerkingen heeft niemand iets aan. Het zou alleen de computer warm maken. Er moet uiteindelijk iets op het scherm komen.

Het gaat om de verdeling. Maak een **zuivere kern**, waar al het denkwerk gebeurt. En een dunne **rand** eromheen, die leest en schrijft.

Lezen, dan rekenen, dan schrijven. En niet alles door elkaar.`,
    },
    {
      kind: 'choice',
      question: 'Waarom is een zuivere functie zo makkelijk te **testen**?',
      options: [
        { text: 'Je hoeft niets klaar te zetten: invoer erin, en uitkomst vergelijken', correct: true, why: 'Geen database, geen klok, geen vorige aanroepen. Eén regel per test.' },
        { text: 'Zuivere functies bevatten nooit fouten', why: 'Dat zou mooi zijn. Je vindt ze alleen veel sneller.' },
        { text: 'Ze zijn altijd kort', why: 'Meestal wel, maar dat is niet de reden.' },
      ],
      explain: 'De meeste code-oefeningen in deze app vragen om die reden een zuivere functie.',
    },
    {
      kind: 'learn',
      title: 'Cadeautjes',
      body: `Omdat een zuivere functie alleen van zijn invoer afhangt, krijg je er van alles bij:

- **Onthouden.** Heb je $f(7)$ al eens uitgerekend? Bewaar het antwoord, en reken het nooit meer uit.
- **Tegelijk.** Twee zuivere functies kunnen elkaar niet in de weg zitten. Verdeel ze dus gerust over tien processors.
- **Omdraaien of overslaan.** De volgorde maakt niet uit. En is de uitkomst niet nodig, dan hoef je hem niet te berekenen.

Dat is de kern van **functioneel programmeren**.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **zuivere** functie geeft bij dezelfde invoer altijd dezelfde uitkomst, en verandert verder niets.
- Je mag een aanroep dan **vervangen** door de uitkomst.
- Verander nooit stiekem wat je hebt gekregen: geef iets **nieuws** terug.
- Houd de kern zuiver, en de bijwerkingen aan de **rand**.`,
    },
  ],
};

const mapfilter: Lesson = {
  id: 'fn-map',
  title: 'Map, filter en reduce',
  summary: 'Lussen vervangen door transformaties.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een functie is ook maar een ding',
      body: `Een getal kun je in een variabele stoppen en meegeven aan een functie. Een **functie** ook!

\`\`\`python
def twee_keer(f, x):
    return f(f(x))
\`\`\`

Hier is \`f\` zelf een functie. Wat ze doet, weet \`twee_keer\` niet. Hij past haar gewoon twee keer toe.`,
    },
    {
      kind: 'input',
      question: 'Neem $f(x) = 3x$. Wat geeft `twee_keer(f, 5)`?',
      mode: 'number',
      answer: 45,
      explain: '$f(5) = 15$, en $f(15) = 45$.',
    },
    {
      kind: 'learn',
      title: 'Functies zonder naam',
      body: `Voor zo'n klein functietje is een hele \`def\` veel gedoe. Daarom kun je ze ter plekke opschrijven:

\`\`\`python
twee_keer(lambda x: 3 * x, 5)
\`\`\`

Lees \`lambda x: 3 * x\` als "de functie die van $x$ maakt: $3x$". Waar dat vreemde woord vandaan komt, hoor je in de laatste les.`,
    },
    {
      kind: 'learn',
      title: 'De lopende band',
      body: `Heel veel lussen doen een van deze drie dingen:

- **filter**: gooi weg wat je niet wilt;
- **map**: doe met elk element hetzelfde;
- **reduce**: vouw alles samen tot één uitkomst.

Speel met de knoppen, en volg steeds één kolom van boven naar beneden.`,
      widget: { type: 'lopendeband', props: {} },
    },
    {
      kind: 'choice',
      question: 'Je hebt een lijst van $100$ getallen. Wat weet je zeker?',
      options: [
        { text: 'Na `map` zijn het er nog steeds $100$', correct: true, why: 'Elk element wordt vervangen door precies één ander element.' },
        { text: 'Na `filter` zijn het er nog steeds $100$', why: 'Er kunnen er af gaan. Daar is het een filter voor.' },
        { text: 'Na `map` zijn alle getallen groter', why: 'Dat hangt van de functie af. Halveren mag ook.' },
      ],
      explain: 'Dat is het mooie: aan het **woord** zie je al wat er wel en niet kan gebeuren. Bij een gewone lus moet je alles lezen.',
    },
    {
      kind: 'learn',
      title: 'Samenvouwen',
      body: `**Reduce** is de lastigste. Er loopt een tussenstand mee. Bij elk element maakt een functie van de oude stand en het element een **nieuwe stand**.

Voor de som van $3, 8, 5$, beginnend bij $0$:

$$0 \\xrightarrow{+3} 3 \\xrightarrow{+8} 11 \\xrightarrow{+5} 16$$

Je kiest dus twee dingen: de **functie** en het **begin**. In de figuur is de onderste rij die tussenstand.`,
      widget: { type: 'lopendeband', props: {} },
    },
    {
      kind: 'input',
      question: 'Begin bij $0$. De functie is $(s, x) \\to 2s + x$. Vouw de lijst $1, 0, 1, 1$ samen. Wat komt eruit?',
      mode: 'number',
      answer: 11,
      hint: 'De eerste stap is $2 \\cdot 0 + 1 = 1$. De tweede $2 \\cdot 1 + 0 = 2$.',
      explain: '$0 \\to 1 \\to 2 \\to 5 \\to 11$. Herken je het? Dit leest een **binair getal**: $1011$ is $11$.',
    },
    {
      kind: 'code',
      title: 'Zelf maken',
      body: 'Schrijf ze alle drie zelf, met gewone lussen. In `vouw(f, lijst, begin)` krijgt `f` eerst de tussenstand en dan het element.',
      lang: 'python',
      starter: `def zet_om(f, lijst):
    return lijst

def zeef(f, lijst):
    return lijst

def vouw(f, lijst, begin):
    return begin

print(zet_om(lambda x: x * x, [1, 2, 3]))
print(zeef(lambda x: x > 1, [1, 2, 3]))
print(vouw(lambda s, x: s + x, [1, 2, 3], 0))
`,
      solution: `def zet_om(f, lijst):
    return [f(x) for x in lijst]

def zeef(f, lijst):
    return [x for x in lijst if f(x)]

def vouw(f, lijst, begin):
    stand = begin
    for x in lijst:
        stand = f(stand, x)
    return stand

print(zet_om(lambda x: x * x, [1, 2, 3]))
print(zeef(lambda x: x > 1, [1, 2, 3]))
print(vouw(lambda s, x: s + x, [1, 2, 3], 0))
`,
      tests: [
        { name: 'map', code: 'assert_equal(zet_om(lambda x: x * x, [1, 2, 3]), [1, 4, 9])\nassert_equal(zet_om(len, ["a", "bcd"]), [1, 3])' },
        { name: 'filter', code: 'assert_equal(zeef(lambda x: x % 2 == 0, [1, 2, 3, 4]), [2, 4])' },
        { name: 'reduce', code: 'assert_equal(vouw(lambda s, x: s + x, [1, 2, 3], 10), 16)\nassert_equal(vouw(lambda s, x: 2 * s + x, [1, 0, 1, 1], 0), 11)' },
        { name: 'volgorde van links naar rechts', code: 'assert_equal(vouw(lambda s, x: s + x, ["a", "b", "c"], ">"), ">abc")\nassert_equal(vouw(max, [], 7), 7)' },
      ],
      hint: 'De eerste twee passen elk op één regel met `[... for x in lijst]`. Bij de derde houd je een `stand` bij.',
      explain: 'Python heeft ze ook ingebouwd: `map`, `filter`, en `reduce` uit `functools`.',
    },
    {
      kind: 'learn',
      title: 'De koning van de drie',
      body: `Met vouwen kun je bijna alles. De som, het grootste getal, het aantal, maar ook een nieuwe **lijst**. Want de tussenstand mag van alles zijn.

Een lijst omkeren? Begin met een lege lijst, en zet elk element **vooraan**:

$$[\\,] \\to [1] \\to [2, 1] \\to [3, 2, 1]$$

Zelfs \`map\` en \`filter\` kun je ermee namaken.`,
    },
    {
      kind: 'code',
      title: 'Alles met vouwen',
      body: 'Schrijf deze drie met `reduce(f, lijst, begin)`, zonder lus. `langste` geeft het langste woord (bij gelijke lengte het eerste, en `""` bij een lege lijst). `omgekeerd` keert de lijst om. `tel` telt hoe vaak elk ding voorkomt, in een dictionary.',
      lang: 'python',
      starter: `from functools import reduce

def langste(woorden):
    return ""

def omgekeerd(lijst):
    return lijst

def tel(lijst):
    return {}

print(langste(["vis", "olifant", "kat"]))
print(omgekeerd([1, 2, 3]))
print(tel("banaan"))
`,
      solution: `from functools import reduce

def langste(woorden):
    return reduce(lambda s, w: w if len(w) > len(s) else s, woorden, "")

def omgekeerd(lijst):
    return reduce(lambda s, x: [x] + s, lijst, [])

def tel(lijst):
    return reduce(lambda s, x: {**s, x: s.get(x, 0) + 1}, lijst, {})

print(langste(["vis", "olifant", "kat"]))
print(omgekeerd([1, 2, 3]))
print(tel("banaan"))
`,
      tests: [
        { name: 'langste', code: 'assert_equal(langste(["vis", "olifant", "kat"]), "olifant")\nassert_equal(langste(["vis", "kat"]), "vis")\nassert_equal(langste([]), "")' },
        { name: 'omgekeerd', code: 'assert_equal(omgekeerd([1, 2, 3]), [3, 2, 1])\nassert_equal(omgekeerd([]), [])' },
        { name: 'tel', code: 'assert_equal(tel("banaan"), {"b": 1, "a": 3, "n": 2})' },
      ],
      hint: 'Voor `tel`: `{**s, x: s.get(x, 0) + 1}` is een nieuwe dictionary met alles uit `s`, en `x` één hoger.',
      explain: 'Vouwen is krachtig, maar niet altijd het duidelijkst. Bij twijfel: schrijf wat een ander het snelst begrijpt.',
    },
    {
      kind: 'learn',
      title: 'In gewoon Python',
      body: `Je hebt dit al veel vaker gedaan. Een lijst tussen haken met \`for\` erin is \`map\` en \`filter\` tegelijk:

| functioneel | Python |
| --- | --- |
| map | \`[f(x) for x in xs]\` |
| filter | \`[x for x in xs if p(x)]\` |
| reduce met plus | \`sum(xs)\` |
| reduce met grootste | \`max(xs)\` |

In JavaScript schrijf je \`xs.filter(p).map(f)\`. Je leest het van links naar rechts, als een lopende band.`,
    },
    {
      kind: 'choice',
      question: 'Een miljoen foto\'s. Je wilt alleen die van dit jaar, en die moeten verkleind worden. Wat doe je eerst?',
      options: [
        { text: 'Eerst filter, dan map', correct: true, why: 'Verkleinen is duur. Doe het alleen voor wat je houdt.' },
        { text: 'Eerst map, dan filter', why: 'Dan verklein je ook alle foto\'s die je daarna weggooit.' },
        { text: 'Dat maakt nooit iets uit', why: 'De uitkomst is hier gelijk, maar de hoeveelheid werk niet.' },
      ],
      explain: 'Omdat alles zuiver is, **mag** je de volgorde hier veranderen. Slimme systemen, zoals databases, doen dat zelfs automatisch.',
    },
    {
      kind: 'code',
      title: 'Een hele band',
      body: 'Bestellingen zijn drietallen `(klant, bedrag, betaald)`. Schrijf `openstaand(bestellingen)`: het totaal van alle bedragen die nog **niet** betaald zijn. Schrijf `wanbetalers(bestellingen, grens)`: een alfabetische lijst, zonder dubbele namen, van klanten met een onbetaalde bestelling van **meer dan** `grens`.',
      lang: 'python',
      starter: `def openstaand(bestellingen):
    return 0

def wanbetalers(bestellingen, grens):
    return []

b = [("Noor", 30, True), ("Sam", 80, False), ("Ali", 120, False), ("Sam", 95, False)]
print(openstaand(b))
print(wanbetalers(b, 50))
`,
      solution: `def openstaand(bestellingen):
    return sum(bedrag for klant, bedrag, betaald in bestellingen if not betaald)

def wanbetalers(bestellingen, grens):
    return sorted({klant for klant, bedrag, betaald in bestellingen if not betaald and bedrag > grens})

b = [("Noor", 30, True), ("Sam", 80, False), ("Ali", 120, False), ("Sam", 95, False)]
print(openstaand(b))
print(wanbetalers(b, 50))
`,
      tests: [
        { name: 'totaal', code: 'assert_equal(openstaand([("Noor", 30, True), ("Sam", 80, False), ("Ali", 120, False)]), 200)\nassert_equal(openstaand([]), 0)' },
        { name: 'namen', code: 'assert_equal(wanbetalers([("Sam", 80, False), ("Ali", 120, False), ("Sam", 95, False), ("Bo", 500, True)], 50), ["Ali", "Sam"])' },
        { name: 'precies de grens telt niet', code: 'assert_equal(wanbetalers([("Sam", 50, False)], 50), [])' },
      ],
      hint: '`sum(... for klant, bedrag, betaald in bestellingen if ...)`. Dubbele namen verdwijnen in een set: `{... for ...}`.',
      explain: 'Filter, map, vouw. Drie kleine stappen in plaats van één grote lus met vijf variabelen.',
    },
    {
      kind: 'learn',
      title: 'Duizend computers tegelijk',
      body: `In $2004$ beschreven Jeffrey Dean en Sanjay Ghemawat hoe Google het hele web doorrekent. De naam: **MapReduce**.

Het idee: knip de gegevens in stukken. Duizend computers doen elk hun eigen \`map\`. Daarna vouwt iedereen zijn stukje samen, en dan vouw je de uitkomsten samen.

Dat laatste mag alleen als het niet uitmaakt waar je de haakjes zet: $(a + b) + c = a + (b + c)$.`,
    },
    {
      kind: 'choice',
      question: 'Welke bewerking kun je **niet** zomaar in stukken over computers verdelen?',
      options: [
        { text: 'Aftrekken', correct: true, why: '$(10 - 3) - 2 = 5$, maar $10 - (3 - 2) = 9$.' },
        { text: 'Optellen', why: 'De som van de deelsommen is gewoon de som.' },
        { text: 'Het grootste zoeken', why: 'Het grootste van de grootsten is het grootste.' },
      ],
      explain: 'Een bewerking waarbij de haakjes niet uitmaken heet **associatief**. In de abstracte algebra is dat de eerste regel van een groep. Hier levert hij een datacentrum op.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **functie** kun je meegeven, net als een getal.
- **Filter** kiest, **map** zet om, **reduce** vouwt samen.
- Aan het woord zie je al wat er kan gebeuren. Dat leest sneller dan een lus.
- Is vouwen **associatief**, dan kun je het werk verdelen.`,
    },
  ],
};

const closures: Lesson = {
  id: 'fn-closures',
  title: 'Closures en currying',
  summary: 'Functies die functies maken.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een fabriek van functies',
      body: `Een functie kan een getal teruggeven. Of een lijst. Of... een **functie**:

\`\`\`python
def maak_plus(n):
    return lambda x: x + n

plus3 = maak_plus(3)
plus10 = maak_plus(10)
\`\`\`

\`maak_plus\` is een fabriek. Je zegt wat je wilt, en je krijgt een functie op maat.`,
    },
    {
      kind: 'input',
      question: 'Wat geeft `plus3(plus10(1))`?',
      mode: 'number',
      answer: 14,
      explain: '`plus10(1)` is $11$, en `plus3(11)` is $14$.',
    },
    {
      kind: 'learn',
      title: 'De rugzak',
      body: `Er is iets raars aan de hand. \`maak_plus(3)\` is allang klaar. Toch weet \`plus3\` nog dat $n$ gelijk was aan $3$. Waar staat dat?

De functie draagt een **rugzak** met zich mee. Daarin zitten de namen die ze van buiten nodig heeft. Een functie met zo'n rugzak heet een **closure**.

Maak hieronder een paar tellers, en druk erop. Kijk wat er in elke rugzak zit.`,
      widget: { type: 'rugzakje', props: {} },
    },
    {
      kind: 'choice',
      question: 'Je maakt `a = maak_teller()` en `b = maak_teller()`. Je roept drie keer `a()` aan, en daarna één keer `b()`. Wat geeft die laatste?',
      options: [
        { text: '$1$', correct: true, why: '`b` heeft een eigen rugzak. Daar is nog niets mee gebeurd.' },
        { text: '$4$', why: 'Dan zouden ze een rugzak delen. Maar elke aanroep van `maak_teller` maakt een nieuwe.' },
        { text: '$3$', why: 'Dat is de laatste stand van `a`.' },
      ],
      explain: 'Let op: zo\'n teller is **niet** zuiver. Dezelfde aanroep geeft steeds iets anders. Meestal gebruik je rugzakken voor dingen die niet veranderen.',
    },
    {
      kind: 'code',
      title: 'Op maat gemaakt',
      body: 'Schrijf `maak_grens(laag, hoog)`. Die geeft een functie terug. Die functie krijgt een getal, en brengt het binnen de grenzen: te laag wordt `laag`, te hoog wordt `hoog`, de rest blijft gelijk.',
      lang: 'python',
      starter: `def maak_grens(laag, hoog):
    return 0

# volume = maak_grens(0, 100)
# print([volume(v) for v in [-20, 35, 180]])
`,
      solution: `def maak_grens(laag, hoog):
    return lambda x: max(laag, min(hoog, x))

volume = maak_grens(0, 100)
print([volume(v) for v in [-20, 35, 180]])
`,
      tests: [
        { name: 'volume', code: 'f = maak_grens(0, 100)\nassert_equal([f(v) for v in (-20, 0, 35, 100, 180)], [0, 0, 35, 100, 100])' },
        { name: 'twee naast elkaar', code: 'f, g = maak_grens(0, 10), maak_grens(5, 6)\nassert_equal([f(8), g(8), f(2), g(2)], [8, 6, 2, 5])' },
      ],
      hint: '`max(laag, min(hoog, x))` doet het rekenwerk. Zet er `lambda x:` voor, en geef het terug.',
      explain: 'Twee keer dezelfde fabriek, twee verschillende functies.',
    },
    {
      kind: 'input',
      question: 'Een beruchte valkuil. In een lus maak je drie functies: `fs = [lambda: i for i in range(3)]`. Pas daarna roep je de eerste aan: `fs[0]()`. Wat krijg je?',
      mode: 'number',
      answer: 2,
      hint: 'In de rugzak zit niet het getal, maar de **naam** `i`.',
      explain: 'Alle drie delen ze dezelfde `i`, en die staat na de lus op $2$. Je krijgt dus drie keer $2$. Een fabriek lost het op: `maak(i)` geeft elke functie haar **eigen** rugzak.',
    },
    {
      kind: 'learn',
      title: 'Eén hapje tegelijk',
      body: `Een functie met **twee** ingangen kun je ombouwen tot een functie met **één** ingang, die een functie teruggeeft:

$$f(a, b) \\quad\\text{wordt}\\quad f(a)(b)$$

"Geef me $a$. Dank je. Hier is een functie die op $b$ wacht."

Dit heet **currying**, naar Haskell Curry. (Moses Schönfinkel bedacht het eerder. Zo gaat dat met namen.)`,
    },
    {
      kind: 'choice',
      question: 'Er is `keer = lambda a: lambda b: a * b`. Wat is `keer(2)`?',
      options: [
        { text: 'Een functie die verdubbelt', correct: true, why: 'Hij wacht nog op `b`, en geeft dan `2 * b`.' },
        { text: 'Een foutmelding, want `b` ontbreekt', why: 'Bij een gewone functie met twee ingangen wel. Hier is één ingang genoeg.' },
        { text: 'Het getal $2$', why: 'Er is nog niets vermenigvuldigd.' },
      ],
      explain: 'Zo maak je uit één algemene functie een hele familie: `keer(2)`, `keer(10)`, `keer(1.21)`. Handig om aan `map` te geven.',
    },
    {
      kind: 'code',
      title: 'Heen en terug',
      body: 'Schrijf `curry(f)`: maakt van een functie met twee ingangen een functie die ze één voor één krijgt. Schrijf ook het omgekeerde, `ontcurry(g)`.',
      lang: 'python',
      starter: `def curry(f):
    return f

def ontcurry(g):
    return g

macht = lambda a, b: a ** b
# print(curry(macht)(2)(10))
`,
      solution: `def curry(f):
    return lambda a: lambda b: f(a, b)

def ontcurry(g):
    return lambda a, b: g(a)(b)

macht = lambda a, b: a ** b
print(curry(macht)(2)(10))
`,
      tests: [
        { name: 'curry', code: 'assert_equal(curry(lambda a, b: a ** b)(2)(10), 1024)' },
        { name: 'half ingevuld', code: 'tien = curry(lambda a, b: a + b)(10)\nassert_equal([tien(x) for x in (1, 2, 3)], [11, 12, 13])' },
        { name: 'ontcurry', code: 'assert_equal(ontcurry(lambda a: lambda b: a - b)(9, 4), 5)' },
        { name: 'heen en terug', code: 'f = lambda a, b: a * 100 + b\nassert_equal(ontcurry(curry(f))(3, 7), 307)' },
      ],
      hint: 'Twee keer `lambda` achter elkaar: `lambda a: lambda b: ...`.',
      explain: 'In de taal Haskell is **elke** functie gecurryd. Je merkt er bijna niets van.',
    },
    {
      kind: 'learn',
      title: 'Aan elkaar plakken',
      body: `Zoals je getallen optelt, kun je functies **samenstellen**. Eerst $f$, dan $g$:

$$(g \\circ f)(x) = g(f(x))$$

Spreek uit: "$g$ na $f$". De functie die het eerst werkt, staat dus rechts.

Je krijgt weer een functie, en die kun je weer verder plakken. Zo bouw je iets groots uit kleine stukjes, als met een leidingensysteem.`,
    },
    {
      kind: 'input',
      question: '$f(x) = x + 1$ en $g(x) = 2x$. Wat is $(f \\circ g)(5)$?',
      mode: 'number',
      answer: 11,
      explain: '$f$ **na** $g$: eerst $g(5) = 10$, dan $f(10) = 11$. Andersom, $(g \\circ f)(5)$, is het $12$.',
    },
    {
      kind: 'code',
      title: 'Achter elkaar',
      body: 'Schrijf `na_elkaar(*functies)`. Je geeft een aantal functies, en krijgt er één terug die ze allemaal uitvoert, van **links naar rechts**. Geef je er geen, dan verandert er niets.',
      lang: 'python',
      starter: `def na_elkaar(*functies):
    return functies[0]

schoon = na_elkaar(str.strip, str.lower, lambda t: t.replace(" ", "-"))
print(schoon("  Mijn Eerste Blog "))
`,
      solution: `def na_elkaar(*functies):
    def alles(x):
        for f in functies:
            x = f(x)
        return x
    return alles

schoon = na_elkaar(str.strip, str.lower, lambda t: t.replace(" ", "-"))
print(schoon("  Mijn Eerste Blog "))
`,
      tests: [
        { name: 'tekst opschonen', code: 'f = na_elkaar(str.strip, str.lower, lambda t: t.replace(" ", "-"))\nassert_equal(f("  Mijn Eerste Blog "), "mijn-eerste-blog")' },
        { name: 'volgorde', code: 'assert_equal(na_elkaar(lambda x: x + 1, lambda x: x * 2)(5), 12)\nassert_equal(na_elkaar(lambda x: x * 2, lambda x: x + 1)(5), 11)' },
        { name: 'geen functies', code: 'assert_equal(na_elkaar()(7), 7)' },
      ],
      hint: 'Maak binnenin een functie `alles(x)`, die met een lus door `functies` loopt. Vergeet niet `alles` zelf terug te geven, zonder haakjes.',
      explain: 'Op Unix doet het teken `|` precies dit met hele programma\'s.',
    },
    {
      kind: 'code',
      title: 'Een functie met geheugen',
      body: 'Zuivere functies mag je onthouden. Schrijf `onthoud(f)`: een functie die hetzelfde geeft als `f`, maar elk antwoord bewaart. Wordt er nog eens hetzelfde gevraagd, dan wordt `f` **niet** opnieuw aangeroepen.',
      lang: 'python',
      starter: `def onthoud(f):
    return f

def traag(n):
    print("  ... even denken over", n)
    return n * n

snel = onthoud(traag)
print(snel(4), snel(4), snel(5))
`,
      solution: `def onthoud(f):
    bekend = {}
    def slim(x):
        if x not in bekend:
            bekend[x] = f(x)
        return bekend[x]
    return slim

def traag(n):
    print("  ... even denken over", n)
    return n * n

snel = onthoud(traag)
print(snel(4), snel(4), snel(5))
`,
      tests: [
        { name: 'zelfde antwoorden', code: 'g = onthoud(lambda n: n * n)\nassert_equal([g(x) for x in (4, 4, 5, 4)], [16, 16, 25, 16])' },
        { name: 'maar één keer werk', code: 'log = []\ng = onthoud(lambda n: log.append(n) or n + 1)\n[g(x) for x in (1, 2, 1, 1, 2)]\nassert_equal(log, [1, 2])' },
        { name: 'eigen rugzak', code: 'f, g = onthoud(lambda x: x + 1), onthoud(lambda x: x * 10)\nassert_equal([f(3), g(3), f(3)], [4, 30, 4])' },
        { name: 'ook None onthouden', code: 'log = []\ng = onthoud(lambda n: log.append(n))\ng(1)\ng(1)\nassert_equal(log, [1])' },
      ],
      hint: 'Een dictionary `bekend` in `onthoud`, en een binnenfunctie die daar eerst in kijkt.',
      explain: 'In de rugzak zit nu een woordenboek. In Python heet dit `functools.cache`, en je zet het er met `@cache` boven.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een functie kan een **functie teruggeven**.
- Die onthoudt in haar **rugzak** (closure) wat er om haar heen bekend was.
- **Currying**: krijg de invoer één voor één, zodat je half ingevulde functies kunt gebruiken.
- **Samenstellen** plakt kleine functies aan elkaar tot een grote.`,
    },
  ],
};

const onveranderlijk: Lesson = {
  id: 'fn-onveranderlijk',
  title: 'Onveranderlijke datastructuren',
  summary: 'Delen zonder kopiëren.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Twee namen voor één ding',
      body: `Kijk naar deze drie regels:

\`\`\`python
a = [1, 2]
b = a
b.append(3)
\`\`\`

Veel mensen denken dat \`b\` een kopie is. Dat is niet zo. Het is **dezelfde lijst**, met een tweede naam. Alsof twee mensen naar hetzelfde whiteboard kijken.`,
    },
    {
      kind: 'input',
      question: 'Hoe lang is `a` na die drie regels?',
      mode: 'number',
      answer: 3,
      explain: '`a` is nu `[1, 2, 3]`. Je hebt `a` nergens aangeraakt, en toch is hij veranderd.',
    },
    {
      kind: 'learn',
      title: 'Nooit wissen',
      body: `Hoe voorkom je dat? Spreek af dat gegevens **nooit** veranderen. Wil je iets anders, dan maak je een **nieuwe versie**. De oude blijft bestaan.

Boekhouders werken al eeuwen zo. Een fout in het kasboek gum je niet uit. Je schrijft er een nieuwe regel onder die hem rechtzet.

Dan maakt het ook niet meer uit wie er allemaal naar kijkt. Niemand kan jouw lijst onder je handen vandaan veranderen.`,
    },
    {
      kind: 'choice',
      question: 'Wat is op het eerste gezicht het grote bezwaar?',
      options: [
        { text: 'Bij elke kleine wijziging moet je alles kopiëren, en dat is traag', correct: true, why: 'Eén getal veranderen in een lijst van een miljoen, en dan alles overschrijven? Dat klinkt verschrikkelijk.' },
        { text: 'Je kunt dan nooit meer iets uitrekenen', why: 'Dat kan best. Je geeft alleen steeds nieuwe uitkomsten terug.' },
        { text: 'Computers kunnen geen vaste gegevens opslaan', why: 'Juist wel. Een getal of tekst in Python is ook onveranderlijk.' },
      ],
      explain: 'Maar het hoeft niet. Als niemand iets kan veranderen, dan kun je gerust **delen**.',
    },
    {
      kind: 'learn',
      title: 'De staart delen',
      body: `Neem een ketting: een kop, en een pijl naar de rest. In Python kan dat met een paar: \`(3, (1, (4, None)))\`.

Zet er iets **vooraan** bij:

\`\`\`python
oud = (3, (1, (4, None)))
nieuw = (9, oud)
\`\`\`

Er is precies **één** schakel gemaakt. De rest is letterlijk dezelfde ketting. Twee lijsten van samen zeven elementen, maar er bestaan maar vier schakels.`,
    },
    {
      kind: 'code',
      title: 'Vervangen in een ketting',
      body: 'Een ketting is `None`, of een paar `(waarde, rest)`. Schrijf `vervang(ketting, i, x)`: een nieuwe ketting met `x` op plek `i` (tellen vanaf $0$). Alles **na** plek `i` moet gedeeld worden, niet gekopieerd. Je mag ervan uitgaan dat plek `i` bestaat.',
      lang: 'python',
      starter: `def vervang(ketting, i, x):
    return ketting

oud = (3, (1, (4, (1, None))))
nieuw = vervang(oud, 1, 9)
print(nieuw)
print(oud)
`,
      solution: `def vervang(ketting, i, x):
    waarde, rest = ketting
    if i == 0:
        return (x, rest)
    return (waarde, vervang(rest, i - 1, x))

oud = (3, (1, (4, (1, None))))
nieuw = vervang(oud, 1, 9)
print(nieuw)
print(oud)
`,
      tests: [
        { name: 'vervangen', code: 'assert_equal(vervang((3, (1, (4, None))), 1, 9), (3, (9, (4, None))))\nassert_equal(vervang((3, None), 0, 5), (5, None))' },
        { name: 'de oude blijft', code: 'oud = (3, (1, (4, None)))\nvervang(oud, 2, 9)\nassert_equal(oud, (3, (1, (4, None))))' },
        { name: 'de staart is gedeeld', code: 'oud = (3, (1, (4, (1, None))))\nnieuw = vervang(oud, 1, 9)\nassert_equal(nieuw[1][0], 9)\nassert nieuw[1][1] is oud[1][1], "de staart is gekopieerd in plaats van gedeeld"' },
      ],
      hint: 'Is `i` nul, dan is het antwoord `(x, rest)`. Anders: `(waarde, vervang(rest, i - 1, x))`.',
      explain: 'Het woordje `is` vraagt: is dit letterlijk **hetzelfde** ding? Ja dus.',
    },
    {
      kind: 'learn',
      title: 'Een boom deelt nog beter',
      body: `Bij een ketting is achteraan veranderen nog steeds duur. Zet de waarden daarom onder een **boom**.

Verander één waarde. Alleen de knopen op het **pad** daarheen zijn nieuw (rood). Alle andere takken worden gewoon hergebruikt. Bekijk ook de oude versies: die bestaan nog steeds.`,
      widget: { type: 'delen', props: {} },
    },
    {
      kind: 'input',
      question: 'De boom heeft $15$ knopen. Je vervangt één waarde. Hoeveel knopen worden er nieuw gemaakt?',
      widget: { type: 'delen', props: {} },
      mode: 'number',
      answer: 4,
      explain: 'Eén op elke laag: $4$ lagen, dus $4$ knopen. De andere $11$ worden gedeeld.',
    },
    {
      kind: 'input',
      question: 'Een boom met ruim een **miljoen** waarden ($2^{20}$) heeft $21$ lagen, en ruim twee miljoen knopen. Hoeveel knopen maak je nieuw als je één waarde vervangt?',
      mode: 'number',
      answer: 21,
      explain: 'Eén per laag. Een complete nieuwe versie van een miljoen getallen, voor het maken van $21$ knopen. In de praktijk gebruikt men vaak $32$ takken per knoop. Dan zijn het er maar vijf.',
    },
    {
      kind: 'code',
      title: 'Een boom bijwerken',
      body: 'Een boom is een getal (een blad) of een paar `(links, rechts)`. Alle bladeren zitten even diep, op `diepte` stappen. Er zijn dus $2^{\\text{diepte}}$ bladeren. Schrijf `zet(boom, diepte, i, x)`: een nieuwe boom met `x` op blad `i`, die de rest deelt.',
      lang: 'python',
      starter: `def zet(boom, diepte, i, x):
    return boom

oud = (((3, 1), (4, 1)), ((5, 9), (2, 6)))
print(zet(oud, 3, 5, 0))
`,
      solution: `def zet(boom, diepte, i, x):
    if diepte == 0:
        return x
    links, rechts = boom
    helft = 2 ** (diepte - 1)
    if i < helft:
        return (zet(links, diepte - 1, i, x), rechts)
    return (links, zet(rechts, diepte - 1, i - helft, x))

oud = (((3, 1), (4, 1)), ((5, 9), (2, 6)))
print(zet(oud, 3, 5, 0))
`,
      tests: [
        { name: 'elke plek', code: 'oud = ((0, 1), (2, 3))\nassert_equal([zet(oud, 2, i, 9) for i in range(4)], [((9, 1), (2, 3)), ((0, 9), (2, 3)), ((0, 1), (9, 3)), ((0, 1), (2, 9))])' },
        { name: 'acht bladeren', code: 'assert_equal(zet((((3, 1), (4, 1)), ((5, 9), (2, 6))), 3, 5, 0), (((3, 1), (4, 1)), ((5, 0), (2, 6))))' },
        { name: 'takken gedeeld', code: 'oud = (((3, 1), (4, 1)), ((5, 9), (2, 6)))\nnieuw = zet(oud, 3, 5, 0)\nassert nieuw[0] is oud[0], "links had gedeeld moeten worden"\nassert nieuw[1][1] is oud[1][1], "rechtsonder had gedeeld moeten worden"' },
      ],
      hint: 'De linkerhelft heeft `2 ** (diepte - 1)` bladeren. Is `i` kleiner, dan zit je links. Anders ga je naar rechts, en trek je die helft van `i` af.',
      explain: 'Precies wat de figuur doet.',
    },
    {
      kind: 'learn',
      title: 'Gratis tijdreizen',
      body: `Als oude versies toch blijven bestaan, dan krijg je **ongedaan maken** cadeau. Houd een lijstje bij van alle versies. Terug? Pak gewoon de vorige.

Je kent er vast al een paar die zo werken:

- **Git** bewaart elke versie van je code. Bestanden die niet veranderden, worden gedeeld.
- Veel **databases** laten je lezen uit een oude versie, terwijl iemand anders schrijft.
- **React**, waar ook deze app mee is gemaakt, ziet zo snel wat er opnieuw getekend moet worden: is het nog **hetzelfde** ding, dan is er niets veranderd.`,
    },
    {
      kind: 'choice',
      question: 'Twee processors werken tegelijk met dezelfde lijst. Waarom is het veilig als de lijst onveranderlijk is?',
      options: [
        { text: 'Niemand kan de lijst wijzigen terwijl de ander aan het lezen is', correct: true, why: 'Bij gewone lijsten kan de een halverwege een half gewijzigde lijst zien. Dat geeft fouten die maar af en toe optreden.' },
        { text: 'De processors krijgen elk een eigen kopie', why: 'Dat is nu juist niet nodig. Ze delen dezelfde.' },
        { text: 'Er werkt er dan maar één tegelijk', why: 'Ze mogen juist allebei tegelijk lezen.' },
      ],
      explain: 'Fouten door gelijktijdig wijzigen horen bij de lastigste die er zijn. Hier **kunnen** ze niet voorkomen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Twee namen kunnen naar **hetzelfde** ding wijzen. Verander je het, dan verandert het voor allebei.
- Onveranderlijk: maak een **nieuwe versie** en laat de oude staan.
- Omdat niets verandert, mag je alles **delen**.
- In een boom is één nieuwe waarde maar één nieuw **pad**.
- Ongedaan maken en veilig samenwerken krijg je er gratis bij.`,
    },
  ],
};

const dozen: Lesson = {
  id: 'fn-dozen',
  title: 'Stappen die kunnen mislukken',
  summary: 'Fouten netjes doorgeven, en wat een monade is.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'De piramide',
      body: `Functies achter elkaar plakken is mooi. Maar in het echt kan elke stap **mislukken**. Dan krijg je dit:

\`\`\`python
getal = lees(tekst)
if getal is not None:
    deel = honderd_gedeeld_door(getal)
    if deel is not None:
        w = wortel(deel)
        if w is not None:
            ...
\`\`\`

Drie stappen, en de helft van de code gaat over wat er **mis** kan gaan. Bij tien stappen loopt het van je scherm af.`,
    },
    {
      kind: 'learn',
      title: 'Een doos eromheen',
      body: `We geven de uitkomst een **doos**. Er zijn twee soorten:

- \`("goed", 25.0)\`: het is gelukt, en dit is de waarde;
- \`("mis", "delen door nul")\`: het is mislukt, en dit is de reden.

Een functie die kan mislukken geeft altijd zo'n doos. Ze blijft daarmee **zuiver**. Er vliegt geen foutmelding door het programma. Het is gewoon een uitkomst.`,
    },
    {
      kind: 'learn',
      title: 'Twee sporen',
      body: `Denk aan een trein. Boven loopt het goede spoor, onder het foutspoor. Mislukt een station, dan gaat de wissel om. En op het foutspoor doet geen station meer iets. De trein rijdt gewoon door naar het eind.

Probeer de vier teksten.`,
      widget: { type: 'sporen', props: {} },
    },
    {
      kind: 'choice',
      question: 'De tekst is `"-2"`. Bij welk station gaat het mis?',
      widget: { type: 'sporen', props: {} },
      options: [
        { text: 'Bij de wortel', correct: true, why: '$-2$ is een net getal, en $100 : -2 = -50$ kan ook. Maar de wortel van $-50$ niet.' },
        { text: 'Bij het lezen', why: 'Een minteken mag gewoon.' },
        { text: 'Bij het delen', why: 'Alleen delen door **nul** kan niet.' },
      ],
      explain: 'De fout komt aan het eind precies zo aan als hij ontstond, met de reden erbij.',
    },
    {
      kind: 'code',
      title: 'De koppeling',
      body: 'Al het gedoe zit nu op **één** plek. Schrijf `dan(doos, f)`. Is de doos `"mis"`, geef hem dan ongewijzigd door. Is hij `"goed"`, geef dan `f(waarde)`. Die functie `f` geeft zelf ook een doos.',
      lang: 'python',
      starter: `def dan(doos, f):
    return doos

def deel100(x):
    return ("mis", "delen door nul") if x == 0 else ("goed", 100 / x)

print(dan(("goed", 4), deel100))
print(dan(("goed", 0), deel100))
print(dan(("mis", "geen getal"), deel100))
`,
      solution: `def dan(doos, f):
    soort, inhoud = doos
    if soort == "mis":
        return doos
    return f(inhoud)

def deel100(x):
    return ("mis", "delen door nul") if x == 0 else ("goed", 100 / x)

print(dan(("goed", 4), deel100))
print(dan(("goed", 0), deel100))
print(dan(("mis", "geen getal"), deel100))
`,
      tests: [
        { name: 'goed gaat door', code: 'assert_equal(dan(("goed", 4), lambda x: ("goed", x + 1)), ("goed", 5))' },
        { name: 'kan alsnog misgaan', code: 'assert_equal(dan(("goed", 0), lambda x: ("mis", "nul")), ("mis", "nul"))' },
        { name: 'mis blijft mis, en f wordt niet aangeroepen', code: 'def ontplof(x):\n    raise RuntimeError("niet aanroepen")\nassert_equal(dan(("mis", "stuk"), ontplof), ("mis", "stuk"))' },
      ],
      hint: 'Pak de doos uit met `soort, inhoud = doos`.',
      explain: 'Vier regels, en je hoeft nooit meer een piramide te bouwen.',
    },
    {
      kind: 'code',
      title: 'De hele rit',
      body: 'Maak `lees` en `wortel`, die een doos geven. `lees` krijgt een tekst. Lukt `int(tekst)` niet, geef dan `("mis", "geen getal")`. `wortel` geeft bij een negatief getal `("mis", "wortel uit min")`. Schrijf dan `reken(tekst)`: lezen, `deel100`, wortel, aan elkaar met `dan`.',
      lang: 'python',
      starter: `def dan(doos, f):
    return f(doos[1]) if doos[0] == "goed" else doos

def deel100(x):
    return ("mis", "delen door nul") if x == 0 else ("goed", 100 / x)

def lees(tekst):
    return ("goed", tekst)

def wortel(x):
    return ("goed", x)

def reken(tekst):
    return lees(tekst)

for t in ["4", "0", "-2", "kat"]:
    print(t, reken(t))
`,
      solution: `def dan(doos, f):
    return f(doos[1]) if doos[0] == "goed" else doos

def deel100(x):
    return ("mis", "delen door nul") if x == 0 else ("goed", 100 / x)

def lees(tekst):
    try:
        return ("goed", int(tekst))
    except ValueError:
        return ("mis", "geen getal")

def wortel(x):
    return ("mis", "wortel uit min") if x < 0 else ("goed", x ** 0.5)

def reken(tekst):
    return dan(dan(lees(tekst), deel100), wortel)

for t in ["4", "0", "-2", "kat"]:
    print(t, reken(t))
`,
      tests: [
        { name: 'goede rit', code: 'assert_equal(reken("4"), ("goed", 5.0))\nassert_equal(reken("100"), ("goed", 1.0))' },
        { name: 'drie manieren om te stranden', code: 'assert_equal(reken("kat"), ("mis", "geen getal"))\nassert_equal(reken("0"), ("mis", "delen door nul"))\nassert_equal(reken("-2"), ("mis", "wortel uit min"))' },
        { name: 'losse stations', code: 'assert_equal(lees("-12"), ("goed", -12))\nassert_equal(wortel(9), ("goed", 3.0))\nassert_equal(wortel(-1)[0], "mis")' },
      ],
      hint: 'Vang bij `lees` de fout met `try` en `except ValueError`. De rit is `dan(dan(lees(tekst), deel100), wortel)`.',
      explain: 'In `reken` staat nu alleen nog **wat** er gebeurt. Wat er mis kan gaan, regelt `dan`.',
    },
    {
      kind: 'learn',
      title: 'Dezelfde truc, andere doos',
      body: `Nu iets verrassends. Neem als doos een **lijst**, en lees die als: "dit zijn alle **mogelijke** uitkomsten".

Een stap geeft vanuit één situatie meerdere vervolgen. Bijvoorbeeld: je staat op $x$ en gaat een stap naar links of rechts, dus $[x - 1, x + 1]$.

Hoe koppel je twee van die stappen? Doe de tweede stap voor **elke** mogelijkheid, en gooi alles op één hoop:

$$[0] \\to [-1, 1] \\to [-2, 0, 0, 2]$$`,
    },
    {
      kind: 'input',
      question: 'Elke stap maakt van één mogelijkheid er twee. Hoe lang is de lijst na $5$ stappen, als je begint met $[0]$ en dubbele laat staan?',
      mode: 'number',
      answer: 32,
      explain: '$2^5 = 32$. Tel je hoe vaak elk getal erin zit, dan krijg je een rij uit de driehoek van Pascal.',
    },
    {
      kind: 'code',
      title: 'Alle mogelijkheden',
      body: 'Schrijf `dan_lijst(mogelijk, f)`: pas `f` toe op elke mogelijkheid, en gooi alle lijsten op één hoop. Schrijf daarmee `velden(start, n)`: de **verschillende** velden waar een paard kan staan na precies `n` sprongen, als een `set`. De functie `sprong` staat klaar.',
      lang: 'python',
      starter: `def sprong(veld):
    x, y = veld
    alle = [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)]
    return [(x + a, y + b) for a, b in alle if 0 <= x + a < 8 and 0 <= y + b < 8]

def dan_lijst(mogelijk, f):
    return mogelijk

def velden(start, n):
    return {start}

print([len(velden((0, 0), n)) for n in range(6)])
`,
      solution: `def sprong(veld):
    x, y = veld
    alle = [(1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)]
    return [(x + a, y + b) for a, b in alle if 0 <= x + a < 8 and 0 <= y + b < 8]

def dan_lijst(mogelijk, f):
    return [y for x in mogelijk for y in f(x)]

def velden(start, n):
    stand = {start}
    for _ in range(n):
        stand = set(dan_lijst(stand, sprong))
    return stand

print([len(velden((0, 0), n)) for n in range(6)])
`,
      tests: [
        { name: 'platslaan', code: 'assert_equal(dan_lijst([0], lambda x: [x - 1, x + 1]), [-1, 1])\nassert_equal(dan_lijst([-1, 1], lambda x: [x - 1, x + 1]), [-2, 0, 0, 2])' },
        { name: 'geen vervolg', code: 'assert_equal(dan_lijst([1, 2, 3], lambda x: []), [])' },
        { name: 'een paard in de hoek', code: 'assert_equal(velden((0, 0), 0), {(0, 0)})\nassert_equal(velden((0, 0), 1), {(1, 2), (2, 1)})\nassert_equal([len(velden((0, 0), n)) for n in (2, 3, 4, 5)], [10, 22, 31, 32])' },
      ],
      hint: '`[y for x in mogelijk for y in f(x)]`. Maak in `velden` na elke sprong een `set`, dan blijft het klein.',
      explain: 'Na vijf sprongen kan het paard op $32$ velden staan: de helft van het bord. Meer worden het er nooit, want bij elke sprong wisselt het van kleur.',
    },
    {
      kind: 'learn',
      title: 'En dat heet een monade',
      body: `Kijk wat er twee keer hetzelfde was:

1. een **soort doos** (goed of mis, of een lijst mogelijkheden);
2. een manier om een gewone waarde **in** een doos te doen: \`("goed", x)\` of \`[x]\`;
3. een **dan**, die een doos koppelt aan een volgende stap.

(En \`dan\` moet zich netjes gedragen: het mag niet uitmaken waar je de haakjes zet.)

Zo'n drietal heet een **monade**. Het woord klinkt angstaanjagend. Maar het betekent alleen: een afspraak over hoe je stappen **achter elkaar** plakt als er iets bijzonders tussen zit.`,
    },
    {
      kind: 'choice',
      question: 'Je haalt gegevens van het internet: eerst een gebruiker, **dan** diens berichten, **dan** de reacties. Elke stap duurt even. Wat is hier de "doos"?',
      options: [
        { text: 'Een waarde die er **later** pas is', correct: true, why: 'In JavaScript heet die doos een `Promise`, en de koppeling heet daar echt `then`.' },
        { text: 'De gebruiker zelf', why: 'Dat is de inhoud. De doos is het "je krijgt hem straks".' },
        { text: 'De internetverbinding', why: 'Die zorgt voor de vertraging. De doos is de belofte van een uitkomst.' },
      ],
      explain: 'Je hebt dit patroon dus misschien al gebruikt, zonder het woord te kennen. Ook `await` is een vorm van `dan`.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Laat een functie die kan mislukken een **doos** geven: goed met een waarde, of mis met een reden.
- **Dan** koppelt de stappen. Wie op het foutspoor zit, slaat de rest over.
- Dezelfde vorm werkt voor **mogelijkheden**, en voor dingen die **later** komen.
- Zo'n doos met een net gedragende **dan** heet een **monade**.`,
    },
  ],
};

const lambda: Lesson = {
  id: 'fn-lambda',
  title: 'De lambdacalculus',
  summary: 'Rekenen met alleen functies — zelfs getallen.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Hoe weinig heb je nodig?',
      body: `Stel dat je alles uit een programmeertaal weggooit. Geen getallen, geen \`if\`, geen lussen, geen tekst. Alleen **functies** met één ingang. Kun je dan nog iets?

In de jaren dertig bedacht Alonzo Church zo'n taaltje, nog voordat er computers waren. Hij noemde het de **lambdacalculus**. Er zijn maar drie dingen:

- een naam: $x$
- een functie: $\\lambda x.M$, "gegeven $x$, geef $M$"
- toepassen: $M\\,N$, "stop $N$ in $M$"`,
    },
    {
      kind: 'learn',
      title: 'Eén rekenregel',
      body: `Rekenen is hier **invullen**. Staat er een functie met iets erachter, dan zet je dat iets op alle plekken waar de naam stond:

$$(\\lambda x.\\,x)\\;a \\;\\to\\; a$$

Meer regels zijn er niet. In de figuur is rood de functie, en blauw wat erin gaat. Bekijk ook "de eerste".`,
      widget: { type: 'lambda', props: {} },
    },
    {
      kind: 'choice',
      question: 'Wat wordt $(\\lambda x.\\,x\\;x)\\;a$?',
      options: [
        { text: '$a\\;a$', correct: true, why: 'Er staan twee $x$-en, en die worden allebei $a$.' },
        { text: '$a$', why: 'Dan ben je één van de twee $x$-en kwijtgeraakt.' },
        { text: '$x\\;a$', why: '**Alle** plekken worden ingevuld, niet alleen de laatste.' },
      ],
      explain: '"Pas $a$ toe op zichzelf." Dat mag gewoon. En het wordt zo nog heel belangrijk.',
    },
    {
      kind: 'learn',
      title: 'Twee ingangen',
      body: `Functies met twee ingangen bestaan niet. Maar die kennen we al: **currying**. Geef een functie terug die op de tweede wacht.

$$\\begin{aligned}(\\lambda x.\\lambda y.\\,x)\\;a\\;b &\\to (\\lambda y.\\,a)\\;b \\\\ &\\to a\\end{aligned}$$

Afspraak: toepassen gaat van **links naar rechts**. Dus $M\\,N\\,P$ betekent $(M\\,N)\\,P$.`,
    },
    {
      kind: 'input',
      question: 'Reken uit: $(\\lambda x.\\lambda y.\\,y)\\;a\\;b$. Typ de letter die overblijft.',
      mode: 'text',
      answer: 'b',
      explain: 'Eerst wordt $x$ vervangen door $a$, maar er staat nergens een $x$. Er blijft $\\lambda y.\\,y$ over, en die geeft $b$ terug. Deze functie kiest de **tweede**.',
    },
    {
      kind: 'learn',
      title: 'Waar en onwaar',
      body: `We hebben nu een functie die de eerste kiest, en een die de tweede kiest. Wat doet een \`if\`? Die kiest tussen twee dingen! Dus spreken we af:

$$\\begin{aligned}\\text{WAAR} &= \\lambda x.\\lambda y.\\,x \\\\ \\text{ONWAAR} &= \\lambda x.\\lambda y.\\,y\\end{aligned}$$

"Als $p$ dan $a$, anders $b$" is nu gewoon $p\\;a\\;b$. De waarheid **is** de keuze.

NIET draait de keuze om: $\\lambda p.\\,p\\;\\text{ONWAAR}\\;\\text{WAAR}$. Loop hem na.`,
      widget: { type: 'lambda', props: { e0: 'niet' } },
    },
    {
      kind: 'choice',
      question: 'Wat doet $\\lambda p.\\lambda q.\\;p\\;q\\;p$, als $p$ en $q$ waar of onwaar zijn?',
      options: [
        { text: 'EN: alleen waar als ze allebei waar zijn', correct: true, why: 'Is $p$ waar, dan kies je $q$. Is $p$ onwaar, dan kies je $p$, en dat is onwaar.' },
        { text: 'OF: waar als er minstens één waar is', why: 'Probeer $p$ onwaar en $q$ waar: dan kies je de tweede, dus $p$: onwaar.' },
        { text: 'Altijd $p$', why: 'Als $p$ waar is, krijg je $q$.' },
      ],
      explain: 'OF is $\\lambda p.\\lambda q.\\;p\\;p\\;q$.',
    },
    {
      kind: 'code',
      title: 'Logica van functies',
      body: 'Python kan dit gewoon uitvoeren. `WAAR` staat klaar. Maak `ONWAAR`, `NIET`, `EN` en `OF`, met alleen `lambda` en aanroepen. Gebruik geen `if`, `and`, `or` of `not`.',
      lang: 'python',
      starter: `WAAR   = lambda x: lambda y: x
ONWAAR = WAAR
NIET   = lambda p: p
EN     = lambda p: lambda q: p
OF     = lambda p: lambda q: q

toon = lambda p: p("waar")("onwaar")
print(toon(NIET(WAAR)), toon(EN(WAAR)(ONWAAR)), toon(OF(ONWAAR)(WAAR)))
`,
      solution: `WAAR   = lambda x: lambda y: x
ONWAAR = lambda x: lambda y: y
NIET   = lambda p: p(ONWAAR)(WAAR)
EN     = lambda p: lambda q: p(q)(p)
OF     = lambda p: lambda q: p(p)(q)

toon = lambda p: p("waar")("onwaar")
print(toon(NIET(WAAR)), toon(EN(WAAR)(ONWAAR)), toon(OF(ONWAAR)(WAAR)))
`,
      tests: [
        { name: 'kiezen', code: 'assert_equal([WAAR(1)(2), ONWAAR(1)(2)], [1, 2])' },
        { name: 'niet', code: 'assert_equal([NIET(p)(1)(0) for p in (WAAR, ONWAAR)], [0, 1])' },
        { name: 'en', code: 'assert_equal([EN(p)(q)(1)(0) for p in (WAAR, ONWAAR) for q in (WAAR, ONWAAR)], [1, 0, 0, 0])' },
        { name: 'of', code: 'assert_equal([OF(p)(q)(1)(0) for p in (WAAR, ONWAAR) for q in (WAAR, ONWAAR)], [1, 1, 1, 0])' },
      ],
      hint: '`p(a)(b)` is "als p dan a, anders b". Dus `NIET` is: als p dan `ONWAAR`, anders `WAAR`.',
      explain: 'Logica, zonder dat er ergens een waarheidswaarde in de computer staat.',
    },
    {
      kind: 'learn',
      title: 'Een getal is een aantal keer',
      body: `Nu getallen. Wat **is** drie eigenlijk? Church zei: drie is "iets drie keer doen".

$$\\begin{aligned}0 &= \\lambda f.\\lambda x.\\;x \\\\ 1 &= \\lambda f.\\lambda x.\\;f\\,x \\\\ 2 &= \\lambda f.\\lambda x.\\;f\\,(f\\,x)\\end{aligned}$$

Geef het getal een functie en een begin, en het past die functie zo vaak toe. Wil je zien welk getal het is? Geef "plus één", en begin bij nul.`,
    },
    {
      kind: 'input',
      question: 'Welk getal is $\\lambda f.\\lambda x.\\;f\\,(f\\,(f\\,(f\\,x)))$?',
      mode: 'number',
      answer: 4,
      explain: 'Tel de $f$\'en achter de laatste punt.',
    },
    {
      kind: 'learn',
      title: 'Optellen',
      body: `$m + n$ keer iets doen: doe het eerst $n$ keer, en daarna nog $m$ keer.

$$\\text{PLUS} = \\lambda m.\\lambda n.\\lambda f.\\lambda x.\\;m\\,f\\,(n\\,f\\,x)$$

Achteraan staat $n\\,f\\,x$: $n$ keer. Daar gaat $m\\,f$ overheen: nog $m$ keer. Loop $1 + 2$ na, tot er geen stap meer over is.`,
      widget: { type: 'lambda', props: { e0: 'plus' } },
    },
    {
      kind: 'code',
      title: 'Rekenen zonder getallen',
      body: 'Maak `VOLGENDE` (één meer), `PLUS` en `MAAL`, met alleen `lambda` en aanroepen. Een hint voor maal: $m$ keer "$n$ keer $f$" doen. Met `getal` kun je kijken wat eruit komt.',
      lang: 'python',
      starter: `NUL      = lambda f: lambda x: x
VOLGENDE = lambda n: n
PLUS     = lambda m: lambda n: m
MAAL     = lambda m: lambda n: m

getal = lambda n: n(lambda k: k + 1)(0)

EEN  = VOLGENDE(NUL)
TWEE = VOLGENDE(EEN)
DRIE = VOLGENDE(TWEE)
print(getal(DRIE), getal(PLUS(TWEE)(DRIE)), getal(MAAL(TWEE)(DRIE)))
`,
      solution: `NUL      = lambda f: lambda x: x
VOLGENDE = lambda n: lambda f: lambda x: f(n(f)(x))
PLUS     = lambda m: lambda n: lambda f: lambda x: m(f)(n(f)(x))
MAAL     = lambda m: lambda n: lambda f: m(n(f))

getal = lambda n: n(lambda k: k + 1)(0)

EEN  = VOLGENDE(NUL)
TWEE = VOLGENDE(EEN)
DRIE = VOLGENDE(TWEE)
print(getal(DRIE), getal(PLUS(TWEE)(DRIE)), getal(MAAL(TWEE)(DRIE)))
`,
      tests: [
        { name: 'tellen', code: 'assert_equal([getal(n) for n in (NUL, EEN, TWEE, DRIE)], [0, 1, 2, 3])' },
        { name: 'plus', code: 'assert_equal(getal(PLUS(TWEE)(DRIE)), 5)\nassert_equal(getal(PLUS(NUL)(EEN)), 1)' },
        { name: 'maal', code: 'assert_equal(getal(MAAL(TWEE)(DRIE)), 6)\nassert_equal(getal(MAAL(NUL)(DRIE)), 0)' },
        { name: 'ook met iets anders dan getallen', code: 'assert_equal(DRIE(lambda t: t + "!")("hoi"), "hoi!!!")' },
      ],
      hint: '`n(f)` is de functie die `f` precies `n` keer doet. Eén meer: `f(n(f)(x))`.',
      explain: 'Probeer ook eens `getal(TWEE(DRIE))`. Er komt $9$ uit: een getal op een getal toepassen is **machtsverheffen**.',
    },
    {
      kind: 'learn',
      title: 'Een som zonder einde',
      body: `Geef de functie "pas toe op jezelf" aan... zichzelf:

$$(\\lambda x.\\,x\\;x)\\;(\\lambda x.\\,x\\;x)$$

Vul in, en kijk wat je krijgt.

Dit is een **oneindige lus**, in een taal zonder lussen. Je kunt dus niet altijd zeggen dat een berekening klaar komt. Daarover gaat de cursus over berekenbaarheid.`,
      widget: { type: 'lambda', props: { e0: 'omega' } },
    },
    {
      kind: 'learn',
      title: 'Recursie zonder naam',
      body: `Een recursieve functie roept zichzelf aan bij haar **naam**. Maar hier heeft niets een naam! Toch kan het, met dezelfde truc: geef de functie een kopie van **zichzelf** mee.

De machine die dat doet heet de **Y-combinator**. In Python schrijf je hem zo (de versie die niet meteen vastloopt heet Z):

\`\`\`python
Z = lambda f: (
    lambda x: f(lambda v: x(x)(v))
)(
    lambda x: f(lambda v: x(x)(v))
)
\`\`\`

Zie je hem? Twee keer hetzelfde, op elkaar toegepast, en binnenin \`x(x)\`.`,
    },
    {
      kind: 'code',
      title: 'Faculteit zonder naam',
      body: 'Schrijf `stap`: een functie die `zelf` krijgt (een functie die het antwoord voor kleinere getallen kent), en een functie van `n` teruggeeft. Voor $n = 0$ is het antwoord $1$, anders $n$ keer het antwoord voor $n - 1$. Hier mag je gewone getallen en `if` gebruiken, maar `stap` mag haar **eigen naam niet** noemen.',
      lang: 'python',
      starter: `Z = lambda f: (
    lambda x: f(lambda v: x(x)(v))
)(
    lambda x: f(lambda v: x(x)(v))
)

stap = lambda zelf: lambda n: 1

print(Z(stap)(5))
`,
      solution: `Z = lambda f: (
    lambda x: f(lambda v: x(x)(v))
)(
    lambda x: f(lambda v: x(x)(v))
)

stap = lambda zelf: lambda n: 1 if n == 0 else n * zelf(n - 1)

print(Z(stap)(5))
`,
      tests: [
        { name: 'faculteit', code: 'assert_equal([Z(stap)(n) for n in range(7)], [1, 1, 2, 6, 24, 120, 720])' },
        { name: 'stap gebruikt zelf', code: 'assert_equal(stap(lambda k: 1000)(3), 3000)\nassert_equal(stap(lambda k: 1000)(0), 1)' },
      ],
      hint: '`1 if n == 0 else n * zelf(n - 1)`.',
      explain: 'Er is geen naam, geen lus, geen variabele die verandert. En toch rekent hij.',
    },
    {
      kind: 'learn',
      title: 'Genoeg voor alles',
      body: `In $1936$ en $1937$ bleek iets verbijsterends. Alan Turing had een heel ander idee van rekenen bedacht: een machine met een strook papier. Hij bewees dat die **precies hetzelfde** kan als de lambda's van Church.

Alles wat welke computer dan ook kan uitrekenen, kan dus met $\\lambda$, een punt, en haakjes. We denken dat er geen sterkere vorm van rekenen bestaat. Dat heet de **these van Church en Turing**.

In $1958$ maakte John McCarthy er een echte taal mee: LISP. En nu weet je waarom het in Python \`lambda\` heet.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- De **lambdacalculus** heeft alleen namen, functies en toepassen. Rekenen is **invullen**.
- **Waar** kiest de eerste, **onwaar** de tweede.
- Een **getal** is: iets zo vaak doen.
- Door zichzelf mee te geven, krijg je **herhaling** zonder naam.
- Het is genoeg om alles te berekenen wat berekend kan worden.`,
    },
  ],
};

export const functioneel: Course = {
  id: 'functioneel',
  track: 'code',
  title: 'Functioneel programmeren',
  tagline: 'Programmeren met functies als bouwstenen — van lambda tot monade.',
  description: 'Functioneel programmeren vermijdt veranderlijke toestand en bouwt programma’s uit kleine, zuivere functies. Je leert map, filter en reduce, recursie, onveranderlijke data, en de lambdacalculus waarop het allemaal rust.',
  level: 'gevorderd',
  art: 'lambda',
  prereq: ['python'],
  lessons: [zuiver, mapfilter, closures, onveranderlijk, dozen, lambda],
};
