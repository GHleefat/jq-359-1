## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React 应用"] --> B["立体书组件 (PopUpBook)"]
        A --> C["控制面板组件 (Controls)"]
        B --> D["书页组件 (BookPage)"]
        B --> E["翻页动画引擎 (FlipEngine)"]
        B --> F["3D弹出模型 (PopUpModel)"]
        D --> G["页面内容 (图片/文字)"]
        F --> H["房子模型 (House)"]
        F --> I["树木模型 (Tree)"]
    end
    subgraph "状态管理"
        J["Zustand Store"] --> K["当前页码"]
        J --> L["翻页状态"]
        J --> M["自动播放状态"]
    end
    A --> J
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript + Vite
- **3D渲染**：CSS 3D Transforms（翻页效果）+ @react-three/fiber + @react-three/drei（3D弹出模型）
- **状态管理**：Zustand
- **样式方案**：Tailwind CSS
- **初始化工具**：vite-init（react-ts 模板）
- **后端**：无（纯前端项目）
- **数据**：内置Mock数据（书页内容、3D模型配置）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 立体书主页面，展示3D翻页书 |

## 4. 核心技术方案

### 4.1 翻页动画实现

采用CSS 3D Transform实现翻页效果：
- 每页由正面和背面组成，通过 `rotateY` 实现翻转
- 翻页时书页绕Y轴旋转0°→180°，透视角度提供3D纵深感
- 鼠标拖拽时实时计算旋转角度，松手后根据角度自动完成翻页或回弹
- 翻页动画使用 `requestAnimationFrame` 驱动，缓动函数实现自然手感

### 4.2 3D弹出模型实现

使用 @react-three/fiber + @react-three/drei 渲染3D模型：
- 3D模型层覆盖在书页上方，仅当对应页面翻到时渲染
- 弹出动画：模型从扁平（scaleY=0）到立体（scaleY=1）的过渡，模拟真实立体书的折叠弹出
- 模型使用基础几何体组合：Box + Cone（房子）、Cylinder + Sphere（树木）
- 材质使用暖色调MeshStandardMaterial

### 4.3 拖拽交互

- 监听书页角落的 mousedown/touchstart 事件
- 拖拽过程中计算鼠标位移与翻页角度的映射
- 松手判断：角度超过90°则完成翻页，否则回弹
- 添加拖拽提示动画（书角微翘）

## 5. 数据模型

### 5.1 书页数据结构

```typescript
interface BookPage {
  id: number
  title: string
  backgroundImage: string
  content: string
  popupModel?: {
    type: 'house' | 'tree' | 'flower'
    position: [number, number, number]
    scale: number
  }
}
```

### 5.2 书籍配置

```typescript
interface BookConfig {
  pages: BookPage[]
  autoPlayInterval: number
  flipDuration: number
}
```
