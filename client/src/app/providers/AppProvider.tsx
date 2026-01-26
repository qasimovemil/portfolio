import { Suspense, memo } from 'react'
import { motion } from 'framer-motion'

// Optimized loading spinner
const LoadingSpinner = memo(() => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-black to-emerald-950/20">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      className="w-12 h-12 border-4 border-emerald-400/30 border-t-emerald-400 rounded-full"
    />
  </div>
))

LoadingSpinner.displayName = 'LoadingSpinner'

interface AppProviderProps {
  children: React.ReactNode
}

export const AppProvider = memo(function AppProvider({ children }: AppProviderProps) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      {/* Buraya theme provider, auth provider və s. əlavə edə bilərsiniz */}
      {children}
    </Suspense>
  )
})
