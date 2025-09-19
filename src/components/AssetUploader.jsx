import React, { useState, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import { X, Upload, File, CheckCircle, AlertCircle } from 'lucide-react'

const AssetUploader = ({ projectId, onClose }) => {
  const { uploadAsset } = useApp()
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})

  const handleDrag = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files).map(file => ({
        file,
        id: Date.now() + Math.random(),
        status: 'pending',
        progress: 0
      }))
      setFiles(prev => [...prev, ...newFiles])
    }
  }, [])

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files).map(file => ({
        file,
        id: Date.now() + Math.random(),
        status: 'pending',
        progress: 0
      }))
      setFiles(prev => [...prev, ...newFiles])
    }
  }

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
  }

  const getAssetType = (file) => {
    const extension = file.name.split('.').pop().toLowerCase()
    
    if (['glb', 'gltf', 'obj', 'fbx'].includes(extension)) return '3D Model'
    if (['jpg', 'jpeg', 'png', 'hdr', 'exr'].includes(extension)) return 'Texture'
    if (['mp3', 'wav', 'ogg'].includes(extension)) return 'Audio'
    if (['mp4', 'webm'].includes(extension)) return 'Animation'
    
    return 'Unknown'
  }

  const formatFileSize = (bytes) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  const uploadFiles = async () => {
    setUploading(true)
    
    for (const fileObj of files) {
      if (fileObj.status !== 'pending') continue
      
      // Update status to uploading
      setFiles(prev => prev.map(f => 
        f.id === fileObj.id 
          ? { ...f, status: 'uploading' }
          : f
      ))
      
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100))
        setUploadProgress(prev => ({ ...prev, [fileObj.id]: progress }))
      }
      
      // Create asset record
      const assetData = {
        projectId,
        assetName: fileObj.file.name,
        assetType: getAssetType(fileObj.file),
        storageUrl: `https://assets.ardeploy.dev/${projectId}/${fileObj.file.name}`
      }
      
      uploadAsset(assetData)
      
      // Update status to completed
      setFiles(prev => prev.map(f => 
        f.id === fileObj.id 
          ? { ...f, status: 'completed' }
          : f
      ))
    }
    
    setUploading(false)
    
    // Auto-close after successful upload
    setTimeout(() => {
      onClose()
    }, 1500)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-2xl mx-4 shadow-modal max-h-[80vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Upload Assets</h2>
          <button
            onClick={onClose}
            className="text-muted hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drop Zone */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive
              ? 'border-primary bg-primary/10'
              : 'border-gray-600 hover:border-gray-500'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto mb-4 text-muted" size={48} />
          <p className="text-lg font-medium mb-2">Drop files here or click to browse</p>
          <p className="text-sm text-muted mb-4">
            Supports: .glb, .gltf, .obj, .jpg, .png, .hdr, .mp3, .wav
          </p>
          <input
            type="file"
            multiple
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
            accept=".glb,.gltf,.obj,.fbx,.jpg,.jpeg,.png,.hdr,.exr,.mp3,.wav,.ogg,.mp4,.webm"
          />
          <label htmlFor="file-upload" className="btn-primary cursor-pointer">
            Browse Files
          </label>
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="mt-6 flex-1 overflow-y-auto">
            <h3 className="font-medium mb-3">Files to Upload ({files.length})</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {files.map((fileObj) => (
                <div key={fileObj.id} className="flex items-center space-x-3 p-3 bg-bg rounded-lg">
                  <File size={20} className="text-muted" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{fileObj.file.name}</div>
                    <div className="text-sm text-muted">
                      {getAssetType(fileObj.file)} • {formatFileSize(fileObj.file.size)}
                    </div>
                    
                    {fileObj.status === 'uploading' && (
                      <div className="mt-1">
                        <div className="bg-gray-700 rounded-full h-1.5">
                          <div 
                            className="bg-primary h-1.5 rounded-full transition-all"
                            style={{ width: `${uploadProgress[fileObj.id] || 0}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {fileObj.status === 'completed' && (
                      <CheckCircle size={16} className="text-green-400" />
                    )}
                    {fileObj.status === 'uploading' && (
                      <div className="text-sm text-muted">
                        {uploadProgress[fileObj.id] || 0}%
                      </div>
                    )}
                    {fileObj.status === 'pending' && (
                      <button
                        onClick={() => removeFile(fileObj.id)}
                        className="text-muted hover:text-red-400"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-700">
          <button
            onClick={onClose}
            disabled={uploading}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={uploadFiles}
            disabled={files.length === 0 || uploading}
            className="btn-primary flex-1 flex items-center justify-center space-x-2"
          >
            {uploading ? (
              <>
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload size={16} />
                <span>Upload {files.length} {files.length === 1 ? 'File' : 'Files'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AssetUploader