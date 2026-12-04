// Anchor styled as a button. Content and href always come from src/data/.
const styles = {
  primary:
    'bg-accent text-accent-contrast hover:opacity-90 focus-visible:opacity-90',
  ghost:
    'border border-border text-text hover:border-accent hover:text-accent',
}

export default function LinkButton({
  href,
  children,
  variant = 'primary',
  className = '',
  ...rest
}) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors ${styles[variant] ?? styles.primary} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
