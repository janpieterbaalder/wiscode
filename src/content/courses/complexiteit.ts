import type { Course, Lesson } from '../../types';

// Berekenbaarheid en P vs NP: turingmachines, het stopprobleem, P en NP, NP-volledigheid, en wat je dan toch kunt.

const turing: Lesson = {
  id: 'cp-turing',
  title: 'Turingmachines',
  summary: 'Het eenvoudigste model van een computer.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Wat is rekenen eigenlijk?',
      body: `In $1936$ bestond er nog geen computer zoals wij die kennen. Toch stelde Alan Turing, een twintiger uit Engeland, een vraag die daar alles mee te maken heeft: **wat kun je uitrekenen door alleen maar regels te volgen?**

Hij keek naar iemand die een lange som maakt op papier. Wat heeft die persoon nodig?

- **papier** met vakjes, zo veel als nodig;
- **ogen en een pen**, op één plek tegelijk;
- een **geheugensteuntje**: waar was ik mee bezig?

Meer niet. Van die drie dingen maakte hij een machine.`,
    },
    {
      kind: 'learn',
      title: 'De machine',
      body: `Deze machine telt $1$ op bij een getal van nullen en enen. Het rode woord is de **toestand**: waar ze mee bezig is.

Bij elke stap kijkt ze naar twee dingen: haar toestand, en het teken onder de pijl. Dan zoekt ze de regel die daarbij past. Die zegt wat ze moet **schrijven**, welke kant ze op **gaat**, en wat de **nieuwe toestand** is.

Druk eerst een paar keer op "Een stap", en laat haar dan lopen.`,
      widget: { type: 'turing', props: { m0: 'plus1' } },
    },
    {
      kind: 'input',
      question: 'Zet `101001` op de strip, en laat de machine lopen. Wat staat er aan het eind?',
      widget: { type: 'turing', props: { m0: 'plus1' } },
      mode: 'text',
      answer: ['101010'],
      explain: '`101001` is $41$, en `101010` is $42$. De machine weet niet wat een getal is. Ze volgt regels, en het klopt.',
    },
    {
      kind: 'choice',
      question: 'In de toestand `tel` maakt de machine van een `1` een `0`, en gaat ze naar links. Waar ken je dat van?',
      options: [
        { text: 'Van het onthouden bij optellen: $9 + 1$ wordt $0$, en je neemt er één mee', correct: true, why: 'In het tweetallig stelsel is `1` het hoogste cijfer. Dus `1 + 1` wordt `0`, en één gaat mee naar links.' },
        { text: 'Van aftrekken: er gaat iets af', why: 'Er verdwijnt niets. De één verhuist naar het volgende vakje.' },
        { text: 'Nergens van, het is toeval', why: 'Elke regel is met een reden gekozen.' },
      ],
      explain: 'Het "één onthouden" zit niet in een apart geheugen. Het zit in de **toestand** zelf: zolang ze `tel` heet, heeft ze er nog één te goed.',
    },
    {
      kind: 'code',
      title: 'Bouw de machine',
      body: `Schrijf \`draai(regels, invoer, toestand)\`. Een regel zoek je op met \`regels[toestand, teken]\`. Je krijgt dan drie dingen: wat je schrijft, de stap ($-1$, $0$ of $1$), en de nieuwe toestand.

Ga door tot de toestand \`"klaar"\`, \`"ja"\` of \`"nee"\` is. Geef de toestand en de tekst op de strip. Een leeg vakje is \`"_"\`.`,
      lang: 'python',
      starter: `def draai(regels, invoer, toestand):
    strip = dict(enumerate(invoer))
    plek = 0
    teken = strip.get(plek, "_")
    # herhaal: regel opzoeken, schrijven, opschuiven

    tekst = "".join(strip[i] for i in sorted(strip))
    return toestand, tekst.strip("_")

plus1 = {
    ("zoek", "0"): ("0", 1, "zoek"),
    ("zoek", "1"): ("1", 1, "zoek"),
    ("zoek", "_"): ("_", -1, "tel"),
    ("tel", "1"): ("0", -1, "tel"),
    ("tel", "0"): ("1", 0, "klaar"),
    ("tel", "_"): ("1", 0, "klaar"),
}
print(draai(plus1, "1011", "zoek"))
`,
      solution: `def draai(regels, invoer, toestand):
    strip = dict(enumerate(invoer))
    plek = 0
    while toestand not in ("klaar", "ja", "nee"):
        teken = strip.get(plek, "_")
        schrijf, stap, toestand = regels[toestand, teken]
        strip[plek] = schrijf
        plek += stap

    tekst = "".join(strip[i] for i in sorted(strip))
    return toestand, tekst.strip("_")

plus1 = {
    ("zoek", "0"): ("0", 1, "zoek"),
    ("zoek", "1"): ("1", 1, "zoek"),
    ("zoek", "_"): ("_", -1, "tel"),
    ("tel", "1"): ("0", -1, "tel"),
    ("tel", "0"): ("1", 0, "klaar"),
    ("tel", "_"): ("1", 0, "klaar"),
}
print(draai(plus1, "1011", "zoek"))
`,
      tests: [
        { name: 'plus één', code: 'assert_equal(draai(plus1, "1011", "zoek"), ("klaar", "1100"))' },
        { name: 'de strip groeit naar links', code: 'assert_equal(draai(plus1, "111", "zoek"), ("klaar", "1000"))' },
        { name: 'een andere machine', code: 'om = {("a", "0"): ("1", 1, "a"), ("a", "1"): ("0", 1, "a"), ("a", "_"): ("_", 0, "klaar")}\nassert_equal(draai(om, "10110", "a"), ("klaar", "01001"))' },
      ],
      hint: 'Gebruik `while toestand not in ("klaar", "ja", "nee"):`. In de lus: teken lezen, regel opzoeken, schrijven, en `plek += stap`.',
      explain: 'De strip is een dictionary. Zo kan hij naar beide kanten eindeloos doorlopen, zonder dat we vooraf vakjes klaarleggen.',
    },
    {
      kind: 'learn',
      title: 'Een lastiger klus',
      body: `Een **spiegelwoord** lees je van voor naar achter hetzelfde als van achter naar voor, zoals \`abba\`. Hoe controleer je dat, als je maar één letter tegelijk ziet?

Deze machine doet het zo: onthoud de eerste letter en gum hem uit. Loop helemaal naar het eind. Staat daar dezelfde? Gum die ook uit, en loop terug.

Hoe onthoudt ze die letter? Weer met de toestand: \`heb a\` of \`heb b\`.`,
      widget: { type: 'turing', props: { m0: 'palindroom' } },
    },
    {
      kind: 'choice',
      question: 'Bij `abba` ($4$ letters) kost het $15$ stappen, bij `abbaabba` ($8$ letters) $45$. Hoe gaat dat verder bij heel lange woorden, als je de lengte verdubbelt?',
      options: [
        { text: 'Bijna $4$ keer zo veel stappen', correct: true, why: 'Voor elk paar letters loopt ze het hele woord door. Twee keer zo veel paren, en elke keer twee keer zo ver.' },
        { text: '$2$ keer zo veel stappen', why: 'Dan zou ze het woord maar een paar keer hoeven langs te lopen. Maar ze loopt heen en weer voor elke letter.' },
        { text: 'Elke letter erbij verdubbelt het aantal', why: 'Zo erg is het niet. Dat zou bij $8$ letters al $240$ zijn.' },
      ],
      explain: 'Precies is het $\\frac{(n+1)(n+2)}{2}$, dus bij $16$ letters $153$. Onhandig, maar het **lukt**. Dat is waar het Turing om ging.',
    },
    {
      kind: 'code',
      title: 'Schrijf zelf de regels',
      body: `Maak een machine die \`"ja"\` zegt als er een **even** aantal enen op de strip staat, en anders \`"nee"\`. Dus \`"0110"\` geeft ja, en \`"0100"\` geeft nee.

Je hebt twee toestanden nodig: \`even\` en \`oneven\`. De eerste twee regels staan er al. Nul enen is ook even.`,
      lang: 'python',
      starter: `def draai(regels, invoer, toestand):
    strip, plek = dict(enumerate(invoer)), 0
    while toestand not in ("ja", "nee"):
        teken = strip.get(plek, "_")
        if (toestand, teken) not in regels:
            return f"geen regel voor {toestand} en {teken}"
        strip[plek], stap, toestand = regels[toestand, teken]
        plek += stap
    return toestand

regels = {
    ("even", "0"): ("0", 1, "even"),
    ("even", "1"): ("1", 1, "oneven"),
}
print(draai(regels, "0110", "even"))
`,
      solution: `def draai(regels, invoer, toestand):
    strip, plek = dict(enumerate(invoer)), 0
    while toestand not in ("ja", "nee"):
        teken = strip.get(plek, "_")
        if (toestand, teken) not in regels:
            return f"geen regel voor {toestand} en {teken}"
        strip[plek], stap, toestand = regels[toestand, teken]
        plek += stap
    return toestand

regels = {
    ("even", "0"): ("0", 1, "even"),
    ("even", "1"): ("1", 1, "oneven"),
    ("oneven", "0"): ("0", 1, "oneven"),
    ("oneven", "1"): ("1", 1, "even"),
    ("even", "_"): ("_", 0, "ja"),
    ("oneven", "_"): ("_", 0, "nee"),
}
print(draai(regels, "0110", "even"))
`,
      tests: [
        { name: 'even', code: 'assert_equal([draai(regels, s, "even") for s in ("0110", "11", "1010101")], ["ja", "ja", "ja"])' },
        { name: 'oneven', code: 'assert_equal([draai(regels, s, "even") for s in ("0100", "1", "10011")], ["nee", "nee", "nee"])' },
        { name: 'geen enen', code: 'assert_equal([draai(regels, "000", "even"), draai(regels, "", "even")], ["ja", "ja"])' },
      ],
      hint: 'In `oneven` doet een `1` je terugspringen naar `even`. Bij het lege vakje `"_"` ben je aan het eind: zeg dan ja of nee.',
      explain: 'De machine telt niet hoeveel enen er zijn. Dat kan ze niet onthouden. Even of oneven is genoeg.',
    },
    {
      kind: 'learn',
      title: 'Eén machine voor alles',
      body: `Tot nu toe kreeg elke klus een eigen machine. Turing zag iets beters.

De regels van een machine kun je opschrijven, als **tekst**. En tekst kun je op een strip zetten. Dus kun je één machine bouwen die eerst de regels van een ándere machine leest, en die dan precies uitvoert.

Dat is de **universele machine**. Jouw functie \`draai\` is er een: de regels zijn gewoon invoer.

Hier begint het idee van **software**. Je hoeft geen nieuw apparaat te kopen voor een nieuwe klus. Je geeft hetzelfde apparaat een andere tekst.`,
    },
    {
      kind: 'choice',
      question: 'Welk ding in huis lijkt het meest op een universele machine?',
      options: [
        { text: 'Een telefoon', correct: true, why: 'Nieuwe app erop, en hij kan iets wat hij gisteren niet kon. Het apparaat is hetzelfde gebleven.' },
        { text: 'Een broodrooster', why: 'Die kan één ding. Je kunt er geen programma in stoppen.' },
        { text: 'Een rekenliniaal', why: 'Die werkt altijd op dezelfde manier. Wat hij doet, zit vast in de vorm.' },
      ],
      explain: 'Voor Turing leek het vanzelfsprekend dat je voor elke klus een ander apparaat nodig had.',
    },
    {
      kind: 'learn',
      title: 'Meer kan niet',
      body: `Zou een slimmere machine méér kunnen uitrekenen? Met twee strips, een groter alfabet, of echte chips?

Mensen hebben tientallen andere ontwerpen bedacht. Allemaal bleken ze **precies hetzelfde** te kunnen. Soms sneller, nooit meer. Ook een quantumcomputer kan niets uitrekenen wat deze strip niet kan.

De **stelling van Church en Turing** zegt daarom: alles wat je met regels kunt uitrekenen, kan een turingmachine ook. Je kunt dat niet bewijzen, want "met regels uitrekenen" is geen wiskundig begrip. Maar in negentig jaar heeft niemand een tegenvoorbeeld gevonden.`,
    },
    {
      kind: 'choice',
      question: 'Wie kan er **meer** uitrekenen: jouw computer, of een turingmachine?',
      options: [
        { text: 'De turingmachine, want haar strip raakt nooit op', correct: true, why: 'Jouw computer is onvoorstelbaar veel sneller. Maar zijn geheugen is een keer vol.' },
        { text: 'Mijn computer, want die is veel sneller', why: 'Snelheid bepaalt hoe **lang** iets duurt, niet of het **kan**.' },
        { text: 'Mijn computer, want die kan ook filmpjes afspelen', why: 'Een filmpje is een rij getallen. Die kan de strip ook uitrekenen, met heel veel geduld.' },
      ],
      explain: 'Als we straks bewijzen dat een turingmachine iets **niet** kan, dan geldt dat dus voor elke computer. Daarom is dit simpele ding zo nuttig.',
    },
    {
      kind: 'learn',
      title: 'IJverige bevers',
      body: `Een spelletje van Tibor Radó, uit $1962$. Je krijgt een lege strip en een machine met maar een paar toestanden. Ze moet ooit **stoppen**. Hoe lang kun je haar laten doorlopen?

Hier zijn de winnaars voor $2$, $3$ en $4$ toestanden. Kijk hoe grillig ze bewegen, met zo weinig regels.`,
      widget: { type: 'turing', props: { m0: 'bever2', ms: ['bever2', 'bever3', 'bever4'] } },
    },
    {
      kind: 'input',
      question: 'Hoeveel stappen doet de winnaar met $3$ toestanden?',
      widget: { type: 'turing', props: { m0: 'bever3' } },
      mode: 'number',
      answer: 21,
      explain: 'Bij $4$ toestanden zijn het er $107$. En bij $5$? Die machine werd in $1989$ gevonden, en loopt $47\\,176\\,870$ stappen. Pas in $2024$ werd bewezen dat het niet langer kan. In de volgende les zie je waarom dat zo moeilijk was.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **turingmachine** heeft een eindeloze strip, een kop, een toestand en een lijst regels.
- Ze onthoudt alleen haar **toestand**. De rest staat op de strip.
- Een **universele machine** leest de regels van een andere machine. Dat is wat een computer doet.
- Alles wat met regels uit te rekenen is, kan zij ook. Geen enkel ander ontwerp kan meer.`,
    },
  ],
};

const stopprobleem: Lesson = {
  id: 'cp-stopprobleem',
  title: 'Het stopprobleem',
  summary: 'Een bewijs dat sommige vragen onbeslisbaar zijn.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Bezig, of vastgelopen?',
      body: `Je kent het draaiende rondje. Is het programma nog bezig? Of blijft het eeuwig draaien?

Het zou zo handig zijn: een hulpje dat naar een programma kijkt, en zegt of het ooit klaar komt. Niet door het uit te voeren, want dan zit je zelf ook te wachten. Gewoon door goed te **lezen**.

In deze les bewijzen we dat zo'n hulpje niet kan bestaan. Niet "nog niet". Nooit.`,
    },
    {
      kind: 'choice',
      question: 'Eerst een makkelijke. Stopt dit programma?',
      body: `\`\`\`python
n = 10
while n != 0:
    n = n - 3
\`\`\``,
      options: [
        { text: 'Nee', correct: true, why: '$10, 7, 4, 1, -2, -5, \\ldots$ Het springt over de nul heen, en komt nooit meer terug.' },
        { text: 'Ja', why: 'Loop het eens na. Komt `n` ooit precies op $0$?' },
      ],
      explain: 'Dit konden wij zien. Dus waarom zou een slim programma dat niet altijd kunnen? Kijk naar het volgende.',
    },
    {
      kind: 'learn',
      title: 'Tien regels, een groot raadsel',
      body: `Dit programma loopt langs de even getallen: $4, 6, 8, 10, \\ldots$ Het stopt bij het eerste getal dat **niet** de som van twee priemgetallen is.

\`\`\`python
n = 4
while som_van_twee_priemen(n):
    n = n + 2
\`\`\`

$4 = 2 + 2$, $6 = 3 + 3$, $8 = 3 + 5$, $10 = 5 + 5$. Het blijft maar goed gaan.

In $1742$ schreven Christian Goldbach en Leonhard Euler elkaar over het vermoeden dat het **altijd** goed gaat. Niemand heeft dat ooit bewezen, en niemand heeft een uitzondering gevonden. Het is nagegaan tot voorbij de $4 \\cdot 10^{18}$.`,
    },
    {
      kind: 'choice',
      question: 'Stel dat er een hulpje bestaat dat van elk programma kan zeggen of het stopt. Wat zou je dan weten over het raadsel van Goldbach?',
      options: [
        { text: 'Het antwoord, meteen', correct: true, why: 'Zegt het hulpje "stopt nooit", dan had Goldbach gelijk. Zegt het "stopt", dan bestaat er een uitzondering.' },
        { text: 'Niets, het gaat over iets anders', why: 'Kijk goed: het programma stopt alleen als er een uitzondering is.' },
        { text: 'Alleen iets over kleine getallen', why: 'Het hulpje kijkt naar het hele programma. Dat loopt langs alle even getallen.' },
      ],
      explain: 'Eén hulpje, en bergen open vragen uit de wiskunde zijn in één klap beantwoord. Dat klinkt te mooi. Dat is het ook.',
    },
    {
      kind: 'code',
      title: 'Zoek mee',
      body: 'Schrijf `som_van_twee_priemen(n)`: is er een priemgetal `p` waarvoor `n - p` ook priem is? De functie `priem` staat klaar.',
      lang: 'python',
      starter: `def priem(n):
    return n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))

def som_van_twee_priemen(n):
    return priem(n)

n = 4
while n < 1000 and som_van_twee_priemen(n):
    n = n + 2
print("gekomen tot", n)
`,
      solution: `def priem(n):
    return n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))

def som_van_twee_priemen(n):
    return any(priem(p) and priem(n - p) for p in range(2, n - 1))

n = 4
while n < 1000 and som_van_twee_priemen(n):
    n = n + 2
print("gekomen tot", n)
`,
      tests: [
        { name: 'kleine getallen', code: 'assert_equal([som_van_twee_priemen(n) for n in (4, 6, 8, 9, 10)], [True] * 5)' },
        { name: 'het kan niet altijd', code: 'assert_equal([som_van_twee_priemen(n) for n in (2, 3, 11, 17, 27)], [False] * 5)' },
        { name: 'alle even getallen tot 1000', code: 'assert all(som_van_twee_priemen(n) for n in range(4, 1001, 2))' },
      ],
      hint: 'Probeer elke `p` van `2` tot en met `n - 2`, en gebruik `any(...)`.',
      explain: 'Voor **oneven** getallen gaat het wel eens mis, zoals bij $11$ en $27$. Bij even getallen nog nooit.',
    },
    {
      kind: 'learn',
      title: 'Programma\'s die programma\'s lezen',
      body: `Nog één ding voor het bewijs. Een programma is tekst. En tekst kun je aan een programma geven. Dat gebeurt de hele dag: een editor kleurt code, een vertaler vertaalt code.

Je kunt een programma zelfs zijn **eigen** tekst geven. Dat voelt vreemd, maar er is niets mis mee. Een programma dat letters telt, kan ook zijn eigen letters tellen.

We geven het hulpje dus twee dingen: een programma $P$ en een invoer $x$. Het antwoord is: stopt $P$ op $x$, of niet?`,
    },
    {
      kind: 'learn',
      title: 'De grote tabel',
      body: `Zet alle programma's onder elkaar. Zet hun teksten nog eens naast elkaar, nu als invoer. Zou het hulpje bestaan, dan kon het deze hele tabel invullen.

Kijk nu naar de rode vakjes: elk programma, losgelaten op **zijn eigen tekst**. De onderste rij, **dwars**, doet daar precies het tegenovergestelde.

Probeer dwars een plek in de tabel te geven.`,
      widget: { type: 'stoptafel', props: {} },
    },
    {
      kind: 'choice',
      question: 'Waarom kan **dwars** nooit gelijk zijn aan rij C?',
      widget: { type: 'stoptafel', props: {} },
      options: [
        { text: 'Op plek C doet hij precies het omgekeerde van rij C', correct: true, why: 'En hetzelfde geldt voor elke andere rij. Er is altijd één plek waar het botst.' },
        { text: 'Omdat rij C toevallig anders is ingevuld', why: 'Verander rij C maar in wat je wilt. Dwars verandert mee.' },
        { text: 'Omdat de tabel te klein is', why: 'Ook met oneindig veel rijen botst elke rij op haar eigen plek.' },
      ],
      explain: 'Dit is de diagonaaltruc van Cantor, die liet zien dat niet alle oneindigheden even groot zijn.',
    },
    {
      kind: 'learn',
      title: 'Dwars is te programmeren',
      body: `Een rij die niet in de tabel past, is op zich niet erg. Misschien is er gewoon geen programma dat zich zo gedraagt?

Maar met het hulpje erbij is er wél zo'n programma. Kijk maar:

\`\`\`python
def dwars(p):
    if stopt(p, p):
        while True:
            pass
\`\`\`

Zegt \`stopt\` dat \`p\` op zichzelf stopt? Dan gaan wij eeuwig door. Zegt het van niet? Dan stoppen wij meteen.

Dwars **is** dus een programma. Dan hoort het in de tabel te staan. En net zagen we dat dat niet kan.`,
    },
    {
      kind: 'order',
      question: 'Zet het bewijs in de goede volgorde.',
      items: ['Stel dat `stopt` bestaat, en altijd gelijk heeft', 'Dan kunnen we er `dwars` mee bouwen', 'Laat `dwars` los op zijn eigen tekst', 'Stopt hij, dan stopt hij niet. Stopt hij niet, dan stopt hij', 'Dat kan niet, dus `stopt` bestaat niet'],
      explain: 'Turing bewees dit in $1936$. Er was nog geen computer om vast te laten lopen.',
    },
    {
      kind: 'learn',
      title: 'Maar je kunt het toch proberen?',
      body: `Zeker. Voer het programma uit en wacht. Stopt het, dan weet je zeker: **ja, het stopt**.

Maar wat als het na een uur nog loopt? Misschien stopt het over een minuut. Misschien nooit. Je weet nog steeds **niets**.

"Ja" kun je dus altijd ontdekken. "Nee" niet altijd. Zo'n vraag heet **half beslisbaar**.

Soms heb je geluk. Komt een programma precies terug in een situatie waarin het al eens was? Dan doet het daarna weer hetzelfde, en weer, en weer. Dan weet je zeker dat het nooit stopt.`,
    },
    {
      kind: 'code',
      title: 'Drie antwoorden',
      body: `Schrijf \`lot(stap, begin, grens)\`. De functie \`stap\` maakt van een situatie de volgende, of \`None\` als het programma klaar is.

Geef \`"stopt"\` als je \`None\` tegenkomt. Geef \`"lus"\` als een situatie terugkomt. Weet je het na \`grens\` stappen nog niet, zeg dan eerlijk \`"onbekend"\`.`,
      lang: 'python',
      starter: `def lot(stap, begin, grens):
    x = begin
    for _ in range(grens):
        x = stap(x)
        if x is None:
            return "stopt"
    return "onbekend"

print(lot(lambda n: n - 1 if n > 0 else None, 5, 100))
print(lot(lambda n: n * 2 % 10, 1, 100))
print(lot(lambda n: n + 1, 1, 100))
`,
      solution: `def lot(stap, begin, grens):
    x = begin
    gezien = {x}
    for _ in range(grens):
        x = stap(x)
        if x is None:
            return "stopt"
        if x in gezien:
            return "lus"
        gezien.add(x)
    return "onbekend"

print(lot(lambda n: n - 1 if n > 0 else None, 5, 100))
print(lot(lambda n: n * 2 % 10, 1, 100))
print(lot(lambda n: n + 1, 1, 100))
`,
      tests: [
        { name: 'stopt', code: 'assert_equal(lot(lambda n: n - 1 if n > 0 else None, 5, 100), "stopt")' },
        { name: 'een rondje', code: 'assert_equal(lot(lambda n: n * 2 % 10, 1, 100), "lus")\nassert_equal(lot(lambda n: n, 3, 100), "lus")' },
        { name: 'eerlijk zijn', code: 'assert_equal(lot(lambda n: n + 1, 1, 100), "onbekend")\nassert_equal(lot(lambda n: n - 1 if n > 0 else None, 500, 100), "onbekend")' },
      ],
      hint: 'Houd een verzameling `gezien` bij. Zit de nieuwe `x` er al in? Dan is het een lus.',
      explain: 'Bij `n + 1` zie **jij** meteen dat het nooit stopt. Je kunt daar een regel voor toevoegen. Maar het bewijs zegt: hoeveel regels je ook toevoegt, er blijven altijd programma\'s over waarbij je "onbekend" moet zeggen.',
    },
    {
      kind: 'learn',
      title: 'Het besmet alles',
      body: `Een andere vraag dan: **toont dit programma ooit het woord "hallo"?** Dat klinkt veel makkelijker.

Stel dat je dat altijd kon zeggen. Neem dan een willekeurig programma. Haal alles weg wat het toont, en plak er één regel achter: \`print("hallo")\`.

Wanneer toont dit nieuwe programma "hallo"? Precies als het oude **stopt**. Dus had je het stopprobleem opgelost! En dat kan niet. Dus kan dit ook niet.

Dat heet een **reductie**: als je het ene kon, kon je ook het andere.`,
    },
    {
      kind: 'choice',
      multi: true,
      question: 'Welke vragen kun je **wel** altijd beantwoorden, voor elk programma?',
      options: [
        { text: 'Heeft dit programma meer dan $100$ regels?', correct: true, why: 'Dat gaat over de **tekst**. Gewoon tellen.' },
        { text: 'Stopt dit programma binnen $1000$ stappen?', correct: true, why: 'Voer het uit, en tel tot $1000$. Dan weet je het zeker.' },
        { text: 'Doen deze twee programma\'s altijd hetzelfde?', why: 'Vergelijk een programma met `while True: pass`. Dan heb je weer het stopprobleem.' },
        { text: 'Wordt regel $12$ ooit uitgevoerd?', why: 'Zet op regel $12$ het einde van een programma, en je vraagt of het stopt.' },
      ],
      explain: 'De **stelling van Rice** uit de jaren vijftig zegt: elke echte vraag over wat een programma **doet**, in alle gevallen, is onbeslisbaar. Vragen over hoe het eruitziet mogen wel.',
    },
    {
      kind: 'learn',
      title: 'Wat betekent dat voor jou?',
      body: `Er bestaat dus geen perfecte foutenzoeker. En geen perfecte virusscanner. Dat ligt niet aan de makers.

Toch bestaan er goede. Hoe kan dat? Ze mogen **"weet ik niet"** zeggen. Of ze zijn te streng: een typecontrole keurt soms een programma af dat best goed was gegaan.

Voor één bepaald programma kun je vaak prima bewijzen dat het stopt. Wat niet kan, is één methode die het voor **alle** programma's doet.`,
    },
    {
      kind: 'learn',
      title: 'Terug naar de bevers',
      body: `De langstlopende machine met $5$ toestanden doet $47\\,176\\,870$ stappen. Stel dat iemand voor **elk** aantal toestanden zo'n getal kon uitrekenen.

Dan was het stopprobleem opgelost! Je laat een machine gewoon zo lang lopen. Is ze dan nog bezig, dan stopt ze nooit.

Dus kan geen enkel programma die getallen uitrekenen. Ze groeien harder dan alles wat te berekenen is. Bij $6$ toestanden is het al meer dan

$$10^{10^{10^{\\cdot^{\\cdot^{\\cdot}}}}}$$

met vijftien tienen op elkaar.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Geen enkel programma kan van **elk** programma zeggen of het stopt.
- Het bewijs: bouw er **dwars** mee, dat het tegenovergestelde doet van wat er voorspeld wordt.
- "Ja, het stopt" kun je ontdekken door te wachten. "Nee" niet altijd.
- Met een **reductie** laat je zien dat andere vragen net zo onmogelijk zijn.
- In de praktijk helpt het om "weet ik niet" te mogen zeggen.`,
    },
  ],
};

