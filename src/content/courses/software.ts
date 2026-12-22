import type { Course, Lesson } from '../../types';

// Goed programmeren: testen, randgevallen, debuggen, leesbaarheid, refactoren, versiebeheer.

/** Een blokje Python in lopende tekst. */
const py = (...regels: string[]) => '```python\n' + regels.join('\n') + '\n```';

const testen: Lesson = {
  id: 'sw-eerst-testen',
  title: 'Eerst de test',
  summary: 'Beschrijf wat de code moet doen voordat je hem schrijft.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Hoe weet je dat het werkt?',
      body: `Je schrijft een functie. Je probeert hem even uit met een getal. Het klopt! Klaar.

Een week later verander je iets kleins. Probeer je alles dan opnieuw uit? En de keer daarna? Na tien veranderingen doet niemand dat nog. En dan sluipt er een fout in.

Laat dat uitproberen dus aan de computer over. Die wordt nooit moe.`,
    },
    {
      kind: 'learn',
      title: 'Een test is een bewering',
      body: `In Python schrijf je een bewering met \`assert\`:

${py('assert plus(2, 3) == 5')}

Klopt de bewering, dan gebeurt er **niets**. Klopt hij niet, dan stopt het programma met een foutmelding. Een test is dus gewoon een zin die waar moet zijn.

Je kent het al: alle code-oefeningen in deze app worden zo nagekeken.`,
    },
    {
      kind: 'choice',
      question: 'Een functie `plus` heeft een foutje en `plus(2, 3)` geeft $6$. Wat doet `assert plus(2, 3) == 5`?',
      options: [
        { text: 'Hij stopt met een `AssertionError`', correct: true, why: '$6$ is niet gelijk aan $5$, dus de bewering is onwaar. De computer slaat alarm.' },
        { text: 'Hij verbetert $6$ in $5$', why: 'Een test verandert niets. Hij kijkt alleen.' },
        { text: 'Niets, de $6$ gaat gewoon door', why: 'Dat zou gebeuren **zonder** test. Dan merk je de fout pas veel later.' },
      ],
      explain: 'Hoe eerder je een fout ziet, hoe makkelijker je hem vindt.',
    },
    {
      kind: 'learn',
      title: 'Draai het om',
      body: `Nu het idee van deze les: schrijf de test **voordat** je de functie schrijft.

Stel dat je een functie \`minuten\` wilt, die een tijdsduur omrekent. Wat moet hij precies doen? Zeg het met voorbeelden:

${py('assert minuten("1:30") == 90', 'assert minuten("0:05") == 5', 'assert minuten("10:00") == 600')}

Er is nog geen regel code, en toch weet je nu al precies wat je gaat maken. De tests zijn je **bouwtekening**.`,
    },
    {
      kind: 'choice',
      question: 'Welke vraag wordt beantwoord door een test als `minuten("0:05") == 5`, en niet door de zin "zet tijd om naar minuten"?',
      options: [
        { text: 'Hoe je omgaat met een nul vooraan in `05`', correct: true, why: 'Een voorbeeld dwingt je om over details na te denken. Een vage zin doet dat niet.' },
        { text: 'Hoe de functie heet', why: 'De naam staat er wel in, maar die had je zonder test ook gekozen.' },
        { text: 'Hoe snel de functie is', why: 'Over snelheid zegt deze test niets.' },
      ],
      explain: 'Tests schrijven is nadenken met voorbeelden. Vaak ontdek je zo al vragen voordat je begint.',
    },
    {
      kind: 'code',
      title: 'Bouw wat de tests vragen',
      body: 'De tests staan klaar. Schrijf nu `minuten(tekst)`. Met `tekst.split(":")` knip je `"1:30"` in `"1"` en `"30"`.',
      lang: 'python',
      starter: `def minuten(tekst):
    return 0

print(minuten("1:30"))
`,
      solution: `def minuten(tekst):
    uren, rest = tekst.split(":")
    return int(uren) * 60 + int(rest)

print(minuten("1:30"))
`,
      tests: [
        { name: 'anderhalf uur', code: 'assert_equal(minuten("1:30"), 90)' },
        { name: 'vijf minuten', code: 'assert_equal(minuten("0:05"), 5)' },
        { name: 'tien uur', code: 'assert_equal(minuten("10:00"), 600)' },
      ],
      hint: '`uren, rest = tekst.split(":")`. Maak er met `int(...)` getallen van.',
      explain: 'Je zag de tests eerst rood en daarna groen. Dat is precies het ritme van deze les.',
    },
    {
      kind: 'learn',
      title: 'Rood, groen, opruimen',
      body: `Programmeurs die zo werken volgen een vast rondje:

1. **Rood**: schrijf een kleine test voor iets dat nog niet bestaat. Hij faalt.
2. **Groen**: schrijf de eenvoudigste code waarmee hij slaagt.
3. **Opruimen**: maak de code netter. De tests blijven groen.

Dan de volgende kleine test. Elk rondje duurt een paar minuten. Het heet **test-driven development**, kortweg TDD.`,
    },
    {
      kind: 'choice',
      question: 'Waarom wil je een test **eerst zien falen**?',
      options: [
        { text: 'Dan weet je dat de test echt iets controleert', correct: true, why: 'Een test met een tikfout kan altijd slagen, ook bij kapotte code. Dan ben je gerust zonder reden.' },
        { text: 'Omdat falen snel gaat', why: 'Tijd is niet de reden. Het gaat om vertrouwen in de test.' },
        { text: 'Dat is alleen een gewoonte', why: 'Het heeft een doel: een rookmelder test je ook door hem een keer te laten piepen.' },
      ],
      explain: 'Een test die nog nooit rood was, heeft nog niets bewezen.',
    },
    {
      kind: 'learn',
      title: 'Een test is een val',
      body: `Goede tests zijn vallen voor fouten. Hieronder staan vier kapotte versies van een functie die het grootste getal uit een lijst moet geven.

Zet alleen \`[3, 7, 5]\` aan. Hoeveel fouten vang je?`,
      widget: { type: 'testbank', props: {} },
    },
    {
      kind: 'choice',
      question: 'Alle vier de kapotte versies slagen voor `[3, 7, 5]`. Wat leer je daarvan?',
      options: [
        { text: 'Eén geslaagde test bewijst niet dat de code goed is', correct: true, why: 'Het grootste getal zit hier toevallig in het midden. Daar merken deze fouten niets van.' },
        { text: 'De vier versies zijn eigenlijk goed', why: 'Zet de andere tests maar aan. Ze vallen allemaal door de mand.' },
        { text: 'Testen heeft geen zin', why: 'Eén slappe test heeft weinig zin. Goed gekozen tests wel.' },
      ],
      explain: 'De informaticus Edsger Dijkstra zei het zo: testen kan laten zien dat er fouten **zijn**, nooit dat ze er **niet** zijn. Hoe je goede tests kiest, is de volgende les.',
    },
    {
      kind: 'code',
      title: 'Schrijf de keurmeester',
      body: 'Nu andersom. Schrijf `keur(f)`: geef `True` als `f` echt de **absolute waarde** uitrekent, en anders `False`. Controleer een paar slim gekozen getallen. Onze tests geven je goede én kapotte functies.',
      lang: 'python',
      starter: `def keur(f):
    return f(3) == 3

print(keur(abs))
print(keur(lambda x: x))    # kapot: moet False zijn
`,
      solution: `def keur(f):
    return f(3) == 3 and f(-3) == 3 and f(0) == 0

print(keur(abs))
print(keur(lambda x: x))    # kapot: moet False zijn
`,
      tests: [
        { name: 'de goede wordt goedgekeurd', code: 'assert_equal(keur(abs), True)\nassert_equal(keur(lambda x: x if x > 0 else -x), True)' },
        { name: 'doet niets', code: 'assert_equal(keur(lambda x: x), False)' },
        { name: 'draait altijd om', code: 'assert_equal(keur(lambda x: -x), False)' },
        { name: 'kwadrateert', code: 'assert_equal(keur(lambda x: x * x), False)' },
        { name: 'nul gaat mis', code: 'assert_equal(keur(lambda x: abs(x) if x != 0 else 1), False)' },
      ],
      hint: 'Probeer een positief getal, een negatief getal en nul. En pas op met $1$: $1$ in het kwadraat is ook $1$.',
      explain: 'Je hebt tests getest. Met een handvol goed gekozen getallen vang je de meeste fouten.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **test** is een bewering die de computer controleert, zo vaak je wilt.
- Schrijf de test **eerst**: hij beschrijft wat je gaat maken.
- Werk in rondjes: **rood**, **groen**, **opruimen**.
- Zie elke test minstens één keer falen.
- Een test is een val. Zet hem waar de fouten lopen.`,
    },
  ],
};

const randgevallen: Lesson = {
  id: 'sw-randgevallen',
  title: 'Randgevallen',
  summary: 'Lege lijsten, nul en negatieve getallen: waar fouten zich verstoppen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Fouten wonen aan de rand',
      body: `Zet een hek van $10$ meter, met om de meter een paal. Hoeveel palen heb je nodig?

De meeste mensen zeggen snel $10$. Reken het eens rustig na.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel palen heeft een hek van $10$ meter, met een paal om de meter en ook een paal aan **beide** uiteinden?',
      mode: 'number',
      answer: 11,
      explain: 'Bij $0$, $1$, $2$, tot en met $10$. Dat zijn er $11$. Programmeurs noemen dit een **hekpaalfout**. In een lus ben je er dan precies één naast.',
    },
    {
      kind: 'learn',
      title: 'De vaste verdachten',
      body: `In het midden gaat code bijna altijd goed. Het gaat mis aan de **randen**. Loop bij elke functie dit lijstje langs:

- **leeg**: een lege lijst, een lege tekst;
- **één**: een lijst met precies één ding;
- **nul** en **negatief**;
- **dubbel**: twee keer hetzelfde;
- de **eerste** en de **laatste**;
- **precies op de grens**.`,
    },
    {
      kind: 'learn',
      title: 'Vang ze alle vier',
      body: `Hier zijn de vier kapotte versies weer. Zet nu tests aan tot je ze alle vier hebt. Lees steeds wat er misging, en bij welk soort randgeval dat hoort.

Probeer het daarna met zo **weinig** mogelijk tests.`,
      widget: { type: 'testbank', props: {} },
    },
    {
      kind: 'input',
      question: 'Met hoeveel tests kun je alle vier de fouten vangen, als je zo slim mogelijk kiest?',
      mode: 'number',
      answer: 3,
      hint: '`[-5, -2]` vangt er twee tegelijk. Welke twee blijven dan over?',
      explain: '`[-5, -2]` vangt versie $1$ en $2$. De lege lijst vangt versie $4$. En `[4]` of `[9, 2, 4]` vangt versie $3$. Minder kan niet.',
    },
    {
      kind: 'learn',
      title: 'Precies op de grens',
      body: `"Vanaf $18$ jaar mag je naar binnen." Schrijf je dan \`leeftijd > 18\` of \`leeftijd >= 18\`?

Bij $10$ en bij $40$ geven ze hetzelfde antwoord. Met die tests zie je dus nooit het verschil. Test bij elke grens **drie** getallen: er net onder, er precies op, en er net boven.`,
    },
    {
      kind: 'choice',
      question: 'Welke leeftijd verraadt dat er `>` staat in plaats van `>=`?',
      options: [
        { text: '$18$', correct: true, why: '`18 > 18` is onwaar en `18 >= 18` is waar. Alleen hier verschillen ze.' },
        { text: '$17$', why: 'Beide zeggen nee.' },
        { text: '$19$', why: 'Beide zeggen ja.' },
      ],
      explain: 'Er is precies één getal dat de fout laat zien. Dat vind je niet met willekeurig proberen, wel met nadenken over de grens.',
    },
    {
      kind: 'learn',
      title: 'Is elke regel wel eens gebruikt?',
      body: `Een andere manier om gaten te vinden: kijk welke **regels** van je code door de tests zijn uitgevoerd. Dat heet **dekking**.

Dit is de regel voor schrikkeljaren. Zet jaren aan en uit. Rood betekent: hier is nog nooit een test geweest. Daar kan dus van alles mis zijn.`,
      widget: { type: 'dekking', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoeveel van de vier jaartallen heb je nodig om **alle** regels te raken?',
      mode: 'number',
      answer: 4,
      explain: 'Elk jaartal eindigt bij een andere `return`. Er zijn vier van die uitgangen, dus je hebt ze alle vier nodig.',
    },
    {
      kind: 'choice',
      question: 'Alle regels zijn geraakt: $100\\%$ dekking. Is de code nu foutloos?',
      options: [
        { text: 'Nee, een regel kan geraakt zijn en toch fout', correct: true, why: 'Denk aan `>` en `>=`. De regel wordt uitgevoerd, maar alleen het juiste getal laat de fout zien. En code die **ontbreekt**, zie je ook niet.' },
        { text: 'Ja, dat is wat $100\\%$ betekent', why: 'Het betekent alleen: elke regel is minstens één keer uitgevoerd.' },
      ],
      explain: 'Lage dekking is een waarschuwing. Hoge dekking is geen garantie.',
    },
    {
      kind: 'code',
      title: 'Zet de vallen',
      body: 'Vul de lijst `jaren` aan. Onze tests laten vier **kapotte** schrikkeljaarfuncties op jouw jaartallen los. Elke kapotte functie moet bij minstens één van jouw jaren het verkeerde antwoord geven. Gebruik hoogstens vier jaartallen.',
      lang: 'python',
      starter: `jaren = [2024]

print(jaren)
`,
      solution: `jaren = [2024, 2023, 1900, 2000]

print(jaren)
`,
      tests: [
        { name: 'zegt altijd ja', code: 'import calendar\nassert len(jaren) <= 4\nassert any(calendar.isleap(j) != True for j in jaren)' },
        { name: 'zegt altijd nee', code: 'import calendar\nassert any(calendar.isleap(j) != False for j in jaren)' },
        { name: 'kijkt alleen naar delen door 4', code: 'import calendar\nassert any(calendar.isleap(j) != (j % 4 == 0) for j in jaren)' },
        { name: 'vergeet de regel van 400', code: 'import calendar\nassert any(calendar.isleap(j) != (j % 4 == 0 and j % 100 != 0) for j in jaren)' },
      ],
      hint: 'Zoek een eeuwjaar dat géén schrikkeljaar is, en een eeuwjaar dat het wel is.',
      explain: 'Met $1900$ en $2000$ erbij zijn alle vier gevangen. Kapotte versies maken om je tests te controleren heet **mutatietesten**.',
    },
    {
      kind: 'learn',
      title: 'Een dure 29 februari',
      body: `Op $29$ februari $2012$ viel een groot deel van de cloud van Microsoft uren uit. De oorzaak: een stukje code maakte een certificaat dat één jaar geldig moest zijn. Het telde simpelweg één op bij het jaartal.

Dat werd $29$ februari $2013$. Die dag bestaat niet. En zo ging de ene na de andere computer op zwart.

Eén test met die datum was genoeg geweest om het te ontdekken.`,
    },
    {
      kind: 'choice',
      question: 'Wat hoort een functie `gemiddelde` te geven bij een **lege** lijst?',
      options: [
        { text: 'Dat moet je bewust kiezen en in een test vastleggen', correct: true, why: 'Bijvoorbeeld `None`, of een duidelijke foutmelding. Zolang het maar een besluit is, en geen ongeluk.' },
        { text: 'Altijd $0$', why: 'Kan, maar het is riskant. Iemand leest dan "het gemiddelde is nul", terwijl er niets gemeten is.' },
        { text: 'Dat komt toch nooit voor', why: 'Beroemde laatste woorden. Op een rustige dag zijn er ineens nul bestellingen.' },
      ],
      explain: 'Een randgeval is vaak een **vraag** die nog niemand gesteld had.',
    },
    {
      kind: 'code',
      title: 'De nummer twee',
      body: 'Schrijf `tweede(rij)`: het op één na grootste **verschillende** getal. Zijn er geen twee verschillende getallen, geef dan `None`. Loop eerst zelf het lijstje met randgevallen langs.',
      lang: 'python',
      starter: `def tweede(rij):
    rij = sorted(rij)
    return rij[-2]

print(tweede([3, 1, 2]))
print(tweede([5, 5, 4]))   # moet 4 zijn
`,
      solution: `def tweede(rij):
    rij = sorted(set(rij))
    if len(rij) < 2:
        return None
    return rij[-2]

print(tweede([3, 1, 2]))
print(tweede([5, 5, 4]))   # moet 4 zijn
`,
      tests: [
        { name: 'gewoon', code: 'assert_equal(tweede([3, 1, 2]), 2)' },
        { name: 'dubbel', code: 'assert_equal(tweede([5, 5, 4]), 4)' },
        { name: 'negatief', code: 'assert_equal(tweede([-1, -2]), -2)' },
        { name: 'te kort', code: 'assert_equal(tweede([7]), None)\nassert_equal(tweede([]), None)' },
        { name: 'allemaal gelijk', code: 'assert_equal(tweede([5, 5, 5]), None)' },
      ],
      hint: '`set(rij)` gooit dubbele weg. Kijk daarna of er nog minstens twee over zijn.',
      explain: 'De eerste versie werkte voor het gewone geval. Bij dubbele getallen gaf hij stilletjes een fout antwoord, en bij te korte lijsten viel hij om.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Fouten zitten aan de **rand**: leeg, één, nul, negatief, dubbel, eerste en laatste.
- Test bij elke grens **net eronder, erop en net erboven**.
- **Dekking** laat zien welke regels nooit getest zijn. Meer niet.
- Een randgeval zonder antwoord is een besluit dat je nog moet nemen.`,
    },
  ],
};

const debuggen: Lesson = {
  id: 'sw-debuggen',
  title: 'Systematisch debuggen',
  summary: 'Halveren, printen en een vermoeden toetsen in plaats van gokken.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Een beestje in de machine',
      body: `Een fout in een programma heet een **bug**: een insect. In $1947$ vonden technici in de Harvard Mark II, een computer zo groot als een kamer, een echte mot tussen de contacten. Ze plakten hem in het logboek met de tekst "eerste echte geval van een gevonden bug".

Het woord was toen al ouder, vandaar de grap. Fouten zoeken en weghalen heet sindsdien **debuggen**.`,
    },
    {
      kind: 'learn',
      title: 'Niet gokken',
      body: `Werkt je code niet? Dan is de verleiding groot om zomaar iets te veranderen en te kijken of het helpt. En dan nog iets. Na een half uur heb je drie nieuwe fouten.

Doe het als een **detective**:

1. Zorg dat je de fout **telkens** kunt laten gebeuren.
2. Maak het voorbeeld zo **klein** mogelijk.
3. Bedenk **één** mogelijke oorzaak.
4. Bedenk een proefje dat die oorzaak kan **weerleggen**.
5. Klopt je vermoeden? Repareer, en maak er een test van.`,
    },
    {
      kind: 'order',
      question: 'Een klant meldt: "De totaalprijs klopt soms niet." Wat doe je, in welke volgorde?',
      items: [
        'Vraag om een bestelling waarbij het misgaat, en laat het zelf misgaan.',
        'Haal producten weg tot je de kleinste bestelling hebt die nog fout is.',
        'Bedenk een oorzaak: "misschien telt hij de korting dubbel".',
        'Print de korting en kijk of dat vermoeden klopt.',
        'Repareer de code.',
        'Bewaar die kleine bestelling als test.',
      ],
      explain: 'De laatste stap wordt het vaakst vergeten. Zonder test kan dezelfde fout zo weer terugkomen.',
    },
    {
      kind: 'learn',
      title: 'Lees wat er staat',
      body: `Een foutmelding is geen straf, maar een aanwijzing. Begin **onderaan**:

${py('Traceback (most recent call last):', '  File "bon.py", line 9, in <module>', '    print(laatste([]))', '  File "bon.py", line 4, in laatste', '    return rij[len(rij) - 1]', 'IndexError: list index out of range')}

De onderste regel zegt **wat** er misging. De regels erboven zeggen **waar**: in regel $4$, die werd aangeroepen vanuit regel $9$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is hier de werkelijke oorzaak?',
      options: [
        { text: 'Er is een lege lijst meegegeven', correct: true, why: 'Op regel $9$ staat `laatste([])`. Dan wordt de index $-1$, en in een lege lijst staat daar niets.' },
        { text: 'De computer kan niet tot $4$ tellen', why: 'De $4$ is een regelnummer: daar viel het programma om.' },
        { text: 'Er staat een tikfout in regel $4$', why: 'Voor lijsten met iets erin werkt regel $4$ prima. Het is een randgeval.' },
      ],
      explain: 'De plek waar het programma omvalt, is niet altijd de plek waar de fout ontstond. Volg het spoor naar boven.',
    },
    {
      kind: 'learn',
      title: 'Kijk mee over de schouder',
      body: `Geen foutmelding, maar wel een verkeerd antwoord? Dan is er één regel waar **jouw idee** en de **werkelijkheid** uit elkaar gaan. Die zoek je.

Dit programma moet het gemiddelde van $6$, $8$ en $7$ geven. Dat is $7$. Loop er stap voor stap doorheen. Voorspel bij elke stap wat er gaat gebeuren.`,
      widget: { type: 'stapvoorstap', props: { p0: 'fout' } },
    },
    {
      kind: 'choice',
      question: 'Waar gaat het mis?',
      options: [
        { text: 'De lus begint bij $1$, dus de $6$ wordt overgeslagen', correct: true, why: 'Lijsten beginnen bij index $0$. Je zag dat `i` meteen $1$ was. Eén te laat begonnen: een hekpaalfout.' },
        { text: 'Hij deelt door het verkeerde aantal', why: 'Delen door $3$ is goed. De som is fout: $15$ in plaats van $21$.' },
        { text: '`som` begint bij $0$', why: 'Dat hoort juist zo.' },
      ],
      explain: 'Een `print(i, som)` in de lus laat hetzelfde zien. Dat is het oudste en nog steeds populairste gereedschap.',
    },
    {
      kind: 'learn',
      title: 'Halveer het probleem',
      body: `Stel dat je programma uit zestien stappen achter elkaar bestaat, en het eindresultaat is fout. Waar begin je?

Niet vooraan. Kijk in het **midden**. Is het daar nog goed, dan zit de fout erna. Is het al fout, dan zit hij ervoor. In één klap ben je de helft kwijt.`,
      widget: { type: 'foutzoeker', props: {} },
    },
    {
      kind: 'input',
      question: 'Met zestien stappen vind je de fout in vier keer kijken. Hoe vaak moet je hoogstens kijken bij $1000$ stappen?',
      mode: 'number',
      answer: 10,
      hint: 'Hoe vaak kun je $1000$ halveren tot er één over is?',
      explain: '$2^{10} = 1024$, dus tien keer is genoeg. Zo zoek je ook in de geschiedenis van een programma: bij welke wijziging ging het stuk? Git heeft daar zelfs een opdracht voor: `git bisect`.',
    },
    {
      kind: 'learn',
      title: 'De verraderlijkste fout',
      body: `Wat print dit programma? Bedenk het eerst, en loop er dan doorheen.

Bij lijsten is \`b = a\` geen kopie. Het zijn twee **naamkaartjes aan dezelfde lijst**. Zo'n fout zie je pas ver weg van de plek waar hij ontstond.`,
      widget: { type: 'stapvoorstap', props: { p0: 'alias' } },
    },
    {
      kind: 'choice',
      question: 'Hoe krijg je wel een echte kopie?',
      options: [
        { text: '`b = a.copy()`', correct: true, why: 'Nu zijn het twee lijsten. Wat je met `b` doet, merkt `a` niet.' },
        { text: '`b = (a)`', why: 'Haakjes veranderen niets. Het blijft dezelfde lijst.' },
        { text: '`b == a`', why: 'Dat is een vergelijking. Hij maakt niets.' },
      ],
      explain: 'Ook `list(a)` en `a[:]` maken een kopie.',
    },
    {
      kind: 'code',
      title: 'Repareer',
      body: 'De functie `langste(woorden)` moet het langste woord geven. Bij gelijke lengte het **eerste**. Hij werkt niet goed. Vind de **twee** fouten. Voeg eerst een `print` toe als je wilt meekijken.',
      lang: 'python',
      starter: `def langste(woorden):
    beste = ""
    for i in range(len(woorden) - 1):
        if len(woorden[i]) >= len(beste):
            beste = woorden[i]
    return beste

print(langste(["kat", "olifant"]))
print(langste(["roos", "tulp", "ui"]))
`,
      solution: `def langste(woorden):
    beste = ""
    for i in range(len(woorden)):
        if len(woorden[i]) > len(beste):
            beste = woorden[i]
    return beste

print(langste(["kat", "olifant"]))
print(langste(["roos", "tulp", "ui"]))
`,
      tests: [
        { name: 'het laatste woord telt mee', code: 'assert_equal(langste(["kat", "olifant"]), "olifant")' },
        { name: 'bij gelijke lengte het eerste', code: 'assert_equal(langste(["roos", "tulp", "ui"]), "roos")' },
        { name: 'één woord en geen woord', code: 'assert_equal(langste(["ja"]), "ja")\nassert_equal(langste([]), "")' },
      ],
      hint: 'Kijk naar de `range` (hekpaal!) en naar `>=` (grens!).',
      explain: 'Twee klassiekers in vier regels: één te vroeg gestopt, en een `>=` waar een `>` hoort.',
    },
    {
      kind: 'code',
      title: 'Zoek de kapotte versie',
      body: 'Er zijn versies $1$ tot en met `n`. Versie $1$ is goed, versie `n` is kapot. Vanaf de eerste kapotte versie blijft alles kapot. `goed(v)` vertelt of versie `v` goed is, maar elke aanroep kost tijd. Schrijf `eerste_kapot(n, goed)` door te **halveren**.',
      lang: 'python',
      starter: `def eerste_kapot(n, goed):
    v = 1
    while goed(v):      # één voor één: veel te traag
        v += 1
    return v

print(eerste_kapot(16, lambda v: v < 11))
`,
      solution: `def eerste_kapot(n, goed):
    laatste_goede, kapot = 1, n
    while kapot - laatste_goede > 1:
        midden = (laatste_goede + kapot) // 2
        if goed(midden):
            laatste_goede = midden
        else:
            kapot = midden
    return kapot

print(eerste_kapot(16, lambda v: v < 11))
`,
      tests: [
        { name: 'vindt de juiste', code: 'assert_equal(eerste_kapot(16, lambda v: v < 11), 11)' },
        { name: 'elke plek', code: 'assert all(eerste_kapot(50, lambda v: v < k) == k for k in range(2, 51))' },
        { name: 'hoogstens tien keer kijken bij 1000', code: 'keer = []\ndef goed(v):\n    keer.append(v)\n    return v < 777\nassert_equal(eerste_kapot(1000, goed), 777)\nassert len(keer) <= 10' },
      ],
      hint: 'Houd twee grenzen bij: de laatste versie waarvan je weet dat hij goed is, en de eerste waarvan je weet dat hij kapot is.',
      explain: 'Dit is precies wat `git bisect` doet. Duizend versies, tien proefjes.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Debuggen is **detectivewerk**: een vermoeden, een proefje, een conclusie.
- Lees de foutmelding van **onder** naar boven.
- Zoek de eerste plek waar de werkelijkheid afwijkt van jouw idee.
- **Halveren** is de snelste manier om ver te zoeken.
- Maak van elke gevonden fout een **test**.

En zit je echt vast? Leg het hardop uit, aan een collega of desnoods aan een badeend. Halverwege de uitleg hoor je jezelf vaak de fout noemen. Dat heet serieus *rubber duck debugging*.`,
    },
  ],
};

const leesbaar: Lesson = {
  id: 'sw-leesbaar',
  title: 'Leesbare code',
  summary: 'Goede namen, kleine functies en commentaar dat uitlegt waarom.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Voor wie schrijf je?',
      body: `De computer maakt het niet uit hoe je code eruitziet. Mensen wel. En code wordt veel vaker **gelezen** dan geschreven: door collega's, en door jezelf over een half jaar, als je alles vergeten bent.

Wat doet dit?

${py('def f(l, n):', '    return [x for x in l if x[1] < n]')}

En dit?

${py('def bijna_op(voorraad, minimum):', '    return [product for product in voorraad if product.aantal < minimum]')}

Het is dezelfde code. Alleen de tweede vertelt je iets.`,
    },
    {
      kind: 'choice',
      question: 'Een variabele bevat het aantal dagen totdat een product over de datum is. Wat is de beste naam?',
      options: [
        { text: '`dagen_houdbaar`', correct: true, why: 'Je ziet wat het is, en ook in welke **eenheid**.' },
        { text: '`d`', why: 'Dat kan alles zijn: datum, dagen, deur.' },
        { text: '`data2`', why: 'Zegt niets, en roept meteen de vraag op waar `data1` is.' },
        { text: '`het_aantal_dagen_dat_dit_product_nog_goed_is`', why: 'Duidelijk, maar zo lang dat de regels eromheen onleesbaar worden.' },
      ],
      explain: 'Een goede naam vertelt wat iets **betekent**, niet wat voor type het is.',
    },
    {
      kind: 'learn',
      title: 'Zie het verschil',
      body: `Dit is een functie zoals je hem in het wild tegenkomt. Schuif één stap naar rechts: alleen de **namen** veranderen. Lees hem nog eens.

Schuif daarna naar de derde versie. Ook de losse getallen hebben nu een naam. (De tests eronder zijn voor de volgende les.)`,
      widget: { type: 'opknappen', props: { s0: 0 } },
    },
    {
      kind: 'learn',
      title: 'Vaste gewoontes',
      body: `- Een **functie** doet iets, dus begint hij vaak met een werkwoord: \`bereken_btw\`, \`stuur_mail\`.
- Een **ja of nee** klinkt als een vraag: \`is_leeg\`, \`heeft_korting\`.
- Een **lijst** is een meervoud: \`klanten\`. Dan leest de lus als een zin: \`for klant in klanten\`.
- Een **vast getal** schrijf je in hoofdletters: \`SECONDEN_PER_DAG = 86400\`.`,
    },
    {
      kind: 'choice',
      question: 'Welke regel leest het prettigst?',
      options: [
        { text: '`if is_betaald and not is_verzonden:`', correct: true, why: 'Bijna gewoon Nederlands: als het betaald is en nog niet verzonden.' },
        { text: '`if flag1 and not flag2:`', why: 'Je moet elders opzoeken wat de vlaggen betekenen.' },
        { text: '`if status == 3:`', why: 'Drie wat? Dit is een **magisch getal**.' },
      ],
      explain: 'Als je een regel hardop kunt voorlezen en hij klinkt als een zin, zit je goed.',
    },
    {
      kind: 'learn',
      title: 'Eén functie, één klus',
      body: `Vertel in één zin wat een functie doet. Komt het woord **"en"** erin voor? Dan zijn het er waarschijnlijk twee.

> "Hij leest het bestand **en** rekent het totaal uit **en** mailt het naar de baas."

Dat zijn drie functies. Los van elkaar kun je ze beter lezen, apart testen en opnieuw gebruiken. Mailen in een test wil je liever niet.`,
    },
    {
      kind: 'code',
      title: 'Drie kleine klussen',
      body: 'We zoeken het meest gebruikte woord in een tekst. Maak drie kleine functies. `schoon(tekst)` maakt kleine letters en haalt punten en komma\'s weg. `tel(tekst)` geeft een woordenboek met aantallen, en gebruikt `schoon`. `top(tekst)` geeft het woord met het hoogste aantal, en gebruikt `tel`.',
      lang: 'python',
      starter: `def schoon(tekst):
    return tekst

def tel(tekst):
    aantallen = {}
    return aantallen

def top(tekst):
    return ""

print(top("De kat, de hond en de vis."))
`,
      solution: `def schoon(tekst):
    return tekst.lower().replace(".", "").replace(",", "")

def tel(tekst):
    aantallen = {}
    for woord in schoon(tekst).split():
        aantallen[woord] = aantallen.get(woord, 0) + 1
    return aantallen

def top(tekst):
    aantallen = tel(tekst)
    return max(aantallen, key=aantallen.get)

print(top("De kat, de hond en de vis."))
`,
      tests: [
        { name: 'schoon', code: 'assert_equal(schoon("Hé, De kat."), "hé de kat")' },
        { name: 'tel', code: 'assert_equal(tel("Ja, nee. ja"), {"ja": 2, "nee": 1})' },
        { name: 'top', code: 'assert_equal(top("De kat, de hond en de vis."), "de")' },
      ],
      hint: 'Voor `tel`: loop over `schoon(tekst).split()`. Voor `top`: `max(aantallen, key=aantallen.get)`.',
      explain: 'Merk op dat elke functie zijn eigen test heeft. Gaat er iets mis, dan weet je meteen welke.',
    },
    {
      kind: 'learn',
      title: 'Commentaar: vertel waarom',
      body: `Wát de code doet, zie je aan de code. Commentaar is er voor wat je **niet** kunt zien: **waarom**.

Overbodig:

${py('i = i + 1   # tel een op bij i')}

Goud waard:

${py('# De leverancier telt vanaf 1, wij vanaf 0.', 'i = i + 1')}

En pas op: commentaar wordt niet getest. Verandert de code en het commentaar niet, dan **liegt** het.`,
    },
    {
      kind: 'choice',
      question: 'Boven `wacht(2)` kun je een commentaar zetten. Welk is het nuttigst?',
      options: [
        { text: '`# De weerdienst blokkeert ons bij meer dan 30 verzoeken per minuut.`', correct: true, why: 'Nu weet de volgende lezer waarom hij deze regel niet zomaar mag weghalen.' },
        { text: '`# Wacht 2 seconden.`', why: 'Dat staat er al.' },
        { text: '`# Niet weghalen!!!`', why: 'Waarom niet? Hier word je alleen maar zenuwachtig van.' },
      ],
      explain: 'Een goed commentaar beantwoordt de vraag die de lezer op dat moment heeft.',
    },
    {
      kind: 'learn',
      title: 'Eerst de uitzonderingen',
      body: `Diep ingesprongen code is lastig te volgen. Je moet alle voorwaarden tegelijk onthouden:

${py('def verzendkosten(bedrag, land):', '    if bedrag > 0:', '        if land == "NL":', '            if bedrag < 50:', '                return 5', '            else:', '                return 0', '        else:', '            return 15', '    else:', '        return None')}

Handel de uitzonderingen **eerst** af en ga dan weg. Wat overblijft is plat:

${py('def verzendkosten(bedrag, land):', '    if bedrag <= 0:', '        return None', '    if land != "NL":', '        return 15', '    if bedrag < 50:', '        return 5', '    return 0')}`,
    },
    {
      kind: 'choice',
      question: 'Doen de twee versies van `verzendkosten` hetzelfde? Neem een bestelling van $60$ euro naar België.',
      options: [
        { text: 'Ja, allebei geven $15$', correct: true, why: 'In beide versies telt eerst of het bedrag klopt, dan het land, en dan pas de grens van $50$.' },
        { text: 'Nee, de tweede geeft $0$', why: 'De tweede versie is al weg bij `land != "NL"`. Aan de $50$ komt hij niet toe.' },
      ],
      explain: 'Om dit zeker te weten hoef je niet te piekeren. Zet er tests op, en verander dan pas de vorm. Dat is de volgende les.',
    },
    {
      kind: 'code',
      title: 'Plat en duidelijk',
      body: 'Schrijf `toegang(leeftijd, heeft_kaartje, met_ouder)`. Zonder kaartje: `"geen kaartje"`. Vanaf $16$ jaar: `"welkom"`. Jonger mag alleen met een ouder: dan ook `"welkom"`. Anders: `"te jong"`. Gebruik vroege `return`s, en geef het getal $16$ een naam.',
      lang: 'python',
      starter: `ZELFSTANDIG_VANAF = 16

def toegang(leeftijd, heeft_kaartje, met_ouder):
    return "welkom"

print(toegang(15, True, False))
`,
      solution: `ZELFSTANDIG_VANAF = 16

def toegang(leeftijd, heeft_kaartje, met_ouder):
    if not heeft_kaartje:
        return "geen kaartje"
    if leeftijd >= ZELFSTANDIG_VANAF or met_ouder:
        return "welkom"
    return "te jong"

print(toegang(15, True, False))
`,
      tests: [
        { name: 'zonder kaartje', code: 'assert_equal(toegang(40, False, False), "geen kaartje")\nassert_equal(toegang(8, False, True), "geen kaartje")' },
        { name: 'rond de grens', code: 'assert_equal([toegang(a, True, False) for a in (15, 16, 17)], ["te jong", "welkom", "welkom"])' },
        { name: 'met een ouder', code: 'assert_equal(toegang(8, True, True), "welkom")' },
      ],
      hint: 'Begin met `if not heeft_kaartje:` en ga meteen weg.',
      explain: 'Drie regels die je kunt voorlezen. En kijk naar de tweede test: net eronder, erop, en net erboven.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Code schrijf je voor **mensen**.
- Namen vertellen wat iets **betekent**. Magische getallen krijgen ook een naam.
- Eén functie, één klus. Let op het woordje **"en"**.
- Commentaar vertelt **waarom**, niet wat.
- Handel uitzonderingen eerst af. Dan blijft de code plat.`,
    },
  ],
};

const refactoren: Lesson = {
  id: 'sw-refactoren',
  title: 'Refactoren',
  summary: 'Code verbeteren zonder het gedrag te veranderen, met tests als vangnet.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'De keuken opruimen',
      body: `Tijdens het koken wordt de keuken rommelig. Dat is niet erg. Maar ruim je nooit op, dan kun je op een dag je mes niet meer vinden.

Met code gaat het net zo. **Refactoren** is de code van binnen opruimen, terwijl hij van buiten **precies hetzelfde** blijft doen. Geen nieuwe functies, geen andere uitkomsten. Alleen een betere vorm.`,
    },
    {
      kind: 'learn',
      title: 'Met een vangnet',
      body: `Hoe weet je dat er echt niets veranderd is? Daar zijn je **tests** voor.

Schuif door de vier versies. De code ziet er steeds anders uit, maar de tests blijven groen. Druk daarna op "Maak per ongeluk een foutje". Dat verandert één tekentje.`,
      widget: { type: 'opknappen', props: { s0: 0 } },
    },
    {
      kind: 'choice',
      question: 'Welke test betrapte het foutje?',
      options: [
        { text: 'Precies $10$ stuks', correct: true, why: '`>` werd `>=`. Het verschil zie je alleen precies op de grens.' },
        { text: '$20$ stuks, met korting', why: 'Bij $20$ geven `>` en `>=` allebei korting.' },
        { text: 'De lege bon', why: 'Daar wordt nooit iets vergeleken.' },
      ],
      explain: 'Zonder die ene test was het foutje erin blijven zitten. Daarom kwam de les over randgevallen eerst.',
    },
    {
      kind: 'learn',
      title: 'Kleine stapjes',
      body: `De regel is simpel:

1. Alle tests zijn groen.
2. Verander **één** klein ding: een naam, of een stukje naar een eigen functie.
3. Draai de tests. Groen? Bewaar het. Rood? **Ga terug** en probeer het opnieuw.

Ga je terug, dan ben je hoogstens een minuut werk kwijt. Verbouw je alles tegelijk, dan weet je bij rood niet waar je moet zoeken.`,
    },
    {
      kind: 'choice',
      question: 'Je erft oude code **zonder tests** en wilt hem opknappen. Wat doe je eerst?',
      options: [
        { text: 'Tests schrijven die vastleggen wat hij nu doet', correct: true, why: 'Ook als het gedrag raar is. Eerst vastleggen, dan pas verbouwen. Zulke tests maken een foto van hoe het nu is.' },
        { text: 'Alles opnieuw schrijven', why: 'Dan verlies je alle kleine uitzonderingen die er in jaren ingegroeid zijn, en je merkt het niet.' },
        { text: 'Voorzichtig beginnen en goed opletten', why: 'Opletten is geen vangnet.' },
      ],
      explain: 'Een veelgebruikte omschrijving van oude, lastige code ("legacy") is simpelweg: code zonder tests.',
    },
    {
      kind: 'learn',
      title: 'Waar ruikt het?',
      body: `Ervaren programmeurs spreken van **code smells**: het werkt, maar er zit een luchtje aan.

- **Dubbele code**: hetzelfde stukje op drie plekken.
- **Lange functie**: je moet scrollen om hem te lezen.
- **Lange waslijst** aan parameters.
- **Dode code**: stukken die nooit meer gebruikt worden.
- **Eindeloos if, elif, elif, elif**.

Een luchtje is geen bewijs dat er iets mis is. Wel een reden om te kijken.`,
    },
    {
      kind: 'choice',
      question: 'De btw-berekening staat op drie plekken in je code. Het tarief verandert. Wat is het echte gevaar?',
      options: [
        { text: 'Dat je er één vergeet, en de bon en de factuur niet meer kloppen', correct: true, why: 'Dubbele code betekent: elke verandering moet je overal doen. Dat gaat ooit mis.' },
        { text: 'Dat de code langzamer wordt', why: 'Voor de snelheid maakt het niets uit.' },
        { text: 'Dat het meer schijfruimte kost', why: 'Een paar regels tekst merk je niet.' },
      ],
      explain: 'De vuistregel heet **DRY**: *don\'t repeat yourself*. Elk stukje kennis staat op één plek.',
    },
    {
      kind: 'code',
      title: 'Haal het dubbele eruit',
      body: 'Drie functies doen hetzelfde sommetje. Maak één functie `met_btw(bedrag, tarief)` die het bedrag met btw geeft, **afgerond op 2 decimalen**. Gebruik die in alle drie. De uitkomsten mogen niet veranderen.',
      lang: 'python',
      starter: `def prijs_boek(bedrag):
    return round(bedrag + bedrag * 9 / 100, 2)

def prijs_lamp(bedrag):
    return round(bedrag + bedrag * 21 / 100, 2)

def prijs_mand(boeken, lampen):
    return round(boeken + boeken * 9 / 100, 2) + round(lampen + lampen * 21 / 100, 2)

print(prijs_boek(20), prijs_lamp(50), prijs_mand(20, 50))
`,
      solution: `LAAG, HOOG = 9, 21

def met_btw(bedrag, tarief):
    return round(bedrag + bedrag * tarief / 100, 2)

def prijs_boek(bedrag):
    return met_btw(bedrag, LAAG)

def prijs_lamp(bedrag):
    return met_btw(bedrag, HOOG)

def prijs_mand(boeken, lampen):
    return prijs_boek(boeken) + prijs_lamp(lampen)

print(prijs_boek(20), prijs_lamp(50), prijs_mand(20, 50))
`,
      tests: [
        { name: 'de nieuwe functie', code: 'assert_equal(met_btw(100, 21), 121.0)\nassert_equal(met_btw(10, 0), 10.0)' },
        { name: 'boek en lamp zijn hetzelfde gebleven', code: 'assert_equal(prijs_boek(20), 21.8)\nassert_equal(prijs_lamp(50), 60.5)' },
        { name: 'de mand ook', code: 'assert_equal(prijs_mand(20, 50), 82.3)' },
        { name: 'alles loopt via met_btw', code: 'oud = met_btw\nmet_btw = lambda b, t: 1\nuit = (prijs_boek(5), prijs_lamp(5), prijs_mand(5, 5))\nmet_btw = oud\nassert_equal(uit, (1, 1, 2))' },
      ],
      hint: 'Schrijf eerst `met_btw`. Vervang daarna één voor één de sommetjes, en draai steeds de tests.',
      explain: 'De laatste test vervangt `met_btw` even door een neppe. Zo controleert hij of de andere functies hem echt gebruiken. Zo\'n nepversie heet een **mock**.',
    },
    {
      kind: 'learn',
      title: 'Niet alles wat lijkt, is hetzelfde',
      body: `Overdrijf het niet. Een golfbaan heeft $18$ holes, en stemmen mag vanaf $18$ jaar. Zou je daar één \`ACHTTIEN\` van maken? Natuurlijk niet. De getallen zijn toevallig gelijk, maar ze veranderen om **verschillende** redenen.

Een goede vuistregel: één keer is prima, twee keer mag, bij de **derde** keer maak je er één functie van. Dan pas zie je wat er echt hetzelfde is.`,
    },
    {
      kind: 'code',
      title: 'Van waslijst naar tabel',
      body: 'Deze functie is een lange rij van `if` en `elif`. Zet de prijzen in een woordenboek `PRIJZEN` en laat `prijs(soort)` daarin opzoeken. Onbekende soorten geven `None`.',
      lang: 'python',
      starter: `def prijs(soort):
    if soort == "koffie":
        return 3
    elif soort == "thee":
        return 2
    elif soort == "taart":
        return 5

print(prijs("thee"), prijs("robot"))
`,
      solution: `PRIJZEN = {"koffie": 3, "thee": 2, "taart": 5}

def prijs(soort):
    return PRIJZEN.get(soort)

print(prijs("thee"), prijs("robot"))
`,
      tests: [
        { name: 'dezelfde prijzen', code: 'assert_equal([prijs(s) for s in ("koffie", "thee", "taart")], [3, 2, 5])' },
        { name: 'onbekend', code: 'assert_equal(prijs("robot"), None)' },
        { name: 'nieuwe soort zonder nieuwe code', code: 'PRIJZEN["soep"] = 7\nassert_equal(prijs("soep"), 7)' },
      ],
      hint: '`PRIJZEN.get(soort)` geeft vanzelf `None` als iets ontbreekt.',
      explain: 'De prijzen zijn nu **gegevens** in plaats van code. Iemand die niet kan programmeren kan de lijst aanpassen.',
    },
    {
      kind: 'choice',
      question: 'Je bent aan het refactoren en bedenkt een leuke nieuwe functie. Wat is verstandig?',
      options: [
        { text: 'Eerst het refactoren afmaken en bewaren, dan pas de nieuwe functie', correct: true, why: 'Bij refactoren mag geen enkele test veranderen. Bij iets nieuws juist wel. Door elkaar weet je bij rood niet wat het betekent.' },
        { text: 'Allebei tegelijk, dat scheelt tijd', why: 'Gaat er iets mis, dan weet je niet of het de verbouwing was of de nieuwe kamer.' },
        { text: 'Nooit iets nieuws maken in oude code', why: 'Dat mag prima. Alleen niet in dezelfde stap.' },
      ],
      explain: 'Je draagt steeds één van twee petten: opruimen of bouwen. Nooit allebei.',
    },
    {
      kind: 'choice',
      question: 'Je vermoedt dat je code te **traag** is. Wat doe je eerst?',
      options: [
        { text: 'Meten waar de tijd heen gaat', correct: true, why: 'Meestal zit bijna alle tijd in een heel klein stukje code. En vaak niet in het stukje dat je verdacht.' },
        { text: 'Alles slimmer maar onleesbaarder schrijven', why: 'Dan lever je leesbaarheid in, vaak voor niets.' },
        { text: 'Een snellere computer kopen', why: 'Misschien ooit. Maar een slecht algoritme win je daar niet mee.' },
      ],
      explain: 'Weer dezelfde les als bij debuggen: niet gokken, maar kijken.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Refactoren**: een betere vorm, hetzelfde gedrag.
- Zonder tests is het koorddansen zonder net.
- Kleine stapjes. Na elk stapje de tests.
- Let op luchtjes: dubbel, te lang, dood, eindeloos \`elif\`.
- Opruimen en bouwen zijn twee **aparte** klussen.`,
    },
  ],
};

