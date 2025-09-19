import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

// Mock data matching the specified data model
const mockData = {
  users: [
    {
      userId: '1',
      email: 'developer@example.com',
      subscriptionTier: 'Pro',
      createdAt: '2024-01-15T00:00:00Z'
    }
  ],
  projects: [
    {
      projectId: '1',
      userId: '1',
      projectName: 'Museum AR Experience',
      createdAt: '2024-01-15T00:00:00Z',
      updatedAt: '2024-01-20T00:00:00Z'
    },
    {
      projectId: '2',
      userId: '1',
      projectName: 'Retail Product Showcase',
      createdAt: '2024-01-18T00:00:00Z',
      updatedAt: '2024-01-22T00:00:00Z'
    }
  ],
  scenes: [
    {
      sceneId: '1',
      projectId: '1',
      sceneName: 'Main Gallery Scene',
      version: 'v1.2.0',
      configuration: {
        coordinates: { lat: 40.7128, lng: -74.0060 },
        assets: ['model1.glb', 'texture1.jpg'],
        lighting: 'ambient'
      },
      hostingUrl: 'https://museum-ar.vercel.app',
      deployedAt: '2024-01-20T00:00:00Z'
    },
    {
      sceneId: '2',
      projectId: '2',
      sceneName: 'Product Demo Scene',
      version: 'v2.1.0',
      configuration: {
        coordinates: { lat: 34.0522, lng: -118.2437 },
        assets: ['product.glb', 'env.hdr'],
        lighting: 'directional'
      },
      hostingUrl: 'https://retail-ar.netlify.app',
      deployedAt: '2024-01-22T00:00:00Z'
    }
  ],
  assets: [
    {
      assetId: '1',
      projectId: '1',
      assetName: 'museum-statue.glb',
      assetType: '3D Model',
      storageUrl: 'https://assets.ardeploy.dev/1/museum-statue.glb',
      uploadedAt: '2024-01-15T00:00:00Z'
    },
    {
      assetId: '2',
      projectId: '1',
      assetName: 'marble-texture.jpg',
      assetType: 'Texture',
      storageUrl: 'https://assets.ardeploy.dev/1/marble-texture.jpg',
      uploadedAt: '2024-01-16T00:00:00Z'
    }
  ]
}

export const AppProvider = ({ children }) => {
  const [currentUser] = useState(mockData.users[0])
  const [projects, setProjects] = useState(mockData.projects)
  const [scenes, setScenes] = useState(mockData.scenes)
  const [assets, setAssets] = useState(mockData.assets)
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedScene, setSelectedScene] = useState(null)
  const [activeView, setActiveView] = useState('dashboard')
  const [deploymentStatus, setDeploymentStatus] = useState({})

  // Helper functions
  const getProjectScenes = (projectId) => {
    return scenes.filter(scene => scene.projectId === projectId)
  }

  const getProjectAssets = (projectId) => {
    return assets.filter(asset => asset.projectId === projectId)
  }

  const createProject = (projectData) => {
    const newProject = {
      projectId: Date.now().toString(),
      userId: currentUser.userId,
      ...projectData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }

  const createScene = (sceneData) => {
    const newScene = {
      sceneId: Date.now().toString(),
      ...sceneData,
      deployedAt: new Date().toISOString()
    }
    setScenes(prev => [...prev, newScene])
    return newScene
  }

  const deployScene = async (sceneId, platform) => {
    setDeploymentStatus(prev => ({
      ...prev,
      [sceneId]: { status: 'deploying', platform }
    }))

    // Simulate deployment process
    setTimeout(() => {
      const deploymentUrl = `https://${selectedProject?.projectName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.${platform}.app`
      
      setScenes(prev => prev.map(scene => 
        scene.sceneId === sceneId 
          ? { ...scene, hostingUrl: deploymentUrl, deployedAt: new Date().toISOString() }
          : scene
      ))
      
      setDeploymentStatus(prev => ({
        ...prev,
        [sceneId]: { status: 'deployed', platform, url: deploymentUrl }
      }))
    }, 3000)
  }

  const uploadAsset = (assetData) => {
    const newAsset = {
      assetId: Date.now().toString(),
      ...assetData,
      uploadedAt: new Date().toISOString()
    }
    setAssets(prev => [...prev, newAsset])
    return newAsset
  }

  const value = {
    currentUser,
    projects,
    scenes,
    assets,
    selectedProject,
    selectedScene,
    activeView,
    deploymentStatus,
    setSelectedProject,
    setSelectedScene,
    setActiveView,
    getProjectScenes,
    getProjectAssets,
    createProject,
    createScene,
    deployScene,
    uploadAsset
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}