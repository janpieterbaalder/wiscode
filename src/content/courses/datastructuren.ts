import type { Course, Lesson } from '../../types';

// Datastructuren: arrays, stapels, hashtabellen, zoekbomen, heaps, union-find.

const lijsten: Lesson = {
  id: 'ds-lijsten',
  title: 'Arrays en gekoppelde lijsten',
  summary: 'Geheugen, indexeren en invoegen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een lange straat',
      body: `Het geheugen van een computer is één lange straat met huisjes. Elk huisje heeft een **adres** (een nummer), en er past één ding in.

Dat is alles. Er bestaan in het echt geen lijsten, bomen of tabellen. Die maken wij zelf, door slim af te spreken **wat waar staat**.

Zo'n afspraak heet een **datastructuur**. En een goede afspraak kan een programma duizenden keren sneller maken.`,
    },
    {
      kind: 'learn',
      title: 'Alles naast elkaar',
      body: `De simpelste afspraak: zet alles **naast elkaar**. Dat heet een **array**.

Je onthoudt alleen waar het begint. Waar staat plek $3$? Begin plus $3$. Je hoeft dus niet te zoeken, alleen op te tellen. Druk op "Lees plek", en probeer ook andere plekken.`,
      widget: { type: 'geheugen', props: {} },
    },
    {
      kind: 'input',
      question: 'Een array begint op adres $200$. Elk element neemt $8$ huisjes in beslag. We tellen vanaf $0$. Op welk adres begint plek $5$?',
      mode: 'number',
      answer: 240,
      explain: '$200 + 5 \\cdot 8 = 240$. Of het nu plek $5$ of plek $5$ miljoen is: het blijft één keer vermenigvuldigen en één keer optellen.',
    },
    {
      kind: 'choice',
      question: 'Waarom tellen programmeurs vanaf $0$?',
      options: [
        { text: 'Het nummer is de afstand tot het begin, en het eerste element staat op afstand $0$', correct: true, why: 'Zo is het adres gewoon begin plus nummer.' },
        { text: 'Computers kunnen niet vanaf $1$ tellen', why: 'Dat kan best. Er bestaan ook talen die bij $1$ beginnen.' },
        { text: 'Om beginners te pesten', why: 'Zo voelt het soms wel.' },
      ],
      explain: 'Lees "plek $3$" als: "drie stappen vanaf het begin".',
    },
    {
      kind: 'learn',
      title: 'Opschuiven, iedereen!',
      body: `Lezen gaat dus geweldig. Maar zet er nu eens **vooraan** een bij.

Er is geen ruimte vooraan. Dus moet iedereen een plekje opschuiven, net als op een vol bankje. Bij vijf elementen is dat niets. Bij een miljoen elementen is het een miljoen keer verhuizen.`,
      widget: { type: 'geheugen', props: {} },
    },
    {
      kind: 'input',
      question: 'Een array heeft $1000$ elementen, op plek $0$ tot en met $999$. Je voegt iets in op plek $600$. Hoeveel elementen moeten opschuiven?',
      mode: 'number',
      answer: 400,
      explain: 'Plek $600$ tot en met $999$ schuiven op. Dat zijn er $400$. Achteraan toevoegen is gratis, vooraan is het duurst.',
    },
    {
      kind: 'learn',
      title: 'Het huis is te klein',
      body: `Nog een probleem. Je array staat ingeklemd tussen andere dingen. Hij is vol, en je wilt er een bij. Dan moet **alles verhuizen** naar een grotere plek.

Hoeveel groter? Vergelijk de twee manieren. Rood is het verhuizen.`,
      widget: { type: 'groeien', props: {} },
    },
    {
      kind: 'input',
      question: 'Zet de figuur op "telkens $1$ plek erbij" en op $64$ toevoegingen. Hoeveel keer schrijf je **gemiddeld** per toevoeging?',
      widget: { type: 'groeien', props: {} },
      mode: 'number',
      answer: 32.5,
      explain: '$32{,}5$, en het wordt erger naarmate de lijst groeit. Met verdubbelen is het $1{,}98$. Dat blijft altijd **onder de $3$**, hoe lang de lijst ook wordt. Af en toe een dure verhuizing, maar steeds zeldzamer.',
    },
    {
      kind: 'learn',
      title: 'Een speurtocht',
      body: `Er is een heel andere afspraak. Zet elk element **ergens**, waar maar plek is. En schrijf er het adres van het **volgende** bij. Net als een speurtocht: bij elk briefje staat waar het volgende ligt.

Dit heet een **gekoppelde lijst**. Zet er vooraan een bij, en kijk hoeveel er moet verhuizen. Lees daarna plek $4$.`,
      widget: { type: 'geheugen', props: { m0: 'keten' } },
    },
    {
      kind: 'choice',
      question: 'Wat is het nadeel van een gekoppelde lijst?',
      options: [
        { text: 'Om bij plek $500$ te komen, moet je langs alle vorige', correct: true, why: 'Je weet alleen waar het volgende briefje ligt, nooit waar het vijfhonderdste ligt.' },
        { text: 'Vooraan iets toevoegen is langzaam', why: 'Dat is juist het voordeel: één nieuw element, en klaar.' },
        { text: 'Hij kan niet groeien', why: 'Groeien gaat vanzelf: elke vrije plek is goed.' },
      ],
      explain: 'Wat bij de ene structuur snel is, is bij de andere traag. Er is geen beste. Je **kiest** op basis van wat je het vaakst doet.',
    },
    {
      kind: 'learn',
      title: 'Naast elkaar',
      body: `Voor een lijst met $n$ elementen:

| wat doe je? | array | gekoppeld |
| --- | --- | --- |
| plek $i$ lezen | $1$ | $i + 1$ |
| vooraan erbij | $n$ | $1$ |
| achteraan erbij | $1$, gemiddeld | $1$, als je het eind onthoudt |
| iets zoeken | $n$ | $n$ |

Dit zijn aantallen stappen, zonder precies te zijn. Het gaat erom of het **meegroeit** met $n$.`,
    },
    {
      kind: 'code',
      title: 'Bouw een ketting',
      body: 'Een `Knoop` heeft een `waarde` en een `volgende`. Het einde is `None`. Schrijf `vooraan(keten, waarde)`, die het nieuwe begin teruggeeft. Schrijf ook `naar_lijst(keten)`, die alle waarden op volgorde in een gewone lijst zet.',
      lang: 'python',
      starter: `class Knoop:
    def __init__(self, waarde, volgende):
        self.waarde = waarde
        self.volgende = volgende

def vooraan(keten, waarde):
    return keten

def naar_lijst(keten):
    return []

k = None
for w in ["c", "b", "a"]:
    k = vooraan(k, w)
print(naar_lijst(k))
`,
      solution: `class Knoop:
    def __init__(self, waarde, volgende):
        self.waarde = waarde
        self.volgende = volgende

def vooraan(keten, waarde):
    return Knoop(waarde, keten)

def naar_lijst(keten):
    uit = []
    while keten is not None:
        uit.append(keten.waarde)
        keten = keten.volgende
    return uit

k = None
for w in ["c", "b", "a"]:
    k = vooraan(k, w)
print(naar_lijst(k))
`,
      tests: [
        { name: 'lege keten', code: 'assert_equal(naar_lijst(None), [])' },
        { name: 'met de hand gebouwd', code: 'assert_equal(naar_lijst(Knoop(1, Knoop(2, Knoop(3, None)))), [1, 2, 3])' },
        { name: 'vooraan erbij', code: 'k = vooraan(vooraan(None, "b"), "a")\nassert_equal(naar_lijst(k), ["a", "b"])' },
        { name: 'de oude keten blijft', code: 'k = vooraan(None, 1)\nvooraan(k, 2)\nassert_equal(naar_lijst(k), [1])' },
      ],
      hint: '`Knoop(waarde, keten)` is al het hele antwoord voor `vooraan`. Loop bij de tweede met `while keten is not None`.',
      explain: 'Je hebt net een lijst gemaakt zonder een lijst te gebruiken.',
    },
    {
      kind: 'code',
      title: 'Alle pijlen om',
      body: 'Schrijf `keer_om(keten)`: dezelfde knopen, maar achterstevoren. Loop er één keer doorheen, en laat elke pijl naar de **vorige** wijzen. Bewaar de volgende voordat je de pijl omdraait, anders ben je de rest kwijt.',
      lang: 'python',
      starter: `class Knoop:
    def __init__(self, waarde, volgende):
        self.waarde = waarde
        self.volgende = volgende

def lijst(keten):
    uit = []
    while keten is not None:
        uit.append(keten.waarde)
        keten = keten.volgende
    return uit

def keer_om(keten):
    return keten

print(lijst(keer_om(Knoop(1, Knoop(2, Knoop(3, None))))))
`,
      solution: `class Knoop:
    def __init__(self, waarde, volgende):
        self.waarde = waarde
        self.volgende = volgende

def lijst(keten):
    uit = []
    while keten is not None:
        uit.append(keten.waarde)
        keten = keten.volgende
    return uit

def keer_om(keten):
    vorige = None
    while keten is not None:
        rest = keten.volgende
        keten.volgende = vorige
        vorige = keten
        keten = rest
    return vorige

print(lijst(keer_om(Knoop(1, Knoop(2, Knoop(3, None))))))
`,
      tests: [
        { name: 'drie knopen', code: 'assert_equal(lijst(keer_om(Knoop(1, Knoop(2, Knoop(3, None))))), [3, 2, 1])' },
        { name: 'leeg en alleen', code: 'assert_equal(lijst(keer_om(None)), [])\nassert_equal(lijst(keer_om(Knoop(7, None))), [7])' },
        { name: 'een lange keten', code: 'k = None\nfor i in range(5000):\n    k = Knoop(i, k)\nassert_equal(lijst(keer_om(k)), list(range(5000)))' },
      ],
      hint: 'Vier regels in de lus: `rest = keten.volgende`, dan de pijl om, dan `vorige = keten`, dan `keten = rest`.',
      explain: 'Een beroemde vraag bij sollicitaties. Het geheim is dat ene tijdelijke briefje: `rest`.',
    },
    {
      kind: 'learn',
      title: 'En in het echt?',
      body: `De \`list\` van Python is een array die groeit. Raakt hij vol, dan neemt hij ongeveer een achtste extra ruimte. Dat is minder dan verdubbelen, maar het idee is hetzelfde: groei met een **percentage**, niet met een vast aantal.

Arrays winnen in de praktijk vaak, ook als je het niet verwacht. Een processor haalt namelijk altijd een heel **blokje** buren tegelijk op uit het geheugen. Bij een array zijn die buren precies wat je zo nodig hebt.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **datastructuur** is een afspraak over wat waar staat.
- Een **array** staat naast elkaar: plek $i$ lezen is meteen raak, invoegen betekent opschuiven.
- Groeien doe je door te **verdubbelen**. Dan is elke toevoeging gemiddeld goedkoop.
- Een **gekoppelde lijst** is een speurtocht: invoegen is makkelijk, opzoeken is lopen.
- De beste keuze hangt af van wat je het **vaakst** doet.`,
    },
  ],
};

