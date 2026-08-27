import { getChampionIconUrl } from '#/core/configs/data-dragon'
import { RiotAssetIcon } from '#/shared/components/riot-asset-icon'

type RiotChampionIconProps = {
  alt: string
  championName: string
  className: string
  fallback: string
}

export function RiotChampionIcon({
  alt,
  championName,
  className,
  fallback,
}: RiotChampionIconProps) {
  return (
    <RiotAssetIcon
      alt={alt}
      className={className}
      fallback={fallback}
      src={getChampionIconUrl(championName)}
    />
  )
}
