import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from 'zustand/middleware';

interface GlobalState {
  patient: {
    name: string;
    id: number;
  };

  managerInfo: {
    name: string;
    id: string;
  };
  setManagerInfo: (info: { name: string; id: string }) => void;
}

export const useGlobalStore = create<GlobalState>()(
  devtools(
    persist(
      (set) => ({
        patient: {
          name: '',
          id: 0,
        },
        managerInfo: {
          name: '',
          id: '',
        },
        setManagerInfo: (info) => set({ managerInfo: info }),
      }),
      {
        name: 'global-store', // localStorage key
        storage: createJSONStorage(() => sessionStorage),
        partialize: (state) => ({ managerInfo: state.managerInfo, patient: state.patient }), // 저장할 state 선택 (선택사항)
      }
    )
  )
);
