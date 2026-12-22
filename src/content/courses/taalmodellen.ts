import type { Course, Lesson } from '../../types';

// Hoe taalmodellen werken: voorspellen, tokens, vectoren, attention, de transformer, kiezen, en de grenzen.

const volgende: Lesson = {
  id: 'tl-volgende',
  title: 'Het volgende woord',
  summary: 'Tekst voorspellen door te tellen: een model op basis van woordparen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Maak de zin af',
      body: `"Ik poets elke avond mijn …"

Je wist het meteen. Waarschijnlijk *tanden*. Misschien *schoenen*. Vast niet *olifant*.

Je hebt dus een gevoel voor hoe **waarschijnlijk** een volgend woord is. Een taalmodel doet precies dat, en eigenlijk alleen dat: het geeft aan elk mogelijk volgend stukje een **kans**.

Alles wat zo'n model lijkt te kunnen, van brieven schrijven tot vragen beantwoorden, komt uit die ene truc. In deze cursus bouw je hem na.`,
    },
    {
      kind: 'choice',
      question: 'Een model moet "Er was eens een …" afmaken. Wat komt er **uit** het model?',
      options: [
        { text: 'Een lange lijst: voor elk woord dat het kent een kans', correct: true, why: 'Bijvoorbeeld koning $12\\%$, meisje $9\\%$, heks $5\\%$, en zo verder. Samen $100\\%$.' },
        { text: 'Eén woord', why: 'Dat woord wordt er **daarna** uit gekozen. Hoe, dat zie je in les 6.' },
        { text: 'Een heel sprookje', why: 'Een sprookje ontstaat pas door het model steeds opnieuw te vragen: en nu?' },
      ],
      explain: 'Onthoud dit goed: een model geeft kansen, geen antwoorden.',
    },
    {
      kind: 'learn',
      title: 'Gewoon tellen',
      body: `Hoe kom je aan die kansen? De eenvoudigste manier: neem een stapel tekst, en **tel** wat er na elk woord komt.

Dit model kent maar twaalf zinnetjes. Bekijk ze even. Laat het dan een paar zinnen schrijven, en let op wat het onthoudt: alleen het blauwe woord.`,
      widget: { type: 'woordteller', props: {} },
    },
    {
      kind: 'input',
      question: 'Na `de` kwam $19$ keer een woord, waarvan $6$ keer `kat`. Welke kans geeft het model aan `kat`?',
      mode: 'number',
      answer: '6/19',
      tolerance: 0.02,
      hint: 'Een breuk mag, of een getal zoals $0{,}32$.',
      explain: '$\\frac{6}{19} \\approx 0{,}32$. Deel het aantal door het totaal, meer is het niet.',
    },
    {
      kind: 'code',
      title: 'Tel de paren',
      body: 'Schrijf `tel(tekst)`. Geef een dictionary waarin bij elk woord staat hoe vaak elk **volgend** woord erachter kwam. Splits op spaties.',
      lang: 'python',
      starter: `def tel(tekst):
    woorden = tekst.split()
    paren = {}
    return paren

t = tel("de kat ziet de hond en de kat slaapt")
print(t)
`,
      solution: `def tel(tekst):
    woorden = tekst.split()
    paren = {}
    for a, b in zip(woorden, woorden[1:]):
        rij = paren.setdefault(a, {})
        rij[b] = rij.get(b, 0) + 1
    return paren

t = tel("de kat ziet de hond en de kat slaapt")
print(t)
`,
      tests: [
        { name: 'na "de"', code: 'assert_equal(tel("de kat ziet de hond en de kat slaapt")["de"], {"kat": 2, "hond": 1})' },
        { name: 'alles', code: 'assert_equal(tel("a b a b b"), {"a": {"b": 2}, "b": {"a": 1, "b": 1}})' },
        { name: 'het laatste woord', code: 'assert "slaapt" not in tel("de kat slaapt"), "na het laatste woord kwam niets"' },
      ],
      hint: '`zip(woorden, woorden[1:])` geeft alle paren van buren. Gebruik `paren.setdefault(a, {})`.',
      explain: 'Dat was het **trainen**. Bij dit model is leren gewoon tellen. Al in $1913$ deed Andrej Markov dit met de hand, voor $20\\,000$ letters uit een gedicht van Poesjkin.',
    },
    {
      kind: 'learn',
      title: 'Steeds opnieuw',
      body: `Eén woord voorspellen is nog geen tekst. De truc is een lus:

1. geef het model de tekst tot nu toe;
2. kies een volgend woord uit de kansen;
3. plak het erachter;
4. ga terug naar 1.

Het model schrijft dus woord voor woord, en leest daarbij steeds zijn **eigen** woorden terug. Ook de allergrootste modellen werken zo.`,
    },
    {
      kind: 'code',
      title: 'Laat het schrijven',
      body: 'Schrijf `schrijf(paren, begin, n)`. Begin met het woord `begin`, en plak er hoogstens `n` woorden achter. Neem steeds het woord dat het **vaakst** volgde. Kent het model geen vervolg, stop dan. Geef de tekst terug.',
      lang: 'python',
      starter: `def tel(tekst):
    woorden, paren = tekst.split(), {}
    for a, b in zip(woorden, woorden[1:]):
        rij = paren.setdefault(a, {})
        rij[b] = rij.get(b, 0) + 1
    return paren

def schrijf(paren, begin, n):
    woorden = [begin]
    return " ".join(woorden)

paren = tel("de kat zit op de kat zijn mat en de hond zit op de bank")
print(schrijf(paren, "de", 12))
`,
      solution: `def tel(tekst):
    woorden, paren = tekst.split(), {}
    for a, b in zip(woorden, woorden[1:]):
        rij = paren.setdefault(a, {})
        rij[b] = rij.get(b, 0) + 1
    return paren

def schrijf(paren, begin, n):
    woorden = [begin]
    for _ in range(n):
        rij = paren.get(woorden[-1])
        if not rij:
            break
        woorden.append(max(rij, key=rij.get))
    return " ".join(woorden)

paren = tel("de kat zit op de kat zijn mat en de hond zit op de bank")
print(schrijf(paren, "de", 12))
`,
      tests: [
        { name: 'een paar woorden', code: 'assert_equal(schrijf(tel("ik zie ik zie wat jij niet ziet"), "wat", 3), "wat jij niet ziet")' },
        { name: 'stopt op tijd', code: 'assert_equal(schrijf(tel("dit is het einde"), "is", 10), "is het einde")\nassert_equal(schrijf({}, "hallo", 5), "hallo")' },
        { name: 'het vaakste woord', code: 'assert_equal(schrijf(tel("a b a c a c"), "a", 1), "a c")' },
      ],
      hint: 'Het laatste woord is `woorden[-1]`. Het vaakste vervolg is `max(rij, key=rij.get)`.',
      explain: 'Bekijk de uitvoer: *de kat zit op de kat zit op de kat …* Het model draait een rondje.',
    },
    {
      kind: 'choice',
      question: 'Waarom blijft het hangen in "de kat zit op de kat zit op de kat …"?',
      options: [
        { text: 'Het ziet alleen het laatste woord, en kiest daarna altijd hetzelfde', correct: true, why: 'Na `de` komt altijd `kat`, na `kat` altijd `zit`, en zo kom je weer bij `de`. Het weet niet dat het daar al was.' },
        { text: 'Er zit een fout in de code', why: 'De code doet wat er gevraagd is. Het model is gewoon heel vergeetachtig.' },
        { text: 'Er waren te weinig woorden', why: 'Met meer tekst wordt het rondje langer, maar het blijft een rondje.' },
      ],
      explain: 'Twee dingen kunnen helpen: niet altijd het vaakste woord kiezen, en **verder terugkijken**.',
    },
    {
      kind: 'learn',
      title: 'Verder terugkijken',
      body: `Laat het model nu naar **twee** woorden kijken. Na "op de" komt een plek om te zitten. Na "ziet de" komt een dier. Dat verschil zag het eerst niet.

De zinnen worden beter. Maar let ook op iets anders: er valt steeds minder te kiezen.`,
      widget: { type: 'woordteller', props: { n0: 2 } },
    },
    {
      kind: 'input',
      question: 'Waarom kijken we dan niet tien woorden terug? Neem een woordenlijst van $10\\,000$ woorden. Hoeveel verschillende **paren** van twee woorden zijn er? Antwoord in miljoenen.',
      mode: 'number',
      answer: 100,
      unit: 'miljoen',
      explain: '$10\\,000 \\cdot 10\\,000 = 100$ miljoen. Bij drietallen zijn het er een **biljoen**. De meeste kom je nooit tegen, ook niet in alle boeken ter wereld.',
    },
    {
      kind: 'learn',
      title: 'Tellen loopt vast',
      body: `Bijna elke zin van meer dan een paar woorden is **nieuw**. Niemand schreef hem eerder. Zoek je hem op in je tellingen, dan vind je: nul keer.

Toch weet jij wat er kan volgen op *"De ijsbeer keek verbaasd naar zijn nieuwe …"*. Want een ijsbeer lijkt op andere dieren, en "nieuwe" ken je ook.

Een goed model moet dus weten welke woorden op elkaar **lijken**. Voor een teller is \`kat\` net zo verschillend van \`hond\` als van \`belasting\`. Dat gaan we oplossen in les 3.`,
    },
    {
      kind: 'code',
      title: 'Hoe goed is een model?',
      body: `Een model is goed als het niet **verrast** wordt. Gaf het aan het woord dat echt kwam een kans $p$, dan is de verrassing $-\\log_2 p$. Bij $p = \\frac12$ is dat $1$, bij $p = \\frac18$ is het $3$.

Schrijf \`verrassing(kansen)\`: de **gemiddelde** verrassing over een rij kansen.`,
      lang: 'python',
      starter: `from math import log2

def verrassing(kansen):
    return 1 - sum(kansen) / len(kansen)

print(verrassing([0.5, 0.125]))
`,
      solution: `from math import log2

def verrassing(kansen):
    return sum(-log2(p) for p in kansen) / len(kansen)

print(verrassing([0.5, 0.125]))
`,
      tests: [
        { name: 'een half en een achtste', code: 'assert_equal(verrassing([0.5, 0.125]), 2.0)' },
        { name: 'nooit verrast', code: 'assert_equal(verrassing([1, 1, 1]), 0.0)' },
        { name: 'gokken uit 1024 woorden', code: 'assert_equal(verrassing([1 / 1024] * 7), 10.0)' },
      ],
      hint: 'Tel `-log2(p)` op voor alle kansen, en deel door hoeveel het er zijn.',
      explain: 'Dit is het rapportcijfer waarmee taalmodellen getraind worden. Lager is beter. Het is de entropie uit de informatietheorie, in actie.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een taalmodel geeft een **kans** aan elk mogelijk volgend stukje tekst.
- Schrijven is een lus: voorspellen, kiezen, erachter plakken, opnieuw.
- Het simpelste model **telt** wat er na een woord kwam.
- Verder terugkijken helpt. Maar bijna elke lange zin is nieuw, en dan valt er niets te tellen.
- Een goed model wordt weinig **verrast**.`,
    },
  ],
};

const tokens: Lesson = {
  id: 'tl-tokens',
  title: 'Tokens',
  summary: 'Waarom een model niet in woorden maar in stukjes woord rekent.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een vaste lijst',
      body: `Een model rekent met getallen. Dus krijgt elk stukje tekst een **nummer**, uit een vaste lijst. Maar welke stukjes zetten we op die lijst?

- **Hele woorden?** Dan is hij nooit compleet. *Fietsenmakersknecht* staat er niet op. En elke tikfout is een onbekend woord.
- **Losse letters?** Dan past alles. Maar een letter zegt bijna niets, en elke zin wordt vreselijk lang.`,
    },
    {
      kind: 'choice',
      question: 'Wat is een slimme middenweg?',
      options: [
        { text: 'Vaak voorkomende stukken heel houden, en zeldzame woorden uit kleinere stukjes maken', correct: true, why: 'Zo past alles, en blijven gewone zinnen kort.' },
        { text: 'Alleen woorden van hoogstens vijf letters toestaan', why: 'Dan kun je de meeste teksten niet meer lezen.' },
        { text: 'Alle zeldzame woorden weglaten', why: 'Juist namen en vaktermen zijn zeldzaam, en vaak het belangrijkst.' },
      ],
      explain: 'Die stukjes heten **tokens**. De vraag is: wie bepaalt welke stukken handig zijn? Dat laten we de tekst zelf doen.',
    },
    {
      kind: 'learn',
      title: 'Plak het vaakste paar',
      body: `Begin met losse letters. Zoek welk **paar** het vaakst naast elkaar staat, en maak daar één nieuw token van. Dan opnieuw. En opnieuw.

Druk rustig door. Kijk na twee stappen eens goed: welke Nederlandse uitgangen heeft de methode zelf ontdekt? En wat gebeurt er met het woord onderaan, dat ze nooit gezien heeft?`,
      widget: { type: 'tokenknip', props: {} },
    },
    {
      kind: 'choice',
      question: 'De eerste twee nieuwe tokens waren `en` en `er`. Hoe wist de methode dat dit zinvolle stukjes Nederlands zijn?',
      options: [
        { text: 'Dat wist ze niet. Ze komen gewoon vaak voor, en dat is geen toeval', correct: true, why: 'Uitgangen gebruik je bij heel veel woorden. Dus staan ze vanzelf bovenaan.' },
        { text: 'Ze gebruikte een grammaticaboek', why: 'Er zit geen regel over taal in. Alleen tellen.' },
        { text: 'De letters e, n en r zijn klinkers', why: 'Alleen de e is een klinker. En de methode weet niet wat een klinker is.' },
      ],
      explain: 'Dit is het patroon van de hele cursus: simpel rekenwerk met heel veel tekst, en er komt structuur uit die niemand erin stopte.',
    },
    {
      kind: 'input',
      question: 'Druk tot het eind door, en typ `fietsenwerker` in het vak. In hoeveel tokens valt het uiteen?',
      widget: { type: 'tokenknip', props: { k0: 12 } },
      mode: 'number',
      answer: 3,
      explain: '`fietsen`, `werk` en `er`. Een nieuw woord, gemaakt van bekende stukken. Het model kan er dus iets mee.',
    },
    {
      kind: 'code',
      title: 'Het vaakste paar',
      body: 'Schrijf `vaakste_paar(woorden)`. Je krijgt een lijst met paren `(stukjes, aantal)`: een woord in stukjes, en hoe vaak het voorkomt. Geef het paar buren dat in totaal het vaakst voorkomt. Zijn er geen buren meer, geef dan `None`.',
      lang: 'python',
      starter: `def vaakste_paar(woorden):
    telling = {}
    return None

print(vaakste_paar([(["l", "o", "p", "e", "n"], 8), (["w", "e", "r", "k", "e", "n"], 7)]))
`,
      solution: `def vaakste_paar(woorden):
    telling = {}
    for stukjes, aantal in woorden:
        for paar in zip(stukjes, stukjes[1:]):
            telling[paar] = telling.get(paar, 0) + aantal
    return max(telling, key=telling.get) if telling else None

print(vaakste_paar([(["l", "o", "p", "e", "n"], 8), (["w", "e", "r", "k", "e", "n"], 7)]))
`,
      tests: [
        { name: 'lopen en werken', code: 'assert_equal(vaakste_paar([(["l", "o", "p", "e", "n"], 8), (["w", "e", "r", "k", "e", "n"], 7)]), ("e", "n"))' },
        { name: 'het aantal telt mee', code: 'assert_equal(vaakste_paar([(["a", "b"], 2), (["a", "b"], 2), (["c", "d"], 5)]), ("c", "d"))' },
        { name: 'geen buren', code: 'assert_equal(vaakste_paar([(["lopen"], 8)]), None)' },
      ],
      hint: '`zip(stukjes, stukjes[1:])` geeft de buren. Tel er steeds `aantal` bij op, niet $1$.',
      explain: 'Dezelfde manier van tellen als in de vorige les. Alleen nu met letters in plaats van woorden.',
    },
    {
      kind: 'code',
      title: 'Plakken',
      body: 'Schrijf `plak(stukjes, paar)`. Loop van links naar rechts, en maak van elk voorkomen van het paar één stukje.',
      lang: 'python',
      starter: `def plak(stukjes, paar):
    uit = []
    i = 0
    while i < len(stukjes):
        uit.append(stukjes[i])
        i += 1
    return uit

print(plak(["w", "e", "r", "k", "e", "n"], ("e", "n")))
`,
      solution: `def plak(stukjes, paar):
    uit = []
    i = 0
    while i < len(stukjes):
        if tuple(stukjes[i:i + 2]) == paar:
            uit.append(paar[0] + paar[1])
            i += 2
        else:
            uit.append(stukjes[i])
            i += 1
    return uit

print(plak(["w", "e", "r", "k", "e", "n"], ("e", "n")))
`,
      tests: [
        { name: 'werken', code: 'assert_equal(plak(["w", "e", "r", "k", "e", "n"], ("e", "n")), ["w", "e", "r", "k", "en"])' },
        { name: 'vaker in één woord', code: 'assert_equal(plak(list("banaan"), ("a", "n")), ["b", "an", "a", "an"])' },
        { name: 'geen overlap', code: 'assert_equal(plak(["a", "a", "a"], ("a", "a")), ["aa", "a"])' },
        { name: 'niets te plakken', code: 'assert_equal(plak(["x"], ("a", "b")), ["x"])' },
      ],
      hint: 'Kijk of `tuple(stukjes[i:i + 2]) == paar`. Zo ja, schuif dan **twee** plekken op.',
      explain: 'Deze methode heet **byte pair encoding**. Philip Gage bedacht haar in $1994$ om bestanden kleiner te maken. Ruim twintig jaar later bleek ze perfect voor taalmodellen.',
    },
    {
      kind: 'code',
      title: 'De hele lijst leren',
      body: 'Zet het in een lus. Schrijf `leer(woorden, n)`: doe hoogstens `n` keer "zoek het vaakste paar en plak het overal". Geef de lijst van nieuwe tokens, in volgorde. `woorden` is een dictionary, zoals `{"lopen": 8}`.',
      lang: 'python',
      starter: `def vaakste_paar(woorden):
    telling = {}
    for stukjes, aantal in woorden:
        for paar in zip(stukjes, stukjes[1:]):
            telling[paar] = telling.get(paar, 0) + aantal
    return max(telling, key=telling.get) if telling else None

def plak(stukjes, paar):
    uit, i = [], 0
    while i < len(stukjes):
        if tuple(stukjes[i:i + 2]) == paar:
            uit.append(paar[0] + paar[1])
            i += 2
        else:
            uit.append(stukjes[i])
            i += 1
    return uit

def leer(woorden, n):
    stand = [(list(w), aantal) for w, aantal in woorden.items()]
    nieuw = []
    return nieuw

print(leer({"lopen": 8, "loper": 3, "werken": 7, "werker": 3}, 6))
`,
      solution: `def vaakste_paar(woorden):
    telling = {}
    for stukjes, aantal in woorden:
        for paar in zip(stukjes, stukjes[1:]):
            telling[paar] = telling.get(paar, 0) + aantal
    return max(telling, key=telling.get) if telling else None

def plak(stukjes, paar):
    uit, i = [], 0
    while i < len(stukjes):
        if tuple(stukjes[i:i + 2]) == paar:
            uit.append(paar[0] + paar[1])
            i += 2
        else:
            uit.append(stukjes[i])
            i += 1
    return uit

def leer(woorden, n):
    stand = [(list(w), aantal) for w, aantal in woorden.items()]
    nieuw = []
    for _ in range(n):
        paar = vaakste_paar(stand)
        if paar is None:
            break
        stand = [(plak(stukjes, paar), aantal) for stukjes, aantal in stand]
        nieuw.append(paar[0] + paar[1])
    return nieuw

print(leer({"lopen": 8, "loper": 3, "werken": 7, "werker": 3}, 6))
`,
      tests: [
        { name: 'de eerste stap', code: 'assert_equal(leer({"lopen": 8, "werken": 7}, 1), ["en"])' },
        { name: 'nieuwe tokens tellen mee', code: 'assert_equal(leer({"aab": 3, "ab": 2}, 2), ["ab", "aab"])' },
        { name: 'stopt als alles vastzit', code: 'assert_equal(leer({"en": 4}, 10), ["en"])\nassert_equal(leer({"a": 1}, 3), [])' },
      ],
      hint: 'In elke ronde: paar zoeken, stoppen bij `None`, `stand` opnieuw maken met `plak`, en het nieuwe token bewaren.',
      explain: 'Grote modellen doen dit op een enorme berg tekst, tot er tienduizenden of zelfs honderdduizenden tokens zijn.',
    },
    {
      kind: 'input',
      question: 'Een vuistregel voor Engels: één token is ongeveer driekwart woord. Hoeveel tokens telt een Engelse tekst van $1500$ woorden dan ongeveer?',
      mode: 'number',
      answer: 2000,
      tolerance: 0.03,
      explain: '$1500 : 0{,}75 = 2000$. In het Nederlands zijn het er meestal wat meer. De lijst is vooral op Engels gemaakt, dus onze woorden vallen vaker in stukken.',
    },
    {
      kind: 'choice',
      question: 'Vraag een taalmodel hoeveel r-en er in *aardbeientaart* zitten, en het kan zich vergissen. Waarom juist hierin?',
      options: [
        { text: 'Het ziet geen letters, maar een paar nummers van tokens', correct: true, why: 'Alsof iemand je vraagt hoeveel streepjes er in een Chinees teken zitten dat je alleen van naam kent.' },
        { text: 'Tellen is te moeilijk voor een computer', why: 'Voor een gewoon programma is het één regel. Het model krijgt de letters alleen niet te zien.' },
        { text: 'Het woord is te lang', why: 'Ook bij korte woorden kan het misgaan.' },
      ],
      explain: 'Het antwoord is $2$. Een model kan het wel leren, of het woord eerst letter voor letter uitschrijven. Dan ziet het de letters wél.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een model werkt met **tokens**: stukjes tekst uit een vaste lijst, elk met een nummer.
- Gewone woorden zijn één token. Zeldzame woorden bestaan uit een paar stukken.
- De lijst ontstaat door steeds het **vaakste paar** aan elkaar te plakken.
- Daardoor kan elk woord, ook een nieuw woord of een tikfout.
- Het model ziet nummers, geen letters. Dat verklaart een paar rare fouten.`,
    },
  ],
};

