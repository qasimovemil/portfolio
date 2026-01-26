import { QueryClient } from '@tanstack/react-query'

// Optimized QueryClient configuration
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache strategy
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (former cacheTime)
      
      // Retry strategy
      retry: 1,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      
      // Fetch strategy
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      refetchOnMount: false,
      
      // Network optimization
      structuralSharing: true,
      networkMode: 'online',
    },
    
    mutations: {
      // Mutation retry strategy
      retry: 1,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      networkMode: 'online',
    },
  },
})

// Query keys for type-safe querying
export const queryKeys = {
  // User queries
  users: {
    all: ['users'] as const,
    list: () => [...queryKeys.users.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.users.all, 'detail', id] as const,
    profile: () => [...queryKeys.users.all, 'profile'] as const,
  },
  
  // Product queries
  products: {
    all: ['products'] as const,
    list: () => [...queryKeys.products.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.products.all, 'detail', id] as const,
    featured: () => [...queryKeys.products.all, 'featured'] as const,
  },
  
  // Dashboard queries
  dashboard: {
    all: ['dashboard'] as const,
    stats: () => [...queryKeys.dashboard.all, 'stats'] as const,
    analytics: () => [...queryKeys.dashboard.all, 'analytics'] as const,
  },
  
  // Auth queries
  auth: {
    all: ['auth'] as const,
    profile: () => [...queryKeys.auth.all, 'profile'] as const,
    status: () => [...queryKeys.auth.all, 'status'] as const,
  },
} as const
