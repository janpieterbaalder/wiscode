import type { Course, Lesson } from '../../types';

const technieken: Lesson = {
  id: 'an-technieken',
  title: 'Integratietechnieken',
  summary: 'Substitutie, partiële integratie en breuksplitsen: rekenregels voor afgeleiden, achterstevoren gelezen.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Primitiveren is terugrekenen',
      body: `Integreren betekent: zoek een functie $F$ waarvan de afgeleide $f$ is. Een paar ken je al door de rekenregels om te draaien:

| $f(x)$ | primitieve $F(x)$ |
|---|---|
| $x^n$ ($n \\neq -1$) | $\\dfrac{x^{n+1}}{n+1}$ |
| $\\dfrac1x$ | $\\ln\\lvert x\\rvert$ |
| $e^x$ | $e^x$ |
| $\\cos x$ | $\\sin x$ |
| $\\sin x$ | $-\\cos x$ |

Controleer een primitieve altijd door te differentiëren.`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_0^2 (3x^2 + 4x)\\,dx$.',
      mode: 'number',
      answer: 16,
      hint: 'Een primitieve is $x^3 + 2x^2$.',
      explain: '$F(x) = x^3 + 2x^2$, dus $F(2) - F(0) = 8 + 8 = 16$.',
    },
    {
      kind: 'learn',
      title: 'De kettingregel achterstevoren',
      body: `Met de kettingregel is $\\big(\\sin(x^2)\\big)' = \\cos(x^2) \\cdot 2x$. Lees het andersom:

$$\\int 2x\\cos(x^2)\\,dx = \\sin(x^2) + C.$$

Het patroon: een functie **van** $g(x)$, keer de afgeleide $g'(x)$. Zie je dat, dan is integreren makkelijk.`,
    },
    {
      kind: 'choice',
      question: 'Bij welke integraal zie je het patroon $f(g(x)) \\cdot g\'(x)$ meteen?',
      options: [
        { text: '$\\int 2x\\,e^{x^2}\\,dx$', correct: true, why: '$g(x) = x^2$ en $g\'(x) = 2x$ staat er al bij. Uitkomst: $e^{x^2} + C$.' },
        { text: '$\\int e^{x^2}\\,dx$', why: 'Hier ontbreekt de $2x$. Deze integraal heeft zelfs geen primitieve in formulevorm.' },
        { text: '$\\int x\\,e^{x}\\,dx$', why: 'De binnenfunctie is $x$; de factor $x$ ervoor is geen afgeleide van iets binnenin. Dit vraagt partiële integratie.' },
      ],
      explain: 'Substitutie werkt als de afgeleide van de binnenfunctie (op een constante na) al als factor in de integraal staat.',
    },
    {
      kind: 'learn',
      title: 'Substitutie: een nieuwe letter',
      body: `Maak het patroon zichtbaar met een nieuwe letter. Bij $\\int 2x(x^2 + 1)^3\\,dx$:

1. Kies $u = x^2 + 1$. Dan $\\dfrac{du}{dx} = 2x$, dus $du = 2x\\,dx$.
2. De integraal wordt $\\int u^3\\,du = \\tfrac14 u^4 + C$.
3. Terugzetten: $\\tfrac14 (x^2 + 1)^4 + C$.

Controle: differentiëren geeft $(x^2 + 1)^3 \\cdot 2x$.`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_0^1 2x(x^2 + 1)^3\\,dx$.',
      mode: 'number',
      answer: 3.75,
      hint: 'Vul $x = 1$ en $x = 0$ in in $\\tfrac14(x^2 + 1)^4$.',
      explain: '$\\tfrac14 \\cdot 2^4 - \\tfrac14 \\cdot 1^4 = 4 - \\tfrac14 = 3{,}75$.',
    },
    {
      kind: 'learn',
      title: 'Grenzen meenemen',
      body: `Je hoeft niet terug te zetten als je de grenzen meevertaalt. Bij $u = x^2 + 1$ hoort $x = 0$ bij $u = 1$, en $x = 1$ bij $u = 2$:

$$\\begin{aligned} \\int_0^1 2x(x^2 + 1)^3\\,dx &= \\int_1^2 u^3\\,du \\\\ &= \\tfrac14(16 - 1) = 3{,}75. \\end{aligned}$$`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_0^{\\pi/2} \\sin x\\cos x\\,dx$ met $u = \\sin x$.',
      mode: 'number',
      answer: 0.5,
      hint: '$du = \\cos x\\,dx$. Welke $u$-grenzen horen bij $x = 0$ en $x = \\pi/2$?',
      explain: 'De grenzen worden $u = 0$ en $u = 1$: $\\int_0^1 u\\,du = \\tfrac12$.',
    },
    {
      kind: 'learn',
      title: 'De productregel achterstevoren',
      body: `Uit de productregel $(fg)' = f'g + fg'$ volgt **partiële integratie**:

$$\\int f\\,g'\\,dx = f\\,g - \\int f'\\,g\\,dx.$$

Voorbeeld: $\\int x\\,e^x\\,dx$. Kies $f = x$ (wordt simpeler: $f' = 1$) en $g' = e^x$ (dus $g = e^x$):

$$\\begin{aligned} \\int x\\,e^x\\,dx &= x\\,e^x - \\int e^x\\,dx \\\\ &= (x - 1)\\,e^x + C. \\end{aligned}$$`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_0^1 x\\,e^x\\,dx$.',
      mode: 'number',
      answer: 1,
      explain: '$\\big[(x - 1)e^x\\big]_0^1 = 0 - (-1) = 1$. Een mooi rond antwoord voor een integraal met $e$ erin.',
    },
    {
      kind: 'choice',
      question: 'Je wilt $\\int x\\cos x\\,dx$ partieel integreren. Wat kies je als $f$?',
      options: [
        { text: '$f = x$, want $f\' = 1$ maakt de nieuwe integraal simpeler', correct: true, why: 'Dan blijft $\\int \\sin x\\,dx$ over: makkelijk.' },
        { text: '$f = \\cos x$', why: 'Dan wordt $g = \\tfrac12 x^2$ en krijg je $\\int \\tfrac12 x^2 \\sin x\\,dx$: erger dan je begon.' },
        { text: 'Maakt niet uit', why: 'Het maakt veel uit: de ene keuze lost het op, de andere maakt het moeilijker.' },
      ],
      explain: 'Kies als $f$ wat eenvoudiger wordt door te differentiëren (zoals $x$ of $\\ln x$), en als $g\'$ wat je makkelijk primitiveert.',
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_0^{\\pi} x\\sin x\\,dx$. (Typ gerust `pi`.)',
      mode: 'number',
      answer: 'pi',
      tolerance: 1e-4,
      hint: '$f = x$, $g\' = \\sin x$, dus $g = -\\cos x$.',
      explain: '$\\big[-x\\cos x\\big]_0^{\\pi} + \\int_0^{\\pi}\\cos x\\,dx = \\pi + 0 = \\pi$.',
    },
    {
      kind: 'learn',
      title: 'Een truc voor ln x',
      body: `Hoe primitiveer je $\\ln x$? Lees het als $\\ln x \\cdot 1$ en kies $f = \\ln x$, $g' = 1$:

$$\\begin{aligned} \\int \\ln x\\,dx &= x\\ln x - \\int x \\cdot \\frac1x\\,dx \\\\ &= x\\ln x - x + C. \\end{aligned}$$`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_1^e \\ln x\\,dx$.',
      mode: 'number',
      answer: 1,
      explain: '$\\big[x\\ln x - x\\big]_1^e = (e - e) - (0 - 1) = 1$.',
    },
    {
      kind: 'learn',
      title: 'Breuken splitsen',
      body: `Sommige breuken zijn een verschil van twee eenvoudige breuken:

$$\\frac{1}{x(x + 1)} = \\frac1x - \\frac{1}{x + 1}.$$

(Controleer: op één noemer brengen geeft $\\tfrac{(x + 1) - x}{x(x + 1)}$.) Elk stuk primitiveer je met $\\ln$:

$$\\int \\frac{dx}{x(x + 1)} = \\ln\\lvert x\\rvert - \\ln\\lvert x + 1\\rvert + C.$$`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_1^2 \\frac{dx}{x(x + 1)}$. (Een uitdrukking met `ln` mag.)',
      mode: 'number',
      answer: 'ln(4/3)',
      tolerance: 1e-4,
      explain: '$(\\ln 2 - \\ln 3) - (\\ln 1 - \\ln 2) = 2\\ln 2 - \\ln 3 = \\ln\\tfrac43 \\approx 0{,}2877$.',
    },
    {
      kind: 'choice',
      question: 'Welke techniek past bij $\\int x^2 e^{x^3}\\,dx$?',
      options: [
        { text: 'Substitutie met $u = x^3$', correct: true, why: '$du = 3x^2\\,dx$: de $x^2$ staat er al. Uitkomst $\\tfrac13 e^{x^3} + C$.' },
        { text: 'Partiële integratie', why: 'Dan moet je $e^{x^3}$ primitiveren, en dat lukt niet zonder substitutie.' },
        { text: 'Breuksplitsen', why: 'Er is geen breuk om te splitsen.' },
      ],
      explain: 'Kijk eerst of de afgeleide van een binnenfunctie al als factor aanwezig is. Zo ja: substitutie.',
    },
    {
      kind: 'learn',
      title: 'Niet alles lukt',
      body: `Differentiëren lukt altijd met de regels. Integreren niet: $\\int e^{-x^2}\\,dx$ heeft **geen** primitieve in formulevorm. Joseph Liouville bewees in de jaren 1830 dat zulke integralen echt onmogelijk zijn, niet alleen lastig.

Toch weten we dat $\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt\\pi$, en de computer rekent elke bepaalde integraal numeriek uit. Deze integraal is het hart van de normale verdeling.`,
    },
  ],
};

