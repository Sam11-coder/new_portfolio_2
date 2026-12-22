const variants = {
  solid: 'bg-accent text-on-accent hover:bg-accent-hover',
  dark: 'bg-heading text-page hover:bg-accent',
  outline: 'border border-line-strong text-heading hover:border-heading',
}

const sizes = {
  md: 'h-12 px-6 text-base',
  sm: 'h-10 px-4.5 text-[15px]',
}

// A link shaped like a round pill button.
//   variant: solid (blue), dark or outline
//   newTab: opens in a new tab (resume, GitHub, LinkedIn...)
export default function PillLink({ href, variant = 'outline', size = 'md', newTab = false, className = '', children }) {
  return (
    <a
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-150 ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
