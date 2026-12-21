import type { Course, Lesson } from '../../types';

// Oneindige reeksen en Fourier: één idee per stap, eerst een voorbeeld, dan de formule.

const meetkundig: Lesson = {
  id: 're-meetkundig',
  title: 'Oneindig optellen',
  summary: 'Hoe oneindig veel getallen samen een gewoon getal opleveren: meetkundige reeksen en $0{,}999\\ldots = 1$.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Steeds de helft',
      body: `Je loopt naar een deur op $1$ meter afstand. Eerst loop je de helft: $\\tfrac12$ meter. Dan de helft van wat overblijft: $\\tfrac14$ meter. Dan weer de helft: $\\tfrac18$ meter. Enzovoort.

Dat zijn oneindig veel stukjes. De Griekse filosoof Zeno vroeg zich al af: kom je zo ooit aan?

$$\\frac12 + \\frac14 + \\frac18 + \\frac1{16} + \\cdots = \\;?$$`,
    },
    {
      kind: 'input',
      question: 'Hoe ver ben je na drie stukjes, $\\tfrac12 + \\tfrac14 + \\tfrac18$?',
      mode: 'number',
      answer: '7/8',
      unit: 'meter',
      explain: '$\\tfrac48 + \\tfrac28 + \\tfrac18 = \\tfrac78$. Er blijft precies $\\tfrac18$ meter over, en het volgende stukje is de helft daarvan.',
    },
    {
      kind: 'learn',
      title: 'Deelsommen',
      body: `Tel steeds één stukje meer op. Zo krijg je de **deelsommen**:

$$\\tfrac12,\\quad \\tfrac34,\\quad \\tfrac78,\\quad \\tfrac{15}{16},\\quad \\ldots$$

Na $n$ stukjes ontbreekt er nog precies $\\tfrac{1}{2^n}$ aan $1$. Dat tekort wordt zo klein als je maar wilt.

Daarom spreken we af: de **som** van een oneindige reeks is het getal waar de deelsommen naartoe gaan, hun limiet. Hier is dat $1$. Je komt dus wel aan.`,
    },
    {
      kind: 'choice',
      question: 'Hoeveel ontbreekt er na $10$ stukjes nog aan de $1$ meter?',
      options: [
        { text: '$\\tfrac{1}{1024}$ meter', correct: true, why: '$2^{10} = 1024$. Dat is ongeveer een millimeter.' },
        { text: '$\\tfrac{1}{10}$ meter', why: 'Het tekort neemt niet af met een vaste stap: het halveert bij elk stukje.' },
        { text: '$\\tfrac{1}{20}$ meter', why: 'Na $n$ stukjes is het tekort $\\tfrac{1}{2^n}$, niet $\\tfrac{1}{2n}$.' },
      ],
      explain: 'Na $20$ stukjes is het tekort al kleiner dan een duizendste millimeter. De deelsommen komen willekeurig dicht bij $1$.',
    },
    {
      kind: 'learn',
      title: 'Meetkundige reeksen',
      body: `In $\\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots$ is elke term de helft van de vorige. Een reeks waarin je steeds met hetzelfde getal $r$ vermenigvuldigt, heet **meetkundig**. Het getal $r$ heet de **reden**.

- $1 + \\tfrac13 + \\tfrac19 + \\tfrac1{27} + \\cdots$ heeft $r = \\tfrac13$;
- $1 + 2 + 4 + 8 + \\cdots$ heeft $r = 2$;
- $1 - \\tfrac12 + \\tfrac14 - \\tfrac18 + \\cdots$ heeft $r = -\\tfrac12$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de reden $r$ van $5 + 1 + \\tfrac15 + \\tfrac1{25} + \\cdots$?',
      mode: 'number',
      answer: '1/5',
      explain: 'Elke term is $\\tfrac15$ van de vorige: $5 \\cdot \\tfrac15 = 1$, $1 \\cdot \\tfrac15 = \\tfrac15$, enzovoort. Je vindt $r$ door een term te delen door de term ervoor.',
    },
    {
      kind: 'learn',
      title: 'De schuiftruc',
      body: `Noem de som $S = 1 + r + r^2 + r^3 + \\cdots$ en vermenigvuldig alles met $r$:

$$rS = r + r^2 + r^3 + \\cdots$$

Dat is dezelfde rij, één plek opgeschoven. Trek de twee van elkaar af: alles valt weg behalve de $1$.

$$S - rS = 1, \\quad\\text{dus}\\quad S = \\frac{1}{1 - r}.$$

Controle met $r = \\tfrac12$: $1 + \\tfrac12 + \\tfrac14 + \\cdots = \\frac{1}{1/2} = 2$. Klopt: na de $1$ volgt de wandeling naar de deur, en die is samen ook $1$.`,
    },
    {
      kind: 'input',
      question: 'Bereken $1 + \\tfrac23 + \\left(\\tfrac23\\right)^2 + \\left(\\tfrac23\\right)^3 + \\cdots$',
      mode: 'number',
      answer: 3,
      explain: 'De reden is $r = \\tfrac23$, dus $S = \\dfrac{1}{1 - \\frac23} = \\dfrac{1}{\\frac13} = 3$.',
    },
    {
      kind: 'learn',
      title: 'Alleen als $r$ klein genoeg is',
      body: `Probeer de formule met $r = 2$: $1 + 2 + 4 + 8 + \\cdots = \\frac{1}{1 - 2} = -1$. Onzin! De deelsommen $1, 3, 7, 15, \\ldots$ groeien zonder grens.

De schuiftruc gaat ervan uit dat $S$ een gewoon getal is. Dat klopt alleen als de termen naar nul krimpen, dus als $r$ tussen $-1$ en $1$ ligt. Kort: $|r| < 1$.

In de figuur heet $r$ gewoon $x$. Grijs is $\\frac{1}{1-x}$, rood is $1 + x + \\cdots + x^n$. Schuif $n$ omhoog: tussen $-1$ en $1$ sluit rood steeds beter aan, daarbuiten niet.`,
      widget: { type: 'taylor', props: { fn: 'geo', n0: 4 } },
    },
    {
      kind: 'choice',
      question: 'Voor welke $r$ heeft $1 + r + r^2 + \\cdots$ een eindige som? Kies alle juiste.',
      multi: true,
      options: [
        { text: '$r = 0{,}9$', correct: true, why: 'Tussen $-1$ en $1$. De som is $\\frac{1}{0{,}1} = 10$.' },
        { text: '$r = -\\tfrac12$', correct: true, why: 'De termen wisselen van teken en krimpen. De som is $\\frac{1}{1{,}5} = \\tfrac23$.' },
        { text: '$r = 1$', why: '$1 + 1 + 1 + \\cdots$ groeit zonder grens.' },
        { text: '$r = 3$', why: 'De termen $1, 3, 9, 27, \\ldots$ worden steeds groter.' },
      ],
      explain: 'Een meetkundige reeks heeft een som precies als $|r| < 1$. Die som is dan $\\frac{1}{1 - r}$.',
    },
    {
      kind: 'learn',
      title: 'Beginnen met een ander getal',
      body: `Begint de reeks met $a$ in plaats van $1$, dan is elke term $a$ keer zo groot, en de som ook:

$$a + ar + ar^2 + \\cdots = \\frac{a}{1 - r}.$$

Neem nu $0{,}999\\ldots$, met oneindig veel negens. Dat is

$$\\frac{9}{10} + \\frac{9}{100} + \\frac{9}{1000} + \\cdots$$

met $a = \\tfrac{9}{10}$ en $r = \\tfrac{1}{10}$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de som $\\tfrac{9}{10} + \\tfrac{9}{100} + \\tfrac{9}{1000} + \\cdots$?',
      mode: 'number',
      answer: 1,
      explain: '$\\dfrac{9/10}{1 - 1/10} = \\dfrac{9/10}{9/10} = 1$. Dus $0{,}999\\ldots = 1$: niet "bijna", maar precies. Het zijn twee schrijfwijzen voor hetzelfde getal.',
    },
    {
      kind: 'learn',
      title: 'Repeterende breuken',
      body: `Zo wordt elk repeterend decimaal getal een breuk. Neem $0{,}272727\\ldots$:

$$\\frac{27}{100} + \\frac{27}{10\\,000} + \\frac{27}{1\\,000\\,000} + \\cdots$$

Hier is $a = \\tfrac{27}{100}$ en $r = \\tfrac{1}{100}$. De som is $\\dfrac{27/100}{99/100} = \\dfrac{27}{99}$.

Het patroon: het herhalende blok cijfers, boven evenveel negens.`,
    },
    {
      kind: 'input',
      question: 'Schrijf $0{,}272727\\ldots$ als breuk.',
      mode: 'number',
      answer: '3/11',
      placeholder: 'bijv. 5/7',
      explain: '$\\tfrac{27}{99}$. Deel teller en noemer door $9$ en je krijgt $\\tfrac{3}{11}$. Controle: $3 : 11 = 0{,}2727\\ldots$',
    },
    {
      kind: 'code',
      title: 'Van decimalen naar breuk',
      body: 'Schrijf `repeterend(blok)` die het getal $0{,}\\text{blok}\\,\\text{blok}\\,\\text{blok}\\ldots$ als exacte breuk teruggeeft. Gebruik `Fraction` uit Python: `Fraction(27, 99)` wordt vanzelf `Fraction(3, 11)`. Een blok van $k$ cijfers komt boven $k$ negens, en dat is $10^k - 1$.',
      lang: 'python',
      starter: `from fractions import Fraction

def repeterend(blok):
    # blok is tekst, bijvoorbeeld "27"
    return Fraction(0)
`,
      solution: `from fractions import Fraction

def repeterend(blok):
    # blok is tekst, bijvoorbeeld "27"
    return Fraction(int(blok), 10 ** len(blok) - 1)
`,
      tests: [
        { name: '0,272727… = 3/11', code: 'assert_equal(repeterend("27"), Fraction(3, 11))' },
        { name: '0,333… = 1/3', code: 'assert_equal(repeterend("3"), Fraction(1, 3))' },
        { name: '0,142857142857… = 1/7', code: 'assert_equal(repeterend("142857"), Fraction(1, 7))' },
        { name: '0,999… = 1', code: 'assert_equal(repeterend("9"), 1)' },
      ],
      hint: '`int(blok)` is de teller en `10 ** len(blok) - 1` de noemer.',
      explain: 'Elk getal waarvan de decimalen gaan herhalen is dus een breuk. Andersom heeft elke breuk decimalen die gaan herhalen. Getallen als $\\sqrt2$ en $\\pi$ herhalen daarom nooit.',
    },
  ],
};

