import { create } from "zustand";

export const COUNTER_MAX = 10;

export const useCounterStore = create((set) => ({
  count: 1,
  increment: () => set((state) => ({
    count: state.count < COUNTER_MAX ? state.count + 1 : state.count
  })),
  decrement: () => set((state) => ({
    count : state.count > 0 ? state.count - 1 : state.count
  })),
}))