const toepassingen: Lesson = {
  id: 'an-toepassingen',
  title: 'Toepassingen van integralen',
  summary: 'Gemiddelden, oppervlakten tussen grafieken, volumes, afstand, arbeid en booglengte.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Kleine stukjes optellen',
      body: `Een integraal is een som van heel veel heel kleine stukjes. Dat idee werkt niet alleen voor oppervlakte. Steeds dezelfde drie stappen:

1. hak het geheel in dunne plakjes;
2. schrijf op wat één plakje bijdraagt;
3. tel op met een integraal.`,
    },
    {
      kind: 'learn',
      title: 'Het gemiddelde van een functie',
      body: `Het gemiddelde van $n$ getallen is hun som gedeeld door $n$. Voor een functie op $[a, b]$ wordt de som een integraal:

$$\\bar f = \\frac{1}{b - a}\\int_a^b f(x)\\,dx.$$

Voorbeeld: het gemiddelde van $x^2$ op $[0, 3]$ is $\\tfrac13 \\cdot 9 = 3$.`,
    },
    {
      kind: 'input',
      question: 'Wat is het gemiddelde van $\\sin x$ op $[0, \\pi]$? (Een uitdrukking mag.)',
      mode: 'number',
      answer: '2/pi',
      tolerance: 1e-4,
      hint: '$\\int_0^{\\pi}\\sin x\\,dx = 2$.',
      explain: '$\\tfrac{1}{\\pi} \\cdot 2 = \\tfrac2\\pi \\approx 0{,}637$. Daarom is de gemiddelde waarde van een wisselspanning ongeveer $64\\%$ van de top (over een halve golf).',
    },
    {
      kind: 'learn',
      title: 'Tussen twee grafieken',
      body: `De oppervlakte tussen een bovenste grafiek $g$ en een onderste $f$ is

$$\\int_a^b \\big(g(x) - f(x)\\big)\\,dx.$$

Tussen $y = x$ en $y = x^2$ (ze snijden in $0$ en $1$) is dat $\\int_0^1 (x - x^2)\\,dx = \\tfrac12 - \\tfrac13 = \\tfrac16$.`,
      widget: { type: 'plot', props: { fns: ['x', 'x^2'], x: [-0.3, 1.4], y: [-0.2, 1.4], legend: ['y = x', 'y = x²'] } },
    },
    {
      kind: 'input',
      question: 'Bereken de oppervlakte tussen $y = 2x$ en $y = x^2$. (Ze snijden in $x = 0$ en $x = 2$.)',
      mode: 'number',
      answer: '4/3',
      tolerance: 1e-6,
      explain: '$\\int_0^2 (2x - x^2)\\,dx = \\big[x^2 - \\tfrac13 x^3\\big]_0^2 = 4 - \\tfrac83 = \\tfrac43$.',
    },
    {
      kind: 'learn',
      title: 'Volume met schijfjes',
      body: `Draai de grafiek van $f$ rond de $x$-as. Er ontstaat een draailichaam. Snijd het in dunne schijfjes: elk schijfje is een cilindertje met straal $f(x)$ en dikte $dx$, dus volume $\\pi f(x)^2\\,dx$. Samen:

$$V = \\pi\\int_a^b f(x)^2\\,dx.$$`,
    },
    {
      kind: 'input',
      question: 'Draai $y = x$ op $[0, 3]$ rond de $x$-as. Er ontstaat een kegel. Wat is het volume? (Typ bijvoorbeeld `9pi`.)',
      mode: 'number',
      answer: '9*pi',
      tolerance: 1e-4,
      explain: '$\\pi\\int_0^3 x^2\\,dx = \\pi \\cdot 9 = 9\\pi \\approx 28{,}3$. Controle met de kegelformule $\\tfrac13\\pi r^2 h = \\tfrac13\\pi \\cdot 9 \\cdot 3 = 9\\pi$.',
    },
    {
      kind: 'choice',
      question: 'Waarom staat er $f(x)^2$ in de volumeformule?',
      options: [
        { text: 'Elk schijfje is een cirkel met straal $f(x)$, en de oppervlakte van een cirkel is $\\pi r^2$', correct: true, why: 'Oppervlakte van het schijfje keer de dikte $dx$ geeft zijn volume.' },
        { text: 'Om negatieve waarden kwijt te raken', why: 'Dat is een bijeffect. De reden is de cirkeloppervlakte $\\pi r^2$.' },
        { text: 'Omdat volume altijd een kwadraat is', why: 'Volume heeft drie dimensies: $r^2$ uit het schijfje en $dx$ uit de dikte.' },
      ],
      explain: 'Zo kwam ook de bolformule tot stand: met $f(x) = \\sqrt{r^2 - x^2}$ geeft de integraal $\\tfrac43\\pi r^3$.',
    },
    {
      kind: 'learn',
      title: 'Afstand uit snelheid',
      body: `Rij je met snelheid $v(t)$, dan leg je in een klein tijdje $dt$ ongeveer $v(t)\\,dt$ af. De totale afstand is

$$s = \\int_{t_0}^{t_1} v(t)\\,dt.$$

Een auto remt af met $v(t) = 10 - 2t$ meter per seconde. Na $5$ seconden staat hij stil.`,
      widget: { type: 'plot', props: { fns: ['10 - 2*x'], x: [-0.4, 6], y: [-1, 11], caption: 'Snelheid (m/s) tegen tijd (s). De oppervlakte is de remweg.' } },
    },
    {
      kind: 'input',
      question: 'Hoe lang is de remweg $\\int_0^5 (10 - 2t)\\,dt$ in meter?',
      mode: 'number',
      answer: 25,
      unit: 'm',
      explain: '$\\big[10t - t^2\\big]_0^5 = 50 - 25 = 25$ meter. Het is ook gewoon de driehoek onder de grafiek: $\\tfrac12 \\cdot 5 \\cdot 10$.',
    },
    {
      kind: 'learn',
      title: 'Arbeid',
      body: `Arbeid is kracht keer afstand. Verandert de kracht onderweg, dan tel je stukjes $F(x)\\,dx$ op. Een veer trekt terug met kracht $F = kx$ (de wet van Hooke). Uitrekken over afstand $s$ kost

$$W = \\int_0^s kx\\,dx = \\tfrac12 k s^2.$$`,
    },
    {
      kind: 'input',
      question: 'Een veer heeft $k = 200$ N/m. Hoeveel joule kost het om hem $0{,}1$ m uit te rekken?',
      mode: 'number',
      answer: 1,
      unit: 'J',
      explain: '$\\tfrac12 \\cdot 200 \\cdot 0{,}1^2 = 100 \\cdot 0{,}01 = 1$ joule.',
    },
    {
      kind: 'learn',
      title: 'De lengte van een kromme',
      body: `Een klein stukje kromme is bijna recht: $dx$ opzij en $f'(x)\\,dx$ omhoog. Volgens Pythagoras is het $\\sqrt{1 + f'(x)^2}\\,dx$ lang. Dus

$$L = \\int_a^b \\sqrt{1 + f'(x)^2}\\,dx.$$`,
    },
    {
      kind: 'input',
      question: 'Hoe lang is de lijn $y = 2x$ van $x = 0$ tot $x = 3$, volgens de formule? (Een uitdrukking mag.)',
      mode: 'number',
      answer: '3*sqrt(5)',
      tolerance: 1e-4,
      explain: '$f\' = 2$, dus $\\int_0^3 \\sqrt{5}\\,dx = 3\\sqrt5 \\approx 6{,}71$. Controle zonder integraal: van $(0, 0)$ naar $(3, 6)$ is $\\sqrt{9 + 36} = \\sqrt{45} = 3\\sqrt5$.',
    },
    {
      kind: 'learn',
      title: 'Ouder dan de analyse',
      body: `Het idee van dunne plakjes is ruim tweeduizend jaar oud. Archimedes bewees rond $250$ v.Chr. dat een stuk parabool precies $\\tfrac43$ keer zo groot is als de driehoek die erin past, door het gebied op te vullen met steeds kleinere driehoekjes. Newton en Leibniz maakten er in de zeventiende eeuw een rekenmethode van.`,
    },
  ],
};

