import type { Course, Lesson } from '../../types';

// Algoritmen: één idee per stap, eerst een klein voorbeeld, dan de algemene regel.

const complexiteit: Lesson = {
  id: 'al-complexiteit',
  title: 'Hoe snel is snel?',
  summary: 'Stappen tellen in plaats van seconden: de O-notatie.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Tel stappen, niet seconden',
      body: `Hoe snel een programma is, hangt af van de computer, de taal en de invoer. Om algoritmen eerlijk te vergelijken, tellen we daarom **stappen**: vergelijkingen, optellingen, … Dat aantal hangt af van de grootte $n$ van de invoer.

Voorbeeld: het grootste getal in een lijst van $n$ getallen vinden. Je onthoudt het eerste getal en vergelijkt het met elk volgend getal. Dat zijn $n - 1$ vergelijkingen.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel vergelijkingen kost het om het grootste getal in een lijst van $100$ getallen te vinden?',
      mode: 'number',
      answer: 99,
      explain: 'Het eerste getal hoef je nergens mee te vergelijken; elk van de andere $99$ één keer.',
    },
    {
      kind: 'learn',
      title: 'Alle paren',
      body: `Een ander algoritme bekijkt **alle paren** uit de lijst. Denk aan $4$ mensen die elkaar allemaal een hand geven: dat zijn er $6$.

In het algemeen geeft elk van de $n$ mensen $n - 1$ anderen een hand. Zo tel je elke handdruk twee keer, dus er zijn er

$$\\frac{n(n-1)}{2}.$$`,
    },
    {
      kind: 'input',
      question: 'Hoeveel handdrukken zijn er bij $10$ mensen?',
      mode: 'number',
      answer: 45,
      explain: '$\\frac{10 \\cdot 9}{2} = 45$.',
    },
    {
      kind: 'learn',
      title: 'Het gaat om de groei',
      body: `Wat gebeurt er als de invoer twee keer zo groot wordt?

- Het maximum zoeken kost dan ongeveer **twee** keer zoveel stappen. Dat heet **lineair**.
- Alle paren bekijken kost ongeveer **vier** keer zoveel: $\\frac{2n \\cdot 2n}{2}$ tegen $\\frac{n \\cdot n}{2}$. Dat heet **kwadratisch**.

Voor grote $n$ maakt die groeisnelheid het verschil tussen een seconde en een dag.`,
    },
    {
      kind: 'choice',
      question: 'Een algoritme doet ongeveer $n^2$ stappen. Hoeveel keer langer duurt het als de invoer drie keer zo groot wordt?',
      options: [
        { text: 'Negen keer zo lang', correct: true, why: '$(3n)^2 = 9n^2$.' },
        { text: 'Drie keer zo lang', why: 'Dat geldt voor een lineair algoritme.' },
        { text: 'Zes keer zo lang', why: 'Bij een kwadraat vermenigvuldig je, je telt niet op: $3 \\cdot 3 = 9$.' },
      ],
      explain: 'Bij kwadratische groei wordt "$k$ keer zo groot" "$k^2$ keer zo lang".',
    },
    {
      kind: 'learn',
      title: 'De O-notatie',
      body: `Omdat alleen de groei telt, laten we constanten en kleinere termen weg. We schrijven bijvoorbeeld

$$3n^2 + 100n + 7 = O(n^2).$$

Spreek uit: "orde $n$ kwadraat". Voor grote $n$ wint de hoogste macht altijd: bij $n = 10\\,000$ is $3n^2$ al $300$ keer zo groot als $100n$.

Precies: $f(n) = O(g(n))$ als er getallen $C$ en $n_0$ zijn met $f(n) \\leq C\\,g(n)$ voor alle $n \\geq n_0$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $5n + 2n^2 + 40$ in de O-notatie?',
      options: [
        { text: '$O(n^2)$', correct: true, why: 'De hoogste macht wint. De $2$ ervoor valt ook weg.' },
        { text: '$O(n)$', why: 'De term $2n^2$ groeit veel harder dan $5n$.' },
        { text: '$O(2n^2 + 5n)$', why: 'Klopt wel, maar de O-notatie laat constanten en kleinere termen juist weg.' },
      ],
      explain: 'Alleen de snelst groeiende term blijft over, zonder constante ervoor.',
    },
    {
      kind: 'learn',
      title: 'Een groeiwedstrijd',
      body: `Hieronder groeien vijf functies om het hardst. Schuif $n$ omhoog en schakel naar de **logaritmische** as. Exponentiële groei, $2^n$, laat alles daaronder er als een vlakke lijn uitzien.`,
      widget: { type: 'growth', props: { n0: 20 } },
    },
    {
      kind: 'order',
      question: 'Zet deze groeifuncties van langzaamst naar snelst groeiend.',
      items: ['$\\log_2 n$', '$n$', '$n \\log_2 n$', '$n^2$', '$2^n$', '$n!$'],
      explain: 'Algoritmen tot en met $O(n \\log n)$ kunnen miljarden elementen aan. $O(n^2)$ wordt pijnlijk boven een paar honderdduizend. $O(2^n)$ en $O(n!)$ zijn alleen bruikbaar voor heel kleine $n$.',
    },
    {
      kind: 'learn',
      title: 'Exponentieel is hopeloos',
      body: `Bij $2^n$ stappen **verdubbelt** de rekentijd bij elk element dat erbij komt. Dat gaat razendsnel mis.

Een snellere computer helpt nauwelijks: een computer die duizend keer zo snel is, kan maar ongeveer $10$ elementen meer aan, want $2^{10} \\approx 1000$.`,
    },
    {
      kind: 'input',
      question: 'Een computer doet $10^9$ stappen per seconde. Hoeveel **dagen** duurt een algoritme met $2^n$ stappen voor $n = 50$?',
      mode: 'number',
      answer: 13,
      tolerance: 0.6,
      unit: 'dagen',
      hint: 'Een dag heeft $86\\,400$ seconden, en $2^{50} \\approx 1{,}13 \\cdot 10^{15}$.',
      explain: '$2^{50} \\approx 1{,}13 \\cdot 10^{15}$ stappen is $1{,}13 \\cdot 10^6$ seconden: ongeveer $13$ dagen. Voor $n = 60$ zou het al $36$ jaar zijn.',
    },
    {
      kind: 'learn',
      title: 'Van kwadratisch naar lineair',
      body: `Een probleem: zit er in een lijst een paar getallen met som $10$?

De voor de hand liggende aanpak bekijkt alle paren: $O(n^2)$. Slimmer: loop één keer door de lijst en onthoud welke getallen je al gezien hebt. Bij elk getal $x$ vraag je: heb ik $10 - x$ al gezien?

Neem $[3, 9, 1, 7]$. Bij $3$ zoek je $7$: nog niet gezien. Bij $9$ zoek je $1$: nog niet gezien. Bij $1$ zoek je $9$: wél gezien!`,
    },
    {
      kind: 'choice',
      question: 'Je zoekt in $[2, 8, 5, 6]$ naar een paar met som $11$. Bij welk getal vind je het?',
      options: [
        { text: 'Bij $6$', correct: true, why: 'Bij $6$ zoek je $11 - 6 = 5$, en die heb je net gezien.' },
        { text: 'Bij $5$', why: 'Bij $5$ zoek je $6$, maar die komt pas daarna.' },
        { text: 'Bij $8$', why: 'Bij $8$ zoek je $3$. Die zit niet in de lijst.' },
      ],
      explain: 'Je vindt een paar altijd bij het tweede getal ervan: dan staat het eerste al in je geheugen.',
    },
    {
      kind: 'code',
      title: 'Een paar met de goede som',
      body: `Schrijf \`heeft_paar(getallen, doel)\`: is er een paar (op verschillende plekken) met som \`doel\`?

Onthoud in een **set** wat je al gezien hebt. Een set beantwoordt "zit $x$ erin?" in één stap, hoe groot hij ook is. De laatste test gebruikt $50\\,000$ getallen: een $O(n^2)$-oplossing is te traag.`,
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
      hint: 'Voor elk getal `x`: zit `doel - x` al in `gezien`? Zo nee, voeg `x` toe met `gezien.add(x)`.',
      explain: 'Geheugen inruilen voor tijd is een van de meest gebruikte trucs in de praktijk.',
    },
  ],
};

