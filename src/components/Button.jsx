import { ArrowUpRight } from './Icons'

/*
 * Pill button from the design.
 *  tone="yellow" → yellow pill, navy icon circle (yellow arrow)
 *  tone="navy"   → navy pill, yellow icon circle (navy arrow)
 *  tone="ghost"  → outline pill, no icon
 */
export default function Button({ tone = 'yellow', href = '#', children, icon = true, className = '', ...rest }) {
  return (
    <a href={href} className={`btn btn--${tone} ${icon ? '' : 'btn--plain'} ${className}`} {...rest}>
      <span>{children}</span>
      {icon && (
        <span className="btn__icon">
          <ArrowUpRight />
        </span>
      )}
    </a>
  )
}
