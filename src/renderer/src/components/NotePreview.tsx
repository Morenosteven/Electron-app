import { formatDateFromMs } from '@renderer/utils'
import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export type NotePreviewProps = {
  title: string
  content?: string
  lastEditTime: number
  isActive?: boolean
} & ComponentProps<'div'>

export const NotePreview = ({
  title,
  content,
  lastEditTime,
  isActive = false,
  className,
  ...props
}: NotePreviewProps) => {
  const date = formatDateFromMs(lastEditTime)

  return (
    <div
      className={twMerge(
        'cursor-pointer px-4 py-3 rounded-2xl transition-all duration-200',
        'card-surface hover:bg-white/10',
        isActive && 'ring-2 ring-brand-500/60',
        className
      )}
      {...props}
    >
      <h3
        className={twMerge('mb-1 font-semibold truncate text-slate-100', isActive && 'text-brand-300')}
      >
        {title}
      </h3>
      <span className="inline-block w-full mb-2 text-xs font-light text-slate-400">{date}</span>
    </div>
  )
}
