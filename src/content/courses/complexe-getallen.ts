import type { Course, Lesson } from '../../types';

// Complexe getallen: één idee per stap, eerst een klein voorbeeld, dan de regel.

const vlak: Lesson = {
  id: 'cx-vlak',
  title: 'Het complexe vlak',
  summary: 'Een nieuw getal $i$ met $i^2 = -1$, en een vlak om het in te tekenen.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Een getal dat niet kan bestaan',
      body: `Welk getal geeft in het kwadraat $-1$? Geen enkel gewoon getal: $3^2 = 9$ en $(-3)^2 = 9$. Een kwadraat is nooit negatief.

Toch rekenden Italiaanse wiskundigen in de $16$e eeuw met $\\sqrt{-1}$ als tussenstap, bij het oplossen van derdegraadsvergelijkingen. Er kwamen kloppende antwoorden uit. Dus spreken we af: er is een getal $i$ met

$$i^2 = -1.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is $(2i)^2$?',
      mode: 'number',
      answer: -4,
      explain: '$(2i)^2 = 2^2 \\cdot i^2 = 4 \\cdot (-1) = -4$.',
    },
    {
      kind: 'learn',
      title: 'Complexe getallen',
      body: `Met $i$ maak je nieuwe getallen als $3 + 2i$ of $1 - 5i$. Een **complex getal** is

$$z = a + bi,$$

met $a$ en $b$ gewone (reële) getallen. Het **reële deel** is $a$, het **imaginaire deel** is $b$. Je schrijft $\\text{Re}\\,z = a$ en $\\text{Im}\\,z = b$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is het imaginaire deel van $3 - 5i$?',
      options: [
        { text: '$-5$', correct: true, why: 'Het imaginaire deel is het getal vóór $i$, met teken.' },
        { text: '$-5i$', why: 'Bijna: het imaginaire deel is het gewone getal $-5$, zonder de $i$.' },
        { text: '$3$', why: 'Dat is het reële deel.' },
      ],
      explain: 'Re en Im zijn allebei gewone getallen. Het complexe getal zelf is $\\text{Re}\\,z + \\text{Im}\\,z \\cdot i$.',
    },
    {
      kind: 'learn',
      title: 'Een getal is een punt',
      body: `Rond $1800$ kwam het inzicht dat alle twijfel wegnam: teken $a + bi$ als het punt $(a, b)$ in het vlak.

De gewone getallen liggen op de horizontale as. Loodrecht daarop staat de **imaginaire as**. Zo is $i$ het punt $(0, 1)$, en $3 + 2i$ het punt $(3, 2)$.`,
    },
    {
      kind: 'learn',
      title: 'Optellen',
      body: `Optellen gaat per coördinaat, net als bij vectoren:

$$\\begin{gathered} (a + bi) + (c + di) \\\\ = (a + c) + (b + d)i. \\end{gathered}$$

In de figuur kun je $z$ (rood) en $w$ (blauw) slepen. De zwarte pijl is hun **product**; daar komen we zo op terug.`,
      widget: { type: 'complexmul', props: { z0: [2, 1], w0: [0.5, 1.2] } },
    },
    {
      kind: 'input',
      question: 'Wat is het imaginaire deel van $(3 + 2i) + (1 - 5i)$?',
      mode: 'number',
      answer: -3,
      explain: '$(3 + 1) + (2 - 5)i = 4 - 3i$.',
    },
    {
      kind: 'learn',
      title: 'Vermenigvuldigen',
      body: `Werk de haakjes uit zoals altijd, en vervang $i^2$ door $-1$:

$$\\begin{aligned} (2 + i)(3 + i) &= 6 + 2i + 3i + i^2 \\\\ &= 6 + 5i - 1 = 5 + 5i \\end{aligned}$$`,
    },
    {
      kind: 'input',
      question: 'Wat is het reële deel van $(2 + 3i)(1 - i)$?',
      mode: 'number',
      answer: 5,
      explain: '$2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i$.',
    },
    {
      kind: 'learn',
      title: 'Machten van $i$',
      body: `Reken de machten van $i$ uit:

$$i^1 = i,\\quad i^2 = -1,\\quad i^3 = -i,\\quad i^4 = 1.$$

Daarna begint het opnieuw: $i^5 = i^4 \\cdot i = i$. De machten van $i$ herhalen zich dus met periode $4$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is $i^{2026}$?',
      options: [
        { text: '$-1$', correct: true, why: '$2026 = 4 \\cdot 506 + 2$, dus $i^{2026} = i^2 = -1$.' },
        { text: '$1$', why: 'Dat geldt voor exponenten die een viervoud zijn.' },
        { text: '$i$', why: 'Dat geldt voor exponenten met rest $1$ bij deling door $4$.' },
        { text: '$-i$', why: 'Dat geldt voor exponenten met rest $3$ bij deling door $4$.' },
      ],
      explain: 'Alleen de rest bij deling door $4$ telt.',
    },
    {
      kind: 'learn',
      title: 'De lengte',
      body: `De **modulus** $|z|$ is de afstand van $z$ tot $0$. Met de stelling van Pythagoras:

$$|a + bi| = \\sqrt{a^2 + b^2}.$$

Zo is $|i| = 1$ en $|1 + i| = \\sqrt 2$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $|3 - 4i|$?',
      mode: 'number',
      answer: 5,
      explain: '$\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.',
    },
    {
      kind: 'learn',
      title: 'Het spiegelbeeld',
      body: `De **geconjugeerde** van $z = a + bi$ is $\\bar z = a - bi$: het spiegelbeeld in de horizontale as. Er geldt een handig feit:

$$z\\,\\bar z = (a + bi)(a - bi) = a^2 + b^2 = |z|^2.$$

Een complex getal keer zijn spiegelbeeld is dus altijd een gewoon, positief getal.`,
    },
    {
      kind: 'input',
      question: 'Wat is $(2 + 3i)(2 - 3i)$?',
      mode: 'number',
      answer: 13,
      explain: '$2^2 + 3^2 = 13$. Uitgewerkt: $4 - 6i + 6i - 9i^2 = 4 + 9 = 13$.',
    },
    {
      kind: 'learn',
      title: 'Delen',
      body: `Daarmee kun je **delen**. Vermenigvuldig boven en onder met de geconjugeerde van de noemer. Dan wordt de noemer een gewoon getal:

$$\\frac{1}{2 + i} = \\frac{2 - i}{(2 + i)(2 - i)} = \\frac{2 - i}{5}.$$`,
    },
    {
      kind: 'input',
      question: 'Schrijf $\\dfrac{1 + i}{1 - i}$ als $a + bi$. Wat is $b$?',
      mode: 'number',
      answer: 1,
      hint: 'Vermenigvuldig boven en onder met $1 + i$.',
      explain: '$\\dfrac{(1 + i)^2}{(1 - i)(1 + i)} = \\dfrac{1 + 2i - 1}{2} = i$. Dus $a = 0$ en $b = 1$.',
    },
    {
      kind: 'code',
      title: 'Elke kwadratische vergelijking oplosbaar',
      body: 'Python kent complexe getallen: `1j` is $i$, en `cmath.sqrt` trekt ook wortels uit negatieve getallen. Schrijf `wortels(a, b, c)` die de twee oplossingen van $ax^2 + bx + c = 0$ als tuple teruggeeft, met de abc-formule. Ook als de discriminant negatief is.',
      lang: 'python',
      starter: `import cmath

def wortels(a, b, c):
    D = b * b - 4 * a * c
    return (0, 0)
`,
      solution: `import cmath

def wortels(a, b, c):
    D = b * b - 4 * a * c
    s = cmath.sqrt(D)
    return ((-b + s) / (2 * a), (-b - s) / (2 * a))
`,
      tests: [
        { name: 'x² + 1 = 0', code: 'assert_equal(set(wortels(1, 0, 1)), {1j, -1j})' },
        { name: 'x² − 3x + 2 = 0', code: 'assert_equal(set(wortels(1, -3, 2)), {1, 2})' },
        { name: 'x² + 2x + 5 = 0', code: 'assert_equal(set(wortels(1, 2, 5)), {-1 + 2j, -1 - 2j})' },
      ],
      hint: '`s = cmath.sqrt(D)`, en dan $\\frac{-b \\pm s}{2a}$.',
      explain: 'Met complexe getallen heeft **elke** kwadratische vergelijking twee oplossingen (soms twee keer dezelfde). Dat blijkt voor elke graad te gelden: zie de les over wortels.',
    },
  ],
};