const zoeken: Lesson = {
  id: 'al-zoeken',
  title: 'Binair zoeken',
  summary: 'Een miljoen elementen doorzoeken in twintig stappen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Zoeken in een rommelige lijst',
      body: `Je zoekt een naam in een stapel ongesorteerde kaartjes. Er zit niets anders op dan ze één voor één te bekijken. In het slechtste geval bekijk je ze allemaal.

Dat heet **lineair zoeken**: $O(n)$.`,
    },
    {
      kind: 'choice',
      question: 'Je zoekt in $1000$ ongesorteerde kaartjes. Hoeveel moet je er in het slechtste geval bekijken?',
      options: [
        { text: '$1000$', correct: true, why: 'Het gezochte kaartje kan het laatste zijn, of er niet in zitten.' },
        { text: '$500$', why: 'Dat is gemiddeld als het kaartje erin zit. In het slechtste geval kijk je overal.' },
        { text: '$10$', why: 'Zo snel kan het alleen als de kaartjes gesorteerd zijn.' },
      ],
      explain: 'Zonder ordening zegt één kaartje niets over waar de andere liggen.',
    },
    {
      kind: 'learn',
      title: 'Hoger of lager',
      body: `Ken je het spelletje "raad het getal tussen $1$ en $100$", waarbij je hoort of het hoger of lager is? Slim raden begint bij $50$. Daarna weet je in welke helft het getal zit.

In een **gesorteerde** lijst kan dat ook. Kijk naar het middelste element. Te groot? Dan zit je doel links. Te klein? Dan rechts. Elke vergelijking **halveert** het zoekgebied.`,
      widget: { type: 'bsearch', props: { n0: 31 } },
    },
    {
      kind: 'input',
      question: 'Hoe vaak moet je bij "raad het getal tussen $1$ en $100$" hooguit raden, als je slim halveert?',
      mode: 'number',
      answer: 7,
      explain: 'Elke foute gok laat hooguit de helft over: $100 \\to 50 \\to 25 \\to 12 \\to 6 \\to 3 \\to 1$. Na zes keer raden is er hooguit één getal over, en dat raad je de zevende keer. Met zes pogingen kun je maar $2^6 - 1 = 63$ getallen aan.',
    },
    {
      kind: 'learn',
      title: 'Logaritmisch',
      body: `Na $k$ vergelijkingen zijn er van de $n$ kandidaten nog hooguit $\\frac{n}{2^k}$ over. Je bent klaar als dat er $1$ is. Het aantal stappen is dus ongeveer $\\log_2 n$: hoe vaak je $n$ kunt halveren.

Dat heet **binair zoeken**: $O(\\log n)$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel vergelijkingen heeft binair zoeken hooguit nodig in een gesorteerde lijst van $1\\,000\\,000$ elementen?',
      mode: 'number',
      answer: 20,
      explain: '$2^{20} = 1\\,048\\,576 > 10^6$, dus $20$ keer halveren is genoeg. Voor een miljard elementen: $30$.',
    },
    {
      kind: 'choice',
      question: 'Wanneer kun je binair zoeken **niet** gebruiken?',
      options: [
        { text: 'Als de lijst niet gesorteerd is', correct: true, why: 'Dan zegt het middelste element niets over waar de rest ligt.' },
        { text: 'Als de lijst heel lang is', why: 'Juist dan is binair zoeken op zijn best.' },
        { text: 'Als de elementen woorden zijn', why: 'Woorden kun je alfabetisch ordenen. Alles met een ordening werkt.' },
      ],
      explain: 'Binair zoeken werkt overal waar je kunt vragen "zit het links of rechts?". Zo vind je ook de eerste versie van een programma met een bug (`git bisect`).',
    },
    {
      kind: 'learn',
      title: 'Simpel idee, verraderlijke details',
      body: `Binair zoeken is berucht om fouten van één plek ernaast. Jon Bentley liet in de jaren '80 professionele programmeurs het algoritme schrijven. Ongeveer $90\\%$ van hun programma's bevatte een fout.

En in de standaardbibliotheek van Java zat negen jaar lang een bug: \`(lo + hi) / 2\` kon overlopen bij enorme lijsten.`,
    },
    {
      kind: 'learn',
      title: 'Het recept: een invariant',
      body: `Houd twee grenzen bij, \`lo\` en \`hi\`, met deze belofte:

> Als $x$ in de lijst staat, dan ligt het tussen positie \`lo\` en \`hi\`.

Begin met \`lo = 0\` en \`hi = n - 1\`. Kijk naar \`mid = (lo + hi) // 2\`. Is \`lijst[mid]\` te klein, dan \`lo = mid + 1\`. Te groot, dan \`hi = mid - 1\`. Wordt \`lo > hi\`, dan is het gebied leeg en staat $x$ er niet in.`,
    },
    {
      kind: 'order',
      question: 'Zoek $3$ in $[1, 3, 5, 7, 9]$. Zet de stappen in volgorde.',
      items: [
        '`lo = 0`, `hi = 4`: midden is index $2$, waarde $5$',
        '$5$ is te groot: `hi` wordt $1$',
        '`lo = 0`, `hi = 1`: midden is index $0$, waarde $1$',
        '$1$ is te klein: `lo` wordt $1$',
        '`lo = 1`, `hi = 1`: midden is index $1$, waarde $3$. Gevonden!',
      ],
      explain: 'Drie keer kijken in een lijst van vijf. Bij elke stap blijft de belofte waar: als $3$ erin staat, ligt hij tussen `lo` en `hi`.',
    },
    {
      kind: 'code',
      title: 'Schrijf binair zoeken',
      body: 'Schrijf `binair_zoeken(lijst, x)`: de positie van `x` in de gesorteerde `lijst`, of `-1` als het er niet in staat. De laatste test telt hoe vaak je in de lijst kijkt. Lineair zoeken valt dus door de mand.',
      lang: 'python',
      starter: `def binair_zoeken(lijst, x):
    lo, hi = 0, len(lijst) - 1
    # zolang lo <= hi: kijk naar het midden en verklein het gebied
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
      hint: '`while lo <= hi:` met daarin `mid = (lo + hi) // 2` en drie gevallen: gevonden, te klein, te groot.',
      explain: 'In Python bestaat dit al als `bisect.bisect_left`. Maar het zelf foutloos kunnen schrijven is een klassieke sollicitatievraag, met reden.',
    },
  ],
};

