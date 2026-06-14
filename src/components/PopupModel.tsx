import React from "react";
import type { PopupType } from "@/data/bookData";

interface Props {
  type: PopupType;
  scale?: number;
  delay?: number;
  active: boolean;
}

export const PopupModel: React.FC<Props> = ({
  type,
  scale = 1,
  delay = 0,
  active,
}) => {
  const size = 100 * scale;

  const animationStyle: React.CSSProperties = active
    ? {
        animation: `popup-rise 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}ms both`,
      }
    : {
        opacity: 0,
        transform: "translateZ(0) rotateX(90deg) scale(0.5)",
      };

  const containerStyle: React.CSSProperties = {
    width: size,
    height: size,
    ...animationStyle,
  };

  return (
    <div style={containerStyle} className="relative">
      {type === "house" && <HouseModel />}
      {type === "tree" && <TreeModel />}
      {type === "flower" && <FlowerModel />}
      {type === "heart" && <HeartModel />}
      {type === "castle" && <CastleModel />}
    </div>
  );
};

/* ===== 小屋模型 ===== */
const HouseModel: React.FC = () => (
  <div
    className="absolute inset-0 flex items-end justify-center"
    style={{ transformStyle: "preserve-3d" }}
  >
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-2xl">
      {/* 地面阴影 */}
      <ellipse cx="60" cy="115" rx="45" ry="5" fill="rgba(0,0,0,0.2)" />
      {/* 墙体 */}
      <g style={{ transformOrigin: "60px 80px", transform: "rotateX(5deg)" }}>
        <rect
          x="25"
          y="55"
          width="70"
          height="55"
          fill="#FFF0DC"
          stroke="#8B6914"
          strokeWidth="1.5"
          rx="2"
        />
        {/* 砖块纹理 */}
        <line
          x1="25"
          y1="70"
          x2="95"
          y2="70"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="25"
          y1="85"
          x2="95"
          y2="85"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="25"
          y1="100"
          x2="95"
          y2="100"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="45"
          y1="55"
          x2="45"
          y2="70"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="75"
          y1="55"
          x2="75"
          y2="70"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="35"
          y1="70"
          x2="35"
          y2="85"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="60"
          y1="70"
          x2="60"
          y2="85"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="85"
          y1="70"
          x2="85"
          y2="85"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="45"
          y1="85"
          x2="45"
          y2="100"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
        <line
          x1="75"
          y1="85"
          x2="75"
          y2="100"
          stroke="#E5BE74"
          strokeWidth="0.5"
        />
      </g>
      {/* 屋顶 */}
      <polygon
        points="15,58 60,15 105,58"
        fill="#E85555"
        stroke="#8B1A1A"
        strokeWidth="1.5"
      />
      <polygon points="20,58 60,22 100,58" fill="#F47171" opacity="0.6" />
      {/* 屋顶装饰线 */}
      <line x1="60" y1="15" x2="60" y2="30" stroke="#8B1A1A" strokeWidth="1" />
      {/* 烟囱 */}
      <rect
        x="82"
        y="28"
        width="10"
        height="20"
        fill="#8B6914"
        stroke="#5A3D14"
        strokeWidth="1"
      />
      {/* 窗户 */}
      <rect
        x="34"
        y="72"
        width="16"
        height="16"
        fill="#90CAF9"
        stroke="#5A3D14"
        strokeWidth="1.5"
        rx="1"
      />
      <line x1="42" y1="72" x2="42" y2="88" stroke="#5A3D14" strokeWidth="1" />
      <line x1="34" y1="80" x2="50" y2="80" stroke="#5A3D14" strokeWidth="1" />
      {/* 窗户反光 */}
      <rect x="36" y="74" width="5" height="6" fill="white" opacity="0.6" />
      {/* 门 */}
      <rect
        x="65"
        y="85"
        width="16"
        height="25"
        fill="#8B6914"
        stroke="#5A3D14"
        strokeWidth="1.5"
        rx="1"
      />
      <circle cx="78" cy="98" r="1.2" fill="#FFD700" />
    </svg>
  </div>
);

