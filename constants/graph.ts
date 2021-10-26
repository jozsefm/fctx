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

const nc = { //nodeConfig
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
  [`${nc.CX.id}-${nc.INCREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.CX.name}`,
    n2: `${nc.INCREV.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.CX.id}-${nc.PRTREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.CX.name}`,
    n2: `${nc.PRTREV.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.CX.id}-${nc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.CX.name}`,
    n2: `${nc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.INCREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.PROD.name}`,
    n2: `${nc.INCREV.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.PROD.name}`,
    n2: `${nc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.AVDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.PROD.name}`,
    n2: `${nc.AVDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.RELPERF.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.PROD.name}`,
    n2: `${nc.RELPERF.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.PRC.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.PROD.name}`,
    n2: `${nc.PRC.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.SUP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.PROD.name}`,
    n2: `${nc.SUP.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.FEED.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.PROD.name}`,
    n2: `${nc.FEED.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PROD.id}-${nc.UTIL.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.PROD.name}`,
    n2: `${nc.UTIL.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.UTIL.id}-${nc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.UTIL.name}`,
    n2: `${nc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.UTIL.id}-${nc.AVDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.UTIL.name}`,
    n2: `${nc.AVDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.UTIL.id}-${nc.RELPERF.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.UTIL.name}`,
    n2: `${nc.RELPERF.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.UTIL.id}-${nc.PRC.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.UTIL.name}`,
    n2: `${nc.PRC.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.UTIL.id}-${nc.SUP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.UTIL.name}`,
    n2: `${nc.SUP.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.UTIL.id}-${nc.FEED.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.UTIL.name}`,
    n2: `${nc.FEED.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.BUSOP.id}-${nc.INCREV.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.BUSOP.name}`,
    n2: `${nc.INCREV.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.BUSOP.id}-${nc.REDCOS.id}`]: {
    type: 'edge',
    lvl: 1,
    n1: `${nc.BUSOP.name}`,
    n2: `${nc.REDCOS.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.FUNC.id}-${nc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.FUNC.name}`,
    n2: `${nc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.FUNC.id}-${nc.BUSOP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.FUNC.name}`,
    n2: `${nc.BUSOP.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.UX.id}-${nc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.UX.name}`,
    n2: `${nc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.RELPERF.id}-${nc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.RELPERF.name}`,
    n2: `${nc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.PRC.id}-${nc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.PRC.name}`,
    n2: `${nc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.SUP.id}-${nc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.SUP.name}`,
    n2: `${nc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.FEED.id}-${nc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.FEED.name}`,
    n2: `${nc.CX.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.FEED.id}-${nc.BUSOP.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.FEED.name}`,
    n2: `${nc.BUSOP.name}`,
    link: '/book/chapter-3',
  },
  [`${nc.COM.id}-${nc.CX.id}`]: {
    type: 'edge',
    lvl: 2,
    n1: `${nc.COM.name}`,
    n2: `${nc.CX.name}`,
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
      id: `${nc.INCREV.id}`,
      name: nc.INCREV.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 90,
      w: 24,
    },
    position: createPosition(nc.INCREV.group),
  },
  {
    data: {
      id: `${nc.PRTREV.id}`,
      name: nc.PRTREV.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(nc.PRTREV.group),
  },
  {
    data: {
      id: `${nc.AVDCOS.id}`,
      name: nc.AVDCOS.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 25,
      w: 24,
    },
    position: createPosition(nc.AVDCOS.group),
  },
  {
    data: {
      id: `${nc.REDCOS.id}`,
      name: nc.REDCOS.name,
      bg: 'rgb(103, 220, 117)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(nc.REDCOS.group),
  },
  {
    data: {
      id: `${nc.CX.id}`,
      name: nc.CX.name,
      bg: 'rgb(103, 183, 220)',
      shape: 'rectangle',
      h: 90,
      w: 24,
    },
    position: createPosition(nc.CX.group),
  },
  {
    data: {
      id: `${nc.PROD.id}`,
      name: nc.PROD.name,
      bg: 'rgb(220, 103, 206)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(nc.PROD.group),
  },
  {
    data: {
      id: `${nc.UTIL.id}`,
      name: nc.UTIL.name,
      bg: 'rgb(220, 103, 136)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(nc.UTIL.group),
  },
  {
    data: {
      id: `${nc.BUSOP.id}`,
      name: nc.BUSOP.name,
      bg: 'rgb(103, 113, 220)',
      shape: 'rectangle',
      h: 70,
      w: 24,
    },
    position: createPosition(nc.BUSOP.group),
  },
  {
    data: {
      id: `${nc.FUNC.id}`,
      name: nc.FUNC.name,
      bg: 'rgb(180, 128, 245)',
      shape: 'rectangle',
      h: 72,
      w: 24,
    },
    position: createPosition(nc.FUNC.group),
  },
  {
    data: {
      id: `${nc.UX.id}`,
      name: nc.UX.name,
      bg: 'rgb(160, 220, 103)',
      shape: 'rectangle',
      h: 60,
      w: 24,
    },
    position: createPosition(nc.UX.group),
  },
  {
    data: {
      id: `${nc.RELPERF.id}`,
      name: nc.RELPERF.name,
      bg: 'rgb(128, 143, 245)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(nc.RELPERF.group),
  },
  {
    data: {
      id: `${nc.PRC.id}`,
      name: nc.PRC.name,
      bg: 'rgb(220, 103, 136)',
      shape: 'rectangle',
      h: 40,
      w: 24,
    },
    position: createPosition(nc.PRC.group),
  },
  {
    data: {
      id: `${nc.SUP.id}`,
      name: nc.SUP.name,
      bg: 'rgb(245, 147, 128)',
      shape: 'rectangle',
      h: 44,
      w: 24,
    },
    position: createPosition(nc.SUP.group),
  },
  {
    data: {
      id: `${nc.FEED.id}`,
      name: nc.FEED.name,
      bg: 'rgb(128, 245, 180)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(nc.FEED.group),
  },
  {
    data: {
      id: `${nc.COM.id}`,
      name: nc.COM.name,
      bg: 'rgb(220, 210, 103)',
      shape: 'rectangle',
      h: 50,
      w: 24,
    },
    position: createPosition(nc.COM.group),
  },
  
  createLink(nc.CX.id, nc.INCREV.id, 52),
  createLink(nc.CX.id, nc.PRTREV.id, 38),
  createLink(nc.CX.id, nc.REDCOS.id, 28),

  createLink(nc.PROD.id, nc.INCREV.id, 28),
  createLink(nc.PROD.id, nc.AVDCOS.id),
  createLink(nc.PROD.id, nc.REDCOS.id, 16),
  createLink(nc.PROD.id, nc.UTIL.id, 14),

  createLink(nc.UTIL.id, nc.AVDCOS.id, 12),
  createLink(nc.UTIL.id, nc.REDCOS.id, 32),

  createLink(nc.BUSOP.id, nc.INCREV.id, 64),
  createLink(nc.BUSOP.id, nc.REDCOS.id),

  createLink(nc.PROD.id, nc.RELPERF.id, 28),
  createLink(nc.PROD.id, nc.PRC.id, 20),
  createLink(nc.PROD.id, nc.FEED.id, 8),
  createLink(nc.PROD.id, nc.SUP.id, 14),

  createLink(nc.UTIL.id, nc.RELPERF.id),
  createLink(nc.UTIL.id, nc.PRC.id, 12),
  createLink(nc.UTIL.id, nc.FEED.id),
  createLink(nc.UTIL.id, nc.SUP.id),

  createLink(nc.FUNC.id, nc.CX.id, 52),
  createLink(nc.FUNC.id, nc.BUSOP.id, 44),

  createLink(nc.UX.id, nc.CX.id, 44),
  createLink(nc.RELPERF.id, nc.CX.id, 18),
  createLink(nc.PRC.id, nc.CX.id, 18),
  createLink(nc.SUP.id, nc.CX.id, 34),
  
  createLink(nc.FEED.id, nc.CX.id, 28),
  createLink(nc.FEED.id, nc.BUSOP.id, 16),

  createLink(nc.COM.id, nc.CX.id, 34),
]