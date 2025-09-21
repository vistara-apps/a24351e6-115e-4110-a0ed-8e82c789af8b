import { cn } from '@/lib/utils';
import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'artistProfile' | 'songPreview';
  children: React.ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const baseStyles = 'rounded-lg transition-all duration-200';
    
    const variants = {
      default: 'bg-surface shadow-card hover:shadow-modal border border-gray-100',
      artistProfile: 'bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm border border-white/20 shadow-card hover:shadow-modal',
      songPreview: 'bg-surface shadow-card hover:shadow-modal border border-gray-100 hover:border-primary/20 cursor-pointer group'
    };

    return (
      <div
        className={cn(
          baseStyles,
          variants[variant],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export { Card };