/* ===== 树木模型 ===== */
const TreeModel: React.FC = () => (
  <div
    className="absolute inset-0 flex items-end justify-center"
    style={{ transformStyle: "preserve-3d" }}
  >
    <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-2xl">
      <ellipse cx="50" cy="118" rx="32" ry="4" fill="rgba(0,0,0,0.2)" />
      {/* 树干 */}
      <g style={{ transformOrigin: "50px 90px", transform: "rotateX(5deg)" }}>
        <rect
          x="42"
          y="85"
          width="16"
          height="32"
          fill="#8B5A2B"
          stroke="#5A3D14"
          strokeWidth="1.5"
          rx="1"
        />
        <line
          x1="48"
          y1="90"
          x2="48"
          y2="115"
          stroke="#5A3D14"
          strokeWidth="0.8"
        />
        <line
          x1="53"
          y1="88"
          x2="53"
          y2="112"
          stroke="#5A3D14"
          strokeWidth="0.6"
        />
      </g>
      {/* 树冠 底层 */}
      <g style={{ transformOrigin: "50px 75px" }}>
        <ellipse
          cx="50"
          cy="72"
          rx="38"
          ry="26"
          fill="#4A7C59"
          stroke="#2F503C"
          strokeWidth="1.5"
        />
        <ellipse cx="50" cy="70" rx="32" ry="22" fill="#5FA264" opacity="0.7" />
      </g>
      {/* 树冠 中层 */}
      <g style={{ transformOrigin: "50px 50px" }}>
        <ellipse
          cx="50"
          cy="48"
          rx="30"
          ry="22"
          fill="#5FA264"
          stroke="#396348"
          strokeWidth="1.5"
        />
        <ellipse cx="50" cy="46" rx="24" ry="18" fill="#88BE8C" opacity="0.7" />
      </g>
      {/* 树冠 顶层 */}
      <g style={{ transformOrigin: "50px 28px" }}>
        <ellipse
          cx="50"
          cy="25"
          rx="20"
          ry="18"
          fill="#88BE8C"
          stroke="#4A7C59"
          strokeWidth="1.5"
        />
        <ellipse cx="50" cy="23" rx="14" ry="12" fill="#B7DAB9" opacity="0.6" />
      </g>
      {/* 高光点 */}
      <circle cx="38" cy="35" r="2" fill="#DDEEDD" opacity="0.8" />
      <circle cx="58" cy="55" r="1.5" fill="#DDEEDD" opacity="0.7" />
      <circle cx="42" cy="75" r="1.5" fill="#DDEEDD" opacity="0.6" />
    </svg>
  </div>
);

/* ===== 花朵模型 ===== */
const FlowerModel: React.FC = () => (
  <div
    className="absolute inset-0 flex items-end justify-center"
    style={{ transformStyle: "preserve-3d" }}
  >
    <svg viewBox="0 0 80 100" className="w-full h-full drop-shadow-xl">
      <ellipse cx="40" cy="98" rx="18" ry="2.5" fill="rgba(0,0,0,0.15)" />
      {/* 花茎 */}
      <path
        d="M40 95 Q38 70 40 48"
        stroke="#4A7C59"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* 叶子 */}
      <ellipse
        cx="28"
        cy="78"
        rx="10"
        ry="5"
        fill="#5FA264"
        stroke="#396348"
        strokeWidth="1"
        transform="rotate(-30 28 78)"
      />
      <line
        x1="28"
        y1="78"
        x2="18"
        y2="75"
        stroke="#396348"
        strokeWidth="0.8"
      />
      <ellipse
        cx="52"
        cy="68"
        rx="8"
        ry="4"
        fill="#5FA264"
        stroke="#396348"
        strokeWidth="1"
        transform="rotate(25 52 68)"
      />
      {/* 花瓣 */}
      <g style={{ transformOrigin: "40px 38px" }}>
        {/* 底层花瓣 */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <ellipse
            key={i}
            cx="40"
            cy="22"
            rx="9"
            ry="14"
            fill="#F48FB1"
            stroke="#D81B60"
            strokeWidth="1"
            transform={`rotate(${angle} 40 38)`}
          />
        ))}
        {/* 内层花瓣 */}
        {[30, 90, 150, 210, 270, 330].map((angle, i) => (
          <ellipse
            key={`inner-${i}`}
            cx="40"
            cy="26"
            rx="6"
            ry="10"
            fill="#F8BBD0"
            stroke="#EC407A"
            strokeWidth="0.8"
            transform={`rotate(${angle} 40 38)`}
            opacity="0.9"
          />
        ))}
        {/* 花心 */}
        <circle
          cx="40"
          cy="38"
          r="7"
          fill="#FFD54F"
          stroke="#F9A825"
          strokeWidth="1.5"
        />
        <circle cx="40" cy="38" r="4" fill="#FFEE58" />
        {/* 花心点 */}
        <circle cx="37" cy="36" r="0.8" fill="#8B6914" />
        <circle cx="42" cy="35" r="0.8" fill="#8B6914" />
        <circle cx="43" cy="40" r="0.8" fill="#8B6914" />
        <circle cx="38" cy="41" r="0.8" fill="#8B6914" />
      </g>
    </svg>
  </div>
);

