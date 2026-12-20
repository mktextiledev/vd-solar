import { Link } from 'react-router-dom';

/**
 * Reusable compact button supporting internal routes, external/tel links, and button actions.
 */
function Button({
  children,
  variant = 'navy',
  to,
  href,
  type = 'button',
  fullWidth = false,
  className = '',
  onClick,
  ...rest
}) {
  const classes = [
    'btn',
    `btn-${variant}`,
    fullWidth ? 'btn-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export default Button;
