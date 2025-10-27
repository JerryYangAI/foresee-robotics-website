export interface UseCase {
  id: string;
  title: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
  anchor: string;
}

export const useCases: UseCase[] = [
  {
    id: 'fly-scan-inspection',
    title: {
      en: 'Automotive Seat Vision Inspection (Fly-Scan Robot)',
      zh: '汽车座椅视觉检测（飞拍机器人）',
    },
    description: {
      en: 'World-first neural vision system for high-speed seat quality inspection. Detects defects in real-time while the production line is in motion, achieving unprecedented accuracy and throughput.',
      zh: '全球首创神经视觉系统，实现高速座椅质量检测。在生产线运动过程中实时检测缺陷，达到前所未有的精度和产能。',
    },
    anchor: 'fly-scan',
  },
  {
    id: 'ironing-robot',
    title: {
      en: 'Ironing Process Robot (Position-Force Control)',
      zh: '熨烫工艺机器人（位控+力控）',
    },
    description: {
      en: 'Proprietary position-force hybrid control enables precise fabric handling for automotive interior finishing. Adapts to material variations while maintaining consistent quality across complex geometries.',
      zh: '自研位控+力控混合算法，实现汽车内饰精密熨烫工艺。自适应材料变化，在复杂几何形状上保持一致的质量。',
    },
    anchor: 'ironing',
  },
  {
    id: 'grinding-robot',
    title: {
      en: 'Brake Disc Grinding Robot (Algorithm-Process Fusion)',
      zh: '制动盘打磨机器人（算法+工艺融合）',
    },
    description: {
      en: 'Deep integration of grinding algorithms with industrial processes delivers superior surface finish and dimensional accuracy. Real-time force feedback ensures optimal material removal across varying disc conditions.',
      zh: '打磨算法与工业工艺深度融合，实现卓越的表面光洁度和尺寸精度。实时力反馈确保在不同盘片条件下的最优材料去除。',
    },
    anchor: 'grinding',
  },
  {
    id: 'smart-automation',
    title: {
      en: 'Intelligent Assembly, Inspection & Handling',
      zh: '智能装配/质检/搬运',
    },
    description: {
      en: 'Scalable embodied AI solutions for diverse manufacturing needs. From precision assembly to quality control and material handling, our systems adapt to your specific production requirements.',
      zh: '可扩展的具身智能解决方案，满足多样化制造需求。从精密装配到质量控制和物料搬运，我们的系统适应您的特定生产要求。',
    },
    anchor: 'automation',
  },
];
