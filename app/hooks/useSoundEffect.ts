'use client';

import { useRef, useCallback, useState } from 'react';

export function useSoundEffect(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggle = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(src);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        /* user hasn't interacted yet */
      });
      setIsPlaying(true);
    }
  }, [src, isPlaying]);

  return { isPlaying, toggle };
}
