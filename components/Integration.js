export default function Integration({ isActive }) {
  return (
    <section className={`section ${isActive ? 'active' : ''}`}>
      <div className="container">
        <div className="section-header">
          <h1>Enterprise Integration</h1>
          <p>Connect with ALM platforms and Google Cloud services</p>
        </div>

        <div className="integration-grid enterprise-integrations">
          <div className="integration-card connected jira-integration">
            <div className="integration-icon jira-icon">
              <i className="fab fa-jira"></i>
            </div>
            <h3 className="integration-title">Jira</h3>
            <div className="integration-status connected-status">
              <span className="status-dot active jira-status"></span>
              Connected
            </div>
            <button className="btn btn-outline integration-configure-btn">Configure</button>
          </div>

          <div className="integration-card connected firebase-integration">
            <div className="integration-icon firebase-icon">
              <i className="fas fa-fire"></i>
            </div>
            <h3 className="integration-title">Firebase</h3>
            <div className="integration-status connected-status">
              <span className="status-dot active firebase-status"></span>
              Connected
            </div>
            <button className="btn btn-outline integration-configure-btn">Configure</button>
          </div>

          <div className="integration-card agent-builder-integration">
            <div className="integration-icon agent-builder-icon">
              <i className="fas fa-robot"></i>
            </div>
            <h3 className="integration-title">Agent Builder</h3>
            <div className="integration-status setup-required-status">
              <span className="status-dot inactive agent-builder-status"></span>
              Setup Required
            </div>
            <button className="btn btn-primary integration-setup-btn">Setup</button>
          </div>
        </div>
      </div>
    </section>
  )
}