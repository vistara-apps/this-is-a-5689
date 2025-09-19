import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { X, MapPin } from 'lucide-react'

const CreateSceneModal = ({ projectId, onClose }) => {
  const { createScene } = useApp()
  const [formData, setFormData] = useState({
    sceneName: '',
    version: 'v1.0.0',
    coordinates: {
      lat: '',
      lng: ''
    },
    lighting: 'ambient'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.sceneName.trim()) return

    const sceneData = {
      projectId,
      sceneName: formData.sceneName,
      version: formData.version,
      configuration: {
        coordinates: {
          lat: parseFloat(formData.coordinates.lat) || 0,
          lng: parseFloat(formData.coordinates.lng) || 0
        },
        assets: [],
        lighting: formData.lighting
      },
      hostingUrl: null
    }

    createScene(sceneData)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-lg mx-4 shadow-modal">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Create New Scene</h2>
          <button
            onClick={onClose}
            className="text-muted hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Scene Name</label>
            <input
              type="text"
              value={formData.sceneName}
              onChange={(e) => setFormData(prev => ({ ...prev, sceneName: e.target.value }))}
              className="input w-full"
              placeholder="Enter scene name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Version</label>
            <input
              type="text"
              value={formData.version}
              onChange={(e) => setFormData(prev => ({ ...prev, version: e.target.value }))}
              className="input w-full"
              placeholder="v1.0.0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 flex items-center space-x-2">
              <MapPin size={16} />
              <span>Coordinates (Optional)</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                step="any"
                value={formData.coordinates.lat}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  coordinates: { ...prev.coordinates, lat: e.target.value }
                }))}
                className="input"
                placeholder="Latitude"
              />
              <input
                type="number"
                step="any"
                value={formData.coordinates.lng}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  coordinates: { ...prev.coordinates, lng: e.target.value }
                }))}
                className="input"
                placeholder="Longitude"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Lighting</label>
            <select
              value={formData.lighting}
              onChange={(e) => setFormData(prev => ({ ...prev, lighting: e.target.value }))}
              className="input w-full"
            >
              <option value="ambient">Ambient</option>
              <option value="directional">Directional</option>
              <option value="point">Point</option>
              <option value="spot">Spot</option>
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Create Scene
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateSceneModal