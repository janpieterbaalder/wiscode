import type { Course, Lesson } from '../../types';

// Speltheorie: beslissen als de uitkomst ook afhangt van wat anderen kiezen.

const dilemma: Lesson = {
  id: 'sp-dilemma',
  title: 'Het gevangenendilemma',
  summary: 'Twee slimme keuzes die samen slecht uitpakken.',
  minutes: 11,
  steps: [
    {
      kind: 'learn',
      title: 'Twee verdachten',
      body: `Twee verdachten zitten elk in een eigen verhoorkamer en kunnen niet met elkaar praten. Elk kan **zwijgen** of **bekennen**.

- Zwijgen ze allebei, dan krijgen ze elk $1$ jaar.
- Bekennen ze allebei, dan krijgen ze elk $3$ jaar.
- Bekent er één en zwijgt de ander, dan gaat wie bekent vrijuit en krijgt de zwijger $5$ jaar.

Jij bent een van de twee. Wat doe je?`,
    },
    {
      kind: 'choice',
      question: 'Stel dat de ander **zwijgt**. Wat is dan het beste voor jou?',
      options: [
        { text: 'Bekennen', correct: true, why: 'Dan ga je vrijuit ($0$ jaar), in plaats van $1$ jaar als je ook zwijgt.' },
        { text: 'Zwijgen', why: 'Dan krijg je $1$ jaar. Bekennen levert $0$ jaar op.' },
      ],
      explain: 'Als de ander zwijgt, scheelt bekennen je een jaar.',
    },
    {
      kind: 'choice',
      question: 'En als de ander **bekent**?',
      options: [
        { text: 'Bekennen', correct: true, why: 'Dan krijg je $3$ jaar in plaats van $5$.' },
        { text: 'Zwijgen', why: 'Dan krijg je $5$ jaar, terwijl bekennen $3$ jaar oplevert.' },
      ],
      explain: 'Ook als de ander bekent, is bekennen voor jou beter.',
    },
    {
      kind: 'learn',
      title: 'Wat de ander ook doet',
      body: `Wat de ander ook kiest: bekennen is voor jou altijd beter. Zo'n keuze heet een **dominante strategie**.

Voor de ander geldt precies hetzelfde. Dus bekennen ze allebei en krijgen ze elk $3$ jaar. Hadden ze allebei gezwegen, dan waren ze er met $1$ jaar vanaf gekomen.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel jaar zitten de twee **samen** als ze allebei bekennen?',
      mode: 'number',
      answer: 6,
      explain: '$3 + 3 = 6$ jaar. Als ze allebei zwijgen, is het samen maar $2$ jaar.',
    },
    {
      kind: 'learn',
      title: 'In punten',
      body: `Speltheoretici rekenen liever met **punten**: hoe hoger, hoe beter. Zwijgen heet dan **samenwerken**, bekennen heet **verraden**.

In de tabel kies jij een rij en de ander een kolom. In elk vakje staat eerst jouw score, dan die van de ander. Tik de vakjes aan.`,
      widget: { type: 'uitbetaling', props: { game: 'dilemma' } },
    },
    {
      kind: 'input',
      question: 'Jij verraadt, de ander werkt samen. Hoeveel punten krijg jij?',
      mode: 'number',
      answer: 5,
      explain: 'Vakje rechtsboven voor de ander, linksonder voor jou: jij $5$, de ander $0$.',
    },
    {
      kind: 'choice',
      question: 'Waarom heet dit een **dilemma**?',
      options: [
        { text: 'Wat voor elk apart het slimst is, pakt voor allebei slechter uit', correct: true, why: 'Allebei verraden geeft $1$ en $1$, allebei samenwerken $3$ en $3$.' },
        { text: 'Omdat de spelers niet goed kunnen rekenen', why: 'Juist goed rekenen leidt tot verraden: het is voor elk apart de beste keuze.' },
        { text: 'Omdat er geen beste keuze is', why: 'Er is wel een beste keuze voor elk apart: verraden. Het probleem is dat het samen slecht uitpakt.' },
      ],
      explain: 'Het dilemma zit tussen wat goed is voor jezelf en wat goed is voor jullie samen.',
    },
    {
      kind: 'choice',
      question: 'Welke situatie lijkt op het gevangenendilemma?',
      options: [
        { text: 'Twee tankstations tegenover elkaar die allebei hun prijs verlagen', correct: true, why: 'Elk wint klanten door goedkoper te zijn, maar als ze het allebei doen, verdienen ze allebei minder.' },
        { text: 'Twee vrienden die samen een tent opzetten', why: 'Daar willen ze allebei hetzelfde en helpt samenwerken iedereen. Er is geen reden om te verraden.' },
        { text: 'Iemand die alleen een kruiswoordpuzzel oplost', why: 'Er is maar één speler. Speltheorie gaat over keuzes die van elkaar afhangen.' },
      ],
      explain: 'Ook wapenwedlopen, doping in de sport en het overbevissen van zeeën hebben deze vorm.',
    },
    {
      kind: 'learn',
      title: 'Waar het vandaan komt',
      body: `Het spel werd in 1950 bedacht door Merrill Flood en Melvin Dresher, die bij de denktank RAND in de Verenigde Staten werkten. De wiskundige Albert Tucker gaf het nog datzelfde jaar het verhaal over de twee verdachten, en daarmee de naam.

**Speltheorie** gaat over beslissingen waarbij de uitkomst ook afhangt van wat anderen doen. De rest van deze cursus gaat over de vraag hoe je dan toch verstandig kiest.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- In een **spel** hangt jouw uitkomst ook af van de keuzes van anderen.
- Een **dominante strategie** is altijd het beste, wat de ander ook doet.
- In het **gevangenendilemma** verraden twee verstandige spelers elkaar, terwijl samenwerken voor allebei beter was.`,
    },
  ],
};

const nash: Lesson = {
  id: 'sp-nash',
  title: 'Nash-evenwicht',
  summary: 'Een situatie waarin niemand er als enige op vooruit kan.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Afspreken zonder telefoon',
      body: `Jij en een vriend hebben afgesproken om uit eten te gaan, maar jullie telefoons zijn leeg. Er zijn twee restaurants: pizza en sushi. Jij hebt liever pizza, je vriend liever sushi, maar allebei willen jullie vooral **samen** eten.

Er is hier geen dominante strategie: wat het beste is, hangt helemaal af van wat de ander doet.`,
      widget: { type: 'uitbetaling', props: { game: 'coordinatie' } },
    },
    {
      kind: 'choice',
      question: 'Je vriend gaat naar de sushi. Wat is dan jouw beste keuze?',
      options: [
        { text: 'Ook naar de sushi', correct: true, why: 'Dan krijg je $2$ punten, tegen $0$ als je alleen pizza gaat eten.' },
        { text: 'Naar de pizza', why: 'Dan eet je alleen: $0$ punten. Bij de sushi krijg je er $2$.' },
      ],
      explain: 'Je beste keuze bij een gegeven keuze van de ander heet je **beste antwoord**.',
    },
    {
      kind: 'learn',
      title: 'Het evenwicht',
      body: `Een **Nash-evenwicht** is een combinatie van keuzes waarbij **ieders keuze een beste antwoord is** op die van de ander. Niemand kan er dan op vooruitgaan door als enige iets anders te kiezen.

Tik in de figuur op "beste antwoorden tonen". Jouw beste antwoorden worden blauw onderstreept, die van de ander rood. Een vakje met twee strepen is een evenwicht.`,
      widget: { type: 'uitbetaling', props: { game: 'coordinatie' } },
    },
    {
      kind: 'choice',
      question: 'Hoeveel Nash-evenwichten heeft het restaurantspel?',
      options: [
        { text: 'Twee: allebei pizza, en allebei sushi', correct: true, why: 'In beide vakjes wil niemand als enige wisselen.' },
        { text: 'Eén: allebei pizza', why: 'Allebei sushi is ook een evenwicht: wie dan als enige wisselt, eet alleen.' },
        { text: 'Geen', why: 'Kijk naar allebei pizza: wil een van de twee als enige wisselen?' },
      ],
      explain: 'Een spel kan meer evenwichten hebben. De theorie zegt dan niet welk het wordt: daarvoor zijn afspraken of gewoontes nodig.',
    },
    {
      kind: 'choice',
      question: 'Welk vakje is het Nash-evenwicht van het gevangenendilemma?',
      options: [
        { text: 'Allebei verraden', correct: true, why: 'Wie als enige naar samenwerken wisselt, gaat van $1$ naar $0$ punten.' },
        { text: 'Allebei samenwerken', why: 'Daar wil elk als enige naar verraden wisselen: van $3$ naar $5$ punten.' },
        { text: 'Jij verraadt, de ander werkt samen', why: 'De ander wil dan wisselen naar verraden: van $0$ naar $1$ punt.' },
      ],
      explain: 'Verraden is dominant, dus allebei verraden is het enige evenwicht.',
    },
    {
      kind: 'choice',
      question: 'Is een Nash-evenwicht altijd de beste uitkomst voor iedereen?',
      options: [
        { text: 'Nee', correct: true, why: 'In het gevangenendilemma is allebei samenwerken voor allebei beter, maar geen evenwicht.' },
        { text: 'Ja', why: 'Het evenwicht van het gevangenendilemma geeft $1$ en $1$, terwijl $3$ en $3$ ook kon.' },
      ],
      explain: 'Een evenwicht is stabiel, niet per se goed. Niemand wil er als enige vanaf, ook al zou iedereen samen beter kunnen.',
    },
    {
      kind: 'learn',
      title: 'Wie wijkt uit?',
      body: `Twee auto's rijden recht op elkaar af. Wie uitwijkt, is de lafaard. Rijden ze allebei door, dan botsen ze, en dat is voor allebei het ergste.`,
      widget: { type: 'uitbetaling', props: { game: 'lafaard' } },
    },
    {
      kind: 'input',
      question: 'Hoeveel Nash-evenwichten heeft dit spel?',
      mode: 'number',
      answer: 2,
      hint: 'Zet de beste antwoorden aan en tel de vakjes met twee strepen.',
      explain: 'Jij wijkt uit en de ander rijdt door, of andersom. In beide gevallen wil niemand als enige wisselen.',
    },
    {
      kind: 'learn',
      title: 'John Nash',
      body: `De Amerikaanse wiskundige John Nash schreef in 1950, als promovendus van 21, op hoe zo'n evenwicht werkt. In 1994 kreeg hij er de Nobelprijs voor economie voor, samen met John Harsanyi en Reinhard Selten. Zijn leven werd later verfilmd in *A Beautiful Mind*.`,
    },
    {
      kind: 'order',
      question: 'Zet de stappen in volgorde om te controleren of een vakje een Nash-evenwicht is.',
      items: [
        'Kies een vakje in de tabel',
        'Kijk in dezelfde kolom of jij als enige beter kunt',
        'Kijk in dezelfde rij of de ander als enige beter kan',
        'Kan geen van beiden beter: dan is het een evenwicht',
      ],
      explain: 'Jij kunt alleen van rij wisselen, de ander alleen van kolom. De laatste stap trekt de conclusie.',
    },
    {
      kind: 'code',
      title: 'Evenwichten zoeken',
      body: '`A[i][j]` zijn jouw punten en `B[i][j]` die van de ander, als jij rij `i` kiest en de ander kolom `j`. Schrijf `nash(A, B)`: een lijst met alle vakjes `(i, j)` die een evenwicht zijn.',
      lang: 'python',
      starter: `def nash(A, B):
    uit = []
    rijen, kolommen = len(A), len(A[0])
    for i in range(rijen):
        for j in range(kolommen):
            jij_blijft = True
            for k in range(rijen):
                if A[k][j] > A[i][j]:
                    jij_blijft = False
            # kijkt nog alleen of jij wilt wisselen
            if jij_blijft:
                uit.append((i, j))
    return uit

print(nash([[3, 0], [5, 1]], [[3, 5], [0, 1]]))
`,
      solution: `def nash(A, B):
    uit = []
    rijen, kolommen = len(A), len(A[0])
    for i in range(rijen):
        for j in range(kolommen):
            jij_blijft = True
            for k in range(rijen):
                if A[k][j] > A[i][j]:
                    jij_blijft = False
            ander_blijft = True
            for l in range(kolommen):
                if B[i][l] > B[i][j]:
                    ander_blijft = False
            if jij_blijft and ander_blijft:
                uit.append((i, j))
    return uit

print(nash([[3, 0], [5, 1]], [[3, 5], [0, 1]]))
`,
      tests: [
        { name: 'gevangenendilemma', code: 'assert_equal(nash([[3, 0], [5, 1]], [[3, 5], [0, 1]]), [(1, 1)])' },
        { name: 'restaurantspel', code: 'assert_equal(nash([[3, 0], [0, 2]], [[2, 0], [0, 3]]), [(0, 0), (1, 1)])' },
        { name: 'kop of munt: geen', code: 'assert_equal(nash([[1, -1], [-1, 1]], [[-1, 1], [1, -1]]), [])' },
        { name: 'drie keuzes', code: 'assert_equal(nash([[1, 0, 0], [0, 2, 0], [0, 0, 3]], [[1, 0, 0], [0, 2, 0], [0, 0, 3]]), [(0, 0), (1, 1), (2, 2)])' },
      ],
      hint: 'Doe voor de ander hetzelfde als voor jou, maar dan langs de rij: vergelijk `B[i][l]` met `B[i][j]` voor elke kolom `l`.',
      explain: 'Precies wat je met de strepen in de figuur deed: een vakje is een evenwicht als het voor allebei een beste antwoord is.',
    },
    {
      kind: 'learn',
      title: 'Kop of munt',
      body: `Niet elk spel heeft zo'n evenwicht. Jij en de ander leggen tegelijk een munt neer. Liggen ze gelijk, dan win jij; anders wint de ander. Zet de beste antwoorden aan: er is geen enkel vakje met twee strepen.

Hoe je zo'n spel toch verstandig speelt, zie je in de volgende les.`,
      widget: { type: 'uitbetaling', props: { game: 'munt' } },
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Je **beste antwoord** is je beste keuze, gegeven wat de ander kiest.
- Een **Nash-evenwicht**: ieders keuze is een beste antwoord. Niemand wil als enige wisselen.
- Een spel kan één, meer of geen evenwichten met vaste keuzes hebben.
- Een evenwicht is stabiel, maar niet altijd goed voor iedereen.`,
    },
  ],
};

const gemengd: Lesson = {
  id: 'sp-gemengd',
  title: 'Gemengde strategieën',
  summary: 'Steen-papier-schaar, en waarom voorspelbaar zijn verliest.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Steen, papier, schaar',
      body: `Papier wint van steen, schaar van papier, steen van schaar. Stel dat je altijd steen speelt. Dan heeft de ander dat snel door en speelt altijd papier.

Elke **vaste** keuze is te verslaan. Speel een paar rondes tegen een computer die op je patroon let.`,
      widget: { type: 'ssp' },
    },
    {
      kind: 'choice',
      question: 'Hoe speel je het best tegen een tegenstander die op patronen let?',
      options: [
        { text: 'Willekeurig, met voor elke zet kans $\\tfrac13$', correct: true, why: 'Dan is er geen patroon om te leren: niets wat de ander doet, wint vaker dan een derde van de keren.' },
        { text: 'Om de beurt steen, papier, schaar', why: 'Dat is ook een patroon. De computer in de figuur heeft het snel door.' },
        { text: 'Vooral de zet die vorige keer won', why: 'Ook dat is een patroon dat de ander kan leren.' },
      ],
      explain: 'Druk in de figuur op "30 keer willekeurig": de computer wint dan ongeveer een derde, niet meer.',
    },
    {
      kind: 'learn',
      title: 'Kiezen met kansen',
      body: `Een **gemengde strategie** is een keuze met kansen: bijvoorbeeld steen, papier en schaar elk met kans $\\tfrac13$, door een dobbelsteen of een munt te laten beslissen.

Een vaste keuze heet dan een **zuivere strategie**.`,
    },
    {
      kind: 'input',
      question: 'Je speelt willekeurig, elke zet met kans $\\tfrac13$. Hoe groot is de kans dat je een ronde wint, wat de ander ook speelt?',
      mode: 'number',
      answer: '1/3',
      tolerance: 0.02,
      explain: 'Bij elke zet van de ander is precies één van jouw drie zetten winnend. Die kies je met kans $\\tfrac13$.',
    },
    {
      kind: 'learn',
      title: 'Een strafschop',
      body: `Bij een strafschop kiest de schutter een hoek en de keeper een kant, allebei tegelijk. Stel dat de kans op een doelpunt zo is:

| schot | keeper links | keeper rechts |
|---|---|---|
| links | $50\\%$ | $90\\%$ |
| rechts | $80\\%$ | $60\\%$ |

De schutter wil die kans zo groot mogelijk, de keeper zo klein mogelijk.`,
      widget: { type: 'strafschop', props: { side0: 'schutter' } },
    },
    {
      kind: 'input',
      question: 'De keeper duikt **altijd** naar links. Hoe groot is de kans op een doelpunt als je rechts schiet?',
      mode: 'number',
      answer: 80,
      unit: '%',
      explain: 'Rechts schieten terwijl de keeper links duikt: $80\\%$. Schuif in de figuur helemaal naar rechts.',
    },
    {
      kind: 'input',
      question: 'De keeper duikt met kans $\\tfrac12$ naar links. Hoe groot is de kans op een doelpunt als je links schiet?',
      mode: 'number',
      answer: 70,
      unit: '%',
      hint: 'De helft van de keren $50\\%$, de andere helft $90\\%$.',
      explain: '$\\tfrac12 \\cdot 50\\% + \\tfrac12 \\cdot 90\\% = 70\\%$. Rechts schieten geeft dan ook $70\\%$: de lijnen kruisen.',
    },
    {
      kind: 'choice',
      question: 'Waarom kiest een slimme keeper precies de kans waar de twee lijnen kruisen?',
      options: [
        { text: 'Dan maakt het voor de schutter niet uit welke kant', correct: true, why: 'Bij elke andere kans heeft de schutter een betere kant, en die gaat de schutter dan kiezen.' },
        { text: 'Dan is de kans op een doelpunt nul', why: 'De kans is daar $70\\%$. Het is wel de kleinste kans die de keeper kan afdwingen.' },
        { text: 'Dat is toeval', why: 'Schuif naar links of rechts van het kruispunt: steeds is een van de kanten voor de schutter beter.' },
      ],
      explain: 'In een gemengd evenwicht maak je de ander **onverschillig**: elke keuze levert de ander evenveel op, dus valt er niets uit te buiten.',
    },
    {
      kind: 'learn',
      title: 'Ook de schutter mengt',
      body: `Kies in de figuur "jij keept". Nu kijk je naar de kans dat de schutter links schiet. De lijnen kruisen bij $\\tfrac13$.

In het evenwicht duikt de keeper met kans $\\tfrac12$ naar links, schiet de schutter met kans $\\tfrac13$ links, en valt er in $70\\%$ van de gevallen een doelpunt. Geen van beiden kan daar als enige iets aan verbeteren.`,
      widget: { type: 'strafschop', props: { side0: 'keeper' } },
    },
    {
      kind: 'choice',
      question: 'Wat bewees John Nash in 1950 over gemengde strategieën?',
      options: [
        { text: 'Elk spel met eindig veel keuzes heeft minstens één evenwicht, als je gemengde strategieën toestaat', correct: true, why: 'Kop of munt heeft geen evenwicht met vaste keuzes, maar wel een gemengd: allebei kans $\\tfrac12$.' },
        { text: 'Gemengde strategieën zijn altijd beter dan vaste', why: 'In het gevangenendilemma is altijd verraden het evenwicht: daar hoeft niemand te mengen.' },
        { text: 'Bij elk spel moet je alles met gelijke kans kiezen', why: 'Bij de strafschop zijn de kansen $\\tfrac12$ en $\\tfrac13$, niet allemaal gelijk.' },
      ],
      explain: 'Voor spellen waarin de een wint wat de ander verliest, had John von Neumann iets vergelijkbaars al in 1928 bewezen.',
    },
    {
      kind: 'learn',
      title: 'Werkt het in het echt?',
      body: `Economen hebben duizenden strafschoppen uit het profvoetbal geanalyseerd. Spelers kiezen hun kant ongeveer zoals de theorie voorspelt: ze mengen, en hun kans op succes is links en rechts ongeveer even groot.

Niemand rekent op het veld. Maar wie voorspelbaar is, wordt door ervaren tegenstanders gestraft, en dat duwt spelers vanzelf richting het evenwicht.`,
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een **gemengde strategie** kiest met kansen. Zo is er geen patroon om uit te buiten.
- In een gemengd evenwicht maak je de ander **onverschillig**: alle keuzes van de ander leveren evenveel op.
- **Nash (1950)**: met gemengde strategieën heeft elk eindig spel een evenwicht.`,
    },
  ],
};

