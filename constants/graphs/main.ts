const groups = {
  BV: {
    size: 4,
    order: 1,
  },
  FIN: {
    size: 4,
    order: 2
  },
  USER: {
    size: 7,
    order: 3
  }
}

export const mnc = { //nodeConfig
  INCREV: {
    id: 1,
    name: 'Increase Revenue',
    h: 80,
    group: [groups.BV, 0],
  },
  PRTREV: {
    id: 2,
    name: 'Protect Revenue',
    h: 80,
    group: [groups.BV, 1],
  },
  REDCOS: {
    id: 3,
    name: 'Reduce Costs',
    h: 80,
    group: [groups.BV, 2],
  },
  AVDCOS:{
    id: 4,
    name: 'Avoid Costs',
    h: 80,
    group: [groups.BV, 3],
  },
  CX: {
    id: 5,
    name: 'Customer Experience',
    h: 80,
    group: [groups.FIN, 0],
  },
  PROD: {
    id: 6,
    name: 'Productivity',
    h: 80,
    group: [groups.FIN, 1],
  },
  UTIL: {
    id: 7,
    name: 'Utilization',
    h: 80,
    group: [groups.FIN, 2],
  },
  BUSOP: {
    id: 8,
    name: 'Business Opportunity',
    h: 80,
    group: [groups.FIN, 3],
  },
  FUNC: {
    id: 9,
    name: 'Functionality',
    h: 80,
    group: [groups.USER, 0],
  },
  UX: {
    id: 10,
    name: 'User Experience',
    h: 80,
    group: [groups.USER, 1],
  },
  RELPERF: {
    id: 11,
    name: 'Release Performance',
    h: 80,
    group: [groups.USER, 2],
  },
  PRC: {
    id: 12,
    name: 'Price',
    h: 80,
    group: [groups.USER, 3],
  },
  SUP: {
    id: 13,
    name: 'Support',
    h: 80,
    group: [groups.USER, 4],
  },
  FEED: {
    id: 14,
    name: 'Feedback',
    h: 80,
    group: [groups.USER, 5],
  },
  COM: {
    id: 15,
    name: 'Community',
    h: 80,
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
  data: {
    id: `${source}-${target}`,
    source: `${source}`,
    target: `${target}`,
    width: Math.max(w * 0.5, 5)
  }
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

export const graph = [
  {
    data: {
      id: `${mnc.INCREV.id}`,
      name: mnc.INCREV.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 90,
      w: 24,
    },
    position: createPosition(mnc.INCREV.group),
  },
  {
    data: {
      id: `${mnc.PRTREV.id}`,
      name: mnc.PRTREV.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(mnc.PRTREV.group),
  },
  {
    data: {
      id: `${mnc.AVDCOS.id}`,
      name: mnc.AVDCOS.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 25,
      w: 24,
    },
    position: createPosition(mnc.AVDCOS.group),
  },
  {
    data: {
      id: `${mnc.REDCOS.id}`,
      name: mnc.REDCOS.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(mnc.REDCOS.group),
  },
  {
    data: {
      id: `${mnc.CX.id}`,
      name: mnc.CX.name,
      bg: 'rgb(103, 183, 220)',
      shape: 'rectangle',
      h: 90,
      w: 24,
    },
    position: createPosition(mnc.CX.group),
  },
  {
    data: {
      id: `${mnc.PROD.id}`,
      name: mnc.PROD.name,
      bg: 'rgb(220, 103, 206)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(mnc.PROD.group),
  },
  {
    data: {
      id: `${mnc.UTIL.id}`,
      name: mnc.UTIL.name,
      bg: 'rgb(220, 103, 136)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(mnc.UTIL.group),
  },
  {
    data: {
      id: `${mnc.BUSOP.id}`,
      name: mnc.BUSOP.name,
      bg: 'rgb(103, 113, 220)',
      shape: 'rectangle',
      h: 70,
      w: 24,
    },
    position: createPosition(mnc.BUSOP.group),
  },
  {
    data: {
      id: `${mnc.FUNC.id}`,
      name: mnc.FUNC.name,
      bg: 'rgb(180, 128, 245)',
      shape: 'rectangle',
      h: 72,
      w: 24,
    },
    position: createPosition(mnc.FUNC.group),
  },
  {
    data: {
      id: `${mnc.UX.id}`,
      name: mnc.UX.name,
      bg: 'rgb(160, 220, 103)',
      shape: 'rectangle',
      h: 60,
      w: 24,
    },
    position: createPosition(mnc.UX.group),
  },
  {
    data: {
      id: `${mnc.RELPERF.id}`,
      name: mnc.RELPERF.name,
      bg: 'rgb(128, 143, 245)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(mnc.RELPERF.group),
  },
  {
    data: {
      id: `${mnc.PRC.id}`,
      name: mnc.PRC.name,
      bg: 'rgb(220, 103, 136)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(mnc.PRC.group),
  },
  {
    data: {
      id: `${mnc.SUP.id}`,
      name: mnc.SUP.name,
      bg: 'rgb(245, 147, 128)',
      shape: 'rectangle',
      h: 44,
      w: 24,
    },
    position: createPosition(mnc.SUP.group),
  },
  {
    data: {
      id: `${mnc.FEED.id}`,
      name: mnc.FEED.name,
      bg: 'rgb(128, 245, 180)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(mnc.FEED.group),
  },
  {
    data: {
      id: `${mnc.COM.id}`,
      name: mnc.COM.name,
      bg: 'rgb(220, 210, 103)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(mnc.COM.group),
  },
  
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