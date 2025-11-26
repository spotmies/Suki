import { create } from 'zustand';

type AppState = {
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
};

export const useAppStore = create<AppState>(set => ({
  notificationsEnabled: true,
  setNotificationsEnabled: notificationsEnabled => set({ notificationsEnabled }),
}));


