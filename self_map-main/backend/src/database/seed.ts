/**
 * Seed Data for Club Recruitment Platform
 */

import { db, transaction } from './db';
import type { Club, ClubCategory, Assessment } from '../types';

// Seed assessments
const quickAssessment: Assessment = {
  id: 'quick-assessment-1',
  title: '快速兴趣测评',
  description: '5分钟快速了解您的兴趣方向，为您推荐合适的社团',
  type: 'quick',
  duration: 5,
  questions: [
    {
      id: 'q1',
      question: '在课余时间，您最希望做什么？',
      category: 'interest',
      options: [
        { id: 'a1', label: '阅读书籍、看讲座', value: 'academic', tags: ['学术', '知识'], points: { academic: 3, art: 1 } },
        { id: 'a2', label: '参加体育运动', value: 'sports', tags: ['运动', '健康'], points: { sports: 3 } },
        { id: 'a3', label: '参加文艺活动', value: 'art', tags: ['文艺', '表演'], points: { art: 3, culture: 2 } },
        { id: 'a4', label: '参与志愿服务', value: 'volunteer', tags: ['公益', '爱心'], points: { volunteer: 3, social: 2 } },
        { id: 'a5', label: '学习编程/技术', value: 'technology', tags: ['技术', '编程'], points: { technology: 3, academic: 1 } },
      ]
    },
    {
      id: 'q2',
      question: '您更喜欢哪种类型的活动？',
      category: 'interest',
      options: [
        { id: 'a1', label: '安静的学术研讨', value: 'academic', tags: ['学术'], points: { academic: 2 } },
        { id: 'a2', label: '热闹的体育比赛', value: 'sports', tags: ['运动'], points: { sports: 2 } },
        { id: 'a3', label: '创意的艺术创作', value: 'art', tags: ['艺术'], points: { art: 2 } },
        { id: 'a4', label: '有意义的公益行动', value: 'volunteer', tags: ['公益'], points: { volunteer: 2 } },
        { id: 'a5', label: '技术创新项目', value: 'technology', tags: ['技术'], points: { technology: 2 } },
      ]
    },
    {
      id: 'q3',
      question: '您希望通过加入社团获得什么？',
      category: 'expectation',
      options: [
        { id: 'a1', label: '提升专业能力', value: 'skill', tags: ['技能提升'], points: { academic: 2, technology: 2 } },
        { id: 'a2', label: '结交志同道合的朋友', value: 'social', tags: ['交友'], points: { social: 3, culture: 1, sports: 1 } },
        { id: 'a3', label: '丰富大学生活体验', value: 'experience', tags: ['体验'], points: { art: 2, culture: 2, sports: 2 } },
        { id: 'a4', label: '为社会做贡献', value: 'contribution', tags: ['贡献'], points: { volunteer: 3 } },
        { id: 'a5', label: '锻炼领导能力', value: 'leadership', tags: ['领导力'], points: { entrepreneurship: 3, social: 1 } },
      ]
    },
    {
      id: 'q4',
      question: '您每周能投入多少时间参与社团活动？',
      category: 'time',
      options: [
        { id: 'a1', label: '1-3小时', value: 'low', tags: ['时间少'] },
        { id: 'a2', label: '3-6小时', value: 'medium', tags: ['时间中等'] },
        { id: 'a3', label: '6-10小时', value: 'high', tags: ['时间多'] },
        { id: 'a4', label: '10小时以上', value: 'very-high', tags: ['时间很多'] },
      ]
    },
    {
      id: 'q5',
      question: '您具备以下哪些技能？（可多选）',
      category: 'skill',
      options: [
        { id: 'a1', label: '编程/开发', value: 'coding', tags: ['编程', '开发'], points: { technology: 3 } },
        { id: 'a2', label: '设计/绘画', value: 'design', tags: ['设计', '绘画'], points: { art: 3 } },
        { id: 'a3', label: '写作/演讲', value: 'writing', tags: ['写作', '演讲'], points: { academic: 1, culture: 2 } },
        { id: 'a4', label: '摄影/视频', value: 'media', tags: ['摄影', '视频'], points: { art: 2, culture: 1 } },
        { id: 'a5', label: '音乐/表演', value: 'music', tags: ['音乐', '表演'], points: { art: 3 } },
        { id: 'a6', label: '体育特长', value: 'sports', tags: ['运动', '体育'], points: { sports: 3 } },
        { id: 'a7', label: '组织策划', value: 'organize', tags: ['组织', '策划'], points: { entrepreneurship: 2, social: 2 } },
        { id: 'a8', label: '外语能力', value: 'language', tags: ['外语'], points: { academic: 2, culture: 1 } },
      ]
    }
  ],
  createdAt: new Date()
};

