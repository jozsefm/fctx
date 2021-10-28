import { mnc } from "./main"

const incRevN = { // increase revenue nodes
  INCSALES: {
    name: 'Increased Number of Sales',
    bg: 'lightblue',
    w: 30
  },
}

const protRevN = { // protect revenue nodes
  CUSTRET: {
    name: 'Better Customer Retention',
    bg: 'lightblue',
    w: 30
  }
}

const redCostN = { //reduce costs nodes
  LOWACQ: {
    name: 'Lower Cost of Customer Acquisition',
    bg: 'lightblue',
    w: 30
  },
  LOWDELAY:{
    name: 'Lower Cost of Delay',
    bg: 'lightblue',
    w: 30
  },
  LOWQUAL: {
    name: 'Lower Cost of Quality',
    bg: 'lightblue',
    w: 30
  },
  LOWRSK: {
    name: 'Lower Risk',
    bg: 'lightblue',
    w: 30
  }
}

const cxN = { // customer experience nodes
  CL: {
    name: 'Customer Lifecycle',
    bg: 'lightblue',
    w: 30
  },
  UX: {
    name: 'User Experience',
    bg: 'lightblue',
    w: 30
  },
  CUSTENG: {
    name: 'Customer Engagement',
    bg: 'lightblue',
    w: 30
  },
  CUSTLOYL: {
    name: 'Customer Loyalty',
    bg: 'lightblue',
    w: 30
  },
  RECOM: {
    name: 'Recommendations',
    bg: 'lightblue',
    w: 30
  },
  FEED: {
    name: 'Feedback',
    bg: 'lightblue',
    w: 30
  },
}

const circleConfig = [{ column: 0, r: 0 }, { column: 0, r: 0 }, { column: 0, r: 200 }, { column: 1, r: 350 }]

const createPosition = (config, total, current) => {
  if (total === 1) return { x: 0, y: 0 }
  
  let x = config.r * Math.cos(2 * Math.PI * (current / total))
  let y = config.column * 500 + (config.r * Math.sin(2 * Math.PI * (current / total)))
  x = x * Math.cos(Math.PI / 6.6) - y * Math.sin(Math.PI / 6.6)
  y = y * Math.cos(Math.PI / 6.6) + x * Math.sin(Math.PI / 6.6)

  return { x, y }
}

type CombinedType = typeof incRevN & typeof protRevN & typeof redCostN & typeof cxN
type CombinedKeys = keyof CombinedType
type ConfigType = typeof incRevN & typeof protRevN & typeof redCostN & typeof cxN & { [K in CombinedKeys]: { id: string }}

const nodeConfig = ((): ConfigType => {
  return [
    ...Object.entries(incRevN),
    ...Object.entries(protRevN),
    ...Object.entries(redCostN),
    ...Object.entries(cxN)
  ].reduce((acc, entry, index) => {
    const [key, node] = entry
    acc[key] = {
      id: index,
      ...node
    }
    return acc
  }, {}) as unknown as ConfigType
})()

console.log(nodeConfig)

const createNodes = (descriptor, circleConfig) => {
  const keys = Object.keys(descriptor)
  const total = keys.length
  return keys.map((key, index) => {
    return {
      data: {
        ...nodeConfig[key]
      },
      position: createPosition(circleConfig, total, index)
    }
  })
}

export const CXDescription = {
  [`${nodeConfig.CL.id}-${nodeConfig.CUSTENG.id}`]: {
    type: 'edge',
    lvl: 3,
    n1: `${nodeConfig.CL.name}`,
    n2: `${nodeConfig.CUSTENG.name}`,
    link: '/book/chapter-3',
    width: 10,
  },
  [`${nodeConfig.CL.id}-${nodeConfig.CUSTLOYL.id}`]: {
    type: 'edge',
    lvl: 3,
    n1: `${nodeConfig.CL.name}`,
    n2: `${nodeConfig.CUSTLOYL.name}`,
    link: '/book/chapter-3',
    width: 10,
  },
  [`${nodeConfig.CL.id}-${nodeConfig.RECOM.id}`]: {
    type: 'edge',
    lvl: 3,
    n1: `${nodeConfig.CL.name}`,
    n2: `${nodeConfig.RECOM.name}`,
    link: '/book/chapter-3',
    width: 10,
  },
  [`${nodeConfig.CL.id}-${nodeConfig.FEED.id}`]: {
    type: 'edge',
    lvl: 3,
    n1: `${nodeConfig.CL.name}`,
    n2: `${nodeConfig.FEED.name}`,
    link: '/book/chapter-3',
    width: 10,
  },
  [`${nodeConfig.UX.id}-${nodeConfig.CL.id}`]: {
    type: 'edge',
    lvl: 3,
    n1: `${nodeConfig.UX.name}`,
    n2: `${nodeConfig.CL.name}`,
    link: '/book/chapter-3',
    width: 10,
  },
  [`${nodeConfig.CUSTENG.id}-${nodeConfig.CUSTLOYL.id}`]: {
    type: 'edge',
    lvl: 3,
    n1: `${nodeConfig.CUSTENG.name}`,
    n2: `${nodeConfig.CUSTLOYL.name}`,
    link: '/book/chapter-3',
    width: 10,
  },
}

const createLinks = (descriptor) => {
  return Object.entries(descriptor).map(([key, value]: [string, any]) => {
    console.log(key.split('-'))
    const [source, target] = key.split('-')
    const width = value.width || 5
    return {
      data: {
        id: `${source}-${target}`,
        source: `${source}`,
        target: `${target}`,
        width,
      }
    }
  })
}

export const graph = [
  ...Object.values(nodeConfig),
  ...createLinks(CXDescription)
]

const detailConfig = {
  [mnc.CX.name]: {
    nodes: cxN,
    links: CXDescription,
    circleConfig: circleConfig[3]
  }
}

export const getDetailsGrapData = (item) => {
  console.log(item)
  const config = detailConfig[item.n1]
  if (config) {
    const { nodes, links, circleConfig } = config
    console.log(nodes, links, circleConfig)
    const graph = [
      ...createNodes(nodes, circleConfig),
      ...createLinks(links)
    ]
    console.log(graph)
    return graph
  }
  return []
}