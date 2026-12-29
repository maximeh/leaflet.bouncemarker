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

## Objects

<dl>
<dt><a href="#Marker">Marker</a> : <code>object</code></dt>
<dd></dd>
</dl>

## Functions

<dl>
<dt><a href="#bounce">bounce(options, endCallback)</a></dt>
<dd><p>Make a marker bounce at anytime you wish.
A call during a bounce replaces it: the new bounce starts from the
top, and the replaced bounce&#39;s callback does not run.</p>
</dd>
<dt><a href="#stopBounce">stopBounce()</a> ⇒ <code>void</code></dt>
<dd><p>Stop the animation and place the marker at its destination.</p>
</dd>
<dt><a href="#onAdd">onAdd(map)</a></dt>
<dd><p>Add a Marker to {map} and optionaly make it bounce.</p>
</dd>
<dt><a href="#onRemove">onRemove(map)</a></dt>
<dd><p>Stop any animation running and remove the Marker from {map}.</p>
</dd>
</dl>

## Typedefs

<dl>
<dt><a href="#bounceOnAddOptions">bounceOnAddOptions</a> : <code>Object</code></dt>
<dd><p>User defined options</p>
</dd>
<dt><a href="#bounceOnAddCallback">bounceOnAddCallback</a> ⇒ <code>void</code></dt>
<dd><p>Callback run at the end of the whole animation.</p>
</dd>
</dl>

<a name="Marker"></a>

## Marker : <code>object</code>
**Kind**: global namespace  
**Properties**

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| [bounceOnAdd] | <code>boolean</code> | <code>false</code> | bounce when added to the map. |
| bounceOnAddOptions | [<code>bounceOnAddOptions</code>](#bounceOnAddOptions) |  | user defined options |
| bounceOnAddCallback | [<code>bounceOnAddCallback</code>](#bounceOnAddCallback) |  | run at the end of the animation |

**Example**  
```js
new Marker([48.85, 2.35],
{
  bounceOnAdd: true,
  bounceOnAddOptions: {duration: 500, height: 100, loop: 2},
  bounceOnAddCallback: function() {console.log("done");}
}).addTo(map);
```
<a name="bounce"></a>

## bounce(options, endCallback)
Make a marker bounce at anytime you wish.
A call during a bounce replaces it: the new bounce starts from the
top, and the replaced bounce's callback does not run.

**Kind**: global function  

| Param | Type | Description |
| --- | --- | --- |
| options | [<code>bounceOnAddOptions</code>](#bounceOnAddOptions) | user defined options |
| endCallback | [<code>bounceOnAddCallback</code>](#bounceOnAddCallback) | run at end of animation |

**Example**  
```js
marker = new Marker([48.85, 2.35], {bounceOnAdd: true}).addTo(map);
marker.on('click', function() {
    marker.bounce({duration: 500, height: 100});
});
```
<a name="stopBounce"></a>

## stopBounce() ⇒ <code>void</code>
Stop the animation and place the marker at its destination.

**Kind**: global function  
<a name="onAdd"></a>

## onAdd(map)
Add a Marker to {map} and optionaly make it bounce.

**Kind**: global function  

| Param | Type | Description |
| --- | --- | --- |
| map | <code>Map</code> | Leaflet map to add the marker to |

**Example**  
```js
new Marker([48.85, 2.35],
  {
    bounceOnAdd: true,
  }).addTo(map);
```
<a name="onRemove"></a>

## onRemove(map)
Stop any animation running and remove the Marker from {map}.

**Kind**: global function  

| Param | Type | Description |
| --- | --- | --- |
| map | <code>Map</code> | Leaflet map to add the marker to |

<a name="bounceOnAddOptions"></a>

## bounceOnAddOptions : <code>Object</code>
User defined options

**Kind**: global typedef  
**Properties**

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| [bounceOnAddOptions.duration] | <code>Number</code> | <code>1000</code> | Animation's duration in ms. |
| [bounceOnAddOptions.height] | <code>Number</code> | <code>topY</code> | Height (in pixel) from which the marker is "dropped". |
| [bounceOnAddOptions.loop] | <code>Number</code> | <code>1</code> | Number of times the animation should play. -1 is a special value for infinite loop. |
| [bounceOnAddOptions.delay] | <code>Number</code> | <code>0</code> | Time in ms before the animation starts. |

<a name="bounceOnAddCallback"></a>

## bounceOnAddCallback ⇒ <code>void</code>
Callback run at the end of the whole animation.

**Kind**: global typedef  
