import * as T from 'three';
export const ENEMIES={
 goblin:{name:'Wood Goblin',hp:70,damage:14,speed:2.1,wind:.55,range:2.0,scale:1,rank:1,color:0x687746},
 wolf:{name:'Gloam Wolf',hp:58,damage:13,speed:4.1,wind:.32,range:1.9,scale:1,rank:2,color:0x545e5d},
 spider:{name:'Briar Spider',hp:90,damage:19,speed:2.8,wind:.45,range:2.2,scale:1,rank:2,color:0x383036},
 skeleton:{name:'Bone Sentinel',hp:110,damage:21,speed:2.0,wind:.62,range:2.5,scale:1.1,rank:3,color:0xc2bca4},
 wraith:{name:'Fen Wraith',hp:105,damage:18,speed:1.6,wind:.85,range:8,scale:1.15,rank:3,color:0x73a288,ranged:true},
 witch:{name:'Mire Hexer',hp:130,damage:23,speed:1.8,wind:.9,range:9,scale:1.2,rank:3,color:0x8e9f64,ranged:true},
 knight:{name:'Ashen Knight',hp:180,damage:30,speed:2.1,wind:.7,range:2.6,scale:1.25,rank:5,color:0x4c454c},
 fiend:{name:'Cinder Fiend',hp:235,damage:38,speed:1.75,wind:1.05,range:3.0,scale:1.65,rank:5,color:0x674137},
 warden:{name:'Gravewarden',hp:155,damage:22,speed:1.65,wind:.75,range:2.4,scale:1.32,rank:3,color:0x877b53,boss:true},
 lich:{name:'The Hollow King',hp:285,damage:28,speed:1.6,wind:1.0,range:9,scale:1.45,rank:4,color:0xa7c2d1,ranged:true,boss:true},
 duskstag:{name:'The Dusk Stag',hp:230,damage:27,speed:5.0,wind:.56,range:2.7,scale:1.75,rank:4,color:0x53624d,boss:true,hunter:true,form:'wolf'},
 bellguard:{name:'The Bell Keeper',hp:330,damage:34,speed:3.7,wind:.8,range:3.0,scale:1.9,rank:5,color:0x716054,boss:true,hunter:true,form:'warden'},
 widow:{name:'The Pale Widow',hp:250,damage:28,speed:4.7,wind:.48,range:2.9,scale:1.8,rank:4,color:0x9a8f83,boss:true,hunter:true,form:'spider'},
 revenant:{name:'The Red Revenant',hp:380,damage:38,speed:4.1,wind:.7,range:3.1,scale:1.85,rank:5,color:0xa34132,boss:true,hunter:true,form:'fiend'},
 tyrant:{name:'Cinder Tyrant',hp:420,damage:45,speed:1.9,wind:1.08,range:3.4,scale:1.9,rank:6,color:0x874238,boss:true}
};
export const REGION_ENEMIES={meadow:['goblin'],forest:['goblin','wolf','spider'],swamp:['spider','wraith','witch'],highland:['wolf','skeleton','skeleton'],ash:['knight','fiend','knight']};
export function enemyModel(type,api){const {mat,mesh,box,cone,cylinder,stone,wood}=api,spec=ENEMIES[type],g=new T.Group();g.scale.setScalar(spec.scale);const original=type;type=spec.form??type;const skin=mat(spec.color),dark=mat(type==='knight'||type==='tyrant'?0x302b31:0x443b38),bone=mat(0xc9c3aa),eye=mat(type==='ash'||['fiend','tyrant','knight'].includes(type)?0xff642a:0xcbea8f,{emissive:['fiend','tyrant','knight'].includes(type)?0xff3510:0xb5dc51,emissiveIntensity:1.5});
 const part=(geo,m,x,y,z,sx,sy=sx,sz=sx)=>mesh(g,geo,m,x,y,z,sx,sy,sz);const eyes=(x,y,z)=>{for(let a of [-1,1])part(stone,eye,a*x,y,z,.055,.048,.045)};
 if(type==='wolf'){part(box,skin,0,.68,0,.48,.5,1.24);part(stone,skin,0,.86,.72,.35,.32,.4);part(box,skin,0,.77,1.02,.29,.2,.3);for(const a of [-1,1]){part(cone,skin,a*.18,1.17,.73,.11,.31,.11);for(const z of [-.42,.45])part(box,dark,a*.17,.25,z,.13,.5,.13)}part(cone,skin,0,.77,-.88,.16,.65,.16).rotation.x=-1.05;eyes(.12,.91,.98);if(original==='duskstag')for(const a of [-1,1]){part(cone,bone,a*.27,1.52,.72,.10,.9,.10).rotation.z=-a*.4;part(cone,bone,a*.49,1.7,.73,.08,.56,.08).rotation.z=-a*.7}return g}
 if(type==='spider'){part(stone,skin,0,.44,-.25,.67,.53,.73);part(stone,dark,0,.37,.45,.43,.38,.43);for(const a of [-1,1])for(let i=0;i<4;i++){const z=-.55+i*.35;let o=part(cylinder,skin,a*.65,.47,z,.075,.88,.075);o.rotation.z=a*1.12;let l=part(cylinder,skin,a*1.04,.27,z+.11,.065,.63,.065);l.rotation.z=-a*.4;}eyes(.17,.48,.77);return g}
 if(type==='wraith'||type==='lich'){const ghost=mat(spec.color,{transparent:true,opacity:.83,emissive:spec.color,emissiveIntensity:.23});part(cone,dark,0,.7,0,.55,1.6,.48);part(stone,ghost,0,1.54,0,.34,.39,.33);for(const a of [-1,1]){part(cone,ghost,a*.58,.97,0,.19,.75,.19).rotation.z=a*.7;part(stone,eye,a*.12,1.57,.28,.05)}part(stone,ghost,0,.15,0,.34,.43,.34);if(type==='lich')for(const a of [-1,0,1])part(cone,bone,a*.23,1.98,0,.065,.4,.065);return g}
 if(type==='skeleton'){part(box,bone,0,.85,0,.13,.83,.15);for(let i=0;i<4;i++)part(box,bone,0,.74+i*.14,0,.55,.08,.28);part(stone,bone,0,1.48,0,.32,.35,.3);for(const a of [-1,1]){part(box,bone,a*.23,.3,0,.12,.63,.13);part(box,bone,a*.43,.9,0,.12,.66,.13)}eyes(.13,1.53,.28);part(box,mat(0x9ca5a3),.51,.9,.16,.10,.9,.05);return g}
 const heavy=['knight','fiend','tyrant','warden'].includes(type);part(box,dark,0,.84,0,heavy?.88:.66,.81,.49);part(stone,skin,0,1.48,0,.37,.38,.32);for(const a of [-1,1]){if(heavy){part(stone,skin,a*.55,1.13,0,.32,.25,.3);part(cone,type==='knight'?dark:bone,a*.28,1.88,0,.14,.42,.14).rotation.z=-a*.35;}else if(type==='goblin')part(cone,skin,a*.4,1.49,0,.17,.5,.16).rotation.z=-a*Math.PI/2;part(box,dark,a*.2,.28,0,.24,.56,.27);part(box,skin,a*.52,.83,.05,.22,.59,.22);}eyes(.14,1.51,.28);if(type==='witch'){part(cone,dark,0,2.0,0,.39,.8,.39);part(cylinder,dark,0,1.75,0,.49,.06,.49);part(cylinder,wood,.6,.85,.1,.057,1.6,.057);part(stone,eye,.6,1.65,.1,.16)}else{part(box,wood,.63,.67,.26,.13,.69,.13).rotation.z=-.42;part(stone,heavy?dark:skin,.78,1.02,.26,.25,.35,.25)}return g;}
