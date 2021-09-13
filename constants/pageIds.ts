export const pageIds = {
  intro: '9afc59b986ac49658e02e56405b9b035',
  'chapter-1': 'd44576e232104f91a50b438819e87585',
  'chapter-2' : '579fac42491643ecacde002ef89a0a64',
  'chapter-5': '5d51b2eb2de441dd9117800d83ea2f5d',
  'chapter-6': 'dddfbb0f94124a0b9ebd7a1d53bee14d',
  'chapter-7' : 'a09d1161a1344643b72b38f7bd53d760',
  'chapter-8': 'fb7d614dabd24a36ab65419ad74ca2fe',
  'chapter-10' : '4e43ae8873b843edab6bc72c04f747e2',
  'chapter-12' : 'e1e3551d3c0b4758825741684c0c370b',
}

export const freeUrls = ['', 'intro', 'chapter-1', 'chapter-2', 'chapter-3']

export const navConfig = [
  { type: 'group', title: 'Table of Contents' },
  { type: 'element', path: 'intro', emoji: '📣', title: 'Introduction', free: true },
  { type: 'element', path: 'chapter-1', title: 'Chapter 1', emoji: '💻', sub: 'Redefine Software', free: true },
  { type: 'element', path: 'chapter-2', title: 'Chapter 2', emoji: '💵', sub: 'Defining Business Value', free: true },
  { type: 'element', path: 'chapter-3', title: 'Chapter 3', emoji: '🏦', sub: 'Business & Development', free: true },
  { type: 'element', path: 'chapter-4', title: 'Chapter 4', emoji: '📈', sub: 'Influencing Business Value' },
  { type: 'element', path: 'chapter-5', title: 'Chapter 5', emoji: '🙎‍♂️', sub: 'Defining User Value' },
  { type: 'element', path: 'chapter-6', title: 'Chapter 6', emoji: '🖱️', sub: 'Users & Development' },
  { type: 'element', path: 'chapter-7', title: 'Chapter 7', emoji: '👌', sub: 'Influencing User Value' },
  { type: 'element', path: 'chapter-8', title: 'Chapter 8', emoji: '👨‍💻', sub: 'Our Position In The Organization' },
  { type: 'element', path: 'chapter-9', title: 'Chapter 9', emoji: '🏢', sub: 'Defining Organization Value' },
  { type: 'element', path: 'chapter-10', title: 'Chapter 10', emoji: '📊', sub: 'Organization & Development' },
  { type: 'element', path: 'chapter-11', title: 'Chapter 11', emoji: '🌀', sub: 'Influencing Organization Value' },
  { type: 'element', path: 'chapter-12', title: 'Chapter 12', emoji: '⚖️', sub: 'Tech Evaluation' },
  { type: 'element', path: 'chapter-13', title: 'Chapter 13', emoji: '👨‍🏫', sub: 'Work Methodology' },
  { type: 'group', title: 'How to' },
  { type: 'element', path: 'guide-1', title: 'Guide 1', emoji: '🧭', sub: 'Business Context Definition' },
  { type: 'element', path: 'guide-2', title: 'Guide 2', emoji: '🧭', sub: 'User Context Definition' },
  { type: 'element', path: 'guide-3', title: 'Guide 3', emoji: '🧭', sub: 'Organization Context Definition' },
  { type: 'element', path: 'guide-4', title: 'Guide 4', emoji: '🧭', sub: 'Development Context Definition' }
]

export const footerConfig = navConfig.reduce((acc, curr, idx, nav) => {
  if (curr.type === 'element') {
    let prev = nav[idx - 1]
    let next = nav[idx + 1]
    prev = prev?.type === 'group' ? nav[idx - 2] : prev
    next = next?.type === 'group' ? nav[idx + 2] : next
    const config = {
      current: curr.path,
      prev: prev ? {
        title: prev.sub || prev.title,
        link: prev.path,
        type: prev.path.split('-')[0]
      } : null,
      next: next ? {
        title: next.sub,
        link: next.path,
        type: next.path.split('-')[0]
      } : null
    }

    if (curr.path === 'chapter-13') {
      // @ts-ignore
      config.next.message = 'Read the first guide'
    }

    if (curr.path === 'guide-1') {
      // @ts-ignore
      config.prev.message = 'Read the last chapter'
    }

    if (config.prev?.link === 'intro') {
      config.prev.type = 'chapter'
    }

    acc[curr.path] = config
  }
  return acc
}, {})