// Steg 3 · Klamrar { } i JSX: här kör vi JavaScript mitt i texten.
// UPPGIFT: Gör en <footer className="footer"> med ett <p> som visar: © 2026 Prylbanken
// men ÅRTALET ska komma från JavaScript: new Date().getFullYear() (skriv det inom { }).
export default function Footer() {
    // TODO: skapa en variabel ar här (en vanlig JavaScript-rad)

    return (
        <footer className="footer">
            <p>© {new Date().getFullYear()} Prylbanken</p>
        </footer>
    )
}
