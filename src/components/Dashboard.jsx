import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Plus, ExternalLink, Clock, Layers } from 'lucide-react'
import ProjectCard from './ProjectCard'
import CreateProjectModal from './CreateProjectModal'

const Dashboard = () => {
  const { projects, scenes, assets, setActiveView, setSelectedProject } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)

  const recentScenes = scenes.slice(0, 3)
  const totalAssets = assets.length

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: Layers },
    { label: 'Active Scenes', value: scenes.length, icon: ExternalLink },
    { label: 'Assets Stored', value: totalAssets, icon: Clock }
  ]

  return (
    <div className="p-6 h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted mt-2">Manage your AR projects and deployments</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus size={18} />
            <span>New Project</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted text-sm">{label}</p>
                  <p className="text-2xl font-bold mt-1">{value}</p>
                </div>
                <Icon className="text-primary" size={24} />
              </div>
            </div>
          ))}
        </div>

        {/* Recent Projects */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Projects</h2>
            <button
              onClick={() => setActiveView('project')}
              className="text-primary hover:text-primary/80 text-sm font-medium"
            >
              View all →
            </button>
          </div>
          
          {projects.length === 0 ? (
            <div className="card p-8 text-center">
              <Layers className="mx-auto mb-4 text-muted" size={48} />
              <h3 className="text-lg font-medium mb-2">No projects yet</h3>
              <p className="text-muted mb-4">Create your first AR project to get started</p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                Create Project
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => (
                <ProjectCard
                  key={project.projectId}
                  project={project}
                  onClick={() => {
                    setSelectedProject(project)
                    setActiveView('project')
                  }}
                />
              ))}
            </div>
          )}
        </section>

        {/* Recent Deployments */}
        {recentScenes.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Recent Deployments</h2>
            <div className="card">
              <div className="divide-y divide-gray-700">
                {recentScenes.map(scene => (
                  <div key={scene.sceneId} className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{scene.sceneName}</h3>
                      <p className="text-sm text-muted">
                        Version {scene.version} • Deployed {new Date(scene.deployedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                        Live
                      </span>
                      <a
                        href={scene.hostingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <CreateProjectModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  )
}

export default Dashboard