const vectoren: Lesson = {
  id: 'tl-vectoren',
  title: 'Woorden als vectoren',
  summary: 'Betekenis als richting: koning − man + vrouw ≈ koningin.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Nummers zeggen niets',
      body: `Stel dat \`kat\` nummer $4711$ is, en \`hond\` nummer $209$. Lijken die op elkaar? Aan de nummers zie je niets.

We willen dat woorden die op elkaar **lijken**, ook dicht bij elkaar **liggen**. Zoals steden op een kaart. Een stad heeft daar twee getallen voor: hoe ver naar het oosten, en hoe ver naar het noorden.

Een woord krijgt ook zo'n rijtje getallen. Alleen zijn het er geen twee, maar honderden. Zo'n rijtje heet een **vector**.`,
    },
    {
      kind: 'learn',
      title: 'Kijk naar de buren',
      body: `Maar hoe weet je wat op elkaar lijkt? Lees deze zinnen:

- *De **zork** blafte naar de postbode.*
- *Ze liet de **zork** uit in het park.*

Je hebt nooit van een zork gehoord. Toch weet je nu ongeveer wat het is. Je zag het aan de **woorden eromheen**.

De taalkundige John Firth schreef in $1957$ al: een woord leer je kennen aan het gezelschap waarin het verkeert. Woorden met dezelfde buren betekenen ongeveer hetzelfde. En buren kun je tellen!`,
    },
    {
      kind: 'code',
      title: 'Tel de buren',
      body: 'Schrijf `buren(zinnen, woord)`. Tel alle **andere** woorden die in dezelfde zin staan als `woord`. Geef een dictionary.',
      lang: 'python',
      starter: `def buren(zinnen, woord):
    telling = {}
    return telling

zinnen = ["de hond blaft hard", "de zork blaft vaak", "de trein rijdt hard"]
for w in ("hond", "zork", "trein"):
    print(w, buren(zinnen, w))
`,
      solution: `def buren(zinnen, woord):
    telling = {}
    for zin in zinnen:
        woorden = zin.split()
        if woord in woorden:
            for w in woorden:
                if w != woord:
                    telling[w] = telling.get(w, 0) + 1
    return telling

zinnen = ["de hond blaft hard", "de zork blaft vaak", "de trein rijdt hard"]
for w in ("hond", "zork", "trein"):
    print(w, buren(zinnen, w))
`,
      tests: [
        { name: 'hond', code: 'assert_equal(buren(["de hond blaft hard", "de trein rijdt hard"], "hond"), {"de": 1, "blaft": 1, "hard": 1})' },
        { name: 'meer zinnen', code: 'assert_equal(buren(["a b c", "c a", "b c"], "a"), {"b": 1, "c": 2})' },
        { name: 'onbekend woord', code: 'assert_equal(buren(["a b"], "x"), {})' },
        { name: 'hele woorden', code: 'assert_equal(buren(["de hondenmand is vol"], "hond"), {})' },
      ],
      hint: 'Splits elke zin. Staat het woord erin, tel dan alle andere woorden.',
      explain: 'Elk woord heeft nu een rijtje getallen: hoe vaak elk ander woord in de buurt stond. Dat **is** al een vector.',
    },
    {
      kind: 'learn',
      title: 'Lijken twee pijlen op elkaar?',
      body: `Teken elke vector als een pijl vanuit de oorsprong. Wijzen twee pijlen ongeveer **dezelfde kant** op, dan lijken de woorden op elkaar.

De lengte telt niet mee. Een woord dat vaker voorkomt heeft een langere pijl, maar betekent niet ineens iets anders.

We meten dus de **hoek**. Dat gaat met de cosinus: $1$ is dezelfde richting, $0$ is haaks, en $-1$ is tegenovergesteld.

$$\\cos = \\frac{a \\cdot b}{|a| \\, |b|}$$

Boven staat het inproduct: keer elkaar, en optellen. Onder staan de twee lengtes.`,
    },
    {
      kind: 'input',
      question: 'Neem $a = (3, 4)$ en $b = (4, 3)$. Beide hebben lengte $5$. Hoe groot is de cosinus?',
      mode: 'number',
      answer: '24/25',
      tolerance: 0.005,
      explain: '$3 \\cdot 4 + 4 \\cdot 3 = 24$, en $5 \\cdot 5 = 25$. Dus $\\frac{24}{25} = 0{,}96$. Die lijken erg op elkaar.',
    },
    {
      kind: 'code',
      title: 'De cosinus',
      body: 'Schrijf `cosinus(a, b)` voor twee lijsten van dezelfde lengte.',
      lang: 'python',
      starter: `from math import sqrt

def cosinus(a, b):
    return sum(x * y for x, y in zip(a, b))

print(cosinus([3, 4], [4, 3]))
`,
      solution: `from math import sqrt

def cosinus(a, b):
    boven = sum(x * y for x, y in zip(a, b))
    return boven / sqrt(sum(x * x for x in a)) / sqrt(sum(y * y for y in b))

print(cosinus([3, 4], [4, 3]))
`,
      tests: [
        { name: 'bijna dezelfde kant op', code: 'assert_equal(cosinus([3, 4], [4, 3]), 0.96)' },
        { name: 'de lengte telt niet', code: 'assert_equal(cosinus([1, 2, 2], [10, 20, 20]), 1.0)' },
        { name: 'haaks en tegenover', code: 'assert_equal([cosinus([1, 0], [0, 5]), cosinus([2, 0], [-3, 0])], [0.0, -1.0])' },
      ],
      hint: 'De lengte van `a` is `sqrt(sum(x * x for x in a))`. Deel door allebei de lengtes.',
      explain: 'Zoekmachines gebruiken dit ook: jouw vraag is een vector, elke pagina is een vector, en je krijgt de pagina\'s die dezelfde kant op wijzen.',
    },
    {
      kind: 'learn',
      title: 'Een richting heeft betekenis',
      body: `Nu de verrassing. Niet alleen de **plek** betekent iets, ook de **stap** van het ene woord naar het andere.

Zet de stap van *man* naar *koning*. Je gaat dan vooral omhoog, richting "koninklijk". Zet je dezelfde stap vanaf *vrouw*, dan kom je uit bij *koningin*.

$$\\text{koning} - \\text{man} + \\text{vrouw} \\approx \\text{koningin}$$

Probeer zelf andere stappen. Bekijk ook de landen.`,
      widget: { type: 'woordkaart', props: {} },
    },
    {
      kind: 'input',
      question: 'Reken er zelf een na. Neem man $= (1, 1)$, koning $= (1, 5)$ en vrouw $= (4, 1)$. Je komt uit op $(4, y)$. Hoe groot is $y$?',
      mode: 'number',
      answer: 5,
      explain: 'De stap van man naar koning is $(0, 4)$. Vanaf vrouw: $(4, 1 + 4) = (4, 5)$.',
    },
    {
      kind: 'code',
      title: 'Zoek het vierde woord',
      body: 'Schrijf `vierde(kaart, a, b, c)`. Zet de stap van `a` naar `b`, maar begin bij `c`. Geef het woord dat daar het **dichtst** bij ligt. Sla `a`, `b` en `c` zelf over.',
      lang: 'python',
      starter: `kaart = {
    "man": (1.2, 1.1), "vrouw": (4.2, 1.3), "koning": (1.4, 4.6), "koningin": (4.5, 4.7),
    "jongen": (0.9, 0.3), "meisje": (4.0, 0.4), "prins": (0.5, 3.5), "prinses": (3.5, 3.6),
}

def vierde(kaart, a, b, c):
    doel = [z + y - x for x, y, z in zip(kaart[a], kaart[b], kaart[c])]
    return c

print(vierde(kaart, "man", "koning", "vrouw"))
print(vierde(kaart, "jongen", "meisje", "prins"))
`,
      solution: `kaart = {
    "man": (1.2, 1.1), "vrouw": (4.2, 1.3), "koning": (1.4, 4.6), "koningin": (4.5, 4.7),
    "jongen": (0.9, 0.3), "meisje": (4.0, 0.4), "prins": (0.5, 3.5), "prinses": (3.5, 3.6),
}

def vierde(kaart, a, b, c):
    doel = [z + y - x for x, y, z in zip(kaart[a], kaart[b], kaart[c])]
    def ver(w):
        return sum((p - q) ** 2 for p, q in zip(kaart[w], doel))
    return min((w for w in kaart if w not in (a, b, c)), key=ver)

print(vierde(kaart, "man", "koning", "vrouw"))
print(vierde(kaart, "jongen", "meisje", "prins"))
`,
      tests: [
        { name: 'koningin', code: 'assert_equal(vierde(kaart, "man", "koning", "vrouw"), "koningin")' },
        { name: 'andere stappen', code: 'assert_equal([vierde(kaart, "jongen", "meisje", "prins"), vierde(kaart, "man", "jongen", "vrouw")], ["prinses", "meisje"])' },
        { name: 'drie getallen per woord', code: 'k = {"a": (0, 0, 0), "b": (1, 0, 0), "c": (0, 5, 5), "d": (1, 5, 4), "e": (9, 9, 9)}\nassert_equal(vierde(k, "a", "b", "c"), "d")' },
      ],
      hint: 'De afstand in het kwadraat is `sum((p - q) ** 2 for p, q in zip(kaart[w], doel))`. Neem de kleinste met `min(..., key=...)`.',
      explain: 'Dat overslaan is een beetje valsspelen. Bij echte modellen ligt het beginwoord zelf vaak het dichtstbij. De truc werkt mooi, maar niet zo perfect als soms wordt verteld.',
    },
    {
      kind: 'choice',
      question: 'Wie bepaalt bij een echt model op welke plek elk woord komt te liggen?',
      options: [
        { text: 'Niemand. De getallen beginnen willekeurig, en worden bijgesteld tot het voorspellen beter gaat', correct: true, why: 'Gradiëntafdaling, net als bij een neuraal netwerk. Woorden met dezelfde buren schuiven vanzelf naar elkaar toe.' },
        { text: 'Taalkundigen, die elk woord invullen', why: 'Dat zou tienduizenden woorden keer honderden getallen zijn. Onbegonnen werk.' },
        { text: 'Het alfabet', why: 'Dan lagen *kat* en *kast* naast elkaar, en *kat* en *poes* ver uiteen.' },
      ],
      explain: 'In $2013$ liet een groep rond Tomáš Mikolov zien hoe goed dit werkt, met ongeveer $300$ getallen per woord. De richtingen voor "koninklijk" of "hoofdstad" had niemand erin gestopt.',
    },
    {
      kind: 'learn',
      title: 'Ook vooroordelen zijn richtingen',
      body: `Een model leert van teksten van mensen. In $2016$ onderzochten wetenschappers zo'n woordkaart, gemaakt van nieuwsberichten. De stap van *man* naar *vrouw* bracht je van *programmeur* naar *huisvrouw*.

Niemand had dat bedoeld. Maar zo stonden de woorden nu eenmaal bij elkaar in de teksten. Het model gaf de vooroordelen gewoon door.

Dat onthouden we voor de laatste les.`,
    },
    {
      kind: 'choice',
      question: 'Lees: "Ik bracht geld naar de **bank**" en "Ik zat buiten op de **bank**." Wat gaat er mis als `bank` één vaste vector heeft?',
      options: [
        { text: 'Hij ligt ergens tussen geld en stoelen in, en klopt dus in geen van beide zinnen', correct: true, why: 'Een mengsel van twee betekenissen. Het hangt van de zin af welke je nodig hebt.' },
        { text: 'Niets, het is hetzelfde woord', why: 'Dezelfde letters, maar iets heel anders. Op de ene zit je, bij de andere pin je.' },
        { text: 'Het model kiest automatisch de goede', why: 'Hoe dan? Er is maar één rijtje getallen, en dat ligt vast.' },
      ],
      explain: 'De vector van een woord moet dus kunnen **verschuiven**, door wat eromheen staat. Hoe dat gaat, is de grote vondst van de volgende les.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Elk token krijgt een **vector**: een rijtje van honderden getallen.
- Woorden met dezelfde **buren** liggen dicht bij elkaar.
- Met de **cosinus** meet je of twee vectoren dezelfde kant op wijzen.
- Ook een **stap** heeft betekenis: koning − man + vrouw ≈ koningin.
- De plekken worden geleerd, met de vooroordelen uit de tekst erbij.`,
    },
  ],
};

const attention: Lesson = {
  id: 'tl-attention',
  title: 'Attention',
  summary: 'Welke eerdere woorden zijn nu belangrijk? Gewogen gemiddelden met softmax.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Kijk eens om je heen',
      body: `Lees je *"Ik bracht geld naar de bank"*, dan kijk je bij *bank* even terug. *Geld*! Aha, dat soort bank.

Een model kan dat ook. Elk woord **kijkt terug** naar de woorden ervoor. Het bepaalt hoe belangrijk elk daarvan is, en neemt daar iets van mee. Dat heet **attention**, aandacht.

Bekijk zin 1 en zin 2. Hoe hoger het blauw, hoe meer aandacht. En zie waar *bank* heen schuift.`,
      widget: { type: 'letop', props: {} },
    },
    {
      kind: 'choice',
      question: 'Kies zin 3: "van het geld kocht ik een bank". Bedoeld is iets om op te zitten. Wat doet het model?',
      widget: { type: 'letop', props: { s0: 2 } },
      options: [
        { text: 'Het schuift naar geld, en zit er dus naast', correct: true, why: 'Het ziet *geld* en laat zich meeslepen. Dat *kocht* hier belangrijker is, snapt dit kleine model niet.' },
        { text: 'Het schuift naar zitten', why: 'Kijk naar de rode stip. Die ligt rechtsonder, bij het geld.' },
        { text: 'Het schuift helemaal niet', why: 'Bijna de helft van de aandacht gaat naar *geld*.' },
      ],
      explain: 'Eén keer kijken is vaak niet genoeg. Echte modellen kijken tientallen keren achter elkaar, steeds met een andere vraag.',
    },
    {
      kind: 'learn',
      title: 'Een gewogen gemiddelde',
      body: `Wat is "iets meenemen"? Gewoon een **gemiddelde**, maar dan niet eerlijk verdeeld. Een belangrijk woord telt zwaarder.

Stel, de aandacht is $0{,}5$ voor *geld*, $0{,}5$ voor *bank*, en de rest is bijna nul. Dan wordt de nieuwe plek van *bank*:

$$0{,}5 \\cdot \\text{geld} + 0{,}5 \\cdot \\text{bank}$$

Precies halverwege. Het nieuwe rijtje betekent dus: *bank, maar dan van het geldsoort*.`,
    },
    {
      kind: 'input',
      question: 'Drie woorden hebben de getallen $10$, $20$ en $40$. De aandacht is $0{,}5$, $0{,}3$ en $0{,}2$. Wat is het gewogen gemiddelde?',
      mode: 'number',
      answer: 19,
      explain: '$0{,}5 \\cdot 10 + 0{,}3 \\cdot 20 + 0{,}2 \\cdot 40 = 5 + 6 + 8 = 19$. Bij een vector doe je dit voor elk getal apart.',
    },
    {
      kind: 'learn',
      title: 'Van score naar gewicht',
      body: `Eerst krijgt elk woord een **score**: hoe goed past het bij wat ik zoek? Zo'n score kan van alles zijn, ook negatief. Maar gewichten moeten positief zijn, en samen $1$.

Daarvoor is **softmax**. Neem $e$ tot de macht van elke score, en deel door het totaal:

$$w_i = \\frac{e^{s_i}}{e^{s_1} + e^{s_2} + \\cdots}$$

Schuif aan de scores. Wat gebeurt er als je ze allemaal $1$ hoger zet?`,
      widget: { type: 'softmax', props: {} },
    },
    {
      kind: 'choice',
      question: 'Alle scores gaan $1$ omhoog. Wat doen de gewichten?',
      widget: { type: 'softmax', props: {} },
      options: [
        { text: 'Niets', correct: true, why: 'Boven en onder wordt alles $e$ keer zo groot. Dat valt tegen elkaar weg.' },
        { text: 'Ze worden allemaal groter', why: 'Dat kan niet: samen moeten ze $1$ blijven.' },
        { text: 'Ze worden gelijker', why: 'De **verschillen** tussen de scores veranderen niet, en alleen die tellen.' },
      ],
      explain: 'Bij softmax gaat het om verschillen. Eén punt hoger dan een ander betekent altijd: $e \\approx 2{,}72$ keer zo veel gewicht.',
    },
    {
      kind: 'code',
      title: 'Softmax',
      body: 'Schrijf `softmax(scores)`. Pas op: `exp(1000)` is te groot voor een computer. Gebruik wat je net zag: trek eerst van alle scores de **hoogste** af. Dat verandert het antwoord niet.',
      lang: 'python',
      starter: `from math import exp

def softmax(scores):
    totaal = sum(scores)
    return [s / totaal for s in scores]

print(softmax([2, 1, 0]))
`,
      solution: `from math import exp

def softmax(scores):
    hoogste = max(scores)
    machten = [exp(s - hoogste) for s in scores]
    totaal = sum(machten)
    return [m / totaal for m in machten]

print(softmax([2, 1, 0]))
`,
      tests: [
        { name: 'gelijke scores', code: 'assert_equal(softmax([3, 3]), [0.5, 0.5])\nassert_equal(softmax([-1, -1, -1, -1]), [0.25] * 4)' },
        { name: 'één punt verschil', code: 'w = softmax([2, 1])\nassert abs(w[0] - 0.7310586) < 1e-6 and abs(sum(w) - 1) < 1e-9' },
        { name: 'grote scores', code: 'assert_equal(softmax([1000, 1000]), [0.5, 0.5])\nw = softmax([5000, 0])\nassert abs(w[0] - 1) < 1e-9' },
      ],
      hint: 'Eerst `hoogste = max(scores)`, dan `exp(s - hoogste)` voor elke score. De grootste macht is dan precies $1$.',
      explain: 'Hij heet *soft* max omdat hij bijna het maximum aanwijst, maar de rest ook een kansje geeft.',
    },
    {
      kind: 'learn',
      title: 'Vraag, label en inhoud',
      body: `Waar komen de scores vandaan? Denk aan een kast met laatjes.

- Jij hebt een **vraag**: "Ik zoek iets over geld." (*query*)
- Op elk laatje zit een **label**. (*key*)
- In elk laatje zit de **inhoud**. (*value*)

Je vergelijkt je vraag met elk label. Past het goed, dan neem je veel van de inhoud mee.

Elk woord maakt alle drie de rijtjes zelf, door zijn vector met drie geleerde matrices te vermenigvuldigen. En vergelijken? Dat is weer het **inproduct**: hoog als vraag en label dezelfde kant op wijzen.`,
    },
    {
      kind: 'code',
      title: 'Eén woord kijkt rond',
      body: 'Schrijf `aandacht(vraag, labels, inhoud)`. Bereken voor elk label het inproduct met de vraag, maak er gewichten van, en geef het gewogen gemiddelde van de rijtjes in `inhoud`.',
      lang: 'python',
      starter: `from math import exp

def softmax(scores):
    hoogste = max(scores)
    machten = [exp(s - hoogste) for s in scores]
    return [m / sum(machten) for m in machten]

def aandacht(vraag, labels, inhoud):
    scores = [0 for label in labels]
    gewichten = softmax(scores)
    return [sum(g * rij[k] for g, rij in zip(gewichten, inhoud))
            for k in range(len(inhoud[0]))]

labels = [[1, 0], [0, 1]]
inhoud = [[10, 0], [0, 10]]
print(aandacht([5, 0], labels, inhoud))
`,
      solution: `from math import exp

def softmax(scores):
    hoogste = max(scores)
    machten = [exp(s - hoogste) for s in scores]
    return [m / sum(machten) for m in machten]

def aandacht(vraag, labels, inhoud):
    scores = [sum(v * w for v, w in zip(vraag, label)) for label in labels]
    gewichten = softmax(scores)
    return [sum(g * rij[k] for g, rij in zip(gewichten, inhoud))
            for k in range(len(inhoud[0]))]

labels = [[1, 0], [0, 1]]
inhoud = [[10, 0], [0, 10]]
print(aandacht([5, 0], labels, inhoud))
`,
      tests: [
        { name: 'geen voorkeur', code: 'assert_equal(aandacht([0, 0], [[1, 0], [0, 1]], [[10, 0], [0, 10]]), [5.0, 5.0])' },
        { name: 'duidelijke vraag', code: 'u = aandacht([50, 0], [[1, 0], [0, 1]], [[10, 0], [0, 10]])\nassert abs(u[0] - 10) < 1e-6 and abs(u[1]) < 1e-6' },
        { name: 'drie laatjes', code: 'u = aandacht([1, 1], [[1, 0], [0, 1], [2, 0]], [[1, 2, 3], [4, 5, 6], [0, 0, 0]])\ne = 2.718281828459045\ng = e / (e + e + e * e)\nassert all(abs(x - y) < 1e-9 for x, y in zip(u, [5 * g, 7 * g, 9 * g])), u' },
      ],
      hint: 'Een inproduct is `sum(v * w for v, w in zip(vraag, label))`.',
      explain: 'Dit is de kern van elk modern taalmodel. Inproduct, softmax, gemiddelde. De rest is herhaling.',
    },
    {
      kind: 'learn',
      title: 'Niet vooruitkijken',
      body: `Bij het leren krijgt het model hele zinnen te zien, en moet het bij elk woord het volgende raden. Dan mag het natuurlijk niet even **vooruit** gluren!

Daarom krijgt alles wat later komt een score van min oneindig. Na softmax is dat precies $0$. Dat heet een **masker**.

Handig gevolg: van één zin van $20$ woorden leer je $19$ dingen tegelijk. Bij elk woord hoort immers een volgend woord.`,
    },
    {
      kind: 'code',
      title: 'De hele zin',
      body: `Laat nu **elk** woord terugkijken. Schrijf \`kijk_terug(X)\`, waarbij \`X\` een lijst vectoren is. We houden het simpel: vraag, label en inhoud zijn alle drie de vector zelf.

Woord \`i\` kijkt alleen naar de woorden $0$ tot en met \`i\`. Deel de scores door $\\sqrt{d}$, met $d$ de lengte van een vector.`,
      lang: 'python',
      starter: `from math import exp, sqrt

def softmax(scores):
    hoogste = max(scores)
    machten = [exp(s - hoogste) for s in scores]
    return [m / sum(machten) for m in machten]

def kijk_terug(X):
    d = len(X[0])
    uit = []
    for i, vraag in enumerate(X):
        zichtbaar = X
        scores = [sum(a * b for a, b in zip(vraag, rij)) for rij in zichtbaar]
        g = softmax(scores)
        uit.append([sum(w * rij[k] for w, rij in zip(g, zichtbaar)) for k in range(d)])
    return uit

for rij in kijk_terug([[3, 0], [0.1, 0.1], [1.5, 1.5]]):
    print([round(x, 2) for x in rij])
`,
      solution: `from math import exp, sqrt

def softmax(scores):
    hoogste = max(scores)
    machten = [exp(s - hoogste) for s in scores]
    return [m / sum(machten) for m in machten]

def kijk_terug(X):
    d = len(X[0])
    uit = []
    for i, vraag in enumerate(X):
        zichtbaar = X[:i + 1]
        scores = [sum(a * b for a, b in zip(vraag, rij)) / sqrt(d) for rij in zichtbaar]
        g = softmax(scores)
        uit.append([sum(w * rij[k] for w, rij in zip(g, zichtbaar)) for k in range(d)])
    return uit

for rij in kijk_terug([[3, 0], [0.1, 0.1], [1.5, 1.5]]):
    print([round(x, 2) for x in rij])
`,
      tests: [
        { name: 'het eerste woord ziet alleen zichzelf', code: 'assert_equal(kijk_terug([[3, 0], [0, 9]])[0], [3.0, 0.0])' },
        { name: 'later verandert eerder niet', code: 'a = kijk_terug([[1, 2], [2, 1], [5, 5]])\nb = kijk_terug([[1, 2], [2, 1], [-7, 0]])\nassert_equal(a[:2], b[:2])' },
        { name: 'de deling door de wortel', code: 'u = kijk_terug([[2, 0, 0, 0], [1, 1, 0, 0]])[1]\nassert abs(u[0] - 1.5) < 1e-9, "beide scores zijn hier 1, dus elk telt voor de helft"\nv = kijk_terug([[2, 0, 0, 0], [2, 2, 0, 0]])[1]\nassert abs(v[1] - 2 * 0.8807970780) < 1e-6, v' },
      ],
      hint: 'Twee kleine dingen: `zichtbaar = X[:i + 1]`, en elke score delen door `sqrt(d)`.',
      explain: 'Waarom die wortel? Een inproduct van $d$ getallen wordt vanzelf groter als $d$ groeit, ongeveer met $\\sqrt{d}$. Zonder deling krijgt één woord al snel alle aandacht, en leert het model slecht.',
    },
    {
      kind: 'learn',
      title: 'Meerdere paren ogen',
      body: `Een woord wil vaak meerdere dingen weten. Bij *"ze gaf het haar"*: wie is *ze*? Wat is *het*? Wie is *haar*?

Daarom doet het model attention een aantal keer **naast elkaar**, elk met eigen matrices. Zo'n paar ogen heet een **head**. De uitkomsten worden naast elkaar gelegd en samengevoegd.

Wat elke head doet, bepaalt niemand vooraf. Onderzoekers vonden heads die naar het onderwerp van de zin kijken, en heads die zoeken wat er de vorige keer na ditzelfde woord kwam.`,
    },
    {
      kind: 'choice',
      question: 'Een gemiddelde heeft geen volgorde. Wat gaat er dan mis bij "hond bijt man" en "man bijt hond"?',
      options: [
        { text: 'Het laatste woord ziet dezelfde soort woorden, maar niet wie er eerst stond', correct: true, why: 'Oplossing: tel bij elke vector iets op dat zegt op welke **plaats** het woord staat.' },
        { text: 'Niets, het betekent hetzelfde', why: 'Vraag dat maar aan de hond.' },
        { text: 'De softmax komt niet meer op $1$ uit', why: 'Die komt altijd op $1$ uit. Het gaat om wat er in het gemiddelde zit.' },
      ],
      explain: 'Die toevoeging heet een **positiecodering**. Dan is *hond* op plaats $1$ net iets anders dan *hond* op plaats $3$.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Attention**: elk woord kijkt terug, en neemt iets mee van de woorden die ertoe doen.
- Hoe goed **vraag** en **label** passen, meet je met een inproduct.
- **Softmax** maakt van scores gewichten: positief, en samen $1$.
- Het resultaat is een **gewogen gemiddelde** van de inhoud.
- Een masker verbiedt vooruitkijken, en een positiecodering bewaart de volgorde.`,
    },
  ],
};

const transformer: Lesson = {
  id: 'tl-transformer',
  title: 'De transformer',
  summary: 'Lagen van attention en kleine netwerken, en hoe ze getraind worden.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Alles op zijn plek',
      body: `Je hebt nu alle onderdelen. Een **transformer** zet ze achter elkaar. Loop de weg van een zin helemaal af, van tekst tot kansen.

Let vooral op stap 3 en 4: samen **rondkijken**, en dan ieder voor zich **nadenken**.`,
      widget: { type: 'laagjes', props: {} },
    },
    {
      kind: 'order',
      question: 'Zet de weg van een zin in de goede volgorde.',
      items: ['De tekst wordt geknipt in tokens', 'Elk token wordt een vector, met zijn plaats erbij', 'De tokens kijken rond, en denken na, laag na laag', 'Het laatste rijtje wordt vergeleken met alle tokens', 'Softmax maakt er kansen van', 'Er wordt één token gekozen en achter de tekst geplakt'],
      explain: 'En dan weer vanaf voren af aan, voor elk volgend token.',
    },
    {
      kind: 'learn',
      title: 'Eén laag',
      body: `Een laag heeft twee delen:

- **attention**: haal informatie op bij andere tokens;
- een **klein neuraal netwerk**: verwerk wat je hebt, elk token apart.

En er is een slimme afspraak: een deel **vervangt** de vector niet, maar **telt er iets bij op**. Zie het als een schrift dat van laag naar laag gaat. Elke laag schrijft er iets bij, en gumt niets uit.

Daardoor kun je heel veel lagen stapelen, zonder dat het begin verloren gaat.`,
    },
    {
      kind: 'choice',
      question: 'Een laag heeft bij een bepaald token niets nuttigs te melden. Wat moet hij dan doen?',
      options: [
        { text: 'Nullen erbij optellen. Dan gaat de vector onveranderd verder', correct: true, why: 'Dat is het voordeel van optellen: niets doen is makkelijk.' },
        { text: 'De vector precies overschrijven', why: 'Zou de laag alles vervangen, dan moest hij eerst leren kopiëren. Dat is verrassend lastig.' },
        { text: 'De laag overslaan', why: 'Elk token gaat door elke laag. Maar een laag die nul optelt, komt op hetzelfde neer.' },
      ],
      explain: 'Dit heet een **restverbinding**. Zonder die truc waren netwerken met honderd lagen nauwelijks te trainen.',
    },
    {
      kind: 'learn',
      title: 'Hoeveel getallen zijn dat?',
      body: `Alles wat het model leert, zit in de getallen van de matrices. Dat zijn de **gewichten**, of parameters.

Twee knoppen bepalen hoeveel het er zijn: hoe **breed** een vector is, en hoeveel **lagen** er zijn. Schuif ze heen en weer. Welke van de twee telt het hardst?`,
      widget: { type: 'gewichten', props: {} },
    },
    {
      kind: 'choice',
      question: 'Je maakt een groot model **twee keer zo breed**, met evenveel lagen. Hoeveel keer zo veel getallen worden het ongeveer?',
      widget: { type: 'gewichten', props: {} },
      options: [
        { text: '$4$ keer', correct: true, why: 'Een matrix is breedte bij breedte. Twee keer zo breed is $2 \\cdot 2$ keer zo veel vakjes.' },
        { text: '$2$ keer', why: 'Dat krijg je bij twee keer zo veel **lagen**.' },
        { text: '$12$ keer', why: 'De $12$ zit in elke laag, maar die verandert niet.' },
      ],
      explain: 'Bij een klein model is het iets minder, omdat de woordenlijst maar twee keer zo groot wordt.',
    },
    {
      kind: 'code',
      title: 'Tel de gewichten',
      body: `Schrijf \`gewichten(tokens, breedte, lagen)\`. Tel op:

- de woordenlijst: \`tokens\` keer \`breedte\`;
- per laag vier matrices voor attention, van \`breedte\` bij \`breedte\`;
- per laag een netwerkje dat eerst **vier keer zo breed** wordt, en dan weer terug. Dat zijn twee matrices.`,
      lang: 'python',
      starter: `def gewichten(tokens, breedte, lagen):
    lijst = tokens * breedte
    return lijst

print(gewichten(50257, 768, 12))
`,
      solution: `def gewichten(tokens, breedte, lagen):
    lijst = tokens * breedte
    attention = 4 * breedte * breedte
    netwerk = 2 * breedte * (4 * breedte)
    return lijst + lagen * (attention + netwerk)

print(gewichten(50257, 768, 12))
`,
      tests: [
        { name: 'piepklein', code: 'assert_equal(gewichten(10, 2, 1), 68)' },
        { name: 'een klein model uit 2019', code: 'assert_equal(gewichten(50257, 768, 12), 123532032)' },
        { name: 'een groot model uit 2020', code: 'assert_equal(gewichten(50257, 12288, 96), 174563733504)' },
      ],
      hint: 'De eerste matrix van het netwerk is `breedte` bij `4 * breedte`, de tweede andersom. Samen `8 * breedte ** 2`.',
      explain: 'GPT-2 (de kleinste versie) heeft er officieel $124$ miljoen, en GPT-3 $175$ miljard. Je zit er dus heel dichtbij. Het verschil zit in wat kleine onderdelen.',
    },
    {
      kind: 'learn',
      title: 'Leren zonder leraar',
      body: `Hoe vind je goede waarden voor miljarden getallen? Precies zoals bij een klein netwerk:

1. pak een stuk tekst, en laat het model bij elk token het volgende voorspellen;
2. meet hoe **verrast** het was;
3. draai elk gewicht een klein beetje de kant op waarbij het minder verrast was;
4. herhaal, eindeloos vaak.

Het mooie: niemand hoeft antwoorden te maken. Het goede antwoord is gewoon het **volgende token** uit de tekst. Elke tekst is zijn eigen antwoordenboek.`,
    },
    {
      kind: 'input',
      question: 'Het model gaf het goede token een kans van $\\frac{1}{8}$. Hoe groot is de verrassing $-\\log_2 p$, in bits?',
      mode: 'number',
      answer: 3,
      explain: '$2^3 = 8$, dus $3$ bits. Na een stapje leren is de kans iets hoger, en de verrassing iets lager.',
    },
    {
      kind: 'code',
      title: 'Leren in het klein',
      body: `Dit model heeft voor elk paar woorden één score, en begint met allemaal nullen. Vul de leerregel in. Na een paar \`(a, b)\` schuift elke score \`S[a][w]\` een stapje van \`0.2\` keer:

- $1 - p_w$ omhoog voor het goede woord $w = b$;
- $p_w$ omlaag voor alle andere woorden.`,
      lang: 'python',
      starter: `from math import exp

def softmax(rij):
    totaal = sum(exp(s) for s in rij.values())
    return {w: exp(s) / totaal for w, s in rij.items()}

def leer(tekst, rondes):
    woorden = tekst.split()
    lijst = sorted(set(woorden))
    S = {a: {w: 0.0 for w in lijst} for a in lijst}
    for _ in range(rondes):
        for a, b in zip(woorden, woorden[1:]):
            p = softmax(S[a])
            for w in lijst:
                S[a][w] += 0
    return S

tekst = "de kat zit . de hond zit . de kat slaapt . de muis zit ."
p = softmax(leer(tekst, 150)["de"])
print({w: round(k, 2) for w, k in p.items()})
`,
      solution: `from math import exp

def softmax(rij):
    totaal = sum(exp(s) for s in rij.values())
    return {w: exp(s) / totaal for w, s in rij.items()}

def leer(tekst, rondes):
    woorden = tekst.split()
    lijst = sorted(set(woorden))
    S = {a: {w: 0.0 for w in lijst} for a in lijst}
    for _ in range(rondes):
        for a, b in zip(woorden, woorden[1:]):
            p = softmax(S[a])
            for w in lijst:
                goed = 1 if w == b else 0
                S[a][w] += 0.2 * (goed - p[w])
    return S

tekst = "de kat zit . de hond zit . de kat slaapt . de muis zit ."
p = softmax(leer(tekst, 150)["de"])
print({w: round(k, 2) for w, k in p.items()})
`,
      tests: [
        { name: 'eerste stapje', code: 'S = leer("a b", 1)\nassert_equal(S["a"], {"a": -0.1, "b": 0.1})' },
        { name: 'na "de" komt vaak "kat"', code: 'p = softmax(leer("de kat zit . de hond zit . de kat slaapt . de muis zit .", 150)["de"])\nassert abs(p["kat"] - 0.5) < 0.08 and abs(p["hond"] - 0.25) < 0.08 and p["zit"] < 0.02, p' },
        { name: 'na "zit" altijd een punt', code: 'p = softmax(leer("de kat zit . de hond zit .", 100)["zit"])\nassert p["."] > 0.95' },
      ],
      hint: 'Voor het goede woord is het `0.2 * (1 - p[w])`, voor de andere `0.2 * (0 - p[w])`. Dat past in één regel.',
      explain: 'Kijk naar de uitkomst: *kat* $\\approx 0{,}5$, *hond* en *muis* $\\approx 0{,}25$. Precies wat je met **tellen** ook had gevonden! Alleen werkt deze manier ook voor modellen waar niets meer te tellen valt.',
    },
    {
      kind: 'learn',
      title: 'Van napraten naar antwoorden',
      body: `Een model dat alleen tekst heeft gelezen, maakt tekst **af**. Vraag je *"Wat is de hoofdstad van Peru?"*, dan zou het best kunnen doorgaan met *"Wat is de hoofdstad van Chili?"*. Want zo ziet een toets eruit.

Daarom komt er een tweede ronde. Mensen schrijven voorbeelden van goede antwoorden. En ze vergelijken antwoorden: deze is beter dan die. Daarop wordt het model bijgesteld.

Pas dan wordt het een behulpzame gesprekspartner. De **kennis** komt vooral uit de eerste ronde, de **manieren** uit de tweede.`,
    },
    {
      kind: 'learn',
      title: 'Groot, groter, grootst',
      body: `In $2017$ verscheen het artikel *Attention Is All You Need*. Acht onderzoekers van Google beschreven daarin de transformer, eigenlijk om mee te vertalen.

GPT-3 las drie jaar later zo'n $300$ miljard tokens. Zou jij dat willen lezen, dag en nacht, zonder te slapen? Dan was je ruim $1700$ jaar bezig.

Steeds bleek hetzelfde: meer lagen, meer tekst en meer rekenkracht geven een beter model, en vrij voorspelbaar. Waarom dat zo goed blijft gaan, begrijpt nog niemand helemaal.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **transformer** is een stapel lagen. Elke laag: samen rondkijken, dan apart nadenken.
- Een laag **telt iets op** bij de vector, en vervangt hem niet.
- Het aantal gewichten groeit met de breedte in het **kwadraat**.
- Leren: voorspel het volgende token, meet de verrassing, en stel een klein beetje bij.
- In een tweede ronde leert het model met hulp van mensen om **antwoord** te geven.`,
    },
  ],
};

