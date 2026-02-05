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
  image?: string;
}

export const useCases: UseCase[] = [
  {
    id: 'fly-scan-inspection',
    title: {
      en: 'Fly-Scan Robot',
      zh: 'Fly-Scan 座椅外观缺陷检测机器人',
    },
    description: {
      en: 'World-first Automotive Seat Inspection System powered by neural vision technology. This Automated Quality Control solution detects defects in real-time while the production line is in motion, achieving unprecedented accuracy and throughput for seat manufacturing.',
      zh: '全球首创汽车座椅自动化质量控制系统，采用神经视觉技术驱动。在生产线运动过程中实时检测座椅外观缺陷，为汽车座椅制造实现前所未有的检测精度和产线节拍。',
    },
    anchor: 'fly-scan',
    image: '/fly-scan-robot.png',
  },
  {
    id: 'ironing-robot',
    title: {
      en: 'Ironing Robot',
      zh: '汽车内饰自动化熨烫机器人',
    },
    description: {
      en: 'Proprietary position-force hybrid control enables precise Fabric Handling for Automotive Interior Finishing. Our intelligent ironing system adapts to material variations while maintaining consistent quality across complex geometries and diverse textile surfaces.',
      zh: '自研位控+力控混合算法，精准处理织物褶皱，实现汽车内饰自动化熨烫。智能熨烫系统自适应材料变化，在复杂几何形状和多样纺织表面上保持一致的熨烫质量。',
    },
    anchor: 'ironing',
    image: '/ironing-robot.png',
  },
  {
    id: 'grinding-robot',
    title: {
      en: 'Grinding Robot',
      zh: '工业表面精修打磨机器人',
    },
    description: {
      en: 'Advanced Industrial Surface Finishing solution with deep integration of grinding algorithms and Automated Polishing technology. Real-time force feedback ensures optimal material removal and superior surface quality across varying workpiece conditions.',
      zh: '先进的工业表面精修解决方案，深度融合打磨算法与自动化抛光、去毛刺技术。实时力反馈确保在不同工件条件下实现最优材料去除和卓越表面质量。',
    },
    anchor: 'grinding',
    image: '/grinding-robot.png',
  },
  {
    id: 'door-panel-inspection',
    title: {
      en: 'Interior & Exterior Inspection Robot',
      zh: '内外饰检测机器人',
    },
    description: {
      en: 'Advanced AI vision system for comprehensive automotive interior and exterior component inspection. Detects surface defects, dimensional variations, and assembly issues with exceptional accuracy and speed.',
      zh: '先进的AI视觉系统，用于全面的汽车内外饰部件质量检测。以卓越的精度和速度检测表面缺陷、尺寸偏差和装配问题。',
    },
    anchor: 'door-panel',
    image: '/door-panel-robot.png',
  },
  {
    id: 'brake-disc-inspection',
    title: {
      en: 'Mechanical Structure Inspection Robot',
      zh: '机械结构检测机器人',
    },
    description: {
      en: 'High-precision inspection system for automotive mechanical structures and components. Combines advanced sensors and AI algorithms to ensure safety-critical parts meet stringent quality standards.',
      zh: '汽车机械结构和零部件的高精度检测系统。结合先进传感器和AI算法，确保安全关键部件符合严格的质量标准。',
    },
    anchor: 'brake-disc',
    image: '/brake-disc-robot.png',
  },
  {
    id: 'smart-automation',
    title: {
      en: 'Intelligent Assembly Robot',
      zh: '智能装配机器人',
    },
    description: {
      en: 'Scalable embodied AI solutions for diverse manufacturing needs. From precision assembly to quality control and material handling, our systems adapt to your specific production requirements.',
      zh: '可扩展的具身智能解决方案，满足多样化制造需求。从精密装配到质量控制和物料搬运，我们的系统适应您的特定生产要求。',
    },
    anchor: 'automation',
    image: '/smart-automation.jpg',
  },
];