const pnp: Lesson = {
  id: 'cp-p-en-np',
  title: 'De klassen P en NP',
  summary: 'Snel oplossen tegenover snel controleren.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Kan het, of kan het op tijd?',
      body: `Sommige vragen kan geen computer beantwoorden. Die hebben we gehad. Nu de rest: vragen die **wel** kunnen.

Alleen, wat heb je aan een antwoord dat pas over een miljard jaar klaar is? Vanaf nu letten we dus op **tijd**.

En dan valt iets op. Denk aan een legpuzzel. Hem leggen kost je een middag. Kijken of hij goed ligt kost een seconde. Bij een sudoku is het net zo. Is dat altijd zo, dat **zoeken** moeilijker is dan **nakijken**?`,
    },
    {
      kind: 'learn',
      title: 'Zoeken en nakijken',
      body: `Kies een paar getallen die samen precies $62$ zijn. Probeer het eerst zelf.

Laat daarna de computer alles proberen. Let op het verschil: het **vinden** kost moeite. Maar staat het antwoord er, dan hoef je alleen nog op te tellen.`,
      widget: { type: 'deelsom', props: {} },
    },
    {
      kind: 'input',
      question: 'Er zijn $6$ getallen, en elk getal doet mee of niet. Hoeveel mogelijkheden zijn er samen (ook "niets" telt mee)?',
      mode: 'number',
      answer: 64,
      explain: '$2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 2^6 = 64$. Met elk getal erbij verdubbelt het.',
    },
    {
      kind: 'learn',
      title: 'Verdubbelen loopt uit de hand',
      body: `Neem een computer die een **miljard** mogelijkheden per seconde probeert. Hoe lang duurt het om alles te proberen?

| getallen | mogelijkheden | tijd |
| --- | --- | --- |
| $30$ | $2^{30}$ | $1$ seconde |
| $50$ | $2^{50}$ | $13$ dagen |
| $60$ | $2^{60}$ | $37$ jaar |
| $100$ | $2^{100}$ | bijna $3000$ keer zo lang als het heelal bestaat |

Een computer die duizend keer zo snel is, helpt nauwelijks. Daarmee kun je in dezelfde tijd maar $10$ getallen meer aan.`,
    },
    {
      kind: 'input',
      question: 'Bij $50$ getallen duurt het $13$ dagen. Hoeveel dagen duurt het bij $53$ getallen?',
      mode: 'number',
      answer: 104,
      tolerance: 0.01,
      explain: 'Drie getallen erbij is drie keer verdubbelen: $13 \\cdot 8 = 104$ dagen.',
    },
    {
      kind: 'learn',
      title: 'Wat noemen we snel?',
      body: `Er zijn grofweg twee soorten groei. Maak de invoer **twee keer zo groot**, en kijk wat er gebeurt:

- Bij $n^2$ stappen wordt het $4$ keer zo veel werk. Bij $n^3$ wordt het $8$ keer zo veel. Vervelend, maar te doen.
- Bij $2^n$ stappen wordt het aantal stappen **in het kwadraat** gedaan. Van duizend naar een miljoen, en dan naar een biljoen.

De eerste soort heet **polynomiaal**: $n$, $n^2$, $n^3$, enzovoort. Dat noemen we hier "snel". De vragen die zo op te lossen zijn, vormen samen de klasse **P**.`,
    },
    {
      kind: 'choice',
      multi: true,
      question: 'Welke aantallen stappen zijn polynomiaal, dus "snel"?',
      options: [
        { text: '$5n^2 + 100$', correct: true, why: 'Gewoon een kwadraat, met wat erbij.' },
        { text: '$n \\log n$', correct: true, why: 'Dat blijft onder $n^2$.' },
        { text: '$2^n$', why: 'De $n$ staat **boven**. Eén erbij is al een verdubbeling.' },
        { text: '$n!$', why: 'Nog erger dan $2^n$. Zo veel volgordes hebben $n$ dingen.' },
      ],
      explain: 'Kijk waar de $n$ staat. Onderaan is goed, als exponent is slecht. Streng genomen hoort $n^{100}$ ook bij P, al heb je daar niets aan. In de praktijk zijn de machten meestal klein.',
    },
    {
      kind: 'learn',
      title: 'Vragen met ja of nee',
      body: `Om eerlijk te vergelijken, maken we van alles een vraag met **ja** of **nee**:

- "Kun je met deze getallen precies $62$ maken?"
- "Bestaat er een rondreis korter dan $500$ km?"
- "Kun je deze kaart kleuren met $3$ kleuren?"

Dat lijkt flauw, want je wilt de rondreis zelf hebben. Maar kun je die ja-of-neevraag snel beantwoorden, dan vind je de rest meestal ook snel. Je vraagt gewoon steeds door: korter dan $400$? Dan $300$?`,
    },
    {
      kind: 'learn',
      title: 'NP: snel na te kijken',
      body: `Stel dat het antwoord **ja** is. Kan iemand jou daar dan snel van overtuigen?

Bij de getallen wel: hij wijst er een paar aan, en jij telt op. Bij de kaart ook: hij laat de kleuring zien, en jij kijkt alle grenzen na. Wat hij laat zien heet een **bewijsje**.

Alle vragen waarbij elk "ja" zo'n bewijsje heeft dat je **snel** kunt nakijken, vormen samen de klasse **NP**.

Hoe je aan dat bewijsje komt, doet er niet toe. Desnoods is het gegokt.`,
    },
    {
      kind: 'choice',
      question: 'Waar staat de N in NP voor?',
      options: [
        { text: 'Voor een machine die altijd goed gokt (*nondeterministisch*)', correct: true, why: 'Die gokt het bewijsje, en kijkt het na in polynomiale tijd.' },
        { text: 'Voor "niet polynomiaal"', why: 'Dit is de bekendste vergissing van dit vak. Sorteren zit óók in NP, en dat kan heel snel.' },
        { text: 'Voor "nog onopgelost"', why: 'In NP zitten ook heel makkelijke vragen.' },
      ],
      explain: 'NP betekent dus niet "moeilijk". Het betekent: **makkelijk na te kijken**.',
    },
    {
      kind: 'code',
      title: 'De nakijker',
      body: 'Schrijf `klopt(getallen, doel, keuze)`. De `keuze` is een lijst **plekken**. Laat je niet foppen: elke plek moet bestaan (vanaf $0$), en mag maar één keer voorkomen.',
      lang: 'python',
      starter: `def klopt(getallen, doel, keuze):
    return sum(getallen[i] for i in keuze) == doel

getallen = [14, 23, 8, 31, 17, 42]
print(klopt(getallen, 62, [0, 3, 4]))
print(klopt(getallen, 28, [0, 0]))
`,
      solution: `def klopt(getallen, doel, keuze):
    if len(set(keuze)) != len(keuze):
        return False
    if any(i < 0 or i >= len(getallen) for i in keuze):
        return False
    return sum(getallen[i] for i in keuze) == doel

getallen = [14, 23, 8, 31, 17, 42]
print(klopt(getallen, 62, [0, 3, 4]))
print(klopt(getallen, 28, [0, 0]))
`,
      tests: [
        { name: 'goed en fout', code: 'g = [14, 23, 8, 31, 17, 42]\nassert_equal([klopt(g, 62, [0, 3, 4]), klopt(g, 62, [1, 2, 3]), klopt(g, 62, [0, 1])], [True, True, False])' },
        { name: 'twee keer dezelfde plek', code: 'assert_equal(klopt([14, 23, 8], 28, [0, 0]), False)' },
        { name: 'plekken die niet bestaan', code: 'assert_equal([klopt([5, 7], 7, [-1]), klopt([5, 7], 12, [0, 1, 2])], [False, False])' },
      ],
      hint: 'Dubbele plekken herken je met `len(set(keuze)) != len(keuze)`. Python vindt plek `-1` goed (dat is de laatste), jij niet.',
      explain: 'Een nakijker mag je niet kunnen bedriegen. Als het antwoord "nee" is, mag er **geen enkel** bewijsje doorheen glippen.',
    },
    {
      kind: 'code',
      title: 'De zoeker',
      body: 'Schrijf nu `zoek(getallen, doel)`. Loop alle $2^n$ mogelijkheden af. Geef een lijst met plekken die samen het doel zijn, of `None` als het niet kan.',
      lang: 'python',
      starter: `def zoek(getallen, doel):
    n = len(getallen)
    for i in range(n):
        if getallen[i] == doel:
            return [i]
    return None

getallen = [14, 23, 8, 31, 17, 42]
print(zoek(getallen, 62))
print(zoek(getallen, 63))
`,
      solution: `def zoek(getallen, doel):
    n = len(getallen)
    for k in range(2 ** n):
        keuze = [i for i in range(n) if k >> i & 1]
        if sum(getallen[i] for i in keuze) == doel:
            return keuze
    return None

getallen = [14, 23, 8, 31, 17, 42]
print(zoek(getallen, 62))
print(zoek(getallen, 63))
`,
      tests: [
        { name: 'gevonden', code: 'g = [14, 23, 8, 31, 17, 42]\nfor d in (62, 64, 42, 135):\n    k = zoek(g, d)\n    assert k is not None and len(set(k)) == len(k) and sum(g[i] for i in k) == d, f"doel {d} klopt niet"' },
        { name: 'kan niet', code: 'assert_equal(zoek([14, 23, 8, 31, 17, 42], 63), None)' },
        { name: 'niets kiezen mag ook', code: 'assert_equal(zoek([3, 4], 0), [])' },
      ],
      hint: 'Laat `k` lopen van `0` tot `2 ** n`. Elk bitje van `k` zegt of een getal meedoet: `k >> i & 1`.',
      explain: 'De nakijker doet $n$ stappen. De zoeker doet er tot $2^n$. **Dat** is het verschil waar het om draait.',
    },
    {
      kind: 'choice',
      question: 'Kies doel $63$ en laat alles proberen. Het antwoord is "nee". Is er een kort bewijsje dat jou daarvan overtuigt?',
      widget: { type: 'deelsom', props: { d0: 63 } },
      options: [
        { text: 'Dat is niet duidelijk. Je zou alle $64$ mogelijkheden moeten laten zien', correct: true, why: 'Soms is er een slimmer argument. Maar een methode die altijd werkt, kent niemand.' },
        { text: 'Ja: laat een keuze zien die niet $63$ is', why: 'Dat ene voorbeeld klopt niet. Maar misschien klopt een ander wel.' },
        { text: 'Ja: tel alles op', why: 'Alles samen is $135$. Dat is groter dan $63$, dus daar leer je niets van.' },
      ],
      explain: '"Ja" en "nee" zijn dus niet gelijk. "Ja" bewijs je met één voorbeeld. Voor "nee" moet je **alles** uitsluiten.',
    },
    {
      kind: 'learn',
      title: 'Zit P in NP?',
      body: `Ja. Kun je een vraag zelf snel **oplossen**? Dan kun je een antwoord ook snel **nakijken**. Je gooit het bewijsje weg, en lost het gewoon zelf op.

Dus P past helemaal in NP. Maar is NP ook echt **groter**? Of zijn ze stiekem gelijk, en hebben we de slimme methodes nog niet gevonden?

Dat is de vraag **P = NP?** Het is een van de zeven Millenniumproblemen. Wie hem oplost, krijgt een miljoen dollar.

Bekijk de kaart, en wissel tussen de twee werelden.`,
      widget: { type: 'landkaart', props: {} },
    },
    {
      kind: 'choice',
      question: '"Al vijftig jaar vindt niemand een snelle methode voor de rondreis. Dus die bestaat niet." Klopt dat?',
      options: [
        { text: 'Nee. Het is een aanwijzing, geen bewijs', correct: true, why: 'Bij "is dit een priemgetal?" zocht men ook eeuwenlang. In $2002$ bleek het tóch in P te zitten.' },
        { text: 'Ja, na zo lang zoeken weet je het zeker', why: 'Voor een bewijs moet je **alle** denkbare methodes uitsluiten. Ook die nog niemand bedacht heeft.' },
      ],
      explain: 'De meeste vakmensen denken wel dat P en NP verschillen. Anders zou elk antwoord dat je snel kunt nakijken, ook snel te vinden zijn. Ook wiskundige bewijzen, en ook geheime sleutels.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **P**: vragen die je snel kunt **oplossen**. Snel is hier polynomiaal, zoals $n^2$.
- **NP**: vragen waarbij je een "ja" snel kunt **nakijken**, met een bewijsje.
- NP betekent **niet** "niet polynomiaal". P zit er helemaal in.
- Of P gelijk is aan NP, weet niemand.
- Een "ja" bewijs je met één voorbeeld. Bij "nee" moet je alles uitsluiten.`,
    },
  ],
};

const volledig: Lesson = {
  id: 'cp-np-volledig',
  title: 'NP-volledigheid',
  summary: 'SAT, reducties en de stelling van Cook–Levin.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Wie komt er op het feest?',
      body: `Vier gasten, zes eisen. Cem komt alleen als Anna wegblijft. Of Bram komt, of Dina, of allebei. Enzovoort.

Elke eis is een zin met **of** erin. Een zin klopt als minstens **één** van de stukjes klopt. En alle zinnen moeten tegelijk kloppen.

Tik op de gasten en probeer het goed te krijgen.`,
      widget: { type: 'feest', props: {} },
    },
    {
      kind: 'choice',
      question: 'Er is precies één goede oplossing. Welke?',
      widget: { type: 'feest', props: {} },
      options: [
        { text: 'Anna en Bram komen', correct: true, why: 'Alle zes de zinnen kloppen.' },
        { text: 'Cem en Dina komen', why: 'Kijk naar de eerste zin: Anna wel, of Bram wel, of Cem niet. Geen van drie klopt.' },
        { text: 'Anna en Dina komen', why: 'Dan gaat de laatste zin mis: Cem wel, of Dina niet.' },
        { text: 'Alleen Bram komt', why: 'Dan gaat "Anna wel of Cem wel" mis.' },
      ],
      explain: 'Vier gasten geven $16$ mogelijkheden. Met $100$ gasten zijn het er $2^{100}$.',
    },
    {
      kind: 'choice',
      question: 'Dit feest lukt nooit. Waarom niet?',
      widget: { type: 'feest', props: { p0: 'nooit' } },
      options: [
        { text: 'Cem moet hoe dan ook komen, en dan moet Dina zowel wel als niet komen', correct: true, why: 'Anna of Bram komt, en bij allebei hoort Cem. Daarna spreken de laatste twee zinnen elkaar tegen.' },
        { text: 'Er zijn meer zinnen dan gasten', why: 'Dat zegt niets. Tien zinnen kunnen best allemaal kloppen.' },
        { text: 'Anna en Bram kunnen niet samen', why: 'Dat staat er nergens. Samen mogen ze best komen.' },
      ],
      explain: 'Zo redeneer je zonder alle $16$ mogelijkheden af te gaan. In de volgende les laten we een computer dat ook doen.',
    },
    {
      kind: 'learn',
      title: 'SAT',
      body: `Deze puzzel heet **SAT**, van *satisfiability*: kun je alle zinnen tegelijk waar maken?

Met letters schrijf je het korter. $\\lnot$ betekent "niet" en $\\lor$ betekent "of":

$$\\begin{gathered} (A \\lor B \\lor \\lnot C) \\\\ (\\lnot A \\lor \\lnot C) \\\\ (A \\lor C) \\end{gathered}$$

In code gebruiken we getallen: $A$ is \`1\`, $B$ is \`2\`, en \`-1\` betekent "niet $A$". De eerste zin wordt dan \`[1, 2, -3]\`.`,
    },
    {
      kind: 'code',
      title: 'Een feest nakijken',
      body: 'Zit SAT in NP? Dan moet je een antwoord snel kunnen nakijken. Schrijf `klopt(zinnen, waar)`. De verzameling `waar` bevat de nummers van wie er komt. Alle anderen komen niet.',
      lang: 'python',
      starter: `def klopt(zinnen, waar):
    return len(waar) > 0

feest = [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]]
print(klopt(feest, {1, 2}))
print(klopt(feest, {3, 4}))
`,
      solution: `def klopt(zinnen, waar):
    def goed(x):
        return x in waar if x > 0 else -x not in waar
    return all(any(goed(x) for x in zin) for zin in zinnen)

feest = [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]]
print(klopt(feest, {1, 2}))
print(klopt(feest, {3, 4}))
`,
      tests: [
        { name: 'het goede feest', code: 'f = [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]]\nassert_equal(klopt(f, {1, 2}), True)' },
        { name: 'alle andere zijn fout', code: 'from itertools import combinations\nf = [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]]\nassert_equal([set(c) for k in range(5) for c in combinations((1, 2, 3, 4), k) if klopt(f, set(c))], [{1, 2}])' },
        { name: 'niemand komt', code: 'assert_equal([klopt([[-1, -2]], set()), klopt([[1], [-2]], set())], [True, False])' },
      ],
      hint: 'Een stukje `x > 0` klopt als `x in waar`. Een stukje `x < 0` klopt als `-x not in waar`. Dan `all(any(...))`.',
      explain: 'Eén keer langs alle zinnen, en klaar. SAT zit dus in NP.',
    },
    {
      kind: 'learn',
      title: 'Vermomde puzzels',
      body: `Nu gebeurt er iets moois. Hier is een heel andere puzzel: kleur de punten met drie kleuren, zo dat buren nooit dezelfde kleur hebben.

Onderaan staat dezelfde puzzel, maar dan **vertaald** naar zinnen. "Punt A is rood, of blauw, of oranje." En: "A en B zijn niet allebei rood."

Tik op de punten. Klopt de kleuring, dan kloppen alle zinnen. En andersom!`,
      widget: { type: 'naarsat', props: {} },
    },
    {
      kind: 'input',
      question: 'Bij $4$ punten en $5$ lijnen kregen we $4 + 5 \\cdot 3 = 19$ zinnen. Hoeveel zinnen krijg je bij $10$ punten en $20$ lijnen?',
      mode: 'number',
      answer: 70,
      explain: 'Eén zin per punt, en drie per lijn: $10 + 20 \\cdot 3 = 70$. De vertaling groeit dus rustig mee. Dat is belangrijk: hij mag zelf niet te lang duren.',
    },
    {
      kind: 'code',
      title: 'De vertaler',
      body: `Schrijf \`naar_sat(n, lijnen)\` voor punten $0$ tot en met $n - 1$. Het nummer van "punt $p$ heeft kleur $k$" krijg je van \`nr(p, k)\`, met $k$ gelijk aan $0$, $1$ of $2$.

Maak één zin per punt en drie per lijn. De functie \`oplosbaar\` probeert daarna alles.`,
      lang: 'python',
      starter: `from itertools import product

def nr(p, k):
    return 3 * p + k + 1

def oplosbaar(zinnen, n):
    for keuze in product([True, False], repeat=3 * n):
        if all(any(keuze[abs(x) - 1] == (x > 0) for x in z) for z in zinnen):
            return True
    return False

def naar_sat(n, lijnen):
    zinnen = []
    return zinnen

driehoek = [(0, 1), (1, 2), (0, 2)]
print(naar_sat(3, driehoek))
print(oplosbaar(naar_sat(3, driehoek), 3))
`,
      solution: `from itertools import product

def nr(p, k):
    return 3 * p + k + 1

def oplosbaar(zinnen, n):
    for keuze in product([True, False], repeat=3 * n):
        if all(any(keuze[abs(x) - 1] == (x > 0) for x in z) for z in zinnen):
            return True
    return False

def naar_sat(n, lijnen):
    zinnen = [[nr(p, k) for k in range(3)] for p in range(n)]
    for a, b in lijnen:
        for k in range(3):
            zinnen.append([-nr(a, k), -nr(b, k)])
    return zinnen

driehoek = [(0, 1), (1, 2), (0, 2)]
print(naar_sat(3, driehoek))
print(oplosbaar(naar_sat(3, driehoek), 3))
`,
      tests: [
        { name: 'aantal zinnen', code: 'assert_equal(len(naar_sat(4, [(0, 1), (0, 2), (1, 2), (1, 3), (2, 3)])), 19)' },
        { name: 'twee punten, precies', code: 'v = {frozenset(z) for z in naar_sat(2, [(0, 1)])}\nassert_equal(v, {frozenset(z) for z in ([1, 2, 3], [4, 5, 6], [-1, -4], [-2, -5], [-3, -6])})' },
        { name: 'kan het gekleurd worden?', code: 'vier = [(a, b) for a in range(4) for b in range(a)]\nassert_equal([oplosbaar(naar_sat(4, vier[:-1]), 4), oplosbaar(naar_sat(4, vier), 4)], [True, False])' },
      ],
      hint: 'Per punt: `[nr(p, 0), nr(p, 1), nr(p, 2)]`. Per lijn en kleur: `[-nr(a, k), -nr(b, k)]`.',
      explain: 'Vier punten die allemaal met elkaar verbonden zijn, lukken niet met drie kleuren. En de zinnen weten dat!',
    },
    {
      kind: 'learn',
      title: 'De richting is belangrijk',
      body: `We hebben kleuren vertaald naar SAT. Zo'n vertaling heet een **reductie**. Wat weten we nu?

> Kun je SAT snel oplossen, dan kun je kaarten ook snel kleuren.

Je vertaalt de kaart, lost de zinnen op, en vertaalt terug. SAT is dus **minstens zo moeilijk** als kleuren. Want zou SAT makkelijk zijn, dan was kleuren het ook.

Let op: dit zegt nog niets over de andere kant op.`,
    },
    {
      kind: 'choice',
      question: 'Je kunt jouw boodschappenlijstje "vertalen" naar een SAT-puzzel. Is jouw lijstje dan moeilijk?',
      options: [
        { text: 'Nee. Je hebt alleen laten zien dat SAT minstens zo moeilijk is als jouw lijstje', correct: true, why: 'Iets makkelijks kun je altijd ingewikkeld opschrijven.' },
        { text: 'Ja, want SAT is moeilijk', why: 'Dit is de vergissing die bijna iedereen een keer maakt. De pijl staat de verkeerde kant op.' },
      ],
      explain: 'Wil je laten zien dat **jouw** probleem moeilijk is? Dan moet je iets moeilijks naar jouw probleem vertalen. Niet andersom.',
    },
    {
      kind: 'code',
      title: 'Een vertaling van één regel',
      body: `Twee puzzels over dezelfde kaart:

- **Wachters**: kun je $k$ punten kiezen, zodat elke lijn aan minstens één gekozen punt vastzit?
- **Los**: kun je $k$ punten kiezen waar **geen** lijn tussen zit?

De eerste is al opgelost. Schrijf \`los_kan(n, lijnen, k)\` door \`wachters_kan\` aan te roepen. Kies je losse punten, wat weet je dan van alle punten die **overblijven**?`,
      lang: 'python',
      starter: `from itertools import combinations

def wachters_kan(n, lijnen, k):
    if k < 0:
        return False
    return any(all(a in c or b in c for a, b in lijnen)
               for c in combinations(range(n), min(k, n)))

def los_kan(n, lijnen, k):
    return wachters_kan(n, lijnen, k)

ring = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
print(los_kan(5, ring, 2), los_kan(5, ring, 3))
`,
      solution: `from itertools import combinations

def wachters_kan(n, lijnen, k):
    if k < 0:
        return False
    return any(all(a in c or b in c for a, b in lijnen)
               for c in combinations(range(n), min(k, n)))

def los_kan(n, lijnen, k):
    return wachters_kan(n, lijnen, n - k)

ring = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]
print(los_kan(5, ring, 2), los_kan(5, ring, 3))
`,
      tests: [
        { name: 'een ring van vijf', code: 'r = [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0)]\nassert_equal([los_kan(5, r, k) for k in range(7)], [True, True, True, False, False, False, False])' },
        { name: 'een ster', code: 's = [(0, i) for i in range(1, 6)]\nassert_equal([los_kan(6, s, 5), los_kan(6, s, 6)], [True, False])' },
        { name: 'geen lijnen', code: 'assert_equal(los_kan(4, [], 4), True)' },
      ],
      hint: 'Tussen losse punten zit geen lijn. Dus elke lijn raakt minstens één punt dat je **niet** koos. Hoeveel zijn dat er?',
      explain: 'De punten die overblijven, zijn precies goede wachters. Twee puzzels die zo verschillend klinken, zijn dus **dezelfde**, bekeken vanaf de andere kant.',
    },
    {
      kind: 'learn',
      title: 'Alles past in SAT',
      body: `In $1971$ bewees Stephen Cook iets verbluffends. Leonid Levin vond het los van hem in de Sovjet-Unie. **Elke** vraag in NP kun je vertalen naar SAT. Echt elke.

Hoe bewijs je iets over alle vragen tegelijk? Met een turingmachine! Elke vraag in NP heeft een snelle nakijker. Schrijf op wat die nakijker doet, in een grote tabel:

- één **rij** per stap, één **kolom** per vakje van de strip;
- in elk hokje: welk teken staat hier, op dit moment?

Dan maak je zinnen: "de eerste rij is de invoer", "elke rij volgt uit de vorige", "aan het eind staat er ja". De regels van een machine kijken maar naar één vakje, dus elke zin is kort.

Kun je alle zinnen waar maken? Dan bestaat er een goed bewijsje.`,
    },
    {
      kind: 'choice',
      question: 'Waarom is het in dit bewijs belangrijk dat de nakijker **snel** is?',
      options: [
        { text: 'Anders wordt de tabel veel te groot om op te schrijven', correct: true, why: 'Bij $n^2$ stappen heeft de tabel hoogstens zo\'n $n^2$ bij $n^2$ hokjes. Dat groeit rustig mee.' },
        { text: 'Anders komt er een fout antwoord uit', why: 'Het antwoord zou nog kloppen. Alleen duurt de vertaling dan eeuwen.' },
        { text: 'Anders stopt de machine nooit', why: 'Langzaam is iets anders dan oneindig.' },
      ],
      explain: 'Hier zie je waarom Turings simpele machine zo handig is. Probeer dit bewijs maar eens met een moderne processor.',
    },
    {
      kind: 'learn',
      title: 'De zwaarsten van NP',
      body: `Een vraag heet **NP-volledig** als twee dingen kloppen:

1. hij zit zelf in NP;
2. elke vraag in NP is ernaar te vertalen.

SAT was de eerste. Een jaar later kwam Richard Karp met $21$ andere, door steeds de een in de ander te vertalen. Nu kennen we er duizenden: roosters maken, vrachtwagens inpakken, sudoku's, rondreizen.

Ze zijn allemaal **dezelfde puzzel in een ander jasje**.`,
      widget: { type: 'landkaart', props: {} },
    },
    {
      kind: 'choice',
      question: 'Morgen vindt iemand een snelle methode voor sudoku\'s van elke grootte. Wat volgt daaruit?',
      options: [
        { text: 'Dan is P = NP, en zijn al die duizenden problemen in één klap snel op te lossen', correct: true, why: 'Vertaal je probleem naar een sudoku, los die op, en vertaal terug.' },
        { text: 'Alleen sudoku\'s zijn dan makkelijk', why: 'Sudoku is NP-volledig. Alles in NP is ernaar te vertalen.' },
        { text: 'Dan is het stopprobleem opgelost', why: 'Dat zit niet eens in NP. Daar helpt geen snelheid tegen.' },
      ],
      explain: 'Of ze zijn **allemaal** makkelijk, of ze zijn het **geen van alle**. Duizenden mensen hebben aan duizenden problemen gewerkt, en dus eigenlijk allemaal aan hetzelfde.',
    },
    {
      kind: 'order',
      question: 'Je wilt laten zien dat jouw puzzel $X$ NP-volledig is. Wat is de volgorde?',
      items: ['Laat zien dat je een oplossing van $X$ snel kunt nakijken', 'Kies een puzzel waarvan je al weet dat hij NP-volledig is', 'Bedenk hoe je elke opgave van die puzzel omzet in een opgave van $X$', 'Bewijs dat het antwoord steeds hetzelfde blijft, ja of nee', 'Controleer dat het omzetten zelf snel gaat'],
      explain: 'Je hoeft dus niet elke vraag in NP langs te gaan. Dat hebben Cook en Levin al voor je gedaan.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **SAT**: kun je een rij zinnen met "of" en "niet" allemaal waar maken?
- Een **reductie** vertaalt de ene puzzel snel in de andere. Let goed op de richting.
- **Cook en Levin**: elke vraag in NP is te vertalen naar SAT.
- **NP-volledig** zijn de zwaarste vragen in NP. Vind je voor één ervan een snelle methode, dan heb je ze allemaal.`,
    },
  ],
};

const leven: Lesson = {
  id: 'cp-leven-met',
  title: 'Leven met moeilijke problemen',
  summary: 'Benaderingen, heuristieken en SAT-solvers.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Het rooster moet morgen af',
      body: `Je ontdekt dat jouw probleem NP-volledig is. Geef je het op? Natuurlijk niet. De trein moet morgen rijden, en de school heeft een rooster nodig.

NP-volledig betekent: waarschijnlijk bestaat er geen methode die **altijd** het **beste** antwoord geeft en **altijd** snel is. Drie eisen tegelijk. Laat er één los, en er kan opeens veel:

- **Niet altijd snel**: slim zoeken, en meestal geluk hebben.
- **Niet het beste**: goed genoeg, met een garantie.
- **Niet altijd**: gebruik iets bijzonders aan jouw geval.`,
    },
    {
      kind: 'learn',
      title: 'Slim zoeken',
      body: `Alles proberen bij zes letters is $64$ keer kijken. Maar let eens op zo'n zin: als er nog maar **één** stukje over is dat kan kloppen, dan **moet** dat kloppen. Daar hoef je niet over te gokken.

De methode is dus: doe een gok, trek alle gevolgen, en ga terug als het botst. Loop beide puzzels rustig door.`,
      widget: { type: 'slimzoeken', props: {} },
    },
    {
      kind: 'input',
      question: 'Puzzel 2 heeft geen oplossing. Hoeveel gokken had de methode nodig om dat zeker te weten?',
      widget: { type: 'slimzoeken', props: {} },
      mode: 'number',
      answer: 4,
      explain: 'Vier, in plaats van $64$ keer proberen. Elke botsing veegt in één keer een heel stel mogelijkheden van tafel.',
    },
    {
      kind: 'code',
      title: 'Gevolgen trekken',
      body: `Schrijf \`gevolgen(zinnen, weet)\`. De verzameling \`weet\` bevat wat al vaststaat: \`3\` betekent "$3$ is waar", en \`-3\` betekent "$3$ is niet waar".

Zoek steeds een zin die nog niet waar is en waarvan nog maar één stukje over is. Voeg dat toe. Is er een zin zonder enkel stukje over? Geef dan \`None\`. Verandert er niets meer, geef dan de verzameling.`,
      lang: 'python',
      starter: `def gevolgen(zinnen, weet):
    weet = set(weet)
    for zin in zinnen:
        if any(x in weet for x in zin):
            continue
        over = [x for x in zin if -x not in weet]
        # wat nu, als er 0 of 1 over is?
    return weet

print(gevolgen([[-1, 2], [-2, 3], [-3, -4]], {1}))
`,
      solution: `def gevolgen(zinnen, weet):
    weet = set(weet)
    veranderd = True
    while veranderd:
        veranderd = False
        for zin in zinnen:
            if any(x in weet for x in zin):
                continue
            over = [x for x in zin if -x not in weet]
            if not over:
                return None
            if len(over) == 1:
                weet.add(over[0])
                veranderd = True
    return weet

print(gevolgen([[-1, 2], [-2, 3], [-3, -4]], {1}))
`,
      tests: [
        { name: 'een rijtje dominostenen', code: 'assert_equal(gevolgen([[-1, 2], [-2, 3], [-3, -4]], {1}), {1, 2, 3, -4})' },
        { name: 'ook achterstevoren', code: 'assert_equal(gevolgen([[-3, 4], [-2, 3], [-1, 2]], {1}), {1, 2, 3, 4})' },
        { name: 'botsing', code: 'assert_equal(gevolgen([[-1, 2], [-1, -2]], {1}), None)' },
        { name: 'niets te doen', code: 'w = {1}\nassert_equal(gevolgen([[1, 2], [2, 3]], w), {1})\nassert_equal(gevolgen([[2, 3]], set()), set())' },
      ],
      hint: 'Er moet een `while` omheen. Een nieuw gevolg kan een eerdere zin veranderen, dus begin dan opnieuw.',
      explain: 'Dit is hetzelfde als bij een sudoku: "in dit vakje kan alleen nog een $7$".',
    },
    {
      kind: 'code',
      title: 'Een echte SAT-solver',
      body: `\`gevolgen\` staat klaar. Schrijf \`los_op(zinnen, weet)\`:

1. trek de gevolgen; is het een botsing, geef \`None\`;
2. zoek een zin die nog niet waar is; is er geen, dan ben je klaar;
3. gok een stukje daarvan, en ga door met \`los_op\`; lukt dat niet, probeer dan het tegenovergestelde.`,
      lang: 'python',
      starter: `def gevolgen(zinnen, weet):
    weet, veranderd = set(weet), True
    while veranderd:
        veranderd = False
        for zin in zinnen:
            if any(x in weet for x in zin):
                continue
            over = [x for x in zin if -x not in weet]
            if not over:
                return None
            if len(over) == 1:
                weet.add(over[0])
                veranderd = True
    return weet

def los_op(zinnen, weet=()):
    weet = gevolgen(zinnen, weet)
    return weet

feest = [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]]
print(los_op(feest))
`,
      solution: `def gevolgen(zinnen, weet):
    weet, veranderd = set(weet), True
    while veranderd:
        veranderd = False
        for zin in zinnen:
            if any(x in weet for x in zin):
                continue
            over = [x for x in zin if -x not in weet]
            if not over:
                return None
            if len(over) == 1:
                weet.add(over[0])
                veranderd = True
    return weet

def los_op(zinnen, weet=()):
    weet = gevolgen(zinnen, weet)
    if weet is None:
        return None
    for zin in zinnen:
        if not any(x in weet for x in zin):
            gok = next(x for x in zin if -x not in weet)
            for g in (gok, -gok):
                uit = los_op(zinnen, weet | {g})
                if uit is not None:
                    return uit
            return None
    return weet

feest = [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]]
print(los_op(feest))
`,
      tests: [
        { name: 'het feest', code: 'f = [[1, 2, -3], [-1, -3], [1, 3], [-2, -3], [2, 4], [3, -4]]\nassert_equal(los_op(f), {1, 2, -3, -4})' },
        { name: 'onmogelijk', code: 'assert_equal(los_op([[1, 2], [-1, 3], [-2, 3], [-3, 4], [-3, -4]]), None)' },
        { name: 'zestig letters', code: 'z = [[-i, i + 1] for i in range(1, 60)] + [[1, 2]] + [[-60, -i, i + 3] for i in range(1, 50)]\nu = los_op(z)\nassert u is not None and all(any(x in u for x in zin) for zin in z)' },
        { name: 'vier duiven, drie hokken', code: 'h = lambda d, k: 3 * d + k + 1\nz = [[h(d, k) for k in range(3)] for d in range(4)] + [[-h(a, k), -h(b, k)] for k in range(3) for a in range(4) for b in range(a)]\nassert_equal(los_op(z), None)' },
      ],
      hint: 'Zoek de eerste zin zonder stukje in `weet`. Neem daaruit een `x` met `-x not in weet`. Probeer `los_op(zinnen, weet | {x})`, en daarna met `-x`.',
      explain: 'Martin Davis, Hilary Putnam, George Logemann en Donald Loveland bedachten dit rond $1960$. De solvers van nu hebben nog steeds deze kern. Ze leren daarnaast van elke botsing een nieuwe zin bij.',
    },
    {
      kind: 'learn',
      title: 'Verrassend goed',
      body: `SAT-solvers lossen in de praktijk puzzels op met **miljoenen** letters. Ze controleren chips, plannen productie, en zoeken uit welke versies van softwarepakketten bij elkaar passen.

Hoe kan dat, als SAT zo moeilijk is? NP-volledig gaat over het **ergste** geval. Echte puzzels zitten vaak vol structuur, en dan jaagt het ene gevolg het andere op.

In $2016$ gebruikten drie onderzoekers een solver voor een oud wiskundig raadsel. Het bewijs dat eruit kwam was $200$ terabyte groot.`,
    },
    {
      kind: 'learn',
      title: 'Goed genoeg, met garantie',
      body: `Tweede uitweg: we hoeven niet het beste. Maar we willen wel weten **hoe ver** we ernaast kunnen zitten.

Zet wachters op kruispunten, zodat elke straat bewaakt is. Probeer het eerst zelf, met zo weinig mogelijk. Begin dan opnieuw, en gebruik alleen de knop: pak een straat die nog niet bewaakt is, en zet aan **beide** kanten iemand neer.`,
      widget: { type: 'wachters', props: {} },
    },
    {
      kind: 'choice',
      question: 'Die knop lijkt dom. Toch heb je nooit meer dan **twee keer** het beste aantal. Waarom niet?',
      widget: { type: 'wachters', props: {} },
      options: [
        { text: 'De gekozen straten raken elkaar niet, dus ook de beste oplossing heeft voor elk daarvan een eigen wachter nodig', correct: true, why: 'Bij $4$ gekozen straten heeft iedereen minstens $4$ wachters nodig. Wij zetten er $8$.' },
        { text: 'Omdat elke straat twee uiteinden heeft', why: 'Dat is waar, maar het zegt nog niets over de **beste** oplossing. Daar moet je mee vergelijken.' },
        { text: 'Dat is toeval bij deze kaarten', why: 'Het geldt op elke kaart. Kijk nog eens naar de rode straten.' },
      ],
      explain: 'Knap, want we **kennen** de beste oplossing niet. We weten alleen een ondergrens, en dat is genoeg.',
    },
    {
      kind: 'code',
      title: 'Hoogstens twee keer te veel',
      body: 'Schrijf `wachters(lijnen)`. Loop de lijnen langs. Is een lijn nog niet bewaakt, zet dan aan beide kanten een wachter. Geef de verzameling punten.',
      lang: 'python',
      starter: `def wachters(lijnen):
    return {p for lijn in lijnen for p in lijn}

ster = [(0, i) for i in range(1, 9)]
print(wachters(ster))
`,
      solution: `def wachters(lijnen):
    gekozen = set()
    for a, b in lijnen:
        if a not in gekozen and b not in gekozen:
            gekozen |= {a, b}
    return gekozen

ster = [(0, i) for i in range(1, 9)]
print(wachters(ster))
`,
      tests: [
        { name: 'een ster', code: 'w = wachters([(0, i) for i in range(1, 9)])\nassert 0 in w and len(w) == 2, "één straat is genoeg om alles te bewaken"' },
        { name: 'alles bewaakt', code: 'l = [(0, 1), (2, 5), (3, 4), (6, 7), (0, 3), (1, 2), (1, 4), (3, 6), (4, 5), (4, 7), (5, 8), (7, 8)]\nw = wachters(l)\nassert all(a in w or b in w for a, b in l)\nassert len(w) <= 8' },
        { name: 'nooit meer dan twee keer het beste', code: 'import random\nfrom itertools import combinations\nr = random.Random(5)\nfor _ in range(40):\n    l = list({tuple(sorted(r.sample(range(8), 2))) for _ in range(10)})\n    beste = next(k for k in range(9) if any(all(a in c or b in c for a, b in l) for c in combinations(range(8), k)))\n    w = wachters(l)\n    assert all(a in w or b in w for a, b in l) and len(w) <= 2 * beste' },
      ],
      hint: 'Bewaakt betekent: `a` of `b` zit al in `gekozen`. Alleen als geen van beide erin zit, voeg je ze allebei toe.',
      explain: 'Zes regels, razendsnel, en een harde garantie. Of je in het algemeen veel dichter bij het beste kunt komen, weet niemand.',
    },
    {
      kind: 'learn',
      title: 'Hoe dichtbij kun je komen?',
      body: `Dat verschilt enorm per probleem:

- **Rondreis**, als omrijden nooit korter is dan rechtstreeks: sinds $1976$ kan het met hoogstens $1{,}5$ keer de kortste route. Pas in $2020$ ging daar iets af: ongeveer $10^{-36}$. Toch was dat een doorbraak, na ruim veertig jaar.
- **Inpakken** in een tas: zo dicht bij het beste als je wilt, als je maar wat meer tijd neemt.
- **Kleuren** met zo weinig mogelijk kleuren: zelfs er **een beetje** in de buurt komen is al NP-moeilijk.

Allemaal NP-volledig, en toch heel verschillend om mee te leven.`,
    },
    {
      kind: 'learn',
      title: 'Kijk naar jouw geval',
      body: `Derde uitweg: misschien is **jouw** opgave bijzonder.

Neem weer de getallen die samen precies een doel moeten zijn. Alles proberen kost $2^n$ stappen. Maar zijn de getallen klein? Houd dan gewoon bij **welke sommen** je kunt maken.

Met $3$ kun je maken: $0$ en $3$. Neem er $5$ bij: $0, 3, 5, 8$. Neem er nog een $3$ bij: $0, 3, 5, 6, 8, 11$. Dubbele uitkomsten tel je maar één keer. Daar zit de winst.`,
    },
    {
      kind: 'code',
      title: 'Welke sommen kunnen?',
      body: 'Schrijf `kan(getallen, doel)`. Begin met de verzameling `{0}`. Voeg voor elk getal alle sommen toe die er nieuw bij komen. Sommen boven het doel mag je weglaten.',
      lang: 'python',
      starter: `def kan(getallen, doel):
    sommen = {0}
    for g in getallen:
        sommen.add(g)
    return doel in sommen

print(kan([14, 23, 8, 31, 17, 42], 62))
print(kan([14, 23, 8, 31, 17, 42], 63))
`,
      solution: `def kan(getallen, doel):
    sommen = {0}
    for g in getallen:
        sommen |= {s + g for s in sommen if s + g <= doel}
    return doel in sommen

print(kan([14, 23, 8, 31, 17, 42], 62))
print(kan([14, 23, 8, 31, 17, 42], 63))
`,
      tests: [
        { name: 'bekend', code: 'g = [14, 23, 8, 31, 17, 42]\nassert_equal([kan(g, 62), kan(g, 63), kan(g, 64), kan(g, 135)], [True, False, True, True])' },
        { name: 'elk getal maar één keer', code: 'assert_equal([kan([5], 10), kan([5, 5], 10), kan([4, 7], 8)], [False, True, False])' },
        { name: 'veertig getallen', code: 'g = list(range(2, 82, 2))\nassert_equal([kan(g, 800), kan(g, 801)], [True, False])' },
      ],
      hint: '`sommen |= {s + g for s in sommen if s + g <= doel}`. De rechterkant wordt eerst helemaal uitgerekend, dus elk getal telt één keer.',
      explain: 'Veertig getallen, en in een oogwenk klaar. Met alles proberen waren het $2^{40}$ mogelijkheden, ruim een biljoen.',
    },
    {
      kind: 'choice',
      question: 'Deze methode doet ongeveer $n \\cdot \\text{doel}$ stappen. Hebben we nu bewezen dat P = NP?',
      options: [
        { text: 'Nee. Een doel van $100$ cijfers past op één regel, maar geeft tot $10^{100}$ sommen', correct: true, why: 'De grootte van de invoer is het aantal **cijfers**. En één cijfer erbij maakt het doel tien keer zo groot.' },
        { text: 'Ja, want $n \\cdot \\text{doel}$ is polynomiaal', why: 'Polynomiaal in de **waarde** van het doel. Maar we meten in hoe lang de invoer is.' },
        { text: 'Nee, want de methode geeft soms een fout antwoord', why: 'Hij heeft altijd gelijk. Hij wordt alleen traag bij grote getallen.' },
      ],
      explain: 'Zijn je getallen klein, dan heb je daar in het echt niets mee te maken. Dan is het gewoon opgelost.',
    },
    {
      kind: 'learn',
      title: 'Soms is moeilijk juist fijn',
      body: `Een goed slot is makkelijk te controleren (past de sleutel?) en moeilijk te kraken. Dat is precies het verschil tussen nakijken en zoeken.

Alle beveiliging met openbare sleutels leunt daarop: betalen, berichten, inloggen. Zou P gelijk zijn aan NP, dan bestaat er voor elk van die sloten in principe een snelle loper.

Omgekeerd is het nog niet genoeg dat P en NP verschillen. Een slot moet bijna **altijd** moeilijk zijn, niet alleen in het ergste geval. Ook daarvan heeft niemand een bewijs. We vertrouwen op sloten die al heel lang niet gekraakt zijn.`,
    },
    {
      kind: 'choice',
      question: 'Je baas wil een programma dat voor elke dag de **allerkortste** route langs $1000$ adressen geeft, gegarandeerd binnen een seconde. Wat zeg je?',
      options: [
        { text: '"Dat kan niemand garanderen. Een route die heel dicht bij de kortste zit, kan wel"', correct: true, why: 'En dat is ook zo. Voor bezorgroutes zit men in de praktijk vaak binnen een paar procent.' },
        { text: '"Dat kan niet, we moeten stoppen"', why: 'Zonde. Laat één eis los, en het is prima te doen.' },
        { text: '"Geef me een snellere computer"', why: 'Tegen verdubbelen helpt een snellere computer nauwelijks.' },
      ],
      explain: 'Dit is het nut van dit hele vak. Je hoeft niet jaren te zoeken naar iets wat er waarschijnlijk niet is. Je weet meteen welke vraag je beter kunt stellen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `De kaart van alles wat je een computer kunt vragen:

- **Onmogelijk**: zoals het stopprobleem. Geen computer kan het, hoe snel ook.
- **Moeilijk**: NP-volledig. Waarschijnlijk geen methode die altijd snel én altijd perfect is.
- **Makkelijk**: P. Gewoon doen.

En bij moeilijk kies je wat je loslaat:

- **slim zoeken**: gokken, gevolgen trekken, teruggaan;
- **benaderen**, met een garantie;
- **jouw geval** gebruiken, zoals kleine getallen.`,
    },
  ],
};

export const complexiteit: Course = {
  id: 'complexiteit',
  track: 'code',
  title: 'Berekenbaarheid en P vs NP',
  tagline: 'Wat kan een computer in principe — en wat in redelijke tijd?',
  description: 'Sommige problemen kan geen enkel programma oplossen, hoe lang je ook wacht. Andere zijn oplosbaar maar lijken hopeloos traag. Je ontmoet Turingmachines, het stopprobleem, NP-volledigheid en de beroemdste open vraag van de informatica.',
  level: 'expert',
  art: 'pnp',
  prereq: ['algoritmen', 'discreet'],
  lessons: [turing, stopprobleem, pnp, volledig, leven],
};
