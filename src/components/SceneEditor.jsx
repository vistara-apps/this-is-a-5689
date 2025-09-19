import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Save, ArrowLeft, MapPin, Settings, Eye, Globe } from 'lucide-react'
import CoordinateInput from './CoordinateInput'
import VersioningHistory from './VersioningHistory'

const SceneEditor = () => {
  const { selectedScene, setActiveView, scenes, setScenes } = useApp()
  const [activeTab, setActiveTab] = useState('coordinates')
  const [hasChanges, setHasChanges] = useState(false)

  if (!selectedScene) {
    return (
      <div className="p-6 h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">No Scene Selected</h2>
          <p className="text-muted">Select a scene to edit from the project view</p>
          <button
            onClick={() => setActiveView('project')}
            className="btn-primary mt-4"
          >
            Back to Project
          </button>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'coordinates', label: 'Coordinates', icon: MapPin },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'versions', label: 'Versions', icon: Globe }
  ]

  const handleSave = () => {
    // Save logic would go here
    setHasChanges(false)
    console.log('Scene saved:', selectedScene)
  }

  const handleCoordinateChange = (coordinates) => {
    setScenes(prev => prev.map(scene =>
      scene.sceneId === selectedScene.sceneId
        ? {
            ...scene,
            configuration: {
              ...scene.configuration,
              coordinates
            }
          }
        : scene
    ))
    setHasChanges(true)
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-surface border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setActiveView('project')}
              className="text-muted hover:text-text"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-semibold">{selectedScene.sceneName}</h1>
              <p className="text-sm text-muted">{selectedScene.version}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="btn-secondary flex items-center space-x-2">
              <Eye size={16} />
              <span>Preview</span>
            </button>
            <button
              onClick={handleSave}
              disabled={!hasChanges}
              className="btn-primary flex items-center space-x-2"
            >
              <Save size={16} />
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-6 mt-4">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                activeTab === id
                  ? 'bg-primary text-white'
                  : 'text-muted hover:text-text hover:bg-bg'
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {activeTab === 'coordinates' && (
            <CoordinateInput
              coordinates={selectedScene.configuration?.coordinates}
              onChange={handleCoordinateChange}
            />
          )}
          
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4">Scene Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Lighting</label>
                    <select className="input w-full max-w-xs">
                      <option value="ambient">Ambient</option>
                      <option value="directional">Directional</option>
                      <option value="point">Point</option>
                      <option value="spot">Spot</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Render Quality</label>
                    <select className="input w-full max-w-xs">
                      <option value="low">Low (Mobile Optimized)</option>
                      <option value="medium">Medium</option>
                      <option value="high">High (Desktop)</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Enable auto-scaling</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4">Performance</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Max Render Distance</label>
                    <input type="number" className="input w-full max-w-xs" placeholder="100" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">LOD Levels</label>
                    <input type="number" className="input w-full max-w-xs" placeholder="3" />
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'versions' && (
            <VersioningHistory scene={selectedScene} />
          )}
        </div>
      </div>
    </div>
  )
}

export default SceneEditor