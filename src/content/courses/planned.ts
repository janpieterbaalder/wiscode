import type { Course } from '../../types';

// Cursussen die op de roadmap staan. Ze verschijnen in de app onder
// "In ontwikkeling", met hun geplande lessen op de cursuspagina.

export const planned: Course[] = [
  {
    id: 'interpreter',
    track: 'code',
    title: 'Bouw je eigen programmeertaal',
    tagline: 'Van tekst naar boom naar uitvoering: schrijf een interpreter.',
    description: 'In dit project bouw je stap voor stap een kleine programmeertaal: een tokenizer, een parser die een syntaxboom maakt, en een interpreter die hem uitvoert — met variabelen, functies en recursie. Daarna begrijp je elke programmeertaal beter.',
    level: 'gevorderd',
    art: 'parser',
    prereq: ['python', 'algoritmen'],
    lessons: [],
    planned: [
      { title: 'Tokens', summary: 'Tekst opknippen in woorden, getallen en symbolen.' },
      { title: 'Recursive descent parsing', summary: 'Een grammatica omzetten in een boom.' },
      { title: 'Een rekenmachine', summary: 'Expressies evalueren met voorrangsregels.' },
      { title: 'Variabelen en omgevingen', summary: 'Waar wordt een naam opgezocht?' },
      { title: 'Functies en closures', summary: 'Recursie en lexicale scope.' },
    ],
  },
  {
    id: 'complexiteit',
    track: 'code',
    title: 'Berekenbaarheid en P vs NP',
    tagline: 'Wat kan een computer in principe — en wat in redelijke tijd?',
    description: 'Sommige problemen kan geen enkel programma oplossen, hoe lang je ook wacht. Andere zijn oplosbaar maar lijken hopeloos traag. Je ontmoet Turingmachines, het stopprobleem, NP-volledigheid en de beroemdste open vraag van de informatica.',
    level: 'expert',
    art: 'pnp',
    prereq: ['algoritmen', 'discreet'],
    lessons: [],
    planned: [
      { title: 'Turingmachines', summary: 'Het eenvoudigste model van een computer.' },
      { title: 'Het stopprobleem', summary: 'Een bewijs dat sommige vragen onbeslisbaar zijn.' },
      { title: 'De klassen P en NP', summary: 'Snel oplossen tegenover snel controleren.' },
      { title: 'NP-volledigheid', summary: 'SAT, reducties en de stelling van Cook–Levin.' },
      { title: 'Leven met moeilijke problemen', summary: 'Benaderingen, heuristieken en SAT-solvers.' },
    ],
  },
  // ---------- nieuw: wiskunde ----------
  // ---------- nieuw: code ----------
  {
    id: 'taalmodellen',
    track: 'code',
    title: 'Hoe taalmodellen werken',
    tagline: 'Van tekst naar getallen en terug: wat er gebeurt als een AI een zin afmaakt.',
    description: 'Een taalmodel voorspelt steeds het volgende stukje tekst. Achter dat eenvoudige idee zit een keten van wiskunde die je stap voor stap nabouwt: tekst opknippen in tokens, woorden als vectoren waarin betekenis een richting is, een voorspeller die alleen telt, en attention, het mechanisme waarmee een model kiest op welke eerdere woorden het let. Je leert ook waar zulke modellen de mist in gaan.',
    level: 'gevorderd',
    art: 'attention',
    prereq: ['ml'],
    lessons: [],
    planned: [
      { title: 'Het volgende woord', summary: 'Tekst voorspellen door te tellen: een model op basis van woordparen.' },
      { title: 'Tokens', summary: 'Waarom een model niet in woorden maar in stukjes woord rekent.' },
      { title: 'Woorden als vectoren', summary: 'Betekenis als richting: koning − man + vrouw ≈ koningin.' },
      { title: 'Attention', summary: 'Welke eerdere woorden zijn nu belangrijk? Gewogen gemiddelden met softmax.' },
      { title: 'De transformer', summary: 'Lagen van attention en kleine netwerken, en hoe ze getraind worden.' },
      { title: 'Kiezen uit kansen', summary: 'Temperatuur, en waarom hetzelfde model verschillende antwoorden geeft.' },
      { title: 'Grenzen', summary: 'Verzinsels, vooroordelen uit de data en waarom controleren nodig blijft.' },
    ],
  },
  {
    id: 'quantum',
    track: 'code',
    title: 'Quantumcomputing',
    tagline: 'Rekenen met qubits: lineaire algebra waarin kansen elkaar kunnen uitdoven.',
    description: 'Een quantumcomputer rekent niet met bits maar met qubits: vectoren met complexe getallen, waarvan je bij het meten alleen een kans ziet. Je bouwt een kleine simulator in Python, leert poorten kennen als matrices, ontdekt superpositie en verstrengeling zonder mystiek, en ziet waarom het algoritme van Grover sneller zoekt. Ook wat quantumcomputers níet kunnen komt aan bod.',
    level: 'gevorderd',
    art: 'qubit',
    prereq: ['lineaire-algebra', 'complexe-getallen'],
    lessons: [],
    planned: [
      { title: 'Een qubit', summary: 'Een pijl in plaats van een schakelaar, en kansen bij het meten.' },
      { title: 'Poorten', summary: 'Draaien en spiegelen met matrices; de Hadamardpoort.' },
      { title: 'Interferentie', summary: 'Kansen die elkaar opheffen: het verschil met gewoon toeval.' },
      { title: 'Twee qubits en verstrengeling', summary: 'Het tensorproduct, en metingen die met elkaar samenhangen.' },
      { title: 'Het algoritme van Deutsch', summary: 'Eén vraag in plaats van twee: het eerste voorbeeld van quantumvoordeel.' },
      { title: 'Zoeken met Grover', summary: 'Een naald in een hooiberg van $N$ strootjes in ongeveer $\\sqrt N$ stappen.' },
      { title: 'Wat het niet kan', summary: 'Shor, cryptografie en waarom quantumcomputers geen wondermachines zijn.' },
    ],
  },
];
