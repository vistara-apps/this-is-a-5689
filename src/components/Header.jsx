import React from 'react'
import { useApp } from '../context/AppContext'
import { User, Bell, Search } from 'lucide-react'

const Header = () => {
  const { currentUser, selectedProject } = useApp()

  return (
    <header className="h-16 bg-surface border-b border-gray-700 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        {selectedProject && (
          <div>
            <h2 className="text-lg font-semibold">{selectedProject.projectName}</h2>
            <p className="text-sm text-muted">Last updated: {new Date(selectedProject.updatedAt).toLocaleDateString()}</p>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={16} />
          <input
            type="text"
            placeholder="Search projects..."
            className="input pl-10 w-64"
          />
        </div>

        {/* Notifications */}
        <button className="p-2 text-muted hover:text-text">
          <Bell size={20} />
        </button>

        {/* User Menu */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
          <div className="text-sm">
            <div className="font-medium">{currentUser.email}</div>
            <div className="text-muted">{currentUser.subscriptionTier}</div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header