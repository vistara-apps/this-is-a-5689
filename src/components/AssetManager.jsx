import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Upload, File, Image, Box, Search, Filter, ArrowLeft } from 'lucide-react'
import AssetUploader from './AssetUploader'

const AssetManager = () => {
  const { selectedProject, assets, getProjectAssets, setActiveView } = useApp()
  const [showUploader, setShowUploader] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  if (!selectedProject) {
    return (
      <div className="p-6 h-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">No Project Selected</h2>
          <p className="text-muted">Select a project to manage assets</p>
          <button
            onClick={() => setActiveView('dashboard')}
            className="btn-primary mt-4"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const projectAssets = getProjectAssets(selectedProject.projectId)
  const filteredAssets = projectAssets.filter(asset => {
    const matchesSearch = asset.assetName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || asset.assetType.toLowerCase().includes(filterType.toLowerCase())
    return matchesSearch && matchesFilter
  })

  const assetTypes = ['all', '3D Model', 'Texture', 'Audio', 'Animation']

  const getAssetIcon = (type) => {
    switch (type.toLowerCase()) {
      case '3d model':
        return <Box size={20} />
      case 'texture':
      case 'image':
        return <Image size={20} />
      default:
        return <File size={20} />
    }
  }

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown size'
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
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
              <h1 className="text-xl font-semibold">Asset Manager</h1>
              <p className="text-sm text-muted">{selectedProject.projectName}</p>
            </div>
          </div>
          
          <button
            onClick={() => setShowUploader(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Upload size={16} />
            <span>Upload Assets</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center space-x-4 mt-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={16} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
              placeholder="Search assets..."
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter size={16} className="text-muted" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input"
            >
              {assetTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="card p-4">
              <div className="text-2xl font-bold text-primary">{projectAssets.length}</div>
              <div className="text-sm text-muted">Total Assets</div>
            </div>
            <div className="card p-4">
              <div className="text-2xl font-bold text-accent">
                {projectAssets.filter(a => a.assetType === '3D Model').length}
              </div>
              <div className="text-sm text-muted">3D Models</div>
            </div>
            <div className="card p-4">
              <div className="text-2xl font-bold text-yellow-400">
                {projectAssets.filter(a => a.assetType === 'Texture').length}
              </div>
              <div className="text-sm text-muted">Textures</div>
            </div>
            <div className="card p-4">
              <div className="text-2xl font-bold text-green-400">
                {Math.round(projectAssets.length * 2.5 * 10) / 10} MB
              </div>
              <div className="text-sm text-muted">Total Size</div>
            </div>
          </div>

          {/* Asset Grid */}
          {filteredAssets.length === 0 ? (
            <div className="card p-8 text-center">
              <Upload className="mx-auto mb-4 text-muted" size={48} />
              <h3 className="text-lg font-medium mb-2">
                {projectAssets.length === 0 ? 'No assets uploaded' : 'No assets match your search'}
              </h3>
              <p className="text-muted mb-4">
                {projectAssets.length === 0 
                  ? 'Upload your first asset to get started'
                  : 'Try adjusting your search or filter criteria'
                }
              </p>
              {projectAssets.length === 0 && (
                <button
                  onClick={() => setShowUploader(true)}
                  className="btn-primary"
                >
                  Upload Assets
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAssets.map(asset => (
                <div key={asset.assetId} className="card p-4 hover:shadow-modal transition-shadow">
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="text-muted">
                      {getAssetIcon(asset.assetType)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium truncate">{asset.assetName}</h3>
                      <p className="text-sm text-muted">{asset.assetType}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Size</span>
                      <span>{formatFileSize(Math.random() * 1024 * 1024 * 5)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Uploaded</span>
                      <span>{new Date(asset.uploadedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 mt-4">
                    <button className="btn-secondary flex-1 text-sm">
                      Preview
                    </button>
                    <button className="btn-primary flex-1 text-sm">
                      Use
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Asset Uploader Modal */}
      {showUploader && (
        <AssetUploader
          projectId={selectedProject.projectId}
          onClose={() => setShowUploader(false)}
        />
      )}
    </div>
  )
}

export default AssetManager