const harmonisch: Lesson = {
  id: 're-harmonisch',
  title: 'Te traag krimpen',
  summary: 'Waarom $1 + \\tfrac12 + \\tfrac13 + \\cdots$ toch oneindig is, en hoe Euler $\\pi$ vond in een som van breuken.',
  minutes: 10,
  steps: [
    {
      kind: 'learn',
      title: 'Termen naar nul: genoeg?',
      body: `Bij een meetkundige reeks met $|r| < 1$ krimpen de termen naar nul, en is er een som. Is dat altijd zo? Neem de **harmonische reeks**:

$$1 + \\frac12 + \\frac13 + \\frac14 + \\frac15 + \\cdots$$

Ook hier worden de termen steeds kleiner. Maar krimpen ze snel genoeg?`,
    },
    {
      kind: 'choice',
      question: 'Wat denk je: heeft $1 + \\tfrac12 + \\tfrac13 + \\tfrac14 + \\cdots$ een eindige som?',
      options: [
        { text: 'Nee, de som wordt oneindig groot', correct: true, why: 'Klopt, al is het verrassend. Het bewijs volgt zo.' },
        { text: 'Ja, ongeveer $2$', why: 'Na vier termen zit je al boven $2$: $1 + 0{,}5 + 0{,}33 + 0{,}25 = 2{,}08$.' },
        { text: 'Ja, want de termen gaan naar nul', why: 'Dat is nodig voor een som, maar niet genoeg. Zo meteen zie je waarom.' },
      ],
      explain: 'Termen die naar nul gaan, zijn een voorwaarde voor een som. Maar ze moeten ook snel genoeg krimpen.',
    },
    {
      kind: 'learn',
      title: 'Groepjes van meer dan een half',
      body: `Zet de termen na $1 + \\tfrac12$ in groepjes die steeds twee keer zo lang worden:

$$\\begin{gathered} \\tfrac13 + \\tfrac14 \\;>\\; 2 \\cdot \\tfrac14 = \\tfrac12 \\\\ \\tfrac15 + \\tfrac16 + \\tfrac17 + \\tfrac18 \\;>\\; 4 \\cdot \\tfrac18 = \\tfrac12 \\end{gathered}$$

In elk groepje is elke term minstens zo groot als de laatste. Zo levert elk groepje meer dan een half op. Er zijn oneindig veel groepjes, dus de som groeit voorbij elke grens.

Dit bewijs is van Nicole Oresme, rond $1350$.`,
    },
    {
      kind: 'choice',
      question: 'Waarom is $\\tfrac19 + \\tfrac1{10} + \\cdots + \\tfrac1{16}$ groter dan $\\tfrac12$?',
      options: [
        { text: 'Het zijn $8$ termen die elk minstens $\\tfrac1{16}$ zijn', correct: true, why: '$8 \\cdot \\tfrac1{16} = \\tfrac12$, en de meeste termen zijn nog groter.' },
        { text: 'Omdat $\\tfrac19$ al groter is dan $\\tfrac12$', why: '$\\tfrac19 \\approx 0{,}11$: veel kleiner dan een half.' },
        { text: 'Omdat er oneindig veel termen in zitten', why: 'Dit groepje heeft er maar $8$: van $\\tfrac19$ tot en met $\\tfrac1{16}$.' },
      ],
      explain: 'Elk volgend groepje is twee keer zo lang, met termen die half zo groot zijn. Samen blijft dat steeds meer dan een half. De som groeit wel tergend traag: na een miljoen termen zit je pas rond $14{,}4$.',
    },
    {
      kind: 'learn',
      title: 'Kwadraten krimpen sneller',
      body: `Zet nu **kwadraten** in de noemer:

$$1 + \\frac14 + \\frac19 + \\frac1{16} + \\cdots$$

Deze termen krimpen veel sneller, en deze reeks heeft wél een som. Maar welke? De Italiaan Pietro Mengoli stelde de vraag in $1650$. Hij werd bekend als het **Bazelprobleem**.`,
    },
    {
      kind: 'input',
      question: 'Tel de eerste drie termen op: $1 + \\tfrac14 + \\tfrac19$. (Een breuk, of drie decimalen.)',
      mode: 'number',
      answer: '49/36',
      tolerance: 0.001,
      explain: '$\\tfrac{36}{36} + \\tfrac{9}{36} + \\tfrac{4}{36} = \\tfrac{49}{36} \\approx 1{,}361$. Alle andere termen samen leveren nog ongeveer $0{,}28$ op.',
    },
    {
      kind: 'learn',
      title: 'Euler vindt $\\pi$',
      body: `Pas in $1734$ vond Leonhard Euler het antwoord:

$$1 + \\frac14 + \\frac19 + \\frac1{16} + \\cdots = \\frac{\\pi^2}{6} \\approx 1{,}645.$$

Waarom zit $\\pi$, het getal van de cirkel, in een som van breuken? In de laatste les van deze cursus zie je een bewijs.

Een korte schrijfwijze voor zo'n som is $\\sum_{k=1}^{n} \\frac{1}{k^2}$: tel $\\frac{1}{k^2}$ op voor $k = 1, 2, \\ldots, n$.`,
    },
    {
      kind: 'choice',
      question: 'Wat betekent $\\sum_{k=1}^{3} \\frac{1}{k^2}$?',
      options: [
        { text: '$1 + \\tfrac14 + \\tfrac19$', correct: true, why: 'Vul $k = 1, 2, 3$ in en tel op.' },
        { text: '$\\tfrac19$', why: 'Dat is alleen de term voor $k = 3$. Het somteken telt alle termen van $k = 1$ tot $3$ op.' },
        { text: '$\\tfrac{3}{9}$', why: 'Je vult niet alleen $k = 3$ in. Elke $k$ van $1$ tot $3$ geeft een eigen term.' },
      ],
      explain: 'Het teken $\\Sigma$ is de Griekse hoofdletter S, van "som". Onder en boven staat van waar tot waar $k$ loopt.',
    },
    {
      kind: 'code',
      title: 'π uit breuken',
      body: 'Volgens Euler is $\\pi^2 = 6 \\cdot \\left(1 + \\tfrac14 + \\tfrac19 + \\cdots\\right)$. Schrijf `pi_bazel(n)` die $\\pi$ schat met de eerste $n$ termen: $\\pi \\approx \\sqrt{6 \\sum_{k=1}^{n} \\frac{1}{k^2}}$.',
      lang: 'python',
      starter: `import math

def pi_bazel(n):
    return 3
`,
      solution: `import math

def pi_bazel(n):
    som = sum(1 / k**2 for k in range(1, n + 1))
    return math.sqrt(6 * som)
`,
      tests: [
        { name: 'π op drie decimalen met 10 000 termen', code: 'assert abs(pi_bazel(10000) - math.pi) < 1e-3' },
        { name: 'meer termen is beter', code: 'assert abs(pi_bazel(1000) - math.pi) > abs(pi_bazel(100000) - math.pi)' },
        { name: 'één term geeft √6', code: 'assert abs(pi_bazel(1) - math.sqrt(6)) < 1e-12' },
      ],
      hint: '`sum(1 / k**2 for k in range(1, n + 1))` telt de eerste $n$ termen op. `math.sqrt` trekt de wortel.',
      explain: 'De Bazelreeks convergeert traag: na $n$ termen mist de som nog ongeveer $\\tfrac1n$. Voor $\\pi$ op honderd decimalen zijn er veel snellere reeksen, zoals die van Ramanujan, die per term ongeveer acht nieuwe cijfers oplevert.',
    },
  ],
};

const taylor: Lesson = {
  id: 're-taylor',
  title: 'Taylorreeksen',
  summary: 'Elke nette functie als oneindige veelterm, en waar dat ophoudt te werken.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Hoe rekent een rekenmachine?',
      body: `Een chip kan optellen en vermenigvuldigen. Maar hoe berekent hij $\\sin(0{,}1)$ of $e^{0{,}5}$?

Het idee: zoek een **veelterm**, zoals $1 + x + \\tfrac12 x^2$, die bijna dezelfde waarden geeft als de functie. Een veelterm uitrekenen kan met alleen optellen en vermenigvuldigen.`,
    },
    {
      kind: 'learn',
      title: 'Eerste poging: de raaklijn',
      body: `Dicht bij $0$ lijkt de grafiek van $\\sin x$ op de rechte lijn $y = x$: dat is de raaklijn in $0$. Dus voor kleine $x$ is $\\sin x \\approx x$.

In de figuur is grijs $\\sin x$ en rood de benadering. Graad $1$ is de raaklijn. Kijk hoe ver je kunt gaan voordat ze uit elkaar lopen.`,
      widget: { type: 'taylor', props: { fn: 'sin', n0: 1 } },
    },
    {
      kind: 'choice',
      question: 'Natuurkundigen gebruiken voor een slinger $\\sin\\theta \\approx \\theta$. Wanneer is dat een goede benadering?',
      options: [
        { text: 'Voor kleine hoeken, in radialen', correct: true, why: 'Bij $\\theta = 0{,}1$ is de fout ongeveer $0{,}00017$: minder dan $0{,}2\\%$.' },
        { text: 'Voor alle hoeken', why: 'Bij $\\theta = \\pi$ geeft de benadering $3{,}14$, terwijl $\\sin\\pi = 0$.' },
        { text: 'Alleen als de hoek in graden is', why: 'Juist in radialen: alleen dan is de helling van $\\sin$ in $0$ precies $1$.' },
      ],
      explain: 'Een raaklijn is alleen dicht bij het raakpunt een goede benadering. Voor meer nauwkeurigheid heb je kromming nodig.',
    },
    {
      kind: 'learn',
      title: 'Meer laten kloppen',
      body: `De raaklijn heeft in $0$ dezelfde **waarde** en dezelfde **helling** als de functie. Laat de veelterm ook dezelfde kromming hebben (de tweede afgeleide), en de derde afgeleide, enzovoort.

Dat lukt met deze keuze van coëfficiënten:

$$\\begin{aligned} f(x) \\approx\\; & f(0) + f'(0)\\,x \\\\ & + \\frac{f''(0)}{2!}x^2 + \\frac{f'''(0)}{3!}x^3 + \\cdots \\end{aligned}$$

Hier is $k! = 1 \\cdot 2 \\cdots k$, zodat $3! = 6$. Ga je oneindig ver door, dan heet het de **Taylorreeks** van $f$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $4!$?',
      mode: 'number',
      answer: 24,
      explain: '$4! = 1 \\cdot 2 \\cdot 3 \\cdot 4 = 24$. Faculteiten groeien heel snel: $10! = 3\\,628\\,800$.',
    },
    {
      kind: 'learn',
      title: 'De reeks van de sinus',
      body: `De afgeleiden van $\\sin$ draaien rond: $\\sin, \\cos, -\\sin, -\\cos, \\sin, \\ldots$ In $0$ geeft dat $0, 1, 0, -1, 0, 1, \\ldots$ De even termen vallen weg, en er blijft over:

$$\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!} + \\cdots$$

