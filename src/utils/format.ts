// Steg 1 · TypeScript-repetition från modul 5: en vanlig funktion med typer.
// UPPGIFT: Gör om ett tal till text med "kr" efter: formatPris(4200) ska ge "4 200 kr".
// Tips: pris: number betyder att bara tal får skickas in. : string betyder att funktionen ger tillbaka text.
// Tips: (4200).toLocaleString("sv-SE") ger "4 200" (mellanrum mellan tusentalen).
export function formatPris(pris: number): string {
    // TODO: byt ut raden nedan mot en template literal som ger t.ex. "4 200 kr"
    return `${pris.toLocaleString('sv-SE')} kr`
}
