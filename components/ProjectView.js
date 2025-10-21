import { useState, useEffect } from 'react'

export default function ProjectView({ isActive, projectId, onBack }) {
  const [showAllRequirements, setShowAllRequirements] = useState(false)
  const [showAllTestCases, setShowAllTestCases] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [showSyncModal, setShowSyncModal] = useState(false)

  // Mock project data - in real app this would come from props or API
  const projectData = {
    id: 'CM-2024-001',
    name: 'Cardiac Monitor v2.1',
    description: 'Advanced cardiac monitoring device with real-time ECG analysis and wireless connectivity for continuous patient monitoring in clinical environments.',
    status: 'Active',
    totalRequirements: 45,
    complianceStandards: ['FDA 21 CFR Part 820', 'IEC 62304', 'ISO 13485'],
    complianceScore: 98.5,
    createdDate: '2024-01-15',
    lastModified: '2 hours ago',
    modifiedBy: 'Dr. Johnson',
    requirements: [
      { 
        id: 'REQ-001', 
        title: 'Real-time ECG Signal Processing', 
        status: 'Approved', 
        testCases: 12,
        description: 'The system shall process ECG signals in real-time with a maximum latency of 50ms from signal acquisition to display.',
        priority: 'High',
        source: 'FDA 510(k) Guidance',
        acceptanceCriteria: 'Signal processing latency < 50ms, Accuracy ±2%, Real-time display update',
        assignedTo: 'Dr. Smith',
        createdDate: '2024-01-10',
        lastUpdated: '2024-01-18'
      },
      { 
        id: 'REQ-002', 
        title: 'Wireless Data Transmission', 
        status: 'In Review', 
        testCases: 8,
        description: 'The device shall transmit patient data wirelessly to the central monitoring station using secure protocols.',
        priority: 'High',
        source: 'HIPAA Requirements',
        acceptanceCriteria: 'Secure transmission, Range >20m, Data integrity verification',
        assignedTo: 'Dr. Wilson',
        createdDate: '2024-01-12',
        lastUpdated: '2024-01-19'
      },
      { 
        id: 'REQ-003', 
        title: 'Battery Life Management', 
        status: 'Approved', 
        testCases: 15,
        description: 'The device shall operate continuously for minimum 24 hours on a single battery charge under normal usage.',
        priority: 'Medium',
        source: 'User Requirements',
        acceptanceCriteria: 'Battery life ≥24 hours, Low battery warning at 10%, Auto-shutdown at 2%',
        assignedTo: 'Dr. Johnson',
        createdDate: '2024-01-08',
        lastUpdated: '2024-01-16'
      },
      { 
        id: 'REQ-004', 
        title: 'User Interface Display', 
        status: 'Draft', 
        testCases: 6,
        description: 'The device shall provide a clear, readable display showing patient vitals and system status.',
        priority: 'Medium',
        source: 'Usability Study',
        acceptanceCriteria: 'Display visibility in various lighting, Touch responsiveness, Intuitive navigation',
        assignedTo: 'Dr. Brown',
        createdDate: '2024-01-14',
        lastUpdated: '2024-01-20'
      },
      { 
        id: 'REQ-005', 
        title: 'Alarm System Integration', 
        status: 'Approved', 
        testCases: 10,
        description: 'The system shall integrate with hospital alarm systems to provide immediate alerts for critical patient conditions.',
        priority: 'Critical',
        source: 'IEC 60601-1-8',
        acceptanceCriteria: 'Alarm response <3 seconds, Multiple alarm levels, Escalation procedures',
        assignedTo: 'Dr. Davis',
        createdDate: '2024-01-09',
        lastUpdated: '2024-01-17'
      }
    ],
    testCases: [
      { 
        id: 'TC-001', 
        description: 'Verify ECG signal accuracy under normal conditions', 
        status: 'Passed', 
        details: 'Signal accuracy within ±2% tolerance',
        requirement: 'REQ-001',
        testType: 'Functional',
        priority: 'High',
        estimatedTime: '2 hours',
        actualTime: '1.5 hours',
        preconditions: 'Device calibrated, Test environment setup, Patient simulator connected',
        testSteps: [
          'Connect patient simulator to device',
          'Start ECG monitoring',
          'Record signal for 10 minutes',
          'Compare with reference values',
          'Verify accuracy within tolerance'
        ],
        expectedResult: 'ECG signal accuracy within ±2% of reference values',
        actualResult: 'Accuracy measured at ±1.8%, within acceptable range',
        executedBy: 'Test Engineer A',
        executedDate: '2024-01-19',
        complianceStandards: ['FDA 21 CFR Part 820', 'IEC 62304']
      },
      { 
        id: 'TC-002', 
        description: 'Test wireless connectivity range and stability', 
        status: 'Failed', 
        details: 'Connection drops at 15m distance',
        requirement: 'REQ-002',
        testType: 'Performance',
        priority: 'High',
        estimatedTime: '3 hours',
        actualTime: '4 hours',
        preconditions: 'Wireless network configured, Range testing equipment ready',
        testSteps: [
          'Establish wireless connection',
          'Move device incrementally away from base station',
          'Monitor connection stability at each distance',
          'Record maximum stable range',
          'Test data transmission integrity'
        ],
        expectedResult: 'Stable connection maintained at >20m distance',
        actualResult: 'Connection becomes unstable at 15m, drops at 18m',
        executedBy: 'Test Engineer B',
        executedDate: '2024-01-20',
        complianceStandards: ['HIPAA', 'IEC 62304']
      },
      { 
        id: 'TC-003', 
        description: 'Validate battery performance over 24 hours', 
        status: 'Passed', 
        details: 'Battery lasted 26.5 hours',
        requirement: 'REQ-003',
        testType: 'Endurance',
        priority: 'Medium',
        estimatedTime: '26 hours',
        actualTime: '26.5 hours',
        preconditions: 'Fully charged battery, Continuous monitoring setup',
        testSteps: [
          'Charge battery to 100%',
          'Start continuous monitoring',
          'Record battery level every hour',
          'Monitor until device shutdown',
          'Calculate total operating time'
        ],
        expectedResult: 'Device operates for minimum 24 hours',
        actualResult: 'Device operated for 26.5 hours before shutdown',
        executedBy: 'Test Engineer C',
        executedDate: '2024-01-18',
        complianceStandards: ['ISO 13485']
      },
      { 
        id: 'TC-004', 
        description: 'Check alarm response time for critical events', 
        status: 'In Progress', 
        details: 'Currently testing response times',
        requirement: 'REQ-005',
        testType: 'Safety',
        priority: 'Critical',
        estimatedTime: '4 hours',
        actualTime: '2 hours (ongoing)',
        preconditions: 'Alarm system configured, Critical event simulator ready',
        testSteps: [
          'Configure critical event thresholds',
          'Trigger simulated critical events',
          'Measure alarm response time',
          'Verify alarm escalation procedures',
          'Test alarm acknowledgment'
        ],
        expectedResult: 'Alarm response time <3 seconds for critical events',
        actualResult: 'Testing in progress - preliminary results show 2.1s response time',
        executedBy: 'Test Engineer D',
        executedDate: '2024-01-21',
        complianceStandards: ['IEC 60601-1-8', 'FDA 21 CFR Part 820']
      },
      { 
        id: 'TC-005', 
        description: 'Verify data encryption during transmission', 
        status: 'Passed', 
        details: 'AES-256 encryption verified',
        requirement: 'REQ-002',
        testType: 'Security',
        priority: 'High',
        estimatedTime: '3 hours',
        actualTime: '2.5 hours',
        preconditions: 'Network monitoring tools configured, Encryption protocols enabled',
        testSteps: [
          'Enable data transmission',
          'Capture network traffic',
          'Analyze encryption protocols',
          'Verify AES-256 implementation',
          'Test key exchange security'
        ],
        expectedResult: 'All data transmitted using AES-256 encryption',
        actualResult: 'AES-256 encryption confirmed, no unencrypted data detected',
        executedBy: 'Security Engineer',
        executedDate: '2024-01-17',
        complianceStandards: ['HIPAA', 'IEC 62304']
      }
    ],
    almIntegration: {
      status: 'Connected',
      platform: 'Jira',
      syncedRequirements: 42,
      syncedTestCases: 127,
      lastSync: '1 hour ago'
    },
    auditTrail: [
      { date: '2024-01-20 14:30', action: 'Compliance Review Completed', user: 'Dr. Johnson', details: 'FDA compliance score updated to 98.5%' },
      { date: '2024-01-20 10:15', action: 'Test Cases Generated', user: 'System', details: '15 new test cases generated for REQ-003' },
      { date: '2024-01-19 16:45', action: 'Requirements Updated', user: 'Dr. Smith', details: 'REQ-002 status changed to In Review' },
      { date: '2024-01-19 09:20', action: 'Project Created', user: 'Dr. Johnson', details: 'Initial project setup completed' }
    ]
  }

  const handleExportReport = () => {
    alert('Exporting comprehensive project report...')
  }

  const handleRunTestGeneration = () => {
    alert('Running AI test generation for updated requirements...')
  }

  const handleDeleteProject = () => {
    alert(`Project ${projectData.name} has been deleted.`)
    setShowDeleteConfirm(false)
    if (onBack) onBack()
  }

  const handleSync = () => {
    alert('Syncing with ALM platform...')
    setShowSyncModal(false)
  }

  // Scroll to top when component becomes active
  useEffect(() => {
    if (isActive) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [isActive])

  if (!isActive) return null

  return (
    <section className="dashboard-section active">
      {/* Header with actions */}
      <div className="project-view-header">
        <div className="header-navigation">
          <button className="btn btn-ghost btn-sm" onClick={onBack}>
            <i className="fas fa-arrow-left" aria-hidden="true"></i>
            Back to Projects
          </button>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline btn-sm" onClick={handleExportReport}>
            <i className="fas fa-download" aria-hidden="true"></i>
            Export Report
          </button>
          <button className="btn btn-primary btn-sm" onClick={handleRunTestGeneration}>
            <i className="fas fa-magic" aria-hidden="true"></i>
            Run Test Generation
          </button>
        </div>
      </div>

      {/* Project Summary */}
      <div className="project-summary-section">
        <div className="project-summary-card">
          <div className="project-header">
            <div className="project-title-section">
              <h1 className="project-title">{projectData.name}</h1>
              <div className="project-meta">
                <span className="project-id">{projectData.id}</span>
                <span className="project-status">
                  <span className="status-badge status-success">
                    <i className="fas fa-check-circle" aria-hidden="true"></i>
                    {projectData.status}
                  </span>
                </span>
              </div>
            </div>
            <div className="project-metrics">
              <div className="metric-item">
                <div className="metric-value">{projectData.totalRequirements}</div>
                <div className="metric-label">Total Requirements</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">{projectData.complianceScore}%</div>
                <div className="metric-label">Compliance Score</div>
              </div>
              <div className="metric-item">
                <div className="metric-value">{projectData.complianceStandards.length}</div>
                <div className="metric-label">Standards</div>
              </div>
            </div>
          </div>
          
          <div className="project-description">
            <h3>Project Description</h3>
            <p>{projectData.description}</p>
          </div>

          <div className="compliance-standards">
            <h3>Compliance Standards</h3>
            <div className="standards-list">
              {projectData.complianceStandards.map((standard, index) => (
                <span key={index} className="standard-badge">
                  <i className="fas fa-shield-alt" aria-hidden="true"></i>
                  {standard}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Requirements Section */}
      <div className="requirements-section">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title">Requirements</h2>
            <p className="section-description">Project requirements with status and test case mapping</p>
          </div>
          <div className="section-actions">
            <button 
              className="btn btn-outline btn-sm"
              onClick={() => setShowAllRequirements(!showAllRequirements)}
            >
              <i className={`fas ${showAllRequirements ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true"></i>
              {showAllRequirements ? 'Show Less' : 'View All Requirements'}
            </button>
          </div>
        </div>

        <div className="requirements-table-container">
          <div className="table-wrapper">
            <table className="requirements-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Requirement</th>
                  <th>Status</th>
                  <th>Test Cases</th>
                </tr>
              </thead>
              <tbody>
                {(showAllRequirements ? projectData.requirements : projectData.requirements.slice(0, 3)).map((req) => (
                  <tr key={req.id} className="requirement-row">
                    <td className="requirement-id">{req.id}</td>
                    <td className="requirement-details">
                      <div className="requirement-title">{req.title}</div>
                      {showAllRequirements && (
                        <div className="requirement-expanded">
                          <div className="requirement-description">{req.description}</div>
                          <div className="requirement-meta">
                            <div className="meta-item">
                              <span className="meta-label">Priority:</span>
                              <span className={`priority-badge priority-${req.priority.toLowerCase()}`}>{req.priority}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-label">Assigned to:</span>
                              <span className="meta-value">{req.assignedTo}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-label">Source:</span>
                              <span className="meta-value">{req.source}</span>
                            </div>
                          </div>
                          <div className="acceptance-criteria">
                            <div className="criteria-label">Acceptance Criteria:</div>
                            <div className="criteria-text">{req.acceptanceCriteria}</div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td>
                      <span className={`status-badge ${
                        req.status === 'Approved' ? 'status-success' : 
                        req.status === 'In Review' ? 'status-warning' : 'status-info'
                      }`}>
                        <i className={`fas ${
                          req.status === 'Approved' ? 'fa-check-circle' : 
                          req.status === 'In Review' ? 'fa-clock' : 'fa-edit'
                        }`} aria-hidden="true"></i>
                        {req.status}
                      </span>
                    </td>
                    <td className="test-cases-count">{req.testCases}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Generated Test Cases Section */}
      <div className="test-cases-section">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title">Generated Test Cases</h2>
            <p className="section-description">AI-generated test cases with execution status and details</p>
          </div>
          <div className="section-actions">
            <button 
              className="btn btn-outline btn-sm"
              onClick={() => setShowAllTestCases(!showAllTestCases)}
            >
              <i className={`fas ${showAllTestCases ? 'fa-eye-slash' : 'fa-eye'}`} aria-hidden="true"></i>
              {showAllTestCases ? 'Show Less' : 'View All Test Cases'}
            </button>
          </div>
        </div>

        <div className="test-cases-table-container">
          <div className="table-wrapper">
            <table className="test-cases-table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {(showAllTestCases ? projectData.testCases : projectData.testCases.slice(0, 3)).map((testCase) => (
                  <tr key={testCase.id} className="test-case-row">
                    <td className="test-case-id">{testCase.id}</td>
                    <td className="test-case-details">
                      <div className="test-case-description">{testCase.description}</div>
                      {showAllTestCases && (
                        <div className="test-case-expanded">
                          <div className="test-meta-grid">
                            <div className="meta-item">
                              <span className="meta-label">Requirement:</span>
                              <span className="meta-value">{testCase.requirement}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-label">Type:</span>
                              <span className="meta-value">{testCase.testType}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-label">Priority:</span>
                              <span className={`priority-badge priority-${testCase.priority.toLowerCase()}`}>{testCase.priority}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-label">Executed by:</span>
                              <span className="meta-value">{testCase.executedBy}</span>
                            </div>
                          </div>
                          <div className="test-steps">
                            <div className="steps-label">Test Steps:</div>
                            <ol className="steps-list">
                              {testCase.testSteps.map((step, index) => (
                                <li key={index}>{step}</li>
                              ))}
                            </ol>
                          </div>
                          <div className="test-results">
                            <div className="result-item">
                              <span className="result-label">Expected:</span>
                              <span className="result-text">{testCase.expectedResult}</span>
                            </div>
                            <div className="result-item">
                              <span className="result-label">Actual:</span>
                              <span className="result-text">{testCase.actualResult}</span>
                            </div>
                          </div>
                          <div className="compliance-tags">
                            {testCase.complianceStandards.map((standard, index) => (
                              <span key={index} className="compliance-tag">{standard}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </td>
                    <td>
                      <span className={`status-badge ${
                        testCase.status === 'Passed' ? 'status-success' : 
                        testCase.status === 'Failed' ? 'status-error' : 'status-warning'
                      }`}>
                        <i className={`fas ${
                          testCase.status === 'Passed' ? 'fa-check-circle' : 
                          testCase.status === 'Failed' ? 'fa-times-circle' : 'fa-clock'
                        }`} aria-hidden="true"></i>
                        {testCase.status}
                      </span>
                    </td>
                    <td className="test-case-summary">{testCase.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ALM Integration Section */}
      <div className="alm-integration-section">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title">ALM Integration</h2>
            <p className="section-description">Application Lifecycle Management integration status and synchronization</p>
          </div>
          <div className="section-actions">
            <button className="btn btn-primary btn-sm" onClick={() => setShowSyncModal(true)}>
              <i className="fas fa-sync" aria-hidden="true"></i>
              Sync Now
            </button>
          </div>
        </div>

        <div className="alm-integration-card">
          <div className="integration-status">
            <div className="status-indicator">
              <div className="status-icon connected">
                <i className="fas fa-check-circle" aria-hidden="true"></i>
              </div>
              <div className="status-content">
                <div className="status-title">Connected to {projectData.almIntegration.platform}</div>
                <div className="status-subtitle">Last sync: {projectData.almIntegration.lastSync}</div>
              </div>
            </div>
          </div>

          <div className="sync-metrics">
            <div className="sync-metric">
              <div className="metric-icon">
                <i className="fas fa-list-alt" aria-hidden="true"></i>
              </div>
              <div className="metric-content">
                <div className="metric-value">{projectData.almIntegration.syncedRequirements}</div>
                <div className="metric-label">Synced Requirements</div>
              </div>
            </div>
            <div className="sync-metric">
              <div className="metric-icon">
                <i className="fas fa-vial" aria-hidden="true"></i>
              </div>
              <div className="metric-content">
                <div className="metric-value">{projectData.almIntegration.syncedTestCases}</div>
                <div className="metric-label">Synced Test Cases</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Audit Trail */}
      <div className="audit-trail-section">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title">Compliance Audit Trail</h2>
            <p className="section-description">Complete history of compliance-related activities and changes</p>
          </div>
        </div>

        <div className="audit-trail-container">
          <div className="audit-timeline">
            {projectData.auditTrail.map((entry, index) => (
              <div key={index} className="audit-entry">
                <div className="audit-timestamp">
                  <div className="audit-date">{entry.date}</div>
                </div>
                <div className="audit-content">
                  <div className="audit-action">{entry.action}</div>
                  <div className="audit-user">by {entry.user}</div>
                  <div className="audit-details">{entry.details}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Danger Zone */}
      <div className="danger-zone-section">
        <div className="section-header">
          <div className="header-content">
            <h2 className="section-title danger-title">Danger Zone</h2>
            <p className="section-description">Irreversible and destructive actions</p>
          </div>
        </div>

        <div className="danger-zone-card">
          <div className="danger-action">
            <div className="danger-content">
              <h3 className="danger-action-title">Delete Project</h3>
              <p className="danger-action-description">
                Permanently delete this project and all associated data. This action cannot be undone.
              </p>
            </div>
            <button 
              className="btn btn-danger btn-sm"
              onClick={() => setShowDeleteConfirm(true)}
            >
              <i className="fas fa-trash" aria-hidden="true"></i>
              Delete Project
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="shadcn-modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="shadcn-modal-content danger-modal" onClick={(e) => e.stopPropagation()}>
            <div className="shadcn-modal-header">
              <div className="modal-title-section">
                <h2 className="shadcn-modal-title danger-title">Delete Project</h2>
                <p className="shadcn-modal-description">This action cannot be undone. This will permanently delete the project and all associated data.</p>
              </div>
              <button className="shadcn-modal-close" onClick={() => setShowDeleteConfirm(false)}>
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
            </div>
            
            <div className="shadcn-modal-content-body">
              <div className="danger-confirmation">
                <div className="danger-icon">
                  <i className="fas fa-exclamation-triangle" aria-hidden="true"></i>
                </div>
                <div className="danger-text">
                  <p>Are you sure you want to delete <strong>{projectData.name}</strong>?</p>
                  <p>This will delete:</p>
                  <ul>
                    <li>{projectData.totalRequirements} requirements</li>
                    <li>{projectData.testCases.length} test cases</li>
                    <li>All compliance data and audit trail</li>
                    <li>ALM integration settings</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="shadcn-modal-footer">
              <button type="button" className="shadcn-btn shadcn-btn-ghost" onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </button>
              <button type="button" className="shadcn-btn shadcn-btn-danger" onClick={handleDeleteProject}>
                <i className="fas fa-trash"></i>
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sync Modal */}
      {showSyncModal && (
        <div className="shadcn-modal-overlay" onClick={() => setShowSyncModal(false)}>
          <div className="shadcn-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="shadcn-modal-header">
              <div className="modal-title-section">
                <h2 className="shadcn-modal-title">Sync with ALM Platform</h2>
                <p className="shadcn-modal-description">Synchronize requirements and test cases with {projectData.almIntegration.platform}</p>
              </div>
              <button className="shadcn-modal-close" onClick={() => setShowSyncModal(false)}>
                <i className="fas fa-times" aria-hidden="true"></i>
              </button>
            </div>
            
            <div className="shadcn-form">
              <div className="shadcn-form-content">
                <div className="sync-options">
                  <div className="shadcn-form-group">
                    <label className="shadcn-label">Sync Options</label>
                    <div className="shadcn-checkbox-list">
                      <label className="shadcn-checkbox-item">
                        <input type="checkbox" className="shadcn-checkbox-input" defaultChecked />
                        <div className="shadcn-checkbox-indicator">
                          <i className="fas fa-check"></i>
                        </div>
                        <div className="shadcn-checkbox-content">
                          <span className="shadcn-checkbox-label">Sync Requirements</span>
                          <span className="shadcn-checkbox-description">Update requirements from ALM platform</span>
                        </div>
                      </label>
                      <label className="shadcn-checkbox-item">
                        <input type="checkbox" className="shadcn-checkbox-input" defaultChecked />
                        <div className="shadcn-checkbox-indicator">
                          <i className="fas fa-check"></i>
                        </div>
                        <div className="shadcn-checkbox-content">
                          <span className="shadcn-checkbox-label">Sync Test Cases</span>
                          <span className="shadcn-checkbox-description">Push generated test cases to ALM platform</span>
                        </div>
                      </label>
                      <label className="shadcn-checkbox-item">
                        <input type="checkbox" className="shadcn-checkbox-input" />
                        <div className="shadcn-checkbox-indicator">
                          <i className="fas fa-check"></i>
                        </div>
                        <div className="shadcn-checkbox-content">
                          <span className="shadcn-checkbox-label">Sync Test Results</span>
                          <span className="shadcn-checkbox-description">Update test execution results</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="shadcn-modal-footer">
                <button type="button" className="shadcn-btn shadcn-btn-ghost" onClick={() => setShowSyncModal(false)}>
                  Cancel
                </button>
                <button type="button" className="shadcn-btn shadcn-btn-primary" onClick={handleSync}>
                  <i className="fas fa-sync"></i>
                  Start Sync
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}