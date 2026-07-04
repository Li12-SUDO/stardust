const PptxGenJS = require("pptxgenjs");

const pptx = new PptxGenJS();
pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
pptx.layout = "WIDE";
pptx.author = "Stardust Team";
pptx.company = "Stardust";
pptx.subject = "Stardust 时尚电商平台项目演讲";

// ============ 设计常量 ============
const C = {
  black: "1A1A1A",
  gold: "C9A961",
  goldLight: "E8D9B0",
  white: "FFFFFF",
  bg: "F5F5F5",
  bgCard: "FAFAFA",
  text: "333333",
  textLight: "999999",
  textMuted: "BBBBBB",
  line: "E0E0E0",
  red: "C8443A",
  green: "4A7C59",
};

const FONT = { title: "Georgia", body: "Helvetica Neue", mono: "Consolas" };

// ============ 辅助函数 ============

/** 添加页面编号 */
function addPageNumber(slide, num) {
  slide.slideNumber({ x: 12.5, y: 7.0, w: 0.6, h: 0.3, fontFace: FONT.body, fontSize: 9, color: C.textMuted, align: "right" });
}

/** 添加顶部金色装饰线 */
function addTopAccent(slide) {
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.04, fill: { color: C.gold } });
}

/** 添加底部细线 */
function addBottomLine(slide) {
  slide.addShape(pptx.ShapeType.line, { x: 0.8, y: 7.1, w: 11.7, h: 0, line: { color: C.line, width: 0.5 } });
}

/** 添加页脚文字 */
function addFooter(slide, text) {
  slide.addText(text, { x: 0.8, y: 7.0, w: 4, h: 0.3, fontFace: FONT.body, fontSize: 9, color: C.textMuted });
}

/** 章节标题页 */
function sectionPage(num, title, subtitle) {
  const slide = pptx.addSlide();
  slide.background = { color: C.black };
  // 大编号
  slide.addText(String(num).padStart(2, "0"), {
    x: 0.8, y: 1.8, w: 3, h: 2,
    fontFace: FONT.title, fontSize: 72, bold: true, color: C.gold, align: "left",
  });
  // 金色分隔线
  slide.addShape(pptx.ShapeType.line, { x: 0.85, y: 4.0, w: 2, h: 0, line: { color: C.gold, width: 2 } });
  // 标题
  slide.addText(title, {
    x: 0.8, y: 4.2, w: 11, h: 0.8,
    fontFace: FONT.title, fontSize: 36, bold: true, color: C.white, align: "left",
  });
  // 副标题
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.8, y: 5.1, w: 11, h: 0.5,
      fontFace: FONT.body, fontSize: 16, color: C.textMuted, align: "left",
    });
  }
  return slide;
}

/** 内容页通用模板 */
function contentPage(title, kicker) {
  const slide = pptx.addSlide();
  slide.background = { color: C.white };
  addTopAccent(slide);
  // Kicker（小标签）
  if (kicker) {
    slide.addText(kicker.toUpperCase(), {
      x: 0.8, y: 0.45, w: 6, h: 0.3,
      fontFace: FONT.body, fontSize: 10, bold: true, color: C.gold, charSpacing: 3, align: "left",
    });
  }
  // 标题
  slide.addText(title, {
    x: 0.8, y: 0.75, w: 11, h: 0.6,
    fontFace: FONT.title, fontSize: 28, bold: true, color: C.black, align: "left",
  });
  // 标题下金色短线
  slide.addShape(pptx.ShapeType.line, { x: 0.85, y: 1.45, w: 0.6, h: 0, line: { color: C.gold, width: 2.5 } });
  addBottomLine(slide);
  addFooter(slide, "Stardust 时尚电商平台");
  return slide;
}

/** 卡片 */
function addCard(slide, x, y, w, h, opts = {}) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h,
    fill: { color: opts.fill || C.bgCard },
    line: { color: opts.border || C.line, width: 0.5 },
    rectRadius: 0.08,
  });
}

// ============================================================
// SLIDE 1: 封面
// ============================================================
{
  const slide = pptx.addSlide();
  slide.background = { color: C.black };
  // 顶部金色线
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.06, fill: { color: C.gold } });
  // 底部金色线
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 7.44, w: 13.333, h: 0.06, fill: { color: C.gold } });

  // 品牌名
  slide.addText("STARDUST", {
    x: 0, y: 2.0, w: 13.333, h: 1.2,
    fontFace: FONT.title, fontSize: 60, bold: true, color: C.white, align: "center", charSpacing: 8,
  });
  // 金色分隔
  slide.addShape(pptx.ShapeType.line, { x: 5.67, y: 3.3, w: 2, h: 0, line: { color: C.gold, width: 2 } });
  // 副标题
  slide.addText("时尚电商平台 · 项目演讲", {
    x: 0, y: 3.5, w: 13.333, h: 0.5,
    fontFace: FONT.body, fontSize: 18, color: C.gold, align: "center", charSpacing: 4,
  });
  // 技术标签
  slide.addText("Vue 3  ·  Spring Boot  ·  MyBatis  ·  MySQL", {
    x: 0, y: 5.2, w: 13.333, h: 0.4,
    fontFace: FONT.body, fontSize: 13, color: C.textMuted, align: "center", charSpacing: 2,
  });
  // 底部署名
  slide.addText("Stardust Team  ·  2026", {
    x: 0, y: 6.8, w: 13.333, h: 0.3,
    fontFace: FONT.body, fontSize: 11, color: C.textMuted, align: "center",
  });
}

