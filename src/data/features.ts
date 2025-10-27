import { LucideIcon, Cpu, ScanLine, ShieldCheck, TrendingUp } from 'lucide-react';

export interface Feature {
  id: string;
  icon: LucideIcon;
  title: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
}

export const features: Feature[] = [
  {
    id: 'embodied-control',
    icon: Cpu,
    title: {
      en: 'Embodied Control',
      zh: '具身智能控制',
    },
    description: {
      en: 'Proprietary position-force control for complex industrial processes.',
      zh: '位控+力控自研算法，适配复杂工艺。',
    },
  },
  {
    id: 'neural-vision',
    icon: ScanLine,
    title: {
      en: 'Neural Vision',
      zh: '神经网络视觉',
    },
    description: {
      en: '"Fly-scan" seat inspection robot, first-in-world with latest neural models.',
      zh: '汽车座椅视觉检测"飞拍机器人"，全球首台基于最新神经网络模型。',
    },
  },
  {
    id: 'industrial-reliability',
    icon: ShieldCheck,
    title: {
      en: 'Industrial Reliability',
      zh: '工业级可靠性',
    },
    description: {
      en: 'Proven in top-tier production lines; backlog through 2026.',
      zh: '已在头部产线稳定运行，订单排至2026年底。',
    },
  },
  {
    id: 'cost-throughput',
    icon: TrendingUp,
    title: {
      en: 'Cost & Throughput',
      zh: '降本增效',
    },
    description: {
      en: 'Frees workers from hazardous, dull, and repetitive tasks.',
      zh: '解放危险、繁重、重复劳动，提升良率与节拍。',
    },
  },
];
