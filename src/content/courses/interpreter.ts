import type { Course, Lesson } from '../../types';

// Bouw je eigen programmeertaal: tokens, bomen, uitrekenen, omgevingen, functies, vertalen.

const tokens: Lesson = {
  id: 'pt-tokens',
  title: 'Tokens',
  summary: 'Tekst opknippen in woorden, getallen en symbolen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Dit ga je maken',
      body: `Dit is **Kruimel**, een programmeertaaltje dat voor deze cursus is bedacht. Het werkt echt. Druk op "Voer uit", probeer de voorbeelden, en verander er gerust iets in.

Aan het eind van deze cursus weet je precies hoe dit werkt. En dan heb je zelf alle onderdelen gebouwd.`,
      widget: { type: 'kruimel', props: {} },
    },
    {
      kind: 'learn',
      title: 'Drie stappen',
      body: `Voor een computer is een programma eerst alleen maar **tekst**: een rij letters. Er zit nog geen betekenis in. Die maken we in drie stappen:

1. **Knippen.** De tekst wordt een rij losse stukjes.
2. **Ontleden.** De rij wordt een boom, die laat zien wat bij wat hoort.
3. **Uitvoeren.** We lopen door de boom, en doen wat er staat.

Een programma dat dit doet heet een **interpreter**. In deze les doen we stap 1.`,
    },
    {
      kind: 'choice',
      question: 'Je leest de zin "De kat slaapt." Wat lijkt het meest op stap 1, het knippen?',
      options: [
        { text: 'Je ziet drie woorden en een punt, in plaats van veertien losse tekens', correct: true, why: 'Eerst stukjes herkennen. Wat ze betekenen komt daarna.' },
        { text: 'Je weet dat de kat het onderwerp is', why: 'Dat is ontleden: stap 2.' },
        { text: 'Je ziet een slapende kat voor je', why: 'Dat is de betekenis: stap 3.' },
      ],
      explain: 'Voor jou gaat het zo snel dat je het niet merkt. Een computer moet je het voordoen.',
    },
    {
      kind: 'learn',
      title: 'Letter voor letter',
      body: `De lezer begint links, en plakt letters aan elkaar tot er iets komt dat er **niet meer bij hoort**. Dan is het stukje af. Zo'n stukje heet een **token**.

Schuif de lezer langzaam naar rechts. Kijk goed wat er gebeurt bij \`prijs\` en bij \`25\`. Typ daarna zelf iets.`,
      widget: { type: 'knipper', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoeveel tokens zitten er in `toon foo2+3.5` ?',
      mode: 'number',
      answer: 4,
      hint: 'Zijn er spaties nodig tussen tokens?',
      explain: '`toon`, `foo2`, `+` en `3.5`. Spaties zijn nergens voor nodig, zolang het duidelijk is waar een stukje ophoudt.',
    },
    {
      kind: 'learn',
      title: 'Vier soorten',
      body: `Bij elk token onthouden we ook de **soort**:

| soort | voorbeelden |
| --- | --- |
| getal | \`25\`, \`3.5\` |
| naam | \`prijs\`, \`foo2\` |
| sleutelwoord | \`laat\`, \`toon\`, \`als\` |
| teken | \`+\`, \`=\`, \`(\` |

Aan de **eerste** letter zie je al wat het wordt. Begint het met een cijfer? Dan is het een getal. Daarom mag een naam in bijna geen enkele taal met een cijfer beginnen.`,
    },
    {
      kind: 'choice',
      question: 'In Kruimel is `laat` een sleutelwoord. Iemand schrijft `laatste = 4`. Wat is `laatste`?',
      options: [
        { text: 'Een gewone naam', correct: true, why: 'Je leest eerst het hele woord. Pas daarna kijk je of het toevallig een sleutelwoord is.' },
        { text: 'Het sleutelwoord `laat`, en dan de naam `ste`', why: 'Dan stop je te vroeg. Er kwamen nog letters bij.' },
        { text: 'Een fout', why: 'Het is een prima naam.' },
      ],
      explain: 'De regel is altijd: neem het **langste** stukje dat past.',
    },
    {
      kind: 'code',
      title: 'Een getal lezen',
      body: 'Schrijf `lees_getal(tekst, i)`. Op plek `i` staat een cijfer. Lees door zolang er cijfers staan. Geef twee dingen terug: het getal, en de plek waar je **gebleven** bent.',
      lang: 'python',
      starter: `def lees_getal(tekst, i):
    return int(tekst[i]), i + 1

print(lees_getal("x = 25 + 1", 4))
`,
      solution: `def lees_getal(tekst, i):
    begin = i
    while i < len(tekst) and tekst[i].isdigit():
        i += 1
    return int(tekst[begin:i]), i

print(lees_getal("x = 25 + 1", 4))
`,
      tests: [
        { name: 'midden in de tekst', code: 'assert_equal(lees_getal("x = 25 + 1", 4), (25, 6))' },
        { name: 'aan het eind', code: 'assert_equal(lees_getal("1234", 0), (1234, 4))\nassert_equal(lees_getal("a7", 1), (7, 2))' },
        { name: 'direct iets erachter', code: 'assert_equal(lees_getal("12+3", 0), (12, 2))' },
      ],
      hint: 'Onthoud het `begin`. Schuif `i` op zolang `i < len(tekst)` en `tekst[i].isdigit()`.',
      explain: 'Die eerste voorwaarde is belangrijk: anders lees je voorbij het eind van de tekst.',
    },
    {
      kind: 'input',
      question: 'Kruimel kent `<` en `=`, maar ook `<=`. Hoeveel tokens zijn er in `a<=b` ?',
      mode: 'number',
      answer: 3,
      explain: '`a`, `<=` en `b`. Weer: het langste stukje wint. Probeer dus eerst de tekens van twee, en dan pas die van één.',
    },
    {
      kind: 'code',
      title: 'De hele knipper',
      body: 'Maak `knip(tekst)` af. Geef een lijst met paren `(soort, waarde)`. De soorten zijn `"getal"`, `"naam"`, `"woord"` en `"teken"`. Getallen worden echte getallen. Kom je iets onbekends tegen, geef dan een `SyntaxError`.',
      lang: 'python',
      starter: `WOORDEN = {"laat", "toon", "als", "anders", "zolang", "functie", "geef"}

def knip(tekst):
    tokens, i = [], 0
    while i < len(tekst):
        c = tekst[i]
        begin = i
        if c.isspace():
            i += 1
        elif c.isdigit():
            while i < len(tekst) and tekst[i].isdigit():
                i += 1
            tokens.append(("getal", int(tekst[begin:i])))
        else:
            # hier horen nog: namen en woorden, tekens van twee, tekens van een
            i += 1
    return tokens

print(knip("laat x2 = 3 * (y <= 10)"))
`,
      solution: `WOORDEN = {"laat", "toon", "als", "anders", "zolang", "functie", "geef"}

def knip(tekst):
    tokens, i = [], 0
    while i < len(tekst):
        c = tekst[i]
        begin = i
        if c.isspace():
            i += 1
        elif c.isdigit():
            while i < len(tekst) and tekst[i].isdigit():
                i += 1
            tokens.append(("getal", int(tekst[begin:i])))
        elif c.isalpha():
            while i < len(tekst) and tekst[i].isalnum():
                i += 1
            woord = tekst[begin:i]
            tokens.append(("woord" if woord in WOORDEN else "naam", woord))
        elif tekst[i:i + 2] in ("==", "!=", "<=", ">="):
            tokens.append(("teken", tekst[i:i + 2]))
            i += 2
        elif c in "+-*/%(){},=<>":
            tokens.append(("teken", c))
            i += 1
        else:
            raise SyntaxError(f"onbekend teken {c} op plek {i}")
    return tokens

print(knip("laat x2 = 3 * (y <= 10)"))
`,
      tests: [
        { name: 'namen en woorden', code: 'assert_equal(knip("laat laatste x2"), [("woord", "laat"), ("naam", "laatste"), ("naam", "x2")])' },
        { name: 'tekens', code: 'assert_equal(knip("a<=b<c==d=1"), [("naam", "a"), ("teken", "<="), ("naam", "b"), ("teken", "<"), ("naam", "c"), ("teken", "=="), ("naam", "d"), ("teken", "="), ("getal", 1)])' },
        { name: 'een hele regel', code: 'assert_equal(knip("toon 3*(x+10)"), [("woord", "toon"), ("getal", 3), ("teken", "*"), ("teken", "("), ("naam", "x"), ("teken", "+"), ("getal", 10), ("teken", ")")])' },
        { name: 'onbekend teken', code: 'try:\n    knip("3 $ 4")\n    fout = False\nexcept SyntaxError:\n    fout = True\nassert fout, "bij $ hoort een SyntaxError"' },
      ],
      hint: 'Namen: begin bij `c.isalpha()`, en ga door zolang `isalnum()`. Voor tekens van twee: kijk of `tekst[i:i + 2]` in het rijtje staat.',
      explain: 'Dit is een echte **tokenizer**. Die van Python zelf doet in de kern hetzelfde.',
    },
    {
      kind: 'learn',
      title: 'Wat verdwijnt',
      body: `Spaties, lege regels en commentaar (alles achter \`#\`) komen **niet** in de lijst. De volgende stap heeft ze niet nodig.

Bij Python ligt dat anders. Daar betekent inspringen iets. De knipper van Python maakt daarom speciale tokens: "nu gaan we een stap naar rechts" en "nu weer terug".

Kruimel gebruikt accolades. Dat is voor ons makkelijker.`,
    },
    {
      kind: 'code',
      title: 'Waar ging het mis?',
      body: 'Een foutmelding "op plek 217" helpt niemand. Schrijf `waar(tekst, i)`: geef de **regel** en de **kolom** van plek `i`, allebei geteld vanaf $1$. Een nieuwe regel is het teken `"\\n"`.',
      lang: 'python',
      starter: `def waar(tekst, i):
    return 1, i + 1

programma = "laat x = 3\\ntoon x $ 2"
print(waar(programma, programma.index("$")))
`,
      solution: `def waar(tekst, i):
    voor = tekst[:i]
    regel = voor.count("\\n") + 1
    kolom = i - voor.rfind("\\n")
    return regel, kolom

programma = "laat x = 3\\ntoon x $ 2"
print(waar(programma, programma.index("$")))
`,
      tests: [
        { name: 'eerste regel', code: 'assert_equal(waar("abc", 0), (1, 1))\nassert_equal(waar("abc", 2), (1, 3))' },
        { name: 'tweede regel', code: 'p = "laat x = 3\\ntoon x $ 2"\nassert_equal(waar(p, p.index("$")), (2, 8))' },
        { name: 'begin van een regel', code: 'assert_equal(waar("a\\n\\nb", 3), (3, 1))' },
      ],
      hint: 'Kijk naar alles vóór plek `i`. Tel daarin de `"\\n"`-tekens. `rfind` geeft de laatste plek, of $-1$ als er geen is. En dat komt goed uit.',
      explain: 'Goede foutmeldingen zijn het verschil tussen een taal die je leuk vindt, en een die je haat.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een interpreter doet drie dingen: **knippen**, **ontleden**, **uitvoeren**.
- Een **token** is een stukje tekst met een soort: getal, naam, sleutelwoord of teken.
- De eerste letter zegt wat het wordt, en het **langste** stukje wint.
- Spaties en commentaar verdwijnen.
- Onthoud waar elk stukje stond, voor de foutmeldingen.`,
    },
  ],
};

const ontleden: Lesson = {
  id: 'pt-ontleden',
  title: 'Van tokens naar een boom',
  summary: 'Een grammatica omzetten in een boom.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een rij is nog geen betekenis',
      body: `Je hebt de tokens \`2\`, \`+\`, \`3\`, \`*\`, \`4\`. Hoeveel is dat? Reken je van links naar rechts, dan krijg je $20$. Doe je eerst keer, dan $14$.

De rij zegt niet **wat bij wat hoort**. Een **boom** wel. Een teken staat daar boven de twee dingen waar het op werkt.

Wissel tussen de twee manieren, en typ ook eens een eigen som.`,
      widget: { type: 'ontleder', props: {} },
    },
    {
      kind: 'choice',
      question: 'Welk teken staat **bovenaan** in de boom van $1 + 2 \\cdot 3 + 4$?',
      options: [
        { text: 'De tweede plus', correct: true, why: 'Bovenaan staat wat je het laatst doet: $(1 + 2 \\cdot 3) + 4$.' },
        { text: 'De keer', why: 'Keer doe je het **eerst**. Dus die staat onderaan.' },
        { text: 'De eerste plus', why: 'Bij gelijke sterkte ga je van links naar rechts. De eerste plus komt dus eerder.' },
      ],
      explain: 'Handig om te onthouden: hoe **later**, hoe **hoger**.',
    },
    {
      kind: 'learn',
      title: 'Haakjes verdwijnen',
      body: `Dit is de boom van \`(2 + 3) * 4\`. Zie je ergens haakjes? Ze zijn niet meer nodig: de **vorm** zegt al wat eerst gaat.

In Python schrijven we zo'n boom als een drietal: het teken, wat links hangt, en wat rechts hangt.

\`\`\`python
("*", ("+", 2, 3), 4)
\`\`\`

Een blad is gewoon een getal.`,
      widget: { type: 'ontleder', props: { e0: '(2 + 3) * 4' } },
    },
    {
      kind: 'input',
      question: 'Welk getal komt uit de boom `("*", ("+", 1, 2), ("-", 9, 4))`?',
      mode: 'number',
      answer: 15,
      explain: 'Links $1 + 2 = 3$, rechts $9 - 4 = 5$, en dan keer. Dus $(1 + 2) \\cdot (9 - 4)$.',
    },
    {
      kind: 'learn',
      title: 'De grammatica',
      body: `Hoe vertel je een computer dat keer sterker is dan plus? Met **regels**, net als bij zinnen:

- een **som** is een term, met daarachter steeds \`+\` of \`-\` en nog een term;
- een **term** is een factor, met daarachter steeds \`*\` of \`/\` en nog een factor;
- een **factor** is een getal, of een som tussen haakjes.

Zo'n lijst heet een **grammatica**. John Backus en Peter Naur schreven rond $1960$ voor het eerst een hele programmeertaal zo op.`,
    },
    {
      kind: 'choice',
      body: `- Een **som** is een term, met daarachter steeds \`+\` of \`-\` en nog een term.
- Een **term** is een factor, met daarachter steeds \`*\` of \`/\` en nog een factor.
- Een **factor** is een getal, of een som tussen haakjes.`,
      question: 'Waar zit in deze drie regels verstopt dat keer voor plus gaat?',
      options: [
        { text: 'Een som bestaat uit **termen**, dus de termen moeten al af zijn', correct: true, why: 'In $2 + 3 \\cdot 4$ is $3 \\cdot 4$ één term. De som ziet alleen: iets plus iets.' },
        { text: 'De som staat bovenaan de lijst', why: 'De volgorde van de regels maakt niets uit.' },
        { text: 'Het staat er niet in', why: 'Jawel. Kijk naar wat er tussen de plussen staat.' },
      ],
      explain: 'Wil je een teken dat nog sterker is? Voeg er een laag tussen. Dat doen we zo met machten.',
    },
    {
      kind: 'learn',
      title: 'Elke regel een functie',
      body: `Nu het mooiste. Maak van **elke regel een functie**. De functie \`som\` roept \`term\` aan, en \`term\` roept \`factor\` aan. Kom je een haakje tegen? Dan roept \`factor\` weer \`som\` aan, en begint alles opnieuw.

Loop het rustig door. Let op wie een teken herkent als "van mij".`,
      widget: { type: 'afdaling', props: {} },
    },
    {
      kind: 'input',
      question: 'Neem in de figuur $(2 + 3) \\cdot 4$. Hoe vaak wordt de functie `som` aangeroepen?',
      widget: { type: 'afdaling', props: { e0: '(2 + 3) * 4' } },
      mode: 'number',
      answer: 2,
      explain: 'Eén keer voor het geheel, en één keer voor wat er tussen de haakjes staat. De functie zit dan **in zichzelf**. Daarom heet het ook wel recursief afdalen.',
    },
    {
      kind: 'code',
      title: 'Som en term',
      body: 'Voor het gemak zijn tokens hier gewoon getallen en tekens: `[2, "+", 3]`. De `Lezer` heeft `kijk()` (wat komt er? of `None`) en `pak()` (geef het, en schuif op). Schrijf `term` en `som`. `factor` staat er al.',
      lang: 'python',
      starter: `class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def factor(l):
    return l.pak()

def term(l):
    a = factor(l)
    return a

def som(l):
    a = term(l)
    return a

print(som(Lezer([2, "+", 3, "*", 4])))
`,
      solution: `class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def factor(l):
    return l.pak()

def term(l):
    a = factor(l)
    while l.kijk() in ("*", "/"):
        teken = l.pak()
        a = (teken, a, factor(l))
    return a

def som(l):
    a = term(l)
    while l.kijk() in ("+", "-"):
        teken = l.pak()
        a = (teken, a, term(l))
    return a

print(som(Lezer([2, "+", 3, "*", 4])))
`,
      tests: [
        { name: 'één getal', code: 'assert_equal(som(Lezer([7])), 7)' },
        { name: 'keer gaat voor', code: 'assert_equal(som(Lezer([2, "+", 3, "*", 4])), ("+", 2, ("*", 3, 4)))\nassert_equal(som(Lezer([2, "*", 3, "+", 4])), ("+", ("*", 2, 3), 4))' },
        { name: 'van links naar rechts', code: 'assert_equal(som(Lezer([8, "-", 3, "-", 2])), ("-", ("-", 8, 3), 2))\nassert_equal(som(Lezer([8, "/", 4, "/", 2])), ("/", ("/", 8, 4), 2))' },
      ],
      hint: 'Zolang `l.kijk()` een teken van jou is: pak het, lees het volgende stuk, en maak `a = (teken, a, volgende)`.',
      explain: 'De regel "met daarachter steeds" is een `while` geworden. De twee functies zijn bijna tweelingen.',
    },
    {
      kind: 'learn',
      title: 'Waarom een lus?',
      body: `Kijk nog eens naar \`a = (teken, a, ...)\`. Alles wat je al had, zakt een laag **omlaag**, aan de linkerkant.

Dat is precies goed voor $8 - 3 - 2$. Je wilt eerst $8 - 3$, en dan $-2$. Zou je de rest aan de **rechterkant** laten hangen, dan staat er stiekem $8 - (3 - 2)$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel zou $8 - 3 - 2$ worden als je het per ongeluk van rechts af doet?',
      mode: 'number',
      answer: 7,
      explain: '$8 - (3 - 2) = 8 - 1 = 7$, in plaats van $3$. Zo\'n fout zie je bij plussen nooit, en bij minnen altijd. Test dus met minnen!',
    },
    {
      kind: 'code',
      title: 'Haakjes en minnen',
      body: 'Nu een echte `factor`. Er zijn drie gevallen. Een `"("`: lees een hele `som`, en pak daarna de `")"`. Een `"-"`: maak er `("-", 0, factor)` van. Anders moet het een getal zijn. Klopt er iets niet, geef dan een `SyntaxError`.',
      lang: 'python',
      starter: `class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def factor(l):
    return l.pak()

def term(l):
    a = factor(l)
    while l.kijk() in ("*", "/"):
        a = (l.pak(), a, factor(l))
    return a

def som(l):
    a = term(l)
    while l.kijk() in ("+", "-"):
        a = (l.pak(), a, term(l))
    return a

print(som(Lezer(["(", 2, "+", 3, ")", "*", "-", 4])))
`,
      solution: `class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def factor(l):
    if l.kijk() == "(":
        l.pak()
        a = som(l)
        if l.kijk() != ")":
            raise SyntaxError("er mist een sluithaakje")
        l.pak()
        return a
    if l.kijk() == "-":
        l.pak()
        return ("-", 0, factor(l))
    if not isinstance(l.kijk(), int):
        raise SyntaxError(f"hier hoort een getal, geen {l.kijk()}")
    return l.pak()

def term(l):
    a = factor(l)
    while l.kijk() in ("*", "/"):
        a = (l.pak(), a, factor(l))
    return a

def som(l):
    a = term(l)
    while l.kijk() in ("+", "-"):
        a = (l.pak(), a, term(l))
    return a

print(som(Lezer(["(", 2, "+", 3, ")", "*", "-", 4])))
`,
      tests: [
        { name: 'haakjes', code: 'assert_equal(som(Lezer(["(", 2, "+", 3, ")", "*", 4])), ("*", ("+", 2, 3), 4))' },
        { name: 'haakjes in haakjes', code: 'assert_equal(som(Lezer(["(", "(", 5, ")", ")"])), 5)' },
        { name: 'min vooraan', code: 'assert_equal(som(Lezer(["-", 3, "+", 4])), ("+", ("-", 0, 3), 4))\nassert_equal(som(Lezer([2, "*", "-", 3])), ("*", 2, ("-", 0, 3)))' },
        { name: 'fouten', code: 'def fout(t):\n    try:\n        som(Lezer(t))\n        return False\n    except SyntaxError:\n        return True\nassert_equal([fout(["(", 2, "+", 3]), fout([2, "+", "*", 4]), fout([2, "+"])], [True, True, True])' },
      ],
      hint: 'Kijk eerst met `l.kijk()`, en pak pas als je weet wat je doet. Bij haakjes: pak `"("`, lees `som(l)`, controleer `")"`, en pak die ook.',
      explain: '`som` roept `term` aan, `term` roept `factor` aan, en `factor` roept `som` aan. Een kringetje, en het klopt precies.',
    },
    {
      kind: 'code',
      title: 'Machten, van rechts',
      body: 'Bij machten is het andersom: $2^{3^2}$ betekent $2^{(3^2)}$. Schrijf `macht(l)`: lees een getal. Staat er een `"^"` achter, dan is de rest **opnieuw** een `macht`.',
      lang: 'python',
      starter: `class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def macht(l):
    a = l.pak()
    while l.kijk() == "^":
        a = (l.pak(), a, l.pak())
    return a

print(macht(Lezer([2, "^", 3, "^", 2])))
`,
      solution: `class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def macht(l):
    a = l.pak()
    if l.kijk() == "^":
        l.pak()
        return ("^", a, macht(l))
    return a

print(macht(Lezer([2, "^", 3, "^", 2])))
`,
      tests: [
        { name: 'gewoon', code: 'assert_equal(macht(Lezer([5])), 5)\nassert_equal(macht(Lezer([2, "^", 10])), ("^", 2, 10))' },
        { name: 'van rechts', code: 'assert_equal(macht(Lezer([2, "^", 3, "^", 2])), ("^", 2, ("^", 3, 2)))' },
        { name: 'stopt op tijd', code: 'l = Lezer([2, "^", 3, "+", 1])\nmacht(l)\nassert_equal(l.kijk(), "+")' },
      ],
      hint: 'Geen `while` maar een `if`. En aan de rechterkant roep je `macht(l)` zelf aan.',
      explain: 'Een **lus** hangt alles links, **recursie** hangt alles rechts. Zo kies je zelf. Het verschil is groot: $2^{(3^2)} = 512$, en $(2^3)^2 = 64$.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **boom** laat zien wat bij wat hoort. Wat het laatst komt, staat bovenaan.
- Een **grammatica** beschrijft de taal in regels. De laag van een regel bepaalt de voorrang.
- Maak van elke regel een **functie**. Haakjes zorgen dat ze elkaar in een kringetje aanroepen.
- Een lus geeft links-naar-rechts, recursie geeft rechts-naar-links.`,
    },
  ],
};

