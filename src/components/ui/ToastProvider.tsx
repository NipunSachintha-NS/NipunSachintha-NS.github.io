import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { FaCircleCheck, FaCircleExclamation, FaCircleInfo } from 'react-icons/fa6'
import { cn } from '../../lib/cn'
import { ToastContext, type ToastTone } from '../../lib/toast-context'

type Toast = { id: number; message: string; tone: ToastTone }

const icons = { success: FaCircleCheck, error: FaCircleExclamation, info: FaCircleInfo }

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextId = useRef(0)

  const notify = useCallback((message: string, tone: ToastTone = 'success') => {
    const id = ++nextId.current
    setToasts((current) => [...current, { id, message, tone }])
    window.setTimeout(() => setToasts((current) => current.filter((t) => t.id !== id)), 4000)
  }, [])

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((toast) => {
          const Icon = icons[toast.tone]
          return (
            <div
              key={toast.id}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-white/10 bg-panel/95 px-4 py-3 text-sm font-semibold shadow-xl backdrop-blur"
            >
              <Icon
                aria-hidden
                className={cn(
                  'shrink-0 text-base',
                  toast.tone === 'success' && 'text-emerald-400',
                  toast.tone === 'error' && 'text-rose-400',
                  toast.tone === 'info' && 'text-main',
                )}
              />
              {toast.message}
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
