export interface FeaturedProject {
  id: string;
  index: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  status: string;
  accent: string;
  visualType: 'streamer' | 'ziwei' | 'wechat' | 'cloud';
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'dafeiyu-cc-live',
    index: '01',
    category: 'AI 虚拟主播 · 实时互动',
    name: 'C.C. AI Live Streamer',
    tagline: '全链路本地/云端混合驱动的 B 站 AI 虚拟主播系统',
    description:
      '基于 Python aiohttp 异步架构搭建的虚拟主播系统，融合大模型对话（DeepSeek / Ollama）、语音合成（Qwen3-TTS / Edge-TTS）与 21 组透明通道 VP9 WebM 角色动画，并联动紫微斗数模块，实现弹幕实时感知、情绪动画切换与自然语音互动。',
    highlights: [
      '异步事件驱动：弹幕监听、LLM 推理、TTS 合成与前台动画队列解耦，降低播报延迟',
      '双引擎容灾：支持云端 DeepSeek 与本地 Ollama 模型无缝切换，TTS 支持本地 Qwen3-TTS 与 Edge-TTS 回退',
      '精细视觉表现：21 套透明 VP9 WebM 状态动画，支持 OBS 直接叠加推流',
    ],
    stack: ['Python', 'aiohttp', 'DeepSeek / Ollama', 'Qwen3-TTS', 'VP9 WebM'],
    repoUrl: 'https://github.com/JiangTaot/dafeiyu-cc-live',
    liveUrl: 'https://live.bilibili.com/2525773',
    liveLabel: 'B站直播间',
    status: '持续迭代',
    accent: '#e8b84a',
    visualType: 'streamer',
  },
  {
    id: 'ziwei',
    index: '02',
    category: '全栈 Web 应用 · 线上运行',
    name: '紫微斗数在线排盘',
    tagline: '从需求拆解到腾讯云部署上线的端到端个人 Web 产品',
    description:
      '将传统紫微斗数排盘逻辑工程化为现代 Web 应用，结合 AI 辅助全栈开发完成前后端架构、接口联调与腾讯云生产环境上线（Nginx 反向代理 + systemd 守护进程），持续作为个人全栈与运维能力的实验田。',
    highlights: [
      '完整走通本地开发、自动化部署脚本（SSH 公钥免密）、Nginx 配置与线上监控闭环',
      '前后端清晰分离，后端由 systemd 托管运行，稳定承接日常访问',
      '与 AI 虚拟主播系统打通联动能力，实现趣味命盘解读场景',
    ],
    stack: ['Java / Python', 'Web UI', 'Nginx', 'systemd', '腾讯云'],
    repoUrl: 'https://github.com/JiangTaot/ZiWei',
    liveUrl: 'https://ziwei.jtworld.cn/',
    status: '线上运行',
    accent: '#7dd3fc',
    visualType: 'ziwei',
  },
  {
    id: 'wechat-imbot',
    index: '03',
    category: 'AI 自动化 · 微信助手',
    name: 'imbot 微信 AI 助手',
    tagline: '桌面端微信增量监听 + AI 智能回复 + 信息采集工作流',
    description:
      '面向个人效率与群聊辅助打造的微信桌面端 AI 机器人。支持本地增量消息监听、规则触发与 AI 上下文回复、图片/PDF 附件自动解析，以及多领域信源的定时采集与 AI 日报整理，内置完善的多级频率风控与静默时段保护。',
    highlights: [
      '多模态理解：自动关联会话上下文中的图片与文档附件，交由 AI 读取分析后精准回复',
      '严谨风控设计：内置分钟/小时/日级滚动限流、随机发送抖动与夜间静默窗口',
      '信息采集闭环：沉淀 AI、科技、经济、求职等结构化信源清单，自动化生成每日简报',
    ],
    stack: ['Python', 'UI Automation', 'LLM Sidecar', 'SQLite', '信息采集'],
    status: '自用运行中',
    accent: '#4ade80',
    visualType: 'wechat',
  },
  {
    id: 'cloud-ops',
    index: '04',
    category: 'Linux 运维 · 多云管理',
    name: '多云服务器巡检与安全体系',
    tagline: '统一管理腾讯云、阿里云与海外节点的自动化运维台账',
    description:
      '针对多台 Linux 云主机建立的标准化运维体系：全面收紧 SSH 公钥免密登录并禁用密码认证，编写 PowerShell 批量只读巡检脚本，一键采集 CPU 负载、内存、磁盘、网卡流量、systemd 服务状态、监听端口与 Docker 容器健康度。',
    highlights: [
      '安全基线加固：全节点推行 SSH Key 认证与最小权限原则，杜绝弱口令爆破风险',
      '一键 9 项巡检：自动归档时间戳巡检日志，异常服务与端口变更一目了然',
      '静态化减负：用 Astro 静态站替代重型博客容器，显著降低服务器内存与维护开销',
    ],
    stack: ['Ubuntu Linux', 'Nginx', 'Docker', 'OpenSSH', 'PowerShell'],
    status: '长期维护',
    accent: '#c084fc',
    visualType: 'cloud',
  },
];