const rekenen: Lesson = {
  id: 'pt-rekenen',
  title: 'Een rekenmachine',
  summary: 'Uitdrukkingen uitrekenen, en fouten netjes melden.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Van onder naar boven',
      body: `Nu gaat de boom iets **doen**. Een teken kun je pas uitrekenen als de twee dingen eronder getallen zijn. Dus begin je onderaan, en je werkt omhoog.

Druk steeds op "Reken een stap". Elke keer verdwijnt er een takje, tot er één getal over is.`,
      widget: { type: 'ontleder', props: { e0: '(1 + 2) * (9 - 4)' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel stappen kost het om $1 + 2 + 3 + 4 + 5$ uit te rekenen?',
      mode: 'number',
      answer: 4,
      explain: 'Elk teken is één stap, en er staan vier plussen. De vorm van de boom maakt daarvoor niet uit.',
    },
    {
      kind: 'learn',
      title: 'Drie regels',
      body: `Hoe zeg je dat tegen een computer? Zo:

- Is de boom een **getal**? Dan is dat het antwoord.
- Anders: reken de **linkerkant** uit, reken de **rechterkant** uit, en doe dan het teken.

"Reken de linkerkant uit" is weer precies hetzelfde probleem, maar dan kleiner. De functie roept dus **zichzelf** aan.`,
    },
    {
      kind: 'code',
      title: 'Uitrekenen',
      body: 'Schrijf `waarde(boom)` voor `+`, `-`, `*` en `/`. Een boom is een getal, of een drietal zoals `("+", 2, 3)`.',
      lang: 'python',
      starter: `def waarde(boom):
    if not isinstance(boom, tuple):
        return boom
    teken, a, b = boom
    return 0

print(waarde(("+", 2, ("*", 3, 4))))
`,
      solution: `def waarde(boom):
    if not isinstance(boom, tuple):
        return boom
    teken, a, b = boom
    a, b = waarde(a), waarde(b)
    if teken == "+":
        return a + b
    if teken == "-":
        return a - b
    if teken == "*":
        return a * b
    return a / b

print(waarde(("+", 2, ("*", 3, 4))))
`,
      tests: [
        { name: 'getal', code: 'assert_equal(waarde(7), 7)' },
        { name: 'een laag', code: 'assert_equal([waarde((t, 12, 4)) for t in "+-*/"], [16, 8, 48, 3.0])' },
        { name: 'diep', code: 'assert_equal(waarde(("*", ("+", 1, 2), ("-", 9, ("/", 8, 2)))), 15.0)' },
      ],
      hint: 'Eerst `a, b = waarde(a), waarde(b)`. Daarna is het gewoon rekenen.',
      explain: 'Dat is de hele rekenmachine. De moeilijkste stap was het maken van de boom.',
    },
    {
      kind: 'learn',
      title: 'Eén boom, veel vragen',
      body: `Uitrekenen is maar één ding dat je met een boom kunt doen. Met dezelfde aanpak kun je hem ook:

- weer als **tekst** opschrijven, netjes opgemaakt;
- **controleren**, bijvoorbeeld of alle namen bestaan;
- **vereenvoudigen**: $x \\cdot 1$ wordt $x$;
- **vertalen** naar een andere taal.

Het gereedschap van programmeurs draait hierop. Je editor maakt bij elke toetsaanslag zo'n boom.`,
    },
    {
      kind: 'code',
      title: 'Terug naar tekst',
      body: 'Schrijf `tekst(boom)`, met **zo weinig mogelijk haakjes**. Een onderdeel krijgt haakjes als het teken erin zwakker is dan het teken erboven. Aan de **rechterkant** ook als het even sterk is, want $8 - (3 - 2)$ is niet $8 - 3 - 2$.',
      lang: 'python',
      starter: `sterkte = {"+": 1, "-": 1, "*": 2, "/": 2}

def tekst(boom, nodig=0):
    # nodig: zwakker dan dit? Dan haakjes eromheen.
    if not isinstance(boom, tuple):
        return str(boom)
    teken, a, b = boom
    return f"({tekst(a)} {teken} {tekst(b)})"

print(tekst(("*", ("+", 2, 3), 4)))
print(tekst(("+", 2, ("*", 3, 4))))
`,
      solution: `sterkte = {"+": 1, "-": 1, "*": 2, "/": 2}

def tekst(boom, nodig=0):
    # nodig: zwakker dan dit? Dan haakjes eromheen.
    if not isinstance(boom, tuple):
        return str(boom)
    teken, a, b = boom
    s = sterkte[teken]
    t = f"{tekst(a, s)} {teken} {tekst(b, s + 1)}"
    return f"({t})" if s < nodig else t

print(tekst(("*", ("+", 2, 3), 4)))
print(tekst(("+", 2, ("*", 3, 4))))
`,
      tests: [
        { name: 'geen haakjes nodig', code: 'assert_equal(tekst(("+", 2, ("*", 3, 4))), "2 + 3 * 4")\nassert_equal(tekst(("-", ("-", 8, 3), 2)), "8 - 3 - 2")' },
        { name: 'wel haakjes nodig', code: 'assert_equal(tekst(("*", ("+", 2, 3), 4)), "(2 + 3) * 4")\nassert_equal(tekst(("-", 8, ("-", 3, 2))), "8 - (3 - 2)")' },
        { name: 'kan nog steeds uitgerekend worden', code: 'b = ("/", ("*", ("-", 9, ("+", 1, 2)), 4), ("/", 6, ("-", 5, 2)))\nassert_equal(tekst(b), "(9 - (1 + 2)) * 4 / (6 / (5 - 2))")\nassert_equal(eval(tekst(b)), 12.0)' },
      ],
      hint: 'Links geef je `s` mee als `nodig`, rechts `s + 1`. Zet haakjes om het geheel als `s < nodig`.',
      explain: 'Zo werkt ook de knop "maak mijn code netjes" in je editor: boom maken, en opnieuw uitschrijven.',
    },
    {
      kind: 'learn',
      title: 'Drie soorten fouten',
      body: `Een programma kan op drie momenten stuklopen:

1. **bij het knippen**: \`3 $ 4\`. Dat teken bestaat niet.
2. **bij het ontleden**: \`3 + * 4\`. De stukjes bestaan, maar de volgorde klopt niet.
3. **bij het uitvoeren**: \`3 / (2 - 2)\`. De zin is prima. Alleen heeft hij geen antwoord.

De eerste twee vind je **voordat** er iets gebeurt. De derde pas als je er toevallig langskomt. Daarom zijn die het gevaarlijkst.`,
    },
    {
      kind: 'choice',
      question: 'Wanneer wordt de fout in `toon (4 + 5` ontdekt?',
      options: [
        { text: 'Bij het ontleden', correct: true, why: '`factor` zoekt een sluithaakje, en de tekst is op.' },
        { text: 'Bij het knippen', why: 'Alle stukjes zijn in orde: `toon`, `(`, `4`, `+`, `5`.' },
        { text: 'Bij het uitvoeren', why: 'Zo ver komt het niet. Zonder boom valt er niets uit te voeren.' },
      ],
      explain: 'In Python heet zoiets een `SyntaxError`. Er wordt dan **geen enkele** regel van je programma uitgevoerd.',
    },
    {
      kind: 'learn',
      title: 'Waar of niet waar',
      body: `Een taal heeft ook vergelijkingen nodig: \`x < 10\`. In de grammatica komt er een laag **boven** som, want in \`a + 1 < b * 2\` moeten eerst de sommen af zijn.

De uitkomst is geen getal, maar **waar** of **onwaar**. En dan moet jij als ontwerper kiezen. Wat is \`3 + waar\`? In Kruimel is dat een fout. Andere talen denken daar anders over.`,
    },
    {
      kind: 'input',
      question: 'Python rekent gewoon door, en telt `True` als $1$. Wat geeft `3 + True + True` in Python?',
      mode: 'number',
      answer: 5,
      explain: 'Handig om te tellen hoeveel dingen waar zijn. En lastig als het een vergissing was, want je krijgt geen waarschuwing. Elke taal is een verzameling van zulke keuzes.',
    },
    {
      kind: 'code',
      title: 'Alles aan elkaar',
      body: 'Knippen, ontleden en uitrekenen staan klaar. Schrijf `reken(tekst)`, die ze achter elkaar zet. Blijft er na de som nog iets over, zoals bij `3 4`, dan is dat ook een `SyntaxError`. Vang alle fouten op: geef dan een tekst die begint met `"fout: "`.',
      lang: 'python',
      starter: `import re

class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def knip(tekst):
    return [int(s) if s.isdigit() else s for s in re.findall(r"\\d+|\\S", tekst)]

def factor(l):
    x = l.kijk()
    if x == "(":
        l.pak()
        a = som(l)
        if l.kijk() != ")":
            raise SyntaxError("er mist een sluithaakje")
        l.pak()
        return a
    if not isinstance(x, int):
        raise SyntaxError(f"hier hoort een getal, geen {x}")
    return l.pak()

def term(l):
    a = factor(l)
    while l.kijk() in ("*", "/"):
        a = (l.pak(), a, factor(l))
    return a

def som(l):
    a = term(l)
    while l.kijk() in ("+", "-"):
        a = (l.pak(), a, term(l))
    return a

def waarde(boom):
    if not isinstance(boom, tuple):
        return boom
    t, a, b = boom[0], waarde(boom[1]), waarde(boom[2])
    return a + b if t == "+" else a - b if t == "-" else a * b if t == "*" else a / b

def reken(tekst):
    return waarde(som(Lezer(knip(tekst))))

for t in ["2 + 3 * 4", "(8 - 3) * 2"]:
    print(t, "=", reken(t))
`,
      solution: `import re

class Lezer:
    def __init__(self, tokens):
        self.t, self.p = tokens, 0
    def kijk(self):
        return self.t[self.p] if self.p < len(self.t) else None
    def pak(self):
        self.p += 1
        return self.t[self.p - 1]

def knip(tekst):
    return [int(s) if s.isdigit() else s for s in re.findall(r"\\d+|\\S", tekst)]

def factor(l):
    x = l.kijk()
    if x == "(":
        l.pak()
        a = som(l)
        if l.kijk() != ")":
            raise SyntaxError("er mist een sluithaakje")
        l.pak()
        return a
    if not isinstance(x, int):
        raise SyntaxError(f"hier hoort een getal, geen {x}")
    return l.pak()

def term(l):
    a = factor(l)
    while l.kijk() in ("*", "/"):
        a = (l.pak(), a, factor(l))
    return a

def som(l):
    a = term(l)
    while l.kijk() in ("+", "-"):
        a = (l.pak(), a, term(l))
    return a

def waarde(boom):
    if not isinstance(boom, tuple):
        return boom
    t, a, b = boom[0], waarde(boom[1]), waarde(boom[2])
    return a + b if t == "+" else a - b if t == "-" else a * b if t == "*" else a / b

def reken(tekst):
    try:
        l = Lezer(knip(tekst))
        boom = som(l)
        if l.kijk() is not None:
            raise SyntaxError(f"{l.kijk()} had ik hier niet verwacht")
        return waarde(boom)
    except ZeroDivisionError:
        return "fout: delen door nul"
    except SyntaxError as e:
        return "fout: " + str(e)

for t in ["2 + 3 * 4", "(8 - 3) * 2", "3 4", "1 / 0"]:
    print(t, "=", reken(t))
`,
      tests: [
        { name: 'gewone sommen', code: 'assert_equal([reken("2 + 3 * 4"), reken("(8 - 3) * 2"), reken("8-3-2")], [14, 10, 3])' },
        { name: 'delen door nul', code: 'assert str(reken("3 / (2 - 2)")).startswith("fout: ")' },
        { name: 'kapotte zinnen', code: 'assert all(str(reken(t)).startswith("fout: ") for t in ("3 + * 4", "(4 + 5", "", "3 $ 4"))' },
        { name: 'iets te veel', code: 'assert str(reken("3 4")).startswith("fout: "), "bij 3 4 blijft er een token over"\nassert str(reken("(1 + 2))")).startswith("fout: ")' },
      ],
      hint: 'Bewaar de lezer in een variabele. Na `som(l)` moet `l.kijk()` gelijk zijn aan `None`. Vang `ZeroDivisionError` en `SyntaxError as e` op.',
      explain: 'Je hebt nu een complete interpreter, voor een heel klein taaltje. De rest van de cursus maken we het taaltje groter.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Uitrekenen** gaat van onder naar boven: eerst links, dan rechts, dan het teken.
- Met dezelfde boom kun je ook opmaken, controleren en vertalen.
- Fouten kunnen optreden bij het **knippen**, het **ontleden** en het **uitvoeren**.
- Een taal ontwerpen is **kiezen**, bijvoorbeeld wat \`3 + waar\` betekent.`,
    },
  ],
};

