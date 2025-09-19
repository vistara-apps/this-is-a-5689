import React from 'react'
import { useApp } from '../context/AppContext'
import Sidebar from './Sidebar'
import Header from './Header'
import Dashboard from './Dashboard'
import ProjectView from './ProjectView'
import SceneEditor from './SceneEditor'
import AssetManager from './AssetManager'

const AppShell = () => {
  const { activeView } = useApp()

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'project':
        return <ProjectView />
      case 'scene':
        return <SceneEditor />
      case 'assets':
        return <AssetManager />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-bg text-text">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-hidden">
          {renderMainContent()}
        </main>
      </div>
    </div>
  )
}

export default AppShell