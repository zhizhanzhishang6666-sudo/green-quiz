// 16种环保人格的完整数据账本
const personalities = {
  "ISTJ": {
    "name": "社区管家",
    "desc": "默默把分类做到极致，定期检查公共设备，规则守护者"
  },
  "ISFJ": {
    "name": "绿荫守护者",
    "desc": "悄悄关掉走廊灯，为邻居代买菜减少出行，温暖无声"
  },
  "INFJ": {
    "name": "生态诗人",
    "desc": "用文字或影像记录自然，为社区的树写故事，灵魂歌者"
  },
  "INTJ": {
    "name": "低碳架构师",
    "desc": "设计社区的循环系统，心中有一张完整的可持续发展蓝图"
  },
  "ISTP": {
    "name": "旧物魔法师",
    "desc": "什么都会修，什么都能改，让废品重获新生"
  },
  "ISFP": {
    "name": "花园漫游者",
    "desc": "安静地种花、观察鸟、为社区角落添上不经意的美"
  },
  "INFP": {
    "name": "万物有灵者",
    "desc": "相信每一种生命都有其价值，为蚯蚓、野草、流浪猫发声"
  },
  "INTP": {
    "name": "绿色哲人",
    "desc": "思考人类与自然的关系，在群里分享深度文章，启发大家"
  },
  "ESTP": {
    "name": "行动急先锋",
    "desc": "说干就干，带头清垃圾、搭棚架，是社区大扫除的天然队长"
  },
  "ESFP": {
    "name": "节气庆典家",
    "desc": "热爱组织市集、百家宴、节日活动，让社区充满欢声笑语"
  },
  "ENFP": {
    "name": "绿火种",
    "desc": "热情感染所有人，总能想出新鲜点子，是社区的创意发动机"
  },
  "ENTP": {
    "name": "辩手园丁",
    "desc": "在争论中寻找更好的方案，不怕挑战旧规则，辩论中达成新共识"
  },
  "ESTJ": {
    "name": "执行委员长",
    "desc": "高效推进项目，按时按量完成任务，公约的第一维护者"
  },
  "ESFJ": {
    "name": "温暖织网者",
    "desc": "记得每个人的生日和喜好，为独居老人送汤，社区的情谊之网"
  },
  "ENFJ": {
    "name": "共生领导者",
    "desc": "能看见每个人的光，把大家聚到一起，为共同的愿景而行动"
  },
  "ENTJ": {
    "name": "生态指挥官",
    "desc": "有魄力，敢拍板，能带领社区冲向低碳评选的奖杯"
  }
};

