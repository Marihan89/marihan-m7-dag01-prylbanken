import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import {
    KlassBugg,
    EtikettBugg,
    KlammerBugg,
    StilBugg,
    VersalBugg
} from './Trasig.tsx'

// Bonus: de här testerna visar vad som händer i webbläsaren. Typfelen ser du också med npm run typecheck.
describe('Bonus: hitta felet', () => {
    it('1. className ger rätt CSS-klass i HTML:en', () => {
        const { container } = render(<KlassBugg />)
        expect(container.firstElementChild?.getAttribute('class')).toBe('kort')
    })

    it('2. htmlFor kopplar etiketten till fältet', () => {
        render(<EtikettBugg />)
        expect(screen.getByLabelText('Ditt namn')).toBeInTheDocument()
    })

    it('3. klamrar kör funktionen och skriver ut priset', () => {
        render(<KlammerBugg />)
        expect(screen.getByText('40 kr')).toBeInTheDocument()
    })

    it('4. style som objekt ger röd text', () => {
        render(<StilBugg />)
        expect(screen.getByText('Varning')).toHaveStyle({
            color: 'rgb(255, 0, 0)'
        })
    })

    it('5. komponenter med stor bokstav ritas som komponenter', () => {
        render(<VersalBugg />)
        expect(
            screen.getByRole('button', { name: 'Ladda' })
        ).toBeInTheDocument()
    })
})
