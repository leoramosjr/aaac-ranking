export function getProfilePath(gameName: string, tagLine: string) {
  return `/profile/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine.replace(/^#/, ''))}`
}

export const defaultProfilePath = getProfilePath('Yahkiin', 'BR1')
