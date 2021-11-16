import DeckGL from '@deck.gl/react';
import { OrthographicView } from '@deck.gl/core'
import { ScatterplotLayer, TextLayer, PathLayer } from '@deck.gl/layers'

const orthoview = new OrthographicView({
  id: 'ortho-view',
  controller: true
})

const initialViewState = {
  longitude: -122.4,
  latitude: 37.74,
  zoom: 11, 
  maxZoom: 20,
  pitch: 0,
  bearing: 0
}

const data = [
  {
    path: [[-122.4, 37.7], [-122.5, 37.8], [-122.6, 37.85],  [-122.3, 37.9]],
    name: 'Richmond - Millbrae',
    color: [0, 255, 0]
  },
]

const layers = [
  new PathLayer({
    id: 'path-layer',
    data,
    getColor: d => d.color,
    getPath: d => d.path,
    getWidth: d => 89,
    pickable: true,
  })
]

export const DeckGraph = (props) => {

  return <DeckGL
    initialViewState={initialViewState}
    layers={layers}
    getTooltip={({ object }) => object && `${object.name}`}
    view={orthoview}
    controller={true}
  />
}

