export type PopupType = "house" | "tree" | "flower" | "heart" | "castle";

export interface PopupConfig {
  type: PopupType;
  x: number; // % relative to page
  y: number; // % relative to page
  scale?: number;
  delay?: number;
}

export interface BookPageData {
  id: number;
  title: string;
  subtitle?: string;
  content: string;
  gradient: [string, string];
  accent: string;
  popups?: PopupConfig[];
  decorations?: {
    stars?: number;
    dots?: { color: string; count: number }[];
  };
}

export const BOOK_PAGES: BookPageData[] = [
  {
    id: 1,
    title: "奇幻森林的秘密",
    subtitle: "第一章",
    content:
      "很久很久以前，在翠绿的森林深处，住着一只爱冒险的小兔子。它总是好奇地探索着每一个角落，寻找着传说中的魔法之家。",
    gradient: ["#E8F5E9", "#C8E6C9"],
    accent: "#4A7C59",
    popups: [
      { type: "tree", x: 18, y: 52, scale: 1.2 },
      { type: "tree", x: 72, y: 55, scale: 0.9 },
      { type: "flower", x: 42, y: 82, scale: 0.8, delay: 200 },
      { type: "flower", x: 55, y: 85, scale: 0.7, delay: 350 },
    ],
    decorations: {
      stars: 6,
      dots: [
        { color: "#88BE8C", count: 12 },
        { color: "#B7DAB9", count: 8 },
      ],
    },
  },
  {
    id: 2,
    title: "温暖的小木屋",
    subtitle: "第二章",
    content:
      "穿过森林，小兔子发现了一座温暖的小木屋。屋顶是鲜亮的红色，窗户里透出柔和的灯光，烟囱飘着袅袅炊烟。",
    gradient: ["#FFF3E0", "#FFE0B2"],
    accent: "#E8A838",
    popups: [
      { type: "house", x: 50, y: 58, scale: 1.4 },
      { type: "tree", x: 14, y: 60, scale: 0.8 },
      { type: "flower", x: 28, y: 85, scale: 0.6, delay: 400 },
      { type: "flower", x: 75, y: 83, scale: 0.65, delay: 500 },
    ],
    decorations: {
      stars: 4,
      dots: [
        { color: "#FFC984", count: 10 },
        { color: "#E8A838", count: 6 },
      ],
    },
  },
  {
    id: 3,
    title: "花园里的惊喜",
    subtitle: "第三章",
    content:
      "小木屋后面有一个美丽的花园。五彩缤纷的花朵竞相开放，蝴蝶翩翩起舞，空气中弥漫着甜蜜的花香。",
    gradient: ["#FCE4EC", "#F8BBD0"],
    accent: "#D81B60",
    popups: [
      { type: "flower", x: 22, y: 62, scale: 1.1 },
      { type: "flower", x: 40, y: 70, scale: 0.9, delay: 150 },
      { type: "flower", x: 58, y: 65, scale: 1.0, delay: 300 },
      { type: "flower", x: 76, y: 68, scale: 0.85, delay: 450 },
      { type: "heart", x: 50, y: 28, scale: 1.2, delay: 600 },
    ],
    decorations: {
      stars: 5,
      dots: [
        { color: "#F48FB1", count: 14 },
        { color: "#F8BBD0", count: 10 },
      ],
    },
  },
  {
    id: 4,
    title: "星光下的城堡",
    subtitle: "第四章",
    content:
      "夜幕降临，远方出现了一座梦幻的城堡。月光洒在城堡的尖顶上，闪烁着银色的光芒。故事还在继续……",
    gradient: ["#E8EAF6", "#C5CAE9"],
    accent: "#3949AB",
    popups: [
      { type: "castle", x: 50, y: 52, scale: 1.3 },
      { type: "tree", x: 12, y: 65, scale: 0.7 },
      { type: "tree", x: 85, y: 68, scale: 0.7 },
      { type: "heart", x: 50, y: 22, scale: 0.9, delay: 500 },
    ],
    decorations: {
      stars: 18,
      dots: [
        { color: "#9FA8DA", count: 8 },
        { color: "#7986CB", count: 5 },
      ],
    },
  },
];

export const BOOK_CONFIG = {
  flipDuration: 1100,
  autoPlayInterval: 6000,
  totalPages: BOOK_PAGES.length,
};
