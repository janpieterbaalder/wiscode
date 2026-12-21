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

const conform: Lesson = {
  id: 'cx-conform',
  title: 'Complexe functies en conforme afbeeldingen',
  summary: 'Hoe $z \\mapsto z^2$ of $z \\mapsto 1/z$ het vlak vervormt.',
  minutes: 13,
  steps: [
    {
      kind: 'learn',
      title: 'Een functie van het vlak',
      body: `Een complexe functie stuurt elk punt $z$ van het vlak naar een punt $f(z)$. Een grafiek tekenen lukt niet: daarvoor heb je vier dimensies nodig, twee voor $z$ en twee voor $f(z)$.

Daarom kijken we hoe de functie een **rooster** vervormt. Schuif van $0$ naar $1$ en zie het rooster bewegen. Begin met $i \\cdot z$.`,
      widget: { type: 'conform', props: { fn0: 'i' } },
    },
    {
      kind: 'choice',
      question: 'Wat doet $z \\mapsto i \\cdot z$ met het vlak?',
      options: [
        { text: 'Het draait alles een kwartslag tegen de klok in, om $0$', correct: true, why: 'Vermenigvuldigen met $i$ telt $90°$ bij de hoek op en laat de lengte gelijk.' },
        { text: 'Het spiegelt alles in de reële as', why: 'Spiegelen doet $z \\mapsto \\bar z$. Kijk hoe het rooster in de figuur draait.' },
        { text: 'Het schuift alles een stukje omhoog', why: 'Omhoog schuiven is $z \\mapsto z + i$: optellen, niet vermenigvuldigen.' },
      ],
      explain: 'Dat zag je al bij het vermenigvuldigen: lengtes vermenigvuldigen, hoeken tellen op.',
    },
    {
      kind: 'learn',
      title: 'Kwadrateren',
      body: `Bij $z \\mapsto z^2$ wordt de lengte gekwadrateerd en de hoek verdubbeld. Het kwart van het vlak rechtsboven, met hoeken van $0°$ tot $90°$, wordt zo de hele bovenste helft, met hoeken van $0°$ tot $180°$.`,
      widget: { type: 'conform', props: { fn0: 'kwadraat' } },
    },
    {
      kind: 'input',
      question: 'Waar komt $i$ terecht onder $z \\mapsto z^2$?',
      mode: 'number',
      answer: -1,
      explain: '$i^2 = -1$. De hoek gaat van $90°$ naar $180°$.',
    },
    {
      kind: 'input',
      question: 'En $1 + i$?',
      mode: 'text',
      answer: ['2i', '0+2i'],
      placeholder: 'bijvoorbeeld 3+4i',
      hint: '$(1 + i)^2 = 1 + 2i + i^2$.',
      explain: '$(1 + i)^2 = 1 + 2i - 1 = 2i$. Lengte $\\sqrt2$ wordt $2$, hoek $45°$ wordt $90°$.',
    },
    {
      kind: 'learn',
      title: 'Hoeken blijven heel',
      body: `Kijk naar het rode vakje. Het wordt groter en draait, maar de blauwe en rode lijnen blijven elkaar **loodrecht** snijden. Dat geldt overal in het rooster.

Een afbeelding die hoeken bewaart, heet **conform**. Kleine vierkantjes blijven vierkantjes, al worden ze groter, kleiner of gedraaid. Elke complexe functie die je kunt differentiëren is conform, behalve op de plekken waar de afgeleide $0$ is.`,
    },
    {
      kind: 'input',
      question: 'De positieve reële as en de positieve imaginaire as maken in $0$ een hoek van $90°$. Hoe groot is de hoek tussen hun beelden onder $z^2$?',
      mode: 'number',
      answer: 180,
      unit: '°',
      explain: 'Hoeken vanuit $0$ verdubbelen. In $0$ is $z^2$ dus niet conform: daar is de afgeleide $2z = 0$.',
    },
    {
      kind: 'learn',
      title: 'Omkeren',
      body: `Bij $z \\mapsto 1/z$ wordt de lengte omgekeerd: $|1/z| = 1/|z|$. Wat dicht bij $0$ ligt, komt ver weg, en andersom. Rechte lijnen worden cirkels.`,
      widget: { type: 'conform', props: { fn0: 'omgekeerd' } },
    },
    {
      kind: 'input',
      question: 'Waar komt $i$ terecht onder $z \\mapsto 1/z$?',
      mode: 'text',
      answer: ['-i', '0-i', '-1i'],
      placeholder: 'bijvoorbeeld 2i',
      hint: 'Welk getal geeft $1$ als je het met $i$ vermenigvuldigt?',
      explain: '$i \\cdot (-i) = -i^2 = 1$, dus $1/i = -i$.',
    },
    {
      kind: 'learn',
      title: 'De e-macht',
      body: `Uit de les over Euler weet je: $e^{x + iy} = e^x(\\cos y + i \\sin y)$. Het reële deel $x$ bepaalt de lengte $e^x$, het imaginaire deel $y$ de hoek. Horizontale lijnen worden daardoor stralen vanuit $0$, verticale lijnen worden cirkelbogen.`,
      widget: { type: 'conform', props: { fn0: 'exp' } },
    },
    {
      kind: 'choice',
      question: 'Een zeekaart in de projectie van Mercator is conform. Wat klopt daardoor op de kaart?',
      options: [
        { text: 'Hoeken: een vaste kompaskoers is een rechte lijn', correct: true, why: 'Daarom gebruiken zeevaarders de kaart al sinds de zestiende eeuw.' },
        { text: 'Oppervlaktes: Groenland is zo groot als het echt is', why: 'Juist niet: Groenland lijkt op een Mercatorkaart even groot als Afrika, terwijl Afrika ruim tien keer zo groot is.' },
        { text: 'Afstanden: elke centimeter is overal even veel kilometer', why: 'Dat kan geen platte kaart van een bol. Bij Mercator worden afstanden naar de polen toe steeds groter getekend.' },
      ],
      explain: 'Conform betekent: hoeken kloppen, en kleine vormen kloppen. Grote oppervlaktes kunnen flink vertekenen.',
    },
    {
      kind: 'code',
      title: 'Kwadrateren met de hand',
      body: 'Python rekent met `complex`, maar het is goed om de formule zelf te kennen. Schrijf `kwadraat(a, b)` die het kwadraat van $a + bi$ teruggeeft als paar `(reëel deel, imaginair deel)`. Gebruik $(a + bi)^2 = a^2 - b^2 + 2abi$.',
      lang: 'python',
      starter: `def kwadraat(a, b):
    return (a * a, b * b)

print(kwadraat(1, 1))
`,
      solution: `def kwadraat(a, b):
    return (a * a - b * b, 2 * a * b)

print(kwadraat(1, 1))
`,
      tests: [
        { name: 'i in het kwadraat', code: 'assert_equal(kwadraat(0, 1), (-1, 0))' },
        { name: '1 + i', code: 'assert_equal(kwadraat(1, 1), (0, 2))' },
        { name: '3 + 4i', code: 'assert_equal(kwadraat(3, 4), (-7, 24))' },
        { name: 'klopt met Python', code: 'for a, b in [(2, -1), (-1.5, 0.5), (0.3, 0.7)]:\n    z = complex(a, b) ** 2\n    re, im = kwadraat(a, b)\n    assert abs(re - z.real) < 1e-9 and abs(im - z.imag) < 1e-9, (a, b)' },
      ],
      hint: 'Het reële deel is `a * a - b * b`, want $i^2 = -1$. Het imaginaire deel is `2 * a * b`.',
      explain: 'Precies de rekenregel achter het verdubbelen van de hoek en het kwadrateren van de lengte.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Een complexe functie bekijk je via wat ze met een rooster doet.
- $i \\cdot z$ draait, $z^2$ verdubbelt hoeken vanuit $0$, $1/z$ keert binnen en buiten om, $e^z$ maakt van lijnen stralen en cirkels.
- **Conform**: hoeken blijven gelijk. Dat geldt voor complexe functies die je kunt differentiëren, behalve waar de afgeleide $0$ is.`,
    },
  ],
};

const julia: Lesson = {
  id: 'cx-julia',
  title: 'Juliaverzamelingen',
  summary: 'Het zusje van Mandelbrot: vaste $c$, variabel startpunt.',
  minutes: 12,
  steps: [
    {
      kind: 'learn',
      title: 'Andersom kijken',
      body: `Bij de Mandelbrotverzameling begon je altijd bij $z_0 = 0$ en varieerde je $c$. Draai het nu om: **houd $c$ vast** en kies steeds een ander **startpunt** $z_0$. Herhaal weer $z \\mapsto z^2 + c$.

De startpunten waarvan de reeks begrensd blijft, vormen de **gevulde Juliaverzameling** van $c$.`,
    },
    {
      kind: 'learn',
      title: 'Het eenvoudigste geval',
      body: `Bij $c = 0$ is de stap gewoon kwadrateren: $z \\mapsto z^2$. Een startpunt met $|z_0| < 1$ wordt steeds kleiner, een startpunt met $|z_0| > 1$ steeds groter.`,
      widget: { type: 'julia', props: { c0: 'nul' } },
    },
    {
      kind: 'input',
      question: 'Bij $c = 0$ begin je bij $z_0 = 2$. Wat is $z_3$?',
      mode: 'number',
      answer: 256,
      explain: '$2 \\to 4 \\to 16 \\to 256$. Deze reeks vliegt weg.',
    },
    {
      kind: 'choice',
      question: 'Welke startpunten blijven bij $c = 0$ begrensd?',
      options: [
        { text: 'Alle $z_0$ met $|z_0| \\leq 1$: de eenheidsschijf', correct: true, why: 'Lengtes worden gekwadrateerd: kleiner dan $1$ blijft klein, groter dan $1$ groeit.' },
        { text: 'Alleen $z_0 = 0$', why: 'Ook $z_0 = 0{,}5$ blijft klein: $0{,}25$, $0{,}0625$, …' },
        { text: 'Alle reële getallen', why: '$z_0 = 2$ is reëel, maar $2, 4, 16, \\ldots$ groeit zonder grens.' },
      ],
      explain: 'Bij $c = 0$ is de Juliaverzameling een gewone cirkel. Andere waarden van $c$ geven veel wildere vormen.',
    },
    {
      kind: 'learn',
      title: 'Het konijn',
      body: `Kies "konijn": $c \\approx -0{,}123 + 0{,}745i$. Deze vorm heet het konijn van Douady, naar de Franse wiskundige Adrien Douady. Probeer ook $c = -1$ en $c = i$, of schuif zelf met $c$.`,
      widget: { type: 'julia', props: { c0: 'konijn' } },
    },
    {
      kind: 'choice',
      question: 'Bij $c = -1$ begin je bij $z_0 = 0$. Wat doet de reeks?',
      options: [
        { text: 'Hij springt heen en weer tussen $0$ en $-1$', correct: true, why: '$0^2 - 1 = -1$ en $(-1)^2 - 1 = 0$. Begrensd dus.' },
        { text: 'Hij vliegt weg', why: 'Reken het na: $0 \\to -1 \\to 0 \\to -1 \\to \\ldots$' },
        { text: 'Hij gaat naar $1$', why: '$0^2 - 1 = -1$, niet $1$.' },
      ],
      explain: 'Dat $0$ begrensd blijft, betekent dat $c = -1$ in de Mandelbrotverzameling ligt.',
    },
    {
      kind: 'learn',
      title: 'Eén stuk of stof',
      body: `In de jaren rond 1918, zonder computers, ontdekten de Franse wiskundigen Gaston Julia en Pierre Fatou iets verrassends. Wat er met het startpunt $0$ gebeurt, bepaalt de vorm van de hele Juliaverzameling:

- blijft $0$ begrensd (dus $c$ ligt in de Mandelbrotverzameling), dan is de Juliaverzameling **één samenhangend stuk**;
- vliegt $0$ weg, dan valt de Juliaverzameling uiteen in **stof**: oneindig veel losse punten.

De Mandelbrotverzameling is dus een soort landkaart van alle Juliaverzamelingen. Kies "stof" in de figuur.`,
      widget: { type: 'julia', props: { c0: 'stof' } },
    },
    {
      kind: 'choice',
      question: 'Bij $c = 0{,}3$ vliegt de reeks vanaf $0$ weg: $0$, $0{,}3$, $0{,}39$, … Hoe ziet de Juliaverzameling eruit?',
      options: [
        { text: 'Als stof: losse punten zonder samenhang', correct: true, why: '$0$ is niet begrensd, dus $c = 0{,}3$ ligt buiten de Mandelbrotverzameling.' },
        { text: 'Als één samenhangend stuk', why: 'Dat geldt alleen als $0$ begrensd blijft.' },
        { text: 'Als een gewone cirkel', why: 'Een cirkel krijg je bij $c = 0$.' },
      ],
      explain: 'Schuif in de figuur het reële deel van $c$ naar $0{,}3$ en het imaginaire deel naar $0$.',
    },
    {
      kind: 'code',
      title: 'Blijft het begrensd?',
      body: 'Schrijf `begrensd(z0, c, stappen)`: `True` als de reeks $z_0, z_0^2 + c, \\ldots$ binnen dat aantal stappen nooit verder dan $2$ van $0$ komt, anders `False`. Gebruik `abs(z)` voor de afstand tot $0$.',
      lang: 'python',
      starter: `def begrensd(z0, c, stappen):
    z = z0
    for k in range(stappen):
        if abs(z) > 2:
            return False
        z = z * z   # c vergeten
    return abs(z) <= 2

print(begrensd(0, 0.3, 100))
`,
      solution: `def begrensd(z0, c, stappen):
    z = z0
    for k in range(stappen):
        if abs(z) > 2:
            return False
        z = z * z + c
    return abs(z) <= 2

print(begrensd(0, 0.3, 100))
`,
      tests: [
        { name: 'c = 0, binnen de cirkel', code: 'assert_equal(begrensd(0.5, 0, 50), True)' },
        { name: 'c = 0, buiten de cirkel', code: 'assert_equal(begrensd(2, 0, 50), False)' },
        { name: 'c = −1, heen en weer', code: 'assert_equal(begrensd(0, -1, 100), True)' },
        { name: 'c = 0,3 vliegt weg', code: 'assert_equal(begrensd(0, 0.3, 100), False)' },
        { name: 'het konijn', code: 'assert_equal(begrensd(0, -0.123 + 0.745j, 200), True)' },
      ],
      hint: 'De stap is `z = z * z + c`.',
      explain: 'Precies wat de figuur voor elk pixel doet, met maximaal $120$ stappen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- **Juliaverzameling**: vaste $c$, alle startpunten waarvan $z \\mapsto z^2 + c$ begrensd blijft.
- Bij $c = 0$ is het de eenheidsschijf; andere $c$ geven fractals zoals het konijn.
- Ligt $c$ in de Mandelbrotverzameling, dan is de Juliaverzameling één stuk; anders is het stof.`,
    },
  ],
};