// ============================================================
// SLIDE 2: 目录
// ============================================================
{
  const slide = contentPage("目录", "Contents");
  const items = [
    { num: "01", title: "项目概述", desc: "项目背景与核心价值" },
    { num: "02", title: "技术架构", desc: "前后端分离架构设计" },
    { num: "03", title: "数据库设计", desc: "11 张表的数据模型" },
    { num: "04", title: "核心功能", desc: "九大功能模块详解" },
    { num: "05", title: "业务流程", desc: "购物全流程闭环" },
    { num: "06", title: "页面展示", desc: "前端界面与交互" },
    { num: "07", title: "技术亮点", desc: "安全 · 性能 · 工程化" },
    { num: "08", title: "总结展望", desc: "项目成果与未来规划" },
  ];
  const colW = 5.6;
  const rowH = 1.25;
  items.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.8 + col * (colW + 0.5);
    const y = 1.8 + row * rowH;
    addCard(slide, x, y, colW, 1.0);
    // 编号
    slide.addText(item.num, {
      x: x + 0.2, y: y + 0.15, w: 0.8, h: 0.7,
      fontFace: FONT.title, fontSize: 28, bold: true, color: C.gold, align: "center", valign: "middle",
    });
    // 标题
    slide.addText(item.title, {
      x: x + 1.1, y: y + 0.15, w: colW - 1.3, h: 0.35,
      fontFace: FONT.body, fontSize: 15, bold: true, color: C.black, align: "left",
    });
    // 描述
    slide.addText(item.desc, {
      x: x + 1.1, y: y + 0.52, w: colW - 1.3, h: 0.3,
      fontFace: FONT.body, fontSize: 11, color: C.textLight, align: "left",
    });
  });
}

// ============================================================
// SLIDE 3: 章节页 01 - 项目概述
// ============================================================
sectionPage(1, "项目概述", "Project Overview");

// ============================================================
// SLIDE 4: 项目概述
// ============================================================
{
  const slide = contentPage("项目概述", "About the Project");
  // 左侧大段文字
  slide.addText([
    { text: "Stardust", options: { bold: true, color: C.gold, fontSize: 16 } },
    { text: " 是一款面向年轻女性消费者的时尚电商平台，复刻 Revolve 高级时尚视觉风格，构建完整的移动端电商购物体验。\n\n", options: { fontSize: 13 } },
    { text: "项目采用前后端分离架构，前端基于 Vue 3 构建移动端优先的 SPA 应用，后端使用 Spring Boot + MyBatis 提供 RESTful API，MySQL 进行数据持久化。\n\n", options: { fontSize: 13 } },
    { text: "覆盖从商品浏览、购物车、下单支付到售后退货的完整电商闭环。", options: { fontSize: 13 } },
  ], {
    x: 0.8, y: 1.8, w: 6.5, h: 4.5,
    fontFace: FONT.body, color: C.text, align: "left", valign: "top", lineSpacingMultiple: 1.5,
  });

  // 右侧数据卡片
  const stats = [
    { num: "11", label: "数据库表", color: C.gold },
    { num: "13", label: "前端页面", color: C.black },
    { num: "9", label: "Controller", color: C.gold },
    { num: "30+", label: "商品数据", color: C.black },
  ];
  stats.forEach((s, i) => {
    const x = 8.0 + (i % 2) * 2.3;
    const y = 1.8 + Math.floor(i / 2) * 1.7;
    addCard(slide, x, y, 2.1, 1.5, { fill: s.color });
    slide.addText(s.num, {
      x, y: y + 0.2, w: 2.1, h: 0.8,
      fontFace: FONT.title, fontSize: 36, bold: true, color: C.white, align: "center", valign: "middle",
    });
    slide.addText(s.label, {
      x, y: y + 1.0, w: 2.1, h: 0.4,
      fontFace: FONT.body, fontSize: 11, color: C.white, align: "center",
    });
  });
}

// ============================================================
// SLIDE 5: 目标用户与设计风格
// ============================================================
{
  const slide = contentPage("目标用户与设计风格", "Target & Design");

  // 左侧 - 目标用户
  addCard(slide, 0.8, 1.8, 5.6, 4.5);
  slide.addText("目标用户", {
    x: 1.1, y: 2.0, w: 5, h: 0.4,
    fontFace: FONT.body, fontSize: 14, bold: true, color: C.gold, charSpacing: 2,
  });
  const users = [
    { icon: "♀", title: "年轻女性消费者", desc: "喜爱时尚服饰的 18-35 岁女性" },
    { icon: "★", title: "追求品质购物", desc: "注重商品品质与购物体验" },
    { icon: "⚡", title: "移动端优先", desc: "习惯手机购物，注重交互流畅" },
  ];
  users.forEach((u, i) => {
    const y = 2.6 + i * 1.15;
    slide.addText(u.icon, { x: 1.1, y, w: 0.5, h: 0.5, fontSize: 18, color: C.gold, align: "center", valign: "middle" });
    slide.addText(u.title, { x: 1.7, y, w: 4.2, h: 0.3, fontFace: FONT.body, fontSize: 13, bold: true, color: C.black });
    slide.addText(u.desc, { x: 1.7, y: y + 0.32, w: 4.2, h: 0.3, fontFace: FONT.body, fontSize: 11, color: C.textLight });
  });

  // 右侧 - 设计风格
  addCard(slide, 6.8, 1.8, 5.6, 4.5);
  slide.addText("设计风格", {
    x: 7.1, y: 2.0, w: 5, h: 0.4,
    fontFace: FONT.body, fontSize: 14, bold: true, color: C.gold, charSpacing: 2,
  });
  const styles = [
    { label: "主色调", value: "黑白极简 + 金色点缀", swatch: [C.black, C.gold, C.white] },
    { label: "字体", value: "标题 Georgia · 正文 Helvetica" },
    { label: "布局", value: "移动端优先，最大宽度 480px 居中" },
    { label: "交互", value: "触摸优化，按钮最小 44px 点击区域" },
  ];
  styles.forEach((s, i) => {
    const y = 2.6 + i * 0.85;
    slide.addText(s.label, { x: 7.1, y, w: 1.6, h: 0.3, fontFace: FONT.body, fontSize: 11, bold: true, color: C.textLight });
    slide.addText(s.value, { x: 8.8, y, w: 3.4, h: 0.3, fontFace: FONT.body, fontSize: 12, color: C.text });
    if (s.swatch) {
      s.swatch.forEach((c, j) => {
        slide.addShape(pptx.ShapeType.ellipse, { x: 10.5 + j * 0.5, y, w: 0.3, h: 0.3, fill: { color: c }, line: { color: C.line, width: 0.5 } });
      });
    }
  });
}