const deepAssessment: Assessment = {
  id: 'deep-assessment-1',
  title: '深度兴趣测评',
  description: '15分钟全面分析您的兴趣、性格和能力，精准匹配最适合的社团',
  type: 'deep',
  duration: 15,
  questions: [
    // MBTI相关
    {
      id: 'mbti-ei',
      question: '在社交场合中，您通常：',
      category: 'personality',
      options: [
        { id: 'e', label: '主动与他人交流，享受热闹', value: 'E', points: { E: 2 } },
        { id: 'i', label: '倾向于倾听，享受独处', value: 'I', points: { I: 2 } },
      ]
    },
    {
      id: 'mbti-sn',
      question: '在获取信息时，您更相信：',
      category: 'personality',
      options: [
        { id: 's', label: '实际经验和具体事实', value: 'S', points: { S: 2 } },
        { id: 'n', label: '直觉和可能性', value: 'N', points: { N: 2 } },
      ]
    },
    {
      id: 'mbti-tf',
      question: '在做决定时，您更注重：',
      category: 'personality',
      options: [
        { id: 't', label: '逻辑分析和客观原则', value: 'T', points: { T: 2 } },
        { id: 'f', label: '他人感受和价值判断', value: 'F', points: { F: 2 } },
      ]
    },
    {
      id: 'mbti-jp',
      question: '在生活方式上，您更倾向于：',
      category: 'personality',
      options: [
        { id: 'j', label: '有计划和条理', value: 'J', points: { J: 2 } },
        { id: 'p', label: '灵活随性', value: 'P', points: { P: 2 } },
      ]
    },
    // 更多深度测评问题...
  ],
  createdAt: new Date()
};