const fasoren: Lesson = {
  id: 'cx-fasoren',
  title: 'Wisselstroom en fasoren',
  summary: 'Complexe getallen in de elektrotechniek.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Het stopcontact',
      body: `De spanning in het stopcontact is geen vaste $230$ volt. Ze gaat op en neer als een golf, $50$ keer per seconde: **wisselspanning** van $50$ hertz.

De $230$ volt is een soort gemiddelde. De top van de golf ligt hoger, bij $230 \\cdot \\sqrt2 \\approx 325$ volt.`,
    },
    {
      kind: 'input',
      question: 'Hoeveel milliseconden duurt één volledige golf bij $50$ hertz?',
      mode: 'number',
      answer: 20,
      unit: 'ms',
      explain: '$1/50$ seconde $= 0{,}02$ s $= 20$ ms.',
    },
    {
      kind: 'learn',
      title: 'Een draaiende pijl',
      body: `Teken een pijl die rondjes draait. De hoogte van de pijlpunt, uitgezet tegen de tijd, is precies een golf. In complexe getallen: de pijl is $U e^{i\\omega t}$, en de spanning is het reële deel daarvan:

$$u(t) = U\\cos(\\omega t) = \\operatorname{Re}\\left(U e^{i\\omega t}\\right).$$

Zo'n draaiende pijl heet een **fasor**.`,
      widget: { type: 'fasor', props: { two0: false } },
    },
    {
      kind: 'choice',
      question: 'Hoe vaak draait de pijl rond bij het stopcontact?',
      options: [
        { text: '$50$ keer per seconde', correct: true, why: 'Eén rondje is één golf, en er zijn er $50$ per seconde.' },
        { text: 'Eén keer per seconde', why: 'Dan zou het $1$ hertz zijn. Het net is $50$ hertz.' },
        { text: '$230$ keer per seconde', why: '$230$ is de spanning in volt, niet het aantal rondjes.' },
      ],
      explain: 'Bij $50$ hertz is $\\omega = 2\\pi \\cdot 50 \\approx 314$ radialen per seconde.',
    },
    {
      kind: 'learn',
      title: 'Golven optellen',
      body: `In een stroomkring tel je vaak twee spanningen op met dezelfde frequentie maar een verschillend **faseverschil**: de ene golf loopt wat achter op de andere. Met sinussen is dat lastig rekenwerk.

Met fasoren is het eenvoudig: **tel de pijlen op**. Omdat beide pijlen even snel draaien, draait hun som mee als één stijve pijl. Kies "twee golven" en schuif met het faseverschil.`,
      widget: { type: 'fasor', props: { two0: true } },
    },
    {
      kind: 'input',
      question: 'Twee golven met amplitude $1$ en faseverschil $0°$. Wat is de amplitude van de som?',
      mode: 'number',
      answer: 2,
      explain: 'De pijlen wijzen dezelfde kant op: $1 + 1 = 2$.',
    },
    {
      kind: 'input',
      question: 'En bij een faseverschil van $180°$?',
      mode: 'number',
      answer: 0,
      explain: 'De pijlen wijzen precies tegen elkaar in: ze heffen elkaar op. Zo werken koptelefoons met ruisonderdrukking.',
    },
    {
      kind: 'input',
      question: 'En bij $90°$? Geef twee decimalen.',
      mode: 'number',
      answer: '2^0.5',
      tolerance: 0.005,
      hint: 'Twee loodrechte pijlen van lengte $1$: gebruik Pythagoras.',
      explain: '$\\sqrt{1^2 + 1^2} = \\sqrt2 \\approx 1{,}41$.',
    },
    {
      kind: 'learn',
      title: 'Weerstand, spoel en condensator',
      body: `In een gewone **weerstand** lopen stroom en spanning gelijk op. In een **spoel** loopt de stroom een kwart golf achter, in een **condensator** een kwart golf voor. Een kwart golf is $90°$: vermenigvuldigen met $i$ of $-i$.

Daarom geven elektrotechnici elk onderdeel een complexe **impedantie** $Z$. De wet van Ohm wordt $U = Z \\cdot I$, met complexe getallen. Een weerstand van $3$ ohm in serie met een spoel van $4$ ohm geeft

$$Z = 3 + 4i.$$`,
    },
    {
      kind: 'input',
      question: 'Hoe groot is $|Z|$ voor $Z = 3 + 4i$, in ohm?',
      mode: 'number',
      answer: 5,
      unit: 'Ω',
      explain: '$|3 + 4i| = \\sqrt{9 + 16} = 5$.',
    },
    {
      kind: 'input',
      question: 'De spanning over deze schakeling heeft amplitude $10$ volt. Wat is de amplitude van de stroom, in ampère?',
      mode: 'number',
      answer: 2,
      unit: 'A',
      explain: '$|I| = |U| / |Z| = 10 / 5 = 2$ ampère.',
    },
    {
      kind: 'learn',
      title: 'Steinmetz',
      body: `De Duits-Amerikaanse ingenieur Charles Steinmetz liet in 1893 zien hoe handig complexe getallen zijn voor wisselstroom. Differentiëren naar de tijd wordt vermenigvuldigen met $i\\omega$, golven optellen wordt pijlen optellen. Een rekentruc die niemand vertrouwde, werd zo gereedschap voor het hele elektriciteitsnet.`,
    },
    {
      kind: 'code',
      title: 'Fasoren optellen',
      body: 'Een fasor is een paar `(amplitude, fase in graden)`. Schrijf `som(fasoren)` die de amplitude en fase van de som teruggeeft. `cmath.rect(r, hoek)` maakt een complex getal uit lengte en hoek in radialen; `abs` en `cmath.phase` gaan terug.',
      lang: 'python',
      starter: `import cmath, math

def som(fasoren):
    amplitude, fase = 0, 0
    for a, f in fasoren:
        amplitude = amplitude + a   # gewoon optellen klopt niet
        fase = fase + f
    return (amplitude, fase / len(fasoren))

print(som([(1, 0), (1, 90)]))
`,
      solution: `import cmath, math

def som(fasoren):
    totaal = 0
    for a, f in fasoren:
        totaal = totaal + cmath.rect(a, math.radians(f))
    return (abs(totaal), math.degrees(cmath.phase(totaal)))

print(som([(1, 0), (1, 90)]))
`,
      tests: [
        { name: 'in fase', code: 'a, f = som([(1, 0), (1, 0)])\nassert_equal(a, 2.0)\nassert abs(f) < 1e-9, f' },
        { name: 'tegen elkaar in', code: 'a, f = som([(1, 0), (1, 180)])\nassert abs(a) < 1e-9, a' },
        { name: 'kwart golf verschil', code: 'a, f = som([(1, 0), (1, 90)])\nassert abs(a - 2 ** 0.5) < 1e-9, a\nassert abs(f - 45) < 1e-9, f' },
        { name: '3 en 4', code: 'a, f = som([(3, 0), (4, 90)])\nassert abs(a - 5) < 1e-9, a\nassert abs(f - 53.13010235415598) < 1e-6, f' },
      ],
      hint: 'Tel `cmath.rect(a, math.radians(f))` op voor elke fasor. Geef dan `abs(totaal)` en `math.degrees(cmath.phase(totaal))` terug.',
      explain: 'Dit is hoe netbeheerders en ontwerpers van elektronica rekenen: alles als pijlen optellen.',
    },
    {
      kind: 'learn',
      title: 'Samengevat',
      body: `- Wisselspanning is een golf; die golf is de schaduw van een draaiende pijl, een **fasor**.
- Golven met dezelfde frequentie tel je op door hun **pijlen** op te tellen.
- Spoelen en condensatoren verschuiven de fase $90°$: vermenigvuldigen met $\\pm i$. Met de **impedantie** $Z$ wordt de wet van Ohm $U = Z \\cdot I$.`,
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
  lessons: [vlak, vermenigvuldigen, euler, wortels, mandelbrot, conform, julia, fasoren],
};