// ============================================================
// SLIDE 6: 章节页 02 - 技术架构
// ============================================================
sectionPage(2, "技术架构", "Tech Stack & Architecture");

// ============================================================
// SLIDE 7: 技术栈
// ============================================================
{
  const slide = contentPage("技术栈一览", "Technology Stack");

  // 前端
  addCard(slide, 0.8, 1.8, 5.6, 4.8, { fill: C.white, border: C.gold });
  slide.addText("FRONTEND", { x: 1.1, y: 2.0, w: 5, h: 0.35, fontFace: FONT.body, fontSize: 11, bold: true, color: C.gold, charSpacing: 3 });
  slide.addShape(pptx.ShapeType.line, { x: 1.1, y: 2.4, w: 1.5, h: 0, line: { color: C.gold, width: 1.5 } });
  const feTech = [
    ["Vue 3", "Composition API · <script setup>"],
    ["Vite", "极速构建与热更新"],
    ["Pinia", "轻量状态管理"],
    ["Vue Router 4", "Hash 模式路由 + 守卫拦截"],
    ["TypeScript", "类型安全"],
    ["Tailwind CSS", "原子化样式 + CSS 变量"],
    ["Axios", "HTTP 请求 + 拦截器"],
    ["Lucide Icons", "线性极简图标"],
  ];
  feTech.forEach((t, i) => {
    const y = 2.6 + i * 0.5;
    slide.addText("●", { x: 1.1, y, w: 0.3, h: 0.3, fontSize: 8, color: C.gold, valign: "middle" });
    slide.addText(t[0], { x: 1.4, y, w: 1.8, h: 0.3, fontFace: FONT.body, fontSize: 12, bold: true, color: C.black, valign: "middle" });
    slide.addText(t[1], { x: 3.2, y, w: 3, h: 0.3, fontFace: FONT.body, fontSize: 10, color: C.textLight, valign: "middle" });
  });

  // 后端
  addCard(slide, 6.9, 1.8, 5.6, 4.8, { fill: C.white, border: C.gold });
  slide.addText("BACKEND", { x: 7.2, y: 2.0, w: 5, h: 0.35, fontFace: FONT.body, fontSize: 11, bold: true, color: C.gold, charSpacing: 3 });
  slide.addShape(pptx.ShapeType.line, { x: 7.2, y: 2.4, w: 1.5, h: 0, line: { color: C.gold, width: 1.5 } });
  const beTech = [
    ["Spring Boot 2.7", "Java 17 · 自动配置"],
    ["MyBatis", "XML Mapper · SQL 灵活控制"],
    ["MySQL 8.0", "utf8mb4 · InnoDB 引擎"],
    ["BCrypt", "密码哈希加密存储"],
    ["Bean Validation", "DTO 参数校验注解"],
    ["@Transactional", "声明式事务管理"],
    ["CORS Config", "限定源的跨域安全策略"],
    ["Global Exception", "统一异常处理 · 不泄露细节"],
  ];
  beTech.forEach((t, i) => {
    const y = 2.6 + i * 0.5;
    slide.addText("●", { x: 7.2, y, w: 0.3, h: 0.3, fontSize: 8, color: C.gold, valign: "middle" });
    slide.addText(t[0], { x: 7.5, y, w: 2.2, h: 0.3, fontFace: FONT.body, fontSize: 12, bold: true, color: C.black, valign: "middle" });
    slide.addText(t[1], { x: 9.7, y, w: 2.5, h: 0.3, fontFace: FONT.body, fontSize: 10, color: C.textLight, valign: "middle" });
  });
}

// ============================================================
// SLIDE 8: 系统架构图
// ============================================================
{
  const slide = contentPage("系统架构设计", "System Architecture");

  // 三层架构图
  const layers = [
    {
      title: "前端层 (Frontend)",
      color: C.gold,
      items: ["Vue 3 SPA", "Vue Router", "Pinia Store", "Axios", "Tailwind CSS"],
      y: 1.9, h: 1.3,
    },
    {
      title: "后端层 (Backend)",
      color: C.black,
      items: ["Spring Boot", "Controller", "Service", "MyBatis Mapper", "Global Exception"],
      y: 3.6, h: 1.3,
    },
    {
      title: "数据层 (Database)",
      color: C.gold,
      items: ["MySQL 8.0", "user / product / order", "address / cart / review", "order_refund / banner / message", "category / order_item"],
      y: 5.3, h: 1.3,
    },
  ];

  layers.forEach(layer => {
    // 背景条
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.5, y: layer.y, w: 10.3, h: layer.h,
      fill: { color: C.bgCard }, line: { color: layer.color, width: 1.5 }, rectRadius: 0.06,
    });
    // 左侧标签
    slide.addShape(pptx.ShapeType.rect, {
      x: 1.5, y: layer.y, w: 2.8, h: layer.h,
      fill: { color: layer.color }, line: { color: layer.color, width: 1.5 },
    });
    slide.addText(layer.title, {
      x: 1.5, y: layer.y, w: 2.8, h: layer.h,
      fontFace: FONT.body, fontSize: 13, bold: true, color: C.white, align: "center", valign: "middle",
    });
    // 内容项
    const itemW = 7.0 / layer.items.length;
    layer.items.forEach((item, i) => {
      slide.addText(item, {
        x: 4.5 + i * itemW, y: layer.y, w: itemW, h: layer.h,
        fontFace: FONT.body, fontSize: 11, color: C.text, align: "center", valign: "middle",
      });
      if (i < layer.items.length - 1) {
        slide.addShape(pptx.ShapeType.line, {
          x: 4.5 + (i + 1) * itemW, y: layer.y + 0.25, w: 0, h: layer.h - 0.5,
          line: { color: C.line, width: 0.5 },
        });
      }
    });
  });

  // 连接箭头
  [3.25, 4.95].forEach(y => {
    slide.addShape(pptx.ShapeType.downArrow, { x: 6.5, y, w: 0.35, h: 0.3, fill: { color: C.gold } });
  });

  // 右侧标注
  slide.addText("RESTful API  ·  统一响应格式 Result<T>", {
    x: 4.5, y: 3.25, w: 7, h: 0.3, fontFace: FONT.body, fontSize: 9, color: C.textMuted, align: "center",
  });
  slide.addText("MyBatis XML Mapper  ·  事务管理", {
    x: 4.5, y: 4.95, w: 7, h: 0.3, fontFace: FONT.body, fontSize: 9, color: C.textMuted, align: "center",
  });
}

