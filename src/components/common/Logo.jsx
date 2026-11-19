import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ variant = 'dark', size = 'medium', className = '', onClick }) {
  // Height map for responsive rendering
  const heightMap = {
    small: '56px',
    medium: '78px',
    large: '96px',
    xlarge: '120px'
  };

  const logoHeight = heightMap[size] || (typeof size === 'number' ? `${size}px` : size) || heightMap.medium;

  // Gold 3D Trivandrum Glass and Plywood Logo
  let logoSrc = '/logo.png?v=2';
  if (variant === 'light') {
    logoSrc = '/logo-transparent.png?v=2';
  } else if (variant === 'white-text') {
    logoSrc = '/logo-white-text.png?v=2';
  }

  const isBadge = variant === 'badge';

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .trivandrum-brand-logo-img {
            height: 64px !important;
            max-height: 64px !important;
          }
        }
        @media (max-width: 480px) {
          .trivandrum-brand-logo-img {
            height: 54px !important;
            max-height: 54px !important;
          }
        }
      `}</style>
      <Link 
        to="/" 
        className={`trivandrum-brand-logo ${variant} ${className}`}
        onClick={onClick}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          textDecoration: 'none',
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          ...(isBadge ? {
            background: '#FFFFFF',
            padding: '4px 10px',
            borderRadius: '8px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
          } : {})
        }}
        title="TRIVANDRUM GLASS AND PLYWOOD"
      >
        <img
          src={logoSrc}
          alt="TRIVANDRUM GLASS AND PLYWOOD Logo"
          className="trivandrum-brand-logo-img"
          style={{
            height: logoHeight,
            width: 'auto',
            maxHeight: '100%',
            objectFit: 'contain',
            display: 'block'
          }}
        />
      </Link>
    </>
  );
}

