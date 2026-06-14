import React, { useCallback, useEffect, useRef, useState } from "react";
import { PageContent } from "./PageContent";
import { BOOK_PAGES, BOOK_CONFIG } from "@/data/bookData";
import { useBookStore } from "@/store/bookStore";

export const PopUpBook: React.FC = () => {
  const {
    currentPage,
    isFlipping,
    flipDirection,
    isDragging,
    isAutoPlay,
    nextPage,
    prevPage,
    goToPage,
    setFlipping,
    setIsDragging,
    stopAutoPlay,
  } = useBookStore();

  const [flipAngle, setFlipAngle] = useState(0);
  const [zIndexMap, setZIndexMap] = useState<number[]>([]);
  const [activePageKey, setActivePageKey] = useState(0);

  const rightPageRef = useRef<HTMLDivElement>(null);
  const leftPageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const animFrame = useRef<number | null>(null);
  const autoTimer = useRef<number | null>(null);

  const total = BOOK_PAGES.length;

  // 初始化Z-Index
  useEffect(() => {
    setZIndexMap(BOOK_PAGES.map((_, i) => total - i));
  }, [total]);

  // 翻页动画完成检测
  useEffect(() => {
    if (!isFlipping) return;

    const targetAngle = flipDirection === "forward" ? -180 : 180;
    const startTime = performance.now();
    const duration = BOOK_CONFIG.flipDuration;
    const startAngle = flipAngle;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(t);
      const angle = startAngle + (targetAngle - startAngle) * eased;
      setFlipAngle(angle);

      if (t < 1) {
        animFrame.current = requestAnimationFrame(animate);
      } else {
        animFrame.current = null;
        // 完成翻页
        if (flipDirection === "forward") {
          goToPage(currentPage + 1);
          // 更新Z-Index：当前页下沉，下一页上来
          setZIndexMap((prev) => {
            const next = [...prev];
            const old = next[currentPage];
            next[currentPage] = 1;
            // 其他高于1的-1
            for (let i = 0; i < next.length; i++) {
              if (i !== currentPage && next[i] < old) {
                next[i] = next[i] + 1;
              }
            }
            return next;
          });
        } else {
          goToPage(currentPage - 1);
          setZIndexMap((prev) => {
            const next = [...prev];
            const prevIdx = currentPage - 1;
            const old = next[prevIdx];
            next[prevIdx] = total;
            for (let i = 0; i < next.length; i++) {
              if (i !== prevIdx && next[i] > old) {
                next[i] = next[i] - 1;
              }
            }
            return next;
          });
        }
        setFlipAngle(0);
        setFlipping(false);
        setActivePageKey((k) => k + 1);
      }
    };

    animFrame.current = requestAnimationFrame(animate);

    return () => {
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFlipping, flipDirection]);

  // 自动播放
  useEffect(() => {
    if (!isAutoPlay) {
      if (autoTimer.current) {
        clearTimeout(autoTimer.current);
        autoTimer.current = null;
      }
      return;
    }

    autoTimer.current = window.setTimeout(() => {
      if (currentPage >= total - 1) {
        // 到了最后一页，回到第一页
        useBookStore.setState({ isFlipping: true, flipDirection: "backward" });
        // 使用特殊方式回首页
        setTimeout(() => {
          goToPage(0);
          setZIndexMap(BOOK_PAGES.map((_, i) => total - i));
          setFlipAngle(0);
          useBookStore.setState({ isFlipping: false });
          setActivePageKey((k) => k + 1);
        }, BOOK_CONFIG.flipDuration);
      } else {
        nextPage();
      }
    }, BOOK_CONFIG.autoPlayInterval);

    return () => {
      if (autoTimer.current) clearTimeout(autoTimer.current);
    };
  }, [isAutoPlay, currentPage, total, nextPage, goToPage]);

  // 获取指针位置
  const getPointerX = (
    e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent,
  ) => {
    if ("touches" in e) {
      return (
        e.touches[0]?.clientX ??
        (e as TouchEvent).changedTouches[0]?.clientX ??
        0
      );
    }
    return (e as React.MouseEvent | MouseEvent).clientX;
  };

  // 开始拖拽右页（向前翻页）
  const handleRightDragStart = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (isFlipping) return;
      if (currentPage >= total - 1) return;
      if (isAutoPlay) stopAutoPlay();

      const x = getPointerX(e);
      dragStartX.current = x;
      dragStartAngle.current = flipAngle;
      setIsDragging(true);
    },
    [
      isFlipping,
      currentPage,
      total,
      flipAngle,
      isAutoPlay,
      stopAutoPlay,
      setIsDragging,
    ],
  );

  // 开始拖拽左页（向后翻页）
  const handleLeftDragStart = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (isFlipping) return;
      if (currentPage <= 0) return;
      if (isAutoPlay) stopAutoPlay();

      const x = getPointerX(e);
      dragStartX.current = x;
      dragStartAngle.current = flipAngle;
      setIsDragging(true);
    },
    [
      isFlipping,
      currentPage,
      flipAngle,
      isAutoPlay,
      stopAutoPlay,
      setIsDragging,
    ],
  );

  // 拖拽移动
  useEffect(() => {
    if (!isDragging) return;

    const ref = flipDirection === "forward" ? rightPageRef : leftPageRef;

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = getPointerX(e);
      const pageWidth = rect.width;
      const deltaX = x - dragStartX.current;
      // 左页拖拽从左向右
      const sign = flipDirection === "forward" ? -1 : 1;
      const angle = dragStartAngle.current + sign * (deltaX / pageWidth) * 200;
      const clamped =
        flipDirection === "forward"
          ? Math.max(-180, Math.min(0, angle))
          : Math.max(0, Math.min(180, angle));
      setFlipAngle(clamped);
    };

    const handleEnd = () => {
      setIsDragging(false);
      // 判断翻页完成还是回弹
      const threshold = flipDirection === "forward" ? -90 : 90;
      const shouldComplete =
        flipDirection === "forward"
          ? flipAngle <= threshold
          : flipAngle >= threshold;

      if (shouldComplete) {
        setFlipping(true);
      } else {
        // 回弹
        const startTime = performance.now();
        const duration = 450;
        const start = flipAngle;
        const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
        const snapBack = (now: number) => {
          const t = Math.min(1, (now - startTime) / duration);
          setFlipAngle(start * (1 - easeOut(t)));
          if (t < 1) {
            animFrame.current = requestAnimationFrame(snapBack);
          } else {
            animFrame.current = null;
          }
        };
        animFrame.current = requestAnimationFrame(snapBack);
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchmove", handleMove, { passive: true });
    window.addEventListener("touchend", handleEnd);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, flipDirection, flipAngle, setIsDragging, setFlipping]);

  // 在拖拽时设置方向
  useEffect(() => {
    if (isDragging && !isFlipping) {
      // noop - 方向由拖拽起点决定
    }
  }, [isDragging, isFlipping]);

  // 获取当前页+下一页
  const leftPage = currentPage;
  const rightPage = currentPage + 1;

  const showFlipPage = isFlipping || isDragging;

  // 翻转的那一页
  const flippingPageIndex = flipDirection === "forward" ? rightPage : leftPage;

  // 翻页中Z-index管理
  const getPageZ = (idx: number, side: "left" | "right") => {
    if (showFlipPage && idx === flippingPageIndex) {
      // 翻转的页面始终在最上
      return total + 10;
    }
    return zIndexMap[idx] ?? 1;
  };

  return (
    <div className="book-perspective w-full h-full flex items-center justify-center p-4">
      {/* 封面外盒 */}
      <div
        className="book-container relative shadow-book rounded-lg"
        style={{
          width: "min(90vw, 1100px)",
          height: "min(70vh, 620px)",
        }}
      >
        {/* 书底阴影 */}
        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-[50%]"
          style={{
            width: "85%",
            height: "40px",
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(6px)",
            zIndex: -1,
          }}
        />

        {/* 外层封皮（左） */}
        <div
          className="book-cover absolute top-0 bottom-0 left-0 rounded-l-lg"
          style={{
            width: "50%",
            transform: "translateZ(-8px) translateX(-4px)",
          }}
        >
          <div className="absolute inset-3 flex flex-col items-center justify-center text-parchment-50 text-center opacity-80">
            <div className="text-[10px] tracking-[0.5em] mb-4 opacity-60">
              POP-UP STORYBOOK
            </div>
            <h1 className="font-title text-4xl mb-4 text-warm-300 drop-shadow-lg">
              奇
              <br />
              幻
              <br />
              之
              <br />旅
            </h1>
            <div className="w-12 h-px bg-warm-400/60 my-4" />
            <div className="font-serif text-xs opacity-70">
              3D · 立体弹出故事书
            </div>
          </div>
        </div>

        {/* 外层封皮（右） */}
        <div
          className="book-cover absolute top-0 bottom-0 right-0 rounded-r-lg"
          style={{
            width: "50%",
            transform: "translateZ(-8px) translateX(4px)",
          }}
        />

        {/* 书脊 */}
        <div
          className="book-spine absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: "18px",
            transform: "translateX(-9px) translateZ(-2px)",
          }}
        />

        {/* 左侧页面容器 */}
        <div
          className="absolute top-0 bottom-0 left-0 overflow-hidden rounded-l-md"
          style={{ width: "50%", clipPath: "inset(0)" }}
        >
          {/* 显示左侧页面 - 堆叠式 */}
          {BOOK_PAGES.map((page, idx) => {
            if (idx > currentPage) return null;
            const isLeftCurrent = idx === leftPage;

            // 翻转中：左页若为翻页对象则隐藏（被翻转层代替）
            if (
              showFlipPage &&
              idx === flippingPageIndex &&
              flipDirection === "backward"
            ) {
              return null;
            }

            return (
              <div
                key={`left-${idx}`}
                ref={idx === leftPage ? leftPageRef : undefined}
                className="absolute inset-0"
                style={{
                  zIndex: getPageZ(idx, "left"),
                }}
              >
                {/* 左页拖拽区 */}
                {isLeftCurrent && idx > 0 && !isFlipping && (
                  <div
                    className={`absolute left-0 bottom-0 w-20 h-24 drag-zone z-30 ${
                      isDragging && flipDirection === "backward"
                        ? ""
                        : "page-curl-hint page-curl-left"
                    }`}
                    onMouseDown={handleLeftDragStart}
                    onTouchStart={handleLeftDragStart}
                  >
                    <div className="absolute bottom-2 left-2 text-[10px] font-serif text-parchment-700/70 pointer-events-none">
                      ← 拖拽
                    </div>
                  </div>
                )}
                <div className="w-full h-full shadow-page border-r border-parchment-400/30">
                  <PageContent
                    key={`left-content-${idx}-${activePageKey}`}
                    page={page}
                    isActive={isLeftCurrent}
                  />
                </div>
                {/* 左页书脊阴影 */}
                <div
                  className="absolute top-0 bottom-0 right-0 pointer-events-none"
                  style={{
                    width: "30px",
                    background:
                      "linear-gradient(90deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.22) 100%)",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 右侧页面容器 */}
        <div
          className="absolute top-0 bottom-0 right-0 overflow-hidden rounded-r-md"
          style={{ width: "50%", clipPath: "inset(0)" }}
        >
          {BOOK_PAGES.map((page, idx) => {
            if (idx < rightPage) return null;
            const isRightCurrent = idx === rightPage;

            if (
              showFlipPage &&
              idx === flippingPageIndex &&
              flipDirection === "forward"
            ) {
              return null;
            }

            return (
              <div
                key={`right-${idx}`}
                ref={idx === rightPage ? rightPageRef : undefined}
                className="absolute inset-0"
                style={{ zIndex: getPageZ(idx, "right") }}
              >
                {/* 右页拖拽区 */}
                {isRightCurrent && idx < total - 1 && !isFlipping && (
                  <div
                    className={`absolute right-0 bottom-0 w-20 h-24 drag-zone z-30 ${
                      isDragging && flipDirection === "forward"
                        ? ""
                        : "page-curl-hint page-curl-right"
                    }`}
                    onMouseDown={handleRightDragStart}
                    onTouchStart={handleRightDragStart}
                  >
                    <div className="absolute bottom-2 right-2 text-[10px] font-serif text-parchment-700/70 pointer-events-none">
                      拖拽 →
                    </div>
                  </div>
                )}
                <div className="w-full h-full shadow-page border-l border-parchment-400/30">
                  <PageContent
                    key={`right-content-${idx}-${activePageKey}`}
                    page={page}
                    isActive={isRightCurrent}
                  />
                </div>
                {/* 右页书脊阴影 */}
                <div
                  className="absolute top-0 bottom-0 left-0 pointer-events-none"
                  style={{
                    width: "30px",
                    background:
                      "linear-gradient(270deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.22) 100%)",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 中间翻页动画层 */}
        {showFlipPage && (
          <div
            className="absolute top-0 bottom-0 overflow-hidden"
            style={{
              width: "50%",
              zIndex: total + 20,
              left: flipDirection === "forward" ? "50%" : "0%",
              transform: `translateZ(30px)`,
            }}
          >
            <div
              className={`page-3d ${isDragging ? "dragging" : ""} ${
                flipDirection === "forward"
                  ? "page-right-origin"
                  : "page-left-origin"
              }`}
              style={{
                transform: `rotateY(${flipAngle}deg)`,
                width: "200%",
              }}
            >
              {/* 正面（右页）/ 背面（左页） */}
              {flipDirection === "forward" ? (
                <>
                  <div className="page-face front" style={{ width: "50%" }}>
                    {rightPage < total && (
                      <PageContent
                        key={`flip-front-${activePageKey}`}
                        page={BOOK_PAGES[rightPage]}
                        isActive={false}
                      />
                    )}
                    <div
                      className="absolute top-0 bottom-0 right-0 pointer-events-none"
                      style={{
                        width: "30px",
                        background:
                          "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.28) 100%)",
                      }}
                    />
                  </div>
                  <div
                    className="page-face back"
                    style={{ width: "50%", left: "50%" }}
                  >
                    {rightPage < total && (
                      <div className="w-full h-full scale-x-[-1]">
                        <PageContent
                          key={`flip-back-${activePageKey}`}
                          page={BOOK_PAGES[rightPage]}
                          isActive={false}
                        />
                      </div>
                    )}
                    <div
                      className="absolute top-0 bottom-0 left-0 pointer-events-none"
                      style={{
                        width: "30px",
                        background:
                          "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)",
                      }}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="page-face back"
                    style={{ width: "50%", left: "50%" }}
                  >
                    {leftPage >= 0 && (
                      <div className="w-full h-full">
                        <PageContent
                          key={`flip-l-front-${activePageKey}`}
                          page={BOOK_PAGES[leftPage]}
                          isActive={false}
                        />
                      </div>
                    )}
                    <div
                      className="absolute top-0 bottom-0 left-0 pointer-events-none"
                      style={{
                        width: "30px",
                        background:
                          "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)",
                      }}
                    />
                  </div>
                  <div className="page-face front" style={{ width: "50%" }}>
                    {leftPage >= 0 && (
                      <div className="w-full h-full scale-x-[-1]">
                        <PageContent
                          key={`flip-l-back-${activePageKey}`}
                          page={BOOK_PAGES[leftPage]}
                          isActive={false}
                        />
                      </div>
                    )}
                    <div
                      className="absolute top-0 bottom-0 right-0 pointer-events-none"
                      style={{
                        width: "30px",
                        background:
                          "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.28) 100%)",
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* 中间装订装饰线 */}
        <div
          className="absolute top-0 bottom-0 left-1/2 pointer-events-none z-[100]"
          style={{
            width: "2px",
            transform: "translateX(-1px)",
            background:
              "linear-gradient(180deg, rgba(90,61,20,0) 0%, rgba(90,61,20,0.7) 8%, rgba(90,61,20,0.8) 50%, rgba(90,61,20,0.7) 92%, rgba(90,61,20,0) 100%)",
          }}
        />
      </div>
    </div>
  );
};
