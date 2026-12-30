import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {webcrypto} from 'node:crypto';
import {Lobby,makeCode,validCode,normalizeCode} from '../src/lobby.js';
import {hashSeed} from '../src/world-data.js';
const peers=new Map();let serial=0;
class Connection extends EventEmitter{constructor(){super();this.open=false}send(data){const other=this.other;queueMicrotask(()=>{if(other.open)other.emit('data',structuredClone(data))})}close(){if(!this.open)return;this.open=false;this.other.open=false;this.emit('close');this.other.emit('close')}}
class FakePeer extends EventEmitter{constructor(id){super();this.id=typeof id==='string'?id:'random-'+(++serial);peers.set(this.id,this);queueMicrotask(()=>this.emit('open',this.id))}connect(id){const a=new Connection,b=new Connection;a.other=b;b.other=a;queueMicrotask(()=>{const peer=peers.get(id);if(!peer){this.emit('error',{type:'peer-unavailable'});return}peer.emit('connection',b);a.open=b.open=true;a.emit('open');b.emit('open')});return a}destroy(){peers.delete(this.id);this.destroyed=true}}
globalThis.window={Peer:FakePeer};globalThis.crypto??=webcrypto;
const wait=()=>new Promise(r=>setTimeout(r,10));
test('lobby codes normalize and determine one shared world',()=>{for(let i=0;i<100;i++){const c=makeCode();assert.equal(c.length,8);assert.ok(validCode(c));assert.equal(normalizeCode(c.toLowerCase()),c);assert.equal(hashSeed(c),hashSeed(normalizeCode(c.toLowerCase())))}});
test('host and guest handshake, exchange data, reject third guest, and reconnect',async()=>{const code='ABCD2345',seed=hashSeed(code);let hostData,guestData,reason;const host=new Lobby({code,seed,role:'host'},{message:m=>hostData=m});const guest=new Lobby({code,seed,role:'guest'},{message:m=>guestData=m});await host.start();await wait();assert.ok(host.ready);await guest.start();await wait();assert.ok(host.connected&&guest.connected);host.send({t:'snapshot',enemies:[1,2]});guest.send({t:'state',state:{x:1,z:2}});await wait();assert.equal(hostData.t,'state');assert.equal(guestData.t,'snapshot');const third=new Lobby({code,seed,role:'guest'},{failed:m=>reason=m});await third.start();await wait();assert.equal(reason,'Lobby is full.');guest.close();await wait();assert.equal(host.connected,false);const replacement=new Lobby({code,seed,role:'guest'},{});await replacement.start();await wait();assert.ok(replacement.connected&&host.connected);replacement.close();host.close();third.close()});

import * as T from 'three';
import {gear} from '../src/loot.js';
import {makeCharacter} from '../src/character.js';
import {parsePlayer} from '../src/player-state.js';
const api={mat:(color,extra)=>new T.MeshStandardMaterial({color,...extra}),mesh:(p,g,m,x,y,z,a=1,b=a,c=a)=>{const o=new T.Mesh(g,m);p.add(o);o.position.set(x,y,z);o.scale.set(a,b,c);return o},box:new T.BoxGeometry(),cone:new T.ConeGeometry(.5,1,6),cylinder:new T.CylinderGeometry(.5,.5,1,6),stone:new T.IcosahedronGeometry(.5),wood:new T.MeshStandardMaterial()};
test('both receiving players equip every transmitted weapon, keep it attached to the wrist, and animate its strike',async()=>{
 const code='EFGH2345',seed=hashSeed(code),hostAvatar=makeCharacter(api),guestAvatar=makeCharacter(api);let hostReceived,guestReceived;
 function receive(avatar,msg){const state=parsePlayer(msg.state,[]);if(!state)return null;avatar.equip(state.weapon,state.armor);avatar.g.rotation.y=Math.PI+state.yaw;avatar.pose(state.attack/.46);avatar.g.updateMatrixWorld(true);return state}
 const host=new Lobby({code,seed,role:'host'},{message:m=>hostReceived=receive(hostAvatar,m)}),guest=new Lobby({code,seed,role:'guest'},{message:m=>guestReceived=receive(guestAvatar,m)});
 await host.start();await wait();await guest.start();await wait();
 try{let i=0;for(const [weapon,item] of Object.entries(gear).filter(([,v])=>v.damage)){const state={x:1,z:2,yaw:i*.52,hp:100,zone:'woods',active:true,weapon,armor:'mail',attack:.23,swingId:++i};host.send({t:'state',state});guest.send({t:'state',state});await wait();for(const [avatar,received] of [[hostAvatar,hostReceived],[guestAvatar,guestReceived]]){assert.equal(received.weapon,weapon);assert.equal(received.swingId,i);assert.equal(avatar.hand.userData.gear,weapon);assert.equal(avatar.hand.parent,avatar.wrist);assert.ok(avatar.hand.children.length>5);const wrist=avatar.wrist.getWorldPosition(new T.Vector3()),grip=avatar.hand.localToWorld(new T.Vector3(0,item.kind==='sword'?-.08:-.18,0));assert.ok(wrist.distanceTo(grip)<.04,weapon+' grip');const attackMatrix=avatar.hand.matrixWorld.clone();avatar.pose(0);avatar.g.updateMatrixWorld(true);assert.ok(!attackMatrix.equals(avatar.hand.matrixWorld));const bounds=new T.Box3().setFromObject(avatar.hand);assert.ok(bounds.max.y-bounds.min.y>.8,weapon);const camera=new T.PerspectiveCamera(73,16/9,.08,65);for(const angle of [0,Math.PI/2,Math.PI,Math.PI*1.5]){camera.position.set(Math.sin(angle)*4,1.62,Math.cos(angle)*4);camera.lookAt(0,1.1,0);camera.updateMatrixWorld(true);const center=bounds.getCenter(new T.Vector3()).project(camera);assert.ok(Math.abs(center.x)<1&&Math.abs(center.y)<1&&Math.abs(center.z)<1,weapon+' within camera view')}}}
 assert.equal(parsePlayer({x:1,z:2,yaw:0,hp:100,zone:'woods',weapon:'bogus'},[]),null);
 }finally{guest.close();host.close()}
});
