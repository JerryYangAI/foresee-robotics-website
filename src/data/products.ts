export interface ProductFeature {
  text: {
    en: string;
    zh: string;
  };
}

export interface Product {
  id: string;
  name: {
    en: string;
    zh: string;
  };
  features: ProductFeature[];
  image: string;
}

export const products: Product[] = [
  {
    id: 'fly-scan-robot',
    name: {
      en: 'Fly-Scan Inspection Robot',
      zh: '飞拍检测机器人',
    },
    features: [
      {
        text: {
          en: '"Fast" — Ultra-high speed operation capability',
          zh: '"快" —极速的运行能力',
        },
      },
      {
        text: {
          en: '"Good" — Exceptional inspection performance',
          zh: '"好" —卓越的检测性能',
        },
      },
      {
        text: {
          en: '"Easy" — Minimalist operation experience',
          zh: '"易" —极简的操作体验',
        },
      },
    ],
    image: '/fly-scan-product-new.png',
  },
  {
    id: 'ironing-robot',
    name: {
      en: 'Intelligent Ironing Robot',
      zh: '智能熨烫机器人',
    },
    features: [
      {
        text: {
          en: 'Precise ironing after visual inspection',
          zh: '视觉检测后的精准熨烫',
        },
      },
      {
        text: {
          en: '"Force" & "Position" — Compliant ironing',
          zh: '"力"、"位" —体柔顺熨烫',
        },
      },
      {
        text: {
          en: '"Intelligent" parameter learning and application',
          zh: '"智能"参数学习和调用',
        },
      },
    ],
    image: '/ironing-product-new.png',
  },
  {
    id: 'grinding-robot',
    name: {
      en: 'Grinding Robot',
      zh: '打磨机器人',
    },
    features: [
      {
        text: {
          en: 'Dynamic compensation: Active force control algorithm to compensate workpiece tolerances',
          zh: '动态补偿：主动力控算法，补偿工件公差',
        },
      },
      {
        text: {
          en: 'Active adjustment: Adaptive force control to improve grinding precision and extend tool life',
          zh: '主动调节：自适应力控，提升打磨精度且延长刀具寿命',
        },
      },
      {
        text: {
          en: 'Dynamic perception: AI algorithm perception to achieve optimal cycle time',
          zh: '动态感知：AI 算法感知，实现最优节拍',
        },
      },
      {
        text: {
          en: 'Adaptive, teaching-free, programming-free',
          zh: '自适应、免示教、免编程',
        },
      },
    ],
    image: '/grinding-product-new.png',
  },
  {
    id: 'assembly-robot',
    name: {
      en: 'Assembly Robot',
      zh: '装配机器人',
    },
    features: [
      {
        text: {
          en: 'Through high-frequency force control and visual guidance, achieve compliant insertion and precise fitting of complex components, improving assembly efficiency and yield',
          zh: '通过高频力控与视觉引导，实现复杂部件的柔顺插装与精准配合，提升装配效率与良率',
        },
      },
    ],
    image: '/assembly-product-new.png',
  },
  {
    id: 'super-controller',
    name: {
      en: 'Super Industrial Controller',
      zh: '超级工控机',
    },
    features: [
      {
        text: {
          en: 'PLC-free: Integrate upper and lower computers into a single device, no separate PLC needed, eliminating system fragmentation',
          zh: '去PLC化：将上下位机统一至单一设备内，无需单独PLC，消除系统割裂',
        },
      },
    ],
    image: '/super-controller-robot.png',
  },
];
