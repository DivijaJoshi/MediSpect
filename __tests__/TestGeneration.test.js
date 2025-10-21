import { render, screen, fireEvent } from '@testing-library/react'
import TestGeneration from '../components/TestGeneration'

describe('TestGeneration Component', () => {
  test('renders test generation interface', () => {
    render(<TestGeneration isActive={true} />)
    
    expect(screen.getByText('AI Test Generation')).toBeInTheDocument()
    expect(screen.getByText('Select Requirement')).toBeInTheDocument()
    expect(screen.getByText('Generation Settings')).toBeInTheDocument()
  })

  test('shows requirements list', () => {
    render(<TestGeneration isActive={true} />)
    
    expect(screen.getByText('Heart Rate Monitoring')).toBeInTheDocument()
    expect(screen.getByText('Alarm System')).toBeInTheDocument()
    expect(screen.getByText('Data Storage')).toBeInTheDocument()
  })

  test('enables generate button when requirement is selected', () => {
    render(<TestGeneration isActive={true} />)
    
    const generateButton = screen.getByText('Generate Tests')
    expect(generateButton).toBeDisabled()
    
    const requirement = screen.getByText('Heart Rate Monitoring')
    fireEvent.click(requirement)
    
    expect(generateButton).not.toBeDisabled()
  })
})