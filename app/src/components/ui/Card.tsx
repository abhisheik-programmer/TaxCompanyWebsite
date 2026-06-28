import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  glow = false,
  hoverEffect = true,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`
        bg-charcoal-800 
        border border-charcoal-700/60
        rounded-xl
        p-6
        transition-all duration-300
        ${glow ? 'glow-effect' : ''}
        ${hoverEffect ? 'hover:border-gold-500/30 hover:shadow-lg hover:shadow-gold-500/2 hover:-translate-y-0.5' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};
export default Card;
