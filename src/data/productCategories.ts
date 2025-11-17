export interface Application {
  id: string;
  name: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
  image: string;
}

export interface ProductCategory {
  id: string;
  name: {
    en: string;
    zh: string;
  };
  applications: Application[];
}

export const productCategories: ProductCategory[] = [
  {
    id: 'fly-scan-robot',
    name: {
      en: 'Fly-Scan Inspection Robot',
      zh: '飞拍检测机器人',
    },
    applications: [
      {
        id: 'fly-scan-seat',
        name: {
          en: 'Automotive Seat Inspection Application',
          zh: '在汽车座椅检测应用',
        },
        description: {
          en: 'World-first neural vision system for high-speed seat quality inspection. Detects defects in real-time while the production line is in motion, achieving unprecedented accuracy and throughput.',
          zh: '全球首创神经视觉系统，实现高速座椅质量检测。在生产线运动过程中实时检测缺陷，达到前所未有的精度和产能。',
        },
        image: '/fly-scan-robot.png',
      },
      {
        id: 'fly-scan-door',
        name: {
          en: 'Automotive Door Panel Inspection Application',
          zh: '在汽车门板检测应用',
        },
        description: {
          en: 'Advanced AI vision system for comprehensive door panel quality inspection. Detects surface defects, dimensional variations, and assembly issues with exceptional accuracy and speed.',
          zh: '先进的AI视觉系统，用于全面的门板质量检测。以卓越的精度和速度检测表面缺陷、尺寸偏差和装配问题。',
        },
        image: '/door-panel-robot.png',
      },
      {
        id: 'fly-scan-wheel',
        name: {
          en: 'Automotive Wheel Hub Inspection Application',
          zh: '在汽车轮毂检测应用',
        },
        description: {
          en: 'High-precision inspection system for wheel hub quality control. Combines advanced sensors and AI algorithms to ensure safety-critical components meet stringent quality standards.',
          zh: '轮毂质量控制的高精度检测系统。结合先进传感器和AI算法，确保安全关键部件符合严格的质量标准。',
        },
        image: '/wheel-hub-inspection.png',
      },
    ],
  },
  {
    id: 'ironing-robot',
    name: {
      en: 'Intelligent Ironing Robot',
      zh: '智能熨烫机器人',
    },
    applications: [
      {
        id: 'ironing-seat',
        name: {
          en: 'Automotive Seat Inspection Application',
          zh: '在汽车座椅检测应用',
        },
        description: {
          en: 'Proprietary position-force hybrid control enables precise fabric handling for automotive interior finishing. Adapts to material variations while maintaining consistent quality across complex geometries.',
          zh: '自研位控+力控混合算法，实现汽车内饰精密熨烫工艺。自适应材料变化，在复杂几何形状上保持一致的质量。',
        },
        image: '/ironing-robot.png',
      },
    ],
  },
  {
    id: 'grinding-robot',
    name: {
      en: 'Grinding Robot',
      zh: '打磨机器人',
    },
    applications: [
      {
        id: 'grinding-knuckle',
        name: {
          en: 'Automotive Steering Knuckle Grinding Application',
          zh: '在汽车转向节打磨应用',
        },
        description: {
          en: 'Deep integration of grinding algorithms with industrial processes delivers superior surface finish and dimensional accuracy. Real-time force feedback ensures optimal material removal across varying part conditions.',
          zh: '打磨算法与工业工艺深度融合，实现卓越的表面光洁度和尺寸精度。实时力反馈确保在不同零件条件下的最优材料去除。',
        },
        image: '/grinding-robot.png',
      },
    ],
  },
  {
    id: 'assembly-robot',
    name: {
      en: 'Assembly Robot',
      zh: '装配机器人',
    },
    applications: [
      {
        id: 'assembly-bolt',
        name: {
          en: 'Automotive Bolt Assembly Application',
          zh: '在汽车螺栓装配应用',
        },
        description: {
          en: 'Precision robotic assembly system for automotive bolt installation. Features advanced force control and position accuracy to ensure proper torque and alignment in critical fastening applications.',
          zh: '汽车螺栓安装的精密机器人装配系统。采用先进的力控和位置精度，确保关键紧固应用中的正确扭矩和对准。',
        },
        image: '/bolt-assembly-robot.jpg',
      },
      {
        id: 'assembly-harness',
        name: {
          en: 'Automotive Wire Harness Plug-in Assembly Application',
          zh: '在汽车线束插拔装配应用',
        },
        description: {
          en: 'Intelligent wire harness assembly solution with precise insertion and extraction control. Handles complex connector types while ensuring proper seating and electrical contact quality.',
          zh: '智能线束装配解决方案，具有精确的插拔控制。处理复杂的连接器类型，同时确保正确的插入和电气接触质量。',
        },
        image: '/harness-assembly-robot.png',
      },
    ],
  },
  {
    id: 'super-controller',
    name: {
      en: 'Super Industrial Controller',
      zh: '超级工控机',
    },
    applications: [
      {
        id: 'controller-complex',
        name: {
          en: 'Complex Environment Inspection Application',
          zh: '在复杂环境检测应用',
        },
        description: {
          en: 'Advanced industrial control system designed for complex manufacturing environments. Integrates multiple sensors and AI algorithms to handle diverse inspection and automation tasks with exceptional reliability.',
          zh: '专为复杂制造环境设计的先进工业控制系统。集成多种传感器和AI算法，以卓越的可靠性处理各种检测和自动化任务。',
        },
        image: '/super-controller-robot.png',
      },
    ],
  },
];