Verhoog de graad en zie de benadering zich steeds verder om de sinus wikkelen.`,
      widget: { type: 'taylor', props: { fn: 'sin', n0: 3 } },
    },
    {
      kind: 'input',
      question: 'Benader $\\sin(0{,}1)$ met de eerste twee termen, $x - \\frac{x^3}{6}$. Geef minstens zes decimalen.',
      mode: 'number',
      answer: '0.1 - 0.001/6',
      tolerance: 0.000001,
      explain: '$0{,}1 - 0{,}000166\\ldots = 0{,}0998333\\ldots$, terwijl $\\sin(0{,}1) = 0{,}0998334\\ldots$ Met twee termen is de fout al kleiner dan $10^{-7}$.',
    },
    {
      kind: 'learn',
      title: 'De reeks van $e^x$',
      body: `De afgeleide van $e^x$ is weer $e^x$. Alle afgeleiden zijn in $0$ dus gelijk aan $e^0 = 1$, en de Taylorreeks wordt:

$$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\frac{x^4}{4!} + \\cdots$$

Vul $x = 1$ in en je hebt een formule voor het getal $e$ zelf.`,
      widget: { type: 'taylor', props: { fn: 'exp', n0: 2 } },
    },
    {
      kind: 'input',
      question: 'Bereken de eerste vier termen voor $e$: $1 + 1 + \\tfrac12 + \\tfrac16$.',
      mode: 'number',
      answer: '8/3',
      explain: '$\\tfrac{6}{6} + \\tfrac{6}{6} + \\tfrac{3}{6} + \\tfrac{1}{6} = \\tfrac{16}{6} = \\tfrac83 \\approx 2{,}667$. De echte waarde is $e = 2{,}71828\\ldots$; met tien termen klopt hij al op zes decimalen.',
    },
    {
      kind: 'learn',
      title: 'Elke term uit de vorige',
      body: `Je hoeft niet elke keer een nieuwe faculteit uit te rekenen. Van de ene term naar de volgende is gewoon één vermenigvuldiging:

$$\\frac{x^{k}}{k!} \\cdot \\frac{x}{k+1} = \\frac{x^{k+1}}{(k+1)!}$$

Begin bij $1$ en vermenigvuldig steeds met $\\frac{x}{1}$, $\\frac{x}{2}$, $\\frac{x}{3}$, … Zo krijg je $1, x, \\frac{x^2}{2}, \\frac{x^3}{6}, \\ldots$`,
    },
    {
      kind: 'input',
      question: 'Voor $x = 1$ is de term $\\frac{1}{3!} = \\frac16$. Waarmee vermenigvuldig je die om de volgende term te krijgen?',
      mode: 'number',
      answer: '1/4',
      explain: 'Met $\\frac{x}{k+1} = \\frac14$. Dat geeft $\\frac{1}{24} = \\frac{1}{4!}$.',
    },
    {
      kind: 'code',
      title: 'Zelf $e^x$ uitrekenen',
      body: 'Schrijf `exp_reeks(x, n)` die de eerste `n` termen van de reeks van $e^x$ optelt. Maak elke term uit de vorige met "keer $\\frac{x}{k+1}$".',
      lang: 'python',
      starter: `import math

def exp_reeks(x, n):
    som, term = 0.0, 1.0
    for k in range(n):
        som += term
        # maak hier de volgende term
    return som
`,
      solution: `import math

def exp_reeks(x, n):
    som, term = 0.0, 1.0
    for k in range(n):
        som += term
        term *= x / (k + 1)
    return som
`,
      tests: [
        { name: 'e met 20 termen', code: 'assert abs(exp_reeks(1, 20) - math.e) < 1e-15' },
        { name: 'vier termen geven 8/3', code: 'assert abs(exp_reeks(1, 4) - 8 / 3) < 1e-12' },
        { name: 'e^−2', code: 'assert abs(exp_reeks(-2, 30) - math.exp(-2)) < 1e-12' },
      ],
      hint: 'Eén regel: `term *= x / (k + 1)`.',
      explain: 'Omdat $k!$ zo snel groeit, convergeert deze reeks razendsnel: twintig termen geven alle cijfers die een computer in een `float` kan bewaren.',
    },
    {
      kind: 'learn',
      title: 'Waar het misgaat',
      body: `Niet elke Taylorreeks klopt overal. De reeks van $\\ln(1 + x)$ is

$$\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$$

Die werkt alleen voor $x$ tussen $-1$ en $1$. Daarbuiten blazen de termen op, hoeveel je er ook neemt. Kies in de figuur een hoge graad en kijk naar $x = 2$.`,
      widget: { type: 'taylor', props: { fn: 'ln', n0: 5 } },
    },
    {
      kind: 'choice',
      question: 'Wat doen de deelsommen van de reeks van $\\ln(1+x)$ bij $x = 2$?',
      options: [
        { text: 'Ze springen steeds wilder op en neer', correct: true, why: 'De termen $\\frac{2^k}{k}$ worden steeds groter: $2, 0, 2{,}67, -1{,}33, 5{,}07, \\ldots$' },
        { text: 'Ze naderen langzaam $\\ln 3$', why: 'Dat zou mooi zijn, maar de termen groeien in plaats van te krimpen.' },
        { text: 'Ze worden allemaal $0$', why: 'Kijk naar de figuur: rood schiet bij $x = 2$ alle kanten op.' },
      ],
      explain: 'Elke Taylorreeks heeft een **convergentiestraal**: binnen die afstand van $0$ werkt hij, daarbuiten niet. Voor $\\ln(1 + x)$ is die straal $1$.',
    },
    {
      kind: 'learn',
      title: 'Een verborgen grens',
      body: `De functie $\\frac{1}{1 + x^2}$ is overal mooi glad. Toch werkt haar Taylorreeks alleen voor $|x| < 1$:

$$\\frac{1}{1 + x^2} = 1 - x^2 + x^4 - x^6 + \\cdots$$

Herken je die? Het is een meetkundige reeks, net als in de eerste les.`,
    },
    {
      kind: 'input',
      question: 'Wat is de reden $r$ van de reeks $1 - x^2 + x^4 - x^6 + \\cdots$?',
      mode: 'expr',
      vars: ['x'],
      answer: '-x^2',
      explain: 'Elke term is $-x^2$ keer de vorige. Een meetkundige reeks werkt alleen als $|r| < 1$, dus hier als $x^2 < 1$. Vandaar de grens bij $|x| = 1$. De diepere reden zie je pas met complexe getallen: voor $x = i$ is de noemer $1 + i^2 = 0$.',
    },
    {
      kind: 'code',
      title: 'Zelf de sinus uitrekenen',
      body: 'Schrijf `sin_reeks(x, n)` met de eerste `n` termen van $x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$. Ook hier maak je elke term uit de vorige: van $\\frac{x^{2k+1}}{(2k+1)!}$ naar de volgende is "keer $\\frac{-x^2}{(2k+2)(2k+3)}$".',
      lang: 'python',
      starter: `import math

def sin_reeks(x, n):
    som, term = 0.0, x
    for k in range(n):
        som += term
        # maak hier de volgende term
    return som
`,
      solution: `import math

def sin_reeks(x, n):
    som, term = 0.0, x
    for k in range(n):
        som += term
        term *= -x * x / ((2 * k + 2) * (2 * k + 3))
    return som
`,
      tests: [
        { name: 'twee termen voor sin(0,1)', code: 'assert abs(sin_reeks(0.1, 2) - (0.1 - 0.001 / 6)) < 1e-15' },
        { name: 'sin(1)', code: 'assert abs(sin_reeks(1, 10) - math.sin(1)) < 1e-12' },
        { name: 'sin(π) ≈ 0', code: 'assert abs(sin_reeks(math.pi, 20)) < 1e-9' },
      ],
      hint: 'Het teken wisselt en de macht gaat met twee omhoog: `term *= -x * x / ((2 * k + 2) * (2 * k + 3))`.',
      explain: 'Voor grote $x$ is dit gevaarlijk: $\\sin(100)$ via de reeks telt termen van ongeveer $10^{42}$ op die elkaar bijna opheffen. Echte bibliotheken brengen $x$ eerst terug naar een klein interval rond $0$ en gebruiken daar een kort polynoom.',
    },
  ],
};

const fourier: Lesson = {
  id: 're-fourier',
  title: 'Fourierreeksen',
  summary: 'Elke periodieke golf als som van zuivere tonen, van muziek tot jpeg.',
  minutes: 18,
  steps: [
    {
      kind: 'learn',
      title: 'Geluid is een golf',
      body: `Een stemvork maakt een zuivere toon: een sinusgolf. Een viool of een stem klinkt voller, omdat er veel tonen tegelijk klinken: de grondtoon plus tonen van $2$, $3$, $4$, … keer die frequentie.

In $1807$ beweerde Joseph Fourier iets wat veel tijdgenoten niet geloofden: **elke** golf die zich herhaalt, zelfs een met hoeken en sprongen, is een som van sinussen en cosinussen.`,
    },
    {
      kind: 'learn',
      title: 'Een blokgolf bouwen',
      body: `Een **blokgolf** springt heen en weer tussen $-1$ en $1$. Volgens Fourier is ze

$$\\frac4\\pi\\left(\\sin x + \\frac{\\sin 3x}{3} + \\frac{\\sin 5x}{5} + \\cdots\\right).$$

