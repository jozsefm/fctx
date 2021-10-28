import * as am4core from "@amcharts/amcharts4/core";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import { ForceDirectedSeries, ForceDirectedTree } from "@amcharts/amcharts4/plugins/forceDirected";
import { cxData } from 'constants/graphs/cx';

am4core.useTheme(am4themes_animated);

export const createDetailsGraph = (details = 'CX', set) => {
  let chart = am4core.create("details-graph", ForceDirectedTree);
  chart.zoomable = true;
  const title = chart.titles.create();
  title.text = "Customer Experience Context"
  title.fontSize = 18
  title.marginTop = 10

  let networkSeries = chart.series.push(new ForceDirectedSeries())
  networkSeries.dataFields.linkWith = "linkWith";
  networkSeries.dataFields.name = "name";
  networkSeries.dataFields.id = "name";
  networkSeries.dataFields.value = "value";
  networkSeries.dataFields.children = "children";
  networkSeries.dataFields.color = "color";
  networkSeries.manyBodyStrength = -45;

  networkSeries.nodes.template.label.text = "{name}"
  networkSeries.fontSize = 12;

  let nodeTemplate = networkSeries.nodes.template;
  nodeTemplate.tooltipText = "{name}";
  nodeTemplate.fillOpacity = 1;
  nodeTemplate.label.hideOversized = true;
  nodeTemplate.label.truncate = true;

  let linkTemplate = networkSeries.links.template;
  linkTemplate.strokeWidth = 2;
  linkTemplate.strength = 1.5
  linkTemplate.distance = 1
  let linkHoverState = linkTemplate.states.create("hover");
  linkHoverState.properties.strokeOpacity = 1;
  linkHoverState.properties.strokeWidth = 4;

  nodeTemplate.events.on("over", function (event) {
      let dataItem = event.target.dataItem;
      dataItem.childLinks.each(function (link) {
          link.isHover = true;
      })
  })

  nodeTemplate.events.on("out", function (event) {
      let dataItem = event.target.dataItem;
      dataItem.childLinks.each(function (link) {
          link.isHover = false;
      })
  })

  networkSeries.events.on("inited", function() {
    networkSeries.animate({
      property: "velocityDecay",
      to: 1
    }, 2400);
  });

  networkSeries.data = cxData
}