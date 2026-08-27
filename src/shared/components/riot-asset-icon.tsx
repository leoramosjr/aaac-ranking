import { useEffect, useState } from 'react'

type RiotAssetIconProps = {
  alt: string
  className: string
  fallback: string
  imageClassName?: string
  src: string | null
}

export function RiotAssetIcon({
  alt,
  className,
  fallback,
  imageClassName = 'size-full object-cover',
  src,
}: RiotAssetIconProps) {
  const [hasError, setHasError] = useState(false)
  const shouldRenderImage = Boolean(src) && !hasError

  useEffect(() => {
    setHasError(false)
  }, [src])

  return (
    <div className={className} role="img" aria-label={alt}>
      {shouldRenderImage ? (
        <img
          src={src ?? undefined}
          alt=""
          className={imageClassName}
          onError={() => setHasError(true)}
        />
      ) : (
        fallback
      )}
    </div>
  )
}