// Seed clubs
const clubs: Omit<Club, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: '科技创新协会',
    category: 'technology',
    description: '致力于培养大学生的科技创新能力和实践能力，定期举办技术讲座、编程竞赛、项目开发等活动。',
    requirements: '对编程和新技术有浓厚兴趣，能够投入每周至少4小时参与活动',
    activityTime: [
      { day: 'monday', timeRanges: ['18:30-21:00'] },
      { day: 'wednesday', timeRanges: ['18:30-21:00'] },
      { day: 'saturday', timeRanges: ['14:00-17:00'] },
    ],
    maxMembers: 150,
    currentMembers: 89,
    establishedYear: 2018,
    advisor: '张教授',
    president: '李明',
    contactEmail: 'tech.club@university.edu',
    contactPhone: '13800138000',
    location: '信息楼302',
    tags: ['编程', '人工智能', '算法', 'Web开发', '移动开发'],
    requiredSkills: ['编程基础', '学习能力'],
    canProvide: ['技能提升', '项目经验', '竞赛机会', '人脉拓展'],
    departments: [
      {
        id: '1',
        name: '编程部',
        category: '技术',
        description: '负责社团的技术开发和项目实践，包括Web开发、移动开发、算法研究等。',
        responsibilities: ['开发社团网站和应用', '组织编程竞赛', '技术培训和分享', '项目研发'],
        memberTypes: ['编程爱好者', '计算机专业学生', '算法竞赛选手', '全栈开发者']
      },
      {
        id: '2',
        name: '人工智能部',
        category: '技术',
        description: '专注于人工智能和机器学习领域的研究和应用，探索AI技术在各个领域的可能性。',
        responsibilities: ['AI算法研究', '机器学习项目', '数据分析', 'AI应用开发'],
        memberTypes: ['AI爱好者', '数据科学专业学生', '机器学习研究者', 'Python开发者']
      },
      {
        id: '3',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动策划、媒体运营、品牌推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '海报设计', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者']
      },
      {
        id: '4',
        name: '组织部',
        category: '行政',
        description: '负责社团的活动组织和管理，包括活动策划、场地安排、人员协调等。',
        responsibilities: ['活动策划', '场地安排', '人员协调', '物资管理'],
        memberTypes: ['组织能力强', '沟通能力好', '责任心强', '团队协作能力']
      }
    ],
    status: 'active',
    ratingAvg: 4.5,
    ratingCount: 156,
    viewCount: 2340,
    logoUrl: '/images/clubs/tech.jpg',
    bannerUrl: '/images/banners/tech.jpg',
  },
  {
    name: '文学社',
    category: 'culture',
    description: '汇集校园文学爱好者，定期举办读书会、写作分享会、文学讲座等活动，培养文学素养和创作能力。',
    requirements: '热爱阅读和写作，愿意分享和交流',
    activityTime: [
      { day: 'tuesday', timeRanges: ['19:00-21:00'] },
      { day: 'thursday', timeRanges: ['19:00-21:00'] },
    ],
    maxMembers: 100,
    currentMembers: 67,
    establishedYear: 2015,
    advisor: '王老师',
    president: '陈晓',
    contactEmail: 'literature.club@university.edu',
    location: '文学院203',
    tags: ['阅读', '写作', '诗歌', '小说', '文学评论'],
    requiredSkills: [],
    canProvide: ['文学素养', '写作能力', '阅读习惯'],
    departments: [
      {
        id: '1',
        name: '创作部',
        category: '创作',
        description: '负责文学作品的创作和收集，包括诗歌、散文、小说等多种文学形式。',
        responsibilities: ['文学创作', '作品收集', '创作指导', '写作交流'],
        memberTypes: ['写作爱好者', '文学专业学生', '诗歌创作者', '小说作家']
      },
      {
        id: '2',
        name: '编辑部',
        category: '编辑',
        description: '负责社团刊物的编辑和出版，包括审稿、校对、排版等工作。',
        responsibilities: ['审稿编辑', '排版设计', '刊物出版', '质量把控'],
        memberTypes: ['编辑爱好者', '汉语言文学专业学生', '文字功底强', '细心认真']
      },
      {
        id: '3',
        name: '读书会',
        category: '活动',
        description: '组织读书分享和文学讨论活动，促进成员之间的思想交流。',
        responsibilities: ['书籍选择', '活动策划', '讨论引导', '读书分享'],
        memberTypes: ['阅读爱好者', '思考能力强', '表达能力好', '热爱分享']
      },
      {
        id: '4',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、品牌推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '海报设计', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者']
      }
    ],
    status: 'active',
    ratingAvg: 4.7,
    ratingCount: 203,
    viewCount: 3120,
    logoUrl: '/images/clubs/literature.jpg',
    bannerUrl: '/images/banners/literature.jpg',
  },
  {
    name: '篮球社',
    category: 'sports',
    description: '丰富校园体育文化生活，提高学生身体素质，定期举办篮球比赛、训练和交流活动。',
    requirements: '热爱篮球运动，具备基本篮球技能',
    activityTime: [
      { day: 'monday', timeRanges: ['17:30-19:30'] },
      { day: 'wednesday', timeRanges: ['17:30-19:30'] },
      { day: 'friday', timeRanges: ['17:30-19:30'] },
    ],
    maxMembers: 120,
    currentMembers: 98,
    establishedYear: 2010,
    advisor: '赵教练',
    president: '刘强',
    contactEmail: 'basketball.club@university.edu',
    location: '体育馆篮球场',
    tags: ['篮球', '运动', '团队', '比赛', '训练'],
    requiredSkills: ['篮球基础', '体能'],
    canProvide: ['运动健康', '团队协作', '比赛经验'],
    departments: [
      {
        id: '1',
        name: '训练部',
        category: '技术',
        description: '负责社团成员的日常训练和技能提升，制定训练计划和训练内容。',
        responsibilities: ['训练计划制定', '技能培训', '体能训练', '技术指导'],
        memberTypes: ['篮球爱好者', '有篮球基础', '体能好', '技术过硬']
      },
      {
        id: '2',
        name: '竞赛部',
        category: '赛事',
        description: '负责组织和参与各类篮球比赛，包括校内联赛、校际友谊赛等。',
        responsibilities: ['比赛组织', '赛事报名', '对手联系', '比赛记录'],
        memberTypes: ['竞技精神强', '团队协作好', '比赛经验丰富', '抗压能力强']
      },
      {
        id: '3',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、品牌推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '海报设计', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者']
      },
      {
        id: '4',
        name: '后勤部',
        category: '行政',
        description: '负责社团的后勤保障工作，包括场地预订、设备管理、物资采购等。',
        responsibilities: ['场地预订', '设备管理', '物资采购', '活动保障'],
        memberTypes: ['责任心强', '细心认真', '组织能力好', '服务意识强']
      }
    ],
    status: 'active',
    ratingAvg: 4.8,
    ratingCount: 287,
    viewCount: 4560,
    logoUrl: '/images/clubs/basketball.jpg',
    bannerUrl: '/images/banners/basketball.jpg',
  },
  {
    name: '吉他社',
    category: 'art',
    description: '推广吉他音乐文化，提供吉他教学和演出平台，定期举办音乐分享会和校园音乐节。',
    requirements: '对吉他或音乐有浓厚兴趣，自备吉他者优先',
    activityTime: [
      { day: 'tuesday', timeRanges: ['18:30-20:30'] },
      { day: 'thursday', timeRanges: ['18:30-20:30'] },
    ],
    maxMembers: 80,
    currentMembers: 62,
    establishedYear: 2016,
    advisor: '周老师',
    president: '林风',
    contactEmail: 'guitar.club@university.edu',
    location: '艺术楼204',
    tags: ['吉他', '音乐', '演奏', '教学', '演出'],
    requiredSkills: [],
    canProvide: ['音乐技能', '演出机会', '音乐审美'],
    status: 'active',
    ratingAvg: 4.6,
    ratingCount: 178,
    viewCount: 2890,
    logoUrl: '/images/clubs/guitar.jpg',
    bannerUrl: '/images/banners/guitar.jpg',
  },
  {
    name: '志愿者协会',
    category: 'volunteer',
    description: '组织学生参与各类志愿活动，培养社会责任感和服务精神，包括支教、环保、扶贫等项目。',
    requirements: '热心公益，有责任心，能按时参加活动',
    activityTime: [
      { day: 'saturday', timeRanges: ['09:00-17:00'] },
      { day: 'sunday', timeRanges: ['09:00-17:00'] },
    ],
    maxMembers: 200,
    currentMembers: 156,
    establishedYear: 2012,
    advisor: '郑老师',
    president: '王芳',
    contactEmail: 'volunteer.club@university.edu',
    location: '学生活动中心',
    tags: ['志愿服务', '公益', '支教', '环保', '扶贫'],
    requiredSkills: [],
    canProvide: ['社会实践', '责任感', '奉献精神'],
    status: 'active',
    ratingAvg: 4.9,
    ratingCount: 312,
    viewCount: 5200,
    logoUrl: '/images/clubs/volunteer.jpg',
    bannerUrl: '/images/banners/volunteer.jpg',
  },
  {
    name: '辩论社',
    category: 'academic',
    description: '培养学生思辨能力和表达能力，定期举办辩论赛、思辨讲座和培训活动。',
    requirements: '逻辑思维强，口才好，对辩论有兴趣',
    activityTime: [
      { day: 'wednesday', timeRanges: ['19:00-21:00'] },
      { day: 'friday', timeRanges: ['19:00-21:00'] },
    ],
    maxMembers: 60,
    currentMembers: 45,
    establishedYear: 2014,
    advisor: '孙教授',
    president: '赵雪',
    contactEmail: 'debate.club@university.edu',
    location: '文学院305',
    tags: ['辩论', '思辨', '演讲', '逻辑', '表达'],
    requiredSkills: ['逻辑思维', '表达能力'],
    canProvide: ['思辨能力', '口才', '逻辑训练'],
    status: 'active',
    ratingAvg: 4.4,
    ratingCount: 134,
    viewCount: 2180,
    logoUrl: '/images/clubs/debate.jpg',
    bannerUrl: '/images/banners/debate.jpg',
  },
  {
    name: '创业俱乐部',
    category: 'entrepreneurship',
    description: '培养大学生创业意识和实践能力，提供创业指导、项目孵化、资源对接等服务。',
    requirements: '有创业想法或对创业感兴趣，积极主动',
    activityTime: [
      { day: 'thursday', timeRanges: ['18:30-20:30'] },
      { day: 'saturday', timeRanges: ['14:00-17:00'] },
    ],
    maxMembers: 100,
    currentMembers: 58,
    establishedYear: 2019,
    advisor: '钱教授',
    president: '周洋',
    contactEmail: 'entrepreneurship.club@university.edu',
    location: '创业中心402',
    tags: ['创业', '商业', '创新', '投资', '项目'],
    requiredSkills: ['创新思维', '团队协作'],
    canProvide: ['创业经验', '商业思维', '项目机会'],
    status: 'active',
    ratingAvg: 4.3,
    ratingCount: 89,
    viewCount: 1560,
    logoUrl: '/images/clubs/entrepreneurship.jpg',
    bannerUrl: '/images/banners/entrepreneurship.jpg',
  },
  {
    name: '摄影协会',
    category: 'art',
    description: '热爱摄影，记录生活，分享美好。定期举办摄影比赛、外拍活动和摄影讲座。',
    requirements: '对摄影有兴趣，有相机者优先',
    activityTime: [
      { day: 'friday', timeRanges: ['18:00-20:00'] },
      { day: 'saturday', timeRanges: ['14:00-18:00'] },
    ],
    maxMembers: 120,
    currentMembers: 85,
    establishedYear: 2017,
    advisor: '李老师',
    president: '陈明',
    contactEmail: 'photography.club@university.edu',
    location: '艺术楼101',
    tags: ['摄影', '拍照', '后期', '外拍', '比赛'],
    requiredSkills: [],
    canProvide: ['摄影技能', '审美能力', '创作灵感'],
    status: 'active',
    ratingAvg: 4.5,
    ratingCount: 167,
    viewCount: 2680,
    logoUrl: '/images/clubs/photography.jpg',
    bannerUrl: '/images/banners/photography.jpg',
  },
  {
    name: '舞蹈社',
    category: 'sports',
    description: '感受舞蹈魅力，展现青春活力。提供多种舞蹈教学，包括街舞、现代舞、民族舞等。',
    requirements: '热爱舞蹈，愿意投入时间练习',
    activityTime: [
      { day: 'tuesday', timeRanges: ['18:00-20:00'] },
      { day: 'thursday', timeRanges: ['18:00-20:00'] },
      { day: 'sunday', timeRanges: ['14:00-17:00'] },
    ],
    maxMembers: 100,
    currentMembers: 72,
    establishedYear: 2015,
    advisor: '王老师',
    president: '刘洋',
    contactEmail: 'dance.club@university.edu',
    location: '体育馆舞蹈房',
    tags: ['舞蹈', '街舞', '现代舞', '民族舞', '演出'],
    requiredSkills: [],
    canProvide: ['舞蹈技能', '形体训练', '演出机会'],
    status: 'active',
    ratingAvg: 4.7,
    ratingCount: 223,
    viewCount: 3450,
    logoUrl: '/images/clubs/dance.jpg',
    bannerUrl: '/images/banners/dance.jpg',
  },
  {
    name: '心理协会',
    category: 'social',
    description: '关注心理健康，提供心理支持和咨询服务，举办心理讲座和团辅活动。',
    requirements: '对心理学有兴趣，有爱心和耐心',
    activityTime: [
      { day: 'wednesday', timeRanges: ['18:30-20:30'] },
      { day: 'friday', timeRanges: ['18:30-20:30'] },
    ],
    maxMembers: 80,
    currentMembers: 54,
    establishedYear: 2016,
    advisor: '张教授',
    president: '李娜',
    contactEmail: 'psychology.club@university.edu',
    location: '心理中心',
    tags: ['心理', '健康', '咨询', '成长', '支持'],
    requiredSkills: ['同理心', '倾听能力'],
    canProvide: ['心理健康', '情绪管理', '人际沟通'],
    status: 'active',
    ratingAvg: 4.6,
    ratingCount: 145,
    viewCount: 2340,
    logoUrl: '/images/clubs/psychology.jpg',
    bannerUrl: '/images/banners/psychology.jpg',
  },
];