Begin met één term en voeg er steeds één toe. Gladde golven samen maken een hoekige vorm.`,
      widget: { type: 'fourier', props: { wave: 'square', n0: 1 } },
    },
    {
      kind: 'choice',
      question: 'Welke tonen zitten in de blokgolf?',
      options: [
        { text: 'Alleen oneven veelvouden: $\\sin x$, $\\sin 3x$, $\\sin 5x$, …', correct: true, why: 'De even tonen $\\sin 2x$, $\\sin 4x$, … ontbreken.' },
        { text: 'Alle veelvouden: $\\sin x$, $\\sin 2x$, $\\sin 3x$, …', why: 'Kijk nog eens naar de formule: na $\\sin x$ komt $\\sin 3x$.' },
        { text: 'Alleen $\\sin x$', why: 'Eén sinus is rond, geen blok. Je hebt er oneindig veel nodig.' },
      ],
      explain: 'Dat de even tonen ontbreken, geeft een blokgolf haar holle, "klarinetachtige" klank.',
    },
    {
      kind: 'input',
      question: 'Wat is de coëfficiënt van $\\sin 5x$ in de blokgolf? (Drie decimalen.)',
      mode: 'number',
      answer: '4/(5*pi)',
      tolerance: 0.001,
      explain: '$\\dfrac{4}{\\pi} \\cdot \\dfrac15 = \\dfrac{4}{5\\pi} \\approx 0{,}255$. De coëfficiënten nemen af als $\\tfrac1n$: hoge tonen dragen steeds minder bij.',
    },
    {
      kind: 'choice',
      title: 'Kijk bij de sprong',
      question: 'Voeg veel termen toe en kijk naar de sprong. Wat zie je?',
      options: [
        { text: 'Er blijft een piekje van ongeveer $9\\%$ van de sprong; het wordt alleen smaller', correct: true, why: 'Dit is het **Gibbs-verschijnsel**. Het piekje verdwijnt nooit helemaal.' },
        { text: 'Het piekje verdwijnt geleidelijk', why: 'Het wordt smaller, maar niet lager. Probeer veel termen.' },
        { text: 'De som wordt bij de sprong oneindig groot', why: 'Nee: bij veel termen ligt de top steeds rond $1{,}18$.' },
      ],
      explain: 'Je ziet het Gibbs-verschijnsel als "ringen" rond scherpe randen in sterk samengeperste jpeg-foto\'s.',
      widget: { type: 'fourier', props: { wave: 'square', n0: 15 } },
    },
    {
      kind: 'learn',
      title: 'Loodrecht, voor functies',
      body: `Hoe vind je de coëfficiënten? Met een idee uit de vectoren. Daar is een coördinaat de **projectie** op een as, met het inproduct. Bij functies doe je hetzelfde met een integraal:

$$\\langle f, g \\rangle = \\int_{-\\pi}^{\\pi} f(x)\\,g(x)\\,dx.$$

Neem $f = \\sin x$ en $g = \\sin 2x$. Hun product ligt even vaak boven als onder nul, dus de integraal is $0$. We zeggen: $\\sin x$ en $\\sin 2x$ staan **loodrecht** op elkaar.`,
      widget: { type: 'plot', props: { fns: ['sin(x)*sin(2*x)'], x: [-3.3, 3.3], y: [-1.2, 1.2], piTicks: true, caption: 'Het product sin x · sin 2x: de stukken boven en onder nul heffen elkaar op.' } },
    },
    {
      kind: 'input',
      question: 'Wat is $\\int_{-\\pi}^{\\pi} \\sin x \\,\\sin 3x\\,dx$?',
      mode: 'number',
      answer: 0,
      explain: 'Voor verschillende $m$ en $n$ is $\\int_{-\\pi}^{\\pi} \\sin mx \\sin nx\\,dx = 0$. Alle tonen staan loodrecht op elkaar: een assenstelsel met oneindig veel assen.',
    },
    {
      kind: 'learn',
      title: 'Coëfficiënt = projectie',
      body: `Omdat de tonen loodrecht op elkaar staan, vind je elke coëfficiënt los van de andere, net als een coördinaat:

$$b_n = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x) \\sin nx\\,dx.$$

Hieronder de **zaagtand**: de lijn $f(x) = x$ op $(-\\pi, \\pi)$, steeds herhaald en verticaal verkleind. Voeg tonen toe en zie hem ontstaan.`,
      widget: { type: 'fourier', props: { wave: 'saw', n0: 5 } },
    },
    {
      kind: 'learn',
      title: 'Symmetrie scheelt werk',
      body: `Een functie is **oneven** als $f(-x) = -f(x)$, zoals $\\sin x$ en $x$. Ze is **even** als $f(-x) = f(x)$, zoals $\\cos x$ en $x^2$.

Een oneven functie keer een even functie is oneven. En de integraal van een oneven functie van $-\\pi$ tot $\\pi$ is $0$: links en rechts heffen elkaar op.`,
    },
    {
      kind: 'choice',
      question: 'De zaagtand $f(x) = x$ is oneven. Welke coëfficiënten zijn nul?',
      options: [
        { text: 'Alle $a_n$, die bij de cosinussen', correct: true, why: '$x \\cos nx$ is oneven, dus de integraal is nul. Een oneven functie bestaat alleen uit sinussen.' },
        { text: 'Alle $b_n$, die bij de sinussen', why: 'Dat geldt voor **even** functies, zoals de driehoeksgolf.' },
        { text: 'Geen enkele', why: 'Symmetrie maakt hier de helft van het werk overbodig.' },
      ],
      explain: 'Uitrekenen geeft $b_n = \\dfrac{2(-1)^{n+1}}{n}$, dus $x = 2\\left(\\sin x - \\tfrac{\\sin 2x}{2} + \\tfrac{\\sin 3x}{3} - \\cdots\\right)$.',
    },
    {
      kind: 'learn',
      title: 'Pythagoras voor functies',
      body: `Voor een vector is de lengte in het kwadraat de som van de kwadraten van de coördinaten. Voor functies geldt hetzelfde. Dat heet de **identiteit van Parseval**:

$$\\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)^2\\,dx = \\frac{a_0^2}{2} + \\sum_{n=1}^\\infty \\big(a_n^2 + b_n^2\\big).$$

Pas dit toe op de zaagtand. Rechts staan alleen de $b_n^2 = \\frac{4}{n^2}$. Links moet je $x^2$ integreren.`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\int_{-\\pi}^{\\pi} x^2\\,dx$. (Een uitdrukking met pi mag.)',
      mode: 'number',
      answer: '2*pi^3/3',
      tolerance: 0.01,
      placeholder: 'bijv. 2*pi^3/3',
      explain: 'Een primitieve is $\\frac{x^3}{3}$, dus $\\frac{\\pi^3}{3} - \\frac{-\\pi^3}{3} = \\frac{2\\pi^3}{3} \\approx 20{,}67$.',
    },
    {
      kind: 'learn',
      title: 'Euler ontmaskerd',
      body: `Links staat nu $\\frac1\\pi \\cdot \\frac{2\\pi^3}{3} = \\frac{2\\pi^2}{3}$. Rechts staat $\\sum \\frac{4}{n^2}$. Deel beide kanten door $4$:

$$\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}.$$

Het Bazelprobleem, opgelost met meetkunde in een ruimte met oneindig veel dimensies. Daar komt de $\\pi$ vandaan: uit de integraal over een hele periode.`,
    },
    {
      kind: 'learn',
      title: 'Fourier op de computer',
      body: `Een computer heeft geen formule, maar $N$ meetwaarden $x_0, \\ldots, x_{N-1}$. De **discrete Fouriertransformatie** (DFT) zet die om in $N$ getallen $X_0, \\ldots, X_{N-1}$:

$$X_k = \\sum_{n=0}^{N-1} x_n\\, e^{-2\\pi i k n / N}.$$

Hier is $e^{i\\theta}$ een punt op de eenheidscirkel onder hoek $\\theta$ (zie de cursus over complexe getallen). Je wikkelt het signaal $k$ keer rond een cirkel. Zit frequentie $k$ in het signaal, dan stapelen de punten zich op één kant op, en is $|X_k|$ groot.`,
    },
    {
      kind: 'choice',
      question: 'Het signaal is constant: $2, 2, 2, 2$. Welke $X_k$ is niet nul?',
      options: [
        { text: 'Alleen $X_0 = 8$', correct: true, why: 'Voor $k = 0$ is $e^0 = 1$, dus $X_0 = 2 + 2 + 2 + 2$. Voor andere $k$ liggen de punten gelijk verdeeld over de cirkel en heffen ze elkaar op.' },
        { text: 'Allemaal $X_k = 2$', why: 'Een constant signaal heeft geen trilling. Alleen de "frequentie nul" is aanwezig.' },
        { text: 'Alleen $X_3$', why: 'Er zit geen trilling in, dus geen frequentie $3$.' },
      ],
      explain: '$X_0$ is altijd de som van alle meetwaarden: het "gemiddelde niveau" keer $N$.',
    },
    {
      kind: 'choice',
      question: 'De DFT direct uitrekenen kost ongeveer $N^2$ stappen. De **Fast Fourier Transform** (Cooley en Tukey, $1965$) doet het in ongeveer $N \\log_2 N$. Hoeveel keer sneller is dat voor $N = 1\\,000\\,000$?',
      options: [
        { text: 'Ongeveer $50\\,000$ keer', correct: true, why: '$\\frac{N^2}{N \\log_2 N} = \\frac{N}{\\log_2 N} \\approx \\frac{10^6}{20} = 50\\,000$.' },
        { text: 'Ongeveer $2$ keer', why: 'Het scheelt veel meer: $N^2$ groeit veel harder dan $N \\log_2 N$.' },
        { text: 'Ongeveer $1\\,000\\,000$ keer', why: 'Dat zou $N^2$ tegen $N$ zijn. Er blijft een factor $\\log_2 N \\approx 20$ over.' },
      ],
      explain: 'Daardoor kan je telefoon in een fractie van een seconde een liedje herkennen of ruis wegfilteren. Mp3 en jpeg gebruiken een verwante transformatie om weg te laten wat je toch niet hoort of ziet.',
    },
    {
      kind: 'code',
      title: 'Een DFT schrijven',
      body: 'Schrijf `dft(x)` die de lijst $X_0, \\ldots, X_{N-1}$ teruggeeft volgens de formule. In Python is `1j` het getal $i$, en `cmath.exp` werkt met complexe getallen.',
      lang: 'python',
      starter: `import cmath, math

def dft(x):
    N = len(x)
    return [0] * N
`,
      solution: `import cmath, math

def dft(x):
    N = len(x)
    return [sum(x[n] * cmath.exp(-2j * math.pi * k * n / N) for n in range(N)) for k in range(N)]
