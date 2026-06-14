import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useBookStore } from "@/store/bookStore";
import { BOOK_PAGES } from "@/data/bookData";

export const Controls: React.FC = () => {
  const {
    currentPage,
    isFlipping,
    isDragging,
    isAutoPlay,
    nextPage,
    prevPage,
    toggleAutoPlay,
    goToPage,
  } = useBookStore();

  const total = BOOK_PAGES.length;
  const disabled = isFlipping || isDragging;
  const canPrev = currentPage > 0 && !disabled;
  const canNext = currentPage < total - 1 && !disabled;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-5 pt-4 pointer-events-none">
      <div className="pointer-events-auto mx-auto w-full max-w-3xl">
        {/* 控制栏 */}
        <div
          className="relative rounded-2xl px-5 py-4 flex items-center gap-3 md:gap-5
                    bg-gradient-to-t from-ink-900/95 via-ink-800/90 to-ink-700/80
                    backdrop-blur-xl border border-parchment-200/10
                    shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]"
        >
          {/* 标题 */}
          <div className="hidden md:flex flex-col min-w-0 mr-2">
            <div className="flex items-center gap-2 text-warm-300">
              <Sparkles size={14} className="shrink-0 animate-sparkle" />
              <span className="font-title text-lg leading-none whitespace-nowrap">
                奇幻之旅
              </span>
            </div>
            <span className="text-[11px] font-serif text-parchment-300/60 mt-1 tracking-wider">
              3D 立体弹出故事书
            </span>
          </div>

          {/* 左箭头 */}
          <button
            className={`btn-icon w-10 h-10 md:w-11 md:h-11 shrink-0 ${
              !canPrev
                ? "opacity-30 cursor-not-allowed hover:bg-parchment-100/10 hover:border-parchment-200/20 hover:text-parchment-100 hover:shadow-none"
                : ""
            }`}
            onClick={() => canPrev && prevPage()}
            disabled={!canPrev}
            aria-label="上一页"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>

          {/* 页码指示器 */}
          <div className="flex-1 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {BOOK_PAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => !disabled && goToPage(i)}
                  className={`page-dot ${
                    i === currentPage ? "active" : ""
                  } ${disabled ? "cursor-not-allowed" : "cursor-pointer hover:bg-warm-400/70"}`}
                  aria-label={`第 ${i + 1} 页`}
                  disabled={disabled}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-serif tracking-widest">
              <span className="text-warm-400 font-bold tabular-nums text-sm font-title">
                {currentPage + 1}
              </span>
              <span className="text-parchment-400/50">/</span>
              <span className="text-parchment-300/60 tabular-nums">
                {total}
              </span>
            </div>
          </div>

          {/* 自动播放按钮 */}
          <button
            className={`btn-icon w-10 h-10 md:w-11 md:h-11 shrink-0 ${
              isAutoPlay
                ? "!bg-warm-500/50 !border-warm-400/70 !text-warm-100 shadow-glow"
                : ""
            }`}
            onClick={toggleAutoPlay}
            aria-label={isAutoPlay ? "暂停自动播放" : "自动播放"}
          >
            {isAutoPlay ? (
              <Pause size={18} strokeWidth={2.5} />
            ) : (
              <Play size={18} strokeWidth={2.5} className="translate-x-[1px]" />
            )}
          </button>

          {/* 右箭头 */}
          <button
            className={`btn-icon w-10 h-10 md:w-11 md:h-11 shrink-0 ${
              !canNext
                ? "opacity-30 cursor-not-allowed hover:bg-parchment-100/10 hover:border-parchment-200/20 hover:text-parchment-100 hover:shadow-none"
                : ""
            }`}
            onClick={() => canNext && nextPage()}
            disabled={!canNext}
            aria-label="下一页"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>

          {/* 首页重置 */}
          <button
            className="btn-icon w-9 h-9 shrink-0"
            onClick={() => !disabled && goToPage(0)}
            disabled={disabled}
            aria-label="回到首页"
            title="回到首页"
          >
            <RotateCcw size={16} strokeWidth={2} />
          </button>
        </div>

        {/* 提示文字 */}
        <div className="mt-3 text-center text-[11px] font-serif text-parchment-300/40 tracking-widest animate-floatUp">
          拖拽书页右下角或左下角 · 体验立体翻页
        </div>
      </div>
    </div>
  );
};
