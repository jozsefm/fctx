import cytoscape from 'lib/graphs/cy'
import { getDetailsGrapData } from 'constants/graphs/details'

export const createDetailsGraph = (details = 'CX', set) => {
  const graph = getDetailsGrapData(details)
  const cyGraph = cytoscape({
    container: document.getElementById('details-graph'),
    elements: graph,
    layout: {
      name: 'circle'
    },
    style: [
      {
        selector: 'node',
        style: {
          'background-color': 'data(bg)',
          width: 'data(w)',
          height: 'data(w)',
          'transition-property': 'color',
        }
      },
      {
        selector: 'edge',
        style: {
          'width': 'data(width)',
          'line-opacity': 0.35,
          'line-fill': 'solid',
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

  cyGraph.on('render cyCanvas.resize', function () {
    ctx.font = '26px Arial'
    layer.resetTransform(ctx)
    layer.clear(ctx)
    layer.setTransform(ctx)

    const hovering = cyGraph.data('hovering')
  
    cyGraph.nodes().forEach(function (node) {
      ctx.fillStyle = !hovering ? 'black' : node.data('marked') ? 'black' : 'gray'
      const pos = node.position()
      const { w, name } = node.data()
      ctx.fillText(name, pos.x + w, pos.y + 10)
    })
  })

  cyGraph.$('node').lock()
}