`,
      tests: [
        { name: 'een constante heeft alleen frequentie 0', code: 'X = dft([2, 2, 2, 2])\nassert abs(X[0] - 8) < 1e-12 and all(abs(v) < 1e-12 for v in X[1:])' },
        { name: 'een impuls bevat alle frequenties even sterk', code: 'X = dft([1, 0, 0, 0])\nassert all(abs(v - 1) < 1e-12 for v in X)' },
        { name: 'cosinus met frequentie 3 vinden', code: 'N = 16\nX = dft([math.cos(2 * math.pi * 3 * n / N) for n in range(N)])\nsterk = [k for k in range(N) if abs(X[k]) > 1]\nassert_equal(sterk, [3, 13])\nassert abs(abs(X[3]) - 8) < 1e-9' },
      ],
      hint: 'Buiten een lus over `k`, binnen een `sum` over `n`: `[sum(... for n in range(N)) for k in range(N)]`.',
      explain: 'Waarom ook $k = 13$? Bij een reëel signaal is $X_{N-k}$ het spiegelbeeld van $X_k$: frequentie $13$ is "frequentie $-3$". Een cosinus is de som van twee cirkels die tegengesteld draaien: $\\cos\\theta = \\tfrac12(e^{i\\theta} + e^{-i\\theta})$. De draaiende cirkels op de startpagina zijn zo\'n DFT: elke cirkel is één $X_k$.',
    },
  ],
};

const toetsen: Lesson = {
  id: 're-toetsen',
  title: 'Convergentietoetsen',
  summary: 'Vergelijkings-, quotiënt- en integraaltoets.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Convergeert het?',
      body: `Je weet al: een meetkundige reeks convergeert als $|r| < 1$, en de harmonische reeks $1 + \\tfrac12 + \\tfrac13 + \\cdots$ divergeert, ook al gaan de termen naar $0$.

Meestal kun je de som van een reeks niet uitrekenen. Toch wil je weten **of** hij convergeert. Daar zijn toetsen voor: snelle manieren om een reeks te beoordelen zonder de som te kennen.`,
    },
    {
      kind: 'learn',
      title: 'Vergelijken',
      body: `De eenvoudigste toets: vergelijk met een reeks die je al kent. Stel dat alle termen positief zijn.

- Is elke $a_n \\leq b_n$ en convergeert $\\sum b_n$, dan convergeert $\\sum a_n$ ook: een kleinere stapel kan niet oneindig hoog worden.
- Is elke $a_n \\geq b_n$ en divergeert $\\sum b_n$, dan divergeert $\\sum a_n$ ook.

Zo is $\\frac{1}{n^2 + n} \\leq \\frac{1}{n^2}$, dus $\\sum \\frac{1}{n^2 + n}$ convergeert.`,
    },
    {
      kind: 'choice',
      question: 'Convergeert $\\sum_{n=1}^{\\infty} \\frac{1}{2^n + 1}$?',
      options: [
        { text: 'Ja: elke term is kleiner dan $\\frac{1}{2^n}$, en die meetkundige reeks convergeert', correct: true, why: 'Een grotere noemer geeft een kleinere breuk. De reeks $\\sum \\frac{1}{2^n}$ is $1$.' },
        { text: 'Nee: er staat een $+1$ in de noemer', why: 'Die $+1$ maakt de termen juist kleiner.' },
        { text: 'Dat kun je niet zeggen zonder de som uit te rekenen', why: 'Vergelijken is genoeg: de som is kleiner dan $1$.' },
      ],
      explain: 'Je hoeft de som niet te kennen: alleen dat hij kleiner is dan iets eindigs.',
    },
    {
      kind: 'choice',
      question: 'Convergeert $\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt n}$?',
      options: [
        { text: 'Nee: $\\frac{1}{\\sqrt n} \\geq \\frac{1}{n}$, en de harmonische reeks divergeert al', correct: true, why: 'Een wortel is kleiner dan het getal zelf (voor $n \\geq 1$), dus de breuk is groter.' },
        { text: 'Ja: de termen gaan naar $0$', why: 'Dat is niet genoeg, zie de harmonische reeks.' },
        { text: 'Ja: $\\frac{1}{\\sqrt n} \\leq \\frac{1}{n^2}$', why: 'Andersom: $\\sqrt n$ is veel kleiner dan $n^2$, dus $\\frac{1}{\\sqrt n}$ is groter.' },
      ],
      explain: 'Vergelijken werkt in twee richtingen: met iets kleiners dat divergeert, of met iets groters dat convergeert.',
    },
    {
      kind: 'learn',
      title: 'De quotiënttoets',
      body: `Kijk hoeveel elke term krimpt ten opzichte van de vorige: het **quotiënt** $\\frac{a_{n+1}}{a_n}$. Nadert dat een getal $L$, dan lijkt de reeks op den duur op een meetkundige reeks met reden $L$:

- $L < 1$: de reeks convergeert;
- $L > 1$: de reeks divergeert;
- $L = 1$: de toets zegt niets.

Bij $\\frac{n}{2^n}$ is het quotiënt $\\frac{n + 1}{2n}$, en dat nadert $\\frac12$. Kijk naar het quotiënt in de figuur als je $N$ groter maakt.`,
      widget: { type: 'toetsreeks', props: { s0: 'half' } },
    },
    {
      kind: 'input',
      question: 'Bij de reeks $\\sum \\frac{1}{n!}$: wat is het quotiënt $\\frac{a_{10}}{a_9}$?',
      mode: 'number',
      answer: 0.1,
      hint: '$\\frac{1/10!}{1/9!} = \\frac{9!}{10!}$.',
      explain: '$\\frac{9!}{10!} = \\frac{1}{10}$. In het algemeen is het quotiënt $\\frac{1}{n + 1}$, en dat nadert $0$: de reeks convergeert razendsnel.',
    },
    {
      kind: 'choice',
      question: 'Bij $\\sum \\frac1n$ en bij $\\sum \\frac{1}{n^2}$ nadert het quotiënt allebei $1$. Wat zegt de quotiënttoets?',
      options: [
        { text: 'Niets: bij $L = 1$ kan het allebei', correct: true, why: 'En inderdaad: de eerste divergeert, de tweede convergeert.' },
        { text: 'Dat ze allebei divergeren', why: 'De toets zegt alleen iets bij $L < 1$ of $L > 1$.' },
        { text: 'Dat ze allebei convergeren', why: 'De harmonische reeks divergeert, dus dat kan niet kloppen.' },
      ],
      explain: 'De quotiënttoets is sterk bij reeksen met machten en faculteiten. Voor reeksen als $\\frac{1}{n^p}$ heb je iets anders nodig.',
    },
    {
      kind: 'learn',
      title: 'De integraaltoets',
      body: `Teken elke term als een staafje van breedte $1$ en hoogte $a_n$. De som is dan de oppervlakte van alle staafjes samen. Leg er een dalende kromme $f(x)$ met $f(n) = a_n$ doorheen: de staafjes en de oppervlakte onder de kromme groeien samen, of blijven samen eindig.

**Integraaltoets**: $\\sum f(n)$ convergeert precies als $\\int_1^{\\infty} f(x)\\,dx$ eindig is. Bij $\\frac1x$ is die integraal $\\ln x$, en die groeit zonder grens. Kies ook $\\frac{1}{n^2}$.`,
      widget: { type: 'toetsreeks', props: { s0: 'harm' } },
    },
    {
      kind: 'input',
      question: 'Bereken $\\int_1^{\\infty} \\frac{1}{x^2}\\,dx$.',
      mode: 'number',
      answer: 1,
      hint: 'Een primitieve van $\\frac{1}{x^2}$ is $-\\frac1x$.',
      explain: '$\\left[-\\frac1x\\right]_1^{\\infty} = 0 - (-1) = 1$. Eindig, dus $\\sum \\frac{1}{n^2}$ convergeert (naar $\\frac{\\pi^2}{6}$, zoals Euler vond).',
    },
    {
      kind: 'learn',
      title: 'Alle machten tegelijk',
      body: `Met de integraaltoets beoordeel je in één keer alle reeksen $\\sum \\frac{1}{n^p}$:

- bij $p > 1$ is $\\int_1^\\infty x^{-p}\\,dx = \\frac{1}{p - 1}$: de reeks convergeert;
- bij $p \\leq 1$ is de integraal oneindig: de reeks divergeert.

De grens ligt precies bij $p = 1$. Zelfs $\\sum \\frac{1}{n^{1{,}01}}$ convergeert, alleen ontzettend langzaam.`,
    },
    {
      kind: 'choice',
      question: 'Welke reeksen convergeren?',
      multi: true,
      options: [
        { text: '$\\sum \\frac{1}{n^2}$', correct: true, why: '$p = 2 > 1$.' },
        { text: '$\\sum \\frac{1}{n^{1{,}1}}$', correct: true, why: '$p = 1{,}1 > 1$, al gaat het langzaam.' },
        { text: '$\\sum \\frac{1}{\\sqrt n}$', why: '$p = \\tfrac12 \\leq 1$: divergeert.' },
        { text: '$\\sum \\frac{1}{n + 1}$', why: 'Dit is de harmonische reeks zonder de eerste term. Die divergeert nog steeds.' },
      ],
      explain: 'Een eindig aantal termen weglaten of toevoegen verandert nooit of een reeks convergeert, alleen de som.',
    },
    {
      kind: 'code',
      title: 'De staart afschatten',
      body: 'De integraaltoets geeft ook grenzen voor wat je weglaat. Voor de staart $\\sum_{n > N} \\frac{1}{n^2}$ geldt\n\n$$\\frac{1}{N + 1} \\leq \\sum_{n = N + 1}^{\\infty} \\frac{1}{n^2} \\leq \\frac{1}{N}.$$\n\nSchrijf `schat(N)`: tel de eerste $N$ termen op tot $S_N$ en geef het paar `(S_N + 1/(N+1), S_N + 1/N)`. De echte som $\\frac{\\pi^2}{6}$ ligt daartussen.',
      lang: 'python',
      starter: `import math

def schat(N):
    S = 0
    for n in range(1, N + 1):
        S = S + 1 / n**2
    # tel de grenzen voor de staart erbij op
    return (S, S)

print(schat(10), math.pi**2 / 6)
`,
      solution: `import math

def schat(N):
    S = 0
    for n in range(1, N + 1):
        S = S + 1 / n**2
    return (S + 1 / (N + 1), S + 1 / N)

