export const EMAIL = 'zyrachagres@gmail.com'
export const GITHUB = 'https://github.com/ZAAALJLJ'
export const LINKEDIN = 'https://linkedin.com/in/zyrach-agres/'

export const NAV_LINKS = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
]

export const ROLE_WORDS = ['dependable backends', 'real-time apps', 'AI platforms', 'playful games']

export const FACTS = [
  'Magna Cum Laude',
  "Dean's Lister, 2022 to 2026",
  '2nd Place, CodeChum Challenge',
  '2nd Runner-Up, UMak Skills Olympics',
]

export const TICKER_ITEMS = ['React', 'Laravel', 'FastAPI', '.NET', 'WebSockets', 'MongoDB', 'MySQL', 'Flutter', 'Python', 'TypeScript']

export const ACHIEVEMENTS = [
  ['Magna Cum Laude', 'BS Computer Science, Batangas State University'],
  ['2nd Place', 'CodeChum National Programming Challenge'],
  ['2nd Runner-Up', 'UMak 13th IT Skills Olympics, Game Development'],
  ["Dean's Lister", 'Consistent, 2022 to 2026'],
]

export const PROJECTS = [
  {
    num: '01', slug: 'clashcards', name: 'ClashCards', title: 'ClashCards',
    role: 'Full-stack', roleFull: 'Full-stack Developer',
    images: [
      ['/images/clashcard-login.png', 'Log in screen'],
      ['/images/clashcard-library.png', 'Study set library'],
      ['/images/clashcard-studyset.png', 'Flashcard study set'],
    ],
    ratio: '1500 / 635',
    live: 'https://clash-cards-beta.vercel.app/6b24dce3a4ca5b8881f73d99',
    desc: 'A real-time multiplayer flashcard battle platform that turns traditional studying into a competitive game. Players join synchronized matches with live communication between them.',
    tags: ['React', 'FastAPI', 'WebSockets', 'MongoDB'],
  },
  {
    num: '02', slug: 'codease', name: 'CODEase', title: 'CODEase: Legacy Visual Programming',
    role: 'Frontend', roleFull: 'Frontend Developer',
    image: '/images/codease.jpg',
    desc: 'An interactive visual programming web app where beginners snap together drag-and-drop coding blocks to build programs, making core programming concepts easier to grasp.',
    tags: ['ReactJS', 'Drag and drop', 'Responsive UI'],
  },
  {
    num: '03', slug: 'chavatar', name: 'CHAVATAR', title: 'CHAVATAR',
    role: 'Backend', roleFull: 'Backend Developer',
    image: '/images/chavatar.jpg',
    desc: 'An AI-integrated online platform for SDG awareness. Users talk with animated avatars, explore SDG topics and join forums, powered by backend services and the Gemini API.',
    tags: ['C#', 'SQL', 'Gemini API'],
  },
]

export const EXPERIENCE_ROWS = [
  { n: '01', title: 'Built REST APIs', body: 'Built RESTful APIs in Laravel for students, teachers, courses, classes, grades and learning objectives, the backbone of core academic operations.', tags: ['Laravel', 'REST APIs'] },
  { n: '02', title: 'Connected the data', body: 'Connected Laravel services to MySQL and frontend apps with CRUD operations and entity relationships for smooth data flow.', tags: ['Laravel', 'MySQL'] },
  { n: '03', title: 'Secured access', body: 'Implemented role-based access control and adapted endpoints as requirements evolved.', tags: ['Role-based access'] },
]
export const EXPERIENCE_TAGS = ['Laravel', 'MySQL', 'REST APIs', 'Role-based access']

export const SKILL_GROUPS = {
  Languages: ['Python', 'JavaScript', 'TypeScript', 'C#', 'Java', 'C++', 'C', 'SQL', 'HTML', 'CSS'],
  Frameworks: ['React', 'React Native', 'ASP.NET Core / .NET', 'FastAPI', 'Flask', 'Flutter', 'Firebase'],
  Tools: ['MySQL', 'MongoDB', 'Git', 'Android Studio', 'REST APIs', 'WebSockets'],
}

// Where each skill has been used: ['project', index] or ['exp', index]
export const SKILL_USES = {
  React: [['ClashCards', 'project', 0], ['CODEase', 'project', 1]],
  FastAPI: [['ClashCards', 'project', 0]],
  WebSockets: [['ClashCards', 'project', 0]],
  MongoDB: [['ClashCards', 'project', 0]],
  'C#': [['CHAVATAR', 'project', 2]],
  SQL: [['CHAVATAR', 'project', 2]],
  MySQL: [['CAIST internship', 'exp', 1]],
  'REST APIs': [['CAIST internship', 'exp', 0]],
  Python: [['CodeChum Challenge', 'exp', null]],
}