import { useEffect, useState } from 'react';

export function useAntiCheat(isActive: boolean, onViolation?: (type: string) => void) {
  const [violations, setViolations] = useState<number>(0);
  const [showWarning, setShowWarning] = useState<boolean>(false);

  useEffect(() => {
    if (!isActive) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setViolations((prev) => {
          const updated = prev + 1;
          if (onViolation) onViolation('tab_switch');
          return updated;
        });
        setShowWarning(true);
      }
    };

    const handleWindowBlur = () => {
      setViolations((prev) => {
        const updated = prev + 1;
        if (onViolation) onViolation('window_blur');
        return updated;
      });
      setShowWarning(true);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [isActive, onViolation]);

  const dismissWarning = () => setShowWarning(false);

  return {
    violations,
    showWarning,
    dismissWarning,
    resetViolations: () => setViolations(0)
  };
}
