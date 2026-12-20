# Wiscode

Interactieve lessen wiskunde en programmeren, in het Nederlands. Je leert door te schuiven, slepen, rekenen en zelf code te schrijven — met directe feedback bij elke stap.

## Wat er in zit

**11 cursussen met 49 lessen** (en 8 cursussen in ontwikkeling):

| Wiskunde | Code |
|---|---|
| Fundamenten — priemgetallen, breuken, machten, functies | Programmeren in Python |
| Analyse — limieten, afgeleiden, optimaliseren, integralen | Hoe een computer rekent — bits, two's complement, IEEE 754, poorten |
| Lineaire algebra als meetkunde — tot eigenwaarden | Algoritmen — O-notatie, zoeken, sorteren, recursie, DP, grafen |
| Getaltheorie en cryptografie — tot RSA | Machine learning vanaf nul — tot backpropagation |
| Kansrekening en statistiek — Bayes, CLT | |
| Complexe getallen — Euler, Mandelbrot | |
| Oneindige reeksen en Fourier — Taylor, Parseval, DFT | |

Elke les combineert uitleg (Markdown + KaTeX), interactieve figuren (31 widgets), vragen (meerkeuze, getal, algebraïsche expressie, volgorde) en code-oefeningen die in de browser draaien en automatisch getest worden.

Verder: herhaling met gespreide herhaling (Leitner), een Lab met code-speeltuin en functieplotter, zoeken, voortgang, reeksen en XP, licht/donker thema. Alles werkt zonder account; voortgang staat in `localStorage`.

## Techniek

- Vite + React + TypeScript, geen backend.
- Python draait via [Pyodide](https://pyodide.org) in een Web Worker (standaard van de jsDelivr-CDN; zelf hosten kan met `VITE_PYODIDE_URL`). JavaScript draait in een eigen Worker met tijdslimiet.
- CodeMirror 6 als editor (lazy geladen), KaTeX voor wiskunde, eigen expressieparser voor het nakijken van antwoorden.
- Lettertypen zelf gehost (Archivo, JetBrains Mono).

## Ontwikkelen

```bash
npm install
npm run dev        # ontwikkelserver
npm test           # inhoudstests (vereist python3)
npm run build      # typecheck + productiebuild in dist/
```

`npm test` valideert alle cursussen: unieke id's, geldige widgets, nakijkbare antwoorden, wiskunde die rendert, en voor elke code-oefening dat de modeloplossing alle tests haalt en de begincode niet.

Zie [CLAUDE.md](CLAUDE.md) voor het schrijven van lessen en [ROADMAP.md](ROADMAP.md) voor wat er nog komt.
