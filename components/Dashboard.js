import { useState } from 'react'

export default function Dashboard({ isActive, onViewProject }) {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    standards: [],
    requirementIngestion: 'upload', // 'upload' or 'jira'
    documentType: 'SRS',
    file: null,
    parsingPreferences: {
      extractTables: false,
      identifySections: false,
      incrementalUpdate: false
    }
  })
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [showRequirementsModal, setShowRequirementsModal] = useState(false)
  const [requirementsData, setRequirementsData] = useState({
    documentType: 'SRS',
    file: null,
    parsingPreferences: {
      extractTables: false,
      identifySections: false,
      incrementalUpdate: false
    }
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleStandardChange = (standard) => {
    setFormData(prev => ({
      ...prev,
      standards: prev.standards.includes(standard)
        ? prev.standards.filter(s => s !== standard)
        : [...prev.standards, standard]
    }))
  }

  const handleParsingPreferenceChange = (preference, checked) => {
    setFormData(prev => ({
      ...prev,
      parsingPreferences: {
        ...prev.parsingPreferences,
        [preference]: checked
      }
    }))
  }

  const handleFileChange = (file) => {
    setFormData(prev => ({ ...prev, file }))
  }

  const handleRequirementsInputChange = (e) => {
    const { name, value } = e.target
    setRequirementsData(prev => ({ ...prev, [name]: value }))
  }

  const handleRequirementsFileChange = (file) => {
    setRequirementsData(prev => ({ ...prev, file }))
  }

  const handleRequirementsParsingChange = (preference, checked) => {
    setRequirementsData(prev => ({
      ...prev,
      parsingPreferences: {
        ...prev.parsingPreferences,
        [preference]: checked
      }
    }))
  }

  const handleRequirementsSubmit = (e) => {
    e.preventDefault()
    alert('Requirements uploaded and processed successfully!')
    setShowRequirementsModal(false)
    setRequirementsData({
      documentType: 'SRS',
      file: null,
      parsingPreferences: {
        extractTables: false,
        identifySections: false,
        incrementalUpdate: false
      }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const projectId = `${formData.name.substring(0, 3).toUpperCase()}-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`
    console.log('Creating project:', { ...formData, id: projectId })
    alert(`Project "${formData.name}" created successfully with ID: ${projectId}`)
    setShowCreateModal(false)
    setFormData({ 
      name: '', 
      description: '', 
      standards: [], 
      requirementIngestion: 'upload',
      documentType: 'SRS',
      file: null,
      parsingPreferences: {
        extractTables: false,
        identifySections: false,
        incrementalUpdate: false
      }
    })
    setShowUploadForm(false)
  }

  return (
    <section className={`dashboard-section ${isActive ? 'active' : ''}`}>
      <div className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">Healthcare Testing Dashboard</h1>
          <p className="dashboard-subtitle">Monitor test generation performance and compliance metrics</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline btn-sm" onClick={() => window.print()}>
            <i className="fas fa-download" aria-hidden="true"></i>
            Export Report
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => window.location.reload()}>
            <i className="fas fa-refresh" aria-hidden="true"></i>
            Refresh Data
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon test-cases">
              <i className="fas fa-vial" aria-hidden="true"></i>
            </div>
            <div className="metric-trend positive">
              <i className="fas fa-arrow-up" aria-hidden="true"></i>
              <span>+12%</span>
            </div>
          </div>
          <div className="metric-content">
            <div className="metric-value">247</div>
            <div className="metric-label">Test Cases Generated</div>
            <div className="metric-period">Since yesterday</div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon projects">
              <i className="fas fa-project-diagram" aria-hidden="true"></i>
            </div>
            <div className="metric-trend positive">
              <i className="fas fa-arrow-up" aria-hidden="true"></i>
              <span>+3</span>
            </div>
          </div>
          <div className="metric-content">
            <div className="metric-value">15</div>
            <div className="metric-label">Active Projects</div>
            <div className="metric-period">This week</div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon compliance">
              <i className="fas fa-shield-alt" aria-hidden="true"></i>
            </div>
            <div className="metric-trend positive">
              <i className="fas fa-arrow-up" aria-hidden="true"></i>
              <span>+0.3%</span>
            </div>
          </div>
          <div className="metric-content">
            <div className="metric-value">98.5%</div>
            <div className="metric-label">Compliance Rate</div>
            <div className="metric-period">This month</div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-header">
            <div className="metric-icon total-tests">
              <i className="fas fa-check-circle" aria-hidden="true"></i>
            </div>
            <div className="metric-trend positive">
              <i className="fas fa-arrow-up" aria-hidden="true"></i>
              <span>+89</span>
            </div>
          </div>
          <div className="metric-content">
            <div className="metric-value">1,247</div>
            <div className="metric-label">Total Test Cases</div>
            <div className="metric-period">This week</div>
          </div>
        </div>
      </div>

      <div className="quick-actions-section">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title">Quick Actions</h2>
            <p className="section-description">Start new projects and upload requirements quickly</p>
          </div>
        </div>
        
        <div className="quick-actions-grid">
          <div className="action-card" onClick={() => setShowCreateModal(true)}>
            <div className="action-icon">
              <i className="fas fa-plus" aria-hidden="true"></i>
            </div>
            <div className="action-content">
              <h3 className="action-title">New Project</h3>
              <p className="action-description">Create a new healthcare testing project with compliance standards</p>
            </div>
            <div className="action-arrow">
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </div>
          </div>
          
          <div className="action-card" onClick={() => setShowRequirementsModal(true)}>
            <div className="action-icon">
              <i className="fas fa-upload" aria-hidden="true"></i>
            </div>
            <div className="action-content">
              <h3 className="action-title">Upload Requirements</h3>
              <p className="action-description">Upload and process requirement documents for analysis</p>
            </div>
            <div className="action-arrow">
              <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="projects-section">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title">Recent Projects</h2>
            <p className="section-description">Monitor and manage your healthcare device testing projects</p>
          </div>
          <div className="section-actions">
            <div className="filter-group">
              <select className="form-select" aria-label="Filter projects">
                <option value="all">All Projects</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="review">In Review</option>
              </select>
            </div>
            <div className="action-buttons">
              <button className="btn btn-outline btn-sm" onClick={() => window.location.reload()}>
                <i className="fas fa-refresh" aria-hidden="true"></i>
                Refresh
              </button>
            </div>
          </div>
        </div>
        
        <div className="projects-table-container">
          <div className="table-wrapper">
            <table className="projects-table" role="table">
              <thead>
                <tr>
                  <th scope="col" className="sortable">
                    <button className="sort-button" aria-label="Sort by project name">
                      Project Name
                      <i className="fas fa-sort" aria-hidden="true"></i>
                    </button>
                  </th>
                  <th scope="col">Standards</th>
                  <th scope="col">Compliance Status</th>
                  <th scope="col" className="sortable">
                    <button className="sort-button" aria-label="Sort by test cases">
                      Test Cases
                      <i className="fas fa-sort" aria-hidden="true"></i>
                    </button>
                  </th>
                  <th scope="col" className="sortable">
                    <button className="sort-button" aria-label="Sort by last modified">
                      Last Modified
                      <i className="fas fa-sort" aria-hidden="true"></i>
                    </button>
                  </th>
                  <th scope="col" className="actions-column">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="project-row">
                  <td className="project-info">
                    <div className="project-name">Cardiac Monitor v2.1</div>
                    <div className="project-id">CM-2024-001</div>
                  </td>
                  <td className="standards-info">
                    <div className="standards-list">FDA, IEC 62304</div>
                  </td>
                  <td>
                    <span className="status-badge status-success" role="status" aria-label="FDA Compliant">
                      <i className="fas fa-check-circle" aria-hidden="true"></i>
                      FDA Compliant
                    </span>
                  </td>
                  <td className="test-cases-info">
                    <div className="test-count">127</div>
                    <div className="test-status">Generated</div>
                  </td>
                  <td className="modified-info">
                    <div className="modified-time">2 hours ago</div>
                    <div className="modified-by">by Dr. Johnson</div>
                  </td>
                  <td className="row-actions">
                    <div className="action-buttons">
                      <button className="btn btn-ghost btn-sm" aria-label="View Cardiac Monitor v2.1" onClick={() => onViewProject('CM-2024-001')}>
                        <i className="fas fa-eye" aria-hidden="true"></i>
                        View
                      </button>
                      <button className="btn btn-ghost btn-sm" aria-label="Edit Cardiac Monitor v2.1" onClick={() => alert('Edit project: Cardiac Monitor v2.1')}>
                        <i className="fas fa-edit" aria-hidden="true"></i>
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="project-row">
                  <td className="project-info">
                    <div className="project-name">Blood Glucose Device</div>
                    <div className="project-id">BGD-2024-002</div>
                  </td>
                  <td className="standards-info">
                    <div className="standards-list">ISO 13485, HIPAA</div>
                  </td>
                  <td>
                    <span className="status-badge status-warning" role="status" aria-label="In Review">
                      <i className="fas fa-clock" aria-hidden="true"></i>
                      In Review
                    </span>
                  </td>
                  <td className="test-cases-info">
                    <div className="test-count">89</div>
                    <div className="test-status">Generated</div>
                  </td>
                  <td className="modified-info">
                    <div className="modified-time">1 day ago</div>
                    <div className="modified-by">by Dr. Smith</div>
                  </td>
                  <td className="row-actions">
                    <div className="action-buttons">
                      <button className="btn btn-ghost btn-sm" aria-label="View Blood Glucose Device" onClick={() => onViewProject('BGD-2024-002')}>
                        <i className="fas fa-eye" aria-hidden="true"></i>
                        View
                      </button>
                      <button className="btn btn-ghost btn-sm" aria-label="Edit Blood Glucose Device" onClick={() => alert('Edit project: Blood Glucose Device')}>
                        <i className="fas fa-edit" aria-hidden="true"></i>
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="project-row">
                  <td className="project-info">
                    <div className="project-name">Insulin Pump Controller</div>
                    <div className="project-id">IPC-2024-003</div>
                  </td>
                  <td className="standards-info">
                    <div className="standards-list">FDA, ISO 14155</div>
                  </td>
                  <td>
                    <span className="status-badge status-info" role="status" aria-label="Testing">
                      <i className="fas fa-flask" aria-hidden="true"></i>
                      Testing
                    </span>
                  </td>
                  <td className="test-cases-info">
                    <div className="test-count">203</div>
                    <div className="test-status">Generated</div>
                  </td>
                  <td className="modified-info">
                    <div className="modified-time">3 days ago</div>
                    <div className="modified-by">by Dr. Wilson</div>
                  </td>
                  <td className="row-actions">
                    <div className="action-buttons">
                      <button className="btn btn-ghost btn-sm" aria-label="View Insulin Pump Controller" onClick={() => onViewProject('IPC-2024-003')}>
                        <i className="fas fa-eye" aria-hidden="true"></i>
                        View
                      </button>
                      <button className="btn btn-ghost btn-sm" aria-label="Edit Insulin Pump Controller" onClick={() => alert('Edit project: Insulin Pump Controller')}>
                        <i className="fas fa-edit" aria-hidden="true"></i>
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showCreateModal && (
        <div className="shadcn-modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="shadcn-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="shadcn-modal-header">
              <div className="modal-title-section">
                <h2 className="shadcn-modal-title">Create New Project</h2>
                <p className="shadcn-modal-description">Set up a new healthcare testing project with compliance standards and requirement ingestion.</p>
              </div>
              <button className="shadcn-modal-close" onClick={() => setShowCreateModal(false)}>
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="shadcn-form">
              <div className="shadcn-form-content">
                <div className="shadcn-form-section">
                  <h3 className="shadcn-section-title">Project Information</h3>
                  
                  <div className="shadcn-form-group">
                    <label className="shadcn-label" htmlFor="project-name">
                      Project Name
                      <span className="shadcn-required">*</span>
                    </label>
                    <input
                      type="text"
                      id="project-name"
                      name="name"
                      className="shadcn-input"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your project name"
                    />
                  </div>

                  <div className="shadcn-form-group">
                    <label className="shadcn-label" htmlFor="project-description">
                      Project Description
                    </label>
                    <textarea
                      id="project-description"
                      name="description"
                      className="shadcn-textarea"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Describe your project objectives and scope"
                    />
                  </div>
                </div>

                <div className="shadcn-form-section">
                  <h3 className="shadcn-section-title">Compliance Standards</h3>
                  <p className="shadcn-section-description">Select the regulatory standards your project must comply with.</p>
                  
                  <div className="shadcn-checkbox-grid">
                    {['FDA 21 CFR Part 820', 'IEC 62304', 'ISO 13485', 'HIPAA', 'ISO 14155'].map(standard => (
                      <label key={standard} className="shadcn-checkbox-item">
                        <input
                          type="checkbox"
                          className="shadcn-checkbox-input"
                          checked={formData.standards.includes(standard)}
                          onChange={() => handleStandardChange(standard)}
                        />
                        <div className="shadcn-checkbox-indicator">
                          <i className="fas fa-check"></i>
                        </div>
                        <div className="shadcn-checkbox-content">
                          <span className="shadcn-checkbox-label">{standard}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="shadcn-form-section">
                  <h3 className="shadcn-section-title">Requirement Ingestion</h3>
                  <p className="shadcn-section-description">Choose how you want to import your project requirements.</p>
                  
                  <div className="shadcn-radio-group">
                    <label className="shadcn-radio-item">
                      <input
                        type="radio"
                        name="requirementIngestion"
                        value="upload"
                        className="shadcn-radio-input"
                        checked={formData.requirementIngestion === 'upload'}
                        onChange={handleInputChange}
                      />
                      <div className="shadcn-radio-indicator"></div>
                      <div className="shadcn-radio-content">
                        <div className="shadcn-radio-icon">
                          <i className="fas fa-upload"></i>
                        </div>
                        <div className="shadcn-radio-text">
                          <span className="shadcn-radio-title">Upload Files</span>
                          <span className="shadcn-radio-description">Upload documents (PDF, DOC, XLSX)</span>
                        </div>
                      </div>
                    </label>
                    
                    <label className="shadcn-radio-item">
                      <input
                        type="radio"
                        name="requirementIngestion"
                        value="jira"
                        className="shadcn-radio-input"
                        checked={formData.requirementIngestion === 'jira'}
                        onChange={handleInputChange}
                      />
                      <div className="shadcn-radio-indicator"></div>
                      <div className="shadcn-radio-content">
                        <div className="shadcn-radio-icon jira">
                          <i className="fab fa-jira"></i>
                        </div>
                        <div className="shadcn-radio-text">
                          <span className="shadcn-radio-title">Connect to Jira</span>
                          <span className="shadcn-radio-description">Import from Jira project</span>
                        </div>
                      </div>
                    </label>
                  </div>

                  {formData.requirementIngestion === 'upload' && (
                    <div className="shadcn-conditional-section">
                      <button 
                        type="button" 
                        className="shadcn-btn shadcn-btn-outline shadcn-btn-full"
                        onClick={() => setShowUploadForm(true)}
                      >
                        <i className="fas fa-file-upload"></i>
                        Configure File Upload
                      </button>
                    </div>
                  )}

                  {formData.requirementIngestion === 'jira' && (
                    <div className="shadcn-conditional-section">
                      <div className="shadcn-form-group">
                        <label className="shadcn-label" htmlFor="jira-url">Jira Instance URL</label>
                        <input
                          type="url"
                          id="jira-url"
                          className="shadcn-input"
                          placeholder="https://your-company.atlassian.net"
                        />
                      </div>
                      <div className="shadcn-form-row">
                        <div className="shadcn-form-group">
                          <label className="shadcn-label" htmlFor="jira-project">Project Key</label>
                          <input
                            type="text"
                            id="jira-project"
                            className="shadcn-input"
                            placeholder="PROJ"
                          />
                        </div>
                        <div className="shadcn-form-group">
                          <label className="shadcn-label" htmlFor="jira-token">API Token</label>
                          <input
                            type="password"
                            id="jira-token"
                            className="shadcn-input"
                            placeholder="Enter API token"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="shadcn-modal-footer">
                <button type="button" className="shadcn-btn shadcn-btn-ghost" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="shadcn-btn shadcn-btn-primary">
                  <i className="fas fa-plus"></i>
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUploadForm && (
        <div className="shadcn-modal-overlay" onClick={() => setShowUploadForm(false)}>
          <div className="shadcn-modal-content shadcn-upload-modal" onClick={(e) => e.stopPropagation()}>
            <div className="shadcn-modal-header">
              <div className="modal-title-section">
                <h3 className="shadcn-modal-title">Upload Requirements Document</h3>
                <p className="shadcn-modal-description">Configure document upload and parsing preferences.</p>
              </div>
              <button className="shadcn-modal-close" onClick={() => setShowUploadForm(false)}>
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
            </div>
            
            <div className="shadcn-form">
              <div className="shadcn-form-content">
                <div className="shadcn-form-group">
                  <label className="shadcn-label">Document Type</label>
                  <select
                    name="documentType"
                    className="shadcn-select"
                    value={formData.documentType}
                    onChange={handleInputChange}
                  >
                    <option value="SRS">SRS - Software Requirements Specification</option>
                    <option value="FRD">FRD - Functional Requirements Document</option>
                    <option value="UseCase">Use Case Document</option>
                    <option value="ChangeRequest">Change Request Document</option>
                  </select>
                </div>

                <div className="shadcn-form-group">
                  <label className="shadcn-label">Upload Document</label>
                  <div className="shadcn-file-upload">
                    <input
                      type="file"
                      id="document-upload"
                      className="shadcn-file-input"
                      accept=".pdf,.doc,.docx,.xlsx,.xls"
                      onChange={(e) => handleFileChange(e.target.files[0])}
                    />
                    <label htmlFor="document-upload" className="shadcn-file-upload-area">
                      <div className="shadcn-upload-icon">
                        <i className="fas fa-cloud-upload-alt"></i>
                      </div>
                      <div className="shadcn-upload-text">
                        <span className="shadcn-upload-title">Choose file or drag and drop</span>
                        <span className="shadcn-upload-subtitle">PDF, DOC, DOCX, XLSX up to 20MB</span>
                      </div>
                    </label>
                  </div>
                  {formData.file && (
                    <div className="shadcn-file-preview">
                      <div className="shadcn-file-icon">
                        <i className="fas fa-file"></i>
                      </div>
                      <span className="shadcn-file-name">{formData.file.name}</span>
                      <button 
                        type="button" 
                        className="shadcn-file-remove"
                        onClick={() => handleFileChange(null)}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  )}
                </div>

                <div className="shadcn-form-group">
                  <label className="shadcn-label">Parsing Preferences</label>
                  <p className="shadcn-field-description">Configure how the document should be processed.</p>
                  <div className="shadcn-checkbox-list">
                    <label className="shadcn-checkbox-item">
                      <input
                        type="checkbox"
                        className="shadcn-checkbox-input"
                        checked={formData.parsingPreferences.extractTables}
                        onChange={(e) => handleParsingPreferenceChange('extractTables', e.target.checked)}
                      />
                      <div className="shadcn-checkbox-indicator">
                        <i className="fas fa-check"></i>
                      </div>
                      <div className="shadcn-checkbox-content">
                        <span className="shadcn-checkbox-label">Extract Tables</span>
                        <span className="shadcn-checkbox-description">Automatically extract and parse table data</span>
                      </div>
                    </label>
                    <label className="shadcn-checkbox-item">
                      <input
                        type="checkbox"
                        className="shadcn-checkbox-input"
                        checked={formData.parsingPreferences.identifySections}
                        onChange={(e) => handleParsingPreferenceChange('identifySections', e.target.checked)}
                      />
                      <div className="shadcn-checkbox-indicator">
                        <i className="fas fa-check"></i>
                      </div>
                      <div className="shadcn-checkbox-content">
                        <span className="shadcn-checkbox-label">Identify Sections</span>
                        <span className="shadcn-checkbox-description">Detect and categorize document sections</span>
                      </div>
                    </label>
                    <label className="shadcn-checkbox-item">
                      <input
                        type="checkbox"
                        className="shadcn-checkbox-input"
                        checked={formData.parsingPreferences.incrementalUpdate}
                        onChange={(e) => handleParsingPreferenceChange('incrementalUpdate', e.target.checked)}
                      />
                      <div className="shadcn-checkbox-indicator">
                        <i className="fas fa-check"></i>
                      </div>
                      <div className="shadcn-checkbox-content">
                        <span className="shadcn-checkbox-label">Incremental Update</span>
                        <span className="shadcn-checkbox-description">Update existing requirements instead of replacing</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="shadcn-modal-footer">
                <button type="button" className="shadcn-btn shadcn-btn-ghost" onClick={() => setShowUploadForm(false)}>
                  Cancel
                </button>
                <button 
                  type="button" 
                  className="shadcn-btn shadcn-btn-primary"
                  onClick={() => {
                    alert('Document uploaded and processed successfully!')
                    setShowUploadForm(false)
                  }}
                  disabled={!formData.file}
                >
                  <i className="fas fa-upload"></i>
                  Upload and Process
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showRequirementsModal && (
        <div className="shadcn-modal-overlay" onClick={() => setShowRequirementsModal(false)}>
          <div className="shadcn-modal-content shadcn-upload-modal" onClick={(e) => e.stopPropagation()}>
            <div className="shadcn-modal-header">
              <div className="modal-title-section">
                <h2 className="shadcn-modal-title">Upload New Requirements</h2>
                <p className="shadcn-modal-description">Upload and process requirement documents for your projects.</p>
              </div>
              <button className="shadcn-modal-close" onClick={() => setShowRequirementsModal(false)}>
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
            </div>
            
            <form onSubmit={handleRequirementsSubmit} className="shadcn-form">
              <div className="shadcn-form-content">
                <div className="shadcn-form-section">
                  <h3 className="shadcn-section-title">Document Information</h3>
                  <p className="shadcn-section-description">Select the type of document you're uploading.</p>
                  
                  <div className="shadcn-form-group">
                    <label className="shadcn-label" htmlFor="req-document-type">
                      Document Type
                    </label>
                    <select
                      id="req-document-type"
                      name="documentType"
                      className="shadcn-select"
                      value={requirementsData.documentType}
                      onChange={handleRequirementsInputChange}
                    >
                      <option value="SRS">SRS - Software Requirements Specification</option>
                      <option value="FRD">FRD - Functional Requirements Document</option>
                      <option value="UseCase">Use Case Document</option>
                      <option value="ChangeRequest">Change Request Document</option>
                    </select>
                  </div>
                </div>

                <div className="shadcn-form-section">
                  <h3 className="shadcn-section-title">File Upload</h3>
                  <p className="shadcn-section-description">Upload your requirements document (PDF, DOC, DOCX, XLSX up to 20MB).</p>
                  
                  <div className="shadcn-form-group">
                    <label className="shadcn-label">Upload Document</label>
                    <div className="shadcn-file-upload">
                      <input
                        type="file"
                        id="req-document-upload"
                        className="shadcn-file-input"
                        accept=".pdf,.doc,.docx,.xlsx,.xls"
                        onChange={(e) => handleRequirementsFileChange(e.target.files[0])}
                      />
                      <label htmlFor="req-document-upload" className="shadcn-file-upload-area">
                        <div className="shadcn-upload-icon">
                          <i className="fas fa-cloud-upload-alt"></i>
                        </div>
                        <div className="shadcn-upload-text">
                          <span className="shadcn-upload-title">Choose file or drag and drop</span>
                          <span className="shadcn-upload-subtitle">PDF, DOC, DOCX, XLSX up to 20MB</span>
                        </div>
                      </label>
                    </div>
                    {requirementsData.file && (
                      <div className="shadcn-file-preview">
                        <div className="shadcn-file-icon">
                          <i className="fas fa-file"></i>
                        </div>
                        <span className="shadcn-file-name">{requirementsData.file.name}</span>
                        <button 
                          type="button" 
                          className="shadcn-file-remove"
                          onClick={() => handleRequirementsFileChange(null)}
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="shadcn-form-section">
                  <h3 className="shadcn-section-title">Parsing Preferences</h3>
                  <p className="shadcn-section-description">Configure how the document should be processed and analyzed.</p>
                  
                  <div className="shadcn-form-group">
                    <div className="shadcn-checkbox-list">
                      <label className="shadcn-checkbox-item">
                        <input
                          type="checkbox"
                          className="shadcn-checkbox-input"
                          checked={requirementsData.parsingPreferences.extractTables}
                          onChange={(e) => handleRequirementsParsingChange('extractTables', e.target.checked)}
                        />
                        <div className="shadcn-checkbox-indicator">
                          <i className="fas fa-check"></i>
                        </div>
                        <div className="shadcn-checkbox-content">
                          <span className="shadcn-checkbox-label">Extract Tables</span>
                          <span className="shadcn-checkbox-description">Automatically extract and parse table data from the document</span>
                        </div>
                      </label>
                      <label className="shadcn-checkbox-item">
                        <input
                          type="checkbox"
                          className="shadcn-checkbox-input"
                          checked={requirementsData.parsingPreferences.identifySections}
                          onChange={(e) => handleRequirementsParsingChange('identifySections', e.target.checked)}
                        />
                        <div className="shadcn-checkbox-indicator">
                          <i className="fas fa-check"></i>
                        </div>
                        <div className="shadcn-checkbox-content">
                          <span className="shadcn-checkbox-label">Identify Sections</span>
                          <span className="shadcn-checkbox-description">Detect and categorize different document sections automatically</span>
                        </div>
                      </label>
                      <label className="shadcn-checkbox-item">
                        <input
                          type="checkbox"
                          className="shadcn-checkbox-input"
                          checked={requirementsData.parsingPreferences.incrementalUpdate}
                          onChange={(e) => handleRequirementsParsingChange('incrementalUpdate', e.target.checked)}
                        />
                        <div className="shadcn-checkbox-indicator">
                          <i className="fas fa-check"></i>
                        </div>
                        <div className="shadcn-checkbox-content">
                          <span className="shadcn-checkbox-label">Incremental Update</span>
                          <span className="shadcn-checkbox-description">Update existing requirements instead of replacing them completely</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="shadcn-modal-footer">
                <button type="button" className="shadcn-btn shadcn-btn-ghost" onClick={() => setShowRequirementsModal(false)}>
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="shadcn-btn shadcn-btn-primary"
                  disabled={!requirementsData.file}
                >
                  <i className="fas fa-upload"></i>
                  Upload and Process
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}