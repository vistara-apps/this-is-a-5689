import React, { useState } from 'react'
import { GitBranch, Clock, User, MoreVertical, Download, RotateCcw } from 'lucide-react'

const VersioningHistory = ({ scene }) => {
  const [isExpanded, setIsExpanded] = useState(true)

  // Mock version history data
  const versions = [
    {
      version: 'v2.1.0',
      commit: 'abc123',
      date: '2024-01-22T10:30:00Z',
      author: 'John Doe',
      message: 'Updated lighting and added new assets',
      isCurrent: true
    },
    {
      version: 'v2.0.1',
      commit: 'def456',
      date: '2024-01-20T15:45:00Z',
      author: 'Jane Smith',
      message: 'Fixed coordinate placement bug'
    },
    {
      version: 'v2.0.0',
      commit: 'ghi789',
      date: '2024-01-18T09:15:00Z',
      author: 'John Doe',
      message: 'Major update with new AR framework'
    },
    {
      version: 'v1.5.2',
      commit: 'jkl012',
      date: '2024-01-15T14:20:00Z',
      author: 'Jane Smith',
      message: 'Performance optimizations'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <GitBranch className="text-primary" size={24} />
            <h3 className="text-lg font-semibold">Version History</h3>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-muted hover:text-text"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </button>
        </div>

        {/* Current Version Info */}
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-primary">{scene.version} (Current)</div>
              <div className="text-sm text-muted">
                Last deployed {new Date(scene.deployedAt).toLocaleDateString()}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                Live
              </span>
            </div>
          </div>
        </div>

        {/* Version List */}
        {isExpanded && (
          <div className="space-y-3">
            {versions.map((version, index) => (
              <div
                key={version.commit}
                className={`p-4 rounded-lg border transition-colors ${
                  version.isCurrent
                    ? 'border-primary/20 bg-primary/5'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-medium">{version.version}</span>
                      <span className="text-xs text-muted font-mono">{version.commit}</span>
                      {version.isCurrent && (
                        <span className="px-2 py-0.5 bg-primary text-white text-xs rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm mb-2">{version.message}</p>
                    
                    <div className="flex items-center space-x-4 text-xs text-muted">
                      <div className="flex items-center space-x-1">
                        <User size={12} />
                        <span>{version.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={12} />
                        <span>{new Date(version.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {!version.isCurrent && (
                      <>
                        <button
                          className="p-2 text-muted hover:text-text hover:bg-bg rounded-md"
                          title="Download this version"
                        >
                          <Download size={14} />
                        </button>
                        <button
                          className="p-2 text-muted hover:text-text hover:bg-bg rounded-md"
                          title="Revert to this version"
                        >
                          <RotateCcw size={14} />
                        </button>
                      </>
                    )}
                    <button className="p-2 text-muted hover:text-text hover:bg-bg rounded-md">
                      <MoreVertical size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Branch Info */}
      <div className="card p-6">
        <h4 className="font-medium mb-4">Branch Information</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted">Current Branch</span>
            <span className="font-mono text-sm">main</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted">Total Commits</span>
            <span className="font-mono text-sm">{versions.length}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted">Last Commit</span>
            <span className="font-mono text-sm">{versions[0].commit}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VersioningHistory