const herhaald: Lesson = {
  id: 'sp-herhaald',
  title: 'Herhaalde spellen',
  summary: 'Leer om leer: hoe vertrouwen ontstaat als je elkaar terugziet.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Elkaar terugzien',
      body: `In het echt speel je zelden één keer. Je ziet je buren, collega's en klanten steeds terug. Wie vandaag verraadt, kan morgen terugkrijgen.

We spelen het gevangenendilemma daarom een aantal rondes achter elkaar, met dezelfde punten: allebei samenwerken $3$ en $3$, allebei verraden $1$ en $1$, verraden tegen samenwerken $5$ tegen $0$.`,
    },
    {
      kind: 'learn',
      title: 'Strategieën',
      body: `Een **strategie** zegt nu wat je doet in elke ronde, afhankelijk van wat er eerder gebeurde. Een paar voorbeelden:

- **altijd samenwerken** en **altijd verraden**: trekken zich nergens iets van aan.
- **leer om leer**: begint met samenwerken en doet daarna steeds wat de ander de vorige ronde deed.
- **wrok**: werkt samen tot de ander één keer verraadt, en verraadt daarna voor altijd.
- **toeval**: gooit elke ronde een munt.`,
      widget: { type: 'herhaald', props: { you0: 'lol', other0: 'verraad' } },
    },
    {
      kind: 'input',
      question: 'Leer om leer speelt $10$ rondes tegen altijd verraden. Hoeveel punten krijgt leer om leer?',
      mode: 'number',
      answer: 9,
      hint: 'De eerste ronde werkt leer om leer samen. Daarna verraadt leer om leer terug.',
      explain: 'Ronde $1$: $0$ punten. Rondes $2$ tot en met $10$: elk $1$ punt. Samen $9$. Altijd verraden krijgt $5 + 9 = 14$.',
    },
    {
      kind: 'input',
      question: 'En als leer om leer $10$ rondes tegen leer om leer speelt?',
      mode: 'number',
      answer: 30,
      explain: 'Ze beginnen allebei met samenwerken en kopiëren elkaar daarna: $10$ keer $3$ punten.',
    },
    {
      kind: 'learn',
      title: 'Het toernooi van Axelrod',
      body: `In 1980 vroeg de politicoloog Robert Axelrod wetenschappers om strategieën in te sturen voor een toernooi: elke strategie speelde een lange reeks rondes tegen elke andere. De winnaar was de eenvoudigste inzending: **leer om leer**, ingestuurd door Anatol Rapoport.

Axelrod zag vier eigenschappen die goede strategieën deelden: ze zijn **vriendelijk** (nooit als eerste verraden), slaan **terug** als ze verraden worden, zijn **vergevingsgezind** (na terugslaan weer samenwerken) en **duidelijk**, zodat de ander snel snapt hoe ze werken.`,
    },
    {
      kind: 'choice',
      question: 'Leer om leer won het toernooi op totaalscore. Hoe vaak won leer om leer een afzonderlijke wedstrijd met meer punten dan de tegenstander?',
      options: [
        { text: 'Nooit', correct: true, why: 'Leer om leer verraadt alleen terug, dus krijgt de strategie nooit meer punten dan de ander. Ze wint doordat ze veel punten samen met anderen verdient.' },
        { text: 'Bijna altijd', why: 'Probeer het in de figuur: tegen geen enkele strategie krijgt leer om leer meer punten dan de ander.' },
        { text: 'Precies de helft van de keren', why: 'Leer om leer eindigt hoogstens gelijk en wint op het totaal, niet per wedstrijd.' },
      ],
      explain: 'Een mooie les: je hoeft de ander niet te verslaan om zelf goed uit te komen.',
    },
    {
      kind: 'choice',
      question: 'Welke strategie is **niet** vriendelijk in de betekenis van Axelrod?',
      options: [
        { text: 'Toeval', correct: true, why: 'Toeval kan in de eerste ronde al verraden, zonder dat de ander iets deed.' },
        { text: 'Wrok', why: 'Wrok verraadt pas nadat de ander verraadde, maar is wel niet vergevingsgezind.' },
        { text: 'Leer om leer', why: 'Leer om leer begint met samenwerken en verraadt nooit als eerste.' },
      ],
      explain: 'Vriendelijk betekent: nooit als eerste verraden.',
    },
    {
      kind: 'learn',
      title: 'De laatste ronde',
      body: `Er zit een addertje onder het gras. Stel dat beide spelers weten dat er precies $10$ rondes zijn. In ronde $10$ valt er niets meer terug te betalen, dus verraden ze daar allebei. Dan valt er in ronde $9$ ook niets meer te winnen met samenwerken, dus verraden ze daar ook. Zo redeneer je terug tot ronde $1$.

Samenwerking ontstaat vooral als niemand weet wanneer het laatste spel is: als er altijd een kans is dat je elkaar nog terugziet.`,
    },
    {
      kind: 'choice',
      question: 'Wanneer is samenwerken in een herhaald spel het meest waarschijnlijk?',
      options: [
        { text: 'Als je verwacht elkaar nog vaak terug te zien, zonder vast einde', correct: true, why: 'Dan kan verraad later nog worden terugbetaald, en loont samenwerken.' },
        { text: 'Als iedereen weet dat dit de laatste ronde is', why: 'In de laatste ronde is het gewoon weer een los gevangenendilemma: verraden is dominant.' },
        { text: 'Als je elkaar maar één keer ontmoet', why: 'Dan is het een los gevangenendilemma, en daar is verraden dominant.' },
      ],
      explain: 'Dit heet ook wel de schaduw van de toekomst: hoe langer die schaduw, hoe meer samenwerking loont.',
    },
    {
      kind: 'code',
      title: 'Leer om leer',
      body: 'Schrijf `leer_om_leer(tegen)`. `tegen` is de lijst met eerdere zetten van de tegenstander, zoals `[\'S\', \'V\']`. Begin met `\'S\'`; doe daarna wat de tegenstander de vorige ronde deed. De functie `speel` is al af.',
      lang: 'python',
      starter: `PUNTEN = {('S', 'S'): (3, 3), ('S', 'V'): (0, 5), ('V', 'S'): (5, 0), ('V', 'V'): (1, 1)}

def altijd_verraden(tegen):
    return 'V'

def leer_om_leer(tegen):
    # tegen: de eerdere zetten van de tegenstander
    return 'S'

def speel(a, b, rondes):
    zetten_a, zetten_b = [], []
    punten_a, punten_b = 0, 0
    for r in range(rondes):
        x = a(zetten_b)
        y = b(zetten_a)
        zetten_a.append(x)
        zetten_b.append(y)
        punten_a += PUNTEN[(x, y)][0]
        punten_b += PUNTEN[(x, y)][1]
    return (punten_a, punten_b)

print(speel(leer_om_leer, altijd_verraden, 10))
`,
      solution: `PUNTEN = {('S', 'S'): (3, 3), ('S', 'V'): (0, 5), ('V', 'S'): (5, 0), ('V', 'V'): (1, 1)}

def altijd_verraden(tegen):
    return 'V'

def leer_om_leer(tegen):
    if len(tegen) == 0:
        return 'S'
    return tegen[-1]

def speel(a, b, rondes):
    zetten_a, zetten_b = [], []
    punten_a, punten_b = 0, 0
    for r in range(rondes):
        x = a(zetten_b)
        y = b(zetten_a)
        zetten_a.append(x)
        zetten_b.append(y)
        punten_a += PUNTEN[(x, y)][0]
        punten_b += PUNTEN[(x, y)][1]
    return (punten_a, punten_b)

print(speel(leer_om_leer, altijd_verraden, 10))
`,
      tests: [
        { name: 'begint met samenwerken', code: "assert_equal(leer_om_leer([]), 'S')" },
        { name: 'kopieert de vorige zet', code: "assert_equal(leer_om_leer(['S', 'V']), 'V')\nassert_equal(leer_om_leer(['V', 'S']), 'S')" },
        { name: 'tegen altijd verraden', code: 'assert_equal(speel(leer_om_leer, altijd_verraden, 10), (9, 14))' },
        { name: 'tegen zichzelf', code: 'assert_equal(speel(leer_om_leer, leer_om_leer, 10), (30, 30))' },
      ],
      hint: 'Is `tegen` leeg, geef dan `\'S\'`. Anders is `tegen[-1]` de laatste zet van de tegenstander.',
      explain: 'Drie regels code, en toch de winnaar van het beroemdste toernooi uit de speltheorie.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- In een **herhaald spel** kan verraad later worden terugbetaald. Daardoor kan samenwerken lonen.
- **Leer om leer**: begin vriendelijk, doe daarna wat de ander deed.
- Goede strategieën zijn vriendelijk, slaan terug, vergeven en zijn duidelijk.
- Samenwerking groeit als er geen vast einde is.`,
    },
  ],
};

const veiling: Lesson = {
  id: 'sp-veiling',
  title: 'Veilingen',
  summary: 'Waarom je in een tweedeprijsveiling gewoon je echte waarde biedt.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Soorten veilingen',
      body: `Een veiling is ook een spel: wat jij moet bieden, hangt af van wat anderen bieden. Er zijn veel soorten:

- **Engelse veiling**: de prijs gaat omhoog tot er nog één bieder over is.
- **Veilingklok**: de prijs zakt tot iemand op de knop drukt, zoals bij de bloemenveiling.
- **Verzegeld bod**: iedereen schrijft één bod op, zonder de andere biedingen te zien.`,
    },
    {
      kind: 'learn',
      title: 'De tweedeprijsveiling',
      body: `Bij een **tweedeprijsveiling** schrijft iedereen één bod op. Het hoogste bod wint, maar de winnaar betaalt het **op een na hoogste** bod.

Dat klinkt vreemd, maar het heeft een bijzondere eigenschap. De econoom William Vickrey beschreef haar in 1961 en kreeg in 1996 de Nobelprijs voor economie.`,
    },
    {
      kind: 'input',
      question: 'Drie bieders bieden €$70$, €$50$ en €$60$. Hoeveel betaalt de winnaar bij een tweedeprijsveiling?',
      mode: 'number',
      answer: 60,
      unit: '€',
      explain: 'Wie €$70$ bood wint, en betaalt het tweede bod: €$60$.',
    },
    {
      kind: 'learn',
      title: 'Wat moet je bieden?',
      body: `Jij vindt een schilderij €$60$ waard. Je kent de andere biedingen niet. De figuur laat je winst zien voor elk mogelijk hoogste bod van de anderen. De stippellijn is je winst als je precies €$60$ biedt.

Probeer een bod boven en een bod onder de €$60$.`,
      widget: { type: 'veiling', props: { kind0: 'tweede' } },
    },
    {
      kind: 'choice',
      question: 'Je biedt €$80$ terwijl je het schilderij €$60$ waard vindt. Wanneer pakt dat slecht uit?',
      options: [
        { text: 'Als het hoogste andere bod tussen €$60$ en €$80$ ligt', correct: true, why: 'Dan win je, maar betaal je meer dan het je waard is: verlies.' },
        { text: 'Als het hoogste andere bod onder de €$60$ ligt', why: 'Dan win je en betaal je dat lagere bod, precies zoals bij een bod van €$60$.' },
        { text: 'Als het hoogste andere bod boven de €$80$ ligt', why: 'Dan verlies je, net als bij een bod van €$60$. Geen verschil.' },
      ],
      explain: 'Hoger bieden verandert alleen iets in het rode gebied, en daar verlies je geld.',
    },
    {
      kind: 'choice',
      question: 'En als je €$40$ biedt?',
      options: [
        { text: 'Dan mis je soms een veiling waarop je winst had gemaakt', correct: true, why: 'Ligt het hoogste andere bod tussen €$40$ en €$60$, dan had een eerlijk bod gewonnen met winst.' },
        { text: 'Dan betaal je minder als je wint', why: 'Je betaalt het bod van een ander, niet je eigen bod. Als je wint, betaal je hetzelfde als met een bod van €$60$.' },
        { text: 'Dat is altijd beter', why: 'Het is nooit beter: of het maakt niets uit, of je loopt winst mis.' },
      ],
      explain: 'Wat je betaalt, hangt niet van je eigen bod af. Je bod bepaalt alleen of je wint.',
    },
    {
      kind: 'learn',
      title: 'Eerlijk bieden is dominant',
      body: `In een tweedeprijsveiling is **je echte waarde bieden** nooit slechter dan iets anders, wat de anderen ook doen. Het is een dominante strategie, net als verraden in het gevangenendilemma, maar nu met een goede uitkomst: je hoeft niet te gokken wat anderen doen.

Bij de **eersteprijsveiling** betaalt de winnaar het eigen bod. Kies dat in de figuur: wie dan precies de eigen waarde biedt, maakt nooit winst.`,
      widget: { type: 'veiling', props: { kind0: 'eerste' } },
    },
    {
      kind: 'input',
      question: 'Eersteprijsveiling: je vindt het €$60$ waard, je biedt €$45$ en je wint. Hoeveel winst maak je?',
      mode: 'number',
      answer: 15,
      unit: '€',
      explain: 'Je betaalt je eigen bod: $60 - 45 = 15$ euro winst.',
    },
    {
      kind: 'choice',
      question: 'Bij een Engelse veiling gaat de prijs omhoog tot er nog één bieder over is. Ongeveer welke prijs betaalt de winnaar?',
      options: [
        { text: 'De waarde van de bieder die als laatste afhaakte', correct: true, why: 'De winnaar hoeft maar net boven de tweede bieder uit te komen, net als bij een tweedeprijsveiling.' },
        { text: 'De eigen waarde van de winnaar', why: 'Zodra de laatste concurrent afhaakt, stopt het bieden. De winnaar betaalt meestal minder dan de eigen waarde.' },
        { text: 'Het gemiddelde van alle waarden', why: 'Het bieden stopt bij de op een na hoogste waarde, niet bij een gemiddelde.' },
      ],
      explain: 'Daarom lijkt de Engelse veiling op een tweedeprijsveiling. Automatisch meebieden op veilingsites, met een maximumbedrag, werkt ongeveer zo.',
    },
    {
      kind: 'choice',
      question: 'Op welke veiling lijkt de veilingklok het meest?',
      options: [
        { text: 'De eersteprijsveiling', correct: true, why: 'Wie als eerste drukt, wint en betaalt de prijs op dat moment: het eigen "bod". Je moet dus kiezen bij welke prijs je drukt, zonder anderen te zien.' },
        { text: 'De tweedeprijsveiling', why: 'Bij de klok betaal je de prijs waarbij jij drukt, niet die van een ander.' },
        { text: 'De Engelse veiling', why: 'Bij de klok zie je niet hoe ver anderen zouden gaan: zodra iemand drukt, is het voorbij.' },
      ],
      explain: 'Wiskundig zijn de veilingklok en de eersteprijsveiling hetzelfde spel.',
    },
    {
      kind: 'code',
      title: 'Wie wint, wat betaalt die?',
      body: 'Schrijf `tweede_prijs(biedingen)`. `biedingen` is een dictionary van naam naar bod. Geef `(winnaar, prijs)` terug: de naam met het hoogste bod, en het op een na hoogste bod.',
      lang: 'python',
      starter: `def tweede_prijs(biedingen):
    bedragen = sorted(biedingen.values(), reverse=True)
    hoogste = bedragen[0]
    for naam in biedingen:
        if biedingen[naam] == hoogste:
            return (naam, hoogste)   # dit is nog een eersteprijsveiling

print(tweede_prijs({'An': 70, 'Bo': 50, 'Cas': 60}))
`,
      solution: `def tweede_prijs(biedingen):
    bedragen = sorted(biedingen.values(), reverse=True)
    hoogste = bedragen[0]
    tweede = bedragen[1]
    for naam in biedingen:
        if biedingen[naam] == hoogste:
            return (naam, tweede)

print(tweede_prijs({'An': 70, 'Bo': 50, 'Cas': 60}))
`,
      tests: [
        { name: 'drie bieders', code: "assert_equal(tweede_prijs({'An': 70, 'Bo': 50, 'Cas': 60}), ('An', 60))" },
        { name: 'twee bieders', code: "assert_equal(tweede_prijs({'Dirk': 30, 'Eva': 45}), ('Eva', 30))" },
        { name: 'vier bieders', code: "assert_equal(tweede_prijs({'Fien': 10, 'Gijs': 99, 'Hans': 98, 'Ilse': 1}), ('Gijs', 98))" },
      ],
      hint: '`bedragen[1]` is het op een na hoogste bod.',
      explain: 'Eén regel verschil met een eersteprijsveiling, en toch een heel ander spel: nu loont eerlijk bieden.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Tweedeprijsveiling**: het hoogste bod wint en betaalt het op een na hoogste bod.
- Daar is **je echte waarde bieden** een dominante strategie.
- Bij een **eersteprijsveiling** of veilingklok bied je beter iets onder je waarde.
- Een Engelse veiling eindigt ongeveer bij de waarde van de op een na hoogste bieder.`,
    },
  ],
};

