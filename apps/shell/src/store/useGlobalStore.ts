import { create } from 'zustand';

interface GlobalState {
  snackbar: { open: boolean; message: string; severity: 'success' | 'error' | 'warning' | 'info' };
  showSnackbar: (message: string, severity?: GlobalState['snackbar']['severity']) => void;
  closeSnackbar: () => void;
}

const useGlobalStore = create<GlobalState>((set) => ({
  snackbar: { open: false, message: '', severity: 'info' },
  showSnackbar: (message, severity = 'info') =>
    set({ snackbar: { open: true, message, severity } }),
  closeSnackbar: () =>
    set((state) => ({ snackbar: { ...state.snackbar, open: false } })),
}));

export default useGlobalStore;
