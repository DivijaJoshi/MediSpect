import { render, screen } from '@testing-library/react'
import Dashboard from '../components/Dashboard'

describe('Dashboard Component', () => {
  test('renders dashboard with stats', () => {
    render(<Dashboard isActive={true} />)
    
    expect(screen.getByText('Test Cases Generated')).toBeInTheDocument()
    expect(screen.getByText('247')).toBeInTheDocument()
    expect(screen.getByText('Active Projects')).toBeInTheDocument()
    expect(screen.getByText('15')).toBeInTheDocument()
  })

  test('shows active class when isActive is true', () => {
    const { container } = render(<Dashboard isActive={true} />)
    expect(container.querySelector('.section')).toHaveClass('active')
  })

  test('does not show active class when isActive is false', () => {
    const { container } = render(<Dashboard isActive={false} />)
    expect(container.querySelector('.section')).not.toHaveClass('active')
  })
})