// De vijf basislessen: één idee per stap, eerst een voorbeeld, dan de regel.

const helling: Lesson = {
  id: 'an-helling',
  title: 'Van gemiddelde naar momentane snelheid',
  summary: 'De afgeleide als limiet van hellingen van koordes.',
  minutes: 15,
  steps: [
    {
      kind: 'learn',
      title: 'Gemiddelde snelheid',
      body: `Een auto rijdt in $2$ uur $150$ km. Zijn **gemiddelde** snelheid is

$$\\frac{150 \\text{ km}}{2 \\text{ uur}} = 75 \\text{ km/u}.$$

Gemiddelde snelheid is altijd: hoeveel er veranderde, gedeeld door hoe lang het duurde.`,
    },
    {
      kind: 'input',
      question: 'Een fietser rijdt tussen $14{:}00$ en $14{:}30$ van kilometerpaal $12$ naar kilometerpaal $21$. Wat is haar gemiddelde snelheid in km/u?',
      mode: 'number',
      answer: 18,
      unit: 'km/u',
      explain: '$9$ km in een half uur: $\\dfrac{9}{0{,}5} = 18$ km/u.',
    },
    {
      kind: 'learn',
      title: 'Snelheid op één moment',
      body: `De snelheidsmeter van de auto gaf onderweg soms $50$ aan en soms $110$. Dat is de **momentane** snelheid: hoe snel op precies dit moment.

Die is lastiger. Op één moment verstrijkt er geen tijd, en leg je geen afstand af. Je zou $\\tfrac00$ krijgen.

Het idee van de analyse: neem een steeds kleiner tijdsinterval, en kijk waar het gemiddelde naartoe gaat.`,
    },
    {
      kind: 'learn',
      title: 'Helling van een koorde',
      body: `In een grafiek is gemiddelde verandering een **helling**. Kies twee punten op de grafiek van $f$: bij $x$ en bij $x + h$. De lijn erdoorheen heet een **koorde**. Zijn helling is

$$\\frac{f(x+h) - f(x)}{h}.$$`,
    },
    {
      kind: 'input',
      question: 'Neem $f(x) = x^2$. Wat is de helling van de koorde tussen $x = 1$ en $x = 3$?',
      mode: 'number',
      answer: 4,
      explain: '$f(1) = 1$ en $f(3) = 9$. De helling is $\\dfrac{9 - 1}{3 - 1} = \\dfrac82 = 4$.',
    },
    {
      kind: 'learn',
      title: 'Het tweede punt kruipt dichterbij',
      body: `Schuif hieronder $h$ naar nul. Het tweede punt kruipt naar het rode punt toe. Kijk wat er met de koorde gebeurt.`,
      widget: { type: 'secant', props: { f: 'x^3/6 - x + 1', x0: 1.2, h0: 1.6 } },
    },
    {
      kind: 'choice',
      question: 'Als $h$ steeds kleiner wordt, dan…',
      options: [
        { text: 'raakt de koorde de grafiek steeds beter in het rode punt', correct: true, why: 'De koorde wordt de **raaklijn**: de lijn die de grafiek in dat punt net raakt.' },
        { text: 'wordt de helling van de koorde altijd nul', why: 'Teller én noemer gaan naar nul, maar hun quotiënt niet per se.' },
        { text: 'verdwijnt de koorde, omdat beide punten samenvallen', why: 'Bij $h = 0$ zelf kun je niet delen, maar de koordes komen wel steeds dichter bij één lijn.' },
      ],
      explain: 'De helling van de raaklijn heet de **afgeleide** $f\'(x)$.',
    },
    {
      kind: 'learn',
      title: 'Uitrekenen bij x²',
      body: `Neem weer $f(x) = x^2$, nu rond $x = 1$:

- tussen $1$ en $2$: helling $\\tfrac{4 - 1}{1} = 3$;
- tussen $1$ en $1{,}1$: helling $\\tfrac{1{,}21 - 1}{0{,}1} = 2{,}1$;
- tussen $1$ en $1{,}01$: helling $2{,}01$.

De hellingen naderen $2$. De raaklijn aan $x^2$ in $x = 1$ heeft dus helling $2$.`,
    },
    {
      kind: 'learn',
      title: 'De definitie',
      body: `Dat proces krijgt een naam. De **afgeleide** van $f$ in $x$ is

$$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}.$$

"$\\lim_{h \\to 0}$" betekent: waar de waarde naartoe gaat als $h$ steeds dichter bij $0$ komt. Bestaat die limiet, dan heet $f$ **differentieerbaar** in $x$.`,
    },
    {
      kind: 'learn',
      title: 'Voor elke x tegelijk',
      body: `Reken het voor $f(x) = x^2$ uit voor elke $x$ tegelijk. Werk $(x + h)^2 = x^2 + 2xh + h^2$ uit:

$$\\frac{(x+h)^2 - x^2}{h} = \\frac{2xh + h^2}{h} = 2x + h.$$

Delen door $h$ mag, zolang $h \\neq 0$. Laat je daarna $h$ naar $0$ gaan, dan blijft $2x$ over. Dus $f'(x) = 2x$. Bij $x = 1$ geeft dat inderdaad $2$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de helling van de raaklijn aan $f(x) = x^2$ in het punt $x = 3$?',
      mode: 'number',
      answer: 6,
      hint: 'Gebruik $f\'(x) = 2x$.',
      explain: '$f\'(3) = 2 \\cdot 3 = 6$. Bij $x = 3$ stijgt de parabool zes keer zo snel als $x$.',
    },
    {
      kind: 'input',
      title: 'Zelf uitrekenen',
      body: 'Neem $f(x) = x^3$. Werk $(x+h)^3$ uit: $x^3 + 3x^2h + 3xh^2 + h^3$.',
      question: 'Wat is $f\'(x)$? Typ een uitdrukking in $x$.',
      mode: 'expr',
      answer: '3x^2',
      vars: ['x'],
      hint: 'Trek $x^3$ af, deel door $h$ en laat dan $h$ naar $0$ gaan.',
      explain: '$\\dfrac{3x^2h + 3xh^2 + h^3}{h} = 3x^2 + 3xh + h^2$. Bij $h \\to 0$ blijft $3x^2$ over.',
    },
    {
      kind: 'learn',
      title: 'De afgeleide is zelf een functie',
      body: `Bij elke $x$ hoort een helling. Zo krijg je een nieuwe functie $f'$. Zet hieronder *Toon ook f′* aan en sleep het punt: de blauwe grafiek geeft telkens de helling van de rode lijn.

- Waar $f$ **stijgt**, is $f' > 0$.
- Waar $f$ **daalt**, is $f' < 0$.
- In een top of dal van $f$ is $f' = 0$.`,
      widget: { type: 'secant', props: { f: 'x^3/6 - x + 1', x0: -1.4, h0: 0, trace: true } },
    },
    {
      kind: 'choice',
      question: 'De functie $f(x) = \\tfrac{1}{6}x^3 - x + 1$ heeft een top. Waar ongeveer?',
      options: [
        { text: '$x \\approx -1{,}41$', correct: true, why: '$f\'(x) = \\tfrac12 x^2 - 1 = 0$ geeft $x = \\pm\\sqrt2$. Links daarvan stijgt $f$, rechts daalt hij: een top.' },
        { text: '$x = 0$', why: 'Daar is $f\'(0) = -1$: de functie daalt.' },
        { text: '$x \\approx 1{,}41$', why: 'Daar is $f\' = 0$, maar het is een dal.' },
      ],
      explain: 'Toppen en dalen vind je waar de afgeleide nul is. Of het een top of een dal is, zie je aan het teken van $f\'$ ervoor en erna.',
    },
    {
      kind: 'order',
      title: 'Samenvatten',
      question: 'Zet de stappen om een afgeleide met de definitie te vinden in de juiste volgorde.',
      items: [
        'Schrijf de koordehelling $\\frac{f(x+h)-f(x)}{h}$ op',
        'Werk $f(x+h)$ uit en vereenvoudig de teller',
        'Deel door $h$ (dat mag zolang $h \\neq 0$)',
        'Laat $h$ naar $0$ gaan',
      ],
      explain: 'Dit is het recept achter elke rekenregel die je later gebruikt.',
    },
  ],
};

