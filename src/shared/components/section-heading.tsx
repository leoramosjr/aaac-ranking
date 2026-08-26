import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div className="flex flex-col gap-2">
        {eyebrow ? (
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#6deee0]">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.03em] text-white md:text-[32px] md:leading-10">
          {title}
        </h2>
        <div className="h-1 w-12 bg-[#6deee0] shadow-[0_0_18px_rgba(109,238,224,0.7)]" />
        {description ? (
          <p className="max-w-2xl text-base leading-6 text-[#d4c1ce]">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