/* ===== 爱心模型 ===== */
const HeartModel: React.FC = () => (
  <div
    className="absolute inset-0 flex items-center justify-center"
    style={{ transformStyle: "preserve-3d" }}
  >
    <svg viewBox="0 0 100 90" className="w-full h-full drop-shadow-2xl">
      <defs>
        <linearGradient id="heartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF6B9D" />
          <stop offset="100%" stopColor="#E91E63" />
        </linearGradient>
      </defs>
      <path
        d="M50 82 C20 60 5 45 5 28 C5 15 15 5 28 5 C38 5 46 12 50 20 C54 12 62 5 72 5 C85 5 95 15 95 28 C95 45 80 60 50 82 Z"
        fill="url(#heartGrad)"
        stroke="#AD1457"
        strokeWidth="2"
      />
      {/* 高光 */}
      <ellipse
        cx="32"
        cy="20"
        rx="8"
        ry="5"
        fill="white"
        opacity="0.5"
        transform="rotate(-30 32 20)"
      />
      <ellipse
        cx="68"
        cy="18"
        rx="4"
        ry="3"
        fill="white"
        opacity="0.35"
        transform="rotate(-20 68 18)"
      />
      {/* 小爱心 */}
      <g
        style={{
          transformOrigin: "50px 45px",
          transform: "scale(0.25) translate(-130px, -60px)",
        }}
      >
        <path
          d="M50 82 C20 60 5 45 5 28 C5 15 15 5 28 5 C38 5 46 12 50 20 C54 12 62 5 72 5 C85 5 95 15 95 28 C95 45 80 60 50 82 Z"
          fill="#FF8FAA"
        />
      </g>
    </svg>
  </div>
);

