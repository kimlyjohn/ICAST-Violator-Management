import { create } from 'zustand'
import { CaughtViolator } from '@/types/violator.types'

// Define the shape of our state
interface CaughtViolatorsState {
  caughtViolators: CaughtViolator[]
  // Add a new caught violator to the state
  addCaughtViolator: (violator: CaughtViolator) => void
  // Update an existing caught violator by merging its data with the provided update
  updateCaughtViolator: (id: string, updatedData: Partial<CaughtViolator>) => void
  // Remove a caught violator by id
  removeCaughtViolator: (id: string) => void
  // Replace the entire list (useful when fetching data from an API)
  setCaughtViolators: (violators: CaughtViolator[]) => void
}

// Create the store
export const useCaughtViolatorsStore = create<CaughtViolatorsState>((set) => ({
  caughtViolators: [],
  addCaughtViolator: (violator) =>
    set((state) => ({
      caughtViolators: [...state.caughtViolators, violator],
    })),
  updateCaughtViolator: (id, updatedData) =>
    set((state) => ({
      caughtViolators: state.caughtViolators.map((v) =>
        v.id === id ? { ...v, ...updatedData } : v
      ),
    })),
  removeCaughtViolator: (id) =>
    set((state) => ({
      caughtViolators: state.caughtViolators.filter((v) => v.id !== id),
    })),
  setCaughtViolators: (violators) => set(() => ({ caughtViolators: violators })),
}))
