export interface Product {
  id: string;
  name: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
  category: {
    en: string;
    zh: string;
  };
}

export const products: Product[] = [
  {
    id: 'fly-scan-system',
    name: {
      en: 'Fly-Scan Vision System',
      zh: '飞拍视觉检测系统',
    },
    description: {
      en: 'World-first neural vision system for high-speed quality inspection. Achieves unprecedented accuracy while production lines remain in motion.',
      zh: '全球首创神经视觉系统，用于高速质量检测。在生产线持续运动时实现前所未有的检测精度。',
    },
    category: {
      en: 'Vision Systems',
      zh: '视觉系统',
    },
  },
  {
    id: 'position-force-controller',
    name: {
      en: 'Position-Force Hybrid Controller',
      zh: '位控+力控混合控制器',
    },
    description: {
      en: 'Proprietary hybrid control technology for precision manufacturing. Enables delicate operations like fabric ironing and surface finishing.',
      zh: '自研混合控制技术，用于精密制造。实现织物熨烫和表面处理等精细操作。',
    },
    category: {
      en: 'Control Systems',
      zh: '控制系统',
    },
  },
  {
    id: 'grinding-algorithm',
    name: {
      en: 'Adaptive Grinding Algorithm',
      zh: '自适应打磨算法',
    },
    description: {
      en: 'Deep integration of grinding algorithms with industrial processes. Real-time force feedback for optimal material removal.',
      zh: '打磨算法与工业工艺深度融合。实时力反馈，实现最优材料去除。',
    },
    category: {
      en: 'AI Algorithms',
      zh: 'AI算法',
    },
  },
  {
    id: 'embodied-ai-platform',
    name: {
      en: 'Embodied AI Platform',
      zh: '具身智能平台',
    },
    description: {
      en: 'Scalable platform for intelligent assembly, inspection, and handling. Adapts to diverse manufacturing requirements.',
      zh: '可扩展平台，用于智能装配、质检和搬运。适应多样化制造需求。',
    },
    category: {
      en: 'AI Platforms',
      zh: 'AI平台',
    },
  },
];