const stemmen: Lesson = {
  id: 'sp-stemmen',
  title: 'Eerlijk stemmen',
  summary: 'De stelling van Arrow: geen rangschikkend stemsysteem voldoet aan alle redelijke eisen.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Negentien kiezers',
      body: `Een club van $19$ leden kiest een voorzitter uit drie kandidaten: A, B en C. Elk lid zet de kandidaten op volgorde. Er zijn drie groepen:

- $8$ leden: A > B > C
- $4$ leden: B > C > A
- $7$ leden: C > B > A

"A > B > C" betekent: het liefst A, dan B, dan C. Wie wint? Dat hangt af van de **methode**.`,
      widget: { type: 'stemmen', props: { profile0: 'drie' } },
    },
    {
      kind: 'input',
      question: 'Bij **meeste stemmen** telt alleen ieders eerste keus. Wie wint?',
      mode: 'text',
      answer: ['A'],
      placeholder: 'A, B of C',
      explain: 'A heeft $8$ eerste plaatsen, C $7$ en B $4$.',
    },
    {
      kind: 'learn',
      title: 'Een tweede ronde',
      body: `Bij een **tweede ronde** gaan de twee kandidaten met de meeste eerste plaatsen door: A en C. Dan kiest iedereen tussen die twee.

De $4$ leden van groep B zetten C boven A. Dus wint C met $7 + 4 = 11$ tegen $8$.`,
    },
    {
      kind: 'order',
      question: 'Zet de stappen van een verkiezing met tweede ronde in volgorde.',
      items: [
        'Tel voor elke kandidaat de eerste plaatsen',
        'Houd de twee kandidaten met de meeste eerste plaatsen over',
        'Laat iedereen kiezen tussen die twee',
        'Wie in de tweede ronde de meeste stemmen krijgt, wint',
      ],
      explain: 'Zo werken bijvoorbeeld de presidentsverkiezingen in Frankrijk, als niemand in de eerste ronde een meerderheid haalt.',
    },
    {
      kind: 'learn',
      title: 'Punten geven',
      body: `Bij de **Borda-telling**, genoemd naar de Franse wiskundige Jean-Charles de Borda (1770), krijgt een kandidaat $2$ punten voor elke eerste plaats, $1$ voor elke tweede en $0$ voor elke derde.

A krijgt $8 \\cdot 2 = 16$ punten en C krijgt $4 \\cdot 1 + 7 \\cdot 2 = 18$.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel Borda-punten krijgt B?',
      mode: 'number',
      answer: 23,
      hint: 'B staat bij $8$ leden tweede, bij $4$ eerste en bij $7$ tweede.',
      explain: '$8 \\cdot 1 + 4 \\cdot 2 + 7 \\cdot 1 = 23$. B wint de Borda-telling.',
    },
    {
      kind: 'learn',
      title: 'Een tegen een',
      body: `Je kunt ook elk paar kandidaten apart vergelijken. B tegen A: $11$ leden zetten B hoger, $8$ A. B tegen C: $12$ tegen $7$ voor B. B wint dus van **elke** andere kandidaat in een een-tegen-eengevecht.

Zo'n kandidaat heet een **Condorcet-winnaar**, naar de Franse wiskundige Nicolas de Condorcet (1785).`,
    },
    {
      kind: 'choice',
      question: 'Welke methodes kiezen hier **niet** de Condorcet-winnaar B?',
      multi: true,
      options: [
        { text: 'Meeste stemmen', correct: true, why: 'Die kiest A, terwijl B één op één van A wint.' },
        { text: 'Tweede ronde', correct: true, why: 'Die kiest C. B haalde de tweede ronde niet eens, terwijl B van C wint.' },
        { text: 'Borda-telling', why: 'Die kiest juist B, met $23$ punten.' },
      ],
      explain: 'Dezelfde kiezers, drie methodes, drie verschillende winnaars.',
    },
    {
      kind: 'input',
      question: 'Bij meeste stemmen wint A. Nu trekt B zich terug, met maar $4$ eerste plaatsen. Wie wint bij meeste stemmen?',
      mode: 'text',
      answer: ['C'],
      placeholder: 'A of C',
      hint: 'De $4$ leden van groep B stemmen nu op hun tweede keus.',
      explain: 'Groep B stemt nu op C: C krijgt $7 + 4 = 11$ stemmen tegen $8$ voor A. Een kansloze kandidaat bepaalde wie er won.',
    },
    {
      kind: 'learn',
      title: 'Een kringloop',
      body: `Het kan nog vreemder. Kies in de figuur "kringloop": $5$ leden A > B > C, $4$ leden B > C > A en $3$ leden C > A > B.

Dan wint A van B ($8$ tegen $4$), B van C ($9$ tegen $3$) en C van A ($7$ tegen $5$). De groep als geheel heeft geen duidelijke voorkeur: het gaat rond. Dit heet de **paradox van Condorcet**.`,
      widget: { type: 'stemmen', props: { profile0: 'kringloop' } },
    },
    {
      kind: 'choice',
      question: 'Wie is in de kringloop de Condorcet-winnaar?',
      options: [
        { text: 'Niemand', correct: true, why: 'Elke kandidaat verliest van een andere kandidaat.' },
        { text: 'A', why: 'A wint van B, maar verliest van C: $5$ tegen $7$.' },
        { text: 'B', why: 'B wint van C, maar verliest van A: $4$ tegen $8$.' },
      ],
      explain: 'Ook al heeft elk lid een duidelijke volgorde, de groep heeft er geen.',
    },
    {
      kind: 'learn',
      title: 'De stelling van Arrow',
      body: `De econoom Kenneth Arrow bewees in 1951 dat dit soort problemen niet op te lossen zijn. Bij drie of meer kandidaten bestaat er geen stemmethode op basis van rangordes die altijd aan deze drie eisen voldoet:

1. Zet iedereen X boven Y, dan zet de uitkomst X ook boven Y.
2. Of de uitkomst X boven Y zet, hangt alleen af van hoe de kiezers X en Y rangschikken, niet van een derde kandidaat.
3. Er is geen dictator: niet één kiezer die altijd de uitkomst bepaalt.

Arrow kreeg in 1972 de Nobelprijs voor economie.`,
    },
    {
      kind: 'choice',
      question: 'Welke eis schendt "meeste stemmen" in het voorbeeld waarin B zich terugtrok?',
      options: [
        { text: 'Eis 2: kandidaat B veranderde de uitslag tussen A en C', correct: true, why: 'Niemand veranderde van mening over A en C, maar zonder B won C in plaats van A.' },
        { text: 'Eis 1: iedereen zette A boven C', why: 'Dat is niet zo: $11$ leden zetten C boven A.' },
        { text: 'Eis 3: er was een dictator', why: 'Geen enkel lid bepaalde als enige de uitslag.' },
      ],
      explain: 'Zo’n kandidaat die zelf kansloos is maar de uitslag verandert, heet een spoiler.',
    },
    {
      kind: 'code',
      title: 'De Borda-telling',
      body: 'Schrijf `borda(groepen)`. Elke groep is een paar `(aantal, volgorde)`. Bij $k$ kandidaten krijgt de eerste plek $k - 1$ punten, de tweede $k - 2$, enzovoort, de laatste $0$. Geef een dictionary van kandidaat naar punten.',
      lang: 'python',
      starter: `def borda(groepen):
    punten = {}
    for aantal, volgorde in groepen:
        for kandidaat in volgorde:
            punten[kandidaat] = punten.get(kandidaat, 0)
        # telt nu alleen de eerste plaatsen
        punten[volgorde[0]] = punten[volgorde[0]] + aantal
    return punten

print(borda([(8, ['A', 'B', 'C']), (4, ['B', 'C', 'A']), (7, ['C', 'B', 'A'])]))
`,
      solution: `def borda(groepen):
    punten = {}
    for aantal, volgorde in groepen:
        k = len(volgorde)
        for plek in range(k):
            kandidaat = volgorde[plek]
            punten[kandidaat] = punten.get(kandidaat, 0) + aantal * (k - 1 - plek)
    return punten

print(borda([(8, ['A', 'B', 'C']), (4, ['B', 'C', 'A']), (7, ['C', 'B', 'A'])]))
`,
      tests: [
        { name: 'de club van 19', code: "assert_equal(borda([(8, ['A', 'B', 'C']), (4, ['B', 'C', 'A']), (7, ['C', 'B', 'A'])]), {'A': 16, 'B': 23, 'C': 18})" },
        { name: 'vier kandidaten', code: "assert_equal(borda([(3, ['W', 'X', 'Y', 'Z']), (2, ['Z', 'Y', 'X', 'W'])]), {'W': 9, 'X': 8, 'Y': 7, 'Z': 6})" },
        { name: 'één kiezer, twee kandidaten', code: "assert_equal(borda([(1, ['P', 'Q'])]), {'P': 1, 'Q': 0})" },
      ],
      hint: 'Loop met `plek` over `range(k)`. De kandidaat op `plek` krijgt `aantal * (k - 1 - plek)` punten erbij.',
      explain: 'Met deze functie kun je elk voorbeeld uit de les narekenen, ook met meer kandidaten.',
    },
    {
      kind: 'learn',
      title: 'Wat je nu kunt',
      body: `| idee | waar |
|---|---|
| dominante strategie | gevangenendilemma, veilingen |
| Nash-evenwicht | restaurants, lafaard |
| gemengde strategie | strafschop, steen-papier-schaar |
| herhaling en vertrouwen | leer om leer |
| geen perfecte stemmethode | Condorcet, Arrow |

Overal waar beslissingen van elkaar afhangen, van prijzen tot klimaatafspraken, zie je deze patronen terug.`,
    },
  ],
};

export const speltheorie: Course = {
  id: 'speltheorie',
  track: 'wiskunde',
  title: 'Speltheorie en strategie',
  tagline: 'De wiskunde van beslissingen als de uitkomst ook van anderen afhangt.',
  description: 'Als jouw beste keuze afhangt van wat een ander doet, en andersom, heb je speltheorie nodig. Je ontdekt waarom twee verstandige spelers samen slecht kunnen uitkomen, wat een Nash-evenwicht is, waarom onvoorspelbaar zijn soms de beste strategie is, hoe samenwerking ontstaat als je elkaar vaker treft en waarom geen stemsysteem volmaakt is.',
  level: 'midden',
  art: 'payoff',
  prereq: ['kansrekening'],
  lessons: [dilemma, nash, gemengd, herhaald, veiling, stemmen],
};
