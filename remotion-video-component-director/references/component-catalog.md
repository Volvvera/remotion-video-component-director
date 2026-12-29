# 当前项目组件能力目录

这份目录描述的是当前 `my-video` 项目里已经可以直接调用的组件，不是搜索结果总表。

## 统计

- 可直接使用的动画组件：3 个
- RemotionUI 正式添加：1 个
- Remotion Bits 获取并整理到项目：2 个
- 工具包：`remotion`、`@remotion/cli`、`remotion-bits`

`remotion`、`@remotion/cli` 和 `remotion-bits` 是工具包，不计入组件数量。`remotion-ui init` 生成的 `welcome` 是项目示例 Composition，也不计入这 3 个可复用动画组件。

## 1. StaggeredFadeUp

代码名称：`StaggeredFadeUp`

文件：`src/remotion/primitives/staggered-fade-up.tsx`

```json
{
  "名称": "逐词淡入上移",
  "类型": "文字动画",
  "用途": ["标题", "口号", "重点信息"],
  "运动方式": ["淡入", "向上移动", "错开出现"],
  "适合气质": ["干净", "现代", "专业"],
  "输入内容": ["文字"],
  "建议时长": "1到3秒",
  "复杂程度": "低",
  "不适合": ["很长的段落", "需要同时展示很多图片"]
}
```

调用示例：

```tsx
<StaggeredFadeUp
  text="让创新连接世界"
  staggerInFrames={4}
  durationInFrames={16}
  fontSize={72}
  color="#ffffff"
/>
```

选择依据：短文字、品牌标题或口号，要求克制、清晰、逐词出现时使用。组件会把文字按空格分词，每个词错开几帧，以 `opacity` 和向上位移完成动画。

## 2. FadeIn

代码名称：`FadeIn`

文件：`src/remotion/bits/FadeIn.tsx`

```json
{
  "名称": "淡入文字",
  "类型": "文字动画",
  "用途": ["简单字幕", "片尾文字", "画面说明"],
  "运动方式": ["透明到清晰"],
  "适合气质": ["简洁", "安静", "克制"],
  "输入内容": ["文字"],
  "建议时长": "1到3秒",
  "复杂程度": "低",
  "不适合": ["需要强烈节奏", "需要逐字或逐词展示"]
}
```

调用示例：

```tsx
<FadeIn text="欢迎来到 NewCo" />
```

`text` 是可选参数，默认值是 `Hello World`。正式项目应传入实际文案。选择依据：只需要文字平稳出现，不需要额外运动时使用。

## 3. Carousel3D

代码名称：`Carousel3D`

文件：`src/remotion/bits/Carousel3D.tsx`

```json
{
  "名称": "三维旋转卡片轮播",
  "类型": "产品展示",
  "用途": ["产品展示", "图片画廊", "作品集展示"],
  "运动方式": ["三维旋转", "围绕中心旋转", "前后空间变化"],
  "适合气质": ["科技", "高端", "动态"],
  "输入内容": ["当前仅内置8张数字卡，无图片参数。需改造后才可展示产品，并补卡片底色；默认10秒一圈"],
  "建议时长": "4到8秒",
  "复杂程度": "中",
  "不适合": ["严肃纪录片", "信息密度很高的画面", "需要长时间阅读的卡片"]
}
```

选择依据：有多个产品或图片，需要空间层次和动态展示时使用。它用当前帧计算角度，再用正弦/余弦计算圆周上的横向和深度位置。若素材只有一张图、文案很长或镜头不足 4 秒，不要强行使用。

## 选择示例

需求：2 秒企业口号、正式、不要炫技。

```text
选择 StaggeredFadeUp 或 FadeIn
排除 Carousel3D：没有多张卡片/图片，且 3D 运动与正式短标题不匹配。
```

需求：5 秒展示 6 个产品、科技感、高端。

```text
先核对图片接口；当前版本不能直接选，优先六图分组静态陈列或改造后测试可见时长。
辅助组件可使用 StaggeredFadeUp 展示短标题，但不要再叠加多个复杂背景效果。
```

需求：一段 80 字实验说明、需要观众阅读。

```text
不选择 StaggeredFadeUp 和 Carousel3D。
使用静态排版或分段出现，优先保证可读性。
```

## 安装与验证事实

当前项目已执行：

```bash
npx remotion-ui@latest init my-video
npm install --save-dev remotion-bits
npx remotion-ui@latest add staggered-fade-up
npx tsc --noEmit
npm run build
```

`remotion-bits find` 只搜索目录，`remotion-bits fetch` 返回组件源码和元数据；它们本身不等于自动安装。当前两个 Bits 已经整理为本地文件，并通过 TypeScript 检查和项目 bundle 验证。
