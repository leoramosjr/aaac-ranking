type BrandMarkProps = {
  compact?: boolean
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <img
        src="/assets/raposas-logo.png"
        alt=""
        aria-hidden="true"
        className={
          compact
            ? 'size-7 object-contain mix-blend-screen'
            : 'size-9 object-contain mix-blend-screen'
        }
      />
      <img
        src="/assets/raposas-wordmark.png"
        alt="Raposas"
        className={
          compact
            ? 'h-4 w-[39px] object-contain mix-blend-screen'
            : 'h-5 w-[49px] object-contain mix-blend-screen'
        }
      />
    </span>
  )
}
