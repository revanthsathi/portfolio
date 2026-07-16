import React, { useEffect, useState } from 'react';

export default function CursorEffect() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Only mount cursor effect on non-mobile/tablet screens
    const checkDevice = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;
    
    let animationFrameId;
    const updateTrail = () => {
      setTrail((prev) => {
        // Interpolate position with inertia factor (0.15) for smooth bubble lag
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };
    animationFrameId = requestAnimationFrame(updateTrail);

    return () => cancelAnimationFrame(animationFrameId);
  }, [position, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Tiny active cursor center point */}
      <div
        className="fixed w-2 h-2 bg-cyan-500 rounded-full pointer-events-none z-[9999] transition-transform duration-75 -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
      {/* Outer bubble element following center point with inertia */}
      <div
        className="fixed w-8 h-8 border-2 border-cyan-550/30 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 bg-cyan-500/5 transition-transform duration-300 ease-out"
        style={{ left: `${trail.x}px`, top: `${trail.y}px` }}
      />
    </>
  );
}
