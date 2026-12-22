import type { Course, Lesson } from '../../types';

// Hoe het internet werkt: pakketjes, adressen, routering, TCP, DNS, HTTP, TLS.

const pakketjes: Lesson = {
  id: 'nw-pakketjes',
  title: 'Pakketjes',
  summary: 'Waarom berichten in stukjes reizen, elk stukje langs zijn eigen weg.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Een draad voor jou alleen',
      body: `Stel, je belt vroeger met de telefoon. Dan werd er een draad **voor jou gereserveerd**, van jouw huis tot aan de ander. Ook als je allebei even stil was, kon niemand anders die draad gebruiken.

Voor computers is dat zonde. Die sturen even heel veel, en dan een hele tijd niets. Kan dat niet slimmer?`,
    },
    {
      kind: 'learn',
      title: 'Knip het in stukjes',
      body: `Het internet doet het zo: knip elk bericht in kleine **pakketjes**. Stuur ze los van elkaar op pad. Iedereen gebruikt dezelfde draden, om en om.

Druk op "Verstuur". Het bericht is in zes stukjes geknipt. Kijk goed in welke volgorde ze aankomen.`,
      widget: { type: 'pakketten', props: {} },
    },
    {
      kind: 'choice',
      question: 'Waarom komen de pakketjes soms in de verkeerde volgorde aan?',
      options: [
        { text: 'Elk pakketje kan een andere weg nemen, en de ene weg is sneller dan de andere', correct: true, why: 'Net als met zes koeriers die elk hun eigen route kiezen.' },
        { text: 'De computer verstuurt ze in een willekeurige volgorde', why: 'Ze vertrekken netjes op volgorde: $1, 2, 3, \\ldots$' },
        { text: 'De ontvanger husselt ze door elkaar', why: 'De ontvanger zet ze juist weer goed.' },
      ],
      explain: 'Daarom krijgt elk pakketje een **nummer**. Met die nummers legt de ontvanger alles weer op volgorde.',
    },
    {
      kind: 'learn',
      title: 'Wat staat erop?',
      body: `Een pakketje is net een envelop. Voorop staat de **kop**, met gegevens voor onderweg. Daarachter zit een stukje van jouw bericht.

| in de kop | waarvoor |
| --- | --- |
| adres van de ontvanger | waar moet het heen? |
| adres van de zender | wie moet antwoord krijgen? |
| nummer | welk stukje is dit? |
| controlegetal | is er iets beschadigd? |`,
    },
    {
      kind: 'input',
      question: 'Een foto is $3\\,000\\,000$ byte groot. In één pakketje past ongeveer $1500$ byte. Hoeveel pakketjes zijn dat ongeveer?',
      mode: 'number',
      answer: 2000,
      explain: '$3\\,000\\,000 : 1500 = 2000$. Eén foto is dus tweeduizend losse envelopjes.',
    },
    {
      kind: 'input',
      question: 'Van die $1500$ byte is meestal $40$ byte kop. Er blijft dus $1460$ over voor je bericht. Hoeveel pakketjes heb je nodig voor $14\\,600$ byte?',
      mode: 'number',
      answer: 10,
      explain: '$14\\,600 : 1460 = 10$. De kop kost je een paar procent extra. Dat is de prijs voor al die vrijheid.',
    },
    {
      kind: 'input',
      question: 'Tik in de figuur op verbindingen om ze door te knippen. Hoeveel moet je er **minstens** doorknippen voordat er geen enkele weg meer is van jou naar je vriend?',
      widget: { type: 'pakketten', props: {} },
      mode: 'number',
      answer: 2,
      explain: 'Twee: de twee verbindingen bij jou, of de twee bij je vriend. Eén draad kapot is nooit erg. De pakketjes gaan gewoon om.',
    },
    {
      kind: 'learn',
      title: 'Een net zonder midden',
      body: `Begin jaren zestig bedacht Paul Baran in Amerika een netwerk dat zou blijven werken, ook als er stukken uitvielen. Geen middelpunt dus, want dat is precies wat kapot kan. In Engeland kwam Donald Davies los daarvan op hetzelfde idee. Van Davies is het woord **packet**.

Op 29 oktober 1969 ging het eerste bericht van Los Angeles naar een computer bij Stanford. Het moest LOGIN worden. Na de L en de O liep het systeem vast. Het eerste bericht ooit was dus: **LO**.`,
    },
    {
      kind: 'choice',
      question: 'Tien mensen delen één verbinding. Ieder gebruikt hem maar $5\\%$ van de tijd. Waarom is delen met pakketjes hier slim?',
      options: [
        { text: 'Bijna altijd is er iemand stil, en dan kunnen de anderen de ruimte gebruiken', correct: true, why: 'Samen gebruiken ze gemiddeld maar de helft: $10 \\cdot 5\\% = 50\\%$.' },
        { text: 'Pakketjes gaan sneller door een draad dan losse berichten', why: 'De bits gaan even snel. Het verschil zit in het delen.' },
        { text: 'Dan hoeft niemand ooit te wachten', why: 'Soms willen er veel tegelijk, en dan ontstaat er wel een rij.' },
      ],
      explain: 'Met gereserveerde lijnen had je tien lijnen nodig, die elk $95\\%$ van de tijd leeg zijn.',
    },
    {
      kind: 'code',
      title: 'Knippen en plakken',
      body: 'Schrijf `knip(bericht, maat)`. Die geeft een lijst van paren `(nummer, stukje)`, en het eerste nummer is $0$. Schrijf ook `plak(pakketjes)`, die het bericht teruggeeft, in welke volgorde de pakketjes ook aankomen.',
      lang: 'python',
      starter: `def knip(bericht, maat):
    return [(0, bericht)]

def plak(pakketjes):
    return "".join(stuk for nummer, stuk in pakketjes)

p = knip("WELTERUSTEN!", 5)
print(p)
print(plak(p[::-1]))
`,
      solution: `def knip(bericht, maat):
    return [(i // maat, bericht[i:i + maat]) for i in range(0, len(bericht), maat)]

def plak(pakketjes):
    return "".join(stuk for nummer, stuk in sorted(pakketjes))

p = knip("WELTERUSTEN!", 5)
print(p)
print(plak(p[::-1]))
`,
      tests: [
        { name: 'knippen', code: 'assert_equal(knip("WELTERUSTEN!", 5), [(0, "WELTE"), (1, "RUSTE"), (2, "N!")])' },
        { name: 'plakken op volgorde', code: 'assert_equal(plak([(0, "HAL"), (1, "LO")]), "HALLO")' },
        { name: 'plakken door elkaar', code: 'assert_equal(plak([(2, "C"), (0, "A"), (1, "B")]), "ABC")' },
        { name: 'heen en terug, elke maat', code: 'for m in range(1, 15):\n    assert_equal(plak(knip("pakketjes door elkaar", m)[::-1]), "pakketjes door elkaar")' },
      ],
      hint: '`range(0, len(bericht), maat)` geeft de beginplekken. Voor `plak` is `sorted(pakketjes)` genoeg: die sorteert op het nummer.',
      explain: 'Dit doet elke computer op het internet, miljoenen keren per dag.',
    },
    {
      kind: 'learn',
      title: 'Envelop in een envelop',
      body: `Het werk is verdeeld in **lagen**. Elke laag doet één ding, en stopt het geheel in zijn eigen envelop:

1. je **programma** maakt een bericht: "geef mij deze pagina";
2. **TCP** zorgt dat alles aankomt en op volgorde ligt;
3. **IP** zorgt dat het bij het goede adres komt;
4. **wifi of kabel** brengt het naar het volgende apparaat.

Een laag hoeft niets te weten van wat er in de envelop zit. Daarom werkt dezelfde website via wifi, via glasvezel en via een satelliet.`,
    },
    {
      kind: 'order',
      question: 'Je verstuurt iets. In welke volgorde gaan de enveloppen eromheen, van **binnen** naar **buiten**?',
      items: ['het bericht van je programma', 'de kop van TCP', 'de kop van IP', 'de verpakking voor wifi of kabel'],
      explain: 'Bij de ontvanger gaan ze er in omgekeerde volgorde weer af. Onderweg kijkt een router alleen naar de buitenste twee.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Berichten worden in **pakketjes** geknipt, zodat iedereen dezelfde draden kan delen.
- Elk pakketje heeft een **kop** met adressen en een nummer.
- Pakketjes kunnen verschillende wegen nemen, en door elkaar aankomen.
- Er is **geen middelpunt**. Valt er iets uit, dan gaan ze om.
- Het werk zit in **lagen**, als enveloppen in elkaar.`,
    },
  ],
};

const adressen: Lesson = {
  id: 'nw-adressen',
  title: 'Adressen',
  summary: 'IP-adressen, poorten en waarom IPv6 nodig werd.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Vier getallen met punten',
      body: `Een brief zonder adres komt nergens aan. Op het internet heeft elk aangesloten apparaat daarom een **IP-adres**. Dat ziet er zo uit:

\`192.168.1.20\`

Vier getallen, elk van $0$ tot en met $255$. Je hebt dat getal $255$ vaker gezien. Het is het grootste getal dat in **acht bits** past.`,
    },
    {
      kind: 'choice',
      question: 'Welk van deze kan **geen** IP-adres zijn?',
      options: [
        { text: '`10.0.300.4`', correct: true, why: '$300$ past niet in acht bits. Het hoogste is $255$.' },
        { text: '`0.0.0.0`', why: 'Mag wel. Het heeft zelfs een speciale betekenis: "maakt niet uit welk adres".' },
        { text: '`8.8.8.8`', why: 'Dit bestaat echt. Het is een bekende opzoekdienst van Google.' },
      ],
      explain: 'Vier getallen van acht bits.',
    },
    {
      kind: 'learn',
      title: 'Eigenlijk zijn het 32 bits',
      body: `Voor de computer is het adres één rij van $4 \\cdot 8 = 32$ nullen en enen. De punten zijn er alleen voor ons.

Tik op een paar bits, en kijk hoe het adres verandert.`,
      widget: { type: 'ipbits', props: {} },
    },
    {
      kind: 'input',
      question: 'Met $32$ bits kun je $2^{32}$ adressen maken. Hoeveel **miljard** is dat, op één cijfer achter de komma?',
      mode: 'number',
      answer: 4.3,
      tolerance: 0.01,
      unit: 'miljard',
      explain: '$2^{32} = 4\\,294\\,967\\,296$, dus ongeveer $4{,}3$ miljard. In de jaren tachtig leek dat eindeloos. Onthoud dit getal, het komt terug.',
    },
    {
      kind: 'learn',
      title: 'Straat en huisnummer',
      body: `Een postbode kijkt eerst naar de stad en de straat, en dan pas naar het huisnummer. Een IP-adres werkt ook zo. Het **begin** zegt in welk netwerk je zit, het **eind** welk apparaat het is.

Waar de knip zit, schrijf je met een streepje. \`/24\` betekent: de eerste $24$ bits zijn het netwerk. De laatste $8$ zijn dan voor het apparaat.

Met de schuif in de figuur verplaats je de knip.`,
      widget: { type: 'ipbits', props: {} },
    },
    {
      kind: 'input',
      question: 'Bij `/26` zijn $26$ bits voor het netwerk. Hoeveel adressen zijn er dan **binnen** dat netwerk?',
      mode: 'number',
      answer: 64,
      hint: 'Er blijven $32 - 26 = 6$ bits over.',
      explain: '$2^6 = 64$. (In de praktijk zijn er twee gereserveerd, dus je hebt er $62$ om uit te delen.)',
    },
    {
      kind: 'choice',
      question: 'Jouw computer is `192.168.1.20`, in een `/24`-netwerk. Welk apparaat zit in **hetzelfde** netwerk?',
      options: [
        { text: '`192.168.1.201`', correct: true, why: 'De eerste drie getallen zijn gelijk, en dat zijn precies de eerste $24$ bits.' },
        { text: '`192.168.2.20`', why: 'Het derde getal is anders. Dat is een andere straat.' },
        { text: '`20.1.168.192`', why: 'Het begin is totaal anders.' },
      ],
      explain: 'Zit het in hetzelfde netwerk, dan kan je computer het pakketje rechtstreeks afgeven. Anders gaat het naar de **router**: de deur naar buiten.',
    },
    {
      kind: 'code',
      title: 'Zelfde straat?',
      body: 'Schrijf `getal(adres)`, die van `"0.0.1.2"` het getal $1 \\cdot 256 + 2 = 258$ maakt. Schrijf daarna `zelfde_netwerk(a, b, n)`: zijn de eerste `n` bits gelijk? De laatste $32 - n$ bits raak je kwijt door te delen door $2^{32 - n}$, en de rest weg te gooien.',
      lang: 'python',
      starter: `def getal(adres):
    return 0

def zelfde_netwerk(a, b, n):
    return a == b

print(getal("192.168.1.20"))
print(zelfde_netwerk("192.168.1.20", "192.168.1.201", 24))
`,
      solution: `def getal(adres):
    totaal = 0
    for deel in adres.split("."):
        totaal = totaal * 256 + int(deel)
    return totaal

def zelfde_netwerk(a, b, n):
    stap = 2 ** (32 - n)
    return getal(a) // stap == getal(b) // stap

print(getal("192.168.1.20"))
print(zelfde_netwerk("192.168.1.20", "192.168.1.201", 24))
`,
      tests: [
        { name: 'getal', code: 'assert_equal(getal("0.0.1.2"), 258)\nassert_equal(getal("192.168.1.20"), 3232235796)\nassert_equal(getal("255.255.255.255"), 2**32 - 1)' },
        { name: '/24', code: 'assert_equal(zelfde_netwerk("192.168.1.20", "192.168.1.201", 24), True)\nassert_equal(zelfde_netwerk("192.168.1.20", "192.168.2.20", 24), False)' },
        { name: 'knip midden in een getal', code: 'assert_equal(zelfde_netwerk("10.0.0.65", "10.0.0.126", 26), True)\nassert_equal(zelfde_netwerk("10.0.0.65", "10.0.0.63", 26), False)' },
        { name: 'uitersten', code: 'assert_equal(zelfde_netwerk("1.2.3.4", "200.2.3.4", 0), True)\nassert_equal(zelfde_netwerk("1.2.3.4", "1.2.3.5", 32), False)' },
      ],
      hint: 'Begin met `totaal = 0`. Bij elk deel: `totaal = totaal * 256 + int(deel)`.',
      explain: 'Een router doet dit voor elk pakketje, met een speciale chip, vaak miljarden keren per seconde.',
    },
    {
      kind: 'learn',
      title: 'Poorten: welke bel?',
      body: `Het adres brengt je bij de goede **computer**. Maar daar draaien veel programma's tegelijk: een browser, muziek, een spel. Voor wie is dit pakketje?

Daarvoor is de **poort**: een nummer erbij, net als een bel in een flat. Sommige nummers zijn afgesproken:

| poort | waarvoor |
| --- | --- |
| $80$ | websites, onbeveiligd |
| $443$ | websites, beveiligd |
| $25$ | mail tussen mailservers |`,
    },
    {
      kind: 'input',
      question: 'Een poortnummer is $16$ bits groot. Hoeveel verschillende poorten zijn er?',
      mode: 'number',
      answer: 65536,
      explain: '$2^{16} = 65\\,536$, genummerd van $0$ tot en met $65\\,535$. De bekende diensten zitten vooraan. Je browser pakt voor zichzelf een willekeurig hoog nummer.',
    },
    {
      kind: 'learn',
      title: 'Op is op',
      body: `Er zijn $4{,}3$ miljard adressen, en er leven ruim acht miljard mensen. Velen hebben meer dan één apparaat. In februari $2011$ werden de laatste grote blokken uitgedeeld.

De noodoplossing zit bij jou in huis. Je hele huis krijgt **één** adres. Binnen gebruikt iedereen een privé-adres, zoals \`192.168.1.20\`. Die mogen in elk huis opnieuw gebruikt worden, want ze gaan nooit de straat op.

De router wisselt de adressen om bij de voordeur. Dat heet **NAT**.`,
    },
    {
      kind: 'choice',
      question: 'Twee telefoons in huis openen tegelijk dezelfde website. Voor de website komt alles van één adres. Hoe weet jouw router welk antwoord voor welke telefoon is?',
      options: [
        { text: 'Hij geeft elke verbinding een eigen poortnummer, en onthoudt van wie die was', correct: true, why: 'Komt er antwoord op poort $50\\,001$? Even in het lijstje kijken: dat was de telefoon in de keuken.' },
        { text: 'Hij stuurt het antwoord naar allebei', why: 'Dan zouden ze elkaars pagina krijgen.' },
        { text: 'De website zet de naam van de telefoon erop', why: 'De website weet niet eens dat er twee telefoons zijn.' },
      ],
      explain: 'Het is een receptie: van buiten bel je één nummer, en binnen wordt er doorverbonden.',
    },
    {
      kind: 'learn',
      title: 'Een nieuw soort adres',
      body: `De echte oplossing heet **IPv6**. Zo'n adres heeft geen $32$ maar $128$ bits:

$$2^{128} \\approx 3{,}4 \\cdot 10^{38}$$

Dat is een $3$ met $38$ cijfers erachter. Omdat het zo lang is, schrijf je het zestientallig: \`2001:db8::7\`. De dubbele dubbelepunt betekent: hier staan alleen nullen.

IPv6 is al in de jaren negentig bedacht. De overstap duurt nog steeds, want oud en nieuw kunnen niet rechtstreeks met elkaar praten.`,
    },
    {
      kind: 'input',
      question: 'Elke extra bit **verdubbelt** het aantal adressen. Hoeveel keer zoveel adressen krijg je er met $10$ extra bits?',
      mode: 'number',
      answer: 1024,
      explain: '$2^{10} = 1024$. En IPv6 heeft er $96$ extra. Dat is dus niet vier keer zoveel adressen, maar bijna tachtig **duizend biljoen biljoen** keer zoveel.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **IP-adres** is $32$ bits, geschreven als vier getallen van $0$ tot en met $255$.
- Het begin is het **netwerk**, het eind is het **apparaat**. \`/24\` zegt waar de knip zit.
- Een **poort** wijst het programma aan op die computer.
- De adressen raakten op. **NAT** laat een heel huis één adres delen.
- **IPv6** heeft $128$ bits, en dus meer dan genoeg.`,
    },
  ],
};

