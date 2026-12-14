import { useMemo } from 'react';
import { qrToSvgPath, type QrGrid } from '../utils/qrEncoder';

interface QrSvgProps {
  grid: QrGrid;
  quiet?: number;
  label?: string;
}

export function QrSvg({ grid, quiet = 4, label = 'QR-Code' }: QrSvgProps) {
  const { viewBox, full, path } = useMemo(() => qrToSvgPath(grid, quiet), [grid, quiet]);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
      className="w-full h-full block"
    >
      <rect width={full} height={full} fill="#FFFFFF" />
      <path d={path} fill="#000000" />
    </svg>
  );
}
