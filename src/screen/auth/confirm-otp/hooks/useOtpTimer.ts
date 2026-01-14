import { useState, useEffect } from 'react';

export interface UseOtpTimerReturn {
  displayTime: string;
  isExpired: boolean;
  resetTimer: () => void;
}

export function useOtpTimer(initialTime: number = 120): UseOtpTimerReturn {
  const [seconds, setSeconds] = useState<number>(initialTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((currentSeconds: number) => {
        if (currentSeconds <= 0) {
          clearInterval(interval);
          return 0;
        }
        return currentSeconds - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [initialTime]);

  const resetTimer = (): void => {
    setSeconds(initialTime);
  };

  const formatTime = (secs: number): string => {
    const minutes = Math.floor(secs / 60);
    const remainingSeconds = secs % 60;
    return `${minutes < 10 ? '0' : ''}${minutes}:${
      remainingSeconds < 10 ? '0' : ''
    }${remainingSeconds}`;
  };

  const isExpired: boolean = seconds <= 0;

  return {
    displayTime: formatTime(seconds),
    isExpired,
    resetTimer,
  };
}
