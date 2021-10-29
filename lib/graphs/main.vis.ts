import { Network } from 'vis-network'
import { DataSet } from 'vis-data'
import { edges, nodes } from 'constants/graphs/main.vis'

export const createMainGraph = (set) => {
  var nodeSet = new DataSet(nodes);

  // create an array with edges
  var edgeSet = new DataSet(edges);

  // create a network
  var container = document.getElementById('graph');
  var data = {
    nodes: nodeSet,
    edges: edgeSet,
  };
  var options = {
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
        color: '#e7e7e7df'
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
        opacity: 0.2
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
      hover: true
    }
  };

  var network = new Network(container, data, options);
  let rootEdge, rootNode

  network.on('doubleClick', () => {
    const pos = network.getPositions(nodes.map(({ id }) => id))
    console.log(pos)
  })

  network.on('hoverEdge', (event) => {
    const edgeId = event.edge
    const edges = [edgeId]

    const [from, to] = network.getConnectedNodes(edgeId) as unknown as [string, string]
    let nodes = {
      [from]: true,
      [to]: true
    }

    let next = [to]
    while (next.length) {
      const current = next.pop()
      const connectedEdges = network.getConnectedEdges(current)
      connectedEdges.forEach((edge: string) => {
        if (edge.startsWith(current)) {
          edges.push(edge)
        }
      })
      const connectedNodes = network.getConnectedNodes(current, 'to') as unknown as string[]
      connectedNodes.forEach(nodeId => {
        next.push(nodeId)
        nodes[nodeId] = true
      })
    }

    edges.forEach(edgeId => {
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
          ...node,
          font: {
            color: '#e7e7e770'
          },
          opacity: 0.6
        })
      }
    }

    network.disableEditMode()
    nodeSet.update(update)
  })

  network.on('blurEdge', (event) => {
    const edgeId = event.edge
    const edges = [edgeId]
    const [from, to] = network.getConnectedNodes(edgeId) as unknown as [string, string]
    let nodes = {
      [from]: true,
      [to]: true
    }

    let next = [to]
    while (next.length) {
      const current = next.pop()
      const connectedEdges = network.getConnectedEdges(current)
      connectedEdges.forEach((edge: string) => {
        if (edge.startsWith(current)) {
          edges.push(edge)
        }
      })
      const connectedNodes = network.getConnectedNodes(current, 'to') as unknown as string[]
      connectedNodes.forEach(nodeId => {
        next.push(nodeId)
        nodes[nodeId] = true
      })
    }

    edges.forEach(edgeId => {
      network.updateEdge(edgeId, {
        color: {
          inherit: 'from',
          opacity: 0.2
        }
      })
    })

    const allNodes = nodeSet.get({ returnType: "Object" })
    const update = []

    for (const [ id, node ] of Object.entries(allNodes)) {
      if (!nodes[id]) {
        update.push({
          ...node,
          font: {
            color: '#e7e7e7df'
          },
          opacity: 1
        })
      }
    }

    network.disableEditMode()
    nodeSet.update(update)
  })

  network.on('click', (event) => {
    const edgeId = event.edges[0]
    if (edgeId) {
      const setItem = edgeSet.get(edgeId)
      // @ts-ignore
      if (setItem.selected) {
        console.log('unselected the edge')
        edgeSet.updateOnly({
          ...rootEdge,
          // @ts-ignore
          selected: false
        })
        rootEdge = null
      } else {
        console.log('selected the edge')
        edgeSet.updateOnly({
          ...setItem,
          // @ts-ignore
          selected: true
        })
        rootEdge = setItem
      }
    }
  })
}