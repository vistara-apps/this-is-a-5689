import React from 'react'
import { useApp } from '../context/AppContext'
import { ExternalLink, Clock, Layers } from 'lucide-react'

const ProjectCard = ({ project, onClick }) => {
  const { getProjectScenes, getProjectAssets } = useApp()
  
  const scenes = getProjectScenes(project.projectId)
  const assets = getProjectAssets(project.projectId)
  const latestScene = scenes.sort((a, b) => new Date(b.deployedAt) - new Date(a.deployedAt))[0]

  return (
    <div
      onClick={onClick}
      className="card p-6 cursor-pointer hover:shadow-modal transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold">{project.projectName}</h3>
        <div className="flex items-center space-x-2 text-muted">
          <Layers size={16} />
          <span className="text-sm">{scenes.length}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Assets</span>
          <span>{assets.length} files</span>
        </div>
        
        {latestScene && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Latest Deployment</span>
            <div className="flex items-center space-x-2">
              <span>{latestScene.version}</span>
              <a
                href={latestScene.hostingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}

        <div className="flex items-center text-sm text-muted pt-2 border-t border-gray-700">
          <Clock size={14} className="mr-2" />
          <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard