import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { X, Globe, ExternalLink, CheckCircle } from 'lucide-react'

const DeploymentInterface = ({ scene, onClose }) => {
  const { deployScene, deploymentStatus } = useApp()
  const [selectedPlatform, setSelectedPlatform] = useState('')
  
  const status = deploymentStatus[scene.sceneId]
  const isDeploying = status?.status === 'deploying'
  const isDeployed = status?.status === 'deployed'

  const platforms = [
    {
      id: 'vercel',
      name: 'Vercel',
      logo: '▲',
      description: 'Fast deployment with global edge network'
    },
    {
      id: 'netlify',
      name: 'Netlify',
      logo: '◆',
      description: 'Instant deployment with continuous integration'
    }
  ]

  const handleDeploy = () => {
    if (!selectedPlatform) return
    deployScene(scene.sceneId, selectedPlatform)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-lg mx-4 shadow-modal">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">Deploy Scene</h2>
            <p className="text-muted text-sm">{scene.sceneName} • {scene.version}</p>
          </div>
          <button
            onClick={onClose}
            className="text-muted hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        {isDeployed ? (
          <div className="text-center py-8">
            <CheckCircle className="mx-auto mb-4 text-green-400" size={48} />
            <h3 className="text-lg font-medium mb-2">Deployment Successful!</h3>
            <p className="text-muted mb-6">Your AR scene is now live</p>
            <div className="space-y-4">
              <div className="bg-bg rounded-md p-3">
                <div className="text-sm text-muted mb-1">Deployment URL</div>
                <div className="font-mono text-sm break-all">{status.url}</div>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  Close
                </button>
                <a
                  href={status.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 flex items-center justify-center space-x-2"
                >
                  <ExternalLink size={16} />
                  <span>View Live</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <>
            {isDeploying ? (
              <div className="text-center py-8">
                <div className="animate-spin mx-auto mb-4 w-8 h-8 border-2 border-primary border-t-transparent rounded-full"></div>
                <h3 className="text-lg font-medium mb-2">Deploying to {status.platform}</h3>
                <p className="text-muted">This may take a few moments...</p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Choose Platform</h3>
                  <div className="space-y-3">
                    {platforms.map(platform => (
                      <label
                        key={platform.id}
                        className={`block p-4 rounded-lg border cursor-pointer transition-colors ${
                          selectedPlatform === platform.id
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <input
                          type="radio"
                          name="platform"
                          value={platform.id}
                          checked={selectedPlatform === platform.id}
                          onChange={(e) => setSelectedPlatform(e.target.value)}
                          className="sr-only"
                        />
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{platform.logo}</div>
                          <div>
                            <div className="font-medium">{platform.name}</div>
                            <div className="text-sm text-muted">{platform.description}</div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={onClose}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeploy}
                    disabled={!selectedPlatform}
                    className="btn-primary flex-1 flex items-center justify-center space-x-2"
                  >
                    <Globe size={16} />
                    <span>Deploy</span>
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default DeploymentInterface