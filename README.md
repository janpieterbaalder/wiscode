# Wiscode

Interactieve lessen wiskunde en programmeren, in het Nederlands. Je leert door te schuiven, slepen, rekenen en zelf code te schrijven — met directe feedback bij elke stap.

## Wat er in zit

**38 cursussen met 256 lessen en 1862 oefeningen**. Wie geen voorkennis heeft, begint bij *Rekenen vanaf nul*.

| Wiskunde | Code |
|---|---|
| Rekenen vanaf nul — getallenlijn, breuken, procenten, machten | Programmeren in Python — van variabelen tot klassen en generatoren |
| Algebra vanaf nul — letters, vergelijkingen, lijnen, parabolen | Werken met data in Python — CSV, opschonen, groeperen, koppelen |
| Meetkunde en goniometrie — hoeken, Pythagoras, sinus, de aarde meten | Hoe een computer rekent — bits, IEEE 754, poorten, geheugen, processor, Unicode |
| Rekenen met geld en groei — procenten, rente op rente, inflatie, lenen | Algoritmen — van O-notatie tot Dijkstra, hashing en maximale stroom |
| Cijfers kritisch lezen — gemiddelden, grafieken, samenhang, onderzoek | Machine learning vanaf nul — van regressie tot CNN's, k-means en PCA |
| Wiskunde van muziek — trillingen, verhoudingen, stemmingen, ritme | Goed programmeren — testen, randgevallen, debuggen, refactoren, Git |
| Fundamenten — priemgetallen, breuken, machten, functies | Simuleren met toeval — Monte Carlo, wandelingen, epidemie, Game of Life |
| Logica, bewijs en grafen — waarheidstabellen, inductie, Euler, kleuringen | Computergraphics — pixels, lijnen, matrices, perspectief, een raytracer |
| Oneindigheid — Hilbert, aftelbaar, het diagonaalbewijs, Gödel | Hoe het internet werkt — pakketjes, adressen, routes, TCP, DNS, HTTP, TLS |
| Analyse — limieten, afgeleiden, integralen, integratietechnieken | Datastructuren — ketens, stapels, hashtabellen, zoekbomen, heaps, union-find |
| Lineaire algebra als meetkunde — van vectoren tot SVD | Functioneel programmeren — map en filter, closures, delen, monades, lambdacalculus |
| Getaltheorie en cryptografie — RSA, Diffie–Hellman, elliptische krommen | Bouw je eigen programmeertaal — tokens, parser, omgevingen, functies, compiler |
| Kansrekening en statistiek — Bayes, CLT, Markovketens, toetsen | Berekenbaarheid en P vs NP — turingmachines, stopprobleem, SAT, benaderen |
| Speltheorie en strategie — dilemma, Nash, veilingen, stemmen | Hoe taalmodellen werken — tokens, vectoren, attention, transformers, temperatuur |
| Topologie — Euler, Möbiusband, oppervlakken, knopen, vaste punten | Quantumcomputing — qubits, poorten, interferentie, verstrengeling, Grover, Shor |
| Informatie — bits, entropie, Huffman, JPEG, Hamming, Shannon | |
| Meer dimensies — hoogtelijnen, gradiënt, Lagrange, dubbele integralen, vectorvelden | |
| Optimalisatie — lineair programmeren, simplex, schaduwprijzen, gehele keuzes, uitgloeien | |
| Differentiaalvergelijkingen — richtingsvelden, groei, Euler, trillingen, stelsels, chaos | |
| Groepen en symmetrie — vierkant, permutaties, Lagrange, homomorfismen, lichamen, Galois | |
| Reële analyse — supremum, epsilon, continuïteit, uniforme convergentie, monsterfuncties | |
| Complexe getallen — Euler, Mandelbrot, Julia, fasoren | |
| Oneindige reeksen en Fourier — Taylor, FFT, warmtevergelijking | |

Elke les combineert uitleg (Markdown + KaTeX), interactieve figuren (247 widgets, sommige met geluid), vragen (meerkeuze, getal, algebraïsche expressie, volgorde) en code-oefeningen (313) die in de browser draaien en automatisch getest worden.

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
