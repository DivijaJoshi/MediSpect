import { render, screen, fireEvent } from '@testing-library/react'
import Integration from '../components/Integration'

describe('Integration Component', () => {
  test('renders integration services', () => {
    render(<Integration isActive={true} />)
    
    expect(screen.getByText('Enterprise Integration')).toBeInTheDocument()
    expect(screen.getByText('Jira')).toBeInTheDocument()
    expect(screen.getByText('Azure DevOps')).toBeInTheDocument()
    expect(screen.getByText('BigQuery')).toBeInTheDocument()
    expect(screen.getByText('Polarion')).toBeInTheDocument()
    expect(screen.getByText('Firebase')).toBeInTheDocument()
    expect(screen.getByText('Agent Builder')).toBeInTheDocument()
  })

  test('shows connection status', () => {
    render(<Integration isActive={true} />)
    
    expect(screen.getAllByText('Connected')).toHaveLength(4)
    expect(screen.getByText('Not Connected')).toBeInTheDocument()
    expect(screen.getByText('Setup Required')).toBeInTheDocument()
  })

  test('renders configure and connect buttons', () => {
    render(<Integration isActive={true} />)
    
    expect(screen.getAllByText('Configure')).toHaveLength(4)
    expect(screen.getByText('Connect')).toBeInTheDocument()
    expect(screen.getByText('Setup')).toBeInTheDocument()
  })

  test('applies active class when isActive is true', () => {
    const { container } = render(<Integration isActive={true} />)
    expect(container.querySelector('.section')).toHaveClass('active')
  })

  test('does not apply active class when isActive is false', () => {
    const { container } = render(<Integration isActive={false} />)
    expect(container.querySelector('.section')).not.toHaveClass('active')
  })

  test('renders all integration icons', () => {
    render(<Integration isActive={true} />)
    
    expect(screen.getByRole('generic', { name: /jira/i })).toBeInTheDocument()
    expect(screen.getByRole('generic', { name: /microsoft/i })).toBeInTheDocument()
    expect(screen.getByRole('generic', { name: /google/i })).toBeInTheDocument()
  })
})