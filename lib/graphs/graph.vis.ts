import { Network } from 'vis-network'
import { DataSet } from 'vis-data'
import { clnc, edges, nodes, closeClusters, openClusters, nodeColorMap } from 'constants/graphs/main'

const isClusterOpen = {
  CX: false,
  INCREV: false
}

export const createMainGraph = (set, loggedIn, isMobile) => {
  const nodeSet = new DataSet(nodes(loggedIn));

  // create an array with edges
  const edgeSet = new DataSet(edges);

  // create a network
  const container = document.getElementById('graph');
  const data = {
    nodes: nodeSet,
    edges: edgeSet,
  }
  const options = {
    nodes: {
      shape: 'dot',
      scaling: {
        min: 10,
        max: 30,
        label: {
          min: 18,
          max: 28,
        },
      },
      font: {
        size: 12,
        face: 'Trebuchet MS',
        color: '#fff'
      },
    },
    edges: {
      arrows: {
        to: {
          enabled: true,
          scaleFactor: 0.1,
          type: "arrow"
        },
      },
      arrowStrikethrough: false,
      color: {
        inherit: 'from',
        opacity: 0.3
      },
      smooth: {
        enabled: true,
        type: 'curvedCW',
        forceDirection: 'none',
        roundness: 0.17
      },
      scaling: {
        min: 4,
        max: 24
      },
    },
    physics: {
      enabled: false,
      solver: 'repulsion'
    },
    interaction: {
      tooltipDelay: 200,
      hover: true,
      dragNodes: false,
      hoverConnectedEdges: false,
      selectConnectedEdges: false,
    }
  };

  const network = new Network(container, data, options);
  let selectedEdge, selectedNode, highlightedEdges

  // network.on('doubleClick', () => {
  //   const pos = network.getPositions(nodes.map(({ id }) => id))
  //   console.log(pos)
  // })

  network.on('hoverNode', (event) => {
    if (!selectedEdge && !selectedNode) {
      const nodeId = event.node
      if (!closeClusters[nodeId]) {
        highlightedEdges = highlightAllPaths(network, nodeId, nodeSet)
      }
      set(nodeId)
    }
  })

  network.on('blurNode', (event) => {
    if (!selectedEdge && !selectedNode && highlightedEdges) {
      const nodeId = event.node
      if (!closeClusters[nodeId]) {
        blurPaths(network, nodeSet, highlightedEdges)
        highlightedEdges = null
      }
      
    }
  })

  network.on('hoverEdge', (event) => {
    if (!selectedEdge && !selectedNode) {
      const edgeId = event.edge
      highlightedEdges = highlightSingePath(network, edgeId, nodeSet)
      set(network.getBaseEdges(edgeId), edgeId)
    }
  })

  network.on('blurEdge', () => {
    if (!selectedEdge && !selectedNode && highlightedEdges) {
      blurPaths(network, nodeSet, highlightedEdges)
      highlightedEdges = null
      set(null)
    }
  })

  network.on('click', (event) => {
    if (!event.nodes.length) {
      const edgeId = event.edges[0]
      if (edgeId) {
        if (edgeId === selectedEdge) {
          blurPaths(network, nodeSet, highlightedEdges)
          selectedEdge = highlightedEdges = null
          set(network.getBaseEdges(selectedEdge), selectedEdge)
          return
        } else if (selectedEdge || selectedNode) { // remove existing highlight befor applying new
          blurPaths(network, nodeSet, highlightedEdges)
          highlightedEdges = null
      }
      highlightedEdges = highlightSingePath(network, edgeId, nodeSet)
      selectedEdge = edgeId
      set(network.getBaseEdges(selectedEdge), selectedEdge)
     }
    } else {
      const { edges, node } = handleNodeClick(event, network, nodeSet, highlightedEdges, selectedNode)
      if (!edges) selectedEdge = null
      selectedNode = node
      highlightedEdges = edges
      set(selectedNode)
    }
  })

  // Collapse all clusters on intial render
  Object.values(clnc).forEach(cluster => {
    network.cluster(cluster.options)
  })

  network.moveTo({
    position: network.getPosition(6),
    offset: { x: 0, y: isMobile ? -20 : -65 },
    scale: isMobile ? 0.26 : 0.69,
    animation: false
  })

}

