import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Prylar from './Prylar.tsx'

describe('Prylar', () => {
    it('har rubriken Prylar att låna (nivå 2)', () => {
        render(<Prylar />)
        expect(
            screen.getByRole('heading', { level: 2, name: 'Prylar att låna' })
        ).toBeInTheDocument()
    })

    it('visar tre prylkort', () => {
        render(<Prylar />)
        expect(screen.getAllByRole('article')).toHaveLength(3)
    })
})
