import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-charcoal-950 focus:ring-gold-500 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 shadow-md shadow-gold-500/10 hover:shadow-gold-500/20 active:scale-98',
    secondary: 'bg-charcoal-800 hover:bg-charcoal-700 text-gold-400 hover:text-gold-300 border border-charcoal-700 hover:border-gold-500/30',
    outline: 'border border-charcoal-700 hover:border-gold-500 text-charcoal-200 hover:text-gold-400 hover:bg-charcoal-900',
    ghost: 'hover:bg-charcoal-900 text-charcoal-300 hover:text-gold-400',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm h-9',
    md: 'px-5 py-2.5 text-base h-12',
    lg: 'px-8 py-3.5 text-lg h-14',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  );
};
export default Button;
