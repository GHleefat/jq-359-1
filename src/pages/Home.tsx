import React from "react";
import { PopUpBook } from "@/components/PopUpBook";
import { Controls } from "@/components/Controls";

const Home: React.FC = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* 背景装饰 - 漂浮光晕 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(circle, #E8A838 0%, transparent 70%)",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -bottom-32 -right-20 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, #4A7C59 0%, transparent 70%)",
            animation: "float 10s ease-in-out 2s infinite reverse",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #D81B60 0%, transparent 60%)",
            animation: "float 12s ease-in-out 4s infinite",
          }}
        />

        {/* 飘浮粒子 */}
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full opacity-40"
            style={{
              width: 3 + Math.random() * 5,
              height: 3 + Math.random() * 5,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background:
                i % 3 === 0 ? "#FFD700" : i % 3 === 1 ? "#FFC984" : "#B7DAB9",
              animation: `float-drift ${
                6 + Math.random() * 8
              }s ease-in-out ${Math.random() * 6}s infinite`,
              boxShadow: "0 0 8px currentColor",
            }}
          />
        ))}
      </div>

      {/* 顶部标题栏 */}
      <header className="relative z-40 pt-5 pb-2 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 animate-floatUp">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0
                       bg-gradient-to-br from-warm-400 to-warm-600
                       shadow-glow text-ink-900"
          >
            <span className="font-title text-2xl leading-none">书</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="font-title text-2xl text-parchment-50 leading-tight">
              立体翻页故事书
            </h1>
            <p className="text-[11px] font-serif text-parchment-300/50 tracking-[0.2em]">
              POP-UP · 3D · INTERACTIVE
            </p>
          </div>
        </div>

        <div
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full
                      bg-parchment-100/5 border border-parchment-200/10 backdrop-blur-md
                      animate-floatUp"
          style={{ animationDelay: "100ms" }}
        >
          <div className="w-2 h-2 rounded-full bg-forest-400 animate-pulse" />
          <span className="text-[11px] font-serif text-parchment-300/70 tracking-widest">
            4 章 · 弹出式立体模型
          </span>
        </div>
      </header>

      {/* 主体 3D 书 */}
      <main className="relative z-10 h-[calc(100vh-200px)]">
        <PopUpBook />
      </main>

      {/* 底部控制面板 */}
      <Controls />

      {/* 全局漂浮动画 keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.05); }
          66% { transform: translate(-20px, 30px) scale(0.98); }
        }
        @keyframes float-drift {
          0%, 100% { transform: translate(0, 0); opacity: 0.3; }
          50% { transform: translate(20px, -40px); opacity: 0.7; }
        }
      `}</style>
    </div>
  );
};

export default Home;
