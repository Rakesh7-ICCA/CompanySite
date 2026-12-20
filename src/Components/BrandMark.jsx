/**
 * Modular architectural L-grid mark derived from Interface Labs' favicon identity.
 */
const BrandMark = ({ variant = 'dark', className = 'h-7 w-auto' }) => {
  const blockFill = variant === 'light' ? '#E4E4E7' : '#1E1E1E'

  return (
    <svg
      viewBox="0 0 166 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="50" height="50" rx="2" fill={blockFill} />
      <rect x="116" width="50" height="50" rx="2" fill={blockFill} />
      <rect y="100" width="50" height="50" rx="2" fill={blockFill} />
      <rect x="58" width="50" height="150" rx="2" fill="#CB0000" />
      <rect x="58" y="100" width="108" height="50" rx="2" fill="#CB0000" />
    </svg>
  )
}

export default BrandMark
