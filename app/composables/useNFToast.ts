// composables/useNFToast.ts
export interface NFToast {
  id: string
  title: string
  message?: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

export const useNFToast = () => {
  // State global untuk menyimpan list toast
  const toasts = useState<NFToast[]>('nf-toasts', () => [])

  const add = (toast: Omit<NFToast, 'id'>) => {
    // Generate ID unik
    const id = Date.now().toString() + Math.random().toString().substring(2, 9)
    const finalDuration = toast.duration ?? 3000 // Default 3 detik

    const newToast: NFToast = {
      id,
      ...toast,
      duration: finalDuration
    }

    toasts.value.push(newToast)

    // Auto remove
    if (finalDuration > 0) {
      setTimeout(() => {
        remove(id)
      }, finalDuration)
    }
  }

  const remove = (id: string) => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    toasts,
    remove,
    success: (title: string, message?: string) => add({ title, message, type: 'success' }),
    error: (title: string, message?: string) => add({ title, message, type: 'error' }),
    warning: (title: string, message?: string) => add({ title, message, type: 'warning' }),
    info: (title: string, message?: string) => add({ title, message, type: 'info' })
  }
}