const variabelen: Lesson = {
  id: 'pt-variabelen',
  title: 'Variabelen en omgevingen',
  summary: 'Waar wordt een naam opgezocht?',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een lijstje met namen',
      body: `Een rekenmachine vergeet alles. Een programmeertaal onthoudt dingen, met een **naam** erbij.

Daar is niets geheimzinnigs aan. De interpreter houdt gewoon een lijstje bij: links de naam, rechts de waarde. Zo'n lijstje heet een **omgeving**.

Loop het programma regel voor regel door, en kijk naar het vak eronder.`,
      widget: { type: 'omgeving', props: { p0: 'namen' } },
    },
    {
      kind: 'input',
      question: 'Vier regels: `laat a = 4`, dan `laat b = a`, dan `a = 9`, dan `toon b`. Wat wordt er getoond?',
      mode: 'number',
      answer: 4,
      explain: 'Bij `laat b = a` wordt `a` **meteen** uitgerekend, en de $4$ wordt opgeschreven. Dat `a` later verandert, weet `b` niet. In een rekenblad als Excel is dat wel zo!',
    },
    {
      kind: 'learn',
      title: 'Iets zijn of iets doen',
      body: `Er zijn nu twee soorten zinnen in onze taal:

- een **uitdrukking** heeft een waarde: \`3 * x\`, \`(a + 1)\`, \`7\`;
- een **opdracht** doet iets: \`laat x = 3\`, \`toon x\`.

In een opdracht zitten vaak uitdrukkingen. Andersom niet: \`2 + toon x\` betekent niets.

We krijgen dus ook twee functies: \`waarde\` voor uitdrukkingen, en \`doe\` voor opdrachten.`,
    },
    {
      kind: 'choice',
      question: 'Welke is een **uitdrukking**?',
      options: [
        { text: '`prijs * 2 - 1`', correct: true, why: 'Er komt een waarde uit. Je kunt hem overal neerzetten waar een getal hoort.' },
        { text: '`prijs = 5`', why: 'Dit verandert iets. Dat is een opdracht.' },
        { text: '`toon prijs`', why: 'Dit laat iets zien. Ook een opdracht.' },
      ],
      explain: 'Een snelle test: kun je er "`toon`" voor zetten? Dan is het een uitdrukking.',
    },
    {
      kind: 'code',
      title: 'Namen onthouden',
      body: 'In een uitdrukking is een **tekst** voortaan een naam: `("+", "x", 1)` betekent $x + 1$. Pas `waarde` aan, zodat namen worden opgezocht in `omg`. Schrijf dan `voer_uit(opdrachten)`, met `("zet", naam, uitdrukking)` en `("toon", uitdrukking)`. Geef de lijst met alles wat getoond is.',
      lang: 'python',
      starter: `def waarde(e, omg):
    if isinstance(e, tuple):
        t, a, b = e[0], waarde(e[1], omg), waarde(e[2], omg)
        return a + b if t == "+" else a - b if t == "-" else a * b
    return e

def voer_uit(opdrachten):
    omg, uit = {}, []
    return uit

print(voer_uit([
    ("zet", "prijs", 20),
    ("zet", "prijs", ("-", "prijs", 5)),
    ("toon", ("*", "prijs", 3)),
]))
`,
      solution: `def waarde(e, omg):
    if isinstance(e, tuple):
        t, a, b = e[0], waarde(e[1], omg), waarde(e[2], omg)
        return a + b if t == "+" else a - b if t == "-" else a * b
    if isinstance(e, str):
        return omg[e]
    return e

def voer_uit(opdrachten):
    omg, uit = {}, []
    for o in opdrachten:
        if o[0] == "zet":
            omg[o[1]] = waarde(o[2], omg)
        elif o[0] == "toon":
            uit.append(waarde(o[1], omg))
    return uit

print(voer_uit([
    ("zet", "prijs", 20),
    ("zet", "prijs", ("-", "prijs", 5)),
    ("toon", ("*", "prijs", 3)),
]))
`,
      tests: [
        { name: 'namen in een som', code: 'assert_equal(waarde(("*", ("+", "x", 1), "y"), {"x": 2, "y": 5}), 15)' },
        { name: 'prijs', code: 'assert_equal(voer_uit([("zet", "p", 20), ("zet", "p", ("-", "p", 5)), ("toon", ("*", "p", 3))]), [45])' },
        { name: 'de waarde van dat moment', code: 'assert_equal(voer_uit([("zet", "a", 4), ("zet", "b", "a"), ("zet", "a", 9), ("toon", "b"), ("toon", "a")]), [4, 9])' },
      ],
      hint: 'Voeg aan `waarde` toe: is `e` een `str`, geef dan `omg[e]`. In `voer_uit` loop je langs de opdrachten, en kijk je naar `o[0]`.',
      explain: 'Een omgeving is een gewone dictionary. Meer hoeft het voorlopig niet te zijn.',
    },
    {
      kind: 'learn',
      title: 'Een kamer in een kamer',
      body: `Stel dat je programma duizend regels heeft. Dan wil je op één plek \`x\` kunnen gebruiken, zonder dat je een andere \`x\` kapotmaakt.

Daarom krijgt elk **blok** tussen accolades een **eigen omgeving**. Denk aan een kamer binnen een kamer. Je ziet eerst wat in je eigen kamer ligt. Ligt het daar niet, dan kijk je een kamer verder naar buiten.

Loop door het programma. Let op regel 5: waar komt \`x\` vandaan, en waar \`y\`?`,
      widget: { type: 'omgeving', props: { p0: 'blok' } },
    },
    {
      kind: 'choice',
      question: 'Wat is het verschil tussen `laat x = 2` en `x = 2`, binnen een blok?',
      widget: { type: 'omgeving', props: { p0: 'blok' } },
      options: [
        { text: '`laat` maakt een nieuwe naam in **deze** kamer. Zonder `laat` verander je de bestaande, waar die ook staat', correct: true, why: 'Daarom bleef de buitenste `x` in de figuur gewoon $1$, en veranderde `y` wel.' },
        { text: 'Er is geen verschil', why: 'Kijk nog eens in de figuur: `x` buiten bleef $1$, maar `y` buiten werd $12$.' },
        { text: '`laat` verandert de buitenste, en zonder `laat` maak je een nieuwe', why: 'Precies andersom.' },
      ],
      explain: 'Dat een binnenste naam de buitenste tijdelijk verstopt, heet **overschaduwen**.',
    },
    {
      kind: 'input',
      question: '`laat x = 3`, `laat y = 1`, dan het blok `{ laat x = 10  y = y + x }`, en dan `toon x + y`. Wat zie je?',
      mode: 'number',
      answer: 14,
      explain: 'In het blok is `x` gelijk aan $10$, dus `y` wordt $11$. Na het blok geldt weer de buitenste `x`: $3 + 11 = 14$.',
    },
    {
      kind: 'learn',
      title: 'Een ketting van omgevingen',
      body: `Een omgeving is dus twee dingen: een **dictionary**, en een **pijl** naar de omgeving buiten hem. Bij de buitenste wijst die pijl naar niets.

Opzoeken is de pijlen volgen:

1. Staat de naam hier? Klaar.
2. Zo nee, ga naar buiten, en vraag het daar.
3. Is er geen buiten meer? Dan bestaat de naam niet.

Het is een gekoppelde lijst van dictionaries.`,
    },
    {
      kind: 'code',
      title: 'De omgeving',
      body: 'Maak de klasse af. `maak` zet een naam in **deze** omgeving. `zoek` geeft de waarde, en zoekt zo nodig buiten verder. `wijzig` verandert de naam in de omgeving **waar hij staat**. Bestaat een naam nergens, dan geven `zoek` en `wijzig` een `NameError`.',
      lang: 'python',
      starter: `class Omgeving:
    def __init__(self, buiten=None):
        self.namen = {}
        self.buiten = buiten

    def maak(self, naam, waarde):
        self.namen[naam] = waarde

    def zoek(self, naam):
        return self.namen[naam]

    def wijzig(self, naam, waarde):
        self.namen[naam] = waarde

huis = Omgeving()
huis.maak("x", 1)
huis.maak("y", 5)
kamer = Omgeving(huis)
kamer.maak("x", 2)
print(kamer.zoek("x"), huis.zoek("x"))
`,
      solution: `class Omgeving:
    def __init__(self, buiten=None):
        self.namen = {}
        self.buiten = buiten

    def maak(self, naam, waarde):
        self.namen[naam] = waarde

    def _waar(self, naam):
        o = self
        while o is not None:
            if naam in o.namen:
                return o
            o = o.buiten
        raise NameError(f"{naam} ken ik niet")

    def zoek(self, naam):
        return self._waar(naam).namen[naam]

    def wijzig(self, naam, waarde):
        self._waar(naam).namen[naam] = waarde

huis = Omgeving()
huis.maak("x", 1)
huis.maak("y", 5)
kamer = Omgeving(huis)
kamer.maak("x", 2)
print(kamer.zoek("x"), huis.zoek("x"), kamer.zoek("y"))
`,
      tests: [
        { name: 'overschaduwen', code: 'a = Omgeving()\na.maak("x", 1)\nb = Omgeving(a)\nb.maak("x", 2)\nassert_equal([a.zoek("x"), b.zoek("x")], [1, 2])' },
        { name: 'buiten zoeken', code: 'a = Omgeving()\na.maak("y", 5)\nc = Omgeving(Omgeving(a))\nassert_equal(c.zoek("y"), 5)' },
        { name: 'wijzigen waar hij staat', code: 'a = Omgeving()\na.maak("y", 5)\nc = Omgeving(Omgeving(a))\nc.wijzig("y", 12)\nassert_equal(a.zoek("y"), 12)\nassert_equal(c.namen, {})' },
        { name: 'onbekende naam', code: 'def fout(f):\n    try:\n        f()\n        return False\n    except NameError:\n        return True\no = Omgeving(Omgeving())\nassert_equal([fout(lambda: o.zoek("z")), fout(lambda: o.wijzig("z", 1))], [True, True])' },
      ],
      hint: 'Schrijf één hulpfunctie die de omgeving teruggeeft waarin een naam staat. `zoek` en `wijzig` gebruiken die allebei.',
      explain: 'Dit klasje van twintig regels is het hart van elke taal met functies en blokken.',
    },
    {
      kind: 'learn',
      title: 'Waarom "laat"?',
      body: `Python heeft geen woord als \`laat\`. Daar schrijf je gewoon \`x = 3\`. Korter, maar er zit een addertje onder het gras:

\`\`\`python
aantal = 1
aantl = aantal + 1
\`\`\`

Zie je de tikfout? Python maakt vrolijk een **nieuwe** naam \`aantl\`, en zegt niets. In Kruimel geeft \`aantl = ...\` meteen een fout, want die naam is nooit gemaakt.

Zo'n klein woordje vangt dus een hele soort fouten.`,
    },
    {
      kind: 'learn',
      title: 'De vuilnisman',
      body: `Wat gebeurt er met de omgeving van een blok als het blok klaar is? Er wijst geen pijl meer naar. Niemand kan er ooit nog bij.

Dan mag het geheugen worden opgeruimd. Python en JavaScript hebben daar een **vuilnisman** voor (*garbage collector*): die zoekt steeds naar dingen waar niemand meer naar wijst, en geeft de ruimte vrij.

Onthoud dit goed. In de les over functies blijkt dat er soms **toch** nog een pijl naar zo'n omgeving is.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **uitdrukking** heeft een waarde, een **opdracht** doet iets.
- Een **omgeving** is een lijstje namen met waarden, plus een pijl naar buiten.
- Elk blok krijgt zijn eigen omgeving. Binnen kun je namen van buiten **overschaduwen**.
- \`laat\` maakt een naam hier. Zonder \`laat\` wijzig je hem waar hij staat.`,
    },
  ],
};

