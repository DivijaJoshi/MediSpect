import { render, screen, fireEvent } from '@testing-library/react'
import Layout from '../components/Layout'

const mockOnNavClick = jest.fn()

describe('Layout Component', () => {
  beforeEach(() => {
    mockOnNavClick.mockClear()
  })

  test('renders layout with navigation', () => {
    render(
      <Layout activeSection="dashboard" onNavClick={mockOnNavClick}>
        <div>Test Content</div>
      </Layout>
    )
    
    expect(screen.getByText('LabTest Pro')).toBeInTheDocument()
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('Requirements')).toBeInTheDocument()
    expect(screen.getByText('Test Generation')).toBeInTheDocument()
    expect(screen.getByText('Integration')).toBeInTheDocument()
    expect(screen.getByText('Compliance')).toBeInTheDocument()
  })

  test('calls onNavClick when navigation item is clicked', () => {
    render(
      <Layout activeSection="dashboard" onNavClick={mockOnNavClick}>
        <div>Test Content</div>
      </Layout>
    )
    
    const projectsButton = screen.getByText('Projects')
    fireEvent.click(projectsButton)
    
    expect(mockOnNavClick).toHaveBeenCalledWith('projects')
  })

  test('shows active state for current section', () => {
    render(
      <Layout activeSection="dashboard" onNavClick={mockOnNavClick}>
        <div>Test Content</div>
      </Layout>
    )
    
    const dashboardButton = screen.getByText('Dashboard')
    expect(dashboardButton).toHaveClass('active')
  })
})