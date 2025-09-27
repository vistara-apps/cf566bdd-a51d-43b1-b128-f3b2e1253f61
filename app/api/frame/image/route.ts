import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  // Generate dynamic frame image
  const svg = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0a0a0f;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#1a1a2e;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#0a0a0f;stop-opacity:1" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <rect width="1200" height="630" fill="url(#bg)"/>
      
      <!-- Cyber grid background -->
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00ff41" stroke-width="0.5" opacity="0.3"/>
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="url(#grid)"/>
      
      <!-- Main content -->
      <g transform="translate(600, 315)">
        <!-- Title -->
        <text x="0" y="-100" text-anchor="middle" fill="#00ff41" font-family="monospace" font-size="48" font-weight="bold" filter="url(#glow)">
          CRYPTODRAW VERIFIED
        </text>
        
        <!-- Subtitle -->
        <text x="0" y="-50" text-anchor="middle" fill="#e0e0e0" font-family="monospace" font-size="24">
          Fair draws • Protected creations • On-chain transparency
        </text>
        
        <!-- Central icon -->
        <g transform="translate(0, 20)">
          <polygon points="-40,-30 40,-30 50,0 40,30 -40,30 -50,0" fill="none" stroke="#00ff41" stroke-width="3" filter="url(#glow)"/>
          <circle cx="0" cy="0" r="15" fill="#8b5cf6" opacity="0.8"/>
          <text x="0" y="5" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="16" font-weight="bold">🎲</text>
        </g>
        
        <!-- Stats -->
        <g transform="translate(0, 100)">
          <text x="-150" y="0" text-anchor="middle" fill="#00ff41" font-family="monospace" font-size="20" font-weight="bold">VERIFIED</text>
          <text x="0" y="0" text-anchor="middle" fill="#00ff41" font-family="monospace" font-size="20" font-weight="bold">FAIR</text>
          <text x="150" y="0" text-anchor="middle" fill="#00ff41" font-family="monospace" font-size="20" font-weight="bold">TRANSPARENT</text>
        </g>
      </g>
      
      <!-- Corner decorations -->
      <polygon points="0,0 30,0 0,30" fill="#00ff41" opacity="0.6"/>
      <polygon points="1200,0 1170,0 1200,30" fill="#00ff41" opacity="0.6"/>
      <polygon points="0,630 30,630 0,600" fill="#00ff41" opacity="0.6"/>
      <polygon points="1200,630 1170,630 1200,600" fill="#00ff41" opacity="0.6"/>
    </svg>
  `;

  return new NextResponse(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
