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
