import React from "react";

export function PhulkariMotif({ 
  className = "", 
  color = "currentColor" 
}: { 
  className?: string, 
  color?: string 
}) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill={color} 
      className={className} 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" />
      <polygon points="20,20 30,25 25,35 15,30" opacity="0.6"/>
      <polygon points="80,20 85,30 75,35 70,25" opacity="0.6"/>
      <polygon points="80,80 70,75 75,65 85,70" opacity="0.6"/>
      <polygon points="20,80 15,70 25,65 30,75" opacity="0.6"/>
    </svg>
  );
}

export function PhulkariDivider({ 
  className = "", 
  color = "currentColor" 
}: { 
  className?: string, 
  color?: string 
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <PhulkariMotif className="w-4 h-4" color={color} />
      <div className="flex-1 h-px opacity-30" style={{ backgroundColor: color }} />
      <PhulkariMotif className="w-4 h-4" color={color} />
      <div className="flex-1 h-px opacity-30" style={{ backgroundColor: color }} />
      <PhulkariMotif className="w-4 h-4" color={color} />
    </div>
  );
}

export function PhulkariCorner({ 
  className = "", 
  color = "currentColor",
  position = "top-left"
}: { 
  className?: string, 
  color?: string,
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const rotation = {
    "top-left": "rotate-0",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90"
  }[position];

  return (
    <div className={`absolute ${className} ${rotation}`}>
      <PhulkariMotif className="w-8 h-8 opacity-30" color={color} />
    </div>
  );
}

export function PhulkariPattern({ 
  className = "", 
  color = "currentColor",
  opacity = 0.05
}: { 
  className?: string, 
  color?: string,
  opacity?: number
}) {
  return (
    <svg className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="phulkari-bg" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <g fill={color} opacity={opacity}>
            <path d="M30 10 L35 25 L50 30 L35 35 L30 50 L25 35 L10 30 L25 25 Z" />
            <circle cx="30" cy="30" r="2" />
          </g>
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" fill="url(#phulkari-bg)" />
    </svg>
  );
}

export function ArchFrameOverlay({ 
  className = "", 
  color = "currentColor",
  strokeWidth = 2
}: { 
  className?: string, 
  color?: string,
  strokeWidth?: number
}) {
  return (
    <div className={`absolute inset-0 pointer-events-none p-4 ${className}`}>
      <svg
        className="w-full h-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 10 290 V 150
             C 10 110 30 80 60 60
             C 50 40 70 20 100 15
             C 120 10 160 5 200 5
             C 240 5 280 10 300 15
             C 330 20 350 40 340 60
             C 370 80 390 110 390 150
             V 290 Z"
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
