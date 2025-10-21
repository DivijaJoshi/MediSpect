import { useState } from 'react'

export default function TestGeneration({ isActive }) {
  const [selectedRequirement, setSelectedRequirement] = useState(null)
  const [generationSettings, setGenerationSettings] = useState({
    testTypes: ['unit', 'integration', 'system'],
    coverage: 85,
    riskLevel: 'medium',
    compliance: ['FDA', 'IEC62304'],
    aiModel: 'advanced'
  })
  const [generatedTests, setGeneratedTests] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)

  const requirements = [
    {
      id: 1,
      title: 'Heart Rate Monitoring',
      description: 'System shall continuously monitor heart rate with ±2 BPM accuracy',
      priority: 'Critical',
      riskLevel: 'High',
      estimatedTests: 23
    },
    {
      id: 2,
      title: 'Alarm System',
      description: 'System shall trigger alarms for abnormal readings within 2 seconds',
      priority: 'Critical',
      riskLevel: 'High',
      estimatedTests: 18
    },
    {
      id: 3,
      title: 'Data Storage',
      description: 'System shall store patient data securely with encryption',
      priority: 'High',
      riskLevel: 'Medium',
      estimatedTests: 15
    }
  ]

  const testTemplates = [
    { id: 'unit', name: 'Unit Tests', icon: 'fas fa-cube', description: 'Individual component testing' },
    { id: 'integration', name: 'Integration Tests', icon: 'fas fa-link', description: 'Component interaction testing' },
    { id: 'system', name: 'System Tests', icon: 'fas fa-desktop', description: 'End-to-end system testing' },
    { id: 'performance', name: 'Performance Tests', icon: 'fas fa-tachometer-alt', description: 'Load and stress testing' },
    { id: 'security', name: 'Security Tests', icon: 'fas fa-shield-alt', description: 'Vulnerability and penetration testing' },
    { id: 'usability', name: 'Usability Tests', icon: 'fas fa-user-check', description: 'User experience testing' }
  ]

  const generateTests = async () => {
    if (!selectedRequirement) return

    setIsGenerating(true)
    setGenerationProgress(0)
    setGeneratedTests([])

    // Simulate AI test generation process
    const steps = [
      'Analyzing requirement specifications...',
      'Identifying test scenarios...',
      'Generating test cases...',
      'Applying compliance rules...',
      'Optimizing test coverage...',
      'Finalizing test suite...'
    ]

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setGenerationProgress(((i + 1) / steps.length) * 100)
    }

    // Generate mock test cases
    const mockTests = [
      {
        id: 1,
        title: 'Test Heart Rate Accuracy Within Normal Range',
        type: 'unit',
        priority: 'Critical',
        steps: [
          'Initialize heart rate sensor',
          'Input simulated normal heart rate (60-100 BPM)',
          'Verify reading accuracy within ±2 BPM',
          'Record test results'
        ],
        expectedResult: 'Heart rate reading should be within ±2 BPM of input',
        compliance: ['FDA 21 CFR Part 820', 'IEC 62304'],
        riskLevel: 'High',
        estimatedTime: '15 minutes'
      },
      {
        id: 2,
        title: 'Test Alarm Trigger Response Time',
        type: 'system',
        priority: 'Critical',
        steps: [
          'Set up monitoring system',
          'Simulate abnormal heart rate condition',
          'Measure alarm trigger time',
          'Verify alarm notification delivery'
        ],
        expectedResult: 'Alarm should trigger within 2 seconds of abnormal reading',
        compliance: ['FDA 21 CFR Part 820'],
        riskLevel: 'High',
        estimatedTime: '20 minutes'
      },
      {
        id: 3,
        title: 'Test Data Encryption Integrity',
        type: 'security',
        priority: 'High',
        steps: [
          'Generate test patient data',
          'Store data using system encryption',
          'Attempt to access encrypted data',
          'Verify encryption standards compliance'
        ],
        expectedResult: 'Data should be encrypted using AES-256 standard',
        compliance: ['HIPAA', 'IEC 62304'],
        riskLevel: 'Medium',
        estimatedTime: '30 minutes'
      }
    ]

    setGeneratedTests(mockTests)
    setIsGenerating(false)
  }

  const exportTests = (format) => {
    // Simulate test export
    console.log(`Exporting tests in ${format} format`)
  }

  const getTestTypeIcon = (type) => {
    const typeMap = {
      unit: 'fas fa-cube',
      integration: 'fas fa-link',
      system: 'fas fa-desktop',
      security: 'fas fa-shield-alt',
      performance: 'fas fa-tachometer-alt'
    }
    return typeMap[type] || 'fas fa-vial'
  }

  const getPriorityColor = (priority) => {
    const colors = {
      Critical: '#dc2626',
      High: '#d97706',
      Medium: '#2563eb',
      Low: '#059669'
    }
    return colors[priority] || '#6b7280'
  }

  return (
    <section className={`section ${isActive ? 'active' : ''}`}>
      <div className="test-generation-container">
      <div className="section-header">
        <div className="header-content">
          <h1><i className="fas fa-magic"></i> AI Test Generation</h1>
          <p>Generate comprehensive test suites from requirements using advanced AI</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline">
            <i className="fas fa-cog"></i>
            Settings
          </button>
          <button className="btn btn-primary" onClick={generateTests} disabled={!selectedRequirement || isGenerating}>
            <i className={isGenerating ? 'fas fa-spinner fa-spin' : 'fas fa-robot'}></i>
            {isGenerating ? 'Generating...' : 'Generate Tests'}
          </button>
        </div>
      </div>

      <div className="generation-workspace">
        <div className="requirements-panel">
          <h3><i className="fas fa-list-check"></i> Select Requirement</h3>
          <div className="requirements-list">
            {requirements.map(req => (
              <div 
                key={req.id} 
                className={`requirement-card ${selectedRequirement?.id === req.id ? 'selected' : ''}`}
                onClick={() => setSelectedRequirement(req)}
              >
                <div className="requirement-header">
                  <h4>{req.title}</h4>
                  <span className="priority-badge" style={{ backgroundColor: getPriorityColor(req.priority) }}>
                    {req.priority}
                  </span>
                </div>
                <p>{req.description}</p>
                <div className="requirement-meta">
                  <span className="risk-level">Risk: {req.riskLevel}</span>
                  <span className="test-estimate">{req.estimatedTests} tests</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="settings-panel">
          <h3><i className="fas fa-sliders-h"></i> Generation Settings</h3>
          
          <div className="setting-group">
            <label>Test Types</label>
            <div className="test-types-grid">
              {testTemplates.map(template => (
                <div 
                  key={template.id}
                  className={`test-type-card ${generationSettings.testTypes.includes(template.id) ? 'selected' : ''}`}
                  onClick={() => {
                    setGenerationSettings(prev => ({
                      ...prev,
                      testTypes: prev.testTypes.includes(template.id)
                        ? prev.testTypes.filter(t => t !== template.id)
                        : [...prev.testTypes, template.id]
                    }))
                  }}
                >
                  <i className={template.icon}></i>
                  <h5>{template.name}</h5>
                  <p>{template.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="setting-group">
            <label>Test Coverage Target</label>
            <div className="slider-container">
              <input 
                type="range" 
                min="60" 
                max="100" 
                value={generationSettings.coverage}
                onChange={(e) => setGenerationSettings(prev => ({ ...prev, coverage: parseInt(e.target.value) }))}
                className="coverage-slider"
              />
              <span className="slider-value">{generationSettings.coverage}%</span>
            </div>
          </div>

          <div className="setting-group">
            <label>AI Model</label>
            <select 
              value={generationSettings.aiModel}
              onChange={(e) => setGenerationSettings(prev => ({ ...prev, aiModel: e.target.value }))}
              className="form-select"
            >
              <option value="basic">Basic - Fast generation</option>
              <option value="advanced">Advanced - Comprehensive analysis</option>
              <option value="expert">Expert - Maximum coverage</option>
            </select>
          </div>

          <div className="setting-group">
            <label>Compliance Standards</label>
            <div className="compliance-checkboxes">
              {['FDA', 'IEC62304', 'ISO13485', 'HIPAA'].map(standard => (
                <label key={standard} className="checkbox-item">
                  <input 
                    type="checkbox" 
                    checked={generationSettings.compliance.includes(standard)}
                    onChange={(e) => {
                      setGenerationSettings(prev => ({
                        ...prev,
                        compliance: e.target.checked
                          ? [...prev.compliance, standard]
                          : prev.compliance.filter(c => c !== standard)
                      }))
                    }}
                  />
                  <span className="checkmark"></span>
                  {standard}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isGenerating && (
        <div className="generation-progress">
          <div className="progress-header">
            <h3><i className="fas fa-brain"></i> AI is generating your test suite...</h3>
            <span>{Math.round(generationProgress)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${generationProgress}%` }}></div>
          </div>
          <p>Analyzing requirements and generating optimized test cases</p>
        </div>
      )}

      {generatedTests.length > 0 && (
        <div className="generated-tests-section">
          <div className="tests-header">
            <h3><i className="fas fa-check-double"></i> Generated Test Suite</h3>
            <div className="export-actions">
              <button className="btn btn-outline" onClick={() => exportTests('excel')}>
                <i className="fas fa-file-excel"></i>
                Export Excel
              </button>
              <button className="btn btn-outline" onClick={() => exportTests('jira')}>
                <i className="fab fa-jira"></i>
                Export to Jira
              </button>
              <button className="btn btn-primary" onClick={() => exportTests('testplan')}>
                <i className="fas fa-file-alt"></i>
                Generate Test Plan
              </button>
            </div>
          </div>

          <div className="tests-grid">
            {generatedTests.map(test => (
              <div key={test.id} className="test-case-card">
                <div className="test-header">
                  <div className="test-info">
                    <i className={getTestTypeIcon(test.type)}></i>
                    <div>
                      <h4>{test.title}</h4>
                      <span className="test-type">{test.type.toUpperCase()}</span>
                    </div>
                  </div>
                  <span className="priority-badge" style={{ backgroundColor: getPriorityColor(test.priority) }}>
                    {test.priority}
                  </span>
                </div>

                <div className="test-content">
                  <div className="test-steps">
                    <h5>Test Steps:</h5>
                    <ol>
                      {test.steps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="expected-result">
                    <h5>Expected Result:</h5>
                    <p>{test.expectedResult}</p>
                  </div>

                  <div className="test-meta">
                    <div className="compliance-tags">
                      {test.compliance.map(comp => (
                        <span key={comp} className="compliance-tag">{comp}</span>
                      ))}
                    </div>
                    <div className="test-details">
                      <span className="risk-level">Risk: {test.riskLevel}</span>
                      <span className="estimated-time">
                        <i className="fas fa-clock"></i>
                        {test.estimatedTime}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="test-actions">
                  <button className="btn btn-outline">
                    <i className="fas fa-edit"></i>
                    Edit
                  </button>
                  <button className="btn btn-outline">
                    <i className="fas fa-play"></i>
                    Execute
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </section>
  )
}