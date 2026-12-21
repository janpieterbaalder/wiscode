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

export const analyse: Course = {
  id: 'analyse',
  track: 'wiskunde',
  title: 'Analyse: verandering',
  tagline: 'Afgeleiden en integralen vanuit één vraag: hoe snel verandert iets?',
  description: 'De analyse begint bij een eenvoudige vraag: hoe snel verandert iets op één bepaald moment? Je bouwt de afgeleide op uit hellingen, leert de rekenregels begrijpen in plaats van stampen, zet ze in om te optimaliseren en vergelijkingen op te lossen, en ontdekt dat de integraal er de omgekeerde bewerking van is. Tot slot leer je integralen uitrekenen met substitutie en partiële integratie, en gebruik je ze voor volumes, afstanden en gemiddelden.',
  level: 'midden',
  art: 'tangent',
  prereq: ['fundamenten'],
  lessons: [
    {
      id: 'an-helling',
      title: 'Van gemiddelde naar momentane snelheid',
      summary: 'De afgeleide als limiet van hellingen van koordes.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Hoe snel op dít moment?',
          body: `Een auto rijdt in 2 uur 150 km. Zijn **gemiddelde** snelheid is $150/2 = 75$ km/u. Maar de snelheidsmeter op één moment kan 50 of 110 aangeven.

Gemiddelde snelheid is makkelijk: verandering gedeeld door tijd. **Momentane** snelheid is lastiger — op één moment verstrijkt er geen tijd, dus je zou $0/0$ krijgen.

De analyse lost dat op met één idee: neem een steeds kleiner tijdsinterval en kijk waar het gemiddelde naartoe gaat.`,
        },
        {
          kind: 'learn',
          title: 'Helling van een koorde',
          body: `Teken een grafiek van $f$ en kies twee punten: $(x, f(x))$ en $(x+h, f(x+h))$. De lijn erdoorheen heet een **koorde**. Zijn helling is

$$\\frac{f(x+h) - f(x)}{h}.$$

Dat is precies de gemiddelde verandering van $f$ tussen $x$ en $x+h$. Schuif hieronder $h$ naar nul en kijk wat de koorde doet.`,
          widget: { type: 'secant', props: { f: 'x^3/6 - x + 1', x0: 1.2, h0: 1.6 } },
        },
        {
          kind: 'choice',
          title: 'Wat gebeurt er?',
          question: 'Als $h$ steeds kleiner wordt, dan…',
          options: [
            { text: 'raakt de koorde de grafiek steeds beter in het rode punt', correct: true, why: 'De koorde wordt de **raaklijn**: de lijn die de grafiek in dat punt net raakt.' },
            { text: 'wordt de helling van de koorde altijd nul', why: 'Teller én noemer gaan naar nul, maar hun quotiënt niet per se.' },
            { text: 'verdwijnt de koorde, omdat beide punten samenvallen', why: 'Bij $h = 0$ zelf kun je niet delen, maar de limiet bestaat wel.' },
          ],
          explain: 'De helling van de raaklijn noemen we de **afgeleide** $f\'(x)$.',
        },
        {
          kind: 'learn',
          title: 'De definitie',
          body: `De **afgeleide** van $f$ in $x$ is

$$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}.$$

Lees het als: *de helling waar de koordehellingen naartoe gaan als de twee punten naar elkaar toe kruipen.* Bestaat die limiet, dan heet $f$ **differentieerbaar** in $x$.

Een voorbeeld met $f(x) = x^2$:

$$\\frac{(x+h)^2 - x^2}{h} = \\frac{2xh + h^2}{h} = 2x + h \\;\\longrightarrow\\; 2x.$$

Het delen door $h$ mag zolang $h \\neq 0$; daarna laat je $h$ naar $0$ gaan.`,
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
          hint: 'Trek $x^3$ af, deel door $h$ en laat dan $h \\to 0$ gaan.',
          explain: '$\\dfrac{3x^2h + 3xh^2 + h^3}{h} = 3x^2 + 3xh + h^2 \\to 3x^2$.',
        },
        {
          kind: 'learn',
          title: 'De afgeleide is zelf een functie',
          body: `Bij elke $x$ hoort een helling. Zo krijg je een nieuwe functie $f'$. Zet hieronder *Toon ook f′* aan en sleep het punt: de blauwe grafiek geeft telkens de helling van de rode lijn.

Let op drie dingen:
- waar $f$ **stijgt**, is $f' > 0$;
- waar $f$ **daalt**, is $f' < 0$;
- in een top of dal van $f$ is $f' = 0$.`,
          widget: { type: 'secant', props: { f: 'x^3/6 - x + 1', x0: -1.4, h0: 0, trace: true } },
        },
        {
          kind: 'choice',
          question: 'De functie $f(x) = \\tfrac{1}{6}x^3 - x + 1$ heeft een lokaal maximum. Waar ongeveer?',
          options: [
            { text: '$x \\approx -1{,}41$', correct: true, why: '$f\'(x) = \\tfrac12 x^2 - 1 = 0$ geeft $x = \\pm\\sqrt2$; links is het een top.' },
            { text: '$x = 0$', why: 'Daar is $f\'(0) = -1$: de functie daalt.' },
            { text: '$x \\approx 1{,}41$', why: 'Daar is $f\' = 0$, maar het is een dal (minimum).' },
          ],
          explain: 'Toppen en dalen vind je waar de afgeleide nul is. Of het een top of een dal is, zie je aan het teken van $f\'$ ervoor en erna.',
        },
        {
          kind: 'order',
          title: 'Samenvatten',
          question: 'Zet de stappen om een afgeleide met de definitie te vinden in de juiste volgorde.',
          items: [
            'Schrijf het verschilquotiënt $\\frac{f(x+h)-f(x)}{h}$ op',
            'Werk $f(x+h)$ uit en vereenvoudig de teller',
            'Deel door $h$ (toegestaan zolang $h \\neq 0$)',
            'Laat $h$ naar $0$ gaan',
          ],
          explain: 'Dit is het recept achter elke rekenregel die je later gebruikt.',
        },
      ],
    },
    {
      id: 'an-limieten',
      title: 'Limieten: dichtbij zonder aan te komen',
      summary: 'Wat een limiet precies zegt, en hoe je $0/0$ ontwijkt.',
      minutes: 12,
      steps: [
        {
          kind: 'learn',
          title: 'Het probleem van 0/0',
          body: `Bekijk $g(x) = \\dfrac{x^2 - 1}{x - 1}$. In $x = 1$ staat er $0/0$: niet gedefinieerd. Maar vlak bij 1?

| $x$ | 0,9 | 0,99 | 0,999 | 1,001 | 1,01 |
|---|---|---|---|---|---|
| $g(x)$ | 1,9 | 1,99 | 1,999 | 2,001 | 2,01 |

De waarden komen willekeurig dicht bij 2. We schrijven $\\lim_{x \\to 1} g(x) = 2$. De functie hoeft in $x=1$ zelf niet eens te bestaan.`,
        },
        {
          kind: 'learn',
          title: 'Vereenvoudigen',
          body: `Vaak kun je de $0/0$ wegwerken door te ontbinden:

$$\\frac{x^2-1}{x-1} = \\frac{(x-1)(x+1)}{x-1} = x + 1 \\quad (x \\neq 1).$$

Voor alle $x \\neq 1$ is $g(x) = x+1$. De limiet is dus $1 + 1 = 2$. De grafiek is een rechte lijn met één **gat** bij $x = 1$.`,
          widget: { type: 'plot', props: { fns: ['(x^2-1)/(x-1)'], x: [-3, 4], y: [-2, 5], caption: 'Een rechte lijn met een onzichtbaar gat bij x = 1.' } },
        },
        {
          kind: 'input',
          question: 'Bereken $\\displaystyle\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$.',
          mode: 'number',
          answer: 6,
          hint: '$x^2 - 9 = (x-3)(x+3)$.',
          explain: 'Na wegdelen blijft $x + 3$ over; bij $x = 3$ geeft dat $6$.',
        },
        {
          kind: 'learn',
          title: 'De precieze definitie',
          body: `"Willekeurig dichtbij" kun je exact maken. $\\lim_{x\\to a} f(x) = L$ betekent:

> Voor elke foutmarge $\\varepsilon > 0$ bestaat er een afstand $\\delta > 0$ zodat $|f(x) - L| < \\varepsilon$ zodra $0 < |x - a| < \\delta$.

In woorden: hoe streng je ook bent ($\\varepsilon$), je kunt altijd een omgeving van $a$ ($\\delta$) aanwijzen waarin $f$ binnen die marge van $L$ blijft. Deze **epsilon-delta-definitie** van Cauchy en Weierstrass maakte de analyse in de 19e eeuw waterdicht.`,
        },
        {
          kind: 'choice',
          question: 'Voor $f(x) = 2x$ en $a = 1$ is $L = 2$. Als iemand $\\varepsilon = 0{,}1$ eist, welke $\\delta$ werkt dan?',
          options: [
            { text: '$\\delta = 0{,}05$', correct: true, why: '$|2x - 2| = 2|x-1| < 2 \\cdot 0{,}05 = 0{,}1$.' },
            { text: '$\\delta = 0{,}1$', why: 'Dan kan $|2x-2|$ tot $0{,}2$ oplopen — te groot.' },
            { text: '$\\delta = 1$', why: 'Veel te ruim: $|2x-2|$ kan dan tot $2$ worden.' },
          ],
          explain: 'In het algemeen werkt $\\delta = \\varepsilon / 2$ voor deze functie. Een bewijs met epsilon en delta is precies zo’n recept: geef bij elke $\\varepsilon$ een passende $\\delta$.',
        },
        {
          kind: 'learn',
          title: 'Een beroemde limiet',
          body: `Hoe gedraagt $\\dfrac{\\sin x}{x}$ zich bij $x = 0$? Weer $0/0$. Ontbinden lukt niet, maar de grafiek verraadt het antwoord:`,
          widget: { type: 'plot', props: { fns: ['sin(x)/x'], x: [-12, 12], y: [-0.5, 1.3] } },
        },
        {
          kind: 'input',
          question: 'Wat is $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin x}{x}$?',
          mode: 'number',
          answer: 1,
          explain: 'De limiet is $1$. Meetkundig: voor kleine hoeken (in radialen) is de boog $x$ vrijwel even lang als $\\sin x$. Dit feit is de sleutel tot de afgeleide van $\\sin$: $(\\sin x)\' = \\cos x$.',
        },
        {
          kind: 'choice',
          question: 'Welke limiet bestaat **niet**?',
          options: [
            { text: '$\\lim_{x\\to 0} \\sin(1/x)$', correct: true, why: 'Bij $x \\to 0$ schiet $1/x$ naar oneindig en slingert $\\sin(1/x)$ eindeloos tussen $-1$ en $1$.' },
            { text: '$\\lim_{x\\to 0} x\\sin(1/x)$', why: 'Deze bestaat wel: hij is $0$, omdat $|x \\sin(1/x)| \\le |x|$.' },
            { text: '$\\lim_{x\\to 2} x^2$', why: 'Gewoon $4$: de functie is continu.' },
          ],
          explain: 'De tweede is een mooi voorbeeld van de **insluitstelling**: $-|x| \\le x\\sin(1/x) \\le |x|$ en beide grenzen gaan naar $0$.',
        },
      ],
    },
    {
      id: 'an-regels',
      title: 'Rekenregels en de kettingregel',
      summary: 'Machtsregel, productregel en kettingregel — en waarom ze kloppen.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Niet elke keer de limiet',
          body: `De definitie is het fundament, maar niemand berekent elke afgeleide zo. Uit de definitie volgen een paar regels waarmee je bijna alles kunt:

| functie | afgeleide |
|---|---|
| $x^n$ | $n\\,x^{n-1}$ |
| $e^x$ | $e^x$ |
| $\\ln x$ | $1/x$ |
| $\\sin x$ | $\\cos x$ |
| $\\cos x$ | $-\\sin x$ |

En afgeleiden zijn **lineair**: $(a f + b g)' = a f' + b g'$.`,
        },
        {
          kind: 'input',
          question: 'Wat is de afgeleide van $f(x) = 4x^3 - 5x^2 + 7x - 2$?',
          mode: 'expr',
          answer: '12x^2 - 10x + 7',
          vars: ['x'],
          explain: 'Term voor term met de machtsregel: $12x^2 - 10x + 7$. De constante $-2$ verdwijnt: een horizontale lijn heeft helling $0$.',
        },
        {
          kind: 'input',
          question: 'Wat is de afgeleide van $f(x) = \\sqrt{x}$? (Tip: $\\sqrt x = x^{1/2}$.)',
          mode: 'expr',
          answer: '1/(2*sqrt(x))',
          vars: ['x'],
          explain: '$\\tfrac12 x^{-1/2} = \\dfrac{1}{2\\sqrt x}$. De machtsregel werkt ook voor gebroken en negatieve exponenten.',
        },
        {
          kind: 'learn',
          title: 'De productregel',
          body: `Is $(fg)' = f'g'$? Nee. Denk aan een rechthoek met zijden $f$ en $g$ die allebei groeien. De oppervlakte $fg$ groeit met twee stroken: $f' \\cdot g$ (de ene zijde groeit) en $f \\cdot g'$ (de andere zijde groeit). Het hoekje $f'g'$ is van de orde $h^2$ en verdwijnt in de limiet.

$$(f g)' = f' g + f g'.$$`,
        },
        {
          kind: 'choice',
          question: 'Wat is de afgeleide van $x^2 \\sin x$?',
          options: [
            { text: '$2x \\sin x + x^2 \\cos x$', correct: true },
            { text: '$2x \\cos x$', why: 'Dat is $f\' g\'$ — de veelgemaakte fout.' },
            { text: '$2x \\sin x - x^2 \\cos x$', why: 'Het teken klopt niet: de afgeleide van $\\sin$ is $+\\cos$.' },
            { text: '$x^2 \\cos x$', why: 'Je mist de term waarin $x^2$ zelf verandert.' },
          ],
        },
        {
          kind: 'learn',
          title: 'De kettingregel',
          body: `Bij een samengestelde functie $f(g(x))$ zit de ene verandering in de andere. Als $g$ drie keer zo snel verandert als $x$, en $f$ twee keer zo snel als $g$, dan verandert $f(g(x))$ zes keer zo snel als $x$.

$$\\big(f(g(x))\\big)' = f'(g(x)) \\cdot g'(x).$$

Voorbeeld: $(\\sin(x^2))' = \\cos(x^2) \\cdot 2x$. Buitenste functie afleiden (met de binnenste ongemoeid), dan vermenigvuldigen met de afgeleide van de binnenste.`,
        },
        {
          kind: 'input',
          question: 'Wat is de afgeleide van $e^{3x}$?',
          mode: 'expr',
          answer: '3*exp(3x)',
          vars: ['x'],
          placeholder: 'bijv. 3exp(3x)',
          explain: 'Buiten: $e^u$ wordt $e^u$. Binnen: $(3x)\' = 3$. Samen: $3e^{3x}$.',
        },
        {
          kind: 'input',
          question: 'Wat is de afgeleide van $(x^2 + 1)^5$?',
          mode: 'expr',
          answer: '10x(x^2+1)^4',
          vars: ['x'],
          explain: '$5(x^2+1)^4 \\cdot 2x = 10x(x^2+1)^4$. Haakjes uitwerken is niet nodig — en zou veel meer werk zijn.',
        },
        {
          kind: 'choice',
          title: 'Dieper: waarom is (eˣ)′ = eˣ?',
          body: `Het getal $e \\approx 2{,}71828$ is precies zó gekozen. Uit de definitie: $\\dfrac{e^{x+h} - e^x}{h} = e^x \\cdot \\dfrac{e^h - 1}{h}$. Alles hangt dus af van $\\lim_{h\\to0} \\frac{e^h-1}{h}$.`,
          question: 'Wat moet $\\lim_{h \\to 0} \\dfrac{e^h - 1}{h}$ zijn opdat $(e^x)\' = e^x$?',
          options: [
            { text: '$1$', correct: true, why: 'En dat is de eigenschap die $e$ definieert: de exponentiële functie met helling $1$ in $x=0$.' },
            { text: '$0$', why: 'Dan zou de afgeleide overal nul zijn.' },
            { text: '$e$', why: 'Dan zou $(e^x)\' = e^{x+1}$ zijn.' },
          ],
          explain: 'Voor een andere basis $a$ geldt $(a^x)\' = a^x \\ln a$. Alleen bij $a = e$ is $\\ln a = 1$.',
        },
      ],
    },
    {
      id: 'an-optimaliseren',
      title: 'Optimaliseren en de methode van Newton',
      summary: 'Extremen vinden met $f\'=0$, en nulpunten benaderen met raaklijnen.',
      minutes: 14,
      steps: [
        {
          kind: 'learn',
          title: 'Het beste blik',
          body: `Een fabrikant wil een blik van 1 liter (1000 cm³) met zo weinig mogelijk blik. Met straal $r$ en hoogte $h$:

$$\\pi r^2 h = 1000 \\quad\\Rightarrow\\quad h = \\frac{1000}{\\pi r^2}.$$

De oppervlakte (bodem, deksel en wand) is

$$A(r) = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + \\frac{2000}{r}.$$

Een kleine straal geeft een hoge, smalle koker; een grote straal een platte pannenkoek. Ergens daartussen ligt het minimum.`,
          widget: { type: 'plot', props: { fns: ['2*pi*x^2 + 2000/x'], x: [0, 14], y: [0, 1600], caption: 'A(r): de oppervlakte als functie van de straal.' } },
        },
        {
          kind: 'input',
          question: 'Los $A\'(r) = 4\\pi r - \\dfrac{2000}{r^2} = 0$ op. Wat is de optimale straal (in cm, op twee decimalen)?',
          mode: 'number',
          answer: '(500/pi)^(1/3)',
          tolerance: 0.002,
          unit: 'cm',
          hint: '$4\\pi r^3 = 2000$, dus $r^3 = 500/\\pi$.',
          explain: '$r = \\sqrt[3]{500/\\pi} \\approx 5{,}42$ cm. Dan is $h = 1000/(\\pi r^2) \\approx 10{,}84$ cm: precies twee keer de straal. Het optimale blik is even hoog als breed.',
        },
        {
          kind: 'choice',
          question: 'Hoe weet je zeker dat $f\'(a) = 0$ een **minimum** geeft en geen maximum?',
          options: [
            { text: 'Als $f\'\'(a) > 0$: de grafiek is daar hol (bolt naar beneden)', correct: true, why: 'De helling neemt toe: van negatief via nul naar positief.' },
            { text: 'Als $f(a) > 0$', why: 'De functiewaarde zegt niets over top of dal.' },
            { text: 'Als $f\'\'(a) < 0$', why: 'Dan is het juist een maximum.' },
          ],
          explain: 'De **tweede afgeleide** meet hoe de helling verandert: de kromming. Bij het blik is $A\'\'(r) = 4\\pi + 4000/r^3 > 0$, dus een minimum.',
        },
        {
          kind: 'learn',
          title: 'Nulpunten vinden met raaklijnen',
          body: `Niet elke vergelijking kun je algebraïsch oplossen. Neem $x^3 - 2x - 5 = 0$ — Newton gebruikte precies dit voorbeeld.

Het idee: vervang de kromme door zijn raaklijn en los díé op. De raaklijn in $x_n$ snijdt de $x$-as in

$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}.$$

Herhaal. Probeer het hieronder.`,
          widget: { type: 'newton', props: { f: 'x^3 - 2x - 5', x0: 3.5 } },
        },
        {
          kind: 'input',
          question: 'Start met $x_0 = 2$ voor $f(x) = x^3 - 2x - 5$. Wat is $x_1$? (Met $f\'(x) = 3x^2 - 2$.)',
          mode: 'number',
          answer: 2.1,
          tolerance: 1e-6,
          explain: '$f(2) = 8 - 4 - 5 = -1$ en $f\'(2) = 10$, dus $x_1 = 2 - (-1)/10 = 2{,}1$. Het echte nulpunt is $2{,}0945514\\ldots$',
        },
        {
          kind: 'learn',
          title: 'Kwadratische convergentie',
          body: `Kijk naar de iteraties vanaf $x_0 = 2$:

| $n$ | $x_n$ |
|---|---|
| 0 | 2 |
| 1 | 2,1 |
| 2 | 2,094568… |
| 3 | 2,0945514817… |
| echt nulpunt | 2,0945514815… |

Het aantal correcte cijfers **verdubbelt** ruwweg per stap. Dat heet kwadratische convergentie: de fout $e_{n+1} \\approx C e_n^2$. Daarom gebruiken rekenmachines en computers varianten van Newton voor wortels en deling.`,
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
          explain: 'Zes stappen vanaf 1 geven √2 al tot op machineprecisie: 1 → 1,5 → 1,41667 → 1,414215… Dit is de Babylonische methode, 4000 jaar oud.',
        },
      ],
    },
    {
      id: 'an-integraal',
      title: 'De integraal en de hoofdstelling',
      summary: 'Oppervlakte als limiet van sommen, en waarom integreren omgekeerd differentiëren is.',
      minutes: 15,
      steps: [
        {
          kind: 'learn',
          title: 'Oppervlakte onder een kromme',
          body: `Hoe groot is de oppervlakte onder de grafiek van $f$ tussen $a$ en $b$? Voor rechthoeken is het makkelijk. Dus: hak het gebied op in $n$ smalle strookjes van breedte $\\Delta x = (b-a)/n$ en tel de rechthoekjes op:

$$S_n = \\sum_{i=0}^{n-1} f(x_i)\\,\\Delta x.$$

Dit heet een **Riemann-som**. Maak $n$ groter en kijk hoe de fout krimpt.`,
          widget: { type: 'riemann', props: { f: 'sin(x) + 1.5', a: 0, b: 6, n0: 6 } },
        },
        {
          kind: 'choice',
          question: 'Bij de linker Riemann-som van een **stijgende** functie is de benadering altijd…',
          options: [
            { text: 'te klein', correct: true, why: 'Elk rechthoekje gebruikt de laagste waarde op zijn strook.' },
            { text: 'te groot', why: 'Dat geldt voor de rechter som van een stijgende functie.' },
            { text: 'precies goed', why: 'Alleen bij een constante functie.' },
          ],
          explain: 'De limiet $\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty} S_n$ heet de **bepaalde integraal**. Het teken $\\int$ is een uitgerekte S van *summa*.',
        },
        {
          kind: 'input',
          title: 'Met de hand',
          body: 'Neem $f(x) = x$ op $[0, 1]$ met $n = 4$ strookjes en de **rechter** eindpunten $0{,}25;\\ 0{,}5;\\ 0{,}75;\\ 1$.',
          question: 'Wat is de rechter Riemann-som $S_4$?',
          mode: 'number',
          answer: 0.625,
          hint: '$S_4 = 0{,}25 \\cdot (0{,}25 + 0{,}5 + 0{,}75 + 1)$.',
          explain: '$0{,}25 \\cdot 2{,}5 = 0{,}625$. De echte oppervlakte (een driehoek) is $\\tfrac12$; met meer strookjes nadert $S_n = \\frac{n+1}{2n}$ dat.',
        },
        {
          kind: 'learn',
          title: 'De verrassing',
          body: `Definieer de **oppervlaktefunctie** $F(x) = \\int_a^x f(t)\\,dt$: de oppervlakte van $a$ tot $x$. Wat is $F'(x)$?

Schuif $x$ een klein stukje $h$ op. De extra oppervlakte is een smal strookje van ongeveer $f(x)$ hoog en $h$ breed:

$$F(x+h) - F(x) \\approx f(x)\\,h \\quad\\Rightarrow\\quad F'(x) = f(x).$$

Dat is de **hoofdstelling van de integraalrekening**: integreren en differentiëren zijn elkaars omgekeerde. Newton en Leibniz ontdekten dit onafhankelijk rond 1670.`,
        },
        {
          kind: 'learn',
          title: 'Het gevolg: rekenen zonder sommen',
          body: `Zoek een **primitieve** $F$ met $F' = f$. Dan is

$$\\int_a^b f(x)\\,dx = F(b) - F(a).$$

Voorbeeld: een primitieve van $x^2$ is $\\tfrac13 x^3$, dus

$$\\int_0^3 x^2\\,dx = \\tfrac13 \\cdot 27 - 0 = 9.$$

Geen oneindige som nodig: het hele limietproces zit verstopt in $F$.`,
        },
        {
          kind: 'input',
          question: 'Bereken $\\displaystyle\\int_1^2 3x^2\\,dx$.',
          mode: 'number',
          answer: 7,
          hint: 'Een primitieve van $3x^2$ is $x^3$.',
          explain: '$2^3 - 1^3 = 7$.',
        },
        {
          kind: 'input',
          question: 'Bereken $\\displaystyle\\int_0^{\\pi} \\sin x\\,dx$.',
          mode: 'number',
          answer: 2,
          hint: 'Een primitieve van $\\sin x$ is $-\\cos x$.',
          explain: '$-\\cos\\pi - (-\\cos 0) = 1 + 1 = 2$. Eén boog van de sinus heeft precies oppervlakte 2 — een verrassend rond getal.',
        },
        {
          kind: 'code',
          title: 'Numeriek integreren',
          body: `Niet elke functie heeft een primitieve in formulevorm (bijvoorbeeld $e^{-x^2}$). Dan rekent de computer. Implementeer de **middelpuntsregel**: tel $f$ in het midden van elk strookje, maal $\\Delta x$.`,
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
          explain: 'De middelpuntsregel is verrassend nauwkeurig: de fout krimpt als $1/n^2$. Met $n = 1000$ heb je al zes correcte decimalen.',
        },
      ],
    },
    technieken,
    toepassingen,
  ],
};
