import { clusters } from './clusters';
import { cxClusterConfig, cxNodes } from './cx'
import { irClusterConfig, irNodes } from './ir';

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

export const clnc = {
  CX: cxClusterConfig,
  INCREV: irClusterConfig,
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

export const openClusters = {
  [`${clnc.CX.id}`]: 'CX',
  [`${clnc.INCREV.id}`]: 'INCREV',
}

export const closeClusters = {
  [`${mnc.CX.id}`]: 'CX',
  [`${mnc.INCREV.id}`]: 'INCREV',
}

export const descriptions = {}

export const createLink = (source, target, w, description) => {
  const id = `${source}-${target}`
  descriptions[id] = description
  return {
    id,
    from: `${source}`,
    to: `${target}`,
    value: w
  }
}

export const nodes = [
  {
    id: `${mnc.INCREV.id}`,
    label: mnc.INCREV.name,
    value: 90,
    ...{ x: -165, y: 0 },
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
    cluster: clusters.INCREV,
  },
  {
    id: `${mnc.PRTREV.id}`,
    label: mnc.PRTREV.name,
    value: 80,
    ...{ x: -165, y: 215 },
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
  },
  {
    id: `${mnc.AVDCOS.id}`,
    label: mnc.AVDCOS.name,
    value: 60,
    ...{x: -165, y: 580},
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
  },
  {
    id: `${mnc.REDCOS.id}`,
    label: mnc.REDCOS.name,
    value: 70,
    ...{x: -165, y: 404},
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
  },
  {
    id: `${mnc.CX.id}`,
    label: mnc.CX.name,
    value: 90,
    ...{x: 445, y: 0},
    borderWidth: 0,
    color: 'rgb(103, 183, 220)',
    cluster: clusters.CX,
  },
  {
    id: `${mnc.PROD.id}`,
    label: mnc.PROD.name,
    value: 70,
    ...{x: 445, y: 215},
    borderWidth: 0,
    color: 'rgb(220, 103, 206)',
  },
  {
    id: `${mnc.UTIL.id}`,
    label: mnc.UTIL.name,
    value: 60,
    ...{x: 445, y: 412},
    borderWidth: 0,
    color: 'rgb(220, 103, 136)',
  },
  {
    id: `${mnc.BUSOP.id}`,
    label: mnc.BUSOP.name,
    value: 80,
    ...{x: 445, y: 571},
    borderWidth: 0,
    color: 'rgb(103, 113, 220)',
  },
  {
    id: `${mnc.FUNC.id}`,
    label: mnc.FUNC.name,
    value: 80,
    ...{x: 1085, y: -10},
    borderWidth: 0,
    color: 'rgb(180, 128, 245)',
  },
  {
    id: `${mnc.UX.id}`,
    label: mnc.UX.name,
    value: 70,
    ...{x: 1085, y: 112},
    borderWidth: 0,
    color: 'rgb(245, 147, 128)',
  },
  {
    id: `${mnc.RELPERF.id}`,
    label: mnc.RELPERF.name,
    value: 60,
    ...{x: 1085, y: 228},
    borderWidth: 0,
    color: 'rgb(128, 143, 245)',
  },
  {
    id: `${mnc.PRC.id}`,
    label: mnc.PRC.name,
    value: 50,
    ...{x: 1085, y: 324},
    borderWidth: 0,
    color: 'rgb(220, 210, 103)',
  },
  {
    id: `${mnc.SUP.id}`,
    label: mnc.SUP.name,
    value: 55,
    ...{x: 1085, y: 416},
    borderWidth: 0,
    color: 'rgb(160, 220, 103)',
  },
  {
    id: `${mnc.FEED.id}`,
    label: mnc.FEED.name,
    value: 50,
    ...{x: 1085, y: 507},
    borderWidth: 0,
    color: 'rgb(128, 245, 180)',
  },
  {
    id: `${mnc.COM.id}`,
    label: mnc.COM.name,
    value: 50,
    ...{x: 1085, y: 597},
    borderWidth: 0,
    color: 'rgb(220, 103, 136)',
  },
  {
    id: `${cxNodes.CL.id}`,
    label: cxNodes.CL.name,
    value: 75,
    ...{x: 389, y: -291},
    borderWidth: 0,
    color: 'rgb(246, 166, 0)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.UX.id}`,
    label: cxNodes.UX.name,
    value: 75,
    ...{x: 195, y: -137},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.AWARE.id}`,
    label: cxNodes.AWARE.name,
    value: 60,
    ...{x: 329, y: -503},
    borderWidth: 0,
    color: 'rgb(246, 166, 0)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.ENGAGE.id}`,
    label: cxNodes.ENGAGE.name,
    value: 60,
    ...{x: 500, y: -704},
    borderWidth: 0,
    color: 'rgb(246, 166, 0)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.EVAL.id}`,
    label: cxNodes.EVAL.name,
    value: 60,
    ...{x: 774, y: -704},
    borderWidth: 0,
    color: 'rgb(246, 166, 0)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.PURCH.id}`,
    label: cxNodes.PURCH.name,
    value: 60,
    ...{x: 892, y: -503},
    borderWidth: 0,
    color: 'rgb(246, 166, 0)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.EXP.id}`,
    label: cxNodes.EXP.name,
    value: 60,
    ...{x: 835, y: -296},
    borderWidth: 0,
    color: 'rgb(246, 166, 0)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.BOND.id}`,
    label: cxNodes.BOND.name,
    value: 60,
    ...{x: 607, y: -194},
    borderWidth: 0,
    color: 'rgb(246, 166, 0)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.USFL.id}`,
    label: cxNodes.USFL.name,
    value: 60,
    ...{x: 131, y: -396},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.USABL.id}`,
    label: cxNodes.USABL.name,
    value: 60,
    ...{x: 229, y: -709},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.DES.id}`,
    label: cxNodes.DES.name,
    value: 60,
    ...{x: 495, y: -889},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.FIND.id}`,
    label: cxNodes.FIND.name,
    value: 60,
    ...{x: 780, y: -889},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.ACC.id}`,
    label: cxNodes.ACC.name,
    value: 60,
    ...{x: 1045, y: -709},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.CRED.id}`,
    label: cxNodes.CRED.name,
    value: 60,
    ...{x: 1099, y: -397},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${cxNodes.VAL.id}`,
    label: cxNodes.VAL.name,
    value: 60,
    ...{x: 933, y: -128},
    borderWidth: 0,
    color: 'rgb(103, 220, 152)',
    cluster: clusters.CX,
  },
  {
    id: `${irNodes.NOSALE.id}`,
    label: irNodes.NOSALE.name,
    value: 75,
    ...{x: -386, y: -49},
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
    cluster: clusters.INCREV,
  },
  {
    id: `${irNodes.CUSTENG.id}`,
    label: irNodes.CUSTENG.name,
    value: 60,
    ...{x: -633, y: -95},
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
    cluster: clusters.INCREV,
  },
  {
    id: `${irNodes.CUSTLOYL.id}`,
    label: irNodes.CUSTLOYL.name,
    value: 60,
    ...{x: -315, y: -278},
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
    cluster: clusters.INCREV,
  },
  {
    id: `${irNodes.FEED.id}`,
    label: irNodes.FEED.name,
    value: 60,
    ...{x: -562, y: 76},
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
    cluster: clusters.INCREV,
  },
  {
    id: `${irNodes.RECOM.id}`,
    label: irNodes.RECOM.name,
    value: 60,
    ...{x: -546, y: -244},
    borderWidth: 0,
    color: 'rgb(103, 220, 117)',
    cluster: clusters.INCREV,
  },
  {
    id: `${irNodes.PROFIT.id}`,
    label: irNodes.PROFIT.name,
    value: 75,
    ...{x: -167, y: -456},
    borderWidth: 0,
    color: 'rgb(223, 23, 23)',
    cluster: clusters.INCREV,
  },
  {
    id: `${irNodes.MARKET.id}`,
    label: irNodes.MARKET.name,
    value: 75,
    ...{x: -457, y: -456},
    borderWidth: 0,
    color: 'rgb(216, 198, 60)',
    cluster: clusters.INCREV,
  },
  {
    id: `${irNodes.SERVICE.id}`,
    label: irNodes.SERVICE.name,
    value: 75,
    ...{x: -730, y: -455},
    borderWidth: 0,
    color: 'rgb(60, 216, 193)',
    cluster: clusters.INCREV,
  }
]