const sorteren: Lesson = {
  id: 'al-sorteren',
  title: 'Sorteren',
  summary: 'Van insertion sort tot mergesort, en waarom $n \\log n$ de grens is.',
  minutes: 17,
  steps: [
    {
      kind: 'learn',
      title: 'Sorteren als kaarten in je hand',
      body: `Gesorteerde gegevens zijn veel handiger: je kunt er binair in zoeken. Hoe sorteer je?

Denk aan speelkaarten. Je pakt ze één voor één op en schuift elke nieuwe kaart op de juiste plek tussen de kaarten die je al hebt. Dat is **insertion sort**. Bekijk het hieronder, en let op het aantal vergelijkingen.`,
      widget: { type: 'sorter', props: { alg0: 'insertion', n0: 16 } },
    },
    {
      kind: 'learn',
      title: 'Hoe lang duurt het?',
      body: `In het slechtste geval staat de lijst precies omgekeerd. Dan moet elke nieuwe kaart helemaal naar voren: de tweede $1$ plek, de derde $2$ plekken, enzovoort. Samen

$$1 + 2 + \\cdots + (n - 1) = \\frac{n(n-1)}{2},$$

en dat is $O(n^2)$. Ook bubblesort en selection sort zijn in het slechtste geval kwadratisch.`,
    },
    {
      kind: 'choice',
      question: 'Wanneer is insertion sort juist heel snel?',
      options: [
        { text: 'Als de lijst al bijna gesorteerd is', correct: true, why: 'Elke kaart hoeft dan maar een paar plekken op te schuiven: bijna $O(n)$.' },
        { text: 'Als de lijst omgekeerd gesorteerd is', why: 'Dat is juist het slechtste geval: elke kaart moet helemaal naar voren.' },
        { text: 'Nooit', why: 'Python gebruikt insertion sort zelfs binnen zijn eigen sorteerfunctie, voor korte stukjes.' },
      ],
      explain: 'Het slechtste geval zegt niet alles: soms is een "langzaam" algoritme in de praktijk het snelst.',
    },
    {
      kind: 'learn',
      title: 'Verdeel en heers',
      body: `**Mergesort** (John von Neumann, $1945$) pakt het anders aan:

1. Splits de lijst in twee helften.
2. Sorteer elke helft, met mergesort zelf.
3. **Voeg** de twee gesorteerde helften samen.

Een lijst van één element is al gesorteerd. Daar stopt het splitsen.`,
      widget: { type: 'sorter', props: { alg0: 'merge', n0: 16 } },
    },
    {
      kind: 'learn',
      title: 'Samenvoegen',
      body: `Twee gesorteerde lijsten samenvoegen is makkelijk. Vergelijk steeds de **voorste** elementen en neem de kleinste:

$$[1, 4, 9] \\text{ en } [2, 3, 10] \\;\\to\\; [1, 2, 3, 4, 9, 10]$$

Eerst $1$ (tegen $2$), dan $2$ (tegen $4$), dan $3$, dan $4$, dan $9$. Als één lijst op is, plak je de rest van de andere erachter. Dat kost $O(n)$.`,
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
      explain: 'Eerst helemaal opsplitsen tot losse elementen, dan laag voor laag samenvoegen.',
    },
    {
      kind: 'learn',
      title: 'Waarom $n \\log n$?',
      body: `Een lijst van $n$ elementen kun je ongeveer $\\log_2 n$ keer halveren. Dat zijn de **niveaus** van mergesort.

Op elk niveau wordt elk element één keer meegenomen bij het samenvoegen: samen $n$ werk per niveau. In totaal dus $n \\cdot \\log_2 n$: $O(n \\log n)$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel niveaus van halveren heeft mergesort bij $1024$ elementen?',
      mode: 'number',
      answer: 10,
      explain: '$2^{10} = 1024$. Tien niveaus, met elk $1024$ werk: ongeveer $10\\,000$ stappen, tegen een half miljoen voor insertion sort in het slechtste geval.',
    },
    {
      kind: 'learn',
      title: 'Sneller kan niet',
      body: `Kan sorteren nog sneller? Niet als je alleen elementen met elkaar mag **vergelijken**.

Elke vergelijking is een ja/nee-vraag. Er zijn $n!$ mogelijke volgordes, en het algoritme moet ze allemaal kunnen onderscheiden. Met $k$ ja/nee-vragen onderscheid je hooguit $2^k$ gevallen. Je hebt dus minstens $\\log_2(n!)$ vergelijkingen nodig, en dat is ongeveer $n \\log_2 n$.

Mergesort is dus **optimaal**, op een constante na.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel vergelijkingen heb je in het slechtste geval minstens nodig om $3$ elementen te sorteren?',
      mode: 'number',
      answer: 3,
      explain: 'Er zijn $3! = 6$ volgordes. Met twee ja/nee-vragen onderscheid je er hooguit $2^2 = 4$. Met drie: $8$, genoeg.',
    },
    {
      kind: 'code',
      title: 'Samenvoegen',
      body: 'Schrijf `samenvoegen(a, b)`: voeg twee gesorteerde lijsten samen tot één gesorteerde lijst. Gebruik twee wijzers `i` en `j` voor de voorste elementen. Gebruik niet `sorted`.',
      lang: 'python',
      starter: `def samenvoegen(a, b):
    resultaat = []
    i = j = 0
    # neem steeds de kleinste van a[i] en b[j]
    return resultaat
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
`,
      tests: [
        { name: 'samenvoegen', code: 'assert_equal(samenvoegen([1, 4, 9], [2, 3, 10, 11]), [1, 2, 3, 4, 9, 10, 11])' },
        { name: 'met een lege lijst', code: 'assert_equal(samenvoegen([], [1, 2]), [1, 2])' },
        { name: 'met dubbelen', code: 'assert_equal(samenvoegen([1, 3], [1, 3]), [1, 1, 3, 3])' },
      ],
      hint: 'Een `while`-lus zolang beide lijsten nog iets hebben. Plak daarna de rest erachter met `extend(a[i:])` en `extend(b[j:])`.',
      explain: 'Na de lus is precies één van beide lijsten op. De rest van de andere is al gesorteerd en groter dan alles wat je hebt.',
    },
    {
      kind: 'code',
      title: 'Mergesort',
      body: 'Schrijf nu `mergesort(lijst)` met je `samenvoegen`: splits in twee helften, sorteer elke helft met `mergesort`, en voeg samen.',
      lang: 'python',
      starter: `def samenvoegen(a, b):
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
        { name: 'klein', code: 'assert_equal(mergesort([5, 2, 4, 1, 3]), [1, 2, 3, 4, 5])' },
        { name: 'met dubbelen', code: 'assert_equal(mergesort([3, 1, 3, 1, 2]), [1, 1, 2, 3, 3])' },
        { name: '20 000 willekeurige getallen', code: 'import random\nrandom.seed(1)\nxs = [random.randint(0, 10**6) for _ in range(20000)]\nassert mergesort(xs) == sorted(xs)' },
      ],
      hint: '`lijst[:midden]` is de linkerhelft, `lijst[midden:]` de rechterhelft.',
      explain: 'Door `<=` te gebruiken bij gelijke elementen is je mergesort **stabiel**: gelijke elementen houden hun onderlinge volgorde. Handig als je eerst op naam en daarna op leeftijd sorteert.',
    },
  ],
};

const recursie: Lesson = {
  id: 'al-recursie',
  title: 'Recursie',
  summary: 'Functies die zichzelf aanroepen: elegant, krachtig, en soms rampzalig traag.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een functie die zichzelf aanroept',
      body: `Een **recursieve** functie lost een probleem op met een kleinere versie van hetzelfde probleem. Zoals $4! = 4 \\cdot 3!$, en $3! = 3 \\cdot 2!$, enzovoort.

\`\`\`python
def faculteit(n):
    if n == 0:
        return 1
    return n * faculteit(n - 1)
\`\`\``,
    },
    {
      kind: 'learn',
      title: 'Twee onderdelen',
      body: `Elke recursie heeft twee delen:

- een **basisgeval** dat je direct beantwoordt: hier $0! = 1$;
- een **recursieve stap** die het probleem kleiner maakt: hier van $n$ naar $n - 1$.

De recursieve stap moet altijd dichter bij het basisgeval komen. Anders stopt het nooit.`,
    },
    {
      kind: 'input',
      question: 'Hoe vaak wordt `faculteit` in totaal aangeroepen als je `faculteit(4)` uitrekent?',
      mode: 'number',
      answer: 5,
      explain: '`faculteit(4)`, `faculteit(3)`, `faculteit(2)`, `faculteit(1)` en `faculteit(0)`. Bij $0$ stopt het.',
    },
    {
      kind: 'choice',
      question: 'Wat gebeurt er als je het basisgeval `if n == 0: return 1` weglaat?',
      options: [
        { text: 'De functie roept zichzelf eindeloos aan, tot Python stopt met een `RecursionError`', correct: true, why: 'Er is niets dat het afbreekt: $n$ wordt $-1, -2, \\ldots$ Python stopt na ongeveer $1000$ niveaus.' },
        { text: 'De functie geeft $0$ terug', why: 'Er is geen regel die iets teruggeeft zonder zichzelf weer aan te roepen.' },
        { text: 'Python vult zelf het basisgeval in', why: 'Python weet niet wat je bedoelt. Het basisgeval moet je zelf schrijven.' },
      ],
      explain: 'Begin bij recursie altijd met de vraag: wanneer stopt het?',
    },
    {
      kind: 'learn',
      title: 'De torens van Hanoi',
      body: `Drie pinnen. Op de eerste ligt een toren van $n$ schijven, van groot (onder) naar klein (boven). Verplaats de toren naar de derde pin. Je mag één schijf tegelijk verplaatsen, en nooit een grote schijf op een kleinere leggen.

Met $1$ schijf is het één zet. Met $2$: klein naar het midden, groot naar het doel, klein erop. Drie zetten.`,
    },
    {
      kind: 'learn',
      title: 'Recursief denken',
      body: `Voor $n$ schijven denk je zo:

1. Verplaats de bovenste $n - 1$ schijven naar de hulppin (recursief!).
2. Verplaats de grootste schijf naar het doel.
3. Verplaats de $n - 1$ schijven van de hulppin naar het doel (weer recursief).

Je hoeft niet te weten hoe stap 1 precies gaat. Je vertrouwt erop dat hetzelfde recept met minder schijven werkt.`,
    },
    {
      kind: 'input',
      question: 'Met $2$ schijven kost het $3$ zetten. Hoeveel zetten kost het met $3$ schijven?',
      mode: 'number',
      answer: 7,
      explain: '$3$ zetten voor de bovenste twee, $1$ voor de grootste, en weer $3$ voor de bovenste twee: $3 + 1 + 3 = 7$.',
    },
    {
      kind: 'learn',
      title: 'Een formule voor het aantal zetten',
      body: `Noem het aantal zetten voor $n$ schijven $Z(n)$. Uit het recept volgt

$$Z(n) = 2 \\cdot Z(n - 1) + 1, \\qquad Z(1) = 1.$$

Dat geeft $1, 3, 7, 15, \\ldots$ Herken je het patroon? Telkens één minder dan een macht van $2$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel zetten zijn er nodig voor $10$ schijven?',
      mode: 'number',
      answer: 1023,
      explain: '$Z(n) = 2^n - 1$, dus $Z(10) = 1023$. Een toren van $64$ schijven zou bij één zet per seconde zo\'n $585$ miljard jaar duren.',
    },
    {
      kind: 'code',
      title: 'Los Hanoi op',
      body: 'Schrijf `hanoi(n, van, naar, via)` die een lijst zetten `(van, naar)` teruggeeft. Volg het recept letterlijk. De tests controleren dat elke zet mag, en dat de toren aan het eind op de doelpin staat.',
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
      hint: 'Stap 1 is `hanoi(n - 1, van, via, naar)`: de hulppin wordt even het doel. Stap 3 is `hanoi(n - 1, via, naar, van)`.',
      explain: 'Drie regels code voor een puzzel waar je met de hand lang over doet. Dat is de kracht van recursie.',
    },
    {
      kind: 'learn',
      title: 'Wanneer recursie misgaat',
      body: `De Fibonaccigetallen zijn $0, 1, 1, 2, 3, 5, 8, \\ldots$: elk getal is de som van de twee ervoor. Letterlijk in code:

\`\`\`python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
\`\`\`

Kijk naar de boom van aanroepen. Hetzelfde werk wordt keer op keer gedaan.`,
      widget: { type: 'fibtree', props: { n0: 5 } },
    },
    {
      kind: 'input',
      question: 'Hoe vaak wordt `fib(2)` uitgerekend als je `fib(5)` aanroept?',
      mode: 'number',
      answer: 3,
      explain: 'Tel in de boom voor $n = 5$ de rode knopen: drie keer `fib(2)`. Alle drie doen precies hetzelfde werk.',
    },
    {
      kind: 'choice',
      question: 'Hoe groeit het aantal aanroepen van deze `fib(n)`?',
      options: [
        { text: 'Exponentieel, ongeveer als $1{,}618^n$', correct: true, why: 'Het aantal aanroepen groeit zelf als de Fibonaccigetallen, en dus met de gulden snede.' },
        { text: 'Lineair', why: 'Dan zou elke `fib(k)` maar één keer berekend worden. Dat is pas zo als je onthoudt wat je al weet.' },
        { text: 'Kwadratisch', why: 'Het is veel erger: `fib(50)` doet al meer dan $10^{10}$ aanroepen.' },
      ],
      explain: 'De oplossing: onthoud wat je al hebt uitgerekend. Dat idee heet **dynamisch programmeren**, en daarover gaat de volgende les.',
    },
  ],
};

