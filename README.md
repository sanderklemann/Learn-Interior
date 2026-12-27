# Learn Interior

Leerapp (Nederlands) over de vakkennis van interieurontwerp: theorie en best practices, met speelse toetsen voor de tablet. Versie 1.

## Inhoud

73 lessen in 10 domeinen. Elke les begint met 5 of 6 veegkaarten met beeld (de korte versie). Daaronder staat de volledige uitleg met bronnen, en daarna komt de toets.

| Code | Domein | Lessen |
|---|---|---|
| EP | Ontwerpelementen en -principes | 8 |
| OT | Ontwerpproces en tekeningen | 6 |
| ST | Stijl- en designgeschiedenis | 9 |
| K | Kleur | 11 |
| LI | Licht | 8 |
| MR | Mens en ruimte | 6 |
| RP | Ruimtelijke planning en meubilair (met naslagkaart standaardmaten) | 7 |
| MA | Materialen en afwerkingen | 8 |
| BK | Binnenklimaat | 5 |
| BW | Bouwkunde | 5 |

De startpagina (`docs/index.html`) toont een kaart met de domeinen. Een domein gaat open als de voorkennis voltooid is, lessen gaan op volgorde open. Een week na een les komen de drie belangrijkste vragen (`bron/app/herhaling.json`) één keer terug in een herhaalronde. De antwoorden staan elke keer in een andere volgorde (`husel()`); schrijf foute antwoorden daarom ongeveer even lang als het goede. In de toets komt een foute vraag aan het eind één keer terug; daarna is de les klaar, ongeacht de score. Met "Voltooi les" ga je via een vink-animatie terug naar het domein. Met "Toets overslaan" naast de tabbladen voltooi je de les zonder toets; de drie herhaalvragen komen dan ook. Een begrip is geleerd als de vraag in de herhaling goed is; een les is beheerst als daarvan minstens 2 van de 3 goed zijn. Voortgang staat alleen in de browser (localStorage).

## Kamers beoordelen

Als alle lessen van een domein voltooid zijn, gaat onderaan het domein "Beoordeel de kamer" open: een getekende kamer (bij OT een plattegrond, bij BW een doorsnede) met acht onderdelen, waarvan vier fout. Per stip geef je een oordeel; een fout wordt daarna in de tekening verbeterd. De normen komen uit de lessen. De kamer is geen voorwaarde om verder te gaan. Bron: `bron/kamers/` (één bestand per domein, `teken.js` voor tekenhulp, `kamer.html` voor de bediening). Klikproef: `node bron/kamers/test.js`.

## Openen

De app is statische HTML zonder buildstap in de browser. Open `docs/index.html`, of zet GitHub Pages aan met bron `main` / map `/docs`.

## Terugtoets

De terugtoets van Android gaat één stap omhoog: les, kamer of naslag naar het domein, domein naar de kaart, kaart sluit de app. De herhaalronde gaat naar de kaart, de domeinronde naar het domein. Wissel in `bron/app/index.src.html` daarom alleen van scherm via `ga()`. Klikproef: `node bron/app/test-terug.js`.

## Mappen

- `docs/`: de app zoals hij draait (startpagina, lessen, `img/`).
- `bron/`: bronbestanden per lessenreeks (`src/`, `build.py`, gedeelde CSS/JS, klikproeven), de videokeuzes en de sjabloon van de startpagina (`bron/app/index.src.html`).
- `bron/app/begrippen.json`: de begrippen voor "Uitgelicht begrip" op de startpagina, uit alle domeinen (les, titel, uitleg, label).
- `bron/app/domeinen/`: één icoon per domein (SVG van 32 bij 32, accentkleur via `--terra`). Een nieuw domein heeft hier een bestand nodig, anders stopt de bouw.
- `bron/prototypes/structuur/k6.html`: les K6, die geen eigen bouwscript heeft.
- `tools/maak_app.py`: zet de gebouwde lessen (de `out/`-mappen van elke reeks) en de startpagina samen in `docs/`.
- `bron/app/kaarten/`: de tekst en het beeld van de veegkaarten, per reeks. Een nieuwe les heeft hier 5 of 6 kaarten nodig, anders stopt de bouw. `tools/kaarten.py` zet ze in de lessen (de schrijfwijze staat bovenin dat bestand) en `tools/tekening.py` tekent de eenvoudige schema's.

## Beeldvragen

Bij Stijl (ST1-ST9) en Materialen (MA1-MA6) staan achter de gewone begripsvragen 1 tot 3 vragen met foto's. Ze staan in `bron/lessen-lms/beeldvragen.json`: `beelden` (alt-tekst, naam, bron) en `vragen` per les, met `fotos` (foto's als antwoord) of `beeld` (één foto met tekstantwoorden). `build.py` voegt ze toe aan `Q` en kopieert de foto's uit `bron/lessen-lms/img/`. De eerste beeldvraag van elke les zit ook in de herhaling. Zet nieuwe gewone vragen in deze lessen niet in `Q` zonder `herhaling.json` na te lopen: de beeldvragen schuiven dan op.

## Beeldmateriaal

De foto's komen van Wikimedia Commons en uit de open collecties van The Metropolitan Museum of Art, het Cleveland Museum of Art en het Art Institute of Chicago; de licentie en maker staan in het onderschrift bij elke foto. Beelden zonder vrije licentie worden gemarkeerd met "alleen privégebruik" (`span.priv`, `figure[data-priv]`); in deze versie zijn dat er nul.
