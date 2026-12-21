# Wiscode — werkafspraken

Interactieve leerapp wiskunde + code. Alle gebruikerstekst is Nederlands.

## Commando's

- `npm run dev` — ontwikkelserver
- `npm test` — inhoudstests (`tests/content.test.ts`); draait Python-oplossingen met lokale `python3` en JS met `node:vm`
- `npx tsc -b` — typecheck; `npm run build` — typecheck + build

Draai na elke inhoudswijziging `npm test` en `npx tsc -b`.

## Structuur

- `src/types.ts` — inhoudsmodel (Course, Lesson, Step-types)
- `src/content/courses/*.ts` — één bestand per cursus (named export van een `Course`, of een array); worden automatisch gevonden. Volgorde in `src/content/order.ts` — elke nieuwe cursus daar toevoegen
- `src/content/courses/planned.ts` — cursussen die alleen nog op de roadmap staan (`lessons: []` + `planned`)
- Laden: `vite-catalog.ts` maakt tijdens dev/build de virtuele module `virtual:wiscode-catalog` (cursussen en lessen zónder stappen). De app (`src/content/index.ts`) toont alles uit die catalogus en laadt de stappen per cursus als aparte chunk (`loadCourse`, `useCourses`, `fullLesson`). Tests en de generator gebruiken `src/content/all.ts` (volledige inhoud). Cursusbestanden mogen alleen `import type` gebruiken.
- `src/widgets/` — interactieve figuren, gegroepeerd per bestand en lazy geladen; registratie in `registry.ts` (`type` → [groep, export])
- `src/lib/` — expressieparser (`expr.ts`), nakijken (`grade.ts`), opslag (`store.ts`), herhaling (`srs.ts`), code-runners (`runner.ts`), Markdown/KaTeX (`md.ts`)
- `src/pages/`, `src/steps/`, `src/components/` — UI
- `src/styles/app.css` — volledig ontwerpsysteem (CSS-variabelen, licht/donker)

## Lessen schrijven

- Stap-types: `learn`, `choice` (`multi` voor meerdere juiste), `input` (`mode: number | expr | text`), `order` (items in juiste volgorde; de speler schudt), `code` (`lang: python | javascript`).
- Teksten zijn Markdown met `$...$` en `$$...$$`. In TS-strings backslashes verdubbelen: `'\\frac{1}{2}'`.
- `question`, titels en samenvattingen worden inline gerenderd: geen codeblokken of display-wiskunde daarin. Zet zoiets in `body`.
- Display-formules moeten op een telefoon (~340 px) passen; te brede formules schalen tot 70 % en scrollen daarna. Splits lange formules met `aligned`/`gathered` in plaats van `\qquad`-reeksen.
- `input` met `mode: 'number'`: `answer` mag een expressie zijn (`'2/5'`, `'4/(5*pi)'`); stel `tolerance` in als afronden nodig is.
- Code-oefeningen: `starter` moet minstens één test laten falen (en mag niet hangen); `solution` moet alle tests halen. Python-tests gebruiken `assert` en `assert_equal(a, b)`; JS-tests `assert(cond, msg)` en `assertEqual(a, b)`. Elke test draait los.
- Geef bij elke vraag een `explain` (en bij foute meerkeuzeopties een `why`). Rekenvoorbeelden en historische feiten narekenen voordat ze erin gaan.
- Widgets: alleen types uit `src/widgets/registry.ts`; props staan in de componentsignatuur.
- Id's: kleine letters, cijfers en `-`; lessen krijgen een cursusprefix (`la-`, `gt-`, …). Id's niet hernoemen: voortgang en herhaalkaarten hangen eraan.

## Ontwerp

Zwitsers/wetenschappelijk: papier en inkt, signaalrood `--red`, pruisisch blauw `--blue`. Gebruik CSS-variabelen, geen losse kleuren. Tikdoelen ≥ 44 px, `prefers-reduced-motion` respecteren, mobiel eerst (onderbalk op mobiel, zijbalk vanaf 900 px).

## Routing en hosting

Alleen hash-routes zonder slash (`#leren`, `#cursus-<id>`, `#les-<id>`, `#herhalen`, `#lab`, `#profiel`, `#zoeken`) en relatieve paden (`base: './'`), zodat de build overal werkt, ook in een submap of iframe.
