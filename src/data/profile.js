export const profile = {
  name: '景红路',
  brand: 'AI训练师作品集',
  roles: ['AI训练师', '模型评测', '多模态数据评估', 'SFT与RAG'],
  heroTitleLines: ['让训练数据有标准，', '让模型问题可定位。'],
  heroDescription:
    '两年AI训练数据构建与模型评测经验，专注于SFT样本构造、RAG知识库、多模态数据评估及Bad Case归因。',
  about:
    '拥有两年AI训练数据构建与模型评测项目经验，具备3C电商智能客服训练数据构建、SFT模型评测、RAG知识库建设及多模态数据评估经验。能够将多意图、标签边界、知识召回异常和业务口径冲突等问题沉淀为可执行的数据规则，并通过Bad Case归因持续优化样本、规则和知识内容。',
  education: '重庆财经学院 · 金融学本科 · 2024年毕业',
  contacts: {
    email: '982661204@qq.com',
    wechat: '19823798095',
    location: '深圳',
  },
  metrics: [
    { value: '1500+', label: 'SFT训练与评测样本' },
    { value: '150+', label: 'FAQ内容' },
    { value: '300+', label: 'RAG入库文件' },
    { value: '3000+', label: '多模态图片样本' },
  ],
  heroTags: ['SFT数据构建', 'RAG知识库', '模型评测', 'Bad Case归因'],
};

export const navigationItems = [
  { label: '首页', href: '#home' },
  { label: '核心能力', href: '#capabilities' },
  { label: '工作经历', href: '#experience' },
  { label: '项目案例', href: '#projects' },
  { label: '方法沉淀', href: '#articles' },
];

export const capabilityItems = [
  {
    number: '01',
    title: '模型评测与问题归因',
    description: '从意图识别、准确性、完整性、业务口径、流程合规和风险边界等维度评测模型回复，定位样本、Prompt、知识库或规则问题。',
  },
  {
    number: '02',
    title: 'SFT数据与规则构建',
    description: '具备历史对话清洗、意图分类、指令样本整理、质量验收及边界样本补充经验。',
  },
  {
    number: '03',
    title: 'Prompt与RAG应用',
    description: '能够设计模型角色、处理流程、追问规则、知识引用、禁止事项和转人工条件，并参与知识切分、Metadata维护和效果评测。',
  },
  {
    number: '04',
    title: '项目与质量管理',
    description: '具备试标培训、任务分配、规则答疑、过程抽检、争议仲裁、Bad Case整理和交付验收经验。',
  },
];

export const workExperience = [
  {
    date: '2025.02—2026.07',
    company: '安可创新科技股份有限公司｜产品部',
    role: 'AI训练师',
    points: [
      '负责3C电商智能客服文本与多模态数据项目。',
      '参与SFT数据构建、RAG知识库建设和模型评测。',
      '承担试标培训、任务安排、规则答疑、过程抽检、Bad Case整理和项目验收。',
    ],
  },
  {
    date: '2024.07—2025.01',
    company: '重庆飞驰特人力资源管理有限公司',
    role: '金融风控数据标注员（项目制）',
    points: [
      '按规则检查金融风控回复样本的风险提示、信息完整性和表达边界。',
      '参与问题样本抽检、复核和正反案例整理。',
      '支持质检校准和规则补充。',
    ],
  },
];

export const workflowSteps = [
  '目标对齐与场景拆解',
  '试标校准与规则固化',
  '抽检复核与争议仲裁',
  'Bad Case归因',
  '回归验证',
];
