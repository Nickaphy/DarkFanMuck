import {test} from 'node:test';
import assert from 'node:assert/strict';
import {gear,lootTable,rollLoot} from '../src/loot.js';
import {ENEMIES} from '../src/enemies.js';
import {caveTiles,caveWalkable} from '../src/dungeon.js';
import {makeWorld,DUNGEON_Z} from '../src/world-data.js';
test('every enemy has valid individual loot rates totaling 100%',()=>{for(const [type,spec] of Object.entries(ENEMIES)){const rows=lootTable(type);assert.equal(rows.reduce((a,b)=>a+b.chance,0),100);let n=0;for(const r of rows){assert.ok(r.chance>0);if(r.key)assert.ok(gear[r.key]);const rolled=rollLoot({type,spec,elite:!!spec.boss},()=> (n+r.chance/2)/100);assert.equal(rolled.type,r.type);assert.equal(rolled.key,r.key);n+=r.chance}}});
test('all cave areas are connected; entry, boss and trader reachable',()=>{const remaining=new Set(caveTiles.map(a=>a.join(','))),queue=[[0,3]];remaining.delete('0,3');while(queue.length){const [x,z]=queue.pop();for(const [a,b] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]])if(remaining.delete(a+','+b))queue.push([a,b])}assert.equal(remaining.size,0);for(const [x,z] of [[0,13],[0,-43],[0,-54]])assert.ok(caveWalkable(x,DUNGEON_Z+z));assert.ok(!caveWalkable(40,DUNGEON_Z))});
test('terrain is finite, deterministic and elevated in highlands',()=>{const a=makeWorld(123),b=makeWorld(123);const m=a.centers.find(v=>v.id==='highland');assert.ok(a.terrain(m.x,m.z)>10);for(const [x,z] of [[0,7],[m.x,m.z],[120,-90]])assert.equal(a.terrain(x,z),b.terrain(x,z));assert.ok(a.landmarks.length>=10)});
import {chestRoll,chestPrice,upgradeTotal,huntNight,sortGear} from '../src/progression.js';
test('power-up chest is paid, personal, escalating and capped',()=>{const p={coins:99,chests:0,upgrades:{}};assert.equal(chestRoll(p),null);p.coins=100;assert.equal(chestRoll(p,()=>0).key,'speed');assert.equal(p.coins,0);assert.equal(chestPrice(p.chests),135);assert.equal(upgradeTotal(p,'speed'),.005);p.coins=1000000;for(let i=0;i<200;i++)chestRoll(p,()=>0);for(const k of ['speed','damage','recovery','guard'])assert.equal(upgradeTotal(p,k),.1);assert.equal(chestRoll(p),null)});
test('hunts trigger every second night, never during the day',()=>{assert.equal(huntNight(36),null);assert.equal(huntNight(324),1);assert.equal(huntNight(430),1);assert.equal(huntNight(432),null);assert.equal(huntNight(612),null);assert.equal(huntNight(900),3)});
test('spare gear sorts by rarity then damage',()=>{assert.deepEqual(sortGear(['rusty','moon','ash','ember','cleaver'],gear),['ash','ember','moon','cleaver','rusty'])});
import * as T from 'three';
import {traits} from '../src/weapon-traits.js';
import {weaponModel} from '../src/weapons.js';
test('every weapon has a distinct finite model and bounded combat profile',()=>{
 const api={mat:(color,extra)=>new T.MeshStandardMaterial({color,...extra}),mesh:(p,g,m,x,y,z,a=1,b=a,c=a)=>{const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.scale.set(a,b,c);return o},box:new T.BoxGeometry(),cone:new T.ConeGeometry(.5,1,6),cylinder:new T.CylinderGeometry(.5,.5,1,6),stone:new T.IcosahedronGeometry(.5),wood:new T.MeshStandardMaterial()};
 const signatures=new Set();
 for(const [key,item] of Object.entries(gear).filter(([,v])=>v.damage)){const t=traits[key];assert.ok(t.time>=.4&&t.time<=.7&&t.proc>=0&&t.proc<=.35&&t.bonus<=.35);const model=new T.Group();weaponModel(model,key,api);assert.ok(model.children.length>5);const bounds=new T.Box3().setFromObject(model);assert.ok(bounds.max.y>0.8);assert.ok(Number.isFinite(bounds.max.x));const signature=JSON.stringify(model.children.map(o=>[o.geometry.attributes.position.count,o.position.toArray(),o.scale.toArray()]));assert.ok(!signatures.has(signature),key);signatures.add(signature)}
});
import {GRAPHICS,graphicsPreset,readGraphics,saveGraphics,renderPixelRatio} from '../src/graphics.js';
test('graphics presets progressively reduce rendering demand and persist locally',()=>{
 const values=Object.values(GRAPHICS);for(let i=1;i<values.length;i++){assert.ok(values[i].resolution<values[i-1].resolution);assert.ok(values[i].far<values[i-1].far);assert.ok(values[i].lights<values[i-1].lights);assert.ok(values[i].particles<values[i-1].particles)}assert.equal(GRAPHICS.potato.shadows,false);assert.equal(GRAPHICS.potato.fps,30);assert.equal(renderPixelRatio(GRAPHICS.potato,2),.6);assert.equal(graphicsPreset('__proto__'),'high');const valuesMap=new Map(),storage={getItem:k=>valuesMap.get(k),setItem:(k,v)=>valuesMap.set(k,v)};saveGraphics(storage,'low');assert.equal(readGraphics(storage),'low');assert.equal(readGraphics(null),'high')
});
