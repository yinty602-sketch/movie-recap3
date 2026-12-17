import { create } from 'zustand';

interface UiState {
  toastMessage: string | null;
  setToastMessage: (msg: string | null) => void;
}

export const useUiStore = create<UiState>((set) => ({
  toastMessage: null,
  setToastMessage: (toastMessage) => set({ toastMessage }),
}));
