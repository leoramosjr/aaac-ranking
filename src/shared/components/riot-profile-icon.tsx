import { getProfileIconUrl } from '#/core/configs/data-dragon'
import { RiotAssetIcon } from '#/shared/components/riot-asset-icon'

type RiotProfileIconProps = {
  alt: string
  className: string
  fallback: string
  profileIconId?: number | null
}

export function RiotProfileIcon({
  alt,
  className,
  fallback,
  profileIconId,
}: RiotProfileIconProps) {
  return (
    <RiotAssetIcon
      alt={alt}
      className={className}
      fallback={fallback}
      src={
        profileIconId !== null &&
        profileIconId !== undefined &&
        Number.isFinite(profileIconId)
          ? getProfileIconUrl(profileIconId)
          : null
      }
    />
  )
}
