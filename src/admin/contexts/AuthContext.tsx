/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'

interface User {
  id: number
  username: string
  email: string
  full_name: string
  role: 'super_admin' | 'admin' | 'editor'
  institution_id?: number
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const isAuthenticated = user !== null

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      try {
        // Check for stored token
        const token = localStorage.getItem('auth_token')
        if (token) {
          // Verify token with API
          const response = await fetch('/api/auth/me', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
          
          if (response.ok) {
            const data = await response.json()
            if (data.success && data.user) {
              setUser(data.user)
            } else if (data.success && data.data && data.data.user) {
              // Handle nested structure
              setUser(data.data.user)
            } else {
              // Invalid token, remove it
              localStorage.removeItem('auth_token')
              localStorage.removeItem('admin_user')
            }
          } else {
            // Invalid token, remove it
            localStorage.removeItem('auth_token')
            localStorage.removeItem('admin_user')
          }
        }
      } catch (error) {
        console.error('Session check failed:', error)
        // Clean up invalid tokens
        localStorage.removeItem('auth_token')
        localStorage.removeItem('admin_user')
      } finally {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true)
      console.log('🔐 Attempting login with API...')
      
      // Call the real API login endpoint
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password })
      })
      
      console.log('📡 API Response status:', response.status)
      
      if (response.ok) {
        const data = await response.json()
        console.log('📄 API Response data:', data)
        
        if (data.success && data.data) {
          // Check if user and token are in the data object
          const { user, token } = data.data
          if (user && token) {
            console.log('✅ Login successful, setting user data')
            setUser(user)
            // Store both user data and token
            localStorage.setItem('admin_user', JSON.stringify(user))
            localStorage.setItem('auth_token', token)
            return true
          } else {
            console.log('❌ Login failed: Missing user or token in data')
          }
        } else {
          console.log('❌ Login failed: Invalid response format')
        }
      } else {
        console.log('❌ Login failed: HTTP error', response.status)
      }
      
      return false
    } catch (error) {
      console.error('❌ Login failed with error:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      const token = localStorage.getItem('auth_token')
      if (token) {
        // Call API logout endpoint
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
      }
    } catch (error) {
      console.error('Logout API call failed:', error)
    } finally {
      // Always clear local data
      setUser(null)
      localStorage.removeItem('admin_user')
      localStorage.removeItem('auth_token')
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
