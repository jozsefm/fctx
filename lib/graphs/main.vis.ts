import { Network } from 'vis-network'
import { DataSet } from 'vis-data'
import { edges, nodes } from 'constants/graphs/main.vis'

export const createMainGraph = (set) => {
  var nodeSet = new DataSet(nodes);

  // create an array with edges
  var edgeSet = new DataSet(edges);

  // create a network
  var container = document.getElementById("graph");
  var data = {
    nodes: nodeSet,
    edges: edgeSet,
  };
  var options = {
    nodes: {
      shape: "dot",
      scaling: {
        min: 10,
        max: 30,
        label: {
          min: 8,
          max: 30,
        },
      },
      font: {
        size: 12,
        face: "Tahoma",
        color: 'white'
      },
    },
    edges: {
      width: 0.15,
      color: { inherit: "from" },
      smooth: true,
    },
    physics: {
      enabled: false,
      solver: 'repulsion'
    },
    interaction: {
      tooltipDelay: 200
    },
  };
  var network = new Network(container, data, options);
}