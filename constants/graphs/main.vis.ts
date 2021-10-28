const groups = {
  BV: {
    id: 1,
    size: 4,
    order: 1,
  },
  FIN: {
    id: 2,
    size: 4,
    order: 2
  },
  USER: {
    id: 3,
    size: 7,
    order: 3
  }
}

export const mnc = { //nodeConfig
  INCREV: {
    id: 1,
    name: 'Increase Revenue',
    group: [groups.BV, 0],
  },
  PRTREV: {
    id: 2,
    name: 'Protect Revenue',
    group: [groups.BV, 1],
  },
  REDCOS: {
    id: 3,
    name: 'Reduce Costs',
    group: [groups.BV, 2],
  },
  AVDCOS:{
    id: 4,
    name: 'Avoid Costs',
    group: [groups.BV, 3],
  },
  CX: {
    id: 5,
    name: 'Customer Experience',
    group: [groups.FIN, 0],
  },
  PROD: {
    id: 6,
    name: 'Productivity',
    group: [groups.FIN, 1],
  },
  UTIL: {
    id: 7,
    name: 'Utilization',
    group: [groups.FIN, 2],
  },
  BUSOP: {
    id: 8,
    name: 'Business Opportunity',
    group: [groups.FIN, 3],
  },
  FUNC: {
    id: 9,
    name: 'Functionality',
    group: [groups.USER, 0],
  },
  UX: {
    id: 10,
    name: 'User Experience',
    group: [groups.USER, 1],
  },
  RELPERF: {
    id: 11,
    name: 'Release Performance',
    group: [groups.USER, 2],
  },
  PRC: {
    id: 12,
    name: 'Price',
    group: [groups.USER, 3],
  },
  SUP: {
    id: 13,
    name: 'Support',
    group: [groups.USER, 4],
  },
  FEED: {
    id: 14,
    name: 'Feedback',
    group: [groups.USER, 5],
  },
  COM: {
    id: 15,
    name: 'Community',
    group: [groups.USER, 6],
  },
}

export const contextExplanations = {
  [`${mnc.CX.id}-${mnc.INCREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.CX.name}`,
    n2: `${mnc.INCREV.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.CX.id}-${mnc.PRTREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.CX.name}`,
    n2: `${mnc.PRTREV.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.CX.id}-${mnc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.CX.name}`,
    n2: `${mnc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.INCREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.INCREV.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.AVDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.AVDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.RELPERF.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.RELPERF.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.PRC.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.PRC.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.SUP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.SUP.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.FEED.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.FEED.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PROD.id}-${mnc.UTIL.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.PROD.name}`,
    n2: `${mnc.UTIL.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.UTIL.id}-${mnc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.UTIL.name}`,
    n2: `${mnc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.UTIL.id}-${mnc.AVDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.UTIL.name}`,
    n2: `${mnc.AVDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.UTIL.id}-${mnc.RELPERF.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.UTIL.name}`,
    n2: `${mnc.RELPERF.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.UTIL.id}-${mnc.PRC.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.UTIL.name}`,
    n2: `${mnc.PRC.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.UTIL.id}-${mnc.SUP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.UTIL.name}`,
    n2: `${mnc.SUP.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.UTIL.id}-${mnc.FEED.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.UTIL.name}`,
    n2: `${mnc.FEED.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.BUSOP.id}-${mnc.INCREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.BUSOP.name}`,
    n2: `${mnc.INCREV.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.BUSOP.id}-${mnc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${mnc.BUSOP.name}`,
    n2: `${mnc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.FUNC.id}-${mnc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.FUNC.name}`,
    n2: `${mnc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.FUNC.id}-${mnc.BUSOP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.FUNC.name}`,
    n2: `${mnc.BUSOP.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.UX.id}-${mnc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.UX.name}`,
    n2: `${mnc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.RELPERF.id}-${mnc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.RELPERF.name}`,
    n2: `${mnc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.PRC.id}-${mnc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.PRC.name}`,
    n2: `${mnc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.SUP.id}-${mnc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.SUP.name}`,
    n2: `${mnc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.FEED.id}-${mnc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.FEED.name}`,
    n2: `${mnc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.FEED.id}-${mnc.BUSOP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.FEED.name}`,
    n2: `${mnc.BUSOP.name}`,
    link: '/book/chapter-3',
  },
  [`${mnc.COM.id}-${mnc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${mnc.COM.name}`,
    n2: `${mnc.CX.name}`,
    link: '/book/chapter-3',
  },
}

const createLink = (source, target, w = 5) => ({
    id: `${source}-${target}`,
    from: `${source}`,
    to: `${target}`,
    value: w
})

const createPosition = (...forTypeScript) => {
  const [group, num] = forTypeScript[0]
  const columnHeight = group === groups.USER ? 700 : 500
  const yOffset = group === groups.USER ? 0 : 100
  const step = group.size <= 1 ? 0 : columnHeight / (group.size)
  const col = group.order - 1
  return {
    y: yOffset + (step * num), // EVERY GROUP MUST START WITH NUM 0,
    x: col * 800
  }
}

