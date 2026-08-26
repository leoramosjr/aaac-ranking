import { cva } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import type { VariantProps } from 'class-variance-authority'

import { cn } from '#/core/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[#6deee0]/30 bg-[#2f282e]/70 text-[#6deee0]',
        subtle: 'border-[#50434e] bg-[#2f282e]/60 text-[#d4c1ce]',
        rank: 'border-[#ffaaf7]/30 bg-[#640168]/30 text-[#ffaaf7]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

type BadgeProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof badgeVariants>

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, className }))} {...props} />
  )
}