const limieten: Lesson = {
  id: 'an-limieten',
  title: 'Limieten: dichtbij zonder aan te komen',
  summary: 'Wat een limiet precies zegt, en hoe je $0/0$ ontwijkt.',
  minutes: 14,
  steps: [
    {
      kind: 'learn',
      title: 'Het probleem van 0/0',
      body: `Bekijk $g(x) = \\dfrac{x^2 - 1}{x - 1}$. Vul $x = 1$ in: er staat $\\tfrac00$. Dat is niet gedefinieerd.

Maar wat gebeurt er vlak bij $1$? Vul $x = 0{,}9$ in: $\\tfrac{0{,}81 - 1}{-0{,}1} = 1{,}9$. Bij $x = 0{,}99$ krijg je $1{,}99$, bij $x = 1{,}01$ krijg je $2{,}01$.`,
    },
    {
      kind: 'input',
      question: 'Wat is $g(0{,}999)$, met $g(x) = \\dfrac{x^2 - 1}{x - 1}$?',
      mode: 'number',
      answer: 1.999,
      tolerance: 1e-9,
      explain: '$\\dfrac{0{,}998001 - 1}{-0{,}001} = 1{,}999$. Hoe dichter bij $1$, hoe dichter bij $2$.',
    },
    {
      kind: 'learn',
      title: 'De limiet',
      body: `De waarden komen zo dicht bij $2$ als je maar wilt, als $x$ maar dicht genoeg bij $1$ ligt. Dan schrijf je

$$\\lim_{x \\to 1} g(x) = 2.$$

Spreek uit: "de limiet van $g(x)$ voor $x$ naar $1$ is $2$". Let op: $g(1)$ zelf hoeft niet eens te bestaan.`,
    },
    {
      kind: 'learn',
      title: 'Vereenvoudigen',
      body: `Vaak kun je de $\\tfrac00$ wegwerken door te ontbinden:

$$\\frac{x^2-1}{x-1} = \\frac{(x-1)(x+1)}{x-1} = x + 1.$$

Dat geldt voor alle $x \\neq 1$. De limiet is dus $1 + 1 = 2$. De grafiek is een rechte lijn met één **gat** bij $x = 1$.`,
      widget: { type: 'plot', props: { fns: ['(x^2-1)/(x-1)'], x: [-3, 4], y: [-2, 5], caption: 'Een rechte lijn met een onzichtbaar gat bij x = 1.' } },
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
      mode: 'number',
      answer: 6,
      hint: '$x^2 - 9 = (x-3)(x+3)$.',
      explain: 'Na wegdelen blijft $x + 3$ over. Bij $x = 3$ geeft dat $6$.',
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\lim_{x \\to 2} \\frac{x^2 + x - 6}{x - 2}$.',
      mode: 'number',
      answer: 5,
      hint: 'Ontbind de teller: welke twee getallen hebben product $-6$ en som $1$?',
      explain: '$x^2 + x - 6 = (x - 2)(x + 3)$. Na wegdelen blijft $x + 3$ over, en bij $x = 2$ is dat $5$.',
    },
    {
      kind: 'learn',
      title: 'Een beroemde limiet',
      body: `Hoe gedraagt $\\dfrac{\\sin x}{x}$ zich bij $x = 0$? Weer $\\tfrac00$, en ontbinden lukt hier niet. Maar de grafiek verraadt het antwoord. Met een rekenmachine (in radialen): $\\tfrac{\\sin 0{,}1}{0{,}1} \\approx 0{,}9983$.`,
      widget: { type: 'plot', props: { fns: ['sin(x)/x'], x: [-12, 12], y: [-0.5, 1.3] } },
    },
    {
      kind: 'input',
      question: 'Wat is $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin x}{x}$?',
      mode: 'number',
      answer: 1,
      explain: 'De limiet is $1$. Meetkundig: voor kleine hoeken (in radialen) is de boog $x$ vrijwel even lang als $\\sin x$. Dit feit is de sleutel tot de afgeleide van de sinus: $(\\sin x)\' = \\cos x$.',
    },
    {
      kind: 'learn',
      title: 'Precies maken',
      body: `"Zo dicht als je wilt" kun je exact maken. $\\lim_{x\\to a} f(x) = L$ betekent:

> Voor elke foutmarge $\\varepsilon > 0$ is er een afstand $\\delta > 0$, zodat $|f(x) - L| < \\varepsilon$ zodra $0 < |x - a| < \\delta$.

Zie het als een spel. Iemand eist een marge $\\varepsilon$ (spreek uit: epsilon). Jij wijst een afstand $\\delta$ (delta) aan waarbinnen $f$ binnen die marge blijft. Lukt dat voor elke $\\varepsilon$, dan is de limiet $L$.`,
    },
    {
      kind: 'choice',
      question: 'Voor $f(x) = 2x$ en $a = 1$ is $L = 2$. Iemand eist $\\varepsilon = 0{,}1$. Welke $\\delta$ werkt dan?',
      options: [
        { text: '$\\delta = 0{,}05$', correct: true, why: '$|2x - 2| = 2|x-1| < 2 \\cdot 0{,}05 = 0{,}1$.' },
        { text: '$\\delta = 0{,}1$', why: 'Dan kan $|2x-2|$ tot $0{,}2$ oplopen: te groot.' },
        { text: '$\\delta = 1$', why: 'Veel te ruim: $|2x-2|$ kan dan tot $2$ worden.' },
      ],
      explain: 'Voor deze functie werkt $\\delta = \\varepsilon / 2$ altijd. Deze definitie van Cauchy en Weierstrass maakte de analyse in de $19$e eeuw waterdicht.',
    },
    {
      kind: 'choice',
      question: 'Welke limiet bestaat **niet**?',
      options: [
        { text: '$\\lim_{x\\to 0} \\sin(1/x)$', correct: true, why: 'Bij $x \\to 0$ schiet $1/x$ naar oneindig, en slingert $\\sin(1/x)$ eindeloos tussen $-1$ en $1$.' },
        { text: '$\\lim_{x\\to 0} x\\sin(1/x)$', why: 'Deze bestaat wel: hij is $0$, omdat $|x \\sin(1/x)| \\le |x|$.' },
        { text: '$\\lim_{x\\to 2} x^2$', why: 'Gewoon $4$: de grafiek heeft daar geen gat of sprong.' },
      ],
      explain: 'De tweede is een voorbeeld van de **insluitstelling**: $-|x| \\le x\\sin(1/x) \\le |x|$, en beide grenzen gaan naar $0$.',
    },
  ],
};

