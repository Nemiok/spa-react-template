import { fireEvent, render, screen } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders with children text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  it('renders as clickable button by default', () => {
    render(<Button>Primary Button</Button>)
    const button = screen.getByRole('button')

    expect(button).toBeVisible()
    expect(button).not.toBeDisabled()
    expect(button).toHaveAttribute('type', 'button')
  })

  it('renders secondary variant as clickable button', () => {
    render(<Button variant="secondary">Secondary Button</Button>)
    const button = screen.getByRole('button')

    expect(button).toBeVisible()
    expect(button).not.toBeDisabled()
  })

  it('becomes disabled and non-interactive when loading', () => {
    const handleClick = vi.fn()
    render(
      <Button isLoading onClick={handleClick}>
        Loading
      </Button>
    )
    const button = screen.getByRole('button')

    expect(button).toBeDisabled()

    // Should not respond to clicks when loading
    fireEvent.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('responds to click events when enabled', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)

    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('becomes non-interactive when disabled', () => {
    const handleClick = vi.fn()
    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>
    )
    const button = screen.getByRole('button')

    expect(button).toBeDisabled()

    // Should not respond to clicks when disabled
    fireEvent.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('sets correct button type when specified', () => {
    render(<Button type="submit">Submit</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })

  it('applies custom className alongside default styling', () => {
    render(<Button className="custom-class">Custom</Button>)
    const button = screen.getByRole('button')

    expect(button).toHaveClass('custom-class')
    expect(button).toBeVisible()
  })
})
