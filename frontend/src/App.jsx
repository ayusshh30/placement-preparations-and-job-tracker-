import { useEffect, useState } from 'react'
import './App.css'


function App() {
  const [backendStatus, setBackendStatus] = useState('Checking...')

useEffect(() => {
  fetch('http://localhost:8080/api/health')
    .then((response) => {
      if (!response.ok) throw new Error('API request failed')
      return response.text()
    })
    .then(() => setBackendStatus('Connected'))
    .catch(() => setBackendStatus('Unavailable'))
}, [])
  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-logo">P</div>
          <h2>PlaceTrack</h2>
        </div>

        <div className="sidebar-menu">
          <p className="menu-heading">MENU</p>

          <a href="#" className="nav-link active">
            <span>▦</span> Dashboard
          </a>

          <a href="#" className="nav-link">
            <span>⌘</span> DSA Tracker
          </a>

          <a href="#" className="nav-link">
            <span>▤</span> Job Applications
          </a>

          <a href="#" className="nav-link">
            <span>◎</span> Interview Prep
          </a>

          <a href="#" className="nav-link">
            <span>▣</span> My Resumes
          </a>
        </div>

        <div className="sidebar-bottom">
          <p className="menu-heading">ACCOUNT</p>
          <a href="#" className="nav-link">
            <span>⚙</span> Settings
          </a>
        </div>

        <div className="profile">
          <div className="profile-avatar">U</div>
          <div>
            <h4>My Profile</h4>
            <p>Student Account</p>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Top Header */}
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Track your placement preparation journey.</p>
          </div>

          <div className="topbar-right">
            <span>Backend: {backendStatus}</span>
            <span className="notification">♧</span>
            <div className="top-avatar">U</div>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <p className="welcome-label">YOUR PLACEMENT JOURNEY</p>
            <h1>Welcome back! 👋</h1>
            <p>
              Stay consistent, keep learning, and get closer to your dream job.
            </p>
          </div>

          <div className="welcome-icon">🎯</div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">⌘</div>
            <p>Problems Solved</p>
            <h2>0</h2>
            <span>Start your DSA journey</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">▤</div>
            <p>Applications</p>
            <h2>0</h2>
            <span>Track your job applications</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">◎</div>
            <p>Interviews</p>
            <h2>0</h2>
            <span>Prepare for opportunities</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">◷</div>
            <p>Preparation Progress</p>
            <h2>0%</h2>
            <span>Your journey starts here</span>
          </div>

        </section>

        {/* Lower Dashboard */}
        <section className="dashboard-grid">

          <div className="dashboard-card">
            <div className="card-heading">
              <div>
                <h3>DSA Progress</h3>
                <p>Your problem-solving activity</p>
              </div>
              <span className="card-badge">Overview</span>
            </div>

            <div className="empty-state">
              <div className="empty-icon">⌘</div>
              <h4>No problems tracked yet</h4>
              <p>Start solving problems and track your progress here.</p>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-heading">
              <div>
                <h3>Job Applications</h3>
                <p>Your application activity</p>
              </div>
              <span className="card-badge">Overview</span>
            </div>

            <div className="empty-state">
              <div className="empty-icon">▤</div>
              <h4>No applications yet</h4>
              <p>Add your first job application to get started.</p>
            </div>
          </div>

        </section>

        {/* Recent Activity */}
        <section className="dashboard-card recent-activity">
          <div className="card-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Your latest placement preparation updates</p>
            </div>
          </div>

          <div className="activity-empty">
            No recent activity to display.
          </div>
        </section>

        <footer className="footer">
          PlaceTrack © 2026. Built for your placement journey.
        </footer>

      </main>
    </div>
  )
}

export default App
