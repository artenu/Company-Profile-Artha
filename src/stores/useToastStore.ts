import { create } from 'zustand';

const TOAST_DURATION_MS = 4500;

interface ToastState {
  message: string | null;
  show: (message: string) => void;
  hide: () => void;
}

let hideTimer: ReturnType<typeof setTimeout> | undefined;

export const useToastStore = create<ToastState>()((set) => ({
  message: null,
  show: (message) => {
    clearTimeout(hideTimer);
    set({ message });
    hideTimer = setTimeout(() => set({ message: null }), TOAST_DURATION_MS);
  },
  hide: () => {
    clearTimeout(hideTimer);
    set({ message: null });
  },
}));

/** Helper untuk memanggil toast di luar komponen React (mis. callback mutation). */
export const showToast = (message: string) => useToastStore.getState().show(message);
