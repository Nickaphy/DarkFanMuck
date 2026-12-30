// Each weapon has its own timing, silhouette, element and optional special strike.
export const traits={
 rusty:{style:'worn iron',element:'iron',color:0xb0a38b,time:.46,stamina:7,proc:0,bonus:0,description:'A light, plain iron strike.'},
 cleaver:{style:'notched butcher blade',element:'blood',color:0xb56348,time:.56,stamina:8,proc:.16,bonus:.15,description:'16% chance of a brutal 15% damage bonus.'},
 fang:{style:'bone and leather hatchet',element:'fang',color:0xe6d6a4,time:.42,stamina:6,proc:.18,bonus:.12,description:'Fast swings; 18% chance of a 12% damage bonus.'},
 thorn:{style:'thorn-wrapped mace',element:'venom',color:0x86bd57,time:.57,stamina:8,proc:.25,bonus:.15,slow:.8,description:'25% chance of venom: +15% damage and slows the target.'},
 bone:{style:'skull-headed war mace',element:'bone',color:0xe8dec5,time:.64,stamina:9,proc:.25,bonus:.18,slow:.4,description:'25% chance of a crushing stagger with +18% damage.'},
 moon:{style:'crescent moon blade',element:'frost',color:0x9de8ff,time:.41,stamina:6,proc:.25,bonus:.18,slow:1.6,description:'25% chance of frost: +18% damage and a brief slow.'},
 hex:{style:'witchwood sickle axe',element:'hex',color:0x8ac96b,time:.53,stamina:7,proc:.24,bonus:.28,description:'24% chance of a dark hex for +28% damage.'},
 ember:{style:'cracked volcanic sword',element:'fire',color:0xff7b30,time:.50,stamina:8,proc:.25,bonus:.30,description:'25% chance of an explosive ember strike for +30% damage.'},
 ash:{style:'rune-etched lightning greatsword',element:'lightning',color:0x8dafff,time:.52,stamina:8,proc:.30,bonus:.30,slow:.7,description:'30% chance of lightning: +30% damage and brief stagger.'},
 doom:{style:'floating void-star mace',element:'void',color:0xb579fa,time:.62,stamina:9,proc:.30,bonus:.32,slow:1.1,description:'30% chance of a void burst: +32% damage and slow.'},
 tyrant:{style:'infernal twin-headed executioner',element:'inferno',color:0xff4933,time:.66,stamina:10,proc:.35,bonus:.35,description:'35% chance of an infernal cleave for +35% damage.'}
};
export const traitFor=k=>traits[k]??traits.rusty;
