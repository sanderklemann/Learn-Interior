# Learn Interior

Leerapp (Nederlands) over de vakkennis van interieurontwerp: theorie en best practices, met speelse toetsen voor de tablet. Versie 1.

## Inhoud

73 lessen in 10 domeinen. Elke les heeft een theoriedeel met bronnen en een toets.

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

## Openen

De app is statische HTML zonder buildstap in de browser. Open `docs/index.html`, of zet GitHub Pages aan met bron `main` / map `/docs`.

## Mappen

- `docs/`: de app zoals hij draait (startpagina, lessen, `img/`).
- `bron/`: bronbestanden per lessenreeks (`src/`, `build.py`, gedeelde CSS/JS, klikproeven), de videokeuzes en de sjabloon van de startpagina (`bron/app/index.src.html`).
- `bron/prototypes/structuur/k6.html`: les K6, die geen eigen bouwscript heeft.
- `tools/maak_app.py`: zet de gebouwde lessen (de `out/`-mappen van elke reeks) en de startpagina samen in `docs/`.

## Beeldvragen

Bij Stijl (ST1-ST9) en Materialen (MA1-MA6) staan achter de gewone begripsvragen 1 tot 3 vragen met foto's. Ze staan in `bron/lessen-lms/beeldvragen.json`: `beelden` (alt-tekst, naam, bron) en `vragen` per les, met `fotos` (foto's als antwoord) of `beeld` (één foto met tekstantwoorden). `build.py` voegt ze toe aan `Q` en kopieert de foto's uit `bron/lessen-lms/img/`. De eerste beeldvraag van elke les zit ook in de herhaling. Zet nieuwe gewone vragen in deze lessen niet in `Q` zonder `herhaling.json` na te lopen: de beeldvragen schuiven dan op.

## Beeldmateriaal

De foto's komen van Wikimedia Commons en uit de open collecties van The Metropolitan Museum of Art, het Cleveland Museum of Art en het Art Institute of Chicago; de licentie en maker staan in het onderschrift bij elke foto. Beelden zonder vrije licentie worden gemarkeerd met "alleen privégebruik" (`span.priv`, `figure[data-priv]`); in deze versie zijn dat er nul.
