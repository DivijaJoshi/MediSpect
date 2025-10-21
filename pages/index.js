import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Layout from '../components/Layout'
import MainApp from '../components/MainApp'
import Homepage from '../components/Homepage'

export default function Home() {
  const { isAuthenticated, loading } = useAuth()
  const [activeSection, setActiveSection] = useState('dashboard')
  const [viewingProject, setViewingProject] = useState(null)

  const handleNavClick = (section) => {
    console.log('Navigation clicked:', section)
    setActiveSection(section)
    setViewingProject(null) // Clear project view when navigating
  }

  const handleViewProject = (projectId) => {
    console.log('Viewing project:', projectId)
    setViewingProject(projectId)
    // Don't change activeSection - keep current section
  }

  const handleBackToProjects = () => {
    console.log('Back to projects')
    setViewingProject(null)
    setActiveSection('projects')
  }

  if (loading) {
    return <div>Loading...</div>
  }

  if (!isAuthenticated) {
    return <Homepage />
  }

  return (
    <Layout 
      activeSection={activeSection} 
      onNavClick={handleNavClick}
      viewingProject={viewingProject}
    >
      <MainApp 
        activeSection={activeSection} 
        onSectionChange={handleViewProject}
        viewingProject={viewingProject}
        onBackToProjects={handleBackToProjects}
      />
    </Layout>
  )
}