// 48道环保人格测试题的完整数据账本
// 每一组 12 道题分别对应：E/I（社交）、S/N（认知）、T/F（判断）、J/P（行动节奏）
const questions = [
  // ===== 1-12题: 环保参与方式 E/I =====
  {
    "id": 1,
    "dimension": "EI",
    "title": "当社区要开展一次环保活动时，你更愿意：",
    "options": [
      { "text": "A. 主动招呼大家一起参加", "value": "E" },
      { "text": "B. 先把自己能做的部分安静做好", "value": "I" }
    ]
  },
  {
    "id": 2,
    "dimension": "EI",
    "title": "发现小区垃圾分类做得不好时，你更倾向于：",
    "options": [
      { "text": "A. 在群里提醒大家，并提出一起改进", "value": "E" },
      { "text": "B. 自己先认真分类，尽量影响身边熟人", "value": "I" }
    ]
  },
  {
    "id": 3,
    "dimension": "EI",
    "title": "参加环保市集时，你通常会：",
    "options": [
      { "text": "A. 主动和摊主、邻居聊天交流", "value": "E" },
      { "text": "B. 静静逛一逛，观察自己感兴趣的内容", "value": "I" }
    ]
  },
  {
    "id": 4,
    "dimension": "EI",
    "title": "如果要推广低碳生活方式，你更愿意：",
    "options": [
      { "text": "A. 做一次分享或组织一次活动", "value": "E" },
      { "text": "B. 写下方法，或者私下推荐给熟悉的人", "value": "I" }
    ]
  },
  {
    "id": 5,
    "dimension": "EI",
    "title": "当有人对环保不太了解时，你通常会：",
    "options": [
      { "text": "A. 直接和对方聊起来，分享自己的看法", "value": "E" },
      { "text": "B. 等合适的时机，再慢慢表达自己的想法", "value": "I" }
    ]
  },
  {
    "id": 6,
    "dimension": "EI",
    "title": "社区大扫除时，你更可能：",
    "options": [
      { "text": "A. 带动大家分工合作", "value": "E" },
      { "text": "B. 负责一个具体区域，把它做好", "value": "I" }
    ]
  },
  {
    "id": 7,
    "dimension": "EI",
    "title": "在环保主题活动中，你更享受：",
    "options": [
      { "text": "A. 和很多人一起热热闹闹地完成任务", "value": "E" },
      { "text": "B. 一个人或少数人安静地投入其中", "value": "I" }
    ]
  },
  {
    "id": 8,
    "dimension": "EI",
    "title": "如果要建立一个环保小组，你更适合：",
    "options": [
      { "text": "A. 联系成员、活跃气氛、推动大家参与", "value": "E" },
      { "text": "B. 负责资料整理、细节维护或后勤支持", "value": "I" }
    ]
  },
  {
    "id": 9,
    "dimension": "EI",
    "title": "当你发现一个好的环保点子时，你通常会：",
    "options": [
      { "text": "A. 立刻告诉身边的人", "value": "E" },
      { "text": "B. 先自己试试看，再决定要不要分享", "value": "I" }
    ]
  },
  {
    "id": 10,
    "dimension": "EI",
    "title": "在社区环保行动中，你更像是：",
    "options": [
      { "text": "A. 把人聚起来的人", "value": "E" },
      { "text": "B. 把事情默默做稳的人", "value": "I" }
    ]
  },
  {
    "id": 11,
    "dimension": "EI",
    "title": "你认为自己的环保影响力更多来自：",
    "options": [
      { "text": "A. 带动别人一起改变", "value": "E" },
      { "text": "B. 坚持自己的生活习惯", "value": "I" }
    ]
  },
  {
    "id": 12,
    "dimension": "EI",
    "title": "当身边有很多人一起做环保时，你会觉得：",
    "options": [
      { "text": "A. 更有动力", "value": "E" },
      { "text": "B. 有点消耗，但仍愿意参与", "value": "I" }
    ]
  },

  // ===== 13-24题: 环保认知方式 S/N =====
  {
    "id": 13,
    "dimension": "SN",
    "title": "面对环保问题，你更关注：",
    "options": [
      { "text": "A. 眼前能马上改善的具体做法", "value": "S" },
      { "text": "B. 背后更长远的生态关系", "value": "N" }
    ]
  },
  {
    "id": 14,
    "dimension": "SN",
    "title": "你更喜欢哪类环保内容？",
    "options": [
      { "text": "A. 垃圾分类指南、节能方法、低碳清单", "value": "S" },
      { "text": "B. 生态故事、自然哲学、未来社区想象", "value": "N" }
    ]
  },
  {
    "id": 15,
    "dimension": "SN",
    "title": "如果要改造社区公共空间，你会优先想到：",
    "options": [
      { "text": "A. 如何节水、省电、减少浪费", "value": "S" },
      { "text": "B. 如何让人与自然形成更美好的关系", "value": "N" }
    ]
  },
  {
    "id": 16,
    "dimension": "SN",
    "title": "看到废旧物品时，你更容易想到：",
    "options": [
      { "text": "A. 它还能不能修、改、再利用", "value": "S" },
      { "text": "B. 它可以被赋予什么新的意义或故事", "value": "N" }
    ]
  },
  {
    "id": 17,
    "dimension": "SN",
    "title": "你更信任哪种环保方案？",
    "options": [
      { "text": "A. 已经被证明有效、操作清楚的方案", "value": "S" },
      { "text": "B. 有创新性、可能打开新方向的方案", "value": "N" }
    ]
  },
  {
    "id": 18,
    "dimension": "SN",
    "title": "你觉得环保行动最重要的是：",
    "options": [
      { "text": "A. 从具体习惯做起", "value": "S" },
      { "text": "B. 改变人们看待自然的方式", "value": "N" }
    ]
  },
  {
    "id": 19,
    "dimension": "SN",
    "title": "如果让你设计一张环保海报，你更可能突出：",
    "options": [
      { "text": "A. 明确的行动步骤 and 提醒", "value": "S" },
      { "text": "B. 有想象力的画面和情感表达", "value": "N" }
    ]
  },
  {
    "id": 20,
    "dimension": "SN",
    "title": "面对“低碳社区”这个目标，你首先想到：",
    "options": [
      { "text": "A. 设备、分类、用电、出行等实际问题", "value": "S" },
      { "text": "B. 未来生活方式和人与自然的共生图景", "value": "N" }
    ]
  },
  {
    "id": 21,
    "dimension": "SN",
    "title": "你更喜欢参加哪类环保课程？",
    "options": [
      { "text": "A. 教你如何堆肥、种植、维修、节能", "value": "S" },
      { "text": "B. 探讨生态文明、自然伦理、未来城市", "value": "N" }
    ]
  },
  {
    "id": 22,
    "dimension": "SN",
    "title": "当别人提出一个很新奇的环保想法时，你会：",
    "options": [
      { "text": "A. 先判断它是否可操作", "value": "S" },
      { "text": "B. 先被它的新鲜感和可能性吸引", "value": "N" }
    ]
  },
  {
    "id": 23,
    "dimension": "SN",
    "title": "在环保实践中，你更擅长：",
    "options": [
      { "text": "A. 把事情一步一步落地", "value": "S" },
      { "text": "B. 提出新的方向和灵感", "value": "N" }
    ]
  },
  {
    "id": 24,
    "dimension": "SN",
    "title": "你认为好的环保改变应该：",
    "options": [
      { "text": "A. 看得见、用得上、能坚持", "value": "S" },
      { "text": "B. 有启发性，能改变大家的想象", "value": "N" }
    ]
  },

  // ===== 25-36题: 环保判断方式 T/F =====
  {
    "id": 25,
    "dimension": "TF",
    "title": "做环保决策时，你更看重：",
    "options": [
      { "text": "A. 数据、效率和实际效果", "value": "T" },
      { "text": "B. 人的感受、关系和接受程度", "value": "F" }
    ]
  },
  {
    "id": 26,
    "dimension": "TF",
    "title": "如果社区要限制一次性用品，你会优先考虑：",
    "options": [
      { "text": "A. 这项规定能减少多少浪费", "value": "T" },
      { "text": "B. 居民是否会觉得不方便或被强迫", "value": "F" }
    ]
  },
  {
    "id": 27,
    "dimension": "TF",
    "title": "面对浪费资源的人，你更可能：",
    "options": [
      { "text": "A. 直接指出问题，并说明原因", "value": "T" },
      { "text": "B. 用比较温和的方式提醒对方", "value": "F" }
    ]
  },
  {
    "id": 28,
    "dimension": "TF",
    "title": "你认为环保规则最重要的是：",
    "options": [
      { "text": "A. 公平、清楚、执行到位", "value": "T" },
      { "text": "B. 让大家愿意接受，并感到被尊重", "value": "F" }
    ]
  },
  {
    "id": 29,
    "dimension": "TF",
    "title": "如果环保项目推进不顺，你会先分析：",
    "options": [
      { "text": "A. 哪个环节效率低、规则不清", "value": "T" },
      { "text": "B. 哪些人的感受或顾虑没有被照顾到", "value": "F" }
    ]
  },
  {
    "id": 30,
    "dimension": "TF",
    "title": "当环保行动影响到部分人的便利时，你更倾向于：",
    "options": [
      { "text": "A. 如果整体收益明显，就应坚持推进", "value": "T" },
      { "text": "B. 应该多听听受影响者的想法", "value": "F" }
    ]
  },
  {
    "id": 31,
    "dimension": "TF",
    "title": "你评价一个环保活动是否成功，主要看：",
    "options": [
      { "text": "A. 是否真正减少浪费、节能减排", "value": "T" },
      { "text": "B. 是否让参与者产生连接和改变意愿", "value": "F" }
    ]
  },
  {
    "id": 32,
    "dimension": "TF",
    "title": "当别人提出情绪化的环保观点时，你通常会：",
    "options": [
      { "text": "A. 希望回到事实和证据上讨论", "value": "T" },
      { "text": "B. 先理解对方为什么会这样感受", "value": "F" }
    ]
  },
  {
    "id": 33,
    "dimension": "TF",
    "title": "在自然保护中，你更容易被什么打动？",
    "options": [
      { "text": "A. 清晰的数据和问题分析", "value": "T" },
      { "text": "B. 具体生命的处境和故事", "value": "F" }
    ]
  },
  {
    "id": 34,
    "dimension": "TF",
    "title": "如果你负责制定社区环保公约，你会更重视：",
    "options": [
      { "text": "A. 条款明确、责任清楚", "value": "T" },
      { "text": "B. 语气友好、容易被大家接受", "value": "F" }
    ]
  },
  {
    "id": 35,
    "dimension": "TF",
    "title": "你认为环保倡议最需要：",
    "options": [
      { "text": "A. 理性判断和长期执行力", "value": "T" },
      { "text": "B. 共情能力和感染力", "value": "F" }
    ]
  },
  {
    "id": 36,
    "dimension": "TF",
    "title": "当环保理念和人情关系发生冲突时，你通常会：",
    "options": [
      { "text": "A. 尽量坚持原则", "value": "T" },
      { "text": "B. 尽量照顾关系", "value": "F" }
    ]
  },

  // ===== 37-48题: 环保行动节奏 J/P =====
  {
    "id": 37,
    "dimension": "JP",
    "title": "如果要参加一次环保活动，你更喜欢：",
    "options": [
      { "text": "A. 提前知道时间、流程 and 分工", "value": "J" },
      { "text": "B. 到现场后根据情况自然参与", "value": "P" }
    ]
  },
  {
    "id": 38,
    "dimension": "JP",
    "title": "做垃圾分类、节能记录等事情时，你更倾向于：",
    "options": [
      { "text": "A. 建立固定习惯并长期执行", "value": "J" },
      { "text": "B. 想起来就做，不喜欢太强的约束", "value": "P" }
    ]
  },
  {
    "id": 39,
    "dimension": "JP",
    "title": "面对一个环保项目，你通常会：",
    "options": [
      { "text": "A. 先列计划，再一步步推进", "value": "J" },
      { "text": "B. 先开始做，再边做边调整", "value": "P" }
    ]
  },
  {
    "id": 40,
    "dimension": "JP",
    "title": "你的低碳生活方式更像是：",
    "options": [
      { "text": "A. 有规律、有清单、有目标", "value": "J" },
      { "text": "B. 灵活自然，按照当下情况选择", "value": "P" }
    ]
  },
  {
    "id": 41,
    "dimension": "JP",
    "title": "如果社区要举办环保活动，你更希望：",
    "options": [
      { "text": "A. 提前安排好场地、人员和物资", "value": "J" },
      { "text": "B. 保留一些自由发挥的空间", "value": "P" }
    ]
  },
  {
    "id": 42,
    "dimension": "JP",
    "title": "当计划被临时打乱时，你会：",
    "options": [
      { "text": "A. 有点不舒服，希望尽快恢复秩序", "value": "J" },
      { "text": "B. 觉得没关系，可以顺势调整", "value": "P" }
    ]
  },
  {
    "id": 43,
    "dimension": "JP",
    "title": "你更喜欢哪种环保挑战？",
    "options": [
      { "text": "A. 21天低碳打卡、积分排名、固定任务", "value": "J" },
      { "text": "B. 随机发现问题，随时做一点改变", "value": "P" }
    ]
  },
  {
    "id": 44,
    "dimension": "JP",
    "title": "在处理废旧物品时，你通常会：",
    "options": [
      { "text": "A. 定期整理、分类处理", "value": "J" },
      { "text": "B. 临时看到合适机会再处理", "value": "P" }
    ]
  },
  {
    "id": 45,
    "dimension": "JP",
    "title": "如果要推动社区节能改造，你会先：",
    "options": [
      { "text": "A. 制定方案、预算和时间表", "value": "J" },
      { "text": "B. 先找几个容易做的小点试起来", "value": "P" }
    ]
  },
  {
    "id": 46,
    "dimension": "JP",
    "title": "你认为环保行动最怕：",
    "options": [
      { "text": "A. 没有计划，最后不了了之", "value": "J" },
      { "text": "B. 计划太死，让人失去兴趣", "value": "P" }
    ]
  },
  {
    "id": 47,
    "dimension": "JP",
    "title": "你更喜欢的环保生活状态是：",
    "options": [
      { "text": "A. 稳定、有序、可持续", "value": "J" },
      { "text": "B. 自然、轻松、有弹性", "value": "P" }
    ]
  },
  {
    "id": 48,
    "dimension": "JP",
    "title": "当你有一个环保想法时，你通常会：",
    "options": [
      { "text": "A. 先想清楚步骤和结果", "value": "J" },
      { "text": "B. 先试试看，过程中再完善", "value": "P" }
    ]
  }
];