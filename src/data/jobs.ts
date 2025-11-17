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
  requirements?: {
    en: string[];
    zh: string[];
  };
  responsibilities?: {
    en: string[];
    zh: string[];
  };
  otherRequirements?: {
    en: string[];
    zh: string[];
  };
}

export const jobs: Job[] = [
  {
    id: 'solution-architect',
    title: {
      en: 'Solution Architect',
      zh: '解决方案架构师',
    },
    department: {
      en: 'Engineering',
      zh: '工程部',
    },
    location: {
      en: 'Suzhou, China',
      zh: '中国苏州',
    },
    type: {
      en: 'Full-time',
      zh: '全职',
    },
    description: {
      en: 'Lead pre-sales POC solutions, integrate optics, mechanics, electrical, algorithms, and software. Coordinate product testing and customer delivery plans.',
      zh: '牵头售前POC方案，整合光学、机械、电气、算法、软件方案。协调产品测试和客户现场交付计划。',
    },
    requirements: {
      en: [
        'Bachelor\'s degree or above from a top-tier university, major in Computer Science',
        '2+ years of development experience (fresh graduates accepted)',
        'Familiar with Python language and common Python development frameworks',
        'Familiar with OpenCV and AI algorithms preferred',
      ],
      zh: [
        '本科（一本及以上），计算机相关专业',
        '2年及以上开发经验（校招不限）',
        '熟悉Python语言，了解常用的Python开发框架',
        '熟悉OpenCV和人工智能（AI）算法者优先',
      ],
    },
    responsibilities: {
      en: [
        'Lead pre-sales POC solutions, BOM and technical agreements, integrating optics, mechanics, electrical, algorithms, and software',
        'Lead product internal testing plans and customer on-site delivery plans',
        'Lead resolution of algorithm and software issues during delivery, coordinating R&D as needed',
        'Assist in handling stability issues during delivery',
        'Assist in R&D project testing',
        'Collaborate with project managers to complete project reviews',
      ],
      zh: [
        '牵头售前POC方案、BOM和技术协议，整合光学、机械、电气、算法、软件方案',
        '牵头产出产品内测试计划和客户现场交付计划',
        '牵头解决交付中的算法及软件问题，按需调度研发部',
        '协助处理交付中的稳定性问题',
        '协助研发项目测试',
        '与项目经理配合完成项目复盘',
      ],
    },
    otherRequirements: {
      en: [
        'Independent analysis and problem-solving skills',
        'Good communication and teamwork',
        'Fast learning ability',
        'Strong pressure resistance, accountable for solution results',
        'Ability to quickly master company AI platform, master control platform, point debugging platform and other tools',
      ],
      zh: [
        '独立分析和解决问题',
        '良好的沟通和团队协作',
        '快速学习能力',
        '抗压力强，对方案结果负责',
        '能够快速掌握公司AI平台、总控平台、点位调试平台等工具',
      ],
    },
  },
  {
    id: 'graphics-algorithm-engineer',
    title: {
      en: 'Graphics Algorithm Engineer',
      zh: '图形学算法工程师',
    },
    department: {
      en: 'AI Research',
      zh: 'AI研究部',
    },
    location: {
      en: 'Suzhou, China',
      zh: '中国苏州',
    },
    type: {
      en: 'Full-time / Internship',
      zh: '全职/实习',
    },
    description: {
      en: 'Build AI simulation environments for robots, develop vision algorithms, and optionally participate in embodied control algorithm research.',
      zh: '负责机器人AI仿真环境搭建，参与视觉算法研发应用，可选择参与具身控制算法研究。',
    },
    responsibilities: {
      en: [
        'Responsible for building robot AI simulation environments',
        'Participate in research and application of vision algorithms',
        'Optional participation in embodied control algorithm research',
      ],
      zh: [
        '负责机器人AI仿真环境的搭建',
        '参与视觉算法的研发和应用',
        '可选择参与具身控制算法研究',
      ],
    },
    requirements: {
      en: [
        'Bachelor\'s degree or above, major or focus in Computer Graphics',
        'Proficient in C/C++ programming with strong code reading, analysis and design capabilities',
        'Good foundation in mathematics and computer graphics (e.g., road pipelines, geometric processing, lighting models), proficient in OpenGL framework',
        'Master graphics rendering architecture methods and core technologies, familiar with Shading, Geometry, Ray Tracing coding capabilities, familiar with road efficiency analysis and acceleration optimization',
      ],
      zh: [
        '本科及以上学历，计算机图形学专业或方向',
        '精通C/C++编程，有很强的代码阅读、分析和设计能力',
        '具备良好的数学及计算机图形学基础（如道路管线、几何处理、光照模型），熟练掌握OpenGL框架',
        '掌握图形渲染架构方法和核心技术，熟悉Shading、Geometry、Ray Tracing等编码能力，熟悉道路效率分析和加速优化',
      ],
    },
  },
  {
    id: 'general-algorithm-engineer',
    title: {
      en: 'General Algorithm Engineer',
      zh: '通用算法工程师',
    },
    department: {
      en: 'AI Research',
      zh: 'AI研究部',
    },
    location: {
      en: 'Hangzhou / Chongqing, China',
      zh: '中国杭州/中国重庆',
    },
    type: {
      en: 'Full-time / Internship',
      zh: '全职/实习',
    },
    description: {
      en: 'Use machine learning techniques to solve specific business problems, independently complete data collection, labeling, model training and evaluation.',
      zh: '负责用机器学习技术解决具体业务问题，独立完成数据收集、打标与模型训练与评估。',
    },
    responsibilities: {
      en: [
        'Use machine learning techniques to solve specific business problems',
        'Independently complete data collection, labeling and model training and evaluation',
        'Build models and optimize for specific problems to improve effectiveness',
      ],
      zh: [
        '负责用机器学习技术解决具体业务问题',
        '独立完成数据收集、打标与模型训练与评估',
        '针对具体问题建模优化，提升效果',
      ],
    },
    requirements: {
      en: [
        'Bachelor\'s degree from 211 university or above, major in Artificial Intelligence preferred',
        'Familiar with basic principles of machine learning',
        'Familiar with PyTorch, able to implement mainstream models and conduct model training and evaluation',
        'Familiar with mainstream deep learning model architectures, including CNN, Transformer, RNN, ResNet, etc.',
        'Able to read and implement papers from machine learning conferences',
      ],
      zh: [
        '本科211及以上学历，人工智能相关专业优先',
        '熟悉机器学习基本原理',
        '熟悉PyTorch，能够用其实现主流模型，并进行模型训练与评估',
        '熟悉主流的深度学习模型架构，包括CNN、Transformer、RNN、ResNet等',
        '能够阅读并实现机器学习相关会议的论文',
      ],
    },
  },
  {
    id: 'robot-control-engineer',
    title: {
      en: 'Robot Control Engineer',
      zh: '机器人控制工程师',
    },
    department: {
      en: 'Engineering',
      zh: '工程部',
    },
    location: {
      en: 'Suzhou, China',
      zh: '中国苏州',
    },
    type: {
      en: 'Full-time / Internship',
      zh: '全职/实习',
    },
    description: {
      en: 'Research and develop control algorithms for humanoid robots, 6-axis robotic arms, and mobile chassis.',
      zh: '负责人形机器人本体控制算法、6轴机器臂运动控制算法、机器人底盘运动控制算法的研究和开发。',
    },
    responsibilities: {
      en: [
        'Research and develop control algorithms for humanoid robot body',
        'Develop motion control algorithms for 6-axis robotic arms',
        'Develop motion control algorithms for robot chassis',
      ],
      zh: [
        '负责人形机器人本体控制算法的研究和开发',
        '负责6轴机器臂运动控制算法开发',
        '负责机器人底盘运动控制算法开发',
      ],
    },
    requirements: {
      en: [
        'Bachelor\'s degree or above, major in Automation, Artificial Intelligence or Computer Science, strong logical understanding',
        'Understand robot kinematics principles, familiar with OMPL, MoveIt and other planning libraries',
        'Master at least one of Python/C++ programming languages, ability to independently debug code',
        'Experience with robot motion control preferred',
      ],
      zh: [
        '本科及以上学历，自动化、人工智能或者计算机专业，逻辑理解能力强',
        '了解机器人运动学原理，了解过OMPL、MoveIt等规划库算法',
        '掌握Python/C++中至少一种编程语言，有独立调试代码的能力',
        '有相关机器人运动控制经验优先',
      ],
    },
  },
  {
    id: 'python-developer',
    title: {
      en: 'Python Developer',
      zh: 'Python开发工程师',
    },
    department: {
      en: 'Engineering',
      zh: '工程部',
    },
    location: {
      en: 'Hangzhou, China',
      zh: '中国杭州',
    },
    type: {
      en: 'Full-time / Internship',
      zh: '全职/实习',
    },
    description: {
      en: 'Participate in the development of the company AI platform and integration with external systems.',
      zh: '参与公司AI平台的开发和与外部系统的集成。',
    },
    responsibilities: {
      en: [
        'Participate in company AI platform development',
        'Participate in integration of company AI platform with external systems',
      ],
      zh: [
        '参与公司AI平台的开发',
        '参与公司AI平台和外部系统的集成',
      ],
    },
    requirements: {
      en: [
        'Bachelor\'s degree from 211 university or above, major in Computer Science',
        'Familiar with Python language, understand common Python server-side development frameworks (FastAPI or Flask, etc.)',
        'Understand MySQL database, able to use Linux and Docker systems',
        'Understand mainstream deep learning frameworks (PyTorch) and image processing frameworks (OpenCV) preferred',
        'Strong logical thinking and structured thinking ability',
      ],
      zh: [
        '本科211以上学历，计算机相关专业',
        '熟悉Python语言，了解常用的Python服务端开发框架（FastAPI或Flask等）',
        '了解MySQL数据库，会使用Linux、Docker系统',
        '了解主流的深度学习框架（PyTorch）和图像处理框架（OpenCV）优先',
        '有较强的逻辑思维和结构化思维能力',
      ],
    },
  },
  {
    id: 'hr-manager',
    title: {
      en: 'HR Manager',
      zh: '人事经理',
    },
    department: {
      en: 'Human Resources',
      zh: '人事部',
    },
    location: {
      en: 'Suzhou, China',
      zh: '中国苏州',
    },
    type: {
      en: 'Full-time',
      zh: '全职',
    },
    description: {
      en: 'Build an HR system aligned with startup pace, become a core partner for business growth, and coordinate all HR modules. Join a fast-growing 100-person embodied AI robotics startup.',
      zh: '搭建适配创业节奏的人力体系，成为业务增长的核心伙伴，统筹全模块人力工作。加入100人级高速发展具身机器人创业公司。',
    },
    responsibilities: {
      en: [
        'Recruitment coordination: Build campus + social + headhunting recruitment system, focus on precise talent acquisition for core positions, ensure talent supply',
        'Business collaboration: Based on company business development strategy, deeply engage with business teams, break down HR needs, provide customized HR solutions',
        'System building: Implement full employee lifecycle processes, design performance incentives and training development systems, strengthen HR management foundation',
        'Culture building: Assist business teams in creating innovative and fault-tolerant team atmosphere, care about employee mindset, enhance team cohesion',
        'Compliance assurance: Comprehensively control HR compliance risks',
      ],
      zh: [
        '统筹招聘：搭建校招+社招+猎聘体系，聚焦核心岗位精准引才，保障人才供给',
        '业务协同：根据公司经营发展战略，深入业务团队，拆解人力需求，提供定制化人力解决方案',
        '体系搭建：落地人转调离全流程，设计绩效激励与培训发展体系，夯实人力管理基础',
        '文化建设：协助业务共同打造创新容错的团队氛围，关心关注员工思想态，增强团队凝聚力',
        '合规保障：全面把控人力合规风险',
      ],
    },
    requirements: {
      en: [
        'Bachelor\'s degree or above',
        '5+ years of HR work experience, including 3+ years of recruitment management experience or 3+ years of HRBP experience, startup company experience preferred',
        'Strong self-motivation, strong pressure resistance, able to respond quickly to business needs; strong sense of responsibility, communication and organizational skills, positive and optimistic, correct values',
        'Good at building long-term employment systems and core talent recruitment, familiar with performance incentive design and labor law, risk control capabilities',
      ],
      zh: [
        '本科及以上学历',
        '具备5年以上人力资源工作经验，其中3年以上招聘管理经验或3年以上HRBP经验，有创业公司经验优先',
        '自启力强，具备强抗压能力，能快速响应业务需求；具备较强的责任心、沟通能力与组织能力，积极乐观，价值观正向',
        '擅长聘体系搭建与核心人才寻访，熟悉绩效激励设计与劳动法，具备风险把控能力',
      ],
    },
  },
];
