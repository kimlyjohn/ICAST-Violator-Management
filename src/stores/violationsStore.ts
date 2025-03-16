import { create } from 'zustand'
import { Violation } from '@/types/violator.types'

interface ViolationsState {
  violations: Violation[]
  addViolation: (violation: Violation) => void
  updateViolation: (id: string, updatedViolation: Violation) => void
  removeViolation: (id: string) => void
  setViolations: (violations: Violation[]) => void
}

export const useViolationsStore = create<ViolationsState>((set) => ({
  violations: [],
  addViolation: (violation) =>
    set((state) => ({
      violations: [...state.violations, violation],
    })),
  updateViolation: (id, updatedViolation) =>
    set((state) => ({
      violations: state.violations.map((v) =>
        v.id === id ? updatedViolation : v
      ),
    })),
  removeViolation: (id) =>
    set((state) => ({
      violations: state.violations.filter((v) => v.id !== id),
    })),
  setViolations: (violations) => set(() => ({ violations })),
}))
