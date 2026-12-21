# Roadmap

## Inhoud

Gepland binnen bestaande cursussen (ook zichtbaar in de app als "In ontwikkeling"):

- **Fundamenten**: verzamelingen en afbeeldingen
- **Logica, bewijs en grafen**: bomen en kleuringen
- **Getaltheorie**: Chinese reststelling, Miller–Rabin, Diffie–Hellman, elliptische krommen
- **Kansrekening**: Markovketens, betrouwbaarheidsintervallen, hypothesetoetsen
- **Complexe getallen**: conforme afbeeldingen, Juliaverzamelingen, fasoren
- **Reeksen**: convergentietoetsen, machtreeksen, FFT, warmtevergelijking
- **Python**: klassen, uitzonderingen, generatoren
- **Computers**: flipflops, een processor van binnen, Unicode
- **Algoritmen**: Dijkstra en A*, hashing, gretige algoritmen, stroomnetwerken
- **Machine learning**: overfitting, CNN's, clustering en PCA

Klaar in december 2026: Rekenen vanaf nul, Algebra vanaf nul, Logica, bewijs en grafen (vijf lessen), en de geplande lessen van lineaire algebra (veegmethode, basis, kleinste kwadraten, SVD) en analyse (integratietechnieken, toepassingen).

### Nieuwe cursussen

Elke cursus staat met zijn geplande lessen in `src/content/courses/planned.ts`.

Wiskunde:

- **Meetkunde en goniometrie** (basis) — hoeken, Pythagoras, gelijkvormigheid, sinus als draaiend wiel
- **Rekenen met geld en groei** (basis) — procenten, rente op rente, inflatie, aflossen
- **Cijfers kritisch lezen** (basis) — gemiddelden, misleidende grafieken, samenhang en oorzaak, Simpson
- **Wiskunde van muziek** (basis) — trillingen, verhoudingen, stemmingen, boventonen
- **Oneindigheid** — Hilbert, aftelbaarheid, het diagonaalbewijs, Gödel in vogelvlucht
- **Speltheorie en strategie** — Nash, gemengde strategieën, veilingen, stemmen
- **Topologie** — Euler-karakteristiek, Möbius, oppervlakken, knopen, vaste punten
- **Informatie, compressie en foutcorrectie** — entropie, Huffman, controlegetallen, Hamming, Shannon
- **Analyse in meer dimensies** — partiële afgeleiden, gradiënt, Lagrange, dubbele integralen, vectorvelden
- **Optimalisatie** — lineair programmeren, simplex, dualiteit, convexiteit, heuristieken
- Differentiaalvergelijkingen · Groepen en symmetrie · Reële analyse

Code:

- **Werken met data in Python** (basis) — CSV, opschonen, groeperen, koppelen
- **Goed programmeren** — testen, randgevallen, debuggen, refactoren, versiebeheer
- **Simuleren met toeval** — pseudotoeval, Monte Carlo, random walks, SIR, Game of Life
- **Computergraphics** — pixels, Bresenham, transformaties, perspectief, raytracer
- **Hoe het internet werkt** — pakketten, adressen, routering, TCP, DNS, HTTP, TLS
- **Hoe taalmodellen werken** — tokens, embeddings, attention, transformers, sampling
- **Quantumcomputing** — qubits, poorten, interferentie, verstrengeling, Deutsch, Grover
- Datastructuren · Functioneel programmeren · Bouw je eigen programmeertaal · Berekenbaarheid en P vs NP

Verhuisd naar een eigen cursus: goniometrie (uit Fundamenten), logica en bewijzen (Fundamenten), entropie (Kansrekening), compressie (Computers) en attention (Machine learning).

### Didactiek

- De oudere lessen (Fundamenten t/m Machine learning) opsplitsen in kleinere stappen, zoals de nieuwe cursussen: één idee per stap, eerst een figuur of voorbeeld, dan pas de formule.

## Product

- Hoofdbundel verder verkleinen: KaTeX (~270 kB) en marked pas laden als er wiskunde of Markdown op het scherm staat, en de omslagplaatjes (`Plate.tsx`, ~35 kB) lazy laden (inhoud laadt sinds december 2026 al per cursus)
- Pyodide optioneel zelf hosten in de build (nu via CDN, overschrijfbaar met `VITE_PYODIDE_URL`)
- Bewijsstappen als nieuw staptype (bewijs in volgorde zetten met gaten invullen)
- Grafische invoer: punt of lijn in een figuur laten aanwijzen als antwoord
- Synchronisatie van voortgang tussen apparaten (vereist een backend en accounts)
- Toegankelijkheid: volledige toetsenbordbediening van alle widgets, schermlezertekst bij figuren
