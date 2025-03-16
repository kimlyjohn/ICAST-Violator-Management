import { create} from 'zustand'
import { CaughtViolator, Violation } from '@/types/violator.types'

interface SingleCaughtViolatorState {
  caughtViolator: CaughtViolator | null
  // Set the selected caught violator
  setCaughtViolator: (violator: CaughtViolator) => void
  // Clear the currently selected caught violator
  clearCaughtViolator: () => void
  // Update fields on the current caught violator (e.g. during form edits)
  updateCaughtViolator: (updates: Partial<CaughtViolator>) => void
  // Update a specific violation within the caught violator's Violations array
  updateViolation: (updatedViolation: Violation) => void
}

export const useCaughtViolatorStore = create<SingleCaughtViolatorState>((set) => ({
  caughtViolator: null,
  setCaughtViolator: (violator) => set({ caughtViolator: violator }),
  clearCaughtViolator: () => set({ caughtViolator: null }),
  updateCaughtViolator: (updates) =>
    set((state) => ({
      caughtViolator: state.caughtViolator ? { ...state.caughtViolator, ...updates } : null,
    })),
  updateViolation: (updatedViolation) =>
    set((state) => ({
      caughtViolator: state.caughtViolator
        ? {
            ...state.caughtViolator,
            Violations: state.caughtViolator.Violations.map((v) =>
              v.id === updatedViolation.id ? updatedViolation : v
            ),
          }
        : null,
    })),
}))
