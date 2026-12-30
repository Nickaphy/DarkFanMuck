// Local-only rendering preferences; never transmitted to the lobby.
export const GRAPHICS = Object.freeze({
 high:     {label:'High',resolution:1.6,shadows:true,shadowSize:1024,far:170,lights:7,particles:1,decorations:true,plants:true,fps:0},
 balanced: {label:'Balanced',resolution:1,shadows:true,shadowSize:512,far:115,lights:4,particles:.5,decorations:true,plants:true,fps:60},
 low:      {label:'Low',resolution:.8,shadows:false,shadowSize:512,far:85,lights:2,particles:.25,decorations:false,plants:false,fps:45},
 potato:   {label:'Performance',resolution:.6,shadows:false,shadowSize:512,far:65,lights:1,particles:0,decorations:false,plants:false,fps:30},
});
export const graphicsPreset=key=>Object.hasOwn(GRAPHICS,key)?key:'high';
export function readGraphics(storage){try{return graphicsPreset(storage.getItem('goblinmuck.graphics'))}catch{return 'high'}}
export function saveGraphics(storage,key){try{storage.setItem('goblinmuck.graphics',graphicsPreset(key))}catch{}}
export function renderPixelRatio(preset,dpr){return Math.min(dpr||1,preset.resolution)}