const keuzes: Lesson = {
  id: 'pt-keuzes',
  title: 'Keuzes en herhaling',
  summary: 'Met als en zolang kan je taal opeens alles.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een tak overslaan',
      body: `Tot nu toe werd elke regel precies één keer uitgevoerd. Een \`als\` is de eerste zin waarbij je iets **niet** doet.

In de boom heeft een \`als\` drie takken: de **vraag**, het blok voor **ja**, en het blok voor **nee**. Reken de vraag uit. Voer dan **één** van de twee blokken uit. Het andere raak je niet aan.`,
    },
    {
      kind: 'choice',
      question: 'Kun je `als` ook maken als gewone functie, `als(vraag, ja, nee)`, waarbij alles eerst wordt uitgerekend?',
      options: [
        { text: 'Nee, want dan worden **beide** takken uitgevoerd', correct: true, why: 'Denk aan "als er brand is, bel 112, anders niets". Je wilt niet eerst alle mogelijkheden uitproberen.' },
        { text: 'Ja, dat komt op hetzelfde neer', why: 'Bij pure sommen lijkt dat zo. Maar bij `toon`, of bij delen door nul, gaat het mis.' },
      ],
      explain: 'Daarom is `als` in bijna elke taal een ingebouwd woord, en geen functie.',
    },
    {
      kind: 'learn',
      title: 'Herhalen',
      body: `\`zolang\` is net zo simpel. Reken de vraag uit. Is die waar, doe dan het blok, en **begin opnieuw** bij de vraag.

Loop het programma door. Kijk hoe er bij elke ronde een nieuw blok komt, dat daarna weer verdwijnt.`,
      widget: { type: 'omgeving', props: { p0: 'lus' } },
    },
    {
      kind: 'input',
      question: 'Dit programma verdubbelt `uit`, zolang `n` groter is dan $0$. Wat zou er getoond worden als `n` begint op $5$?',
      widget: { type: 'omgeving', props: { p0: 'lus' } },
      mode: 'number',
      answer: 32,
      explain: 'Vijf keer verdubbelen, te beginnen bij $1$: $2^5 = 32$. Zonder dat er een knop voor machten in de taal zit.',
    },
    {
      kind: 'code',
      title: 'Als en zolang',
      body: 'Breid `doe` uit met `("als", vraag, dan, anders)` en `("zolang", vraag, blok)`. `dan`, `anders` en `blok` zijn lijsten met opdrachten. We gebruiken hier één omgeving voor alles.',
      lang: 'python',
      starter: `def waarde(e, omg):
    if isinstance(e, str):
        return omg[e]
    if not isinstance(e, tuple):
        return e
    t, a, b = e[0], waarde(e[1], omg), waarde(e[2], omg)
    return {"+": a + b, "-": a - b, "*": a * b, "<": a < b, "==": a == b}[t]

def doe(opdrachten, omg, uit):
    for o in opdrachten:
        if o[0] == "zet":
            omg[o[1]] = waarde(o[2], omg)
        elif o[0] == "toon":
            uit.append(waarde(o[1], omg))
    return uit

tellen = [
    ("zet", "i", 0),
    ("zolang", ("<", "i", 5), [
        ("als", ("==", "i", 3), [("toon", 100)], [("toon", "i")]),
        ("zet", "i", ("+", "i", 1)),
    ]),
]
print(doe(tellen, {}, []))
`,
      solution: `def waarde(e, omg):
    if isinstance(e, str):
        return omg[e]
    if not isinstance(e, tuple):
        return e
    t, a, b = e[0], waarde(e[1], omg), waarde(e[2], omg)
    return {"+": a + b, "-": a - b, "*": a * b, "<": a < b, "==": a == b}[t]

def doe(opdrachten, omg, uit):
    for o in opdrachten:
        if o[0] == "zet":
            omg[o[1]] = waarde(o[2], omg)
        elif o[0] == "toon":
            uit.append(waarde(o[1], omg))
        elif o[0] == "als":
            doe(o[2] if waarde(o[1], omg) else o[3], omg, uit)
        elif o[0] == "zolang":
            while waarde(o[1], omg):
                doe(o[2], omg, uit)
    return uit

tellen = [
    ("zet", "i", 0),
    ("zolang", ("<", "i", 5), [
        ("als", ("==", "i", 3), [("toon", 100)], [("toon", "i")]),
        ("zet", "i", ("+", "i", 1)),
    ]),
]
print(doe(tellen, {}, []))
`,
      tests: [
        { name: 'als', code: 'p = [("als", ("<", "x", 5), [("toon", 1)], [("toon", 2)])]\nassert_equal([doe(p, {"x": 3}, []), doe(p, {"x": 8}, [])], [[1], [2]])' },
        { name: 'zolang', code: 'p = [("zolang", ("<", 0, "n"), [("toon", "n"), ("zet", "n", ("-", "n", 1))])]\nassert_equal(doe(p, {"n": 3}, []), [3, 2, 1])\nassert_equal(doe(p, {"n": 0}, []), [])' },
        { name: 'door elkaar', code: 'p = [("zet", "i", 0), ("zolang", ("<", "i", 5), [("als", ("==", "i", 3), [("toon", 100)], [("toon", "i")]), ("zet", "i", ("+", "i", 1))])]\nassert_equal(doe(p, {}, []), [0, 1, 2, 100, 4])' },
      ],
      hint: 'Voor `als`: `doe(o[2] if waarde(o[1], omg) else o[3], omg, uit)`. Voor `zolang`: gebruik een gewone `while`, en reken de vraag elke ronde opnieuw uit.',
      explain: 'De lus van onze taal is gemaakt van de lus van Python. En die van Python is weer gemaakt van de lus van C.',
    },
    {
      kind: 'learn',
      title: 'Nu jij, in Kruimel',
      body: `Je hebt genoeg voor echte programma's. Probeer dit eens:

- Verander de tafel van $7$ in de tafel van $8$.
- Laat hem alleen de uitkomsten **boven de $30$** tonen.
- Bekijk bij "boom" hoe jouw programma er vanbinnen uitziet.`,
      widget: { type: 'kruimel', props: {} },
    },
    {
      kind: 'input',
      question: 'Kies "priemgetallen" en voer het uit. Hoeveel priemgetallen zijn er onder de $40$?',
      widget: { type: 'kruimel', props: { p0: 'priem' } },
      mode: 'number',
      answer: 12,
      explain: '$2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37$. Het programma zoekt van elk getal de kleinste deler boven de $1$. Is dat het getal zelf? Dan is het priem.',
    },
    {
      kind: 'learn',
      title: 'De lus die nooit stopt',
      body: `Typ in Kruimel eens \`zolang waar { }\`. Je krijgt na een tel een melding dat het te lang duurt.

Hoe weet Kruimel dat? Eerlijk gezegd: dat weet hij niet. Hij **telt** zijn stappen, en geeft het na $200\\,000$ op.

Zou je niet liever een interpreter hebben die van tevoren ziet dat een programma nooit stopt? Dat kan niet. En niet omdat we niet slim genoeg zijn: het is bewezen onmogelijk. Dat bewijs staat in de cursus over berekenbaarheid.`,
      widget: { type: 'kruimel', props: {} },
    },
    {
      kind: 'learn',
      title: 'Kortsluiting',
      body: `Wat doe je met \`x != 0 en 10 / x > 2\`? Is \`x\` gelijk aan $0$, dan wil je de rechterkant liever **niet** uitrekenen.

Dus is \`en\` geen gewoon teken zoals plus. De regel is:

- **en**: is links onwaar? Dan is het antwoord onwaar, en kijk je niet rechts.
- **of**: is links waar? Dan is het antwoord waar, en kijk je niet rechts.

Dat heet **kortsluiting**. In Python werken \`and\` en \`or\` precies zo.`,
    },
    {
      kind: 'code',
      title: 'Niet verder kijken dan nodig',
      body: 'Voeg `"en"` en `"of"` toe aan `waarde`, met kortsluiting. Let op de plek: het moet gebeuren **voordat** de rechterkant wordt uitgerekend.',
      lang: 'python',
      starter: `def waarde(e, omg):
    if isinstance(e, str):
        return omg[e]
    if not isinstance(e, tuple):
        return e
    a = waarde(e[1], omg)
    b = waarde(e[2], omg)
    if e[0] == "/":
        return a / b
    if e[0] == "<":
        return a < b
    if e[0] == "en":
        return a and b
    return a or b

print(waarde(("en", ("<", 0, "x"), ("<", 2, ("/", 10, "x"))), {"x": 4}))
`,
      solution: `def waarde(e, omg):
    if isinstance(e, str):
        return omg[e]
    if not isinstance(e, tuple):
        return e
    a = waarde(e[1], omg)
    if e[0] == "en" and not a:
        return False
    if e[0] == "of" and a:
        return True
    b = waarde(e[2], omg)
    if e[0] == "/":
        return a / b
    if e[0] == "<":
        return a < b
    return b

print(waarde(("en", ("<", 0, "x"), ("<", 2, ("/", 10, "x"))), {"x": 4}))
`,
      tests: [
        { name: 'waarheidstabel', code: 'tf = (True, False)\nassert_equal([waarde(("en", a, b), {}) for a in tf for b in tf], [True, False, False, False])\nassert_equal([waarde(("of", a, b), {}) for a in tf for b in tf], [True, True, True, False])' },
        { name: 'en kijkt niet verder', code: 'v = ("en", ("<", 0, "x"), ("<", 2, ("/", 10, "x")))\nassert_equal([waarde(v, {"x": 4}), waarde(v, {"x": 0})], [True, False])' },
        { name: 'of kijkt niet verder', code: 'v = ("of", ("<", "x", 1), ("<", ("/", 10, "x"), 5))\nassert_equal([waarde(v, {"x": 0}), waarde(v, {"x": 5}), waarde(v, {"x": 2})], [True, True, False])' },
      ],
      hint: 'Reken `a` uit. Is het antwoord dan al bekend, `return` meteen. Pas daarna komt `b`.',
      explain: 'Dezelfde code, twee regels omgewisseld, en een hele klasse fouten verdwijnt.',
    },
    {
      kind: 'learn',
      title: 'Suiker',
      body: `Veel talen hebben ook een lus die telt: \`voor i van 1 tot 5 { toon i }\`. Moeten we daar iets nieuws voor bouwen?

Nee! Het is gewoon een kortere manier om dit te schrijven:

\`\`\`text
laat i = 1
zolang i < 5 {
  toon i
  i = i + 1
}
\`\`\`

We bouwen de boom dus om **voordat** we hem uitvoeren. De rest van de interpreter merkt er niets van. Dat heet **syntactische suiker**: het maakt de taal zoeter, niet sterker.`,
    },
    {
      kind: 'code',
      title: 'Suiker oplossen',
      body: 'Schrijf `ontsuiker(o)`. Is `o` een `("voor", naam, van, tot, blok)`, geef dan een **lijst** van twee opdrachten: een `"zet"` en een `"zolang"`. Zet aan het eind van het blok de ophoging erbij. Verander het oude blok niet. Elke andere opdracht komt terug als lijst van één.',
      lang: 'python',
      starter: `def ontsuiker(o):
    return [o]

print(ontsuiker(("voor", "i", 1, 5, [("toon", "i")])))
`,
      solution: `def ontsuiker(o):
    if o[0] != "voor":
        return [o]
    _, naam, van, tot, blok = o
    ophogen = ("zet", naam, ("+", naam, 1))
    return [("zet", naam, van), ("zolang", ("<", naam, tot), blok + [ophogen])]

print(ontsuiker(("voor", "i", 1, 5, [("toon", "i")])))
`,
      tests: [
        { name: 'omgebouwd', code: 'assert_equal(ontsuiker(("voor", "i", 1, 5, [("toon", "i")])), [("zet", "i", 1), ("zolang", ("<", "i", 5), [("toon", "i"), ("zet", "i", ("+", "i", 1))])])' },
        { name: 'de rest blijft', code: 'assert_equal(ontsuiker(("toon", 3)), [("toon", 3)])' },
        { name: 'het oude blok blijft heel', code: 'b = [("toon", "k")]\nontsuiker(("voor", "k", 0, 2, b))\nassert_equal(b, [("toon", "k")])' },
      ],
      hint: '`blok + [ophogen]` maakt een nieuwe lijst. `blok.append(...)` zou de oude veranderen.',
      explain: 'Echte talen zitten vol suiker. In Python is `x += 1` er een voorbeeld van.',
    },
    {
      kind: 'choice',
      question: 'Je taal heeft nu getallen, variabelen, `als` en `zolang`. Hoeveel meer kan een grote taal zoals Python **uitrekenen**, als geheugen en tijd geen rol spelen?',
      options: [
        { text: 'Niets meer', correct: true, why: 'Alles wat berekend kan worden, kan met deze onderdelen. Het is alleen veel meer typwerk.' },
        { text: 'Veel meer, want Python heeft klassen en lijsten', why: 'Die maken het makkelijker. Maar je kunt ze nabouwen, desnoods door alles in één heel groot getal te stoppen.' },
        { text: 'Dat weet niemand', why: 'Dit is juist precies bekend, sinds de jaren dertig.' },
      ],
      explain: 'Zo\'n taal heet **Turing-volledig**. Het verschil tussen talen zit niet in wat ze kunnen, maar in hoe prettig ze denken.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Als** voert precies één van de twee takken uit.
- **Zolang** rekent elke ronde de vraag opnieuw uit.
- **En** en **of** stoppen zodra het antwoord vaststaat.
- **Suiker** bouw je om tot dingen die er al zijn.
- Met variabelen, keuzes en lussen kun je alles uitrekenen wat uit te rekenen is.`,
    },
  ],
};

const functies: Lesson = {
  id: 'pt-functies',
  title: 'Functies en closures',
  summary: 'Recursie, en waar een functie haar namen zoekt.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een recept bewaren',
      body: `Wat doet \`functie dubbel(n) { geef 2 * n }\`? Op dat moment: bijna niets. Er wordt niets uitgerekend. Er wordt alleen een **recept** opgeborgen, onder de naam \`dubbel\`.

In dat recept zitten drie dingen:

1. de namen van de **ingrediënten**: \`n\`;
2. de **stappen**: het blok;
3. een pijl naar de omgeving waar het recept **geschreven** is.

Dat derde lijkt overbodig. Het blijkt straks het belangrijkste te zijn.`,
    },
    {
      kind: 'learn',
      title: 'Een recept uitvoeren',
      body: `Bij een aanroep zoals \`fac(3)\` gebeurt dit:

1. reken de waarden tussen de haakjes uit;
2. maak een **nieuwe, lege omgeving**;
3. zet daarin de ingrediënten: \`n = 3\`;
4. voer de stappen uit, tot je \`geef\` tegenkomt.

Loop het door. Zie je dat elke aanroep zijn **eigen** \`n\` krijgt? Daarom gaat het nooit mis dat \`fac\` zichzelf aanroept.`,
      widget: { type: 'omgeving', props: { p0: 'fac' } },
    },
    {
      kind: 'input',
      question: 'Op het diepste punt van `fac(3)`: hoeveel verschillende omgevingen met een eigen `n` bestaan er tegelijk?',
      widget: { type: 'omgeving', props: { p0: 'fac' } },
      mode: 'number',
      answer: 4,
      explain: 'Met `n` gelijk aan $3$, $2$, $1$ en $0$. De eerste drie staan te **wachten** op het antwoord van de volgende.',
    },
    {
      kind: 'order',
      question: 'Zet de stappen van een aanroep in de goede volgorde.',
      items: ['Zoek de functie op bij haar naam', 'Reken de waarden tussen de haakjes uit', 'Maak een nieuwe omgeving met de ingrediënten erin', 'Voer de stappen uit tot aan `geef`', 'Ga met het antwoord terug naar waar je was'],
      explain: 'En bij stap 4 kan er natuurlijk weer een aanroep zitten. Dan begint het lijstje daar opnieuw.',
    },
    {
      kind: 'learn',
      title: 'Hoe stop je halverwege?',
      body: `\`geef\` heeft een probleem. Hij kan diep in een lus zitten, in een \`als\`, in een blok. En dan moet de functie **meteen** stoppen.

Onze \`doe\` zit op dat moment een paar aanroepen diep in zichzelf. Hoe kom je daar in één keer uit?

Er is een truc die veel interpreters gebruiken: gooi een **uitzondering**. Die vliegt door alle lagen heen, tot iemand hem opvangt. En dat doen we precies bij de aanroep. Er is dus niets misgegaan. We gebruiken het als nooduitgang.`,
    },
    {
      kind: 'code',
      title: 'Aanroepen',
      body: 'Alles staat klaar, behalve `roep(f, args)`. Een functie is een drietal `(ingrediënten, blok, thuis)`. Maak een nieuwe `Omgeving` met als **buiten** de omgeving `thuis`. Voer het blok uit, en vang `Geef` op: het antwoord zit in `g.waarde`. Komt er geen `geef`, dan is het antwoord `None`.',
      lang: 'python',
      starter: `class Geef(Exception):
    def __init__(self, waarde):
        self.waarde = waarde

class Omgeving:
    def __init__(self, namen, buiten=None):
        self.namen, self.buiten = namen, buiten
    def waar(self, naam):
        return self.namen if naam in self.namen else self.buiten.waar(naam)

def waarde(e, omg):
    if isinstance(e, str):
        return omg.waar(e)[e]
    if not isinstance(e, tuple):
        return e
    if e[0] == "roep":
        return roep(waarde(e[1], omg), [waarde(a, omg) for a in e[2]])
    t, a, b = e[0], waarde(e[1], omg), waarde(e[2], omg)
    return {"+": a + b, "-": a - b, "*": a * b, "==": a == b}[t]

def doe(opdrachten, omg):
    for o in opdrachten:
        if o[0] == "laat":
            omg.namen[o[1]] = waarde(o[2], omg)
        elif o[0] == "wijzig":
            omg.waar(o[1])[o[1]] = waarde(o[2], omg)
        elif o[0] == "als":
            if waarde(o[1], omg):
                doe(o[2], omg)
        elif o[0] == "functie":
            omg.namen[o[1]] = (o[2], o[3], omg)
        elif o[0] == "geef":
            raise Geef(waarde(o[1], omg))

def roep(f, args):
    ingredienten, blok, thuis = f
    return None

top = Omgeving({})
doe([("functie", "fac", ["n"], [
    ("als", ("==", "n", 0), [("geef", 1)]),
    ("geef", ("*", "n", ("roep", "fac", [("-", "n", 1)]))),
])], top)
print(waarde(("roep", "fac", [5]), top))
`,
      solution: `class Geef(Exception):
    def __init__(self, waarde):
        self.waarde = waarde

class Omgeving:
    def __init__(self, namen, buiten=None):
        self.namen, self.buiten = namen, buiten
    def waar(self, naam):
        return self.namen if naam in self.namen else self.buiten.waar(naam)

def waarde(e, omg):
    if isinstance(e, str):
        return omg.waar(e)[e]
    if not isinstance(e, tuple):
        return e
    if e[0] == "roep":
        return roep(waarde(e[1], omg), [waarde(a, omg) for a in e[2]])
    t, a, b = e[0], waarde(e[1], omg), waarde(e[2], omg)
    return {"+": a + b, "-": a - b, "*": a * b, "==": a == b}[t]

def doe(opdrachten, omg):
    for o in opdrachten:
        if o[0] == "laat":
            omg.namen[o[1]] = waarde(o[2], omg)
        elif o[0] == "wijzig":
            omg.waar(o[1])[o[1]] = waarde(o[2], omg)
        elif o[0] == "als":
            if waarde(o[1], omg):
                doe(o[2], omg)
        elif o[0] == "functie":
            omg.namen[o[1]] = (o[2], o[3], omg)
        elif o[0] == "geef":
            raise Geef(waarde(o[1], omg))

def roep(f, args):
    ingredienten, blok, thuis = f
    eigen = Omgeving(dict(zip(ingredienten, args)), thuis)
    try:
        doe(blok, eigen)
    except Geef as g:
        return g.waarde
    return None

top = Omgeving({})
doe([("functie", "fac", ["n"], [
    ("als", ("==", "n", 0), [("geef", 1)]),
    ("geef", ("*", "n", ("roep", "fac", [("-", "n", 1)]))),
])], top)
print(waarde(("roep", "fac", [5]), top))
`,
      tests: [
        { name: 'een gewone functie', code: 'o = Omgeving({})\ndoe([("functie", "f", ["a", "b"], [("geef", ("-", "a", "b"))])], o)\nassert_equal(waarde(("roep", "f", [10, 3]), o), 7)' },
        { name: 'recursie', code: 'o = Omgeving({})\ndoe([("functie", "fac", ["n"], [("als", ("==", "n", 0), [("geef", 1)]), ("geef", ("*", "n", ("roep", "fac", [("-", "n", 1)])))])], o)\nassert_equal([waarde(("roep", "fac", [k]), o) for k in range(6)], [1, 1, 2, 6, 24, 120])' },
        { name: 'geen geef', code: 'o = Omgeving({"x": 1})\ndoe([("functie", "f", [], [("wijzig", "x", 5)])], o)\nassert_equal(waarde(("roep", "f", []), o), None)\nassert_equal(o.namen["x"], 5)' },
        { name: 'zoekt thuis, niet bij wie belt', code: 'o = Omgeving({"x": 1})\ndoe([("functie", "f", [], [("geef", "x")]), ("functie", "g", [], [("laat", "x", 2), ("geef", ("roep", "f", []))])], o)\nassert_equal(waarde(("roep", "g", []), o), 1)' },
        { name: 'tellers met een rugzak', code: 'o = Omgeving({})\ndoe([("functie", "maak", [], [("laat", "n", 0), ("functie", "tel", [], [("wijzig", "n", ("+", "n", 1)), ("geef", "n")]), ("geef", "tel")]), ("laat", "a", ("roep", "maak", [])), ("laat", "b", ("roep", "maak", []))], o)\nr = lambda n: waarde(("roep", n, []), o)\nassert_equal([r("a"), r("a"), r("b")], [1, 2, 1])' },
      ],
      hint: '`dict(zip(ingredienten, args))` maakt het lijstje. Dan `try: doe(blok, eigen)` en `except Geef as g: return g.waarde`.',
      explain: 'Zes regels, en je taal heeft functies, recursie én closures. Die laatste kreeg je er zomaar bij. Hoe dat kan, zie je nu.',
    },
    {
      kind: 'learn',
      title: 'Welke x?',
      body: `Hier is een echte ontwerpvraag. \`f\` gebruikt een \`x\` die nergens in \`f\` zelf staat. Er zijn er twee: die waar \`f\` is **geschreven** ($1$), en die waar \`f\` wordt **aangeroepen** ($2$).

Voorspel eerst wat er getoond wordt. Loop het dan door, en let op de pijl bij de omgeving van \`f\`.`,
      widget: { type: 'omgeving', props: { p0: 'bereik' } },
    },
    {
      kind: 'choice',
      question: 'Waarom kiezen bijna alle talen voor de plek waar de functie is **geschreven**?',
      widget: { type: 'omgeving', props: { p0: 'bereik' } },
      options: [
        { text: 'Dan kun je een functie begrijpen door haar te lezen, zonder te weten wie haar aanroept', correct: true, why: 'De betekenis ligt vast in de tekst. Daarom heet het lexicaal: volgens de tekst.' },
        { text: 'Dat is sneller om te bouwen', why: 'De andere manier is juist makkelijker. Je hoeft dan geen pijl te bewaren.' },
        { text: 'Het maakt niet uit, maar iedereen doet het nu eenmaal', why: 'Het maakt wel uit. In de figuur is het antwoord $1$ of $2$.' },
      ],
      explain: 'De eerste versies van LISP deden het andersom. Dat werd later als een vergissing gezien.',
    },
    {
      kind: 'learn',
      title: 'De rugzak',
      body: `Nu het toetje. \`maak\` maakt een \`n\`, en geeft een **functie** terug. Dan is \`maak\` klaar, en zou haar omgeving weg mogen.

Maar er is nog een pijl! De functie \`tel\` wijst naar de plek waar ze geschreven is. De vuilnisman blijft er dus af, en \`n\` leeft gewoon door.

Dat is een **closure**. Geen aparte uitvinding: het volgt vanzelf uit die derde pijl in het recept.`,
      widget: { type: 'omgeving', props: { p0: 'teller' } },
    },
    {
      kind: 'input',
      question: 'Een variant: `laat a = maak()`, dan `laat c = a`. Je roept `a()` aan, dan `c()`, dan weer `a()`. Wat geeft die laatste?',
      mode: 'number',
      answer: 3,
      explain: '`c = a` maakt geen nieuwe teller. Het is dezelfde functie, met dezelfde rugzak, onder een tweede naam. Alleen een aanroep van `maak` maakt een nieuwe `n`.',
    },
    {
      kind: 'input',
      question: 'Schrijf een Kruimelprogramma dat alle getallen van $1$ tot en met $10$ met elkaar vermenigvuldigt. Wat komt eruit?',
      widget: { type: 'kruimel', props: { p0: 'fib' } },
      mode: 'number',
      answer: 3628800,
      hint: 'Met een functie: `functie fac(n) { als n == 0 { geef 1 } geef n * fac(n - 1) }` en dan `toon fac(10)`. Een lus mag ook.',
      explain: '$10! = 3\\,628\\,800$. Je eerste eigen programma in een taal die je zelf begrijpt tot op de bodem.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een functie is een recept: **ingrediënten**, **stappen**, en een pijl naar **thuis**.
- Elke aanroep krijgt een nieuwe omgeving. Daardoor werkt recursie.
- \`geef\` springt in één keer naar buiten, met een uitzondering.
- Namen zoek je waar de functie is **geschreven**. Dat is lexicaal bereik.
- Een **closure** is een functie waarvan het thuis blijft bestaan.`,
    },
  ],
};

