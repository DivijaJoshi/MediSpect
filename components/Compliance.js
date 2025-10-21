export default function Compliance({ isActive }) {
  const complianceStandards = [
    {
      id: 'fda',
      name: 'FDA 21 CFR Part 820',
      description: 'Quality System Regulation for Medical Devices',
      score: 98.5,
      status: 'excellent',
      icon: 'fas fa-certificate',
      requirements: 127,
      covered: 125
    },
    {
      id: 'iec',
      name: 'IEC 62304',
      description: 'Medical Device Software Lifecycle Processes',
      score: 97.2,
      status: 'excellent',
      icon: 'fas fa-microchip',
      requirements: 89,
      covered: 86
    },
    {
      id: 'iso13485',
      name: 'ISO 13485',
      description: 'Quality Management Systems for Medical Devices',
      score: 95.8,
      status: 'good',
      icon: 'fas fa-award',
      requirements: 156,
      covered: 149
    },
    {
      id: 'hipaa',
      name: 'HIPAA',
      description: 'Health Insurance Portability and Accountability Act',
      score: 99.1,
      status: 'excellent',
      icon: 'fas fa-shield-alt',
      requirements: 78,
      covered: 77
    },
    {
      id: 'iso14155',
      name: 'ISO 14155',
      description: 'Clinical Investigation of Medical Devices',
      score: 94.1,
      status: 'good',
      icon: 'fas fa-flask',
      requirements: 112,
      covered: 105
    },
    {
      id: 'gdpr',
      name: 'GDPR',
      description: 'General Data Protection Regulation',
      score: 99.8,
      status: 'excellent',
      icon: 'fas fa-lock',
      requirements: 45,
      covered: 45
    }
  ];

  const overallScore = complianceStandards.reduce((acc, std) => acc + std.score, 0) / complianceStandards.length;
  const totalRequirements = complianceStandards.reduce((acc, std) => acc + std.requirements, 0);
  const totalCovered = complianceStandards.reduce((acc, std) => acc + std.covered, 0);

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-green-700 bg-green-50 border-green-200';
      case 'good': return 'text-blue-700 bg-blue-50 border-blue-200';
      case 'warning': return 'text-yellow-700 bg-yellow-50 border-yellow-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 98) return 'text-green-600';
    if (score >= 95) return 'text-blue-600';
    if (score >= 90) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <section className={`section ${isActive ? 'active' : ''}`}>
      <div className="compliance-container">
        {/* Header */}
        <div className="card">
          <div className="card-header">
            <div className="header-content">
              <h1 className="card-title">
                <i className="fas fa-shield-check" style={{ color: 'hsl(var(--primary))' }}></i>
                Compliance & Traceability
              </h1>
              <p className="card-description">
                Comprehensive regulatory compliance tracking with full requirement-to-test traceability
              </p>
            </div>
            <div className="header-actions">
              <button className="btn btn-outline">
                <i className="fas fa-download"></i>
                Export Report
              </button>
              <button className="btn btn-primary">
                <i className="fas fa-chart-line"></i>
                Generate Audit
              </button>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="compliance-overview">
          <div className="overview-card">
            <div className="overview-icon success">
              <i className="fas fa-check-circle"></i>
            </div>
            <div className="overview-content">
              <div className="overview-value">{overallScore.toFixed(1)}%</div>
              <div className="overview-label">Overall Compliance</div>
              <div className="overview-trend positive">
                <i className="fas fa-arrow-up"></i>
                +2.3% from last audit
              </div>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon info">
              <i className="fas fa-list-check"></i>
            </div>
            <div className="overview-content">
              <div className="overview-value">{totalCovered}/{totalRequirements}</div>
              <div className="overview-label">Requirements Covered</div>
              <div className="overview-trend positive">
                <i className="fas fa-arrow-up"></i>
                {((totalCovered/totalRequirements)*100).toFixed(1)}% coverage
              </div>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon warning">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div className="overview-content">
              <div className="overview-value">{totalRequirements - totalCovered}</div>
              <div className="overview-label">Gaps Identified</div>
              <div className="overview-trend neutral">
                <i className="fas fa-minus"></i>
                Requires attention
              </div>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon primary">
              <i className="fas fa-calendar-check"></i>
            </div>
            <div className="overview-content">
              <div className="overview-value">Dec 15</div>
              <div className="overview-label">Last Audit Date</div>
              <div className="overview-trend neutral">
                <i className="fas fa-clock"></i>
                Next due: Mar 15
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Standards Grid */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Regulatory Standards</h2>
              <p className="card-description">Detailed compliance status for each regulatory framework</p>
            </div>
            <div className="header-actions">
              <select className="form-select">
                <option>All Standards</option>
                <option>FDA Standards</option>
                <option>ISO Standards</option>
                <option>Privacy Standards</option>
              </select>
            </div>
          </div>
          <div className="card-content">
            <div className="standards-grid">
              {complianceStandards.map((standard) => (
                <div key={standard.id} className="standard-card">
                  <div className="standard-header">
                    <div className="standard-icon">
                      <i className={standard.icon}></i>
                    </div>
                    <div className="standard-info">
                      <h3 className="standard-name">{standard.name}</h3>
                      <p className="standard-description">{standard.description}</p>
                    </div>
                    <div className={`standard-status ${getStatusColor(standard.status)}`}>
                      {standard.status}
                    </div>
                  </div>
                  
                  <div className="standard-metrics">
                    <div className="metric-item">
                      <div className="metric-label">Compliance Score</div>
                      <div className={`metric-value ${getScoreColor(standard.score)}`}>
                        {standard.score}%
                      </div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-label">Coverage</div>
                      <div className="metric-value">
                        {standard.covered}/{standard.requirements}
                      </div>
                    </div>
                  </div>

                  <div className="standard-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${(standard.covered / standard.requirements) * 100}%` }}
                      ></div>
                    </div>
                    <div className="progress-text">
                      {Math.round((standard.covered / standard.requirements) * 100)}% complete
                    </div>
                  </div>

                  <div className="standard-actions">
                    <button className="btn btn-ghost btn-sm">
                      <i className="fas fa-eye"></i>
                      View Details
                    </button>
                    <button className="btn btn-ghost btn-sm">
                      <i className="fas fa-download"></i>
                      Export
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Traceability Matrix */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <i className="fas fa-project-diagram"></i>
                Traceability Matrix
              </h2>
              <p className="card-description">End-to-end requirement traceability from specification to test execution</p>
            </div>
            <div className="header-actions">
              <button className="btn btn-outline btn-sm">
                <i className="fas fa-filter"></i>
                Filter
              </button>
              <button className="btn btn-outline btn-sm">
                <i className="fas fa-search"></i>
                Search
              </button>
            </div>
          </div>
          <div className="card-content">
            <div className="traceability-stats">
              <div className="trace-stat">
                <div className="trace-icon success">
                  <i className="fas fa-link"></i>
                </div>
                <div className="trace-content">
                  <div className="trace-value">1,247</div>
                  <div className="trace-label">Traced Requirements</div>
                </div>
              </div>
              <div className="trace-stat">
                <div className="trace-icon warning">
                  <i className="fas fa-unlink"></i>
                </div>
                <div className="trace-content">
                  <div className="trace-value">23</div>
                  <div className="trace-label">Orphaned Tests</div>
                </div>
              </div>
              <div className="trace-stat">
                <div className="trace-icon info">
                  <i className="fas fa-route"></i>
                </div>
                <div className="trace-content">
                  <div className="trace-value">98.2%</div>
                  <div className="trace-label">Trace Coverage</div>
                </div>
              </div>
            </div>

            <div className="traceability-table">
              <table className="table">
                <thead>
                  <tr>
                    <th>Requirement ID</th>
                    <th>Description</th>
                    <th>Standard</th>
                    <th>Test Cases</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="req-id">REQ-FDA-001</div>
                    </td>
                    <td>
                      <div className="req-desc">
                        <div className="req-title">Device Risk Assessment</div>
                        <div className="req-summary">Comprehensive risk analysis for Class II medical device</div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-info">FDA 21 CFR</span>
                    </td>
                    <td>
                      <div className="test-count">
                        <span className="count-value">12</span>
                        <span className="count-label">test cases</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-success">
                        <i className="fas fa-check"></i>
                        Verified
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="btn btn-ghost btn-sm">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="btn btn-ghost btn-sm">
                          <i className="fas fa-edit"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="req-id">REQ-IEC-045</div>
                    </td>
                    <td>
                      <div className="req-desc">
                        <div className="req-title">Software Validation</div>
                        <div className="req-summary">Validation of embedded software components</div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-info">IEC 62304</span>
                    </td>
                    <td>
                      <div className="test-count">
                        <span className="count-value">8</span>
                        <span className="count-label">test cases</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-warning">
                        <i className="fas fa-clock"></i>
                        In Progress
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="btn btn-ghost btn-sm">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="btn btn-ghost btn-sm">
                          <i className="fas fa-edit"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="req-id">REQ-HIPAA-012</div>
                    </td>
                    <td>
                      <div className="req-desc">
                        <div className="req-title">Data Encryption</div>
                        <div className="req-summary">End-to-end encryption for patient data transmission</div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-secondary">HIPAA</span>
                    </td>
                    <td>
                      <div className="test-count">
                        <span className="count-value">15</span>
                        <span className="count-label">test cases</span>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-success">
                        <i className="fas fa-check"></i>
                        Verified
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button className="btn btn-ghost btn-sm">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="btn btn-ghost btn-sm">
                          <i className="fas fa-edit"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}