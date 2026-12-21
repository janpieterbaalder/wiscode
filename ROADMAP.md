# Roadmap

## Inhoud

Gepland binnen bestaande cursussen (ook zichtbaar in de app als "In ontwikkeling"):

- **Fundamenten**: logica en bewijzen, verzamelingen en afbeeldingen, goniometrie
- **Analyse**: integratietechnieken, toepassingen van integralen
- **Lineaire algebra**: Gauss-eliminatie, basis en dimensie, orthogonaliteit en kleinste kwadraten, SVD
- **Getaltheorie**: Chinese reststelling, Miller–Rabin, Diffie–Hellman, elliptische krommen
- **Kansrekening**: Markovketens, betrouwbaarheidsintervallen, hypothesetoetsen, entropie
- **Complexe getallen**: conforme afbeeldingen, Juliaverzamelingen, fasoren
- **Reeksen**: convergentietoetsen, machtreeksen, FFT, warmtevergelijking
- **Python**: klassen, uitzonderingen, generatoren
- **Computers**: flipflops, een processor van binnen, Unicode, compressie
- **Algoritmen**: Dijkstra en A*, hashing, gretige algoritmen, stroomnetwerken
- **Machine learning**: overfitting, CNN's, attention/transformers, clustering en PCA

Nieuwe cursussen: Logica, bewijs en grafen · Differentiaalvergelijkingen · Groepen en symmetrie · Reële analyse · Datastructuren · Functioneel programmeren · Bouw je eigen programmeertaal · Berekenbaarheid en P vs NP.

## Product

- Hoofdbundel verder verkleinen: KaTeX (~270 kB) en marked pas laden als er wiskunde of Markdown op het scherm staat (inhoud laadt sinds december 2026 al per cursus)
- Pyodide optioneel zelf hosten in de build (nu via CDN, overschrijfbaar met `VITE_PYODIDE_URL`)
- Bewijsstappen als nieuw staptype (bewijs in volgorde zetten met gaten invullen)
- Grafische invoer: punt of lijn in een figuur laten aanwijzen als antwoord
- Synchronisatie van voortgang tussen apparaten (vereist een backend en accounts)
- Toegankelijkheid: volledige toetsenbordbediening van alle widgets, schermlezertekst bij figuren