// ============================================================
// SLIDE 9: 章节页 03 - 数据库设计
// ============================================================
sectionPage(3, "数据库设计", "Database Design");

// ============================================================
// SLIDE 10: 数据库表结构
// ============================================================
{
  const slide = contentPage("数据库表结构", "Database Schema · 11 Tables");

  const tables = [
    { name: "user", desc: "用户表", color: C.gold },
    { name: "category", desc: "商品分类表", color: C.black },
    { name: "product", desc: "商品表", color: C.gold },
    { name: "banner", desc: "首页轮播图表", color: C.black },
    { name: "address", desc: "收货地址表", color: C.gold },
    { name: "cart", desc: "购物车表", color: C.black },
    { name: "orders", desc: "订单表", color: C.gold },
    { name: "order_item", desc: "订单项表(快照)", color: C.black },
    { name: "message", desc: "消息表", color: C.gold },
    { name: "order_refund", desc: "退货/售后表", color: C.red },
    { name: "review", desc: "商品评价表", color: C.green },
  ];

  const colW = 3.65;
  const rowH = 1.15;
  tables.forEach((t, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.8 + col * (colW + 0.25);
    const y = 1.8 + row * (rowH + 0.15);
    addCard(slide, x, y, colW, rowH, { fill: C.white });
    // 左侧色条
    slide.addShape(pptx.ShapeType.rect, { x, y, w: 0.08, h: rowH, fill: { color: t.color } });
    // 表名
    slide.addText(t.name, {
      x: x + 0.25, y: y + 0.15, w: colW - 0.4, h: 0.35,
      fontFace: FONT.mono, fontSize: 14, bold: true, color: C.black, align: "left",
    });
    // 描述
    slide.addText(t.desc, {
      x: x + 0.25, y: y + 0.55, w: colW - 0.4, h: 0.3,
      fontFace: FONT.body, fontSize: 11, color: C.textLight, align: "left",
    });
  });

  // 底部说明
  slide.addText("MySQL 8.0  ·  utf8mb4 字符集  ·  InnoDB 引擎  ·  外键约束保证数据完整性", {
    x: 0.8, y: 6.4, w: 11.5, h: 0.3,
    fontFace: FONT.body, fontSize: 10, color: C.textMuted, align: "center", italic: true,
  });
}

