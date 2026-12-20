import type { Course } from '../../types';

export const algoritmen: Course = {
  id: 'algoritmen',
  track: 'code',
  title: 'Algoritmen',
  tagline: 'Hoe je problemen snel oplost — en bewijst dat het niet sneller kan.',
  description: 'Een goed algoritme maakt van een berekening van duizend jaar er een van een seconde; geen snellere computer kan dat. Je leert hoe je de snelheid van een algoritme meet met de O-notatie, en werkt de klassiekers zelf uit: binair zoeken, mergesort, recursie, dynamisch programmeren en breedte-eerst zoeken in grafen. Elke les eindigt met een implementatie die je zelf schrijft en die automatisch getest wordt.',
  level: 'midden',
  art: 'sort',
  prereq: ['python'],
  lessons: [
    {
      id: 'al-complexiteit',
      title: 'Hoe snel is snel?',
      summary: 'Stappen tellen in plaats van seconden: de O-notatie.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Tel stappen, niet seconden',
          body: `Hoe snel een programma is hangt af van de computer, de taal en de invoer. Om algoritmen eerlijk te vergelijken tellen we daarom het aantal **basisstappen** (vergelijkingen, optellingen, …) als functie van de grootte $n$ van de invoer.

Het maximum van een lijst vinden kost $n - 1$ vergelijkingen: elke waarde moet je een keer bekijken. Alle paren in een lijst bekijken kost $\\binom n2 = \\tfrac{n(n-1)}{2}$ stappen. Voor grote $n$ is alleen de **groeisnelheid** van belang: lineair tegenover kwadratisch.`,
        },
        {
          kind: 'choice',
          question: 'Een algoritme doet ongeveer $n^2$ stappen. Hoeveel keer langer duurt het als de invoer twee keer zo groot wordt?',
          options: [
            { text: 'Vier keer zo lang', correct: true, why: '$(2n)^2 = 4n^2$.' },
            { text: 'Twee keer zo lang', why: 'Dat geldt voor een lineair algoritme.' },
            { text: 'Even lang', why: 'Dat geldt alleen voor constante tijd, $O(1)$.' },
          ],
        },
        {
          kind: 'learn',
          title: 'De O-notatie',
          body: `We schrijven $f(n) = O(g(n))$ als $f$ voor grote $n$ hooguit een constante keer $g$ is:

$$f(n) = O(g(n))$$

als er constanten $C$ en $n_0$ bestaan met

$$f(n) \\leq C\\,g(n) \\quad \\text{voor alle } n \\geq n_0.$$

Constanten en lagere termen vallen weg: $3n^2 + 100n + 7 = O(n^2)$. Dat is geen slordigheid maar het hele punt: voor grote $n$ wint de hoogste orde altijd.

Schakel in de grafiek naar de logaritmische as. Exponentiële groei laat alles daaronder er als een vlakke lijn uitzien.`,
          widget: { type: 'growth', props: { n0: 20 } },
        },
        {
          kind: 'order',
          question: 'Zet deze groeifuncties van langzaamst naar snelst groeiend.',
          items: ['$\\log_2 n$', '$n$', '$n \\log_2 n$', '$n^2$', '$2^n$', '$n!$'],
          explain: 'Algoritmen tot en met $O(n \\log n)$ schalen naar miljarden elementen. $O(n^2)$ wordt pijnlijk boven een paar honderdduizend. $O(2^n)$ en $O(n!)$ zijn alleen bruikbaar voor heel kleine $n$.',
        },
        {
          kind: 'input',
          question: 'Een computer doet $10^9$ stappen per seconde. Hoeveel **dagen** duurt een algoritme met $2^n$ stappen voor $n = 50$?',
          mode: 'number',
          answer: 13,
          tolerance: 0.6,
          unit: 'dagen',
          explain: '$2^{50} \\approx 1{,}13 \\cdot 10^{15}$ stappen is $1{,}13 \\cdot 10^6$ seconden: ongeveer $13$ dagen. Voor $n = 60$ zou het $36$ jaar zijn. Een snellere computer verschuift de grens maar een paar stapjes.',
        },
        {
          kind: 'code',
          title: 'Van kwadratisch naar lineair',
          body: `Schrijf \`heeft_paar(getallen, doel)\`: is er een paar (op verschillende posities) met som \`doel\`?

De voor de hand liggende oplossing bekijkt alle paren: $O(n^2)$. Dat kan in $O(n)$: loop één keer door de lijst en onthoud in een **set** wat je al gezien hebt. Een set beantwoordt "zit $x$ erin?" gemiddeld in constante tijd.

Let op: de laatste test gebruikt $50\\,000$ getallen. Een $O(n^2)$-oplossing haalt de tijdslimiet niet.`,
          lang: 'python',
          starter: `def heeft_paar(getallen, doel):
    gezien = set()
    return False
`,
          solution: `def heeft_paar(getallen, doel):
    gezien = set()
    for x in getallen:
        if doel - x in gezien:
            return True
        gezien.add(x)
    return False
`,
          tests: [
            { name: 'eenvoudig paar', code: 'assert_equal(heeft_paar([3, 9, 1, 7], 10), True)' },
            { name: 'geen paar', code: 'assert_equal(heeft_paar([1, 2, 4], 7), False)' },
            { name: 'een getal telt niet twee keer', code: 'assert_equal(heeft_paar([5], 10), False)' },
            { name: 'wel twee keer hetzelfde getal', code: 'assert_equal(heeft_paar([5, 5], 10), True)' },
            { name: '50 000 getallen', code: 'assert_equal(heeft_paar(list(range(0, 100000, 2)), -1), False)' },
          ],
          hint: 'Voor elk getal `x`: zit `doel - x` al in `gezien`? Zo nee, voeg `x` toe.',
          explain: 'Dit patroon — ruil geheugen in voor tijd met een hashtabel — is een van de meest gebruikte trucs in de praktijk.',
        },
      ],
    },
    {
      id: 'al-zoeken',
      title: 'Binair zoeken',
      summary: 'Een miljoen elementen doorzoeken in twintig stappen.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Halveren',
          body: `In een ongesorteerde lijst moet je in het ergste geval alles bekijken: **lineair zoeken**, $O(n)$.

Is de lijst **gesorteerd**, dan kan het veel beter. Kijk naar het middelste element. Is dat te groot, dan zit je doel in de linkerhelft; te klein, dan in de rechterhelft. Elke vergelijking halveert het zoekgebied: $O(\\log n)$.`,
          widget: { type: 'bsearch', props: { n0: 31 } },
        },
        {
          kind: 'input',
          question: 'Hoeveel vergelijkingen heeft binair zoeken hooguit nodig in een gesorteerde lijst van $1\\,000\\,000$ elementen?',
          mode: 'number',
          answer: 20,
          explain: 'Na $k$ halveringen zijn er hooguit $10^6 / 2^k$ kandidaten over, en $2^{20} = 1\\,048\\,576 > 10^6$. Dus $20$ stappen. Voor een miljard elementen: $30$.',
        },
        {
          kind: 'choice',
          question: 'Wanneer kun je binair zoeken **niet** gebruiken?',
          options: [
            { text: 'Als de lijst niet gesorteerd is', correct: true, why: 'Dan zegt het middelste element niets over waar de rest ligt.' },
            { text: 'Als de lijst heel lang is', why: 'Juist dan is binair zoeken op zijn best.' },
            { text: 'Als de elementen getallen zijn', why: 'Getallen zijn prima; alles met een ordening werkt.' },
          ],
          explain: 'Binair zoeken werkt overal waar een ja/nee-vraag monotoon is: "is het antwoord $\\leq x$?" Zo vind je ook wortels van vergelijkingen (de bisectiemethode) of de eerste commit die een bug introduceerde (`git bisect`).',
        },
        {
          kind: 'learn',
          title: 'Simpel idee, verraderlijke details',
          body: `Binair zoeken is berucht om **off-by-one**-fouten. Jon Bentley liet in de jaren '80 professionele programmeurs het algoritme schrijven; ongeveer $90\\%$ van de programma's bevatte een fout. En de binaire zoekroutine in de standaardbibliotheek van Java bevatte negen jaar lang een bug: \`(lo + hi) / 2\` kon overlopen bij enorme lijsten.

Het recept dat werkt: houd een **invariant** vast.

> Als $x$ in de lijst staat, dan ligt het op een positie in $[\\text{lo}, \\text{hi}]$.

Begin met $\\text{lo} = 0$, $\\text{hi} = n - 1$. Elke stap maakt het interval kleiner zonder de invariant te breken. Is het interval leeg ($\\text{lo} > \\text{hi}$), dan staat $x$ er niet in.`,
        },
        {
          kind: 'code',
          title: 'Schrijf binair zoeken',
          body: 'Schrijf `binair_zoeken(lijst, x)` die de positie van `x` in de gesorteerde `lijst` teruggeeft, of `-1` als het er niet in staat. De laatste test telt hoe vaak je in de lijst kijkt — een lineaire zoektocht valt dus door de mand.',
          lang: 'python',
          starter: `def binair_zoeken(lijst, x):
    lo, hi = 0, len(lijst) - 1
    # zolang lo <= hi: kijk naar het midden en verklein het interval
    return -1
`,
          solution: `def binair_zoeken(lijst, x):
    lo, hi = 0, len(lijst) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if lijst[mid] == x:
            return mid
        if lijst[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
`,
          tests: [
            { name: 'element in het midden', code: 'assert_equal(binair_zoeken([1, 3, 5, 7, 9], 5), 2)' },
            { name: 'eerste en laatste', code: 'assert binair_zoeken([1, 3, 5, 7, 9], 1) == 0 and binair_zoeken([1, 3, 5, 7, 9], 9) == 4' },
            { name: 'niet aanwezig', code: 'assert_equal(binair_zoeken([1, 3, 5, 7, 9], 4), -1)' },
            { name: 'lege lijst', code: 'assert_equal(binair_zoeken([], 4), -1)' },
            {
              name: 'hooguit 50 keer kijken in 1 000 000 elementen',
              code: `class Teller(list):
    def __init__(self, *a):
        super().__init__(*a)
        self.n = 0
    def __getitem__(self, i):
        self.n += 1
        return list.__getitem__(self, i)
t = Teller(range(0, 2000000, 2))
assert_equal(binair_zoeken(t, 1234566), 617283)
assert t.n <= 50, f"je keek {t.n} keer in de lijst"`,
            },
          ],
          hint: '`mid = (lo + hi) // 2`. Is `lijst[mid] < x`, dan `lo = mid + 1`; is het groter, dan `hi = mid - 1`.',
          explain: 'In Python bestaat dit al als `bisect.bisect_left`. Maar het zelf foutloos kunnen schrijven is een klassieke sollicitatievraag — met reden.',
        },
      ],
    },
    {
      id: 'al-sorteren',
      title: 'Sorteren',
      summary: 'Van bubblesort tot mergesort — en waarom $n \\log n$ de grens is.',
      minutes: 16,
      steps: [
        {
          kind: 'learn',
          title: 'Vijf manieren om te sorteren',
          body: `Sorteren is waarschijnlijk het meest bestudeerde probleem in de informatica. Bekijk de algoritmen aan het werk en let op het aantal vergelijkingen.

- **Bubblesort**, **insertion sort** en **selection sort** vergelijken buren of zoeken telkens het kleinste: $O(n^2)$.
- **Mergesort** en **quicksort** verdelen het probleem in stukken: $O(n \\log n)$.`,
          widget: { type: 'sorter', props: { alg0: 'insertion', n0: 16 } },
        },
        {
          kind: 'choice',
          question: 'Insertion sort is $O(n^2)$ in het slechtste geval. Wanneer is het juist heel snel?',
          options: [
            { text: 'Als de lijst al bijna gesorteerd is', correct: true, why: 'Elk element hoeft dan maar een paar plekken op te schuiven: bijna $O(n)$.' },
            { text: 'Als de lijst omgekeerd gesorteerd is', why: 'Dat is juist het slechtste geval: elk element moet helemaal naar voren.' },
            { text: 'Nooit', why: 'Python’s eigen sorteeralgoritme (Timsort) gebruikt insertion sort juist voor korte en bijna gesorteerde stukken.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Verdeel en heers: mergesort',
          body: `Mergesort (John von Neumann, 1945):

1. Splits de lijst in twee helften.
2. Sorteer elke helft — recursief, met mergesort zelf.
3. **Voeg** de twee gesorteerde helften samen: vergelijk steeds de voorste elementen en neem de kleinste.

Samenvoegen kost $O(n)$. Er zijn $\\log_2 n$ niveaus van halveren, en op elk niveau wordt in totaal $n$ werk gedaan. Samen: $O(n \\log n)$.`,
          widget: { type: 'sorter', props: { alg0: 'merge', n0: 16 } },
        },
        {
          kind: 'order',
          question: 'Zet de stappen van mergesort op $[5, 2, 4, 1]$ in volgorde.',
          items: [
            'Splits in $[5, 2]$ en $[4, 1]$',
            'Splits verder in $[5], [2], [4], [1]$',
            'Voeg samen tot $[2, 5]$ en $[1, 4]$',
            'Voeg samen tot $[1, 2, 4, 5]$',
          ],
        },
        {
          kind: 'learn',
          title: 'Sneller kan niet',
          body: `Kan sorteren nog sneller dan $O(n \\log n)$? Niet als je alleen elementen met elkaar mag **vergelijken**.

Elk vergelijkingsalgoritme is een beslisboom: elke vergelijking is een vertakking ja/nee, en elk blad is een volgorde. Er zijn $n!$ mogelijke volgordes, dus de boom heeft minstens $n!$ bladeren en daarmee een diepte van minstens

$$\\log_2(n!) \\approx n\\log_2 n - 1{,}44\\,n.$$

Mergesort is dus **optimaal**, op een constante na. Dit is een zeldzaam soort resultaat: een bewijs dat geen enkel algoritme, ooit, beter kan.`,
        },
        {
          kind: 'input',
          question: 'Hoeveel vergelijkingen heb je in het slechtste geval minstens nodig om $3$ elementen te sorteren?',
          mode: 'number',
          answer: 3,
          explain: '$3! = 6$ volgordes, en $2^2 = 4 < 6 \\leq 8 = 2^3$. Met twee ja/nee-vragen kun je zes mogelijkheden niet onderscheiden.',
        },
        {
          kind: 'code',
          title: 'Mergesort',
          body: 'Schrijf `samenvoegen(a, b)` die twee gesorteerde lijsten samenvoegt tot één gesorteerde lijst, en daarmee `mergesort(lijst)`. Gebruik niet de ingebouwde `sorted`.',
          lang: 'python',
          starter: `def samenvoegen(a, b):
    resultaat = []
    i = j = 0
    # neem steeds de kleinste van a[i] en b[j]
    return resultaat

def mergesort(lijst):
    if len(lijst) <= 1:
        return lijst
    midden = len(lijst) // 2
    return lijst
`,
          solution: `def samenvoegen(a, b):
    resultaat = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            resultaat.append(a[i])
            i += 1
        else:
            resultaat.append(b[j])
            j += 1
    resultaat.extend(a[i:])
    resultaat.extend(b[j:])
    return resultaat

def mergesort(lijst):
    if len(lijst) <= 1:
        return lijst
    midden = len(lijst) // 2
    return samenvoegen(mergesort(lijst[:midden]), mergesort(lijst[midden:]))
`,
          tests: [
            { name: 'samenvoegen', code: 'assert_equal(samenvoegen([1, 4, 9], [2, 3, 10, 11]), [1, 2, 3, 4, 9, 10, 11])' },
            { name: 'samenvoegen met lege lijst', code: 'assert_equal(samenvoegen([], [1, 2]), [1, 2])' },
            { name: 'mergesort klein', code: 'assert_equal(mergesort([5, 2, 4, 1, 3]), [1, 2, 3, 4, 5])' },
            { name: 'mergesort met dubbelen', code: 'assert_equal(mergesort([3, 1, 3, 1, 2]), [1, 1, 2, 3, 3])' },
            { name: '20 000 willekeurige getallen', code: 'import random\nrandom.seed(1)\nxs = [random.randint(0, 10**6) for _ in range(20000)]\nassert mergesort(xs) == sorted(xs)' },
          ],
          hint: 'Vergeet na de lus niet de rest van `a` of `b` toe te voegen: één van beide is nog niet leeg.',
          explain: 'Door `<=` (in plaats van `<`) te gebruiken bij gelijke elementen is je mergesort **stabiel**: gelijke elementen houden hun onderlinge volgorde. Dat is belangrijk als je bijvoorbeeld eerst op naam en daarna op leeftijd sorteert.',
        },
      ],
    },
    {
      id: 'al-recursie',
      title: 'Recursie',
      summary: 'Functies die zichzelf aanroepen: elegant, krachtig, en soms rampzalig traag.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'Een functie die zichzelf aanroept',
          body: `Een **recursieve** functie lost een probleem op door een kleinere versie van hetzelfde probleem op te lossen. Elke recursie heeft twee delen:

- een **basisgeval** dat direct beantwoord wordt;
- een **recursieve stap** die het probleem kleiner maakt.

\`\`\`python
def faculteit(n):
    if n == 0:          # basisgeval
        return 1
    return n * faculteit(n - 1)   # recursieve stap
\`\`\`

Vergeet je het basisgeval, dan roept de functie zichzelf eindeloos aan — tot Python na zo'n $1000$ niveaus stopt met een \`RecursionError\`.`,
        },
        {
          kind: 'learn',
          title: 'De torens van Hanoi',
          body: `Drie pinnen, en op de eerste een toren van $n$ schijven, van groot naar klein. Verplaats de toren naar de derde pin; je mag één schijf tegelijk verplaatsen en nooit een grote schijf op een kleinere leggen.

Iteratief is dit een puzzel. Recursief is het drie regels:

1. Verplaats de bovenste $n - 1$ schijven naar de hulppin.
2. Verplaats de grootste schijf naar het doel.
3. Verplaats de $n - 1$ schijven van de hulppin naar het doel.

Voor het aantal zetten $Z(n)$ geldt dus $Z(n) = 2Z(n - 1) + 1$ met $Z(1) = 1$.`,
        },
        {
          kind: 'input',
          question: 'Hoeveel zetten zijn er nodig voor $10$ schijven?',
          mode: 'number',
          answer: 1023,
          hint: 'Bereken $Z(1), Z(2), Z(3)$ en herken het patroon.',
          explain: '$Z(n) = 2^n - 1$, dus $Z(10) = 1023$. De legende van $64$ gouden schijven zou bij één zet per seconde $585$ miljard jaar duren.',
        },
        {
          kind: 'code',
          title: 'Los Hanoi op',
          body: 'Schrijf `hanoi(n, van, naar, via)` die een lijst zetten `(van, naar)` teruggeeft. De tests controleren dat elke zet legaal is en dat de toren aan het eind op de doelpin staat.',
          lang: 'python',
          starter: `def hanoi(n, van, naar, via):
    if n == 0:
        return []
    return []
`,
          solution: `def hanoi(n, van, naar, via):
    if n == 0:
        return []
    return hanoi(n - 1, van, via, naar) + [(van, naar)] + hanoi(n - 1, via, naar, van)
`,
          tests: [
            { name: 'één schijf', code: 'assert_equal(hanoi(1, "A", "C", "B"), [("A", "C")])' },
            { name: 'aantal zetten is 2ⁿ − 1', code: 'assert_equal(len(hanoi(8, "A", "C", "B")), 255)' },
            {
              name: 'alle zetten legaal, toren compleet',
              code: `n = 7
pinnen = {"A": list(range(n, 0, -1)), "B": [], "C": []}
for van, naar in hanoi(n, "A", "C", "B"):
    assert pinnen[van], f"pin {van} is leeg"
    s = pinnen[van].pop()
    assert not pinnen[naar] or pinnen[naar][-1] > s, f"schijf {s} op een kleinere schijf"
    pinnen[naar].append(s)
assert_equal(pinnen["C"], list(range(n, 0, -1)))`,
            },
          ],
          hint: 'Volg de drie stappen letterlijk: `hanoi(n - 1, van, via, naar) + [(van, naar)] + hanoi(n - 1, via, naar, van)`.',
        },
        {
          kind: 'learn',
          title: 'Wanneer recursie misgaat',
          body: `De Fibonaccigetallen zijn recursief gedefinieerd: $F(n) = F(n-1) + F(n-2)$. Letterlijk vertaald:

\`\`\`python
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
\`\`\`

Kijk naar de aanroepboom. Hetzelfde werk wordt keer op keer gedaan.`,
          widget: { type: 'fibtree', props: { n0: 6 } },
        },
        {
          kind: 'choice',
          question: 'Hoe groeit het aantal aanroepen van deze naïeve `fib(n)`?',
          options: [
            { text: 'Exponentieel, ongeveer als $1{,}618^n$', correct: true, why: 'Het aantal aanroepen voldoet zelf aan een Fibonacci-achtige recursie, en groeit dus met de gulden snede.' },
            { text: 'Lineair', why: 'Dan zou elke $F(k)$ maar één keer berekend worden — dat is de memoversie.' },
            { text: 'Kwadratisch', why: 'Het is veel erger: `fib(50)` doet al meer dan $10^{10}$ aanroepen.' },
          ],
          explain: 'De oplossing is te onthouden wat je al hebt uitgerekend. Dat idee heet **dynamisch programmeren** — de volgende les.',
        },
      ],
    },
    {
      id: 'al-dp',
      title: 'Dynamisch programmeren',
      summary: 'Grote problemen oplossen door deelantwoorden te onthouden.',
      minutes: 17,
      steps: [
        {
          kind: 'learn',
          title: 'Onthouden in plaats van herberekenen',
          body: `**Memoïsatie**: sla elk antwoord op in een tabel en kijk eerst daar voordat je rekent. In Python is dat één regel:

\`\`\`python
from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
\`\`\`

Nu wordt elke $F(k)$ maar één keer echt berekend: $O(n)$ in plaats van $O(1{,}618^n)$. Zet in de figuur memoïsatie aan.`,
          widget: { type: 'fibtree', props: { n0: 7 } },
        },
        {
          kind: 'learn',
          title: 'Wisselgeld',
          body: `Je wilt een bedrag betalen met zo min mogelijk munten. Met euromunten werkt de **gretige** aanpak: steeds de grootste munt die nog past.

Maar stel dat de munten $1$, $3$ en $4$ zijn, en je moet $6$ betalen. Gretig: $4 + 1 + 1$, drie munten. Het kan met twee: $3 + 3$.

**Dynamisch programmeren** lost dit gegarandeerd optimaal op. Laat $M(b)$ het minimale aantal munten voor bedrag $b$ zijn. De laatste munt is een van de munten $c$, dus

$$M(0) = 0, \\qquad M(b) = 1 + \\min_{c \\leq b} M(b - c).$$

Vul een tabel van $M(0)$ tot $M(\\text{bedrag})$ van klein naar groot.`,
        },
        {
          kind: 'input',
          question: 'Met munten $1, 3, 4$: wat is $M(10)$?',
          mode: 'number',
          answer: 3,
          hint: 'Bereken $M(0), \\ldots, M(10)$ in een tabel, of zoek een combinatie van drie munten.',
          explain: '$10 = 3 + 3 + 4$. Met twee munten lukt het niet: de grootste som is $4 + 4 = 8$.',
        },
        {
          kind: 'code',
          title: 'Minimaal wisselgeld',
          body: 'Schrijf `min_munten(munten, bedrag)`: het minimale aantal munten om `bedrag` exact te betalen, of `-1` als het niet kan. Vul een lijst `M` van lengte `bedrag + 1` van links naar rechts.',
          lang: 'python',
          starter: `def min_munten(munten, bedrag):
    ONEINDIG = float("inf")
    M = [0] + [ONEINDIG] * bedrag
    return -1
`,
          solution: `def min_munten(munten, bedrag):
    ONEINDIG = float("inf")
    M = [0] + [ONEINDIG] * bedrag
    for b in range(1, bedrag + 1):
        for c in munten:
            if c <= b and M[b - c] + 1 < M[b]:
                M[b] = M[b - c] + 1
    return M[bedrag] if M[bedrag] != ONEINDIG else -1
`,
          tests: [
            { name: 'gretig faalt: (1, 3, 4) en 6', code: 'assert_equal(min_munten([1, 3, 4], 6), 2)' },
            { name: 'Amerikaanse munten, 63 cent', code: 'assert_equal(min_munten([1, 5, 10, 25], 63), 6)' },
            { name: 'onmogelijk', code: 'assert_equal(min_munten([2], 3), -1)' },
            { name: 'groter bedrag', code: 'assert_equal(min_munten([7, 13, 29], 1000), 36)' },
          ],
          hint: 'Twee geneste lussen: over elk bedrag `b` van `1` tot `bedrag`, en over elke munt `c`.',
          explain: 'Tijd $O(\\text{bedrag} \\cdot \\text{aantal munten})$. Het patroon — definieer een deelprobleem, schrijf een recurrente betrekking, vul een tabel — lost honderden problemen op.',
        },
        {
          kind: 'learn',
          title: 'Bewerkingsafstand',
          body: `Hoeveel letters moet je minimaal invoegen, verwijderen of vervangen om het ene woord in het andere te veranderen? Dat is de **Levenshtein-afstand**. Je spellingscontrole gebruikt hem om suggesties te doen, en biologen gebruiken varianten om DNA te vergelijken.

Laat $D(i, j)$ de afstand zijn tussen de eerste $i$ letters van $a$ en de eerste $j$ letters van $b$. Kijk naar de laatste letters:

$$D(i, j) = \\min\\begin{cases} D(i - 1, j) + 1 \\\\ D(i, j - 1) + 1 \\\\ D(i - 1, j - 1) + [a_i \\neq b_j] \\end{cases}$$

De drie regels zijn: letter $a_i$ **verwijderen**, letter $b_j$ **invoegen**, of $a_i$ **vervangen** door $b_j$ (gratis als ze al gelijk zijn). Begin met $D(i, 0) = i$ en $D(0, j) = j$.`,
        },
        {
          kind: 'input',
          question: 'Wat is de bewerkingsafstand tussen *kitten* en *sitting*?',
          mode: 'number',
          answer: 3,
          explain: '**k**itten → **s**itten (vervang), sitt**e**n → sitt**i**n (vervang), sittin → sittin**g** (voeg in). Minder dan drie kan niet.',
        },
        {
          kind: 'code',
          title: 'Levenshtein',
          body: 'Schrijf `afstand(a, b)` met een tabel van $(|a| + 1) \\times (|b| + 1)$ getallen.',
          lang: 'python',
          starter: `def afstand(a, b):
    D = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    return 0
`,
          solution: `def afstand(a, b):
    D = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) + 1):
        D[i][0] = i
    for j in range(len(b) + 1):
        D[0][j] = j
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            D[i][j] = min(D[i - 1][j] + 1,
                          D[i][j - 1] + 1,
                          D[i - 1][j - 1] + (a[i - 1] != b[j - 1]))
    return D[len(a)][len(b)]
`,
          tests: [
            { name: 'kitten → sitting', code: 'assert_equal(afstand("kitten", "sitting"), 3)' },
            { name: 'leeg woord', code: 'assert_equal(afstand("", "abc"), 3)' },
            { name: 'gelijke woorden', code: 'assert_equal(afstand("wiskunde", "wiskunde"), 0)' },
            { name: 'informatica → wiskunde', code: 'assert_equal(afstand("informatica", "wiskunde"), 11)' },
          ],
          hint: 'Let op de indices: letter $i$ van het woord is `a[i - 1]`, omdat rij $0$ van de tabel voor het lege voorvoegsel is.',
        },
      ],
    },
    {
      id: 'al-grafen',
      title: 'Grafen en zoeken',
      summary: 'Netwerken doorzoeken met BFS en DFS — en het kortste pad vinden.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Alles is een graaf',
          body: `Een **graaf** bestaat uit **knopen** en **kanten** die knopen verbinden. Wegennetten, sociale netwerken, het web, afhankelijkheden tussen softwarepakketten, de toestanden van een puzzel: allemaal grafen.

In code bewaar je een graaf meestal als **burenlijst**: voor elke knoop de lijst van knopen waarmee hij verbonden is.

\`\`\`python
graaf = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C", "E"],
    "E": ["D"],
}
\`\`\``,
        },
        {
          kind: 'learn',
          title: 'Breedte eerst of diepte eerst',
          body: `Twee basismanieren om een graaf te doorzoeken:

- **Breedte eerst (BFS)**: bezoek eerst alle buren, dan hun buren, enzovoort. Gebruikt een **wachtrij** (eerst erin, eerst eruit).
- **Diepte eerst (DFS)**: ga zo ver mogelijk één kant op en keer pas terug als het niet verder kan. Gebruikt een **stapel** (of recursie).

Bekijk beide in een doolhof. Elk vakje is een knoop, aangrenzende open vakjes zijn verbonden.`,
          widget: { type: 'maze', props: { algo0: 'bfs' } },
        },
        {
          kind: 'choice',
          question: 'Welke garantie geeft BFS die DFS niet geeft?',
          options: [
            { text: 'Het eerste pad dat BFS naar het doel vindt, is een kortste pad (in aantal stappen)', correct: true, why: 'BFS bezoekt knopen in volgorde van afstand tot de start: eerst alles op afstand $1$, dan $2$, …' },
            { text: 'BFS gebruikt altijd minder geheugen', why: 'Vaak juist meer: de wachtrij kan een hele "golf" knopen bevatten.' },
            { text: 'BFS vindt altijd een pad, DFS niet', why: 'In een eindige graaf vinden beide een pad als dat bestaat.' },
          ],
        },
        {
          kind: 'input',
          question: 'In een leeg rooster van $5 \\times 5$ vakjes mag je horizontaal en verticaal stappen. Hoeveel stappen kost het kortste pad van linksboven naar rechtsonder?',
          mode: 'number',
          answer: 8,
          explain: 'Vier stappen naar rechts en vier naar beneden, in welke volgorde dan ook. Er zijn zelfs $\\binom84 = 70$ verschillende kortste paden.',
        },
        {
          kind: 'code',
          title: 'Kortste pad met BFS',
          body: 'Schrijf `afstand_bfs(graaf, start, doel)`: het minimale aantal kanten van `start` naar `doel`, of `-1` als er geen pad is. Gebruik `collections.deque` als wachtrij en een dictionary met de afstand van elke bezochte knoop.',
          lang: 'python',
          starter: `from collections import deque

def afstand_bfs(graaf, start, doel):
    afstand = {start: 0}
    wachtrij = deque([start])
    return -1
`,
          solution: `from collections import deque

def afstand_bfs(graaf, start, doel):
    afstand = {start: 0}
    wachtrij = deque([start])
    while wachtrij:
        knoop = wachtrij.popleft()
        if knoop == doel:
            return afstand[knoop]
        for buur in graaf.get(knoop, []):
            if buur not in afstand:
                afstand[buur] = afstand[knoop] + 1
                wachtrij.append(buur)
    return -1
`,
          tests: [
            { name: 'kleine graaf', code: 'g = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D"], "D": ["B", "C", "E"], "E": ["D"]}\nassert_equal(afstand_bfs(g, "A", "E"), 3)' },
            { name: 'start is doel', code: 'assert_equal(afstand_bfs({"A": []}, "A", "A"), 0)' },
            { name: 'onbereikbaar', code: 'assert_equal(afstand_bfs({"A": ["B"], "B": ["A"], "C": []}, "A", "C"), -1)' },
            {
              name: 'rooster van 60 × 60',
              code: `n = 60
g = {}
for r in range(n):
    for c in range(n):
        g[(r, c)] = [(r + dr, c + dc) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= r + dr < n and 0 <= c + dc < n]
assert_equal(afstand_bfs(g, (0, 0), (n - 1, n - 1)), 2 * (n - 1))`,
            },
          ],
          hint: 'Haal met `popleft()` de voorste knoop uit de wachtrij. Voeg elke nog niet bezochte buur toe met afstand één meer.',
          explain: 'BFS kost $O(V + E)$: elke knoop en elke kant wordt hooguit een keer bekeken. Hebben de kanten verschillende lengtes (zoals wegen), dan heb je het algoritme van Dijkstra nodig: BFS met een prioriteitswachtrij.',
        },
      ],
    },
  ],
  planned: [
    { title: 'Kortste paden: Dijkstra en A*', summary: 'Routeplanners en prioriteitswachtrijen.' },
    { title: 'Hashing', summary: 'Hoe een dictionary in constante tijd zoekt.' },
    { title: 'Gretige algoritmen en minimale opspannende bomen', summary: 'Wanneer de lokaal beste keuze ook globaal de beste is.' },
    { title: 'Stroomnetwerken', summary: 'Maximale stroom en minimale snede.' },
  ],
};