export const nodes = [
  {
    id: `${mnc.INCREV.id}`,
    label: mnc.INCREV.name,
    value: 90,
    group: (mnc.INCREV.group[0] as any).id,
    ...createPosition(mnc.INCREV.group),
  },
  {
    id: `${mnc.PRTREV.id}`,
    label: mnc.PRTREV.name,
    value: 50,
    group: (mnc.PRTREV.group[0] as any).id,
    ...createPosition(mnc.PRTREV.group),
  },
  {
    id: `${mnc.AVDCOS.id}`,
    label: mnc.AVDCOS.name,
    value: 25,
    group: (mnc.AVDCOS.group[0] as any).id,
    ...createPosition(mnc.AVDCOS.group),
  },
  {
    id: `${mnc.REDCOS.id}`,
    label: mnc.REDCOS.name,
    value: 40,
    group: (mnc.REDCOS.group[0] as any).id,
    ...createPosition(mnc.REDCOS.group),
  },
  {
    id: `${mnc.CX.id}`,
    label: mnc.CX.name,
    value: 90,
    group: (mnc.CX.group[0] as any).id,
    ...createPosition(mnc.CX.group),
  },
  {
    id: `${mnc.PROD.id}`,
    label: mnc.PROD.name,
    value: 50,
    group: (mnc.PROD.group[0] as any).id,
    ...createPosition(mnc.PROD.group),
  },
  {
    id: `${mnc.UTIL.id}`,
    label: mnc.UTIL.name,
    value: 40,
    group: (mnc.UTIL.group[0] as any).id,
    ...createPosition(mnc.UTIL.group),
  },
  {
    id: `${mnc.BUSOP.id}`,
    label: mnc.BUSOP.name,
    value: 70,
    group: (mnc.BUSOP.group[0] as any).id,
    ...createPosition(mnc.BUSOP.group),
  },
  {
    id: `${mnc.FUNC.id}`,
    label: mnc.FUNC.name,
    value: 72,
    group: (mnc.FUNC.group[0] as any).id,
    ...createPosition(mnc.FUNC.group),
  },
  {
    id: `${mnc.UX.id}`,
    label: mnc.UX.name,
    value: 60,
    group: (mnc.UX.group[0] as any).id,
    ...createPosition(mnc.UX.group),
  },
  {
    id: `${mnc.RELPERF.id}`,
    label: mnc.RELPERF.name,
    value: 40,
    group: (mnc.RELPERF.group[0] as any).id,
    ...createPosition(mnc.RELPERF.group),
  },
  {
    id: `${mnc.PRC.id}`,
    label: mnc.PRC.name,
    value: 40,
    group: (mnc.PRC.group[0] as any).id,
    ...createPosition(mnc.PRC.group),
  },
  {
    id: `${mnc.SUP.id}`,
    label: mnc.SUP.name,
    value: 44,
    group: (mnc.SUP.group[0] as any).id,
    ...createPosition(mnc.SUP.group),
  },
  {
    id: `${mnc.FEED.id}`,
    label: mnc.FEED.name,
    value: 50,
    group: (mnc.FEED.group[0] as any).id,
    ...createPosition(mnc.FEED.group),
  },
  {
    id: `${mnc.COM.id}`,
    label: mnc.COM.name,
    value: 50,
    group: (mnc.COM.group[0] as any).id,
    ...createPosition(mnc.COM.group),
  }
]

export const edges = [
  createLink(mnc.CX.id, mnc.INCREV.id, 52),
  createLink(mnc.CX.id, mnc.PRTREV.id, 38),
  createLink(mnc.CX.id, mnc.REDCOS.id, 28),

  createLink(mnc.PROD.id, mnc.INCREV.id, 28),
  createLink(mnc.PROD.id, mnc.AVDCOS.id),
  createLink(mnc.PROD.id, mnc.REDCOS.id, 16),
  createLink(mnc.PROD.id, mnc.UTIL.id, 14),

  createLink(mnc.UTIL.id, mnc.AVDCOS.id, 12),
  createLink(mnc.UTIL.id, mnc.REDCOS.id, 32),

  createLink(mnc.BUSOP.id, mnc.INCREV.id, 64),
  createLink(mnc.BUSOP.id, mnc.REDCOS.id),

  createLink(mnc.PROD.id, mnc.RELPERF.id, 28),
  createLink(mnc.PROD.id, mnc.PRC.id, 20),
  createLink(mnc.PROD.id, mnc.FEED.id, 8),
  createLink(mnc.PROD.id, mnc.SUP.id, 14),

  createLink(mnc.UTIL.id, mnc.RELPERF.id),
  createLink(mnc.UTIL.id, mnc.PRC.id, 12),
  createLink(mnc.UTIL.id, mnc.FEED.id),
  createLink(mnc.UTIL.id, mnc.SUP.id),

  createLink(mnc.FUNC.id, mnc.CX.id, 52),
  createLink(mnc.FUNC.id, mnc.BUSOP.id, 44),

  createLink(mnc.UX.id, mnc.CX.id, 44),
  createLink(mnc.RELPERF.id, mnc.CX.id, 18),
  createLink(mnc.PRC.id, mnc.CX.id, 18),
  createLink(mnc.SUP.id, mnc.CX.id, 34),
  
  createLink(mnc.FEED.id, mnc.CX.id, 28),
  createLink(mnc.FEED.id, mnc.BUSOP.id, 16),

  createLink(mnc.COM.id, mnc.CX.id, 34),
]