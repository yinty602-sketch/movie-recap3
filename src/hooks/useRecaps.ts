import { useRecapStore } from '../store/recap.store';

export const useRecaps = () => {
  const recaps = useRecapStore((s) => s.recaps);
  const addRecap = useRecapStore((s) => s.addRecap);
  return { recaps, addRecap };
};
