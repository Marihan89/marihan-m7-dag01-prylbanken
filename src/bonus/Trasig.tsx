// Bonus · Hitta felet. Fem små komponenter med varsitt klassiskt JSX-misstag.
// UPPGIFT: Rätta felen så att alla fem bonus-tester blir gröna. Kör: npm test
// (Tips: några av felen syns också med npm run typecheck.)
import { formatPris } from '../utils/format.ts'

// Fel 1
export function KlassBugg() {
    // @ts-expect-error class är fel i JSX. Ta bort den här kommentaren när du rättat felet.
    return <div class="kort">Hej</div>
}

// Fel 2
export function EtikettBugg() {
    return (
        <>
            {/* @ts-expect-error for är fel i JSX. Ta bort kommentaren när du rättat felet. */}
            <label for="namn">Ditt namn</label>
            <input id="namn" />
        </>
    )
}

// Fel 3
export function KlammerBugg() {
    return <p>formatPris(40)</p>
}
void formatPris // (hindrar varning om oanvänd import tills du rättat fel 3)

// Fel 4
export function StilBugg() {
    // @ts-expect-error style vill ha ett objekt. Ta bort kommentaren när du rättat felet.
    return <p style="color: red">Varning</p>
}

// Fel 5
export const laddaKnapp = () => <button type="button">Ladda</button>
export function VersalBugg() {
    // @ts-expect-error liten bokstav = HTML-tagg. Ta bort kommentaren när du rättat felet.
    return <laddaKnapp />
}
