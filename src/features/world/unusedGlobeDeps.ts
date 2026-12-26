// Remplace three/webgpu, three/tsl et h3-js (cartes de chaleur et hexagones de three-globe, non utilisés) : voir vite.config.ts.
const unused = (): never => {
  throw new Error('Calque du globe non embarqué')
}

export {
  unused as StorageInstancedBufferAttribute,
  unused as WebGPURenderer,
  unused as latLngToCell,
  unused as cellToLatLng,
  unused as cellToBoundary,
  unused as polygonToCells,
}
