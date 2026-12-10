# Prylbanken · Dag 1 (start)

Du bygger **Prylbanken**, en sajt där grannar lånar prylar av varandra. Under modulen växer samma case dag för dag. Varje dag får du ett nytt repo som börjar där gårdagens facit slutade.

Dag 1: React-komponenter, JSX och TypeScript.

## Kom igång

```bash
npm install
npm run dev        # startar sidan på http://localhost:5173
```

I en andra terminal:

```bash
npm test           # kör alla tester en gång
npm run test:watch # kör om testerna varje gång du sparar (tips: låt den stå och rulla)
npm run typecheck  # låter TypeScript leta fel i hela projektet
```

## Så här jobbar du

1. Börja i `src/utils/format.ts` (steg 1). Läs kommentaren, gör uppgiften, kör `npm test`.
2. Fortsätt i ordning: `Header.tsx` (2) → `Footer.tsx` (3) → `PrylKort.tsx` (4) → `Prylar.tsx` (5) → `App.tsx` (6).
3. Varje fil har en UPPGIFT-kommentar överst. Ta bort `<div>… kommer här</div>` och bygg det som beskrivs.
4. Målet: **alla tester gröna** och sidan ser ut som Prylbanken i webbläsaren.
5. Bonus: `src/bonus/Trasig.tsx` har fem små fel. Hitta och rätta dem.

Från start: 23 av 25 tester är röda. Två bonustester är redan gröna, för React tolererar `class` i webbläsaren. Men `npm run typecheck` visar att det ändå är fel.

## Regler

- Komponentnamn börjar med stor bokstav.
- `className`, inte `class`. `htmlFor`, inte `for`.
- Bara ett rotelement per komponent. Använd `<>…</>` om det behövs.
- Skriv inte i `*.test.tsx`. Testerna är facit för vad som ska bli rätt.

## Inlämning

Lägg koden på GitHub (din fork) och svara på dagens Forms med länk och reflektion. Skicka bara in när `npm test` är grön eller när du har kommit så långt du hinner.

---

# Gadget Bank · Day 1 (start)

You are building **Gadget Bank**, a site where neighbors borrow gadgets from each other. During the module, the same case grows day by day. Every day you get a new repo that starts where yesterday's answer left off.

Day 1: React components, JSX and TypeScript.

## Get started

```bash
npm install
npm run dev # starts the page at http://localhost:5173
```

In a second terminal:

```bash
npm test # runs all tests once
npm run test:watch # reruns the tests every time you save (tip: leave it running)
npm run typecheck # lets TypeScript check for errors in the entire project
```

## How to work

1. Start in `src/utils/format.ts` (step 1). Read the comment, do the task, run `npm test`.
2. Continue in order: `Header.tsx` (2) → `Footer.tsx` (3) → `GrillKort.tsx` (4) → `Grillar.tsx` (5) → `App.tsx` (6).
3. Each file has a TASK comment at the top. Remove `<div>… comes here</div>` and build as described.
4. Goal: **all tests green** and the page looks like Grylbanken in the browser.
5. Bonus: `src/bonus/Trasig.tsx` has five small errors. Find and fix them.

From the start: 23 out of 25 tests are red. Two bonus tests are already green, because React tolerates `class` in the browser. But `npm run typecheck` shows that it is still wrong.

## Rules

- Component names start with a capital letter.
- `className`, not `class`. `htmlFor`, not `for`.
- Only one root element per component. Use `<>…</>` if necessary.
- Do not write in `*.test.tsx`. The tests are the answer to what should be correct.

## Submission

Put the code on GitHub (your fork) and answer today's Forms with a link and reflection. Only submit when `npm test` is green or when you have gotten as far as you can.
