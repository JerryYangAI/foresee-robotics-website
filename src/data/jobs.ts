export interface Job {
  id: string;
  title: {
    en: string;
    zh: string;
  };
  department: {
    en: string;
    zh: string;
  };
  location: {
    en: string;
    zh: string;
  };
  type: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
}

export const jobs: Job[] = [
  {
    id: 'senior-robotics-engineer',
    title: {
      en: 'Senior Robotics Engineer',
      zh: '高级机器人工程师',
    },
    department: {
      en: 'Engineering',
      zh: '工程部',
    },
    location: {
      en: 'Suzhou/Hangzhou, China',
      zh: '中国苏州/中国杭州',
    },
    type: {
      en: 'Full-time',
      zh: '全职',
    },
    description: {
      en: 'Lead development of embodied AI robotics solutions for automotive manufacturing. Design and implement control algorithms for complex manipulation tasks.',
      zh: '领导汽车制造具身智能机器人解决方案的开发。设计并实现复杂操作任务的控制算法。',
    },
  },
  {
    id: 'computer-vision-engineer',
    title: {
      en: 'Computer Vision Engineer',
      zh: '计算机视觉工程师',
    },
    department: {
      en: 'AI Research',
      zh: 'AI研究部',
    },
    location: {
      en: 'Suzhou/Hangzhou, China',
      zh: '中国苏州/中国杭州',
    },
    type: {
      en: 'Full-time',
      zh: '全职',
    },
    description: {
      en: 'Develop next-generation neural vision systems for industrial inspection. Work on cutting-edge deep learning models for defect detection.',
      zh: '开发下一代工业检测神经视觉系统。研究用于缺陷检测的前沿深度学习模型。',
    },
  },
  {
    id: 'mechanical-engineer',
    title: {
      en: 'Mechanical Design Engineer',
      zh: '机械设计工程师',
    },
    department: {
      en: 'Engineering',
      zh: '工程部',
    },
    location: {
      en: 'Suzhou/Hangzhou, China',
      zh: '中国苏州/中国杭州',
    },
    type: {
      en: 'Full-time',
      zh: '全职',
    },
    description: {
      en: 'Design and optimize robotic systems for automotive applications. Collaborate with AI teams to integrate intelligent control systems.',
      zh: '设计并优化汽车应用机器人系统。与AI团队合作，集成智能控制系统。',
    },
  },
  {
    id: 'product-manager',
    title: {
      en: 'Product Manager - Robotics',
      zh: '产品经理 - 机器人',
    },
    department: {
      en: 'Product',
      zh: '产品部',
    },
    location: {
      en: 'Suzhou/Hangzhou, China',
      zh: '中国苏州/中国杭州',
    },
    type: {
      en: 'Full-time',
      zh: '全职',
    },
    description: {
      en: 'Drive product strategy for embodied AI solutions. Work closely with customers to understand manufacturing needs and translate them into product requirements.',
      zh: '推动具身智能解决方案的产品战略。与客户密切合作，了解制造需求并转化为产品需求。',
    },
  },
];