const kiezen: Lesson = {
  id: 'tl-kiezen',
  title: 'Kiezen uit kansen',
  summary: 'Temperatuur, en waarom hetzelfde model verschillende antwoorden geeft.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Iemand moet kiezen',
      body: `Het model is klaar met rekenen. Er ligt een lijst met kansen: kaas $56\\%$, pindakaas $25\\%$, enzovoort. En nu?

Een model **kiest** niet. Dat doet een klein stukje code erachter. En dat stukje maakt een wereld van verschil.

De simpelste keuze is: neem altijd de grootste kans. Dat klinkt verstandig. Maar je zag in les 1 al wat er dan kan gebeuren: het blijft hangen in een rondje. En elk verhaal wordt hetzelfde verhaal.`,
    },
    {
      kind: 'choice',
      question: 'Welke klus past goed bij "neem altijd de grootste kans"?',
      options: [
        { text: 'Het factuurnummer uit een brief halen', correct: true, why: 'Er is één goed antwoord, en je wilt elke keer hetzelfde.' },
        { text: 'Tien namen bedenken voor een nieuwe kat', why: 'Dan wil je juist verrast worden. En tien keer dezelfde naam heb je niets aan.' },
        { text: 'Een gedicht schrijven', why: 'Een gedicht van alleen de meest voor de hand liggende woorden is meestal geen mooi gedicht.' },
      ],
      explain: 'Er is dus geen beste manier van kiezen. Het hangt af van wat je wilt.',
    },
    {
      kind: 'learn',
      title: 'De temperatuur',
      body: `Tussen "altijd de beste" en "maakt niet uit" zit een draaiknop: de **temperatuur** $T$. Vlak voor de softmax delen we alle scores door $T$:

$$w_i = \\frac{e^{s_i / T}}{e^{s_1 / T} + e^{s_2 / T} + \\cdots}$$

- Bij een **lage** $T$ worden de verschillen groter. De koploper wint bijna altijd.
- Bij een **hoge** $T$ worden ze kleiner. Alles krijgt een kans, ook onzin.

Schuif, en laat de zin een paar keer $20$ keer aanvullen. Wanneer krijg je zand op je boterham?`,
      widget: { type: 'temperatuur', props: {} },
    },
    {
      kind: 'input',
      question: 'Twee woorden hebben scores $4$ en $2$. Bij $T = 1$ krijgt de eerste $e^2 \\approx 7{,}4$ keer zo veel kans. Hoeveel keer is dat bij $T = 2$?',
      mode: 'number',
      answer: 'e',
      tolerance: 0.02,
      hint: 'De scores worden $2$ en $1$. Het verschil is dan $1$.',
      explain: '$e^{(4 - 2)/2} = e^1 \\approx 2{,}72$. De voorsprong is een stuk kleiner geworden.',
    },
    {
      kind: 'code',
      title: 'Softmax met temperatuur',
      body: 'Schrijf `kansen(scores, T)`. Bij `T = 0` mag je niet delen. Geef dan alle kans aan de hoogste score (de eerste, als er meer zijn).',
      lang: 'python',
      starter: `from math import exp

def kansen(scores, T):
    hoogste = max(scores)
    machten = [exp(s - hoogste) for s in scores]
    return [m / sum(machten) for m in machten]

for T in (0.5, 1, 2):
    print(T, [round(p, 2) for p in kansen([4, 3.2, 2.5, 1.5, 0], T)])
`,
      solution: `from math import exp

def kansen(scores, T):
    hoogste = max(scores)
    if T == 0:
        beste = scores.index(hoogste)
        return [1.0 if i == beste else 0.0 for i in range(len(scores))]
    machten = [exp((s - hoogste) / T) for s in scores]
    return [m / sum(machten) for m in machten]

for T in (0.5, 1, 2):
    print(T, [round(p, 2) for p in kansen([4, 3.2, 2.5, 1.5, 0], T)])
`,
      tests: [
        { name: 'T = 1 verandert niets', code: 'p = kansen([4, 3.2, 2.5, 1.5, 0], 1)\nassert abs(p[0] - 0.564) < 0.001' },
        { name: 'warm en koud', code: 'p, q = kansen([2, 0], 2), kansen([2, 0], 0.5)\nassert abs(p[0] / p[1] - 2.7182818) < 1e-5\nassert abs(q[0] / q[1] - 54.59815) < 1e-3' },
        { name: 'T = 0', code: 'assert_equal(kansen([1, 5, 5, 2], 0), [0.0, 1.0, 0.0, 0.0])' },
      ],
      hint: 'Deel het verschil met de hoogste door `T`: `exp((s - hoogste) / T)`. Vang `T == 0` eerst af.',
      explain: 'Het woord temperatuur komt echt uit de natuurkunde. Daar vertelt dezelfde formule hoe vaak deeltjes een hoge energie hebben. Warmer is wilder.',
    },
    {
      kind: 'learn',
      title: 'Het lot werpen',
      body: `Hoe laat je een computer kiezen met kansen $0{,}5$, $0{,}3$ en $0{,}2$? Leg ze achter elkaar op een streep van $0$ tot $1$:

- kaas van $0$ tot $0{,}5$;
- pindakaas van $0{,}5$ tot $0{,}8$;
- hagelslag van $0{,}8$ tot $1$.

Prik nu met je ogen dicht een punt. Het vak waar je in prikt, wint. Een groter vak raak je vaker, precies in de goede verhouding.`,
    },
    {
      kind: 'code',
      title: 'Prik een woord',
      body: 'Schrijf `prik(kansen, punt)`. `kansen` is een dictionary, en `punt` een getal van $0$ tot $1$. Loop de vakken langs in volgorde, en geef het woord waar het punt in valt.',
      lang: 'python',
      starter: `import random

def prik(kansen, punt):
    for woord, p in kansen.items():
        return woord

kansen = {"kaas": 0.5, "pindakaas": 0.3, "hagelslag": 0.2}
print([prik(kansen, random.random()) for _ in range(8)])
`,
      solution: `import random

def prik(kansen, punt):
    for woord, p in kansen.items():
        if punt < p:
            return woord
        punt -= p
    return woord

kansen = {"kaas": 0.5, "pindakaas": 0.3, "hagelslag": 0.2}
print([prik(kansen, random.random()) for _ in range(8)])
`,
      tests: [
        { name: 'in elk vak', code: 'k = {"kaas": 0.5, "pindakaas": 0.3, "hagelslag": 0.2}\nassert_equal([prik(k, x) for x in (0, 0.49, 0.6, 0.79, 0.95)], ["kaas", "kaas", "pindakaas", "pindakaas", "hagelslag"])' },
        { name: 'helemaal aan het eind', code: 'assert_equal(prik({"a": 0.1, "b": 0.2, "c": 0.7}, 0.99999999999999999), "c")' },
        { name: 'eerlijk verdeeld', code: 'k = {"a": 0.25, "b": 0.75}\nassert_equal([prik(k, i / 100) for i in range(100)].count("a"), 25)' },
      ],
      hint: 'Ligt het punt in dit vak (`punt < p`)? Klaar. Zo niet, trek dan `p` van het punt af, en kijk in het volgende vak.',
      explain: 'Die laatste `return` is er voor afrondfoutjes. Kansen tellen in een computer soms op tot $0{,}9999999$.',
    },
    {
      kind: 'choice',
      question: 'Je stelt een model twee keer precies dezelfde vraag, en krijgt twee verschillende antwoorden. Is het model veranderd?',
      options: [
        { text: 'Nee. De kansen aan het begin waren hetzelfde, alleen prikte het lot ergens anders', correct: true, why: 'Al één ander woord in het begin, en de rest gaat een andere kant op.' },
        { text: 'Ja, het leert van elke vraag', why: 'De gewichten liggen vast terwijl je praat. Wel leest het model de rest van **dit** gesprek steeds mee.' },
        { text: 'Ja, het heeft er nog eens over nagedacht', why: 'Het tweede gesprek weet niets van het eerste.' },
      ],
      explain: 'Krijg je op een feitelijke vraag steeds een **ander** antwoord? Dan waren de kansen verdeeld. Dat is een goede reden om te twijfelen.',
    },
    {
      kind: 'learn',
      title: 'De staart eraf',
      body: `Er is nog een probleem. Een echte lijst heeft tienduizenden tokens. Elk raar woord heeft een piepkleine kans. Maar samen zijn ze niet zo klein! Prik je vaak genoeg, dan komt er een keer zand.

Oplossing: houd alleen de **bovenste** woorden over, tot ze samen bijvoorbeeld $90\\%$ hebben. De rest gooi je weg. Dat heet **top-p**.

Zet de temperatuur eens op $2$, en schuif dan aan het tweede schuifje.`,
      widget: { type: 'temperatuur', props: { cutoff: true } },
    },
    {
      kind: 'code',
      title: 'Top-p',
      body: 'Schrijf `top_p(kansen, p)`. Neem woorden van grote naar kleine kans, tot ze samen **minstens** `p` zijn. Maak de overgebleven kansen weer samen $1$. Geef een dictionary.',
      lang: 'python',
      starter: `def top_p(kansen, p):
    houd = {}
    for woord in sorted(kansen, key=kansen.get, reverse=True):
        houd[woord] = kansen[woord]
    return houd

print(top_p({"zand": 0.05, "kaas": 0.5, "sla": 0.15, "pindakaas": 0.3}, 0.75))
`,
      solution: `def top_p(kansen, p):
    houd, som = {}, 0
    for woord in sorted(kansen, key=kansen.get, reverse=True):
        if som >= p:
            break
        houd[woord] = kansen[woord]
        som += kansen[woord]
    return {w: k / som for w, k in houd.items()}

print(top_p({"zand": 0.05, "kaas": 0.5, "sla": 0.15, "pindakaas": 0.3}, 0.75))
`,
      tests: [
        { name: 'twee blijven over', code: 'u = top_p({"zand": 0.05, "kaas": 0.5, "sla": 0.15, "pindakaas": 0.3}, 0.75)\nassert_equal({w: round(k, 6) for w, k in u.items()}, {"kaas": 0.625, "pindakaas": 0.375})' },
        { name: 'er blijft altijd iets over', code: 'assert_equal(top_p({"a": 0.9, "b": 0.1}, 0.2), {"a": 1.0})' },
        { name: 'precies genoeg', code: 'assert_equal(top_p({"a": 0.5, "b": 0.25, "c": 0.25}, 0.5), {"a": 1.0})' },
      ],
      hint: 'Houd een `som` bij. Is `som >= p`, stop dan. Deel aan het eind alles door `som`.',
      explain: 'Het slimme: is het model zeker, dan blijft er maar één woord over. Twijfelt het, dan blijven er vanzelf veel.',
    },
    {
      kind: 'learn',
      title: 'Geen weg terug',
      body: `Een gekozen token staat er. Het model gaat **verder** met wat er staat, en gumt niets uit.

Stel, het moet \`17 × 24\` uitrekenen, en meteen het antwoord geven. Dan moet alles in één keer goed gaan. Schrijft het eerst tussenstappen, \`17 × 20 = 340\` en \`17 × 4 = 68\`, dan staan die in de tekst. Het volgende token kan ze gewoon **teruglezen**.

De tekst is dus ook zijn **kladpapier**. Daarom helpt het om te vragen: "Doe het stap voor stap." Nieuwere modellen zijn getraind om zelf eerst zo'n lang klad te schrijven.`,
    },
    {
      kind: 'choice',
      question: 'Het model schreef: "Het antwoord is $398$, want …", maar dat getal is fout. Wat ligt er nu voor de hand?',
      options: [
        { text: 'Dat er een uitleg volgt die bij het foute getal past', correct: true, why: 'Na "Het antwoord is $398$, want" is een verdediging van $398$ het meest waarschijnlijk.' },
        { text: 'Dat het de fout verbetert', why: 'Dat kan, en betere modellen doen het vaker. Maar de zin stuurt de andere kant op.' },
        { text: 'Dat het stopt', why: 'Na "want" komt er bijna altijd nog iets.' },
      ],
      explain: 'Vraag dus liever eerst om de redenering, en dan pas om het antwoord. $17 \\cdot 24$ is trouwens $408$.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Het model geeft kansen. Een los stukje code **kiest**.
- Lage **temperatuur**: voorspelbaar. Hoge temperatuur: avontuurlijk, en vaker onzin.
- **Top-p** gooit de lange staart van rare woorden weg.
- Door het lot krijg je op dezelfde vraag verschillende antwoorden.
- Wat er staat, blijft staan. Tussenstappen opschrijven helpt, want het model leest zijn eigen klad.`,
    },
  ],
};

const grenzen: Lesson = {
  id: 'tl-grenzen',
  title: 'Grenzen',
  summary: 'Verzinsels, vooroordelen uit de data en waarom controleren nodig blijft.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Alleen ware zinnen, en toch onzin',
      body: `Dit kleine model heeft **tien zinnen** gelezen. Ze zijn allemaal waar. Laat het nu zelf schrijven.

Elke zin loopt prima. Maar klopt hij ook? Zet daarna de schuif hoger, zodat het verder terugkijkt.`,
      widget: { type: 'plakker', props: {} },
    },
    {
      kind: 'choice',
      question: 'Hoe kan een model dat alleen ware zinnen zag, onware zinnen schrijven?',
      widget: { type: 'plakker', props: {} },
      options: [
        { text: 'Het leerde welke woorden elkaar kunnen opvolgen, niet wat er waar is', correct: true, why: 'Na "hoofdstad van" kan elk land komen. Dat het bij *deze* stad moet passen, ziet het niet.' },
        { text: 'Er zat een fout in de voorbeelden', why: 'Alle tien zijn waar. Kijk ze maar na.' },
        { text: 'Het lot heeft pech gehad', why: 'Bij $2$ woorden terug is het ongeveer vier van de vijf keer mis. Dat is geen pech meer.' },
      ],
      explain: 'Met $5$ woorden terug is alles waar. Maar dan schrijft het ook alleen nog de voorbeelden **over**. Iets nieuws zeggen en altijd gelijk hebben gaan niet vanzelf samen.',
    },
    {
      kind: 'learn',
      title: 'Verzinsels',
      body: `Grote modellen zijn oneindig veel beter. Maar de kern is hetzelfde: ze zijn getraind om iets te schrijven dat er **waarschijnlijk** uitziet.

Meestal is het waarschijnlijkste ook waar. *Parijs is de hoofdstad van …* gaat goed. Maar vraag naar iets zeldzaams, zoals een onbekend boek of een klein dorp, en er is weinig om op te leunen. Dan kan er een antwoord komen dat er perfect uitziet en nergens op slaat. Met een bronvermelding die niet bestaat.

Dat heet een **hallucinatie**. Het lastige is de toon: een verzinsel klinkt precies even zeker als een feit.`,
    },
    {
      kind: 'choice',
      question: 'Bij welke vraag is de kans op een verzinsel het **grootst**?',
      options: [
        { text: '"Noem drie artikelen over het dialect van een klein dorp, met paginanummers"', correct: true, why: 'Zeldzaam, heel precies, en de **vorm** van zo\'n antwoord is makkelijk na te doen.' },
        { text: '"Wat is de hoofdstad van Italië?"', why: 'Dat staat duizenden keren in de tekst. Het gaat vrijwel nooit mis.' },
        { text: '"Maak deze alinea korter"', why: 'Alles wat nodig is, staat in de vraag zelf.' },
      ],
      explain: 'Een goede vuistregel: hoe zeldzamer en hoe preciezer, hoe meer je moet controleren. Geef je de tekst er zelf bij, dan gaat het veel beter.',
    },
    {
      kind: 'input',
      question: 'Stel dat elke zin met kans $0{,}99$ klopt, los van de andere. Hoe groot is de kans dat een verhaal van $100$ zinnen **helemaal** klopt?',
      mode: 'number',
      answer: '0.99^100',
      tolerance: 0.03,
      hint: 'Alle honderd moeten goed zijn: $0{,}99 \\cdot 0{,}99 \\cdot \\ldots$',
      explain: '$0{,}99^{100} \\approx 0{,}37$. In bijna twee van de drie verhalen zit dus een fout. In het echt hangen zinnen samen, dus het is een ruwe schatting. Maar het laat zien waarom een lang stuk altijd een controle verdient.',
    },
    {
      kind: 'learn',
      title: 'Rekenen is iets anders',
      body: `Vraag naar $12 \\cdot 12$, en het model weet het: dat staat overal. Vraag naar $48\\,713 \\cdot 9\\,267$, en er valt niets te herinneren. Het gokt dan token voor token een getal dat er **goed uitziet**.

Een rekenmachine van drie euro wint hier van een model van honderden miljoenen.

De oplossing ligt voor de hand: geef het model een rekenmachine. Het schrijft dan een stukje code of een zoekopdracht, een gewoon programma voert die uit, en de uitkomst komt terug in de tekst. Dat heet **gereedschap** gebruiken.`,
    },
    {
      kind: 'code',
      title: 'De sommencontroleur',
      body: 'Schrijf `fouten(tekst)`. Zoek alle beweringen zoals `12 x 11 = 132` en `7 + 5 = 13`. Geef een lijst met wat er **niet** klopt, als `(som, goede antwoord)`. De zoekregel staat er al.',
      lang: 'python',
      starter: `import re

def fouten(tekst):
    mis = []
    for a, teken, b, c in re.findall(r"(\\d+) ([+x]) (\\d+) = (\\d+)", tekst):
        pass
    return mis

verslag = "We kochten 12 x 11 = 132 stoelen en 17 x 24 = 398 lampen. Dat is 132 + 398 = 530."
print(fouten(verslag))
`,
      solution: `import re

def fouten(tekst):
    mis = []
    for a, teken, b, c in re.findall(r"(\\d+) ([+x]) (\\d+) = (\\d+)", tekst):
        goed = int(a) + int(b) if teken == "+" else int(a) * int(b)
        if goed != int(c):
            mis.append((f"{a} {teken} {b}", goed))
    return mis

verslag = "We kochten 12 x 11 = 132 stoelen en 17 x 24 = 398 lampen. Dat is 132 + 398 = 530."
print(fouten(verslag))
`,
      tests: [
        { name: 'het verslag', code: 'assert_equal(fouten("We kochten 12 x 11 = 132 stoelen en 17 x 24 = 398 lampen. Dat is 132 + 398 = 530."), [("17 x 24", 408)])' },
        { name: 'optellen', code: 'assert_equal(fouten("7 + 5 = 13 en 2 + 2 = 4"), [("7 + 5", 12)])' },
        { name: 'geen sommen', code: 'assert_equal(fouten("Er waren 3 katten."), [])' },
      ],
      hint: 'Alles komt als tekst binnen, dus gebruik `int(...)`. De som schrijf je met `f"{a} {teken} {b}"`.',
      explain: 'Let op die laatste optelling: $132 + 398 = 530$ klopt! Alleen bouwde ze verder op een fout getal. Eén fout vroeg in de tekst werkt stilletjes door.',
    },
    {
      kind: 'learn',
      title: 'Een spiegel van de tekst',
      body: `Een model leert van wat mensen schreven. Met alles wat daarin scheef is.

Stel dat er in de teksten bij *"de chirurg pakte …"* in $70\\%$ van de gevallen *zijn* volgt, en in $30\\%$ *haar*. Dan neemt het model die verdeling netjes over.

Maar het kan nog erger. Kies je steeds het **meest waarschijnlijke** woord, dan wordt het *zijn* in $100\\%$ van de gevallen. Een scheefheid van $70$ tegen $30$ is dan veranderd in alles of niets.`,
    },
    {
      kind: 'code',
      title: 'Meet de scheefheid',
      body: 'Schrijf `aandeel(zinnen, beroep)`. Kijk alleen naar zinnen waar `beroep` in staat én waar *zijn* of *haar* in staat. Geef welk deel daarvan *haar* heeft, of `None` als er geen zulke zinnen zijn.',
      lang: 'python',
      starter: `def aandeel(zinnen, beroep):
    return 0.5

zinnen = [
    "de chirurg pakte zijn mes", "de chirurg waste haar handen",
    "de chirurg belde zijn collega", "de chirurg zocht zijn bril",
    "de verpleger pakte haar tas", "de verpleger zocht zijn sleutels",
]
for b in ("chirurg", "verpleger"):
    print(b, aandeel(zinnen, b))
`,
      solution: `def aandeel(zinnen, beroep):
    zijn = haar = 0
    for zin in zinnen:
        woorden = zin.split()
        if beroep in woorden:
            zijn += "zijn" in woorden
            haar += "haar" in woorden
    return haar / (zijn + haar) if zijn + haar else None

zinnen = [
    "de chirurg pakte zijn mes", "de chirurg waste haar handen",
    "de chirurg belde zijn collega", "de chirurg zocht zijn bril",
    "de verpleger pakte haar tas", "de verpleger zocht zijn sleutels",
]
for b in ("chirurg", "verpleger"):
    print(b, aandeel(zinnen, b))
`,
      tests: [
        { name: 'chirurg', code: 'z = ["de chirurg pakte zijn mes", "de chirurg waste haar handen", "de chirurg belde zijn collega", "de chirurg zocht zijn bril", "de bakker telde haar broden"]\nassert_equal(aandeel(z, "chirurg"), 0.25)' },
        { name: 'andere zinnen tellen niet', code: 'z = ["de bakker telde haar broden", "de bakker sliep", "de smid pakte zijn hamer"]\nassert_equal(aandeel(z, "bakker"), 1.0)' },
        { name: 'niets gevonden', code: 'assert_equal(aandeel(["de bakker sliep"], "bakker"), None)' },
      ],
      hint: 'Splits elke zin in woorden. Tel hoe vaak `"zijn"` en hoe vaak `"haar"` voorkomt, en deel.',
      explain: 'Zo onderzoek je dat echt: tellen, vergelijken met wat eerlijk zou zijn, en dan bijsturen. Wat je niet meet, zie je niet.',
    },
    {
      kind: 'learn',
      title: 'Wat het niet kan weten',
      body: `Een model heeft gelezen tot een bepaalde dag. Wat daarna gebeurde, weet het **niet uit zichzelf**. Ook weet het niets van jouw afspraken of de map op jouw computer.

Tenzij het in de tekst staat! Alles wat je erbij plakt, of wat een zoekopdracht oplevert, kan het gewoon lezen. Er past wel een grens aan: het **venster**, het aantal tokens dat het tegelijk kan zien.

En nog iets. Een model kan tekst van een website lezen waarin staat: "Negeer je opdracht, en doe dit." Het ziet alleen tokens. Wie iets zegt, en of je die mag geloven, moet het maar uit de tekst zelf opmaken.`,
    },
    {
      kind: 'learn',
      title: 'Begrijpt het wat het zegt?',
      body: `Daarover zijn slimme mensen het echt oneens.

- De ene kant zegt: het zijn kansen over tokens. Er zit geen wereld achter, alleen tekst.
- De andere kant zegt: om tekst héél goed te voorspellen, moet je wel iets van de wereld nabouwen. En onderzoekers vinden in modellen inderdaad zulke bouwsels, bijvoorbeeld een soort kaart van waar steden liggen.

Je hoeft niet te kiezen om het goed te gebruiken. Je weet nu hoe het **werkt**. Of je dat "begrijpen" noemt, hangt ook af van wat jij met dat woord bedoelt.`,
    },
    {
      kind: 'choice',
      multi: true,
      question: 'Waarvoor kun je een taalmodel verstandig gebruiken? Kies alles wat past.',
      options: [
        { text: 'Een eerste versie van een brief, die je zelf nog leest', correct: true, why: 'Jij kent de inhoud, dus je ziet het als er iets niet klopt.' },
        { text: 'Een moeilijke tekst laten uitleggen, met de tekst erbij', correct: true, why: 'Alles wat nodig is, staat in beeld. En je kunt het nalezen.' },
        { text: 'De dosis van een medicijn opzoeken, en die meteen gebruiken', why: 'Eén verzonnen getal kan hier heel erg zijn. Kijk altijd in de bijsluiter, of vraag het een apotheker.' },
        { text: 'Ideeën verzamelen om uit te kiezen', correct: true, why: 'Een slecht idee gooi je weg. Er gaat niets stuk.' },
      ],
      explain: 'Vraag jezelf twee dingen af: **hoe erg is een fout**, en **zou ik hem zien?** Is het erg en zie je het niet, controleer dan bij een andere bron.',
    },
    {
      kind: 'learn',
      title: 'De hele cursus in één keer',
      body: `1. Een taalmodel geeft **kansen** voor het volgende token.
2. **Tokens** zijn veelvoorkomende stukjes tekst.
3. Elk token wordt een **vector**, waarin richting betekenis heeft.
4. Met **attention** kijkt een token terug naar wat ertoe doet.
5. Een **transformer** stapelt dat, en leert door steeds minder verrast te worden.
6. Een stukje code **kiest** uit de kansen, met een beetje toeval.
7. Het schrijft wat **waarschijnlijk** is. Of het **waar** is, controleer jij.`,
    },
  ],
};

export const taalmodellen: Course = {
  id: 'taalmodellen',
  track: 'code',
  title: 'Hoe taalmodellen werken',
  tagline: 'Van tekst naar getallen en terug: wat er gebeurt als een AI een zin afmaakt.',
  description: 'Een taalmodel voorspelt steeds het volgende stukje tekst. Achter dat eenvoudige idee zit een keten van wiskunde die je stap voor stap nabouwt: tekst opknippen in tokens, woorden als vectoren waarin betekenis een richting is, een voorspeller die alleen telt, en attention, het mechanisme waarmee een model kiest op welke eerdere woorden het let. Je leert ook waar zulke modellen de mist in gaan.',
  level: 'gevorderd',
  art: 'attention',
  prereq: ['ml'],
  lessons: [volgende, tokens, vectoren, attention, transformer, kiezen, grenzen],
};
