import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './app/App'

describe('App', () => {
  // ✅ Heading test
  it('renders main heading text', () => {
    render(<App />)

    expect(
      screen.getByText(/AI-POWERED KNOWLEDGE/i)
    ).toBeInTheDocument()
  })

  // ✅ Check logo/title link exists
  it('renders navigation link', () => {
    render(<App />)

    const link = screen.getByRole('link', {
      name: /AI Document RAG System/i
    })

    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/')
  })

  // ✅ Check paragraph content
  it('renders description text', () => {
    render(<App />)

    expect(
      screen.getByText(/Turn your documents into a searchable AI knowledge hub/i)
    ).toBeInTheDocument()
  })

  // ✅ Check list items
  it('renders feature list', () => {
    render(<App />)

    const items = screen.getAllByRole('listitem')
    expect(items.length).toBeGreaterThan(0)
  })

  // ✅ Interaction test (click link instead of button)
  it('allows user to click navigation link', async () => {
    render(<App />)

    const user = userEvent.setup()
    const link = screen.getByRole('link', {
      name: /AI Document RAG System/i
    })

    await user.click(link)

    expect(link).toBeInTheDocument()
  })

  // ✅ Snapshot test
  it('matches snapshot', () => {
    const { container } = render(<App />)
    expect(container).toMatchSnapshot()
  })
})