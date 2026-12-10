import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PrylKort from './PrylKort.tsx'

describe('PrylKort', () => {
    it('är ett kort (article)', () => {
        render(<PrylKort />)
        expect(screen.getByRole('article')).toBeInTheDocument()
    })

    it('har prylens namn som rubrik nivå 3', () => {
        render(<PrylKort />)
        expect(
            screen.getByRole('heading', { level: 3, name: 'Borrmaskin' })
        ).toBeInTheDocument()
    })

    it('visar kategorin', () => {
        render(<PrylKort />)
        expect(screen.getByText('Verktyg')).toBeInTheDocument()
    })

    it('visar priset per dag, formaterat med formatPris', () => {
        render(<PrylKort />)
        expect(screen.getByText('40 kr per dag')).toBeInTheDocument()
    })
})
