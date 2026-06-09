type TagBadgeProps = {
  name: string
}

export function TagBadge({ name }: TagBadgeProps) {
  return <span className="tagBadge">#{name}</span>
}