const dp: Lesson = {
  id: 'al-dp',
  title: 'Dynamisch programmeren',
  summary: 'Grote problemen oplossen door deelantwoorden te onthouden.',
  minutes: 17,
  steps: [
    {
      kind: 'learn',
      title: 'Onthouden in plaats van herberekenen',
      body: `Sla elk antwoord op in een tabel, en kijk eerst daar voordat je gaat rekenen. Dat heet **memoïsatie**. In Python kost het één extra regel, \`@cache\`:

\`\`\`python
from functools import cache

@cache
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
\`\`\`

Zet in de figuur memoïsatie aan. Grijze knopen komen uit het geheugen.`,
      widget: { type: 'fibtree', props: { n0: 7 } },
    },
    {
      kind: 'choice',
      question: 'Met memoïsatie: hoe vaak wordt `fib(2)` echt uitgerekend als je `fib(50)` aanroept?',
      options: [
        { text: 'Eén keer', correct: true, why: 'Daarna staat het antwoord in de tabel.' },
        { text: 'Ongeveer $50$ keer', why: 'Het wordt wel vaker **gevraagd**, maar maar één keer berekend.' },
        { text: 'Meer dan een miljard keer', why: 'Dat is zonder memoïsatie.' },
      ],
      explain: 'Nu wordt elke `fib(k)` één keer berekend: $O(n)$ in plaats van $O(1{,}618^n)$.',
    },
    {
      kind: 'learn',
      title: 'Wisselgeld',
      body: `Je wilt een bedrag betalen met zo min mogelijk munten. Met euromunten werkt de **gretige** aanpak: neem steeds de grootste munt die nog past.

Maar stel dat de munten $1$, $3$ en $4$ zijn, en je moet $6$ betalen. Gretig: $4 + 1 + 1$, drie munten. Het kan met twee: $3 + 3$.`,
    },
    {
      kind: 'input',
      question: 'De munten zijn $1$, $5$ en $6$. Hoeveel munten heb je minimaal nodig voor $10$?',
      mode: 'number',
      answer: 2,
      explain: '$5 + 5$. De gretige aanpak pakt eerst de $6$ en heeft dan nog vier munten van $1$ nodig: vijf munten in totaal.',
    },
    {
      kind: 'learn',
      title: 'Een tabel van klein naar groot',
      body: `Laat $M(b)$ het minimale aantal munten voor bedrag $b$ zijn. De **laatste** munt is een van de munten $c$. Daarvoor heb je bedrag $b - c$ al zo goed mogelijk betaald:

$$\\begin{gathered} M(0) = 0, \\\\ M(b) = 1 + \\min_{c \\leq b} M(b - c). \\end{gathered}$$

Vul de tabel van klein naar groot. Met munten $1, 3, 4$:

| $b$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $M(b)$ | 0 | 1 | 2 | 1 | 1 | 2 | 2 |`,
    },
    {
      kind: 'input',
      question: 'Met munten $1, 3, 4$: wat is $M(10)$?',
      mode: 'number',
      answer: 3,
      hint: 'Ga door met de tabel tot $10$, of zoek een combinatie van drie munten.',
      explain: '$10 = 3 + 3 + 4$. Met twee munten lukt het niet: de grootste som is $4 + 4 = 8$.',
    },
    {
      kind: 'code',
      title: 'Minimaal wisselgeld',
      body: 'Schrijf `min_munten(munten, bedrag)`: het minimale aantal munten om `bedrag` precies te betalen, of `-1` als het niet kan. Vul een lijst `M` van lengte `bedrag + 1` van links naar rechts.',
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
      hint: 'Twee lussen in elkaar: over elk bedrag `b` van `1` tot en met `bedrag`, en daarbinnen over elke munt `c`.',
      explain: 'Het patroon van dynamisch programmeren: kies een deelprobleem, schrijf op hoe het van kleinere afhangt, en vul een tabel. Daarmee los je honderden problemen op.',
    },
    {
      kind: 'learn',
      title: 'Bewerkingsafstand',
      body: `Hoeveel letters moet je minimaal **invoegen**, **verwijderen** of **vervangen** om het ene woord in het andere te veranderen? Dat is de **Levenshtein-afstand**.

*kat* naar *kar* is $1$ (vervang de t). *kat* naar *kast* is ook $1$ (voeg een s in). Je spellingscontrole gebruikt dit om suggesties te doen, en biologen vergelijken er DNA mee.`,
    },
    {
      kind: 'input',
      question: 'Wat is de bewerkingsafstand tussen *kitten* en *sitting*?',
      mode: 'number',
      answer: 3,
      explain: '**k**itten → **s**itten (vervang), sitt**e**n → sitt**i**n (vervang), sittin → sittin**g** (voeg in). Met minder dan drie lukt het niet.',
    },
    {
      kind: 'learn',
      title: 'De tabel voor bewerkingsafstand',
      body: `Laat $D(i, j)$ de afstand zijn tussen de eerste $i$ letters van $a$ en de eerste $j$ letters van $b$. Kijk naar de laatste letters. Je kunt $a_i$ verwijderen, $b_j$ invoegen, of $a_i$ vervangen door $b_j$ (gratis als ze al gelijk zijn):

$$\\begin{aligned} &D(i, j) = \\\\ &\\quad \\min\\begin{cases} D(i - 1, j) + 1 \\\\ D(i, j - 1) + 1 \\\\ D(i - 1, j - 1) + [a_i \\neq b_j] \\end{cases} \\end{aligned}$$

Hier is $[a_i \\neq b_j]$ gelijk aan $1$ als de letters verschillen, en $0$ als ze gelijk zijn.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $D(i, 0)$: de afstand van de eerste $i$ letters van $a$ tot het lege woord?',
      options: [
        { text: '$i$', correct: true, why: 'Je moet alle $i$ letters verwijderen.' },
        { text: '$0$', why: 'Dat geldt alleen voor $i = 0$. Een woord met letters is niet gelijk aan het lege woord.' },
        { text: '$1$', why: 'Je verwijdert één letter per bewerking.' },
      ],
      explain: 'Zo vul je de eerste kolom: $D(i, 0) = i$. En de eerste rij: $D(0, j) = j$, door $j$ letters in te voegen.',
    },
    {
      kind: 'code',
      title: 'Levenshtein',
      body: 'Schrijf `afstand(a, b)` met een tabel `D` van $(|a| + 1) \\times (|b| + 1)$ getallen. Vul eerst de eerste kolom en rij, en daarna de rest met de formule.',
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
      hint: 'Let op de indices: letter $i$ van het woord is `a[i - 1]`, omdat rij $0$ van de tabel bij het lege begin hoort.',
      explain: 'In Python telt `True` als $1$ en `False` als $0$. Daarom kun je `(a[i - 1] != b[j - 1])` gewoon optellen.',
    },
  ],
};

const grafen: Lesson = {
  id: 'al-grafen',
  title: 'Grafen en zoeken',
  summary: 'Netwerken doorzoeken met BFS en DFS, en het kortste pad vinden.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Alles is een graaf',
      body: `Een **graaf** bestaat uit **knopen** en **kanten** die knopen verbinden.

Een wegennet is een graaf: steden zijn knopen, wegen zijn kanten. Net zo een sociaal netwerk (mensen en vriendschappen), het web (pagina's en links), of een puzzel (standen en zetten).`,
    },
    {
      kind: 'learn',
      title: 'Een graaf in code',
      body: `In code bewaar je een graaf meestal als **burenlijst**: voor elke knoop de knopen waarmee hij verbonden is.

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
      kind: 'input',
      question: 'Hoeveel kanten heeft deze graaf?',
      mode: 'number',
      answer: 5,
      explain: 'A–B, A–C, B–D, C–D en D–E. Elke kant staat twee keer in de burenlijst, bij beide uiteinden: de lijsten hebben samen $10$ namen.',
    },
    {
      kind: 'learn',
      title: 'Breedte eerst',
      body: `Gooi een steen in een vijver: de golf gaat in kringen naar buiten. Zo werkt **breedte eerst zoeken** (BFS): bezoek eerst alle buren van de start, dan hun buren, enzovoort.

BFS gebruikt een **wachtrij**: wie er het eerst in gaat, komt er het eerst uit. Zo worden knopen bezocht in volgorde van afstand tot de start.`,
    },
    {
      kind: 'learn',
      title: 'Diepte eerst',
      body: `**Diepte eerst zoeken** (DFS) werkt als een ontdekkingsreiziger in een doolhof: ga zo ver mogelijk één kant op, en keer pas terug als het niet verder kan.

Bekijk beide hieronder in een doolhof. Elk vakje is een knoop; aangrenzende open vakjes zijn verbonden.`,
      widget: { type: 'maze', props: { algo0: 'bfs' } },
    },
    {
      kind: 'choice',
      question: 'Welke garantie geeft BFS die DFS niet geeft?',
      options: [
        { text: 'Het eerste pad dat BFS naar het doel vindt, is een kortste pad', correct: true, why: 'BFS bezoekt knopen in volgorde van afstand: eerst alles op afstand $1$, dan $2$, …' },
        { text: 'BFS gebruikt altijd minder geheugen', why: 'Vaak juist meer: de wachtrij kan een hele golf knopen bevatten.' },
        { text: 'BFS vindt altijd een pad, DFS niet', why: 'Als er een pad is, vinden ze het allebei.' },
      ],
      explain: '"Kortste" betekent hier: het minste aantal kanten.',
    },
    {
      kind: 'input',
      question: 'In een leeg rooster van $5 \\times 5$ vakjes stap je horizontaal en verticaal. Hoeveel stappen kost het kortste pad van linksboven naar rechtsonder?',
      mode: 'number',
      answer: 8,
      explain: 'Vier stappen naar rechts en vier naar beneden, in welke volgorde dan ook. Er zijn zelfs $70$ verschillende kortste paden.',
    },
    {
      kind: 'learn',
      title: 'BFS stap voor stap',
      body: `Zo vind je met BFS de afstand van \`A\` tot elke knoop in de voorbeeldgraaf:

1. Zet \`A\` met afstand $0$ in de wachtrij.
2. Haal de voorste knoop eruit. Geef elke buur die je nog niet kende afstand "één meer", en zet hem achteraan.
3. Herhaal tot de wachtrij leeg is.

Dat geeft \`A\`: $0$, dan \`B\` en \`C\`: $1$, dan \`D\`: $2$, dan \`E\`: $3$.`,
    },
    {
      kind: 'choice',
      question: 'Waarom krijgt `D` afstand $2$, en niet $3$ via een omweg?',
      options: [
        { text: 'Een knoop krijgt zijn afstand de eerste keer dat je hem tegenkomt, en BFS komt hem eerst via de kortste route tegen', correct: true, why: 'Daarna sla je hem over: hij staat al in de lijst.' },
        { text: 'Omdat `D` toevallig vooraan in de lijst staat', why: 'De volgorde in de burenlijst bepaalt niet de afstand.' },
        { text: 'BFS berekent alle routes en kiest de kortste', why: 'Dat zou veel te veel werk zijn. BFS bekijkt elke knoop maar één keer.' },
      ],
      explain: 'Dat is het geheim van BFS: de wachtrij zorgt dat knopen dichtbij eerder aan de beurt zijn dan knopen ver weg.',
    },
    {
      kind: 'code',
      title: 'Kortste pad met BFS',
      body: 'Schrijf `afstand_bfs(graaf, start, doel)`: het minimale aantal kanten van `start` naar `doel`, of `-1` als er geen pad is. Gebruik `deque` als wachtrij (`popleft()` haalt de voorste eruit) en een dict met de afstand van elke bezochte knoop.',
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
      hint: '`while wachtrij:` met `knoop = wachtrij.popleft()`. Voeg elke nog niet bezochte buur toe met afstand één meer.',
      explain: 'BFS bekijkt elke knoop en elke kant hooguit één keer. Hebben de kanten verschillende lengtes, zoals wegen, dan heb je het algoritme van Dijkstra nodig: BFS met een wachtrij die op afstand sorteert.',
    },
  ],
};

export const algoritmen: Course = {
  id: 'algoritmen',
  track: 'code',
  title: 'Algoritmen',
  tagline: 'Hoe je problemen snel oplost, en bewijst dat het niet sneller kan.',
  description: 'Een goed algoritme maakt van een berekening van duizend jaar er een van een seconde; geen snellere computer kan dat. Je leert hoe je de snelheid van een algoritme meet met de O-notatie, en werkt de klassiekers zelf uit: binair zoeken, mergesort, recursie, dynamisch programmeren en breedte-eerst zoeken in grafen. Elke les eindigt met een implementatie die je zelf schrijft en die automatisch getest wordt.',
  level: 'midden',
  art: 'sort',
  prereq: ['python'],
  lessons: [complexiteit, zoeken, sorteren, recursie, dp, grafen],
  planned: [
    { title: 'Kortste paden: Dijkstra en A*', summary: 'Routeplanners en prioriteitswachtrijen.' },
    { title: 'Hashing', summary: 'Hoe een dictionary in constante tijd zoekt.' },
    { title: 'Gretige algoritmen en minimale opspannende bomen', summary: 'Wanneer de lokaal beste keuze ook globaal de beste is.' },
    { title: 'Stroomnetwerken', summary: 'Maximale stroom en minimale snede.' },
  ],
};
