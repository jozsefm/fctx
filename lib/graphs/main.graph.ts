import cytoscape from 'lib/graphs/cy'
import { graph } from 'constants/graphs/main'

export const createMainGraph = (set) => {
  const cyGraph = cytoscape({
    container: document.getElementById('graph'),
    elements: graph,
    layout: {
      name: 'preset'
    },
    style: [
      {
        selector: 'node',
        style: {
          'background-color': 'data(bg)',
          shape: 'data(shape)',
          height: 'data(h)',
          width: 'data(w)',
          'transition-property': 'color',
        }
      },
      {
        selector: 'edge',
        style: {
          'width': 'data(width)',
          'line-opacity': 0.35,
          'line-fill': 'solid',
          'curve-style': 'unbundled-bezier',
          'line-style': 'solid',
          'line-color': 'gray',
          'target-arrow-shape': 'triangle',
          'target-arrow-color': 'gray',
          'transition-property': 'color',
        }
      },
      {
        selector: '.active-edge',
        style: {
          'line-opacity': 0.5,
        }
      },
    ],
    wheelSensitivity: 0.3
  })

  const layer = cyGraph.cyCanvas()
  const canvas = layer.getCanvas()
  const ctx = canvas.getContext('2d')

  const highlightPath = function(evt) {
    const edge = evt.target;
    const addSelection = edge.data('highlighted')
    edge.addClass(['active-edge'])
    const source = edge.source()
    const color = source.style('background-color')
    source.data('marked', true)
    edge.style('line-color', color)
    edge.style('target-arrow-color', color)

    const targets = [edge.target()]
    while (targets.length) {
      const target = targets.pop()
      target.style('width', 24)
      target.data('marked', true)

      const outEdges = target.outgoers()
      outEdges.each((edge) => {
        edge.addClass(['active-edge'])
        if (addSelection) {
          edge.data('highlighted', true)
        }
        edge.style('line-color', color)
        edge.style('target-arrow-color', color)
        targets.push(edge.target())
      })
    }
  }

  const removePathHighlight = function(evt){
    const edge = evt.target;
    if (!edge.data('highlighted')) {
      edge.removeClass(['active-edge'])
      edge.removeStyle()

      const source = edge.source()
      source.data('marked', false)

      const targets = [edge.target()]
      while (targets.length) {
        const target = targets.pop()
        target.removeStyle()
        target.data('marked', false)

        const outEdges = target.outgoers()
        outEdges.each((edge) => {
          edge.removeClass(['active-edge'])
          edge.data('highlighted', false)
          edge.removeStyle()
          targets.push(edge.target())
        })
      }
    }
  }

  cyGraph.on('mouseover', 'edge', (evt) => {
    cyGraph.data('hovering', true)
    highlightPath(evt)
    cyGraph.nodes().forEach(function (node) {
      const marked = node.data('marked')
      if (!marked) {
        node.style('opacity', 0.4)
      }
    })
  })

  cyGraph.on('mouseout', 'edge', (evt) => {
    removePathHighlight(evt)
    const selectedEdge = cyGraph.data('selectedEdge')
    if (selectedEdge) {
      highlightPath({ target: selectedEdge })
    }
    const hovering = cyGraph.data('hovering')
    if (hovering) {
      cyGraph.data('hovering', false)
      cyGraph.nodes().forEach(function (node) {
        node.removeStyle()
      })
    }
  })

  cyGraph.on('tap', 'edge', function(evt){
    const edge = evt.target;
    if (edge) {
      const selectedEdge = cyGraph.data('selectedEdge')
      if (edge.data('highlighted')) {
        if (selectedEdge) {
          set(null)
          selectedEdge.data('highlighted', false)
          removePathHighlight({ target: selectedEdge })
          cyGraph.data('selectedEdge', null) // it can't preceed removePathHighlight
          cyGraph.nodes().forEach(function (node) {
            node.removeStyle()
          })
          cyGraph.data('hovering', false)
        }
        if (edge !== selectedEdge) { // It's on the same 'path' but starts from a later node in the chain then the previous highlighted path.
          edge.data('highlighted', true)
          cyGraph.data('selectedEdge', edge)
          highlightPath(evt)
          set(edge.data())
        }
      } else {
        if (edge === selectedEdge) { // It's on the same 'path' but starts from a later node in the chain then the previous highlighted path.
          set(null)
          selectedEdge.data('highlighted', false)
          removePathHighlight({ target: selectedEdge })
          cyGraph.data('selectedEdge', null) // it can't preceed removePathHighlight
          cyGraph.nodes().forEach(function (node) {
            node.removeStyle()
          })
          cyGraph.data('hovering', false)
        } else {
          set(edge.data())
          edge.data('highlighted', true)
          if (selectedEdge) {
            selectedEdge.data('highlighted', false)
            removePathHighlight({ target: selectedEdge })
          }
          cyGraph.data('selectedEdge', edge)
          cyGraph.data('hovering', true)
          highlightPath(evt)
          cyGraph.nodes().forEach(function (node) {
            const marked = node.data('marked')
            if (!marked) {
              node.style('opacity', 0.4)
            }
          })
        }
      }
    }
  })
  
  cyGraph.on('mouseover', 'node', function (evt) {
    cyGraph.data('hovering', true)
    const node = evt.target;
    const edges = node.outgoers()
    edges.forEach(edge => {
      highlightPath({ target: edge })
    })
    cyGraph.nodes().forEach(function (node) {
      const marked = node.data('marked')
      if (!marked) {
        node.style('opacity', 0.4)
      }
    })
  })

  cyGraph.on('mouseout', 'node', function(evt){
    const node = evt.target;
    const selectedNode = cyGraph.data('selectedNode')
    if (node !== selectedNode) {
      const edges = node.outgoers()
      edges.forEach(edge => {
        removePathHighlight({ target: edge })
      })
      const selectedEdge = cyGraph.data('selectedEdge')
      if (selectedEdge) {
        selectedEdge.data('highlighted', true) // if it was not the first part of a longer highlighted path in a node highlight this gets removed
        highlightPath({ target: selectedEdge })
      }
    }
    const hovering = cyGraph.data('hovering')
    if (hovering) {
      cyGraph.data('hovering', false)
      cyGraph.nodes().forEach(function (node) {
        node.removeStyle()
      })
    }
  })

  cyGraph.on('tap', 'node', function (evt) {
    const node = evt.target;

    const selectedEdge = cyGraph.data('selectedEdge')
    if (selectedEdge) {
      selectedEdge.data('highlighted', false)
      removePathHighlight({ target: selectedEdge })
      cyGraph.data('selectedEdge', null) // it can't preceed removePathHighlight
    }

    cyGraph.data('selectedNode', node)
    const edges = node.outgoers()
    edges.forEach(edge => {
      if (edge.group === 'edges')
      highlightPath({ target: edge })
    })
    cyGraph.nodes().forEach(function (node) {
      const marked = node.data('marked')
      if (!marked) {
        node.style('opacity', 0.4)
      }
    })
  })

  cyGraph.on('render cyCanvas.resize', function () {
    ctx.font = '26px Arial'
    layer.resetTransform(ctx)
    layer.clear(ctx)
    layer.setTransform(ctx)

    const hovering = cyGraph.data('hovering')
  
    cyGraph.nodes().forEach(function (node) {
      ctx.fillStyle = !hovering ? 'white' : node.data('marked') ? 'white' : 'gray'
      const pos = node.position()
      const { w, name } = node.data()
      ctx.fillText(name, pos.x + w, pos.y + 10)
    })
  })

  cyGraph.zoom(0.56)
  cyGraph.panBy({ x: -10, y: 20 })
  cyGraph.$('node').lock()
}