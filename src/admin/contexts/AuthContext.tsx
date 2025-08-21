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
        // For now, check localStorage for demo purposes
        // In production, this would check with PHP backend
        const storedUser = localStorage.getItem('admin_user')
        if (storedUser) {
          setUser(JSON.parse(storedUser))
        }
      } catch (error) {
        console.error('Session check failed:', error)
      } finally {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [])

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true)
      
      // For demo purposes, hardcoded admin credentials
      // In production, this would call PHP API
      if (username === 'admin' && password === 'admin123') {
        const userData: User = {
          id: 1,
          username: 'admin',
          email: 'admin@littlebeedaycare.co.za',
          full_name: 'Administrator',
          role: 'super_admin'
        }
        
        setUser(userData)
        localStorage.setItem('admin_user', JSON.stringify(userData))
        return true
      }
      
      return false
    } catch (error) {
      console.error('Login failed:', error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('admin_user')
    // In production, this would also call PHP API to destroy session
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