const regels: Lesson = {
  id: 'an-regels',
  title: 'Rekenregels en de kettingregel',
  summary: 'Machtsregel, productregel en kettingregel, en waarom ze kloppen.',
  minutes: 17,
  steps: [
    {
      kind: 'learn',
      title: 'Een patroon',
      body: `Je weet al dat $(x^2)' = 2x$ en $(x^3)' = 3x^2$. Ook geldt $(x)' = 1$: een lijn met helling $1$. Zie je het patroon? De exponent komt ervoor, en de nieuwe exponent is één kleiner. Dat is de **machtsregel**:

$$(x^n)' = n\\,x^{n-1}.$$`,
    },
    {
      kind: 'input',
      question: 'Wat is de afgeleide van $x^5$?',
      mode: 'expr',
      answer: '5x^4',
      vars: ['x'],
      explain: 'De $5$ komt ervoor, de exponent wordt $4$: $5x^4$.',
    },
    {
      kind: 'learn',
      title: 'Optellen en vermenigvuldigen met een getal',
      body: `Twee regels maken het rekenen makkelijk:

- Een getal ervoor blijft staan: $(3x^2)' = 3 \\cdot 2x = 6x$.
- Bij een som leid je elke term apart af: $(x^2 + x^3)' = 2x + 3x^2$.

En een losse constante verdwijnt: een horizontale lijn heeft helling $0$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de afgeleide van $f(x) = 4x^3 - 5x^2 + 7x - 2$?',
      mode: 'expr',
      answer: '12x^2 - 10x + 7',
      vars: ['x'],
      explain: 'Term voor term met de machtsregel: $12x^2 - 10x + 7$. De constante $-2$ verdwijnt.',
    },
    {
      kind: 'input',
      question: 'Wat is de afgeleide van $f(x) = \\sqrt{x}$? Tip: $\\sqrt x = x^{1/2}$.',
      mode: 'expr',
      answer: '1/(2*sqrt(x))',
      vars: ['x'],
      explain: '$\\tfrac12 x^{-1/2} = \\dfrac{1}{2\\sqrt x}$. De machtsregel werkt ook voor gebroken en negatieve exponenten.',
    },
    {
      kind: 'learn',
      title: 'Andere bekende afgeleiden',
      body: `Met de definitie vind je ook de afgeleiden van andere bekende functies. Deze vijf kom je steeds tegen:

| functie | afgeleide |
|---|---|
| $x^n$ | $n\\,x^{n-1}$ |
| $e^x$ | $e^x$ |
| $\\ln x$ | $1/x$ |
| $\\sin x$ | $\\cos x$ |
| $\\cos x$ | $-\\sin x$ |

Bijzonder: $e^x$ is zijn eigen afgeleide. Daar komen we aan het eind van de les op terug.`,
    },
    {
      kind: 'input',
      question: 'Wat is de afgeleide van $3\\sin x + \\ln x$?',
      mode: 'expr',
      answer: '3cos(x) + 1/x',
      vars: ['x'],
      explain: 'Term voor term uit de tabel: $3\\cos x + \\dfrac1x$.',
    },
    {
      kind: 'learn',
      title: 'Een product',
      body: `Is de afgeleide van een product het product van de afgeleiden? Probeer $x \\cdot x = x^2$. De afgeleide is $2x$. Maar $(x)' \\cdot (x)' = 1 \\cdot 1 = 1$. Dat klopt dus niet.`,
    },
    {
      kind: 'learn',
      title: 'De productregel',
      body: `Denk aan een rechthoek met zijden $f$ en $g$ die allebei groeien. De oppervlakte $fg$ groeit met twee stroken: $f' \\cdot g$ (de ene zijde groeit) en $f \\cdot g'$ (de andere zijde groeit). Het hoekje waar beide groeien, is zo klein dat het in de limiet verdwijnt.

$$(f g)' = f' g + f g'.$$

Controle: $(x \\cdot x)' = 1 \\cdot x + x \\cdot 1 = 2x$.`,
    },
    {
      kind: 'choice',
      question: 'Wat is de afgeleide van $x^2 \\sin x$?',
      options: [
        { text: '$2x \\sin x + x^2 \\cos x$', correct: true, why: '$f = x^2$, $g = \\sin x$: $f\'g + fg\' = 2x\\sin x + x^2\\cos x$.' },
        { text: '$2x \\cos x$', why: 'Dat is $f\' g\'$: de veelgemaakte fout.' },
        { text: '$2x \\sin x - x^2 \\cos x$', why: 'Het teken klopt niet: de afgeleide van $\\sin$ is $+\\cos$.' },
        { text: '$x^2 \\cos x$', why: 'Je mist de term waarin $x^2$ zelf verandert.' },
      ],
      explain: 'Elke factor krijgt een beurt om te veranderen, terwijl de andere even stil staat.',
    },
    {
      kind: 'learn',
      title: 'Een functie in een functie',
      body: `Neem $\\sin(x^2)$: eerst kwadrateren, dan de sinus nemen. Hoe snel verandert dat?

Denk aan tandwielen. Als $g$ drie keer zo snel draait als $x$, en $f$ twee keer zo snel als $g$, dan draait $f(g(x))$ zes keer zo snel als $x$. De snelheden vermenigvuldigen.`,
    },
    {
      kind: 'learn',
      title: 'De kettingregel',
      body: `In formules:

$$\\big(f(g(x))\\big)' = f'(g(x)) \\cdot g'(x).$$

In woorden: leid de buitenste functie af (laat de binnenste ongemoeid), en vermenigvuldig met de afgeleide van de binnenste. Voorbeeld: $(\\sin(x^2))' = \\cos(x^2) \\cdot 2x$.`,
    },
    {
      kind: 'input',
      question: 'Wat is de afgeleide van $e^{3x}$?',
      mode: 'expr',
      answer: '3*exp(3x)',
      vars: ['x'],
      placeholder: 'bijv. 3exp(3x)',
      explain: 'Buiten: $e^u$ blijft $e^u$. Binnen: $(3x)\' = 3$. Samen: $3e^{3x}$.',
    },
    {
      kind: 'input',
      question: 'Wat is de afgeleide van $(x^2 + 1)^5$?',
      mode: 'expr',
      answer: '10x(x^2+1)^4',
      vars: ['x'],
      hint: 'Buiten staat $u^5$, binnen staat $u = x^2 + 1$.',
      explain: '$5(x^2+1)^4 \\cdot 2x = 10x(x^2+1)^4$. Haakjes uitwerken is niet nodig, en zou veel meer werk zijn.',
    },
    {
      kind: 'choice',
      title: 'Waarom is (eˣ)′ = eˣ?',
      body: `Het getal $e \\approx 2{,}71828$ is precies zo gekozen. Uit de definitie: $\\dfrac{e^{x+h} - e^x}{h} = e^x \\cdot \\dfrac{e^h - 1}{h}$. Alles hangt dus af van wat $\\frac{e^h-1}{h}$ doet als $h$ naar $0$ gaat.`,
      question: 'Wat moet $\\lim_{h \\to 0} \\dfrac{e^h - 1}{h}$ zijn opdat $(e^x)\' = e^x$?',
      options: [
        { text: '$1$', correct: true, why: 'En dat is de eigenschap die $e$ definieert: de exponentiële functie met helling $1$ in $x = 0$.' },
        { text: '$0$', why: 'Dan zou de afgeleide overal nul zijn.' },
        { text: '$e$', why: 'Dan zou $(e^x)\' = e^{x+1}$ zijn.' },
      ],
      explain: 'Voor een ander grondtal $a$ geldt $(a^x)\' = a^x \\ln a$. Alleen bij $a = e$ is $\\ln a = 1$.',
    },
  ],
};

