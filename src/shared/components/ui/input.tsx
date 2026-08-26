import type { InputHTMLAttributes } from 'react'

import { cn } from '#/core/lib/utils'

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'flex h-9 w-full rounded-t-sm border-b border-[#50434e] bg-[#2f282e] px-3 py-1.5 text-sm text-[#eddfe7] outline-none transition-colors placeholder:text-[#d4c1ce]/70 focus:border-[#6deee0] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
