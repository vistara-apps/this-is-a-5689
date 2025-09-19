import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, Play, ExternalLink, Settings, Upload } from 'lucide-react'
import SceneCard from './SceneCard'
import CreateSceneModal from './CreateSceneModal'
import DeploymentInterface from './DeploymentInterface'

const ProjectView = () => {
  const { 
    selectedProject, 
    setSelectedProject, 
    projects, 
    getProjectScenes, 
    getProjectAssets,
    setActiveView,
    setSelectedScene
  } = useApp()
  
  const [showCreateScene, setShowCreateScene] = useState(false)
  const [showDeployment, setShowDeployment] = useState(false)
  const [selectedSceneForDeploy, setSelectedSceneForDeploy] = useState(null)

  // If no project is selected, show project selection
  if (!selectedProject) {
    return (
      <div className="p-6 h-full overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Select a Project</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <div
                key={project.projectId}
                onClick={() => setSelectedProject(project)}
                className="card p-6 cursor-pointer hover:shadow-modal transition-shadow"
              >
                <h3 className="text-lg font-semibold mb-2">{project.projectName}</h3>
                <p className="text-muted text-sm">
                  Created {new Date(project.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const scenes = getProjectScenes(selectedProject.projectId)
  const assets = getProjectAssets(selectedProject.projectId)

  const handleDeployScene = (scene) => {
    setSelectedSceneForDeploy(scene)
    setShowDeployment(true)
  }

  return (
    <div className="p-6 h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">{selectedProject.projectName}</h1>
            <p className="text-muted mt-2">
              Created {new Date(selectedProject.createdAt).toLocaleDateString()} • 
              {scenes.length} scenes • {assets.length} assets
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveView('assets')}
              className="btn-secondary flex items-center space-x-2"
            >
              <Upload size={18} />
              <span>Manage Assets</span>
            </button>
            <button
              onClick={() => setShowCreateScene(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus size={18} />
              <span>New Scene</span>
            </button>
          </div>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-4">
            <div className="text-2xl font-bold text-accent">{scenes.length}</div>
            <div className="text-sm text-muted">Scenes</div>
          </div>
          <div className="card p-4">
            <div className="text-2xl font-bold text-primary">{assets.length}</div>
            <div className="text-sm text-muted">Assets</div>
          </div>
          <div className="card p-4">
            <div className="text-2xl font-bold text-green-400">
              {scenes.filter(s => s.hostingUrl).length}
            </div>
            <div className="text-sm text-muted">Deployed</div>
          </div>
          <div className="card p-4">
            <div className="text-2xl font-bold text-yellow-400">
              {scenes.length - scenes.filter(s => s.hostingUrl).length}
            </div>
            <div className="text-sm text-muted">Draft</div>
          </div>
        </div>

        {/* Scenes */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">AR Scenes</h2>
          </div>
          
          {scenes.length === 0 ? (
            <div className="card p-8 text-center">
              <Play className="mx-auto mb-4 text-muted" size={48} />
              <h3 className="text-lg font-medium mb-2">No scenes yet</h3>
              <p className="text-muted mb-4">Create your first AR scene to get started</p>
              <button
                onClick={() => setShowCreateScene(true)}
                className="btn-primary"
              >
                Create Scene
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scenes.map(scene => (
                <SceneCard
                  key={scene.sceneId}
                  scene={scene}
                  onEdit={() => {
                    setSelectedScene(scene)
                    setActiveView('scene')
                  }}
                  onDeploy={() => handleDeployScene(scene)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Modals */}
      {showCreateScene && (
        <CreateSceneModal 
          projectId={selectedProject.projectId}
          onClose={() => setShowCreateScene(false)} 
        />
      )}
      
      {showDeployment && selectedSceneForDeploy && (
        <DeploymentInterface
          scene={selectedSceneForDeploy}
          onClose={() => {
            setShowDeployment(false)
            setSelectedSceneForDeploy(null)
          }}
        />
      )}
    </div>
  )
}

export default ProjectView