// Percentages here are the exact chances shown in the field guide.
export const gear={
 rusty:{name:'Rusty blade',damage:26,kind:'sword',rarity:'common'},
 cleaver:{name:'Goblin cleaver',damage:37,kind:'axe',rarity:'common'},
 fang:{name:'Wolf-fang axe',damage:43,kind:'axe',rarity:'rare'},
 thorn:{name:'Thorn maul',damage:48,kind:'morningstar',rarity:'rare'},
 bone:{name:'Bonebreaker',damage:53,kind:'morningstar',rarity:'rare'},
 moon:{name:'Moonsteel blade',damage:58,kind:'sword',rarity:'rare'},
 hex:{name:'Hexwood axe',damage:61,kind:'axe',rarity:'rare'},
 ember:{name:'Emberforged sword',damage:70,kind:'sword',rarity:'rare'},
 ash:{name:'Ashen Oath',damage:82,kind:'sword',rarity:'epic'},
 doom:{name:'Doomspike',damage:94,kind:'morningstar',rarity:'epic'},
 tyrant:{name:'Tyrant’s executioner',damage:112,kind:'axe',rarity:'epic'},
 coat:{name:'Worn coat',defense:0,rarity:'common'},hide:{name:'Goblin hide',defense:4,rarity:'common'},mail:{name:'Gravewarden mail',defense:9,rarity:'rare'},cinderplate:{name:'Cinderplate armor',defense:17,rarity:'epic'},
}
const unique={goblin:[['cleaver',18],['hide',10]],wolf:[['fang',7],['hide',12]],spider:[['thorn',6],['hide',10]],skeleton:[['bone',8],['mail',5]],wraith:[['moon',6],['mail',5]],witch:[['hex',7],['moon',3]],knight:[['ember',7],['ash',1.5],['mail',8]],fiend:[['doom',2],['ember',9],['cinderplate',2]],warden:[['bone',24],['mail',17],['ash',2]],lich:[['moon',24],['doom',5],['ash',5],['mail',12]],duskstag:[['fang',25],['hex',10],['ash',4],['mail',8]],bellguard:[['bone',20],['doom',8],['cinderplate',8],['ash',5]],widow:[['thorn',25],['moon',12],['doom',5]],revenant:[['ember',20],['tyrant',4],['cinderplate',10],['ash',7]],tyrant:[['tyrant',5],['doom',12],['cinderplate',15],['ash',9]]};
export function lootTable(type){const rows=unique[type].map(([key,chance])=>({type:'gear',key,rarity:gear[key].rarity,chance}));rows.push({type:'tonic',rarity:'common',chance:19},{type:'ration',rarity:'common',chance:15});rows.push({type:'coins',rarity:'common',chance:100-rows.reduce((n,r)=>n+r.chance,0)});return rows}
export function rollLoot(e,random=Math.random){let r=random()*100;for(const {chance,...item} of lootTable(e.type)){r-=chance;if(r<0)return item.type==='coins'?{...item,amount:e.elite?20+e.spec.rank*3:4+e.spec.rank}:item}return {type:'coins',rarity:'common',amount:4}}
