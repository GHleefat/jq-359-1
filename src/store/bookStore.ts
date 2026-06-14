import { create } from "zustand";
import { BOOK_CONFIG } from "@/data/bookData";

export type FlipDirection = "forward" | "backward";

interface BookState {
  currentPage: number;
  isFlipping: boolean;
  flipProgress: number;
  flipDirection: FlipDirection;
  isAutoPlay: boolean;
  isDragging: boolean;

  goToPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  setFlipping: (val: boolean) => void;
  setFlipProgress: (p: number) => void;
  setFlipDirection: (d: FlipDirection) => void;
  setIsDragging: (val: boolean) => void;
  toggleAutoPlay: () => void;
  stopAutoPlay: () => void;
}

export const useBookStore = create<BookState>((set, get) => ({
  currentPage: 0,
  isFlipping: false,
  flipProgress: 0,
  flipDirection: "forward",
  isAutoPlay: false,
  isDragging: false,

  goToPage: (page) => {
    const total = BOOK_CONFIG.totalPages;
    const clamped = Math.max(0, Math.min(total - 1, page));
    set({ currentPage: clamped });
  },
  nextPage: () => {
    const { currentPage, isFlipping, isDragging } = get();
    if (isFlipping || isDragging) return;
    if (currentPage >= BOOK_CONFIG.totalPages - 1) return;
    set({
      isFlipping: true,
      flipDirection: "forward",
    });
  },
  prevPage: () => {
    const { currentPage, isFlipping, isDragging } = get();
    if (isFlipping || isDragging) return;
    if (currentPage <= 0) return;
    set({
      isFlipping: true,
      flipDirection: "backward",
    });
  },
  setFlipping: (val) => set({ isFlipping: val }),
  setFlipProgress: (p) => set({ flipProgress: p }),
  setFlipDirection: (d) => set({ flipDirection: d }),
  setIsDragging: (val) => set({ isDragging: val }),
  toggleAutoPlay: () =>
    set((s) => ({
      isAutoPlay: !s.isAutoPlay,
    })),
  stopAutoPlay: () => set({ isAutoPlay: false }),
}));
