import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      token: null,
      isAuthenticated: false,
      
      // 앱 상태
      currentView: 'my', // 'home' | 'explore' | 'my' | 'settings'
      settings: {
        theme: 'light',
        layout: 'blog',
        cardShadow: true,
        borderRadius: 'md',
        font: 'default',
      },
      
      // Actions
      login: (loginData) => {
        const { token, user_id, user_name, role } = loginData;
        set({
          token,
          user: { user_id, user_name, role },
          isAuthenticated: true,
        });
      },
      
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
        // LocalStorage 클리어
        localStorage.removeItem('app-storage');
      },
      
      setUser: (user) => {
        set({ user });
      },
      
      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData },
        }));
      },
      
      setCurrentView: (view) => {
        set({ currentView: view });
      },
      
      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },
      
      // Computed
      checkAuth: () => {
        const { token } = get();
        return !!token;
      },
      
      getUserId: () => {
        const { user } = get();
        return user?.user_id || null;
      },
      
      getUserName: () => {
        const { user } = get();
        return user?.user_name || null;
      },
    }),
    {
      name: 'app-storage', // LocalStorage 키
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        settings: state.settings,
        currentView: state.currentView,
      }),
    }
  )
);

export default useAppStore;

