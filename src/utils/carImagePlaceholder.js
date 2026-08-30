export const generateCarPlaceholderSvg = (make, model, colorHex = '#ef5a15') => {
  const cleanMake = make || 'Premium';
  const cleanModel = model || 'Vehicle';
  const accentColor = colorHex || '#ef5a15';
  
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentColor}" />
      <stop offset="100%" stop-color="#f59e0b" />
    </linearGradient>
  </defs>
  
  <rect width="100%" height="100%" fill="url(#bgGrad)" />
  
  <g transform="translate(40, 50)" stroke="url(#accentGrad)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <line x1="-20" y1="130" x2="340" y2="130" stroke="#334155" stroke-width="1" stroke-dasharray="5,5" />
    <path d="M 0 110 L 10 110 C 15 110, 20 100, 25 90 C 30 75, 45 70, 70 70 L 110 65 C 130 35, 160 30, 200 30 L 240 30 C 270 30, 290 50, 310 75 L 320 85 C 325 95, 325 105, 320 110 L 310 115 L 310 120" />
    <circle cx="70" cy="115" r="22" fill="#0f172a" stroke-width="3" />
    <circle cx="70" cy="115" r="10" stroke-width="1.5" />
    <circle cx="250" cy="115" r="22" fill="#0f172a" stroke-width="3" />
    <circle cx="250" cy="115" r="10" stroke-width="1.5" />
    <path d="M 120 63 L 155 37 L 235 37 L 265 67 Z" fill="rgba(245, 158, 11, 0.03)" />
    <line x1="185" y1="37" x2="185" y2="64" stroke="#334155" stroke-width="1.5" />
    <path d="M 5 92 L 15 94 L 12 100 Z" fill="#f59e0b" stroke="none" />
    <path d="M 318 90 L 312 92 L 315 98 Z" fill="#ef4444" stroke="none" />
  </g>
  
  <text x="50%" y="205" dominant-baseline="middle" text-anchor="middle" fill="#94a3b8" font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="14" font-weight="800" letter-spacing="2">
    ${cleanMake.toUpperCase()} ${cleanModel.toUpperCase()}
  </text>
  <text x="50%" y="225" dominant-baseline="middle" text-anchor="middle" fill="#64748b" font-family="system-ui, -apple-system, BlinkMacSystemFont, sans-serif" font-size="9" font-weight="600" letter-spacing="1">
    REVAULT TRUST CERTIFIED
  </text>
</svg>
`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
