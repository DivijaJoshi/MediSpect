import { useState, useCallback } from 'react'

export default function RequirementsUpload({ isActive }) {
  const [files, setFiles] = useState([])
  const [dragActive, setDragActive] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})
  const [errors, setErrors] = useState([])

  const validateFile = (file) => {
    const maxSize = 10 * 1024 * 1024 // 10MB
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    
    if (file.size > maxSize) {
      return `File ${file.name} is too large. Maximum size is 10MB.`
    }
    if (!allowedTypes.includes(file.type)) {
      return `File ${file.name} has unsupported format. Only PDF, DOC, and DOCX files are allowed.`
    }
    return null
  }

  const handleFileUpload = (e) => {
    const newFiles = Array.from(e.target.files)
    processFiles(newFiles)
  }

  const processFiles = (newFiles) => {
    const validFiles = []
    const newErrors = []

    newFiles.forEach(file => {
      const error = validateFile(file)
      if (error) {
        newErrors.push(error)
      } else {
        validFiles.push({
          ...file,
          id: Date.now() + Math.random(),
          uploadedAt: new Date().toISOString()
        })
      }
    })

    setFiles(prev => [...prev, ...validFiles])
    setErrors(newErrors)
  }

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files)
      processFiles(droppedFiles)
    }
  }, [])

  const removeFile = (fileId) => {
    setFiles(files.filter(file => file.id !== fileId))
  }

  const clearAllFiles = () => {
    setFiles([])
    setErrors([])
  }

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase()
    switch (extension) {
      case 'pdf': return 'fas fa-file-pdf'
      case 'doc':
      case 'docx': return 'fas fa-file-word'
      default: return 'fas fa-file-alt'
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <section className={`requirements-section ${isActive ? 'active' : ''}`} role="main">
      <div className="requirements-container">
        <div className="section-header">
          <div className="header-content">
            <h1 className="section-title">
              <i className="fas fa-file-upload" aria-hidden="true"></i>
              Requirements Upload
            </h1>
            <p className="section-description">
              Upload requirement documents to generate comprehensive test cases with AI-powered analysis
            </p>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-value">{files.length}</span>
              <span className="stat-label">Files Uploaded</span>
            </div>
          </div>
        </div>

        {errors.length > 0 && (
          <div className="error-container" role="alert">
            <div className="error-header">
              <i className="fas fa-exclamation-triangle" aria-hidden="true"></i>
              <span>Upload Errors</span>
            </div>
            <ul className="error-list">
              {errors.map((error, index) => (
                <li key={index} className="error-item">{error}</li>
              ))}
            </ul>
            <button 
              className="btn btn-ghost btn-sm"
              onClick={() => setErrors([])}
              aria-label="Dismiss errors"
            >
              <i className="fas fa-times" aria-hidden="true"></i>
              Dismiss
            </button>
          </div>
        )}

        <div className="upload-section">
          <div 
            className={`upload-dropzone ${dragActive ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            role="button"
            tabIndex={0}
            aria-label="File upload area"
          >
            <div className="upload-content">
              <div className="upload-icon">
                <i className="fas fa-cloud-upload-alt" aria-hidden="true"></i>
              </div>
              <h3 className="upload-title">Drop files here or click to browse</h3>
              <p className="upload-description">
                Supports PDF, DOC, DOCX files up to 10MB each
              </p>
              <div className="upload-features">
                <div className="feature-item">
                  <i className="fas fa-shield-alt" aria-hidden="true"></i>
                  <span>Secure Upload</span>
                </div>
                <div className="feature-item">
                  <i className="fas fa-robot" aria-hidden="true"></i>
                  <span>AI Analysis</span>
                </div>
                <div className="feature-item">
                  <i className="fas fa-check-circle" aria-hidden="true"></i>
                  <span>Compliance Ready</span>
                </div>
              </div>
            </div>
            <input 
              type="file" 
              multiple 
              accept=".pdf,.doc,.docx" 
              onChange={handleFileUpload}
              className="file-input"
              id="file-upload"
              aria-describedby="upload-description"
            />
            <label htmlFor="file-upload" className="btn btn-primary upload-button">
              <i className="fas fa-plus" aria-hidden="true"></i>
              Choose Files
            </label>
          </div>

          {files.length > 0 && (
            <div className="files-section">
              <div className="files-header">
                <h3 className="files-title">
                  <i className="fas fa-file-alt" aria-hidden="true"></i>
                  Uploaded Files ({files.length})
                </h3>
                <button 
                  className="btn btn-outline btn-sm"
                  onClick={clearAllFiles}
                  aria-label="Clear all files"
                >
                  <i className="fas fa-trash-alt" aria-hidden="true"></i>
                  Clear All
                </button>
              </div>
              
              <div className="files-grid">
                {files.map((file) => (
                  <div key={file.id} className="file-card">
                    <div className="file-header">
                      <div className="file-icon-wrapper">
                        <i className={getFileIcon(file.name)} aria-hidden="true"></i>
                      </div>
                      <button 
                        className="file-remove"
                        onClick={() => removeFile(file.id)}
                        aria-label={`Remove ${file.name}`}
                      >
                        <i className="fas fa-times" aria-hidden="true"></i>
                      </button>
                    </div>
                    
                    <div className="file-content">
                      <div className="file-name" title={file.name}>{file.name}</div>
                      <div className="file-meta">
                        <span className="file-size">{formatFileSize(file.size)}</span>
                        <span className="file-date">
                          {new Date(file.uploadedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="file-status">
                      <div className="status-indicator ready">
                        <i className="fas fa-check-circle" aria-hidden="true"></i>
                        <span>Ready</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="files-actions">
                <div className="action-info">
                  <i className="fas fa-info-circle" aria-hidden="true"></i>
                  <span>Files will be processed using AI to extract requirements and generate test cases</span>
                </div>
                <div className="action-buttons">
                  <button className="btn btn-outline">
                    <i className="fas fa-eye" aria-hidden="true"></i>
                    Preview
                  </button>
                  <button className="btn btn-primary">
                    <i className="fas fa-cogs" aria-hidden="true"></i>
                    Process Files
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}