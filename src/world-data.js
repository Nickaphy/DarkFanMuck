export const WORLD_SIZE=768, HALF=WORLD_SIZE/2, DUNGEON_Z=2000;
export const BIOMES={
  meadow:{name:'Witchwood',difficulty:1,color:0x56634c,sky:0x687a72,fog:.023,tree:0x405b48,ambient:0xb8cec1,description:'Sheltered paths and wood goblins.'},
  forest:{name:'The Gloamwood',difficulty:2,color:0x303f37,sky:0x344c48,fog:.037,tree:0x223d33,ambient:0x9db6a2,description:'Dense trees, wolves and giant spiders.'},
  swamp:{name:'The Drowned Fen',difficulty:3,color:0x4c5137,sky:0x58634b,fog:.046,tree:0x47513a,ambient:0xaebc87,description:'Deep mire, witches and restless dead.'},
  highland:{name:'The Hollow Peaks',difficulty:3,color:0x77766b,sky:0x82908d,fog:.020,tree:0x4e5e55,ambient:0xb1c3cc,description:'Rocky ridges and skeletal warriors.'},
  ash:{name:'The Cinder Wastes',difficulty:5,color:0x463734,sky:0x5e3734,fog:.031,tree:0x302a29,ambient:0xc57959,description:'Volcanic badlands, ash knights and cinder fiends.'}
};
export function rng(seed){let state=seed>>>0;return ()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296}}
export function hashSeed(s){let n=2166136261;for(const c of String(s)){n^=c.charCodeAt(0);n=Math.imul(n,16777619)}return n>>>0}
export function makeWorld(seed){const random=rng(seed), angle=random()*Math.PI*2;
 const ids=['forest','swamp','highland','ash'];for(let i=ids.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 const centers=[{id:'meadow',x:0,z:0}];ids.forEach((id,i)=>{const a=angle+i*Math.PI/2+(random()-.5)*.28;centers.push({id,x:Math.cos(a)*255,z:Math.sin(a)*255})});
 const offset=random()*1000;const wiggle=(x,z)=>Math.sin(x*.022+offset)*Math.cos(z*.019-offset)*24+Math.sin((x+z)*.038+offset)*8;
 function biomeAt(x,z){const w=wiggle(x,z);let best=Infinity,chosen='meadow';for(const c of centers){let d=Math.hypot(x-c.x+w,z-c.z-w*.7);if(c.id==='meadow')d-=18;if(d<best){best=d;chosen=c.id}}return chosen}
 function rawTerrain(x,z){const a=Math.sin(x*.035+offset)*Math.cos(z*.032-offset),b=Math.sin((x+z)*.071+offset)*.62,c=Math.cos((x-z)*.12-offset)*.22;let h=(a*4.4+b*1.65+c*1.1)+Math.sin(x*.012-offset)*Math.cos(z*.014+offset)*4.0;const m=centers.find(p=>p.id==='highland'),v=centers.find(p=>p.id==='swamp');let mh=Math.max(0,1-Math.hypot(x-m.x,z-m.z)/180),sh=Math.max(0,1-Math.hypot(x-v.x,z-v.z)/155);return h*(1-sh*.85)+mh*mh*20}
 function terrain(x,z){let raw=rawTerrain(x,z);for (const l of landmarks){const d=Math.hypot(x-l.x,z-l.z);if(d<20&&l.type!=='volcano'){const k=1-Math.min(1,Math.max(0,(d-8)/12));raw=raw*(1-k)+rawTerrain(l.x,l.z)*k;break}}return raw}
 const landmarks=[{id:'home',type:'village',name:'Lantern’s Rest',x:0,z:-16,biome:'meadow',tier:1},{id:'first-crypt',type:'dungeon',name:'The Old Crypt',x:0,z:-45,biome:'meadow',tier:1}];
 const names={meadow:['Hollowbrook','The Moss Vault','The Hedge Witch'],forest:['Thornwatch','Rootbound Catacombs','Briarhex Hut'],swamp:['Fenward','The Sunken Sepulchre','Mire Mother’s Hut'],highland:['Stonehaven','The Bone Keep','The Cairn Witch'],ash:['','The Obsidian Citadel','']};
 function add(type,id,name,biome,tier){let candidate=null;for(let i=0;i<3500;i++){let x=Math.round((random()-.5)*(WORLD_SIZE-50)),z=Math.round((random()-.5)*(WORLD_SIZE-50));if(biomeAt(x,z)===biome&&Math.hypot(x,z)>75&&landmarks.every(l=>Math.hypot(l.x-x,l.z-z)>55)){candidate={x:Math.round(x),z:Math.round(z)};break}}if(candidate)landmarks.push({id,type,name,biome,tier,...candidate});}
 for(const c of centers){const k=c.id,t=BIOMES[k].difficulty;if(k!=='ash'&&k!=='swamp')add('village',k+'-village',names[k][0],k,t);add('dungeon',k+'-dungeon',names[k][1],k,t);if(k==='forest'||k==='swamp'||k==='meadow')add('hut',k+'-hut',names[k][2],k,t)}
 const ash=centers.find(c=>c.id==='ash');add('dungeon','ash-forge','The Black Furnace','ash',5);add('volcano','ash-mountain','The Ember Maw','ash',5);
 const roads=[{a:{x:0,z:9},b:landmarks[0]},{a:landmarks[0],b:landmarks[1]}];for(const v of landmarks.filter(l=>l.type==='village'&&l.id!=='home')){const d=landmarks.filter(l=>l.type==='dungeon'&&l.biome===v.biome).sort((a,b)=>Math.hypot(a.x-v.x,a.z-v.z)-Math.hypot(b.x-v.x,b.z-v.z))[0];if(d)roads.push({a:v,b:d})}
 function nearRoad(x,z,r=3){return roads.some(({a,b})=>{const dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a.x-t*dx,z-a.z-t*dz)<r})}
 function clear(x,z,r=0){return Math.hypot(x,z-7)>9+r&&!nearRoad(x,z,3+r)&&landmarks.every(l=>Math.hypot(l.x-x,l.z-z)>(l.type==='village'?17:l.type==='volcano'?30:l.type==='hut'?9:12)+r)}
 const pools=[];for(let i=0;i<100;i++){const x=(random()-.5)*(WORLD_SIZE-24),z=(random()-.5)*(WORLD_SIZE-24);const k=biomeAt(x,z);if((k==='swamp'||k==='ash')&&clear(x,z,9)&&pools.every(p=>Math.hypot(x-p.x,z-p.z)>20))pools.push({x,z,r:5+random()*5,type:k==='ash'?'lava':'mire'})}
 return {seed,centers,landmarks,roads,pools,biomeAt,terrain,clear,nearRoad};}
export function worldSeed(search=location.search){const value=new URLSearchParams(search).get('seed');return value!==null?(/^\d+$/.test(value)?Number(value)>>>0:hashSeed(value)):crypto.getRandomValues(new Uint32Array(1))[0]}
export function nearLandmark(data,x,z,type,r=12){return data.landmarks.find(l=>(!type||l.type===type)&&Math.hypot(x-l.x,z-l.z)<r)}
