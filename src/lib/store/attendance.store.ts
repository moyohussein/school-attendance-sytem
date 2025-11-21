import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MarkAttendanceData } from '@/types';

interface OfflineAttendance extends MarkAttendanceData {
  tempId: string;
  timestamp: number;
}

interface AttendanceState {
  offlineQueue: OfflineAttendance[];
  isOnline: boolean;
  
  addToOfflineQueue: (attendance: MarkAttendanceData) => void;
  removeFromOfflineQueue: (tempId: string) => void;
  clearOfflineQueue: () => void;
  setOnlineStatus: (status: boolean) => void;
}

export const useAttendanceStore = create<AttendanceState>()(
  persist(
    (set) => ({
      offlineQueue: [],
      isOnline: true,
      
      addToOfflineQueue: (attendance) =>
        set((state) => ({
          offlineQueue: [
            ...state.offlineQueue,
            {
              ...attendance,
              tempId: `offline-${Date.now()}-${Math.random()}`,
              timestamp: Date.now(),
            },
          ],
        })),
      
      removeFromOfflineQueue: (tempId) =>
        set((state) => ({
          offlineQueue: state.offlineQueue.filter((item) => item.tempId !== tempId),
        })),
      
      clearOfflineQueue: () => set({ offlineQueue: [] }),
      
      setOnlineStatus: (status) => set({ isOnline: status }),
    }),
    {
      name: 'attendance-storage',
    }
  )
);