const vermenigvuldigen: Lesson = {
  id: 'cx-vermenigvuldigen',
  title: 'Vermenigvuldigen is draaien',
  summary: 'In poolcoördinaten wordt vermenigvuldigen eenvoudig: lengtes keer, hoeken plus.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Lengte en richting',
      body: `Een punt in het vlak kun je ook beschrijven met een **lengte** en een **richting**. De lengte is $r = |z|$. De richting is de hoek $\\varphi$ met de positieve horizontale as, tegen de klok in. Die hoek heet het **argument**.

Zo heeft $i$ lengte $1$ en argument $90^\\circ$. En $1 + i$ heeft lengte $\\sqrt 2$ en argument $45^\\circ$.`,
    },
    {
      kind: 'input',
      question: 'Wat is het argument van $-1$, in graden?',
      mode: 'number',
      answer: 180,
      unit: '°',
      explain: '$-1$ ligt op de horizontale as, aan de linkerkant: een halve slag, $180^\\circ$.',
    },
    {
      kind: 'learn',
      title: 'Lengtes keer, hoeken plus',
      body: `Nu het verrassende. Vermenigvuldig je twee complexe getallen, dan **vermenigvuldigen de lengtes** en **tellen de hoeken op**.

Sleep $z$ en $w$, en kijk naar de hoeken en lengtes van de zwarte pijl.`,
      widget: { type: 'complexmul', props: { z0: [1.5, 1], w0: [0.5, 1.2] } },
    },
    {
      kind: 'choice',
      question: 'Wat doet vermenigvuldigen met $i$ meetkundig?',
      options: [
        { text: 'Een kwartslag ($90^\\circ$) tegen de klok in draaien', correct: true, why: '$|i| = 1$ en het argument van $i$ is $90^\\circ$: de lengte blijft gelijk, de hoek wordt $90^\\circ$ groter.' },
        { text: 'Spiegelen in de horizontale as', why: 'Dat doet de geconjugeerde, $z \\mapsto \\bar z$.' },
        { text: 'Het getal omhoog schuiven', why: 'Dat zou optellen met $i$ zijn.' },
      ],
      explain: 'Twee keer een kwartslag is een halve slag: $i \\cdot i = -1$. Dat is de meetkundige reden dat $i^2 = -1$.',
    },
    {
      kind: 'input',
      question: 'Als $|z| = 2$ en $|w| = 3$, wat is dan $|z^2 w|$?',
      mode: 'number',
      answer: 12,
      explain: 'Lengtes vermenigvuldigen: $2 \\cdot 2 \\cdot 3 = 12$.',
    },
    {
      kind: 'input',
      question: 'Wat is $(1 + i)^8$?',
      mode: 'number',
      answer: 16,
      hint: '$1 + i$ heeft lengte $\\sqrt2$ en hoek $45^\\circ$.',
      explain: 'Lengte $(\\sqrt2)^8 = 16$, hoek $8 \\cdot 45^\\circ = 360^\\circ$: een hele slag. Dus precies $16$.',
    },
    {
      kind: 'learn',
      title: 'In formules',
      body: `Met lengte $r$ en hoek $\\varphi$ schrijf je

$$z = r(\\cos\\varphi + i\\sin\\varphi).$$

Want $r\\cos\\varphi$ is de horizontale coördinaat en $r\\sin\\varphi$ de verticale. Dat heet de **poolvorm** van $z$.`,
    },
    {
      kind: 'learn',
      title: 'Waarom de hoeken optellen',
      body: `Vermenigvuldig twee getallen met lengte $1$:

$$\\begin{aligned} &(\\cos a + i\\sin a)(\\cos b + i\\sin b) \\\\ &\\quad = (\\cos a\\cos b - \\sin a\\sin b) \\\\ &\\qquad + i(\\sin a\\cos b + \\cos a\\sin b) \\end{aligned}$$

Tussen de haakjes staan precies de **somformules** uit de goniometrie: $\\cos(a + b)$ en $\\sin(a + b)$. Het product heeft dus hoek $a + b$. Wie complex kan vermenigvuldigen, hoeft die formules nooit meer uit het hoofd te leren.`,
    },
    {
      kind: 'learn',
      title: 'De formule van De Moivre',
      body: `Vermenigvuldig je een getal met lengte $1$ en hoek $\\varphi$ $n$ keer met zichzelf, dan wordt de hoek $n\\varphi$:

$$(\\cos\\varphi + i\\sin\\varphi)^n = \\cos n\\varphi + i\\sin n\\varphi.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is het argument van $(\\cos 10^\\circ + i\\sin 10^\\circ)^9$, in graden?',
      mode: 'number',
      answer: 90,
      unit: '°',
      explain: 'Volgens De Moivre: $9 \\cdot 10^\\circ = 90^\\circ$. Het getal is gewoon $i$.',
    },
    {
      kind: 'choice',
      question: 'Welke formule lees je af uit het **reële** deel van $(\\cos\\varphi + i\\sin\\varphi)^2$?',
      options: [
        { text: '$\\cos 2\\varphi = \\cos^2\\varphi - \\sin^2\\varphi$', correct: true, why: 'Uitwerken geeft $\\cos^2\\varphi - \\sin^2\\varphi + 2i\\sin\\varphi\\cos\\varphi$. Het reële deel moet $\\cos 2\\varphi$ zijn.' },
        { text: '$\\sin 2\\varphi = 2\\sin\\varphi\\cos\\varphi$', why: 'Die volgt uit het **imaginaire** deel.' },
        { text: '$\\cos^2\\varphi + \\sin^2\\varphi = 1$', why: 'Die volgt uit $|z|^2 = 1$, niet uit het kwadraat.' },
      ],
      explain: 'Twee verdubbelingsformules in één klap.',
    },
  ],
};

const euler: Lesson = {
  id: 'cx-euler',
  title: 'De formule van Euler',
  summary: 'Waarom $e^{i\\theta}$ een punt op de eenheidscirkel is, en $e^{i\\pi} = -1$.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Een klein beetje draaien',
      body: `Wat doet vermenigvuldigen met $1 + 0{,}01i$? Dat getal ligt vlak boven $1$. De lengte is $\\sqrt{1 + 0{,}0001} \\approx 1$, en de hoek is ongeveer $0{,}01$ radialen.

Vermenigvuldigen ermee is dus vooral: een **klein beetje draaien**.`,
    },
    {
      kind: 'choice',
      question: 'Je vermenigvuldigt $100$ keer met $1 + 0{,}01i$. Wat gebeurt er ongeveer?',
      options: [
        { text: 'Je draait in totaal ongeveer $1$ radiaal, en de lengte blijft bijna $1$', correct: true, why: 'Hoeken tellen op: $100 \\cdot 0{,}01 = 1$. Lengtes vermenigvuldigen, en $1{,}00005^{100}$ is nog steeds ongeveer $1$.' },
        { text: 'De lengte wordt $100$ keer zo groot', why: 'De lengte van $1 + 0{,}01i$ is bijna precies $1$.' },
        { text: 'Er gebeurt bijna niets', why: 'De kleine draaiingen tellen op tot een flinke hoek.' },
      ],
      explain: 'Hoe meer, hoe kleinere stapjes, hoe preciezer je op de cirkel blijft. Dat is de kern van de formule van Euler.',
    },
    {
      kind: 'learn',
      title: 'De limiet',
      body: `Een macht met een imaginaire exponent kun je niet uitleggen als herhaald vermenigvuldigen. Maar $e^x$ kun je ook als limiet schrijven:

$$e^{z} = \\lim_{n \\to \\infty} \\left(1 + \\frac{z}{n}\\right)^n.$$

Neem $z = i\\theta$. Dan is elke factor $1 + i\\theta/n$ een klein draaitje over hoek $\\theta/n$. Samen: een draaiing over hoek $\\theta$. Schuif $n$ omhoog en kijk waar je uitkomt.`,
      widget: { type: 'euler', props: { theta0: 3.14159 } },
    },
    {
      kind: 'learn',
      title: 'De formule',
      body: `In de limiet is de lengte precies $1$ en de hoek precies $\\theta$. Dat geeft de **formule van Euler**:

$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta.$$

Voor elke $\\theta$ ligt $e^{i\\theta}$ dus op de cirkel met straal $1$, op hoek $\\theta$ (in radialen).`,
    },
    {
      kind: 'input',
      question: 'Wat is $e^{i\\pi}$?',
      mode: 'number',
      answer: -1,
      explain: '$\\cos\\pi + i\\sin\\pi = -1 + 0i$: een halve slag. Herschreven: $e^{i\\pi} + 1 = 0$, met de vijf belangrijkste constanten van de wiskunde in één vergelijking.',
    },
    {
      kind: 'choice',
      question: 'Wat is $e^{i\\pi/2}$?',
      options: [
        { text: '$i$', correct: true, why: 'Een kwartslag: $\\cos 90^\\circ + i\\sin 90^\\circ = i$.' },
        { text: 'Niet gedefinieerd', why: 'Het is gewoon gedefinieerd: een kwartslag vanaf $1$.' },
        { text: '$e^{\\pi/2} \\approx 4{,}81$', why: 'De $i$ in de exponent maakt van groeien draaien.' },
      ],
      explain: 'Een hele slag is $2\\pi$, dus $e^{2\\pi i} = 1$.',
    },
    {
      kind: 'learn',
      title: 'Via de Taylorreeks',
      body: `Je kunt het ook zien met de reeks $e^x = 1 + x + \\tfrac{x^2}{2!} + \\tfrac{x^3}{3!} + \\cdots$ Vul $x = i\\theta$ in. Door $i^2 = -1$, $i^3 = -i$ en $i^4 = 1$ wisselen de tekens. Sorteer de termen met en zonder $i$:

$$\\begin{aligned} e^{i\\theta} &= \\Big(1 - \\tfrac{\\theta^2}{2!} + \\tfrac{\\theta^4}{4!} - \\cdots\\Big) \\\\ &\\quad + i\\Big(\\theta - \\tfrac{\\theta^3}{3!} + \\tfrac{\\theta^5}{5!} - \\cdots\\Big) \\end{aligned}$$

De eerste reeks is precies die van $\\cos\\theta$, de tweede die van $\\sin\\theta$.`,
    },
    {
      kind: 'learn',
      title: 'De exponentiële vorm',
      body: `Elk complex getal kun je nu kort schrijven als $z = r\\,e^{i\\varphi}$: lengte $r$, hoek $\\varphi$. Vermenigvuldigen volgt de gewone rekenregels voor machten:

$$r_1 e^{i\\varphi_1} \\cdot r_2 e^{i\\varphi_2} = r_1 r_2\\, e^{i(\\varphi_1 + \\varphi_2)}.$$

Dat is "lengtes keer, hoeken plus", in één regel algebra. Natuurkundigen en ingenieurs beschrijven daarom elke trilling als $A e^{i\\omega t}$.`,
    },
    {
      kind: 'input',
      question: 'Het product $2e^{i\\pi/3} \\cdot 3e^{i\\pi/6}$ is van de vorm $bi$. Wat is $b$?',
      mode: 'number',
      answer: 6,
      explain: 'Lengte $2 \\cdot 3 = 6$, hoek $\\tfrac\\pi3 + \\tfrac\\pi6 = \\tfrac\\pi2$: recht omhoog. Dus $6i$.',
    },
    {
      kind: 'input',
      title: 'Een verrassing',
      body: 'Omdat $i = e^{i\\pi/2}$, is $i^i = \\left(e^{i\\pi/2}\\right)^i = e^{i \\cdot i \\cdot \\pi/2}$. En $i \\cdot i = -1$.',
      question: 'Bereken $i^i$ als kommagetal of als uitdrukking.',
      mode: 'number',
      answer: 'exp(-pi/2)',
      tolerance: 0.001,
      explain: '$i^i = e^{-\\pi/2} \\approx 0{,}2079$: een imaginair getal tot een imaginaire macht is een gewoon getal. (Strikt genomen is dit de *hoofdwaarde*. Omdat ook $i = e^{i(\\pi/2 + 2\\pi k)}$, heeft $i^i$ oneindig veel waarden $e^{-\\pi/2 - 2\\pi k}$.)',
    },
    {
      kind: 'code',
      title: 'Draaien met één vermenigvuldiging',
      body: 'In computergraphics draai je een punt om $0$ door het te vermenigvuldigen met $e^{i\\theta}$. Schrijf `draai(punten, hoek)` voor een lijst complexe getallen. Schrijf ook `draai_om(punten, hoek, c)` die om het punt `c` draait: schuif eerst `c` naar $0$, draai, en schuif terug.',
      lang: 'python',
      starter: `import cmath

def draai(punten, hoek):
    return punten

def draai_om(punten, hoek, c):
    return punten
`,
      solution: `import cmath

def draai(punten, hoek):
    r = cmath.exp(1j * hoek)
    return [p * r for p in punten]

def draai_om(punten, hoek, c):
    return [q + c for q in draai([p - c for p in punten], hoek)]
`,
      tests: [
        { name: 'kwartslag: 1 → i', code: 'import math\nq = draai([1], math.pi / 2)\nassert abs(q[0] - 1j) < 1e-9' },
        { name: 'halve slag', code: 'import math\nq = draai([1 + 1j, 2], math.pi)\nassert all(abs(a - b) < 1e-9 for a, b in zip(q, [-1 - 1j, -2]))' },
        { name: 'om een ander punt', code: 'import math\nq = draai_om([2 + 1j], math.pi / 2, 1 + 1j)\nassert abs(q[0] - (1 + 2j)) < 1e-9' },
      ],
      hint: '`cmath.exp(1j * hoek)` is het draaigetal. Voor `draai_om`: `[q + c for q in draai([p - c for p in punten], hoek)]`.',
      explain: 'Vergelijk dit met de draaimatrix uit de lineaire algebra: $e^{i\\theta}$ doet hetzelfde als $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$, verpakt in één getal.',
    },
  ],
};

const wortels: Lesson = {
  id: 'cx-wortels',
  title: 'Wortels en de hoofdstelling',
  summary: 'Waarom $z^n = 1$ precies $n$ oplossingen heeft, en elke veelterm volledig ontbindt.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Meer oplossingen dan je dacht',
      body: `Welke getallen geven tot de vierde macht $1$? Met gewone getallen: $1$ en $-1$. Maar ook $i^4 = 1$ en $(-i)^4 = 1$. Dus $z^4 = 1$ heeft **vier** oplossingen:

$$1,\\quad i,\\quad -1,\\quad -i.$$

Ze liggen als de hoeken van een vierkant op de cirkel met straal $1$.`,
    },
    {
      kind: 'learn',
      title: 'Eenheidswortels',
      body: `Zo werkt het altijd. Is $z^n = 1$, dan moet $|z| = 1$, en $n$ keer de hoek moet een hele slag zijn (of meerdere). Dat geeft precies $n$ oplossingen:

$$z_k = e^{2\\pi i k / n}, \\qquad k = 0, 1, \\ldots, n - 1.$$

Ze heten de $n$-de **eenheidswortels**, en liggen als een regelmatige $n$-hoek op de cirkel.`,
      widget: { type: 'roots', props: { n0: 6, mode0: 'roots' } },
    },
    {
      kind: 'input',
      question: 'Wat is de hoek (in graden) van de eenheidswortel $z_1$ voor $n = 6$?',
      mode: 'number',
      answer: 60,
      unit: '°',
      explain: '$\\tfrac{360^\\circ}{6} = 60^\\circ$. De zes oplossingen liggen op $0^\\circ, 60^\\circ, \\ldots, 300^\\circ$.',
    },
    {
      kind: 'choice',
      question: 'Wat is de som van alle $n$-de eenheidswortels, voor $n \\geq 2$?',
      options: [
        { text: '$0$', correct: true, why: 'Door de symmetrie heffen de pijlen elkaar op. Met formules: het is een meetkundige reeks $\\frac{1 - z^n}{1 - z}$, en $z^n = 1$.' },
        { text: '$1$', why: 'Dat is de som als je alleen $z_0 = 1$ neemt.' },
        { text: '$n$', why: 'Dat zou gelden als ze allemaal $1$ waren.' },
      ],
      explain: 'Bij $n = 4$: $1 + i - 1 - i = 0$. Dit eenvoudige feit is de basis van de discrete Fouriertransformatie, en daarmee van mp3, jpeg en elke spectrumanalyse.',
    },
    {
      kind: 'learn',
      title: 'Andere wortels',
      body: `Ook $z^3 = 8$ heeft drie oplossingen. Eén ken je: $z = 2$. De andere twee hebben ook lengte $2$ (want $2^3 = 8$), en liggen op $\\pm 120^\\circ$, zodat drie keer de hoek een hele slag is.`,
    },
    {
      kind: 'input',
      question: 'Wat is het reële deel van de twee andere oplossingen van $z^3 = 8$?',
      mode: 'number',
      answer: -1,
      hint: 'Een punt met lengte $2$ en hoek $120^\\circ$ heeft reëel deel $2\\cos 120^\\circ$.',
      explain: '$2\\cos 120^\\circ = 2 \\cdot -\\tfrac12 = -1$. De oplossingen zijn $2$ en $-1 \\pm i\\sqrt3$.',
    },
    {
      kind: 'learn',
      title: 'De hoofdstelling van de algebra',
      body: `**Stelling (Gauss, $1799$).** Elke veelterm van graad $n \\geq 1$ heeft precies $n$ complexe nulpunten, als je dubbele nulpunten dubbel telt.

Dat is opmerkelijk. Om $x^2 + 1 = 0$ op te lossen voegden we één getal $i$ toe. En daarmee blijkt **elke** veeltermvergelijking oplosbaar. Je hoeft nooit meer nieuwe getallen uit te vinden.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel complexe nulpunten heeft $z^5 + z + 1$, dubbele dubbel geteld?',
      mode: 'number',
      answer: 5,
      explain: 'De graad is $5$, dus precies $5$ nulpunten. Welke dat zijn, zegt de stelling niet: alleen dat ze er zijn.',
    },
    {
      kind: 'choice',
      question: 'Een veelterm met alleen **reële** coëfficiënten heeft nulpunt $3 + 2i$. Wat weet je dan zeker?',
      options: [
        { text: 'Ook $3 - 2i$ is een nulpunt', correct: true, why: 'Spiegelen verandert reële coëfficiënten niet, dus $\\overline{p(z)} = p(\\bar z)$. Is $p(z) = 0$, dan ook $p(\\bar z) = 0$.' },
        { text: 'Ook $-3 - 2i$ is een nulpunt', why: 'Dat volgt niet. $(z - 3)^2 + 4$ heeft nulpunten $3 \\pm 2i$, maar niet $-3 - 2i$.' },
        { text: 'De graad is minstens $3$', why: '$(z - 3)^2 + 4$ heeft graad $2$ en dit nulpunt.' },
      ],
      explain: 'Bij reële veeltermen komen niet-reële nulpunten dus altijd in spiegelparen.',
    },
    {
      kind: 'learn',
      title: 'Machten van een willekeurig getal',
      body: `Kies een $z$ en bekijk $z, z^2, z^3, \\ldots$ Elke stap draait over de hoek van $z$ en vermenigvuldigt de lengte met $|z|$.

- Bij $|z| < 1$: een spiraal naar binnen.
- Bij $|z| = 1$: rondjes op de cirkel.
- Bij $|z| > 1$: een spiraal naar buiten.

Sleep $z$ en probeer het.`,
      widget: { type: 'roots', props: { n0: 12, mode0: 'powers' } },
    },
    {
      kind: 'choice',
      question: 'Wat doen de machten van $z = 0{,}9i$?',
      options: [
        { text: 'Ze spiralen naar $0$', correct: true, why: '$|0{,}9i| = 0{,}9 < 1$: elke stap wordt de lengte kleiner, en de hoek draait $90^\\circ$ verder.' },
        { text: 'Ze lopen rondjes op de cirkel', why: 'Dat gebeurt alleen bij lengte precies $1$.' },
        { text: 'Ze spiralen naar buiten', why: 'Daarvoor moet de lengte groter dan $1$ zijn.' },
      ],
      explain: 'Begrensd of ontsnappend: precies dit verschil definieert in de laatste les de Mandelbrotverzameling.',
    },
    {
      kind: 'code',
      title: 'Alle n-de machtswortels',
      body: 'Schrijf `wortels_van(w, n)` die alle $n$ oplossingen van $z^n = w$ teruggeeft. Schrijf $w = r e^{i\\varphi}$ met `abs(w)` en `cmath.phase(w)`. Dan zijn de oplossingen $r^{1/n} e^{i(\\varphi + 2\\pi k)/n}$ voor $k = 0, \\ldots, n - 1$.',
      lang: 'python',
      starter: `import cmath, math

def wortels_van(w, n):
    r, phi = abs(w), cmath.phase(w)
    return []
`,
      solution: `import cmath, math

def wortels_van(w, n):
    r, phi = abs(w), cmath.phase(w)
    return [r ** (1 / n) * cmath.exp(1j * (phi + 2 * math.pi * k) / n) for k in range(n)]
`,
      tests: [
        { name: 'z³ = 8 heeft drie oplossingen', code: 'assert_equal(len(wortels_van(8, 3)), 3)' },
        { name: 'elke oplossing klopt', code: 'assert all(abs(z ** 5 - (3 - 4j)) < 1e-9 for z in wortels_van(3 - 4j, 5))' },
        { name: '2 zit erbij voor z³ = 8', code: 'assert any(abs(z - 2) < 1e-9 for z in wortels_van(8, 3))' },
        { name: 'eenheidswortels tellen op tot 0', code: 'assert abs(sum(wortels_van(1, 7))) < 1e-9' },
      ],
      hint: 'Een lijst-comprehensie over `k in range(n)`, met `cmath.exp(1j * ...)` voor de draaiing.',
      explain: 'De lengtes zijn allemaal $r^{1/n}$; alleen de hoeken verschillen, telkens $\\tfrac{360^\\circ}{n}$.',
    },
  ],
};

