
import React from 'react';

export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 10 L40 10 L25 40 Z" fill="currentColor" />
    <text x="50" y="35" fontFamily="Inter, sans-serif" fontSize="30" fontWeight="bold" fill="currentColor">
      TCS LMS
    </text>
  </svg>
);