const handleNodeClick = ({ nodes }, network, nodeSet, highlightedEdges, selectedNode) => {
  if (nodes.length === 1) {
    const [ node ] = nodes
    if (network.isCluster(node) === true) {
      if (highlightedEdges?.length) {
        blurPaths(network, nodeSet, highlightedEdges)
        highlightedEdges = null
        if (selectedNode) {
          selectedNode = null
        }
      }
      const cluster = openClusters[node]
      if (cluster) {
        isClusterOpen[cluster] = true
        network.openCluster(node, {
          releaseFunction: (clusterPosition, containedNodesPositions) => {
            return containedNodesPositions;
          }
        })
        blurPaths(network, nodeSet, highlightedEdges) // remove highlight/darken states on cluster open click
        highlightedEdges = null
        return { edges: null, node: null }
      } else {
        throw new Error(`Missed adding cluster config for ${node}`)
      }
    } else {
      const cluster = closeClusters[node]
      if (cluster) {
        if (highlightedEdges?.length) {
          blurPaths(network, nodeSet, highlightedEdges)
          highlightedEdges = null
        }
        network.cluster(clnc[cluster].options)
        isClusterOpen[cluster] = false
      } else { // normal node selection
        if (selectedNode || highlightedEdges?.length) {
          blurPaths(network, nodeSet, highlightedEdges)
          highlightedEdges = null
          if (selectedNode === node) {
            return { edges: null, node: null }
          }
        }
        highlightedEdges = highlightAllPaths(network, node, nodeSet)
        selectedNode = node
      }
    }
  }

  return { edges: highlightedEdges, node: selectedNode }
}

const highlightSingePath = (network, edgeId, nodeSet) => {
  const highlightedEdges = [edgeId]
  const [from, to] = network.getConnectedNodes(edgeId) as unknown as [string, string]
  let nodes = {
    [from]: true,
    [to]: true
  }

  let next = [to]

  while (next.length) {
    const current = next.pop()
    let clusteredNodes
    if (current.includes('Cluster')) {
      clusteredNodes = network.getNodesInCluster(current)
    }
    const connectedEdges = network.getConnectedEdges(current)
    connectedEdges.forEach((edge: string) => {
      const baseEdges = network.getBaseEdges(edge) // for non cluster edges it returns the edge itself
      const foundConnection = baseEdges.reduce((found, baseEdge: string) => {
        const [source, target] = baseEdge.split('-')
        if (clusteredNodes) {
          if (clusteredNodes.includes(source) && !clusteredNodes.includes(target)) {
            return true
          }
        } else if (source === current) {
          return true
        }
        return found
      }, false)

      if (foundConnection) {
        highlightedEdges.push(edge)
      }
    })
    const connectedNodes = network.getConnectedNodes(current, 'to') as unknown as string[]
    connectedNodes.forEach(nodeId => {
      if (!nodes[nodeId]) { // the graph is cyclic, we need to prevent the endless loop
        next.push(nodeId)
        nodes[nodeId] = true
      }
    })
  }

  highlightedEdges.forEach(edgeId => {
    network.updateEdge(edgeId, {
      color: {
        inherit: 'from',
        opacity: 1
      }
    })
  })

  
  const allNodes = nodeSet.get({ returnType: "Object" })
  const update = []

  for (const [ id, node ] of Object.entries(allNodes)) {
    if (!nodes[id]) {
      update.push({
        // @ts-ignore
        ...node,
        font: {
          color: '#666'
        },
        color: '#666',
        opacity: 0.6
      })
    }
  }

  Object.entries(clnc).forEach(([key, cluster]) => {
    if (!nodes[cluster.id] && !isClusterOpen[key]) {
      network.updateClusteredNode(cluster.id, {
        color: '#666',
        font: {
          color: '#666'
        },
      })
    }
  })

  const allOriginNodeEdges = network.getConnectedEdges(from)

  allOriginNodeEdges.forEach((edge: string) => {
    if (edge !== edgeId) { // not the originally selected edge - still useless because the base edge styles override the cluster edge style
      highlightedEdges.push(edge)
      network.updateEdge(edge, {
        color: {
          color: '#666'
        }
      })
    }
  })

  network.updateEdge(edgeId, { // in case of cluster edges the above changes to the base edges overriding it's style so we need to restore it
    color: {
      inherit: 'from',
      opacity: 1
    }
  })

  network.disableEditMode()
  nodeSet.update(update)
  
  return highlightedEdges
}