const routering: Lesson = {
  id: 'nw-routering',
  title: 'De weg vinden',
  summary: 'Hoe routers zonder overzicht toch een korte route vinden.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Elke kruising een wegwijzer',
      body: `Je pakketje moet naar de andere kant van de wereld. Wie bepaalt de route? **Niemand.** Er is geen centrale computer met een kaart van het hele internet.

Onderweg staan **routers**. Zo'n router is een kruispunt met een wegwijzer. Hij kijkt naar het adres, kiest de volgende afslag, en vergeet het pakketje weer. De volgende router doet hetzelfde.`,
    },
    {
      kind: 'learn',
      title: 'De wegwijzer',
      body: `Een router heeft een **routetabel**. Daarin staan geen losse adressen, want dat zouden er miljarden zijn. Er staan **beginstukken** in:

| adres begint met | stuur naar |
| --- | --- |
| \`10.1.\` | links |
| \`10.1.7.\` | rechts |
| al het andere | omhoog |

Net als bij de post: voor een brief naar Japan hoef je hier de straat niet te kennen. "Japan" is genoeg.`,
    },
    {
      kind: 'choice',
      question: 'Er komt een pakketje binnen voor `10.1.7.9`. Dat past bij twee regels: `10.1.` (links) en `10.1.7.` (rechts). Waar moet het heen?',
      options: [
        { text: 'Rechts', correct: true, why: 'Die regel is preciezer. Het langste passende beginstuk wint.' },
        { text: 'Links', why: 'Die regel past wel, maar er is er een die preciezer is.' },
        { text: 'Allebei de kanten op', why: 'Een pakketje gaat één kant op.' },
      ],
      explain: 'Zoals een bord "Alle richtingen" en een bord "Ziekenhuis". Moet je naar het ziekenhuis, dan volg je het precieze bord.',
    },
    {
      kind: 'code',
      title: 'De beste regel',
      body: 'Schrijf `kies(tabel, adres)`. De tabel is een dictionary van beginstuk naar richting. Geef de richting bij het **langste** beginstuk dat past. Het lege beginstuk `""` past altijd.',
      lang: 'python',
      starter: `def kies(tabel, adres):
    return tabel[""]

tabel = {"": "omhoog", "10.1.": "links", "10.1.7.": "rechts"}
for a in ["10.1.7.9", "10.1.8.9", "8.8.8.8"]:
    print(a, kies(tabel, a))
`,
      solution: `def kies(tabel, adres):
    passend = [begin for begin in tabel if adres.startswith(begin)]
    return tabel[max(passend, key=len)]

tabel = {"": "omhoog", "10.1.": "links", "10.1.7.": "rechts"}
for a in ["10.1.7.9", "10.1.8.9", "8.8.8.8"]:
    print(a, kies(tabel, a))
`,
      tests: [
        { name: 'precies wint', code: 't = {"": "omhoog", "10.1.": "links", "10.1.7.": "rechts"}\nassert_equal(kies(t, "10.1.7.9"), "rechts")' },
        { name: 'minder precies', code: 't = {"": "omhoog", "10.1.": "links", "10.1.7.": "rechts"}\nassert_equal(kies(t, "10.1.70.9"), "links")' },
        { name: 'al het andere', code: 't = {"": "omhoog", "10.1.": "links"}\nassert_equal(kies(t, "8.8.8.8"), "omhoog")' },
        { name: 'volgorde maakt niet uit', code: 't = {"4.5.6.": "c", "4.": "a", "": "z", "4.5.": "b"}\nassert_equal([kies(t, x) for x in ("4.5.6.7", "4.5.9.9", "4.9.9.9", "9.9.9.9")], ["c", "b", "a", "z"])' },
      ],
      hint: 'Verzamel eerst alle beginstukken waarvoor `adres.startswith(begin)` klopt. Pak daarvan de langste met `max(..., key=len)`.',
      explain: 'Echte routers knippen niet bij de punten, maar bij een willekeurige bit. Verder is het precies dit.',
    },
    {
      kind: 'learn',
      title: 'Roddelen',
      body: `Maar hoe komt die tabel daar? Een mooie manier: laat routers met hun **buren** praten.

In de figuur weet eerst alleen je vriend iets: "naar mij toe is het $0$". Elke ronde vraagt iedere router aan zijn buren hoe ver zij zitten, en telt de weg naar die buur erbij. De **kleinste** uitkomst onthoudt hij.

Druk een paar keer op "Volgende ronde". De pijl is de afslag die een router zou kiezen.`,
      widget: { type: 'gerucht', props: {} },
    },
    {
      kind: 'input',
      question: 'Jouw buren zeggen: "ik zit op $4$" en "ik zit op $2$". De weg naar de eerste buur kost $3$, naar de tweede $6$. Wat schrijf jij op?',
      mode: 'number',
      answer: 7,
      explain: 'Via de eerste is het $3 + 4 = 7$, via de tweede $6 + 2 = 8$. De kleinste is $7$. De buur die zelf het dichtst bij is, is dus niet altijd de beste keus.',
    },
    {
      kind: 'input',
      question: 'Begin opnieuw en tel. Na hoeveel rondes verandert er **niets meer**?',
      widget: { type: 'gerucht', props: {} },
      mode: 'number',
      answer: 4,
      explain: 'Na vier rondes staat overal de kortste afstand. Bij jou staat dan $8$. Niemand heeft de hele kaart gezien, en toch klopt alles.',
    },
    {
      kind: 'learn',
      title: 'Een draad kapot',
      body: `Laat de getallen eerst tot rust komen. Knip dan de verbinding door waarlangs jouw pijlen lopen, en ga verder met rondes.

De getallen passen zich aan, en de pijlen wijzen een andere kant op. Er is geen monteur en geen baas aan te pas gekomen. Dit is waarom het internet zo taai is.`,
      widget: { type: 'gerucht', props: {} },
    },
    {
      kind: 'learn',
      title: 'Slecht nieuws reist langzaam',
      body: `Knip nu, als alles in rust is, **beide** verbindingen bij je vriend door. Je vriend is onbereikbaar. Wat verwacht je?

De getallen springen niet naar "?". Ze **kruipen** omhoog, ronde na ronde. Pas bij $16$ geeft een router het op.

Dit probleem heet **tellen tot oneindig**. Het eerste internet had er echt last van.`,
      widget: { type: 'gerucht', props: {} },
    },
    {
      kind: 'choice',
      question: 'Waarom kruipen de getallen omhoog, in plaats van meteen "onbereikbaar" te worden?',
      options: [
        { text: 'Routers geloven een buur die zijn kennis eigenlijk van henzelf heeft', correct: true, why: '"Jij kent nog een weg? Dan ga ik via jou." Maar die weg liep via mij! Zo praten ze elkaar na.' },
        { text: 'Er zijn nog andere wegen, die alleen langer zijn', why: 'Beide verbindingen zijn weg. Er is geen enkele weg meer.' },
        { text: 'De routers rekenen verkeerd', why: 'Elke som klopt. Het gerucht waarmee ze rekenen is oud.' },
      ],
      explain: 'De oplossing: vertel ook **langs welke weg**. Staat jouw eigen naam in de route van je buur, dan heb je er niets aan.',
    },
    {
      kind: 'code',
      title: 'Eén ronde roddelen',
      body: 'Schrijf `ronde(d, buren)`. De dictionary `d` geeft van elke router de afstand tot `"doel"`. `buren[r]` is een lijst van paren `(buur, kosten)`. Geef een **nieuwe** dictionary. Het doel zelf blijft $0$. De anderen nemen de kleinste som van kosten en de **oude** afstand van de buur.',
      lang: 'python',
      starter: `INF = float("inf")

def ronde(d, buren):
    return dict(d)

buren = {"jij": [("A", 1), ("B", 5)],
         "A": [("jij", 1), ("B", 2)],
         "B": [("jij", 5), ("A", 2), ("doel", 1)],
         "doel": [("B", 1)]}
d = {"jij": INF, "A": INF, "B": INF, "doel": 0}
for i in range(4):
    print(i, d)
    d = ronde(d, buren)
`,
      solution: `INF = float("inf")

def ronde(d, buren):
    nieuw = {}
    for r in d:
        if r == "doel":
            nieuw[r] = 0
        else:
            nieuw[r] = min(kosten + d[buur] for buur, kosten in buren[r])
    return nieuw

buren = {"jij": [("A", 1), ("B", 5)],
         "A": [("jij", 1), ("B", 2)],
         "B": [("jij", 5), ("A", 2), ("doel", 1)],
         "doel": [("B", 1)]}
d = {"jij": INF, "A": INF, "B": INF, "doel": 0}
for i in range(4):
    print(i, d)
    d = ronde(d, buren)
`,
      tests: [
        { name: 'eerste ronde', code: 'b = {"jij": [("A", 1), ("B", 5)], "A": [("jij", 1), ("B", 2)], "B": [("jij", 5), ("A", 2), ("doel", 1)], "doel": [("B", 1)]}\nI = float("inf")\nassert_equal(ronde({"jij": I, "A": I, "B": I, "doel": 0}, b), {"jij": I, "A": I, "B": 1, "doel": 0})' },
        { name: 'na drie rondes in rust', code: 'b = {"jij": [("A", 1), ("B", 5)], "A": [("jij", 1), ("B", 2)], "B": [("jij", 5), ("A", 2), ("doel", 1)], "doel": [("B", 1)]}\nI = float("inf")\nd = {"jij": I, "A": I, "B": I, "doel": 0}\nfor _ in range(3):\n    d = ronde(d, b)\nassert_equal(d, {"jij": 4, "A": 3, "B": 1, "doel": 0})\nassert_equal(ronde(d, b), d)' },
        { name: 'de oude blijft heel', code: 'd = {"X": float("inf"), "doel": 0}\nronde(d, {"X": [("doel", 3)], "doel": [("X", 3)]})\nassert_equal(d, {"X": float("inf"), "doel": 0})' },
      ],
      hint: '`min(kosten + d[buur] for buur, kosten in buren[r])`. Gebruik overal de oude `d`, en vul een nieuwe dictionary.',
      explain: 'Dit is het algoritme van Bellman en Ford, uit de jaren vijftig. Het is ouder dan het internet zelf.',
    },
    {
      kind: 'learn',
      title: 'Een netwerk van netwerken',
      body: `In het echt gebeurt het op twee niveaus.

**Binnen** één netwerk, bijvoorbeeld van je provider, delen routers vaak wel een complete kaart. Elke router rekent daarop zelf de kortste weg uit, met het algoritme van Dijkstra.

**Tussen** netwerken, en dat zijn er tienduizenden, geven ze hele **routes** aan elkaar door: "ik kan bij deze adressen komen, via dit rijtje netwerken". Hier telt niet alleen afstand. Er zijn ook contracten: wie betaalt wie?`,
    },
    {
      kind: 'learn',
      title: 'Rondjes voorkomen',
      body: `Soms wijzen twee routers door een foutje naar **elkaar**. Dan zou een pakketje eeuwig heen en weer gaan.

Daarom staat er een **teller** in de kop. Elke router trekt er één af. Staat hij op nul, dan wordt het pakketje weggegooid, en krijgt de zender bericht.

Daar zit een slimme truc in. Stuur expres pakketjes met teller $1$, dan $2$, dan $3$. Elke keer meldt een router verderop zich. Zo zie je de hele route. Het programma dat dit doet heet \`tracert\` of \`traceroute\`.`,
    },
    {
      kind: 'input',
      question: 'Een pakketje vertrekt met teller $64$, en komt aan met teller $51$. Langs hoeveel routers is het gegaan?',
      mode: 'number',
      answer: 13,
      explain: '$64 - 51 = 13$. Een reis van tien tot twintig routers is heel gewoon, ook naar de andere kant van de wereld.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Niemand kent de hele kaart. Elke **router** kiest alleen de volgende afslag.
- In de **routetabel** wint het langste passende beginstuk.
- Door met buren te praten vinden routers samen de kortste weg.
- Goed nieuws reist snel, **slecht nieuws** langzaam.
- Een **teller** zorgt dat pakketjes niet eeuwig rondjes draaien.`,
    },
  ],
};

const betrouwbaar: Lesson = {
  id: 'nw-betrouwbaar',
  title: 'Betrouwbaar versturen',
  summary: 'TCP: nummeren, bevestigen en opnieuw sturen.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Het internet belooft niets',
      body: `Een router die het te druk heeft, **gooit pakketjes weg**. Zomaar, zonder iets te zeggen. Pakketjes kunnen ook dubbel aankomen, of door elkaar.

Toch is een bestand dat je downloadt altijd precies goed. Tot op de laatste letter. Hoe maak je iets betrouwbaars van iets dat zo slordig is?`,
    },
    {
      kind: 'learn',
      title: 'Zeg even dat je het hebt',
      body: `Het antwoord is een afspraak die **TCP** heet. Vint Cerf en Bob Kahn beschreven hem in $1974$.

De kern: de ontvanger stuurt voor elk pakketje een **bevestiging** terug. Hoort de zender te lang niets, dan stuurt hij het pakketje **opnieuw**.

Druk op "raak 2 kwijt" en volg de tijd naar beneden. De streepjeslijn is de tweede poging.`,
      widget: { type: 'tcplijn', props: { w0: 1 } },
    },
    {
      kind: 'choice',
      question: 'De zender heeft pakketje $3$ gestuurd, en hoort niets. Wat is er gebeurd?',
      options: [
        { text: 'Dat kan de zender niet weten: het pakketje **of** de bevestiging kan kwijt zijn', correct: true, why: 'In beide gevallen blijft het stil. Opnieuw sturen is altijd veilig.' },
        { text: 'Pakketje $3$ is zeker kwijt', why: 'Misschien kwam het gewoon aan, en raakte juist de bevestiging weg.' },
        { text: 'De ontvanger staat uit', why: 'Kan, maar zeker weet je het niet.' },
      ],
      explain: 'Als het de bevestiging was, krijgt de ontvanger pakketje $3$ nu dubbel. Geen probleem: aan het **nummer** ziet hij dat hij het al heeft.',
    },
    {
      kind: 'learn',
      title: 'Alles tot en met',
      body: `De bevestiging zegt niet "ik heb nummer $4$". Hij zegt: "**alles tot en met** nummer $4$ heb ik".

Dat is slimmer. Raakt er een bevestiging kwijt, dan maakt de volgende het vanzelf goed. En zit er een gat, dan blijft het getal hangen. Zo hoort de zender waar het misging.

(Echte TCP telt bytes in plaats van pakketjes, en noemt het nummer dat hij als volgende verwacht. Het idee is hetzelfde.)`,
    },
    {
      kind: 'input',
      question: 'De ontvanger heeft pakketjes $1$, $2$, $4$ en $5$ binnen. Welk getal staat er in de bevestiging?',
      mode: 'number',
      answer: 2,
      explain: 'Alles tot en met $2$. De pakketjes $4$ en $5$ bewaart hij vast, maar hij mag ze niet melden zolang $3$ ontbreekt. Komt $3$ alsnog, dan springt het getal in één keer naar $5$.',
    },
    {
      kind: 'code',
      title: 'De ontvanger',
      body: 'Schrijf `bevestigingen(aankomst)`. Je krijgt de nummers in de volgorde waarin ze binnenkomen. Geef na **elk** pakketje het getal terug tot en met waar alles compleet is. Er wordt geteld vanaf $1$.',
      lang: 'python',
      starter: `def bevestigingen(aankomst):
    return aankomst

print(bevestigingen([1, 2, 4, 5, 3]))
`,
      solution: `def bevestigingen(aankomst):
    binnen = set()
    compleet = 0
    antwoord = []
    for nummer in aankomst:
        binnen.add(nummer)
        while compleet + 1 in binnen:
            compleet += 1
        antwoord.append(compleet)
    return antwoord

print(bevestigingen([1, 2, 4, 5, 3]))
`,
      tests: [
        { name: 'netjes op volgorde', code: 'assert_equal(bevestigingen([1, 2, 3]), [1, 2, 3])' },
        { name: 'met een gat', code: 'assert_equal(bevestigingen([1, 2, 4, 5, 3]), [1, 2, 2, 2, 5])' },
        { name: 'dubbel', code: 'assert_equal(bevestigingen([1, 1, 2, 1]), [1, 1, 2, 2])' },
        { name: 'achterstevoren', code: 'assert_equal(bevestigingen([4, 3, 2, 1]), [0, 0, 0, 4])' },
      ],
      hint: 'Houd een `set` bij van wat binnen is, en een teller `compleet`. Zolang `compleet + 1` binnen is, mag de teller omhoog.',
      explain: 'Drie keer hetzelfde getal achter elkaar is voor de zender een teken: er is iets kwijt. Hij hoeft dan niet eens op de klok te wachten.',
    },
    {
      kind: 'learn',
      title: 'Niet zitten wachten',
      body: `Eén pakketje sturen, wachten, het volgende sturen: dat is veilig, maar vreselijk traag. De lijn is bijna altijd leeg.

Daarom mogen er meer tegelijk onderweg zijn. Dat aantal heet het **venster**. Schuif het venster groter, en zie hoe de pakketjes achter elkaar aan gaan.`,
      widget: { type: 'tcplijn', props: { w0: 5 } },
    },
    {
      kind: 'input',
      question: 'Met venster $1$ duurt het $30$ tellen. Hoeveel tellen duurt het met venster $5$, als er niets kwijtraakt?',
      widget: { type: 'tcplijn', props: { w0: 1 } },
      mode: 'number',
      answer: 10,
      explain: 'Nog maar $10$: drie keer zo snel, over precies dezelfde lijn. Bij een langere afstand is de winst nog veel groter.',
    },
    {
      kind: 'learn',
      title: 'Hoe snel kan het?',
      body: `Per keer heen en weer kun je één venster vol versturen. Dus:

$$\\text{snelheid} = \\frac{\\text{venster}}{\\text{tijd heen en weer}}$$

De afstand telt dus mee! Een download van ver weg kan traag zijn terwijl elke draad onderweg supersnel is. De zender staat dan gewoon te wachten.`,
    },
    {
      kind: 'input',
      question: 'Het venster is $64$ kB groot. Heen en weer duurt $0{,}1$ seconde. Hoeveel kB per seconde haal je hoogstens?',
      mode: 'number',
      answer: 640,
      unit: 'kB/s',
      explain: '$64 : 0{,}1 = 640$ kB per seconde, ongeveer $5$ Mbit/s. Dat was lang het echte maximum. Nu mogen vensters veel groter zijn.',
    },
    {
      kind: 'learn',
      title: 'File op het internet',
      body: `Waarom dan niet meteen een reuzenvenster? Omdat iedereen de draden deelt.

In oktober $1986$ ging het mis. Tussen twee gebouwen in Berkeley, een paar honderd meter uit elkaar, zakte de snelheid van $32\\,000$ naar $40$ bits per seconde. Routers liepen vol en gooiden pakketjes weg. Alle computers stuurden die dus opnieuw. Daardoor werd het nóg drukker.

Van Jacobson bedacht de oplossing: **houd je in als het druk is**.`,
    },
    {
      kind: 'learn',
      title: 'Voorzichtig erbij, flink eraf',
      body: `De regel is simpel:

- ging alles goed? Venster **plus één**.
- raakte er iets kwijt? Venster **gehalveerd**.

Zo tast elke computer steeds af hoeveel ruimte er is. Is het druk, dan doet iedereen een grote stap terug. Het mooiste: doen twee computers dit op dezelfde lijn, dan komen ze vanzelf op ongeveer **gelijke** delen uit.`,
    },
    {
      kind: 'input',
      question: 'Het venster is $20$. Er raakt iets kwijt. Daarna gaat het $4$ rondes goed. Hoe groot is het venster nu?',
      mode: 'number',
      answer: 14,
      explain: 'Eerst gehalveerd: $10$. Dan vier keer plus één: $14$.',
    },
    {
      kind: 'code',
      title: 'Eerlijk delen',
      body: 'Twee zenders delen een lijn waar per ronde `ruimte` pakketjes door passen. Schrijf `deel(a, b, ruimte, rondes)`. Elke ronde: is `a + b` groter dan `ruimte`, dan halveren ze **allebei** hun venster. Anders krijgen ze er allebei $1$ bij. Geef het paar `(a, b)` na alle rondes.',
      lang: 'python',
      starter: `def deel(a, b, ruimte, rondes):
    return (a, b)

for n in [0, 50, 100, 500]:
    print(n, deel(1, 90, 100, n))
`,
      solution: `def deel(a, b, ruimte, rondes):
    for _ in range(rondes):
        if a + b > ruimte:
            a, b = a / 2, b / 2
        else:
            a, b = a + 1, b + 1
    return (a, b)

for n in [0, 50, 100, 500]:
    print(n, deel(1, 90, 100, n))
`,
      tests: [
        { name: 'er is ruimte', code: 'assert_equal(deel(1, 5, 100, 3), (4, 8))' },
        { name: 'het is te druk', code: 'assert_equal(deel(60, 80, 100, 1), (30.0, 40.0))' },
        { name: 'na lange tijd eerlijk', code: 'a, b = deel(1, 90, 100, 1000)\nassert abs(a - b) < 0.01, "ze zouden bijna gelijk moeten zijn"' },
      ],
      hint: 'In een lus: `if a + b > ruimte:` allebei `/ 2`, `else:` allebei `+ 1`.',
      explain: 'De ene begon met $1$, de andere met $90$. Optellen verandert het verschil niet, maar halveren halveert **ook het verschil**. Zo verdwijnt de voorsprong vanzelf.',
    },
    {
      kind: 'choice',
      question: 'Alles netjes nasturen kost tijd. Wanneer kun je een verloren pakketje beter **vergeten**?',
      options: [
        { text: 'Bij videobellen', correct: true, why: 'Een beeldje van een seconde geleden heb je niets meer aan. Liever een klein blokje in beeld dan stilstand.' },
        { text: 'Bij het downloaden van een programma', why: 'Eén verkeerde byte en het programma start niet.' },
        { text: 'Bij een bericht naar je bank', why: 'Daar wil je dat elk teken klopt.' },
      ],
      explain: 'Daarvoor bestaat **UDP**: gewoon versturen, zonder bevestiging. Bellen en veel games gebruiken dat.',
    },
    {
      kind: 'order',
      question: 'Voordat TCP iets verstuurt, schudden de computers elkaar **drie keer** de hand. In welke volgorde?',
      items: [
        'Jij: "Hallo, ik begin te tellen bij $700$. Hoor je mij?"',
        'Server: "Ja, ik hoor je. Ik begin zelf bij $300$. Hoor jij mij?"',
        'Jij: "Ja, ik hoor jou ook."',
        'Jij: "Geef me dan nu deze pagina."',
      ],
      explain: 'Na drie berichten weten ze allebei dat het in **twee** richtingen werkt. Met twee berichten zou de server dat niet zeker weten.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Onderweg kunnen pakketjes verdwijnen. **TCP** lost dat op aan de uiteinden.
- De bevestiging zegt: **alles tot en met** dit nummer heb ik.
- Het **venster** is hoeveel er tegelijk onderweg mag zijn. Snelheid is venster gedeeld door reistijd.
- Is het druk, dan halveert iedereen zijn venster. Zo wordt er eerlijk gedeeld.
- Telt snelheid meer dan volledigheid, dan gebruik je **UDP**.`,
    },
  ],
};