print(schat(10), math.pi**2 / 6)
`,
      tests: [
        { name: 'één term', code: 'assert_equal(schat(1), (1.5, 2.0))' },
        { name: 'tien termen: π²/6 ligt ertussen', code: 'lo, hi = schat(10)\nassert lo <= math.pi**2 / 6 <= hi, (lo, hi)' },
        { name: 'duizend termen: heel smal', code: 'lo, hi = schat(1000)\nassert lo <= math.pi**2 / 6 <= hi, (lo, hi)\nassert hi - lo < 1e-6, hi - lo' },
      ],
      hint: 'Geef `(S + 1 / (N + 1), S + 1 / N)` terug.',
      explain: 'Met duizend termen alleen zit je er nog $0{,}001$ naast. Met de staartgrenzen erbij ken je $\\frac{\\pi^2}{6}$ tot op een miljoenste.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Vergelijken**: kleiner dan iets convergents convergeert; groter dan iets divergents divergeert.
- **Quotiënttoets**: $\\frac{a_{n+1}}{a_n} \\to L$. Bij $L < 1$ convergeert de reeks, bij $L > 1$ divergeert hij, bij $L = 1$ weet je het niet.
- **Integraaltoets**: de som gedraagt zich als $\\int_1^\\infty f(x)\\,dx$. Daarmee convergeert $\\sum \\frac{1}{n^p}$ precies als $p > 1$.`,
    },
  ],
};

