import { render, screen, fireEvent } from '@testing-library/react'
import RequirementsUpload from '../components/RequirementsUpload'

describe('RequirementsUpload Component', () => {
  test('renders upload interface', () => {
    render(<RequirementsUpload isActive={true} />)
    
    expect(screen.getByText('Requirements Upload')).toBeInTheDocument()
    expect(screen.getByText('Drop files here or click to browse')).toBeInTheDocument()
    expect(screen.getByText('Choose Files')).toBeInTheDocument()
  })

  test('shows active class when isActive is true', () => {
    const { container } = render(<RequirementsUpload isActive={true} />)
    expect(container.querySelector('.section')).toHaveClass('active')
  })

  test('handles file upload', () => {
    render(<RequirementsUpload isActive={true} />)
    
    const fileInput = screen.getByLabelText('Choose Files')
    const file = new File(['test'], 'test.pdf', { type: 'application/pdf' })
    
    fireEvent.change(fileInput, { target: { files: [file] } })
    
    expect(screen.getByText('Uploaded Files')).toBeInTheDocument()
    expect(screen.getByText('test.pdf')).toBeInTheDocument()
  })
})