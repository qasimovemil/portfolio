import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { Suspense } from 'react'
import { motion } from 'framer-motion'
import { router } from './router'
import { queryClient } from '../shared/lib/queryClient'

// Loading Component
function AppLoader() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-emerald-950/20 flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-4 border-emerald-400/30 border-t-emerald-400 rounded-full"
      />
    </div>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<AppLoader />}>
        <RouterProvider router={router} />
      </Suspense>
    </QueryClientProvider>
  )
}

export default App
