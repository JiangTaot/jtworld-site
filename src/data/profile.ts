export const siteConfig = {
  name: '江涛',
  brand: 'JTWORLD',
  handle: 'JiangTaot',
  domain: 'jtworld.cn',
  title: '江涛 · 江中客｜后端开发、AI 探索与东方美学',
  description:
    '我是江涛（江中客），安徽巢湖人，通信工程科班出身，有多年 Java 后端与线上运维经验，热爱 AI 协作编程、自动化工具与紫微斗数等传统文化探索。',
  role: '后端开发 · AI 应用实践 · 传统文化爱好者',
  location: '安徽 · 巢湖 / 合肥',
  githubUrl: 'https://github.com/JiangTaot',
  email: '2547236893@qq.com',
  avatarUrl: 'https://avatars.githubusercontent.com/u/85107529?v=4',
};

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  org: string;
  tag: string;
  summary: string;
  highlights: string[];
}

export const storyTimeline: TimelineItem[] = [
  {
    id: 'ai-lab',
    period: '2025 – 至今',
    title: 'AI 应用与个人全栈项目实践',
    org: '独立构建 / Vibe Coding',
    tag: 'AI × 全栈',
    summary:
      '系统性探索大模型与本地 AI 工具链落地，将工程排障经验与 AI 编程结合，独立完成了多个端到端上线项目。',
    highlights: [
      '搭建 B 站 C.C. AI 虚拟主播系统（LLM + 本地 TTS + 透明动画 + 直播互动）',
      '独立开发并上线紫微斗数排盘 Web 应用，完成腾讯云 Nginx 与后端服务全链路部署',
      '构建微信桌面端 AI 助手与多渠道信息采集流，并建立多云服务器统一巡检与密钥安全体系',
    ],
  },
  {
    id: 'junshi',
    period: '2023.03 – 2025.10',
    title: 'Java 开发工程师（兼系统维护与上线支持）',
    org: '君世立信科技',
    tag: '后端 × 运维',
    summary:
      '负责核心业务系统后端开发与线上稳定运行保障，深度参与环境配置、版本发布与线上故障快速响应。',
    highlights: [
      '独立负责服务器日志分析、接口异常定位与 MySQL 数据核对订正',
      '协同产品与测试团队推进版本联调、数据库脚本变更与上线验证',
    ],
  },
  {
    id: 'guotai',
    period: '2022.09 – 2022.11',
    title: 'Java 开发工程师',
    org: '安徽国泰新点软件',
    tag: '政企交付',
    summary:
      '参与政企类软件项目的模块开发与交付支持，熟悉政企软件研发规范、文档流转与联调流程。',
    highlights: [
      '完成业务模块接口联调与缺陷修复，保障阶段性交付节点',
    ],
  },
  {
    id: 'hengsheng',
    period: '2021.09 – 2022.05',
    title: 'Java 开发工程师（驻场恒生电子）',
    org: '杭州 · 金融科技项目',
    tag: '金融规范',
    summary:
      '驻场恒生电子参与金融相关系统开发与日常维护，在严格的代码规范、测试体系与发布流程中夯实工程基础。',
    highlights: [
      '遵循金融级代码管理与发布规范，积累跨团队协作与日志排障经验',
    ],
  },
  {
    id: 'patent',
    period: '2019.07 – 2020.03',
    title: '专利代理助理',
    org: '北京清亦华知识产权',
    tag: '技术文档',
    summary:
      '负责技术交底书拆解、专利文件撰写与流程沟通，锻炼了严谨的结构化逻辑与高质量技术文档表达能力。',
    highlights: [
      '将复杂技术方案提炼为清晰、准确的工程表述，这段经历也延续到了如今的文档与 Prompt 工程实践中',
    ],
  },
  {
    id: 'edu',
    period: '2015 – 2019',
    title: '通信工程 · 工学学士',
    org: '安徽师范大学',
    tag: '科班基础',
    summary:
      '统招全日制本科，系统学习计算机网络、TCP/IP 协议、信号与通信基础，为后续后端开发与网络运维排障打下扎实底子。',
    highlights: [
      '具备从网络层、操作系统层到应用层的全栈排障视角',
    ],
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: '后端与数据库',
    items: ['Java', 'Spring Boot', 'MySQL', 'SQL 排查与数据订正', 'Python', 'FastAPI / aiohttp'],
  },
  {
    category: 'Linux 与运维部署',
    items: ['Linux 日常运维', 'Nginx 反向代理', 'Docker 容器化', 'SSH 密钥安全', '日志与端口排障', 'TCP/IP · DNS'],
  },
  {
    category: 'AI 应用与工程化',
    items: ['DeepSeek / LLM 集成', 'Ollama 本地模型', 'Qwen3-TTS / Edge-TTS', 'AI Agent 与 Skills', 'Astro / Vibe Coding'],
  },
];
