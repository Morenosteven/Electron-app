import { ComponentProps, forwardRef } from 'react'
import { twMerge } from 'tailwind-merge'

export const RootLayout = ({ children, className, ...props }: ComponentProps<'main'>) => {
  return (
    <main
      className={twMerge(
        'flex flex-row h-screen text-slate-200 font-body',
        'bg-surface bg-app-gradient bg-fixed',
        className
      )}
      {...props}
    >
      {children}
    </main>
  )
}

export const Sidebar = ({ className, children, ...props }: ComponentProps<'aside'>) => {
  return (
    <aside
      className={twMerge(
        'w-[280px] mt-10 h-[100vh + 10px] overflow-auto',
        'bg-surface/60 backdrop-blur-md shadow-elevated',
        'border border-white/10 rounded-2xl mx-4 p-2',
        className
      )}
      {...props}
    >
      {children}
    </aside>
  )
}

export const Content = forwardRef<HTMLDivElement, ComponentProps<'div'>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={twMerge('flex-1 overflow-auto', 'border-l border-white/10', 'px-4', className)}
      {...props}
    >
      {children}
    </div>
  )
)

Content.displayName = 'Content'
