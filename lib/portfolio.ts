export type WorkCategory = "film" | "series" | "publishing";

export type Work = {
  title: string;
  category: WorkCategory;
  format: string;
  note: string;
  image?: string;
  imageAlt?: string;
};

export const navigation = [
  { href: "/", label: "首页" },
  { href: "/experience/", label: "经历" },
  { href: "/works/", label: "作品" },
  { href: "/development/", label: "开发中" },
  { href: "/contact/", label: "联系" },
] as const;

export const experiences = [
  {
    period: "2015 — 2025",
    role: "内容创意策划总监",
    organization: "嘲风影业（北京）",
    description:
      "负责影视项目的内容创意、策划开发与剧本统筹，推动电影及剧集项目从创意、文本走向制作。",
    skills: ["内容策划", "项目开发", "剧本统筹"],
  },
  {
    period: "2020 — 2023",
    role: "内容策划",
    organization: "腾讯影业",
    description:
      "参与电影与剧集项目的内容策划和开发，积累类型项目、商业影视及长篇叙事的创作经验。",
    skills: ["电影开发", "剧集策划", "故事创作"],
  },
  {
    period: "2009 — 2015",
    role: "编剧 / 剧本编审",
    organization: "华谊兄弟电视剧事业部",
    description:
      "先后从事剧本编审、文案策划与纪录片编导工作，参与《双世宠妃》《公子倾城》等剧集项目及多项影视制作。",
    skills: ["剧本编审", "文案策划", "纪录片编导"],
  },
  {
    period: "2003 — 2009",
    role: "电视纪录片编导 / 双语制片",
    organization: "能量影视传播等",
    description:
      "参与《奥林匹克之路——张宁》及荷兰 AVRO、TROS 电视台中国拍摄项目，负责策划执行、制片协调与跟组翻译。",
    skills: ["纪录片", "双语制片", "海外联络"],
  },
] as const;

export const education = [
  {
    school: "岭南大学商学院",
    program: "艺术科技与商业硕士在读",
  },
  {
    school: "北京电影学院",
    program: "电影学系中外电影比较文学硕士",
  },
  {
    school: "山东财经大学",
    program: "金融系国际金融专业学士",
  },
] as const;

export const works: Work[] = [
  {
    title: "《零度极限》",
    category: "film",
    format: "院线电影 · 2024 上映",
    note: "主演：韩庚、尹昉",
    image: "/images/zero-degrees.jpg",
    imageAlt: "电影《零度极限》海报",
  },
  {
    title: "《猪猪侠：超级赛车》",
    category: "film",
    format: "院线动画电影 · 2023 上映",
    note: "动画电影",
    image: "/images/gg-bond.jpg",
    imageAlt: "电影《猪猪侠：超级赛车》海报",
  },
  {
    title: "《瞧，一桥》",
    category: "film",
    format: "院线电影 · 待映",
    note: "主演：惠英红、胡先煦；入围 2022 海浪电影周产业荣誉",
    image: "/images/one-bridge.jpg",
    imageAlt: "电影《瞧，一桥》海报",
  },
  {
    title: "《战狼 II》",
    category: "film",
    format: "院线电影 · 2017 上映",
    note: "电影作品",
    image: "/images/wolf-warriors-2.jpg",
    imageAlt: "电影《战狼 II》剧照",
  },
  {
    title: "《公子倾城》",
    category: "series",
    format: "剧集 · 爱奇艺播出",
    note: "剧集作品",
    image: "/images/eternal-love-of-dream.jpg",
    imageAlt: "《公子倾城》剧集剧照",
  },
  {
    title: "《双世宠妃》",
    category: "series",
    format: "剧集 · 腾讯视频播出",
    note: "剧集作品",
    image: "/images/the-eternal-love.jpg",
    imageAlt: "《双世宠妃》剧集剧照",
  },
  {
    title: "《双世宠妃 II》",
    category: "series",
    format: "剧集 · 腾讯视频播出",
    note: "剧集作品",
    image: "/images/the-eternal-love-2.jpg",
    imageAlt: "《双世宠妃 II》海报",
  },
  {
    title: "《风雨丽人》",
    category: "series",
    format: "悬疑剧情剧集 · 四川卫视播出",
    note: "剧集作品",
  },
  {
    title: "《下辈子还做我老爸》",
    category: "series",
    format: "家庭伦理剧集 · 2016 各大卫视播出",
    note: "剧集作品",
    image: "/images/father-again.jpg",
    imageAlt: "《下辈子还做我老爸》剧集剧照",
  },
  {
    title: "《不败经典设计》",
    category: "publishing",
    format: "翻译图书 · 已出版",
    note: "中国青年出版社",
    image: "/images/classic-design.jpg",
    imageAlt: "《不败经典设计》书籍图片",
  },
  {
    title: "《再生缘》",
    category: "publishing",
    format: "剧本小说 · 已出版",
    note: "出版作品",
    image: "/images/rebirth.jpg",
    imageAlt: "《再生缘》作品图片",
  },
];

export type DevelopmentProject = {
  title: string;
  category: "film" | "series";
  format: string;
  themes: string;
  visual: string;
  phase: DevelopmentPhase;
  image?: string;
  imageAlt?: string;
};

export type DevelopmentPhase = "writing" | "preparation" | "filming" | "showcase";

export const inDevelopment: DevelopmentProject[] = [
  {
    title: "《追光者》",
    category: "film",
    format: "军事悬疑 · 筹备制作中",
    themes: "故事 / 动作 / 悬疑",
    visual: "searchlight",
    phase: "preparation",
  },
  {
    title: "《恰逢雨连天》",
    category: "series",
    format: "古装偶像 · 拍摄中",
    themes: "古装 / 爱情 / 剧集",
    image: "/images/when-rain-meets.jpg",
    imageAlt: "《恰逢雨连天》项目图片",
    visual: "rain",
    phase: "filming",
  },
  {
    title: "《爱的就是你》",
    category: "film",
    format: "科幻爱情 · 筹备制作中",
    themes: "爱情 / 未来 / 选择",
    visual: "orbit",
    phase: "preparation",
  },
  {
    title: "《扑克》",
    category: "film",
    format: "悬疑剧情 · 筹备制作中",
    themes: "博弈 / 风险 / 真相",
    visual: "cards",
    phase: "preparation",
  },
  {
    title: "《寂然无声》",
    category: "film",
    format: "剧情片 · 入围 2022 FIRST 影展，获“上狮·新力量”奖",
    themes: "FIRST / 沉默 / 人性",
    visual: "silence",
    phase: "showcase",
  },
  {
    title: "《山河在》",
    category: "series",
    format: "悬疑战争年代 · 创作中",
    themes: "历史 / 悬疑 / 记忆",
    visual: "mountain",
    phase: "writing",
  },
  {
    title: "《你好，中校先生》",
    category: "series",
    format: "剧集 · 创作中",
    themes: "人物 / 剧集 / 情感",
    visual: "letters",
    phase: "writing",
  },
  {
    title: "《猎爱人》",
    category: "series",
    format: "现代剧情 · 剧本写作中",
    themes: "当代 / 剧情 / 写作",
    visual: "city",
    phase: "writing",
  },
];

export const categoryLabels: Record<WorkCategory, string> = {
  film: "电影",
  series: "剧集",
  publishing: "出版",
};

export const categoryColors: Record<WorkCategory, string> = {
  film: "#bc563d",
  series: "#4b6957",
  publishing: "#c29b55",
};
