import React from 'react'
import { useApp } from '../context/AppContext'
import { ExternalLink, Play, Globe, Clock, GitBranch } from 'lucide-react'
import { clsx } from 'clsx'

const SceneCard = ({ scene, onEdit, onDeploy }) => {
  const { deploymentStatus } = useApp()
  const status = deploymentStatus[scene.sceneId]
  
  const isDeploying = status?.status === 'deploying'
  const isDeployed = scene.hostingUrl && !isDeploying

  return (
    <div className="card p-6 hover:shadow-modal transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold mb-1">{scene.sceneName}</h3>
          <div className="flex items-center space-x-2 text-sm text-muted">
            <GitBranch size={14} />
            <span>{scene.version}</span>
          </div>
        </div>
        
        <div className={clsx(
          "px-2 py-1 rounded-full text-xs font-medium",
          isDeploying && "bg-yellow-500/20 text-yellow-400",
          isDeployed && "bg-green-500/20 text-green-400",
          !isDeployed && !isDeploying && "bg-gray-500/20 text-gray-400"
        )}>
          {isDeploying ? 'Deploying...' : isDeployed ? 'Live' : 'Draft'}
        </div>
      </div>

      {/* Scene Details */}
      <div className="space-y-2 mb-4">
        {scene.configuration?.coordinates && (
          <div className="flex items-center text-sm text-muted">
            <Globe size={14} className="mr-2" />
            <span>
              {scene.configuration.coordinates.lat.toFixed(4)}, {scene.configuration.coordinates.lng.toFixed(4)}
            </span>
          </div>
        )}
        
        <div className="flex items-center text-sm text-muted">
          <Clock size={14} className="mr-2" />
          <span>Updated {new Date(scene.deployedAt).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-2">
        <button
          onClick={onEdit}
          className="btn-secondary flex-1 flex items-center justify-center space-x-2"
        >
          <Play size={16} />
          <span>Edit</span>
        </button>
        
        {isDeployed ? (
          <a
            href={scene.hostingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex items-center justify-center px-3"
          >
            <ExternalLink size={16} />
          </a>
        ) : (
          <button
            onClick={onDeploy}
            disabled={isDeploying}
            className="btn-primary flex items-center justify-center px-3"
          >
            <Globe size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

export default SceneCard