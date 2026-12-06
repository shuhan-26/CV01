export type WorkCategory = "film" | "series" | "publishing";

export type WorkStory = {
  logline: string;
  synopsis: string;
  genre: string;
  tropes: string[];
};

export type Work = {
  id: string;
  title: string;
  category: WorkCategory;
  format: string;
  note: string;
  story?: WorkStory;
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
    id: "zero-degrees",
    title: "《零度极限》",
    category: "film",
    format: "院线电影 · 2024 上映",
    note: "主演：韩庚、尹昉",
    story: {
      logline: "巅峰跌落的滑雪名将重返家乡起点，在青年雪友陪伴下突破极限、重拾初心的热血蜕变。",
      synopsis:
        "知名滑雪选手凌风因一场事故，职业生涯陷入谷底。为了挽救热爱的事业，他重返家乡回到起点，在一群青年雪友的帮助下，一边寻找恩师，一边找回初心与勇气，最终突破极限，破茧蜕变。",
      genre: "青春 / 励志 / 运动",
      tropes: ["低谷重返", "故乡起点", "青年同伴", "竞技蜕变"],
    },
    image: "/images/zero-degrees.jpg",
    imageAlt: "电影《零度极限》海报",
  },
  {
    id: "gg-bond-super-racing",
    title: "《猪猪侠：超级赛车》",
    category: "film",
    format: "院线动画电影 · 2023 上映",
    note: "动画电影",
    story: {
      logline: "悬浮赛车之城核心能源被盗，超星特工猪猪侠开启72小时极限生死营救。",
      synopsis:
        "竞速之城是一座悬浮在空中的赛车城市。超星特工猪猪侠受邀出席最新赛季开幕式时意外接到紧急任务：支撑悬浮的核心能源被盗，城市即将坠毁，猪猪侠必须在72小时内找回能源，一场惊险刺激的冒险赛程就此展开。",
      genre: "动画 / 冒险 / 科幻",
      tropes: ["72小时倒计时", "能源危机", "城市坠落", "极限营救"],
    },
    image: "/images/gg-bond.jpg",
    imageAlt: "电影《猪猪侠：超级赛车》海报",
  },
  {
    id: "one-bridge",
    title: "《瞧，一桥》",
    category: "film",
    format: "院线电影 · 待映",
    note: "主演：惠英红、胡先煦；改编自豆瓣长篇小说《狗夫200天》",
    story: {
      logline: "65岁退休桥梁工程师与问题少年的一场跨省代驾，两个孤独灵魂的相互理解与救赎。",
      synopsis:
        "改编自豆瓣长篇小说《狗夫200天》，讲述65岁退休桥梁工程师张倩影（惠英红 饰）与问题少年陈志勇（胡先煦 饰）因一段跨省代驾结识，一路上发生的一连串温暖治愈又直戳心窝的故事，让两个孤独的人逐渐走近，最终相互理解与救赎。",
      genre: "剧情 / 温情 / 治愈",
      tropes: ["跨代际公路", "孤独者互助", "一路同行", "双向救赎"],
    },
    image: "/images/one-bridge.jpg",
    imageAlt: "电影《瞧，一桥》海报",
  },
  {
    id: "wolf-warriors-2",
    title: "《战狼2》",
    category: "film",
    format: "院线电影 · 2017 上映",
    note: "电影作品",
    story: {
      logline: "前特种兵冷锋只身闯入非洲战乱区，在硝烟中护送同胞、寻找爱人真相的孤胆之战。",
      synopsis:
        "冷锋（吴京 饰）因故被判入狱，期间爱人龙小云牺牲。出狱后他辗转非洲寻找凶手，恰逢当地爆发叛乱、红巾军大开杀戒。在中国海军撤侨行动中，冷锋得知陈博士被困55公里外的医院且凶手正藏身该国，在无法得到支援的情况下，他只身闯入硝烟四起的战场，与冷酷敌人展开悬殊之战。",
      genre: "动作 / 军事",
      tropes: ["孤胆救援", "撤侨行动", "战地追凶", "绝境突围"],
    },
    image: "/images/wolf-warriors-2.jpg",
    imageAlt: "电影《战狼2》剧照",
  },
  {
    id: "gongzi-qingcheng",
    title: "《公子倾城》",
    category: "series",
    format: "古装奇幻爱情剧 · 爱奇艺播出",
    note: "剧集作品",
    story: {
      logline: "古灵精怪江湖侠女与孤傲无感庄主阴差阳错“感知互换”，开启高甜爆笑奇缘。",
      synopsis:
        "古灵精怪的江湖侠女遇上孤傲绝尘的无感庄主，阴差阳错下感知互换，奇妙姻缘“甜”注定，反转爆笑乐不停。",
      genre: "古装 / 奇幻 / 爱情",
      tropes: ["感知互换", "欢喜冤家", "反差喜剧", "高甜奇缘"],
    },
    image: "/images/eternal-love-of-dream.jpg",
    imageAlt: "《公子倾城》剧集剧照",
  },
  {
    id: "eternal-love",
    title: "《双世宠妃》",
    category: "series",
    format: "古装甜宠轻喜剧 · 腾讯视频播出",
    note: "剧集作品",
    story: {
      logline: "现代售楼小姐魂穿古代尚书千金，一体双魂在王府风云中开启反套路甜宠之旅。",
      synopsis:
        "现代都会售楼小姐曲小檀（梁洁 饰）受玄灵大陆力量影响穿越到东岳国，化身尚书府二小姐曲檀儿。意外跌落让她与原本温婉的曲檀儿共用一体，时而疯癫时而文静。奉命嫁给八皇子墨连城（邢昭林 饰）后，性格多变的她成了王府麻烦制造机，也由此展开一段啼笑皆非的甜宠情缘。",
      genre: "古装 / 奇幻 / 爱情",
      tropes: ["一体双魂", "穿越反差", "王府日常", "反套路甜宠"],
    },
    image: "/images/the-eternal-love.jpg",
    imageAlt: "《双世宠妃》剧集剧照",
  },
  {
    id: "eternal-love-2",
    title: "《双世宠妃2》",
    category: "series",
    format: "古装奇幻爱情剧 · 腾讯视频播出",
    note: "剧集作品",
    story: {
      logline: "时空错位，未来的八王爷竟与过去的自己狭路相逢，化身“最强情敌”追妻。",
      synopsis:
        "墨连城再次回到险象环生的东岳国，却与过去的自己狭路相逢——两个“八王爷墨连城”同时存在，另一个自己成了远超墨奕怀的“新头号情敌”。墨连城使出浑身甜宠解数唤醒失忆的曲小檀，在重重危机中打响一场高甜保卫战。",
      genre: "古装 / 奇幻 / 爱情",
      tropes: ["时间悖论", "双身情敌", "失忆追妻", "甜宠保卫战"],
    },
    image: "/images/the-eternal-love-2.jpg",
    imageAlt: "《双世宠妃2》海报",
  },
  {
    id: "feng-yu-li-ren",
    title: "《风雨丽人》",
    category: "series",
    format: "悬疑剧情剧集 · 四川卫视播出",
    note: "剧集作品",
  },
  {
    id: "father-again",
    title: "《下辈子还做我老爸》",
    category: "series",
    format: "家庭伦理剧集 · 2016 各大卫视播出",
    note: "剧集作品",
    image: "/images/father-again.jpg",
    imageAlt: "《下辈子还做我老爸》剧集剧照",
  },
  {
    id: "classic-design",
    title: "《不败经典设计》",
    category: "publishing",
    format: "翻译图书 · 已出版",
    note: "中国青年出版社",
    image: "/images/classic-design.jpg",
    imageAlt: "《不败经典设计》书籍图片",
  },
  {
    id: "rebirth",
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
