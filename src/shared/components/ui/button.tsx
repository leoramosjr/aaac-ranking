import { cva } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import type { VariantProps } from 'class-variance-authority'

import { cn } from '#/core/lib/utils'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-xs font-bold uppercase tracking-[0.18em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6deee0] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'border border-[#ffaaf7]/20 bg-[#640168] text-white hover:-translate-y-0.5 hover:bg-[#760177] hover:shadow-[0_0_24px_rgba(138,0,142,0.55)]',
        outline:
          'border border-[#6deee0] bg-transparent text-[#6deee0] hover:bg-[#6deee0]/10 hover:shadow-[0_0_18px_rgba(109,238,224,0.28)]',
        ghost: 'text-[#d4c1ce] hover:bg-[#6deee0]/10 hover:text-[#6deee0]',
      },
      size: {
        default: 'min-h-11 px-6 py-3',
        sm: 'min-h-9 px-3 py-2 text-[10px]',
        lg: 'min-h-13 px-8 py-4',
        icon: 'size-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}