const namen: Lesson = {
  id: 'nw-namen',
  title: 'Namen opzoeken',
  summary: 'DNS: het telefoonboek van het internet.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Niemand onthoudt getallen',
      body: `Computers vinden elkaar met getallen, zoals \`203.0.113.7\`. Jij typt liever \`www.voorbeeld.nl\`.

Er is dus iets nodig dat van een **naam** een **adres** maakt. Net als de lijst met contacten in je telefoon: je tikt op een naam, en de telefoon kiest het nummer.

Dat systeem heet **DNS**. Je gebruikt het honderden keren per dag, zonder het te merken.`,
    },
    {
      kind: 'learn',
      title: 'Vroeger: één lijst',
      body: `In het begin was er gewoon één bestand met alle namen. Dat werd bijgehouden bij een instituut in Californië. Wilde je een naam, dan belde je. In kantooruren. Alle andere computers haalden af en toe de nieuwe lijst op.

Met een paar honderd computers ging dat prima. In $1983$ bedacht Paul Mockapetris iets beters.`,
    },
    {
      kind: 'choice',
      question: 'Waarom werkt één centrale lijst niet voor het hele internet?',
      options: [
        { text: 'Hij verandert elke seconde, en iedereen zou hem steeds opnieuw moeten ophalen', correct: true, why: 'Honderden miljoenen namen, en miljarden apparaten die ze willen weten.' },
        { text: 'Zo\'n lijst past niet op een computer', why: 'Dat past best. Opslaan is het probleem niet, bijhouden en uitdelen wel.' },
        { text: 'Computers kunnen niet zoeken in zo\'n lange lijst', why: 'Zoeken gaat juist heel snel, ook in een lange lijst.' },
      ],
      explain: 'De oplossing: **verdeel** de lijst. Iedereen beheert zijn eigen stukje.',
    },
    {
      kind: 'learn',
      title: 'Lees van rechts naar links',
      body: `Een naam is een boom, en de stam zit **rechts**. Neem \`www.voorbeeld.nl\`:

1. bovenaan staat de **wortel**. Die weet wie er over \`.nl\` gaat;
2. de server van **.nl** weet wie er over \`voorbeeld.nl\` gaat;
3. de server van **voorbeeld.nl** weet het adres van \`www.voorbeeld.nl\`.

Niemand weet alles. Maar iedereen weet **wie het verder weet**.`,
    },
    {
      kind: 'order',
      question: 'Je zoekt `mail.school.nl`. Wie worden er na elkaar gevraagd?',
      items: ['de wortel', 'de server van `.nl`', 'de server van `school.nl`'],
      explain: 'Van algemeen naar precies. Wil de school een nieuw adres voor de mail, dan past ze dat aan op haar **eigen** server. Niemand anders hoeft iets te doen.',
    },
    {
      kind: 'learn',
      title: 'Het vraagwerk',
      body: `Jouw computer doet dat vragen niet zelf. Er is een **opzoekhulp**, meestal van je internetprovider.

Loop stap voor stap mee. Druk aan het eind op "Vraag het nog eens". Wat valt je op?`,
      widget: { type: 'dnsweg', props: {} },
    },
    {
      kind: 'input',
      question: 'De eerste keer waren er $8$ berichten nodig. Hoeveel zijn het er als je het meteen **nog eens** vraagt?',
      widget: { type: 'dnsweg', props: {} },
      mode: 'number',
      answer: 2,
      explain: 'Eén vraag en één antwoord. De opzoekhulp heeft het onthouden. En dat geldt ook voor je buren: als iemand anders bij dezelfde provider net dezelfde naam zocht, is het voor jou ook meteen klaar.',
    },
    {
      kind: 'learn',
      title: 'Beperkt houdbaar',
      body: `Onthouden heeft een nadeel: als de site verhuist, klopt het onthouden adres niet meer.

Daarom staat er op elk antwoord een **houdbaarheid**, bijvoorbeeld $3600$ seconden. Is die voorbij, dan moet de opzoekhulp het opnieuw vragen.

Het is een afweging. Lang houdbaar is snel en rustig. Kort houdbaar is altijd actueel, maar geeft veel meer vragen.`,
    },
    {
      kind: 'input',
      question: 'Om $14{:}00$ zoekt jouw opzoekhulp een naam op. Het antwoord is $3600$ seconden houdbaar. Om $14{:}20$ verhuist de site. Hoeveel **minuten** na de verhuizing kun je nog op het oude adres uitkomen?',
      mode: 'number',
      answer: 40,
      unit: 'minuten',
      explain: '$3600$ seconden is een uur, dus het antwoord blijft goed tot $15{:}00$. Dat is $40$ minuten na de verhuizing. Slimme beheerders zetten de houdbaarheid een dag tevoren kort, en verhuizen dan pas.',
    },
    {
      kind: 'code',
      title: 'Zelf opzoeken',
      body: `Elke server is een dictionary. De sleutel is een stuk naam. De waarde is de naam van een andere server, of het eindadres.

Schrijf \`zoek(naam)\`. Begin bij \`"wortel"\`. Vraag daar naar het laatste stuk (\`nl\`), dan bij de volgende server naar de laatste twee stukken (\`voorbeeld.nl\`), enzovoort. Geef wat je bij de **hele** naam vindt. Bestaat er ergens iets niet, geef dan \`None\`.`,
      lang: 'python',
      starter: `servers = {
    "wortel": {"nl": "ns-nl", "org": "ns-org"},
    "ns-nl": {"voorbeeld.nl": "ns-vb"},
    "ns-org": {"boom.org": "ns-boom"},
    "ns-vb": {"www.voorbeeld.nl": "203.0.113.7", "mail.voorbeeld.nl": "203.0.113.8"},
    "ns-boom": {"www.boom.org": "198.51.100.3"},
}

def zoek(naam):
    delen = naam.split(".")
    server = "wortel"
    return server

print(zoek("www.voorbeeld.nl"))
`,
      solution: `servers = {
    "wortel": {"nl": "ns-nl", "org": "ns-org"},
    "ns-nl": {"voorbeeld.nl": "ns-vb"},
    "ns-org": {"boom.org": "ns-boom"},
    "ns-vb": {"www.voorbeeld.nl": "203.0.113.7", "mail.voorbeeld.nl": "203.0.113.8"},
    "ns-boom": {"www.boom.org": "198.51.100.3"},
}

def zoek(naam):
    delen = naam.split(".")
    antwoord = "wortel"
    for k in range(len(delen) - 1, -1, -1):
        stuk = ".".join(delen[k:])
        antwoord = servers[antwoord].get(stuk)
        if antwoord is None:
            return None
    return antwoord

print(zoek("www.voorbeeld.nl"))
`,
      tests: [
        { name: 'gewoon vinden', code: 'assert_equal(zoek("www.voorbeeld.nl"), "203.0.113.7")\nassert_equal(zoek("mail.voorbeeld.nl"), "203.0.113.8")' },
        { name: 'een andere tak', code: 'assert_equal(zoek("www.boom.org"), "198.51.100.3")' },
        { name: 'bestaat niet', code: 'assert_equal(zoek("www.nergens.nl"), None)\nassert_equal(zoek("www.boom.com"), None)\nassert_equal(zoek("ftp.voorbeeld.nl"), None)' },
      ],
      hint: '`".".join(delen[k:])` geeft de laatste stukken van de naam. Laat `k` lopen van het laatste deel naar $0$. Met `.get(stuk)` krijg je `None` als iets er niet is.',
      explain: 'Een echte opzoekhulp werkt zo, met een geheugen erbij.',
    },
    {
      kind: 'code',
      title: 'Onthouden, maar niet te lang',
      body: 'Schrijf `zoek_snel(naam, nu, geheugen, vraag)`. Het `geheugen` is een dictionary van naam naar `(adres, houdbaar_tot)`. Staat de naam erin en is `nu < houdbaar_tot`, geef dan dat adres. Anders roep je `vraag(naam)` aan. Die geeft `(adres, seconden)`. Bewaar het met `houdbaar_tot = nu + seconden`, en geef het adres.',
      lang: 'python',
      starter: `def zoek_snel(naam, nu, geheugen, vraag):
    adres, seconden = vraag(naam)
    return adres

def vraag(naam):
    print("  ... even vragen naar", naam)
    return ("203.0.113.7", 60)

g = {}
for t in [0, 10, 59, 60, 70]:
    print(t, zoek_snel("voorbeeld.nl", t, g, vraag))
`,
      solution: `def zoek_snel(naam, nu, geheugen, vraag):
    if naam in geheugen:
        adres, houdbaar_tot = geheugen[naam]
        if nu < houdbaar_tot:
            return adres
    adres, seconden = vraag(naam)
    geheugen[naam] = (adres, nu + seconden)
    return adres

def vraag(naam):
    print("  ... even vragen naar", naam)
    return ("203.0.113.7", 60)

g = {}
for t in [0, 10, 59, 60, 70]:
    print(t, zoek_snel("voorbeeld.nl", t, g, vraag))
`,
      tests: [
        { name: 'twee vragen in plaats van vijf', code: 'n = []\ndef v(naam):\n    n.append(naam)\n    return ("1.2.3.4", 60)\ng = {}\nfor t in [0, 10, 59, 60, 70]:\n    assert_equal(zoek_snel("a.nl", t, g, v), "1.2.3.4")\nassert_equal(len(n), 2)' },
        { name: 'na afloop het nieuwe adres', code: 'adres = {"a.nl": "1.1.1.1"}\nv = lambda naam: (adres[naam], 100)\ng = {}\nassert_equal(zoek_snel("a.nl", 0, g, v), "1.1.1.1")\nadres["a.nl"] = "2.2.2.2"\nassert_equal(zoek_snel("a.nl", 99, g, v), "1.1.1.1")\nassert_equal(zoek_snel("a.nl", 100, g, v), "2.2.2.2")' },
        { name: 'namen niet door elkaar', code: 'v = lambda naam: ("adres van " + naam, 10)\ng = {}\nzoek_snel("a.nl", 0, g, v)\nassert_equal(zoek_snel("b.nl", 1, g, v), "adres van b.nl")' },
      ],
      hint: 'Eerst kijken of het in het geheugen staat **en** nog houdbaar is. Alleen anders vragen en bewaren.',
      explain: 'Zo\'n geheugen heet een **cache**. Je komt het overal tegen: in processors, in browsers, in databases.',
    },
    {
      kind: 'learn',
      title: 'De wortel',
      body: `Wie is die wortel dan? Er zijn dertien wortelservers, met de letters A tot en met M. Maar achter elke letter staan heel veel machines, verspreid over de hele wereld. Samen zijn het er ruim duizend.

Ze krijgen naar verhouding weinig vragen. Bijna iedereen heeft het antwoord "wie gaat er over .nl" nog in het geheugen: dat is dagenlang houdbaar.`,
    },
    {
      kind: 'choice',
      question: 'Je opzoekhulp is van je provider. Wat kan die provider dus zien, ook als je alleen beveiligde sites bezoekt?',
      options: [
        { text: 'Welke namen je opzoekt', correct: true, why: 'Je vraagt het de provider immers zelf.' },
        { text: 'Welke pagina\'s je op die sites leest', why: 'Dat zit in het beveiligde deel. DNS gaat alleen over de naam van de site.' },
        { text: 'Niets', why: 'De naam moet wel opgezocht worden, en dat doet de opzoekhulp.' },
      ],
      explain: 'Je kunt een andere opzoekhulp kiezen, en de vraag versleuteld versturen. Dan ziet je provider hem niet, maar die andere hulp wel.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **DNS** maakt van een naam een adres.
- De lijst is verdeeld als een **boom**. Je leest de naam van rechts naar links.
- Niemand weet alles, maar iedereen weet wie het verder weet.
- Antwoorden worden **onthouden**, tot hun houdbaarheid voorbij is.`,
    },
  ],
};

const webpagina: Lesson = {
  id: 'nw-webpagina',
  title: 'Een webpagina openen',
  summary: 'HTTP, en wat er gebeurt tussen Enter en het beeld.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Je browser praat gewoon tekst',
      body: `Je kent nu pakketjes, adressen en namen. Wat zeggen je browser en de website eigenlijk tegen elkaar? Verrassend leesbare tekst. Dit is een **verzoek**:

\`\`\`text
GET /recepten/soep HTTP/1.1
Host: www.voorbeeld.nl
Accept-Language: nl
\`\`\`

"Geef mij de pagina \`/recepten/soep\`. Ik zoek de site www.voorbeeld.nl. Liefst in het Nederlands."

De afspraak heet **HTTP**. Tim Berners-Lee bedacht hem rond $1990$ bij CERN, om documenten van natuurkundigen aan elkaar te knopen.`,
    },
    {
      kind: 'learn',
      title: 'Het antwoord',
      body: `De server stuurt net zulke tekst terug:

\`\`\`text
HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 34

<h1>Soep</h1><p>Snij de uien...</p>
\`\`\`

Eerst een regel met een **code**. Dan een paar regels uitleg. Dan een **lege regel**. En dan de pagina zelf.`,
    },
    {
      kind: 'learn',
      title: 'Codes van drie cijfers',
      body: `Het eerste cijfer vertelt je al bijna alles:

| code | betekent |
| --- | --- |
| $2..$ | gelukt |
| $3..$ | je moet ergens anders zijn |
| $4..$ | **jij** deed iets verkeerd |
| $5..$ | de **server** deed iets verkeerd |

De bekendste is $404$: deze pagina bestaat niet. Je vroeg om iets dat er niet is, dus een vier.`,
    },
    {
      kind: 'choice',
      question: 'Een webwinkel is zo druk dat het programma op de server crasht. Welke code krijg je?',
      options: [
        { text: '$500$', correct: true, why: 'Een $5$: het ligt aan de server. Jouw verzoek was prima.' },
        { text: '$404$', why: 'Dat betekent dat de pagina niet bestaat.' },
        { text: '$200$', why: 'Dat betekent dat alles gelukt is.' },
      ],
      explain: 'Bij een $5..$ heeft het zin om het straks nog eens te proberen. Bij een $4..$ meestal niet.',
    },
    {
      kind: 'code',
      title: 'Een antwoord lezen',
      body: 'Schrijf `lees(tekst)`. Geef een drietal: de code als getal, een dictionary met de uitlegregels, en de inhoud. Regels eindigen op `\\n`, en de eerste **lege regel** scheidt de kop van de inhoud. Let op: in de inhoud mogen ook lege regels zitten.',
      lang: 'python',
      starter: `def lees(tekst):
    return (0, {}, tekst)

antwoord = """HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 13

<h1>Soep</h1>"""
print(lees(antwoord))
`,
      solution: `def lees(tekst):
    kop, inhoud = tekst.split("\\n\\n", 1)
    regels = kop.split("\\n")
    code = int(regels[0].split(" ")[1])
    uitleg = {}
    for regel in regels[1:]:
        naam, waarde = regel.split(": ", 1)
        uitleg[naam] = waarde
    return (code, uitleg, inhoud)

antwoord = """HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 13

<h1>Soep</h1>"""
print(lees(antwoord))
`,
      tests: [
        { name: 'gewoon antwoord', code: 'assert_equal(lees("HTTP/1.1 200 OK\\nContent-Type: text/html\\n\\n<p>hoi</p>"), (200, {"Content-Type": "text/html"}, "<p>hoi</p>"))' },
        { name: 'niet gevonden', code: 'assert_equal(lees("HTTP/1.1 404 Not Found\\nServer: x\\n\\n")[0], 404)' },
        { name: 'lege regel in de inhoud', code: 'assert_equal(lees("HTTP/1.1 200 OK\\nA: 1\\nB: 2\\n\\neen\\n\\ntwee"), (200, {"A": "1", "B": "2"}, "een\\n\\ntwee"))' },
        { name: 'dubbele punt in de waarde', code: 'assert_equal(lees("HTTP/1.1 301 Moved\\nLocation: https://a.nl/x: y\\n\\n")[1], {"Location": "https://a.nl/x: y"})' },
      ],
      hint: '`tekst.split("\\n\\n", 1)` knipt alleen bij de **eerste** lege regel. Hetzelfde trucje met `split(": ", 1)`.',
      explain: 'Nu kun je lezen wat elke website tegen je browser zegt. (Echte HTTP eindigt regels met twee tekens, `\\r\\n`. En HTTP/2 en 3 versturen hetzelfde in een compactere vorm.)',
    },
    {
      kind: 'learn',
      title: 'Eén pagina, veel verzoeken',
      body: `Je browser krijgt de pagina binnen en leest: "hier hoort een foto bij, en die opmaak, en dat script". Voor elk van die dingen doet hij een **nieuw verzoek**.

Een gewone webpagina bestaat zo uit tientallen verzoeken. In de figuur zijn het er vier. Oranje is **wachten**, blauw is **ophalen**.`,
      widget: { type: 'paginaladen', props: {} },
    },
    {
      kind: 'choice',
      question: 'Zet de snelheid van $50$ op $1000$ Mbit/s: **twintig** keer zo snel. Laat de afstand op $6000$ km staan. Hoeveel eerder is de pagina klaar?',
      widget: { type: 'paginaladen', props: {} },
      options: [
        { text: 'Nog niet eens twee keer zo snel', correct: true, why: 'Van $645$ naar $336$ milliseconden. Het blauw krimpt, maar het oranje blijft.' },
        { text: 'Ongeveer tien keer zo snel', why: 'Kijk naar de oranje stukken. Die veranderen niet.' },
        { text: 'Twintig keer zo snel', why: 'Dat geldt alleen voor het blauwe deel.' },
      ],
      explain: 'Voor een grote film telt snelheid. Voor een webpagina met veel kleine dingen telt vooral de **reistijd**.',
    },
    {
      kind: 'input',
      question: 'Licht in een glasvezel legt $200$ km per milliseconde af. Een server staat op $6000$ km. Hoeveel milliseconden duurt **heen en terug** minstens?',
      mode: 'number',
      answer: 60,
      unit: 'ms',
      explain: '$12\\,000 : 200 = 60$ ms. Geen enkel duurder abonnement kan hier iets aan doen. Sneller dan het licht gaat niet.',
    },
    {
      kind: 'learn',
      title: 'Breng het dichterbij',
      body: `Als je de reis niet sneller kunt maken, maak hem dan **korter**. Grote sites zetten kopieën van hun foto's en scripts op servers over de hele wereld. Jij krijgt de kopie die het dichtst bij je staat.

En je browser bewaart ook zelf een kopie. Daarom gaat een pagina de tweede keer vaak veel sneller.

Zet in de figuur de kopie dichtbij aan, en maak de afstand groot.`,
      widget: { type: 'paginaladen', props: {} },
    },
    {
      kind: 'learn',
      title: 'Een server zonder geheugen',
      body: `HTTP heeft een vreemde eigenschap: elk verzoek staat **op zichzelf**. De server weet niet meer dat jij een seconde geleden inlogde.

Daarvoor is de **cookie**. Bij het inloggen stuurt de server een regel mee: "bewaar dit nummer". Je browser stuurt dat nummer voortaan bij elk verzoek terug. Net als het bonnetje van de garderobe: aan het nummer ziet men welke jas van jou is.`,
    },
    {
      kind: 'choice',
      question: 'Een advertentiebedrijf staat op duizend verschillende sites. Waarom kan het met één cookie volgen waar je komt?',
      options: [
        { text: 'Je browser stuurt op al die sites hetzelfde nummer naar dat bedrijf', correct: true, why: 'De advertentie is ook een verzoek, en daar gaat de cookie van dat bedrijf mee.' },
        { text: 'Een cookie is een programma dat meekijkt', why: 'Een cookie is alleen een stukje tekst. Het doet zelf niets.' },
        { text: 'Sites kunnen elkaars cookies lezen', why: 'Dat mag juist niet. Je browser stuurt een cookie alleen naar wie hem heeft gegeven.' },
      ],
      explain: 'Veel browsers blokkeren zulke cookies van derden inmiddels. Vandaar ook al die vensters die om toestemming vragen.',
    },
    {
      kind: 'code',
      title: 'Je eigen webserver',
      body: `Schrijf \`server(verzoek, paginas)\`. De eerste regel van het verzoek is bijvoorbeeld \`GET /soep HTTP/1.1\`. Geef een paar \`(code, inhoud)\`:

- is het eerste woord geen \`GET\`: \`(405, "")\`;
- staat de pagina in \`paginas\`: \`(200, inhoud)\`;
- anders: \`(404, "Niet gevonden")\`.`,
      lang: 'python',
      starter: `def server(verzoek, paginas):
    return (200, "")

paginas = {"/": "Welkom!", "/soep": "Snij de uien."}
print(server("GET /soep HTTP/1.1\\nHost: voorbeeld.nl", paginas))
print(server("GET /taart HTTP/1.1\\nHost: voorbeeld.nl", paginas))
`,
      solution: `def server(verzoek, paginas):
    methode, pad, versie = verzoek.split("\\n")[0].split(" ")
    if methode != "GET":
        return (405, "")
    if pad in paginas:
        return (200, paginas[pad])
    return (404, "Niet gevonden")

paginas = {"/": "Welkom!", "/soep": "Snij de uien."}
print(server("GET /soep HTTP/1.1\\nHost: voorbeeld.nl", paginas))
print(server("GET /taart HTTP/1.1\\nHost: voorbeeld.nl", paginas))
`,
      tests: [
        { name: 'bestaande pagina', code: 'assert_equal(server("GET / HTTP/1.1\\nHost: a.nl", {"/": "Welkom!"}), (200, "Welkom!"))' },
        { name: 'bestaat niet', code: 'assert_equal(server("GET /x HTTP/1.1\\nHost: a.nl", {"/": "Welkom!"}), (404, "Niet gevonden"))' },
        { name: 'iets anders dan GET', code: 'assert_equal(server("DELETE / HTTP/1.1\\nHost: a.nl", {"/": "Welkom!"}), (405, ""))' },
      ],
      hint: '`verzoek.split("\\n")[0].split(" ")` geeft drie woorden: de methode, het pad en de versie.',
      explain: 'Een webserver is niet meer dan dit: tekst lezen, iets opzoeken, tekst terugsturen.',
    },
    {
      kind: 'order',
      question: 'Je typt een adres en drukt op Enter. Zet alles op volgorde.',
      items: [
        'De naam wordt opgezocht: welk IP-adres hoort erbij?',
        'Je computer en de server maken een TCP-verbinding.',
        'Ze spreken een geheime sleutel af.',
        'Je browser stuurt een HTTP-verzoek.',
        'De server stuurt de pagina terug.',
        'Je browser haalt de foto\'s en scripts op, en tekent alles.',
      ],
      explain: 'Vaak is dit allemaal binnen een seconde gebeurd. Alleen de derde stap kennen we nog niet. Die komt nu.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **HTTP** is een gesprek in tekst: een verzoek en een antwoord.
- Het eerste cijfer van de **code** zegt wie er iets fout deed.
- Een pagina bestaat uit veel losse verzoeken.
- Voor webpagina's telt vaak vooral de **reistijd**. Daarom staan kopieën dichtbij.
- De server onthoudt niets. Een **cookie** lost dat op.`,
    },
  ],
};

const veilig: Lesson = {
  id: 'nw-veilig',
  title: 'Veilig verbinden',
  summary: 'TLS: een geheime sleutel afspreken terwijl iedereen meeluistert.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Alles is een ansichtkaart',
      body: `Je pakketjes komen langs tien, twintig apparaten van onbekenden. Een gewoon pakketje is geen dichte envelop, maar een **ansichtkaart**: iedereen onderweg kan hem lezen. En zelfs veranderen.

Wissel tussen \`http\` en \`https\`. Die **s** staat voor *secure*: veilig.`,
      widget: { type: 'meekijken', props: {} },
    },
    {
      kind: 'choice',
      question: 'Je bekijkt thuis een pagina via `https`. Wat kan iemand die onderweg meekijkt **nog steeds** zien?',
      options: [
        { text: 'Met welke site je praat, en ongeveer hoeveel', correct: true, why: 'Het adres staat buiten op de envelop, anders kan hij niet bezorgd worden.' },
        { text: 'Welke pagina je leest', why: 'Het pad zit in het verzoek, en dat is versleuteld.' },
        { text: 'Je wachtwoord', why: 'Dat zit in de dichte envelop.' },
      ],
      explain: 'De inhoud is geheim. **Dat** je praat, met wie, en wanneer, is dat niet.',
    },
    {
      kind: 'learn',
      title: 'Een slot van bits',
      body: `Hoe maak je tekst onleesbaar? Een ouderwetse truc werkt nog steeds. Neem de bits van je bericht en de bits van een geheime **sleutel**. Zijn ze gelijk, schrijf een $0$. Zijn ze verschillend, schrijf een $1$.

$$\\begin{aligned}\\text{bericht} &\\quad 0110 \\\\ \\text{sleutel} &\\quad 1010 \\\\ \\text{geheim} &\\quad 1100\\end{aligned}$$

Dit heet **XOR**. Het mooie: doe je het **nog een keer** met dezelfde sleutel, dan krijg je het bericht terug.`,
    },
    {
      kind: 'input',
      question: 'Je ontvangt `1100`, en de sleutel is `1010`. Wat was het bericht? Typ de vier bits.',
      mode: 'text',
      answer: '0110',
      explain: 'Verschillend, verschillend? Kijk per plek: $1$ en $1$ is gelijk, dus $0$. $1$ en $0$ is verschillend, dus $1$. $0$ en $1$: $1$. $0$ en $0$: $0$. Samen `0110`.',
    },
    {
      kind: 'code',
      title: 'Op slot en weer open',
      body: 'Schrijf `slot(gegevens, sleutel)`. Beide zijn rijen getallen van het type `bytes`. Doe bij elk getal XOR (`^`) met het bijbehorende getal van de sleutel. Is de sleutel korter, begin hem dan steeds opnieuw. Geef weer `bytes` terug.',
      lang: 'python',
      starter: `def slot(gegevens, sleutel):
    return gegevens

geheim = slot("tot morgen".encode(), b"k7#")
print(geheim)
print(slot(geheim, b"k7#").decode())
`,
      solution: `def slot(gegevens, sleutel):
    return bytes(g ^ sleutel[i % len(sleutel)] for i, g in enumerate(gegevens))

geheim = slot("tot morgen".encode(), b"k7#")
print(geheim)
print(slot(geheim, b"k7#").decode())
`,
      tests: [
        { name: 'onleesbaar', code: 'assert slot(b"tot morgen", b"k7#") != b"tot morgen"' },
        { name: 'twee keer is terug', code: 'assert_equal(slot(slot(b"tot morgen", b"k7#"), b"k7#"), b"tot morgen")' },
        { name: 'precies XOR', code: 'assert_equal(slot(bytes([6, 6, 6]), bytes([10, 1])), bytes([12, 7, 12]))' },
        { name: 'verkeerde sleutel', code: 'assert slot(slot(b"tot morgen", b"k7#"), b"k8#") != b"tot morgen"' },
      ],
      hint: '`sleutel[i % len(sleutel)]` begint vanzelf opnieuw. `bytes(...)` maakt van een rij getallen weer bytes.',
      explain: 'Met zo\'n korte, herhaalde sleutel is dit slot **niet** veilig: de herhaling verraadt je. Echte sloten, zoals AES, maken uit een korte sleutel een eindeloze rij die op toeval lijkt.',
    },
    {
      kind: 'learn',
      title: 'Het echte probleem',
      body: `Een slot is dus te maken. Maar jij en de website hebben elkaar nog **nooit ontmoet**. Hoe komen jullie aan dezelfde sleutel?

Je kunt hem niet opsturen, want iedereen kijkt mee. Eeuwenlang dacht men dat het daar ophield: je moest eerst een keer samenkomen.

In $1976$ lieten Whitfield Diffie en Martin Hellman zien dat het wél kan. Gewoon hardop, met iedereen erbij.`,
    },
    {
      kind: 'learn',
      title: 'Verf mengen',
      body: `Denk aan verf. Mengen is makkelijk, ontmengen niet.

1. Jullie spreken hardop een kleur af: **geel**.
2. Jij kiest een geheime kleur en mengt die door het geel. Dat mengsel stuur je op. De ander doet hetzelfde.
3. Door het mengsel dat je krijgt, doe je **jouw** geheime kleur nog een keer.

Nu hebben jullie allebei: geel, jouw geheim, en het geheim van de ander. **Dezelfde kleur!** Wie meekeek zag alleen de mengsels, en krijgt de geheime kleuren er niet uit.`,
    },
    {
      kind: 'learn',
      title: 'Nu met getallen',
      body: `In plaats van verf gebruik je machten, en houd je alleen de **rest** over na delen door een priemgetal $p$.

Jij stuurt $g^a$, de ander stuurt $g^b$. Allebei kunnen jullie $g^{ab}$ maken:

$$(g^b)^a = (g^a)^b$$

In de figuur heten de twee Alice en Bob. Verander hun geheimen, en controleer dat ze onderaan altijd hetzelfde vinden.`,
      widget: { type: 'dh', props: { p0: 23 } },
    },
    {
      kind: 'input',
      question: 'Neem $g = 5$ en $p = 23$. Jouw geheim is $a = 3$. Je stuurt de rest van $5^3$ na delen door $23$. Welk getal is dat?',
      mode: 'number',
      answer: 10,
      explain: '$5^3 = 125$, en $125 = 5 \\cdot 23 + 10$. De rest is $10$.',
    },
    {
      kind: 'code',
      title: 'Samen een geheim',
      body: 'In Python geeft `pow(g, a, p)` de rest van $g^a$ na delen door $p$, ook voor reusachtige getallen. Schrijf `stuur(geheim)`: wat je hardop zegt. Schrijf ook `sleutel(ontvangen, geheim)`: wat je er zelf van maakt.',
      lang: 'python',
      starter: `p = 2**127 - 1     # een priemgetal van 39 cijfers
g = 3

def stuur(geheim):
    return geheim

def sleutel(ontvangen, geheim):
    return ontvangen

jij, site = 123456789, 987654321
print("jij stuurt ", stuur(jij))
print("site stuurt", stuur(site))
print(sleutel(stuur(site), jij) == sleutel(stuur(jij), site))
`,
      solution: `p = 2**127 - 1     # een priemgetal van 39 cijfers
g = 3

def stuur(geheim):
    return pow(g, geheim, p)

def sleutel(ontvangen, geheim):
    return pow(ontvangen, geheim, p)

jij, site = 123456789, 987654321
print("jij stuurt ", stuur(jij))
print("site stuurt", stuur(site))
print(sleutel(stuur(site), jij) == sleutel(stuur(jij), site))
`,
      tests: [
        { name: 'je verklapt je geheim niet', code: 'assert stuur(123456789) != 123456789' },
        { name: 'allebei dezelfde sleutel', code: 'for a, b in [(5, 8), (1234, 98765), (10**30, 10**29 + 7)]:\n    assert_equal(sleutel(stuur(a), b), sleutel(stuur(b), a))' },
        { name: 'de goede formule', code: 'assert_equal(stuur(4), 81)\nassert_equal(sleutel(stuur(4), 5), 3**20)' },
      ],
      hint: 'Beide functies zijn één regel met `pow(..., ..., p)`.',
      explain: 'Browsers gebruiken nu meestal een variant met punten op een kromme, en steeds vaker een extra methode die ook tegen quantumcomputers bestand moet zijn. Het idee blijft hetzelfde.',
    },
    {
      kind: 'choice',
      question: 'Iemand luistert mee en kent $g$, $p$, $g^a$ en $g^b$ (de resten). Waarom is de sleutel toch veilig?',
      options: [
        { text: 'Terugrekenen van de rest naar $a$ kost bij grote getallen onmogelijk veel tijd', correct: true, why: 'Vooruit gaat in een oogwenk. Terug is er geen goede methode bekend.' },
        { text: 'Het is wiskundig bewezen dat het niet kan', why: 'Dat is het juist niet! We kennen alleen geen snelle manier.' },
        { text: 'De luisteraar weet niet welke methode wordt gebruikt', why: 'Die is openbaar. Een goed slot blijft dicht, ook als iedereen weet hoe het werkt.' },
      ],
      explain: 'Een som die de ene kant op makkelijk is en de andere kant op moeilijk, heet een **eenrichtingsfunctie**. Het hele beveiligde internet rust erop.',
    },
    {
      kind: 'learn',
      title: 'Maar met wie praat ik?',
      body: `Er zit nog één gat in. Je hebt nu een geheime sleutel met **iemand**. Maar is dat wel je bank?

Een indringer in het midden kan met jou een sleutel afspreken, en met de bank ook. Hij leest alles, versleutelt het opnieuw, en stuurt het door. Niemand merkt iets.

Je hebt dus ook een **identiteitsbewijs** nodig: een **certificaat**. Een uitgever die je browser vertrouwt, heeft er een digitale handtekening op gezet.`,
    },
    {
      kind: 'learn',
      title: 'Klopt het paspoort?',
      body: `Je browser controleert het certificaat binnen een paar milliseconden. Zet de fouten een voor een aan, en kijk waar hij op let.

Let op de eerste: \`mijnbamk.nl\` lijkt sprekend op \`mijnbank.nl\`. Jij leest eroverheen. Je browser niet.`,
      widget: { type: 'certificaat', props: {} },
    },
    {
      kind: 'choice',
      question: 'Een oplichter koopt de naam `mijn-bank-inloggen.nl` en vraagt er een certificaat voor aan. Wat laat je browser zien?',
      options: [
        { text: 'Een beveiligde verbinding, zonder waarschuwing', correct: true, why: 'Het certificaat klopt: je praat echt met `mijn-bank-inloggen.nl`. Alleen is dat niet je bank.' },
        { text: 'Een waarschuwing, want het is een oplichter', why: 'De browser controleert **wie** het is, niet of die persoon eerlijk is.' },
        { text: 'Een fout, want de naam lijkt op die van een bank', why: 'Iedereen mag zo\'n naam kopen.' },
      ],
      explain: 'Beveiligd betekent: niemand luistert mee, en de naam in de adresbalk klopt. Het betekent **niet** dat de site te vertrouwen is. Lees dus altijd zelf de naam.',
    },
    {
      kind: 'order',
      question: 'Zo begint een beveiligde verbinding. Zet het op volgorde.',
      items: [
        'Je browser zegt hallo, en stuurt zijn mengsel $g^a$.',
        'De server stuurt zijn mengsel $g^b$, zijn certificaat en een handtekening.',
        'Je browser controleert het certificaat.',
        'Allebei berekenen ze dezelfde geheime sleutel.',
        'Alles wat volgt is versleuteld.',
      ],
      explain: 'Dit heet **TLS**. In de nieuwste versie kost het nog maar één keer heen en weer. (De server kan zijn sleutel zelfs al iets eerder berekenen, zodat ook het certificaat versleuteld reist.)',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Zonder slot is elk pakketje een **ansichtkaart**.
- Met een gedeelde sleutel zet je berichten op slot. Dezelfde sleutel maakt ze open.
- Met **Diffie-Hellman** spreek je hardop een geheim af.
- Een **certificaat** bewijst met wie je praat.
- Beveiligd is niet hetzelfde als betrouwbaar.

Pakketjes, adressen, routes, bevestigingen, namen, pagina's en sloten. Dat gebeurt er allemaal, elke keer dat je op Enter drukt.`,
    },
  ],
};

export const netwerken: Course = {
  id: 'netwerken',
  track: 'code',
  title: 'Hoe het internet werkt',
  tagline: 'Van jouw scherm naar een server aan de andere kant van de wereld, in een fractie van een seconde.',
  description: 'Het internet is een netwerk van netwerken zonder centrale baas. Je volgt een bericht op zijn reis: opgeknipt in pakketjes, voorzien van adressen, doorgestuurd door routers die zelf de weg zoeken, gecontroleerd op fouten en onderweg versleuteld. Daarna weet je wat er allemaal gebeurt als je een webadres intypt.',
  level: 'midden',
  art: 'packets',
  prereq: ['computers'],
  lessons: [pakketjes, adressen, routering, betrouwbaar, namen, webpagina, veilig],
};
