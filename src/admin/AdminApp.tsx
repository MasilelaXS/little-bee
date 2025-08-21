import React, { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import AdminLogin from './components/AdminLogin'
import AdminDashboard from './components/AdminDashboard'
import DataEditor from './components/DataEditor'

// Component that handles routing between admin sections
const AdminContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth()
  const [currentSection, setCurrentSection] = useState<string>('dashboard')

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AdminLogin />
  }

  const renderSection = () => {
    switch (currentSection) {
      case 'data-editor':
        return <DataEditor onBack={() => setCurrentSection('dashboard')} />
      case 'stationery':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Stationery List Editor</h2>
              <p className="text-gray-600 mb-4">Coming Soon</p>
              <button
                onClick={() => setCurrentSection('dashboard')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )
      case 'features':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Features & Content Editor</h2>
              <p className="text-gray-600 mb-4">Coming Soon</p>
              <button
                onClick={() => setCurrentSection('dashboard')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )
      case 'gallery':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Gallery Manager</h2>
              <p className="text-gray-600 mb-4">Coming Soon</p>
              <button
                onClick={() => setCurrentSection('dashboard')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )
      case 'institutions':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Institution Settings</h2>
              <p className="text-gray-600 mb-4">Coming Soon</p>
              <button
                onClick={() => setCurrentSection('dashboard')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )
      case 'documents':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Document Manager</h2>
              <p className="text-gray-600 mb-4">Coming Soon</p>
              <button
                onClick={() => setCurrentSection('dashboard')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )
      case 'settings':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">System Settings</h2>
              <p className="text-gray-600 mb-4">Coming Soon</p>
              <button
                onClick={() => setCurrentSection('dashboard')}
                className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )
      default:
        return <AdminDashboard onNavigate={setCurrentSection} />
    }
  }

  return renderSection()
}

// Main AdminApp component with AuthProvider
const AdminApp: React.FC = () => {
  return (
    <AuthProvider>
      <AdminContent />
    </AuthProvider>
  )
}

export default AdminApp
