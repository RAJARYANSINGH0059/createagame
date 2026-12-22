# World generation

## Coordinate model

An expedition starts with 128 bits of Web Crypto randomness. Every chunk is addressed by signed integer `(x,z)` coordinates and a generation version. The same expedition seed and coordinate produce the same candidate descriptor. A smooth trigonometric height function is sampled from global coordinates so neighboring chunk edges evaluate the same positions.

## Streaming

A 3×3 neighborhood is active around the Observer. When a chunk boundary is crossed, the request set changes and React Three Fiber unmounts distant meshes/geometries. This bounds active geometry to nine terrain patches plus their landmarks, independent of travel distance.

## Biomes and geometry

The bundled World Weaver predicts one of 15 biome families. The family selects a topology: island, grove, arch, crystal field, or cavern. Individual chunk seeds select landmark count, placement, scale, weather label and sky descriptor. These are distinct geometry families, not fifteen complete biome ecosystems. A single global terrain-height function currently spans them all.

## Local non-repetition

`WorldHistory` stores region records in IndexedDB. It SHA-256 hashes normalized biome/topology/landmark/weather/sky descriptors, checks the local archive, salts and regenerates collisions, then writes the accepted descriptor under the seed/coordinate key. Revisited coordinates reuse their stored descriptor. The JSON archive is exportable. The guarantee applies only to this local profile and finite stored history; there is no cross-device registry or infinite-storage claim.
