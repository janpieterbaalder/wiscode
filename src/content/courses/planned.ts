import type { Course } from '../../types';

// Cursussen die op de roadmap staan. Ze verschijnen in de app onder
// "In ontwikkeling", met hun geplande lessen op de cursuspagina.

export const planned: Course[] = [
  // ---------- nieuw: wiskunde ----------
  // ---------- nieuw: code ----------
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