// ============================================================
// SLIDE 11: 核心ER关系
// ============================================================
{
  const slide = contentPage("核心数据关系", "Entity Relationships");

  // 用文本框模拟 ER 图
  const boxes = [
    { name: "USER", x: 0.8, y: 2.2, w: 2.2, h: 1.4, color: C.gold, fields: ["id (PK)", "username", "password (BCrypt)", "avatar"] },
    { name: "ORDER", x: 5.2, y: 2.2, w: 2.2, h: 1.4, color: C.gold, fields: ["id (PK)", "user_id (FK)", "status", "total_amount"] },
    { name: "PRODUCT", x: 9.6, y: 2.2, w: 2.2, h: 1.4, color: C.gold, fields: ["id (PK)", "name", "price", "stock"] },
    { name: "ADDRESS", x: 0.8, y: 4.6, w: 2.2, h: 1.2, color: C.black, fields: ["id (PK)", "user_id (FK)", "detail"] },
    { name: "ORDER_ITEM", x: 5.2, y: 4.6, w: 2.2, h: 1.2, color: C.black, fields: ["id (PK)", "order_id (FK)", "product_name (快照)"] },
    { name: "REVIEW", x: 9.6, y: 4.6, w: 2.2, h: 1.2, color: C.black, fields: ["id (PK)", "order_id (FK)", "rating", "content"] },
  ];

  boxes.forEach(b => {
    slide.addShape(pptx.ShapeType.roundRect, { x: b.x, y: b.y, w: b.w, h: b.h, fill: { color: C.bgCard }, line: { color: b.color, width: 1.5 }, rectRadius: 0.05 });
    slide.addShape(pptx.ShapeType.rect, { x: b.x, y: b.y, w: b.w, h: 0.35, fill: { color: b.color } });
    slide.addText(b.name, { x: b.x, y: b.y, w: b.w, h: 0.35, fontFace: FONT.mono, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle" });
    b.fields.forEach((f, i) => {
      slide.addText(f, { x: b.x + 0.15, y: b.y + 0.42 + i * 0.22, w: b.w - 0.3, h: 0.2, fontFace: FONT.mono, fontSize: 9, color: C.text, align: "left" });
    });
  });

  // 连接线
  // User -> Order
  slide.addShape(pptx.ShapeType.line, { x: 3.0, y: 2.9, w: 2.2, h: 0, line: { color: C.gold, width: 1.5 } });
  slide.addText("1:N", { x: 3.8, y: 2.65, w: 0.6, h: 0.25, fontFace: FONT.body, fontSize: 8, color: C.gold, align: "center" });
  // Order -> OrderItem
  slide.addShape(pptx.ShapeType.line, { x: 6.3, y: 3.6, w: 0, h: 1.0, line: { color: C.gold, width: 1.5 } });
  slide.addText("1:N", { x: 6.35, y: 3.95, w: 0.6, h: 0.25, fontFace: FONT.body, fontSize: 8, color: C.gold, align: "center" });
  // User -> Address
  slide.addShape(pptx.ShapeType.line, { x: 1.9, y: 3.6, w: 0, h: 1.0, line: { color: C.gold, width: 1.5 } });
  slide.addText("1:N", { x: 1.95, y: 3.95, w: 0.6, h: 0.25, fontFace: FONT.body, fontSize: 8, color: C.gold, align: "center" });
  // Order -> Review
  slide.addShape(pptx.ShapeType.line, { x: 7.4, y: 5.2, w: 2.2, h: 0, line: { color: C.gold, width: 1.5 } });
  slide.addText("1:1", { x: 8.2, y: 4.95, w: 0.6, h: 0.25, fontFace: FONT.body, fontSize: 8, color: C.gold, align: "center" });
  // Product -> OrderItem
  slide.addShape(pptx.ShapeType.line, { x: 10.7, y: 3.6, w: 0, h: 1.0, line: { color: C.gold, width: 1.5 } });
  slide.addText("1:N", { x: 10.75, y: 3.95, w: 0.6, h: 0.25, fontFace: FONT.body, fontSize: 8, color: C.gold, align: "center" });

  slide.addText("实体间通过外键关联，订单项采用商品快照机制保留下单时的商品信息", {
    x: 0.8, y: 6.3, w: 11, h: 0.3, fontFace: FONT.body, fontSize: 10, color: C.textMuted, align: "center", italic: true,
  });
}

// ============================================================
// SLIDE 12: 章节页 04 - 核心功能
// ============================================================
sectionPage(4, "核心功能", "Core Features");

// ============================================================
// SLIDE 13: 功能模块总览
// ============================================================
{
  const slide = contentPage("九大功能模块", "Feature Modules");

  const modules = [
    { icon: "🏠", title: "首页展示", desc: "搜索 · 轮播 · 功能区 · 商品推荐", color: C.gold },
    { icon: "📂", title: "分类浏览", desc: "左菜单联动 · 右商品滚动同步", color: C.black },
    { icon: "👗", title: "商品详情", desc: "多图轮播 · 价格库存 · 加购购买", color: C.gold },
    { icon: "🛒", title: "购物车", desc: "增删改 · 选中结算 · 费用汇总", color: C.black },
    { icon: "💳", title: "支付系统", desc: "微信/支付宝 · 地址选择 · 支付成功", color: C.gold },
    { icon: "📦", title: "订单管理", desc: "状态流水线 · 详情查看 · 删除订单", color: C.black },
    { icon: "📍", title: "收货地址", desc: "增删改查 · 默认地址 · 用户隔离", color: C.gold },
    { icon: "⭐", title: "商品评价", desc: "星级评分 · 文字评价 · 匿名选项", color: C.black },
    { icon: "↩️", title: "售后退货", desc: "退货申请 · 撤销退货 · 状态追踪", color: C.red },
  ];

  const colW = 3.65;
  const rowH = 1.45;
  modules.forEach((m, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.8 + col * (colW + 0.25);
    const y = 1.8 + row * (rowH + 0.15);
    addCard(slide, x, y, colW, rowH, { fill: C.white });
    slide.addShape(pptx.ShapeType.rect, { x, y, w: 0.08, h: rowH, fill: { color: m.color } });
    slide.addText(m.icon, { x: x + 0.25, y: y + 0.2, w: 0.6, h: 0.5, fontSize: 22, align: "center", valign: "middle" });
    slide.addText(m.title, { x: x + 0.95, y: y + 0.2, w: colW - 1.1, h: 0.35, fontFace: FONT.body, fontSize: 14, bold: true, color: C.black, valign: "middle" });
    slide.addText(m.desc, { x: x + 0.95, y: y + 0.6, w: colW - 1.1, h: 0.6, fontFace: FONT.body, fontSize: 10, color: C.textLight, valign: "top" });
  });
}

// ============================================================
// SLIDE 14: 章节页 05 - 业务流程
// ============================================================
sectionPage(5, "业务流程", "Business Flow");

// ============================================================
// SLIDE 15: 购物核心流程
// ============================================================
{
  const slide = contentPage("购物核心流程", "Shopping Flow · 浏览到售后全闭环");

  const flow = [
    { step: "01", title: "浏览商品", desc: "首页 / 分类 / 搜索", color: C.gold },
    { step: "02", title: "商品详情", desc: "查看图片与信息", color: C.black },
    { step: "03", title: "加入购物车", desc: "或直接立即购买", color: C.gold },
    { step: "04", title: "结算下单", desc: "选择商品 · 创建订单", color: C.black },
    { step: "05", title: "支付", desc: "选择支付方式与地址", color: C.gold },
    { step: "06", title: "待收货", desc: "支付成功 · 等待收货", color: C.black },
    { step: "07", title: "确认收货", desc: "待评价状态", color: C.gold },
    { step: "08", title: "评价 / 售后", desc: "文字评价或申请退货", color: C.red },
  ];

  const stepW = 1.35;
  const gap = 0.15;
  flow.forEach((s, i) => {
    const x = 0.8 + i * (stepW + gap);
    // 卡片
    addCard(slide, x, 2.2, stepW, 2.2, { fill: C.bgCard });
    // 顶部色条
    slide.addShape(pptx.ShapeType.rect, { x, y: 2.2, w: stepW, h: 0.06, fill: { color: s.color } });
    // 步骤号
    slide.addText(s.step, {
      x, y: 2.4, w: stepW, h: 0.5,
      fontFace: FONT.title, fontSize: 24, bold: true, color: s.color, align: "center", valign: "middle",
    });
    // 标题
    slide.addText(s.title, {
      x, y: 3.0, w: stepW, h: 0.35,
      fontFace: FONT.body, fontSize: 12, bold: true, color: C.black, align: "center", valign: "middle",
    });
    // 描述
    slide.addText(s.desc, {
      x, y: 3.4, w: stepW, h: 0.6,
      fontFace: FONT.body, fontSize: 9, color: C.textLight, align: "center", valign: "top",
    });
    // 箭头
    if (i < flow.length - 1) {
      slide.addText("→", {
        x: x + stepW - 0.05, y: 3.0, w: gap + 0.1, h: 0.35,
        fontSize: 14, color: C.gold, align: "center", valign: "middle",
      });
    }
  });

  // 订单状态流转说明
  slide.addText("订单状态流转", {
    x: 0.8, y: 5.0, w: 11, h: 0.35,
    fontFace: FONT.body, fontSize: 12, bold: true, color: C.gold, align: "left",
  });

  const statuses = [
    { label: "pending", text: "待付款", color: C.red },
    { label: "shipping", text: "待收货", color: C.gold },
    { label: "review", text: "待评价", color: C.green },
    { label: "done", text: "已完成", color: C.textMuted },
    { label: "after-sale", text: "退货/售后", color: C.red },
  ];
  statuses.forEach((s, i) => {
    const x = 0.8 + i * 2.35;
    addCard(slide, x, 5.5, 2.1, 0.65, { fill: s.color });
    slide.addText(s.text, { x, y: 5.5, w: 2.1, h: 0.35, fontFace: FONT.body, fontSize: 12, bold: true, color: C.white, align: "center", valign: "middle" });
    slide.addText(s.label, { x, y: 5.83, w: 2.1, h: 0.25, fontFace: FONT.mono, fontSize: 8, color: C.white, align: "center" });
    if (i < statuses.length - 1) {
      slide.addText("→", { x: x + 2.1, y: 5.5, w: 0.25, h: 0.65, fontSize: 14, color: C.gold, align: "center", valign: "middle" });
    }
  });
}

// ============================================================
// SLIDE 16: 章节页 06 - 页面展示
// ============================================================
sectionPage(6, "页面展示", "UI Showcase");

// ============================================================
// SLIDE 17: 前端页面总览
// ============================================================
{
  const slide = contentPage("前端页面总览", "13 Pages · Mobile First");

  const pages = [
    { name: "首页 Home", desc: "搜索 · 轮播 · 功能区 · 商品瀑布流 · 底部导航", icon: "🏠" },
    { name: "分类 Category", desc: "左侧菜单 6 分类 · 右侧商品双列网格 · 滚动联动", icon: "📂" },
    { name: "商品详情 Detail", desc: "多图轮播 · 价格库存 · 加购 · 立即购买(登录拦截)", icon: "👗" },
    { name: "购物车 Cart", desc: "商品选择 · 数量加减 · 费用汇总 · 去付款", icon: "🛒" },
    { name: "支付 Payment", desc: "微信/支付宝 · 默认地址选中 · 支付成功页", icon: "💳" },
    { name: "订单列表 Orders", desc: "5 个状态 Tab · 订单卡片 · 去付款/收货/评价", icon: "📦" },
    { name: "订单详情 Detail", desc: "状态流水线 · 收货地址 · 商品列表 · 退货信息", icon: "📋" },
    { name: "收货地址 Address", desc: "增删改查 · 默认地址 · 按用户隔离", icon: "📍" },
    { name: "评价 Review", desc: "星级评分 · 文字 textarea · 字数计数", icon: "⭐" },
    { name: "搜索 Search", desc: "搜索历史 · 热门搜索 · 实时商品结果", icon: "🔍" },
    { name: "消息 Message", desc: "店铺 · 物流 · 订阅号 · 客服消息", icon: "✉️" },
    { name: "我的 Mine", desc: "用户信息 · 订单入口 · 地址 · 帮助 · 退出", icon: "👤" },
    { name: "登录 Login", desc: "登录/注册切换 · 密码 BCrypt · 路由守卫", icon: "🔑" },
  ];

  const colW = 3.65;
  const rowH = 1.25;
  pages.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.8 + col * (colW + 0.25);
    const y = 1.8 + row * (rowH + 0.15);
    addCard(slide, x, y, colW, rowH, { fill: C.white });
    slide.addText(p.icon, { x: x + 0.15, y: y + 0.2, w: 0.5, h: 0.5, fontSize: 18, align: "center", valign: "middle" });
    slide.addText(p.name, { x: x + 0.7, y: y + 0.18, w: colW - 0.85, h: 0.3, fontFace: FONT.body, fontSize: 12, bold: true, color: C.black });
    slide.addText(p.desc, { x: x + 0.7, y: y + 0.52, w: colW - 0.85, h: 0.6, fontFace: FONT.body, fontSize: 9, color: C.textLight, valign: "top" });
  });
}