const mandelbrot: Lesson = {
  id: 'cx-mandelbrot',
  title: 'De Mandelbrotverzameling',
  summary: 'Eén regel, $z \\mapsto z^2 + c$, en oneindig veel detail.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Steeds dezelfde stap',
      body: `Kies een getal $c$. Begin bij $z_0 = 0$ en herhaal steeds dezelfde stap: kwadrateer, en tel $c$ op.

$$z_{k+1} = z_k^2 + c.$$

Neem $c = 1$. Dan krijg je $0$, $1$, $2$, $5$, $26$, $677$, … De rij schiet naar oneindig.`,
    },
    {
      kind: 'input',
      question: 'Neem $c = -1$. Wat is $z_4$?',
      mode: 'number',
      answer: 0,
      hint: 'Begin bij $z_0 = 0$ en reken vier stappen uit.',
      explain: '$z_1 = 0 - 1 = -1$, $z_2 = 1 - 1 = 0$, $z_3 = -1$, $z_4 = 0$. De rij springt heen en weer, en blijft dus begrensd.',
    },
    {
      kind: 'learn',
      title: 'De verzameling',
      body: `Voor sommige $c$ blijft de rij $z_0, z_1, z_2, \\ldots$ begrensd, zoals bij $c = -1$. Voor andere schiet hij naar oneindig, zoals bij $c = 1$.

De **Mandelbrotverzameling** $M$ bestaat uit alle complexe $c$ waarvoor de rij begrensd blijft. Tik in de figuur op een punt om de rij te zien, of zoom in.`,
      widget: { type: 'mandelbrot', props: { maxIter0: 80 } },
    },
    {
      kind: 'choice',
      question: 'Ligt $c = i$ in de Mandelbrotverzameling?',
      options: [
        { text: 'Ja: de rij wordt periodiek', correct: true, why: '$z_1 = i$, $z_2 = -1 + i$, $z_3 = -i$, $z_4 = -1 + i$, … Vanaf $z_2$ wisselen twee waarden elkaar af.' },
        { text: 'Nee, want $|i| = 1$ en dat groeit', why: 'Reken de eerste paar stappen uit: er groeit niets.' },
        { text: 'Nee, want alleen gewone getallen $c$ kunnen erin liggen', why: 'Het grootste deel van $M$ ligt buiten de horizontale as.' },
      ],
      explain: 'Reken mee: $(-1 + i)^2 = 1 - 2i - 1 = -2i$, plus $i$ geeft $-i$.',
    },
    {
      kind: 'learn',
      title: 'Wanneer weet je het zeker?',
      body: `Je kunt niet eindeloos doorrekenen. Gelukkig is er een harde grens.

**Stelling.** Wordt ooit $|z_k| > 2$, dan gaat de rij naar oneindig.

*Schets* (voor $|c| \\leq 2$): als $|z| > 2$, dan is $|z^2 + c| \\geq |z|^2 - |z| = |z|(|z| - 1)$, en $|z| - 1 > 1$. Elke stap wordt $|z|$ dus met een factor groter dan $1$ vermenigvuldigd.`,
    },
    {
      kind: 'choice',
      question: 'Welke van deze punten liggen in $M$? Kies alle goede.',
      multi: true,
      options: [
        { text: '$c = -1$', correct: true, why: '$0, -1, 0, -1, \\ldots$: periodiek.' },
        { text: '$c = -2$', correct: true, why: '$0, -2, 2, 2, 2, \\ldots$: blijft precies op de grens hangen.' },
        { text: '$c = 0{,}5$', why: '$0;\\ 0{,}5;\\ 0{,}75;\\ 1{,}06;\\ 1{,}63;\\ 3{,}15; \\ldots$: ontsnapt.' },
        { text: '$c = 2$', why: '$0, 2, 6, \\ldots$: ontsnapt direct.' },
      ],
      explain: 'Op de horizontale as is $M$ precies het stuk van $-2$ tot en met $\\tfrac14$.',
    },
    {
      kind: 'learn',
      title: 'De kleuren',
      body: `Waar komen de kleuren in Mandelbrotplaatjes vandaan? Voor elk punt $c$ buiten $M$ tel je hoeveel stappen het duurt voordat $|z_k| > 2$. Dat aantal bepaalt de kleur. Punten die binnen een maximum aantal stappen niet ontsnappen, kleur je zwart.

Zo zie je dat punten vlak bij de rand pas heel laat ontsnappen.`,
    },
    {
      kind: 'code',
      title: 'Ontsnappingstijd',
      body: 'Schrijf `ontsnap(c, max_iter)`: het aantal stappen $k$ waarna voor het eerst $|z_k| > 2$, of `max_iter` als dat binnen `max_iter` stappen niet gebeurt.',
      lang: 'python',
      starter: `def ontsnap(c, max_iter):
    z = 0
    return max_iter
`,
      solution: `def ontsnap(c, max_iter):
    z = 0
    for k in range(1, max_iter + 1):
        z = z * z + c
        if abs(z) > 2:
            return k
    return max_iter
`,
      tests: [
        { name: 'c = 1 ontsnapt na 3 stappen', code: 'assert_equal(ontsnap(1, 100), 3)' },
        { name: 'c = 2 ontsnapt na 2 stappen', code: 'assert_equal(ontsnap(2, 100), 2)' },
        { name: 'c = −2 blijft op de rand', code: 'assert_equal(ontsnap(-2, 500), 500)' },
        { name: 'c = i is begrensd', code: 'assert_equal(ontsnap(1j, 1000), 1000)' },
      ],
      hint: 'Een `for k in range(1, max_iter + 1)`-lus: eerst `z = z * z + c`, dan controleren of `abs(z) > 2`.',
      explain: 'Plak deze functie in het Lab en print een raster met `"#" if ontsnap(complex(x, y), 50) == 50 else " "`: je tekent de Mandelbrotverzameling in tekst. Ondanks de eenvoudige regel is nog altijd niet bewezen of de rand van $M$ overal "netjes" is (het MLC-vermoeden).',
    },
  ],
};

