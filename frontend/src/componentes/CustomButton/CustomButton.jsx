import './CustomButton.css';

export function CustomButton({ 
  // Content props
  children,
  text,
  icon,
  iconPosition = 'left',
  
  // Behavior props
  onClick,
  action, // Legacy support
  type = 'button',
  disabled = false,
  loading = false,
  
  // Style props
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  className = '',
  extraClass = '', // Legacy support
  
  // HTML button props
  ...rest
}) {
  // Legacy support
  const handleClick = onClick || action;
  const combinedClassName = className || extraClass;

  const baseClasses = 'custom-button';
  const variantClass = `custom-button--${variant}`;
  const sizeClass = `custom-button--${size}`;
  const stateClasses = [
    disabled && 'custom-button--disabled',
    loading && 'custom-button--loading',
    fullWidth && 'custom-button--full-width'
  ].filter(Boolean).join(' ');
  
  const buttonClasses = [
    baseClasses,
    variantClass,
    sizeClass,
    stateClasses,
    combinedClassName
  ].filter(Boolean).join(' ');

  const renderContent = () => {
    if (children) {
      return children;
    }

    const iconElement = loading ? (
      <span className="custom-button__spinner" />
    ) : icon ? (
      <span className="custom-button__icon">{icon}</span>
    ) : null;

    const textElement = text && (
      <span className="custom-button__text">{text}</span>
    );

    if (iconPosition === 'right') {
      return (
        <>
          {textElement}
          {iconElement}
        </>
      );
    }

    return (
      <>
        {iconElement}
        {textElement}
      </>
    );
  };

  return (
    <button 
      className={buttonClasses}
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      {...rest}
    >
      {renderContent()}
    </button>
  );
}