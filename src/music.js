// A real audio asset can be added as src/assets/atmosphere.mp3, .ogg or .wav.
// Vite places it in the production bundle automatically. Nothing is selected by players.
const files=import.meta.glob('./assets/atmosphere.{mp3,ogg,wav}',{eager:true,query:'?url',import:'default'});const url=Object.values(files)[0];let player=null;let muted=false;export const soundtrackAvailable=!!url;
export function startSoundtrack(){if(!url)return;player??=new Audio(url);player.loop=true;player.volume=.22;player.muted=muted;player.play().catch(()=>{})}
export function pauseSoundtrack(){player?.pause()}
export function toggleSoundtrack(){muted=!muted;if(player)player.muted=muted;return muted}
