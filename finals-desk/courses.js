// 将资料放在 dist/materials/ 下，再按阅读顺序填写对应课程的 lessons。
// 每节格式为 { title: "章节标题", file: "materials/课程代码/文件名.html" }。
// 同一份 HTML 引用的图片和样式请保留原有的相对目录。
const courses = [
  { code: "IS5113", name: "AI 伦理与法规", english: "AI Ethics and Regulations", day: 10, time: "18:30–20:30", art: "ethics", lessons: [
  {
    "title": "第二节　AI伦理基础课程核心内容",
    "file": "materials/IS5113/lesson-2.html"
  },
  {
    "title": "第三节　AI伦理 · 公平原则",
    "file": "materials/IS5113/lesson-3.html"
  },
  {
    "title": "第四节　AI透明度演进与挑战",
    "file": "materials/IS5113/lesson-4.html"
  },
  {
    "title": "第五节　AI问责制",
    "file": "materials/IS5113/lesson-5.html"
  },
  {
    "title": "第六节　AI伦理隐私专题",
    "file": "materials/IS5113/lesson-6.html"
  },
  {
    "title": "第七节　AI隐私安全合规与伦理",
    "file": "materials/IS5113/lesson-7.html"
  },
  {
    "title": "第八节　隐私、监控社会与 AI 安全",
    "file": "materials/IS5113/lesson-8.html"
  },
  {
    "title": "第九节　AI伦理与治理",
    "file": "materials/IS5113/lesson-9.html"
  },
  {
    "title": "第十节　生成式AI伦理",
    "file": "materials/IS5113/lesson-10.html"
  },
  {
    "title": "第十一节　负责任AI",
    "file": "materials/IS5113/lesson-11.html"
  }
] },
  { code: "AC6761", name: "人工智能会计", english: "Artificial Intelligence Actg", day: 12, time: "09:30–12:30", art: "accounting", lessons: [] },
  { code: "IS5413", name: "数据库管理系统", english: "Database Management Systems", day: 14, time: "18:30–20:30", art: "database", lessons: [] },
  { code: "MS5215", name: "AI 商业分析", english: "AI-Enhan BusAnal w/ Excel&Pytho", day: 16, time: "18:30–21:30", art: "analysis", lessons: [] },
  { code: "EF5560", name: "金融科技与人工智能", english: "Fintech and AI in Finance", day: 17, time: "18:30–20:30", art: "finance", lessons: [] }
];