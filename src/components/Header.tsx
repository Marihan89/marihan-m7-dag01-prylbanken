// Steg 2 · Din första komponent: en funktion som returnerar JSX.
// Namnet MÅSTE börja med stor bokstav (Header), annars tror React att det är en vanlig HTML-tagg.
// UPPGIFT: Bygg en header som visar:
//   - en <header className="header"> som yttersta element
//   - en <h1> med texten Prylbanken
//   - ett <p className="header__slogan"> med texten Låna prylar av dina grannar
//   - en <nav aria-label="Huvudmeny"> med tre länkar: Start (#start), Prylar (#prylar), Om oss (#om-oss)
// Kom ihåg: className (inte class), och bara ETT rotelement.
export default function Header() {
    return (
        <header className="header">
            <h1>Prylbanken</h1>
            <p className="header__slogan">Låna prylar av dina grannar</p>
            <nav aria-label="Huvudmeny">
                <a id="start">Start</a>

                <a id="prylar">Prylar</a>

                <a id="om-oss">Om oss</a>
            </nav>
        </header>
    )
}
