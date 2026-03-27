import { create } from 'zustand';
import type { AppInfo } from '@mfe/shared';

interface AppState {
  appInfo: AppInfo | null;
  loading: boolean;
  setAppInfo: (info: AppInfo) => void;
  setLoading: (loading: boolean) => void;
}

const useAppStore = create<AppState>((set) => ({
  appInfo: null,
  loading: false,
  setAppInfo: (info) => set({ appInfo: info }),
  setLoading: (loading) => set({ loading }),
}));

export default useAppStore;
