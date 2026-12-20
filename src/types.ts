// Inhoudsmodel van Wiscode. Alle cursussen worden in TypeScript geschreven
// volgens deze types; tests/content.test.ts valideert ze.

export type WidgetSpec = { type: string; props?: Record<string, unknown> };

interface StepBase {
  /** Korte kop boven de stap. */
  title?: string;
  /** Uitleg in Markdown met $inline$ en $$display$$ wiskunde. */
  body?: string;
  /** Optionele interactieve visualisatie. */
  widget?: WidgetSpec;
}

export interface LearnStep extends StepBase {
  kind: 'learn';
  body: string;
}

export interface ChoiceOption {
  text: string;
  correct?: boolean;
  /** Toelichting die verschijnt als deze optie gekozen is. */
  why?: string;
}

export interface ChoiceStep extends StepBase {
  kind: 'choice';
  question: string;
  options: ChoiceOption[];
  /** Meerdere juiste antwoorden mogelijk (allemaal aanvinken). */
  multi?: boolean;
  explain?: string;
}

export interface InputStep extends StepBase {
  kind: 'input';
  question: string;
  /**
   * number: numeriek (expressies als 3/4 of sqrt(2) toegestaan)
   * expr:   algebraïsche expressie in `vars`, gecontroleerd op gelijkwaardigheid
   * text:   tekst, één van de geaccepteerde antwoorden
   */
  mode: 'number' | 'expr' | 'text';
  answer: string | number | string[];
  vars?: string[];
  tolerance?: number;
  placeholder?: string;
  unit?: string;
  hint?: string;
  explain?: string;
}

export interface OrderStep extends StepBase {
  kind: 'order';
  question: string;
  /** In de juiste volgorde; de speler schudt ze. */
  items: string[];
  explain?: string;
}

export interface CodeTest {
  name: string;
  /** Python: assert-statements / assert_equal(a, b). JS: assertEqual(a, b) / assert(cond). */
  code: string;
}

export interface CodeStep extends StepBase {
  kind: 'code';
  body: string;
  lang: 'python' | 'javascript';
  starter: string;
  solution: string;
  tests: CodeTest[];
  hint?: string;
  explain?: string;
}

export type Step = LearnStep | ChoiceStep | InputStep | OrderStep | CodeStep;
export type QuestionStep = ChoiceStep | InputStep | OrderStep;

export interface Lesson {
  id: string;
  title: string;
  /** Eén zin: wat je na deze les kunt. */
  summary: string;
  minutes?: number;
  steps: Step[];
}

export type TrackId = 'wiskunde' | 'code';
export type Level = 'basis' | 'midden' | 'gevorderd' | 'expert';

export interface Course {
  id: string;
  track: TrackId;
  title: string;
  tagline: string;
  description: string;
  level: Level;
  /** Sleutel voor de illustratie (zie components/Plate.tsx). */
  art: string;
  /** Cursussen die je eerst zou moeten doen. */
  prereq?: string[];
  lessons: Lesson[];
  /** Geplande lessen die nog geschreven worden (getoond als 'in ontwikkeling'). */
  planned?: { title: string; summary: string }[];
}

export interface Track {
  id: TrackId;
  title: string;
  intro: string;
}
