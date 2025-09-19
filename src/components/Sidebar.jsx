import React from 'react'
import { useApp } from '../context/AppContext'
import { FolderOpen, Layers, Upload, Settings, Home } from 'lucide-react'

const Sidebar = () => {
  const { activeView, setActiveView, projects, selectedProject } = useApp()

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'project', label: 'Projects', icon: FolderOpen },
    { id: 'assets', label: 'Assets', icon: Upload },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <div className="w-64 bg-surface border-r border-gray-700 flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-accent">AR Deploy Hub</h1>
        <p className="text-sm text-muted">Deploy AR scenes seamlessly</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                onClick={() => setActiveView(id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                  activeView === id
                    ? 'bg-primary text-white'
                    : 'text-muted hover:text-text hover:bg-bg'
                }`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Project List */}
        {projects.length > 0 && (
          <div className="mt-8">
            <h3 className="text-sm font-medium text-muted mb-3">Recent Projects</h3>
            <ul className="space-y-1">
              {projects.slice(0, 5).map(project => (
                <li key={project.projectId}>
                  <button
                    onClick={() => {
                      setActiveView('project')
                      // This would set the selected project in a real app
                    }}
                    className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                      selectedProject?.projectId === project.projectId
                        ? 'bg-accent/20 text-accent'
                        : 'text-muted hover:text-text hover:bg-bg'
                    }`}
                  >
                    <div className="truncate">{project.projectName}</div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </div>
  )
}

export default Sidebar