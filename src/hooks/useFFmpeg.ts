import { useState, useCallback } from 'react';

export const useFFmpeg = () => {
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const processVideo = useCallback(async () => {
    setIsProcessing(true);
    setProgress(15);
    await new Promise((r) => setTimeout(r, 300));
    setProgress(65);
    await new Promise((r) => setTimeout(r, 300));
    setProgress(100);
    setIsProcessing(false);
  }, []);

  return { progress, isProcessing, processVideo };
};