// ============================================================
// SLIDE 18: 章节页 07 - 技术亮点
// ============================================================
sectionPage(7, "技术亮点", "Technical Highlights");

// ============================================================
// SLIDE 19: 安全加固
// ============================================================
{
  const slide = contentPage("安全加固", "Security Hardening");

  const items = [
    {
      title: "密码 BCrypt 哈希",
      desc: "用户密码使用 BCrypt 强哈希算法加密后存储，登录时用 matches 校验，杜绝明文落库",
      tag: "PasswordEncoder",
    },
    {
      title: "参数校验 Bean Validation",
      desc: "7 个 DTO 添加 @NotBlank/@NotNull/@Min/@Pattern 等注解，Controller 添加 @Valid，拒绝非法请求",
      tag: "@Valid",
    },
    {
      title: "异常处理不泄露细节",
      desc: "全局异常处理器对 RuntimeException 和 Exception 返回通用提示，不向前端暴露内部错误信息",
      tag: "GlobalExceptionHandler",
    },
    {
      title: "CORS 跨域安全",
      desc: "从 allowedOriginPatterns(\"*\") 改为 @ConfigurationProperties 限定允许的前端源列表",
      tag: "CorsProperties",
    },
    {
      title: "登录用户名枚举防护",
      desc: "登录失败统一提示\"用户名或密码错误\"，不区分用户不存在与密码错误",
      tag: "Anti-Enumeration",
    },
    {
      title: "路由守卫登录拦截",
      desc: "Vue Router beforeEach + meta.auth 拦截未授权访问，支付与订单页需登录",
      tag: "Route Guard",
    },
  ];

  const colW = 5.6;
  items.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.8 + col * (colW + 0.5);
    const y = 1.8 + row * 1.55;
    addCard(slide, x, y, colW, 1.35, { fill: C.bgCard });
    // 标题
    slide.addText(item.title, { x: x + 0.25, y: y + 0.15, w: colW - 2, h: 0.3, fontFace: FONT.body, fontSize: 13, bold: true, color: C.black });
    // 描述
    slide.addText(item.desc, { x: x + 0.25, y: y + 0.5, w: colW - 0.5, h: 0.7, fontFace: FONT.body, fontSize: 10, color: C.textLight, valign: "top", lineSpacingMultiple: 1.2 });
    // 标签
    slide.addShape(pptx.ShapeType.roundRect, { x: x + colW - 1.8, y: y + 0.15, w: 1.55, h: 0.28, fill: { color: C.gold }, rectRadius: 0.04 });
    slide.addText(item.tag, { x: x + colW - 1.8, y: y + 0.15, w: 1.55, h: 0.28, fontFace: FONT.mono, fontSize: 8, color: C.white, align: "center", valign: "middle" });
  });
}

