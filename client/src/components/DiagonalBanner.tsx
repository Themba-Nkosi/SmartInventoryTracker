import React from 'react';

interface DiagonalBannerProps {
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

const DiagonalBanner: React.FC<DiagonalBannerProps> = ({ 
  title, 
  subtitle, 
  children 
}) => {
  return (
    <div className="diagonal-banner-container">
      {/* Top charcoal banner with diagonal bottom edge */}
      <div className="diagonal-banner-top scaffold-pattern">
        <div className="container mx-auto px-4 py-16 md:py-20 text-white">
          {title && (
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F37022]">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-xl opacity-90 mb-8 max-w-2xl">
              {subtitle}
            </p>
          )}
          <div className="max-w-3xl">
            {children}
          </div>
        </div>
      </div>
      
      {/* Bottom orange-and-dark striped section */}
      <div className="diagonal-banner-bottom">
        <div className="container mx-auto px-4 py-8 text-white">
          {/* Empty by default, but can be used for additional content if needed */}
        </div>
      </div>
    </div>
  );
};

export default DiagonalBanner;