const blurPaths = (network, nodeSet, highlightedEdges) => {
  highlightedEdges?.forEach(edgeId => {
    network.updateEdge(edgeId, {
      color: {
        inherit: 'from',
        opacity: 0.3
      }
    })
  })

  const allNodes = nodeSet.get({ returnType: "Object" })
  const update = []

  for (const [ id, node ] of Object.entries(allNodes)) {
    update.push({
      // @ts-ignore
      ...node,
      font: {
        size: 12,
        face: 'Trebuchet MS',
        color: '#fff'
      },
      color: nodeColorMap[id],
    })
  }

  Object.entries(clnc).forEach(([key, cluster]) => {
    if (!isClusterOpen[key]) {
      network.updateClusteredNode(cluster.id, {
        color: cluster.options.clusterNodeProperties.color,
        font: {
          color: '#fff'
        },
      })
    }
  })

  network.disableEditMode()
  nodeSet.update(update)
}

const highlightAllPaths = (network, nodeId, nodeSet) => {
  const outgoingEdges = network.getConnectedEdges(nodeId).filter((edgeId) => {
    const baseEdges: string[] = network.getBaseEdges(edgeId)
    const connected = baseEdges.find(baseEdgeId => {
      const [from] = baseEdgeId.split('-')
      if (from === nodeId) {
        return true
      }
      return false
    })
    if (connected) {
      return true
    }
  })
  const highlightedEdges = new Set(outgoingEdges)
  const connectedNodes = network.getConnectedNodes(nodeId, 'to')
  const nodes = connectedNodes.reduce((acc, nodeId) => {
    acc[nodeId] = true
    return acc
  }, {})

  nodes[nodeId] = true

  const next = Array.from(connectedNodes)

  while (next.length) {
    const currentNode = next.pop()
    const outgoingEdges = network.getConnectedEdges(currentNode).filter((edgeId) => {
      const baseEdges: string[] = network.getBaseEdges(edgeId)
      const connected = baseEdges.find(baseEdgeId => {
        const [from] = baseEdgeId.split('-')
        if (from === currentNode) {
          return true
        }
        return false
      })
      if (connected) {
        return true
      }
    })
    outgoingEdges.forEach(edgeId => {
      highlightedEdges.add(edgeId)
    })
    const connectedNodes = network.getConnectedNodes(currentNode, 'to')
    connectedNodes.forEach(nodeId => {
      if (!nodes[nodeId]) {
        nodes[nodeId] = true
        next.push(nodeId)
      }
    })
  }

  highlightedEdges.forEach(edgeId => {
    network.updateEdge(edgeId, {
      color: {
        inherit: 'from',
        opacity: 1
      }
    })
  })

  
  const allNodes = nodeSet.get({ returnType: "Object" })
  const update = []

  for (const [ id, node ] of Object.entries(allNodes)) {
    if (!nodes[id]) {
      update.push({
        // @ts-ignore
        ...node,
        font: {
          color: '#666'
        },
        color: '#666',
        opacity: 0.6
      })
    }
  }

  Object.entries(clnc).forEach(([key, cluster]) => {
    if (!nodes[cluster.id] && !isClusterOpen[key]) {
      network.updateClusteredNode(cluster.id, {
        color: '#666',
        font: {
          color: '#666'
        },
      })
    }
  })

  network.disableEditMode()
  nodeSet.update(update)

  return Array.from(highlightedEdges.values())
}