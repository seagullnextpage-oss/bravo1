import React from 'react';

interface TacticalIconProps {
  className?: string;
}

const Dot = ({ x, y }: { x: number; y: number }) => (
  <rect x={x * 2} y={y * 2} width="1.2" height="1.2" fill="currentColor" />
);

export const TacticalSatellite = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    {[7, 8, 9].map(x => [7, 8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {/* Panels */}
    {[3, 4, 5, 11, 12, 13].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[3, 4, 5, 11, 12, 13].map(x => [7, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {/* Antenna */}
    {[8].map(x => [5, 6, 10, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalLayers = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Layer 1 */}
    {[6, 7, 8, 9, 10].map(x => [4, 8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[4, 8].map(y => [6, 10].map(x => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {/* Layer 2 */}
    {[5, 6, 7, 8, 9].map(x => [6, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[6, 10].map(y => [5, 9].map(x => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {/* Layer 3 */}
    {[4, 5, 6, 7, 8].map(x => [8, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8, 12].map(y => [4, 8].map(x => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalCpu = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Main body */}
    {[5, 6, 7, 8, 9, 10, 11].map(x => [5, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 11].map(x => [5, 6, 7, 8, 9, 10, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {/* Inner core */}
    {[7, 8, 9].map(x => [7, 8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {/* Pins */}
    {[6, 8, 10].map(x => [4, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[4, 12].map(x => [6, 8, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalHistory = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Circle */}
    {[4, 5, 6, 10, 11, 12].map(x => [3, 13].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[3, 13].map(x => [4, 5, 6, 10, 11, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[2, 14].map(x => [7, 8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 8, 9].map(x => [2, 14].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {/* Hands */}
    {[8].map(x => [5, 6, 7, 8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8, 9, 10].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalShield = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 5, 6, 7, 8, 9, 10, 11, 12].map(x => [3].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[3, 13].map(x => [4, 5, 6, 7, 8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[4, 12].map(x => [10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 11].map(x => [11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[6, 10].map(x => [12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 8, 9].map(x => [13].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8].map(x => [14].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalBuilding = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 5, 6, 7, 8, 9, 10, 11, 12].map(x => [13, 14].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 6, 10, 11].map(x => [4, 5, 6, 7, 8, 9, 10, 11, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 8, 9].map(x => [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalZap = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[9, 10, 11, 12].map(x => [2].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8, 9, 10, 11].map(x => [3].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 8, 9, 10].map(x => [4].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[6, 7, 8, 9, 10, 11, 12, 13].map(x => [5].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 6, 7, 8, 9].map(x => [6].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[4, 5, 6, 7, 8].map(x => [7].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[3, 4, 5, 6, 7].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalTerminal = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[3, 4].map(x => [4, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 6].map(x => [5, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 8].map(x => [6, 8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[9, 10].map(x => [7].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8, 9, 10, 11, 12, 13].map(x => [11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalGlobe = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[6, 7, 8, 9, 10].map(x => [3, 13].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[3, 13].map(x => [6, 7, 8, 9, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[4, 5, 11, 12].map(x => [4, 5, 11, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8].map(x => [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalUsers = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[7, 8, 9].map(x => [4, 5, 6].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 6, 7, 8, 9, 10, 11].map(x => [8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[11, 12, 13].map(x => [6, 7, 8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[10, 11, 12, 13, 14].map(x => [10, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalTarget = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[7, 8, 9].map(x => [7, 8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 6, 10, 11].map(x => [5, 6, 10, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[3, 4, 12, 13].map(x => [3, 4, 12, 13].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8].map(x => [1, 2, 14, 15].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[1, 2, 14, 15].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalLandmark = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 5, 6, 7, 8, 9, 10, 11, 12].map(x => [12, 13].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 7, 9, 11].map(x => [5, 6, 7, 8, 9, 10, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[4, 5, 6, 7, 8, 9, 10, 11, 12].map(x => [3, 4].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalEye = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 5, 6, 10, 11, 12].map(x => [6, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 8, 9].map(x => [5, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 8, 9].map(x => [7, 8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalActivity = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[2, 3, 4].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5].map(x => [6, 7, 8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[6].map(x => [4, 5, 6].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7].map(x => [2, 3, 4].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8].map(x => [4, 5, 6, 7, 8, 9, 10, 11, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[9].map(x => [10, 11, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[10].map(x => [8, 9, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[11, 12, 13, 14].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalMenu = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 5, 6, 7, 8, 9, 10, 11, 12].map(x => [5, 8, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalX = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 12].map(x => [4, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 11].map(x => [5, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[6, 10].map(x => [6, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[7, 9].map(x => [7, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalArrowRight = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 5, 6, 7, 8, 9, 10, 11].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[10, 11].map(x => [7, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[9, 10].map(x => [6, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalArrowUpRight = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[5, 6, 7, 8, 9, 10, 11].map(x => [x].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[10, 11].map(x => [5, 6, 7, 8, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[5, 6, 7, 8, 9].map(x => [10, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);

export const TacticalChevronRight = ({ className }: TacticalIconProps) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {[4, 5].map(x => [4, 12].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[6, 7].map(x => [5, 11].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[8, 9].map(x => [6, 10].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[10, 11].map(x => [7, 9].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
    {[12].map(x => [8].map(y => <Dot key={`${x}-${y}`} x={x} y={y} />))}
  </svg>
);
