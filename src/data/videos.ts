export interface Video {
  id: string;
  title: {
    en: string;
    zh: string;
  };
  description: {
    en: string;
    zh: string;
  };
  videoUrl: string;
  thumbnailUrl?: string;
  category: string;
}

export const videos: Video[] = [
  {
    id: 'seat-fly-scan',
    title: {
      en: 'Seat Fly-Scan Inspection Robot',
      zh: '座椅飞拍机器人',
    },
    description: {
      en: 'High-speed automated inspection system for automotive seat quality control, utilizing advanced fly-scan technology for comprehensive defect detection.',
      zh: '汽车座椅质量控制的高速自动化检测系统，利用先进的飞拍技术进行全面的缺陷检测。',
    },
    videoUrl: 'https://media.foreseerobotics.com/seat-fly-scan.mp4',
    category: 'fly-scan',
  },
  {
    id: 'ironing-robot',
    title: {
      en: 'Intelligent Ironing Robot',
      zh: '熨烫机器人',
    },
    description: {
      en: 'Advanced robotic system for automotive interior ironing applications, featuring precision control and adaptive force feedback.',
      zh: '汽车内饰熨烫应用的先进机器人系统，具有精密控制和自适应力反馈功能。',
    },
    videoUrl: 'https://media.foreseerobotics.com/ironing-robot.mp4',
    category: 'ironing',
  },
  {
    id: 'brake-disc-inspection',
    title: {
      en: 'Brake Disc Inspection Robot',
      zh: '制动盘检测机器人',
    },
    description: {
      en: 'Precision inspection solution for brake disc quality assurance, combining AI vision and advanced sensors for critical safety component validation.',
      zh: '制动盘质量保证的精密检测解决方案，结合AI视觉和先进传感器进行关键安全部件验证。',
    },
    videoUrl: 'https://media.foreseerobotics.com/brake-disc-inspection.mp4',
    category: 'fly-scan',
  },
];
