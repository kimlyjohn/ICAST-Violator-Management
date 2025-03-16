import { create } from 'zustand'
import { Violator } from '@/types/violator.types'

interface ViolatorsState {
  violators: Violator[]
  addViolator: (violator: Violator) => void
  updateViolator: (id: string, updatedViolator: Violator) => void
  removeViolator: (id: string) => void
  setViolators: (violators: Violator[]) => void
}

export const useViolatorsStore = create<ViolatorsState>((set) => ({
  violators: [],
  addViolator: (violator) =>
    set((state) => ({
      violators: [...state.violators, violator],
    })),
  updateViolator: (id, updatedViolator) =>
    set((state) => ({
      violators: state.violators.map((v) =>
        v.id === id ? updatedViolator : v
      ),
    })),
  removeViolator: (id) =>
    set((state) => ({
      violators: state.violators.filter((v) => v.id !== id),
    })),
  setViolators: (violators) => set(() => ({ violators })),
}))
