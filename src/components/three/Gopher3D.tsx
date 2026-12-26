import React, { Suspense, lazy, useEffect, useState } from 'react';

interface Gopher3DProps {
  size?: number;
  mood?: 'idle' | 'victory';
  interactive?: boolean;
  onInteract?: () => void;
  className?: string;
}

const LazyGopherCanvas = lazy(() => import('./GopherCanvas'));

const supportsWebGL = () => {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
};

export const Gopher3D: React.FC<Gopher3DProps> = ({
  size = 140,
  mood = 'idle',
  interactive = true,
  onInteract,
  className = '',
}) => {
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    setCanRender(supportsWebGL());
  }, []);

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      {canRender ? (
        <Suspense fallback={<img src="/gopher-icon.svg" alt="Gopher" className="h-full w-full" />}>
          <LazyGopherCanvas mood={mood} interactive={interactive} onInteract={onInteract} />
        </Suspense>
      ) : (
        <img src="/gopher-icon.svg" alt="Gopher" className="h-full w-full" />
      )}
    </div>
  );
};
