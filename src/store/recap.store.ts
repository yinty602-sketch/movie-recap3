import { create } from 'zustand';
import { Recap } from '../types/recap.types';

interface RecapState {
  recaps: Recap[];
  addRecap: (recap: Recap) => void;
}

export const useRecapStore = create<RecapState>((set) => ({
  recaps: [],
  addRecap: (recap) => set((state) => ({ recaps: [recap, ...state.recaps] })),
}));
