import React from 'react';
import { images } from '@/data/images';

interface ImageSlotProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  className?: string;
}

export function ImageSlot({ id, className, ...props }: ImageSlotProps) {
  const entry = images[id];

  if (!entry) {
    return <div className={`bg-muted flex items-center justify-center ${className}`} {...props} />;
  }

  return (
    <div className={`relative overflow-hidden ${className}`} {...props}>
      <img
        src={entry.path}
        alt={entry.alt}
        className="w-full h-full object-cover"
        onError={(e) => {
          // If image fails to load, show the editorial fallback panel
          e.currentTarget.style.display = 'none';
          if (e.currentTarget.nextElementSibling) {
            (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
          }
        }}
      />
      {/* Editorial Fallback Panel */}
      <div 
        className="absolute inset-0 bg-accent/20 border border-primary/10 flex flex-col items-center justify-center p-6 text-center text-primary/80" 
        style={{ display: 'none' }} // Hidden initially, shown via onError
      >
        {entry.icon && React.createElement(entry.icon, { className: "w-12 h-12 mb-4 opacity-50" })}
        <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none"></div>
      </div>
    </div>
  );
}

// Function to force fallback rendering for design purposes if needed
export function FallbackPanel({ icon: Icon, className }: { icon?: React.ElementType, className?: string }) {
  return (
    <div className={`relative bg-accent/20 border border-primary/10 flex flex-col items-center justify-center p-6 overflow-hidden ${className}`}>
      {Icon && <Icon className="w-12 h-12 mb-4 text-primary opacity-50" />}
      <div className="absolute inset-0 bg-grain pointer-events-none"></div>
    </div>
  );
}
