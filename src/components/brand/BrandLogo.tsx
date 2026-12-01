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
        className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
        loading="eager"
      />
    </div>
  );
};
