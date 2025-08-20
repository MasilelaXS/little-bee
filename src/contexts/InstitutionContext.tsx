/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export type Institution = 'daycare' | 'memis'

interface InstitutionContextType {
  activeInstitution: Institution
  setActiveInstitution: (institution: Institution) => void
}

const InstitutionContext = createContext<InstitutionContextType | undefined>(undefined)

export const useInstitution = () => {
  const context = useContext(InstitutionContext)
  if (!context) {
    throw new Error('useInstitution must be used within an InstitutionProvider')
  }
  return context
}

interface InstitutionProviderProps {
  children: ReactNode
}

export const InstitutionProvider: React.FC<InstitutionProviderProps> = ({ children }) => {
  const [activeInstitution, setActiveInstitution] = useState<Institution>('daycare')

  return (
    <InstitutionContext.Provider value={{ activeInstitution, setActiveInstitution }}>
      {children}
    </InstitutionContext.Provider>
  )
}