const optimaliseren: Lesson = {
  id: 'an-optimaliseren',
  title: 'Optimaliseren en de methode van Newton',
  summary: 'Extremen vinden met $f\'=0$, en nulpunten benaderen met raaklijnen.',
  minutes: 16,
  steps: [
    {
      kind: 'learn',
      title: 'Het grootste veldje',
      body: `Je hebt $20$ meter hek en wilt een rechthoekig veldje met zo veel mogelijk oppervlakte. Is één zijde $x$, dan is de andere $10 - x$ (want twee keer beide zijden samen is $20$). De oppervlakte is

$$A(x) = x(10 - x) = 10x - x^2.$$

In de top van $A$ is de helling nul: $A'(x) = 10 - 2x = 0$.`,
    },
    {
      kind: 'input',
      question: 'Bij welke $x$ is de oppervlakte het grootst?',
      mode: 'number',
      answer: 5,
      unit: 'm',
      explain: '$10 - 2x = 0$ geeft $x = 5$: een vierkant van $5$ bij $5$, met oppervlakte $25$ m².',
    },
    {
      kind: 'learn',
      title: 'Het beste blik',
      body: `Nu een echte vraag. Een fabrikant wil een blik van $1$ liter ($1000$ cm³) met zo weinig mogelijk blik. Met straal $r$ en hoogte $h$ is de inhoud $\\pi r^2 h = 1000$, dus $h = \\dfrac{1000}{\\pi r^2}$.

De oppervlakte (bodem, deksel en wand) is dan

$$A(r) = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + \\frac{2000}{r}.$$

Een kleine straal geeft een hoge, smalle koker. Een grote straal geeft een platte pannenkoek. Ergens daartussen ligt het minimum.`,
      widget: { type: 'plot', props: { fns: ['2*pi*x^2 + 2000/x'], x: [0, 14], y: [0, 1600], caption: 'A(r): de oppervlakte als functie van de straal.' } },
    },
    {
      kind: 'input',
      question: 'Los $A\'(r) = 4\\pi r - \\dfrac{2000}{r^2} = 0$ op. Wat is de beste straal, in cm, op twee decimalen?',
      mode: 'number',
      answer: '(500/pi)^(1/3)',
      tolerance: 0.002,
      unit: 'cm',
      hint: 'Vermenigvuldig met $r^2$: $4\\pi r^3 = 2000$, dus $r^3 = 500/\\pi$.',
      explain: '$r = \\sqrt[3]{500/\\pi} \\approx 5{,}42$ cm. Dan is $h = 1000/(\\pi r^2) \\approx 10{,}84$ cm: precies twee keer de straal. Het beste blik is even hoog als breed.',
    },
    {
      kind: 'learn',
      title: 'Top of dal?',
      body: `Waar $f' = 0$ is, ligt een top of een dal. Maar welke van de twee?

Kijk hoe de helling verandert. Bij een **dal** gaat de helling van negatief via nul naar positief: de helling neemt toe. Hoe snel de helling verandert, is de afgeleide van de afgeleide: de **tweede afgeleide** $f''$.`,
    },
    {
      kind: 'choice',
      question: 'Hoe weet je zeker dat $f\'(a) = 0$ een **minimum** geeft en geen maximum?',
      options: [
        { text: 'Als $f\'\'(a) > 0$: de helling neemt daar toe', correct: true, why: 'De helling gaat van negatief via nul naar positief: een dal.' },
        { text: 'Als $f(a) > 0$', why: 'De functiewaarde zegt niets over top of dal.' },
        { text: 'Als $f\'\'(a) < 0$', why: 'Dan neemt de helling af: een top.' },
      ],
      explain: 'Bij het blik is $A\'\'(r) = 4\\pi + 4000/r^3 > 0$, dus het is echt een minimum.',
    },
    {
      kind: 'learn',
      title: 'Nulpunten vinden met raaklijnen',
      body: `Niet elke vergelijking kun je met een formule oplossen. Neem $x^3 - 2x - 5 = 0$. Newton gebruikte precies dit voorbeeld.

Het idee: een raaklijn lijkt vlak bij het raakpunt sterk op de grafiek. En waar een rechte lijn de $x$-as snijdt, is makkelijk uit te rekenen. Dus: vervang de grafiek door zijn raaklijn, en kijk waar díé nul wordt. Herhaal dat vanuit het nieuwe punt.`,
      widget: { type: 'newton', props: { f: 'x^3 - 2x - 5', x0: 3.5 } },
    },
    {
      kind: 'learn',
      title: 'De formule',
      body: `De raaklijn in $x_n$ heeft helling $f'(x_n)$ en gaat door het punt $(x_n, f(x_n))$. Hij snijdt de $x$-as in

$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}.$$

Dat is de **methode van Newton**.`,
    },
    {
      kind: 'input',
      question: 'Zoek $\\sqrt2$ als nulpunt van $f(x) = x^2 - 2$, met $f\'(x) = 2x$. Start bij $x_0 = 1$. Wat is $x_1$?',
      mode: 'number',
      answer: 1.5,
      explain: '$f(1) = -1$ en $f\'(1) = 2$, dus $x_1 = 1 - \\dfrac{-1}{2} = 1{,}5$. De volgende stap geeft $1{,}41667$, al dicht bij $\\sqrt2 = 1{,}41421\\ldots$',
    },
    {
      kind: 'input',
      question: 'Start met $x_0 = 2$ voor $f(x) = x^3 - 2x - 5$, met $f\'(x) = 3x^2 - 2$. Wat is $x_1$?',
      mode: 'number',
      answer: 2.1,
      tolerance: 1e-6,
      explain: '$f(2) = 8 - 4 - 5 = -1$ en $f\'(2) = 10$, dus $x_1 = 2 - \\dfrac{-1}{10} = 2{,}1$. Het echte nulpunt is $2{,}0945514\\ldots$',
    },
    {
      kind: 'learn',
      title: 'Razendsnel',
      body: `Kijk naar de stappen vanaf $x_0 = 2$:

| $n$ | $x_n$ |
|---|---|
| $0$ | $2$ |
| $1$ | $2{,}1$ |
| $2$ | $2{,}094568\\ldots$ |
| $3$ | $2{,}0945514817\\ldots$ |
| echt nulpunt | $2{,}0945514815\\ldots$ |

Het aantal goede cijfers **verdubbelt** ruwweg per stap. Daarom gebruiken rekenmachines en computers varianten van Newton voor wortels en deling.`,
    },
    {
      kind: 'code',
      title: 'Programmeer Newton',
      body: 'Schrijf `newton(f, df, x0, stappen)` die de methode van Newton het gegeven aantal stappen uitvoert en de laatste benadering teruggeeft.',
      lang: 'python',
      starter: `def newton(f, df, x0, stappen):
    x = x0
    # herhaal: x wordt x - f(x) / df(x)
    return x

# test: de wortel van 2 is een nulpunt van x^2 - 2
print(newton(lambda x: x*x - 2, lambda x: 2*x, 1.0, 6))
`,
      solution: `def newton(f, df, x0, stappen):
    x = x0
    for _ in range(stappen):
        x = x - f(x) / df(x)
    return x

print(newton(lambda x: x*x - 2, lambda x: 2*x, 1.0, 6))
`,
      tests: [
        { name: '√2 met 6 stappen', code: 'assert abs(newton(lambda x: x*x - 2, lambda x: 2*x, 1.0, 6) - 2**0.5) < 1e-12' },
        { name: 'nulpunt van x³ − 2x − 5', code: 'assert abs(newton(lambda x: x**3 - 2*x - 5, lambda x: 3*x*x - 2, 2.0, 8) - 2.0945514815423265) < 1e-12' },
        { name: '0 stappen geeft x0 terug', code: 'assert_equal(newton(lambda x: x, lambda x: 1, 3.5, 0), 3.5)' },
      ],
      hint: 'Gebruik een `for`-lus over `range(stappen)`.',
      explain: 'Zes stappen vanaf $1$ geven $\\sqrt2$ al tot op machineprecisie. Voor wortels heet dit ook de *Babylonische methode*. Een oud-Babylonisch kleitablet van ruim $3500$ jaar oud geeft $\\sqrt2$ al tot op vijf decimalen goed.',
    },
  ],
};

