import type { Course } from '../../types';

export const complex: Course = {
  id: 'complexe-getallen',
  track: 'wiskunde',
  title: 'Complexe getallen',
  tagline: 'Getallen die draaien — van √−1 tot de formule van Euler en de Mandelbrotverzameling.',
  description: 'Complexe getallen begonnen als een rekentruc die niemand vertrouwde. Ze bleken de natuurlijke taal voor alles wat draait of trilt: wisselstroom, golven, signaalverwerking, kwantummechanica. In deze cursus ontdek je dat vermenigvuldigen met een complex getal een draaiing is, waarom $e^{i\\pi} = -1$ geen toeval is, en hoe uit $z^2 + c$ het beroemdste fractal ontstaat.',
  level: 'gevorderd',
  art: 'spiral',
  prereq: ['fundamenten'],
  lessons: [
    {
      id: 'cx-vlak',
      title: 'Het complexe vlak',
      summary: 'Een nieuw getal $i$ met $i^2 = -1$, en een vlak om het in te tekenen.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Een getal dat niet kan bestaan',
          body: `De vergelijking $x^2 = -1$ heeft geen reële oplossing: elk kwadraat is $\\geq 0$. Toch rekenden Italiaanse wiskundigen in de 16e eeuw met $\\sqrt{-1}$ als tussenstap bij het oplossen van derdegraadsvergelijkingen — en kwamen er **reële** antwoorden uit die klopten.

Spreek dus af: er is een getal $i$ met

$$i^2 = -1.$$

Een **complex getal** is dan $z = a + bi$ met $a, b$ reëel. We noemen $a$ het **reële deel** en $b$ het **imaginaire deel**: $\\text{Re}\\,z = a$, $\\text{Im}\\,z = b$.`,
        },
        {
          kind: 'learn',
          title: 'Een getal is een punt',
          body: `Rond 1800 kwam het inzicht dat alle twijfel wegnam: teken $a + bi$ als het punt $(a, b)$ in het vlak. De reële getallen liggen op de horizontale as, de **imaginaire as** staat er loodrecht op.

Optellen gaat dan coördinaatsgewijs — net als bij vectoren:

$$(a + bi) + (c + di) = (a + c) + (b + d)i.$$

Sleep in de figuur $z$ en $w$; de zwarte pijl is hun **product**. Daar komen we in de volgende les op terug.`,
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
          body: `Vermenigvuldig haakjes uit zoals altijd, en vervang $i^2$ door $-1$:

$$\\begin{aligned} (a + bi)(c + di) &= ac + adi + bci + bd\\,i^2 \\\\ &= (ac - bd) + (ad + bc)i. \\end{aligned}$$`,
        },
        {
          kind: 'input',
          question: 'Wat is het reële deel van $(2 + 3i)(1 - i)$?',
          mode: 'number',
          answer: 5,
          explain: '$2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i$.',
        },
        {
          kind: 'choice',
          question: 'Wat is $i^{2026}$?',
          options: [
            { text: '$-1$', correct: true, why: 'Machten van $i$ herhalen met periode $4$: $i, -1, -i, 1$. En $2026 = 4 \\cdot 506 + 2$, dus $i^{2026} = i^2 = -1$.' },
            { text: '$1$', why: 'Dat geldt voor exponenten die een viervoud zijn.' },
            { text: '$i$', why: 'Dat geldt voor exponenten met rest $1$ bij deling door $4$.' },
            { text: '$-i$', why: 'Dat geldt voor exponenten met rest $3$ bij deling door $4$.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Modulus en geconjugeerde',
          body: `De **modulus** $|z|$ is de afstand tot $0$, met Pythagoras:

$$|a + bi| = \\sqrt{a^2 + b^2}.$$

De **geconjugeerde** $\\bar z = a - bi$ is het spiegelbeeld in de reële as. Het nuttige feit:

$$z\\,\\bar z = (a + bi)(a - bi) = a^2 + b^2 = |z|^2.$$

Daarmee kun je **delen**: vermenigvuldig teller en noemer met de geconjugeerde van de noemer, zodat de noemer reëel wordt.`,
        },
        {
          kind: 'input',
          question: 'Wat is $|3 - 4i|$?',
          mode: 'number',
          answer: 5,
          explain: '$\\sqrt{9 + 16} = 5$.',
        },
        {
          kind: 'input',
          question: 'Schrijf $\\dfrac{1 + i}{1 - i}$ als $a + bi$. Wat is $b$?',
          mode: 'number',
          answer: 1,
          hint: 'Vermenigvuldig teller en noemer met $1 + i$.',
          explain: '$\\dfrac{(1 + i)^2}{(1 - i)(1 + i)} = \\dfrac{1 + 2i - 1}{2} = i$. Dus $a = 0$, $b = 1$.',
        },
        {
          kind: 'code',
          title: 'Elke kwadratische vergelijking oplosbaar',
          body: 'Python kent complexe getallen ingebouwd: `1j` is $i$, en `cmath.sqrt` trekt ook wortels uit negatieve getallen. Schrijf `wortels(a, b, c)` die de twee oplossingen van $ax^2 + bx + c = 0$ als tuple teruggeeft, met de abc-formule — ook als de discriminant negatief is.',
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
          explain: 'Met complexe getallen heeft **elke** kwadratische vergelijking twee oplossingen (eventueel samenvallend). Dat blijkt voor elke graad te gelden — zie de les over wortels.',
        },
      ],
    },
    {
      id: 'cx-vermenigvuldigen',
      title: 'Vermenigvuldigen is draaien',
      summary: 'In poolcoördinaten wordt vermenigvuldigen eenvoudig: lengtes keer, hoeken plus.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Poolcoördinaten',
          body: `Elk punt in het vlak ligt vast door zijn afstand $r = |z|$ tot de oorsprong en zijn hoek $\\varphi$ met de positieve reële as, het **argument**:

$$z = r(\\cos\\varphi + i\\sin\\varphi).$$

Nu het verrassende: vermenigvuldig je twee complexe getallen, dan **vermenigvuldigen de lengtes en tellen de hoeken op**. Sleep $z$ en $w$ en kijk naar de hoeken in de figuur.`,
          widget: { type: 'complexmul', props: { z0: [1.5, 1], w0: [0.5, 1.2] } },
        },
        {
          kind: 'choice',
          question: 'Wat doet vermenigvuldigen met $i$ meetkundig?',
          options: [
            { text: 'Een kwartslag ($90^\\circ$) tegen de klok in draaien', correct: true, why: '$|i| = 1$ en $\\arg i = 90^\\circ$: de lengte blijft, de hoek wordt $90^\\circ$ groter.' },
            { text: 'Spiegelen in de reële as', why: 'Dat doet de geconjugeerde, $z \\mapsto \\bar z$.' },
            { text: 'Het getal omhoog schuiven', why: 'Dat zou optellen met $i$ zijn.' },
          ],
          explain: 'Twee keer een kwartslag is een halve slag: $i \\cdot i = -1$. Dat is de meetkundige reden dat $i^2 = -1$.',
        },
        {
          kind: 'input',
          question: 'Wat is $(1 + i)^8$?',
          mode: 'number',
          answer: 16,
          hint: '$1 + i$ heeft lengte $\\sqrt2$ en hoek $45^\\circ$.',
          explain: 'Lengte $(\\sqrt2)^8 = 16$, hoek $8 \\cdot 45^\\circ = 360^\\circ$. Dus precies $16$.',
        },
        {
          kind: 'learn',
          title: 'De verdubbelingsformules gratis',
          body: `Waarom tellen de hoeken op? Vermenigvuldig twee getallen op de eenheidscirkel:

$$\\begin{aligned} &(\\cos a + i\\sin a)(\\cos b + i\\sin b) \\\\ &\\quad = (\\cos a\\cos b - \\sin a\\sin b) \\\\ &\\qquad + i(\\sin a\\cos b + \\cos a\\sin b). \\end{aligned}$$

Rechts staan precies de **somformules** uit de goniometrie: $\\cos(a + b)$ en $\\sin(a + b)$. Wie complex kan vermenigvuldigen, hoeft die formules nooit meer uit het hoofd te leren.

Herhaald toepassen geeft de **formule van De Moivre**:

$$(\\cos\\varphi + i\\sin\\varphi)^n = \\cos n\\varphi + i\\sin n\\varphi.$$`,
        },
        {
          kind: 'choice',
          question: 'Welke formule lees je af uit het **reële** deel van $(\\cos\\varphi + i\\sin\\varphi)^2$?',
          options: [
            { text: '$\\cos 2\\varphi = \\cos^2\\varphi - \\sin^2\\varphi$', correct: true },
            { text: '$\\sin 2\\varphi = 2\\sin\\varphi\\cos\\varphi$', why: 'Die volgt uit het **imaginaire** deel.' },
            { text: '$\\cos^2\\varphi + \\sin^2\\varphi = 1$', why: 'Die volgt uit $|z|^2 = 1$, niet uit het kwadraat.' },
          ],
        },
        {
          kind: 'input',
          question: 'Wat is het argument (in graden, tussen $0$ en $360$) van $(\\cos 10^\\circ + i\\sin 10^\\circ)^9$?',
          mode: 'number',
          answer: 90,
          unit: '°',
          explain: 'Volgens De Moivre: $9 \\cdot 10^\\circ = 90^\\circ$. Het getal is gewoon $i$.',
        },
        {
          kind: 'input',
          question: 'Als $|z| = 2$ en $|w| = 3$, wat is dan $|z^2 w|$?',
          mode: 'number',
          answer: 12,
          explain: 'Lengtes vermenigvuldigen: $2 \\cdot 2 \\cdot 3 = 12$.',
        },
      ],
    },
    {
      id: 'cx-euler',
      title: 'De formule van Euler',
      summary: 'Waarom $e^{i\\theta}$ een punt op de eenheidscirkel is — en $e^{i\\pi} = -1$.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Wat zou $e^{i\\theta}$ moeten betekenen?',
          body: `Een macht met een imaginaire exponent heeft geen betekenis als "herhaald vermenigvuldigen". We hebben een definitie van $e^x$ nodig die ook voor complexe $x$ werkt. Een mooie is de limiet

$$e^{z} = \\lim_{n \\to \\infty} \\left(1 + \\frac{z}{n}\\right)^n.$$

Voor $z = i\\theta$ is elke factor $1 + i\\theta/n$ een getal dat **een klein beetje draait** (hoek $\\approx \\theta/n$) en bijna niet langer wordt. $n$ keer vermenigvuldigen draait in totaal over hoek $\\theta$. Schuif $n$ omhoog en kijk waar je uitkomt.`,
          widget: { type: 'euler', props: { theta0: 3.14159 } },
        },
        {
          kind: 'learn',
          title: 'De formule',
          body: `In de limiet blijft de lengte precies $1$ en is de hoek precies $\\theta$:

$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta.$$

Je kunt het ook met Taylorreeksen zien. Vul $x = i\\theta$ in de reeks van $e^x$ in en sorteer de termen:

$$e^{i\\theta} = \\underbrace{\\left(1 - \\frac{\\theta^2}{2!} + \\frac{\\theta^4}{4!} - \\cdots\\right)}_{\\cos\\theta} + i\\underbrace{\\left(\\theta - \\frac{\\theta^3}{3!} + \\frac{\\theta^5}{5!} - \\cdots\\right)}_{\\sin\\theta}.$$`,
        },
        {
          kind: 'input',
          question: 'Wat is $e^{i\\pi}$?',
          mode: 'number',
          answer: -1,
          explain: '$\\cos\\pi + i\\sin\\pi = -1 + 0i$. Herschreven: $e^{i\\pi} + 1 = 0$ — de vijf belangrijkste constanten van de wiskunde in één vergelijking.',
        },
        {
          kind: 'choice',
          question: 'Wat is $e^{i\\pi/2}$?',
          options: [
            { text: '$i$', correct: true, why: 'Een kwartslag: $\\cos 90^\\circ + i\\sin 90^\\circ = i$.' },
            { text: '$\\sqrt{e^{i\\pi}} = \\sqrt{-1}$, dus niet gedefinieerd', why: 'Het is gewoon gedefinieerd: het is $i$.' },
            { text: '$e^{\\pi/2} \\approx 4{,}81$', why: 'De $i$ in de exponent maakt van groeien draaien.' },
          ],
        },
        {
          kind: 'learn',
          title: 'De exponentiële vorm',
          body: `Elk complex getal is nu kort te schrijven als

$$z = r\\,e^{i\\varphi},$$

en vermenigvuldigen volgt de gewone rekenregels voor machten:

$$r_1 e^{i\\varphi_1} \\cdot r_2 e^{i\\varphi_2} = r_1 r_2\\, e^{i(\\varphi_1 + \\varphi_2)}.$$

Dat is precies "lengtes keer, hoeken plus" uit de vorige les — maar nu als één regel algebra. Natuurkundigen en ingenieurs beschrijven daarom elke trilling als $A e^{i\\omega t}$.`,
        },
        {
          kind: 'input',
          title: 'Een verrassing',
          body: 'Omdat $i = e^{i\\pi/2}$, is $i^i = \\left(e^{i\\pi/2}\\right)^i = e^{i \\cdot i \\pi/2}$.',
          question: 'Bereken $i^i$ als decimaal getal (of als uitdrukking).',
          mode: 'number',
          answer: 'exp(-pi/2)',
          tolerance: 0.001,
          explain: '$i^i = e^{-\\pi/2} \\approx 0{,}2079$: een imaginair getal tot een imaginaire macht is reëel. (Strikt genomen is dit de *hoofdwaarde*; omdat ook $i = e^{i(\\pi/2 + 2\\pi k)}$, heeft $i^i$ oneindig veel waarden $e^{-\\pi/2 - 2\\pi k}$.)',
        },
        {
          kind: 'code',
          title: 'Draaien met één vermenigvuldiging',
          body: 'In computergraphics draai je een punt om de oorsprong door het te vermenigvuldigen met $e^{i\\theta}$. Schrijf `draai(punten, hoek)` voor een lijst complexe getallen, en `draai_om(punten, hoek, c)` die om het punt `c` draait: schuif eerst `c` naar de oorsprong, draai, en schuif terug.',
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
          explain: 'Vergelijk dit met de draaimatrix uit lineaire algebra: $e^{i\\theta}$ is precies $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$, verpakt in één getal.',
        },
      ],
    },
    {
      id: 'cx-wortels',
      title: 'Wortels en de hoofdstelling',
      summary: 'Waarom $z^n = 1$ precies $n$ oplossingen heeft — en elke veelterm volledig ontbindt.',
      minutes: 13,
      steps: [
        {
          kind: 'learn',
          title: 'Eenheidswortels',
          body: `Welke $z$ voldoen aan $z^n = 1$? In poolvorm: $|z|^n = 1$, dus $|z| = 1$, en $n$ keer de hoek moet een veelvoud van $360^\\circ$ zijn. Dat geeft precies $n$ oplossingen:

$$z_k = e^{2\\pi i k / n}, \\qquad k = 0, 1, \\ldots, n - 1.$$

Ze liggen als een **regelmatige $n$-hoek** op de eenheidscirkel.`,
          widget: { type: 'roots', props: { n0: 6, mode0: 'roots' } },
        },
        {
          kind: 'choice',
          question: 'Wat is de som van alle $n$-de eenheidswortels (voor $n \\geq 2$)?',
          options: [
            { text: '$0$', correct: true, why: 'Door de symmetrie heffen de pijlen elkaar op. Algebraïsch: het is een meetkundige reeks $\\frac{1 - z^n}{1 - z}$ met $z^n = 1$.' },
            { text: '$1$', why: 'Dat is de som als je alleen $z_0 = 1$ neemt.' },
            { text: '$n$', why: 'Dat zou gelden als ze allemaal $1$ waren.' },
          ],
          explain: 'Dit eenvoudige feit is de basis van de discrete Fouriertransformatie, en daarmee van mp3, jpeg en elke spectrumanalyse.',
        },
        {
          kind: 'input',
          question: '$z^3 = 8$ heeft één reële oplossing, $z = 2$. Wat is het reële deel van de twee andere?',
          mode: 'number',
          answer: -1,
          hint: 'Ze hebben lengte $2$ en hoek $\\pm 120^\\circ$.',
          explain: '$2\\cos 120^\\circ = 2 \\cdot -\\tfrac12 = -1$. De oplossingen zijn $2$ en $-1 \\pm i\\sqrt3$.',
        },
        {
          kind: 'learn',
          title: 'De hoofdstelling van de algebra',
          body: `**Stelling (Gauss, 1799).** Elke veelterm van graad $n \\geq 1$ met complexe coëfficiënten heeft precies $n$ complexe nulpunten, geteld met multipliciteit:

$$a_n z^n + \\cdots + a_1 z + a_0 = a_n (z - z_1)(z - z_2)\\cdots(z - z_n).$$

Dat is opmerkelijk. Om $x^2 + 1 = 0$ op te lossen voegden we één getal $i$ toe — en daarmee blijkt **elke** veeltermvergelijking oplosbaar. Je hoeft nooit meer nieuwe getallen uit te vinden: de complexe getallen zijn *algebraïsch gesloten*.`,
        },
        {
          kind: 'choice',
          question: 'Een veelterm met **reële** coëfficiënten heeft nulpunt $3 + 2i$. Wat weet je dan zeker?',
          options: [
            { text: 'Ook $3 - 2i$ is een nulpunt', correct: true, why: 'Conjugeren verandert reële coëfficiënten niet, dus $\\overline{p(z)} = p(\\bar z)$. Is $p(z) = 0$, dan ook $p(\\bar z) = 0$.' },
            { text: 'Ook $-3 - 2i$ is een nulpunt', why: 'Dat volgt alleen als de veelterm bovendien even is.' },
            { text: 'De graad is minstens $3$', why: '$(z - 3)^2 + 4$ heeft graad $2$ en dit nulpunt.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Machten van een willekeurig getal',
          body: `Kies een $z$ en bekijk $z, z^2, z^3, \\ldots$ Elke stap draait over $\\arg z$ en vermenigvuldigt de lengte met $|z|$.

- $|z| < 1$: een spiraal naar binnen.
- $|z| = 1$: rondjes op de cirkel.
- $|z| > 1$: een spiraal naar buiten.

Deze tegenstelling tussen begrensd en ontsnappend is precies wat in de laatste les de Mandelbrotverzameling definieert.`,
          widget: { type: 'roots', props: { n0: 12, mode0: 'powers' } },
        },
        {
          kind: 'code',
          title: 'Alle n-de machtswortels',
          body: 'Schrijf `wortels_van(w, n)` die alle $n$ oplossingen van $z^n = w$ teruggeeft. Schrijf $w = r e^{i\\varphi}$ (gebruik `abs(w)` en `cmath.phase(w)`); dan zijn de oplossingen $r^{1/n} e^{i(\\varphi + 2\\pi k)/n}$.',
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
          hint: 'Een list comprehension over `k in range(n)`.',
        },
      ],
    },
    {
      id: 'cx-mandelbrot',
      title: 'De Mandelbrotverzameling',
      summary: 'Eén regel, $z \\mapsto z^2 + c$, en oneindig veel detail.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'Itereren',
          body: `Kies een complex getal $c$ en herhaal vanaf $z_0 = 0$:

$$z_{k+1} = z_k^2 + c.$$

Voor sommige $c$ blijft de rij $z_0, z_1, z_2, \\ldots$ begrensd, voor andere schiet ze naar oneindig. De **Mandelbrotverzameling** $M$ is de verzameling van alle $c$ waarvoor de rij begrensd blijft.

Tik in de figuur op een punt om de baan te zien, of zoom in.`,
          widget: { type: 'mandelbrot', props: { maxIter0: 80 } },
        },
        {
          kind: 'input',
          question: 'Neem $c = 1$. Wat is $z_3$?',
          mode: 'number',
          answer: 5,
          explain: '$z_1 = 0^2 + 1 = 1$, $z_2 = 1 + 1 = 2$, $z_3 = 4 + 1 = 5$, daarna $26$, $677$, … Dus $1 \\notin M$.',
        },
        {
          kind: 'choice',
          question: 'Ligt $c = i$ in de Mandelbrotverzameling?',
          options: [
            { text: 'Ja: de rij wordt periodiek', correct: true, why: '$z_1 = i$, $z_2 = -1 + i$, $z_3 = -i$, $z_4 = -1 + i$, … Vanaf $z_2$ wisselen twee waarden elkaar af.' },
            { text: 'Nee, want $|i| = 1$ en dat groeit', why: 'Reken de eerste paar stappen uit: er groeit niets.' },
            { text: 'Nee, want alleen reële $c$ kunnen erin liggen', why: 'Het grootste deel van $M$ ligt buiten de reële as.' },
          ],
        },
        {
          kind: 'learn',
          title: 'Het ontsnappingscriterium',
          body: `Je kunt niet oneindig lang doorrekenen. Gelukkig is er een harde grens:

**Stelling.** Is ooit $|z_k| > 2$, dan gaat de rij naar oneindig.

*Schets* (voor $|c| \\leq 2$): als $|z| > 2$, dan is $|z^2 + c| \\geq |z|^2 - |c| \\geq |z|^2 - |z| = |z|(|z| - 1)$, en $|z| - 1 > 1$. Elke stap wordt $|z|$ dus met een factor groter dan $1$ vermenigvuldigd. (Voor $|c| > 2$ ontsnapt de rij al in de eerste stappen.)

Kleurige plaatjes kleuren elk punt naar het aantal stappen tot $|z| > 2$.`,
        },
        {
          kind: 'choice',
          question: 'Welke van deze punten liggen in $M$?',
          multi: true,
          options: [
            { text: '$c = -1$', correct: true, why: '$0, -1, 0, -1, \\ldots$: periodiek.' },
            { text: '$c = -2$', correct: true, why: '$0, -2, 2, 2, 2, \\ldots$: blijft precies op de grens hangen.' },
            { text: '$c = 0{,}5$', why: '$0; 0{,}5; 0{,}75; 1{,}06; 1{,}63; 3{,}1; \\ldots$: ontsnapt.' },
            { text: '$c = 2$', why: '$0, 2, 6, \\ldots$: ontsnapt direct.' },
          ],
          explain: 'Op de reële as is $M$ precies het interval $[-2, \\tfrac14]$.',
        },
        {
          kind: 'code',
          title: 'Ontsnappingstijd',
          body: 'Schrijf `ontsnap(c, max_iter)`: het aantal stappen $k$ waarna voor het eerst $|z_k| > 2$, of `max_iter` als dat binnen `max_iter` stappen niet gebeurt. Zo kleurt elk Mandelbrotprogramma zijn pixels.',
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
          explain: 'Plak deze functie in het Lab en print een raster met `"#" if ontsnap(complex(x, y), 50) == 50 else " "` — je tekent de Mandelbrotverzameling in tekst. Ondanks de eenvoud van de regel is nog altijd onbewezen of de rand van $M$ overal "netjes" is (het MLC-vermoeden).',
        },
      ],
    },
  ],
  planned: [
    { title: 'Complexe functies en conforme afbeeldingen', summary: 'Hoe $z \\mapsto z^2$ of $z \\mapsto 1/z$ het vlak vervormt.' },
    { title: 'Juliaverzamelingen', summary: 'Het zusje van Mandelbrot: vaste $c$, variabel startpunt.' },
    { title: 'Wisselstroom en fasoren', summary: 'Complexe getallen in de elektrotechniek.' },
  ],
};