const stapels: Lesson = {
  id: 'ds-stapels',
  title: 'Stapels en wachtrijen',
  summary: 'Haakjes controleren en BFS.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Borden en kassa\'s',
      body: `Bij een stapel borden pak je altijd de **bovenste**. Dat is de laatste die erop kwam. Bij de kassa is het andersom: wie het **eerst** kwam, is het eerst aan de beurt.

Dat zijn de twee simpelste structuren die er zijn: de **stapel** en de **wachtrij**. Haal er een paar uit en vergelijk de volgorde onderaan.`,
      widget: { type: 'stapelrij', props: {} },
    },
    {
      kind: 'choice',
      question: 'Je zet $1$, $2$ en $3$ op een **stapel**. Dan haal je er een af, je legt $4$ erop, en je haalt er nog twee af. In welke volgorde kwamen ze eraf?',
      options: [
        { text: '$3, 4, 2$', correct: true, why: 'Eerst ligt $3$ bovenop. Dan $4$. Daarna komt $2$ vrij.' },
        { text: '$1, 2, 3$', why: 'Dat zou bij een wachtrij gebeuren.' },
        { text: '$3, 2, 4$', why: 'De $4$ ligt bovenop de $2$, dus die gaat eerst.' },
      ],
      explain: 'Een stapel heeft maar één kant. Je kunt nergens anders bij.',
    },
    {
      kind: 'learn',
      title: 'Overal stapels',
      body: `Je gebruikt ze elke dag:

- **Ongedaan maken**: het laatste wat je deed, gaat het eerst terug.
- De knop **terug** in je browser.
- **Functies die functies aanroepen**. De computer legt een briefje op een stapel: "als dit klaar is, ga dan hier verder". Roept een functie eindeloos zichzelf aan, dan is de stapel op een dag vol. Dat is de beroemde *stack overflow*.`,
    },
    {
      kind: 'learn',
      title: 'Kloppen de haakjes?',
      body: `Een stapel is precies wat je nodig hebt voor dingen die **in elkaar** zitten. Neem haakjes: wat het laatst open ging, moet het eerst dicht.

Loop de vier voorbeelden door, teken voor teken. Drie ervan zijn fout, elk op een andere manier.`,
      widget: { type: 'haakjes', props: {} },
    },
    {
      kind: 'choice',
      question: 'Waarom is **tellen** niet genoeg? Bijvoorbeeld: evenveel openhaakjes als sluithaakjes van elke soort.',
      options: [
        { text: 'Bij `([)]` kloppen alle aantallen, en toch is het fout', correct: true, why: 'Ze zitten door elkaar heen in plaats van in elkaar. Alleen de stapel onthoudt de volgorde.' },
        { text: 'Tellen kost te veel tijd', why: 'Tellen gaat juist heel snel. Het geeft alleen het verkeerde antwoord.' },
        { text: 'Tellen is wel genoeg', why: 'Kijk nog eens naar `([)]`.' },
      ],
      explain: 'Ook `)(` heeft van elk één, en is fout.',
    },
    {
      kind: 'code',
      title: 'De haakjescontrole',
      body: 'Schrijf `klopt(tekst)`. Andere tekens dan haakjes sla je over. Een gewone lijst werkt prima als stapel: `append` legt erop, `pop` haalt eraf.',
      lang: 'python',
      starter: `paar = {")": "(", "]": "[", "}": "{"}

def klopt(tekst):
    stapel = []
    return True

for t in ["{[()]()}", "([)]", "(()", "())", "f(x[2])"]:
    print(t, klopt(t))
`,
      solution: `paar = {")": "(", "]": "[", "}": "{"}

def klopt(tekst):
    stapel = []
    for teken in tekst:
        if teken in "([{":
            stapel.append(teken)
        elif teken in paar:
            if not stapel or stapel.pop() != paar[teken]:
                return False
    return not stapel

for t in ["{[()]()}", "([)]", "(()", "())", "f(x[2])"]:
    print(t, klopt(t))
`,
      tests: [
        { name: 'goed', code: 'assert_equal([klopt(t) for t in ("", "()", "{[()]()}", "f(x[2]) + {a}")], [True] * 4)' },
        { name: 'door elkaar', code: 'assert_equal(klopt("([)]"), False)' },
        { name: 'blijft openstaan', code: 'assert_equal(klopt("(()"), False)' },
        { name: 'te veel gesloten', code: 'assert_equal(klopt("())"), False)\nassert_equal(klopt(")("), False)' },
      ],
      hint: 'Bij een sluithaakje zijn er twee fouten mogelijk: de stapel is leeg, of het verkeerde haakje ligt bovenop. En aan het eind moet de stapel leeg zijn.',
      explain: 'Je editor doet dit terwijl je typt. Daarom kleurt hij een los haakje rood.',
    },
    {
      kind: 'learn',
      title: 'Rekenen zonder haakjes',
      body: `Er is een manier om sommen op te schrijven waarbij je nooit haakjes nodig hebt. Zet het teken **achter** de getallen:

$$(3 + 4) \\cdot 2 \\quad\\text{wordt}\\quad 3\\;\\;4\\;+\\;\\;2\\;\\cdot$$

Lees van links naar rechts. Een getal gaat op de stapel. Bij een teken haal je er twee af, je rekent, en legt de uitkomst terug. Oude zakrekenmachines van HP werkten zo, en veel computertalen doen het vanbinnen nog steeds.`,
    },
    {
      kind: 'input',
      question: 'Reken uit met een stapel: $\\;5\\;\\;1\\;\\;2\\;+\\;\\;4\\;\\cdot\\;+$',
      mode: 'number',
      answer: 17,
      hint: 'Na $5, 1, 2$ komt een plus: $1 + 2$. Op de stapel ligt dan $5, 3$.',
      explain: '$1 + 2 = 3$. Dan $3 \\cdot 4 = 12$. Dan $5 + 12 = 17$. In gewone schrijfwijze: $5 + (1 + 2) \\cdot 4$.',
    },
    {
      kind: 'code',
      title: 'Een stapelrekenmachine',
      body: 'Schrijf `reken(tekst)`. De stukjes staan los van elkaar, met spaties ertussen. Gebruik `+`, `-` en `*`. Let bij min op de volgorde: `7 2 -` is $5$.',
      lang: 'python',
      starter: `def reken(tekst):
    stapel = []
    for stuk in tekst.split():
        stapel.append(stuk)
    return stapel.pop()

print(reken("5 1 2 + 4 * +"))
`,
      solution: `def reken(tekst):
    stapel = []
    for stuk in tekst.split():
        if stuk in "+-*":
            b = stapel.pop()
            a = stapel.pop()
            if stuk == "+":
                stapel.append(a + b)
            elif stuk == "-":
                stapel.append(a - b)
            else:
                stapel.append(a * b)
        else:
            stapel.append(int(stuk))
    return stapel.pop()

print(reken("5 1 2 + 4 * +"))
`,
      tests: [
        { name: 'het voorbeeld', code: 'assert_equal(reken("5 1 2 + 4 * +"), 17)' },
        { name: 'één getal', code: 'assert_equal(reken("42"), 42)' },
        { name: 'volgorde bij min', code: 'assert_equal(reken("7 2 -"), 5)\nassert_equal(reken("10 3 2 - -"), 9)' },
        { name: 'negatieve getallen', code: 'assert_equal(reken("-3 4 *"), -12)' },
      ],
      hint: 'De eerste die je eraf haalt, is het **rechter** getal. Dus eerst `b`, dan `a`.',
      explain: 'Geen haakjes, geen voorrangsregels. De volgorde zit al in de tekst.',
    },
    {
      kind: 'learn',
      title: 'Eerlijk wachten',
      body: `Dan de **wachtrij**. Alles wat eerlijk op volgorde moet: afdrukken op een printer, pakketjes in een router, bestellingen in een webwinkel.

Maak je er een met een gewone array, dan zit er een valkuil in. De voorste weghalen betekent: iedereen **opschuiven**. In Python is \`lijst.pop(0)\` dus langzaam bij lange lijsten.`,
    },
    {
      kind: 'learn',
      title: 'Laat de wijzer lopen',
      body: `De oplossing: laat iedereen **staan**, en verplaats alleen de wijzer naar wie er vooraan staat. Kom je aan het eind van de array, dan ga je gewoon verder bij het begin. Zo wordt de rij een **ring**.

Haal er een paar uit en zet er een paar bij, tot de rij over de nul heen loopt.`,
      widget: { type: 'ring', props: {} },
    },
    {
      kind: 'input',
      question: 'Een ring heeft $8$ plekken, genummerd $0$ tot en met $7$. De voorste staat op plek $6$, en er staan er $5$ in de rij. Op welke plek komt de volgende?',
      mode: 'number',
      answer: 3,
      explain: '$6 + 5 = 11$, en $11$ mod $8$ is $3$. De rij staat op $6, 7, 0, 1, 2$, dus $3$ is de eerste vrije.',
    },
    {
      kind: 'code',
      title: 'Een ring bouwen',
      body: 'Maak de klasse `Ring` af. `erin(x)` zet iets achteraan en geeft `True`. Is de ring vol, dan gebeurt er niets en krijg je `False`. `eruit()` geeft de voorste, of `None` als hij leeg is. Gebruik geen `append` en geen `pop`.',
      lang: 'python',
      starter: `class Ring:
    def __init__(self, maat):
        self.plek = [None] * maat
        self.voorste = 0
        self.aantal = 0

    def erin(self, x):
        return False

    def eruit(self):
        return None

r = Ring(3)
print([r.erin(x) for x in "abcd"])
print(r.eruit(), r.erin("e"), r.eruit(), r.eruit(), r.eruit(), r.eruit())
`,
      solution: `class Ring:
    def __init__(self, maat):
        self.plek = [None] * maat
        self.voorste = 0
        self.aantal = 0

    def erin(self, x):
        if self.aantal == len(self.plek):
            return False
        self.plek[(self.voorste + self.aantal) % len(self.plek)] = x
        self.aantal += 1
        return True

    def eruit(self):
        if self.aantal == 0:
            return None
        x = self.plek[self.voorste]
        self.voorste = (self.voorste + 1) % len(self.plek)
        self.aantal -= 1
        return x

r = Ring(3)
print([r.erin(x) for x in "abcd"])
print(r.eruit(), r.erin("e"), r.eruit(), r.eruit(), r.eruit(), r.eruit())
`,
      tests: [
        { name: 'vol is vol', code: 'r = Ring(3)\nassert_equal([r.erin(x) for x in "abcd"], [True, True, True, False])' },
        { name: 'eerst erin, eerst eruit', code: 'r = Ring(3)\nfor x in "abc":\n    r.erin(x)\nassert_equal([r.eruit() for _ in range(4)], ["a", "b", "c", None])' },
        { name: 'rond en rond', code: 'r = Ring(4)\nr.erin(-1)\nfor i in range(100):\n    assert_equal(r.erin(i), True)\n    assert_equal(r.eruit(), i - 1)\nassert_equal(len(r.plek), 4)' },
      ],
      hint: 'De eerste vrije plek is `(self.voorste + self.aantal) % len(self.plek)`.',
      explain: 'Geluid, video en toetsaanslagen lopen op je computer door zulke ringen. In Python zelf gebruik je `collections.deque`.',
    },
    {
      kind: 'choice',
      question: 'Je doorzoekt een doolhof. Alle kruispunten waar je nog heen moet, bewaar je ergens. Je wilt de uitgang die het **dichtst bij** is. Stapel of wachtrij?',
      options: [
        { text: 'Wachtrij', correct: true, why: 'Dan bekijk je eerst alles op afstand $1$, dan alles op afstand $2$, enzovoort. De eerste uitgang die je vindt, is de dichtstbijzijnde.' },
        { text: 'Stapel', why: 'Dan loop je steeds door op de laatste gang, zo diep mogelijk. Je vindt wel een uitgang, maar misschien een verre.' },
        { text: 'Dat maakt niet uit', why: 'Het is het enige verschil tussen twee beroemde algoritmen.' },
      ],
      explain: 'Met een wachtrij heet het **breedte eerst** (BFS), met een stapel **diepte eerst** (DFS). De rest van het programma is hetzelfde.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **stapel** geeft het laatste het eerst terug. Goed voor alles wat in elkaar zit.
- Een **wachtrij** geeft het eerste het eerst terug. Goed voor eerlijk en voor dichtbij eerst.
- Bij beide kosten erin en eruit maar één stap, mits je het slim doet.
- Een **ring** is een wachtrij die nooit hoeft op te schuiven.`,
    },
  ],
};

const hash: Lesson = {
  id: 'ds-hash',
  title: 'Hashtabellen',
  summary: 'Hoe een dictionary in constante tijd zoekt.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Niet zoeken maar rekenen',
      body: `Een array is snel als je het **plekje** weet. Maar meestal weet je iets anders: een naam, een woord, een klantnummer.

Het idee van een **hashtabel**: reken uit de sleutel zelf uit op welke plek hij hoort. Dan hoef je nooit te zoeken.

De simpelste som voor een getal is: neem de **rest** bij delen door het aantal plekken. (Een woord maak je eerst op een vaste manier tot een getal.)`,
    },
    {
      kind: 'input',
      question: 'De tabel heeft $11$ plekken, genummerd $0$ tot en met $10$. Op welke plek hoort sleutel $26$?',
      mode: 'number',
      answer: 4,
      explain: '$26 = 2 \\cdot 11 + 4$, dus plek $4$. Wil je later weten of $26$ erin zit? Zelfde som, en je kijkt meteen op plek $4$.',
    },
    {
      kind: 'learn',
      title: 'Bezet!',
      body: `Maar $15$ hoort óók op plek $4$, en $37$ ook. Dat heet een **botsing**. Wat nu?

Een manier is een lijstje per plek. Hier doen we het anders, zoals op een parkeerplaats: is je plek bezet, **probeer dan de volgende**. En de volgende. Tot er een vrij is.

De rode cijfers boven de tabel tonen in welke volgorde er gekeken wordt. Zoek $26$, en zet daarna $5$ erin.`,
      widget: { type: 'doorschuiven', props: {} },
    },
    {
      kind: 'input',
      question: 'In de figuur staan $15$, $26$ en $37$. Je zet er $5$ bij. Hoeveel plekken worden er bekeken, de vrije meegeteld?',
      widget: { type: 'doorschuiven', props: {} },
      mode: 'number',
      answer: 3,
      explain: 'Plek $5$ bezet, plek $6$ bezet, plek $7$ vrij. Terwijl $5$ zelf met niemand botste! Hij heeft last van de rij die er al stond.',
    },
    {
      kind: 'learn',
      title: 'Files',
      body: `Dat is een echt probleem. Bezette plekken gaan **klonteren**. En een grote klont vangt meer nieuwe sleutels, dus hij groeit nog harder. Net als een file.

Hoe voller de tabel, hoe erger. Donald Knuth rekende het in $1963$ uit. Is een deel $a$ van de tabel gevuld, dan bekijk je bij een sleutel die er **niet** in zit gemiddeld

$$\\tfrac12\\left(1 + \\frac{1}{(1 - a)^2}\\right)$$

plekken. Bij halfvol is dat $2{,}5$. Bij driekwart vol $8{,}5$. Bij $90\\%$ vol ruim $50$.`,
    },
    {
      kind: 'input',
      question: 'De tabel is voor $80\\%$ gevuld, dus $a = 0{,}8$. Hoeveel plekken bekijk je gemiddeld volgens de formule?',
      mode: 'number',
      answer: 13,
      hint: '$1 - a = 0{,}2$, en $0{,}2^2 = 0{,}04$.',
      explain: '$\\frac12(1 + \\frac{1}{0{,}04}) = \\frac12(1 + 25) = 13$. Daarom maakt een goede hashtabel zichzelf **op tijd groter**. Met verdubbelen, natuurlijk.',
    },
    {
      kind: 'learn',
      title: 'Weghalen is gevaarlijk',
      body: `Zoeken stopt bij de eerste **lege** plek. Logisch: had de sleutel bestaan, dan was hij daar wel neergezet.

Haal nu $15$ weg, met "plek leeg achterlaten". Zoek daarna $26$. Wat gaat er mis?

Doe daarna hetzelfde met "grafsteen achterlaten".`,
      widget: { type: 'doorschuiven', props: {} },
    },
    {
      kind: 'choice',
      question: 'Wat zegt een **grafsteen** tegen wie er zoekt?',
      options: [
        { text: '"Hier stond ooit iets. Zoek gerust verder."', correct: true, why: 'Bij het zoeken telt hij als bezet. Bij het toevoegen mag je de plek opnieuw gebruiken.' },
        { text: '"Stop maar, hier is niets."', why: 'Dat zegt een lege plek. En dat was nu juist het probleem.' },
        { text: '"Deze plek is voorgoed verloren."', why: 'Een nieuwe sleutel mag er gewoon komen staan.' },
      ],
      explain: 'De dictionary van Python doet het ook zo.',
    },
    {
      kind: 'code',
      title: 'Je eigen tabel',
      body: 'Maak `zoek` en `weg` af. `_plek(k)` geeft de plek waar sleutel `k` staat, of `None`. Loop vanaf `k % len(self.t)` steeds één verder (met een rest aan het eind). Stop bij `LEEG`. Een `STEEN` sla je over. `weg` zet er een `STEEN` neer.',
      lang: 'python',
      starter: `LEEG, STEEN = "leeg", "steen"

class Tabel:
    def __init__(self, maat):
        self.t = [LEEG] * maat

    def zet(self, k, waarde):
        i = self._plek(k)
        if i is None:
            i = k % len(self.t)
            while self.t[i] not in (LEEG, STEEN):
                i = (i + 1) % len(self.t)
        self.t[i] = (k, waarde)

    def _plek(self, k):
        return None

    def zoek(self, k):
        i = self._plek(k)
        return None if i is None else self.t[i][1]

    def weg(self, k):
        pass

d = Tabel(11)
for k, w in [(15, "vis"), (26, "kat"), (37, "uil")]:
    d.zet(k, w)
d.weg(15)
print(d.zoek(26), d.zoek(15))
`,
      solution: `LEEG, STEEN = "leeg", "steen"

class Tabel:
    def __init__(self, maat):
        self.t = [LEEG] * maat

    def zet(self, k, waarde):
        i = self._plek(k)
        if i is None:
            i = k % len(self.t)
            while self.t[i] not in (LEEG, STEEN):
                i = (i + 1) % len(self.t)
        self.t[i] = (k, waarde)

    def _plek(self, k):
        n = len(self.t)
        for stap in range(n):
            i = (k + stap) % n
            if self.t[i] == LEEG:
                return None
            if self.t[i] != STEEN and self.t[i][0] == k:
                return i
        return None

    def zoek(self, k):
        i = self._plek(k)
        return None if i is None else self.t[i][1]

    def weg(self, k):
        i = self._plek(k)
        if i is not None:
            self.t[i] = STEEN

d = Tabel(11)
for k, w in [(15, "vis"), (26, "kat"), (37, "uil")]:
    d.zet(k, w)
d.weg(15)
print(d.zoek(26), d.zoek(15))
`,
      tests: [
        { name: 'terugvinden na een botsing', code: 'd = Tabel(11)\nfor k in (15, 26, 37):\n    d.zet(k, k * 10)\nassert_equal([d.zoek(k) for k in (15, 26, 37, 4)], [150, 260, 370, None])' },
        { name: 'weghalen zonder schade', code: 'd = Tabel(11)\nfor k in (15, 26, 37):\n    d.zet(k, k * 10)\nd.weg(15)\nassert_equal([d.zoek(k) for k in (15, 26, 37)], [None, 260, 370])' },
        { name: 'overschrijven', code: 'd = Tabel(11)\nd.zet(15, "a")\nd.zet(26, "b")\nd.weg(15)\nd.zet(26, "c")\nassert_equal(d.zoek(26), "c")\nassert_equal(sum(type(x) is tuple for x in d.t), 1)' },
        { name: 'rond het eind, en vol', code: 'd = Tabel(3)\nfor k in (2, 5, 8):\n    d.zet(k, str(k))\nassert_equal([d.zoek(k) for k in (2, 5, 8, 11)], ["2", "5", "8", None])' },
      ],
      hint: 'Loop `for stap in range(n)`, zodat je ook stopt als de tabel helemaal vol is. Vergelijk pas met `self.t[i][0]` als het geen steen is.',
      explain: 'Dit is, met een beetje poetswerk, een echte `dict`.',
    },
    {
      kind: 'learn',
      title: 'Een sleutel mag niet veranderen',
      body: `Stel dat je iets als sleutel gebruikt, en het daarna **wijzigt**. Dan geeft de som ineens een andere plek. Het ding staat er nog, maar niemand vindt het ooit terug.

Daarom weigert Python een gewone lijst als sleutel: die kun je veranderen. Een **tuple**, zoals \`(3, 4)\`, kun je niet veranderen. Die mag dus wel.`,
    },
    {
      kind: 'choice',
      question: 'Je wilt bij elk vakje van een schaakbord onthouden wat erop staat. Wat gebruik je als sleutel in Python?',
      options: [
        { text: 'Een tuple: `bord[(3, 4)]`', correct: true, why: 'Een vast paar getallen. Precies goed.' },
        { text: 'Een lijst: `bord[[3, 4]]`', why: 'Dan krijg je `TypeError: unhashable type`. Nu weet je ook waarom.' },
      ],
      explain: 'Ook teksten en getallen kunnen niet veranderen, dus die mogen altijd.',
    },
    {
      kind: 'learn',
      title: 'Alleen de sleutels',
      body: `Soms wil je geen waarde bewaren, maar alleen weten: **heb ik dit al gezien?** Dan is een **set** genoeg. Dat is een hashtabel zonder waarden.

Het is een van de krachtigste trucs in het programmeren. Overal waar je "vergelijk elk ding met elk ander ding" zou doen, kun je vaak zeggen: "loop er één keer langs, en onthoud wat je zag".`,
    },
    {
      kind: 'code',
      title: 'Samen precies goed',
      body: 'Schrijf `paar(getallen, doel)`: zijn er twee **verschillende plekken** in de lijst waarvan de getallen samen `doel` zijn? Geef `True` of `False`. Loop maar **één** keer door de lijst. Bij elk getal $x$ is de vraag: heb ik $\\text{doel} - x$ al gezien?',
      lang: 'python',
      starter: `def paar(getallen, doel):
    gezien = set()
    return False

print(paar([3, 9, 14, 20], 23))
print(paar([3, 9, 14, 20], 18))
`,
      solution: `def paar(getallen, doel):
    gezien = set()
    for x in getallen:
        if doel - x in gezien:
            return True
        gezien.add(x)
    return False

print(paar([3, 9, 14, 20], 23))
print(paar([3, 9, 14, 20], 18))
`,
      tests: [
        { name: 'er is een paar', code: 'assert_equal(paar([3, 9, 14, 20], 23), True)' },
        { name: 'niet twee keer hetzelfde vakje', code: 'assert_equal(paar([3, 9, 14, 20], 18), False)' },
        { name: 'wel twee gelijke getallen', code: 'assert_equal(paar([9, 3, 9], 18), True)' },
        { name: 'honderdduizend getallen', code: 'assert_equal(paar(list(range(0, 200000, 2)), 100001), False)\nassert_equal(paar(list(range(0, 200000, 2)), 399994), True)' },
      ],
      hint: 'Eerst kijken of `doel - x` in `gezien` zit, en pas **daarna** `x` toevoegen. Anders maak je een paar met jezelf.',
      explain: 'Alle paren proberen zou bij honderdduizend getallen vijf miljard vergelijkingen kosten. Dit zijn er honderdduizend.',
    },
    {
      kind: 'choice',
      question: 'Waar is een hashtabel juist **slecht** in?',
      options: [
        { text: '"Geef alle sleutels tussen $20$ en $30$, op volgorde"', correct: true, why: 'De sleutels liggen door elkaar. Buren in waarde zijn geen buren in de tabel, dus je moet alles bekijken.' },
        { text: '"Zit $26$ erin?"', why: 'Daar is hij juist het allerbeste in.' },
        { text: '"Zet $26$ erbij"', why: 'Dat kost gemiddeld maar een paar stappen.' },
      ],
      explain: 'De prijs van al die snelheid is dat er geen **volgorde** meer in zit. Heb je die nodig, dan is er iets anders. Dat is de volgende les.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **hashtabel** rekent uit waar iets staat.
- Bij een **botsing** probeer je de volgende plek.
- Volle tabellen worden traag. Maak ze dus op tijd groter.
- Weghalen doe je met een **grafsteen**.
- Een sleutel mag niet kunnen veranderen.
- Er zit geen **volgorde** in.`,
    },
  ],
};

const bomen: Lesson = {
  id: 'ds-bomen',
  title: 'Binaire zoekbomen',
  summary: 'Gesorteerd bewaren en snel zoeken.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Gesorteerd én beweeglijk',
      body: `In een **gesorteerde array** zoek je razendsnel: kijk in het midden, gooi de helft weg, en herhaal. Maar er iets tussen zetten betekent opschuiven.

In een **hashtabel** is toevoegen snel, maar is de volgorde weg.

Kan het allebei? Ja. Leg de vraag "kleiner of groter?" vast in de **vorm** van je gegevens.`,
    },
    {
      kind: 'learn',
      title: 'Bij elke knoop een vraag',
      body: `Dit is een **binaire zoekboom**. Begin bovenaan. Zoek je iets kleiners? Ga naar links. Iets groters? Naar rechts.

Dat geldt bij **elke** knoop: alles links eronder is kleiner, alles rechts eronder is groter. Zoek een paar getallen op, en zet er een paar bij.`,
      widget: { type: 'zoekboom', props: {} },
    },
    {
      kind: 'input',
      question: 'Zoek $35$ in de boom. Hij zit er niet in. Na hoeveel vergelijkingen weet je dat zeker?',
      widget: { type: 'zoekboom', props: {} },
      mode: 'number',
      answer: 3,
      explain: 'Kleiner dan $40$, groter dan $20$, groter dan $30$, en daar houdt het op. De andere vier getallen heb je nooit bekeken.',
    },
    {
      kind: 'learn',
      title: 'Elke stap halveert',
      body: `Zit de boom mooi vol, dan heeft elke laag twee keer zoveel knopen als de laag erboven: $1, 2, 4, 8, \\ldots$

Met $h$ lagen passen er dus $2^h - 1$ in. En je hebt nooit meer dan $h$ vergelijkingen nodig. Voor een **miljoen** getallen zijn $20$ lagen genoeg.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel getallen passen er in een volle boom met $10$ lagen?',
      mode: 'number',
      answer: 1023,
      explain: '$2^{10} - 1 = 1023$. Elke extra laag verdubbelt het, plus één.',
    },
    {
      kind: 'learn',
      title: 'Op volgorde lezen',
      body: `Hoe krijg je alles gesorteerd eruit? Voor elke knoop geldt: eerst komt alles **links**, dan de knoop **zelf**, dan alles **rechts**.

Dat is meteen het hele algoritme:

1. lees de linkerboom op volgorde;
2. lees jezelf;
3. lees de rechterboom op volgorde.

Stap 1 en 3 zijn weer precies dezelfde klus, maar dan kleiner. Recursie dus.`,
    },
    {
      kind: 'order',
      question: 'Een boom heeft bovenaan $40$, links daaronder $20$ (met kinderen $10$ en $30$), en rechts $60$. In welke volgorde lees je ze met links, zelf, rechts?',
      items: ['$10$', '$20$', '$30$', '$40$', '$60$'],
      explain: 'Precies gesorteerd. Dat klopt altijd, hoe de boom er ook uitziet.',
    },
    {
      kind: 'code',
      title: 'Planten en zoeken',
      body: 'Een boom is `None` (leeg) of een drietal `(getal, links, rechts)`. Schrijf `erbij(boom, x)`, die een **nieuwe** boom geeft. Staat `x` er al, dan verandert er niets. Schrijf ook `zit_erin(boom, x)`.',
      lang: 'python',
      starter: `def erbij(boom, x):
    if boom is None:
        return (x, None, None)
    return boom

def zit_erin(boom, x):
    return False

b = None
for x in [40, 20, 60, 30]:
    b = erbij(b, x)
print(b)
print(zit_erin(b, 30), zit_erin(b, 35))
`,
      solution: `def erbij(boom, x):
    if boom is None:
        return (x, None, None)
    k, links, rechts = boom
    if x < k:
        return (k, erbij(links, x), rechts)
    if x > k:
        return (k, links, erbij(rechts, x))
    return boom

def zit_erin(boom, x):
    while boom is not None:
        k, links, rechts = boom
        if x == k:
            return True
        boom = links if x < k else rechts
    return False

b = None
for x in [40, 20, 60, 30]:
    b = erbij(b, x)
print(b)
print(zit_erin(b, 30), zit_erin(b, 35))
`,
      tests: [
        { name: 'de vorm klopt', code: 'b = None\nfor x in [40, 20, 60, 30]:\n    b = erbij(b, x)\nassert_equal(b, (40, (20, None, (30, None, None)), (60, None, None)))' },
        { name: 'dubbele tellen niet', code: 'b = erbij(erbij(erbij(None, 5), 3), 5)\nassert_equal(b, (5, (3, None, None), None))' },
        { name: 'zoeken', code: 'b = None\nfor x in [50, 25, 75, 10, 30, 60, 90]:\n    b = erbij(b, x)\nassert_equal([x for x in range(100) if zit_erin(b, x)], [10, 25, 30, 50, 60, 75, 90])\nassert_equal(zit_erin(None, 1), False)' },
      ],
      hint: 'Pak uit met `k, links, rechts = boom`. Is `x < k`, dan is het antwoord `(k, erbij(links, x), rechts)`.',
      explain: 'Je maakt alleen de knopen op het pad opnieuw. De rest van de boom wordt gewoon hergebruikt.',
    },
    {
      kind: 'code',
      title: 'Alles tussen twee grenzen',
      body: 'Hier is een hashtabel slecht in, en een boom goed. Schrijf `tussen(boom, a, b)`: een gesorteerde lijst met alle getallen van $a$ tot en met $b$. Sla takken over die zeker niets opleveren.',
      lang: 'python',
      starter: `def tussen(boom, a, b):
    if boom is None:
        return []
    k, links, rechts = boom
    return []

b = (40, (20, (10, None, None), (30, None, None)), (60, (50, None, None), (70, None, None)))
print(tussen(b, 25, 55))
`,
      solution: `def tussen(boom, a, b):
    if boom is None:
        return []
    k, links, rechts = boom
    uit = []
    if a < k:
        uit += tussen(links, a, b)
    if a <= k <= b:
        uit.append(k)
    if b > k:
        uit += tussen(rechts, a, b)
    return uit

b = (40, (20, (10, None, None), (30, None, None)), (60, (50, None, None), (70, None, None)))
print(tussen(b, 25, 55))
`,
      tests: [
        { name: 'een stukje', code: 'b = (40, (20, (10, None, None), (30, None, None)), (60, (50, None, None), (70, None, None)))\nassert_equal(tussen(b, 25, 55), [30, 40, 50])' },
        { name: 'grenzen tellen mee', code: 'b = (40, (20, (10, None, None), (30, None, None)), (60, (50, None, None), (70, None, None)))\nassert_equal(tussen(b, 20, 60), [20, 30, 40, 50, 60])' },
        { name: 'alles en niets', code: 'b = (40, (20, (10, None, None), (30, None, None)), (60, (50, None, None), (70, None, None)))\nassert_equal(tussen(b, 0, 99), [10, 20, 30, 40, 50, 60, 70])\nassert_equal(tussen(b, 41, 49), [])\nassert_equal(tussen(None, 0, 9), [])' },
        { name: 'slaat takken over', code: 'b = (40, "hier mag je niet komen", (60, None, None))\nassert_equal(tussen(b, 50, 70), [60])' },
      ],
      hint: 'Links hoef je alleen te kijken als `a < k`. Rechts alleen als `b > k`.',
      explain: '"Alle vluchten tussen negen en tien uur", "alle klanten van Ka tot en met Kr": dit is wat databases de hele dag doen.',
    },
    {
      kind: 'learn',
      title: 'Iets weghalen',
      body: `Er zijn drie gevallen:

- **geen kinderen**: gewoon weghalen;
- **één kind**: het kind neemt de plek over;
- **twee kinderen**: dan wordt het lastig. Wie mag er op die plek staan? Het moet groter zijn dan alles links, en kleiner dan alles rechts.

Dat is de **kleinste van de rechterkant**. Haal \`40\` weg en kijk wie er opschuift.`,
      widget: { type: 'zoekboom', props: {} },
    },
    {
      kind: 'input',
      question: 'Een knoop $80$ heeft links $70$, en rechts $90$. Onder $90$ hangen links $85$ en rechts $95$. Je haalt $80$ weg. Welk getal komt op die plek?',
      mode: 'number',
      answer: 85,
      explain: 'De kleinste van de rechterkant is $85$. Groter dan $70$, en kleiner dan $90$ en $95$. Alles blijft kloppen.',
    },
    {
      kind: 'learn',
      title: 'Als het misgaat',
      body: `Een zoekboom heeft een zwakke plek. Hier zijn dezelfde zeven getallen, maar **op volgorde** erin gezet.

Dat is geen boom meer, maar een lange tak. Zoek $70$ maar eens op: je moet langs alles. En gegevens komen heel vaak op volgorde binnen.`,
      widget: { type: 'zoekboom', props: { s0: 'op' } },
    },
    {
      kind: 'input',
      question: 'Je zet $1000$ getallen op volgorde in zo\'n boom. Hoeveel lagen krijgt hij?',
      mode: 'number',
      answer: 1000,
      explain: 'Elk nieuw getal is het grootste, en komt dus rechts onderaan. Een perfecte boom zou aan $10$ lagen genoeg hebben. In willekeurige volgorde worden het er gemiddeld zo\'n $22$, en dat is prima.',
    },
    {
      kind: 'learn',
      title: 'Zichzelf rechtzetten',
      body: `In $1962$ bedachten Georgi Adelson-Velski en Jevgeni Landis een boom die **zichzelf rechtzet**. Is de ene kant bij een knoop meer dan één laag dieper dan de andere, dan volgt er een **draai**: een kind gaat omhoog, de ouder gaat omlaag.

De volgorde van links naar rechts blijft daarbij precies gelijk.

Zet "zelf rechtzetten" aan en weer uit. Voeg daarna $80$ en $90$ toe.`,
      widget: { type: 'zoekboom', props: { s0: 'op', a0: 1 } },
    },
    {
      kind: 'learn',
      title: 'Brede bomen voor schijven',
      body: `Een database staat op een schijf, en van een schijf lezen is traag. Dan wil je vooral **weinig stappen**.

De oplossing: geef elke knoop niet twee, maar honderden takken. Zo'n knoop past precies in één blok van de schijf. Dat heet een **B-boom**. Bijna elke database gebruikt hem.`,
    },
    {
      kind: 'input',
      question: 'Elke knoop heeft $200$ takken. Je mag $4$ stappen zetten. Hoeveel verschillende plekken kun je dan bereiken, in **miljarden**?',
      mode: 'number',
      answer: 1.6,
      unit: 'miljard',
      explain: '$200^4 = 1\\,600\\,000\\,000$. Vier keer lezen, en je hebt één regel uit ruim anderhalf miljard gevonden.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- In een **zoekboom** staat links alles wat kleiner is, en rechts alles wat groter is.
- Links, zelf, rechts lezen geeft alles **gesorteerd**.
- Zoeken, toevoegen en weghalen kosten zoveel stappen als de boom **hoog** is.
- Gegevens op volgorde maken hem scheef. Een boom die zichzelf **rechtzet** lost dat op.
- Databases gebruiken brede **B-bomen**.`,
    },
  ],
};

const heaps: Lesson = {
  id: 'ds-heaps',
  title: 'Heaps en prioriteitswachtrijen',
  summary: 'Altijd snel bij het kleinste element.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Wie is er het ergst aan toe?',
      body: `Op de spoedeisende hulp ben je niet aan de beurt omdat je het eerst kwam. Wie het **dringendst** is, gaat voor. En er komen de hele tijd nieuwe mensen binnen.

Zoiets heet een **prioriteitswachtrij**. Je wilt twee dingen snel kunnen: iemand erbij zetten, en de dringendste eruit halen.

Alles steeds helemaal sorteren kan. Maar dat is meer werk dan nodig. Je hoeft immers alleen te weten wie **nu** de eerste is.`,
    },
    {
      kind: 'learn',
      title: 'Half gesorteerd is genoeg',
      body: `Een **heap** is een boom met één simpele regel: **elke ouder is kleiner dan zijn kinderen**. Meer niet.

Links en rechts hebben dus geen vaste volgorde, zoals bij een zoekboom. Maar de kleinste van allemaal staat zeker bovenaan.

Zet er een getal bij en haal er een uit. Kijk na elke keer of de regel nog klopt.`,
      widget: { type: 'heap', props: {} },
    },
    {
      kind: 'choice',
      question: 'Wat weet je **zeker** bij een heap?',
      options: [
        { text: 'De op een na kleinste staat direct onder de top', correct: true, why: 'Zijn ouder moet kleiner zijn, en er is er maar één die kleiner is: de top.' },
        { text: 'De grootste staat helemaal rechtsonder', why: 'De grootste staat ergens zonder kinderen, maar waar precies weet je niet.' },
        { text: 'Van links naar rechts is alles gesorteerd', why: 'Dat geldt bij een zoekboom. Hier is er tussen links en rechts geen afspraak.' },
      ],
      explain: 'Een heap weet weinig. En juist daardoor is hij goedkoop bij te houden.',
    },
    {
      kind: 'learn',
      title: 'Een boom zonder pijlen',
      body: `Nu het mooiste. Vul de boom laag voor laag, van links naar rechts, zonder gaten. Dan kun je hem gewoon in een **array** zetten. De pijlen reken je uit:

- de kinderen van plek $i$ staan op $2i + 1$ en $2i + 2$;
- de ouder van plek $i$ staat op $\\frac{i - 1}{2}$, naar beneden afgerond.

Tik op een getal in de figuur om het te controleren.`,
      widget: { type: 'heap', props: {} },
    },
    {
      kind: 'input',
      question: 'Op welke plek staat de **ouder** van plek $12$?',
      mode: 'number',
      answer: 5,
      explain: '$\\frac{12 - 1}{2} = 5{,}5$, naar beneden afgerond is dat $5$. Klopt dat? De kinderen van $5$ staan op $11$ en $12$. Ja.',
    },
    {
      kind: 'learn',
      title: 'Erin: omhoog klimmen',
      body: `Een nieuw getal zet je **achteraan**. Daar is altijd plek, en zo komen er geen gaten.

Misschien klopt de regel nu niet meer. Is het nieuwe getal kleiner dan zijn ouder? **Wissel** ze. En kijk dan weer naar de nieuwe ouder. Tot het klopt, of tot je bovenaan bent.`,
    },
    {
      kind: 'input',
      question: 'Zet in de figuur het getal $4$ erin. Hoeveel keer wordt er gewisseld?',
      widget: { type: 'heap', props: {} },
      mode: 'number',
      answer: 2,
      explain: 'Achteraan is plek $7$. Eerst wisselen met $12$, dan met $8$. Daarna is de ouder $3$, en die is kleiner. Klaar.',
    },
    {
      kind: 'code',
      title: 'Erbij zetten',
      body: 'Schrijf `erin(a, x)`. De lijst `a` is een heap. Zet `x` achteraan, en wissel zolang hij kleiner is dan zijn ouder. Verander `a` zelf, en geef niets terug.',
      lang: 'python',
      starter: `def erin(a, x):
    a.append(x)

h = [3, 8, 5, 12, 9, 7, 20]
erin(h, 4)
print(h)
`,
      solution: `def erin(a, x):
    a.append(x)
    i = len(a) - 1
    while i > 0:
        ouder = (i - 1) // 2
        if a[ouder] <= a[i]:
            break
        a[ouder], a[i] = a[i], a[ouder]
        i = ouder

h = [3, 8, 5, 12, 9, 7, 20]
erin(h, 4)
print(h)
`,
      tests: [
        { name: 'het voorbeeld', code: 'h = [3, 8, 5, 12, 9, 7, 20]\nerin(h, 4)\nassert_equal(h, [3, 4, 5, 8, 9, 7, 20, 12])' },
        { name: 'helemaal naar boven', code: 'h = [3, 8, 5]\nerin(h, 1)\nassert_equal(h, [1, 3, 5, 8])' },
        { name: 'altijd een heap', code: 'import random\nrandom.seed(4)\nh = []\nfor _ in range(300):\n    erin(h, random.randrange(1000))\nassert all(h[(i - 1) // 2] <= h[i] for i in range(1, 300))\nassert_equal(h[0], min(h))' },
      ],
      hint: 'Houd bij waar het getal nu staat met `i`. De ouder is `(i - 1) // 2`. Wisselen gaat met `a[p], a[q] = a[q], a[p]`.',
      explain: 'Je klimt hoogstens één keer per laag. Bij een miljoen getallen zijn dat er twintig.',
    },
    {
      kind: 'learn',
      title: 'Eruit: omlaag zakken',
      body: `De kleinste staat bovenaan. Haal je hem weg, dan is er een gat in de top. Vul dat met de **achterste**: die kon het makkelijkst gemist worden.

Die is daar veel te groot. Laat hem dus **zakken**: wissel met een kind, en nog een keer, tot het klopt.`,
    },
    {
      kind: 'choice',
      question: 'De top is $20$, en zijn kinderen zijn $8$ en $5$. Met wie moet je wisselen?',
      options: [
        { text: 'Met $5$, de kleinste van de twee', correct: true, why: 'Dan komt $5$ boven $8$ en boven $20$. Dat klopt allebei.' },
        { text: 'Met $8$', why: 'Dan staat $8$ boven $5$, en klopt de regel daar meteen niet meer.' },
        { text: 'Maakt niet uit', why: 'Probeer het met $8$, en kijk naar de andere tak.' },
      ],
      explain: 'De nieuwe ouder moet kleiner zijn dan **beide**, dus het moet de kleinste zijn.',
    },
    {
      kind: 'code',
      title: 'De kleinste eruit',
      body: 'Schrijf `eruit(a)`: haal de kleinste uit de heap en geef hem terug. Haal de achterste van de lijst, zet die bovenaan, en laat hem zakken. Wissel steeds met het **kleinste** kind, zolang dat kleiner is.',
      lang: 'python',
      starter: `def eruit(a):
    return a.pop(0)

h = [3, 8, 5, 12, 9, 7, 20]
print(eruit(h), h)
`,
      solution: `def eruit(a):
    laatste = a.pop()
    if not a:
        return laatste
    kleinste, a[0] = a[0], laatste
    i = 0
    while 2 * i + 1 < len(a):
        kind = 2 * i + 1
        if kind + 1 < len(a) and a[kind + 1] < a[kind]:
            kind += 1
        if a[i] <= a[kind]:
            break
        a[i], a[kind] = a[kind], a[i]
        i = kind
    return kleinste

h = [3, 8, 5, 12, 9, 7, 20]
print(eruit(h), h)
`,
      tests: [
        { name: 'het voorbeeld', code: 'h = [3, 8, 5, 12, 9, 7, 20]\nassert_equal(eruit(h), 3)\nassert_equal(h, [5, 8, 7, 12, 9, 20])' },
        { name: 'de laatste', code: 'h = [7]\nassert_equal(eruit(h), 7)\nassert_equal(h, [])' },
        { name: 'een kind of twee kinderen', code: 'h = [1, 2]\nassert_equal([eruit(h), eruit(h)], [1, 2])\nh = [1, 3, 2]\nassert_equal([eruit(h), eruit(h), eruit(h)], [1, 2, 3])' },
        { name: 'alles eruit is gesorteerd', code: 'import random\nrandom.seed(9)\ng = [random.randrange(500) for _ in range(200)]\nh = sorted(g)\nassert_equal([eruit(h) for _ in range(200)], sorted(g))' },
      ],
      hint: 'Vergeet het rechterkind niet: bestaat `kind + 1`, en is die kleiner, neem dan die. En let op als de lijst leeg wordt na `pop`.',
      explain: 'Zie de laatste test: alles erin, en alles er weer uit, is een sorteermethode. Die heet **heapsort**.',
    },
    {
      kind: 'learn',
      title: 'Alleen de besten bewaren',
      body: `Een zoekmachine vindt tien miljoen pagina's, en jij wilt de beste **tien**. Alles sorteren is zonde.

Houd een heap bij van maar tien stuks, met de **slechtste van de tien** bovenaan. Komt er iets beters langs dan die slechtste? Dan gaat de slechtste eruit, en de nieuwe erin. De rest gooi je meteen weg.

Zo heb je maar tien plekken nodig, hoe lang de stroom ook is.`,
    },
    {
      kind: 'code',
      title: 'De grootste k',
      body: 'In Python zit een heap ingebouwd: `heapq.heappush(h, x)` zet erin, `heapq.heappop(h)` haalt de kleinste eruit, en `h[0]` is de kleinste. Schrijf `grootste(stroom, k)`: de $k$ grootste getallen, van **groot naar klein**. Bewaar nooit meer dan $k + 1$ getallen tegelijk.',
      lang: 'python',
      starter: `import heapq

def grootste(stroom, k):
    h = []
    for x in stroom:
        heapq.heappush(h, x)
    return h

print(grootste([5, 40, 12, 33, 8, 27], 3))
`,
      solution: `import heapq

def grootste(stroom, k):
    h = []
    for x in stroom:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)
    return sorted(h, reverse=True)

print(grootste([5, 40, 12, 33, 8, 27], 3))
`,
      tests: [
        { name: 'drie grootste', code: 'assert_equal(grootste([5, 40, 12, 33, 8, 27], 3), [40, 33, 27])' },
        { name: 'minder dan k', code: 'assert_equal(grootste([2, 9], 5), [9, 2])' },
        { name: 'een lange stroom', code: 'assert_equal(grootste((i * 7919 % 100003 for i in range(100000)), 4), sorted((i * 7919 % 100003 for i in range(100000)), reverse=True)[:4])' },
      ],
      hint: 'Zet elk getal erin. Zijn het er dan meer dan `k`, haal dan de kleinste eruit.',
      explain: 'Gek maar waar: om de **grootste** te bewaren, gebruik je een heap met de **kleinste** bovenaan.',
    },
    {
      kind: 'choice',
      question: 'Een zoekboom geeft je ook snel de kleinste. Waarom dan toch een heap?',
      options: [
        { text: 'Hij is simpeler: geen pijlen, geen scheve vormen, alles in één array', correct: true, why: 'Als je alleen de kleinste nodig hebt, is dat genoeg. En het scheelt veel geheugen en tijd.' },
        { text: 'In een heap kun je ook snel elk ander getal vinden', why: 'Juist niet! Om te weten of $17$ erin zit, moet je bijna alles bekijken.' },
        { text: 'Een heap geeft de getallen gesorteerd', why: 'Alleen als je ze er één voor één uithaalt.' },
      ],
      explain: 'Een goede vuistregel: kies de structuur die **net genoeg** kan.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **heap** heeft één regel: ouders zijn kleiner dan hun kinderen.
- Hij past zonder pijlen in een **array**. Ouder en kinderen reken je uit.
- Erin: achteraan zetten en omhoog **klimmen**.
- Eruit: de achterste naar boven, en laten **zakken**.
- Beide kosten één stap per laag: twintig bij een miljoen.
- Navigatie, simulaties en zoekmachines draaien erop.`,
    },
  ],
};

const unionfind: Lesson = {
  id: 'ds-unionfind',
  title: 'Union-find',
  summary: 'Groepen samenvoegen in bijna constante tijd.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Horen wij bij elkaar?',
      body: `Er zijn duizend eilanden. Elke dag wordt er ergens een brug gebouwd tussen twee eilanden. En steeds is de vraag: kun je nu **van hier naar daar** lopen?

Je hoeft de route niet te weten. Alleen of ze bij elkaar horen.

Twee dingen moeten dus snel: twee groepen **samenvoegen**, en vragen of twee dingen in **dezelfde groep** zitten.`,
    },
    {
      kind: 'learn',
      title: 'Idee 1: kleuren',
      body: `Geef elke groep een kleur. Zelfde kleur, zelfde groep. Vragen is dan heel snel: twee kleuren vergelijken.

Maar samenvoegen is duur. Voeg je blauw bij rood, dan moet je alle blauwe eilanden **overschilderen**. Bij grote groepen is dat telkens veel werk.

Kan het luier?`,
    },
    {
      kind: 'learn',
      title: 'Idee 2: een baas',
      body: `Geef elke groep een **baas**. Iedereen wijst naar iemand, en als je de pijlen volgt, kom je bij de baas uit. Zelfde baas, zelfde groep.

Samenvoegen? Laat de ene baas naar de andere wijzen. **Eén pijl**, en de hele groep is mee verhuisd.

Tik op twee letters. Voeg daarna ook groepen samen die al groter zijn.`,
      widget: { type: 'groepen', props: {} },
    },
    {
      kind: 'choice',
      question: '$A$ wijst naar $B$. $B$ wijst naar $D$. $C$ wijst naar $D$. $D$ wijst naar niemand. $E$ wijst ook naar niemand. Wie zitten er in dezelfde groep als $A$?',
      options: [
        { text: '$B$, $C$ en $D$', correct: true, why: 'Ze komen allemaal bij baas $D$ uit.' },
        { text: 'Alleen $B$', why: 'Volg de pijlen verder: $B$ wijst zelf ook weer door.' },
        { text: '$B$ en $D$', why: '$C$ komt ook bij $D$ uit, en hoort er dus ook bij.' },
      ],
      explain: '$E$ is zijn eigen baas, in een groep van één.',
    },
    {
      kind: 'code',
      title: 'Zoek de baas',
      body: 'In de lijst `p` staat bij elk nummer naar wie het wijst. Een baas wijst naar **zichzelf**. Schrijf `baas(p, i)`. Schrijf dan `voeg(p, a, b)`: laat de baas van `a` naar de baas van `b` wijzen. Geef `True` als er echt iets is samengevoegd, en `False` als ze al bij elkaar hoorden.',
      lang: 'python',
      starter: `def baas(p, i):
    return i

def voeg(p, a, b):
    return False

p = list(range(6))
print(voeg(p, 0, 1), voeg(p, 1, 2), voeg(p, 0, 2))
print(p, baas(p, 0) == baas(p, 2), baas(p, 0) == baas(p, 5))
`,
      solution: `def baas(p, i):
    while p[i] != i:
        i = p[i]
    return i

def voeg(p, a, b):
    a, b = baas(p, a), baas(p, b)
    if a == b:
        return False
    p[a] = b
    return True

p = list(range(6))
print(voeg(p, 0, 1), voeg(p, 1, 2), voeg(p, 0, 2))
print(p, baas(p, 0) == baas(p, 2), baas(p, 0) == baas(p, 5))
`,
      tests: [
        { name: 'baas zoeken', code: 'assert_equal([baas([1, 3, 3, 3, 4], i) for i in range(5)], [3, 3, 3, 3, 4])' },
        { name: 'samenvoegen', code: 'p = list(range(6))\nassert_equal([voeg(p, 0, 1), voeg(p, 1, 2), voeg(p, 0, 2)], [True, True, False])\nassert_equal(baas(p, 0) == baas(p, 2), True)\nassert_equal(baas(p, 0) == baas(p, 5), False)' },
        { name: 'hele groepen verhuizen mee', code: 'p = list(range(8))\nfor a, b in [(0, 1), (2, 3), (4, 5), (0, 3), (5, 1)]:\n    voeg(p, a, b)\nassert_equal(len({baas(p, i) for i in range(6)}), 1)\nassert_equal(len({baas(p, i) for i in range(8)}), 3)' },
      ],
      hint: 'Loop met `while p[i] != i: i = p[i]`. In `voeg` zoek je eerst allebei de bazen op.',
      explain: 'Vergeet je de bazen op te zoeken, en laat je `a` zelf wijzen, dan raakt de rest van de groep zijn baas kwijt.',
    },
    {
      kind: 'learn',
      title: 'De lange rij',
      body: `Druk op "Voeg op een rij samen". Eerst $A$ met $B$, dan $B$ met $C$, enzovoort.

Dat valt tegen. Je krijgt een lange **ketting**. Kies $A$ en zoek zijn baas: je moet langs iedereen. Bij een miljoen eilanden is dat een miljoen stappen.`,
      widget: { type: 'groepen', props: {} },
    },
    {
      kind: 'learn',
      title: 'Truc 1: klein onder groot',
      body: `Bij het samenvoegen mag je zelf kiezen wie de baas wordt. Doe dat slim: de **kleinste** groep gaat onder de **grootste**.

Druk nu weer op "Voeg op een rij samen". Wat een verschil.`,
      widget: { type: 'groepen', props: { g0: 1 } },
    },
    {
      kind: 'learn',
      title: 'Waarom werkt dat zo goed?',
      body: `Kijk naar één eiland. Wanneer wordt zijn pad naar de baas één stap langer? Alleen als zijn groep onder een andere groep komt. En dat gebeurt alleen als die andere **minstens even groot** is.

Dus elke keer dat jouw pad langer wordt, **verdubbelt** jouw groep minstens. En hoe vaak kan iets verdubbelen? Bij $8$ eilanden hoogstens $3$ keer, want $2^3 = 8$.`,
    },
    {
      kind: 'input',
      question: 'Er zijn $1000$ eilanden, en je voegt altijd klein onder groot. Hoe lang kan een pad naar de baas dan **hoogstens** worden?',
      mode: 'number',
      answer: 9,
      hint: 'Hoe vaak kun je verdubbelen voordat je boven de $1000$ komt?',
      explain: '$2^9 = 512$ past nog, $2^{10} = 1024$ niet meer. Dus hoogstens $9$ stappen, in plaats van $999$.',
    },
    {
      kind: 'learn',
      title: 'Truc 2: het pad inkorten',
      body: `Je hebt net een lang pad gelopen om de baas te vinden. Zonde als dat werk verloren gaat. Laat dus iedereen die je onderweg tegenkwam meteen **rechtstreeks** naar de baas wijzen.

De volgende keer zijn ze er in één stap. Maak een ketting, kies $A$, en druk op "Kort het pad in".`,
      widget: { type: 'groepen', props: {} },
    },
    {
      kind: 'code',
      title: 'De snelle versie',
      body: 'Maak nu `baas` slimmer: loop naar de baas, en laat daarna **iedereen op het pad** rechtstreeks naar hem wijzen. En maak `voeg` slimmer: `n[i]` is de grootte van de groep van baas `i`. Hang de kleine onder de grote, en tel de groottes op. Zijn ze even groot, dan maakt het niet uit.',
      lang: 'python',
      starter: `def baas(p, i):
    while p[i] != i:
        i = p[i]
    return i

def voeg(p, n, a, b):
    a, b = baas(p, a), baas(p, b)
    if a == b:
        return False
    p[a] = b
    return True

p, n = list(range(8)), [1] * 8
for i in range(7):
    voeg(p, n, i, i + 1)
print(p, max(n))
`,
      solution: `def baas(p, i):
    top = i
    while p[top] != top:
        top = p[top]
    while p[i] != top:
        p[i], i = top, p[i]
    return top

def voeg(p, n, a, b):
    a, b = baas(p, a), baas(p, b)
    if a == b:
        return False
    if n[a] > n[b]:
        a, b = b, a
    p[a] = b
    n[b] += n[a]
    return True

p, n = list(range(8)), [1] * 8
for i in range(7):
    voeg(p, n, i, i + 1)
print(p, max(n))
`,
      tests: [
        { name: 'het pad wordt kort', code: 'p = [1, 2, 3, 4, 4]\nassert_equal(baas(p, 0), 4)\nassert_equal(p, [4, 4, 4, 4, 4])' },
        { name: 'klein onder groot', code: 'p, n = list(range(5)), [1] * 5\nvoeg(p, n, 0, 1)\nvoeg(p, n, 1, 2)\nb = baas(p, 0)\nvoeg(p, n, 0, 3)\nassert_equal(baas(p, 3), b)\nassert_equal(n[b], 4)' },
        { name: 'al samen', code: 'p, n = list(range(3)), [1] * 3\nassert_equal([voeg(p, n, 0, 1), voeg(p, n, 1, 0)], [True, False])\nassert_equal(sorted(n), [1, 1, 2])' },
        { name: 'duizend op een rij: korte paden', code: 'p, n = list(range(1000)), [1] * 1000\nfor i in range(999):\n    voeg(p, n, i, i + 1)\ndef pad(i):\n    stappen = 0\n    while p[i] != i:\n        i = p[i]\n        stappen += 1\n    return stappen\nassert max(pad(i) for i in range(1000)) <= 9, "er is een pad van meer dan 9 stappen"' },
      ],
      hint: 'Loop in `baas` twee keer over het pad. De tweede keer: bewaar de volgende **voordat** je de pijl verlegt.',
      explain: 'Twaalf regels extra, en het gaat van traag naar bijna gratis.',
    },
    {
      kind: 'learn',
      title: 'Bijna gratis',
      body: `Hoe snel is het met beide trucs samen? Robert Tarjan zocht het in $1975$ uit, en het antwoord is een van de vreemdste in de informatica.

Het is **net niet** constant. Het aantal stappen groeit mee met een functie die zo krankzinnig langzaam stijgt, dat hij voor elk aantal dat in ons heelal past hoogstens $4$ is.

In theorie groeit het dus. In de praktijk merkt niemand dat ooit.`,
    },
    {
      kind: 'code',
      title: 'Eilanden tellen',
      body: 'Een kaart is een lijst van even lange teksten. `#` is land, `.` is water. Vakjes land die **naast of onder** elkaar liggen horen bij hetzelfde eiland. Schrijf `eilanden(kaart)`: hoeveel zijn het er? Begin met elk stuk land als eigen eiland. Bij elke geslaagde samenvoeging is er één minder.',
      lang: 'python',
      starter: `def baas(p, i):
    while p[i] != i:
        p[i] = p[p[i]]
        i = p[i]
    return i

def eilanden(kaart):
    p = {(r, k): (r, k) for r, rij in enumerate(kaart) for k, t in enumerate(rij) if t == "#"}
    aantal = len(p)
    return aantal

print(eilanden(["##..#",
                "#...#",
                "..#..",
                "###.#"]))
`,
      solution: `def baas(p, i):
    while p[i] != i:
        p[i] = p[p[i]]
        i = p[i]
    return i

def eilanden(kaart):
    p = {(r, k): (r, k) for r, rij in enumerate(kaart) for k, t in enumerate(rij) if t == "#"}
    aantal = len(p)
    for (r, k) in list(p):
        for buur in [(r + 1, k), (r, k + 1)]:
            if buur in p:
                a, b = baas(p, (r, k)), baas(p, buur)
                if a != b:
                    p[a] = b
                    aantal -= 1
    return aantal

print(eilanden(["##..#",
                "#...#",
                "..#..",
                "###.#"]))
`,
      tests: [
        { name: 'het voorbeeld', code: 'assert_equal(eilanden(["##..#", "#...#", "..#..", "###.#"]), 4)' },
        { name: 'schuin telt niet', code: 'assert_equal(eilanden(["#.#", ".#.", "#.#"]), 5)' },
        { name: 'een rondje is één eiland', code: 'assert_equal(eilanden(["###", "#.#", "###"]), 1)' },
        { name: 'alleen zee', code: 'assert_equal(eilanden(["...", "..."]), 0)' },
      ],
      hint: 'Kijk per stuk land alleen naar rechts en naar onder: dan heb je elk paar buren precies één keer. Zit de buur in `p`, vergelijk dan de bazen.',
      explain: 'Zo vindt een computer losse voorwerpen in een foto, en rekenen natuurkundigen uit of water door poreus gesteente heen kan.',
    },
    {
      kind: 'choice',
      question: 'Wat kan union-find **niet**?',
      options: [
        { text: 'Een brug weer weghalen, en de groep splitsen', correct: true, why: 'De pijlen vertellen niet welke brug wie verbond. Je zou opnieuw moeten beginnen.' },
        { text: 'Tellen hoeveel groepen er zijn', why: 'Dat kan: begin met alle losse dingen, en trek er één af bij elke geslaagde samenvoeging.' },
        { text: 'Zeggen of twee dingen bij elkaar horen', why: 'Dat is nu juist waar het voor gemaakt is.' },
      ],
      explain: 'Weer dezelfde les: hij kan weinig, en dat weinige doet hij ongelooflijk goed.',
    },
    {
      kind: 'learn',
      title: 'Welke kies je?',
      body: `De hele cursus in één tabel:

| ik wil vooral… | gebruik |
| --- | --- |
| plek $i$ opvragen | array |
| het laatste terug | stapel |
| eerlijk op volgorde | wachtrij |
| iets op naam vinden | hashtabel |
| gesorteerd, of tussen twee grenzen | zoekboom |
| steeds de kleinste | heap |
| groepen samenvoegen | union-find |`,
    },
    {
      kind: 'choice',
      question: 'Een taxi-app houdt duizenden ritten bij. Telkens is de vraag: welke rit moet **het eerst** vertrekken? Er komen steeds ritten bij. Welke structuur?',
      options: [
        { text: 'Een heap', correct: true, why: 'Steeds de vroegste eruit, en nieuwe erbij. Precies een prioriteitswachtrij.' },
        { text: 'Een wachtrij', why: 'Die geeft de rit die het eerst **geboekt** is, niet die het eerst vertrekt.' },
        { text: 'Een hashtabel', why: 'Die kent geen volgorde. Je zou steeds alles moeten nalopen.' },
      ],
      explain: 'Vraag je altijd eerst af: wat doe ik het **vaakst**? De rest volgt vanzelf.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Union-find** houdt groepen bij door iedereen naar een baas te laten wijzen.
- Samenvoegen is één pijl verleggen.
- **Klein onder groot** houdt de paden kort.
- Onderweg het **pad inkorten** maakt het bijna gratis.
- Kies een datastructuur op wat je het vaakst doet, en neem er een die net genoeg kan.`,
    },
  ],
};

export const datastructuren: Course = {
  id: 'datastructuren',
  track: 'code',
  title: 'Datastructuren',
  tagline: 'De juiste structuur maakt een traag programma razendsnel.',
  description: 'Lijsten, stapels, wachtrijen, hashtabellen, bomen en heaps: je bouwt ze allemaal zelf, meet hun snelheid, en leert wanneer je welke kiest.',
  level: 'midden',
  art: 'tree',
  prereq: ['python', 'algoritmen'],
  lessons: [lijsten, stapels, hash, bomen, heaps, unionfind],
};
