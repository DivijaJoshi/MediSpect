import Dashboard from './Dashboard'
import Projects from './Projects'
import ProjectView from './ProjectView'
import RequirementsUpload from './RequirementsUpload'
import TestGeneration from './TestGeneration'
import Integration from './Integration'
import Compliance from './Compliance'

function OldProjects({ isActive }) {
  return (
    <section className={`section ${isActive ? 'active' : ''}`}>
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Project Management</h2>
            <p className="card-description">Manage all your healthcare testing projects</p>
          </div>
          <div className="actions">
            <select className="form-select" style={{width: 'auto'}}>
              <option>All Projects</option>
              <option>Active</option>
              <option>Completed</option>
              <option>In Review</option>
            </select>
            <button className="btn btn-primary btn-sm">
              <i className="fas fa-plus"></i>
              New Project
            </button>
          </div>
        </div>

        <div className="card-content">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Classification</th>
                  <th>Status</th>
                  <th>Standards</th>
                  <th>Requirements</th>
                  <th>Test Cases</th>
                  <th>Progress</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="font-medium">Cardiac Monitor v2.1</div>
                  </td>
                  <td>Class II</td>
                  <td>
                    <span className="badge badge-info">Active</span>
                  </td>
                  <td>FDA 510(k), IEC 62304</td>
                  <td>45</td>
                  <td>127</td>
                  <td>
                    <div className="progress">
                      <div className="progress-fill" style={{width: '85%'}}></div>
                    </div>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-ghost btn-sm">View</button>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="font-medium">Blood Glucose Device</div>
                  </td>
                  <td>Class II</td>
                  <td>
                    <span className="badge badge-warning">In Review</span>
                  </td>
                  <td>FDA 510(k), HIPAA</td>
                  <td>32</td>
                  <td>89</td>
                  <td>
                    <div className="progress">
                      <div className="progress-fill" style={{width: '75%'}}></div>
                    </div>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-ghost btn-sm">View</button>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="font-medium">Insulin Pump Controller</div>
                  </td>
                  <td>Class III</td>
                  <td>
                    <span className="badge badge-warning">In Review</span>
                  </td>
                  <td>FDA PMA, ISO 14155</td>
                  <td>78</td>
                  <td>203</td>
                  <td>
                    <div className="progress">
                      <div className="progress-fill" style={{width: '65%'}}></div>
                    </div>
                  </td>
                  <td>
                    <div className="actions">
                      <button className="btn btn-ghost btn-sm">View</button>
                      <button className="btn btn-ghost btn-sm">Edit</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

function Configuration({ isActive }) {
  return (
    <section className={`section ${isActive ? 'active' : ''}`}>
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Test Generation Configuration</h2>
            <p className="card-description">Configure AI-powered test case generation parameters and compliance standards</p>
          </div>
        </div>

        <div className="card-content">
          <form>
            <div className="form-group">
              <label className="form-label">Compliance Standards</label>
              <div className="checkbox-group">
                <label className="checkbox-item">
                  <input type="checkbox" name="compliance" value="fda" defaultChecked />
                  <div className="checkbox-content">
                    <div className="checkbox-title">FDA 21 CFR Part 820</div>
                    <div className="checkbox-description">Quality System Regulation for Medical Devices</div>
                  </div>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" name="compliance" value="iec" />
                  <div className="checkbox-content">
                    <div className="checkbox-title">IEC 62304</div>
                    <div className="checkbox-description">Medical Device Software Life Cycle Processes</div>
                  </div>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" name="compliance" value="hipaa" />
                  <div className="checkbox-content">
                    <div className="checkbox-title">HIPAA</div>
                    <div className="checkbox-description">Health Insurance Portability and Accountability Act</div>
                  </div>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" name="compliance" value="iso" />
                  <div className="checkbox-content">
                    <div className="checkbox-title">ISO 13485</div>
                    <div className="checkbox-description">Quality Management Systems for Medical Devices</div>
                  </div>
                </label>
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Test Generation Parameters</label>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="test-coverage">Target Coverage (%)</label>
                  <input className="form-input" type="number" id="test-coverage" defaultValue="95" min="80" max="100" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="risk-level">Risk Assessment Level</label>
                  <select className="form-select" id="risk-level" defaultValue="medium">
                    <option value="high">High (Class III)</option>
                    <option value="medium">Medium (Class II)</option>
                    <option value="low">Low (Class I)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Output Configuration</label>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="output-format">Export Format</label>
                  <select className="form-select" id="output-format">
                    <option value="excel">Excel (.xlsx)</option>
                    <option value="csv">CSV</option>
                    <option value="xml">XML</option>
                    <option value="json">JSON</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="alm-integration">ALM Integration</label>
                  <select className="form-select" id="alm-integration">
                    <option value="none">None</option>
                    <option value="jira">Jira</option>
                    <option value="azure">Azure DevOps</option>
                    <option value="polarion">Polarion</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary">Reset to Defaults</button>
              <button type="submit" className="btn btn-primary">Save Configuration</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function Settings({ isActive }) {
  return (
    <section className={`section ${isActive ? 'active' : ''}`}>
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">System Settings</h2>
            <p className="card-description">Manage user preferences and system configuration</p>
          </div>
        </div>

        <div className="card-content">
          <form>
            <div className="form-group">
              <label className="form-label">User Profile</label>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="user-name">Full Name</label>
                  <input className="form-input" type="text" id="user-name" defaultValue="Dr. Sarah Johnson" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="user-email">Email Address</label>
                  <input className="form-input" type="email" id="user-email" defaultValue="sarah.johnson@labtest.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="user-role">Role</label>
                  <select className="form-select" id="user-role" defaultValue="manager">
                    <option value="admin">System Administrator</option>
                    <option value="manager">Test Manager</option>
                    <option value="engineer">Test Engineer</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="department">Department</label>
                  <input className="form-input" type="text" id="department" defaultValue="Quality Assurance" />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notifications</label>
              <div className="checkbox-group">
                <label className="checkbox-item">
                  <input type="checkbox" defaultChecked />
                  <div className="checkbox-content">
                    <div className="checkbox-title">Email Notifications</div>
                    <div className="checkbox-description">Receive email alerts for test completion and compliance updates</div>
                  </div>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" />
                  <div className="checkbox-content">
                    <div className="checkbox-title">SMS Alerts</div>
                    <div className="checkbox-description">Critical system alerts via SMS</div>
                  </div>
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Save Settings</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default function MainApp({ activeSection, onSectionChange, viewingProject, onBackToProjects }) {
  return (
    <>
      <Dashboard isActive={activeSection === 'dashboard' && !viewingProject} onViewProject={onSectionChange} />
      <Projects isActive={activeSection === 'projects' && !viewingProject} onViewProject={onSectionChange} />
      <ProjectView 
        isActive={viewingProject !== null} 
        projectId={viewingProject} 
        onBack={onBackToProjects} 
      />
      <RequirementsUpload isActive={activeSection === 'requirements' && !viewingProject} />
      <TestGeneration isActive={activeSection === 'generation' && !viewingProject} />
      <Integration isActive={activeSection === 'integration' && !viewingProject} />
      <Compliance isActive={activeSection === 'compliance' && !viewingProject} />
    </>
  )
}