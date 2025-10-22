import { selectedNoteAtom } from '@renderer/store'
import { useAtomValue } from 'jotai'
import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export const FloatingNoteTitle = ({ className, ...props }: ComponentProps<'div'>) => {
  const selectedNote = useAtomValue(selectedNoteAtom)

  if (!selectedNote) return null

  return (
    <div className={twMerge('flex justify-center', className)} {...props}>
      <span className="px-4 py-1 rounded-xl text-xl font-semibold text-slate-100 bg-white/5 border border-white/10 shadow-elevated">
        <span className="text-brand-300">#</span> {selectedNote.title}
      </span>
    </div>
  )
}
