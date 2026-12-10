// Bonus · Hitta felet. Fem små komponenter med varsitt klassiskt JSX-misstag.
// UPPGIFT: Rätta felen så att alla fem bonus-tester blir gröna. Kör: npm test
// (Tips: några av felen syns också med npm run typecheck.)
import { formatPris } from '../utils/format.ts'

// Fel 1
export function KlassBugg() {
    return <div className="kort">Hej</div>
}

// Fel 2
export function EtikettBugg() {
    return (
        <>
            <label htmlFor="namn">Ditt namn</label>
            <input id="namn" />
        </>
    )
}

// Fel 3
export function KlammerBugg() {
    return <p>{formatPris(40)}</p>
}
void formatPris // (hindrar varning om oanvänd import tills du rättat fel 3)

// Fel 4
export function StilBugg() {
    return <p style={{ color: 'red' }}>Varning</p>
}

// Fel 5
export const LaddaKnapp = () => <button type="button">Ladda</button>
export function VersalBugg() {
    return <LaddaKnapp />
}
