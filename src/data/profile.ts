const email = 'oceanjiao_baird@163.com'
const gmail = 'oceansidebaird@gmail.com'

export const profile = {
  name: '焦海洋',
  englishName: 'Haiyang Jiao',
  title: 'Software Engineering',
  university: '中央民族大学',
  location: 'Beijing, China',
  email,
  gmail,
  avatar: '/images/avatar.jpg',

  bio: [
    '我是焦海洋。',
    'I am Baird.',
  ],

  interests: [
    'Artificial Intelligence',
    'Agent',
    'Skill Self Evolution',
  ],

  education: [
    {
      school: '中央民族大学',
      department: '信息工程学院 · 软件工程',
      period: '2023 — Present',
    },
    {
      school: '江苏省邗江中学',
      department: '高中',
      period: '2020 — 2023',
    },
  ],

  projects: [
    {
      title: 'Project Title',
      type: 'Research / Development',
      description: '这里放项目的一句话简介。',
    },
    {
      title: 'Another Project',
      type: 'Web / AI',
      description: '这里放项目的一句话简介。',
    },
  ],

  links: [
    { label: 'GitHub', url: 'https://github.com/Ba1rd' },
    { label: '163 Mail', url: `mailto:${email}`, address: email },
    { label: 'Gmail', url: `mailto:${gmail}`, address: gmail },
  ],
}
