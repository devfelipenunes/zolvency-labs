import {BufferGeometry} from 'three';
import {TextGeometry} from 'three/addons/geometries/TextGeometry.js';
// Per synchronous prebuild, keyed by font identity and exact geometry parameters.
// Each consumer receives independent attribute storage; immutable templates never enter the scene.
export function createGlyphTemplateCache(factory=(char,options)=>new TextGeometry(char,options)){
 const fonts=new Map();let hits=0,misses=0,closed=false;
 return {take(char,options){if(closed)throw Error('glyph cache disposed');const {font,...params}=options;let entries=fonts.get(font);if(!entries){entries=new Map();fonts.set(font,entries);}const key=JSON.stringify([char,params]);let template=entries.get(key);if(!template){template=factory(char,options);entries.set(key,template);misses++;}else hits++;return new BufferGeometry().copy(template);},
 stats(){return {hits,misses}},dispose(){if(closed)return;closed=true;for(const entries of fonts.values())for(const template of entries.values())template.dispose();fonts.clear();}};
}
