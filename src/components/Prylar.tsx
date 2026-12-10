// Steg 5 · Komponenter i komponenter. Prylar är "parent" och PrylKort är "children".
// UPPGIFT: Bygg en <section id="prylar" aria-labelledby="prylar-rubrik"> med:
//   - <h2 id="prylar-rubrik"> med texten Prylar att låna
//   - en <div className="prylar"> som innehåller <PrylKort /> tre gånger
// Glöm inte att importera PrylKort:
import PrylKort from './PrylKort.tsx'
export default function Prylar() {
    return (
        <section id="prylar" aria-labelledby="prylar-rubrik">
            <h2 id="prylar-rubrik">Prylar att låna</h2>
            <div className="prylar">
                <PrylKort />
                <PrylKort />
                <PrylKort />
            </div>
        </section>
    )
}