const vertalen: Lesson = {
  id: 'pt-vertalen',
  title: 'Vertalen naar een machine',
  summary: 'Van boom naar opdrachten voor een stapelmachine.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Steeds weer dezelfde boom',
      body: `Onze interpreter werkt. Maar snel is hij niet. In een lus die een miljoen keer draait, loopt hij ook een miljoen keer door dezelfde boom. En bij elke knoop vraagt hij opnieuw: "Ben jij een getal? Een naam? Een plus?"

Het antwoord is elke keer hetzelfde!

Beter is het om de boom **één keer** te lezen, en om te zetten in een platte lijst met simpele opdrachten. Dat heet **compileren**.`,
    },
    {
      kind: 'learn',
      title: 'Een heel domme machine',
      body: `De opdrachten zijn voor een machine die alleen een **stapel** heeft. Ze kan:

- \`ZET 3\`: leg een $3$ op de stapel;
- \`DOE *\`: pak er twee af, vermenigvuldig ze, en leg het antwoord terug;
- \`TOON\`: pak er een af, en laat die zien.

Er zijn geen haakjes, en er is geen voorrang. Dat is allemaal al opgelost bij het vertalen. Vergelijk de twee sommen.`,
      widget: { type: 'stapelmachine', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoe hoog wordt de stapel op zijn hoogst bij $2 + 3 \\cdot 4$?',
      widget: { type: 'stapelmachine', props: {} },
      mode: 'number',
      answer: 3,
      explain: 'De $2$ moet blijven liggen tot $3 \\cdot 4$ klaar is. Bij $(2 + 3) \\cdot 4$ komt hij maar tot $2$.',
    },
    {
      kind: 'learn',
      title: 'De vertaalregel',
      body: `Hoe maak je zo'n lijst uit een boom? Weer met drie regels:

- een **getal** wordt \`ZET getal\`;
- een **naam** wordt \`LAAD naam\`;
- een **teken** wordt: vertaal links, vertaal rechts, en dan \`DOE teken\`.

Het lijkt sprekend op \`waarde\`. Alleen reken je nu niets uit. Je schrijft op **wat er gedaan moet worden**.`,
    },
    {
      kind: 'code',
      title: 'De vertaler',
      body: 'Schrijf `vertaal(boom)`: een lijst van paren zoals `("ZET", 3)`, `("LAAD", "x")` en `("DOE", "+")`.',
      lang: 'python',
      starter: `def vertaal(boom):
    return []

for opdracht in vertaal(("+", 2, ("*", "x", 4))):
    print(*opdracht)
`,
      solution: `def vertaal(boom):
    if isinstance(boom, str):
        return [("LAAD", boom)]
    if not isinstance(boom, tuple):
        return [("ZET", boom)]
    teken, a, b = boom
    return vertaal(a) + vertaal(b) + [("DOE", teken)]

for opdracht in vertaal(("+", 2, ("*", "x", 4))):
    print(*opdracht)
`,
      tests: [
        { name: 'bladeren', code: 'assert_equal([vertaal(7), vertaal("x")], [[("ZET", 7)], [("LAAD", "x")]])' },
        { name: '2 + x * 4', code: 'assert_equal(vertaal(("+", 2, ("*", "x", 4))), [("ZET", 2), ("LAAD", "x"), ("ZET", 4), ("DOE", "*"), ("DOE", "+")])' },
        { name: '(2 + 3) * 4', code: 'assert_equal(vertaal(("*", ("+", 2, 3), 4)), [("ZET", 2), ("ZET", 3), ("DOE", "+"), ("ZET", 4), ("DOE", "*")])' },
      ],
      hint: 'De laatste regel is `vertaal(a) + vertaal(b) + [("DOE", teken)]`.',
      explain: 'Gefeliciteerd, dit is een **compiler**.',
    },
    {
      kind: 'code',
      title: 'De machine',
      body: 'Schrijf nu `machine(opdrachten, namen)`. `ZET` legt een getal neer, `LAAD` legt de waarde van een naam neer, `DOE` haalt er twee af en legt het antwoord terug. Geef aan het eind wat er bovenop ligt. Let op de volgorde bij min.',
      lang: 'python',
      starter: `def machine(opdrachten, namen):
    stapel = []
    for op, x in opdrachten:
        stapel.append(x)
    return stapel[-1]

print(machine([("ZET", 2), ("LAAD", "x"), ("ZET", 4), ("DOE", "*"), ("DOE", "+")], {"x": 3}))
`,
      solution: `def machine(opdrachten, namen):
    stapel = []
    for op, x in opdrachten:
        if op == "ZET":
            stapel.append(x)
        elif op == "LAAD":
            stapel.append(namen[x])
        else:
            b, a = stapel.pop(), stapel.pop()
            stapel.append(a + b if x == "+" else a - b if x == "-" else a * b)
    return stapel[-1]

print(machine([("ZET", 2), ("LAAD", "x"), ("ZET", 4), ("DOE", "*"), ("DOE", "+")], {"x": 3}))
`,
      tests: [
        { name: 'zetten en laden', code: 'assert_equal(machine([("ZET", 5)], {}), 5)\nassert_equal(machine([("LAAD", "y")], {"y": 8}), 8)' },
        { name: 'rekenen', code: 'assert_equal(machine([("ZET", 2), ("LAAD", "x"), ("ZET", 4), ("DOE", "*"), ("DOE", "+")], {"x": 3}), 14)' },
        { name: 'min', code: 'assert_equal(machine([("ZET", 9), ("ZET", 4), ("DOE", "-")], {}), 5)' },
      ],
      hint: 'De eerste die je eraf haalt, is het rechterdeel: `b, a = stapel.pop(), stapel.pop()`.',
      explain: 'Geen recursie meer, alleen een lus over een lijst. Dat is wat een processor graag heeft.',
    },
    {
      kind: 'learn',
      title: 'Hoe maak je een lus in een platte lijst?',
      body: `Een lijst heeft geen blokken. Maar er is iets anders: **springen**. De machine kan zeggen "ga verder bij opdracht $2$".

- \`SPRING 2\`: ga naar opdracht $2$;
- \`SPRING_ONWAAR 13\`: pak de bovenste. Is die onwaar, ga dan naar $13$. Anders gewoon door.

Loop de lus helemaal uit. Waar springt hij terug, en waar eruit?`,
      widget: { type: 'stapelmachine', props: { c0: 'lus' } },
    },
    {
      kind: 'choice',
      question: 'Bij het vertalen van `zolang` moet je `SPRING_ONWAAR` opschrijven vóór het blok. Wat is daar lastig aan?',
      options: [
        { text: 'Je weet nog niet waar het blok ophoudt, dus ook niet waarheen je moet springen', correct: true, why: 'Oplossing: laat een gat open, vertaal eerst het blok, en vul het nummer daarna in.' },
        { text: 'Je weet nog niet of de vraag waar is', why: 'Dat hoef je ook niet te weten. Dat zoekt de machine uit tijdens het draaien.' },
        { text: 'Er is dan nog geen stapel', why: 'De stapel bestaat pas als de machine draait. Bij het vertalen heb je hem niet nodig.' },
      ],
      explain: 'Dat gat later invullen heet *backpatching*. Je doet het ook als je een inhoudsopgave maakt: de paginanummers komen het laatst.',
    },
    {
      kind: 'code',
      title: 'Een lus vertalen',
      body: 'Voeg `("zolang", vraag, blok)` toe aan `vertaal`. Onthoud waar de vraag begint. Vertaal de vraag. Laat een gat open. Vertaal het blok. Spring terug naar de vraag. Vul dan het gat met `("SPRING_ONWAAR", ...)`.',
      lang: 'python',
      starter: `def som(e, code):
    if isinstance(e, tuple):
        som(e[1], code)
        som(e[2], code)
        code.append(("DOE", e[0]))
    else:
        code.append(("LAAD" if isinstance(e, str) else "ZET", e))

def vertaal(opdrachten, code):
    for o in opdrachten:
        if o[0] == "zet":
            som(o[2], code)
            code.append(("BEWAAR", o[1]))
        elif o[0] == "toon":
            som(o[1], code)
            code.append(("TOON", None))
        elif o[0] == "zolang":
            pass
    return code

def machine(code):
    st, namen, uit, p = [], {}, [], 0
    while p < len(code):
        op, x = code[p]
        p += 1
        if op == "ZET": st.append(x)
        elif op == "LAAD": st.append(namen[x])
        elif op == "BEWAAR": namen[x] = st.pop()
        elif op == "TOON": uit.append(st.pop())
        elif op == "SPRING": p = x
        elif op == "SPRING_ONWAAR": p = p if st.pop() else x
        else:
            b, a = st.pop(), st.pop()
            st.append({"+": a + b, "-": a - b, "*": a * b, "<": a < b}[x])
    return uit

aftellen = [("zet", "x", 3), ("zolang", ("<", 0, "x"), [("toon", "x"), ("zet", "x", ("-", "x", 1))])]
code = vertaal(aftellen, [])
for i, opdracht in enumerate(code):
    print(i, *opdracht)
print(machine(code))
`,
      solution: `def som(e, code):
    if isinstance(e, tuple):
        som(e[1], code)
        som(e[2], code)
        code.append(("DOE", e[0]))
    else:
        code.append(("LAAD" if isinstance(e, str) else "ZET", e))

def vertaal(opdrachten, code):
    for o in opdrachten:
        if o[0] == "zet":
            som(o[2], code)
            code.append(("BEWAAR", o[1]))
        elif o[0] == "toon":
            som(o[1], code)
            code.append(("TOON", None))
        elif o[0] == "zolang":
            begin = len(code)
            som(o[1], code)
            gat = len(code)
            code.append(None)
            vertaal(o[2], code)
            code.append(("SPRING", begin))
            code[gat] = ("SPRING_ONWAAR", len(code))
    return code

def machine(code):
    st, namen, uit, p = [], {}, [], 0
    while p < len(code):
        op, x = code[p]
        p += 1
        if op == "ZET": st.append(x)
        elif op == "LAAD": st.append(namen[x])
        elif op == "BEWAAR": namen[x] = st.pop()
        elif op == "TOON": uit.append(st.pop())
        elif op == "SPRING": p = x
        elif op == "SPRING_ONWAAR": p = p if st.pop() else x
        else:
            b, a = st.pop(), st.pop()
            st.append({"+": a + b, "-": a - b, "*": a * b, "<": a < b}[x])
    return uit

aftellen = [("zet", "x", 3), ("zolang", ("<", 0, "x"), [("toon", "x"), ("zet", "x", ("-", "x", 1))])]
code = vertaal(aftellen, [])
for i, opdracht in enumerate(code):
    print(i, *opdracht)
print(machine(code))
`,
      tests: [
        { name: 'springt naar de goede plek', code: 'c = vertaal([("zolang", ("<", 0, "x"), [("toon", "x")])], [])\nassert_equal(c, [("ZET", 0), ("LAAD", "x"), ("DOE", "<"), ("SPRING_ONWAAR", 7), ("LAAD", "x"), ("TOON", None), ("SPRING", 0)])' },
        { name: 'aftellen', code: 'assert_equal(machine(vertaal([("zet", "x", 3), ("zolang", ("<", 0, "x"), [("toon", "x"), ("zet", "x", ("-", "x", 1))])], [])), [3, 2, 1])' },
        { name: 'een lus in een lus', code: 'p = [("zet", "i", 0), ("zolang", ("<", "i", 3), [("zet", "j", 0), ("zolang", ("<", "j", "i"), [("toon", ("+", ("*", 10, "i"), "j")), ("zet", "j", ("+", "j", 1))]), ("zet", "i", ("+", "i", 1))])]\nassert_equal(machine(vertaal(p, [])), [10, 20, 21])' },
      ],
      hint: '`begin = len(code)` vóór de vraag. `gat = len(code)` en `code.append(None)` erna. Aan het eind: `code[gat] = ("SPRING_ONWAAR", len(code))`.',
      explain: 'Ook lussen in lussen gaan vanzelf goed. Dat is het voordeel van recursie bij het **vertalen**.',
    },
    {
      kind: 'learn',
      title: 'Vooraf nadenken',
      body: `Een vertaler heeft tijd. Hij draait maar één keer. Dus mag hij best even nadenken over een **betere** boom:

- $60 \\cdot 60 \\cdot 24$? Dat kun je nu al uitrekenen.
- $x + 0$ is gewoon $x$, en $x \\cdot 1$ ook.

Dat heet **optimaliseren**. Grote compilers kennen honderden van zulke trucs.`,
    },
    {
      kind: 'code',
      title: 'Kleiner maken',
      body: 'Schrijf `kleiner(e)` voor bomen met `+` en `*`. Maak eerst de twee kanten kleiner. Zijn het dan allebei getallen, reken het uit. Verder: $0 + e$ en $e + 0$ worden $e$, $1 \\cdot e$ en $e \\cdot 1$ worden $e$, en $0 \\cdot e$ en $e \\cdot 0$ worden $0$.',
      lang: 'python',
      starter: `def kleiner(e):
    return e

print(kleiner(("*", ("*", 60, 60), "uren")))
print(kleiner(("+", ("*", "x", 1), ("*", 0, "y"))))
`,
      solution: `def kleiner(e):
    if not isinstance(e, tuple):
        return e
    teken, a, b = e[0], kleiner(e[1]), kleiner(e[2])
    if isinstance(a, int) and isinstance(b, int):
        return a + b if teken == "+" else a * b
    if teken == "+":
        if a == 0:
            return b
        if b == 0:
            return a
    if teken == "*":
        if a == 0 or b == 0:
            return 0
        if a == 1:
            return b
        if b == 1:
            return a
    return (teken, a, b)

print(kleiner(("*", ("*", 60, 60), "uren")))
print(kleiner(("+", ("*", "x", 1), ("*", 0, "y"))))
`,
      tests: [
        { name: 'vaste sommen', code: 'assert_equal(kleiner(("*", ("*", 60, 60), 24)), 86400)\nassert_equal(kleiner(("*", ("+", 1, 2), "x")), ("*", 3, "x"))' },
        { name: 'nul en een', code: 'assert_equal([kleiner(("+", 0, "x")), kleiner(("+", "x", 0)), kleiner(("*", 1, "x")), kleiner(("*", "x", 1)), kleiner(("*", "x", 0))], ["x", "x", "x", "x", 0])' },
        { name: 'het ene maakt het andere mogelijk', code: 'assert_equal(kleiner(("+", ("*", "x", 1), ("*", 0, "y"))), "x")\nassert_equal(kleiner(("*", ("+", "a", ("*", 0, "b")), ("+", 1, 0))), "a")' },
        { name: 'de rest blijft', code: 'assert_equal(kleiner(("+", "x", "y")), ("+", "x", "y"))' },
      ],
      hint: 'Van onder naar boven: begin met `a, b = kleiner(e[1]), kleiner(e[2])`, en kijk daarna pas naar het teken.',
      explain: 'Let op: $e \\cdot 0$ weglaten mag alleen als $e$ geen bijwerkingen heeft. Zat er een functie in die iets toont, dan verandert het programma! Daarom houden compilers van zuivere functies.',
    },
    {
      kind: 'learn',
      title: 'Hoe echte talen het doen',
      body: `- **Python** doet precies wat jij net deed. Je programma wordt vertaald naar opdrachten voor een stapelmachine. Bekijk ze eens met \`import dis\` en \`dis.dis(jouw_functie)\`.
- **C** en **Rust** vertalen meteen naar opdrachten voor de **processor** zelf. Er is dan geen interpreter meer nodig.
- **JavaScript** en **Java** doen het tussenin. Ze beginnen met een machine zoals de onze. En wat heel vaak draait, vertalen ze **tijdens het draaien** alsnog naar de processor.`,
    },
    {
      kind: 'learn',
      title: 'Wie vertaalt de vertaler?',
      body: `In $1952$ had Grace Hopper een programma dat andere programma's in elkaar zette. Volgens haar geloofde niemand het: computers konden toch alleen rekenen?

In $1957$ kwam bij IBM FORTRAN uit, onder leiding van John Backus. Voor het eerst schreven veel mensen formules in plaats van machinecodes.

Tegenwoordig is de C-compiler zelf in C geschreven. Hij vertaalt dus zichzelf, met de vorige versie. En ooit, helemaal onderaan die ketting, zat iemand het met de hand te doen.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `De hele reis van je programma:

1. **tekst** wordt geknipt tot **tokens**;
2. de **parser** maakt er een **boom** van;
3. die boom voer je uit met **omgevingen**,
4. of je **vertaalt** hem naar opdrachten voor een machine.

- Vertalen lijkt op uitrekenen, maar je schrijft op wat er **moet** gebeuren.
- Lussen worden **sprongen**. Een onbekend adres vul je later in.
- Wat je vooraf weet, reken je vooraf uit.`,
    },
  ],
};

export const interpreter: Course = {
  id: 'interpreter',
  track: 'code',
  title: 'Bouw je eigen programmeertaal',
  tagline: 'Van tekst naar boom naar uitvoering: schrijf een interpreter.',
  description: 'In dit project bouw je stap voor stap een kleine programmeertaal: een tokenizer, een parser die een syntaxboom maakt, en een interpreter die hem uitvoert — met variabelen, functies en recursie. Daarna begrijp je elke programmeertaal beter.',
  level: 'gevorderd',
  art: 'parser',
  prereq: ['python', 'algoritmen'],
  lessons: [tokens, ontleden, rekenen, variabelen, keuzes, functies, vertalen],
};
