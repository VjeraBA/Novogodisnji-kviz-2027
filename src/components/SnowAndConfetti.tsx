import React, { useMemo } from 'react';

export const SnowfallBackground: React.FC = () => {
  const flakes = useMemo(() => {
    const symbols = ['❄', '•', '✦', '•', '❄'];
    return Array.from({ length: 22 }, (_, i) => {
      const left = ((i * 37) % 100) + (i % 3);
      const size = 10 + ((i * 5) % 14);
      const duration = 9 + ((i * 3) % 10);
      const delay = -((i * 1.7) % 12);
      const drift = ((i % 2 === 0 ? 1 : -1) * (14 + ((i * 7) % 34)));
      return {
        id: i,
        symbol: symbols[i % symbols.length],
        style: {
          left: `${Math.min(98, left)}%`,
          fontSize: `${size}px`,
          '--duration': `${duration}s`,
          '--delay': `${delay}s`,
          '--drift': `${drift}px`,
        } as React.CSSProperties,
      };
    });
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {flakes.map((flake) => (
        <span key={flake.id} className="snowflake" style={flake.style}>
          {flake.symbol}
        </span>
      ))}
    </div>
  );
};

export const ConfettiBurst: React.FC<{ burstKey: number }> = ({ burstKey }) => {
  const pieces = useMemo(() => {
    const colors = ['#D62839', '#F5B700', '#0F1D3A', '#0E7C5B', '#FFFFFF', '#F97316'];
    return Array.from({ length: 38 }, (_, i) => {
      const angle = (i / 38) * Math.PI * 2 + (burstKey % 5) * 0.1;
      const spread = 120 + ((i * 43 + burstKey * 17) % 210);
      const tx = Math.cos(angle) * spread;
      const ty = 120 + Math.sin(angle) * 140 + ((i * 29) % 220);
      const rot = (i % 2 === 0 ? 1 : -1) * (240 + ((i * 61) % 520));
      const dur = 0.95 + ((i * 11) % 7) * 0.12;
      const delay = (i % 5) * 0.03;
      const w = 7 + (i % 5);
      const h = i % 3 === 0 ? 7 : 13;
      return {
        id: `${burstKey}-${i}`,
        style: {
          backgroundColor: colors[i % colors.length],
          width: `${w}px`,
          height: `${h}px`,
          borderRadius: i % 3 === 0 ? '999px' : '2px',
          '--tx': `${Math.round(tx)}px`,
          '--ty': `${Math.round(ty)}px`,
          '--rot': `${rot}deg`,
          '--dur': `${dur}s`,
          '--delay': `${delay}s`,
        } as React.CSSProperties,
      };
    });
  }, [burstKey]);

  if (burstKey <= 0) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((p) => (
        <span key={p.id} className="confetti-piece" style={p.style} />
      ))}
    </div>
  );
};
