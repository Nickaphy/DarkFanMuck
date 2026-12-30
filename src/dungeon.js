import { DUNGEON_Z } from './world-data.js';
// A connected set of chambers, corridors, a side shrine and a final sanctum.
export const rooms=[[-2,2,2,4],[-1,1,-1,1],[-3,3,-4,-2],[-5,-4,-4,-2],[4,5,-4,-2],[-1,1,-7,-5],[-4,4,-12,-8],[-1,1,-14,-13]];
const tiles=new Set();for(const [x0,x1,z0,z1] of rooms)for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)tiles.add(x+','+z);
const has=(x,z)=>tiles.has(x+','+z);
export function caveWalkable(x,z){const zz=z-DUNGEON_Z;return [[-.56,-.56],[-.56,.56],[.56,-.56],[.56,.56]].every(([dx,dz])=>has(Math.floor((x+dx+2)/4),Math.floor((zz+dz+2)/4)))}
export const caveTiles=Array.from(tiles,v=>v.split(',').map(Number));
export function buildCave(crypt,api){const {mesh,mat,box,cone,cylinder,stone,rock,torch,solid,rnd}=api;const cf=mat(0x44483f),wall=mat(0x51534c),dark=mat(0x282e2e),ore=mat(0x7db3a3,{emissive:0x397d75,emissiveIntensity:.65}),gold=mat(0x83735a);for(const [x,z] of caveTiles){const a=x*4,b=z*4;mesh(crypt,box,cf,a,-.18,b,4,.32,4,false);mesh(crypt,box,dark,a,5.2,b,4,.5,4,false);for(const [dx,dz] of [[-1,0],[1,0],[0,-1],[0,1]])if(!has(x+dx,z+dz)){mesh(crypt,box,wall,a+dx*2,2.4,b+dz*2,dx?.50:4.15,5,dz?.50:4.15);for(let i=0;i<2;i++){const t=(i-.5)*1.8;mesh(crypt,stone,rock,a+dx*1.82+(dz?t:0),2.1+rnd()*1.4,b+dz*1.82+(dx?t:0),.55+rnd()*.55,1.3+rnd()*.8,.55+rnd()*.5,false)}}if((x+z)%4===0)mesh(crypt,cone,rock,a,4.35,b,.48,1.4,.48).rotation.z=Math.PI;}
for(const [x,z] of [[-6,13],[6,13],[-5,-8],[5,-8],[-18,-12],[18,-12],[-4,-23],[4,-23],[-12,-39],[12,-39],[-8,-49],[8,-49],[4,-54]]){torch(crypt,x,0,z,24)}
for(const [x,z] of [[-8,-10],[8,-10],[-12,-15],[12,-15],[-10,-37],[10,-37],[-10,-46],[10,-46]]){mesh(crypt,cylinder,wall,x,2.5,z,.55,5,.55);solid(x,DUNGEON_Z+z,.55,'crypt');mesh(crypt,box,gold,x,.22,z,1.5,.4,1.5)}
for(const [x,z] of [[-17,-14],[17,-14],[-13,-43],[13,-43]]){for(let i=0;i<5;i++){const a=x+(rnd()-.5)*2,b=z+(rnd()-.5)*2;mesh(crypt,cone,ore,a,.55,b,.23,.7+rnd(),.35).rotation.z=(rnd()-.5)*.8}}
mesh(crypt,box,gold,0,.4,-48,3,.8,1.8);mesh(crypt,stone,ore,0,1.2,-48,.42,.65,.42);solid(0,DUNGEON_Z-48,1.1,'crypt');
// Lantern-lit merchant stall at the end of the dungeon.
mesh(crypt,box,gold,0,.6,-56,3,1.2,.7);mesh(crypt,box,wall,0,2.6,-57,3.8,.24,1.5);for(const a of [-1,1])mesh(crypt,cylinder,gold,a*1.6,1.5,-56,.10,2.8,.10);mesh(crypt,box,dark,0,1.3,-57,.65,.9,.42);mesh(crypt,stone,gold,0,1.95,-57,.30);solid(0,DUNGEON_Z-56,.55,'crypt');return {cf,wall,dark};}