const integraal: Lesson = {
  id: 'an-integraal',
  title: 'De integraal en de hoofdstelling',
  summary: 'Oppervlakte als limiet van sommen, en waarom integreren omgekeerd differentiëren is.',
  minutes: 17,
  steps: [
    {
      kind: 'learn',
      title: 'Afstand is oppervlakte',
      body: `Een auto rijdt $3$ uur lang $60$ km/u. Hij legt $60 \\cdot 3 = 180$ km af.

Teken de snelheid als grafiek: een horizontale lijn op hoogte $60$, van $0$ tot $3$ uur. De afgelegde afstand is precies de **oppervlakte** van de rechthoek onder die lijn: $60$ hoog, $3$ breed.`,
    },
    {
      kind: 'input',
      question: 'Een auto rijdt eerst $2$ uur $50$ km/u, en daarna $1$ uur $80$ km/u. Hoeveel km legt hij af?',
      mode: 'number',
      answer: 180,
      unit: 'km',
      explain: 'Twee rechthoeken onder de snelheidsgrafiek: $50 \\cdot 2 + 80 \\cdot 1 = 180$ km.',
    },
    {
      kind: 'learn',
      title: 'Een kromme grafiek',
      body: `Verandert de snelheid voortdurend, dan is de grafiek krom. Hak het gebied dan op in $n$ smalle strookjes van breedte $\\Delta x$. Op elk strookje is de grafiek bijna constant: neem een rechthoekje en tel ze op.

$$S_n = \\sum_{i=0}^{n-1} f(x_i)\\,\\Delta x.$$

Dit heet een **Riemannsom**. Maak $n$ groter en kijk hoe de fout krimpt.`,
      widget: { type: 'riemann', props: { f: 'sin(x) + 1.5', a: 0, b: 6, n0: 6 } },
    },
    {
      kind: 'choice',
      question: 'Elk rechthoekje gebruikt de functiewaarde aan de **linker**kant van zijn strook. De functie stijgt. Is de benadering dan te klein of te groot?',
      options: [
        { text: 'Te klein', correct: true, why: 'Bij een stijgende functie is de linkerkant het laagste punt van de strook. Elk rechthoekje blijft dus onder de grafiek.' },
        { text: 'Te groot', why: 'Dat geldt als je de rechterkant neemt.' },
        { text: 'Precies goed', why: 'Alleen bij een constante functie.' },
      ],
      explain: 'Met meer, smallere strookjes wordt die fout steeds kleiner.',
    },
    {
      kind: 'input',
      title: 'Met de hand',
      body: 'Neem $f(x) = x$ op $[0, 1]$ met $n = 4$ strookjes van breedte $0{,}25$. Gebruik de **rechter**kant van elke strook: $0{,}25$, $0{,}5$, $0{,}75$ en $1$.',
      question: 'Wat is de Riemannsom $S_4$?',
      mode: 'number',
      answer: 0.625,
      hint: '$S_4 = 0{,}25 \\cdot (0{,}25 + 0{,}5 + 0{,}75 + 1)$.',
      explain: '$0{,}25 \\cdot 2{,}5 = 0{,}625$. De echte oppervlakte (een driehoek) is $\\tfrac12$. Met meer strookjes nadert de som dat.',
    },
    {
      kind: 'learn',
      title: 'De integraal',
      body: `Laat het aantal strookjes naar oneindig gaan. De som nadert dan de exacte oppervlakte, en die heet de **integraal**:

$$\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} S_n.$$

Het teken $\\int$ is een uitgerekte S, van *summa* (som). De $dx$ herinnert aan de strookbreedte $\\Delta x$.`,
    },
    {
      kind: 'learn',
      title: 'De oppervlakte groeit',
      body: `Nu de verrassing. Laat $F(x)$ de oppervlakte onder $f$ zijn, van $a$ tot $x$. Hoe snel groeit $F$ als je $x$ een klein stukje $h$ opschuift?

Er komt een smal strookje bij, ongeveer $f(x)$ hoog en $h$ breed:

$$F(x+h) - F(x) \\approx f(x)\\,h.$$

Deel door $h$ en laat $h$ naar $0$ gaan: $F'(x) = f(x)$.`,
    },
    {
      kind: 'learn',
      title: 'De hoofdstelling',
      body: `Dat is de **hoofdstelling van de integraalrekening**: de afgeleide van de oppervlaktefunctie is de functie zelf. Integreren en differentiëren zijn elkaars omgekeerde.

Newton (rond $1666$) en Leibniz (rond $1675$) ontdekten dit onafhankelijk van elkaar. Daarmee werd oppervlakte uitrekenen opeens gewoon rekenwerk.`,
    },
    {
      kind: 'learn',
      title: 'Rekenen zonder sommen',
      body: `Zoek een functie $F$ met $F' = f$: een **primitieve**. Dan is

$$\\int_a^b f(x)\\,dx = F(b) - F(a).$$

Voorbeeld: $\\tfrac13 x^3$ heeft afgeleide $x^2$. Dus

$$\\int_0^3 x^2\\,dx = \\tfrac13 \\cdot 27 - 0 = 9.$$

Geen oneindige som nodig: het hele limietproces zit verstopt in $F$.`,
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_1^2 3x^2\\,dx$.',
      mode: 'number',
      answer: 7,
      hint: 'Een primitieve van $3x^2$ is $x^3$.',
      explain: '$2^3 - 1^3 = 8 - 1 = 7$.',
    },
    {
      kind: 'input',
      question: 'Bereken $\\displaystyle\\int_0^{\\pi} \\sin x\\,dx$.',
      mode: 'number',
      answer: 2,
      hint: 'Een primitieve van $\\sin x$ is $-\\cos x$.',
      explain: '$-\\cos\\pi - (-\\cos 0) = 1 + 1 = 2$. Eén boog van de sinus heeft precies oppervlakte $2$: een verrassend rond getal.',
    },
    {
      kind: 'code',
      title: 'Numeriek integreren',
      body: `Niet elke functie heeft een primitieve in formulevorm, bijvoorbeeld $e^{-x^2}$. Dan rekent de computer. Schrijf de **middelpuntsregel**: tel $f$ in het midden van elk strookje op, en vermenigvuldig met $\\Delta x$.`,
      lang: 'python',
      starter: `def integreer(f, a, b, n):
    dx = (b - a) / n
    totaal = 0.0
    # tel f in het midden van elk strookje op
    return totaal * dx

import math
print(integreer(math.sin, 0, math.pi, 100))
`,
      solution: `def integreer(f, a, b, n):
    dx = (b - a) / n
    totaal = 0.0
    for i in range(n):
        totaal += f(a + (i + 0.5) * dx)
    return totaal * dx

import math
print(integreer(math.sin, 0, math.pi, 100))
`,
      tests: [
        { name: '∫₀^π sin x dx ≈ 2', code: 'import math\nassert abs(integreer(math.sin, 0, math.pi, 1000) - 2) < 1e-5' },
        { name: '∫₀³ x² dx ≈ 9', code: 'assert abs(integreer(lambda x: x*x, 0, 3, 1000) - 9) < 1e-4' },
        { name: 'middelpunten: ∫₀¹ x dx met n=1 is exact 0,5', code: 'assert abs(integreer(lambda x: x, 0, 1, 1) - 0.5) < 1e-12' },
      ],
      hint: 'Het midden van strookje `i` ligt op `a + (i + 0.5) * dx`.',
      explain: 'De middelpuntsregel is verrassend nauwkeurig: de fout krimpt als $1/n^2$. Met $n = 1000$ heb je al zes goede decimalen.',
    },
  ],
};

export const analyse: Course = {
  id: 'analyse',
  track: 'wiskunde',
  title: 'Analyse: verandering',
  tagline: 'Afgeleiden en integralen vanuit één vraag: hoe snel verandert iets?',
  description: 'De analyse begint bij een eenvoudige vraag: hoe snel verandert iets op één bepaald moment? Je bouwt de afgeleide op uit hellingen, leert de rekenregels begrijpen in plaats van stampen, zet ze in om te optimaliseren en vergelijkingen op te lossen, en ontdekt dat de integraal er de omgekeerde bewerking van is. Tot slot leer je integralen uitrekenen met substitutie en partiële integratie, en gebruik je ze voor volumes, afstanden en gemiddelden.',
  level: 'midden',
  art: 'tangent',
  prereq: ['fundamenten'],
  lessons: [helling, limieten, regels, optimaliseren, integraal, technieken, toepassingen],
};
