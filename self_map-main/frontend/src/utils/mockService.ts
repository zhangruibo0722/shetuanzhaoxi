/**
 * Frontend Mock Service - Simulating Backend with localStorage
 * Based on backend matching logic from matching.service.ts
 */

// ==================== Type Definitions ====================

export type ClubCategory =
  | 'culture'
  | 'sports'
  | 'technology'
  | 'academic'
  | 'art'
  | 'volunteer'
  | 'social'
  | 'entrepreneurship';

export interface TimeSlot {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  timeRanges: string[];
}

export interface Department {
  id: string;
  name: string;
  category: string;
  description: string;
  responsibilities: string[];
  memberTypes: string[];
  activities?: string[];
  icon?: string;
}

export interface Club {
  id: string;
  name: string;
  category: ClubCategory;
  logoUrl?: string;
  bannerUrl?: string;
  description: string;
  requirements?: string;
  activityTime: TimeSlot[];
  maxMembers?: number;
  currentMembers: number;
  establishedYear: number;
  advisor: string;
  president: string;
  contactEmail: string;
  location?: string;
  tags: string[];
  requiredSkills?: string[];
  canProvide?: string[];
  departments?: Department[];
  ratingAvg: number;
  ratingCount: number;
  viewCount: number;
}

export interface UserProfile {
  name: string;
  major: string;
  skills: string[];
  experiences: string[];
  hobbies: string[];
  bio?: string;
}

export interface InterestProfile {
  studentId: string;
  interestTags: string[];
  skillTags: string[];
  timeAvailability: TimeSlot[];
  expectations: string[];
  mbtiType?: string;
  growthGoals?: string[];
  userProfile?: UserProfile;
}

export interface MatchResult {
  clubId: string;
  clubName: string;
  matchScore: number;
  matchReasons: string[];
  matchDetails: {
    interestMatch: number;
    skillMatch: number;
    timeMatch: number;
    goalMatch: number;
    categoryMatch: number;
    popularityBoost: number;
  };
  clubPreview: Partial<Club>;
}

// ==================== Sample Data ====================

