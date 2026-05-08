import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StoreState } from './types';

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
      
      positions: [],
      speedHistory: [],
      astronauts: [],
      issLoading: false,
      issError: null,
      nearestPlace: 'Unknown',
      
      addPosition: (pos, speed, place) => set((state) => {
        const newPositions = [...state.positions, pos].slice(-15);
        const newSpeedHistory = [...state.speedHistory, { speed, timestamp: pos.timestamp }].slice(-30);
        return {
          positions: newPositions,
          speedHistory: newSpeedHistory,
          nearestPlace: place
        };
      }),
      
      setAstronauts: (astronauts) => set({ astronauts }),
      setIssError: (error) => set({ issError: error }),
      
      articles: [],
      newsLoading: false,
      newsError: null,
      lastNewsFetch: null,
      
      setArticles: (articles) => set({ articles, lastNewsFetch: Date.now(), newsError: null }),
      setNewsLoading: (loading) => set({ newsLoading: loading }),
      setNewsError: (error) => set({ newsError: error }),
      
      messages: [],
      addMessage: (msg) => set((state) => ({
        messages: [...state.messages, { ...msg, id: Math.random().toString(36).substr(2, 9), timestamp: Date.now() }].slice(-30)
      })),
      clearMessages: () => set({ messages: [] })
    }),
    {
      name: 'orbital-pulse-storage',
      partialize: (state) => ({ 
        theme: state.theme,
        messages: state.messages,
        articles: state.articles,
        lastNewsFetch: state.lastNewsFetch
      })
    }
  )
);