export function seedDatabase(): void {
  transaction((database) => {
    // Check if already seeded
    const existingClubs = database.prepare('SELECT COUNT(*) as count FROM clubs').get() as { count: number };
    if (existingClubs.count > 0) {
      console.log('Database already seeded, skipping...');
      return;
    }

    console.log('Seeding database...');

    // Insert assessments
    const insertAssessment = database.prepare(`
      INSERT INTO assessments (title, description, type, duration, questions)
      VALUES (?, ?, ?, ?, ?)
    `);

    insertAssessment.run(
      quickAssessment.title,
      quickAssessment.description,
      quickAssessment.type,
      quickAssessment.duration,
      JSON.stringify(quickAssessment.questions)
    );

    insertAssessment.run(
      deepAssessment.title,
      deepAssessment.description,
      deepAssessment.type,
      deepAssessment.duration,
      JSON.stringify(deepAssessment.questions)
    );

    // Insert clubs
    const insertClub = database.prepare(`
      INSERT INTO clubs (
        name, category, logo_url, banner_url, description, requirements,
        activity_time, max_members, current_members, established_year,
        advisor, president, contact_email, contact_phone, location,
        tags, required_skills, can_provide, departments, status,
        rating_avg, rating_count, view_count
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const club of clubs) {
      insertClub.run(
        club.name,
        club.category,
        club.logoUrl,
        club.bannerUrl,
        club.description,
        club.requirements,
        JSON.stringify(club.activityTime),
        club.maxMembers,
        club.currentMembers,
        club.establishedYear,
        club.advisor,
        club.president,
        club.contactEmail,
        club.contactPhone,
        club.location,
        JSON.stringify(club.tags),
        JSON.stringify(club.requiredSkills),
        JSON.stringify(club.canProvide),
        JSON.stringify(club.departments),
        club.status,
        club.ratingAvg,
        club.ratingCount,
        club.viewCount
      );
    }

    // Create some sample users
    const insertUser = database.prepare(`
      INSERT INTO users (student_id, name, email, phone, gender, major, grade, role)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const sampleUsers = [
      ['2024001', '张明', 'zhangming@example.com', '13800000001', 'male', '计算机科学', 1, 'student'],
      ['2024002', '李芳', 'lifang@example.com', '13800000002', 'female', '文学', 1, 'student'],
      ['2024003', '王强', 'wangqiang@example.com', '13800000003', 'male', '体育教育', 2, 'student'],
      ['2024004', '赵雪', 'zhaoxue@example.com', '13800000004', 'female', '心理学', 1, 'student'],
    ];

    for (const user of sampleUsers) {
      insertUser.run(...user);
    }

    // Create some sample interest profiles
    const insertProfile = database.prepare(`
      INSERT INTO interest_profiles (student_id, interest_tags, skill_tags, time_availability, expectations)
      VALUES (?, ?, ?, ?, ?)
    `);

    const sampleProfiles = [
      {
        studentId: '2024001',
        interests: ['编程', '人工智能', '算法'],
        skills: ['编程', 'Python', 'JavaScript'],
        time: [{ day: 'monday', timeRanges: ['18:00-21:00'] }, { day: 'wednesday', timeRanges: ['18:00-21:00'] }],
        expectations: ['技能提升', '项目经验'],
      },
      {
        studentId: '2024002',
        interests: ['阅读', '写作', '诗歌'],
        skills: ['写作'],
        time: [{ day: 'tuesday', timeRanges: ['19:00-21:00'] }, { day: 'thursday', timeRanges: ['19:00-21:00'] }],
        expectations: ['文学素养', '交流分享'],
      },
    ];

    for (const profile of sampleProfiles) {
      insertProfile.run(
        profile.studentId,
        JSON.stringify(profile.interests),
        JSON.stringify(profile.skills),
        JSON.stringify(profile.time),
        JSON.stringify(profile.expectations)
      );
    }

    // Create some sample reviews
    const insertReview = database.prepare(`
      INSERT INTO club_reviews (club_id, student_id, rating, comment, is_anonymous)
      VALUES (?, ?, ?, ?, ?)
    `);

    const sampleReviews = [
      [1, '2024001', 5, '非常棒的社团，学到了很多技术知识！', false],
      [1, '2024002', 4, '活动丰富，但是有时候时间安排有点紧。', true],
      [2, '2024003', 5, '文学社的氛围很好，大家都很友善。', false],
      [3, '2024001', 5, '篮球社的比赛很精彩，认识了很多朋友。', false],
    ];

    for (const review of sampleReviews) {
      insertReview.run(...review);
    }

    // Create some sample activities
    const insertActivity = database.prepare(`
      INSERT INTO activities (club_id, title, description, start_time, end_time, location, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const now = new Date();
    const oneWeekLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const twoWeeksLater = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

    const sampleActivities = [
      [1, '编程马拉松', '48小时编程挑战赛，团队协作开发创新项目', oneWeekLater.toISOString(), twoWeeksLater.toISOString(), '信息楼', ['编程', '竞赛', '创新']],
      [2, '读书分享会', '本月好书分享，欢迎带书参加', oneWeekLater.toISOString(), oneWeekLater.toISOString(), '文学院203', ['阅读', '分享', '文学']],
      [3, '友谊篮球赛', '社团间友谊赛，增进友谊，切磋球技', oneWeekLater.toISOString(), oneWeekLater.toISOString(), '体育馆', ['篮球', '比赛', '友谊']],
      [5, '环保志愿活动', '校园环保宣传和垃圾分类指导', oneWeekLater.toISOString(), oneWeekLater.toISOString(), '校园各处', ['环保', '志愿', '公益']],
    ];

    for (const activity of sampleActivities) {
      insertActivity.run(...activity);
    }

    console.log('Database seeded successfully!');
  });
}

export { clubs, quickAssessment, deepAssessment };
