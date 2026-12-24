/* Shared SVG icons traced to match the Figma design */

export function StarSparkle({ size = 16, fill = 'currentColor', stroke = 'none', strokeWidth = 0, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 0C12.4 9.2 14.8 11.6 24 12C14.8 12.4 12.4 14.8 12 24C11.6 14.8 9.2 12.4 0 12C9.2 11.6 11.6 9.2 12 0Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </svg>
  )
}

export function Magnifier({ size = 22, color = '#B69AFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <circle cx="9.4" cy="9.4" r="5.7" stroke={color} strokeWidth="1.56" />
      <path d="M13.6 13.6L17.4 17.4" stroke={color} strokeWidth="1.56" strokeLinecap="round" />
    </svg>
  )
}

export function ArrowRight({ size = 15, color = '#100E17', strokeWidth = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8H13.5M13.5 8L9.5 4M13.5 8L9.5 12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowNE({ size = 13, color = 'currentColor', strokeWidth = 1.7 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3.2 10.8L10.6 3.4M10.6 3.4H4.6M10.6 3.4V9.4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Bolt({ size = 13, color = '#100E17' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M7.7 1.2L3 7.3H6.2L5.4 11.8L10 5.9H6.8L7.7 1.2Z" stroke={color} strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  )
}

export function Check({ size = 11, color = '#100E17', strokeWidth = 1.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.2 7.6L5.4 10.8L11.8 3.6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function CloseIcon({ size = 12, color = 'currentColor', strokeWidth = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1.5 1.5L10.5 10.5M10.5 1.5L1.5 10.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

export function EyeIcon({ size = 18, color = 'currentColor', open = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M1.5 9C3.2 5.8 5.9 4 9 4C12.1 4 14.8 5.8 16.5 9C14.8 12.2 12.1 14 9 14C5.9 14 3.2 12.2 1.5 9Z"
        stroke={color} strokeWidth="1.4" strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="2.2" stroke={color} strokeWidth="1.4" />
      {!open && <path d="M2.5 2.5L15.5 15.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />}
    </svg>
  )
}
