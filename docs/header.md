# BounceMarker for Leaflet

This little plugin for [Leaflet](https://www.leafletjs.com) will make a Marker
bounce when you add it on a map on whenever you want it to.

Watch the [demo](http://maximeh.github.io/leaflet.bouncemarker/).

## Install

The plugin is not on npm. Install a tagged version from GitHub:

```sh
npm install github:maximeh/leaflet.bouncemarker#v4.1.2
```

Or load `bouncemarker.js` with a script tag after Leaflet.

## Compatibility

This plugin is compatible with:
- Leaflet 1.x (use the global `L` object)
- Leaflet 2.x with a bundler (Vite, webpack, esbuild): `import 'leaflet.bouncemarker';`
  after `leaflet` is installed. The plugin gets Leaflet from `require('leaflet')`.
- Leaflet 2.x with the global script (`leaflet-global.js`)

Native browser ES modules without a bundler are not supported.

# Version

Things may break in master, so please don't use this in production.
[Tags](https://github.com/maximeh/leaflet.bouncemarker/tags) should be preferred for used in production.

Last stable: [v4.1.2](https://github.com/maximeh/leaflet.bouncemarker/releases/tag/v4.1.2)

# Documentation