// ============================================================
// SLIDE 20: 性能与工程化
// ============================================================
{
  const slide = contentPage("性能优化与工程化", "Performance & Engineering");

  const items = [
    {
      title: "N+1 查询消除",
      desc: "订单列表从循环查询改为 findByOrderIds 批量查询 + groupingBy 分组，大幅减少数据库访问次数",
      tag: "Batch Query",
    },
    {
      title: "事务管理 @Transactional",
      desc: "createOrder、payOrder、deleteOrder、addAddress、createRefund、createReview 等多表写入方法添加事务注解",
      tag: "ACID",
    },
    {
      title: "商品快照机制",
      desc: "订单项保存下单时的商品名称、图片、价格快照，商品变更不影响历史订单",
      tag: "Data Snapshot",
    },
    {
      title: "默认地址唯一性",
      desc: "设置默认地址时先取消同用户其他默认地址，保证数据一致性",
      tag: "Consistency",
    },
    {
      title: "前后端依赖声明完整",
      desc: "补全 package.json 中 axios、lucide-vue-next、clsx、tailwind-merge 等实际使用的依赖声明",
      tag: "Dependency",
    },
    {
      title: "代码质量优化",
      desc: "清理未使用导入、修复死代码、移除冗余字段、修正语法错误，前端构建通过",
      tag: "Clean Code",
    },
  ];

  const colW = 5.6;
  items.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.8 + col * (colW + 0.5);
    const y = 1.8 + row * 1.55;
    addCard(slide, x, y, colW, 1.35, { fill: C.bgCard });
    slide.addText(item.title, { x: x + 0.25, y: y + 0.15, w: colW - 2, h: 0.3, fontFace: FONT.body, fontSize: 13, bold: true, color: C.black });
    slide.addText(item.desc, { x: x + 0.25, y: y + 0.5, w: colW - 0.5, h: 0.7, fontFace: FONT.body, fontSize: 10, color: C.textLight, valign: "top", lineSpacingMultiple: 1.2 });
    slide.addShape(pptx.ShapeType.roundRect, { x: x + colW - 1.8, y: y + 0.15, w: 1.55, h: 0.28, fill: { color: C.black }, rectRadius: 0.04 });
    slide.addText(item.tag, { x: x + colW - 1.8, y: y + 0.15, w: 1.55, h: 0.28, fontFace: FONT.mono, fontSize: 8, color: C.white, align: "center", valign: "middle" });
  });
}

// ============================================================
// SLIDE 21: API 接口设计
// ============================================================
{
  const slide = contentPage("RESTful API 设计", "9 Controllers · 统一响应格式");

  const apis = [
    { ctrl: "UserController", path: "/api/users", methods: "POST register · POST login · GET /{id} · POST logout" },
    { ctrl: "ProductController", path: "/api/products", methods: "GET list · GET /{id} · GET hot · GET new" },
    { ctrl: "CategoryController", path: "/api/categories", methods: "GET list" },
    { ctrl: "CartController", path: "/api/cart", methods: "GET /{userId} · POST · PUT /{id} · DELETE /{id}" },
    { ctrl: "OrderController", path: "/api/orders", methods: "GET /{userId} · POST · PUT status · PUT pay · GET detail · DELETE" },
    { ctrl: "AddressController", path: "/api/addresses", methods: "GET /{userId} · POST · PUT /{id} · DELETE /{id}" },
    { ctrl: "ReviewController", path: "/api/reviews", methods: "POST · GET product/{id} · GET order/{id}" },
    { ctrl: "RefundController", path: "/api/refunds", methods: "POST · GET order/{id} · PUT cancel/{id}" },
    { ctrl: "BannerController", path: "/api/banners", methods: "GET list" },
  ];

  // 表头
  slide.addShape(pptx.ShapeType.rect, { x: 0.8, y: 1.7, w: 11.7, h: 0.4, fill: { color: C.black } });
  slide.addText("Controller", { x: 0.9, y: 1.7, w: 2.5, h: 0.4, fontFace: FONT.body, fontSize: 10, bold: true, color: C.white, valign: "middle" });
  slide.addText("Path", { x: 3.5, y: 1.7, w: 2.5, h: 0.4, fontFace: FONT.body, fontSize: 10, bold: true, color: C.white, valign: "middle" });
  slide.addText("Endpoints", { x: 6.1, y: 1.7, w: 6.2, h: 0.4, fontFace: FONT.body, fontSize: 10, bold: true, color: C.white, valign: "middle" });

  apis.forEach((api, i) => {
    const y = 2.2 + i * 0.5;
    const bgColor = i % 2 === 0 ? C.bgCard : C.white;
    slide.addShape(pptx.ShapeType.rect, { x: 0.8, y, w: 11.7, h: 0.45, fill: { color: bgColor } });
    slide.addText(api.ctrl, { x: 0.9, y, w: 2.5, h: 0.45, fontFace: FONT.mono, fontSize: 9, bold: true, color: C.gold, valign: "middle" });
    slide.addText(api.path, { x: 3.5, y, w: 2.5, h: 0.45, fontFace: FONT.mono, fontSize: 9, color: C.text, valign: "middle" });
    slide.addText(api.methods, { x: 6.1, y, w: 6.2, h: 0.45, fontFace: FONT.body, fontSize: 9, color: C.textLight, valign: "middle" });
  });

  // 底部说明
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.8, y: 6.9, w: 11.7, h: 0, line: { color: C.line, width: 0.5 } });
  slide.addText("统一响应：Result<T> { code, message, data }  ·  状态码：200 成功 / 400 参数错误 / 401 未授权 / 404 不存在 / 500 服务器错误", {
    x: 0.8, y: 6.5, w: 11.7, h: 0.35, fontFace: FONT.body, fontSize: 9, color: C.textMuted, align: "center", italic: true,
  });
}

