// import library
import * as maptalks from 'maptalks';
import {Deck} from '@deck.gl/core';
import {ScatterplotLayer} from '@deck.gl/layers';

// 1. Inisialisasi map maptalks
const map = new maptalks.Map('map', {
  center: [106.8272, -6.1751], // koordinat Jakarta
  zoom: 12,
  baseLayer: new maptalks.TileLayer('base', {
    urlTemplate: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    subdomains: ['a','b','c']
  })
});

// 2. Inisialisasi deck.gl overlay
const deckOverlay = new Deck({
  canvas: 'deck-canvas',
  initialViewState: {
    longitude: 106.8272,
    latitude: -6.1751,
    zoom: 12,
    pitch: 0,
    bearing: 0
  },
  controller: true,
  layers: [
    new ScatterplotLayer({
      id: 'scatter',
      data: [
        {position: [106.8272, -6.1751], size: 100}
      ],
      getPosition: d => d.position,
      getRadius: d => d.size,
      getFillColor: [255, 0, 0]
    })
  ]
});

// 3. Sinkronisasi kamera map → deck.gl
function syncDeck() {
  const center = map.getCenter();
  const zoom = map.getZoom();
  deckOverlay.setProps({
    viewState: {
      longitude: center.x,
      latitude: center.y,
      zoom: zoom
    }
  });
}

// panggil sinkronisasi saat map diubah
map.on('zoomend moveend', syncDeck);
