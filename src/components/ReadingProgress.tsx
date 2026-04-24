'use client';

import { useState, useEffect } from 'react';

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const total = scrollHeight - clientHeight;
      setProgress(total > 0 ? (scrollTop / total) * 100 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[60] h-[3px] w-full">
      <div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(to right, #f04964, #ea3e59)',
          boxShadow: '0 0 8px rgba(239, 65, 93, 0.6)',
          transition: 'width 60ms linear',
        }}
      />
    </div>
  );
}