/* ===== 城堡模型 ===== */
const CastleModel: React.FC = () => (
  <div
    className="absolute inset-0 flex items-end justify-center"
    style={{ transformStyle: "preserve-3d" }}
  >
    <svg viewBox="0 0 160 140" className="w-full h-full drop-shadow-2xl">
      <ellipse cx="80" cy="138" rx="65" ry="5" fill="rgba(0,0,0,0.2)" />

      {/* 主墙体 */}
      <rect
        x="35"
        y="70"
        width="90"
        height="65"
        fill="#E8EAF6"
        stroke="#5C6BC0"
        strokeWidth="1.5"
      />

      {/* 左塔楼 */}
      <rect
        x="18"
        y="55"
        width="28"
        height="80"
        fill="#C5CAE9"
        stroke="#3949AB"
        strokeWidth="1.5"
      />
      {/* 左塔顶 */}
      <polygon
        points="18,55 32,30 46,55"
        fill="#7986CB"
        stroke="#283593"
        strokeWidth="1.5"
      />
      <rect
        x="26"
        y="48"
        width="12"
        height="10"
        fill="#7986CB"
        stroke="#283593"
        strokeWidth="1"
      />

      {/* 右塔楼 */}
      <rect
        x="114"
        y="55"
        width="28"
        height="80"
        fill="#C5CAE9"
        stroke="#3949AB"
        strokeWidth="1.5"
      />
      {/* 右塔顶 */}
      <polygon
        points="114,55 128,30 142,55"
        fill="#7986CB"
        stroke="#283593"
        strokeWidth="1.5"
      />
      <rect
        x="122"
        y="48"
        width="12"
        height="10"
        fill="#7986CB"
        stroke="#283593"
        strokeWidth="1"
      />

      {/* 中央高塔 */}
      <rect
        x="65"
        y="38"
        width="30"
        height="97"
        fill="#D1C4E9"
        stroke="#4527A0"
        strokeWidth="1.5"
      />
      {/* 中央尖顶 */}
      <polygon
        points="65,38 80,10 95,38"
        fill="#9575CD"
        stroke="#311B92"
        strokeWidth="1.5"
      />
      <circle cx="80" cy="14" r="3" fill="#FFD700" />
      {/* 旗帜 */}
      <line x1="80" y1="10" x2="80" y2="2" stroke="#8B6914" strokeWidth="1.2" />
      <polygon points="80,2 92,5 80,8" fill="#E85555" />

      {/* 城垛 */}
      <g fill="#7986CB" stroke="#283593" strokeWidth="1">
        <rect x="35" y="65" width="8" height="6" />
        <rect x="47" y="65" width="8" height="6" />
        <rect x="59" y="65" width="6" height="6" />
        <rect x="95" y="65" width="6" height="6" />
        <rect x="105" y="65" width="8" height="6" />
        <rect x="117" y="65" width="8" height="6" />
      </g>

      {/* 大门 */}
      <path
        d="M70 135 L70 100 Q80 88 90 100 L90 135 Z"
        fill="#8B6914"
        stroke="#5A3D14"
        strokeWidth="1.5"
      />
      <path
        d="M72 135 L72 102 Q80 92 88 102 L88 135"
        fill="none"
        stroke="#5A3D14"
        strokeWidth="0.8"
      />
      <circle cx="85" cy="118" r="1.2" fill="#FFD700" />

      {/* 窗户 */}
      <g>
        {/* 主墙窗 */}
        <circle
          cx="52"
          cy="92"
          r="5"
          fill="#90CAF9"
          stroke="#3949AB"
          strokeWidth="1.2"
        />
        <line
          x1="52"
          y1="87"
          x2="52"
          y2="97"
          stroke="#3949AB"
          strokeWidth="0.8"
        />
        <line
          x1="47"
          y1="92"
          x2="57"
          y2="92"
          stroke="#3949AB"
          strokeWidth="0.8"
        />
        <circle
          cx="108"
          cy="92"
          r="5"
          fill="#90CAF9"
          stroke="#3949AB"
          strokeWidth="1.2"
        />
        <line
          x1="108"
          y1="87"
          x2="108"
          y2="97"
          stroke="#3949AB"
          strokeWidth="0.8"
        />
        <line
          x1="103"
          y1="92"
          x2="113"
          y2="92"
          stroke="#3949AB"
          strokeWidth="0.8"
        />
        {/* 塔楼窗 */}
        <rect
          x="27"
          y="80"
          width="10"
          height="14"
          fill="#90CAF9"
          stroke="#283593"
          strokeWidth="1.2"
          rx="1"
        />
        <rect
          x="123"
          y="80"
          width="10"
          height="14"
          fill="#90CAF9"
          stroke="#283593"
          strokeWidth="1.2"
          rx="1"
        />
        {/* 高塔窗 */}
        <path
          d="M75 60 Q80 52 85 60 L85 70 L75 70 Z"
          fill="#90CAF9"
          stroke="#311B92"
          strokeWidth="1.2"
        />
      </g>

      {/* 闪光 */}
      <circle cx="80" cy="14" r="2" fill="#FFD700" opacity="0.8">
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  </div>
);
