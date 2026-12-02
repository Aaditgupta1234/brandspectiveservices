import React from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'dark' | 'light';
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
}) => {
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={`${baseUrl}logo-new.png`}
        alt="Brandspective Services — Performance Marketing Agency"
        className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] drop-shadow-[0_2px_10px_rgba(217,180,130,0.18)]"
        loading="eager"
      />
    </div>
  );
};