const sampleClubs: Club[] = [
  {
    id: '1',
    name: '编程协会',
    category: 'technology',
    logoUrl: 'https://via.placeholder.com/150?text=Code',
    description: '致力于培养编程爱好者和软件工程师，定期举办算法竞赛和技术分享会。',
    requirements: '对编程有浓厚兴趣，愿意投入时间学习。',
    activityTime: [
      { day: 'tuesday', timeRanges: ['18:00-20:00'] },
      { day: 'friday', timeRanges: ['18:00-20:00'] },
    ],
    maxMembers: 50,
    currentMembers: 42,
    establishedYear: 2018,
    advisor: '张教授',
    president: '李明',
    contactEmail: 'coding@club.edu',
    location: '科技楼301',
    tags: ['编程', '算法', '技术', '计算机'],
    requiredSkills: ['编程基础', '逻辑思维'],
    canProvide: ['技术成长', '项目经验', '竞赛机会'],
    departments: [
      {
        id: '1',
        name: '技术部',
        category: '技术',
        description: '负责社团的技术开发和项目实践，包括Web开发、移动开发、算法研究等。',
        responsibilities: ['开发社团网站和应用', '组织编程竞赛', '技术培训和分享', '项目研发'],
        memberTypes: ['编程爱好者', '计算机专业学生', '算法竞赛选手', '全栈开发者'],
        activities: ['每周二和周五晚上进行技术分享会', '每两周组织一次算法竞赛', '定期开展项目实战训练', '参与校内技术创新大赛'],
        icon: '💻'
      },
      {
        id: '2',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动策划、媒体运营、品牌推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '海报设计', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['每周更新社团公众号内容', '为每周末的活动设计宣传海报', '运营社团官方微博和抖音账号', '撰写活动新闻稿并发布'],
        icon: '📣'
      },
      {
        id: '3',
        name: '组织部',
        category: '行政',
        description: '负责社团的活动组织和管理，包括活动策划、场地安排、人员协调等。',
        responsibilities: ['活动策划', '场地安排', '人员协调', '物资管理'],
        memberTypes: ['组织能力强', '沟通能力好', '责任心强', '团队协作能力'],
        activities: ['每月策划一次大型技术活动', '协调活动场地和设备', '组织活动签到和流程管理', '采购和管理活动物资'],
        icon: '📋'
      },
      {
        id: '4',
        name: '外联部',
        category: '行政',
        description: '负责社团的对外联系和合作，包括与其他社团的交流、赞助洽谈等。',
        responsibilities: ['对外联系', '赞助洽谈', '合作策划', '资源对接'],
        memberTypes: ['沟通能力强', '外向开朗', '谈判能力好', '人脉广泛'],
        activities: ['联系企业寻求赞助合作', '与其他高校编程社团建立交流', '邀请行业专家来校讲座', '对接校内其他社团联合活动'],
        icon: '🤝'
      }
    ],
    ratingAvg: 4.8,
    ratingCount: 128,
    viewCount: 3520,
    activities: ['每周二和周五晚上进行技术分享会', '每两周组织一次算法竞赛', '定期开展项目实战训练', '参与校内技术创新大赛'],
  },
  {
    id: '2',
    name: '摄影社',
    category: 'art',
    logoUrl: 'https://via.placeholder.com/150?text=Photo',
    description: '用镜头记录美好瞬间，定期组织户外采风和摄影比赛。',
    requirements: '自备相机或拥有手机摄影热情。',
    activityTime: [
      { day: 'saturday', timeRanges: ['14:00-17:00'] },
      { day: 'sunday', timeRanges: ['09:00-12:00'] },
    ],
    maxMembers: 30,
    currentMembers: 25,
    establishedYear: 2015,
    advisor: '王老师',
    president: '陈雪',
    contactEmail: 'photo@club.edu',
    location: '艺术楼204',
    tags: ['摄影', '艺术', '创作', '视觉'],
    requiredSkills: ['基础摄影知识'],
    canProvide: ['艺术审美', '摄影技巧', '作品展示'],
    departments: [
      {
        id: '1',
        name: '摄影部',
        category: '技术',
        description: '负责摄影技术的学习和实践，包括风景、人像、纪实等多种摄影类型。',
        responsibilities: ['技术培训', '外拍活动', '作品创作', '技术分享'],
        memberTypes: ['摄影爱好者', '有相机设备', '艺术专业学生', '视觉创作能力'],
        activities: ['每周六下午组织户外采风活动', '每月举办一次主题摄影创作', '定期进行摄影技巧培训', '参与校内摄影比赛']
      },
      {
        id: '2',
        name: '后期部',
        category: '技术',
        description: '负责照片的后期处理和编辑，包括调色、修图、排版等工作。',
        responsibilities: ['照片后期处理', '视频剪辑', '图像处理', '作品美化'],
        memberTypes: ['PS爱好者', '后期处理经验', '审美能力强', '耐心细致'],
        activities: ['每周日上午进行后期技巧培训', '为社团活动照片进行后期处理', '制作摄影主题视频', '学习最新的后期软件和技术']
      },
      {
        id: '3',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动策划、社交媒体运营、作品展示等。',
        responsibilities: ['活动宣传', '社交媒体运营', '作品展示', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['运营社团微信公众号和小红书', '为每次活动制作宣传海报', '策划线上摄影作品展示', '撰写活动新闻稿并发布']
      },
      {
        id: '4',
        name: '组织部',
        category: '行政',
        description: '负责社团的活动组织和管理，包括外拍活动、摄影比赛、讲座等。',
        responsibilities: ['活动策划', '场地安排', '人员协调', '物资管理'],
        memberTypes: ['组织能力强', '沟通能力好', '责任心强', '团队协作能力'],
        activities: ['策划每月主题摄影活动', '联系外拍场地和模特', '组织摄影讲座和工作坊', '管理社团摄影设备和物资']
      }
    ],
    ratingAvg: 4.5,
    ratingCount: 86,
    viewCount: 2100,
    activities: ['每周六下午组织户外采风活动', '每月举办一次主题摄影创作', '定期进行摄影技巧培训', '参与校内摄影比赛'],
  },
  {
    id: '3',
    name: '篮球俱乐部',
    category: 'sports',
    logoUrl: 'https://via.placeholder.com/150?text=Ball',
    description: '挥洒汗水，追求卓越。每周组织训练和校内比赛。',
    requirements: '热爱篮球，有团队合作精神。',
    activityTime: [
      { day: 'monday', timeRanges: ['17:00-19:00'] },
      { day: 'wednesday', timeRanges: ['17:00-19:00'] },
    ],
    maxMembers: 40,
    currentMembers: 35,
    establishedYear: 2010,
    advisor: '刘教练',
    president: '张伟',
    contactEmail: 'basketball@club.edu',
    location: '体育馆',
    tags: ['运动', '体育', '篮球', '健身'],
    requiredSkills: ['基础篮球技能'],
    canProvide: ['运动锻炼', '团队协作', '竞技体验'],
    departments: [
      {
        id: '1',
        name: '训练部',
        category: '技术',
        description: '负责社团成员的日常训练和技能提升，制定训练计划和训练内容。',
        responsibilities: ['训练计划制定', '技能培训', '体能训练', '技术指导'],
        memberTypes: ['篮球爱好者', '有篮球基础', '体能好', '技术过硬'],
        activities: ['每周一和周三下午进行常规训练', '每月组织一次体能测试', '定期邀请专业教练指导', '组织内部技术对抗赛'],
        icon: '🏀'
      },
      {
        id: '2',
        name: '竞赛部',
        category: '赛事',
        description: '负责组织和参与各类篮球比赛，包括校内联赛、校际友谊赛等。',
        responsibilities: ['比赛组织', '赛事报名', '对手联系', '比赛记录'],
        memberTypes: ['竞技精神强', '团队协作好', '比赛经验丰富', '抗压能力强'],
        activities: ['组织参加校内篮球联赛', '联系其他高校进行友谊赛', '记录比赛数据和分析', '组织赛前战术会议'],
        icon: '🏆'
      },
      {
        id: '3',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、比赛报道等。',
        responsibilities: ['活动宣传', '社交媒体运营', '比赛报道', '海报设计'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['运营社团微信公众号和抖音账号', '为比赛制作宣传海报', '拍摄比赛精彩瞬间并发布', '撰写比赛战报和新闻稿'],
        icon: '📣'
      },
      {
        id: '4',
        name: '后勤部',
        category: '行政',
        description: '负责社团的后勤保障工作，包括场地预订、设备管理、物资采购等。',
        responsibilities: ['场地预订', '设备管理', '物资采购', '活动保障'],
        memberTypes: ['责任心强', '细心认真', '组织能力好', '服务意识强'],
        activities: ['预订训练和比赛场地', '管理和维护篮球设备', '采购训练和比赛物资', '为比赛提供现场后勤支持'],
        icon: '🛠️'
      }
    ],
    ratingAvg: 4.7,
    ratingCount: 156,
    viewCount: 4800,
    activities: ['每周一和周三下午进行常规训练', '每月组织一次体能测试', '定期邀请专业教练指导', '组织内部技术对抗赛'],
  },
  {
    id: '4',
    name: '文学社',
    category: 'culture',
    logoUrl: 'https://via.placeholder.com/150?text=Lit',
    description: '文字的魅力，心灵的港湾。举办读书会、创作分享会等活动。',
    requirements: '热爱阅读和写作。',
    activityTime: [
      { day: 'thursday', timeRanges: ['18:30-20:00'] },
      { day: 'sunday', timeRanges: ['15:00-17:00'] },
    ],
    maxMembers: 25,
    currentMembers: 20,
    establishedYear: 2012,
    advisor: '林教授',
    president: '周雨',
    contactEmail: 'literature@club.edu',
    location: '文学院201',
    tags: ['阅读', '写作', '文学', '诗歌', '小说'],
    requiredSkills: [],
    canProvide: ['文学交流', '写作指导', '作品发表'],
    departments: [
      {
        id: '1',
        name: '创作部',
        category: '创作',
        description: '负责文学作品的创作和收集，包括诗歌、散文、小说等多种文学形式。',
        responsibilities: ['文学创作', '作品收集', '创作指导', '写作交流'],
        memberTypes: ['写作爱好者', '文学专业学生', '诗歌创作者', '小说作家'],
        activities: ['每周四晚上进行创作分享会', '每月举办一次主题写作活动', '组织文学创作工作坊', '收集和整理成员作品']
      },
      {
        id: '2',
        name: '编辑部',
        category: '编辑',
        description: '负责社团刊物的编辑和出版，包括审稿、校对、排版等工作。',
        responsibilities: ['审稿编辑', '排版设计', '刊物出版', '质量把控'],
        memberTypes: ['编辑爱好者', '汉语言文学专业学生', '文字功底强', '细心认真'],
        activities: ['每月编辑出版社团刊物', '审稿和校对成员投稿', '设计刊物排版和封面', '组织编辑技能培训']
      },
      {
        id: '3',
        name: '读书会',
        category: '活动',
        description: '组织读书分享和文学讨论活动，促进成员之间的思想交流。',
        responsibilities: ['书籍选择', '活动策划', '讨论引导', '读书分享'],
        memberTypes: ['阅读爱好者', '思考能力强', '表达能力好', '热爱分享'],
        activities: ['每周日下午举办读书分享会', '每月选择一本经典文学作品进行讨论', '组织作家讲座和交流会', '开展阅读打卡活动']
      },
      {
        id: '4',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、品牌推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '海报设计', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['运营社团微信公众号和微博', '为活动制作宣传海报和文案', '撰写活动新闻稿并发布', '推广社团刊物和活动']
      }
    ],
    ratingAvg: 4.6,
    ratingCount: 72,
    viewCount: 1850,
    activities: ['每周四晚上进行创作分享会', '每月举办一次主题写作活动', '组织文学创作工作坊', '收集和整理成员作品'],
  },
  {
    id: '5',
    name: '志愿者协会',
    category: 'volunteer',
    logoUrl: 'https://via.placeholder.com/150?text=Vol',
    description: '奉献爱心，服务社会。组织各类志愿服务活动。',
    requirements: '有爱心，愿意付出时间和精力。',
    activityTime: [
      { day: 'saturday', timeRanges: ['08:00-12:00'] },
      { day: 'sunday', timeRanges: ['08:00-12:00'] },
    ],
    maxMembers: 60,
    currentMembers: 48,
    establishedYear: 2013,
    advisor: '赵老师',
    president: '吴婷',
    contactEmail: 'volunteer@club.edu',
    location: '学生活动中心',
    tags: ['志愿服务', '公益', '爱心', '帮助', '服务'],
    requiredSkills: [],
    canProvide: ['社会服务', '公益体验', '人际交往'],
    departments: [
      {
        id: '1',
        name: '支教部',
        category: '服务',
        description: '负责组织支教活动，为贫困地区的孩子提供教育帮助。',
        responsibilities: ['支教活动策划', '志愿者招募', '教学内容准备', '活动执行'],
        memberTypes: ['有爱心', '耐心细致', '教学能力', '愿意吃苦'],
        activities: ['每周六上午组织校园周边小学支教', '每月进行一次山区支教活动', '准备教学材料和课件', '组织支教经验分享会']
      },
      {
        id: '2',
        name: '环保部',
        category: '服务',
        description: '负责组织环保活动，宣传环保理念，参与环保行动。',
        responsibilities: ['环保活动策划', '环保宣传', '垃圾分类指导', '环保知识普及'],
        memberTypes: ['环保意识强', '动手能力强', '宣传能力好', '热爱自然'],
        activities: ['每周日上午进行校园环保清洁', '每月组织一次环保宣传活动', '开展垃圾分类知识讲座', '参与城市环保志愿活动']
      },
      {
        id: '3',
        name: '社区服务部',
        category: '服务',
        description: '负责组织社区服务活动，为社区居民提供帮助和支持。',
        responsibilities: ['社区活动策划', '老人关怀', '儿童陪伴', '社区清洁'],
        memberTypes: ['沟通能力强', '有爱心', '耐心细致', '服务意识强'],
        activities: ['每周六上午到社区养老院慰问老人', '每周日下午组织社区儿童陪伴活动', '定期进行社区清洁和美化', '为社区居民提供便民服务']
      },
      {
        id: '4',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、品牌推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '海报设计', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['运营社团微信公众号和抖音账号', '为志愿活动制作宣传海报', '撰写活动新闻稿并发布', '推广志愿服务精神和理念']
      }
    ],
    ratingAvg: 4.9,
    ratingCount: 210,
    viewCount: 5200,
    activities: ['每周六上午组织校园周边小学支教', '每月进行一次山区支教活动', '准备教学材料和课件', '组织支教经验分享会'],
  },
  {
    id: '6',
    name: '吉他社',
    category: 'art',
    logoUrl: 'https://via.placeholder.com/150?text=Guitar',
    description: '用音乐传递情感，学习吉他技巧，定期举办演出。',
    requirements: '对吉他或音乐有兴趣。',
    activityTime: [
      { day: 'wednesday', timeRanges: ['18:00-20:00'] },
      { day: 'friday', timeRanges: ['18:00-20:00'] },
    ],
    maxMembers: 35,
    currentMembers: 28,
    establishedYear: 2016,
    advisor: '郑老师',
    president: '冯磊',
    contactEmail: 'guitar@club.edu',
    location: '音乐楼105',
    tags: ['音乐', '吉他', '艺术', '表演'],
    requiredSkills: ['基础吉他'],
    canProvide: ['音乐技能', '表演机会', '音乐交流'],
    departments: [
      {
        id: '1',
        name: '演奏部',
        category: '技术',
        description: '负责吉他演奏技巧的学习和实践，包括民谣、古典、电吉他等多种风格。',
        responsibilities: ['技术培训', '演奏练习', '演出准备', '技术分享'],
        memberTypes: ['吉他爱好者', '有吉他基础', '音乐专业学生', '表演能力强'],
        activities: ['每周三晚上进行演奏技巧培训', '每周五晚上组织合奏练习', '定期邀请专业吉他手指导', '准备校园演出节目']
      },
      {
        id: '2',
        name: '创作部',
        category: '创作',
        description: '负责音乐创作和编曲，包括原创歌曲、改编作品等。',
        responsibilities: ['音乐创作', '编曲制作', '歌词写作', '作品分享'],
        memberTypes: ['音乐创作爱好者', '作曲能力', '作词能力', '编曲能力'],
        activities: ['每周进行原创歌曲创作讨论', '为社团活动创作主题歌曲', '改编流行歌曲为吉他版本', '组织创作作品分享会']
      },
      {
        id: '3',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、演出推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '演出推广', '海报设计'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['运营社团微信公众号和抖音账号', '为演出制作宣传海报', '拍摄演奏视频并发布', '撰写演出新闻稿']
      },
      {
        id: '4',
        name: '组织部',
        category: '行政',
        description: '负责社团的活动组织和管理，包括演出策划、场地安排、人员协调等。',
        responsibilities: ['演出策划', '场地安排', '人员协调', '物资管理'],
        memberTypes: ['组织能力强', '沟通能力好', '责任心强', '团队协作能力'],
        activities: ['策划每月校园演出活动', '联系演出场地和设备', '协调演出人员和节目', '管理社团乐器和物资']
      }
    ],
    ratingAvg: 4.4,
    ratingCount: 64,
    viewCount: 1650,
    activities: ['每周三晚上进行演奏技巧培训', '每周五晚上组织合奏练习', '定期邀请专业吉他手指导', '准备校园演出节目'],
  },
  {
    id: '7',
    name: '辩论社',
    category: 'academic',
    logoUrl: 'https://via.placeholder.com/150?text=Debate',
    description: '思辨交锋，智慧碰撞。参加各类辩论比赛。',
    requirements: '思维敏捷，逻辑清晰，口才良好。',
    activityTime: [
      { day: 'tuesday', timeRanges: ['19:00-21:00'] },
      { day: 'thursday', timeRanges: ['19:00-21:00'] },
    ],
    maxMembers: 30,
    currentMembers: 24,
    establishedYear: 2014,
    advisor: '孙教授',
    president: '褚晨',
    contactEmail: 'debate@club.edu',
    location: '教学楼402',
    tags: ['辩论', '演讲', '学习', '逻辑'],
    requiredSkills: ['口才', '逻辑思维'],
    canProvide: ['思辨能力', '演讲技巧', '竞赛经验'],
    departments: [
      {
        id: '1',
        name: '辩论部',
        category: '技术',
        description: '负责辩论技巧的学习和实践，包括立论、驳论、总结等环节。',
        responsibilities: ['辩论训练', '比赛准备', '技巧分享', '案例分析'],
        memberTypes: ['辩论爱好者', '逻辑思维强', '口才好', '反应敏捷'],
        activities: ['每周二和周四晚上进行辩论训练', '每月组织一次内部辩论赛', '分析经典辩论案例', '准备参加校级和市级辩论比赛']
      },
      {
        id: '2',
        name: '演讲部',
        category: '技术',
        description: '负责演讲技巧的学习和实践，包括即兴演讲、命题演讲等。',
        responsibilities: ['演讲训练', '技巧分享', '演讲比赛', '表达能力提升'],
        memberTypes: ['演讲爱好者', '表达能力强', '自信心强', '台风好'],
        activities: ['每周进行演讲技巧培训', '组织即兴演讲练习', '举办主题演讲比赛', '邀请演讲专家进行指导']
      },
      {
        id: '3',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、比赛报道等。',
        responsibilities: ['活动宣传', '社交媒体运营', '比赛报道', '海报设计'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['运营社团微信公众号和微博', '为比赛制作宣传海报', '撰写辩论比赛战报', '拍摄辩论和演讲活动视频']
      },
      {
        id: '4',
        name: '组织部',
        category: '行政',
        description: '负责社团的活动组织和管理，包括辩论比赛、讲座、培训等。',
        responsibilities: ['活动策划', '场地安排', '人员协调', '物资管理'],
        memberTypes: ['组织能力强', '沟通能力好', '责任心强', '团队协作能力'],
        activities: ['策划每周辩论和演讲活动', '预订活动场地和设备', '协调比赛人员和评委', '管理社团物资和资料']
      }
    ],
    ratingAvg: 4.7,
    ratingCount: 92,
    viewCount: 2300,
    activities: ['每周二和周四晚上进行辩论训练', '每月组织一次内部辩论赛', '分析经典辩论案例', '准备参加校级和市级辩论比赛'],
  },
  {
    id: '8',
    name: '创业俱乐部',
    category: 'entrepreneurship',
    logoUrl: 'https://via.placeholder.com/150?text=Startup',
    description: '培养创业精神，学习商业知识，孵化创业项目。',
    requirements: '对创业和商业有浓厚兴趣。',
    activityTime: [
      { day: 'wednesday', timeRanges: ['18:30-20:30'] },
      { day: 'saturday', timeRanges: ['14:00-17:00'] },
    ],
    maxMembers: 40,
    currentMembers: 32,
    establishedYear: 2017,
    advisor: '钱教授',
    president: '魏强',
    contactEmail: 'startup@club.edu',
    location: '商学院203',
    tags: ['创业', '商业', '创新'],
    requiredSkills: [],
    canProvide: ['创业指导', '商业知识', '项目孵化'],
    departments: [
      {
        id: '1',
        name: '项目部',
        category: '技术',
        description: '负责创业项目的孵化和管理，包括项目策划、市场分析、商业模式设计等。',
        responsibilities: ['项目孵化', '市场分析', '商业模式设计', '项目管理'],
        memberTypes: ['有创业想法', '商业思维', '创新能力', '项目管理能力'],
        activities: ['每周三晚上进行项目讨论会', '每月组织一次创业项目路演', '进行市场调研和分析', '设计和完善商业模式']
      },
      {
        id: '2',
        name: '外联部',
        category: '行政',
        description: '负责社团的对外联系和合作，包括与企业、投资机构、其他社团的交流。',
        responsibilities: ['对外联系', '赞助洽谈', '合作策划', '资源对接'],
        memberTypes: ['沟通能力强', '外向开朗', '谈判能力好', '人脉广泛'],
        activities: ['联系企业和投资机构', '洽谈赞助和合作机会', '与其他高校创业社团交流', '组织创业导师讲座']
      },
      {
        id: '3',
        name: '宣传部',
        category: '行政',
        description: '负责社团的宣传工作，包括活动宣传、媒体运营、品牌推广等。',
        responsibilities: ['活动宣传', '社交媒体运营', '品牌推广', '新闻稿撰写'],
        memberTypes: ['宣传爱好者', '设计专业学生', '文案撰写者', '社交媒体运营者'],
        activities: ['运营社团微信公众号和抖音账号', '为活动制作宣传海报', '撰写创业活动新闻稿', '推广社团品牌和活动']
      },
      {
        id: '4',
        name: '学习部',
        category: '学术',
        description: '负责商业知识的学习和分享，包括讲座、培训、案例分析等。',
        responsibilities: ['讲座策划', '培训组织', '案例分析', '知识分享'],
        memberTypes: ['学习能力强', '商业知识丰富', '表达能力好', '热爱分享'],
        activities: ['每周六下午组织商业知识讲座', '进行创业案例分析', '开展商业技能培训', '组织创业经验分享会']
      }
    ],
    ratingAvg: 4.5,
    ratingCount: 78,
    viewCount: 1950,
    activities: ['每周三晚上进行项目讨论会', '每月组织一次创业项目路演', '进行市场调研和分析', '设计和完善商业模式'],
  },
];

// ==================== LocalStorage Keys ====================

const CLUBS_KEY = 'mock_clubs';
const PROFILES_KEY = 'mock_profiles';
const USER_PROFILE_KEY = 'user_profile';

// ==================== Mock Matching Service ====================

export class MockMatchingService {
  private readonly weights = {
    interestMatch: 0.35,
    skillMatch: 0.20,
    timeMatch: 0.15,
    goalMatch: 0.15,
    categoryMatch: 0.10,
    popularityBoost: 0.05,
  };

  // ==================== Database Operations ====================

  private getClubs(): Club[] {
    // Always use the latest sample data to ensure departments are included
    localStorage.setItem(CLUBS_KEY, JSON.stringify(sampleClubs));
    return sampleClubs;
  }

  private getProfile(studentId: string): InterestProfile | null {
    const stored = localStorage.getItem(PROFILES_KEY);
    if (stored) {
      const profiles: Record<string, InterestProfile> = JSON.parse(stored);
      return profiles[studentId] || null;
    }
    return null;
  }

  private getStoredUserProfile(): UserProfile | null {
    const stored = localStorage.getItem(USER_PROFILE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored) as UserProfile;
      } catch (error) {
        console.error('Failed to parse user profile:', error);
        return null;
      }
    }
    return null;
  }

  private saveProfile(profile: InterestProfile): void {
    const stored = localStorage.getItem(PROFILES_KEY);
    const profiles: Record<string, InterestProfile> = stored ? JSON.parse(stored) : {};
    profiles[profile.studentId] = profile;
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  }

  // ==================== Public Methods ====================

  /**
   * Get club recommendations based on interest profile
   */
  getRecommendations(profile: InterestProfile, limit: number = 5): MatchResult[] {
    // Get user profile from localStorage
    const userProfile = this.getStoredUserProfile();
    // Add user profile to interest profile
    const profileWithUserInfo = { ...profile, userProfile };
    
    const clubs = this.getClubs();
    const matchResults: MatchResult[] = [];

    for (const club of clubs) {
      const details = this.calculateMatchDetails(profileWithUserInfo, club);
      const matchScore = this.calculateFinalMatchScore(details);

      if (matchScore > 20) {
        const matchResult = this.createMatchResult(club, details, this.getMatchReasons(profileWithUserInfo, club, details));
        matchResults.push(matchResult);
      }
    }

    matchResults.sort((a, b) => b.matchScore - a.matchScore);

    return matchResults.slice(0, limit);
  }

  /**
   * Get all clubs
   */
  getAllClubs(): Club[] {
    return this.getClubs();
  }

  /**
   * Get club by ID
   */
  getClubById(id: string): Club | null {
    const clubs = this.getClubs();
    return clubs.find(c => c.id === id) || null;
  }

  /**
   * Save application
   */
  saveApplication(application: any): void {
    const stored = localStorage.getItem('club_applications');
    const applications: Record<string, any> = stored ? JSON.parse(stored) : {};
    applications[application.clubId] = application;
    localStorage.setItem('club_applications', JSON.stringify(applications));
  }

  /**
   * Get applications
   */
  getApplications(): Record<string, any> {
    const stored = localStorage.getItem('club_applications');
    return stored ? JSON.parse(stored) : {};
  }

  /**
   * Save user profile
   */
  saveUserProfile(profile: InterestProfile): void {
    this.saveProfile(profile);
  }

  /**
   * Get user profile
   */
  getUserProfile(studentId: string): InterestProfile | null {
    return this.getProfile(studentId);
  }

  /**
   * Get clubs by category
   */
  getClubsByCategory(category: ClubCategory): Club[] {
    return this.getClubs().filter(c => c.category === category);
  }

  // ==================== Private Matching Logic ====================

  private calculateMatchDetails(profile: InterestProfile, club: Club) {
    const interestMatch = this.calculateTagMatch(
      profile.interestTags,
      [...club.tags, club.category]
    );

    const skillMatch = this.calculateSkillMatch(profile.skillTags, club.requiredSkills || [], profile.userProfile);

    const timeMatch = this.calculateTimeMatch(profile.timeAvailability, club.activityTime);

    const goalMatch = this.calculateGoalMatch(profile.expectations, club.canProvide || []);

    const categoryMatch = this.calculateCategoryMatch(profile.interestTags, club.category);

    const mbtiMatch = this.calculateMbtiMatch(profile.mbtiType, club.category);

    const growthMatch = this.calculateGrowthMatch(profile.growthGoals || [], club.canProvide || []);

    const popularityBoost = this.calculatePopularityBoost(club);

    return {
      interestMatch,
      skillMatch,
      timeMatch,
      goalMatch,
      categoryMatch,
      mbtiMatch,
      growthMatch,
      popularityBoost,
    };
  }

  private calculateFinalMatchScore(details: {
    interestMatch: number;
    skillMatch: number;
    timeMatch: number;
    goalMatch: number;
    categoryMatch: number;
    mbtiMatch: number;
    growthMatch: number;
    popularityBoost: number;
  }): number {
    const finalScore =
      details.interestMatch * this.weights.interestMatch +
      details.skillMatch * this.weights.skillMatch +
      details.timeMatch * this.weights.timeMatch +
      details.goalMatch * this.weights.goalMatch +
      details.categoryMatch * this.weights.categoryMatch +
      details.mbtiMatch * this.weights.goalMatch + // Reuse goal match weight for MBTI
      details.growthMatch * this.weights.goalMatch + // Reuse goal match weight for growth
      details.popularityBoost * this.weights.popularityBoost;

    return Math.round(finalScore);
  }

  private calculateTagMatch(userTags: string[], clubTags: string[]): number {
    if (userTags.length === 0) return 0;

    const matchedTags = userTags.filter(tag => {
      const lowerTag = tag.toLowerCase();
      return clubTags.some(ct => ct.toLowerCase().includes(lowerTag) || lowerTag.includes(ct.toLowerCase()));
    });

    return Math.round((matchedTags.length / userTags.length) * 100);
  }

  private calculateSkillMatch(userSkills: string[], requiredSkills: string[], userProfile?: UserProfile): number {
    // Combine skills from interest profile and user profile
    let allUserSkills = [...userSkills];
    if (userProfile && userProfile.skills) {
      allUserSkills = [...allUserSkills, ...userProfile.skills];
    }

    if (requiredSkills.length === 0) return 100;
    if (allUserSkills.length === 0) return 50;

    const matchedSkills = allUserSkills.filter(skill => {
      const lowerSkill = skill.toLowerCase();
      return requiredSkills.some(rs => rs.toLowerCase().includes(lowerSkill) || lowerSkill.includes(rs.toLowerCase()));
    });

    return Math.round((matchedSkills.length / requiredSkills.length) * 100);
  }

  private calculateTimeMatch(userTime: TimeSlot[], clubTime: TimeSlot[]): number {
    if (userTime.length === 0 || clubTime.length === 0) return 50;

    let totalClubSlots = 0;
    let matchedSlots = 0;

    clubTime.forEach(ct => {
      const clubDay = ct.day;
      const clubRanges = ct.timeRanges;

      clubRanges.forEach(cr => {
        totalClubSlots++;

        const userDayAvailability = userTime.find(ut => ut.day === clubDay);
        if (userDayAvailability && userDayAvailability.timeRanges) {
          const userHasTime = userDayAvailability.timeRanges.some(ur =>
            this.timeRangesOverlap(ur, cr)
          );

          if (userHasTime) {
            matchedSlots++;
          }
        }
      });
    });

    return totalClubSlots > 0 ? Math.round((matchedSlots / totalClubSlots) * 100) : 50;
  }

  private timeRangesOverlap(range1: string, range2: string): boolean {
    const [s1, e1] = range1.split('-').map(t => this.timeToMinutes(t));
    const [s2, e2] = range2.split('-').map(t => this.timeToMinutes(t));

    return s1 < e2 && s2 < e1;
  }

  private timeToMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private calculateGoalMatch(userExpectations: string[], clubProvide: string[]): number {
    if (userExpectations.length === 0) return 50;

    const matchedExpectations = userExpectations.filter(exp => {
      const lowerExp = exp.toLowerCase();
      return clubProvide.some(cp => cp.toLowerCase().includes(lowerExp) || lowerExp.includes(cp.toLowerCase()));
    });

    return Math.round((matchedExpectations.length / userExpectations.length) * 100);
  }

  private calculateCategoryMatch(interestTags: string[], clubCategory: ClubCategory): number {
    const categoryMap: Record<string, ClubCategory[]> = {
      '编程': ['technology', 'academic'],
      '技术': ['technology'],
      '计算机': ['technology', 'academic'],
      '算法': ['technology', 'academic'],
      '人工智能': ['technology', 'academic'],
      '阅读': ['culture', 'academic'],
      '写作': ['culture', 'art'],
      '文学': ['culture'],
      '诗歌': ['culture', 'art'],
      '小说': ['culture'],
      '运动': ['sports'],
      '体育': ['sports'],
      '篮球': ['sports'],
      '足球': ['sports'],
      '健身': ['sports'],
      '游泳': ['sports'],
      '舞蹈': ['sports', 'art'],
      '音乐': ['art', 'culture'],
      '吉他': ['art'],
      '绘画': ['art'],
      '摄影': ['art'],
      '表演': ['art'],
      '志愿服务': ['volunteer'],
      '公益': ['volunteer'],
      '爱心': ['volunteer'],
      '帮助': ['volunteer'],
      '服务': ['volunteer'],
      '辩论': ['academic'],
      '演讲': ['academic'],
      '学习': ['academic'],
      '创业': ['entrepreneurship'],
      '商业': ['entrepreneurship'],
      '创新': ['entrepreneurship'],
      '心理': ['social'],
      '社交': ['social'],
      '交流': ['social'],
      '活动': ['social'],
      '组织': ['social'],
    };

    for (const tag of interestTags) {
      if (categoryMap[tag]?.includes(clubCategory)) {
        return 100;
      }
    }

    const relatedTags = Object.entries(categoryMap).filter(([_tag, categories]) =>
      categories.includes(clubCategory)
    ).map(([tag]) => tag);

    const hasRelatedInterest = interestTags.some(tag =>
      relatedTags.some(rt => tag.includes(rt) || rt.includes(tag))
    );

    return hasRelatedInterest ? 70 : 0;
  }

  private calculateMbtiMatch(mbtiType: string | undefined, clubCategory: ClubCategory): number {
    if (!mbtiType) return 50;

    const mbtiMap: Record<string, ClubCategory[]> = {
      'INTJ': ['technology', 'academic', 'entrepreneurship'],
      'INTP': ['technology', 'academic'],
      'ENTJ': ['entrepreneurship', 'social', 'sports'],
      'ENTP': ['technology', 'entrepreneurship', 'social'],
      'INFJ': ['culture', 'volunteer', 'art'],
      'INFP': ['culture', 'art', 'volunteer'],
      'ENFJ': ['social', 'volunteer', 'culture'],
      'ENFP': ['social', 'art', 'culture'],
      'ISTJ': ['academic', 'technology', 'sports'],
      'ISFJ': ['culture', 'volunteer', 'social'],
      'ESTJ': ['sports', 'entrepreneurship', 'social'],
      'ESFJ': ['social', 'volunteer', 'culture'],
      'ISTP': ['sports', 'technology', 'art'],
      'ISFP': ['art', 'culture', 'volunteer'],
      'ESTP': ['sports', 'entrepreneurship', 'social'],
      'ESFP': ['social', 'art', 'culture'],
    };

    if (mbtiMap[mbtiType]?.includes(clubCategory)) {
      return 100;
    }

    return 30;
  }

  private calculateGrowthMatch(growthGoals: string[], clubProvide: string[]): number {
    if (growthGoals.length === 0) return 50;

    const matchedGoals = growthGoals.filter(goal => {
      const lowerGoal = goal.toLowerCase();
      return clubProvide.some(cp => cp.toLowerCase().includes(lowerGoal) || lowerGoal.includes(cp.toLowerCase()));
    });

    return Math.round((matchedGoals.length / growthGoals.length) * 100);
  }

  private calculatePopularityBoost(club: Club): number {
    const ratingBoost = (club.ratingAvg || 0) / 5 * 50;
    const viewBoost = Math.min(club.viewCount || 0 / 10000, 50);

    return (ratingBoost + viewBoost) / 2;
  }

  private getMatchReasons(profile: InterestProfile, club: Club, details: any): string[] {
    const reasons: string[] = [];

    if (details.interestMatch > 50) {
      const matchedInterests = profile.interestTags.filter(tag =>
        club.tags.some(ct => ct.toLowerCase().includes(tag.toLowerCase()))
      );
      if (matchedInterests.length > 0) {
        reasons.push(`您对${matchedInterests.slice(0, 2).join('、')}感兴趣`);
      }
    }

    if (details.skillMatch > 70) {
      if (profile.userProfile && profile.userProfile.skills && profile.userProfile.skills.length > 0) {
        const matchedSkills = profile.userProfile.skills.filter(skill =>
          club.requiredSkills?.some(rs => rs.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(rs.toLowerCase()))
        );
        if (matchedSkills.length > 0) {
          reasons.push(`您的${matchedSkills.slice(0, 2).join('、')}技能与社团需求高度匹配`);
        } else {
          reasons.push('您的技能与社团需求高度匹配');
        }
      } else {
        reasons.push('您的技能与社团需求高度匹配');
      }
    }

    if (details.timeMatch > 70) {
      reasons.push('活动时间与您的空闲时间吻合');
    }

    if (details.goalMatch > 70) {
      const matchedGoals = profile.expectations.filter(exp =>
        club.canProvide!.some(cp => cp.toLowerCase().includes(exp.toLowerCase()))
      );
      if (matchedGoals.length > 0) {
        reasons.push(`社团能满足您${matchedGoals[0]}的期望`);
      }
    }

    if (details.mbtiMatch > 70 && profile.mbtiType) {
      reasons.push(`您的${profile.mbtiType}性格与社团氛围高度契合`);
    }

    if (details.growthMatch > 70 && profile.growthGoals && profile.growthGoals.length > 0) {
      const matchedGoals = profile.growthGoals.filter(goal =>
        club.canProvide!.some(cp => cp.toLowerCase().includes(goal.toLowerCase()))
      );
      if (matchedGoals.length > 0) {
        reasons.push(`社团能帮助您实现${matchedGoals[0]}的成长目标`);
      }
    }

    // Add reasons based on user profile
    if (profile.userProfile) {
      if (profile.userProfile.major) {
        // Check if major is relevant to club category
        const majorRelevance = {
          'technology': ['计算机', '软件', '电子', '信息'],
          'sports': ['体育', '运动'],
          'art': ['艺术', '设计', '美术'],
          'culture': ['中文', '历史', '文学'],
          'academic': ['数学', '物理', '化学', '生物'],
          'volunteer': ['社会', '心理', '教育'],
          'social': ['心理', '社会', '管理'],
          'entrepreneurship': ['经济', '管理', '商学']
        };
        
        const relevantKeywords = majorRelevance[club.category] || [];
        const isMajorRelevant = relevantKeywords.some(keyword =>
          profile.userProfile!.major.toLowerCase().includes(keyword.toLowerCase())
        );
        
        if (isMajorRelevant) {
          reasons.push(`您的${profile.userProfile.major}专业与社团方向高度相关`);
        }
      }
      
      if (profile.userProfile.experiences && profile.userProfile.experiences.length > 0) {
        // Check if any experience is relevant to the club
        const relevantExperiences = profile.userProfile.experiences.filter(exp =>
          club.tags.some(tag => exp.toLowerCase().includes(tag.toLowerCase()))
        );
        if (relevantExperiences.length > 0) {
          reasons.push(`您的${relevantExperiences[0]}经验与社团活动相关`);
        }
      }
    }

    if (club.ratingAvg && club.ratingAvg >= 4.5) {
      reasons.push('高评分社团，成员满意度高');
    }

    if (reasons.length === 0) {
      reasons.push('热门社团，值得了解');
    }

    return reasons;
  }

  private createMatchResult(club: Club, details: any, reasons: string[]): MatchResult {
    return {
      clubId: club.id,
      clubName: club.name,
      matchScore: this.calculateFinalMatchScore(details),
      matchReasons: reasons,
      matchDetails: details,
      clubPreview: {
        id: club.id,
        name: club.name,
        category: club.category,
        logoUrl: club.logoUrl,
        description: club.description,
        ratingAvg: club.ratingAvg,
        currentMembers: club.currentMembers,
        tags: club.tags,
        departments: club.departments,
      },
    };
  }
}

// Export singleton instance
export const mockMatchingService = new MockMatchingService();

// ==================== Questionnaire Data ====================

export interface Question {
  id: string;
  category: 'interest' | 'skill' | 'time' | 'expectation' | 'mbti' | 'growth';
  question: string;
  options: { value: string; label: string; tags?: string[] }[];
}

export const questionnaire: Question[] = [
  {
    id: 'q1',
    category: 'interest',
    question: '您对哪些领域最感兴趣？（可多选）',
    options: [
      { value: '编程', label: '编程/技术', tags: ['编程', '技术', '计算机'] },
      { value: '运动', label: '运动健身', tags: ['运动', '体育', '健身'] },
      { value: '艺术', label: '艺术创作', tags: ['艺术', '绘画', '摄影'] },
      { value: '音乐', label: '音乐乐器', tags: ['音乐', '吉他'] },
      { value: '文学', label: '阅读写作', tags: ['阅读', '写作', '文学'] },
      { value: '公益', label: '志愿服务', tags: ['志愿服务', '公益'] },
      { value: '辩论', label: '辩论演讲', tags: ['辩论', '演讲'] },
      { value: '创业', label: '创业商业', tags: ['创业', '商业'] },
    ],
  },
  {
    id: 'q2',
    category: 'skill',
    question: '您具备哪些技能？（可多选）',
    options: [
      { value: '编程', label: '编程开发', tags: ['编程'] },
      { value: '口才', label: '口才演讲', tags: ['口才'] },
      { value: '写作', label: '写作创作', tags: ['写作'] },
      { value: '绘画', label: '绘画设计', tags: ['绘画'] },
      { value: '乐器', label: '乐器演奏', tags: ['吉他'] },
      { value: '摄影', label: '摄影摄像', tags: ['摄影'] },
      { value: '体育', label: '体育运动', tags: ['基础篮球技能'] },
      { value: '组织', label: '组织协调', tags: ['组织'] },
    ],
  },
  {
    id: 'q3',
    category: 'expectation',
    question: '您希望通过社团获得什么？（可多选）',
    options: [
      { value: '技术', label: '技术成长', tags: ['技术成长'] },
      { value: '经验', label: '项目经验', tags: ['项目经验'] },
      { value: '艺术', label: '艺术审美', tags: ['艺术审美'] },
      { value: '运动', label: '运动锻炼', tags: ['运动锻炼'] },
      { value: '公益', label: '公益体验', tags: ['公益体验'] },
      { value: '交流', label: '人际交往', tags: ['人际交往'] },
      { value: '展示', label: '作品展示', tags: ['作品展示'] },
      { value: '竞赛', label: '竞赛机会', tags: ['竞赛机会'] },
    ],
  },
  {
    id: 'q4',
    category: 'mbti',
    question: '您了解自己的MBTI性格类型吗？（可选）',
    options: [
      { value: 'INTJ', label: 'INTJ - 建筑师' },
      { value: 'INTP', label: 'INTP - 逻辑学家' },
      { value: 'ENTJ', label: 'ENTJ - 指挥官' },
      { value: 'ENTP', label: 'ENTP - 辩论家' },
      { value: 'INFJ', label: 'INFJ - 提倡者' },
      { value: 'INFP', label: 'INFP - 调停者' },
      { value: 'ENFJ', label: 'ENFJ - 主人公' },
      { value: 'ENFP', label: 'ENFP - 竞选者' },
      { value: 'ISTJ', label: 'ISTJ - 物流师' },
      { value: 'ISFJ', label: 'ISFJ - 守护者' },
      { value: 'ESTJ', label: 'ESTJ - 总经理' },
      { value: 'ESFJ', label: 'ESFJ - 执政官' },
      { value: 'ISTP', label: 'ISTP - 鉴赏家' },
      { value: 'ISFP', label: 'ISFP - 探险家' },
      { value: 'ESTP', label: 'ESTP - 企业家' },
      { value: 'ESFP', label: 'ESFP - 表演者' },
      { value: '不确定', label: '不确定/不想回答' },
    ],
  },
  {
    id: 'q5',
    category: 'growth',
    question: '您的成长目标是什么？（可多选）',
    options: [
      { value: '技术成长', label: '技术能力提升' },
      { value: '领导力', label: '领导力培养' },
      { value: '社交能力', label: '社交能力提升' },
      { value: '专业发展', label: '专业领域深耕' },
      { value: '创新能力', label: '创新能力培养' },
      { value: '团队协作', label: '团队协作能力' },
      { value: '沟通能力', label: '沟通表达能力' },
      { value: '组织能力', label: '组织协调能力' },
    ],
  },
  {
    id: 'q6',
    category: 'time',
    question: '您哪天有空闲时间？（可多选）',
    options: [
      { value: 'monday', label: '周一' },
      { value: 'tuesday', label: '周二' },
      { value: 'wednesday', label: '周三' },
      { value: 'thursday', label: '周四' },
      { value: 'friday', label: '周五' },
      { value: 'saturday', label: '周六' },
      { value: 'sunday', label: '周日' },
    ],
  },
];
