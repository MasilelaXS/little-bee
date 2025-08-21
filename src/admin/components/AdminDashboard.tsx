import React from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Image, 
  FileText,
  Settings,
  LogOut,
  Database
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

interface DashboardCardProps {
  icon: React.ReactNode
  title: string
  description: string
  onClick: () => void
  color: string
}

const DashboardCard: React.FC<DashboardCardProps> = ({ icon, title, description, onClick, color }) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -2 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`${color} rounded-xl p-6 cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl`}
  >
    <div className="flex items-center space-x-4">
      <div className="p-3 bg-white/20 rounded-lg">
        {icon}
      </div>
      <div>
        <h3 className="text-white font-semibold text-lg">{title}</h3>
        <p className="text-white/80 text-sm">{description}</p>
      </div>
    </div>
  </motion.div>
)

interface AdminDashboardProps {
  onNavigate: (section: string) => void
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate }) => {
  const { user, logout } = useAuth()

  const dashboardItems = [
    {
      icon: <Users className="w-6 h-6 text-white" />,
      title: 'Institutions',
      description: 'Manage Little Bee & MEMIS settings',
      section: 'institutions',
      color: 'bg-gradient-to-br from-blue-500 to-blue-600'
    },
    {
      icon: <Database className="w-6 h-6 text-white" />,
      title: 'Data Editor',
      description: 'View and edit all institution data',
      section: 'data-editor',
      color: 'bg-gradient-to-br from-cyan-500 to-cyan-600'
    },
    {
      icon: <BookOpen className="w-6 h-6 text-white" />,
      title: 'Stationery Lists',
      description: 'Manage required supplies and materials',
      section: 'stationery',
      color: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      title: 'Features & Content',
      description: 'Edit hero and about sections',
      section: 'features',
      color: 'bg-gradient-to-br from-amber-500 to-orange-500'
    },
    {
      icon: <Image className="w-6 h-6 text-white" />,
      title: 'Gallery',
      description: 'Manage photos and media',
      section: 'gallery',
      color: 'bg-gradient-to-br from-pink-500 to-rose-500'
    },
    {
      icon: <FileText className="w-6 h-6 text-white" />,
      title: 'Documents',
      description: 'Upload forms and documents',
      section: 'documents',
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <img 
                src="/assets/images/logos/logo-desktop.png" 
                alt="Little Bee" 
                className="h-8 w-auto" 
              />
              <div className="hidden sm:block">
                <h1 className="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500">Little Bee & MEMIS Management</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-900">{user?.full_name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
              <motion.button
                onClick={logout}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.full_name?.split(' ')[0]}!
          </h2>
          <p className="text-gray-600">
            Manage your educational institutions' content and settings from this central dashboard.
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Institutions</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Gallery Images</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
              <div className="p-3 bg-pink-100 rounded-lg">
                <Image className="w-6 h-6 text-pink-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Content Items</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Management Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {dashboardItems.map((item, index) => (
            <motion.div
              key={item.section}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <DashboardCard
                icon={item.icon}
                title={item.title}
                description={item.description}
                onClick={() => onNavigate(item.section)}
                color={item.color}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* System Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8"
        >
          <DashboardCard
            icon={<Settings className="w-6 h-6 text-white" />}
            title="System Settings"
            description="Configure global settings and preferences"
            onClick={() => onNavigate('settings')}
            color="bg-gradient-to-br from-gray-600 to-gray-700"
          />
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard
