import {test} from 'node:test';
import assert from 'node:assert/strict';
import {gear,lootTable,rollLoot} from '../src/loot.js';
import {ENEMIES} from '../src/enemies.js';
import {caveTiles,caveWalkable} from '../src/dungeon.js';
import {makeWorld,DUNGEON_Z} from '../src/world-data.js';
test('every enemy has valid individual loot rates totaling 100%',()=>{for(const [type,spec] of Object.entries(ENEMIES)){const rows=lootTable(type);assert.equal(rows.reduce((a,b)=>a+b.chance,0),100);let n=0;for(const r of rows){assert.ok(r.chance>0);if(r.key)assert.ok(gear[r.key]);const rolled=rollLoot({type,spec,elite:!!spec.boss},()=> (n+r.chance/2)/100);assert.equal(rolled.type,r.type);assert.equal(rolled.key,r.key);n+=r.chance}}});
test('all cave areas are connected; entry, boss and trader reachable',()=>{const remaining=new Set(caveTiles.map(a=>a.join(','))),queue=[[0,3]];remaining.delete('0,3');while(queue.length){const [x,z]=queue.pop();for(const [a,b] of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]])if(remaining.delete(a+','+b))queue.push([a,b])}assert.equal(remaining.size,0);for(const [x,z] of [[0,13],[0,-43],[0,-54]])assert.ok(caveWalkable(x,DUNGEON_Z+z));assert.ok(!caveWalkable(40,DUNGEON_Z))});
test('terrain is finite, deterministic and elevated in highlands',()=>{const a=makeWorld(123),b=makeWorld(123);const m=a.centers.find(v=>v.id==='highland');assert.ok(a.terrain(m.x,m.z)>10);for(const [x,z] of [[0,7],[m.x,m.z],[120,-90]])assert.equal(a.terrain(x,z),b.terrain(x,z));assert.ok(a.landmarks.length>=10)});
