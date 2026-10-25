import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App', () => {
  it('renders the main landmark', () => {
    render(<App />)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('renders the skip-to-content link', () => {
    render(<App />)
    expect(screen.getByText('Skip to main content')).toBeInTheDocument()
  })

  it('renders the hero headline', () => {
    render(<App />)
    // Headline is split across spans; tagline also appears in footer — use getAllBy
    const matches = screen.getAllByText(/one drop/i)
    expect(matches.length).toBeGreaterThan(0)
  })

  it('renders navigation links', () => {
    render(<App />)
    expect(screen.getAllByText('Science').length).toBeGreaterThan(0)
    expect(screen.getAllByText('For Vets').length).toBeGreaterThan(0)
  })

  it('renders the contact form', () => {
    render(<App />)
    expect(screen.getByRole('form', { name: /contact form/i })).toBeInTheDocument()
  })
})
