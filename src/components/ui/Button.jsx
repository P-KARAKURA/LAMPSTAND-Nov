import { Link } from 'react-router'

const styles = {
  primary: 'bg-gold text-ink hover:bg-[#e2c050]',
  secondary: 'border-2 border-white text-white hover:bg-white hover:text-ink',
  green: 'bg-green text-white hover:bg-[#164d1a]',
  outline: 'border-2 border-green text-green hover:bg-green hover:text-white',
}

// Renders a router <Link> for app paths and a plain <a> for "#section" anchors.
export default function Button({ to, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold transition duration-300 hover:-translate-y-0.5 ${styles[variant]} ${className}`
  if (to?.startsWith('#')) {
    return (
      <a href={to} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  )
}