const versies: Lesson = {
  id: 'sw-versiebeheer',
  title: 'Versiebeheer',
  summary: 'Git in begrippen: momentopnames, takken en samenvoegen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'verslag_def_echt_def2.docx',
      body: `Je kent het vast: \`verslag.docx\`, \`verslag_def.docx\`, \`verslag_def_echt.docx\`. Welke is de nieuwste? Wat is er veranderd? En wie heeft wat gedaan?

Programmeurs lossen dit op met **versiebeheer**. Het bekendste programma heet **Git**. Linus Torvalds maakte het in $2005$, omdat honderden mensen over de hele wereld tegelijk aan Linux werkten.`,
    },
    {
      kind: 'learn',
      title: 'Een momentopname',
      body: `In Git bewaar je af en toe een **commit**: een momentopname van je hele project. Bij elke commit horen:

- een korte **boodschap**: wat heb je veranderd, en waarom;
- **wie** het deed, en **wanneer**;
- een verwijzing naar de **vorige** commit.

Zo ontstaat een ketting. Je kunt altijd terug naar elk moment. Niets is meer eng om te proberen.`,
    },
    {
      kind: 'choice',
      question: 'Welke boodschap helpt je over een jaar het meest?',
      options: [
        { text: '"Geen verzendkosten bij precies 50 euro: grens stond op >"', correct: true, why: 'Je ziet wat er veranderde en waarom.' },
        { text: '"dingen gefixt"', why: 'Welke dingen? Over een week weet je het zelf al niet meer.' },
        { text: '"vrijdag"', why: 'De datum bewaart Git al.' },
      ],
      explain: 'Kleine commits met een duidelijke boodschap maken ook `git bisect` uit de les over debuggen zo krachtig.',
    },
    {
      kind: 'learn',
      title: 'Een eigen tak',
      body: `Wil je iets uitproberen zonder de werkende versie te storen? Begin een **tak** (*branch*). Jij werkt op je eigen lijn, en \`main\` blijft heel. Is het af, dan **voeg je samen** (*merge*).

Probeer het: begin een tak, verander **regel 2** op je tak en **regel 1** op main. Voeg dan samen.`,
      widget: { type: 'takken', props: {} },
    },
    {
      kind: 'choice',
      question: 'Begin nu opnieuw, en verander op main **en** op je tak dezelfde regel $1$. Voeg samen. Wat gebeurt er?',
      widget: { type: 'takken', props: {} },
      options: [
        { text: 'Een conflict: Git vraagt jou om te kiezen', correct: true, why: 'Er zijn twee nieuwe versies van dezelfde regel. Welke de goede is, kan een computer niet weten.' },
        { text: 'De nieuwste wint', why: 'Dat zou gevaarlijk zijn: iemands werk zou ongemerkt verdwijnen.' },
        { text: 'De regel komt er twee keer in', why: 'Dan zou het bestand bijna nooit meer kloppen.' },
      ],
      explain: 'Een conflict is geen ramp. Het is een eerlijke vraag van een voorzichtig programma.',
    },
    {
      kind: 'learn',
      title: 'Hoe weet Git wie iets veranderde?',
      body: `Git vergelijkt niet twee, maar **drie** versies: main, jouw tak, en het punt waar jullie uit elkaar gingen: de **basis**. Per regel:

| basis | main | tak | uitkomst |
| --- | --- | --- | --- |
| hallo | hallo | **hoi** | hoi |
| hallo | **dag** | hallo | dag |
| hallo | **dag** | **dag** | dag |
| hallo | **dag** | **hoi** | conflict |

Zonder de basis zou je niet weten of "hoi" nieuw is, of juist oud.`,
    },
    {
      kind: 'choice',
      question: 'Basis: `prijs = 5`. Op main staat nog `prijs = 5`. Op jouw tak staat `prijs = 6`. Wat wordt het?',
      options: [
        { text: '`prijs = 6`', correct: true, why: 'Alleen jij hebt deze regel veranderd, dus jouw versie gaat voor.' },
        { text: 'Een conflict', why: 'Alleen als **allebei** iets veranderen, en ook nog iets verschillends.' },
        { text: '`prijs = 5`, want main is de baas', why: 'Main heeft hier niets veranderd. Er is niets om te verdedigen.' },
      ],
      explain: 'Daarom gaat samenvoegen meestal vanzelf goed, ook met tientallen mensen tegelijk.',
    },
    {
      kind: 'code',
      title: 'Bouw je eigen merge',
      body: 'Schrijf `voeg_samen(basis, main, tak)`. Het zijn drie even lange lijsten met regels. Volg de tabel. Zet bij een conflict de tekst `"CONFLICT"` op die plek.',
      lang: 'python',
      starter: `def voeg_samen(basis, main, tak):
    uit = []
    for b, m, t in zip(basis, main, tak):
        uit.append(m)
    return uit

print(voeg_samen(["a", "b"], ["a", "X"], ["Y", "b"]))
`,
      solution: `def voeg_samen(basis, main, tak):
    uit = []
    for b, m, t in zip(basis, main, tak):
        if m == t or t == b:
            uit.append(m)
        elif m == b:
            uit.append(t)
        else:
            uit.append("CONFLICT")
    return uit

print(voeg_samen(["a", "b"], ["a", "X"], ["Y", "b"]))
`,
      tests: [
        { name: 'allebei iets anders', code: 'assert_equal(voeg_samen(["a", "b"], ["a", "X"], ["Y", "b"]), ["Y", "X"])' },
        { name: 'dezelfde verandering', code: 'assert_equal(voeg_samen(["a"], ["Z"], ["Z"]), ["Z"])' },
        { name: 'conflict', code: 'assert_equal(voeg_samen(["a", "b"], ["X", "b"], ["Y", "b"]), ["CONFLICT", "b"])' },
      ],
      hint: 'Is `m == t` of `t == b`, neem dan `m`. Is `m == b`, neem dan `t`. Anders is het een conflict.',
      explain: 'De echte Git kan ook overweg met regels die erbij komen of verdwijnen. Maar het hart is dit.',
    },
    {
      kind: 'learn',
      title: 'Een vingerafdruk per commit',
      body: `Elke commit heeft een naam als \`8bdfa4e\`. Dat is geen volgnummer, maar het begin van een **vingerafdruk** (een *hash*), berekend uit de inhoud, de boodschap **en** de vingerafdruk van de vorige commit.

Verander je stiekem iets in een oude commit, dan krijgt die een andere vingerafdruk. En dus ook de volgende, en die daarna. Knoeien met de geschiedenis valt altijd op.`,
    },
    {
      kind: 'input',
      question: 'Een geschiedenis telt $20$ commits op een rij. Iemand verandert de inhoud van commit nummer $15$. Hoeveel commits krijgen een andere vingerafdruk?',
      mode: 'number',
      answer: 6,
      explain: 'Nummer $15$ zelf en alles wat erna komt: $15$ tot en met $20$. Dat zijn er $6$. (Een hekpaalvraag!)',
    },
    {
      kind: 'code',
      title: 'Een ketting van vingerafdrukken',
      body: 'Schrijf `ketting(berichten)`. Begin met `vorige = ""`. Bereken voor elk bericht `afdruk(vorige + bericht)`, zet die in de lijst, en gebruik hem als `vorige` voor het volgende bericht.',
      lang: 'python',
      starter: `import hashlib

def afdruk(tekst):
    return hashlib.sha1(tekst.encode()).hexdigest()[:7]

def ketting(berichten):
    lijst = []
    for bericht in berichten:
        lijst.append(afdruk(bericht))   # vergeet de vorige niet
    return lijst

print(ketting(["begin", "titel erbij", "tikfout weg"]))
`,
      solution: `import hashlib

def afdruk(tekst):
    return hashlib.sha1(tekst.encode()).hexdigest()[:7]

def ketting(berichten):
    lijst = []
    vorige = ""
    for bericht in berichten:
        vorige = afdruk(vorige + bericht)
        lijst.append(vorige)
    return lijst

print(ketting(["begin", "titel erbij", "tikfout weg"]))
`,
      tests: [
        { name: 'de eerste', code: 'assert_equal(ketting(["begin"]), [afdruk("begin")])' },
        { name: 'geschakeld', code: 'a = ketting(["een", "twee"])\nassert_equal(a[1], afdruk(a[0] + "twee"))' },
        { name: 'knoeien werkt door', code: 'a = ketting(["een", "twee", "drie", "vier"])\nb = ketting(["een", "TWEE", "drie", "vier"])\nassert_equal([x == y for x, y in zip(a, b)], [True, False, False, False])' },
      ],
      hint: '`vorige = afdruk(vorige + bericht)` en zet `vorige` in de lijst.',
      explain: 'Hetzelfde idee zit onder een **blockchain**: elke schakel legt alles ervoor vast.',
    },
    {
      kind: 'order',
      question: 'Zo werkt een team meestal. Zet het op volgorde.',
      items: [
        'Begin een eigen tak voor je klus.',
        'Maak kleine commits met duidelijke boodschappen.',
        'Zet je tak online en vraag om hem samen te voegen (een pull request).',
        'De tests draaien automatisch, en een collega leest mee.',
        'Is alles groen en akkoord, dan gaat je tak in main.',
      ],
      explain: 'Alles uit deze cursus komt hier samen: tests, leesbare code, kleine stappen. Ook deze app groeit zo: elke nieuwe cursus begon als een eigen tak, en ging pas in main toen alle tests groen waren.',
    },
    {
      kind: 'choice',
      question: 'Wat zet je **nooit** in Git?',
      options: [
        { text: 'Wachtwoorden en geheime sleutels', correct: true, why: 'De geschiedenis bewaart alles. Ook als je het morgen weghaalt, staat het in de oude commits. Een gelekt wachtwoord moet je dus veranderen.' },
        { text: 'Tests', why: 'Juist wel. Die horen bij de code.' },
        { text: 'Half af werk', why: 'Op je eigen tak is dat prima. Daar is hij voor.' },
      ],
      explain: 'Er zijn robots die openbare projecten dag en nacht afzoeken op vergeten sleutels.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **commit** is een momentopname met een boodschap.
- Een **tak** laat je vrij proberen, zonder main te storen.
- Samenvoegen kijkt naar **drie** versies. Alleen als twee mensen dezelfde regel anders veranderen, moet jij kiezen.
- Vingerafdrukken maken de geschiedenis onvervalsbaar.

Je kon al programmeren. Nu kun je code schrijven die blijft werken, ook als hij groeit, en ook als je niet meer weet hoe het zat.`,
    },
  ],
};

export const software: Course = {
  id: 'software',
  track: 'code',
  title: 'Goed programmeren: testen en debuggen',
  tagline: 'Code die werkt is stap één. Code die blijft werken is het echte vak.',
  description: 'Programmeren is voor een groot deel fouten vinden en voorkomen. Je leert tests schrijven vóór de code, systematisch zoeken naar een fout in plaats van gokken, code leesbaar maken voor je toekomstige zelf en veilig veranderen met versiebeheer. Zo bouw je programma\'s die kunnen groeien zonder in te storten.',
  level: 'midden',
  art: 'tests',
  prereq: ['python'],
  lessons: [testen, randgevallen, debuggen, leesbaar, refactoren, versies],
};
