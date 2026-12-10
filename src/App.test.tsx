import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App.tsx'

describe('App', () => {
    it('har en header högst upp', () => {
        render(<App />)
        expect(screen.getByRole('banner')).toBeInTheDocument()
    })

    it('har ett main-område med prylarna', () => {
        render(<App />)
        expect(screen.getByRole('main')).toContainElement(
            screen.getByRole('heading', { level: 2, name: 'Prylar att låna' })
        )
    })

    it('har en footer längst ner', () => {
        render(<App />)
        expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    })

    it('visar tre prylkort', () => {
        render(<App />)
        expect(screen.getAllByRole('article')).toHaveLength(3)
    })
})
