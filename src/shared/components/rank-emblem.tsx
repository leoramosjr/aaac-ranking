import {
  getRankEmblemPath,
  getRankEmblemScaleClass,
} from '#/core/configs/rank-emblems'
import { RiotAssetIcon } from '#/shared/components/riot-asset-icon'

type RankEmblemProps = {
  alt: string
  className: string
  imageClassName?: string
  tier: string
}

export function RankEmblem({
  alt,
  className,
  imageClassName,
  tier,
}: RankEmblemProps) {
  return (
    <RiotAssetIcon
      alt={alt}
      className={className}
      fallback={tier.trim().slice(0, 1).toUpperCase() || '?'}
      imageClassName={
        imageClassName ??
        `size-full object-cover ${getRankEmblemScaleClass(tier)}`
      }
      src={getRankEmblemPath(tier)}
    />
  )
}