export const nodeColorMap = nodes.reduce((acc, node) => {
  acc[node.id] = node.color
  return acc
}, {})

export const impact = {
  sm: 1,
  md: 2,
  lg: 3,
  xl: 4
}

const LOG_IN = 'Log in to see the details'

export const edges = [
  createLink(mnc.PROD.id, mnc.AVDCOS.id, impact.sm, {
    title: 'How Productivity helps to Avoid Costs',
    text: () => <div>{LOG_IN}</div>                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
  }),
  createLink(mnc.PROD.id, mnc.REDCOS.id, impact.md, {
    title: 'How Productivity helps to Reduce Costs',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.PROD.id, mnc.UTIL.id, impact.md, {
    title: 'How Productivity influences Utilization',
    text: () => <div>{LOG_IN}</div> 
  }),
  
  createLink(mnc.UTIL.id, mnc.AVDCOS.id, impact.md, {
    title: 'How Utilization helps to Avoid Costs',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.UTIL.id, mnc.REDCOS.id, impact.lg, {
    title: 'How Utilization helps to Reduce Costs',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.UTIL.id, mnc.PROD.id, impact.md, {
    title: 'How Utilization influences Productivity',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(mnc.BUSOP.id, mnc.REDCOS.id, impact.sm, {
    title: 'What Business Opprotunities can Reduce Costs',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(mnc.BUSOP.id, irNodes.MARKET.id, impact.xl, {
    title: 'How Business Opportunities open up New Markets',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.BUSOP.id, irNodes.SERVICE.id, impact.xl, {
    title: 'How Business Opportunities enable New Services',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(mnc.PROD.id, mnc.RELPERF.id, impact.lg, {
    title: 'How Productivity influences Release Performance',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.PROD.id, mnc.PRC.id, impact.md, {
    title: 'How Productivity influences Price',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.PROD.id, mnc.FEED.id, impact.sm, {
    title: 'How Productivity influences Feedback',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.PROD.id, mnc.SUP.id, impact.md, {
    title: 'How Productivity influences Support',
    text: () => <div>{LOG_IN}</div> 
  }),
  
  createLink(mnc.PROD.id, irNodes.PROFIT.id, impact.lg, {
    title: 'How Productivity influences Profitability',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.PROD.id, cxNodes.CL.id, impact.sm, {
    title: 'How Productivity influences the Customer Experience',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(mnc.FUNC.id, mnc.BUSOP.id, impact.lg, {
    title: 'How Functionality can create Business Opportunities',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.FEED.id, mnc.BUSOP.id, impact.md, {
    title: 'How Feedback can create Business Opportunities',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(mnc.COM.id, mnc.FEED.id, impact.sm, {
    title: 'How Community influences Feedback',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.COM.id, mnc.SUP.id, impact.sm, {
    title: 'How Community influences Support',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(cxNodes.CL.id, cxNodes.BOND.id, impact.sm, {
    title: 'How the Customer Lifecycle creats financial impact',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.UX.id, cxNodes.CL.id, impact.sm, {
    title: "What's the role of User Experience in the Customer Lifecycle",
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(cxNodes.AWARE.id, cxNodes.ENGAGE.id, impact.sm, {
    title: 'How Awareness leads to the Engagement phase',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.AWARE.id, cxNodes.EVAL.id, impact.sm, {
    title: 'How Awareness leads to the Evaluation phase',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.ENGAGE.id, cxNodes.EVAL.id, impact.sm, {
    title: 'How Engagement leads to the Evaluation phase',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.EVAL.id, cxNodes.PURCH.id, impact.sm, {
    title: 'How Evaluation leads to the Purchase phase',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.PURCH.id, cxNodes.EXP.id, impact.sm, {
    title: 'How Purchase leads to the Experience phase',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.EXP.id, cxNodes.BOND.id, impact.sm, {
    title: 'How Experience leads to the Bonding phase',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.BOND.id, cxNodes.AWARE.id, impact.sm, {
    title: 'How Bonding feeds back to Awareness',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(cxNodes.USFL.id, cxNodes.EVAL.id, impact.xl, {
    title: 'How the Useful facet influences Evaluation',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.USFL.id, cxNodes.EXP.id, impact.xl, {
    title: 'How the Useful facet influences Experience',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.USABL.id, cxNodes.EXP.id, impact.xl, {
    title: 'How the Usable facet influences Experience',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.DES.id, cxNodes.EVAL.id, impact.lg, {
    title: 'How the Desirable facet influences Evaluation',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.DES.id, cxNodes.EXP.id, impact.lg, {
    title: 'How the Desirable facet influences Experience',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.FIND.id, cxNodes.AWARE.id, impact.md, {
    title: 'How the Findable facet influences Awareness',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.FIND.id, cxNodes.EVAL.id, impact.md, {
    title: 'How the Findable facet influences Evaluation',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.FIND.id, cxNodes.EXP.id, impact.md, {
    title: 'How the Findable facet influences Experience',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.ACC.id, cxNodes.EVAL.id, impact.md, {
    title: 'How the Accessible facet influences Evaluation',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.ACC.id, cxNodes.EXP.id, impact.xl, {
    title: 'How the Findable facet influences Experience',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.CRED.id, cxNodes.EXP.id, impact.sm, {
    title: 'How the Credible facet influences Experience',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.CRED.id, cxNodes.EVAL.id, impact.lg, {
    title: 'How the Credible facet influences Evaluation',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.PURCH.id, cxNodes.VAL.id, impact.xl, {
    title: 'How Purchase drives Value',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.BOND.id, cxNodes.VAL.id, impact.xl, {
    title: 'How Bonding drives Value',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(cxNodes.BOND.id, irNodes.RECOM.id, impact.xl, {
    title: 'How Bonding leads to Recommendations',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.BOND.id, irNodes.CUSTLOYL.id, impact.xl, {
    title: 'How Bonding leads to Customer Loyalty',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.BOND.id, irNodes.CUSTENG.id, impact.xl, {
    title: 'How Bonding leads to Customer Engagement',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.BOND.id, irNodes.FEED.id, impact.xl, {
    title: 'How Bonding leads to Recieving Feedback',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(cxNodes.BOND.id, mnc.PRTREV.id, impact.md, {
    title: 'How Bonding helps to Protect Revenue',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(cxNodes.BOND.id, mnc.REDCOS.id, impact.md, {
    title: 'How Bonding helps to Reduce Costs',
    text: () => <div>{LOG_IN}</div> 
  }),

  createLink(irNodes.RECOM.id, irNodes.NOSALE.id, impact.lg, {
    title: 'How Recommendations lead to Increased Number of Sales',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(irNodes.CUSTENG.id, irNodes.NOSALE.id, impact.md, {
    title: 'How Customer Engagement leads to Increased Number of Sales',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(irNodes.CUSTLOYL.id, irNodes.NOSALE.id, impact.xl, {
    title: 'How Customer Loyalty leads to Increased Number of Sales',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(irNodes.FEED.id, irNodes.NOSALE.id, impact.md, {
    title: 'How Feedback leads to Increased Number of Sales',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(irNodes.NOSALE.id, mnc.INCREV.id, impact.xl, {
    title: 'How the Increased Number of Sales Increases Revenue',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(irNodes.PROFIT.id, mnc.INCREV.id, impact.lg, {
    title: 'How Profitability Increases Revenue',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(irNodes.MARKET.id, irNodes.NOSALE.id, impact.xl, {
    title: 'How Entering New Markets leads to Increased Number of Sales',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(irNodes.SERVICE.id, irNodes.NOSALE.id, impact.xl, {
    title: 'How Offering New Services leads to Increased Number of Sales',
    text: () => <div>{LOG_IN}</div> 
  }),
  
  createLink(mnc.FUNC.id, cxNodes.USFL.id, impact.xl, {
    title: 'How Functionality influences the Useful facet',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.UX.id, cxNodes.UX.id, impact.xl, {
    title: 'This is an illustrative connection',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.RELPERF.id, cxNodes.BOND.id, impact.md, {
    title: 'How Release Performance influences Bonding',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.PRC.id, cxNodes.EVAL.id, impact.md, {
    title: 'How Price influences Evaluation',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.SUP.id, cxNodes.EXP.id, impact.xl, {
    title: 'How Support influences Experience',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.FEED.id, cxNodes.BOND.id, impact.lg, {
    title: 'How Feedback influences Bonding',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.COM.id, cxNodes.AWARE.id, impact.lg, {
    title: 'How Community influences Awareness',
    text: () => <div>{LOG_IN}</div> 
  }),
  createLink(mnc.COM.id, cxNodes.BOND.id, impact.lg, {
    title: 'How Community influences Bonding',
    text: () => <div>{LOG_IN}</div> 
  }),
]