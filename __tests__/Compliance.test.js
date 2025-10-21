import { render, screen } from '@testing-library/react'
import Compliance from '../components/Compliance'

describe('Compliance Component', () => {
  test('renders compliance dashboard', () => {
    render(<Compliance isActive={true} />)
    
    expect(screen.getByText('Compliance & Traceability')).toBeInTheDocument()
    expect(screen.getByText('Overall Compliance')).toBeInTheDocument()
    expect(screen.getByText('96.2%')).toBeInTheDocument()
  })

  test('shows compliance standards', () => {
    render(<Compliance isActive={true} />)
    
    expect(screen.getByText('FDA 21 CFR Part 820')).toBeInTheDocument()
    expect(screen.getByText('IEC 62304')).toBeInTheDocument()
    expect(screen.getByText('GDPR Compliance')).toBeInTheDocument()
  })

  test('shows export and audit buttons', () => {
    render(<Compliance isActive={true} />)
    
    expect(screen.getByText('Export Report')).toBeInTheDocument()
    expect(screen.getByText('GDPR Audit')).toBeInTheDocument()
  })
})