'use client'

interface TopBarProps {
  onBack?: () => void
  backLabel?: string
  title: string
  titleColor?: string
  tag?: string
  tagColor?: string
}

export default function TopBar({ onBack, backLabel, title, titleColor, tag, tagColor }: TopBarProps) {
  return (
    <div className="topbar">
      {onBack && (
        <button className="back" onClick={onBack}>
          {backLabel || '◄'}
        </button>
      )}
      <h2 style={titleColor ? { color: titleColor } : undefined}>{title}</h2>
      {tag && (
        <span className="tag" style={tagColor ? { color: tagColor, borderColor: tagColor + '44' } : undefined}>
          {tag}
        </span>
      )}
    </div>
  )
}