export const complex: Course = {
  id: 'complexe-getallen',
  track: 'wiskunde',
  title: 'Complexe getallen',
  tagline: 'Getallen die draaien: van √−1 tot de formule van Euler en de Mandelbrotverzameling.',
  description: 'Complexe getallen begonnen als een rekentruc die niemand vertrouwde. Ze bleken de natuurlijke taal voor alles wat draait of trilt: wisselstroom, golven, signaalverwerking, kwantummechanica. In deze cursus ontdek je dat vermenigvuldigen met een complex getal een draaiing is, waarom $e^{i\\pi} = -1$ geen toeval is, en hoe uit $z^2 + c$ het beroemdste fractal ontstaat.',
  level: 'gevorderd',
  art: 'spiral',
  prereq: ['fundamenten'],
  lessons: [vlak, vermenigvuldigen, euler, wortels, mandelbrot],
  planned: [
    { title: 'Complexe functies en conforme afbeeldingen', summary: 'Hoe $z \\mapsto z^2$ of $z \\mapsto 1/z$ het vlak vervormt.' },
    { title: 'Juliaverzamelingen', summary: 'Het zusje van Mandelbrot: vaste $c$, variabel startpunt.' },
    { title: 'Wisselstroom en fasoren', summary: 'Complexe getallen in de elektrotechniek.' },
  ],
};
