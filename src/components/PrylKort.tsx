// Steg 4 · En komponent som använder en annan funktion (formatPris från steg 1).
// UPPGIFT: Bygg ett kort med <article className="kort"> som innehåller:
//   - <div className="kort__bild" aria-hidden="true"> med emojin 🔧
//   - <h3> med texten Borrmaskin
//   - <p className="kort__kategori"> med texten Verktyg
//   - <p className="kort__pris"> som visar priset: anropa formatPris(40) inom { } och skriv " per dag" efter
// Glöm inte att importera formatPris:
import { formatPris } from '../utils/format.ts'
export default function PrylKort() {
    return (
        <article className="kort">
            <div className="kort__bild" aria-hidden="true">
                🔧
            </div>
            <h3>Borrmaskin</h3>
            <p className="kort__kategori">Verktyg</p>
            <p className="kort__pris">{formatPris(40)} per dag</p>
        </article>
    )
}
