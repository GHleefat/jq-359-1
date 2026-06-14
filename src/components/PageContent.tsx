import React, { useMemo } from "react";
import { PopupModel } from "./PopupModel";
import type { BookPageData } from "@/data/bookData";

interface Props {
  page: BookPageData;
  isActive: boolean;
}

export const PageContent: React.FC<Props> = ({ page, isActive }) => {
  const bgStyle: React.CSSProperties = {
    background: `linear-gradient(135deg, ${page.gradient[0]} 0%, ${page.gradient[1]} 100%)`,
  };

  const stars = useMemo(() => {
    if (!page.decorations?.stars) return [];
    return Array.from({ length: page.decorations.stars }).map((_, i) => ({
      id: i,
      x: 5 + Math.random() * 90,
      y: 5 + Math.random() * 50,
      size: 6 + Math.random() * 8,
      delay: Math.random() * 2000,
      dur: 1.5 + Math.random() * 2,
    }));
  }, [page.id]);

  const dots = useMemo(() => {
    if (!page.decorations?.dots) return [];
    const arr: { color: string; x: number; y: number; size: number }[] = [];
    page.decorations.dots.forEach((d) => {
      for (let i = 0; i < d.count; i++) {
        arr.push({
          color: d.color,
          x: Math.random() * 100,
          y: 60 + Math.random() * 38,
          size: 2 + Math.random() * 4,
        });
      }
    });
    return arr;
  }, [page.id]);

  return (
    <div
      className="relative w-full h-full paper-texture overflow-hidden book-select-none"
      style={bgStyle}
    >
      {/* 装饰背景点 */}
      {dots.map((d, i) => (
        <div
          key={`dot-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.size,
            height: d.size,
            background: d.color,
            opacity: 0.5,
          }}
        />
      ))}

      {/* 星星装饰 */}
      {stars.map((s) => (
        <div
          key={`star-${s.id}`}
          className="star"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: s.size,
            animationDelay: `${s.delay}ms`,
            animationDuration: `${s.dur}s`,
          }}
        >
          ✦
        </div>
      ))}

      {/* 装饰花纹顶部 */}
      <div className="absolute top-3 left-6 right-6 ornament opacity-50" />

      {/* 标题区域 */}
      <div className="relative z-10 px-8 pt-8 pb-4">
        {page.subtitle && (
          <div
            className="font-serif text-xs tracking-[0.3em] mb-2 opacity-70"
            style={{ color: page.accent }}
          >
            {page.subtitle}
          </div>
        )}
        <h2
          className="font-title text-2xl md:text-3xl leading-tight mb-3"
          style={{ color: page.accent }}
        >
          {page.title}
        </h2>
        <div
          className="w-16 h-0.5 rounded-full mb-4"
          style={{ background: page.accent, opacity: 0.4 }}
        />
        <p className="font-story text-sm md:text-[15px] leading-8 text-ink-800/85 tracking-wide">
          {page.content}
        </p>
      </div>

      {/* 花纹分隔 */}
      <div
        className="absolute left-8 right-8 ornament opacity-40"
        style={{ top: "65%" }}
      />

      {/* 弹出式3D模型 */}
      <div className="popup-stage z-20">
        {page.popups?.map((p, i) => (
          <div
            key={`popup-${i}`}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <PopupModel
              type={p.type}
              scale={p.scale}
              delay={p.delay}
              active={isActive}
            />
          </div>
        ))}
      </div>

      {/* 底部装饰花纹 */}
      <div className="absolute bottom-3 left-6 right-6 ornament opacity-40" />

      {/* 书角渐变阴影 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 100%, rgba(0,0,0,0.18) 0%, transparent 45%), radial-gradient(ellipse at 100% 100%, rgba(0,0,0,0.18) 0%, transparent 45%)",
        }}
      />
    </div>
  );
};