const machtreeksen: Lesson = {
  id: 're-machtreeksen',
  title: 'Machtreeksen en analytische functies',
  summary: 'Rekenen met reeksen als met veeltermen.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Oneindige veeltermen',
      body: `Een **machtreeks** is een reeks van de vorm

$$c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \\cdots$$

Taylorreeksen zijn machtreeksen. Binnen het gebied waar de reeks convergeert, mag je ermee rekenen alsof het gewone veeltermen zijn: optellen, vermenigvuldigen, differentiëren, integreren en iets invullen. Dat geeft veel reeksen bijna gratis.`,
    },
    {
      kind: 'learn',
      title: 'Term voor term differentiëren',
      body: `Differentieer de reeks van de sinus term voor term:

$$\\sin x = x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\cdots$$

Elke term $\\frac{x^k}{k!}$ wordt $\\frac{x^{k-1}}{(k-1)!}$. Er komt precies de reeks van $\\cos x$ uit, en dat klopt: de afgeleide van $\\sin x$ is $\\cos x$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de afgeleide van de term $\\frac{x^5}{120}$?',
      mode: 'expr',
      vars: ['x'],
      answer: 'x^4/24',
      explain: '$\\frac{5x^4}{120} = \\frac{x^4}{24}$. Dat is de term $\\frac{x^4}{4!}$ van de cosinus.',
    },
    {
      kind: 'learn',
      title: 'Invullen',
      body: `Uit $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\cdots$ krijg je de reeks van $e^{-x^2}$ door $x$ te vervangen door $-x^2$:

$$e^{-x^2} = 1 - x^2 + \\frac{x^4}{2} - \\frac{x^6}{6} + \\cdots$$

Dat is de vorm van de normale verdeling. Haar oppervlakte kun je niet met een gewone formule uitrekenen, maar deze reeks kun je term voor term integreren. Zo rekenen tabellen en rekenmachines die kansen uit.`,
    },
    {
      kind: 'input',
      question: 'Wat is de coëfficiënt van $x^6$ in de reeks van $e^{-x^2}$?',
      mode: 'number',
      answer: '-1/6',
      hint: 'Kijk naar de term $\\frac{x^3}{6}$ van $e^x$, met $-x^2$ ingevuld.',
      explain: '$\\frac{(-x^2)^3}{6} = -\\frac{x^6}{6}$.',
    },
    {
      kind: 'learn',
      title: 'Integreren: een reeks voor π',
      body: `Je kent $\\frac{1}{1 + x^2} = 1 - x^2 + x^4 - x^6 + \\cdots$. Integreer term voor term. De primitieve van $\\frac{1}{1 + x^2}$ is $\\arctan x$:

$$\\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\frac{x^7}{7} + \\cdots$$

Vul $x = 1$ in. Omdat $\\arctan 1 = \\frac{\\pi}{4}$:

$$\\frac{\\pi}{4} = 1 - \\frac13 + \\frac15 - \\frac17 + \\cdots$$

De Indiase wiskundige Madhava vond deze reeks rond 1400; in Europa vond Leibniz hem in 1674 opnieuw.`,
    },
    {
      kind: 'choice',
      question: 'Na $1000$ termen zit vier keer de deelsom er nog zo’n $0{,}001$ naast. Waarom convergeert deze reeks zo traag?',
      options: [
        { text: '$x = 1$ ligt precies op de rand van waar de reeks werkt, en de termen krimpen maar als $\\frac{1}{n}$', correct: true, why: 'Binnen de rand krimpen de termen meetkundig snel. Op de rand net niet meer.' },
        { text: 'Omdat $\\pi$ irrationeel is', why: 'Er zijn reeksen voor $\\pi$ die per term vele cijfers opleveren. Het ligt aan deze reeks.' },
        { text: 'Door afrondfouten van de computer', why: 'Ook met exacte breuken blijft het traag: het ligt aan de wiskunde.' },
      ],
      explain: 'Bij $x = \\tfrac15$ gaat het wel snel. John Machin gebruikte in 1706 de formule $\\frac{\\pi}{4} = 4\\arctan\\frac15 - \\arctan\\frac{1}{239}$ en vond zo $100$ decimalen van $\\pi$.',
    },
    {
      kind: 'learn',
      title: 'De convergentiestraal',
      body: `Een machtreeks convergeert voor alle $x$ met $|x| < R$, en divergeert voor $|x| > R$. Dat getal $R$ heet de **convergentiestraal**. Je vindt hem vaak met de quotiënttoets: het quotiënt van twee termen is $\\frac{|c_{k+1}|}{|c_k|} \\cdot |x|$.

- $\\sum \\frac{x^k}{k!}$: het quotiënt is $\\frac{|x|}{k + 1} \\to 0$, dus $R = \\infty$.
- $\\sum x^k$: het quotiënt is $|x|$, dus $R = 1$.
- $\\sum k!\\, x^k$: het quotiënt is $(k + 1)|x| \\to \\infty$, dus $R = 0$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de convergentiestraal van $\\sum \\frac{x^k}{2^k}$?',
      mode: 'number',
      answer: 2,
      hint: 'Het quotiënt is $\\frac{|x|}{2}$. Wanneer is dat kleiner dan $1$?',
      explain: 'Het is een meetkundige reeks met reden $\\frac{x}{2}$. Die convergeert als $|x| < 2$.',
    },
    {
      kind: 'learn',
      title: 'Een schijf in het complexe vlak',
      body: `Waarom heet $R$ een **straal**? Vul complexe getallen $z$ in. Dan convergeert de reeks in een schijf rond $0$, en de rand van die schijf loopt precies door het dichtstbijzijnde punt waar de functie stuk gaat.

Bij $\\frac{1}{1 + z^2}$ zijn dat $z = i$ en $z = -i$. Op de reële as zie je ze niet, maar ze bepalen wel dat de reeks bij $x = 1$ ophoudt. Voeg termen toe en kijk hoe het blauw de schijf vult, maar er nooit buiten komt.`,
      widget: { type: 'machtreeks', props: { f0: 'boog' } },
    },
    {
      kind: 'choice',
      question: 'Wat is de convergentiestraal van de reeks van $e^z$? Voeg in de figuur termen toe.',
      widget: { type: 'machtreeks', props: { f0: 'exp' } },
      options: [
        { text: 'Oneindig', correct: true, why: '$e^z$ gaat nergens stuk, dus de schijf heeft geen rand: met genoeg termen wordt alles blauw.' },
        { text: '$1$', why: 'Dat geldt voor $\\frac{1}{1 + z^2}$ en $\\ln(1 + z)$. Bij $e^z$ is er geen punt dat de schijf begrenst.' },
        { text: '$0$', why: 'Dan zou de reeks alleen in $z = 0$ kloppen. De figuur laat iets heel anders zien.' },
      ],
      explain: 'Daarom kun je $e^x$, $\\sin x$ en $\\cos x$ voor elke $x$ met hun reeks uitrekenen.',
    },
    {
      kind: 'learn',
      title: 'Glad, maar niet analytisch',
      body: `Een functie die rond elk punt gelijk is aan haar Taylorreeks, heet **analytisch**. Bijna alle bekende functies zijn dat. Maar niet elke gladde functie.

Neem $f(x) = e^{-1/x^2}$, met $f(0) = 0$. Bij $x = 0$ is de grafiek zó plat dat alle afgeleiden daar $0$ zijn. De Taylorreeks in $0$ is dus $0 + 0x + 0x^2 + \\cdots = 0$, terwijl de functie zelf niet $0$ is.`,
      widget: { type: 'plot', props: { fns: ['exp(-1/x^2)'], x: [-3, 3], y: [-0.2, 1], caption: 'De functie e^(−1/x²): rond 0 extreem plat, maar niet nul.' } },
    },
    {
      kind: 'choice',
      question: 'Wat laat het voorbeeld $e^{-1/x^2}$ zien?',
      options: [
        { text: 'Een functie kan overal glad zijn, terwijl haar Taylorreeks in $0$ de verkeerde functie geeft', correct: true, why: 'De reeks convergeert overal, maar naar $0$ in plaats van naar $f$.' },
        { text: 'Taylorreeksen convergeren nooit', why: 'Ze convergeren vaak prima, zoals bij $e^x$. Hier convergeert de reeks ook, alleen naar iets anders.' },
        { text: 'De functie is niet te differentiëren in $0$', why: 'Ze is in $0$ juist oneindig vaak te differentiëren. Alle afgeleiden zijn daar $0$.' },
      ],
      explain: 'Bij complexe functies kan dit niet: daar is één keer differentieerbaar al genoeg om analytisch te zijn.',
    },
    {
      kind: 'code',
      title: 'π uit de arctangens',
      body: 'Schrijf `arctan_reeks(x, n)`: de som van de eerste $n$ termen $x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\cdots$. Term $k$ (vanaf $0$) is $(-1)^k \\frac{x^{2k+1}}{2k + 1}$. De laatste test berekent $\\pi$ met de formule van Machin.',
      lang: 'python',
      starter: `import math

def arctan_reeks(x, n):
    som = 0
    for k in range(n):
        som = som + x**(2 * k + 1) / (2 * k + 1)
    return som

print(4 * arctan_reeks(1, 1000))
`,
      solution: `import math

def arctan_reeks(x, n):
    som = 0
    for k in range(n):
        som = som + (-1)**k * x**(2 * k + 1) / (2 * k + 1)
    return som

print(4 * arctan_reeks(1, 1000))
`,
      tests: [
        { name: 'arctan(1/2)', code: 'assert abs(arctan_reeks(0.5, 40) - math.atan(0.5)) < 1e-12' },
        { name: 'Leibniz: traag', code: 'assert abs(4 * arctan_reeks(1, 1000) - math.pi) < 0.0011' },
        { name: 'Machin: snel', code: 'pi = 4 * (4 * arctan_reeks(1 / 5, 15) - arctan_reeks(1 / 239, 5))\nassert abs(pi - math.pi) < 1e-12, pi' },
      ],
      hint: 'De tekens wisselen: vermenigvuldig elke term met `(-1)**k`.',
      explain: 'Twintig termen bij Machin geven alle cijfers die een `float` kan bewaren; bij Leibniz zijn duizend termen goed voor drie decimalen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Met **machtreeksen** reken je als met veeltermen: differentiëren, integreren en invullen gaan term voor term.
- Zo krijg je reeksen voor $\\cos x$, $e^{-x^2}$ en $\\arctan x$, en daarmee een reeks voor $\\pi$.
- De **convergentiestraal** is de straal van een schijf in het complexe vlak, tot het dichtstbijzijnde punt waar de functie stuk gaat.
- Een functie die gelijk is aan haar Taylorreeks heet **analytisch**. Glad zijn alleen is daarvoor niet genoeg.`,
    },
  ],
};

const fft: Lesson = {
  id: 're-fft',
  title: 'De Fast Fourier Transform',
  summary: 'Verdeel-en-heers op eenheidswortels: van $O(N^2)$ naar $O(N \\log N)$.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Te veel rekenwerk',
      body: `In de les over Fourier zag je de DFT:

$$X_k = \\sum_{n=0}^{N-1} x_n\\, w^{kn}, \\qquad w = e^{-2\\pi i / N}.$$

Voor elk van de $N$ uitkomsten tel je $N$ producten op: samen $N^2$ vermenigvuldigingen. Eén seconde geluid op cd-kwaliteit heeft $44\\,100$ meetwaarden. Dat zijn bijna twee miljard vermenigvuldigingen, voor één seconde.`,
    },
    {
      kind: 'learn',
      title: 'Even en oneven',
      body: `De truc: splits de meetwaarden in die op een **even** plaats ($x_0, x_2, x_4, \\ldots$) en die op een **oneven** plaats ($x_1, x_3, \\ldots$).

Bij de even plaatsen $n = 2m$ is $w^{k \\cdot 2m} = (w^2)^{km}$. En $w^2$ is precies de $w$ voor $N/2$ meetwaarden. De even helft is dus zelf een DFT van half zo lang: noem die $E_k$. De oneven helft geeft net zo een DFT $O_k$, met een extra factor $w^k$ ervoor:

$$X_k = E_k + w^k\\, O_k.$$`,
    },
    {
      kind: 'learn',
      title: 'Steeds weer halveren',
      body: `En die halve DFT's splits je weer, en weer, tot er losse getallen over zijn. De DFT van één getal is dat getal zelf.

Schuif in de figuur om te zien hoe acht meetwaarden uiteenvallen.`,
      widget: { type: 'fft', props: {} },
    },
    {
      kind: 'input',
      question: 'Hoe vaak moet je $1024$ meetwaarden halveren tot er losse getallen over zijn?',
      mode: 'number',
      answer: 10,
      explain: '$1024 = 2^{10}$, dus tien keer: $\\log_2 1024 = 10$.',
    },
    {
      kind: 'learn',
      title: 'De tweede helft gratis',
      body: `Het mooiste stukje. $E_k$ en $O_k$ hebben maar $N/2$ waarden, en daarna herhalen ze zich. En $w^{N/2}$ is een halve slag rond de cirkel: $-1$. Daarom is

$$X_{k + N/2} = E_k - w^k\\, O_k.$$

Met één vermenigvuldiging $w^k O_k$ krijg je dus twee uitkomsten: de som en het verschil. Door de vorm van dit schema heet zo'n stap een **vlinder**.`,
    },
    {
      kind: 'choice',
      question: 'Waarom is $w^{N/2} = -1$, met $w = e^{-2\\pi i/N}$?',
      options: [
        { text: '$w^{N/2} = e^{-\\pi i}$, een halve slag rond de eenheidscirkel', correct: true, why: 'Een halve slag vanaf $1$ brengt je bij $-1$. Dat is de formule van Euler: $e^{i\\pi} = -1$.' },
        { text: 'Omdat $N$ even is', why: 'Dat is nodig om $N/2$ te kunnen nemen, maar de $-1$ komt van de halve slag.' },
        { text: 'Dat is toeval bij $N = 8$', why: 'Het geldt voor elke even $N$: $N/2$ stappen van $\\frac{1}{N}$ slag is altijd een halve slag.' },
      ],
      explain: 'De FFT werkt dankzij de symmetrie van de **eenheidswortels**: de punten $w^k$ liggen regelmatig over de cirkel.',
    },
    {
      kind: 'learn',
      title: 'Tellen',
      body: `Op elk niveau kost het combineren $N/2$ vermenigvuldigingen: één per vlinder. Er zijn $\\log_2 N$ niveaus. Samen:

$$\\frac{N}{2} \\log_2 N \\quad\\text{in plaats van}\\quad N^2.$$

Schuif in de figuur met $N$ en kijk hoe het verschil groeit.`,
      widget: { type: 'fft', props: {} },
    },
    {
      kind: 'input',
      question: 'Bij $N = 1024$ kost de DFT $1\\,048\\,576$ vermenigvuldigingen en de FFT $5120$. Hoeveel keer minder is dat?',
      mode: 'number',
      answer: '1048576/5120',
      tolerance: 0.02,
      explain: 'Ongeveer $205$ keer. Bij een miljoen meetwaarden is het al zo’n $100\\,000$ keer.',
    },
    {
      kind: 'learn',
      title: 'Overal',
      body: `James Cooley en John Tukey publiceerden de methode in 1965. Later bleek dat Gauss het idee al rond 1805 had gebruikt, voor de baan van planetoïden; het werd pas na zijn dood gepubliceerd.

De FFT zit nu overal: in geluids- en beeldbewerking, in mri-scanners, in wifi en mobiel internet, en in het vermenigvuldigen van reusachtige getallen. Bij dat laatste wordt het vermenigvuldigen van cijferreeksen met de FFT veel goedkoper.`,
    },
    {
      kind: 'choice',
      question: 'Twee getallen van een miljoen cijfers vermenigvuldigen kost met de schoolmethode zo’n $10^{12}$ stappen. In welke orde liggen de stappen met een methode op basis van de FFT?',
      options: [
        { text: 'Enkele tientallen miljoenen', correct: true, why: 'Ongeveer $N \\log_2 N \\approx 10^6 \\cdot 20$, plus een constante factor.' },
        { text: 'Nog steeds zo’n $10^{12}$', why: 'Dan zou de FFT niets opleveren. Het scheelt juist een factor van tienduizenden.' },
        { text: 'Precies een miljoen', why: 'Onder $N$ stappen kan niet: je moet elk cijfer minstens één keer bekijken. Er komt een factor $\\log N$ bij.' },
      ],
      explain: 'Zo rekenen programma’s die miljarden decimalen van $\\pi$ uitrekenen.',
    },
    {
      kind: 'code',
      title: 'Een FFT schrijven',
      body: 'Hieronder staat de DFT uit de vorige les, en een FFT die zichzelf aanroept voor de even en de oneven helft. Alleen de tweede helft van de uitkomsten ontbreekt nog. Vul die aan met $X_{k + N/2} = E_k - w^k O_k$. De lengte van `x` is een macht van $2$.',
      lang: 'python',
      starter: `import cmath, math

def dft(x):
    N = len(x)
    return [sum(x[n] * cmath.exp(-2j * math.pi * k * n / N) for n in range(N)) for k in range(N)]

def fft(x):
    N = len(x)
    if N == 1:
        return list(x)
    even = fft(x[0::2])
    oneven = fft(x[1::2])
    X = [0] * N
    for k in range(N // 2):
        w = cmath.exp(-2j * math.pi * k / N)
        X[k] = even[k] + w * oneven[k]
        # de tweede helft ontbreekt nog
    return X

print(fft([1, 0, 0, 0]))
`,
      solution: `import cmath, math

def dft(x):
    N = len(x)
    return [sum(x[n] * cmath.exp(-2j * math.pi * k * n / N) for n in range(N)) for k in range(N)]

def fft(x):
    N = len(x)
    if N == 1:
        return list(x)
    even = fft(x[0::2])
    oneven = fft(x[1::2])
    X = [0] * N
    for k in range(N // 2):
        w = cmath.exp(-2j * math.pi * k / N)
        X[k] = even[k] + w * oneven[k]
        X[k + N // 2] = even[k] - w * oneven[k]
    return X

print(fft([1, 0, 0, 0]))
`,
      tests: [
        { name: 'een impuls bevat alle frequenties', code: 'X = fft([1, 0, 0, 0, 0, 0, 0, 0])\nassert all(abs(v - 1) < 1e-12 for v in X), X' },
        { name: 'gelijk aan de DFT', code: 'x = [1, 2, 0, -1, 3, 0.5, -2, 1]\nassert all(abs(a - b) < 1e-9 for a, b in zip(fft(x), dft(x)))' },
        { name: '1024 meetwaarden: frequentie 5', code: 'N = 1024\nX = fft([math.cos(2 * math.pi * 5 * n / N) for n in range(N)])\nsterk = [k for k in range(N) if abs(X[k]) > 1]\nassert_equal(sterk, [5, 1019])' },
      ],
      hint: 'Zet in de lus, onder `X[k] = ...`, de regel `X[k + N // 2] = even[k] - w * oneven[k]`.',
      explain: 'Eén regel erbij, en het rekenwerk daalt van $N^2$ naar $\\frac{N}{2} \\log_2 N$. Bibliotheken als numpy gebruiken dezelfde vlinders, met nog meer trucs.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Splits de meetwaarden in even en oneven plaatsen: $X_k = E_k + w^k O_k$, met twee DFT's van half zo lang.
- Omdat $w^{N/2} = -1$, geeft dezelfde vermenigvuldiging ook $X_{k+N/2} = E_k - w^k O_k$.
- Steeds weer halveren kost $\\frac{N}{2}\\log_2 N$ vermenigvuldigingen in plaats van $N^2$: de **Fast Fourier Transform**.`,
    },
  ],
};

const warmte: Lesson = {
  id: 're-warmte',
  title: 'Golven en de warmtevergelijking',
  summary: 'Waar Fourier zijn reeksen eigenlijk voor bedacht.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Fourier en de warmte',
      body: `Joseph Fourier wilde begrijpen hoe warmte zich door een metalen staaf verspreidt. In 1807 legde hij zijn antwoord voor aan de Franse Academie, en in 1822 verscheen zijn boek over de theorie van de warmte.

Zijn kernidee was gedurfd: **elk** temperatuurverloop is een som van sinussen. Grote wiskundigen als Lagrange geloofden dat eerst niet. In deze les zie je waarom die sinussen zo goed van pas komen.`,
    },
    {
      kind: 'learn',
      title: 'Naar het gemiddelde van de buren',
      body: `Verdeel de staaf in kleine stukjes. Warmte stroomt van warm naar koud, dus elk stukje schuift steeds een beetje op naar het gemiddelde van zijn buren:

$$u_{\\text{nieuw}} = u + r\\,(u_{\\text{links}} - 2u + u_{\\text{rechts}}).$$

Hier is $r$ een klein getal dat bepaalt hoe snel het gaat. De uiteinden zitten in ijs en blijven $0$.`,
    },
    {
      kind: 'input',
      question: 'Een stukje is $14$ graden, de buren zijn $10$ en $30$ graden, en $r = 0{,}25$. Hoe warm wordt het stukje?',
      mode: 'number',
      answer: 17,
      unit: '°',
      explain: '$14 + 0{,}25 \\cdot (10 - 28 + 30) = 14 + 0{,}25 \\cdot 12 = 17$.',
    },
    {
      kind: 'choice',
      question: 'Een stukje is warmer dan allebei zijn buren. Wat gebeurt er?',
      options: [
        { text: 'Het koelt af', correct: true, why: 'Dan is $u_{\\text{links}} - 2u + u_{\\text{rechts}}$ negatief: de warmte stroomt naar de buren.' },
        { text: 'Het wordt nog warmer', why: 'Warmte stroomt van warm naar koud, dus juist weg van een warme piek.' },
        { text: 'Er gebeurt niets', why: 'Er gebeurt alleen niets als het stukje precies het gemiddelde van zijn buren is.' },
      ],
      explain: 'De uitdrukking $u_{\\text{links}} - 2u + u_{\\text{rechts}}$ meet hoe krom het verloop is: het is een discrete tweede afgeleide. Pieken zakken in, dalen vullen zich op.',
    },
    {
      kind: 'learn',
      title: 'Kijk hoe het afkoelt',
      body: `In het midden van de staaf zit een blok warmte. Speel het af. De scherpe randen verdwijnen het eerst. Daarna blijft er een gladde bult over, die steeds verder krimpt.`,
      widget: { type: 'warmte', props: { mode0: 'warmte', profile0: 'blok' } },
    },
    {
      kind: 'learn',
      title: 'Sinussen houden hun vorm',
      body: `Een sinus $\\sin(k\\pi x)$ heeft overal een kromming die precies evenredig is met zijn eigen waarde: de tweede afgeleide is $-k^2\\pi^2 \\sin(k\\pi x)$. Zo'n sinus verandert dus niet van vorm, hij krimpt alleen:

$$\\sin(k\\pi x) \\cdot e^{-k^2 \\pi^2 D t}.$$

Hier is $D$ een getal dat aangeeft hoe goed het materiaal warmte geleidt. Dat is Fouriers idee: schrijf de begintemperatuur als som van sinussen, laat elke sinus krimpen, en tel weer op.

In de figuur begint de staaf nu met een piek. De dunne blauwe lijnen zijn de eerste drie sinussen, de balkjes tonen hoe groot de eerste zes nog zijn.`,
      widget: { type: 'warmte', props: { mode0: 'warmte', profile0: 'getokkeld' } },
    },
    {
      kind: 'input',
      question: 'In de exponent staat $k^2$. Hoeveel keer zo snel krimpt de sinus met $k = 3$ als die met $k = 1$, gemeten in de exponent?',
      mode: 'number',
      answer: 9,
      explain: '$3^2 = 9$. Snelle golfjes verdwijnen veel sneller dan langzame. Daarom worden scherpe randen zo snel glad.',
    },
    {
      kind: 'choice',
      question: 'Hoe ziet de temperatuur eruit na lange tijd, vlak voordat alles koud is?',
      options: [
        { text: 'Als één gladde sinusbult, $\\sin(\\pi x)$', correct: true, why: 'De sinus met $k = 1$ krimpt het langzaamst. Op den duur blijft alleen die over.' },
        { text: 'Als het oorspronkelijke blok, alleen kleiner', why: 'Het blok bestaat uit veel sinussen die verschillend snel krimpen. De vorm verandert dus.' },
        { text: 'Overal even warm, boven nul', why: 'De uiteinden zitten in ijs: de warmte stroomt daar weg, tot alles $0$ is.' },
      ],
      explain: 'Speel de figuur tot het eind af: de rode lijn wordt een nette halve sinus.',
    },
    {
      kind: 'learn',
      title: 'Een trillende snaar',
      body: `Bij een gespannen snaar bepaalt de kromming niet de snelheid maar de **versnelling**. Dat is de golfvergelijking. Dezelfde sinussen houden weer hun vorm, maar nu krimpen ze niet: ze trillen op en neer, elk op een eigen frequentie.

De sinus met $k$ bulten trilt $k$ keer zo snel als de grondtoon. Dat zijn de **boventonen** van een snaar. De figuur toont een snaar die bij $x = 0{,}3$ is getokkeld: speel het af.`,
      widget: { type: 'warmte', props: { mode0: 'snaar', profile0: 'getokkeld' } },
    },
    {
      kind: 'input',
      question: 'De A-snaar van een gitaar heeft een grondtoon van $110$ Hz. Welke frequentie heeft de sinus met $k = 3$?',
      mode: 'number',
      answer: 330,
      unit: 'Hz',
      explain: '$3 \\cdot 110 = 330$ Hz.',
    },
    {
      kind: 'choice',
      question: 'Je tokkelt de snaar precies in het midden. Welke sinussen ontbreken dan?',
      options: [
        { text: 'Die met een even $k$: $2, 4, 6, \\ldots$', correct: true, why: 'Die sinussen staan precies in het midden stil, op een knoop. Daar tokkelen zet ze niet in beweging.' },
        { text: 'Die met een oneven $k$', why: 'De grondtoon ($k = 1$) is in het midden juist het grootst.' },
        { text: 'Er ontbreekt niets', why: 'Kijk waar $\\sin(2\\pi x)$ nul is: precies bij $x = \\tfrac12$.' },
      ],
      explain: 'Daarom klinkt een snaar anders als je dichter bij de brug tokkelt: dan doen er meer hoge boventonen mee.',
    },
    {
      kind: 'code',
      title: 'Warmte simuleren',
      body: 'Schrijf `stap(u, r)`: één stap van de warmteregel voor een lijst temperaturen `u`. Elk binnenste stukje `i` wordt `u[i] + r * (u[i-1] - 2*u[i] + u[i+1])`. De uiteinden blijven zoals ze zijn. Reken met de **oude** waarden, dus maak een nieuwe lijst.',
      lang: 'python',
      starter: `import math

def stap(u, r):
    nieuw = list(u)
    # pas hier de binnenste stukjes aan
    return nieuw

print(stap([0, 10, 30, 10, 0], 0.25))
`,
      solution: `import math

def stap(u, r):
    nieuw = list(u)
    for i in range(1, len(u) - 1):
        nieuw[i] = u[i] + r * (u[i - 1] - 2 * u[i] + u[i + 1])
    return nieuw

print(stap([0, 10, 30, 10, 0], 0.25))
`,
      tests: [
        { name: 'één stap', code: 'assert_equal(stap([0, 10, 30, 10, 0], 0.25), [0, 12.5, 20.0, 12.5, 0])' },
        { name: 'een sinus houdt zijn vorm', code: 'N = 10\nu = [math.sin(math.pi * i / N) for i in range(N + 1)]\nv = stap(u, 0.25)\nf = 1 - 0.5 * (1 - math.cos(math.pi / N))\nassert all(abs(v[i] - f * u[i]) < 1e-12 for i in range(N + 1))' },
        { name: 'op den duur koud', code: 'u = [0] + [100] * 19 + [0]\nfor k in range(2000):\n    u = stap(u, 0.25)\nassert max(u) < 1, max(u)' },
      ],
      hint: 'Een lus `for i in range(1, len(u) - 1):` en daarin de formule. Lees uit `u`, schrijf in `nieuw`.',
      explain: 'De tweede test is Fouriers idee in het klein: een sinus blijft een sinus, alleen een vast deel kleiner. Elke stap vermenigvuldigt hem met hetzelfde getal.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Warmte**: elk stukje schuift op naar het gemiddelde van zijn buren. Pieken zakken in, dalen vullen zich op.
- Een sinus houdt daarbij zijn vorm en krimpt met $e^{-k^2\\pi^2 Dt}$: snelle golfjes verdwijnen het eerst.
- Fourier schreef daarom elk begin als som van sinussen. Bij een **snaar** trillen diezelfde sinussen: de grondtoon en de boventonen.`,
    },
  ],
};

export const reeksen: Course = {
  id: 'reeksen',
  track: 'wiskunde',
  title: 'Oneindige reeksen en Fourier',
  tagline: 'Oneindig veel termen optellen, en elke golf ontleden in zuivere tonen.',
  description: 'Kun je oneindig veel getallen optellen en een eindig antwoord krijgen? Ja, maar niet altijd, en het verschil is subtiel. Je begint bij meetkundige reeksen, ontdekt waarom $1 + \\tfrac12 + \\tfrac13 + \\cdots$ toch oneindig is, benadert functies met Taylorpolynomen, en eindigt bij Fourierreeksen: de wiskunde achter mp3, jpeg en de draaiende cirkels op de startpagina.',
  level: 'gevorderd',
  art: 'fourier',
  prereq: ['analyse'],
  lessons: [meetkundig, harmonisch, taylor, fourier, toetsen, machtreeksen, fft, warmte],
};