// ============================================================
// SLIDE 22: 章节页 08 - 总结展望
// ============================================================
sectionPage(8, "总结与展望", "Summary & Future");

// ============================================================
// SLIDE 23: 项目总结
// ============================================================
{
  const slide = contentPage("项目成果总结", "Project Achievements");

  // 左侧 - 已完成
  slide.addText("已完成", { x: 0.8, y: 1.8, w: 5, h: 0.35, fontFace: FONT.body, fontSize: 14, bold: true, color: C.green, charSpacing: 2 });
  slide.addShape(pptx.ShapeType.line, { x: 0.85, y: 2.2, w: 1.5, h: 0, line: { color: C.green, width: 1.5 } });

  const done = [
    "完整的移动端电商 SPA 应用（13 个页面）",
    "前后端分离架构（Vue3 + Spring Boot + MySQL）",
    "购物全流程闭环：浏览→加购→下单→支付→收货→评价",
    "售后退货流程：申请退货→撤销退货",
    "用户系统：注册登录 + BCrypt 密码加密",
    "收货地址 CRUD + 默认地址 + 用户隔离",
    "安全加固：参数校验、异常脱敏、CORS 限定",
    "性能优化：N+1 消除、事务管理、商品快照",
  ];
  done.forEach((d, i) => {
    slide.addText("✓", { x: 0.8, y: 2.4 + i * 0.42, w: 0.3, h: 0.35, fontSize: 11, color: C.green, valign: "middle" });
    slide.addText(d, { x: 1.1, y: 2.4 + i * 0.42, w: 5.3, h: 0.35, fontFace: FONT.body, fontSize: 11, color: C.text, valign: "middle" });
  });

  // 右侧 - 待优化
  slide.addText("待优化", { x: 7.0, y: 1.8, w: 5, h: 0.35, fontFace: FONT.body, fontSize: 14, bold: true, color: C.gold, charSpacing: 2 });
  slide.addShape(pptx.ShapeType.line, { x: 7.05, y: 2.2, w: 1.5, h: 0, line: { color: C.gold, width: 1.5 } });

  const todo = [
    "JWT / Session 认证授权机制",
    "商品收藏功能后端持久化",
    "搜索历史后端 API",
    "优惠券 / 积分系统",
    "用户资料编辑（头像 / 昵称）",
    "商品库存扣减与并发控制",
    "订单超时自动取消",
    "后台管理系统",
  ];
  todo.forEach((d, i) => {
    slide.addText("○", { x: 7.0, y: 2.4 + i * 0.42, w: 0.3, h: 0.35, fontSize: 11, color: C.gold, valign: "middle" });
    slide.addText(d, { x: 7.3, y: 2.4 + i * 0.42, w: 5, h: 0.35, fontFace: FONT.body, fontSize: 11, color: C.text, valign: "middle" });
  });
}

// ============================================================
// SLIDE 24: 结束页
// ============================================================
{
  const slide = pptx.addSlide();
  slide.background = { color: C.black };
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.06, fill: { color: C.gold } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 7.44, w: 13.333, h: 0.06, fill: { color: C.gold } });

  slide.addText("THANK YOU", {
    x: 0, y: 2.5, w: 13.333, h: 1,
    fontFace: FONT.title, fontSize: 52, bold: true, color: C.white, align: "center", charSpacing: 6,
  });
  slide.addShape(pptx.ShapeType.line, { x: 5.67, y: 3.7, w: 2, h: 0, line: { color: C.gold, width: 2 } });
  slide.addText("感谢聆听 · 欢迎提问", {
    x: 0, y: 3.9, w: 13.333, h: 0.5,
    fontFace: FONT.body, fontSize: 16, color: C.gold, align: "center", charSpacing: 4,
  });
  slide.addText("Stardust 时尚电商平台  ·  Vue 3 + Spring Boot + MySQL", {
    x: 0, y: 5.5, w: 13.333, h: 0.4,
    fontFace: FONT.body, fontSize: 12, color: C.textMuted, align: "center",
  });
  slide.addText("Stardust Team  ·  2026", {
    x: 0, y: 6.5, w: 13.333, h: 0.3,
    fontFace: FONT.body, fontSize: 10, color: C.textMuted, align: "center",
  });
}

// ============ 生成文件 ============
pptx.writeFile({ fileName: "Stardust项目演讲.pptx" }).then(() => {
  console.log("✅ PPT 生成成功: Stardust项目演讲.pptx");
}).catch(err => {
  console.error("❌ 生成失败:", err);
});
