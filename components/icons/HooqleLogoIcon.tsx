import React from 'react';

interface LogoProps {
    width?: string | number;
    height?: string | number;
}

export const HooqleLogoIcon: React.FC<LogoProps> = ({ width = 100, height = 100 }) => (
    <svg width={width} height={height} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#14B8A6', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: '#8B5CF6', stopOpacity: 1}} />
            </linearGradient>
        </defs>
        <path d="M25,10 C20,10 20,10 20,15 L20,85 C20,90 20,90 25,90 L75,90 C80,90 80,90 80,85 L80,35 L55,10 L25,10 Z" fill="url(#logoGradient)"/>
        <path d="M55,10 L55,35 L80,35 L55,10 Z" fill="#FFFFFF" fillOpacity="0.5"/>
        <path d="M35 65 L35 40 M50 65 L50 40 M35 52.5 L50 52.5" stroke="white" strokeWidth="6" strokeLinecap="round"/>
    </svg>
);