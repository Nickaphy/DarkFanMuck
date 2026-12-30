import {gear} from './loot.js';
import {HALF} from './world-data.js';
import {caveWalkable} from './dungeon.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function parsePlayer(v,landmarks){if(!v||typeof v!=='object'||![v.x,v.z,v.yaw,v.hp].every(Number.isFinite)||!gear[v.weapon]?.damage)return null;const allowed=v.zone==='woods'||landmarks.some(l=>l.type==='dungeon'&&l.id===v.zone);if(!allowed)return null;if(v.zone==='woods'&&(Math.abs(v.x)>HALF||Math.abs(v.z)>HALF)||v.zone!=='woods'&&!caveWalkable(v.x,v.z))return null;return {x:v.x,z:v.z,yaw:v.yaw,hp:clamp(v.hp,0,100),zone:v.zone,active:v.active===true,weapon:v.weapon,armor:gear[v.armor]?.defense!==undefined?v.armor:'coat',jump:clamp(Number(v.jump)||0,0,1.5),bonus:clamp(Number(v.bonus)||0,0,.1),attack:clamp(Number(v.attack)||0,0,.46),swingId:Number.isSafeInteger(v.swingId)&&v.swingId>=0?v.swingId:0}}
