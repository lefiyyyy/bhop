(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();const vn={title:"Bunny Hop",version:"1.0.0",saveKey:"airstrafe_save_v1",rewardedAds:!1,midgameAds:!0,useDataModule:!0,physicsHz:100},kh=new Set,ue={env:"disabled",inited:!1,adsDisabled:!1,adPlaying:!1,_gameplay:!1,_loading:!1,settings:{muteAudio:!1,disableChat:!1},systemInfo:null,hasAdblock:!1,get api(){return window.CrazyGames&&window.CrazyGames.SDK},get ok(){return this.inited&&(this.env==="crazygames"||this.env==="local")},async init(){const i=this.api;if(!i){console.info("[SDK] CrazyGames SDK not present, running standalone");return}try{await Promise.race([i.init(),new Promise((t,e)=>setTimeout(()=>e(new Error("SDK init timeout")),6e3))]),this.env=i.environment,this.inited=!0}catch(t){console.warn("[SDK] init failed",t);return}if(this.ok){try{this.settings={...this.settings,...i.game.settings||{}},i.game.addSettingsChangeListener(t=>{this.settings={...this.settings,...t},kh.forEach(e=>e(this.settings))})}catch{}try{this.systemInfo=i.user.systemInfo||null}catch{}try{i.ad.hasAdblock().then(t=>{this.hasAdblock=!!t}).catch(()=>{})}catch{}}},onSettings(i){kh.add(i)},deviceType(){const i=this.systemInfo&&this.systemInfo.device&&this.systemInfo.device.type;if(i)return i;const t=navigator.userAgent||"";return/iPad|Tablet/i.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1&&!matchMedia("(pointer:fine)").matches?"tablet":/Android|iPhone|iPod|Mobile|IEMobile|Opera Mini/i.test(t)?"mobile":"desktop"},locale(){return this.systemInfo&&this.systemInfo.locale||navigator.language||"en-US"},loadingStart(){if(!(!this.ok||this._loading)){this._loading=!0;try{this.api.game.loadingStart()}catch{}}},loadingStop(){if(!(!this.ok||!this._loading)){this._loading=!1;try{this.api.game.loadingStop()}catch{}}},gameplayStart(){if(!this._gameplay&&(this._gameplay=!0,!!this.ok))try{this.api.game.gameplayStart()}catch{}},gameplayStop(){if(this._gameplay&&(this._gameplay=!1,!!this.ok))try{this.api.game.gameplayStop()}catch{}},happytime(){if(this.ok)try{this.api.game.happytime()}catch{}},rewardedAvailable(){return vn.rewardedAds},requestAd(i,t={}){return new Promise(e=>{if(!this.ok||this.adPlaying||i==="rewarded"&&!this.rewardedAvailable()){e(!1);return}let s=!1;const n=a=>{s||(s=!0,this.adPlaying&&(this.adPlaying=!1,t.onEnd&&t.onEnd()),e(a))};try{this.api.ad.requestAd(i,{adStarted:()=>{this.adPlaying=!0,t.onStart&&t.onStart()},adFinished:()=>n(!0),adError:a=>{a&&a.code==="adsDisabled"&&(this.adsDisabled=!0),n(!1)}})}catch{n(!1)}})},getItem(i){if(this.ok&&vn.useDataModule)try{return this.api.data.getItem(i)}catch{}try{return localStorage.getItem(i)}catch{return null}},setItem(i,t){let e=!1;if(this.ok&&vn.useDataModule)try{this.api.data.setItem(i,t),e=!0}catch{}try{localStorage.setItem(i,t),e=!0}catch{}return e},async getUser(){if(!this.ok)return null;try{return this.api.user.isUserAccountAvailable?await this.api.user.getUser():null}catch{return null}}};function Ts(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ya(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}class Zi{constructor(t){this.next=Ts(typeof t=="string"?ya(t):t)}float(t=0,e=1){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.float(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}range(t){return Array.isArray(t)?this.float(t[0],t[1]):t}}function $i(i=new Date){const t=i.getFullYear(),e=String(i.getMonth()+1).padStart(2,"0"),s=String(i.getDate()).padStart(2,"0");return`${t}-${e}-${s}`}function op(i,t){const e=new Date(i+"T00:00:00"),s=new Date(t+"T00:00:00");return Math.round((s-e)/864e5)}function qe(i,t=!0){if(i==null||!isFinite(i))return"--:--.---";const e=i<0;i=Math.abs(i);const s=Math.floor(i/6e4),n=Math.floor(i%6e4/1e3),a=Math.floor(i%1e3),r=`${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`+(t?`.${String(a).padStart(3,"0")}`:"");return(e?"-":"")+r}function Re(i,t,e){return i<t?t:i>e?e:i}function lp(i,t,e){return i+(t-i)*e}function Ws(i,t,e,s){return lp(i,t,1-Math.exp(-e*s))}function _e(i){return Math.round(i).toLocaleString("en-US")}const Ed={sensitivity:1.6,fov:100,viewmodelFov:68,invertY:!1,autoHop:!0,quality:"auto",master:.8,music:.45,sfx:.85,showKeys:!0,showSpeedLines:!0,speedFov:!0,viewRoll:!0,viewBob:!0,crosshair:"cross",crosshairColor:"#7CFFB2",touchControls:"auto",autoStrafeTouch:!0,airControl:!0,touchSensitivity:1,showGhost:!0,hudScale:1,fpsCounter:!1};function gr(){return{v:1,created:Date.now(),coins:250,xp:0,level:1,tutorialDone:!1,settings:{...Ed},maps:{},inventory:[{uid:"starter_knife",item:"tactical:factory",jumps:0,isNew:!1,t:Date.now()},{uid:"starter_gloves",item:"gloves:factory",jumps:0,isNew:!1,t:Date.now()}],equipped:{knife:"starter_knife",gloves:"starter_gloves"},stats:{jumps:0,distance:0,playtime:0,maxSpeed:0,finishes:0,cratesOpened:0,perfectJumps:0,fails:0,coresFound:0,surfDistance:0},missions:{day:"",list:[],rerolled:!1},achievements:{},streak:{last:"",count:0,claimedDay:""},endless:{best:0,runs:0},daily:{day:"",best:null,rewarded:!1},freeCrateAt:0,lastSession:$i(),uidCounter:1}}function Ad(i,t){if(t==null)return i;if(typeof i!="object"||Array.isArray(i)||i===null)return t;const e={...i};for(const s of Object.keys(t))e[s]=s in i?Ad(i[s],t[s]):t[s];return e}class cp{constructor(){this.data=gr(),this._timer=null,this.listeners=new Set}load(){let t=null;try{t=ue.getItem(vn.saveKey)}catch{t=null}if(t)try{const e=JSON.parse(t);this.data=Ad(gr(),e)}catch(e){console.warn("save parse failed, starting fresh",e),this.data=gr()}return this.data}save(t=!1){clearTimeout(this._timer);const e=()=>{try{ue.setItem(vn.saveKey,JSON.stringify(this.data))}catch(s){console.warn("save failed",s)}};t?e():this._timer=setTimeout(e,400),this.listeners.forEach(s=>s(this.data))}onChange(t){this.listeners.add(t)}get s(){return this.data.settings}mapRecord(t){return this.data.maps[t]||(this.data.maps[t]={best:null,medal:0,completions:0,cores:[],ghost:null,splits:null}),this.data.maps[t]}newUid(){return"i"+Date.now().toString(36)+(this.data.uidCounter++).toString(36)}reset(){this.data=gr(),this.save(!0)}}const et=new cp,hp=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Backspace"]);class up{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseButtons=0,this.mousePressed=new Set,this.locked=!1,this.enabled=!0,this.lockListeners=new Set,this.keyLabels={KeyW:"W",KeyA:"A",KeyS:"S",KeyD:"D"},this.lastLockExit=0,this.wantLock=!1,this.touch={active:!1,moveX:0,moveY:0,lookDX:0,lookDY:0,jump:!1,jumpPressed:!1},window.addEventListener("keydown",e=>{hp.has(e.code)&&e.preventDefault();const s=e.target&&e.target.tagName||"";s==="INPUT"||s==="SELECT"||s==="TEXTAREA"||(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code))},{capture:!0}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)},{capture:!0}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons=0}),window.addEventListener("mousemove",e=>{this.locked&&(Math.abs(e.movementX)>600||Math.abs(e.movementY)>600||(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY))}),window.addEventListener("mousedown",e=>{this.locked&&(this.mouseButtons|=1<<e.button,this.mousePressed.add(e.button))}),window.addEventListener("mouseup",e=>{this.mouseButtons&=~(1<<e.button)}),this.wheelJumpTicks=0,window.addEventListener("wheel",e=>{(this.locked||e.target===t)&&e.preventDefault(),this.locked&&Math.abs(e.deltaY)>0&&(this.wheelJumpTicks=3)},{passive:!1}),document.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{const e=this.locked;this.locked=document.pointerLockElement===this.canvas,e&&!this.locked&&(this.lastLockExit=performance.now()),this.lockListeners.forEach(s=>s(this.locked))}),document.addEventListener("pointerlockerror",()=>{this._lockRefused()||this.lockListeners.forEach(e=>e(!1,!0))}),this._detectLayout()}async _detectLayout(){try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap){const t=await navigator.keyboard.getLayoutMap();for(const e of["KeyW","KeyA","KeyS","KeyD","KeyR","KeyF","KeyC"]){const s=t.get(e);s&&(this.keyLabels[e]=s.toUpperCase())}}else{const t=(navigator.language||"").toLowerCase();(t.startsWith("fr")||t.startsWith("be"))&&(this.keyLabels={KeyW:"Z",KeyA:"Q",KeyS:"S",KeyD:"D",KeyR:"R",KeyF:"F",KeyC:"C"})}}catch{}this.keyLabels.KeyR||(this.keyLabels.KeyR="R"),this.keyLabels.KeyF||(this.keyLabels.KeyF="F"),this.keyLabels.KeyC||(this.keyLabels.KeyC="C")}label(t){return this.keyLabels[t]||t.replace("Key","")}onLockChange(t){this.lockListeners.add(t)}_lockRefused(){return performance.now()-this.lastLockExit<1600?!1:(this.fallback||(this.fallback=!0,console.info("[input] pointer lock unavailable, using free-look mode")),this._setFallbackLocked(!0),!0)}_setFallbackLocked(t){this.locked!==t&&(this.locked=t,t||(this.lastLockExit=0),this.lockListeners.forEach(e=>e(t)))}requestLock(){if(this.locked)return Promise.resolve(!0);if(this.fallback||!this.canvas.requestPointerLock)return this.fallback=!0,this._setFallbackLocked(!0),Promise.resolve(!0);try{const t=this.canvas.requestPointerLock({unadjustedMovement:!0});return t&&t.then?t.then(()=>!0).catch(()=>{let e;try{e=this.canvas.requestPointerLock()}catch{e=null}return e&&e.then?e.then(()=>!0).catch(()=>!!this._lockRefused()):!!this._lockRefused()}):Promise.resolve(!0)}catch{return Promise.resolve(this._lockRefused())}}exitLock(){if(this.fallback){this._setFallbackLocked(!1);return}document.pointerLockElement&&document.exitPointerLock()}down(t){return this.keys.has(t)}hit(t){return this.pressed.has(t)}mouseHit(t){return this.mousePressed.has(t)}mouseDown(t){return(this.mouseButtons&1<<t)!==0}moveAxes(){let t=0,e=0;return(this.down("KeyW")||this.down("ArrowUp"))&&(t+=1),(this.down("KeyS")||this.down("ArrowDown"))&&(t-=1),(this.down("KeyD")||this.down("ArrowRight"))&&(e+=1),(this.down("KeyA")||this.down("ArrowLeft"))&&(e-=1),this.touch.active&&(t+=-this.touch.moveY,e+=this.touch.moveX),{forward:Math.max(-1,Math.min(1,t)),side:Math.max(-1,Math.min(1,e))}}jumpHeld(){return this.down("Space")||this.touch.jump||this.wheelJumpTicks>0}physicsTick(){this.wheelJumpTicks>0&&this.wheelJumpTicks--}consumeMouse(){const t=this.touch.lookDX+(this._tcx||0),e=this.touch.lookDY+(this._tcy||0),s=t*.6,n=e*.6;this._tcx=Math.abs(t-s)>.05?t-s:0,this._tcy=Math.abs(e-n)>.05?e-n:0;const a=this.mouseDX+s,r=this.mouseDY+n;return this.mouseDX=0,this.mouseDY=0,this.touch.lookDX=0,this.touch.lookDY=0,[a,r]}endFrame(){this.pressed.clear(),this.mousePressed.clear(),this.touch.jumpPressed=!1}}const bn=[{id:"common",name:"Common",color:"#b0bec5",weight:45,scrap:15},{id:"uncommon",name:"Uncommon",color:"#5ee37a",weight:27,scrap:40},{id:"rare",name:"Rare",color:"#3fa9ff",weight:15,scrap:100},{id:"epic",name:"Epic",color:"#b46bff",weight:8,scrap:260},{id:"legendary",name:"Legendary",color:"#ffb43a",weight:3.6,scrap:700},{id:"mythic",name:"Mythic",color:"#ff3b5c",weight:1.2,scrap:1800},{id:"exotic",name:"Exotic",color:"#fff36b",weight:.2,scrap:5e3,rainbow:!0}],Cd={common:180,uncommon:450,rare:1e3,epic:2200,legendary:4800,mythic:9500,exotic:19e3},Vl=Object.fromEntries(bn.map((i,t)=>[i.id,t])),Rd={tactical:{name:"Tactical Knife",slot:"knife",desc:"Reliable clip-point blade. Smooth twirls."},talon:{name:"Karambit",slot:"knife",desc:"Crescent claw blade with a finger ring. Ring spins and cartwheels."},balisong:{name:"Butterfly Knife",slot:"knife",desc:"Twin-handle flipper. Insane aerial flips."},bayonet:{name:"Trench Bayonet",slot:"knife",desc:"Long military blade with crossguard."},kukri:{name:"Kukri",slot:"knife",desc:"Forward-curved chopper. Heavy rolls."},cleaver:{name:"Cleaver",slot:"knife",desc:"Brutal square blade. Big flips."},kunai:{name:"Kunai",slot:"knife",desc:"Throwing blade with ring pommel. Toss tricks."},flip:{name:"Flip Knife",slot:"knife",desc:"Folding blade that snaps open on a flick."},gut:{name:"Gut Knife",slot:"knife",desc:"Hooked spine, quick hook flicks."},huntsman:{name:"Huntsman",slot:"knife",desc:"Heavy sawback survival blade. Hammer flips."},gloves:{name:"Gloves",slot:"gloves",desc:"Tactical gloves."}},Xa=["tactical","talon","balisong","flip","gut","huntsman","bayonet","kukri","cleaver","kunai"],ai={factory:{name:"Factory",rarity:"common",p:"steel",c:["#aab1b8","#5d656d"],metal:1,rough:.32},forest_camo:{name:"Woodland",rarity:"common",p:"camo",c:["#3e4a2c","#5f6b3a","#2a2f1e","#8a8a5a"],metal:.2,rough:.7},urban_camo:{name:"Concrete Jungle",rarity:"common",p:"camo",c:["#6a6e73","#9aa0a6","#3d4044","#c4c8cc"],metal:.2,rough:.65},desert_camo:{name:"Dune Patrol",rarity:"common",p:"camo",c:["#c2a36b","#a07c48","#e0c895","#7a5a34"],metal:.2,rough:.7},blackout:{name:"Blackout",rarity:"common",p:"solid",c:["#1b1d20","#2b2e33"],metal:.6,rough:.45},carbon:{name:"Carbon Weave",rarity:"uncommon",p:"carbon",c:["#16181b","#3a3f46"],metal:.5,rough:.3,clearcoat:1},digital:{name:"Night Pixel",rarity:"uncommon",p:"digital",c:["#1c2a44","#2e4a7a","#0f1626","#5d7fb8"],metal:.3,rough:.5},oxidized:{name:"Oxidized",rarity:"uncommon",p:"rust",c:["#7a3d1c","#b86a2c","#4a2a18","#c9ced4"],metal:.6,rough:.8},tiger:{name:"Tiger Stripe",rarity:"uncommon",p:"stripes",c:["#ff9b1a","#1a1208"],metal:.4,rough:.45},safety:{name:"Hazard",rarity:"uncommon",p:"hazard",c:["#ffcc00","#151515"],metal:.3,rough:.5},arctic:{name:"Whiteout",rarity:"uncommon",p:"camo",c:["#e8eef4","#b9c6d2","#ffffff","#8fa2b4"],metal:.2,rough:.6},damascus:{name:"Damascus",rarity:"rare",p:"damascus",c:["#9aa2ab","#454b52"],metal:1,rough:.22},deep_tide:{name:"Deep Tide",rarity:"rare",p:"waves",c:["#06355c","#0f7fb8","#7fe3ff"],metal:.7,rough:.25,clearcoat:1},glacier:{name:"Glacier Marble",rarity:"rare",p:"marble",c:["#e9f6ff","#4aa3d8"],metal:.2,rough:.15,clearcoat:1},bubblegum:{name:"Bubblegum",rarity:"rare",p:"blobs",c:["#ff8fd1","#7fe0ff","#fff07f"],metal:.2,rough:.3,clearcoat:1},monochrome:{name:"Monochrome",rarity:"rare",p:"stripes",c:["#f2f2f2","#111111"],metal:.4,rough:.35},jade:{name:"Jade Dynasty",rarity:"rare",p:"marble",c:["#1f8a5a","#a8ffd4"],metal:.3,rough:.2,clearcoat:1},sundown:{name:"Sundown Gradient",rarity:"epic",p:"fade",c:["#ffd23f","#ff4f8b","#7b3fff"],metal:1,rough:.12,clearcoat:1},circuitry:{name:"Circuitry",rarity:"epic",p:"circuit",c:["#0a0f1a","#00e5ff"],metal:.8,rough:.3,glow:2.2},biohazard:{name:"Biohazard",rarity:"epic",p:"slime",c:["#1a2a10","#7dff3a"],metal:.4,rough:.3,glow:1.6},bloodline:{name:"Bloodline",rarity:"epic",p:"veins",c:["#2a0508","#ff1f3d"],metal:.7,rough:.25,glow:1.2},frostbite:{name:"Frostbite",rarity:"epic",p:"crystal",c:["#bfefff","#3a8cff","#ffffff"],metal:.6,rough:.1,clearcoat:1},ocean_fade:{name:"Lagoon Gradient",rarity:"epic",p:"fade",c:["#7fffd4","#00a3ff","#2a2aff"],metal:1,rough:.12,clearcoat:1},midas:{name:"Midas",rarity:"legendary",p:"chrome",c:["#ffd56a","#b8860b"],metal:1,rough:.08},nebula:{name:"Nebula",rarity:"legendary",p:"galaxy",c:["#090418","#ff4fd8","#4f8bff"],metal:.6,rough:.2,glow:1.4,clearcoat:1,fx:"sparkle",fxA:"#7f6bff",fxB:"#ffffff",aura:"stars"},dragon_scale:{name:"Dragon Scale",rarity:"legendary",p:"scales",c:["#2a0a04","#ff7a1a"],metal:.8,rough:.3,glow:1.8,fx:"pulse",fxA:"#ff5a1a",fxB:"#ffb03a",aura:"embers"},magma:{name:"Magma Flow",rarity:"legendary",p:"lava",c:["#1a0604","#ff5a00","#ffd000"],metal:.3,rough:.6,glow:2.4,anim:"scroll",fx:"fire",fxA:"#ff4a00",fxB:"#ffd23a",aura:"embers"},sakura:{name:"Sakura",rarity:"legendary",p:"petals",c:["#fff0f6","#ff8fbf","#7a2a4a"],metal:.3,rough:.25,clearcoat:1},emerald:{name:"Emerald Chrome",rarity:"legendary",p:"chrome",c:["#3dff9b","#0a6b3a"],metal:1,rough:.06},hologram:{name:"Hologram",rarity:"mythic",p:"holo",c:["#d8e6ff","#ffffff"],metal:1,rough:.08,irid:1,anim:"hue",fx:"scan",fxA:"#7df9ff",fxB:"#ff7ae0",aura:"sparks"},event_horizon:{name:"Singularity",rarity:"mythic",p:"void",c:["#030008","#a040ff","#ff40d0"],metal:.9,rough:.15,glow:2.6,anim:"pulse",fx:"void",fxA:"#a040ff",fxB:"#ff40d0",aura:"void",trailWidth:1.4},overcharge:{name:"Overcharge",rarity:"mythic",p:"lightning",c:["#05081a","#6ee7ff","#ffffff"],metal:.8,rough:.2,glow:3,anim:"flicker",fx:"electric",fxA:"#6ee7ff",fxB:"#2a6bff",aura:"electric",trailWidth:1.3},glitch:{name:"Glitch",rarity:"mythic",p:"glitch",c:["#0a0a0a","#ff004c","#00f0ff"],metal:.6,rough:.3,glow:2,anim:"glitch",fx:"glitch",fxA:"#ff004c",fxB:"#00f0ff",aura:"glitch"},ruby_chrome:{name:"Ruby Chrome",rarity:"mythic",p:"chrome",c:["#ff2a4a","#6b0012"],metal:1,rough:.05,clearcoat:1},prismatic:{name:"Prismatic",rarity:"exotic",p:"prism",c:["#ffffff","#ffffff"],metal:1,rough:.05,irid:1,anim:"rainbow",glow:.6,fx:"rainbow",aura:"rainbow",trailWidth:1.6},aurora:{name:"Aurora",rarity:"exotic",p:"aurora",c:["#020812","#3dffb0","#a54bff"],metal:.7,rough:.12,glow:2.2,anim:"scroll",clearcoat:1,fx:"flow",fxA:"#3dffb0",fxB:"#a54bff",aura:"stars",trailWidth:1.5},quantum:{name:"Quantum",rarity:"exotic",p:"galaxy",c:["#000000","#ffffff","#00ffe1"],metal:.9,rough:.1,glow:2,irid:1,anim:"rainbow",fx:"sparkle",fxA:"#00ffe1",fxB:"#ffffff",aura:"stars",trailWidth:1.5},liquid_chrome:{name:"Liquid Chrome",rarity:"legendary",p:"chrome",c:["#f4f8ff","#8f9fb8"],metal:1,rough:.02,fx:"flow",fxA:"#9fd8ff",fxB:"#ffffff",aura:"sparks"},toxic_rush:{name:"Toxic Rush",rarity:"legendary",p:"slime",c:["#0c1a08","#8dff3a"],metal:.5,rough:.25,glow:1.8,fx:"pulse",fxA:"#8dff3a",fxB:"#e6ff6a",aura:"toxic"},gilded_ghost:{name:"Gilded Ghost",rarity:"legendary",p:"chrome",c:["#fff1b8","#b8860b"],metal:1,rough:.06,fx:"scan",fxA:"#ffe08a",fxB:"#ffffff",aura:"stars"},cryo_shard:{name:"Cryo Shard",rarity:"mythic",p:"crystal",c:["#d8f6ff","#3a9cff","#ffffff"],metal:.4,rough:.05,clearcoat:1,fx:"scan",fxA:"#6ee7ff",fxB:"#ffffff",aura:"frost",trailWidth:1.3},hellfire:{name:"Hellfire",rarity:"mythic",p:"lava",c:["#0a0202","#ff2a00","#ffb000"],metal:.4,rough:.5,glow:2.6,anim:"scroll",fx:"fire",fxA:"#ff2a00",fxB:"#ffcc33",aura:"embers",trailWidth:1.5},abyssal:{name:"Abyssal",rarity:"mythic",p:"void",c:["#010004","#5a2aff","#00d0ff"],metal:.9,rough:.1,glow:2.4,fx:"void",fxA:"#5a2aff",fxB:"#00d0ff",aura:"void",trailWidth:1.5},pixel_riot:{name:"Pixel Riot",rarity:"mythic",p:"glitch",c:["#05010a","#ffe600","#ff2bd6"],metal:.5,rough:.3,glow:2.2,anim:"glitch",fx:"glitch",fxA:"#ffe600",fxB:"#ff2bd6",aura:"glitch"},thunderhead:{name:"Thunderhead",rarity:"mythic",p:"lightning",c:["#0a0418","#c08aff","#ffffff"],metal:.8,rough:.15,glow:3,anim:"flicker",fx:"electric",fxA:"#c08aff",fxB:"#6ee7ff",aura:"electric",trailWidth:1.4},solar_flare:{name:"Solar Flare",rarity:"exotic",p:"fade",c:["#fff3a0","#ff8a00","#ff2a00"],metal:1,rough:.08,glow:1.2,clearcoat:1,fx:"fire",fxA:"#ff6a00",fxB:"#fff0a0",aura:"embers",trailWidth:1.8},neon_ronin:{name:"Neon Ronin",rarity:"exotic",p:"circuit",c:["#05030c","#ff2bd6"],metal:.8,rough:.2,glow:2.6,fx:"flow",fxA:"#ff2bd6",fxB:"#00e5ff",aura:"sparks",trailWidth:1.7},celestial:{name:"Celestial",rarity:"exotic",p:"galaxy",c:["#02010c","#ffd88a","#8ab4ff"],metal:.9,rough:.08,glow:2,irid:1,fx:"sparkle",fxA:"#ffd88a",fxB:"#ffffff",aura:"stars",trailWidth:1.7},sakura_storm:{name:"Sakura Storm",rarity:"exotic",p:"petals",c:["#fff0f6","#ff6fae","#5a1a3a"],metal:.4,rough:.2,clearcoat:1,glow:.8,fx:"flow",fxA:"#ff6fae",fxB:"#ffffff",aura:"petals",trailWidth:1.6}},dp=["liquid_chrome","hellfire","neon_ronin","factory","forest_camo","urban_camo","desert_camo","blackout","carbon","digital","tiger","arctic","deep_tide","bubblegum","jade","circuitry","sundown","biohazard","nebula","dragon_scale","sakura","hologram","overcharge","prismatic","aurora"];function ae(i){const[t,e]=i.split(":"),s=Rd[t],n=ai[e];if(!s||!n)return null;const a=bn[Vl[n.rarity]];return{id:i,weapon:t,skin:e,weaponName:s.name,skinName:n.name,slot:s.slot,rarity:a,rarityIndex:Vl[n.rarity],def:n}}function $l(i=null){const t=[];for(const e of Xa)for(const s of Object.keys(ai))t.push(`${e}:${s}`);for(const e of dp)t.push(`gloves:${e}`);return i?t.filter(e=>ae(e).slot===i):t}const wi=[{id:"supply",name:"Supply Drop",price:0,free:!0,cooldownH:4,desc:"Free every 4 hours. Mostly common gear with a small shot at something rare.",color:"#4ade80",weights:{common:60,uncommon:28,rare:9,epic:2.5,legendary:.45,mythic:.05,exotic:0},slots:["knife","gloves"]},{id:"velocity",name:"Velocity Crate",price:900,desc:"The standard crate. Any knife, any skin.",color:"#38bdf8",weights:{common:42,uncommon:28,rare:16,epic:9,legendary:3.8,mythic:1,exotic:.2},slots:["knife"]},{id:"glove",name:"Grip Crate",price:1200,desc:"Gloves only. Style your hands.",color:"#f472b6",weights:{common:35,uncommon:30,rare:18,epic:11,legendary:4.5,mythic:1.3,exotic:.2},slots:["gloves"]},{id:"apex",name:"Apex Crate",price:2800,desc:"No commons. Boosted Legendary, Mythic and Exotic odds.",color:"#fb923c",weights:{common:0,uncommon:0,rare:46,epic:32,legendary:15,mythic:5.5,exotic:1.5},slots:["knife","gloves"]}];function vo(i,t=Math.random){const e=$l().filter(l=>i.slots.includes(ae(l).slot)),s={};for(const l of e){const h=ae(l).def.rarity;(s[h]=s[h]||[]).push(l)}const n=Object.entries(i.weights).filter(([l,h])=>h>0&&s[l]),a=n.reduce((l,[,h])=>l+h,0);let r=t()*a,o=n[0][0];for(const[l,h]of n){if(r<h){o=l;break}r-=h}const c=s[o];return c[Math.floor(t()*c.length)]}function fp(i,t,e=Math.random){const s=[];for(let n=0;n<t;n++)s.push(vo(i,e));return s}const Dh=[{min:1,name:"Rookie",color:"#9aa7b4"},{min:5,name:"Hopper",color:"#5ee37a"},{min:10,name:"Strafer",color:"#3fa9ff"},{min:15,name:"Glider",color:"#7c8cff"},{min:20,name:"Aerialist",color:"#b46bff"},{min:30,name:"Velocity",color:"#ff7ad9"},{min:40,name:"Skyrunner",color:"#ffb43a"},{min:50,name:"Stratos",color:"#ff3b5c"},{min:75,name:"Ascendant",color:"#fff36b"}];function sa(i){let t=Dh[0];for(const e of Dh)i>=e.min&&(t=e);return t}function xn(i){return 350+i*140}const pp=[{id:"jumps",text:"Perform {n} jumps",n:[150,300],reward:120,ev:"jump"},{id:"finish",text:"Finish {n} maps",n:[2,4],reward:180,ev:"finish"},{id:"speed",text:"Reach {n} u/s",n:[450,900],reward:150,ev:"speed",max:!0},{id:"coins",text:"Collect {n} credits chips on maps",n:[25,60],reward:120,ev:"coin"},{id:"gold",text:"Earn {n} gold medal(s)",n:[1,2],reward:220,ev:"gold"},{id:"endless",text:"Travel {n} m in Endless",n:[300,900],reward:200,ev:"endless_dist",max:!0},{id:"streak",text:"Chain a {n} hop streak",n:[10,25],reward:160,ev:"streak",max:!0},{id:"tricks",text:"Land {n} knife tricks",n:[20,50],reward:120,ev:"trick"},{id:"core",text:"Find {n} hidden core(s)",n:[1,3],reward:200,ev:"core"},{id:"surf",text:"Finish {n} surf map(s)",n:[1,2],reward:220,ev:"surf_finish"},{id:"crate",text:"Open {n} crate(s)",n:[1,2],reward:100,ev:"crate"},{id:"daily",text:"Complete the Daily Run",n:[1,1],reward:200,ev:"daily"}],Wl=[{id:"first_finish",name:"Lift Off",desc:"Finish your first map",reward:150,check:i=>i.stats.finishes>=1},{id:"finish_10",name:"Frequent Flyer",desc:"Finish 10 maps",reward:400,check:i=>i.stats.finishes>=10},{id:"finish_50",name:"Course Crusher",desc:"Finish 50 maps",reward:1200,check:i=>i.stats.finishes>=50},{id:"speed_500",name:"Sonic Hop",desc:"Reach 500 u/s",reward:150,check:i=>i.stats.maxSpeed>=500},{id:"speed_800",name:"Afterburner",desc:"Reach 800 u/s",reward:300,check:i=>i.stats.maxSpeed>=800},{id:"speed_1200",name:"Escape Velocity",desc:"Reach 1200 u/s",reward:600,check:i=>i.stats.maxSpeed>=1200},{id:"speed_2000",name:"Lightspeed",desc:"Reach 2000 u/s",reward:1500,check:i=>i.stats.maxSpeed>=2e3},{id:"jumps_1k",name:"Bouncy",desc:"1,000 jumps",reward:200,check:i=>i.stats.jumps>=1e3},{id:"jumps_10k",name:"Spring Loaded",desc:"10,000 jumps",reward:800,check:i=>i.stats.jumps>=1e4},{id:"jumps_50k",name:"Anti-Gravity",desc:"50,000 jumps",reward:2500,check:i=>i.stats.jumps>=5e4},{id:"cores_5",name:"Scavenger",desc:"Find 5 hidden cores",reward:300,check:i=>i.stats.coresFound>=5},{id:"cores_25",name:"Core Hunter",desc:"Find 25 hidden cores",reward:900,check:i=>i.stats.coresFound>=25},{id:"cores_all",name:"Completionist",desc:"Find all 48 campaign cores",reward:4e3,check:i=>i.stats.coresFound>=48},{id:"crate_1",name:"Unboxed",desc:"Open a crate",reward:100,check:i=>i.stats.cratesOpened>=1},{id:"crate_25",name:"Collector",desc:"Open 25 crates",reward:1e3,check:i=>i.stats.cratesOpened>=25},{id:"legendary",name:"Golden Touch",desc:"Own a Legendary or better item",reward:500,check:i=>i.inventory.some(t=>(ae(t.item)||{}).rarityIndex>=4)},{id:"exotic",name:"One in a Thousand",desc:"Own an Exotic item",reward:3e3,check:i=>i.inventory.some(t=>(ae(t.item)||{}).rarityIndex>=6)},{id:"level_10",name:"Getting Serious",desc:"Reach level 10",reward:500,check:i=>i.level>=10},{id:"level_25",name:"Veteran Hopper",desc:"Reach level 25",reward:1500,check:i=>i.level>=25},{id:"endless_1k",name:"Marathon",desc:"Travel 1,000 m in a single Endless run",reward:600,check:i=>i.endless.best>=1e3},{id:"endless_3k",name:"Ultramarathon",desc:"Travel 3,000 m in a single Endless run",reward:1500,check:i=>i.endless.best>=3e3},{id:"author_1",name:"Dev Time",desc:"Beat an Author medal time",reward:800,check:i=>Object.values(i.maps).some(t=>t.medal>=4)},{id:"gold_all_t1",name:"Rookie Master",desc:"Gold on every Rookie map",reward:800,check:i=>["b01","b02","b03","b04"].every(t=>(i.maps[t]||{}).medal>=3)},{id:"streak_7",name:"Dedicated",desc:"Log in 7 days in a row",reward:700,check:i=>i.streak.count>=7},{id:"surf_all",name:"Wave Rider",desc:"Finish every surf map",reward:1200,check:i=>["s01","s02","s03","s04"].every(t=>(i.maps[t]||{}).completions>0)}],Ga=[100,150,200,300,400,500,1200];class mp{constructor(){this.listeners=new Set,this.notify=()=>{}}get d(){return et.data}on(t){this.listeners.add(t)}emit(t,e){this.listeners.forEach(s=>s(t,e))}addCoins(t,e=""){t&&(this.d.coins=Math.max(0,Math.round(this.d.coins+t)),this.emit("coins",{n:t,reason:e,total:this.d.coins}),et.save())}spend(t){return this.d.coins<t?!1:(this.d.coins-=t,this.emit("coins",{n:-t,total:this.d.coins}),et.save(),!0)}addXP(t){const e=this.d;e.xp+=Math.round(t),e.pass||(e.pass={xp:0,claimed:{}}),e.pass.xp+=Math.round(t);let s=[];for(;e.xp>=xn(e.level);){e.xp-=xn(e.level),e.level++;const n=150+e.level*15;e.coins+=n,s.push({level:e.level,reward:n})}return this.emit("xp",{n:t,leveled:s}),s.length&&this.emit("levelup",s[s.length-1]),et.save(),this.checkAchievements(),s}ensureMissions(){const t=$i(),e=this.d.missions;if(e.day===t&&e.list.length)return e;const s=new Zi(ya(t+":"+(this.d.created||0))),n=pp.slice(),a=[];for(;a.length<3&&n.length;){const r=s.int(0,n.length-1),o=n.splice(r,1)[0];let c=s.int(o.n[0],o.n[1]);c>50&&(c=Math.round(c/10)*10),a.push({id:o.id,text:o.text.replace("{n}",c.toLocaleString("en-US")),target:c,progress:0,reward:o.reward,ev:o.ev,max:!!o.max,claimed:!1})}return this.d.missions={day:t,list:a,rerolled:!1},et.save(),this.d.missions}track(t,e=1){const s=this.ensureMissions();let n=!1;for(const a of s.list){if(a.ev!==t||a.claimed)continue;const r=a.progress;a.max?a.progress=Math.max(a.progress,Math.floor(e)):a.progress=Math.min(a.target,a.progress+e),a.progress>=a.target&&r<a.target&&(a.progress=a.target,this.emit("mission_complete",a)),a.progress!==r&&(n=!0)}n&&et.save()}claimMission(t){const e=this.d.missions.list[t];return!e||e.claimed||e.progress<e.target?!1:(e.claimed=!0,this.addCoins(e.reward,"mission"),this.addXP(150),!0)}checkLoginStreak(){const t=$i(),e=this.d.streak;return e.last===t?null:(e.last&&op(e.last,t)===1?e.count=e.count+1:e.count=1,e.last=t,et.save(),this.checkAchievements(),{day:(e.count-1)%7+1,count:e.count})}canClaimStreak(){return this.d.streak.claimedDay!==$i()}claimStreak(){if(!this.canClaimStreak())return 0;const t=(this.d.streak.count-1)%7,e=Ga[t];return this.d.streak.claimedDay=$i(),this.addCoins(e,"streak"),e}checkAchievements(){const t=this.d;for(const e of Wl)t.achievements[e.id]||e.check(t)&&(t.achievements[e.id]=Date.now(),t.coins+=e.reward,this.emit("achievement",e));et.save()}freeCrateReady(){return Date.now()>=(this.d.freeCrateAt||0)}freeCrateRemaining(){return Math.max(0,(this.d.freeCrateAt||0)-Date.now())}openCrate(t){const e=wi.find(a=>a.id===t);if(!e)return null;if(e.free){if(!this.freeCrateReady())return null;this.d.freeCrateAt=Date.now()+e.cooldownH*3600*1e3}else if(!this.spend(e.price))return null;const s=vo(e),n=this.addItem(s);return this.d.stats.cratesOpened++,this.track("crate"),et.save(!0),this.checkAchievements(),{crate:e,item:s,entry:n}}addItem(t){const e={uid:et.newUid(),item:t,jumps:0,isNew:!0,t:Date.now()};return this.d.inventory.push(e),et.save(),e}equip(t){const e=this.d.inventory.find(n=>n.uid===t);if(!e)return!1;const s=ae(e.item);return this.d.equipped[s.slot]=t,e.isNew=!1,et.save(),this.emit("equip",{slot:s.slot,entry:e}),!0}scrap(t){const e=this.d;if(e.equipped.knife===t||e.equipped.gloves===t)return 0;const s=e.inventory.findIndex(r=>r.uid===t);if(s<0)return 0;const n=ae(e.inventory[s].item);if(e.inventory.length<=2)return 0;e.inventory.splice(s,1);const a=n?n.rarity.scrap:10;return this.addCoins(a,"scrap"),a}equippedItem(t){const e=this.d.equipped[t];let s=this.d.inventory.find(n=>n.uid===e);return s||(s=this.d.inventory.find(n=>(ae(n.item)||{}).slot===t)),s}rarityOf(t){const e=ae(t);return e?e.rarity:bn[0]}}const pt=new mp,Oo=4*3600*1e3,Va=60*1e3,qs={bronze:{name:"Bronze Chest",color:"#d08a4e",time:5*Va,credits:[90,170],keys:[0,1],crate:0,skin:.03},silver:{name:"Silver Chest",color:"#cfd8e4",time:20*Va,credits:[220,380],keys:[1,2],crate:.15,skin:.08},gold:{name:"Gold Chest",color:"#ffcc33",time:60*Va,credits:[450,750],keys:[2,3],crate:.6,skin:.18},diamond:{name:"Diamond Chest",color:"#7df9ff",time:3*60*Va,credits:[900,1500],keys:[4,6],crate:1,skin:.5}},Kn=[{id:"starter",name:"Starter Pack",once:!0,price:1200,value:3600,color:"#3dff8b",tag:"ONE TIME",contents:{keys:5,tokens:{velocity:2},skinMin:"epic"},desc:"Epic knife skin, 2 Velocity crates and 5 keys."},{id:"keys5",name:"Key Ring",price:1100,value:1250,color:"#ffcc33",contents:{keys:5},desc:"5 keys for crates, chests and skips."},{id:"keys15",name:"Key Vault",price:2900,value:3750,color:"#ffcc33",tag:"BEST VALUE",contents:{keys:15},desc:"15 keys at a big discount."},{id:"velocity3",name:"Velocity Triple",price:2300,value:2700,color:"#38bdf8",contents:{tokens:{velocity:3}},desc:"3 Velocity crates."},{id:"apex3",name:"Apex Stack",price:7e3,value:8400,color:"#fb923c",tag:"HOT",contents:{tokens:{apex:3}},desc:"3 Apex crates: no commons, boosted Exotic odds."},{id:"glove2",name:"Grip Duo",price:2e3,value:2400,color:"#f472b6",contents:{tokens:{glove:2}},desc:"2 Grip crates for new gloves."}],Pd={velocity:2,glove:2,apex:5},vr=["solar_flare","neon_ronin","celestial","sakura_storm","abyssal","hellfire","cryo_shard","thunderhead","pixel_riot","liquid_chrome","gilded_ghost","toxic_rush"];function kd(){return et.data}function Ue(){const i=kd();return i.keys==null&&(i.keys=3),i.shop||(i.shop={day:"",deals:[],featured:null,bought:{},refreshes:0}),i.tokens||(i.tokens={}),i.chests||(i.chests=[null,null,null,null]),i.pass||(i.pass={xp:0,claimed:{}}),i}const Ot={ensure:Ue,get keys(){return Ue().keys},addKeys(i){Ue().keys+=i,pt.emit("coins",{}),et.save()},spendKeys(i){const t=Ue();return t.keys<i?!1:(t.keys-=i,pt.emit("coins",{}),et.save(),!0)},priceOf(i){const t=ae(i);return t?Cd[t.rarity.id]:0},owns(i){return kd().inventory.some(t=>t.item===i)},rotationKey(){return"r"+Math.floor(Date.now()/Oo)},msToRotation(){return Oo-Date.now()%Oo},deals(){const i=Ue(),t=this.rotationKey();return(i.shop.day!==t||!i.shop.deals.length||!i.shop.stock)&&(i.shop.refreshes=0,this.rollDeals(t,0)),i.shop},rollDeals(i=this.rotationKey(),t=0){const e=Ue(),s=new Zi(ya(`deals:${i}:${e.created}:${t}`)),n=$l(),a=(u,f)=>{for(let d=0;d<200;d++){const g=s.pick(n),m=ae(g).rarityIndex;if(m>=u&&m<=f&&!this.owns(g))return g}return s.pick(n)},r=(u,f)=>{const d=this.priceOf(u);return{item:u,base:d,price:Math.round(d*(1-f)/10)*10,off:Math.round(f*100),bought:!1}},o=vr[s.int(0,vr.length-1)],c=`${s.pick(Xa)}:${o}`;e.shop.featured=r(c,s.float(.35,.5)),e.shop.deals=[r(a(2,3),s.float(.2,.35)),r(a(3,4),s.float(.25,.4)),r(a(4,5),s.float(.3,.45)),r(a(1,3),s.float(.2,.3))];const l=u=>u.split(":")[1],h=new Set([c,...e.shop.deals.map(u=>u.item)].map(l));e.shop.stock=[];for(const[u,f]of[[2,2],[2,3],[3,3],[3,4],[4,4],[4,5],[5,5],[5,6]]){let d=a(u,f),g=0;for(;h.has(l(d))&&g++<40;)d=a(u,f);h.add(l(d)),e.shop.stock.push(d)}e.shop.stock.sort((u,f)=>ae(f).rarityIndex-ae(u).rarityIndex),e.shop.day=i,et.save()},refreshDeals(){const i=Ue(),t=250+i.shop.refreshes*150;return pt.spend(t)?(i.shop.refreshes++,this.rollDeals(this.rotationKey(),i.shop.refreshes),!0):!1},refreshCost(){return 250+Ue().shop.refreshes*150},buyDeal(i){const t=Ue(),e=i==="featured"?t.shop.featured:t.shop.deals[i];if(!e||e.bought||!pt.spend(e.price))return null;e.bought=!0;const s=pt.addItem(e.item);return et.save(!0),pt.checkAchievements(),s},buySkin(i){const t=this.priceOf(i);if(!pt.spend(t))return null;const e=pt.addItem(i);return et.save(!0),pt.checkAchievements(),e},bundleAvailable(i){return!(i.once&&Ue().shop.bought[i.id])},buyBundle(i){const t=Kn.find(n=>n.id===i),e=Ue();if(!t||!this.bundleAvailable(t)||!pt.spend(t.price))return null;e.shop.bought[t.id]=(e.shop.bought[t.id]||0)+1;const s={keys:0,tokens:{},items:[]};t.contents.keys&&(e.keys+=t.contents.keys,s.keys=t.contents.keys);for(const[n,a]of Object.entries(t.contents.tokens||{}))e.tokens[n]=(e.tokens[n]||0)+a,s.tokens[n]=a;if(t.contents.skinMin){const n=Vl[t.contents.skinMin],a=$l("knife").filter(o=>ae(o).rarityIndex>=n&&ae(o).rarityIndex<=n+1),r=a[Math.floor(Math.random()*a.length)];s.items.push(pt.addItem(r))}return et.save(!0),pt.emit("coins",{}),s},openCrateWith(i,t){const e=Ue(),s=wi.find(r=>r.id===i);if(!s)return null;if(t==="token"){if(!e.tokens[i])return null;e.tokens[i]--}else if(t==="keys"){if(!this.spendKeys(Pd[i]||99))return null}else return pt.openCrate(i);const n=vo(s),a=pt.addItem(n);return e.stats.cratesOpened++,pt.track("crate"),et.save(!0),pt.checkAchievements(),{crate:s,item:n,entry:a}},chests(){const i=Ue(),t=Date.now();for(const e of i.chests)e&&e.state==="unlocking"&&t>=e.unlockAt&&(e.state="ready");return i.chests},earnChest(i){const t=Ue(),e=t.chests.findIndex(s=>!s);return e<0?-1:(t.chests[e]={type:i,state:"locked",unlockAt:0,t:Date.now()},t.chests.some(s=>s&&s.state==="unlocking")||this.startUnlock(e),et.save(),e)},startUnlock(i){const t=Ue(),e=t.chests[i];return!e||e.state!=="locked"||t.chests.some(s=>s&&s.state==="unlocking")?!1:(e.state="unlocking",e.unlockAt=Date.now()+qs[e.type].time,et.save(),!0)},skipCost(i){const t=Ue().chests[i];if(!t)return 0;const e=t.state==="unlocking"?t.unlockAt-Date.now():qs[t.type].time;return Math.max(1,Math.ceil(e/(15*Va)))},openChest(i,t=!1){const e=Ue();this.chests();const s=e.chests[i];if(!s||s.state!=="ready"&&(!t||!this.spendKeys(this.skipCost(i))))return null;const n=qs[s.type],a=Math.random,r={type:s.type,credits:Math.round(n.credits[0]+a()*(n.credits[1]-n.credits[0])),keys:n.keys[0]+Math.floor(a()*(n.keys[1]-n.keys[0]+1)),tokens:{},items:[]};if(a()<n.crate){const c=s.type==="diamond"?"apex":"velocity";e.tokens[c]=(e.tokens[c]||0)+1,r.tokens[c]=1}if(a()<n.skin){const c=wi.find(l=>l.id===(s.type==="diamond"?"apex":"velocity"));r.items.push(pt.addItem(vo(c)))}e.keys+=r.keys,e.chests[i]=null;const o=e.chests.findIndex(c=>c&&c.state==="locked");return o>=0&&this.startUnlock(o),pt.addCoins(r.credits,"chest"),et.save(!0),r},PASS_TIERS:40,PASS_XP:450,passReward(i){if(i%10===0){const e=vr[(i/10-1)%vr.length];return{kind:"item",item:`${Xa[(i/10+1)%Xa.length]}:${e}`,label:ai[e].name}}if(i%5===0)return{kind:"token",crate:i%15===0?"apex":"velocity",n:1,label:i%15===0?"Apex Crate":"Velocity Crate"};if(i%3===0)return{kind:"keys",n:2+Math.floor(i/12),label:`${2+Math.floor(i/12)} Keys`};const t=150+i*20;return{kind:"credits",n:t,label:`${t} Credits`}},passTier(){return Math.min(this.PASS_TIERS,Math.floor(Ue().pass.xp/this.PASS_XP))},passProgress(){return Ue().pass.xp%this.PASS_XP/this.PASS_XP},passClaimable(){const i=Ue();let t=0;for(let e=1;e<=this.passTier();e++)i.pass.claimed[e]||t++;return t},claimPass(i){const t=Ue();if(i>this.passTier()||t.pass.claimed[i])return null;const e=this.passReward(i);return t.pass.claimed[i]=!0,e.kind==="credits"?pt.addCoins(e.n,"pass"):e.kind==="keys"?t.keys+=e.n:e.kind==="token"?t.tokens[e.crate]=(t.tokens[e.crate]||0)+e.n:e.kind==="item"&&(e.entry=pt.addItem(e.item)),et.save(!0),pt.emit("coins",{}),e},addPassXP(i){Ue().pass.xp+=Math.round(i)},pending(){const i=Ue(),t=this.chests().filter(s=>s&&s.state==="ready").length,e=Object.values(i.tokens).reduce((s,n)=>s+n,0);return{chests:t,pass:this.passClaimable(),tokens:e,freeCrate:pt.freeCrateReady()}}};class gp{constructor(){this.ctx=null,this.master=null,this.sfxBus=null,this.musicBus=null,this.muted=!1,this.adMuted=!1,this.volumes={master:.8,music:.45,sfx:.85},this.noiseBuf=null,this.wind=null,this.music=null,this.started=!1}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=12,this.comp.ratio.value=4,this.comp.attack.value=.004,this.comp.release.value=.2,this.master.connect(this.comp),this.comp.connect(e.destination),this.sfxBus=e.createGain(),this.musicBus=e.createGain(),this.sfxBus.connect(this.master),this.musicBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._impulse(2.2,2.5),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.22,this.reverbSend.connect(this.reverb),this.reverb.connect(this.master);const s=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,s,e.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let r=0;r<s;r++)n[r]=Math.random()*2-1;this.applyVolumes();const a=()=>{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})};return document.addEventListener("touchend",a,{passive:!0}),document.addEventListener("click",a),document.addEventListener("keydown",a),document.addEventListener("visibilitychange",()=>{if(!this.ctx)return;const r=this.music&&this.music.el;if(document.hidden)this.ctx.suspend().catch(()=>{}),r&&r.pause();else if(this.ctx.resume().catch(()=>{}),r&&!this.music.stopped){const o=r.play();o&&o.catch&&o.catch(()=>{})}}),this._startWind(),this.loadSamples(),!0}loadSamples(){this.samples={};const t=["step1","step2","step3","step4","step5","step6","land","land_heavy","pad","boost","checkpoint","finish","respawn","coin","core","ui_click","ui_hover","ui_back","error","purchase","reel","reveal","levelup","crumble","swish1","swish2","swish3","swish4","swish5","swish6","slash1","slash2","slash3","hit1","hit2","hit3","stab","draw","trick","gem","coins","heavy","clink1","clink2","clink3"];for(const e of t)fetch(`assets/sfx/${e}.mp3`).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>this.ctx.decodeAudioData(s)).then(s=>{this.samples[e]=s}).catch(()=>{})}sample(t,e=1,s=1,n=!1){const a=this.samples&&this.samples[t];if(!a||!this.ctx)return!1;const r=this.ctx.createBufferSource();r.buffer=a,r.playbackRate.value=s;const o=this.ctx.createGain();return o.gain.value=e,r.connect(o),o.connect(this.sfxBus),n&&o.connect(this.reverbSend),r.start(),!0}_impulse(t,e){const s=this.ctx,n=Math.floor(s.sampleRate*t),a=s.createBuffer(2,n,s.sampleRate);for(let r=0;r<2;r++){const o=a.getChannelData(r);for(let c=0;c<n;c++)o[c]=(Math.random()*2-1)*Math.pow(1-c/n,e)}return a}setVolumes(t){this.volumes={...this.volumes,...t},this.applyVolumes()}setPlatformMuted(t){this.muted=t,this.applyVolumes()}setAdMuted(t){this.adMuted=t,this.applyVolumes()}applyVolumes(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.muted||this.adMuted?0:this.volumes.master;this.master.gain.setTargetAtTime(e,t,.05),this.sfxBus.gain.setTargetAtTime(this.volumes.sfx,t,.05),this.musicBus.gain.setTargetAtTime(this.volumes.music*.55,t,.1),this.music&&this.music.el&&!this.music.routed&&(this.music.el.volume=Math.min(1,e*this.volumes.music*.55))}get now(){return this.ctx?this.ctx.currentTime:0}_env(t,e,s,n,a,r=0){const o=t.gain;o.cancelScheduledValues(e),o.setValueAtTime(1e-4,e),o.linearRampToValueAtTime(n,e+s),o.exponentialRampToValueAtTime(Math.max(1e-4,r||1e-4),e+s+a)}_osc(t,e,s,n,a,r,o={}){const c=this.ctx,l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,s),o.to&&l.frequency.exponentialRampToValueAtTime(o.to,s+(o.glide||n)),o.detune&&(l.detune.value=o.detune);const h=c.createGain();return this._env(h,s,o.attack||.005,a,n),l.connect(h),h.connect(r||this.sfxBus),o.reverb&&h.connect(this.reverbSend),l.start(s),l.stop(s+(o.attack||.005)+n+.05),l}_noise(t,e,s,n,a,r,o,c={}){const l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;const u=l.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(a,t),c.to&&u.frequency.exponentialRampToValueAtTime(c.to,t+e),u.Q.value=r||1;const f=l.createGain();this._env(f,t,c.attack||.002,s,e),h.connect(u),u.connect(f),f.connect(o||this.sfxBus),c.reverb&&f.connect(this.reverbSend),h.start(t,Math.random()*1.5),h.stop(t+e+.1)}footstep(t="concrete",e=250){if(!this.ctx||this.sample("step"+(1+Math.floor(Math.random()*6)),Re(e/300,.35,1)*.55,.92+Math.random()*.16))return;const s=this.now,n=Re(e/300,.35,1)*.32,a=t==="metal"?2400:t==="ice"?3200:t==="sand"?900:1500;this._noise(s,.07,n,"bandpass",a*(.85+Math.random()*.3),1.2),this._osc("sine",90+Math.random()*30,s,.06,n*.7,null,{to:50}),t==="metal"&&this._osc("triangle",1800+Math.random()*400,s,.08,n*.15)}jump(){if(!this.ctx)return;const t=this.now;if(this.sample("step"+(1+Math.floor(Math.random()*6)),.3,1.08+Math.random()*.08)){this._noise(t+.01,.12,.05,"bandpass",900,.6,null,{to:2600});return}this._noise(t,.09,.16,"highpass",1800,.7,null,{to:4e3}),this._osc("sine",140,t,.08,.12,null,{to:220})}land(t=.5,e="concrete"){if(!this.ctx)return;const s=this.now,n=Re(t,.15,1);if(this.sample(n>.7?"land_heavy":"land",.25+n*.45,.95+Math.random()*.1)){this._osc("sine",110,s,.1,.25*n,null,{to:45});return}this._osc("sine",120,s,.12,.45*n,null,{to:40}),this._noise(s,.1,.3*n,"lowpass",e==="metal"?3e3:1300,.8),e==="metal"&&this._osc("square",220,s,.05,.03*n,null,{to:180})}_startWind(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=500,s.Q.value=.6;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2500;const a=t.createGain();a.gain.value=0,e.connect(s),s.connect(n),n.connect(a),a.connect(this.sfxBus),e.start(),this.wind={src:e,f:s,g:a}}setWind(t,e){if(!this.wind)return;const s=this.now,n=Re((t-280)/1400,0,1),a=n*n*.34*(e?1:.6);this.wind.g.gain.setTargetAtTime(a,s,.12),this.wind.f.frequency.setTargetAtTime(350+n*1300,s,.15)}silenceWind(){this.wind&&this.wind.g.gain.setTargetAtTime(0,this.now,.05)}checkpoint(){if(!this.ctx)return;const t=this.now;if(this.sample("checkpoint",.8,1,!0)){this._osc("sine",1568,t+.08,.4,.05,null,{reverb:!0});return}[784,988,1175].forEach((e,s)=>this._osc("triangle",e,t+s*.06,.35,.16,null,{reverb:!0})),this._osc("sine",1568,t+.18,.5,.08,null,{reverb:!0})}start(){if(!this.ctx)return;const t=this.now;this._osc("sawtooth",220,t,.25,.08,null,{to:880,glide:.2}),this._noise(t,.2,.08,"highpass",3e3,.5)}finish(t){if(!this.ctx)return;this.sample("finish",.7,1,!0);const e=this.now;(t?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((n,a)=>{this._osc("square",n,e+a*.09,.4,.06,null,{reverb:!0}),this._osc("triangle",n*2,e+a*.09,.5,.07,null,{reverb:!0})}),this._osc("sine",130,e,.8,.2,null,{to:65})}fail(){if(!this.ctx)return;const t=this.now;this._osc("sawtooth",300,t,.35,.09,null,{to:70}),this._noise(t,.35,.18,"lowpass",2e3,.6,null,{to:200})}respawn(){if(!this.ctx||this.sample("respawn",.6))return;const t=this.now;this._osc("sine",300,t,.25,.12,null,{to:900,reverb:!0})}coin(t=1){if(!this.ctx||this.sample("coin",.7,t*1.1))return;const e=this.now;this._osc("square",1318*t,e,.06,.05),this._osc("square",1760*t,e+.05,.18,.05,null,{reverb:!0})}core(){if(!this.ctx)return;const t=this.now;if(this.sample("core",.55,1.2,!0)){[880,1319].forEach((e,s)=>this._osc("sine",e,t+s*.08,.6,.05,null,{reverb:!0}));return}[659,880,1109,1319,1760].forEach((e,s)=>this._osc("sine",e,t+s*.05,.6,.09,null,{reverb:!0})),this._noise(t,.6,.06,"highpass",6e3,.5,null,{reverb:!0})}boost(){if(!this.ctx||this.sample("boost",.6,1.1))return;const t=this.now;this._osc("sawtooth",120,t,.35,.12,null,{to:600}),this._noise(t,.3,.2,"bandpass",800,1,null,{to:5e3})}pad(){if(!this.ctx||this.sample("pad",.75))return;const t=this.now;this._osc("sine",180,t,.4,.3,null,{to:720}),this._osc("square",360,t,.25,.05,null,{to:1440})}crumble(){if(!this.ctx||this.sample("crumble",.6,.8))return;const t=this.now;this._noise(t,.4,.2,"lowpass",900,.7,null,{to:200}),this._osc("sine",70,t,.3,.2,null,{to:35})}swish(t=!1){if(!this.ctx||this.sample(t?"heavy":"swish"+(1+Math.floor(Math.random()*6)),t?.7:.55,.9+Math.random()*.25))return;const e=this.now;this._noise(e,t?.22:.15,t?.3:.22,"bandpass",t?900:1400,2.2,null,{to:t?3500:5e3,attack:.03})}knifeHit(t=!1){this.ctx&&(this.sample("hit"+(1+Math.floor(Math.random()*3)),t?.8:.6,.95+Math.random()*.15),this._osc("sine",t?90:130,this.now,.1,t?.3:.18,null,{to:50}))}slashSound(t=0){this.ctx&&(this.sample("slash"+(1+t%3),.5,1+t*.06)||this.swish(!1))}stabSound(){this.ctx&&(this.sample("stab",.7,1.05)||this.swish(!0))}drawSound(){this.ctx&&this.sample("draw",.45,1.1)}clink(){this.ctx&&this.sample("clink"+(1+Math.floor(Math.random()*3)),.35,1.2+Math.random()*.3)}gem(t=1){this.ctx&&!this.sample("gem",.7,t)&&this.coin(t)}coinsBurst(){this.ctx&&!this.sample("coins",.7)&&this.coin(1.2)}shatter(){this.ctx&&(this.sample("gem",.8,.8),this._noise(this.now,.25,.25,"highpass",3e3,.8,null,{to:9e3}),[1568,2093,2637].forEach((t,e)=>this._osc("triangle",t,this.now+e*.04,.25,.04,null,{reverb:!0})))}milestone(t=0){if(!this.ctx)return;const e=this.now;[523,784,1047].forEach((s,n)=>this._osc("square",s*(1+t*.12),e+n*.05,.16,.05,null,{reverb:!0})),this._noise(e,.4,.12,"bandpass",1500,1,null,{to:6e3})}trick(t=1){if(!this.ctx)return;if(this.sample("trick",.35,1.2+Math.random()*.2)){setTimeout(()=>this.clink(),420+t*120);return}const e=this.now;for(let s=0;s<2+Math.floor(t*2);s++)this._noise(e+s*.07,.08,.08,"bandpass",2400+s*400,3,null,{attack:.02});this._osc("triangle",2600,e+.05,.05,.02)}flick(){if(!this.ctx)return;const t=this.now;this._osc("square",2200+Math.random()*400,t,.03,.04),this._noise(t,.04,.06,"highpass",5e3,1)}uiHover(){this.ctx&&(this.sample("ui_hover",.35)||this._osc("sine",1800,this.now,.035,.03))}uiClick(){if(!this.ctx||this.sample("ui_click",.6))return;const t=this.now;this._osc("triangle",900,t,.05,.08),this._osc("sine",1400,t+.02,.06,.05)}uiBack(){this.ctx&&(this.sample("ui_back",.6)||this._osc("triangle",700,this.now,.07,.07,null,{to:450}))}error(){if(!this.ctx||this.sample("error",.6))return;const t=this.now;this._osc("square",200,t,.12,.05),this._osc("square",150,t+.12,.15,.05)}purchase(){if(!this.ctx||this.sample("purchase",.7))return;const t=this.now;[1046,1318,1568].forEach((e,s)=>this._osc("triangle",e,t+s*.05,.2,.08,null,{reverb:!0}))}reelTick(t=1){this.ctx&&(this.sample("reel",.5,t)||this._osc("square",1600*t,this.now,.025,.05))}reveal(t=0){if(!this.ctx)return;this.sample("reveal",.5+t*.06,.9+t*.05,!0);const e=this.now,s=392*Math.pow(1.122,t);[1,1.25,1.5,2,2.5].slice(0,3+Math.min(2,Math.floor(t/2))).forEach((a,r)=>{this._osc("sawtooth",s*a,e+r*.04,1.2,.04,null,{reverb:!0,attack:.02}),this._osc("sine",s*a*2,e+r*.04,1.4,.05,null,{reverb:!0})}),t>=4&&this._noise(e,1.2,.08,"highpass",7e3,.5,null,{reverb:!0}),this._osc("sine",80,e,.6,.3,null,{to:40})}levelUp(){if(!this.ctx)return;this.sample("levelup",.7);const t=this.now;[523,659,784,1047,784,1047,1319].forEach((e,s)=>this._osc("square",e,t+s*.07,.25,.05,null,{reverb:!0}))}streak(t){if(!this.ctx)return;const e=600*Math.pow(1.06,Math.min(t,24));this._osc("triangle",e,this.now,.08,.05)}playMusic(t){this.ctx&&(this.music&&this.music.track===t||(this.stopMusic(),this.music=new vp(this,t),this.music.start()))}stopMusic(){this.music&&(this.music.stop(),this.music=null)}}const ql=["run1","run2","run3","run4","run5","run6"];let Bo=Math.floor(Math.random()*ql.length);class vp{constructor(t,e){this.e=t,this.track=e;const s=document.createElement("audio");s.preload="auto",s.loop=e==="menu",this.el=s;const n=t.ctx;this.out=n.createGain(),this.out.gain.value=0,this.out.connect(t.musicBus),this.routed=!1;try{n.createMediaElementSource(s).connect(this.out),this.routed=!0}catch{}s.addEventListener("ended",()=>{!this.stopped&&!s.loop&&this.next()}),s.addEventListener("error",()=>this.fallback())}file(){return this.track==="menu"?"menu":ql[Bo%ql.length]}start(){this.el.src=`assets/music/${this.file()}.mp3`;const t=this.el.play();t&&t.catch&&t.catch(()=>{});const e=this.e.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(1e-4,e),this.out.gain.linearRampToValueAtTime(.95,e+1.4),this.e.applyVolumes()}next(){Bo++,this.el.src=`assets/music/${this.file()}.mp3`;const t=this.el.play();t&&t.catch&&t.catch(()=>{})}fallback(){this.stopped||this.synth||(this.synth=new yp(this.e,this.track),this.synth.start())}stop(){this.stopped=!0,this.track!=="menu"&&Bo++;const t=this.e.ctx.currentTime;this.out.gain.cancelScheduledValues(t),this.out.gain.setValueAtTime(this.out.gain.value,t),this.out.gain.linearRampToValueAtTime(1e-4,t+.5);const e=this.el;setTimeout(()=>{e.pause(),e.removeAttribute("src"),e.load();try{this.out.disconnect()}catch{}},600),this.synth&&this.synth.stop()}}const xp=[0,2,3,5,7,8,10];class yp{constructor(t,e){this.e=t,this.track=e,this.bpm=e==="menu"?96:128,this.step=0,this.timer=null,this.out=t.ctx.createGain(),this.out.gain.value=0,this.filter=t.ctx.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=e==="menu"?2600:5200,this.out.connect(this.filter),this.filter.connect(t.musicBus),this.delay=t.ctx.createDelay(1),this.delay.delayTime.value=60/this.bpm*.75,this.fb=t.ctx.createGain(),this.fb.gain.value=.3,this.delay.connect(this.fb),this.fb.connect(this.delay),this.delay.connect(this.out),this.nextTime=0,this.prog=e==="menu"?[0,5,3,4]:[0,0,5,6,3,3,4,4],this.root=57}midi(t){return 440*Math.pow(2,(t-69)/12)}degree(t,e=0){const s=(t%7+7)%7,n=Math.floor(t/7);return this.root+xp[s]+12*(n+e)}start(){const t=this.e.ctx;this.nextTime=t.currentTime+.1,this.out.gain.setTargetAtTime(1,t.currentTime,.8),this.timer=setInterval(()=>this.schedule(),50)}stop(){clearInterval(this.timer);const t=this.e.ctx;this.out.gain.setTargetAtTime(0,t.currentTime,.3);const e=this.out;setTimeout(()=>{try{e.disconnect()}catch{}},2e3)}schedule(){const t=this.e.ctx;if(t.state!=="running"){this.nextTime=t.currentTime+.1;return}const e=60/this.bpm/4;for(;this.nextTime<t.currentTime+.2;)this.playStep(this.step,this.nextTime,e),this.step++,this.nextTime+=e}voice(t,e,s,n,a,r={}){const o=this.e.ctx,c=o.createOscillator();c.type=t,c.frequency.value=e,r.detune&&(c.detune.value=r.detune);const l=o.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(a,s+(r.a||.01)),l.gain.setValueAtTime(a*(r.s||.7),s+n*.6),l.gain.exponentialRampToValueAtTime(1e-4,s+n+(r.r||.1));let h=c;if(r.lp){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(r.lp,s),r.lpTo&&u.frequency.exponentialRampToValueAtTime(r.lpTo,s+n),u.Q.value=r.q||4,c.connect(u),h=u}h.connect(l),l.connect(this.out),r.send&&l.connect(this.delay),c.start(s),c.stop(s+n+(r.r||.1)+.05)}kick(t,e=.55){const s=this.e.ctx,n=s.createOscillator();n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.12);const a=s.createGain();a.gain.setValueAtTime(e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.32),n.connect(a),a.connect(this.out),n.start(t),n.stop(t+.35),this.out.gain.setValueAtTime(.55,t),this.out.gain.linearRampToValueAtTime(1,t+.18)}hat(t,e=.06,s=!1){const n=this.e.ctx,a=n.createBufferSource();a.buffer=this.e.noiseBuf;const r=n.createBiquadFilter();r.type="highpass",r.frequency.value=8e3;const o=n.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+(s?.18:.04)),a.connect(r),r.connect(o),o.connect(this.out),a.start(t,Math.random()),a.stop(t+.2)}snare(t,e=.18){const s=this.e.ctx,n=s.createBufferSource();n.buffer=this.e.noiseBuf;const a=s.createBiquadFilter();a.type="bandpass",a.frequency.value=1800,a.Q.value=.8;const r=s.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.2),n.connect(a),a.connect(r),r.connect(this.out),r.connect(this.e.reverbSend),n.start(t,Math.random()),n.stop(t+.25),this.voice("triangle",190,t,.06,.12,{r:.05})}playStep(t,e,s){const n=Math.floor(t/16),a=t%16,r=this.prog[n%this.prog.length],o=Math.floor(n/8)%4;if(this.track==="menu"){if(a===0&&[0,2,4,7].forEach((c,l)=>{const h=this.midi(this.degree(r+c,0));this.voice("sawtooth",h,e,s*16,.035,{a:.6,r:.8,lp:900,q:1,detune:l*6-9}),this.voice("sawtooth",h,e,s*16,.025,{a:.6,r:.8,lp:900,q:1,detune:9-l*6})}),a%4===0&&this.voice("triangle",this.midi(this.degree(r,-2)),e,s*3,.16,{r:.05}),o>0&&a%2===0){const c=[0,2,4,7,9,7,4,2],l=this.midi(this.degree(r+c[a/2%8],1));this.voice("square",l,e,s*1.2,.03,{lp:2400,send:!0,r:.05})}o>=2&&((a===0||a===8)&&this.kick(e,.35),(a===4||a===12)&&this.snare(e,.08),a%2===1&&this.hat(e,.025))}else{a%4===0&&this.kick(e,.5),(a===4||a===12)&&this.snare(e,.15),a%2===1&&this.hat(e,.05,a===7||a===15),(a%2===0||a===15)&&this.hat(e,.02);const c=this.degree(r,-2);if((a%4===2||a%4===3)&&this.voice("sawtooth",this.midi(c),e,s*.9,.12,{lp:700,lpTo:200,q:8,r:.03}),a%4===0&&this.voice("square",this.midi(c-12),e,s*1.5,.08,{lp:300,r:.03}),o!==0||n%2===1){const l=[0,4,7,9,7,4,11,7,0,4,7,12,9,7,4,2],h=this.degree(r+l[a]%7+7*Math.floor(l[a]/7)*0,1)+(l[a]>=7?12:0);this.voice("sawtooth",this.midi(h),e,s*.8,.028,{lp:3500,lpTo:1200,q:3,send:!0,r:.04})}a===0&&n%2===0&&[0,2,4].forEach((l,h)=>{const u=this.midi(this.degree(r+l,0));this.voice("sawtooth",u,e,s*30,.02,{a:.3,r:.6,lp:1400,q:1,detune:h*7-7})})}}}const ot=new gp,Dd=800,Ho=301.993;function bp(i,t=1){const e=Dd*t,s=Ho*Ho-2*e*i;return s<=0?.2:(Ho+Math.sqrt(s))/e}const _p={0:{gain:0,vmax:250,safety:.78},1:{gain:8,vmax:330,safety:.8},2:{gain:16,vmax:470,safety:.82},3:{gain:24,vmax:620,safety:.8},4:{gain:30,vmax:760,safety:.8}};class Mp{constructor(t){var e;this.def=t,this.rng=new Zi(t.seed||t.id||1),this.tier=_p[(e=t.tier)!=null?e:1],this.gScale=t.gravity||1,this.blocks=[],this.ramps=[],this.checkpoints=[],this.coins=[],this.cores=[],this.boosters=[],this.pads=[],this.tips=[],this.path=[],this.zones={start:null,end:null},this.heading=t.heading||0,this.last=null,this.hop=0,this.section=0,this.sectionMin=[1/0],this.style=t.blockStyle||"floating",this.coinEvery=t.coinEvery||2,this.coinCounter=0,this.blockCount=0}dir(t){return[-Math.sin(t),-Math.cos(t)]}right(t){return[Math.cos(t),-Math.sin(t)]}ext(t,e,s){return Math.abs(e)*t.hx+Math.abs(s)*t.hz}expectedSpeed(){return Math.min(this.tier.vmax,250+this.tier.gain*this.hop)}maxCenterDist(t,e){return(e||this.expectedSpeed())*bp(t,this.gScale)*this.tier.safety+16}addBlock(t,e="solid",s="top"){const n=this.style==="pillars"?null:t.thick||this.rng.float(28,56),a={min:[t.cx-t.hx,n==null?-99999:t.top-n,t.cz-t.hz],max:[t.cx+t.hx,t.top,t.cz+t.hz],kind:e,mat:s,section:this.section};return this.blocks.push(a),this.blockCount++,t.top<this.sectionMin[this.section]&&(this.sectionMin[this.section]=t.top),a}platform(t,e,s,n,a,r,o,c){const l={cx:t,top:e,cz:s,hx:n,hz:a,thick:c};return l.block=this.addBlock(l,r,o),this.path.push([t,e,s]),this.last=l,l}nextPlatform({ang:t,gap:e,hx:s,hz:n,dy:a=0,kind:r="solid",mat:o="top",speed:c=null,coin:l=!0,thick:h}){const[u,f]=this.dir(t),d=this.last,g={hx:s,hz:n},m=this.ext(d,u,f),v=this.ext(g,u,f);let p=e+m+v;const x=this.maxCenterDist(a,c);p>x&&(p=Math.max(x,m+v+36));const y=d.cx+u*p,b=d.cz+f*p,A=d.top+a;if(l&&(this.coinCounter++,this.coinCounter%this.coinEvery===0)){const w=Math.max(d.top,A)+58;this.coins.push([(d.cx+y)/2,w,(d.cz+b)/2])}return this.hop++,this.platform(y,A,b,s,n,r,o,h)}size(t){const e=this.rng,s=e.range(t);if(!e.chance(.25))return[s/2,s/2];const a=s*e.float(1.3,1.9);return e.chance(.5)?[s/2,a/2]:[a/2,s/2]}start(){this.platform(0,0,0,224,224,"solid","start",64),this.zones.start={min:[-224,0,-224],max:[224,160,224]},this.spawn={pos:[0,1,96],yaw:this.heading},this.checkpoints.push({index:0,min:[-224,0,-224],max:[224,160,224],spawn:[0,1,96],yaw:this.heading,section:0})}checkpoint(t={}){const e=this.heading,s=t.gap||70,n=this.nextPlatform({ang:e,gap:s,hx:176,hz:176,dy:t.dy||0,mat:"special",thick:64});this.section++,this.sectionMin.push(n.top);const a=this.checkpoints.length,[r,o]=this.dir(e);return this.checkpoints.push({index:a,min:[n.cx-n.hx,n.top,n.cz-n.hz],max:[n.cx+n.hx,n.top+180,n.cz+n.hz],spawn:[n.cx-r*90,n.top+1,n.cz-o*90],yaw:e,section:this.section}),this.hop=0,n}finish(t={}){const e=this.heading,s=this.nextPlatform({ang:e,gap:t.gap||80,hx:240,hz:240,dy:t.dy||0,mat:"finish",thick:64});return this.zones.end={min:[s.cx-s.hx,s.top,s.cz-s.hz],max:[s.cx+s.hx,s.top+200,s.cz+s.hz]},s}hops({n:t=6,gap:e=[60,120],size:s=[112,144],dy:n=[0,0],turn:a=0,zig:r=0,kind:o="solid",jitter:c=.08,mat:l="top"}={}){const h=this.rng;let u=h.sign();for(let f=0;f<t;f++){const d=Array.isArray(a)?h.float(a[0],a[1]):a;this.heading+=d;let g=this.heading+h.float(-c,c);r&&(g+=u*r,u=-u);const[m,v]=this.size(s),p=o==="mixed"?h.chance(.35)?"fragile":"solid":o;this.nextPlatform({ang:g,gap:h.range(e),hx:m,hz:v,dy:h.range(n),kind:p,mat:p==="fragile"?"fragile":l})}}stairs({n:t=5,rise:e=[28,40],gap:s=[50,90],size:n=[112,140]}={}){this.hops({n:t,gap:s,size:n,dy:e,jitter:.12})}drop({n:t=5,fall:e=[-60,-36],gap:s=[80,140],size:n=[112,140]}={}){this.hops({n:t,gap:s,size:n,dy:e,jitter:.12})}curve({n:t=8,total:e=Math.PI/2,dir:s=null,gap:n=[60,120],size:a=[104,136]}={}){const r=Math.min(Math.abs(e),Math.PI*.85),o=this.def.heading||0,c=this.heading-o,l=s||(Math.abs(c)>.15?-Math.sign(c):this.rng.sign());this.hops({n:t,gap:n,size:a,turn:r/t*l,jitter:.04})}zigzag({n:t=8,angle:e=.55,gap:s=[60,110],size:n=[96,128]}={}){this.hops({n:t,gap:s,size:n,zig:e,jitter:.03})}pillars({n:t=8,gap:e=[70,120],size:s=[56,72]}={}){this.hops({n:t,gap:e,size:s,jitter:.15})}fragile({n:t=6,gap:e=[60,110],size:s=[104,128]}={}){this.hops({n:t,gap:e,size:s,kind:"fragile",jitter:.1})}booster({power:t=650,gap:e=[320,420],landSize:s=200}={}){const n=this.heading,a=this.nextPlatform({ang:n,gap:70,hx:112,hz:112,mat:"special"}),[r,o]=this.dir(n);this.boosters.push({min:[a.cx-80,a.top,a.cz-80],max:[a.cx+80,a.top+40,a.cz+80],dir:[r,0,o],power:t,pos:[a.cx,a.top,a.cz]});const c=this.rng.range(e);this.nextPlatform({ang:n,gap:c,hx:s/2,hz:s/2,speed:t*.95,coin:!0})}pad({power:t=720,rise:e=[180,240],gap:s=[160,240]}={}){const n=this.heading,a=this.nextPlatform({ang:n,gap:70,hx:112,hz:112,mat:"special"});this.pads.push({min:[a.cx-70,a.top,a.cz-70],max:[a.cx+70,a.top+30,a.cz+70],power:t,pos:[a.cx,a.top,a.cz]});const r=this.rng.range(e),o=Dd*this.gScale,c=t*t-2*o*r,l=(t+Math.sqrt(Math.max(0,c)))/o,u=Math.max(250,this.expectedSpeed())*l*.8,[f,d]=[140,140],[g,m]=this.dir(n),v=Math.min(this.rng.range(s)+a.hx+f,u);this.hop++,this.platform(a.cx+g*v,a.top+r,a.cz+m*v,f,d,"solid","top")}long({n:t=3,gap:e=[200,300],size:s=[140,180]}={}){for(let n=0;n<t;n++){const[a,r]=this.size(s);this.nextPlatform({ang:this.heading+this.rng.float(-.1,.1),gap:this.rng.range(e),hx:a,hz:r})}}ice({n:t=5,gap:e=[70,120],size:s=[128,176]}={}){this.hops({n:t,gap:e,size:s,kind:"ice",mat:"ice",jitter:.1})}turn(t){this.heading+=t}tip(t,e={}){const s=this.last;this.tips.push({text:t,min:[s.cx-s.hx-40,s.top-20,s.cz-s.hz-40],max:[s.cx+s.hx+40,s.top+200,s.cz+s.hz+40],keys:e.keys||null})}secret(t=!0){const e=this.last,s=this.rng.sign(),[n,a]=this.right(this.heading),[r,o]=this.dir(this.heading),c=this.rng.float(340,400),l=this.rng.float(-40,60),h=e.cx+n*c*s+r*l,u=e.cz+a*c*s+o*l,f=e.top+this.rng.float(10,40);this.addBlock({cx:h,top:f,cz:u,hx:44,hz:44,thick:36},"solid","special"),t&&this.cores.push([h,f+48,u])}snapHeading(){const t=Math.round(this.heading/(Math.PI/2));this.heading=t*(Math.PI/2)}surf({ramps:t=4,length:e=[1400,2200],drop:s=[140,220],shift:n=[80,220],halfBase:a=288,height:r=400,slope:o=.12,flipChance:c=.35}={}){this.snapHeading();const l=this.rng,h=this.heading,[u,f]=this.dir(h),[d,g]=this.right(h),m=this.last;let v=0,p=this.ext(m,u,f)+40,x=m.top-50,y=1;const b=m.cx,A=m.cz;for(let k=0;k<t;k++){const z=l.range(e),L=v+y*a*.5,O=x-z*o,V=(ft,mt,Ft)=>[b+u*ft+d*mt,Ft,A+f*ft+g*mt],$=p+z,Y=x-r,B=O-r,lt={L0:V(p,L-a,Y),R0:V(p,L+a,Y),T0:V(p,L,x),L1:V($,L-a,B),R1:V($,L+a,B),T1:V($,L,O)};this.ramps.push({pts:lt,section:this.section}),this.sectionMin[this.section]=Math.min(this.sectionMin[this.section],B);for(let ft=1;ft<=3;ft++){const mt=p+z*ft/4,Ft=x-(mt-p)*o,Yt=L-y*a*.42;this.coins.push(V(mt,Yt,Ft-r*.42+40))}this.path.push(V(p+z/2,L-y*a*.4,(x+O)/2-r*.4)),v=L-y*a*.42,p=$+l.float(140,260),x=O-l.range(s),l.chance(c)&&(y=-y),v+=l.float(-1,1)*l.range(n)*.5}const w=x+10-r*.35,S=b+u*(p+420)+d*v,C=A+f*(p+420)+g*v,M=Math.abs(u)>.5?480:360,_=Math.abs(u)>.5?360:480;this.platform(S,w,C,M,_,"solid","special",80),this.hop=4}surfCheckpoint(){const t=this.last,[e,s]=this.dir(this.heading);this.section++,this.sectionMin.push(t.top),this.checkpoints.push({index:this.checkpoints.length,min:[t.cx-t.hx,t.top,t.cz-t.hz],max:[t.cx+t.hx,t.top+200,t.cz+t.hz],spawn:[t.cx-e*200,t.top+1,t.cz-s*200],yaw:this.heading,section:this.section}),this.boosters.push({min:[t.cx+e*200-90,t.top,t.cz+s*200-90],max:[t.cx+e*200+90,t.top+40,t.cz+s*200+90],dir:[e,0,s],power:520,pos:[t.cx+e*200,t.top,t.cz+s*200]})}surfFinish(){const t=this.last;t.block.mat="finish",this.zones.end={min:[t.cx-t.hx,t.top,t.cz-t.hz],max:[t.cx+t.hx,t.top+220,t.cz+t.hz]}}build(){let t=1/0,e=-1/0;const s=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],a=l=>{for(let h=0;h<3;h++)s[h]=Math.min(s[h],l[h]),n[h]=Math.max(n[h],l[h])};for(const l of this.blocks)t=Math.min(t,l.max[1]),e=Math.max(e,l.max[1]),a([l.min[0],l.max[1],l.min[2]]),a(l.max);for(const l of this.ramps)for(const h of Object.keys(l.pts))a(l.pts[h]),t=Math.min(t,l.pts[h][1]);const r=t-(this.ramps.length?120:190);for(const l of this.blocks)l.min[1]<-9999&&(l.min[1]=r-40);const o=this.sectionMin.map((l,h)=>{var f;const u=(f=this.sectionMin[h+1])!=null?f:l;return Math.min(l,u)-(this.ramps.length?420:260)});let c=0;for(let l=1;l<this.path.length;l++){const h=this.path[l-1],u=this.path[l];c+=Math.hypot(u[0]-h[0],u[2]-h[2])+Math.abs(u[1]-h[1])*.3}return{blocks:this.blocks,ramps:this.ramps,checkpoints:this.checkpoints,coins:this.coins,cores:this.cores,boosters:this.boosters,pads:this.pads,tips:this.tips,path:this.path,zones:this.zones,spawn:this.spawn,failY:r,killBelow:o,bounds:{min:s,max:n},length:c}}}const Go=.03125;let wp=1;class Wc{constructor(t,e={}){this.id=wp++,this.planes=t,this.min=e.min||[-1/0,-1/0,-1/0],this.max=e.max||[1/0,1/0,1/0],this.solid=e.solid!==!1,this.active=!0,this.kind=e.kind||"solid",this.material=e.material||"floor",this.data=e.data||null,this.visualPlanes=e.visualPlanes||t,this.stamp=0}}function ti(i,t,e,s){return{n:[i,t,e],d:s}}function Ld(i,t,e){const s=[[1,0,0,e[0]],[-1,0,0,-t[0]],[0,1,0,e[1]],[0,-1,0,-t[1]],[0,0,1,e[2]],[0,0,-1,-t[2]]],n=i.slice();for(const a of s)i.some(o=>Math.abs(o.n[0]-a[0])<1e-6&&Math.abs(o.n[1]-a[1])<1e-6&&Math.abs(o.n[2]-a[2])<1e-6)||n.push(ti(a[0],a[1],a[2],a[3]));return n}function ko(i,t,e={}){const s=[ti(1,0,0,t[0]),ti(-1,0,0,-i[0]),ti(0,1,0,t[1]),ti(0,-1,0,-i[1]),ti(0,0,1,t[2]),ti(0,0,-1,-i[2])];return new Wc(s,{...e,min:i.slice(),max:t.slice(),visualPlanes:s})}function qc(i,t={}){const e=[[i.L0,i.T0,i.T1,i.L1],[i.R0,i.R1,i.T1,i.T0],[i.L0,i.L1,i.R1,i.R0],[i.L0,i.R0,i.T0],[i.L1,i.T1,i.R1]],s=[i.L0,i.R0,i.T0,i.L1,i.R1,i.T1],n=[0,0,0];for(const u of s)n[0]+=u[0]/6,n[1]+=u[1]/6,n[2]+=u[2]/6;const a=e.map(u=>{const f=u[0],d=u[1],g=u[2];let m=Yi([d[0]-f[0],d[1]-f[1],d[2]-f[2]],[g[0]-f[0],g[1]-f[1],g[2]-f[2]]);const v=Math.hypot(m[0],m[1],m[2]);m=[m[0]/v,m[1]/v,m[2]/v];let p=Ci(m,f);return Ci(m,n)-p>0&&(m=[-m[0],-m[1],-m[2]],p=-p),{n:m,d:p}}),r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(const u of s)for(let f=0;f<3;f++)r[f]=Math.min(r[f],u[f]),o[f]=Math.max(o[f],u[f]);const c=Ld(a,r,o),l=new Wc(c,{...t,min:r,max:o,visualPlanes:a}),h=Math.hypot(i.T1[0]-i.T0[0],i.T1[2]-i.T0[2])||1;return l.rampSlope=Math.abs(i.T0[1]-i.T1[1])/h,l.ridge=[i.T0,i.T1],t.rideDist&&(l.rideDist=t.rideDist),l}function tr(i){const t=i.visualPlanes,e=[];for(let s=0;s<t.length;s++){const n=t[s],a=n.n;let r=Math.abs(a[1])<.99?[0,1,0]:[1,0,0],o=Yi(r,a);o=Ep(o);let c=Yi(a,o);const l=[a[0]*n.d,a[1]*n.d,a[2]*n.d],h=65536;let u=[yi(l,yi(Li(o,-h),Li(c,-h))),yi(l,yi(Li(o,h),Li(c,-h))),yi(l,yi(Li(o,h),Li(c,h))),yi(l,yi(Li(o,-h),Li(c,h)))];for(let f=0;f<t.length&&u.length>=3;f++)f!==s&&(u=Sp(u,t[f]));u.length>=3&&Tp(u,a)>.01&&e.push({verts:u,normal:a.slice(),planeIndex:s})}return e}function Sp(i,t){const e=[],s=t.n;for(let n=0;n<i.length;n++){const a=i[n],r=i[(n+1)%i.length],o=Ci(s,a)-t.d,c=Ci(s,r)-t.d,l=o<=1e-4,h=c<=1e-4;if(l&&e.push(a),l!==h){const u=o/(o-c);e.push([a[0]+(r[0]-a[0])*u,a[1]+(r[1]-a[1])*u,a[2]+(r[2]-a[2])*u])}}return e}function Tp(i,t){let e=[0,0,0];for(let s=0;s<i.length;s++){const n=i[s],a=i[(s+1)%i.length];e=yi(e,Yi(n,a))}return Math.abs(Ci(e,t))*.5}function Ci(i,t){return i[0]*t[0]+i[1]*t[1]+i[2]*t[2]}function Yi(i,t){return[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]]}function yi(i,t){return[i[0]+t[0],i[1]+t[1],i[2]+t[2]]}function Li(i,t){return[i[0]*t,i[1]*t,i[2]*t]}function Ep(i){const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]}const Ii=256;class Id{constructor(){this.brushes=[],this.grid=new Map,this.stamp=1}clear(){this.brushes.length=0,this.grid.clear()}_key(t,e){return t*73856093^e*19349663}add(t){this.brushes.push(t);const e=Math.floor(t.min[0]/Ii),s=Math.floor(t.max[0]/Ii),n=Math.floor(t.min[2]/Ii),a=Math.floor(t.max[2]/Ii);t._cells=[];for(let r=e;r<=s;r++)for(let o=n;o<=a;o++){const c=this._key(r,o);let l=this.grid.get(c);l||(l=[],this.grid.set(c,l)),l.push(t),t._cells.push(c)}return t}remove(t){const e=this.brushes.indexOf(t);if(e>=0&&this.brushes.splice(e,1),t._cells)for(const s of t._cells){const n=this.grid.get(s);if(!n)continue;const a=n.indexOf(t);a>=0&&n.splice(a,1),n.length===0&&this.grid.delete(s)}}query(t,e,s){s.length=0;const n=++this.stamp,a=Math.floor(t[0]/Ii),r=Math.floor(e[0]/Ii),o=Math.floor(t[2]/Ii),c=Math.floor(e[2]/Ii);for(let l=a;l<=r;l++)for(let h=o;h<=c;h++){const u=this.grid.get(this._key(l,h));if(u)for(let f=0;f<u.length;f++){const d=u[f];d.stamp!==n&&(d.stamp=n,!(d.max[0]<t[0]||d.min[0]>e[0]||d.max[1]<t[1]||d.min[1]>e[1]||d.max[2]<t[2]||d.min[2]>e[2])&&s.push(d))}}return s}trace(t,e,s,n,a){a=a||Xc(),a.fraction=1,a.startsolid=!1,a.allsolid=!1,a.brush=null,a.normal[0]=0,a.normal[1]=0,a.normal[2]=0;const r=Vo,o=$o;for(let h=0;h<3;h++)r[h]=Math.min(t[h],e[h])+s[h]-1,o[h]=Math.max(t[h],e[h])+n[h]+1;const c=this.query(r,o,Lh);for(let h=0;h<c.length;h++){const u=c[h];if(!(!u.active||!u.solid)&&(Ap(t,e,s,n,u,a),a.allsolid))break}const l=a.fraction;return a.endpos[0]=t[0]+(e[0]-t[0])*l,a.endpos[1]=t[1]+(e[1]-t[1])*l,a.endpos[2]=t[2]+(e[2]-t[2])*l,a}overlapKind(t,e,s,n){for(let r=0;r<3;r++)Vo[r]=t[r]+e[r],$o[r]=t[r]+s[r];const a=this.query(Vo,$o,Lh);for(const r of a)if(r.kind===n&&r.active)return r;return null}}const Vo=[0,0,0],$o=[0,0,0],Lh=[];function Xc(){return{fraction:1,endpos:[0,0,0],normal:[0,0,0],brush:null,startsolid:!1,allsolid:!1}}function Ap(i,t,e,s,n,a){let r=-1,o=1,c=null,l=!1,h=!1;const u=n.planes;for(let f=0;f<u.length;f++){const d=u[f],g=d.n,m=g[0]*(g[0]<0?s[0]:e[0])+g[1]*(g[1]<0?s[1]:e[1])+g[2]*(g[2]<0?s[2]:e[2]),v=d.d-m,p=g[0]*i[0]+g[1]*i[1]+g[2]*i[2]-v,x=g[0]*t[0]+g[1]*t[1]+g[2]*t[2]-v;if(x>0&&(l=!0),p>0&&(h=!0),p>0&&(x>=Go||x>=p))return;if(!(p<=0&&x<=0))if(p>x){let y=(p-Go)/(p-x);y<0&&(y=0),y>r&&(r=y,c=d)}else{let y=(p+Go)/(p-x);y>1&&(y=1),y<o&&(o=y)}}if(!h){a.startsolid=!0,l||(a.allsolid=!0),a.fraction=0,a.brush=n;return}r<o&&r>-1&&r<a.fraction&&(r<0&&(r=0),a.fraction=r,a.normal[0]=c.n[0],a.normal[1]=c.n[1],a.normal[2]=c.n[2],a.brush=n)}function Ih(i,t,e,s,n,a,r=0,o={}){const c=[];for(let u=0;u<s;u++){const f=r+(u+.5)*(Math.PI*2/s),d=Math.cos(f),g=Math.sin(f),m=e*Math.cos(Math.PI/s);c.push(ti(d,0,g,d*i+g*t+m))}c.push(ti(0,1,0,a),ti(0,-1,0,-n));const l=[i-e,n,t-e],h=[i+e,a,t+e];return new Wc(Ld(c,l,h),{...o,min:l,max:h,visualPlanes:c})}function Cp(i,t={}){if(i.shape==="diamond"){const e=(i.min[0]+i.max[0])/2,s=(i.min[2]+i.max[2])/2,n=Math.min(i.max[0]-i.min[0],i.max[2]-i.min[2])/2*1.25;return Ih(e,s,n,4,i.min[1],i.max[1],0,t)}if(i.shape==="hex"||i.shape==="round"){const e=(i.min[0]+i.max[0])/2,s=(i.min[2]+i.max[2])/2,n=Math.min(i.max[0]-i.min[0],i.max[2]-i.min[2])/2,a=i.shape==="hex"?6:12;return Ih(e,s,n/Math.cos(Math.PI/a),a,i.min[1],i.max[1],0,t)}return ko(i.min,i.max,t)}const ks={tickRate:100,gravity:800,accelerate:6.5,airAccelerate:220,airCap:33,friction:6.2,stopSpeed:100,maxSpeed:290,jumpImpulse:318,boostLift:1.15,fallGravity:1.25,maxVelocity:3500,stepSize:18,minWalkNormal:.7,nonJumpVelocity:140},Xl=[-16,0,-16],oo=[16,72,16],Uh=64,Rp=5;class Ud{constructor(){this.origin=[0,0,0],this.velocity=[0,0,0],this.onGround=!1,this.groundBrush=null,this.groundNormal=[0,1,0],this.yaw=0,this.pitch=0,this.jumpHeldLast=!1,this.gravityScale=1,this.surfing=!1,this.events=[],this.lastLandSpeed=0,this.airTicks=0,this.groundTicks=0}reset(t,e=0){this.origin=t.slice(),this.velocity=[0,0,0],this.onGround=!1,this.groundBrush=null,this.yaw=e,this.pitch=0,this.airTicks=0,this.groundTicks=0,this.surfing=!1}horizontalSpeed(){return Math.hypot(this.velocity[0],this.velocity[2])}}const Ea=Xc(),Nh=Xc(),Ve=[0,0,0];function zh(i,t,e,s){const n=(i[0]*t[0]+i[1]*t[1]+i[2]*t[2])*s;e[0]=i[0]-t[0]*n,e[1]=i[1]-t[1]*n,e[2]=i[2]-t[2]*n;const a=e[0]*t[0]+e[1]*t[1]+e[2]*t[2];a<0&&(e[0]-=t[0]*a,e[1]-=t[1]*a,e[2]-=t[2]*a)}class Nd{constructor(t){this.world=t,this.params={...ks}}traceHull(t,e,s){return this.world.trace(t,e,Xl,oo,s)}tick(t,e,s){const n=this.params;if(t.events.length=0,t.ladderCooldown>0&&t.ladderCooldown--,e.ladder&&!(t.ladderCooldown>0)){this.ladderMove(t,e,s);return}const a=n.gravity*t.gravityScale,r=()=>t.velocity[1]<0?a*n.fallGravity:a;if(t.onGround||(t.velocity[1]-=r()*.5*s),e.jump&&(e.autoHop||!t.jumpHeldLast)&&t.onGround){const w=-Math.sin(t.yaw),S=-Math.cos(t.yaw),C=Math.cos(t.yaw),M=-Math.sin(t.yaw);let _=w*e.forward+C*e.side,k=S*e.forward+M*e.side;const z=Math.hypot(_,k),L=Math.hypot(t.velocity[0],t.velocity[2]),O=n.maxSpeed*.96;if(z>.1&&L<O){_/=z,k/=z,t.velocity[0]+=_*(O-L),t.velocity[2]+=k*(O-L);const V=Math.hypot(t.velocity[0],t.velocity[2]);V>O&&(t.velocity[0]*=O/V,t.velocity[2]*=O/V)}t.velocity[1]=n.jumpImpulse,t.onGround=!1,t.groundBrush=null,t.events.push("jump"),t.velocity[1]-=a*.5*s}t.jumpHeldLast=e.jump,t.onGround&&t.groundTicks>=3&&this.friction(t,s),this.checkVelocity(t);const c=Math.sin(t.yaw),l=Math.cos(t.yaw),h=-c,u=-l,f=l,d=-c;let g=e.forward*n.maxSpeed,m=e.side*n.maxSpeed,v=h*g+f*m,p=u*g+d*m,x=Math.hypot(v,p),y=0,b=0;x>1e-4&&(y=v/x,b=p/x),x>n.maxSpeed&&(x=n.maxSpeed),t.onGround?this.walkMove(t,y,b,x,s):this.airMove(t,y,b,x,s);const A=t.onGround;this.categorizePosition(t),!A&&t.onGround&&(t.lastLandSpeed=-t.velocity[1],t.events.push("land")),t.onGround?t.velocity[1]=0:t.velocity[1]-=r()*.5*s,this.checkVelocity(t),t.onGround?(t.groundTicks++,t.airTicks=0):(t.airTicks++,t.groundTicks=0)}ladderMove(t,e,s){const n=e.ladder,a=n.normal,r=e.jump&&!t.jumpHeldLast;if(t.jumpHeldLast=e.jump,t.onLadder=!0,r){t.velocity[0]=a[0]*270,t.velocity[1]=160,t.velocity[2]=a[2]*270,t.ladderCooldown=30,t.onGround=!1,t.onLadder=!1,t.events.push("jump"),this.tryPlayerMove(t,s);return}let o=0;e.forward!==0&&(o=e.forward*210*(t.pitch<-.4?-1:1));const c=Math.cos(t.yaw),l=-Math.sin(t.yaw);let h=c*e.side*130,u=l*e.side*130;const f=h*a[0]+u*a[2];h-=a[0]*f,u-=a[2]*f,h-=a[0]*30,u-=a[2]*30,o>0&&t.origin[1]>n.top-40&&(h-=a[0]*220,u-=a[2]*220,o=Math.max(o,160)),t.velocity[0]=h,t.velocity[1]=o,t.velocity[2]=u,this.tryPlayerMove(t,s),this.categorizePosition(t),t.onGround&&o<=0&&(t.velocity[1]=0)}checkVelocity(t){const e=this.params.maxVelocity;for(let s=0;s<3;s++)t.velocity[s]>e?t.velocity[s]=e:t.velocity[s]<-e&&(t.velocity[s]=-e)}friction(t,e){const s=this.params,n=t.velocity,a=Math.hypot(n[0],n[1],n[2]);if(a<.1)return;let r=s.friction;t.groundBrush&&t.groundBrush.kind==="ice"&&(r*=.08);const c=(a<s.stopSpeed?s.stopSpeed:a)*r*e;let l=a-c;l<0&&(l=0),l/=a,n[0]*=l,n[1]*=l,n[2]*=l}accelerate(t,e,s,n,a,r){const o=t.velocity,c=o[0]*e+o[2]*s,l=n-c;if(l<=0)return;let h=a*r*n;h>l&&(h=l),o[0]+=h*e,o[2]+=h*s}airAccelerate(t,e,s,n,a,r){const o=t.velocity;let c=n;c>this.params.airCap&&(c=this.params.airCap);const l=o[0]*e+o[2]*s,h=c-l;if(h<=0)return;let u=a*n*r;u>h&&(u=h),o[0]+=u*e,o[2]+=u*s}walkMove(t,e,s,n,a){const r=t.velocity;r[1]=0;let o=this.params.accelerate;if(t.groundBrush&&t.groundBrush.kind==="ice"&&(o*=.15),this.accelerate(t,e,s,n,o,a),r[1]=0,Math.hypot(r[0],r[2])<1){r[0]=0,r[2]=0;return}Ve[0]=t.origin[0]+r[0]*a,Ve[1]=t.origin[1],Ve[2]=t.origin[2]+r[2]*a;const l=this.traceHull(t.origin,Ve,Ea);if(l.fraction===1){t.origin[0]=l.endpos[0],t.origin[1]=l.endpos[1],t.origin[2]=l.endpos[2],this.stayOnGround(t);return}this.stepMove(t,a),this.stayOnGround(t)}airMove(t,e,s,n,a){this.airAccelerate(t,e,s,n,this.params.airAccelerate,a),this.tryPlayerMove(t,a)}stepMove(t,e){const s=this.params,n=t.origin.slice(),a=t.velocity.slice();this.tryPlayerMove(t,e);const r=t.origin.slice(),o=t.velocity.slice();t.origin[0]=n[0],t.origin[1]=n[1],t.origin[2]=n[2],t.velocity[0]=a[0],t.velocity[1]=a[1],t.velocity[2]=a[2],Ve[0]=t.origin[0],Ve[1]=t.origin[1]+s.stepSize,Ve[2]=t.origin[2];let c=this.traceHull(t.origin,Ve,Ea);if(!c.startsolid&&!c.allsolid&&(t.origin[0]=c.endpos[0],t.origin[1]=c.endpos[1],t.origin[2]=c.endpos[2]),this.tryPlayerMove(t,e),Ve[0]=t.origin[0],Ve[1]=t.origin[1]-s.stepSize,Ve[2]=t.origin[2],c=this.traceHull(t.origin,Ve,Ea),c.fraction<1&&c.normal[1]<s.minWalkNormal){t.origin[0]=r[0],t.origin[1]=r[1],t.origin[2]=r[2],t.velocity[0]=o[0],t.velocity[1]=o[1],t.velocity[2]=o[2];return}!c.startsolid&&!c.allsolid&&(t.origin[0]=c.endpos[0],t.origin[1]=c.endpos[1],t.origin[2]=c.endpos[2]);const l=t.origin,h=(r[0]-n[0])**2+(r[2]-n[2])**2,u=(l[0]-n[0])**2+(l[2]-n[2])**2;h>u?(t.origin[0]=r[0],t.origin[1]=r[1],t.origin[2]=r[2],t.velocity[0]=o[0],t.velocity[1]=o[1],t.velocity[2]=o[2]):(t.velocity[1]=o[1],l[1]-n[1]>1&&t.events.push("step"))}stayOnGround(t){const e=this.params,s=[t.origin[0],t.origin[1]+2,t.origin[2]],n=[t.origin[0],t.origin[1]-e.stepSize,t.origin[2]];let a=this.traceHull(t.origin,s,Nh);s[0]=a.endpos[0],s[1]=a.endpos[1],s[2]=a.endpos[2],a=this.traceHull(s,n,Nh),a.fraction>0&&a.fraction<1&&!a.startsolid&&a.normal[1]>=e.minWalkNormal&&Math.abs(t.origin[1]-a.endpos[1])>.5&&(t.origin[0]=a.endpos[0],t.origin[1]=a.endpos[1],t.origin[2]=a.endpos[2])}tryPlayerMove(t,e){const s=t.velocity,n=s.slice(),a=s.slice(),r=[],o=[0,0,0];let c=e,l=0,h=0;t.surfing=!1;for(let u=0;u<4&&!(s[0]===0&&s[1]===0&&s[2]===0);u++){Ve[0]=t.origin[0]+s[0]*c,Ve[1]=t.origin[1]+s[1]*c,Ve[2]=t.origin[2]+s[2]*c;const f=this.traceHull(t.origin,Ve,Ea);if(l+=f.fraction,f.allsolid)return s[0]=s[1]=s[2]=0,4;if(f.fraction>0&&(t.origin[0]=f.endpos[0],t.origin[1]=f.endpos[1],t.origin[2]=f.endpos[2],n[0]=s[0],n[1]=s[1],n[2]=s[2],r.length=0),f.fraction===1)break;const d=f.normal;if(d[1]>.7&&(h|=1),d[1]===0&&(h|=2),d[1]>.05&&d[1]<this.params.minWalkNormal&&(t.surfing=!0,t.surfNormal=[d[0],d[1],d[2]],t.surfBrush=f.brush),f.brush&&f.brush.kind==="bouncy"&&d[1]>.7&&s[1]<-200&&t.events.push("bounce"),c-=c*f.fraction,r.length>=Rp){s[0]=s[1]=s[2]=0;break}let g=!1;for(let m=0;m<r.length;m++)if(d[0]*r[m][0]+d[1]*r[m][1]+d[2]*r[m][2]>.99){g=!0;break}if(g){s[0]+=d[0],s[1]+=d[1],s[2]+=d[2];continue}if(r.push([d[0],d[1],d[2]]),r.length===1&&!t.onGround)zh(n,r[0],o,1),s[0]=n[0]=o[0],s[1]=n[1]=o[1],s[2]=n[2]=o[2];else{let m;for(m=0;m<r.length;m++){zh(n,r[m],s,1);let p;for(p=0;p<r.length&&!(p!==m&&s[0]*r[p][0]+s[1]*r[p][1]+s[2]*r[p][2]<-1e-4);p++);if(p===r.length)break}if(m===r.length){if(r.length!==2){s[0]=s[1]=s[2]=0;break}const p=r[0],x=r[1];let y=p[1]*x[2]-p[2]*x[1],b=p[2]*x[0]-p[0]*x[2],A=p[0]*x[1]-p[1]*x[0];const w=Math.hypot(y,b,A)||1;y/=w,b/=w,A/=w;const S=y*s[0]+b*s[1]+A*s[2];s[0]=y*S,s[1]=b*S,s[2]=A*S}if(s[0]*a[0]+s[1]*a[1]+s[2]*a[2]<=0){s[0]=s[1]=s[2]=0;break}}}return l===0&&(s[0]=s[1]=s[2]=0),h}categorizePosition(t){const e=this.params;if(Ve[0]=t.origin[0],Ve[1]=t.origin[1]-2,Ve[2]=t.origin[2],t.velocity[1]>e.nonJumpVelocity){t.onGround=!1,t.groundBrush=null;return}const s=this.traceHull(t.origin,Ve,Ea);s.fraction===1||s.normal[1]<e.minWalkNormal?(t.onGround=!1,t.groundBrush=null,s.fraction<1&&s.normal[1]>.05&&(t.surfing=!0,t.surfNormal=[s.normal[0],s.normal[1],s.normal[2]],t.surfBrush=s.brush)):(t.onGround=!0,t.groundBrush=s.brush,t.groundNormal[0]=s.normal[0],t.groundNormal[1]=s.normal[1],t.groundNormal[2]=s.normal[2],!s.startsolid&&s.fraction>0&&(t.origin[0]=s.endpos[0],t.origin[1]=s.endpos[1],t.origin[2]=s.endpos[2]))}}function Pp(i,t=1){const e=ks.gravity*t;return i/e*(1+1/Math.sqrt(ks.fallGravity))}function zd(i){if(i.onGround||!i.surfing||!i.surfNormal||i.surfNormal[1]>=ks.minWalkNormal)return null;const t=i.surfNormal,e=i.velocity,s=Math.hypot(e[0],e[2])||1,n=e[0]/s,a=e[2]/s;let r=-t[0],o=-t[2];const c=r*n+o*a;r-=c*n,o-=c*a;const l=Math.hypot(r,o);if(l<1e-4)return null;r/=l,o/=l;const h=i.surfBrush,u=h&&h.rampSlope!=null?h.rampSlope:.13;let f=Math.max(0,Math.min(1,(-u*s-e[1])/40));if(h&&h.rideDist&&h.ridge){const[m,v]=h.ridge,p=v[0]-m[0],x=v[2]-m[2],y=Math.hypot(p,x)||1,b=Math.abs(((i.origin[0]-m[0])*x-(i.origin[2]-m[2])*p)/y);f=Math.max(0,Math.min(1,.5+(b-h.rideDist)/70+(-u*s-e[1])/90))}const d=Math.sin(i.yaw),g=Math.cos(i.yaw);return{forward:(r*-d+o*-g)*f,side:(r*g+o*-d)*f}}function kp(i,t,e){const s=ks.gravity*(i.gravityScale||1),n=s*ks.fallGravity,a=i.origin,r=Math.max(e,a[1]+60,t[1]+60),o=Math.sqrt(2*s*(r-a[1])),c=o/s+Math.sqrt(2*(r-t[1])/n);return i.velocity[0]=(t[0]-a[0])/c,i.velocity[1]=o,i.velocity[2]=(t[2]-a[2])/c,i.onGround=!1,i.groundBrush=null,c}function Dp(i,t,e,s=1.05){const n=ks.gravity*(i.gravityScale||1),a=n*ks.fallGravity,r=i.origin,o=Math.hypot(i.velocity[0],i.velocity[2]),c=e[0]-t[0],l=e[2]-t[2],h=Math.hypot(c,l)||1,u=c/h,f=l/h,d=(r[0]-t[0])*u+(r[2]-t[2])*f,g=Math.min(h-220,Math.max(260,d+Math.max(o,500)*1.5)),m=[t[0]+u*g,t[1],t[2]+f*g],v=m[0]-r[0],p=m[2]-r[2],x=Math.hypot(v,p)||1,y=Math.max(o*s,320),b=x/y,A=m[1]-r[1],w=M=>{if(M<=0)return M*b-a*b*b/2;const _=M/n;return b<=_?M*b-n*b*b/2:M*M/(2*n)-a*(b-_)**2/2};let S=-3e3,C=5e3;for(let M=0;M<60;M++){const _=(S+C)/2;w(_)<A?S=_:C=_}return i.velocity[0]=v/x*y,i.velocity[1]=(S+C)/2,i.velocity[2]=p/x*y,i.onGround=!1,i.groundBrush=null,b}const _n={proto:{name:"Proto Grid",sky:{top:"#2a6fd6",horizon:"#bfe3ff",bottom:"#6d8fb0",sun:"#fff3d6",sunDir:[.4,.55,-.6],sunSize:.9994,glow:.35,clouds:.75,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#b9d8f2",density:11e-5},light:{sun:"#fff1dc",sunI:2.6,sky:"#cfe6ff",ground:"#6a5a48",hemiI:1.1,env:.55},top:{tex:"dev",base:"#e48a3c",line:"#fff4e6",label:"64",rough:.75,metal:0},side:{tex:"dev",base:"#8d949c",line:"#e8eef4",label:"32",rough:.85,metal:0},special:{tex:"dev",base:"#3c8de4",line:"#e6f2ff",label:"CP",rough:.7,metal:0},trim:"#ffb04a",trimIntensity:1.2,fail:"water",failColor:"#1f78b4",particles:"dust",decor:"pillars",accent:"#ffb347"},neon:{name:"Neon District",sky:{top:"#05010f",horizon:"#3b0f5c",bottom:"#0a0218",sun:"#ff4fd8",sunDir:[0,.12,-1],sunSize:.997,glow:.8,clouds:.15,cloudColor:"#5a1f7a",stars:.9,aurora:0,nebula:.25,planet:0,synthSun:1},fog:{color:"#1c0830",density:16e-5},light:{sun:"#ff8af0",sunI:1.2,sky:"#7a5cff",ground:"#1a0a2a",hemiI:.9,env:.9},top:{tex:"neon",base:"#0d1024",glow:"#00e5ff",rough:.35,metal:.6},side:{tex:"metal",base:"#262a3c",rough:.4,metal:.8},special:{tex:"neon",base:"#140a24",glow:"#ff3cf0",rough:.35,metal:.6},trim:"#ff2bd6",trimIntensity:3.2,fail:"void",failColor:"#b04cff",particles:"sparks",decor:"city",accent:"#00e5ff"},dunes:{name:"Sunset Dunes",sky:{top:"#3b4f9a",horizon:"#ffb46b",bottom:"#c9824f",sun:"#ffd28a",sunDir:[-.7,.12,-.7],sunSize:.9992,glow:.9,clouds:.45,cloudColor:"#ffc49a",stars:.05,aurora:0,nebula:0,planet:0},fog:{color:"#e9a877",density:13e-5},light:{sun:"#ffc78a",sunI:2.8,sky:"#ffd7b0",ground:"#7a4a2a",hemiI:.9,env:.5},top:{tex:"sand",base:"#d9a86c",rough:.9,metal:0},side:{tex:"sand",base:"#b8834f",rough:.95,metal:0},special:{tex:"tiles",base:"#3a9fb0",grout:"#d8c39a",rough:.5,metal:.1},trim:"#ffd27a",trimIntensity:1,fail:"sand",failColor:"#c08a4e",particles:"dust",decor:"mesas",accent:"#ffcf70"},glacier:{name:"Glacier Peak",sky:{top:"#061733",horizon:"#3e7aa8",bottom:"#14304d",sun:"#dff6ff",sunDir:[.3,.25,.9],sunSize:.9996,glow:.3,clouds:.2,cloudColor:"#9fc4e6",stars:.7,aurora:1,nebula:0,planet:0},fog:{color:"#5c87ad",density:14e-5},light:{sun:"#cfeeff",sunI:2,sky:"#9ad4ff",ground:"#2b4058",hemiI:1.2,env:.8},top:{tex:"ice",rough:.15,metal:.1},side:{tex:"concrete",base:"#7f97ad",rough:.7,metal:0},special:{tex:"hex",base:"#0e2a44",glow:"#6ef3ff",rough:.3,metal:.5},trim:"#6ef3ff",trimIntensity:2.2,fail:"water",failColor:"#0b3a5c",particles:"snow",decor:"crystals",accent:"#8ef0ff"},inferno:{name:"Inferno Core",sky:{top:"#12020a",horizon:"#a8241a",bottom:"#2a0505",sun:"#ff8a3a",sunDir:[.5,.2,-.8],sunSize:.998,glow:1,clouds:.6,cloudColor:"#4a0f0a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#4a0f08",density:18e-5},light:{sun:"#ff9a5a",sunI:1.8,sky:"#ff6a3a",ground:"#200404",hemiI:.8,env:.6},top:{tex:"basalt",rough:.85,metal:0},side:{tex:"basalt",rough:.9,metal:0},special:{tex:"metal",base:"#5a3a30",rough:.5,metal:.8,accent:"#ff7a1a"},trim:"#ff5a1a",trimIntensity:2.6,fail:"lava",failColor:"#ff5a1a",particles:"embers",decor:"spires",accent:"#ff7a2a"},temple:{name:"Sky Temple",sky:{top:"#3d8be6",horizon:"#f2f6ff",bottom:"#ffffff",sun:"#fffaf0",sunDir:[-.3,.7,-.5],sunSize:.9994,glow:.4,clouds:.95,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#e6efff",density:1e-4},light:{sun:"#fff6e8",sunI:3,sky:"#d9ecff",ground:"#c7b89c",hemiI:1.2,env:.7},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.25,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.35,metal:0},special:{tex:"tiles",base:"#e8c766",grout:"#8f7a3e",rough:.3,metal:.8},trim:"#ffd56a",trimIntensity:1.4,fail:"clouds",failColor:"#ffffff",particles:"petals",decor:"islands",accent:"#ffd56a"},toxic:{name:"Toxic Labs",sky:{top:"#0d1a12",horizon:"#4f6b3a",bottom:"#1a2414",sun:"#d4ff8a",sunDir:[.2,.35,.9],sunSize:.999,glow:.6,clouds:.7,cloudColor:"#3a4a2a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#2e3d22",density:17e-5},light:{sun:"#e5ffb0",sunI:1.8,sky:"#a8d080",ground:"#1a2010",hemiI:1,env:.7},top:{tex:"metal",base:"#8a929a",rough:.45,metal:.85,accent:"#e8c31a"},side:{tex:"metal",base:"#5c646c",rough:.5,metal:.85},special:{tex:"hazard",rough:.6,metal:.2},trim:"#7dff3a",trimIntensity:2.4,fail:"toxic",failColor:"#6aff2a",particles:"spores",decor:"tanks",accent:"#9dff4a"},orbit:{name:"Orbital Station",sky:{top:"#000004",horizon:"#06081a",bottom:"#000000",sun:"#ffffff",sunDir:[.8,.3,-.5],sunSize:.9997,glow:.25,clouds:0,cloudColor:"#000000",stars:1,aurora:0,nebula:1,planet:1},fog:{color:"#05060f",density:5e-5},light:{sun:"#ffffff",sunI:3,sky:"#5a6aa8",ground:"#0a0a14",hemiI:.7,env:.9},top:{tex:"hex",base:"#1c2233",glow:"#4cc9ff",rough:.35,metal:.7},side:{tex:"metal",base:"#d8dde4",rough:.35,metal:.9},special:{tex:"neon",base:"#0a1020",glow:"#ffb84c",rough:.3,metal:.6},trim:"#4cc9ff",trimIntensity:2.8,fail:"void",failColor:"#3a6aff",particles:"none",decor:"asteroids",accent:"#4cc9ff",gravity:.6},w_ruins:{name:"Marble Ruins",sky:{top:"#2f7fe6",horizon:"#d9efff",bottom:"#ffffff",sun:"#fff6e0",sunDir:[.35,.62,-.55],sunSize:.9994,glow:.35,clouds:.9,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#d6ebff",density:8e-5},light:{sun:"#fff4e2",sunI:2.9,sky:"#d7ecff",ground:"#9bb07a",hemiI:1.25,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ffd56a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"dust",decor:"none",accent:"#ffd56a"},w_sakura:{name:"Sakura Sky",sky:{top:"#6aa8f0",horizon:"#ffe1f0",bottom:"#fff4fa",sun:"#fff2f6",sunDir:[-.4,.55,-.6],sunSize:.9994,glow:.5,clouds:1,cloudColor:"#fff0f6",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#f5dceb",density:9e-5},light:{sun:"#fff0f4",sunI:2.7,sky:"#ffe6f2",ground:"#c99ab0",hemiI:1.3,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff8fc7",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"petals",decor:"none",accent:"#ff8fc7"},w_tropic:{name:"Tropic Pier",sky:{top:"#1f8fe0",horizon:"#bff3ff",bottom:"#e6fbff",sun:"#fff8e0",sunDir:[.5,.6,-.5],sunSize:.9994,glow:.45,clouds:.7,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#c8f0ff",density:7e-5},light:{sun:"#fff2d6",sunI:3,sky:"#d0f4ff",ground:"#d9c08a",hemiI:1.2,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#2fd0c0",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"none",decor:"none",accent:"#2fd0c0"},w_canyon:{name:"Red Canyon",sky:{top:"#3c74c9",horizon:"#ffd3a0",bottom:"#f6c48c",sun:"#ffe0b0",sunDir:[-.6,.35,-.7],sunSize:.9994,glow:.8,clouds:.4,cloudColor:"#ffe2c4",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#f0c49a",density:11e-5},light:{sun:"#ffd9a8",sunI:2.9,sky:"#ffe2c0",ground:"#a0603a",hemiI:1,env:.5},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff9a4a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"dust",decor:"none",accent:"#ff9a4a"},w_frost:{name:"Frost Peaks",sky:{top:"#5c9ee8",horizon:"#e8f6ff",bottom:"#ffffff",sun:"#ffffff",sunDir:[.3,.5,-.7],sunSize:.9994,glow:.4,clouds:.8,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#e4f2ff",density:12e-5},light:{sun:"#f4f9ff",sunI:2.6,sky:"#e4f2ff",ground:"#b8c8d8",hemiI:1.3,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#7fd3ff",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"snow",decor:"none",accent:"#7fd3ff"},w_toys:{name:"Toy Blocks",sky:{top:"#2e8cff",horizon:"#bfe4ff",bottom:"#ffffff",sun:"#fffaf0",sunDir:[.4,.65,-.5],sunSize:.9994,glow:.3,clouds:.85,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#cfe8ff",density:7e-5},light:{sun:"#ffffff",sunI:2.8,sky:"#dcefff",ground:"#ffd6a0",hemiI:1.3,env:.55},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ffcc33",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"none",decor:"none",accent:"#ffcc33"},w_volcano:{name:"Volcano Rim",sky:{top:"#3a1d2e",horizon:"#ff7a3a",bottom:"#ff5a1e",sun:"#ffb070",sunDir:[.5,.2,-.6],sunSize:.9994,glow:1,clouds:.5,cloudColor:"#ff9a6a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#8a3a2a",density:14e-5},light:{sun:"#ffb37a",sunI:2.4,sky:"#ff9a6a",ground:"#3a1a12",hemiI:.9,env:.4},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff7a2a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"embers",decor:"none",accent:"#ff7a2a"},w_jungle:{name:"Jungle Temple",sky:{top:"#3f8fd0",horizon:"#d8f5d0",bottom:"#e9ffe2",sun:"#fff6d6",sunDir:[-.3,.6,-.6],sunSize:.9994,glow:.5,clouds:.75,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#cfe8c4",density:12e-5},light:{sun:"#fff1cf",sunI:2.8,sky:"#e0f5d8",ground:"#5f7f3a",hemiI:1.2,env:.55},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#8fdc5a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"spores",decor:"none",accent:"#8fdc5a"}},Le={facility:{name:"Facility",base:"proto",liquid:"water",roof:!1,ramp:{photo:"concrete",tint:"#eef1f4",rough:.8,scale:1},wall:{photo:"concrete",tint:"#d7dbe0",rough:.92,scale:1},pillar:{photo:"metal2",tint:"#c9d0d8",rough:.6,metal:.6,scale:2},floor:{photo:"tiles",tint:"#e8e4dc",rough:.55,scale:2},stem:{photo:"metal",tint:"#9aa4ae",rough:.55,metal:.7,scale:3},ceiling:{photo:"corrugated",tint:"#b9c0c8",rough:.7,metal:.5,scale:2},beam:{photo:"metal2",tint:"#8f99a4",rough:.6,metal:.7,scale:2},pitfloor:{photo:"concrete2",tint:"#7b858f",rough:1,scale:1},block:{color:"#f2851e",edge:"#3a1f06"},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e63b2e",edge:"#3a0b06"},trim:"#ffb347",lamp:"#ffe6b8",cornice:"#5d6670"},temple:{name:"Sun Temple",base:"dunes",liquid:"lava",roof:!1,ramp:{photo:"sandtiles",tint:"#ffe2b4",rough:.85,scale:1.5},wall:{photo:"sandbricks",tint:"#f0d6a8",rough:.95,scale:1.5},pillar:{photo:"sandtiles",tint:"#e9c58a",rough:.9,scale:1},floor:{photo:"sandtiles",tint:"#ffe0b0",rough:.85,scale:1.5},stem:{photo:"sandbricks",tint:"#c99b62",rough:.95,scale:2},ceiling:{photo:"planks",rough:.8,scale:2},beam:{photo:"planks",tint:"#b07a4a",rough:.8,scale:2},pitfloor:{photo:"rock",tint:"#5a3a28",rough:1,scale:1},block:{color:"#d9a35b",edge:"#4a2a10"},special:{color:"#2fb39a",edge:"#08332b"},fragile:{color:"#b8452a",edge:"#3a1006"},trim:"#ff9a3a",lamp:"#ffb066",cornice:"#a87a48"},neon:{base:"neon",liquid:"void",roof:!1,wall:{photo:"metal",tint:"#3a3f58",rough:.45,metal:.8,scale:2},pillar:{photo:"metal2",tint:"#22253a",rough:.35,metal:.9,scale:2},floor:{proc:"neon",base:"#0d1024",glow:"#00e5ff"},stem:{photo:"metal2",tint:"#1c1f30",rough:.4,metal:.9,scale:3},ceiling:{photo:"metal",tint:"#1a1c2a",rough:.5,metal:.8,scale:2},beam:{photo:"metal2",tint:"#2a2d44",rough:.4,metal:.9,scale:2},pitfloor:{photo:"metal2",tint:"#0c0c14",rough:.5,scale:1},block:{color:"#15182c",edge:"#0a0c18",glow:"#00e5ff"},special:{color:"#1a0f2c",edge:"#0a0612",glow:"#ff3cf0"},fragile:{color:"#2a0c14",edge:"#12040a",glow:"#ff4d4d"},trim:"#ff2bd6",lamp:"#7af7ff",cornice:"#ff2bd6"},castle:{base:"inferno",liquid:"lava",roof:!1,ramp:{photo:"paving",tint:"#d8ccbc",rough:.9,scale:1.5},wall:{photo:"bricks",tint:"#b88a78",rough:.95,scale:1.5},pillar:{photo:"paving",tint:"#9a8f86",rough:.95,scale:1},floor:{photo:"paving",tint:"#c2b6a8",rough:.95,scale:1.5},stem:{photo:"rock",tint:"#7a6a62",rough:1,scale:2},ceiling:{photo:"wood",rough:.8,scale:2},beam:{photo:"wood",tint:"#7a5232",rough:.85,scale:2},pitfloor:{photo:"rock",tint:"#3a2018",rough:1,scale:1},block:{color:"#8f7d6c",edge:"#2a201a"},special:{color:"#c9a03a",edge:"#3a2a08"},fragile:{color:"#a3402a",edge:"#2a0b06"},trim:"#ff6a2a",lamp:"#ffa04a",cornice:"#6a5a50"},glacier:{base:"glacier",liquid:"water",roof:!1,ramp:{photo:"ice",tint:"#cfe8ff",rough:.25,scale:1},wall:{photo:"ice",tint:"#cfe8ff",rough:.25,metal:.1,scale:1},pillar:{photo:"snow",tint:"#ffffff",rough:.8,scale:1},floor:{photo:"snow",tint:"#f4f9ff",rough:.85,scale:1.5},stem:{photo:"ice",tint:"#a9d4ff",rough:.3,scale:2},ceiling:{photo:"ice",rough:.3,scale:1},beam:{photo:"snow",rough:.8,scale:1},pitfloor:{photo:"rock",tint:"#33475a",rough:1,scale:1},block:{color:"#e9f6ff",edge:"#3d7fb8"},special:{color:"#5fe0ff",edge:"#0a3550"},fragile:{color:"#ff8a7a",edge:"#5a1a12"},trim:"#6ef3ff",lamp:"#bff6ff",cornice:"#8fb8d8"},lab:{base:"toxic",liquid:"toxic",roof:!0,wall:{photo:"plaster",tint:"#e6eee6",rough:.7,scale:1},pillar:{photo:"diamond",tint:"#c8ccc8",rough:.5,metal:.7,scale:2},floor:{photo:"tiles",tint:"#dfe8e0",rough:.5,scale:2},stem:{photo:"metal",tint:"#8a948e",rough:.5,metal:.8,scale:3},ceiling:{photo:"metal2",tint:"#a8b0aa",rough:.6,metal:.6,scale:2},beam:{photo:"diamond",tint:"#9aa29c",rough:.5,metal:.8,scale:2},pitfloor:{photo:"metal2",tint:"#2a332a",rough:.6,scale:1},block:{color:"#e9eef0",edge:"#2d6b3a"},special:{color:"#ffd23a",edge:"#3a2c06"},fragile:{color:"#e5483a",edge:"#3a0f0a"},trim:"#7dff3a",lamp:"#eaffd8",cornice:"#7a857c"},grid:{name:"Classic",base:"proto",liquid:"water",roof:!1,ramp:{proc:"dev",base:"#5d9be8",line:"#e6f2ff",label:"SURF"},wall:{proc:"dev",base:"#9aa3ad",line:"#eef3f8",label:"64"},pillar:{proc:"dev",base:"#7d8690",line:"#dfe6ee",label:"32"},floor:{proc:"dev",base:"#c7ccd2",line:"#ffffff",label:"128"},stem:{proc:"dev",base:"#6e7780",line:"#cfd6de",label:"16"},ceiling:{proc:"dev",base:"#8f98a2",line:"#e6ecf2",label:"64"},beam:{proc:"dev",base:"#6e7780",line:"#cfd6de",label:"16"},pitfloor:{proc:"dev",base:"#4e5862",line:"#9aa4ae",label:""},block:{color:"#ff8a1e",edge:"#3a1f06"},special:{color:"#3aa0ff",edge:"#0b2246"},fragile:{color:"#ff3d3d",edge:"#3a0606"},trim:"#ffb04a",lamp:"#ffffff",cornice:"#6e7780"},station:{base:"orbit",liquid:"void",roof:!1,wall:{photo:"metal",tint:"#d8dee6",rough:.4,metal:.8,scale:2},pillar:{photo:"diamond",tint:"#b9c2cc",rough:.4,metal:.9,scale:2},floor:{proc:"hex",base:"#1c2233",glow:"#4cc9ff"},stem:{photo:"metal2",tint:"#5a6470",rough:.4,metal:.9,scale:3},ceiling:{photo:"metal",rough:.4,metal:.8,scale:2},beam:{photo:"metal2",rough:.4,metal:.9,scale:2},pitfloor:{photo:"metal2",tint:"#0a0c14",rough:.5,scale:1},block:{color:"#cfd8e4",edge:"#24476a",glow:"#4cc9ff"},special:{color:"#ffb84c",edge:"#4a2c06"},fragile:{color:"#ff6a5a",edge:"#4a120a"},trim:"#4cc9ff",lamp:"#d8f2ff",cornice:"#8a96a4"},keep:{name:"Castle",base:"w_ruins",liquid:"lava",roof:!1,ramp:{photo:"paving",tint:"#efe4d4",rough:.85,scale:1.5},wall:{photo:"bricks",tint:"#d6c4b2",rough:.95,scale:1.5},pillar:{photo:"paving",tint:"#bdb1a4",rough:.95,scale:1},floor:{photo:"paving",tint:"#dcd0c0",rough:.9,scale:1.5},stem:{photo:"rock",tint:"#8f8076",rough:1,scale:2},ceiling:{photo:"wood",tint:"#a8805e",rough:.85,scale:2},beam:{photo:"wood",tint:"#6e4c32",rough:.85,scale:2},pitfloor:{photo:"rock",tint:"#3a2a22",rough:1,scale:1},block:{color:"#e2a24e",edge:"#4a2a10"},special:{color:"#3a9cff",edge:"#0b2246"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#ffb347",lamp:"#ffd08a",cornice:"#8a7a6a"},mine:{name:"Mine Shaft",base:"w_canyon",liquid:"water",roof:!1,ramp:{photo:"planks",tint:"#e2b07c",rough:.8,scale:1},wall:{photo:"planks",tint:"#b8875a",rough:.85,scale:1},pillar:{photo:"wood",tint:"#7a5232",rough:.85,scale:1},floor:{photo:"rock",tint:"#b8a38c",rough:.95,scale:1.5},stem:{photo:"wood",tint:"#6a4a30",rough:.85,scale:1},ceiling:{photo:"planks",tint:"#a0764e",rough:.85,scale:1},beam:{photo:"wood",tint:"#5a3c26",rough:.85,scale:1},pitfloor:{photo:"rock",tint:"#3e342c",rough:1,scale:1},block:{color:"#d8b07a",edge:"#3a2410"},special:{color:"#ffcf3a",edge:"#4a3600"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#ffb040",lamp:"#ffd890",cornice:"#5a3e28"},dojo:{name:"Dojo",base:"w_sakura",liquid:"water",roof:!1,ramp:{photo:"planks",tint:"#f2d6ae",rough:.75,scale:1},wall:{photo:"plaster",tint:"#f6efe2",rough:.8,scale:1},pillar:{photo:"wood",tint:"#8a5634",rough:.8,scale:1},floor:{photo:"planks",tint:"#e8c79c",rough:.75,scale:1},stem:{photo:"wood",tint:"#5a3420",rough:.85,scale:1},ceiling:{photo:"planks",tint:"#d9b48a",rough:.8,scale:1},beam:{photo:"wood",tint:"#5a3420",rough:.85,scale:1},pitfloor:{photo:"rock",tint:"#4a5a6a",rough:1,scale:1},block:{color:"#f4e8d6",edge:"#9a2a2a"},special:{color:"#ff5fa8",edge:"#4a0b2a"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#ff6a8a",lamp:"#ffe6d0",cornice:"#6a3a24"},icecave:{name:"Ice Cave",base:"w_frost",liquid:"water",roof:!1,ramp:{photo:"ice",tint:"#bfe6ff",rough:.2,scale:1},wall:{photo:"ice",tint:"#d6f0ff",rough:.25,metal:.1,scale:1},pillar:{photo:"snow",tint:"#ffffff",rough:.8,scale:1},floor:{photo:"snow",tint:"#f6fbff",rough:.85,scale:1.5},stem:{photo:"ice",tint:"#a9d4ff",rough:.3,scale:2},ceiling:{photo:"ice",tint:"#e2f4ff",rough:.3,scale:1},beam:{photo:"snow",tint:"#ffffff",rough:.8,scale:1},pitfloor:{photo:"rock",tint:"#33475a",rough:1,scale:1},block:{color:"#eaf6ff",edge:"#3d7fb8"},special:{color:"#ff8a3d",edge:"#4a1a06"},fragile:{color:"#ff7a6a",edge:"#5a1a12"},trim:"#7fd3ff",lamp:"#eaf8ff",cornice:"#a8c4d8"},aqueduct:{name:"Aqueduct",base:"w_jungle",liquid:"water",roof:!1,ramp:{photo:"marble",tint:"#ece6d6",rough:.45,scale:1.5},wall:{photo:"bricks",tint:"#c2cbb2",rough:.95,scale:1.5},pillar:{photo:"marble",tint:"#dcd6c4",rough:.5,scale:1},floor:{photo:"paving",tint:"#d2d8c2",rough:.85,scale:1.5},stem:{photo:"bricks",tint:"#9aa688",rough:.95,scale:1},ceiling:{photo:"marble",tint:"#e8e4d6",rough:.5,scale:1.5},beam:{photo:"marble",tint:"#cfc8b4",rough:.5,scale:1},pitfloor:{photo:"moss",tint:"#ffffff",rough:1,scale:1},block:{color:"#86c95e",edge:"#1f4a12"},special:{color:"#3a9cff",edge:"#0b2246"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#9fe06a",lamp:"#fff1c4",cornice:"#8a947a"},ruins:{base:"w_ruins",liquid:"none",roof:!1,ramp:{photo:"marble",tint:"#f6f2ea",rough:.4,scale:1.5},wall:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},pillar:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},floor:{photo:"marble",tint:"#f3efe6",rough:.45,scale:1.5},stem:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},ceiling:{photo:"marble",tint:"#f3efe6",rough:.45,scale:1.5},beam:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},pitfloor:{photo:"grass",tint:"#ffffff",rough:1,scale:8},block:{photo:"marble",tint:"#f7f3ea",rough:.4},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ffd56a",lamp:"#fff1c4",cornice:"#c9bfae",outdoor:{ground:!0,shape:"box",stem:"full",props:"ruins",gates:!0}},sakura:{base:"w_sakura",liquid:"none",roof:!1,ramp:{photo:"paving",tint:"#f9dceb",rough:.7,scale:1.5},wall:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},pillar:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},floor:{photo:"paving",tint:"#efe6f2",rough:.7,scale:1.5},stem:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},ceiling:{photo:"paving",tint:"#efe6f2",rough:.7,scale:1.5},beam:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},pitfloor:{photo:"grass",tint:"#ffffff",rough:1,scale:6},block:{photo:"paving",tint:"#f1e8f4",rough:.7},special:{color:"#ff5fa8",edge:"#4a0b2a"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff8fc7",lamp:"#ffe0f0",cornice:"#c9a6bc",outdoor:{ground:!1,shape:"hex",stem:"none",props:"sakura",clouds:!0}},tropic:{base:"w_tropic",liquid:"water",roof:!1,ramp:{photo:"planks",tint:"#e8b880",rough:.75,scale:1},wall:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},pillar:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},floor:{photo:"planks",tint:"#d6a36a",rough:.8,scale:1},stem:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},ceiling:{photo:"planks",tint:"#d6a36a",rough:.8,scale:1},beam:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},pitfloor:{photo:"sand",tint:"#ffffff",rough:1,scale:6},block:{photo:"planks",tint:"#dcae78",rough:.75},special:{color:"#2fd0c0",edge:"#063a35"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#2fd0c0",lamp:"#fff6d0",cornice:"#a07850",outdoor:{ground:!1,shape:"plank",stem:"post",props:"tropic",sea:!0}},canyon:{base:"w_canyon",liquid:"none",roof:!1,ramp:{photo:"sandtiles",tint:"#f4c896",rough:.85,scale:1.5},wall:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},pillar:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},floor:{photo:"sandtiles",tint:"#efbd8c",rough:.85,scale:1.5},stem:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},ceiling:{photo:"sandtiles",tint:"#efbd8c",rough:.85,scale:1.5},beam:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},pitfloor:{photo:"sand",tint:"#f2c89a",rough:1,scale:8},block:{photo:"sandbricks",tint:"#eaa06a",rough:.9},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff9a4a",lamp:"#ffe2b8",cornice:"#b06a3a",outdoor:{ground:!0,shape:"round",stem:"full",props:"canyon"}},frost:{base:"w_frost",liquid:"none",roof:!1,ramp:{photo:"ice",tint:"#d4f0ff",rough:.2,scale:1},wall:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},pillar:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},floor:{photo:"snow",tint:"#ffffff",rough:.8,scale:1.5},stem:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},ceiling:{photo:"snow",tint:"#ffffff",rough:.8,scale:1.5},beam:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},pitfloor:{photo:"snow",tint:"#ffffff",rough:1,scale:6},block:{photo:"ice",tint:"#e3f6ff",rough:.15},special:{color:"#ff8a3d",edge:"#4a1a06"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#7fd3ff",lamp:"#eaf8ff",cornice:"#a8c4d8",outdoor:{ground:!0,shape:"box",stem:"full",props:"frost",gates:!0}},toys:{base:"w_toys",liquid:"none",roof:!1,ramp:{photo:"tiles",tint:"#8fd6ff",rough:.45,scale:2},wall:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},pillar:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},floor:{photo:"tiles",tint:"#ffffff",rough:.5,scale:2},stem:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},ceiling:{photo:"tiles",tint:"#ffffff",rough:.5,scale:2},beam:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},pitfloor:{photo:"grass",tint:"#c8ff9a",rough:1,scale:8},block:{color:"#ff5b3d",edge:"#7a1a0a"},special:{color:"#3dbbff",edge:"#0b3a5a"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ffcc33",lamp:"#fff6d0",cornice:"#ffb84a",outdoor:{ground:!0,shape:"box",stem:"full",props:"toys",clouds:!0}},volcano:{base:"w_volcano",liquid:"lava",roof:!1,ramp:{photo:"rock",tint:"#8a6a60",rough:.9,scale:1.5},wall:{photo:"rock",tint:"#3e3433",rough:1,scale:1},pillar:{photo:"rock",tint:"#3e3433",rough:1,scale:1},floor:{photo:"rock",tint:"#6a5652",rough:.95,scale:1.5},stem:{photo:"rock",tint:"#3e3433",rough:1,scale:1},ceiling:{photo:"rock",tint:"#6a5652",rough:.95,scale:1.5},beam:{photo:"rock",tint:"#3e3433",rough:1,scale:1},pitfloor:{photo:"rock",tint:"#2a2222",rough:1,scale:6},block:{photo:"rock",tint:"#4f4442",rough:.9},special:{color:"#ffb02e",edge:"#4a2a00"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff7a2a",lamp:"#ffb070",cornice:"#5a3a30",outdoor:{ground:!1,shape:"hex",stem:"full",props:"volcano",sea:!0}},jungle:{base:"w_jungle",liquid:"none",roof:!1,ramp:{photo:"marble",tint:"#e8e4d2",rough:.45,scale:1.5},wall:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},pillar:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},floor:{photo:"moss",tint:"#ffffff",rough:.9,scale:1.5},stem:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},ceiling:{photo:"moss",tint:"#ffffff",rough:.9,scale:1.5},beam:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},pitfloor:{photo:"moss",tint:"#ffffff",rough:1,scale:6},block:{photo:"bricks",tint:"#b7c49e",rough:.85},special:{color:"#ffcf3a",edge:"#4a3600"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#8fdc5a",lamp:"#fff1c4",cornice:"#6f7a5a",outdoor:{ground:!0,shape:"box",stem:"full",props:"jungle",gates:!0}}},xr=1.12,Bt=32,ms=176,jn=116,Aa=16,us=320,En=[[0,-1],[-1,0],[0,1],[1,0]],Ca=[[1,0],[0,-1],[-1,0],[0,1]];class Yc{constructor(t){this.def=t,this.rng=new Zi(t.seed||1),this.h=0,this.origin=[0,0],this.y=0,this.blocks=[],this.solids=[],this.decor=[],this.liquids=[],this.lamps=[],this.signs=[],this.arrows=[],this.ladders=[],this.coins=[],this.targets=[],this.cores=[],this.boosters=[],this.pads=[],this.ramps=[],this.launchers=[],this.tips=[],this.path=[],this.checkpoints=[],this.killBelow=[],this.zones={start:null,end:null},this.stageNo=0,this.prevExitDoor=!1,this.coinEvery=t.coinEvery||2,this.coinCounter=0,this.spaces=[],this.st=Le[t.style]||null,this.out=this.st&&this.st.outdoor||null,this.props=[],this.floors=[0]}dress(t,e,{exit:s="front",sideDoor:n=null}={}){const a=this.out,r=Lp[a.props]||{},o=this.rng,c=t/2;this.floors.push(this.y);const l=(f,d,g,m={})=>this.props.push({type:f,pos:this.w(d,0,g),ry:o.float(0,Math.PI*2),...m}),h=f=>{const d=f.reduce((m,v)=>m+v[1],0);let g=o.float(0,d);for(const m of f)if((g-=m[1])<=0)return m;return f[0]};if(r.row)for(let f=90;f<e-40;f+=r.rowEvery)for(const d of[-1,1]){if(n===d&&Math.abs(f-e/2)<300)continue;const g=r.row(o);g&&l(g,d*(c+80),f,{ground:!0,reach:this.y+(g==="torch"?0:250),ry:0,s:1})}const u=Math.max(2,Math.round(e/150));for(const f of[-1,1])for(let d=0;d<u;d++){const[g,,m,v]=h(r.scatter||[["bush",1,[1,1]]]),p=f*(c+o.float(r.islands?280:170,r.islands?820:720)),x=o.float(-60,e+60),y=o.float(m[0],m[1]),b=v?o.pick(v):void 0,A=g==="rock"||g==="crystal",w={s:y,color:b,optional:d%2===1};if(A&&(w.sx=o.float(.8,1.3),w.sy=o.float(.6,1.1),w.sz=o.float(.8,1.3)),r.islands){const S=r.sea||a.sea?null:o.float(-300,-40),C=o.float(140,260),M={type:"island",pos:this.w(p,S!=null?S:0,x),s:C,sy:.9,ry:o.float(0,6.28),color:r.islandTint,optional:w.optional};S==null&&(M.sea=!0),this.props.push(M),this.props.push({type:g,pos:this.w(p,S!=null?S:0,x),ry:o.float(0,6.28),...w,sea:S==null,seaLift:4})}else l(g,p,x,{...w,ground:!!a.ground,sea:!a.ground&&!!a.sea,seaLift:A?0:6})}for(const[f,d,g]of r.far||[])for(const m of[-1,1]){if(!o.chance(.6))continue;const p={s:o.float(d[0],d[1]),color:g?o.pick(g):void 0,optional:!0};f==="rock"&&(p.sx=o.float(.9,1.6),p.sy=o.float(.7,1.4),p.sz=o.float(.9,1.6)),l(f,m*(c+o.float(900,1700)),o.float(0,e),{...p,ground:!!a.ground,sea:!a.ground&&!!a.sea,far:!0})}if(a.clouds||r.clouds){const f=a.clouds&&!a.ground;for(let d=0;d<3;d++){const g=o.float(160,380);this.props.push({type:"cloud",pos:this.w(o.sign()*(c+o.float(300,1500)),f?o.float(-900,-380):o.float(700,1300),o.float(0,e)),s:g,sy:.6,ry:o.float(0,6.28),far:!0,optional:!0})}}if(a.gates&&s==="front"){const f=Math.min(c-60,250);for(const d of[-1,1])this.props.push({type:"column",pos:this.w(d*f,0,e-30),s:1,ry:0,ground:!0,reach:this.y+us+8,gate:!0});this.deco(-f-50,us,e-60,f+50,us+46,e,"pillar")}}w(t,e,s){const n=En[this.h],a=Ca[this.h];return[this.origin[0]+a[0]*t+n[0]*s,this.y+e,this.origin[1]+a[1]*t+n[1]*s]}box(t,e,s,n,a,r){const o=this.w(t,e,s),c=this.w(n,a,r);return{min:[Math.min(o[0],c[0]),Math.min(o[1],c[1]),Math.min(o[2],c[2])],max:[Math.max(o[0],c[0]),Math.max(o[1],c[1]),Math.max(o[2],c[2])]}}solid(t,e,s,n,a,r,o,c={}){const l=this.box(t,e,s,n,a,r);return this.solids.push({...l,mat:o,...c}),l}deco(t,e,s,n,a,r,o){const c=this.box(t,e,s,n,a,r);return this.decor.push({...c,mat:o}),c}yaw(){return this.h*Math.PI/2}walls(t,e,{H:s=448,bottom:n=-ms,exit:a="front",roof:r=!1,lampEvery:o=384,entryOpen:c=this.prevExitDoor,sideDoor:l=null,doorY:h=0}={}){if(this.out){this.dress(t,e,{exit:a,sideDoor:l});return}const u=s,f=t/2,d=Math.min(t-96,384),g=c?0:-Bt;for(const v of[-1,1]){const p=v<0?-f-Bt:f,x=v<0?-f:f+Bt,y=a==="front"?e:e+Bt;if(l===v){const b=e/2,A=b-d/2,w=b+d/2;this.solid(p,n,g,x,u,A,"wall"),this.solid(p,n,w,x,u,y,"wall"),this.solid(p,us,A,x,u,w,"wall"),this.doorFrame("side",v,f,A,w)}else this.solid(p,n,g,x,u,y,"wall")}if(!c)this.solid(-f-Bt,n,-Bt,f+Bt,u,0,"wall");else if(this.prevWidth&&t>this.prevWidth+1){const v=this.prevWidth/2+Bt;this.solid(-f-Bt,n,-Bt,-v,u,0,"wall"),this.solid(v,n,-Bt,f+Bt,u,0,"wall")}a==="front"?(this.solid(-f-Bt,n,e,-d/2,u,e+Bt,"wall"),this.solid(d/2,n,e,f+Bt,u,e+Bt,"wall"),this.solid(-d/2,h+us,e,d/2,u,e+Bt,"wall"),this.doorFrame("front",0,0,-d/2,d/2,e,h)):this.solid(-f-Bt,n,e,f+Bt,u,e+Bt,"wall");const m=Math.max(1,Math.floor(e/o));for(let v=0;v<=m;v++){const p=Math.min(e-24,Math.max(24,v*e/m));for(const x of[-1,1]){if(l===x&&Math.abs(p-e/2)<d/2+40)continue;const y=x*f;this.solid(y-x*18,n,p-22,y,u,p+22,"pillar");const b=y-x*18;this.deco(b-x*4,196,p-10,b,236,p+10,"lamp"),this.lamps.push({pos:this.w(b-x*6,216,p),normal:this.dirLocal(-x,0)})}}for(const v of[-1,1]){const p=v*f;this.deco(p-v*3,6,g+Bt,p,10,(a==="front"?e:e+Bt)-Bt,"trim"),this.deco(p-v*14,u-18,g,p,u,a==="front"?e:e+Bt,"cornice")}if(this.prevWidth=l?e:t,r){this.solid(-f-Bt,u,g,f+Bt,u+24,e+Bt,"ceiling");for(let v=160;v<e-80;v+=320)this.solid(-f,u-36,v-16,f,u,v+16,"beam"),v+160<e&&this.deco(-f*.5,u-2,v+100,f*.5,u,v+220,"panel")}}dirLocal(t,e){const s=En[this.h],n=Ca[this.h];return[n[0]*t+s[0]*e,0,n[1]*t+s[1]*e]}doorFrame(t,e,s,n,a,r,o=0){if(t==="front")this.deco(n-10,o,r-3,n,o+us,r+Bt+3,"trim"),this.deco(a,o,r-3,a+10,o+us,r+Bt+3,"trim"),this.deco(n-10,o+us,r-3,a+10,o+us+10,r+Bt+3,"trim");else{const c=e<0?-s-Bt-3:s-3,l=e<0?-s+3:s+Bt+3;this.deco(c,0,n-10,l,us,n,"trim"),this.deco(c,0,a,l,us,a+10,"trim"),this.deco(c,us,n-10,l,us+10,a+10,"trim")}}platform(t,e,s,n,a,r="floor"){var l;const o=this.box(t,a-(a- -ms),e,s,a,n);o.min[1]=this.y+((l=this.pitBottom)!=null?l:Math.min(0,a)-ms),o.max[1]=this.y+a;const c={min:o.min,max:o.max,kind:"solid",mat:r,platform:!0};return this.blocks.push(c),c}pathPoint(t){this.path.push([(t.min[0]+t.max[0])/2,t.max[1],(t.min[2]+t.max[2])/2])}start({W:t=640,L:e=520,roof:s=!1,H:n=448}={}){this.walls(t,e,{exit:"front",roof:s,H:n,entryOpen:!1});const a=this.platform(-t/2,0,t/2,e,0,"floor");this.pathPoint(a),this.zones.start={min:a.min.slice(),max:[a.max[0],a.max[1]+220,a.max[2]]},this.zones.start.min[1]=a.max[1];const r=this.w(0,1,e*.3);this.spawn={pos:r,yaw:this.yaw()},this.checkpoints.push({index:0,...this.zones.start,spawn:r,yaw:this.yaw(),section:0}),this.killBelow.push(this.y-jn+4),this.signs.push({pos:this.w(0,us+70,e-2),normal:this.dirLocal(0,-1),text:"STAGE 1",size:300}),this.arrows.push({pos:this.w(0,.6,e*.62),dir:this.dirLocal(0,1),size:120}),this.out||this.signs.push({pos:this.w(-t/2+2,220,e*.45),normal:this.dirLocal(1,0),text:this.def.name.toUpperCase(),size:Math.min(420,e*.8),small:!0}),this.advance(e)}advance(t){const e=En[this.h];this.origin=[this.origin[0]+e[0]*(t+Bt),this.origin[1]+e[1]*(t+Bt)],this.prevExitDoor=!0;const s=En[this.h],n=Ca[this.h],a=this.origin[0]-s[0]*Bt,r=this.origin[1]-s[1]*Bt,o=[a-n[0]*192,r-n[1]*192],c=[a+n[0]*192+s[0]*Bt,r+n[1]*192+s[1]*Bt];this.solids.push({min:[Math.min(o[0],c[0]),this.y-ms,Math.min(o[1],c[1])],max:[Math.max(o[0],c[0]),this.y,Math.max(o[1],c[1])],mat:"floor"})}stage(t,e){const{W:s=640,roof:n=!1,H:a=n?400:448,E:r=320,X:o=288,liquid:c=null}=t;let l=this.pendingTurn||null;this.pendingTurn=null,!l&&this.def.autoTurn!==!1&&this.def.id!=="tutorial"&&this.stageNo>=1&&(l={dir:this.lastTurnDir==="left"?"right":"left",opts:{}}),this.stageNo++;const h=new Ip(this,r);if(e(h),this.def.flow!==!1&&this.def.id!=="tutorial"&&this.stageNo>1&&h.tail!==0&&!h.surfEnd){const x=["pad","boost","rings","pillars","rings","pillars","stairs"];h.y>=3*46&&x.push("drop","drop");const y=x[Math.floor(this.rng.float(0,x.length-.001))];y==="pad"?h.pad({D:205,size:152,rise:150,landD:245,land:200}):y==="drop"?h.drop(3,{D:210,size:132,fall:46,amp:55}):y==="boost"?h.boost({D:200,size:150,gapD:430,land:230}):y==="rings"?h.rings(this.rng.chance(.5)?1:2):y==="pillars"?h.pillars(this.rng.chance(.5)?4:5):h.stairs(3,{D:200,size:132,rise:30,amp:50})}const u=h.z+(h.tail?Math.max(120,h.tail-70):0)+o;let f=Math.min(0,h.y);for(const x of h.items)x.type==="block"&&!x.noPath&&(f=Math.min(f,x.y));this.pitBottom=f-ms;for(const x of h.items)if(x.type==="ramp"){this.out||Bd(x.pts,Math.max(this.pitBottom,Math.min(x.pts.L0[1],x.pts.L1[1])-520));for(const y of["L0","R0","L1","R1"])h.maxX=Math.max(h.maxX,Math.abs(x.pts[y][0]))}const d=Math.max(s,h.maxX*2+160);l&&this.layTurn(l,d),this.lastWidth=d;const g=h.y,m=this.platform(-d/2,0,d/2,r,0,"floor");if(this.pathPoint(m),this.stageNo>1||this.checkpoints.length===0){const x=this.w(0,1,r*.35),y=this.checkpoints.length;this.checkpoints.push({index:y,min:[m.min[0],m.max[1],m.min[2]],max:[m.max[0],m.max[1]+220,m.max[2]],spawn:x,yaw:this.yaw(),section:y}),this.killBelow.push(this.y+f-jn+4)}else if(this.killBelow.length){const x=this.killBelow.length-1;this.killBelow[x]=Math.min(this.killBelow[x],this.y+f-jn+4)}this.arrows.push({pos:this.w(0,.6,r*.6),dir:this.dirLocal(0,1),size:110});const v=this.stageNo%2?1:-1;if(this.targets.push(this.w(v*(d/2-90),96,r*.55)),this.stageNo%2===0&&this.targets.push(this.w(-v*(d/2-90),130,r*.3)),!this.out){this.signs.push({pos:this.w(-d/2+2,230,r*.5),normal:this.dirLocal(1,0),text:String(this.stageNo),size:260,big:!0}),this.solids.push({...this.box(-d/2,f-ms-24,r,d/2,f-ms,u-o),mat:"pitfloor"});const x=this.box(-d/2,f-jn,r,d/2,f-jn,u-o);this.liquids.push({min:x.min,max:x.max,type:c||this.def.liquid||"water"})}this.deco(-d/2,-10,r-1,d/2,0,r+1,"hazard"),this.deco(-d/2,g-10,u-o-1,d/2,g,u-o+1,"hazard");for(const x of h.items)this.emit(x,u-o);const p=this.platform(-d/2,u-o,d/2,u,g,"floor");return this.pathPoint(p),h.coinsOnExit&&this.coins.push(this.w(0,g+50,u-o/2)),this.walls(d,u,{exit:t.exit||"front",roof:n,H:Math.max(a,g+400,h.top+260),doorY:g,bottom:f-ms}),this.pitBottom=null,this.lastExitSign={pos:this.w(0,g+us+70,u-2),normal:this.dirLocal(0,-1),text:`STAGE ${this.stageNo+1}`,size:300},this.signs.push(this.lastExitSign),this.y+=g,this.advanceFrom(u,g),this}advanceFrom(t,e){this.y-=0;const s=En[this.h];this.origin=[this.origin[0]+s[0]*(t+Bt),this.origin[1]+s[1]*(t+Bt)],this.prevExitDoor=!0;const n=Ca[this.h],a=this.origin[0]-s[0]*Bt,r=this.origin[1]-s[1]*Bt,o=[a-n[0]*192,r-n[1]*192],c=[a+n[0]*192+s[0]*Bt,r+n[1]*192+s[1]*Bt];this.solids.push({min:[Math.min(o[0],c[0]),this.y-ms,Math.min(o[1],c[1])],max:[Math.max(o[0],c[0]),this.y,Math.max(o[1],c[1])],mat:"floor"})}emit(t,e){var s;if(t.type==="block"){const n=t.sx/2,a=t.sz/2,r=this.box(t.x-n,t.y-Aa,t.z-a,t.x+n,t.y,t.z+a),o=t.kind||"solid",c={min:r.min,max:r.max,kind:o,mat:t.mat||(o==="fragile"?"fragile":o==="ice"?"ice":"block"),cap:!0};t.landing&&(c.landing=!0);const l=this.out,h=(t.shape||l&&(l.shape==="hex"||l.shape==="round"))&&Math.abs(t.sx-t.sz)<1&&!t.booster&&!t.pad&&o!=="fragile";if(h&&(c.shape=t.shape||l.shape),this.blocks.push(c),t.noPath||this.pathPoint(c),o!=="fragile"&&!t.noStem){const u=Math.min((s=this.pitBottom)!=null?s:-ms,t.y-Aa-8);if(!l&&h)c.stemTo=this.y+u;else if(l){if(l.stem==="full")if(h)c.stemTo=this.y+u;else{const f=Math.min(10,n*.25,a*.25);this.solids.push({...this.box(t.x-n+f,u,t.z-a+f,t.x+n-f,t.y-Aa,t.z+a-f),mat:"stem",stem:!0})}else if(l.stem==="post")for(const f of[-1,1]){const d=t.x+f*n*.6;this.solids.push({...this.box(d-8,u,t.z-8,d+8,t.y-Aa,t.z+8),mat:"stem",stem:!0})}}else{const f=Math.min(10,n*.25,a*.25);this.solids.push({...this.box(t.x-n+f,u,t.z-a+f,t.x+n-f,t.y-Aa,t.z+a-f),mat:"stem"})}}if(t.coin&&this.coins.push(this.w(t.coin[0],t.coin[1],t.coin[2])),t.core&&this.cores.push(this.w(t.x,t.y+48,t.z)),t.booster){const u=this.w(t.x,t.y,t.z),f=this.dirLocal(0,1);this.boosters.push({min:[u[0]-n,u[1],u[2]-a].map((m,v)=>m),max:[u[0]+n,u[1]+40,u[2]+a],dir:f,power:t.booster,pos:u});const d=this.boosters[this.boosters.length-1],g=this.box(t.x-n,t.y,t.z-a,t.x+n,t.y+40,t.z+a);d.min=g.min,d.max=g.max}if(t.pad){const u=this.w(t.x,t.y,t.z),f=this.box(t.x-n,t.y,t.z-a,t.x+n,t.y+30,t.z+a);this.pads.push({min:f.min,max:f.max,power:t.pad,pos:u})}}else if(t.type==="wallblock"){const n=t.y0===-ms&&this.pitBottom!=null?this.pitBottom:t.y0;this.solids.push({...this.box(t.x0,n,t.z0,t.x1,t.y1,t.z1),mat:t.mat||"pillar"})}else if(t.type==="ramp"){const n={};for(const a of["L0","R0","T0","L1","R1","T1"])n[a]=this.w(t.pts[a][0],t.pts[a][1],t.pts[a][2]);if(this.ramps.push({pts:n,dir:this.dirLocal(0,1),rideDist:t.K}),t.entry){const a=this.w(t.entry[0],t.entry[1],t.entry[2]);a.ramp=this.ramps.length-1,this.path.push(a)}}else if(t.type==="launch"){const n=this.box(t.c[0]-t.hx,t.c[1]-t.hy0,t.c[2]-t.hz,t.c[0]+t.hx,t.c[1]+t.hy1,t.c[2]+t.hz),a=this.dirLocal(Math.sin(t.psi||0),Math.cos(t.psi||0));this.launchers.push({min:n.min,max:n.max,pos:this.w(t.c[0],t.c[1],t.c[2]),target:this.w(t.target[0],t.target[1],t.target[2]),apex:this.y+t.apex,kind:t.kind,r:t.r,dir:[a[0],a[2]],slowmo:!!t.slowmo,needJump:!!t.needJump,runA:t.runA?this.w(t.runA[0],t.runA[1],t.runA[2]):null,runB:t.runB?this.w(t.runB[0],t.runB[1],t.runB[2]):null})}else if(t.type==="coin")this.coins.push(this.w(t.pos[0],t.pos[1],t.pos[2]));else if(t.type==="ladder"){const n=this.box(t.x-t.w/2,t.y0,t.z-8,t.x+t.w/2,t.y1,t.z+8);this.ladders.push({min:n.min,max:n.max,normal:this.dirLocal(0,-1),top:this.y+t.y1})}else if(t.type==="tip"){const n=this.box(-400,-40,t.z0,400,260,t.z1);this.tips.push({text:t.text,touch:t.touch,min:n.min,max:n.max})}}turn(t="left",e={}){this.pendingTurn={dir:t,opts:e},this.lastTurnDir=t}layTurn(t,e){const s=Math.max(t.opts.S||896,(this.lastWidth||0)+96,e+96);this.cornerRoom(t.dir,{...t.opts,S:s})}cornerRoom(t="left",{S:e=896,roof:s=!1}={}){this.lastTurnDir=t,this.turnedSinceStage=!0;const n=t==="left"?-1:1;this.walls(e,e,{exit:"side",sideDoor:n,roof:s});const a=this.platform(-e/2,0,e/2,e,0,"floor");this.pathPoint(a),this.arrows.push({pos:this.w(n*e*.18,.6,e*.5),dir:this.dirLocal(n,0),size:120});const r=Ca[this.h],o=En[this.h],c=this.origin[0]+o[0]*(e/2)+r[0]*n*(e/2+Bt/2),l=this.origin[1]+o[1]*(e/2)+r[1]*n*(e/2+Bt/2),h=Math.abs(r[0])>.5?Bt/2:192,u=Math.abs(r[0])>.5?192:Bt/2;this.solids.push({min:[c-h,this.y-ms,l-u],max:[c+h,this.y,l+u],mat:"floor"});const f=this.origin[0]+o[0]*(e/2)+r[0]*n*(e/2+Bt),d=this.origin[1]+o[1]*(e/2)+r[1]*n*(e/2+Bt);this.origin=[f,d],this.h=(this.h+(n<0?1:3))%4,this.prevExitDoor=!0}finish({W:t=704,L:e=640,roof:s=!1}={}){if(this.pendingTurn){const a=this.pendingTurn;this.pendingTurn=null,this.layTurn(a,t)}this.lastExitSign&&(this.lastExitSign.text="FINISH",this.lastExitSign.gold=!0),this.walls(t,e,{exit:"none",roof:s,H:520});const n=this.platform(-t/2,0,t/2,e,0,"finish");this.pathPoint(n),this.zones.end={min:[n.min[0],n.max[1],n.min[2]],max:[n.max[0],n.max[1]+240,n.max[2]]},this.signs.push({pos:this.w(0,300,e-2),normal:this.dirLocal(0,-1),text:"FINISH",size:420,gold:!0}),this.finishCenter=this.w(0,0,e/2)}build(){this.out&&this.finishOutdoor();const t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(const n of[...this.blocks,...this.solids])if(!n.ground)for(let a=0;a<3;a++)t[a]=Math.min(t[a],n.min[a]),e[a]=Math.max(e[a],n.max[a]);let s=0;for(let n=1;n<this.path.length;n++){const a=this.path[n-1],r=this.path[n];s+=Math.hypot(r[0]-a[0],r[2]-a[2])}return{arch:!0,blocks:this.blocks,solids:this.solids,decor:this.decor,liquids:this.liquids,lamps:this.lamps,props:this.props,outdoor:!!this.out,signs:this.signs,arrows:this.arrows,ladders:this.ladders,ramps:this.ramps,checkpoints:this.checkpoints,coins:this.coins,cores:this.cores,targets:this.targets,boosters:this.boosters,pads:this.pads,tips:this.tips,path:this.path,zones:this.zones,spawn:this.spawn,launchers:this.launchers,failY:t[1]-200,killBelow:this.killBelow,bounds:{min:t,max:e},length:s}}}Yc.prototype.finishOutdoor=function(){const i=this.out,t=Math.min(...this.floors,...this.blocks.filter(h=>h.cap).map(h=>h.max[1]-40)),e=t-ms,s=t-jn,n=i.ground?e:i.sea?s-40:null;for(const h of this.solids)h.stem&&n!=null&&(h.min[1]=n);for(const h of this.blocks){if(h.platform&&i.stem==="post"){h.min[1]=h.max[1]-36;const u=h.max[0]-h.min[0],f=h.max[2]-h.min[2];for(let d=0;d<=2;d++)for(let g=0;g<=2;g++){if(d===1&&g===1)continue;const m=h.min[0]+24+(u-48)*d/2,v=h.min[2]+24+(f-48)*g/2;this.solids.push({min:[m-10,s-40,v-10],max:[m+10,h.min[1],v+10],mat:"stem",stem:!0})}}else h.platform&&n!=null&&(h.min[1]=n);h.stemTo!=null&&(h.stemTo=n!=null?n:h.stemTo)}if(n!=null)for(const h of this.ramps){const u=["0","1"].map(f=>(h.pts["T"+f][1]-n)/(h.pts["T"+f][1]-h.pts["L"+f][1]));Math.min(...u)>1&&Math.max(...u)<2.4&&Bd(h.pts,n)}const a=this.path,r=(h,u,f)=>{for(let d=1;d<a.length;d++){const g=a[d-1],m=a[d],v=m[0]-g[0],p=m[2]-g[2],x=v*v+p*p||1,y=Math.max(0,Math.min(1,((h-g[0])*v+(u-g[2])*p)/x));if(Math.hypot(h-(g[0]+v*y),u-(g[2]+p*y))<f)return!0}return!1};this.props=this.props.filter(h=>{if(h.gate)return!0;const u=h.type==="cloud"?0:h.far?520:h.type==="column"||h.type==="columnBroken"||h.type==="torch"?170:300;return!u||!r(h.pos[0],h.pos[2],u)});for(const h of this.props)h.ground?h.pos[1]=e:h.sea&&(h.pos[1]=s+(h.seaLift||0)),h.reach!=null&&(h.s=Math.max(.7,(h.reach-h.pos[1])/420));const o=[1/0,1/0],c=[-1/0,-1/0];for(const h of[...this.blocks,...this.solids])o[0]=Math.min(o[0],h.min[0]),o[1]=Math.min(o[1],h.min[2]),c[0]=Math.max(c[0],h.max[0]),c[1]=Math.max(c[1],h.max[2]);const l=2400;i.ground&&this.solids.push({min:[o[0]-l,e-40,o[1]-l],max:[c[0]+l,e,c[1]+l],mat:"pitfloor",ground:!0}),i.sea&&this.liquids.push({min:[o[0]-l*2,s,o[1]-l*2],max:[c[0]+l*2,s,c[1]+l*2],type:this.st.liquid||"water"})};const Lp={ruins:{row:i=>i.chance(.2)?"columnBroken":"column",rowEvery:300,scatter:[["palm",3,[.85,1.25]],["cypress",3,[.85,1.25]],["bush",2,[.8,1.4],["#5fa94a","#6fb85a"]],["columnBroken",1,[.9,1.1]]],far:[["cypress",[1.3,1.7]],["rock",[140,260],["#d8d0c0"]]]},sakura:{islands:!0,islandTint:"#86cf6e",scatter:[["cherry",5,[.8,1.25],["#ffa6cf","#ffc2dd","#ff8fbf","#ffb8d8"]],["bush",1,[.8,1.2],["#86cf6e"]]]},tropic:{islands:!0,sea:!0,islandTint:"#f2d9a0",scatter:[["palm",5,[.85,1.3]],["bush",1,[.7,1.1],["#4caf50"]],["rock",1,[40,90],["#9a8f86"]]]},canyon:{scatter:[["cactus",4,[.8,1.3]],["rock",4,[50,150],["#c4643a","#b0552e","#d9874f"]],["bush",1,[.6,1],["#b9a060"]]],far:[["rock",[280,560],["#b85a32","#c96a3a"]]]},frost:{scatter:[["pineSnow",6,[.85,1.35]],["rock",2,[50,120],["#a8b8c8"]],["crystal",1,[40,80],["#9fe0ff"]]],far:[["pineSnow",[1.5,2.1]],["rock",[260,460],["#c8d6e4"]]]},toys:{scatter:[["lolly",5,[.8,1.3],["#ff5b3d","#ffcc33","#3dbbff","#7ad84a","#c86bff","#ff7ab8"]],["bush",2,[.8,1.3],["#5fd34a","#7ae05a"]]],clouds:!0},volcano:{scatter:[["rock",4,[60,160],["#3a302e","#2e2624","#4a3a36"]],["crystal",2,[40,90],["#ff8a3a","#ffb02e"]],["torch",2,[.9,1.1]]],far:[["rock",[300,600],["#2a2220","#352a28"]]]},jungle:{row:i=>i.chance(.45)?"torch":null,rowEvery:380,scatter:[["palm",3,[.85,1.25]],["fern",3,[.9,1.5]],["bush",2,[.9,1.6],["#3f8f3a","#2f7a33","#4fa043"]],["cypress",1,[.9,1.2]]],far:[["palm",[1.3,1.6]]]}};class Ip{constructor(t,e){this.c=t,this.items=[],this.z=e,this.x=0,this.y=0,this.maxX=0,this.tail=200,this.count=0,this.first=!0,this.top=0,this.lastSz=120}place(t,e,s,n={}){e*=xr,this.wasAfterRail=!!this.afterRail,this.afterRail&&(s=Math.max(s,150),this.afterRail=!1);const a=e*.6;!this.first&&Math.abs(t-this.x)>a&&(t=this.x+Math.sign(t-this.x)*a);const r=t-this.x,o=this.x,c=this.z,l=this.y-(n.rise||0);let h;this.first?(h=Math.max(s/2+100,e-100),this.first=!1):h=Math.sqrt(Math.max(e*e-r*r,(e*.45)**2)),this.z+=h;const u=this.c.out&&this.c.out.shape==="plank"&&!n.sx&&!n.booster&&!n.pad&&!this.wasAfterRail;let f=n.sx||(u?s*1.7:s),d=n.sz||(u?Math.max(s*.7,76):s);if(!n.sx&&!n.sz&&!n.booster&&!n.pad&&!n.kind&&!n.shape&&!u&&this.c.def.variety!==!1){const m=this.c.rng.float(0,1),v=2*(h-46)-s;m<.24&&v>s*1.15?d=Math.round(Math.min(s*2.1,v)):m<.34?n={...n,shape:"diamond"}:m<.42?n={...n,shape:"round"}:m<.48&&(n={...n,shape:"hex"})}const g={type:"block",x:t,y:this.y,z:this.z,sx:f,sz:d,...n};return delete g.rise,this.count++,g.coin===void 0&&this.c.coinEvery&&this.count%this.c.coinEvery===0&&(g.coin=[(o+t)/2,Math.max(l,this.y)+62,(c+this.z)/2]),this.items.push(g),this.maxX=Math.max(this.maxX,Math.abs(t)+f/2),this.x=t,this.tail=e,this.lastSz=d,this.top=Math.max(this.top,this.y),g}ramp(t,e,s){return Array.isArray(t)?t[0]+(t[1]-t[0])*(s>1?e/(s-1):0):t}line(t,{D:e=190,size:s=120,x:n=0,kind:a}={}){for(let r=0;r<t;r++)this.place(n,this.ramp(e,r,t),s,{kind:a});return this}zig(t,{D:e=190,size:s=112,amp:n=70,kind:a}={}){for(let r=0;r<t;r++){const o=this.ramp(e,r,t);this.place((r%2?1:-1)*Math.min(n,o*.28),o,s,{kind:a})}return this}wave(t,{D:e=190,size:s=112,amp:n=150,period:a=8,phase:r=0,kind:o}={}){for(let c=0;c<t;c++)this.place(Math.round(Math.sin(c/a*Math.PI*2+r)*n),this.ramp(e,c,t),s,{kind:o});return this}diag(t,{D:e=190,size:s=112,from:n=-160,to:a=160,kind:r}={}){for(let o=0;o<t;o++)this.place(n+(a-n)*(t>1?o/(t-1):0),this.ramp(e,o,t),s,{kind:r});return this}stairs(t,{D:e=180,size:s=120,rise:n=26,x:a=0,amp:r=0}={}){for(let o=0;o<t;o++)this.y+=n,this.place(a+(r?o%2?r:-r:0),e,s,{rise:n});return this}drop(t,{D:e=200,size:s=120,fall:n=28,x:a=0,amp:r=0}={}){for(let o=0;o<t;o++)this.y-=n,this.place(a+(r?o%2?r:-r:0),e,s,{rise:-n});return this}pairs(t,{D:e=200,size:s=100,gapX:n=240,kind:a}={}){for(let r=0;r<t;r++){const o=this.ramp(e,r,t),c=this.x;this.x=-n/2+(c+n/2),this.place(-n/2,o,s,{kind:a});const l={...this.items[this.items.length-1],x:n/2,noPath:!0,coin:null};this.items.push(l),this.maxX=Math.max(this.maxX,n/2+s/2)}return this}rail(t=448,{D:e=200,width:s=44,x:n=0}={}){s=Math.max(s,64);const a=this.place(n,e+t/2-70,s,{sx:s,sz:t});return this.z+=t/2-100,a.z=this.z-(t/2-100),this.tail=220,this.afterRail=!0,this}gap({D:t=320,size:e=176,x:s=0}={}){return this.place(s,t,e),this.tail=230,this}sinkers(t,e={}){return this.line(t,{...e,kind:"fragile"})}sinkZig(t,e={}){return this.zig(t,{...e,kind:"fragile"})}boost({power:t=650,D:e=190,size:s=144,land:n=208,gapD:a=400,x:r=0}={}){const o=this.c.def.gravity||1;t=Math.round(a*xr/Pp(ks.jumpImpulse*ks.boostLift,o)*1.02);const c=this.items.length&&this.items[this.items.length-1]===this.boostLand;return this.place(r,c?Math.max(e,this.boostGap*.95):e,s,{booster:t,mat:"special"}),this.boostLand=this.place(r,a,n),this.boostGap=a,this.tail=240,this}pad({power:t=720,D:e=190,size:s=144,rise:n=200,landD:a=300,land:r=200,x:o=0}={}){return this.place(o,e,s,{pad:t,mat:"special"}),this.y+=n,this.place(o,a,r,{rise:n}),this.tail=230,this}secret({side:t=1,off:e=210,rise:s=24,size:n=72}={}){let a=this.x+t*e;return Math.abs(a)>330&&(a=this.x-t*e),a=Math.max(-330,Math.min(330,a)),this.items.push({type:"block",x:a,y:this.y+s,z:this.z+30,sx:n,sz:n,noPath:!0,core:!0,mat:"special",coin:null}),this.maxX=Math.max(this.maxX,Math.abs(a)+n/2),this}column({size:t=96,height:e=420,x:s=0,dz:n=0}={}){const a=this.z+n;return this.items.push({type:"wallblock",x0:s-t/2,y0:-ms,z0:a-t/2,x1:s+t/2,y1:e,z1:a+t/2,mat:"pillar"}),this.maxX=Math.max(this.maxX,Math.abs(s)+t/2),this}ladderUp(t=256,{D:e=170,ledge:s=176}={}){this.place(0,e,s,{sx:224,sz:s,coin:null});const n=this.z+s/2,a=220;return this.items.push({type:"wallblock",x0:-224,y0:-ms,z0:n,x1:224,y1:this.y+t,z1:n+a,mat:"pillar"}),this.items.push({type:"ladder",x:0,w:88,y0:this.y,y1:this.y+t,z:n-8}),this.y+=t,this.z=n+a-70,this.lastSz=140,this.tail=0,this}surf(t=1,e={}){const s=!!e.mega,n=!!e.transfer,{D:a=210,L:r=s?[2300,2900]:n?[1300,1600]:[1500,1850],hb:o=s?n?480:420:n?370:300,h:c=s?n?740:660:n?560:470,slope:l=s?.13:.12,curve:h=0,bend:u=.4,faces:f=null,land:d=s?420:340,landDrop:g=s?220:180}=e,m=this.c.def.gravity||1,v={lat:this.x,y:this.y,z:this.z+this.lastSz/2-24},p=f?f[0]:this.c.stageNo%2?1:-1,x=(xt,It)=>[this.x+p*xt,this.y-70+It,this.z+this.lastSz/2+Math.max(50,a*xr-170)],y=Array.from({length:t},(xt,It)=>this.ramp(r,It,t)),b=(xt,It,se)=>{const j=Math.round(o*It),nt=j*c/o;let D=p,Rt=0,it=x(j,nt);const bt=[],ut=[];for(let Nt=0;Nt<t;Nt++){const St=Nt===0?.5:1,R=(se?-D*xt:xt?(Nt%2?-1:1)*xt:0)*St,T=Up(it,Rt,R,y[Nt],l,o,c,j,D);T[0].entry=Wo(T[0].pts,D,j,nt,170),bt.push(...T);for(let F=1;F<=3;F++){const X=T[Math.min(T.length-1,Math.floor(F/4*T.length))],Q=Wo(X.pts,D,j,nt,0);ut.push({type:"coin",pos:[Q[0],Q[1]+50,Q[2]]})}if(Nt<t-1){const F=zp(bt,v,m);if(!F)return null;D=f?f[Nt+1]:se?-D:D,Rt=Math.atan2(F.vel[0],F.vel[2]);const X=[Math.cos(Rt),0,-Math.sin(Rt)];it=[F.pos[0]+D*X[0]*j,F.pos[1]-100+nt,F.pos[2]+D*X[2]*j]}}return{segs:bt,extra:ut,sim:Fp(bt,v,g,m)}},A=n?[[u,.42],[u*1.15,.5],[u*.8,.5],[u*1.3,.42],[u*.6,.42]]:h?[[h,.42],[h*.75,.5],[h*.5,.42]]:[[0,.42],[0,.5]];let w=null;const S=xt=>{xt&&(!w||xt.sim.touch.length>w.sim.touch.length)&&(w=xt)};for(const[xt,It]of A)if(S(b(xt,It,n)),w&&w.sim.touch.length===ia.length)break;(!w||w.sim.touch.length<ia.length-1)&&S(b(0,.42,!1));const{segs:C,extra:M,sim:_}=w;for(const xt of C)this.items.push(xt),this.top=Math.max(this.top,xt.pts.T0[1]);this.items.push(...M);const k=C[C.length-1].pts,z=C[C.length-1].K,L=C[C.length-1].face,O=z*c/o,V=k.T1[0]-k.T0[0],$=k.T1[2]-k.T0[2],Y=Math.hypot(V,$)||1,B=Wo(k,L,z,O,Y),lt=V/Y,ft=$/Y,mt=_.touch;this.y=Math.round(_.landY);let Ft,Yt,q;mt.length?(Ft=Math.max(Math.min(...mt.map(xt=>xt[1]))-300,Math.max(...C.slice(-3).map(xt=>Math.max(xt.pts.T1[2],xt.pts.L1[2],xt.pts.R1[2])))+60),Yt=Math.max(...mt.map(xt=>xt[1]))+150,q=mt.reduce((xt,It)=>xt+It[0],0)/mt.length):(this.y=Math.round(B[1]-320),Ft=B[2]+ft*700,Yt=Ft+600,q=B[0]+lt*900);const rt=Math.max(d/2,Math.max(...mt.map(xt=>Math.abs(xt[0]-q)),0)+100);Yt=Math.max(Yt,Ft+(s?3400:2400));const Et=[q,(Ft+Yt)/2];this.items.push({type:"launch",kind:"gate",needJump:!0,c:[B[0]+lt*260,B[1]+30,B[2]+ft*260],hx:430,hz:430,hy0:700,hy1:260,r:210,target:[Et[0],this.y+2,Et[1]],apex:B[1]+(s?560:440),psi:Math.atan2(lt,ft),runA:[q,this.y+2,Ft],runB:[q,this.y+2,Yt]}),this.top=Math.max(this.top,B[1]+(s?560:440)+120),(this.c.surfStats=this.c.surfStats||[]).push(`${t}${n?"t":h?"c":""}:${mt.length}/${ia.length}`);const ct=Math.min(q-rt,-160),Ut=Math.max(q+rt,160);return this.items.push({type:"block",x:(ct+Ut)/2,y:this.y,z:Et[1],sx:Math.round(Ut-ct),sz:Math.round(Yt-Ft),mat:"special",landing:!0}),this.maxX=Math.max(this.maxX,Math.abs(ct),Math.abs(Ut)),this.x=0,this.z=Yt-90,this.tail=160,this.surfEnd=!0,this.lastSz=180,this.afterRail=!1,this}ring({far:t=null,dy:e=null,side:s=null,size:n=170}={}){const a=this.c.rng;t=t!=null?t:Math.round(a.float(620,900)),e=e!=null?e:Math.round(a.float(-140,220)),s=s!=null?s:Math.round(a.float(-200,200)),Math.abs(this.x+s)>330&&(s=-s);const r=this.y,o=[this.x,r+80,this.z+this.lastSz/2+110];this.y+=e;const c=this.place(this.x+s,t/xr,n,{rise:e,coin:null});return this.items.push({type:"launch",kind:"ring",c:o,hx:120,hz:90,hy0:90,hy1:150,r:92,target:[c.x,this.y+2,c.z],apex:Math.max(r,this.y)+300+Math.abs(e)*.3,psi:Math.atan2(s,t)}),this.items.push({type:"coin",pos:[(o[0]+c.x)/2,Math.max(r,this.y)+280,(o[2]+c.z)/2]}),this.top=Math.max(this.top,Math.max(r,this.y)+300+Math.abs(e)*.3+120),this.tail=240,this}rings(t=2){for(let e=0;e<t;e++)this.ring();return this}pillars(t=5,{D:e=205,size:s=84,amp:n=80}={}){for(let a=0;a<t;a++){const r=a%3===1?36:a%3===2?-30:0;this.y+=r,this.place((a%2?1:-1)*n*(a%4<2?1:.4),e,s,{rise:r,shape:a%2?"diamond":"round"})}return this}tip(t,e=null,s=200){return this.items.push({type:"tip",text:t,touch:e,z0:this.z-s,z1:this.z+400}),this}}function Up(i,t,e,s,n,a,r,o,c){const l=e?Math.max(8,Math.ceil(s/110)):1,h=s/l,u=e?Math.floor(l*.45):0,f=p=>p<=u?0:e*(p-u)/(l-u),d=[{T:i.slice(),psi:t}];for(let p=0;p<l;p++){const x=t+(f(p)+f(p+1))/2,y=d[p].T;d.push({T:[y[0]+Math.sin(x)*h,y[1]-n*h,y[2]+Math.cos(x)*h],psi:t+f(p+1)})}const g=(p,x)=>{const y=[Math.cos(p.psi),-Math.sin(p.psi)];return{T:[p.T[0],p.T[1]-x,p.T[2]],L:[p.T[0]-y[0]*a,p.T[1]-r-x,p.T[2]-y[1]*a],R:[p.T[0]+y[0]*a,p.T[1]-r-x,p.T[2]+y[1]*a]}},m=[],v=u>1?u:0;if(v){const p=g(d[0],0),x=g(d[v],0);m.push({type:"ramp",K:o,face:c,pts:{T0:p.T,L0:p.L,R0:p.R,T1:x.T,L1:x.L,R1:x.R}})}for(let p=v;p<l;p++){const x=p>0?14:0,y=d[p],b=y.psi+(d[p+1].psi-y.psi)/2,A={T:[y.T[0]-Math.sin(b)*x,y.T[1]+n*x,y.T[2]-Math.cos(b)*x],psi:y.psi},w=g(A,(p-v+1)*6),S=g(d[p+1],(p-v+1)*6);m.push({type:"ramp",K:o,face:c,pts:{T0:w.T,L0:w.L,R0:w.R,T1:S.T,L1:S.L,R1:S.R}})}return m}function Wo(i,t,e,s,n){const a=i.T1[0]-i.T0[0],r=i.T1[2]-i.T0[2],o=Math.hypot(a,r)||1,c=[a/o,r/o],l=[c[1],-c[0]],h=Math.min(1,n/o);return[i.T0[0]+a*h-t*l[0]*e,i.T0[1]+(i.T1[1]-i.T0[1])*h-s,i.T0[2]+r*h-t*l[1]*e]}function Fd(i){const t=new Id,e=s=>[s[0],s[1],-s[2]];for(const s of i){const n=s.pts;t.add(qc({L0:e(n.L0),R0:e(n.R0),T0:e(n.T0),L1:e(n.L1),R1:e(n.R1),T1:e(n.T1)},{rideDist:s.K}))}return t}function Od(i,t,e,s){const n=new Nd(i),a=new Ud;return a.gravityScale=s,a.reset([t.lat,t.y+1,-t.z],0),a.velocity=[0,ks.jumpImpulse,-e],{p:a,step:()=>{a.onGround||(a.yaw=Math.atan2(-a.velocity[0],-a.velocity[2]));const o=zd(a);n.tick(a,{forward:o?o.forward:0,side:o?o.side:0,jump:!1,autoHop:!1},.01)}}}function Np(i,t,e,s=360){const n=Fd(i),a=i[i.length-1].pts,r=a.T1[0]-a.T0[0],o=a.T1[2]-a.T0[2],c=Math.hypot(r,o)||1,{p:l,step:h}=Od(n,t,s,e);let u=-1;for(let f=0;f<6e3;f++){if(h(),l.onGround)return null;const d=l.origin[0],g=-l.origin[2],m=((d-a.T1[0])*r+(g-a.T1[2])*o)/c;if(m>0&&!l.surfing&&u<0&&(u=f),u>=0){const v=Math.hypot(l.velocity[0],l.velocity[2]);if(m>Math.max(110,v*.12))return{pos:[d,l.origin[1],g],vel:[l.velocity[0],l.velocity[1],-l.velocity[2]]}}if(l.origin[1]<a.T1[1]-3e3)return null}return null}const ia=[[285,-50],[340,50],[400,-25],[470,25],[340,-50],[400,50],[540,0]];function zp(i,t,e){const s=ia.map(([o,c])=>Np(i,{...t,lat:t.lat+c},e,o)).filter(Boolean);if(s.length<ia.length-1)return null;const n=o=>s.reduce((c,l)=>c+o(l),0)/s.length,a=n(o=>o.vel[0]/Math.hypot(o.vel[0],o.vel[2])),r=n(o=>o.vel[2]/Math.hypot(o.vel[0],o.vel[2]));return{pos:[n(o=>o.pos[0]),Math.min(...s.map(o=>o.pos[1])),n(o=>o.pos[2])],vel:[a,0,r]}}function Fp(i,t,e,s){const n=Fd(i),a=i[i.length-1].pts,r=a.T1[0]-a.T0[0],o=a.T1[2]-a.T0[2],c=Math.hypot(r,o)||1,l=[];for(const[f,d]of ia){const{p:g,step:m}=Od(n,{...t,lat:t.lat+d},f,s),v=[];for(let p=0;p<8e3&&(m(),!g.onGround);p++){const x=g.origin[0],y=-g.origin[2];if(((x-a.T1[0])*r+(y-a.T1[2])*o)/c>0&&!g.surfing&&v.push([x,g.origin[1],y]),v.length>300||g.origin[1]<a.T1[1]-4e3)break}v.length>20&&(v.v0=f,l.push(v))}const h=[];if(!l.length)return{touch:h,landY:a.T1[1]-600};const u=Math.min(...l.map(f=>f[0][1]))-e;for(const f of l)for(let d=1;d<f.length;d++)if(f[d-1][1]>=u&&f[d][1]<u){h.push([f[d][0],f[d][2],f.v0]);break}return{touch:h,landY:u}}function Bd(i,t){for(const e of["0","1"]){const s=i["T"+e];for(const n of["L","R"]){const a=i[n+e];if(a[1]<=t)continue;const r=(s[1]-t)/(s[1]-a[1]);i[n+e]=[s[0]+(a[0]-s[0])*r,t,s[2]+(a[2]-s[2])*r]}}}const Op=[{id:"b01",name:"Toy Box",style:"toys",tier:1,seed:11,build:i=>{i.start(),i.stage({},t=>t.line(3,{D:185,size:150}).pillars(3,{D:190,size:120,amp:70}).ring({far:660,dy:100,side:-120,size:200}).secret({side:1})),i.stage({},t=>t.zig(7,{D:190,size:128,amp:64})),i.turn("right"),i.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),i.stage({},t=>t.stairs(4,{D:175,size:136,rise:24}).line(3,{D:190,size:128}).secret({side:-1})),i.stage({},t=>t.wave(9,{D:192,size:124,amp:150,period:9}).secret({side:1,off:190})),i.finish()}},{id:"b02",name:"Marble Steps",style:"ruins",tier:1,seed:12,build:i=>{i.start(),i.stage({},t=>t.line(4,{D:185,size:128}).diag(5,{D:190,size:120,from:0,to:180}).secret({side:-1,off:260})),i.stage({roof:!0},t=>t.pairs(6,{D:195,size:112,gapX:260})),i.turn("left"),i.stage({},t=>t.zig(8,{D:195,size:120,amp:80}).secret({side:1})),i.stage({},t=>t.line(3,{D:190,size:128}).stairs(3,{D:180,size:128,rise:26}).drop(3,{D:200,size:128,fall:26}).secret({side:-1})),i.stage({},t=>t.line(2,{D:190,size:136}).surf(2,{curve:.3})),i.finish()}},{id:"b03",name:"Vine Temple",style:"jungle",tier:1,seed:13,build:i=>{i.start(),i.stage({},t=>t.wave(8,{D:190,size:128,amp:120,period:8}).secret({side:1})),i.stage({},t=>t.line(3,{D:185,size:128}).column({x:0,dz:190}).diag(4,{D:195,size:120,from:150,to:150}).diag(3,{D:195,size:120,from:60,to:-60})),i.turn("right"),i.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),i.stage({},t=>t.stairs(5,{D:180,size:132,rise:28,amp:50}).ladderUp(224).secret({side:-1,off:160})),i.stage({},t=>t.zig(8,{D:195,size:120,amp:75}).secret({side:1})),i.finish()}},{id:"b04",name:"Frostbite Ridge",style:"frost",tier:1,seed:14,build:i=>{i.start(),i.stage({},t=>t.line(7,{D:[180,200],size:132}).secret({side:-1})),i.turn("left"),i.stage({},t=>t.pairs(5,{D:195,size:116,gapX:280}).wave(5,{D:195,size:120,amp:110,period:5})),i.stage({},t=>t.diag(7,{D:195,size:120,from:-190,to:190}).secret({side:1})),i.turn("right"),i.stage({},t=>t.stairs(4,{D:180,size:132,rise:26}).zig(5,{D:195,size:120,amp:70}).secret({side:-1})),i.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),i.finish()}},{id:"c01",name:"Castle Keep",style:"keep",tier:1,seed:51,autoTurn:!1,build:i=>{i.start(),i.stage({},t=>t.line(5,{D:185,size:136}).secret({side:1})),i.stage({},t=>t.zig(6,{D:190,size:128,amp:70}).stairs(3,{D:180,size:132,rise:26})),i.turn("left"),i.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),i.stage({},t=>t.pairs(5,{D:195,size:116,gapX:260}).secret({side:-1})),i.turn("right"),i.stage({},t=>t.line(2,{D:185,size:136}).ladderUp(224).zig(5,{D:195,size:120,amp:75})),i.finish()}},{id:"o01",name:"Petal Drift",style:"sakura",tier:1,seed:15,build:i=>{i.start(),i.stage({},t=>t.line(4,{D:182,size:140}).wave(6,{D:188,size:132,amp:120,period:6}).secret({side:1})),i.stage({},t=>t.stairs(4,{D:182,size:136,rise:26,amp:60}).line(3,{D:190,size:130})),i.turn("left"),i.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),i.stage({},t=>t.zig(6,{D:190,size:128,amp:80}).pad({D:190,size:150,rise:140,landD:240,land:200})),i.stage({},t=>t.diag(6,{D:192,size:126,from:-170,to:170}).secret({side:-1})),i.finish()}},{id:"o02",name:"Lagoon Planks",style:"tropic",tier:1,seed:16,build:i=>{i.start(),i.stage({},t=>t.line(6,{D:180,size:150}).secret({side:-1})),i.stage({},t=>t.zig(6,{D:186,size:142,amp:70}).boost({D:186,size:150,gapD:420,land:220})),i.turn("right"),i.stage({},t=>t.wave(7,{D:188,size:140,amp:140,period:7}).secret({side:1})),i.stage({},t=>t.stairs(3,{D:184,size:140,rise:28}).line(3,{D:190,size:136}).drop(3,{D:196,size:136,fall:28})),i.stage({},t=>t.line(2,{D:190,size:136}).surf(2,{transfer:!0})),i.finish()}},{id:"c02",name:"Old Mine",style:"mine",tier:1,seed:52,autoTurn:!1,build:i=>{i.start(),i.stage({},t=>t.line(4,{D:185,size:140}).wave(6,{D:190,size:128,amp:120,period:6})),i.stage({roof:!0},t=>t.sinkers(5,{D:195,size:128}).secret({side:1})),i.turn("right",{roof:!0}),i.stage({},t=>t.line(2,{D:190,size:136}).surf(2,{curve:.35})),i.stage({},t=>t.boost({D:190,size:150,gapD:430,land:220}).rail(448,{D:210,width:72}).line(3,{D:195,size:130})),i.turn("left"),i.stage({},t=>t.stairs(4,{D:180,size:132,rise:28,amp:50}).ladderUp(240).secret({side:-1,off:160})),i.finish()}},{id:"b05",name:"Candy Arcade",style:"toys",tier:2,seed:21,build:i=>{i.start(),i.stage({},t=>t.zig(8,{D:[195,225],size:108,amp:90}).secret({side:1})),i.stage({},t=>t.line(4,{D:210,size:104}).boost({power:620,gapD:420}).rail(448,{D:230})),i.turn("right"),i.stage({},t=>t.line(2,{D:200,size:128}).surf(2,{curve:.45})),i.stage({},t=>t.wave(10,{D:220,size:100,amp:170,period:6}).secret({side:-1})),i.stage({},t=>t.pairs(6,{D:225,size:96,gapX:300}).sinkers(4,{D:215,size:104}).secret({side:1})),i.finish()}},{id:"b06",name:"Cloud Garden",style:"sakura",tier:2,seed:22,build:i=>{i.start(),i.stage({},t=>t.diag(6,{D:210,size:108,from:-180,to:180}).diag(6,{D:215,size:104,from:140,to:-140}).secret({side:-1,off:160})),i.stage({},t=>t.line(3,{D:205,size:112}).pad({power:700,rise:180,landD:280}).zig(5,{D:215,size:104,amp:80})),i.turn("left"),i.stage({},t=>t.sinkers(6,{D:[205,225],size:108}).secret({side:1})),i.stage({},t=>t.stairs(4,{D:200,size:112,rise:30,amp:70}).ladderUp(240).secret({side:1,off:160})),i.stage({},t=>t.line(2,{D:200,size:128}).surf(3,{mega:!0})),i.finish()}},{id:"c03",name:"Sakura Dojo",style:"dojo",tier:2,seed:53,autoTurn:!1,build:i=>{i.start(),i.stage({},t=>t.zig(8,{D:[195,220],size:112,amp:85}).secret({side:1})),i.stage({},t=>t.line(2,{D:200,size:128}).surf(3,{mega:!0})),i.turn("left"),i.stage({},t=>t.diag(6,{D:210,size:108,from:-180,to:180}).pad({D:200,size:150,rise:170,landD:250,land:200})),i.stage({},t=>t.pairs(5,{D:215,size:104,gapX:280}).sinkers(4,{D:210,size:110}).secret({side:-1})),i.turn("right"),i.stage({},t=>t.wave(9,{D:215,size:104,amp:170,period:6})),i.finish()}},{id:"b07",name:"Dust Devil",style:"canyon",tier:2,seed:23,build:i=>{i.start({roof:!0}),i.stage({roof:!0},t=>t.line(4,{D:205,size:112}).sinkZig(6,{D:215,size:104,amp:80}).secret({side:1})),i.stage({roof:!0},t=>t.wave(10,{D:220,size:100,amp:160,period:5})),i.turn("right",{roof:!0}),i.stage({},t=>t.line(2,{D:200,size:128}).surf(2,{transfer:!0})),i.stage({roof:!0},t=>t.diag(5,{D:215,size:104,from:-170,to:170}).pairs(4,{D:225,size:96,gapX:280}).secret({side:-1})),i.stage({roof:!0},t=>t.zig(8,{D:[210,235],size:100,amp:95}).secret({side:1})),i.finish({roof:!0})}},{id:"b08",name:"Coral Bay",style:"tropic",tier:2,seed:24,build:i=>{i.start(),i.stage({},t=>t.line(5,{D:[200,230],size:108}).boost({power:640,gapD:430}).secret({side:-1})),i.turn("left"),i.stage({},t=>t.wave(10,{D:225,size:100,amp:190,period:7}).secret({side:1})),i.stage({},t=>t.drop(4,{D:210,size:108,fall:28}).zig(6,{D:225,size:100,amp:90})),i.turn("right"),i.stage({},t=>t.pairs(5,{D:225,size:96,gapX:320}).line(4,{D:230,size:100}).secret({side:1})),i.stage({},t=>t.line(2,{D:200,size:128}).surf(3,{mega:!0})),i.finish()}},{id:"o03",name:"Olympus Gate",style:"ruins",tier:2,seed:25,build:i=>{i.start(),i.stage({},t=>t.line(3,{D:196,size:118}).pairs(5,{D:200,size:108,gapX:250}).secret({side:1})),i.stage({},t=>t.stairs(4,{D:192,size:116,rise:30,amp:70}).zig(5,{D:205,size:112,amp:85})),i.turn("left"),i.stage({},t=>t.line(2,{D:200,size:128}).surf(4,{curve:.3})),i.stage({},t=>t.sinkers(6,{D:[198,212],size:114}).secret({side:-1})),i.stage({},t=>t.wave(8,{D:206,size:110,amp:170,period:6}).pad({D:200,size:150,rise:150,landD:250,land:200})),i.finish()}},{id:"o04",name:"Ice Fang",style:"frost",tier:2,seed:26,build:i=>{i.start(),i.stage({},t=>t.zig(7,{D:[196,212],size:116,amp:90}).secret({side:1})),i.stage({},t=>t.line(3,{D:200,size:114}).pairs(4,{D:205,size:108,gapX:260}).line(3,{D:205,size:116})),i.turn("right"),i.stage({},t=>t.diag(5,{D:206,size:112,from:180,to:-180}).diag(4,{D:206,size:112,from:-120,to:120}).secret({side:-1})),i.stage({},t=>t.stairs(4,{D:196,size:116,rise:30}).drop(4,{D:210,size:112,fall:30,amp:60})),i.stage({},t=>t.line(2,{D:200,size:128}).surf(5,{transfer:!0})),i.finish()}},{id:"c04",name:"Ice Cavern",style:"icecave",tier:2,seed:54,autoTurn:!1,build:i=>{i.start({roof:!0}),i.stage({roof:!0},t=>t.line(4,{D:200,size:118}).zig(6,{D:210,size:110,amp:85}).secret({side:1})),i.stage({roof:!0},t=>t.line(2,{D:200,size:128}).surf(3,{curve:.3,faces:[1,1,1]})),i.turn("right",{roof:!0}),i.stage({roof:!0},t=>t.sinkZig(6,{D:[205,220],size:112,amp:80}).secret({side:-1})),i.stage({roof:!0},t=>t.boost({D:200,size:150,gapD:450,land:230}).diag(5,{D:215,size:108,from:160,to:-160})),i.turn("left",{roof:!0}),i.stage({roof:!0},t=>t.stairs(4,{D:200,size:116,rise:30,amp:60}).ladderUp(240).wave(5,{D:215,size:108,amp:140,period:5})),i.finish({roof:!0})}},{id:"b09",name:"Ember Steps",style:"volcano",tier:3,seed:31,build:i=>{i.start(),i.stage({W:720},t=>t.line(4,{D:[205,240],size:100}).wave(10,{D:250,size:92,amp:220,period:6}).secret({side:1})),i.stage({},t=>t.boost({power:760,gapD:480}).rail(512,{D:250,width:40}).zig(6,{D:255,size:92,amp:100})),i.turn("left"),i.stage({},t=>t.line(2,{D:212,size:120}).surf(5,{mega:!0,curve:.3})),i.stage({},t=>t.sinkZig(8,{D:[225,250],size:96,amp:90}).secret({side:-1})),i.stage({W:720},t=>t.diag(6,{D:250,size:92,from:220,to:-220}).diag(6,{D:255,size:92,from:-180,to:180})),i.turn("right"),i.stage({},t=>t.pairs(6,{D:255,size:88,gapX:320}).line(4,{D:260,size:92}).secret({side:1})),i.finish()}},{id:"b10",name:"Red Rock Run",style:"canyon",tier:3,seed:32,build:i=>{i.start(),i.stage({},t=>t.line(3,{D:210,size:104}).sinkers(6,{D:[225,245],size:96}).secret({side:1})),i.stage({},t=>t.pad({power:760,rise:220,landD:300}).zig(7,{D:245,size:92,amp:105})),i.turn("right"),i.stage({W:720},t=>t.wave(10,{D:250,size:90,amp:230,period:5}).secret({side:-1})),i.stage({},t=>t.stairs(4,{D:225,size:100,rise:32,amp:80}).ladderUp(256).secret({side:1,off:170})),i.stage({},t=>t.sinkZig(8,{D:[235,255],size:92,amp:95})),i.stage({},t=>t.line(2,{D:212,size:120}).surf(3,{transfer:!0})),i.finish()}},{id:"c05",name:"Sun Tomb",style:"temple",tier:3,seed:55,autoTurn:!1,build:i=>{i.start(),i.stage({W:720},t=>t.line(3,{D:210,size:108}).wave(9,{D:235,size:98,amp:200,period:6}).secret({side:1})),i.stage({},t=>t.line(2,{D:215,size:120}).surf(4,{mega:!0,transfer:!0})),i.turn("left"),i.stage({},t=>t.sinkZig(7,{D:[220,240],size:100,amp:95}).secret({side:-1})),i.stage({},t=>t.pad({D:210,size:150,rise:200,landD:280,land:190}).rail(512,{D:240,width:64}).zig(5,{D:240,size:100,amp:100})),i.turn("right"),i.stage({},t=>t.pairs(6,{D:240,size:96,gapX:300}).boost({D:220,size:150,gapD:480,land:220})),i.finish()}},{id:"b11",name:"Aurora Peaks",style:"frost",tier:3,seed:33,gravity:.7,build:i=>{i.start(),i.stage({},t=>t.line(5,{D:[230,280],size:104}).secret({side:1})),i.stage({W:760},t=>t.wave(10,{D:285,size:96,amp:240,period:6})),i.turn("left"),i.stage({},t=>t.line(2,{D:212,size:120}).surf(2,{curve:.5})),i.stage({},t=>t.pad({power:640,rise:260,landD:360}).zig(7,{D:290,size:92,amp:120}).secret({side:-1})),i.stage({},t=>t.boost({power:820,gapD:560}).rail(512,{D:290,width:44}).line(4,{D:300,size:92}).secret({side:1})),i.finish()}},{id:"b12",name:"Sky Lanterns",style:"sakura",tier:3,seed:34,build:i=>{i.start(),i.stage({},t=>t.zig(9,{D:[220,250],size:96,amp:110}).secret({side:1})),i.turn("right"),i.stage({W:720},t=>t.diag(5,{D:250,size:92,from:-220,to:220}).column({x:0,dz:120}).diag(5,{D:250,size:92,from:220,to:-220})),i.stage({},t=>t.sinkers(7,{D:[235,255],size:92}).secret({side:-1})),i.turn("left"),i.stage({},t=>t.wave(10,{D:255,size:88,amp:200,period:5}).secret({side:1})),i.stage({},t=>t.line(2,{D:212,size:120}).surf(4,{mega:!0,transfer:!0})),i.finish()}},{id:"o05",name:"Lost Idol",style:"jungle",tier:3,seed:35,build:i=>{i.start(),i.stage({W:700},t=>t.wave(9,{D:[215,235],size:102,amp:200,period:6}).secret({side:1})),i.stage({},t=>t.line(3,{D:220,size:104}).boost({power:700,gapD:450}).zig(5,{D:228,size:100,amp:95})),i.turn("left"),i.stage({},t=>t.line(2,{D:212,size:120}).surf(6,{transfer:!0})),i.stage({},t=>t.sinkZig(6,{D:[220,236],size:100,amp:85}).secret({side:-1})),i.stage({},t=>t.stairs(4,{D:214,size:104,rise:32,amp:80}).ladderUp(224).secret({side:1,off:160})),i.finish()}},{id:"o06",name:"Colossus",style:"ruins",tier:3,seed:36,build:i=>{i.start(),i.stage({W:720},t=>t.diag(5,{D:228,size:100,from:-210,to:210}).column({x:0,dz:120}).diag(5,{D:228,size:100,from:210,to:-210})),i.stage({},t=>t.pairs(6,{D:225,size:98,gapX:270}).secret({side:-1})),i.turn("right"),i.stage({},t=>t.zig(8,{D:[222,242],size:98,amp:110}).secret({side:1})),i.stage({},t=>t.line(3,{D:224,size:102}).rail(480,{D:232,width:64}).wave(5,{D:235,size:98,amp:160,period:5})),i.stage({},t=>t.line(2,{D:212,size:120}).surf(3,{curve:.4})),i.finish()}},{id:"c06",name:"Test Facility",style:"facility",tier:3,seed:56,autoTurn:!1,build:i=>{i.start({roof:!0}),i.stage({roof:!0},t=>t.zig(8,{D:[215,240],size:100,amp:100}).secret({side:1})),i.stage({roof:!0},t=>t.boost({D:210,size:150,gapD:470,land:220}).boost({D:210,size:150,gapD:500,land:230}).line(3,{D:235,size:104})),i.turn("left",{roof:!0}),i.stage({},t=>t.line(2,{D:215,size:120}).surf(3,{mega:!0,curve:.4})),i.stage({roof:!0},t=>t.sinkers(7,{D:[225,245],size:98}).secret({side:-1})),i.turn("right",{roof:!0}),i.stage({roof:!0},t=>t.stairs(4,{D:215,size:104,rise:32,amp:80}).ladderUp(256).diag(5,{D:240,size:96,from:-180,to:180})),i.finish({roof:!0})}},{id:"b13",name:"Magma Core",style:"volcano",tier:4,seed:41,build:i=>{i.start(),i.stage({},t=>t.line(3,{D:[197,225],size:96}).zig(8,{D:243,size:84,amp:120}).secret({side:1})),i.stage({},t=>t.sinkZig(8,{D:[225,243],size:84,amp:110})),i.turn("left"),i.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{mega:!0,transfer:!0})),i.stage({W:760},t=>t.wave(12,{D:248,size:80,amp:260,period:6}).secret({side:-1})),i.stage({},t=>t.pad({power:800,rise:240,landD:303}).diag(6,{D:248,size:80,from:200,to:-200}).secret({side:1})),i.turn("right"),i.stage({},t=>t.pairs(6,{D:253,size:80,gapX:340}).sinkers(5,{D:248,size:84})),i.finish()}},{id:"b14",name:"Serpent Ruins",style:"jungle",tier:4,seed:42,build:i=>{i.start({roof:!0}),i.stage({roof:!0},t=>t.zig(10,{D:[207,243],size:84,amp:115}).secret({side:1})),i.stage({roof:!0},t=>t.sinkers(8,{D:239,size:84}).secret({side:-1})),i.turn("right",{roof:!0}),i.stage({roof:!0,W:760},t=>t.wave(12,{D:248,size:80,amp:250,period:4})),i.stage({roof:!0},t=>t.diag(6,{D:248,size:80,from:-210,to:210}).sinkZig(6,{D:243,size:84,amp:110}).secret({side:1})),i.stage({},t=>t.line(2,{D:222,size:114}).surf(2,{transfer:!0})),i.finish({roof:!0})}},{id:"c07",name:"Aqueduct",style:"aqueduct",tier:4,seed:57,autoTurn:!1,build:i=>{i.start(),i.stage({W:760},t=>t.line(3,{D:[205,230],size:96}).wave(11,{D:250,size:86,amp:240,period:5}).secret({side:1})),i.stage({},t=>t.line(2,{D:220,size:116}).surf(5,{mega:!0})),i.turn("right"),i.stage({},t=>t.sinkZig(8,{D:[230,250],size:88,amp:110}).secret({side:-1})),i.stage({},t=>t.boost({D:220,size:150,gapD:500,land:220}).rail(576,{D:250,width:64}).pairs(5,{D:250,size:86,gapX:320})),i.turn("left"),i.stage({},t=>t.pad({D:220,size:150,rise:220,landD:300,land:190}).zig(7,{D:250,size:86,amp:120})),i.stage({},t=>t.line(2,{D:220,size:116}).surf(6,{transfer:!0})),i.finish()}},{id:"b15",name:"Shipwreck Reef",style:"tropic",tier:4,autoTurn:!1,seed:43,build:i=>{i.start(),i.stage({W:760},t=>t.line(3,{D:[202,230],size:92}).wave(12,{D:253,size:80,amp:250,period:5}).secret({side:1})),i.stage({},t=>t.boost({power:880,gapD:515}).rail(576,{D:262,width:36}).zig(6,{D:262,size:80,amp:120})),i.turn("left"),i.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{mega:!0})),i.stage({},t=>t.sinkZig(10,{D:[234,257],size:80,amp:120}).secret({side:-1})),i.turn("left"),i.stage({},t=>t.pairs(6,{D:262,size:76,gapX:340}).line(5,{D:266,size:80}).secret({side:1})),i.finish()}},{id:"b16",name:"Bounce Castle",style:"toys",tier:4,seed:44,gravity:.7,build:i=>{i.start(),i.stage({},t=>t.zig(9,{D:[220,276],size:88,amp:130}).secret({side:1})),i.stage({W:800},t=>t.wave(12,{D:285,size:84,amp:280,period:5})),i.turn("right"),i.stage({},t=>t.pad({power:660,rise:280,landD:349}).sinkZig(7,{D:276,size:84,amp:120}).secret({side:-1})),i.stage({},t=>t.boost({power:900,gapD:570}).diag(6,{D:285,size:80,from:220,to:-220}).secret({side:1})),i.stage({},t=>t.line(2,{D:222,size:114}).surf(3,{curve:.35})),i.finish()}},{id:"o07",name:"Mesa Madness",style:"canyon",tier:4,seed:45,build:i=>{i.start(),i.stage({W:740},t=>t.wave(10,{D:[235,252],size:92,amp:230,period:5}).secret({side:1})),i.stage({},t=>t.zig(8,{D:248,size:90,amp:115}).boost({power:760,gapD:480})),i.turn("left"),i.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{transfer:!0})),i.stage({},t=>t.sinkers(7,{D:[238,254],size:90}).secret({side:-1})),i.stage({},t=>t.diag(6,{D:250,size:88,from:-220,to:220}).stairs(4,{D:232,size:94,rise:32,amp:90})),i.finish()}},{id:"o08",name:"Caldera",style:"volcano",tier:4,seed:46,build:i=>{i.start(),i.stage({},t=>t.zig(9,{D:[236,254],size:90,amp:120}).secret({side:1})),i.stage({W:720},t=>t.pairs(5,{D:246,size:90,gapX:280}).wave(5,{D:250,size:88,amp:200,period:5})),i.turn("right"),i.stage({},t=>t.line(3,{D:240,size:94}).rail(520,{D:250,width:64}).sinkZig(5,{D:246,size:90,amp:100})),i.stage({},t=>t.diag(6,{D:252,size:86,from:230,to:-230}).secret({side:-1})),i.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{mega:!0,transfer:!0})),i.finish()}},{id:"c08",name:"bhop_classic",style:"grid",tier:4,seed:58,autoTurn:!1,build:i=>{i.start(),i.stage({},t=>t.line(4,{D:[205,235],size:100}).zig(8,{D:248,size:84,amp:120}).secret({side:1})),i.stage({},t=>t.line(2,{D:220,size:116}).surf(5,{mega:!0})),i.turn("left"),i.stage({W:760},t=>t.wave(12,{D:250,size:80,amp:250,period:5}).secret({side:-1})),i.stage({},t=>t.sinkers(6,{D:245,size:84}).ladderUp(256).pairs(5,{D:250,size:80,gapX:340})),i.turn("right"),i.stage({},t=>t.boost({D:220,size:150,gapD:520,land:220}).boost({D:220,size:150,gapD:540,land:230}).diag(6,{D:250,size:80,from:220,to:-220})),i.stage({},t=>t.line(2,{D:220,size:116}).surf(3,{transfer:!0})),i.finish()}}],Fh={id:"tutorial",name:"Training Ground",style:"sakura",tier:0,seed:7,tutorial:!0,build:i=>{i.start(),i.stage({},t=>t.tip("MOVE with {W}{A}{S}{D}, look with the MOUSE and press {SPACE} to jump onto the blocks","Drag the LEFT side to move, the RIGHT side to look. Tap {JUMP} onto the blocks",1200).line(2,{D:175,size:190}).tip("FLIGHT RING! Jump through it","FLIGHT RING! Jump through it").ring({far:640,dy:140,side:0,size:240}).tip("LAUNCH PAD! Land on the orange pad and it throws you up","LAUNCH PAD! Land on the orange pad and it throws you up").pad({D:185,size:180,rise:170,landD:230,land:230})),i.stage({},t=>t.tip("HOLD {SPACE} to BUNNY HOP. Never stop on the ground and you keep all your speed","HOLD {JUMP} to BUNNY HOP. Never stop on the ground and you keep all your speed").line(4,{D:182,size:155}).stairs(3,{D:190,size:155,rise:32}).drop(3,{D:200,size:155,fall:32})),i.turn("left"),i.stage({},t=>t.tip("AIR STRAFE: in the air hold {A} + move the mouse LEFT, then {D} + mouse RIGHT","AIR STEER: in the air drag the stick LEFT or RIGHT to carve through the turns").wave(7,{D:185,size:150,amp:130,period:7})),i.stage({},t=>t.tip("SPEED BOOSTER! Hop onto the glowing pad and fly over the gap","SPEED BOOSTER! Hop onto the glowing pad and fly over the gap").line(2,{D:185,size:150}).boost({D:185,size:160,gapD:470,land:230}).tip("FALLING BLOCKS! They drop after you land, so keep hopping","FALLING BLOCKS! They drop after you land, so keep hopping").sinkers(4,{D:200,size:150})),i.stage({},t=>t.tip("FLIGHT RING! Hop through the glowing ring and it throws you onto the next platform","FLIGHT RING! Hop through the glowing ring and it throws you onto the next platform").line(2,{D:185,size:150}).ring({far:700,dy:120,side:0,size:210}).ring({far:780,dy:-90,side:110,size:210}).tip("SKETCHY PILLARS! Tiny tops at odd heights. Keep hopping, don't stop","SKETCHY PILLARS! Tiny tops at odd heights. Keep hopping, don't stop").pillars(4,{D:190,size:112,amp:60})),i.stage({},t=>t.tip("SURF RAMP! Land on the slope and ride it down. Press {SPACE} in the GOLD GATE at the end to blast into the sky","SURF RAMP! Land on the slope and ride it down. Press {JUMP} in the GOLD GATE at the end to blast into the sky").line(2,{D:185,size:150}).surf(1)),i.turn("right"),i.stage({},t=>t.tip("GAIN SPEED: release {W} in the air and alternate {A}+left / {D}+right every jump","GAIN SPEED: steer left, then right, every jump. Grab the glowing CORE on the side!").zig(6,{D:[185,205],size:140,amp:70}).secret({side:1,off:200}).stairs(3,{D:190,size:150,rise:30}).tip("DOUBLE LAUNCH! Pad to pad, straight to the finish","DOUBLE LAUNCH! Pad to pad, straight to the finish").pad({D:190,size:170,rise:150,landD:240,land:200}).pad({D:200,size:180,rise:160,landD:250,land:240})),i.finish()}},Bp={0:240,1:300,2:360,3:340,4:330,surf:900},un=[{id:1,name:"ROOKIE",color:"#4ade80",unlockStars:0},{id:2,name:"SKILLED",color:"#38bdf8",unlockStars:0},{id:3,name:"VETERAN",color:"#c084fc",unlockStars:0},{id:4,name:"ELITE",color:"#fb923c",unlockStars:0}],si=[{id:"s01",name:"Glide",style:"toys",tier:"surf",seed:2101,surf:!0,flow:!1,goldTime:60,build:i=>{i.start(),i.stage({},t=>t.line(2,{D:205,size:150}).surf(3,{mega:!0})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(3,{mega:!0,curve:.35})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,transfer:!0})),i.finish()}},{id:"s02",name:"Petal Wave",style:"sakura",tier:"surf",seed:2202,surf:!0,flow:!1,goldTime:63,build:i=>{i.start(),i.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,curve:.3})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(5,{mega:!0,transfer:!0})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0})),i.finish()}},{id:"s03",name:"Icefall",style:"frost",tier:"surf",seed:2303,surf:!0,flow:!1,goldTime:98,build:i=>{i.start(),i.stage({},t=>t.line(2,{D:205,size:150}).surf(3,{mega:!0,transfer:!0})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,curve:.3})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(6,{transfer:!0})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0})),i.finish()}},{id:"s04",name:"Molten Slide",style:"volcano",tier:"surf",seed:2404,surf:!0,flow:!1,goldTime:100,build:i=>{i.start(),i.stage({},t=>t.line(2,{D:205,size:150}).surf(5,{mega:!0})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,transfer:!0})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(5,{mega:!0,curve:.3})),i.stage({},t=>t.line(2,{D:205,size:150}).surf(6,{mega:!0,transfer:!0})),i.finish()}}],gs=Op.map(i=>({...i,theme:Le[i.style].base})),Hp={...Fh,theme:Le[Fh.style].base};function Gp(i,t,e=0){const s=Bp[t]||400,n=i/s+1.2+e;return{author:n*.84,gold:n,silver:n*1.3,bronze:n*1.75}}const qo=new Map;function Yl(i){if(qo.has(i.id)&&!i.dynamic)return qo.get(i.id);let t;if(i.style){const n=new Yc({...i,liquid:i.liquid||Le[i.style].liquid});i.build(n),t=n.build(),t.style=i.style,t.surfStats=n.surfStats||[]}else{const n=new Mp(i);i.build(n),t=n.build()}t.def=i,t.id=i.id,t.name=i.name,t.theme=i.style?Le[i.style].base:i.theme,t.gravity=i.gravity||1,t.surf=!!i.surf;const e=i.surf?"surf":i.tier,s=Gp(t.length,e,t.checkpoints.length*.3);return i.goldTime&&(s.gold=i.goldTime,s.author=i.goldTime*.84,s.silver=i.goldTime*1.3,s.bronze=i.goldTime*1.75),t.medals={author:Math.round(s.author*1e3),gold:Math.round(s.gold*1e3),silver:Math.round(s.silver*1e3),bronze:Math.round(s.bronze*1e3)},i.dynamic||qo.set(i.id,t),t}function lo(i){return i==="tutorial"?Hp:i&&i.startsWith("daily")?Hd():gs.find(t=>t.id===i)||si.find(t=>t.id===i)||null}function Hd(i=$i()){const t=ya("daily:"+i),e=Object.keys(Le).filter(n=>Le[n].outdoor),s=e[t%e.length];return{id:"daily-"+i,name:"Daily Run",style:s,theme:Le[s].base,tier:3,seed:t,dynamic:!0,daily:!0,gravity:s==="station"?.7:1,build:n=>{const a=new Zi(t+1),r=[o=>o.zig(8,{D:[205,240],size:100,amp:a.int(70,110)}),o=>o.wave(9,{D:235,size:96,amp:a.int(140,210),period:a.int(5,8)}),o=>o.diag(6,{D:235,size:96,from:-180,to:180}),o=>o.sinkers(6,{D:[215,240],size:100}),o=>o.boost({power:700,gapD:460}),o=>o.pairs(5,{D:235,size:96,gapX:300}),o=>o.stairs(4,{D:210,size:108,rise:28,amp:60}),o=>o.line(5,{D:[215,245],size:100})];n.start();for(let o=0;o<4;o++)n.stage({W:700,roof:Le[s].roof},c=>{a.pick(r)(c),a.pick(r)(c),o%2===0&&c.secret({side:a.sign()})}),o===1&&n.turn(a.chance(.5)?"left":"right",{roof:Le[s].roof});n.finish({roof:Le[s].roof})}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kc="170",Vp=0,Oh=1,$p=2,xo=1,Gd=2,bi=3,Ki=0,hs=1,cs=2,Ti=0,yn=1,ts=2,Bh=3,Hh=4,Wp=5,pn=100,qp=101,Xp=102,Yp=103,Kp=104,jp=200,Zp=201,Jp=202,Qp=203,Kl=204,jl=205,t0=206,e0=207,s0=208,i0=209,n0=210,a0=211,r0=212,o0=213,l0=214,Zl=0,Jl=1,Ql=2,ua=3,tc=4,ec=5,sc=6,ic=7,Vd=0,c0=1,h0=2,qi=0,$d=1,Wd=2,qd=3,Do=4,u0=5,Xd=6,Yd=7,Kd=300,da=301,fa=302,er=303,nc=304,Lo=306,Ks=1e3,gn=1001,ac=1002,Ps=1003,d0=1004,yr=1005,Xs=1006,Xo=1007,Wi=1008,Ri=1009,jd=1010,Zd=1011,sr=1012,jc=1013,Mn=1014,ri=1015,oi=1016,Zc=1017,Jc=1018,pa=1020,Jd=35902,Qd=1021,tf=1022,Ys=1023,ef=1024,sf=1025,na=1026,ma=1027,Qc=1028,th=1029,nf=1030,eh=1031,sh=1033,co=33776,ho=33777,uo=33778,fo=33779,rc=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,vc=37812,xc=37813,yc=37814,bc=37815,_c=37816,Mc=37817,wc=37818,Sc=37819,Tc=37820,Ec=37821,po=36492,Ac=36494,Cc=36495,af=36283,Rc=36284,Pc=36285,kc=36286,f0=3200,p0=3201,rf=0,m0=1,Vi="",ze="srgb",ba="srgb-linear",Io="linear",ye="srgb",An=7680,Gh=519,g0=512,v0=513,x0=514,of=515,y0=516,b0=517,_0=518,M0=519,Dc=35044,Vh="300 es",Si=2e3,yo=2001;class _a{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const n=s.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const as=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mo=Math.PI/180,Lc=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(as[i&255]+as[i>>8&255]+as[i>>16&255]+as[i>>24&255]+"-"+as[t&255]+as[t>>8&255]+"-"+as[t>>16&15|64]+as[t>>24&255]+"-"+as[e&63|128]+as[e>>8&255]+"-"+as[e>>16&255]+as[e>>24&255]+as[s&255]+as[s>>8&255]+as[s>>16&255]+as[s>>24&255]).toLowerCase()}function es(i,t,e){return Math.max(t,Math.min(e,i))}function w0(i,t){return(i%t+t)%t}function Yo(i,t,e){return(1-e)*i+e*t}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Z{constructor(t=0,e=0){Z.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,s=this.y,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6],this.y=n[1]*e+n[4]*s+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(e,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(es(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const s=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*s-r*n+t.x,this.y=a*n+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,s,n,a,r,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,n,a,r,o,c,l)}set(t,e,s,n,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=s,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,n=e.elements,a=this.elements,r=s[0],o=s[3],c=s[6],l=s[1],h=s[4],u=s[7],f=s[2],d=s[5],g=s[8],m=n[0],v=n[3],p=n[6],x=n[1],y=n[4],b=n[7],A=n[2],w=n[5],S=n[8];return a[0]=r*m+o*x+c*A,a[3]=r*v+o*y+c*w,a[6]=r*p+o*b+c*S,a[1]=l*m+h*x+u*A,a[4]=l*v+h*y+u*w,a[7]=l*p+h*b+u*S,a[2]=f*m+d*x+g*A,a[5]=f*v+d*y+g*w,a[8]=f*p+d*b+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-s*a*h+s*o*c+n*a*l-n*r*c}invert(){const t=this.elements,e=t[0],s=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,f=o*c-h*a,d=l*a-r*c,g=e*u+s*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(n*l-h*s)*m,t[2]=(o*s-n*r)*m,t[3]=f*m,t[4]=(h*e-n*c)*m,t[5]=(n*a-o*e)*m,t[6]=d*m,t[7]=(s*c-l*e)*m,t[8]=(r*e-s*a)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,n,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(s*c,s*l,-s*(c*r+l*o)+r+t,-n*l,n*c,-n*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,s=t.elements;for(let n=0;n<9;n++)if(e[n]!==s[n])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ko=new Zt;function lf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S0(){const i=ir("canvas");return i.style.display="block",i}const $h={};function $a(i){i in $h||($h[i]=!0,console.warn(i))}function T0(i,t,e){return new Promise(function(s,n){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:s()}}setTimeout(a,e)})}function E0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function A0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=aa(i.r),i.g=aa(i.g),i.b=aa(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?Io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Wh=[.64,.33,.3,.6,.15,.06],qh=[.2126,.7152,.0722],Xh=[.3127,.329],Yh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[ba]:{primaries:Wh,whitePoint:Xh,transfer:Io,toXYZ:Yh,fromXYZ:Kh,luminanceCoefficients:qh,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:Wh,whitePoint:Xh,transfer:ye,toXYZ:Yh,fromXYZ:Kh,luminanceCoefficients:qh,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});let Cn;class C0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cn===void 0&&(Cn=ir("canvas")),Cn.width=t.width,Cn.height=t.height;const s=Cn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),e=Cn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const n=s.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=Ai(a[r]/255)*255;return s.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Ai(e[s]/255)*255):e[s]=Ai(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let R0=0;class cf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(jo(n[r].image)):a.push(jo(n[r]))}else a=jo(n);s.url=a}return e||(t.images[this.uuid]=s),s}}function jo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?C0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let P0=0;class ss extends _a{constructor(t=ss.DEFAULT_IMAGE,e=ss.DEFAULT_MAPPING,s=gn,n=gn,a=Xs,r=Wi,o=Ys,c=Ri,l=ss.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ei(),this.name="",this.source=new cf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ss.DEFAULT_IMAGE=null;ss.DEFAULT_MAPPING=Kd;ss.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,s=0,n=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,n){return this.x=t,this.y=e,this.z=s,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,s=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*s+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*s+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*s+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,n,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],m=c[2],v=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+v)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,b=(d+1)/2,A=(p+1)/2,w=(h+f)/4,S=(u+m)/4,C=(g+v)/4;return y>b&&y>A?y<.01?(s=0,n=.707106781,a=.707106781):(s=Math.sqrt(y),n=w/s,a=S/s):b>A?b<.01?(s=.707106781,n=0,a=.707106781):(n=Math.sqrt(b),s=w/n,a=C/n):A<.01?(s=.707106781,n=.707106781,a=0):(a=Math.sqrt(A),s=S/a,n=C/a),this.set(s,n,a,e),this}let x=Math.sqrt((v-g)*(v-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(v-g)/x,this.y=(u-m)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(e,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class k0 extends _a{constructor(t=1,e=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const n={width:t,height:e,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const a=new ss(n,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];const r=s.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=s;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,n=t.textures.length;s<n;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new cf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ns extends k0{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}}class hf extends ss{constructor(t=null,e=1,s=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:n},this.magFilter=Ps,this.minFilter=Ps,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class D0 extends ss{constructor(t=null,e=1,s=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:n},this.magFilter=Ps,this.minFilter=Ps,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=0,e=0,s=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=n}static slerpFlat(t,e,s,n,a,r,o){let c=s[n+0],l=s[n+1],h=s[n+2],u=s[n+3];const f=a[r+0],d=a[r+1],g=a[r+2],m=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=m;return}if(u!==m||c!==f||l!==d||h!==g){let v=1-o;const p=c*f+l*d+h*g+u*m,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),w=Math.atan2(A,p*x);v=Math.sin(v*w)/A,o=Math.sin(o*w)/A}const b=o*x;if(c=c*v+f*b,l=l*v+d*b,h=h*v+g*b,u=u*v+m*b,v===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,n,a,r){const o=s[n],c=s[n+1],l=s[n+2],h=s[n+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,n){return this._x=t,this._y=e,this._z=s,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(s/2),h=o(n/2),u=o(a/2),f=c(s/2),d=c(n/2),g=c(a/2);switch(r){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,n=Math.sin(s);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],n=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=s+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(r-n)*d}else if(s>o&&s>u){const d=2*Math.sqrt(1+s-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(a+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-s-u);this._w=(a-l)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-s-o);this._w=(r-n)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(es(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const n=Math.min(1,e/s);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,n=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=s*h+r*o+n*l-a*c,this._y=n*h+r*c+a*o-s*l,this._z=a*h+r*l+s*c-n*o,this._w=r*h-s*o-n*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const s=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+s*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=s,this._y=n,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*s+e*this._x,this._y=d*n+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=s*u+this._x*f,this._y=n*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),n=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,s=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*s+a[6]*n,this.y=a[1]*e+a[4]*s+a[7]*n,this.z=a[2]*e+a[5]*s+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*s+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*s+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*s+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*s+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,s=this.y,n=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*n-o*s),h=2*(o*e-a*n),u=2*(a*s-r*e);return this.x=e+c*l+r*u-o*h,this.y=s+c*h+o*l-a*u,this.z=n+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*s+a[8]*n,this.y=a[1]*e+a[5]*s+a[9]*n,this.z=a[2]*e+a[6]*s+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(e,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,n=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-a*o,this.y=a*r-s*c,this.z=s*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(es(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,n=this.z-t.z;return e*e+s*s+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const n=Math.sin(e)*t;return this.x=n*Math.sin(s),this.y=Math.cos(e)*t,this.z=n*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zo=new P,jh=new ji;class Ji{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Os.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Os.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const s=Os.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const a=s.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Os):Os.fromBufferAttribute(a,r),Os.applyMatrix4(t.matrixWorld),this.expandByPoint(Os);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),br.copy(s.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Os),Os.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ra),_r.subVectors(this.max,Ra),Rn.subVectors(t.a,Ra),Pn.subVectors(t.b,Ra),kn.subVectors(t.c,Ra),Ui.subVectors(Pn,Rn),Ni.subVectors(kn,Pn),en.subVectors(Rn,kn);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-en.z,en.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,en.z,0,-en.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-en.y,en.x,0];return!Jo(e,Rn,Pn,kn,_r)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,Rn,Pn,kn,_r))?!1:(Mr.crossVectors(Ui,Ni),e=[Mr.x,Mr.y,Mr.z],Jo(e,Rn,Pn,kn,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Os).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Os).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fi=[new P,new P,new P,new P,new P,new P,new P,new P],Os=new P,br=new Ji,Rn=new P,Pn=new P,kn=new P,Ui=new P,Ni=new P,en=new P,Ra=new P,_r=new P,Mr=new P,sn=new P;function Jo(i,t,e,s,n){for(let a=0,r=i.length-3;a<=r;a+=3){sn.fromArray(i,a);const o=n.x*Math.abs(sn.x)+n.y*Math.abs(sn.y)+n.z*Math.abs(sn.z),c=t.dot(sn),l=e.dot(sn),h=s.dot(sn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const L0=new Ji,Pa=new P,Qo=new P;class Sn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const s=this.center;e!==void 0?s.copy(e):L0.setFromPoints(t).getCenter(s);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);const e=Pa.lengthSq();if(e>this.radius*this.radius){const s=Math.sqrt(e),n=(s-this.radius)*.5;this.center.addScaledVector(Pa,n/s),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Qo)),this.expandByPoint(Pa.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new P,tl=new P,wr=new P,zi=new P,el=new P,Sr=new P,sl=new P;class ih{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,s,n){tl.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(tl);const a=t.distanceTo(e)*.5,r=-this.direction.dot(wr),o=zi.dot(this.direction),c=-zi.dot(wr),l=zi.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*c-o,f=r*o-c,g=a*h,u>=0)if(f>=-g)if(f<=g){const m=1/h;u*=m,f*=m,d=u*(u+r*f+2*o)+f*(r*u+f+2*c)+l}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-a,-c),a),d=f*(f+2*c)+l):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;return s&&s.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(tl).addScaledVector(wr,f),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const s=pi.dot(this.direction),n=pi.dot(pi)-s*s,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=s-r,c=s+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){const s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,n,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(s=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(s=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),s>r||a>n||((a>s||isNaN(s))&&(s=a),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),s>c||o>n)||((o>s||s!==s)&&(s=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(s>=0?s:n,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,s,n,a){el.subVectors(e,t),Sr.subVectors(s,t),sl.crossVectors(el,Sr);let r=this.direction.dot(sl),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zi.subVectors(this.origin,t);const c=o*this.direction.dot(Sr.crossVectors(zi,Sr));if(c<0)return null;const l=o*this.direction.dot(el.cross(zi));if(l<0||c+l>r)return null;const h=-o*zi.dot(sl);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,s,n,a,r,o,c,l,h,u,f,d,g,m,v){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,n,a,r,o,c,l,h,u,f,d,g,m,v)}set(t,e,s,n,a,r,o,c,l,h,u,f,d,g,m,v){const p=this.elements;return p[0]=t,p[4]=e,p[8]=s,p[12]=n,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=m,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){const e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,s=t.elements,n=1/Dn.setFromMatrixColumn(t,0).length(),a=1/Dn.setFromMatrixColumn(t,1).length(),r=1/Dn.setFromMatrixColumn(t,2).length();return e[0]=s[0]*n,e[1]=s[1]*n,e[2]=s[2]*n,e[3]=0,e[4]=s[4]*a,e[5]=s[5]*a,e[6]=s[6]*a,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,s=t.x,n=t.y,a=t.z,r=Math.cos(s),o=Math.sin(s),c=Math.cos(n),l=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,g=o*h,m=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-m*l,e[9]=-o*c,e[2]=m-f*l,e[6]=g+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f+m*o,e[4]=g*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-g,e[6]=m+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f-m*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*h,e[9]=m-f*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=o*h,m=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,g=o*c,m=o*l;e[0]=c*h,e[4]=m-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-m*u}else if(t.order==="XZY"){const f=r*c,d=r*l,g=o*c,m=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(I0,t,U0)}lookAt(t,e,s){const n=this.elements;return ws.subVectors(t,e),ws.lengthSq()===0&&(ws.z=1),ws.normalize(),Fi.crossVectors(s,ws),Fi.lengthSq()===0&&(Math.abs(s.z)===1?ws.x+=1e-4:ws.z+=1e-4,ws.normalize(),Fi.crossVectors(s,ws)),Fi.normalize(),Tr.crossVectors(ws,Fi),n[0]=Fi.x,n[4]=Tr.x,n[8]=ws.x,n[1]=Fi.y,n[5]=Tr.y,n[9]=ws.y,n[2]=Fi.z,n[6]=Tr.z,n[10]=ws.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,n=e.elements,a=this.elements,r=s[0],o=s[4],c=s[8],l=s[12],h=s[1],u=s[5],f=s[9],d=s[13],g=s[2],m=s[6],v=s[10],p=s[14],x=s[3],y=s[7],b=s[11],A=s[15],w=n[0],S=n[4],C=n[8],M=n[12],_=n[1],k=n[5],z=n[9],L=n[13],O=n[2],V=n[6],$=n[10],Y=n[14],B=n[3],lt=n[7],ft=n[11],mt=n[15];return a[0]=r*w+o*_+c*O+l*B,a[4]=r*S+o*k+c*V+l*lt,a[8]=r*C+o*z+c*$+l*ft,a[12]=r*M+o*L+c*Y+l*mt,a[1]=h*w+u*_+f*O+d*B,a[5]=h*S+u*k+f*V+d*lt,a[9]=h*C+u*z+f*$+d*ft,a[13]=h*M+u*L+f*Y+d*mt,a[2]=g*w+m*_+v*O+p*B,a[6]=g*S+m*k+v*V+p*lt,a[10]=g*C+m*z+v*$+p*ft,a[14]=g*M+m*L+v*Y+p*mt,a[3]=x*w+y*_+b*O+A*B,a[7]=x*S+y*k+b*V+A*lt,a[11]=x*C+y*z+b*$+A*ft,a[15]=x*M+y*L+b*Y+A*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[4],n=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],m=t[7],v=t[11],p=t[15];return g*(+a*c*u-n*l*u-a*o*f+s*l*f+n*o*d-s*c*d)+m*(+e*c*d-e*l*f+a*r*f-n*r*d+n*l*h-a*c*h)+v*(+e*l*u-e*o*d-a*r*u+s*r*d+a*o*h-s*l*h)+p*(-n*o*h-e*c*u+e*o*f+n*r*u-s*r*f+s*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=s),this}invert(){const t=this.elements,e=t[0],s=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],m=t[13],v=t[14],p=t[15],x=u*v*l-m*f*l+m*c*d-o*v*d-u*c*p+o*f*p,y=g*f*l-h*v*l-g*c*d+r*v*d+h*c*p-r*f*p,b=h*m*l-g*u*l+g*o*d-r*m*d-h*o*p+r*u*p,A=g*u*c-h*m*c-g*o*f+r*m*f+h*o*v-r*u*v,w=e*x+s*y+n*b+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return t[0]=x*S,t[1]=(m*f*a-u*v*a-m*n*d+s*v*d+u*n*p-s*f*p)*S,t[2]=(o*v*a-m*c*a+m*n*l-s*v*l-o*n*p+s*c*p)*S,t[3]=(u*c*a-o*f*a-u*n*l+s*f*l+o*n*d-s*c*d)*S,t[4]=y*S,t[5]=(h*v*a-g*f*a+g*n*d-e*v*d-h*n*p+e*f*p)*S,t[6]=(g*c*a-r*v*a-g*n*l+e*v*l+r*n*p-e*c*p)*S,t[7]=(r*f*a-h*c*a+h*n*l-e*f*l-r*n*d+e*c*d)*S,t[8]=b*S,t[9]=(g*u*a-h*m*a-g*s*d+e*m*d+h*s*p-e*u*p)*S,t[10]=(r*m*a-g*o*a+g*s*l-e*m*l-r*s*p+e*o*p)*S,t[11]=(h*o*a-r*u*a-h*s*l+e*u*l+r*s*d-e*o*d)*S,t[12]=A*S,t[13]=(h*m*n-g*u*n+g*s*f-e*m*f-h*s*v+e*u*v)*S,t[14]=(g*o*n-r*m*n-g*s*c+e*m*c+r*s*v-e*o*v)*S,t[15]=(r*u*n-h*o*n+h*s*c-e*u*c-r*s*f+e*o*f)*S,this}scale(t){const e=this.elements,s=t.x,n=t.y,a=t.z;return e[0]*=s,e[4]*=n,e[8]*=a,e[1]*=s,e[5]*=n,e[9]*=a,e[2]*=s,e[6]*=n,e[10]*=a,e[3]*=s,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,n))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const s=Math.cos(e),n=Math.sin(e),a=1-s,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+s,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+s,h*c-n*r,0,l*c-n*o,h*c+n*r,a*c*c+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,n,a,r){return this.set(1,s,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,s){const n=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,f=a*l,d=a*h,g=a*u,m=r*h,v=r*u,p=o*u,x=c*l,y=c*h,b=c*u,A=s.x,w=s.y,S=s.z;return n[0]=(1-(m+p))*A,n[1]=(d+b)*A,n[2]=(g-y)*A,n[3]=0,n[4]=(d-b)*w,n[5]=(1-(f+p))*w,n[6]=(v+x)*w,n[7]=0,n[8]=(g+y)*S,n[9]=(v-x)*S,n[10]=(1-(f+m))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,s){const n=this.elements;let a=Dn.set(n[0],n[1],n[2]).length();const r=Dn.set(n[4],n[5],n[6]).length(),o=Dn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Bs.copy(this);const l=1/a,h=1/r,u=1/o;return Bs.elements[0]*=l,Bs.elements[1]*=l,Bs.elements[2]*=l,Bs.elements[4]*=h,Bs.elements[5]*=h,Bs.elements[6]*=h,Bs.elements[8]*=u,Bs.elements[9]*=u,Bs.elements[10]*=u,e.setFromRotationMatrix(Bs),s.x=a,s.y=r,s.z=o,this}makePerspective(t,e,s,n,a,r,o=Si){const c=this.elements,l=2*a/(e-t),h=2*a/(s-n),u=(e+t)/(e-t),f=(s+n)/(s-n);let d,g;if(o===Si)d=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===yo)d=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,s,n,a,r,o=Si){const c=this.elements,l=1/(e-t),h=1/(s-n),u=1/(r-a),f=(e+t)*l,d=(s+n)*h;let g,m;if(o===Si)g=(r+a)*u,m=-2*u;else if(o===yo)g=a*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=m,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,s=t.elements;for(let n=0;n<16;n++)if(e[n]!==s[n])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}}const Dn=new P,Bs=new de,I0=new P(0,0,0),U0=new P(1,1,1),Fi=new P,Tr=new P,ws=new P,Zh=new de,Jh=new ji;class _s{constructor(t=0,e=0,s=0,n=_s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,n=this._order){return this._x=t,this._y=e,this._z=s,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(es(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-es(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(es(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-es(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(es(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-es(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zh,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_s.DEFAULT_ORDER="XYZ";class uf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let N0=0;const Qh=new P,Ln=new ji,mi=new de,Er=new P,ka=new P,z0=new P,F0=new ji,tu=new P(1,0,0),eu=new P(0,1,0),su=new P(0,0,1),iu={type:"added"},O0={type:"removed"},In={type:"childadded",child:null},il={type:"childremoved",child:null};class Pe extends _a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new P,e=new _s,s=new ji,n=new P(1,1,1);function a(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(a),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Zt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.premultiply(Ln),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?Er.copy(t):Er.set(t,e,s);const n=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(ka,Er,this.up):mi.lookAt(Er,ka,this.up),this.quaternion.setFromRotationMatrix(mi),n&&(mi.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(mi),this.quaternion.premultiply(Ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),In.child=t,this.dispatchEvent(In),In.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(O0),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),In.child=t,this.dispatchEvent(In),In.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,n=this.children.length;s<n;s++){const r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,F0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(s.geometries=o),c.length>0&&(s.materials=c),l.length>0&&(s.textures=l),h.length>0&&(s.images=h),u.length>0&&(s.shapes=u),f.length>0&&(s.skeletons=f),d.length>0&&(s.animations=d),g.length>0&&(s.nodes=g)}return s.object=n,s;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){const n=t.children[s];this.add(n.clone())}return this}}Pe.DEFAULT_UP=new P(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hs=new P,gi=new P,nl=new P,vi=new P,Un=new P,Nn=new P,nu=new P,al=new P,rl=new P,ol=new P,ll=new we,cl=new we,hl=new we;class Es{constructor(t=new P,e=new P,s=new P){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,n){n.subVectors(s,e),Hs.subVectors(t,e),n.cross(Hs);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,s,n,a){Hs.subVectors(n,e),gi.subVectors(s,e),nl.subVectors(t,e);const r=Hs.dot(Hs),o=Hs.dot(gi),c=Hs.dot(nl),l=gi.dot(gi),h=gi.dot(nl),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(r*h-o*c)*f;return a.set(1-d-g,g,d)}static containsPoint(t,e,s,n){return this.getBarycoord(t,e,s,n,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,s,n,a,r,o,c){return this.getBarycoord(t,e,s,n,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,vi.x),c.addScaledVector(r,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(t,e,s,n,a,r){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,s),hl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(ll,a.x),r.addScaledVector(cl,a.y),r.addScaledVector(hl,a.z),r}static isFrontFacing(t,e,s,n){return Hs.subVectors(s,e),gi.subVectors(t,e),Hs.cross(gi).dot(n)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,n){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,s,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hs.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Hs.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Es.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Es.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,n,a){return Es.getInterpolation(t,this.a,this.b,this.c,e,s,n,a)}containsPoint(t){return Es.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Es.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const s=this.a,n=this.b,a=this.c;let r,o;Un.subVectors(n,s),Nn.subVectors(a,s),al.subVectors(t,s);const c=Un.dot(al),l=Nn.dot(al);if(c<=0&&l<=0)return e.copy(s);rl.subVectors(t,n);const h=Un.dot(rl),u=Nn.dot(rl);if(h>=0&&u<=h)return e.copy(n);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(s).addScaledVector(Un,r);ol.subVectors(t,a);const d=Un.dot(ol),g=Nn.dot(ol);if(g>=0&&d<=g)return e.copy(a);const m=d*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(s).addScaledVector(Nn,o);const v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return nu.subVectors(a,n),o=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(nu,o);const p=1/(v+m+f);return r=m*p,o=f*p,e.copy(s).addScaledVector(Un,r).addScaledVector(Nn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class st{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,s,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=s,he.toWorkingColorSpace(this,n),this}setHSL(t,e,s,n=he.workingColorSpace){if(t=w0(t,1),e=es(e,0,1),s=es(s,0,1),e===0)this.r=this.g=this.b=s;else{const a=s<=.5?s*(1+e):s+e-s*e,r=2*s-a;this.r=ul(r,a,t+1/3),this.g=ul(r,a,t),this.b=ul(r,a,t-1/3)}return he.toWorkingColorSpace(this,n),this}setStyle(t,e=ze){function s(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const s=df[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=aa(t.r),this.g=aa(t.g),this.b=aa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return he.fromWorkingColorSpace(rs.copy(this),t),Math.round(es(rs.r*255,0,255))*65536+Math.round(es(rs.g*255,0,255))*256+Math.round(es(rs.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(rs.copy(this),e);const s=rs.r,n=rs.g,a=rs.b,r=Math.max(s,n,a),o=Math.min(s,n,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case s:c=(n-a)/u+(n<a?6:0);break;case n:c=(a-s)/u+2;break;case a:c=(s-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(rs.copy(this),e),t.r=rs.r,t.g=rs.g,t.b=rs.b,t}getStyle(t=ze){he.fromWorkingColorSpace(rs.copy(this),t);const e=rs.r,s=rs.g,n=rs.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(n*255)})`}offsetHSL(t,e,s){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Ar);const s=Yo(Oi.h,Ar.h,e),n=Yo(Oi.s,Ar.s,e),a=Yo(Oi.l,Ar.l,e);return this.setHSL(s,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,s=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*s+a[6]*n,this.g=a[1]*e+a[4]*s+a[7]*n,this.b=a[2]*e+a[5]*s+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rs=new st;st.NAMES=df;let B0=0;class Qi extends _a{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ei(),this.name="",this.blending=yn,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=An,this.stencilZFail=An,this.stencilZPass=An,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const s=t[e];if(s===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(s):n&&n.isVector3&&s&&s.isVector3?n.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==yn&&(s.blending=this.blending),this.side!==Ki&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Kl&&(s.blendSrc=this.blendSrc),this.blendDst!==jl&&(s.blendDst=this.blendDst),this.blendEquation!==pn&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ua&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==An&&(s.stencilFail=this.stencilFail),this.stencilZFail!==An&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==An&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function n(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(s.textures=a),r.length>0&&(s.images=r)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let s=null;if(e!==null){const n=e.length;s=new Array(n);for(let a=0;a!==n;++a)s[a]=e[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xe extends Qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $e=new P,Cr=new Z;class be{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=Dc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[s+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=ii(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=Me(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),s=Me(s,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=n,this}setXYZW(t,e,s,n,a){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),s=Me(s,this.array),n=Me(n,this.array),a=Me(a,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dc&&(t.usage=this.usage),t}}class ff extends be{constructor(t,e,s){super(new Uint16Array(t),e,s)}}class pf extends be{constructor(t,e,s){super(new Uint32Array(t),e,s)}}class Wt extends be{constructor(t,e,s){super(new Float32Array(t),e,s)}}let H0=0;const Ls=new de,dl=new Pe,zn=new P,Ss=new Ji,Da=new Ji,Ze=new P;class ve extends _a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lf(t)?pf:ff)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const a=new Zt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ls.makeRotationFromQuaternion(t),this.applyMatrix4(Ls),this}rotateX(t){return Ls.makeRotationX(t),this.applyMatrix4(Ls),this}rotateY(t){return Ls.makeRotationY(t),this.applyMatrix4(Ls),this}rotateZ(t){return Ls.makeRotationZ(t),this.applyMatrix4(Ls),this}translate(t,e,s){return Ls.makeTranslation(t,e,s),this.applyMatrix4(Ls),this}scale(t,e,s){return Ls.makeScale(t,e,s),this.applyMatrix4(Ls),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zn).negate(),this.translate(zn.x,zn.y,zn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const s=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Wt(s,3))}else{for(let s=0,n=e.count;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,n=e.length;s<n;s++){const a=e[s];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Ss.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Ss.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Ss.min),this.boundingBox.expandByPoint(Ss.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const s=this.boundingSphere.center;if(Ss.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Ss.min,Da.min),Ss.expandByPoint(Ze),Ze.addVectors(Ss.max,Da.max),Ss.expandByPoint(Ze)):(Ss.expandByPoint(Da.min),Ss.expandByPoint(Da.max))}Ss.getCenter(s);let n=0;for(let a=0,r=t.count;a<r;a++)Ze.fromBufferAttribute(t,a),n=Math.max(n,s.distanceToSquared(Ze));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ze.fromBufferAttribute(o,l),c&&(zn.fromBufferAttribute(t,l),Ze.add(zn)),n=Math.max(n,s.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*s.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<s.count;C++)o[C]=new P,c[C]=new P;const l=new P,h=new P,u=new P,f=new Z,d=new Z,g=new Z,m=new P,v=new P;function p(C,M,_){l.fromBufferAttribute(s,C),h.fromBufferAttribute(s,M),u.fromBufferAttribute(s,_),f.fromBufferAttribute(a,C),d.fromBufferAttribute(a,M),g.fromBufferAttribute(a,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const k=1/(d.x*g.y-g.x*d.y);isFinite(k)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(k),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(k),o[C].add(m),o[M].add(m),o[_].add(m),c[C].add(v),c[M].add(v),c[_].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,M=x.length;C<M;++C){const _=x[C],k=_.start,z=_.count;for(let L=k,O=k+z;L<O;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new P,b=new P,A=new P,w=new P;function S(C){A.fromBufferAttribute(n,C),w.copy(A);const M=o[C];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(w,M);const k=b.dot(c[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,M=x.length;C<M;++C){const _=x[C],k=_.start,z=_.count;for(let L=k,O=k+z;L<O;L+=3)S(t.getX(L+0)),S(t.getX(L+1)),S(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let f=0,d=s.count;f<d;f++)s.setXYZ(f,0,0,0);const n=new P,a=new P,r=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),m=t.getX(f+1),v=t.getX(f+2);n.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),o.fromBufferAttribute(s,g),c.fromBufferAttribute(s,m),l.fromBufferAttribute(s,v),o.add(h),c.add(h),l.add(h),s.setXYZ(g,o.x,o.y,o.z),s.setXYZ(m,c.x,c.y,c.z),s.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),s.setXYZ(f+0,h.x,h.y,h.z),s.setXYZ(f+1,h.x,h.y,h.z),s.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let m=0,v=c.length;m<v;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,s=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,s);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,s);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const s=this.attributes;for(const c in s){const l=s[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(e));const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const au=new de,nn=new ih,Rr=new Sn,ru=new P,Pr=new P,kr=new P,Dr=new P,fl=new P,Lr=new P,ou=new P,Ir=new P;class dt extends Pe{constructor(t=new ve,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const n=e[s[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const s=this.geometry,n=s.attributes.position,a=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Lr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(fl.fromBufferAttribute(u,t),r?Lr.addScaledVector(fl,h):Lr.addScaledVector(fl.sub(e),h))}e.add(Lr)}return e}raycast(t,e){const s=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Rr.copy(s.boundingSphere),Rr.applyMatrix4(a),nn.copy(t.ray).recast(t.near),!(Rr.containsPoint(nn.origin)===!1&&(nn.intersectSphere(Rr,ru)===null||nn.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(au.copy(a).invert(),nn.copy(t.ray).applyMatrix4(au),!(s.boundingBox!==null&&nn.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,nn)))}_computeIntersections(t,e,s){let n;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,m=f.length;g<m;g++){const v=f[g],p=r[v.materialIndex],x=Math.max(v.start,d.start),y=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let b=x,A=y;b<A;b+=3){const w=o.getX(b),S=o.getX(b+1),C=o.getX(b+2);n=Ur(this,p,t,s,l,h,u,w,S,C),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=v.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=g,p=m;v<p;v+=3){const x=o.getX(v),y=o.getX(v+1),b=o.getX(v+2);n=Ur(this,r,t,s,l,h,u,x,y,b),n&&(n.faceIndex=Math.floor(v/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,m=f.length;g<m;g++){const v=f[g],p=r[v.materialIndex],x=Math.max(v.start,d.start),y=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let b=x,A=y;b<A;b+=3){const w=b,S=b+1,C=b+2;n=Ur(this,p,t,s,l,h,u,w,S,C),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=v.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let v=g,p=m;v<p;v+=3){const x=v,y=v+1,b=v+2;n=Ur(this,r,t,s,l,h,u,x,y,b),n&&(n.faceIndex=Math.floor(v/3),e.push(n))}}}}function G0(i,t,e,s,n,a,r,o){let c;if(t.side===hs?c=s.intersectTriangle(r,a,n,!0,o):c=s.intersectTriangle(n,a,r,t.side===Ki,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:i}}function Ur(i,t,e,s,n,a,r,o,c,l){i.getVertexPosition(o,Pr),i.getVertexPosition(c,kr),i.getVertexPosition(l,Dr);const h=G0(i,t,e,s,Pr,kr,Dr,ou);if(h){const u=new P;Es.getBarycoord(ou,Pr,kr,Dr,u),n&&(h.uv=Es.getInterpolatedAttribute(n,o,c,l,u,new Z)),a&&(h.uv1=Es.getInterpolatedAttribute(a,o,c,l,u,new Z)),r&&(h.normal=Es.getInterpolatedAttribute(r,o,c,l,u,new P),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};Es.getNormal(Pr,kr,Dr,f.normal),h.face=f,h.barycoord=u}return h}class oe extends ve{constructor(t=1,e=1,s=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,s,e,t,r,a,0),g("z","y","x",1,-1,s,e,-t,r,a,1),g("x","z","y",1,1,t,s,e,n,r,2),g("x","z","y",1,-1,t,s,-e,n,r,3),g("x","y","z",1,-1,t,e,s,n,a,4),g("x","y","z",-1,-1,t,e,-s,n,a,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(m,v,p,x,y,b,A,w,S,C,M){const _=b/S,k=A/C,z=b/2,L=A/2,O=w/2,V=S+1,$=C+1;let Y=0,B=0;const lt=new P;for(let ft=0;ft<$;ft++){const mt=ft*k-L;for(let Ft=0;Ft<V;Ft++){const Yt=Ft*_-z;lt[m]=Yt*x,lt[v]=mt*y,lt[p]=O,l.push(lt.x,lt.y,lt.z),lt[m]=0,lt[v]=0,lt[p]=w>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Ft/S),u.push(1-ft/C),Y+=1}}for(let ft=0;ft<C;ft++)for(let mt=0;mt<S;mt++){const Ft=f+mt+V*ft,Yt=f+mt+V*(ft+1),q=f+(mt+1)+V*(ft+1),rt=f+(mt+1)+V*ft;c.push(Ft,Yt,rt),c.push(Yt,q,rt),B+=6}o.addGroup(d,B,M),d+=B,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ga(i){const t={};for(const e in i){t[e]={};for(const s in i[e]){const n=i[e][s];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=n.clone():Array.isArray(n)?t[e][s]=n.slice():t[e][s]=n}}return t}function ps(i){const t={};for(let e=0;e<i.length;e++){const s=ga(i[e]);for(const n in s)t[n]=s[n]}return t}function V0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const nr={clone:ga,merge:ps};var $0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends Qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ga(t.uniforms),this.uniformsGroups=V0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const s={};for(const n in this.extensions)this.extensions[n]===!0&&(s[n]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}}class gf extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new P,lu=new Z,cu=new Z;class ls extends gf{constructor(t=50,e=1,s=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,s,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mo*.5*this.fov)/this.zoom,s=2*e,n=this.aspect*s,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*n/c,e-=r.offsetY*s/l,n*=r.width/c,s*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fn=-90,On=1;class q0 extends Pe{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ls(Fn,On,t,e);n.layers=this.layers,this.add(n);const a=new ls(Fn,On,t,e);a.layers=this.layers,this.add(a);const r=new ls(Fn,On,t,e);r.layers=this.layers,this.add(r);const o=new ls(Fn,On,t,e);o.layers=this.layers,this.add(o);const c=new ls(Fn,On,t,e);c.layers=this.layers,this.add(c);const l=new ls(Fn,On,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[s,n,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===Si)s.up.set(0,1,0),s.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yo)s.up.set(0,-1,0),s.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,n),t.render(e,a),t.setRenderTarget(s,1,n),t.render(e,r),t.setRenderTarget(s,2,n),t.render(e,o),t.setRenderTarget(s,3,n),t.render(e,c),t.setRenderTarget(s,4,n),t.render(e,l),s.texture.generateMipmaps=m,t.setRenderTarget(s,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,s.texture.needsPMREMUpdate=!0}}class vf extends ss{constructor(t,e,s,n,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:da,super(t,e,s,n,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class X0 extends Ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},n=[s,s,s,s,s,s];this.texture=new vf(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new oe(5,5,5),a=new Ie({name:"CubemapFromEquirect",uniforms:ga(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:hs,blending:Ti});a.uniforms.tEquirect.value=e;const r=new dt(n,a),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Xs),new q0(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,s,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,n);t.setRenderTarget(a)}}const pl=new P,Y0=new P,K0=new Zt;class dn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,n){return this.normal.set(t,e,s),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){const n=pl.subVectors(s,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const s=t.delta(pl),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const s=e||K0.getNormalMatrix(t),n=this.coplanarPoint(pl).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const an=new Sn,Nr=new P;class nh{constructor(t=new dn,e=new dn,s=new dn,n=new dn,a=new dn,r=new dn){this.planes=[t,e,s,n,a,r]}set(t,e,s,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(s),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=Si){const s=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],c=n[3],l=n[4],h=n[5],u=n[6],f=n[7],d=n[8],g=n[9],m=n[10],v=n[11],p=n[12],x=n[13],y=n[14],b=n[15];if(s[0].setComponents(c-a,f-l,v-d,b-p).normalize(),s[1].setComponents(c+a,f+l,v+d,b+p).normalize(),s[2].setComponents(c+r,f+h,v+g,b+x).normalize(),s[3].setComponents(c-r,f-h,v-g,b-x).normalize(),s[4].setComponents(c-o,f-u,v-m,b-y).normalize(),e===Si)s[5].setComponents(c+o,f+u,v+m,b+y).normalize();else if(e===yo)s[5].setComponents(o,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),an.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),an.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(an)}intersectsSprite(t){return an.center.set(0,0,0),an.radius=.7071067811865476,an.applyMatrix4(t.matrixWorld),this.intersectsSphere(an)}intersectsSphere(t){const e=this.planes,s=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(s)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let s=0;s<6;s++){const n=e[s];if(Nr.x=n.normal.x>0?t.max.x:t.min.x,Nr.y=n.normal.y>0?t.max.y:t.min.y,Nr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xf(){let i=null,t=!1,e=null,s=null;function n(a,r){e(a,r),s=i.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(s=i.requestAnimationFrame(n),t=!0)},stop:function(){i.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function j0(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function s(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],m=u[d];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const m=u[d];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:r}}class Cs extends ve{constructor(t=1,e=1,s=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(s),c=Math.floor(n),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],m=[],v=[];for(let p=0;p<h;p++){const x=p*f-r;for(let y=0;y<l;y++){const b=y*u-a;g.push(b,-x,0),m.push(0,0,1),v.push(y/o),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const y=x+l*p,b=x+l*(p+1),A=x+1+l*(p+1),w=x+1+l*p;d.push(y,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.width,t.height,t.widthSegments,t.heightSegments)}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_m=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Km=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,av=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_v=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ev=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:Q0,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:sm,aomap_fragment:im,aomap_pars_fragment:nm,batching_pars_vertex:am,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:ym,common:bm,cube_uv_reflection_fragment:_m,defaultnormal_vertex:Mm,displacementmap_pars_vertex:wm,displacementmap_vertex:Sm,emissivemap_fragment:Tm,emissivemap_pars_fragment:Em,colorspace_fragment:Am,colorspace_pars_fragment:Cm,envmap_fragment:Rm,envmap_common_pars_fragment:Pm,envmap_pars_fragment:km,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Vm,envmap_vertex:Lm,fog_vertex:Im,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:zm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Gm,lights_toon_fragment:$m,lights_toon_pars_fragment:Wm,lights_phong_fragment:qm,lights_phong_pars_fragment:Xm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Km,lights_fragment_begin:jm,lights_fragment_maps:Zm,lights_fragment_end:Jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:eg,logdepthbuf_vertex:sg,map_fragment:ig,map_pars_fragment:ng,map_particle_fragment:ag,map_particle_pars_fragment:rg,metalnessmap_fragment:og,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:ug,morphtarget_pars_vertex:dg,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:vg,normal_vertex:xg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:wg,opaque_fragment:Sg,packing:Tg,premultiplied_alpha_fragment:Eg,project_vertex:Ag,dithering_fragment:Cg,dithering_pars_fragment:Rg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Ug,skinbase_vertex:Ng,skinning_pars_vertex:zg,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:$g,transmission_pars_fragment:Wg,uv_pars_fragment:qg,uv_pars_vertex:Xg,uv_vertex:Yg,worldpos_vertex:Kg,background_vert:jg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Qg,cube_vert:tv,cube_frag:ev,depth_vert:sv,depth_frag:iv,distanceRGBA_vert:nv,distanceRGBA_frag:av,equirect_vert:rv,equirect_frag:ov,linedashed_vert:lv,linedashed_frag:cv,meshbasic_vert:hv,meshbasic_frag:uv,meshlambert_vert:dv,meshlambert_frag:fv,meshmatcap_vert:pv,meshmatcap_frag:mv,meshnormal_vert:gv,meshnormal_frag:vv,meshphong_vert:xv,meshphong_frag:yv,meshphysical_vert:bv,meshphysical_frag:_v,meshtoon_vert:Mv,meshtoon_frag:wv,points_vert:Sv,points_frag:Tv,shadow_vert:Ev,shadow_frag:Av,sprite_vert:Cv,sprite_frag:Rv},gt={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ei={basic:{uniforms:ps([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ps([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new st(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ps([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ps([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ps([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new st(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ps([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ps([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ps([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ps([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ps([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ps([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ps([gt.common,gt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ps([gt.lights,gt.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ei.physical={uniforms:ps([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const zr={r:0,b:0,g:0},rn=new _s,Pv=new de;function kv(i,t,e,s,n,a,r){const o=new st(0);let c=a===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function m(x){let y=!1;const b=g(x);b===null?p(o,c):b&&b.isColor&&(p(b,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?s.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===Lo)?(h===void 0&&(h=new dt(new oe(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:ga(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),rn.copy(y.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(rn)),h.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,(u!==b||f!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new dt(new Cs(2,2),new Ie({name:"BackgroundMaterial",uniforms:ga(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(zr,mf(i)),s.buffers.color.setClear(zr.r,zr.g,zr.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:m,addToRenderList:v}}function Dv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},n=f(null);let a=n,r=!1;function o(_,k,z,L,O){let V=!1;const $=u(L,z,k);a!==$&&(a=$,l(a.object)),V=d(_,L,z,O),V&&g(_,L,z,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,b(_,k,z,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,k,z){const L=z.wireframe===!0;let O=s[_.id];O===void 0&&(O={},s[_.id]=O);let V=O[k.id];V===void 0&&(V={},O[k.id]=V);let $=V[L];return $===void 0&&($=f(c()),V[L]=$),$}function f(_){const k=[],z=[],L=[];for(let O=0;O<e;O++)k[O]=0,z[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,k,z,L){const O=a.attributes,V=k.attributes;let $=0;const Y=z.getAttributes();for(const B in Y)if(Y[B].location>=0){const ft=O[B];let mt=V[B];if(mt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor)),ft===void 0||ft.attribute!==mt||mt&&ft.data!==mt.data)return!0;$++}return a.attributesNum!==$||a.index!==L}function g(_,k,z,L){const O={},V=k.attributes;let $=0;const Y=z.getAttributes();for(const B in Y)if(Y[B].location>=0){let ft=V[B];ft===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor));const mt={};mt.attribute=ft,ft&&ft.data&&(mt.data=ft.data),O[B]=mt,$++}a.attributes=O,a.attributesNum=$,a.index=L}function m(){const _=a.newAttributes;for(let k=0,z=_.length;k<z;k++)_[k]=0}function v(_){p(_,0)}function p(_,k){const z=a.newAttributes,L=a.enabledAttributes,O=a.attributeDivisors;z[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),O[_]!==k&&(i.vertexAttribDivisor(_,k),O[_]=k)}function x(){const _=a.newAttributes,k=a.enabledAttributes;for(let z=0,L=k.length;z<L;z++)k[z]!==_[z]&&(i.disableVertexAttribArray(z),k[z]=0)}function y(_,k,z,L,O,V,$){$===!0?i.vertexAttribIPointer(_,k,z,O,V):i.vertexAttribPointer(_,k,z,L,O,V)}function b(_,k,z,L){m();const O=L.attributes,V=z.getAttributes(),$=k.defaultAttributeValues;for(const Y in V){const B=V[Y];if(B.location>=0){let lt=O[Y];if(lt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),lt!==void 0){const ft=lt.normalized,mt=lt.itemSize,Ft=t.get(lt);if(Ft===void 0)continue;const Yt=Ft.buffer,q=Ft.type,rt=Ft.bytesPerElement,Et=q===i.INT||q===i.UNSIGNED_INT||lt.gpuType===jc;if(lt.isInterleavedBufferAttribute){const ct=lt.data,Ut=ct.stride,xt=lt.offset;if(ct.isInstancedInterleavedBuffer){for(let It=0;It<B.locationSize;It++)p(B.location+It,ct.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<B.locationSize;It++)v(B.location+It);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let It=0;It<B.locationSize;It++)y(B.location+It,mt/B.locationSize,q,ft,Ut*rt,(xt+mt/B.locationSize*It)*rt,Et)}else{if(lt.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)p(B.location+ct,lt.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<B.locationSize;ct++)v(B.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let ct=0;ct<B.locationSize;ct++)y(B.location+ct,mt/B.locationSize,q,ft,mt*rt,mt/B.locationSize*ct*rt,Et)}}else if($!==void 0){const ft=$[Y];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(B.location,ft);break;case 3:i.vertexAttrib3fv(B.location,ft);break;case 4:i.vertexAttrib4fv(B.location,ft);break;default:i.vertexAttrib1fv(B.location,ft)}}}}x()}function A(){C();for(const _ in s){const k=s[_];for(const z in k){const L=k[z];for(const O in L)h(L[O].object),delete L[O];delete k[z]}delete s[_]}}function w(_){if(s[_.id]===void 0)return;const k=s[_.id];for(const z in k){const L=k[z];for(const O in L)h(L[O].object),delete L[O];delete k[z]}delete s[_.id]}function S(_){for(const k in s){const z=s[k];if(z[_.id]===void 0)continue;const L=z[_.id];for(const O in L)h(L[O].object),delete L[O];delete z[_.id]}}function C(){M(),r=!0,a!==n&&(a=n,l(a.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:v,disableUnusedAttributes:x}}function Lv(i,t,e){let s;function n(l){s=l}function a(l,h){i.drawArrays(s,l,h),e.update(h,s,1)}function r(l,h,u){u!==0&&(i.drawArraysInstanced(s,l,h,u),e.update(h,s,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,s,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(s,l,0,h,0,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*f[m];e.update(g,s,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Iv(i,t,e,s){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){return!(S!==Ys&&s.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const C=S===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ri&&s.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ri&&!C)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:w}}function Uv(i){const t=this;let e=null,s=0,n=!1,a=!1;const r=new dn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||s!==0||n;return n=f,s=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,m=u.clipIntersection,v=u.clipShadows,p=i.get(u);if(!n||g===null||g.length===0||a&&!v)a?h(null):l();else{const x=a?0:s,y=x*4;let b=p.clippingState||null;c.value=b,b=h(g,f,y,d);for(let A=0;A!==y;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(u,f,d,g){const m=u!==null?u.length:0;let v=null;if(m!==0){if(v=c.value,g!==!0||v===null){const p=d+m*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<p)&&(v=new Float32Array(p));for(let y=0,b=d;y!==m;++y,b+=4)r.copy(u[y]).applyMatrix4(x,o),r.normal.toArray(v,b),v[b+3]=r.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,v}}function Nv(i){let t=new WeakMap;function e(r,o){return o===er?r.mapping=da:o===nc&&(r.mapping=fa),r}function s(r){if(r&&r.isTexture){const o=r.mapping;if(o===er||o===nc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new X0(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",n),e(l.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:s,dispose:a}}class ah extends gf{constructor(t=-1,e=1,s=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=s-t,r=s+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ta=4,hu=[.125,.215,.35,.446,.526,.582],mn=20,ml=new ah,uu=new st;let gl=null,vl=0,xl=0,yl=!1;const fn=(1+Math.sqrt(5))/2,Bn=1/fn,du=[new P(-fn,Bn,0),new P(fn,Bn,0),new P(-Bn,0,fn),new P(Bn,0,fn),new P(0,fn,-Bn),new P(0,fn,Bn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class ar{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,s=.1,n=100){gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,s,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gl,vl,xl),this._renderer.xr.enabled=yl,t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===da||t.mapping===fa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=e||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,s={magFilter:Xs,minFilter:Xs,generateMipmaps:!1,type:oi,format:Ys,colorSpace:ba,depthBuffer:!1},n=fu(t,e,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fu(t,e,s);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(a)),this._blurMaterial=Fv(a,t,e)}return n}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,ml)}_sceneToCubeUV(t,e,s,n){const o=new ls(90,1,e,s),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(uu),h.toneMapping=qi,h.autoClear=!1;const d=new Xe({name:"PMREM.Background",side:hs,depthWrite:!1,depthTest:!1}),g=new dt(new oe,d);let m=!1;const v=t.background;v?v.isColor&&(d.color.copy(v),t.background=null,m=!0):(d.color.copy(uu),m=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const y=this._cubeSize;Fr(n,x*y,p>2?y:0,y,y),h.setRenderTarget(n),m&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=v}_textureToCubeUV(t,e){const s=this._renderer,n=t.mapping===da||t.mapping===fa;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pu());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new dt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;Fr(e,0,0,3*c,2*c),s.setRenderTarget(e),s.render(r,ml)}_applyPMREM(t){const e=this._renderer,s=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=du[(n-a-1)%du.length];this._blur(t,a-1,a,r,o)}e.autoClear=s}_blur(t,e,s,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,s,n,"latitudinal",a),this._halfBlur(r,t,s,s,n,"longitudinal",a)}_halfBlur(t,e,s,n,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new dt(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[s]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*mn-1),m=a/g,v=isFinite(a)?1+Math.floor(h*m):mn;v>mn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${mn}`);const p=[];let x=0;for(let S=0;S<mn;++S){const C=S/m,M=Math.exp(-C*C/2);p.push(M),S===0?x+=M:S<v&&(x+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-s;const b=this._sizeLods[n],A=3*b*(n>y-ta?n-y+ta:0),w=4*(this._cubeSize-b);Fr(e,A,w,3*b,2*b),c.setRenderTarget(e),c.render(u,ml)}}function zv(i){const t=[],e=[],s=[];let n=i;const a=i-ta+1+hu.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let c=1/o;r>i-ta?c=hu[r-i+ta-1]:r===0&&(c=0),s.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,v=2,p=1,x=new Float32Array(m*g*d),y=new Float32Array(v*g*d),b=new Float32Array(p*g*d);for(let w=0;w<d;w++){const S=w%3*2/3-1,C=w>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];x.set(M,m*g*w),y.set(f,v*g*w);const _=[w,w,w,w,w,w];b.set(_,p*g*w)}const A=new ve;A.setAttribute("position",new be(x,m)),A.setAttribute("uv",new be(y,v)),A.setAttribute("faceIndex",new be(b,p)),t.push(A),n>ta&&n--}return{lodPlanes:t,sizeLods:e,sigmas:s}}function fu(i,t,e){const s=new Ns(i,t,e);return s.texture.mapping=Lo,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Fr(i,t,e,s,n){i.viewport.set(t,e,s,n),i.scissor.set(t,e,s,n)}function Fv(i,t,e){const s=new Float32Array(mn),n=new P(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:mn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function pu(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function mu(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ov(i){let t=new WeakMap,e=null;function s(o){if(o&&o.isTexture){const c=o.mapping,l=c===er||c===nc,h=c===da||c===fa;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ar(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new ar(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function n(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:s,dispose:r}}function Bv(i){const t={};function e(s){if(t[s]!==void 0)return t[s];let n;switch(s){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(s)}return t[s]=n,n}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){const n=e(s);return n===null&&$a("THREE.WebGLRenderer: "+s+" extension not supported."),n}}}function Hv(i,t,e,s){const n={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const m=f.morphAttributes[g];for(let v=0,p=m.length;v<p;v++)t.remove(m[v])}f.removeEventListener("dispose",r),delete n[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),s.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",r),n[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const m=d[g];for(let v=0,p=m.length;v<p;v++)t.update(m[v],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const x=d.array;m=d.version;for(let y=0,b=x.length;y<b;y+=3){const A=x[y+0],w=x[y+1],S=x[y+2];f.push(A,w,w,S,S,A)}}else if(g!==void 0){const x=g.array;m=g.version;for(let y=0,b=x.length/3-1;y<b;y+=3){const A=y+0,w=y+1,S=y+2;f.push(A,w,w,S,S,A)}}else return;const v=new(lf(f)?pf:ff)(f,1);v.version=m;const p=a.get(u);p&&t.remove(p),a.set(u,v)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Gv(i,t,e){let s;function n(f){s=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(s,d,a,f*r),e.update(d,s,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(s,d,a,f*r,g),e.update(d,s,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,d,0,a,f,0,g);let v=0;for(let p=0;p<g;p++)v+=d[p];e.update(v,s,1)}function u(f,d,g,m){if(g===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)l(f[p]/r,d[p],m[p]);else{v.multiDrawElementsInstancedWEBGL(s,d,0,a,f,0,m,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*m[x];e.update(p,s,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:s}}function $v(i,t,e){const s=new WeakMap,n=new we;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=s.get(o);if(f===void 0||f.count!==u){let _=function(){C.dispose(),s.delete(o),o.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let A=o.attributes.position.count*b,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const S=new Float32Array(A*w*4*u),C=new hf(S,A,w,u);C.type=ri,C.needsUpdate=!0;const M=b*4;for(let k=0;k<u;k++){const z=p[k],L=x[k],O=y[k],V=A*w*4*k;for(let $=0;$<z.count;$++){const Y=$*M;g===!0&&(n.fromBufferAttribute(z,$),S[V+Y+0]=n.x,S[V+Y+1]=n.y,S[V+Y+2]=n.z,S[V+Y+3]=0),m===!0&&(n.fromBufferAttribute(L,$),S[V+Y+4]=n.x,S[V+Y+5]=n.y,S[V+Y+6]=n.z,S[V+Y+7]=0),v===!0&&(n.fromBufferAttribute(O,$),S[V+Y+8]=n.x,S[V+Y+9]=n.y,S[V+Y+10]=n.z,S[V+Y+11]=O.itemSize===4?n.w:1)}}f={count:u,texture:C,size:new Z(A,w)},s.set(o,f),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];const m=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function Wv(i,t,e,s){let n=new WeakMap;function a(c){const l=s.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function r(){n=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class yf extends ss{constructor(t,e,s,n,a,r,o,c,l,h=na){if(h!==na&&h!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&h===na&&(s=Mn),s===void 0&&h===ma&&(s=pa),super(null,n,a,r,o,c,h,s,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ps,this.minFilter=c!==void 0?c:Ps,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bf=new ss,gu=new yf(1,1),_f=new hf,Mf=new D0,wf=new vf,vu=[],xu=[],yu=new Float32Array(16),bu=new Float32Array(9),_u=new Float32Array(4);function Ma(i,t,e){const s=i[0];if(s<=0||s>0)return i;const n=t*e;let a=vu[n];if(a===void 0&&(a=new Float32Array(n),vu[n]=a),t!==0){s.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,s=i.length;e<s;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,s=t.length;e<s;e++)i[e]=t[e]}function Uo(i,t){let e=xu[t];e===void 0&&(e=new Int32Array(t),xu[t]=e);for(let s=0;s!==t;++s)e[s]=i.allocateTextureUnit();return e}function qv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function jv(i,t){const e=this.cache,s=t.elements;if(s===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,s))return;_u.set(s),i.uniformMatrix2fv(this.addr,!1,_u),Ke(e,s)}}function Zv(i,t){const e=this.cache,s=t.elements;if(s===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,s))return;bu.set(s),i.uniformMatrix3fv(this.addr,!1,bu),Ke(e,s)}}function Jv(i,t){const e=this.cache,s=t.elements;if(s===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,s))return;yu.set(s),i.uniformMatrix4fv(this.addr,!1,yu),Ke(e,s)}}function Qv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function i1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function r1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function o1(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n);let a;this.type===i.SAMPLER_2D_SHADOW?(gu.compareFunction=of,a=gu):a=bf,e.setTexture2D(t||a,n)}function l1(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTexture3D(t||Mf,n)}function c1(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTextureCube(t||wf,n)}function h1(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTexture2DArray(t||_f,n)}function u1(i){switch(i){case 5126:return qv;case 35664:return Xv;case 35665:return Yv;case 35666:return Kv;case 35674:return jv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return s1;case 5125:return i1;case 36294:return n1;case 36295:return a1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}function d1(i,t){i.uniform1fv(this.addr,t)}function f1(i,t){const e=Ma(t,this.size,2);i.uniform2fv(this.addr,e)}function p1(i,t){const e=Ma(t,this.size,3);i.uniform3fv(this.addr,e)}function m1(i,t){const e=Ma(t,this.size,4);i.uniform4fv(this.addr,e)}function g1(i,t){const e=Ma(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v1(i,t){const e=Ma(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){const e=Ma(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y1(i,t){i.uniform1iv(this.addr,t)}function b1(i,t){i.uniform2iv(this.addr,t)}function _1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function w1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function T1(i,t){i.uniform3uiv(this.addr,t)}function E1(i,t){i.uniform4uiv(this.addr,t)}function A1(i,t,e){const s=this.cache,n=t.length,a=Uo(e,n);Ye(s,a)||(i.uniform1iv(this.addr,a),Ke(s,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||bf,a[r])}function C1(i,t,e){const s=this.cache,n=t.length,a=Uo(e,n);Ye(s,a)||(i.uniform1iv(this.addr,a),Ke(s,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Mf,a[r])}function R1(i,t,e){const s=this.cache,n=t.length,a=Uo(e,n);Ye(s,a)||(i.uniform1iv(this.addr,a),Ke(s,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||wf,a[r])}function P1(i,t,e){const s=this.cache,n=t.length,a=Uo(e,n);Ye(s,a)||(i.uniform1iv(this.addr,a),Ke(s,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||_f,a[r])}function k1(i){switch(i){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return x1;case 5124:case 35670:return y1;case 35667:case 35671:return b1;case 35668:case 35672:return _1;case 35669:case 35673:return M1;case 5125:return w1;case 36294:return S1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}class D1{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=u1(e.type)}}class L1{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k1(e.type)}}class I1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],s)}}}const bl=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function U1(i,t,e){const s=i.name,n=s.length;for(bl.lastIndex=0;;){const a=bl.exec(s),r=bl.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===n){Mu(e,l===void 0?new D1(o,i,t):new L1(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new I1(o),Mu(e,u)),e=u}}}class go{constructor(t,e){this.seq=[],this.map={};const s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<s;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);U1(a,r,this)}}setValue(t,e,s,n){const a=this.map[e];a!==void 0&&a.setValue(t,s,n)}setOptional(t,e,s){const n=e[s];n!==void 0&&this.setValue(t,s,n)}static upload(t,e,s,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=s[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const s=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&s.push(r)}return s}}function wu(i,t,e){const s=i.createShader(t);return i.shaderSource(s,e),i.compileShader(s),s}const N1=37297;let z1=0;function F1(i,t){const e=i.split(`
`),s=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;s.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return s.join(`
`)}const Su=new Zt;function O1(i){he._getMatrix(Su,he.workingColorSpace,i);const t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){const s=i.getShaderParameter(t,i.COMPILE_STATUS),n=i.getShaderInfoLog(t).trim();if(s&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+F1(i.getShaderSource(t),r)}else return n}function B1(i,t){const e=O1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H1(i,t){let e;switch(t){case $d:e="Linear";break;case Wd:e="Reinhard";break;case qd:e="Cineon";break;case Do:e="ACESFilmic";break;case Xd:e="AgX";break;case Yd:e="Neutral";break;case u0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Or=new P;function G1(){he.getLuminanceCoefficients(Or);const i=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function $1(i){const t=[];for(const e in i){const s=i[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function W1(i,t){const e={},s=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let n=0;n<s;n++){const a=i.getActiveAttrib(t,n),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Wa(i){return i!==""}function Eu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(q1,Y1)}const X1=new Map;function Y1(i,t){let e=Qt[t];if(e===void 0){const s=X1.get(t);if(s!==void 0)e=Qt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}const K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(K1,j1)}function j1(i,t,e,s){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Ru(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Z1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function J1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case da:case fa:t="ENVMAP_TYPE_CUBE";break;case Lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fa:t="ENVMAP_MODE_REFRACTION";break}return t}function tx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vd:t="ENVMAP_BLENDING_MULTIPLY";break;case c0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function ex(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:s,maxMip:e}}function sx(i,t,e,s){const n=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Z1(e),l=J1(e),h=Q1(e),u=tx(e),f=ex(e),d=V1(e),g=$1(a),m=n.createProgram();let v,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),p.length>0&&(p+=`
`)):(v=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),p=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==qi?H1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),G1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),r=Ic(r),r=Eu(r,e),r=Au(r,e),o=Ic(o),o=Eu(o,e),o=Au(o,e),r=Cu(r),o=Cu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+v+r,b=x+p+o,A=wu(n,n.VERTEX_SHADER,y),w=wu(n,n.FRAGMENT_SHADER,b);n.attachShader(m,A),n.attachShader(m,w),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(k){if(i.debug.checkShaderErrors){const z=n.getProgramInfoLog(m).trim(),L=n.getShaderInfoLog(A).trim(),O=n.getShaderInfoLog(w).trim();let V=!0,$=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,m,A,w);else{const Y=Tu(n,A,"vertex"),B=Tu(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+z+`
`+Y+`
`+B)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||O==="")&&($=!1);$&&(k.diagnostics={runnable:V,programLog:z,vertexShader:{log:L,prefix:v},fragmentShader:{log:O,prefix:p}})}n.deleteShader(A),n.deleteShader(w),C=new go(n,m),M=W1(n,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(m,N1)),_},this.destroy=function(){s.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=w,this}let ix=0;class nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,s=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(s),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){const e=this.shaderCache;let s=e.get(t);return s===void 0&&(s=new ax(t),e.set(t,s)),s}}class ax{constructor(t){this.id=ix++,this.code=t,this.usedTimes=0}}function rx(i,t,e,s,n,a,r){const o=new uf,c=new nx,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures;let d=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function v(M,_,k,z,L){const O=z.fog,V=L.geometry,$=M.isMeshStandardMaterial?z.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),B=Y&&Y.mapping===Lo?Y.image.height:null,lt=g[M.type];M.precision!==null&&(d=n.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,mt=ft!==void 0?ft.length:0;let Ft=0;V.morphAttributes.position!==void 0&&(Ft=1),V.morphAttributes.normal!==void 0&&(Ft=2),V.morphAttributes.color!==void 0&&(Ft=3);let Yt,q,rt,Et;if(lt){const xe=ei[lt];Yt=xe.vertexShader,q=xe.fragmentShader}else Yt=M.vertexShader,q=M.fragmentShader,c.update(M),rt=c.getVertexShaderID(M),Et=c.getFragmentShaderID(M);const ct=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),xt=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,se=!!M.map,j=!!M.matcap,nt=!!Y,D=!!M.aoMap,Rt=!!M.lightMap,it=!!M.bumpMap,bt=!!M.normalMap,ut=!!M.displacementMap,Nt=!!M.emissiveMap,St=!!M.metalnessMap,R=!!M.roughnessMap,T=M.anisotropy>0,F=M.clearcoat>0,X=M.dispersion>0,Q=M.iridescence>0,K=M.sheen>0,Pt=M.transmission>0,vt=T&&!!M.anisotropyMap,Tt=F&&!!M.clearcoatMap,ie=F&&!!M.clearcoatNormalMap,at=F&&!!M.clearcoatRoughnessMap,At=Q&&!!M.iridescenceMap,Ht=Q&&!!M.iridescenceThicknessMap,Gt=K&&!!M.sheenColorMap,Ct=K&&!!M.sheenRoughnessMap,le=!!M.specularMap,Jt=!!M.specularColorMap,Se=!!M.specularIntensityMap,I=Pt&&!!M.transmissionMap,yt=Pt&&!!M.thicknessMap,W=!!M.gradientMap,J=!!M.alphaMap,wt=M.alphaTest>0,_t=!!M.alphaHash,Kt=!!M.extensions;let Be=qi;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Be=i.toneMapping);const ns={shaderID:lt,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:q,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:xt,instancingColor:xt&&L.instanceColor!==null,instancingMorph:xt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ba,alphaToCoverage:!!M.alphaToCoverage,map:se,matcap:j,envMap:nt,envMapMode:nt&&Y.mapping,envMapCubeUVHeight:B,aoMap:D,lightMap:Rt,bumpMap:it,normalMap:bt,displacementMap:f&&ut,emissiveMap:Nt,normalMapObjectSpace:bt&&M.normalMapType===m0,normalMapTangentSpace:bt&&M.normalMapType===rf,metalnessMap:St,roughnessMap:R,anisotropy:T,anisotropyMap:vt,clearcoat:F,clearcoatMap:Tt,clearcoatNormalMap:ie,clearcoatRoughnessMap:at,dispersion:X,iridescence:Q,iridescenceMap:At,iridescenceThicknessMap:Ht,sheen:K,sheenColorMap:Gt,sheenRoughnessMap:Ct,specularMap:le,specularColorMap:Jt,specularIntensityMap:Se,transmission:Pt,transmissionMap:I,thicknessMap:yt,gradientMap:W,opaque:M.transparent===!1&&M.blending===yn&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:wt,alphaHash:_t,combine:M.combine,mapUv:se&&m(M.map.channel),aoMapUv:D&&m(M.aoMap.channel),lightMapUv:Rt&&m(M.lightMap.channel),bumpMapUv:it&&m(M.bumpMap.channel),normalMapUv:bt&&m(M.normalMap.channel),displacementMapUv:ut&&m(M.displacementMap.channel),emissiveMapUv:Nt&&m(M.emissiveMap.channel),metalnessMapUv:St&&m(M.metalnessMap.channel),roughnessMapUv:R&&m(M.roughnessMap.channel),anisotropyMapUv:vt&&m(M.anisotropyMap.channel),clearcoatMapUv:Tt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&m(M.sheenRoughnessMap.channel),specularMapUv:le&&m(M.specularMap.channel),specularColorMapUv:Jt&&m(M.specularColorMap.channel),specularIntensityMapUv:Se&&m(M.specularIntensityMap.channel),transmissionMapUv:I&&m(M.transmissionMap.channel),thicknessMapUv:yt&&m(M.thicknessMap.channel),alphaMapUv:J&&m(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(se||J),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ft,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:se&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:Nt&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===cs,flipSided:M.side===hs,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Kt&&M.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&M.extensions.multiDraw===!0||It)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ns.vertexUv1s=l.has(1),ns.vertexUv2s=l.has(2),ns.vertexUv3s=l.has(3),l.clear(),ns}function p(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const k in M.defines)_.push(k),_.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(x(_,M),y(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function x(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){const _=g[M.type];let k;if(_){const z=ei[_];k=nr.clone(z.uniforms)}else k=M.uniforms;return k}function A(M,_){let k;for(let z=0,L=h.length;z<L;z++){const O=h[z];if(O.cacheKey===_){k=O,++k.usedTimes;break}}return k===void 0&&(k=new sx(i,_,M,a),h.push(k)),k}function w(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function S(M){c.remove(M)}function C(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:C}}function ox(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function s(r){i.delete(r)}function n(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:s,update:n,dispose:a}}function lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){const i=[];let t=0;const e=[],s=[],n=[];function a(){t=0,e.length=0,s.length=0,n.length=0}function r(u,f,d,g,m,v){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:v},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=m,p.group=v),t++,p}function o(u,f,d,g,m,v){const p=r(u,f,d,g,m,v);d.transmission>0?s.push(p):d.transparent===!0?n.push(p):e.push(p)}function c(u,f,d,g,m,v){const p=r(u,f,d,g,m,v);d.transmission>0?s.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||lx),s.length>1&&s.sort(f||Pu),n.length>1&&n.sort(f||Pu)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:s,transparent:n,init:a,push:o,unshift:c,finish:h,sort:l}}function cx(){let i=new WeakMap;function t(s,n){const a=i.get(s);let r;return a===void 0?(r=new ku,i.set(s,[r])):n>=a.length?(r=new ku,a.push(r)):r=a[n],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function hx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new st};break;case"SpotLight":e={position:new P,direction:new P,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function ux(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let dx=0;function fx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function px(i){const t=new hx,e=ux(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)s.probe.push(new P);const n=new P,a=new de,r=new de;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)s.probe[M].set(0,0,0);let d=0,g=0,m=0,v=0,p=0,x=0,y=0,b=0,A=0,w=0,S=0;l.sort(fx);for(let M=0,_=l.length;M<_;M++){const k=l[M],z=k.color,L=k.intensity,O=k.distance,V=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=z.r*L,u+=z.g*L,f+=z.b*L;else if(k.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(k.sh.coefficients[$],L);S++}else if(k.isDirectionalLight){const $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,B=e.get(k);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,s.directionalShadow[d]=B,s.directionalShadowMap[d]=V,s.directionalShadowMatrix[d]=k.shadow.matrix,x++}s.directional[d]=$,d++}else if(k.isSpotLight){const $=t.get(k);$.position.setFromMatrixPosition(k.matrixWorld),$.color.copy(z).multiplyScalar(L),$.distance=O,$.coneCos=Math.cos(k.angle),$.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),$.decay=k.decay,s.spot[m]=$;const Y=k.shadow;if(k.map&&(s.spotLightMap[A]=k.map,A++,Y.updateMatrices(k),k.castShadow&&w++),s.spotLightMatrix[m]=Y.matrix,k.castShadow){const B=e.get(k);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,s.spotShadow[m]=B,s.spotShadowMap[m]=V,b++}m++}else if(k.isRectAreaLight){const $=t.get(k);$.color.copy(z).multiplyScalar(L),$.halfWidth.set(k.width*.5,0,0),$.halfHeight.set(0,k.height*.5,0),s.rectArea[v]=$,v++}else if(k.isPointLight){const $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),$.distance=k.distance,$.decay=k.decay,k.castShadow){const Y=k.shadow,B=e.get(k);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,s.pointShadow[g]=B,s.pointShadowMap[g]=V,s.pointShadowMatrix[g]=k.shadow.matrix,y++}s.point[g]=$,g++}else if(k.isHemisphereLight){const $=t.get(k);$.skyColor.copy(k.color).multiplyScalar(L),$.groundColor.copy(k.groundColor).multiplyScalar(L),s.hemi[p]=$,p++}}v>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=u,s.ambient[2]=f;const C=s.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==m||C.rectAreaLength!==v||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==S)&&(s.directional.length=d,s.spot.length=m,s.rectArea.length=v,s.point.length=g,s.hemi.length=p,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=y,s.pointShadowMap.length=y,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=y,s.spotLightMatrix.length=b+A-w,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=w,s.numLightProbes=S,C.directionalLength=d,C.pointLength=g,C.spotLength=m,C.rectAreaLength=v,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=S,s.version=dx++)}function c(l,h){let u=0,f=0,d=0,g=0,m=0;const v=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const y=l[p];if(y.isDirectionalLight){const b=s.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(v),u++}else if(y.isSpotLight){const b=s.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(v),d++}else if(y.isRectAreaLight){const b=s.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(v),r.identity(),a.copy(y.matrixWorld),a.premultiply(v),r.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const b=s.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(v),f++}else if(y.isHemisphereLight){const b=s.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(v),m++}}}return{setup:o,setupView:c,state:s}}function Du(i){const t=new px(i),e=[],s=[];function n(h){l.camera=h,e.length=0,s.length=0}function a(h){e.push(h)}function r(h){s.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function mx(i){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Du(i),t.set(n,[o])):a>=r.length?(o=new Du(i),r.push(o)):o=r[a],o}function s(){t=new WeakMap}return{get:e,dispose:s}}class gx extends Qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vx extends Qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bx(i,t,e){let s=new nh;const n=new Z,a=new Z,r=new we,o=new gx({depthPacking:p0}),c=new vx,l={},h=e.maxTextureSize,u={[Ki]:hs,[hs]:Ki,[cs]:cs},f=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:xx,fragmentShader:yx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new dt(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let p=this.type;this.render=function(w,S,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;const M=i.getRenderTarget(),_=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ti),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const L=p!==bi&&this.type===bi,O=p===bi&&this.type!==bi;for(let V=0,$=w.length;V<$;V++){const Y=w[V],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const lt=B.getFrameExtents();if(n.multiply(lt),a.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/lt.x),n.x=a.x*lt.x,B.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/lt.y),n.y=a.y*lt.y,B.mapSize.y=a.y)),B.map===null||L===!0||O===!0){const mt=this.type!==bi?{minFilter:Ps,magFilter:Ps}:{};B.map!==null&&B.map.dispose(),B.map=new Ns(n.x,n.y,mt),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const ft=B.getViewportCount();for(let mt=0;mt<ft;mt++){const Ft=B.getViewport(mt);r.set(a.x*Ft.x,a.y*Ft.y,a.x*Ft.z,a.y*Ft.w),z.viewport(r),B.updateMatrices(Y,mt),s=B.getFrustum(),b(S,C,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===bi&&x(B,C),B.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(M,_,k)};function x(w,S){const C=t.update(m);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ns(n.x,n.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,C,f,m,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,C,d,m,null)}function y(w,S,C,M){let _=null;const k=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)_=k;else if(_=C.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const z=_.uuid,L=S.uuid;let O=l[z];O===void 0&&(O={},l[z]=O);let V=O[L];V===void 0&&(V=_.clone(),O[L]=V,S.addEventListener("dispose",A)),_=V}if(_.visible=S.visible,_.wireframe=S.wireframe,M===bi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=i.properties.get(_);z.light=C}return _}function b(w,S,C,M,_){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===bi)&&(!w.frustumCulled||s.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const L=t.update(w),O=w.material;if(Array.isArray(O)){const V=L.groups;for(let $=0,Y=V.length;$<Y;$++){const B=V[$],lt=O[B.materialIndex];if(lt&&lt.visible){const ft=y(w,lt,M,_);w.onBeforeShadow(i,w,S,C,L,ft,B),i.renderBufferDirect(C,null,L,ft,w,B),w.onAfterShadow(i,w,S,C,L,ft,B)}}}else if(O.visible){const V=y(w,O,M,_);w.onBeforeShadow(i,w,S,C,L,V,null),i.renderBufferDirect(C,null,L,V,w,null),w.onAfterShadow(i,w,S,C,L,V,null)}}const z=w.children;for(let L=0,O=z.length;L<O;L++)b(z[L],S,C,M,_)}function A(w){w.target.removeEventListener("dispose",A);for(const C in l){const M=l[C],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const _x={[Zl]:Jl,[Ql]:sc,[tc]:ic,[ua]:ec,[Jl]:Zl,[sc]:Ql,[ic]:tc,[ec]:ua};function Mx(i,t){function e(){let I=!1;const yt=new we;let W=null;const J=new we(0,0,0,0);return{setMask:function(wt){W!==wt&&!I&&(i.colorMask(wt,wt,wt,wt),W=wt)},setLocked:function(wt){I=wt},setClear:function(wt,_t,Kt,Be,ns){ns===!0&&(wt*=Be,_t*=Be,Kt*=Be),yt.set(wt,_t,Kt,Be),J.equals(yt)===!1&&(i.clearColor(wt,_t,Kt,Be),J.copy(yt))},reset:function(){I=!1,W=null,J.set(-1,0,0,0)}}}function s(){let I=!1,yt=!1,W=null,J=null,wt=null;return{setReversed:function(_t){if(yt!==_t){const Kt=t.get("EXT_clip_control");yt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);const Be=wt;wt=null,this.setClear(Be)}yt=_t},getReversed:function(){return yt},setTest:function(_t){_t?ct(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(_t){W!==_t&&!I&&(i.depthMask(_t),W=_t)},setFunc:function(_t){if(yt&&(_t=_x[_t]),J!==_t){switch(_t){case Zl:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case Ql:i.depthFunc(i.LESS);break;case ua:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=_t}},setLocked:function(_t){I=_t},setClear:function(_t){wt!==_t&&(yt&&(_t=1-_t),i.clearDepth(_t),wt=_t)},reset:function(){I=!1,W=null,J=null,wt=null,yt=!1}}}function n(){let I=!1,yt=null,W=null,J=null,wt=null,_t=null,Kt=null,Be=null,ns=null;return{setTest:function(xe){I||(xe?ct(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(xe){yt!==xe&&!I&&(i.stencilMask(xe),yt=xe)},setFunc:function(xe,zs,ui){(W!==xe||J!==zs||wt!==ui)&&(i.stencilFunc(xe,zs,ui),W=xe,J=zs,wt=ui)},setOp:function(xe,zs,ui){(_t!==xe||Kt!==zs||Be!==ui)&&(i.stencilOp(xe,zs,ui),_t=xe,Kt=zs,Be=ui)},setLocked:function(xe){I=xe},setClear:function(xe){ns!==xe&&(i.clearStencil(xe),ns=xe)},reset:function(){I=!1,yt=null,W=null,J=null,wt=null,_t=null,Kt=null,Be=null,ns=null}}}const a=new e,r=new s,o=new n,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,m=!1,v=null,p=null,x=null,y=null,b=null,A=null,w=null,S=new st(0,0,0),C=0,M=!1,_=null,k=null,z=null,L=null,O=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Y=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),$=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),$=Y>=2);let lt=null,ft={};const mt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Yt=new we().fromArray(mt),q=new we().fromArray(Ft);function rt(I,yt,W,J){const wt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(I,_t),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<W;Kt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(yt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return _t}const Et={};Et[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),r.setFunc(ua),it(!1),bt(Oh),ct(i.CULL_FACE),D(Ti);function ct(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function xt(I,yt){return u[I]!==yt?(i.bindFramebuffer(I,yt),u[I]=yt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function It(I,yt){let W=d,J=!1;if(I){W=f.get(yt),W===void 0&&(W=[],f.set(yt,W));const wt=I.textures;if(W.length!==wt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Kt=wt.length;_t<Kt;_t++)W[_t]=i.COLOR_ATTACHMENT0+_t;W.length=wt.length,J=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,J=!0);J&&i.drawBuffers(W)}function se(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const j={[pn]:i.FUNC_ADD,[qp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};j[Yp]=i.MIN,j[Kp]=i.MAX;const nt={[jp]:i.ZERO,[Zp]:i.ONE,[Jp]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[n0]:i.SRC_ALPHA_SATURATE,[s0]:i.DST_COLOR,[t0]:i.DST_ALPHA,[Qp]:i.ONE_MINUS_SRC_COLOR,[jl]:i.ONE_MINUS_SRC_ALPHA,[i0]:i.ONE_MINUS_DST_COLOR,[e0]:i.ONE_MINUS_DST_ALPHA,[a0]:i.CONSTANT_COLOR,[r0]:i.ONE_MINUS_CONSTANT_COLOR,[o0]:i.CONSTANT_ALPHA,[l0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(I,yt,W,J,wt,_t,Kt,Be,ns,xe){if(I===Ti){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),I!==Wp){if(I!==v||xe!==M){if((p!==pn||b!==pn)&&(i.blendEquation(i.FUNC_ADD),p=pn,b=pn),xe)switch(I){case yn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,y=null,A=null,w=null,S.set(0,0,0),C=0,v=I,M=xe}return}wt=wt||yt,_t=_t||W,Kt=Kt||J,(yt!==p||wt!==b)&&(i.blendEquationSeparate(j[yt],j[wt]),p=yt,b=wt),(W!==x||J!==y||_t!==A||Kt!==w)&&(i.blendFuncSeparate(nt[W],nt[J],nt[_t],nt[Kt]),x=W,y=J,A=_t,w=Kt),(Be.equals(S)===!1||ns!==C)&&(i.blendColor(Be.r,Be.g,Be.b,ns),S.copy(Be),C=ns),v=I,M=!1}function Rt(I,yt){I.side===cs?Ut(i.CULL_FACE):ct(i.CULL_FACE);let W=I.side===hs;yt&&(W=!W),it(W),I.blending===yn&&I.transparent===!1?D(Ti):D(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Nt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(I){_!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),_=I)}function bt(I){I!==Vp?(ct(i.CULL_FACE),I!==k&&(I===Oh?i.cullFace(i.BACK):I===$p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),k=I}function ut(I){I!==z&&($&&i.lineWidth(I),z=I)}function Nt(I,yt,W){I?(ct(i.POLYGON_OFFSET_FILL),(L!==yt||O!==W)&&(i.polygonOffset(yt,W),L=yt,O=W)):Ut(i.POLYGON_OFFSET_FILL)}function St(I){I?ct(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function R(I){I===void 0&&(I=i.TEXTURE0+V-1),lt!==I&&(i.activeTexture(I),lt=I)}function T(I,yt,W){W===void 0&&(lt===null?W=i.TEXTURE0+V-1:W=lt);let J=ft[W];J===void 0&&(J={type:void 0,texture:void 0},ft[W]=J),(J.type!==I||J.texture!==yt)&&(lt!==W&&(i.activeTexture(W),lt=W),i.bindTexture(I,yt||Et[I]),J.type=I,J.texture=yt)}function F(){const I=ft[lt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(I){Yt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Yt.copy(I))}function Ct(I){q.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function le(I,yt){let W=l.get(yt);W===void 0&&(W=new WeakMap,l.set(yt,W));let J=W.get(I);J===void 0&&(J=i.getUniformBlockIndex(yt,I.name),W.set(I,J))}function Jt(I,yt){const J=l.get(yt).get(I);c.get(yt)!==J&&(i.uniformBlockBinding(yt,J,I.__bindingPointIndex),c.set(yt,J))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,ft={},u={},f=new WeakMap,d=[],g=null,m=!1,v=null,p=null,x=null,y=null,b=null,A=null,w=null,S=new st(0,0,0),C=0,M=!1,_=null,k=null,z=null,L=null,O=null,Yt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:Ut,bindFramebuffer:xt,drawBuffers:It,useProgram:se,setBlending:D,setMaterial:Rt,setFlipSided:it,setCullFace:bt,setLineWidth:ut,setPolygonOffset:Nt,setScissorTest:St,activeTexture:R,bindTexture:T,unbindTexture:F,compressedTexImage2D:X,compressedTexImage3D:Q,texImage2D:At,texImage3D:Ht,updateUBOMapping:le,uniformBlockBinding:Jt,texStorage2D:ie,texStorage3D:at,texSubImage2D:K,texSubImage3D:Pt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Tt,scissor:Gt,viewport:Ct,reset:Se}}function Lu(i,t,e,s){const n=wx(s);switch(e){case Qd:return i*t;case ef:return i*t;case sf:return i*t*2;case Qc:return i*t/n.components*n.byteLength;case th:return i*t/n.components*n.byteLength;case nf:return i*t*2/n.components*n.byteLength;case eh:return i*t*2/n.components*n.byteLength;case tf:return i*t*3/n.components*n.byteLength;case Ys:return i*t*4/n.components*n.byteLength;case sh:return i*t*4/n.components*n.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case po:case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case af:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wx(i){switch(i){case Ri:case jd:return{byteLength:1,components:1};case sr:case Zd:case oi:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case Mn:case jc:case ri:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Sx(i,t,e,s,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Z,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return d?new OffscreenCanvas(R,T):ir("canvas")}function m(R,T,F){let X=1;const Q=St(R);if((Q.width>F||Q.height>F)&&(X=F/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const K=Math.floor(X*Q.width),Pt=Math.floor(X*Q.height);u===void 0&&(u=g(K,Pt));const vt=T?g(K,Pt):u;return vt.width=K,vt.height=Pt,vt.getContext("2d").drawImage(R,0,0,K,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Pt+")."),vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function v(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,F,X,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=T;if(T===i.RED&&(F===i.FLOAT&&(K=i.R32F),F===i.HALF_FLOAT&&(K=i.R16F),F===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.R8UI),F===i.UNSIGNED_SHORT&&(K=i.R16UI),F===i.UNSIGNED_INT&&(K=i.R32UI),F===i.BYTE&&(K=i.R8I),F===i.SHORT&&(K=i.R16I),F===i.INT&&(K=i.R32I)),T===i.RG&&(F===i.FLOAT&&(K=i.RG32F),F===i.HALF_FLOAT&&(K=i.RG16F),F===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RG8UI),F===i.UNSIGNED_SHORT&&(K=i.RG16UI),F===i.UNSIGNED_INT&&(K=i.RG32UI),F===i.BYTE&&(K=i.RG8I),F===i.SHORT&&(K=i.RG16I),F===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGB8UI),F===i.UNSIGNED_SHORT&&(K=i.RGB16UI),F===i.UNSIGNED_INT&&(K=i.RGB32UI),F===i.BYTE&&(K=i.RGB8I),F===i.SHORT&&(K=i.RGB16I),F===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),F===i.UNSIGNED_INT&&(K=i.RGBA32UI),F===i.BYTE&&(K=i.RGBA8I),F===i.SHORT&&(K=i.RGBA16I),F===i.INT&&(K=i.RGBA32I)),T===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.RGBA){const Pt=Q?Io:he.getTransfer(X);F===i.FLOAT&&(K=i.RGBA32F),F===i.HALF_FLOAT&&(K=i.RGBA16F),F===i.UNSIGNED_BYTE&&(K=Pt===ye?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function b(R,T){let F;return R?T===null||T===Mn||T===pa?F=i.DEPTH24_STENCIL8:T===ri?F=i.DEPTH32F_STENCIL8:T===sr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mn||T===pa?F=i.DEPTH_COMPONENT24:T===ri?F=i.DEPTH_COMPONENT32F:T===sr&&(F=i.DEPTH_COMPONENT16),F}function A(R,T){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ps&&R.minFilter!==Xs?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){const T=R.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&h.delete(T)}function S(R){const T=R.target;T.removeEventListener("dispose",S),_(T)}function C(R){const T=s.get(R);if(T.__webglInit===void 0)return;const F=R.source,X=f.get(F);if(X){const Q=X[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(X).length===0&&f.delete(F)}s.remove(R)}function M(R){const T=s.get(R);i.deleteTexture(T.__webglTexture);const F=R.source,X=f.get(F);delete X[T.__cacheKey],r.memory.textures--}function _(R){const T=s.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),s.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let Q=0;Q<T.__webglFramebuffer[X].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[X][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)i.deleteFramebuffer(T.__webglFramebuffer[X]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const F=R.textures;for(let X=0,Q=F.length;X<Q;X++){const K=s.get(F[X]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),s.remove(F[X])}s.remove(R)}let k=0;function z(){k=0}function L(){const R=k;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),k+=1,R}function O(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function V(R,T){const F=s.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){const X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,R,T);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+T)}function $(R,T){const F=s.get(R);if(R.version>0&&F.__version!==R.version){q(F,R,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+T)}function Y(R,T){const F=s.get(R);if(R.version>0&&F.__version!==R.version){q(F,R,T);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+T)}function B(R,T){const F=s.get(R);if(R.version>0&&F.__version!==R.version){rt(F,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+T)}const lt={[Ks]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[ac]:i.MIRRORED_REPEAT},ft={[Ps]:i.NEAREST,[d0]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Xs]:i.LINEAR,[Xo]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},mt={[g0]:i.NEVER,[M0]:i.ALWAYS,[v0]:i.LESS,[of]:i.LEQUAL,[x0]:i.EQUAL,[_0]:i.GEQUAL,[y0]:i.GREATER,[b0]:i.NOTEQUAL};function Ft(R,T){if(T.type===ri&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Xs||T.magFilter===Xo||T.magFilter===yr||T.magFilter===Wi||T.minFilter===Xs||T.minFilter===Xo||T.minFilter===yr||T.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,lt[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,lt[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,lt[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ft[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ft[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,mt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ps||T.minFilter!==yr&&T.minFilter!==Wi||T.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Yt(R,T){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));const X=T.source;let Q=f.get(X);Q===void 0&&(Q={},f.set(X,Q));const K=O(T);if(K!==R.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,F=!0),Q[K].usedTimes++;const Pt=Q[R.__cacheKey];Pt!==void 0&&(Q[R.__cacheKey].usedTimes--,Pt.usedTimes===0&&M(T)),R.__cacheKey=K,R.__webglTexture=Q[K].texture}return F}function q(R,T,F){let X=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=i.TEXTURE_3D);const Q=Yt(R,T),K=T.source;e.bindTexture(X,R.__webglTexture,i.TEXTURE0+F);const Pt=s.get(K);if(K.version!==Pt.__version||Q===!0){e.activeTexture(i.TEXTURE0+F);const vt=he.getPrimaries(he.workingColorSpace),Tt=T.colorSpace===Vi?null:he.getPrimaries(T.colorSpace),ie=T.colorSpace===Vi||vt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let at=m(T.image,!1,n.maxTextureSize);at=Nt(T,at);const At=a.convert(T.format,T.colorSpace),Ht=a.convert(T.type);let Gt=y(T.internalFormat,At,Ht,T.colorSpace,T.isVideoTexture);Ft(X,T);let Ct;const le=T.mipmaps,Jt=T.isVideoTexture!==!0,Se=Pt.__version===void 0||Q===!0,I=K.dataReady,yt=A(T,at);if(T.isDepthTexture)Gt=b(T.format===ma,T.type),Se&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Gt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Gt,at.width,at.height,0,At,Ht,null));else if(T.isDataTexture)if(le.length>0){Jt&&Se&&e.texStorage2D(i.TEXTURE_2D,yt,Gt,le[0].width,le[0].height);for(let W=0,J=le.length;W<J;W++)Ct=le[W],Jt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(i.TEXTURE_2D,W,Gt,Ct.width,Ct.height,0,At,Ht,Ct.data);T.generateMipmaps=!1}else Jt?(Se&&e.texStorage2D(i.TEXTURE_2D,yt,Gt,at.width,at.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,At,Ht,at.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,at.width,at.height,0,At,Ht,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Jt&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Gt,le[0].width,le[0].height,at.depth);for(let W=0,J=le.length;W<J;W++)if(Ct=le[W],T.format!==Ys)if(At!==null)if(Jt){if(I)if(T.layerUpdates.size>0){const wt=Lu(Ct.width,Ct.height,T.format,T.type);for(const _t of T.layerUpdates){const Kt=Ct.data.subarray(_t*wt/Ct.data.BYTES_PER_ELEMENT,(_t+1)*wt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,_t,Ct.width,Ct.height,1,At,Kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ct.width,Ct.height,at.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Gt,Ct.width,Ct.height,at.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ct.width,Ct.height,at.depth,At,Ht,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Gt,Ct.width,Ct.height,at.depth,0,At,Ht,Ct.data)}else{Jt&&Se&&e.texStorage2D(i.TEXTURE_2D,yt,Gt,le[0].width,le[0].height);for(let W=0,J=le.length;W<J;W++)Ct=le[W],T.format!==Ys?At!==null?Jt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(i.TEXTURE_2D,W,Gt,Ct.width,Ct.height,0,At,Ht,Ct.data)}else if(T.isDataArrayTexture)if(Jt){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Gt,at.width,at.height,at.depth),I)if(T.layerUpdates.size>0){const W=Lu(at.width,at.height,T.format,T.type);for(const J of T.layerUpdates){const wt=at.data.subarray(J*W/at.data.BYTES_PER_ELEMENT,(J+1)*W/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,at.width,at.height,1,At,Ht,wt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,At,Ht,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,at.width,at.height,at.depth,0,At,Ht,at.data);else if(T.isData3DTexture)Jt?(Se&&e.texStorage3D(i.TEXTURE_3D,yt,Gt,at.width,at.height,at.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,At,Ht,at.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,at.width,at.height,at.depth,0,At,Ht,at.data);else if(T.isFramebufferTexture){if(Se)if(Jt)e.texStorage2D(i.TEXTURE_2D,yt,Gt,at.width,at.height);else{let W=at.width,J=at.height;for(let wt=0;wt<yt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Gt,W,J,0,At,Ht,null),W>>=1,J>>=1}}else if(le.length>0){if(Jt&&Se){const W=St(le[0]);e.texStorage2D(i.TEXTURE_2D,yt,Gt,W.width,W.height)}for(let W=0,J=le.length;W<J;W++)Ct=le[W],Jt?I&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,At,Ht,Ct):e.texImage2D(i.TEXTURE_2D,W,Gt,At,Ht,Ct);T.generateMipmaps=!1}else if(Jt){if(Se){const W=St(at);e.texStorage2D(i.TEXTURE_2D,yt,Gt,W.width,W.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Ht,at)}else e.texImage2D(i.TEXTURE_2D,0,Gt,At,Ht,at);v(T)&&p(X),Pt.__version=K.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function rt(R,T,F){if(T.image.length!==6)return;const X=Yt(R,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);const K=s.get(Q);if(Q.version!==K.__version||X===!0){e.activeTexture(i.TEXTURE0+F);const Pt=he.getPrimaries(he.workingColorSpace),vt=T.colorSpace===Vi?null:he.getPrimaries(T.colorSpace),Tt=T.colorSpace===Vi||Pt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const ie=T.isCompressedTexture||T.image[0].isCompressedTexture,at=T.image[0]&&T.image[0].isDataTexture,At=[];for(let J=0;J<6;J++)!ie&&!at?At[J]=m(T.image[J],!0,n.maxCubemapSize):At[J]=at?T.image[J].image:T.image[J],At[J]=Nt(T,At[J]);const Ht=At[0],Gt=a.convert(T.format,T.colorSpace),Ct=a.convert(T.type),le=y(T.internalFormat,Gt,Ct,T.colorSpace),Jt=T.isVideoTexture!==!0,Se=K.__version===void 0||X===!0,I=Q.dataReady;let yt=A(T,Ht);Ft(i.TEXTURE_CUBE_MAP,T);let W;if(ie){Jt&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,le,Ht.width,Ht.height);for(let J=0;J<6;J++){W=At[J].mipmaps;for(let wt=0;wt<W.length;wt++){const _t=W[wt];T.format!==Ys?Gt!==null?Jt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,_t.width,_t.height,Gt,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,le,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,_t.width,_t.height,Gt,Ct,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,le,_t.width,_t.height,0,Gt,Ct,_t.data)}}}else{if(W=T.mipmaps,Jt&&Se){W.length>0&&yt++;const J=St(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,le,J.width,J.height)}for(let J=0;J<6;J++)if(at){Jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,At[J].width,At[J].height,Gt,Ct,At[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,le,At[J].width,At[J].height,0,Gt,Ct,At[J].data);for(let wt=0;wt<W.length;wt++){const Kt=W[wt].image[J].image;Jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,Kt.width,Kt.height,Gt,Ct,Kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,le,Kt.width,Kt.height,0,Gt,Ct,Kt.data)}}else{Jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Gt,Ct,At[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,le,Gt,Ct,At[J]);for(let wt=0;wt<W.length;wt++){const _t=W[wt];Jt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,Gt,Ct,_t.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,le,Gt,Ct,_t.image[J])}}}v(T)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Et(R,T,F,X,Q,K){const Pt=a.convert(F.format,F.colorSpace),vt=a.convert(F.type),Tt=y(F.internalFormat,Pt,vt,F.colorSpace),ie=s.get(T),at=s.get(F);if(at.__renderTarget=T,!ie.__hasExternalTextures){const At=Math.max(1,T.width>>K),Ht=Math.max(1,T.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,Tt,At,Ht,T.depth,0,Pt,vt,null):e.texImage2D(Q,K,Tt,At,Ht,0,Pt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Q,at.__webglTexture,0,it(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Q,at.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(R,T,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){const X=T.depthTexture,Q=X&&X.isDepthTexture?X.type:null,K=b(T.stencilBuffer,Q),Pt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=it(T);bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,K,T.width,T.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,R)}else{const X=T.textures;for(let Q=0;Q<X.length;Q++){const K=X[Q],Pt=a.convert(K.format,K.colorSpace),vt=a.convert(K.type),Tt=y(K.internalFormat,Pt,vt,K.colorSpace),ie=it(T);F&&bt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Tt,T.width,T.height):bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,Tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=s.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);const Q=X.__webglTexture,K=it(T);if(T.depthTexture.format===na)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===ma)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function xt(R){const T=s.get(R),F=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const X=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=X}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ut(T.__webglFramebuffer,R)}else if(F){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=i.createRenderbuffer(),ct(T.__webglDepthbuffer[X],R,!1);else{const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ct(T.__webglDepthbuffer,R,!1);else{const X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,T,F){const X=s.get(R);T!==void 0&&Et(X.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&xt(R)}function se(R){const T=R.texture,F=s.get(R),X=s.get(T);R.addEventListener("dispose",S);const Q=R.textures,K=R.isWebGLCubeRenderTarget===!0,Pt=Q.length>1;if(Pt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=T.version,r.memory.textures++),K){F.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer[vt]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)F.__webglFramebuffer[vt][Tt]=i.createFramebuffer()}else F.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)F.__webglFramebuffer[vt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let vt=0,Tt=Q.length;vt<Tt;vt++){const ie=s.get(Q[vt]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&bt(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let vt=0;vt<Q.length;vt++){const Tt=Q[vt];F.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[vt]);const ie=a.convert(Tt.format,Tt.colorSpace),at=a.convert(Tt.type),At=y(Tt.internalFormat,ie,at,Tt.colorSpace,R.isXRRenderTarget===!0),Ht=it(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,At,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,F.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)Et(F.__webglFramebuffer[vt][Tt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Tt);else Et(F.__webglFramebuffer[vt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);v(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let vt=0,Tt=Q.length;vt<Tt;vt++){const ie=Q[vt],at=s.get(ie);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Ft(i.TEXTURE_2D,ie),Et(F.__webglFramebuffer,R,ie,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),v(ie)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,X.__webglTexture),Ft(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)Et(F.__webglFramebuffer[Tt],R,T,i.COLOR_ATTACHMENT0,vt,Tt);else Et(F.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,vt,0);v(T)&&p(vt),e.unbindTexture()}R.depthBuffer&&xt(R)}function j(R){const T=R.textures;for(let F=0,X=T.length;F<X;F++){const Q=T[F];if(v(Q)){const K=x(R),Pt=s.get(Q).__webglTexture;e.bindTexture(K,Pt),p(K),e.unbindTexture()}}}const nt=[],D=[];function Rt(R){if(R.samples>0){if(bt(R)===!1){const T=R.textures,F=R.width,X=R.height;let Q=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=s.get(R),vt=T.length>1;if(vt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);const ie=s.get(T[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,F,X,0,0,F,X,Q,i.NEAREST),c===!0&&(nt.length=0,D.length=0,nt.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(nt.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Tt]);const ie=s.get(T[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function it(R){return Math.min(n.maxSamples,R.samples)}function bt(R){const T=s.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(R){const T=r.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Nt(R,T){const F=R.colorSpace,X=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==ba&&F!==Vi&&(he.getTransfer(F)===ye?(X!==Ys||Q!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),T}function St(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=It,this.setupRenderTarget=se,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=bt}function Tx(i,t){function e(s,n=Vi){let a;const r=he.getTransfer(n);if(s===Ri)return i.UNSIGNED_BYTE;if(s===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===jd)return i.BYTE;if(s===Zd)return i.SHORT;if(s===sr)return i.UNSIGNED_SHORT;if(s===jc)return i.INT;if(s===Mn)return i.UNSIGNED_INT;if(s===ri)return i.FLOAT;if(s===oi)return i.HALF_FLOAT;if(s===Qd)return i.ALPHA;if(s===tf)return i.RGB;if(s===Ys)return i.RGBA;if(s===ef)return i.LUMINANCE;if(s===sf)return i.LUMINANCE_ALPHA;if(s===na)return i.DEPTH_COMPONENT;if(s===ma)return i.DEPTH_STENCIL;if(s===Qc)return i.RED;if(s===th)return i.RED_INTEGER;if(s===nf)return i.RG;if(s===eh)return i.RG_INTEGER;if(s===sh)return i.RGBA_INTEGER;if(s===co||s===ho||s===uo||s===fo)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===co)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===uo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===fo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===co)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ho)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===uo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===fo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rc||s===oc||s===lc||s===cc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===rc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===oc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===lc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===cc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===hc||s===uc||s===dc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===hc||s===uc)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===dc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===fc||s===pc||s===mc||s===gc||s===vc||s===xc||s===yc||s===bc||s===_c||s===Mc||s===wc||s===Sc||s===Tc||s===Ec)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===fc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===pc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===gc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_c)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===wc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Sc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Tc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ec)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===po||s===Ac||s===Cc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===po)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ac)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Cc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===af||s===Rc||s===Pc||s===kc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===po)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Rc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Pc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===kc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pa?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:e}}class Ex extends ls{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ce extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ax={type:"move"};class _l{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let n=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const m of t.hand.values()){const v=e.getJointPose(m,s),p=this._getHandJoint(l,m);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,s),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,s),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const s=new ce;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}}const Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,s){if(this.texture===null){const n=new ss,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!=s.depthNear||e.depthFar!=s.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,s=new Ie({vertexShader:Cx,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new Cs(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kx extends _a{constructor(t,e){super();const s=this;let n=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const m=new Px,v=e.getContextAttributes();let p=null,x=null;const y=[],b=[],A=new Z;let w=null;const S=new ls;S.viewport=new we;const C=new ls;C.viewport=new we;const M=[S,C],_=new Ex;let k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let rt=y[q];return rt===void 0&&(rt=new _l,y[q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(q){let rt=y[q];return rt===void 0&&(rt=new _l,y[q]=rt),rt.getGripSpace()},this.getHand=function(q){let rt=y[q];return rt===void 0&&(rt=new _l,y[q]=rt),rt.getHandSpace()};function L(q){const rt=b.indexOf(q.inputSource);if(rt===-1)return;const Et=y[rt];Et!==void 0&&(Et.update(q.inputSource,q.frame,l||r),Et.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",V);for(let q=0;q<y.length;q++){const rt=b[q];rt!==null&&(b[q]=null,y[q].disconnect(rt))}k=null,z=null,m.reset(),t.setRenderTarget(p),d=null,f=null,u=null,n=null,x=null,Yt.stop(),s.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",O),n.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),n.renderState.layers===void 0){const rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ns(d.framebufferWidth,d.framebufferHeight,{format:Ys,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let rt=null,Et=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?ma:na,Et=v.stencil?pa:Mn);const Ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Ut),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ns(f.textureWidth,f.textureHeight,{format:Ys,type:Ri,depthTexture:new yf(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await n.requestReferenceSpace(o),Yt.setContext(n),Yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(q){for(let rt=0;rt<q.removed.length;rt++){const Et=q.removed[rt],ct=b.indexOf(Et);ct>=0&&(b[ct]=null,y[ct].disconnect(Et))}for(let rt=0;rt<q.added.length;rt++){const Et=q.added[rt];let ct=b.indexOf(Et);if(ct===-1){for(let xt=0;xt<y.length;xt++)if(xt>=b.length){b.push(Et),ct=xt;break}else if(b[xt]===null){b[xt]=Et,ct=xt;break}if(ct===-1)break}const Ut=y[ct];Ut&&Ut.connect(Et)}}const $=new P,Y=new P;function B(q,rt,Et){$.setFromMatrixPosition(rt.matrixWorld),Y.setFromMatrixPosition(Et.matrixWorld);const ct=$.distanceTo(Y),Ut=rt.projectionMatrix.elements,xt=Et.projectionMatrix.elements,It=Ut[14]/(Ut[10]-1),se=Ut[14]/(Ut[10]+1),j=(Ut[9]+1)/Ut[5],nt=(Ut[9]-1)/Ut[5],D=(Ut[8]-1)/Ut[0],Rt=(xt[8]+1)/xt[0],it=It*D,bt=It*Rt,ut=ct/(-D+Rt),Nt=ut*-D;if(rt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Nt),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ut[10]===-1)q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const St=It+ut,R=se+ut,T=it-Nt,F=bt+(ct-Nt),X=j*se/R*St,Q=nt*se/R*St;q.projectionMatrix.makePerspective(T,F,X,Q,St,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function lt(q,rt){rt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(rt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let rt=q.near,Et=q.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),_.near=C.near=S.near=rt,_.far=C.far=S.far=Et,(k!==_.near||z!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),k=_.near,z=_.far),S.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,_.layers.mask=S.layers.mask|C.layers.mask;const ct=q.parent,Ut=_.cameras;lt(_,ct);for(let xt=0;xt<Ut.length;xt++)lt(Ut[xt],ct);Ut.length===2?B(_,S,C):_.projectionMatrix.copy(S.projectionMatrix),ft(q,_,ct)};function ft(q,rt,Et){Et===null?q.matrix.copy(rt.matrixWorld):(q.matrix.copy(Et.matrixWorld),q.matrix.invert(),q.matrix.multiply(rt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(rt.projectionMatrix),q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Lc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(_)};let mt=null;function Ft(q,rt){if(h=rt.getViewerPose(l||r),g=rt,h!==null){const Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ct=!1;Et.length!==_.cameras.length&&(_.cameras.length=0,ct=!0);for(let xt=0;xt<Et.length;xt++){const It=Et[xt];let se=null;if(d!==null)se=d.getViewport(It);else{const nt=u.getViewSubImage(f,It);se=nt.viewport,xt===0&&(t.setRenderTargetTextures(x,nt.colorTexture,f.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(x))}let j=M[xt];j===void 0&&(j=new ls,j.layers.enable(xt),j.viewport=new we,M[xt]=j),j.matrix.fromArray(It.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(It.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(se.x,se.y,se.width,se.height),xt===0&&(_.matrix.copy(j.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ct===!0&&_.cameras.push(j)}const Ut=n.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const xt=u.getDepthInformation(Et[0]);xt&&xt.isValid&&xt.texture&&m.init(t,xt,n.renderState)}}for(let Et=0;Et<y.length;Et++){const ct=b[Et],Ut=y[Et];ct!==null&&Ut!==void 0&&Ut.update(ct,rt,l||r)}mt&&mt(q,rt),rt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Yt=new xf;Yt.setAnimationLoop(Ft),this.setAnimationLoop=function(q){mt=q},this.dispose=function(){}}}const on=new _s,Dx=new de;function Lx(i,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function s(v,p){p.color.getRGB(v.fogColor.value,mf(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function n(v,p,x,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(v,p):p.isMeshToonMaterial?(a(v,p),u(v,p)):p.isMeshPhongMaterial?(a(v,p),h(v,p)):p.isMeshStandardMaterial?(a(v,p),f(v,p),p.isMeshPhysicalMaterial&&d(v,p,b)):p.isMeshMatcapMaterial?(a(v,p),g(v,p)):p.isMeshDepthMaterial?a(v,p):p.isMeshDistanceMaterial?(a(v,p),m(v,p)):p.isMeshNormalMaterial?a(v,p):p.isLineBasicMaterial?(r(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?c(v,p,x,y):p.isSpriteMaterial?l(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===hs&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===hs&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,b=x.envMapRotation;y&&(v.envMap.value=y,on.copy(b),on.x*=-1,on.y*=-1,on.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(on.y*=-1,on.z*=-1),v.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(on)),v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function r(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,x,y){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*x,v.scale.value=y*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,x){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hs&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,p){p.matcap&&(v.matcap.value=p.matcap)}function m(v,p){const x=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:n}}function Ix(i,t,e,s){let n={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const b=y.program;s.uniformBlockBinding(x,b)}function l(x,y){let b=n[x.id];b===void 0&&(g(x),b=h(x),n[x.id]=b,x.addEventListener("dispose",v));const A=y.program;s.updateUBOMapping(x,A);const w=t.render.frame;a[x.id]!==w&&(f(x),a[x.id]=w)}function h(x){const y=u();x.__bindingPointIndex=y;const b=i.createBuffer(),A=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=n[x.id],b=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,S=b.length;w<S;w++){const C=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,_=C.length;M<_;M++){const k=C[M];if(d(k,w,M,A)===!0){const z=k.__offset,L=Array.isArray(k.value)?k.value:[k.value];let O=0;for(let V=0;V<L.length;V++){const $=L[V],Y=m($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,z+O,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,b,A){const w=x.value,S=y+"_"+b;if(A[S]===void 0)return typeof w=="number"||typeof w=="boolean"?A[S]=w:A[S]=w.clone(),!0;{const C=A[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(x){const y=x.uniforms;let b=0;const A=16;for(let S=0,C=y.length;S<C;S++){const M=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,k=M.length;_<k;_++){const z=M[_],L=Array.isArray(z.value)?z.value:[z.value];for(let O=0,V=L.length;O<V;O++){const $=L[O],Y=m($),B=b%A,lt=B%Y.boundary,ft=B+lt;b+=lt,ft!==0&&A-ft<Y.storage&&(b+=A-ft),z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=Y.storage}}}const w=b%A;return w>0&&(b+=A-w),x.__size=b,x.__cache={},this}function m(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function v(x){const y=x.target;y.removeEventListener("dispose",v);const b=r.indexOf(y.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function p(){for(const x in n)i.deleteBuffer(n[x]);r=[],n={},a={}}return{bind:c,update:l,dispose:p}}class Sf{constructor(t={}){const{canvas:e=S0(),context:s=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(s!==null){if(typeof WebGLRenderingContext!="undefined"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=s.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),m=new Int32Array(4);let v=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=qi,this.toneMappingExposure=1;const b=this;let A=!1,w=0,S=0,C=null,M=-1,_=null;const k=new we,z=new we;let L=null;const O=new st(0);let V=0,$=e.width,Y=e.height,B=1,lt=null,ft=null;const mt=new we(0,0,$,Y),Ft=new we(0,0,$,Y);let Yt=!1;const q=new nh;let rt=!1,Et=!1;const ct=new de,Ut=new de,xt=new P,It=new we,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function nt(){return C===null?B:1}let D=s;function Rt(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),D===null){const U="webgl2";if(D=Rt(U,E),D===null)throw Rt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,bt,ut,Nt,St,R,T,F,X,Q,K,Pt,vt,Tt,ie,at,At,Ht,Gt,Ct,le,Jt,Se,I;function yt(){it=new Bv(D),it.init(),Jt=new Tx(D,it),bt=new Iv(D,it,t,Jt),ut=new Mx(D,it),bt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Nt=new Vv(D),St=new ox,R=new Sx(D,it,ut,St,bt,Jt,Nt),T=new Nv(b),F=new Ov(b),X=new j0(D),Se=new Dv(D,X),Q=new Hv(D,X,Nt,Se),K=new Wv(D,Q,X,Nt),Gt=new $v(D,bt,R),at=new Uv(St),Pt=new rx(b,T,F,it,bt,Se,at),vt=new Lx(b,St),Tt=new cx,ie=new mx(it),Ht=new kv(b,T,F,ut,K,d,c),At=new bx(b,K,bt),I=new Ix(D,Nt,bt,ut),Ct=new Lv(D,it,Nt),le=new Gv(D,it,Nt),Nt.programs=Pt.programs,b.capabilities=bt,b.extensions=it,b.properties=St,b.renderLists=Tt,b.shadowMap=At,b.state=ut,b.info=Nt}yt();const W=new kx(b,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize($,Y,!1))},this.getSize=function(E){return E.set($,Y)},this.setSize=function(E,U,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,Y=U,e.width=Math.floor(E*B),e.height=Math.floor(U*B),H===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set($*B,Y*B).floor()},this.setDrawingBufferSize=function(E,U,H){$=E,Y=U,B=H,e.width=Math.floor(E*H),e.height=Math.floor(U*H),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,U,H,G){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,U,H,G),ut.viewport(k.copy(mt).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(Ft)},this.setScissor=function(E,U,H,G){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,U,H,G),ut.scissor(z.copy(Ft).multiplyScalar(B).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){ut.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){lt=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(E=!0,U=!0,H=!0){let G=0;if(E){let N=!1;if(C!==null){const ht=C.texture.format;N=ht===sh||ht===eh||ht===th}if(N){const ht=C.texture.type,Mt=ht===Ri||ht===Mn||ht===sr||ht===pa||ht===Zc||ht===Jc,kt=Ht.getClearColor(),Dt=Ht.getClearAlpha(),$t=kt.r,jt=kt.g,Lt=kt.b;Mt?(g[0]=$t,g[1]=jt,g[2]=Lt,g[3]=Dt,D.clearBufferuiv(D.COLOR,0,g)):(m[0]=$t,m[1]=jt,m[2]=Lt,m[3]=Dt,D.clearBufferiv(D.COLOR,0,m))}else G|=D.COLOR_BUFFER_BIT}U&&(G|=D.DEPTH_BUFFER_BIT),H&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Tt.dispose(),ie.dispose(),St.dispose(),T.dispose(),F.dispose(),K.dispose(),Se.dispose(),I.dispose(),Pt.dispose(),W.dispose(),W.removeEventListener("sessionstart",wh),W.removeEventListener("sessionend",Sh),tn.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Nt.autoReset,U=At.enabled,H=At.autoUpdate,G=At.needsUpdate,N=At.type;yt(),Nt.autoReset=E,At.enabled=U,At.autoUpdate=H,At.needsUpdate=G,At.type=N}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){const U=E.target;U.removeEventListener("dispose",Kt),Be(U)}function Be(E){ns(E),St.remove(E)}function ns(E){const U=St.get(E).programs;U!==void 0&&(U.forEach(function(H){Pt.releaseProgram(H)}),E.isShaderMaterial&&Pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,H,G,N,ht){U===null&&(U=se);const Mt=N.isMesh&&N.matrixWorld.determinant()<0,kt=np(E,U,H,G,N);ut.setMaterial(G,Mt);let Dt=H.index,$t=1;if(G.wireframe===!0){if(Dt=Q.getWireframeAttribute(H),Dt===void 0)return;$t=2}const jt=H.drawRange,Lt=H.attributes.position;let fe=jt.start*$t,Te=(jt.start+jt.count)*$t;ht!==null&&(fe=Math.max(fe,ht.start*$t),Te=Math.min(Te,(ht.start+ht.count)*$t)),Dt!==null?(fe=Math.max(fe,0),Te=Math.min(Te,Dt.count)):Lt!=null&&(fe=Math.max(fe,0),Te=Math.min(Te,Lt.count));const Ee=Te-fe;if(Ee<0||Ee===1/0)return;Se.setup(N,G,kt,H,Dt);let ys,me=Ct;if(Dt!==null&&(ys=X.get(Dt),me=le,me.setIndex(ys)),N.isMesh)G.wireframe===!0?(ut.setLineWidth(G.wireframeLinewidth*nt()),me.setMode(D.LINES)):me.setMode(D.TRIANGLES);else if(N.isLine){let zt=G.linewidth;zt===void 0&&(zt=1),ut.setLineWidth(zt*nt()),N.isLineSegments?me.setMode(D.LINES):N.isLineLoop?me.setMode(D.LINE_LOOP):me.setMode(D.LINE_STRIP)}else N.isPoints?me.setMode(D.POINTS):N.isSprite&&me.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)me.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))me.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const zt=N._multiDrawStarts,di=N._multiDrawCounts,ge=N._multiDrawCount,Fs=Dt?X.get(Dt).bytesPerElement:1,Tn=St.get(G).currentProgram.getUniforms();for(let Ms=0;Ms<ge;Ms++)Tn.setValue(D,"_gl_DrawID",Ms),me.render(zt[Ms]/Fs,di[Ms])}else if(N.isInstancedMesh)me.renderInstances(fe,Ee,N.count);else if(H.isInstancedBufferGeometry){const zt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,di=Math.min(H.instanceCount,zt);me.renderInstances(fe,Ee,di)}else me.render(fe,Ee)};function xe(E,U,H){E.transparent===!0&&E.side===cs&&E.forceSinglePass===!1?(E.side=hs,E.needsUpdate=!0,mr(E,U,H),E.side=Ki,E.needsUpdate=!0,mr(E,U,H),E.side=cs):mr(E,U,H)}this.compile=function(E,U,H=null){H===null&&(H=E),p=ie.get(H),p.init(U),y.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==H&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const G=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ht=N.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){const kt=ht[Mt];xe(kt,H,N),G.add(kt)}else xe(ht,H,N),G.add(ht)}),y.pop(),p=null,G},this.compileAsync=function(E,U,H=null){const G=this.compile(E,U,H);return new Promise(N=>{function ht(){if(G.forEach(function(Mt){St.get(Mt).currentProgram.isReady()&&G.delete(Mt)}),G.size===0){N(E);return}setTimeout(ht,10)}it.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let zs=null;function ui(E){zs&&zs(E)}function wh(){tn.stop()}function Sh(){tn.start()}const tn=new xf;tn.setAnimationLoop(ui),typeof self!="undefined"&&tn.setContext(self),this.setAnimationLoop=function(E){zs=E,W.setAnimationLoop(E),E===null?tn.stop():tn.start()},W.addEventListener("sessionstart",wh),W.addEventListener("sessionend",Sh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,U,C),p=ie.get(E,y.length),p.init(U),y.push(p),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ut),Et=this.localClippingEnabled,rt=at.init(this.clippingPlanes,Et),v=Tt.get(E,x.length),v.init(),x.push(v),W.enabled===!0&&W.isPresenting===!0){const ht=b.xr.getDepthSensingMesh();ht!==null&&Fo(ht,U,-1/0,b.sortObjects)}Fo(E,U,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(lt,ft),j=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,j&&Ht.addToRenderList(v,E),this.info.render.frame++,rt===!0&&at.beginShadows();const H=p.state.shadowsArray;At.render(H,E,U),rt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=v.opaque,N=v.transmissive;if(p.setupLights(),U.isArrayCamera){const ht=U.cameras;if(N.length>0)for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const Dt=ht[Mt];Eh(G,N,E,Dt)}j&&Ht.render(E);for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const Dt=ht[Mt];Th(v,E,Dt,Dt.viewport)}}else N.length>0&&Eh(G,N,E,U),j&&Ht.render(E),Th(v,E,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(b,E,U),Se.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],rt===!0&&at.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?v=x[x.length-1]:v=null};function Fo(E,U,H,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){G&&It.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ut);const Mt=K.update(E),kt=E.material;kt.visible&&v.push(E,Mt,kt,H,It.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const Mt=K.update(E),kt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),It.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),It.copy(Mt.boundingSphere.center)),It.applyMatrix4(E.matrixWorld).applyMatrix4(Ut)),Array.isArray(kt)){const Dt=Mt.groups;for(let $t=0,jt=Dt.length;$t<jt;$t++){const Lt=Dt[$t],fe=kt[Lt.materialIndex];fe&&fe.visible&&v.push(E,Mt,fe,H,It.z,Lt)}}else kt.visible&&v.push(E,Mt,kt,H,It.z,null)}}const ht=E.children;for(let Mt=0,kt=ht.length;Mt<kt;Mt++)Fo(ht[Mt],U,H,G)}function Th(E,U,H,G){const N=E.opaque,ht=E.transmissive,Mt=E.transparent;p.setupLightsView(H),rt===!0&&at.setGlobalState(b.clippingPlanes,H),G&&ut.viewport(k.copy(G)),N.length>0&&pr(N,U,H),ht.length>0&&pr(ht,U,H),Mt.length>0&&pr(Mt,U,H),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Eh(E,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ns(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?oi:Ri,minFilter:Wi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const ht=p.state.transmissionRenderTarget[G.id],Mt=G.viewport||k;ht.setSize(Mt.z,Mt.w);const kt=b.getRenderTarget();b.setRenderTarget(ht),b.getClearColor(O),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),j&&Ht.render(H);const Dt=b.toneMapping;b.toneMapping=qi;const $t=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),rt===!0&&at.setGlobalState(b.clippingPlanes,G),pr(E,H,G),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),it.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Lt=0,fe=U.length;Lt<fe;Lt++){const Te=U[Lt],Ee=Te.object,ys=Te.geometry,me=Te.material,zt=Te.group;if(me.side===cs&&Ee.layers.test(G.layers)){const di=me.side;me.side=hs,me.needsUpdate=!0,Ah(Ee,H,G,ys,me,zt),me.side=di,me.needsUpdate=!0,jt=!0}}jt===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}b.setRenderTarget(kt),b.setClearColor(O,V),$t!==void 0&&(G.viewport=$t),b.toneMapping=Dt}function pr(E,U,H){const G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ht=E.length;N<ht;N++){const Mt=E[N],kt=Mt.object,Dt=Mt.geometry,$t=G===null?Mt.material:G,jt=Mt.group;kt.layers.test(H.layers)&&Ah(kt,U,H,Dt,$t,jt)}}function Ah(E,U,H,G,N,ht){E.onBeforeRender(b,U,H,G,N,ht),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(b,U,H,G,E,ht),N.transparent===!0&&N.side===cs&&N.forceSinglePass===!1?(N.side=hs,N.needsUpdate=!0,b.renderBufferDirect(H,U,G,N,E,ht),N.side=Ki,N.needsUpdate=!0,b.renderBufferDirect(H,U,G,N,E,ht),N.side=cs):b.renderBufferDirect(H,U,G,N,E,ht),E.onAfterRender(b,U,H,G,N,ht)}function mr(E,U,H){U.isScene!==!0&&(U=se);const G=St.get(E),N=p.state.lights,ht=p.state.shadowsArray,Mt=N.state.version,kt=Pt.getParameters(E,N.state,ht,U,H),Dt=Pt.getProgramCacheKey(kt);let $t=G.programs;G.environment=E.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(E.isMeshStandardMaterial?F:T).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",Kt),$t=new Map,G.programs=$t);let jt=$t.get(Dt);if(jt!==void 0){if(G.currentProgram===jt&&G.lightsStateVersion===Mt)return Rh(E,kt),jt}else kt.uniforms=Pt.getUniforms(E),E.onBeforeCompile(kt,b),jt=Pt.acquireProgram(kt,Dt),$t.set(Dt,jt),G.uniforms=kt.uniforms;const Lt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=at.uniform),Rh(E,kt),G.needsLights=rp(E),G.lightsStateVersion=Mt,G.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=jt,G.uniformsList=null,jt}function Ch(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=go.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Rh(E,U){const H=St.get(E);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function np(E,U,H,G,N){U.isScene!==!0&&(U=se),R.resetTextureUnits();const ht=U.fog,Mt=G.isMeshStandardMaterial?U.environment:null,kt=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ba,Dt=(G.isMeshStandardMaterial?F:T).get(G.envMap||Mt),$t=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,jt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!H.morphAttributes.position,fe=!!H.morphAttributes.normal,Te=!!H.morphAttributes.color;let Ee=qi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ee=b.toneMapping);const ys=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=ys!==void 0?ys.length:0,zt=St.get(G),di=p.state.lights;if(rt===!0&&(Et===!0||E!==_)){const Ds=E===_&&G.id===M;at.setState(G,E,Ds)}let ge=!1;G.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==di.state.version||zt.outputColorSpace!==kt||N.isBatchedMesh&&zt.batching===!1||!N.isBatchedMesh&&zt.batching===!0||N.isBatchedMesh&&zt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&zt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&zt.instancing===!1||!N.isInstancedMesh&&zt.instancing===!0||N.isSkinnedMesh&&zt.skinning===!1||!N.isSkinnedMesh&&zt.skinning===!0||N.isInstancedMesh&&zt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&zt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&zt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&zt.instancingMorph===!1&&N.morphTexture!==null||zt.envMap!==Dt||G.fog===!0&&zt.fog!==ht||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==at.numPlanes||zt.numIntersection!==at.numIntersection)||zt.vertexAlphas!==$t||zt.vertexTangents!==jt||zt.morphTargets!==Lt||zt.morphNormals!==fe||zt.morphColors!==Te||zt.toneMapping!==Ee||zt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,zt.__version=G.version);let Fs=zt.currentProgram;ge===!0&&(Fs=mr(G,U,N));let Tn=!1,Ms=!1,Sa=!1;const Ae=Fs.getUniforms(),js=zt.uniforms;if(ut.useProgram(Fs.program)&&(Tn=!0,Ms=!0,Sa=!0),G.id!==M&&(M=G.id,Ms=!0),Tn||_!==E){ut.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),E0(ct),A0(ct),Ae.setValue(D,"projectionMatrix",ct)):Ae.setValue(D,"projectionMatrix",E.projectionMatrix),Ae.setValue(D,"viewMatrix",E.matrixWorldInverse);const ki=Ae.map.cameraPosition;ki!==void 0&&ki.setValue(D,xt.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&Ae.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ae.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Ms=!0,Sa=!0)}if(N.isSkinnedMesh){Ae.setOptional(D,N,"bindMatrix"),Ae.setOptional(D,N,"bindMatrixInverse");const Ds=N.skeleton;Ds&&(Ds.boneTexture===null&&Ds.computeBoneTexture(),Ae.setValue(D,"boneTexture",Ds.boneTexture,R))}N.isBatchedMesh&&(Ae.setOptional(D,N,"batchingTexture"),Ae.setValue(D,"batchingTexture",N._matricesTexture,R),Ae.setOptional(D,N,"batchingIdTexture"),Ae.setValue(D,"batchingIdTexture",N._indirectTexture,R),Ae.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(D,"batchingColorTexture",N._colorsTexture,R));const Ta=H.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0)&&Gt.update(N,H,Fs),(Ms||zt.receiveShadow!==N.receiveShadow)&&(zt.receiveShadow=N.receiveShadow,Ae.setValue(D,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(js.envMap.value=Dt,js.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(js.envMapIntensity.value=U.environmentIntensity),Ms&&(Ae.setValue(D,"toneMappingExposure",b.toneMappingExposure),zt.needsLights&&ap(js,Sa),ht&&G.fog===!0&&vt.refreshFogUniforms(js,ht),vt.refreshMaterialUniforms(js,G,B,Y,p.state.transmissionRenderTarget[E.id]),go.upload(D,Ch(zt),js,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(go.upload(D,Ch(zt),js,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ae.setValue(D,"center",N.center),Ae.setValue(D,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(D,"normalMatrix",N.normalMatrix),Ae.setValue(D,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ds=G.uniformsGroups;for(let ki=0,Di=Ds.length;ki<Di;ki++){const Ph=Ds[ki];I.update(Ph,Fs),I.bind(Ph,Fs)}}return Fs}function ap(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function rp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,H){St.get(E.texture).__webglTexture=U,St.get(E.depthTexture).__webglTexture=H;const G=St.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const H=St.get(E);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,H=0){C=E,w=U,S=H;let G=!0,N=null,ht=!1,Mt=!1;if(E){const Dt=St.get(E);if(Dt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(Dt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Dt.__hasExternalTextures)R.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(Dt.__boundDepthTexture!==Lt){if(Lt!==null&&St.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Mt=!0);const jt=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[U])?N=jt[U][H]:N=jt[U],ht=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=St.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?N=jt[H]:N=jt,k.copy(E.viewport),z.copy(E.scissor),L=E.scissorTest}else k.copy(mt).multiplyScalar(B).floor(),z.copy(Ft).multiplyScalar(B).floor(),L=Yt;if(ut.bindFramebuffer(D.FRAMEBUFFER,N)&&G&&ut.drawBuffers(E,N),ut.viewport(k),ut.scissor(z),ut.setScissorTest(L),ht){const Dt=St.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,Dt.__webglTexture,H)}else if(Mt){const Dt=St.get(E.texture),$t=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,H||0,$t)}M=-1},this.readRenderTargetPixels=function(E,U,H,G,N,ht,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(kt=kt[Mt]),kt){ut.bindFramebuffer(D.FRAMEBUFFER,kt);try{const Dt=E.texture,$t=Dt.format,jt=Dt.type;if(!bt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&H>=0&&H<=E.height-N&&D.readPixels(U,H,G,N,Jt.convert($t),Jt.convert(jt),ht)}finally{const Dt=C!==null?St.get(C).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,U,H,G,N,ht,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(kt=kt[Mt]),kt){const Dt=E.texture,$t=Dt.format,jt=Dt.type;if(!bt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-G&&H>=0&&H<=E.height-N){ut.bindFramebuffer(D.FRAMEBUFFER,kt);const Lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(U,H,G,N,Jt.convert($t),Jt.convert(jt),0);const fe=C!==null?St.get(C).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,fe);const Te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await T0(D,Te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(Lt),D.deleteSync(Te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,H=0){E.isTexture!==!0&&($a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const G=Math.pow(2,-H),N=Math.floor(E.image.width*G),ht=Math.floor(E.image.height*G),Mt=U!==null?U.x:0,kt=U!==null?U.y:0;R.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,Mt,kt,N,ht),ut.unbindTexture()},this.copyTextureToTexture=function(E,U,H=null,G=null,N=0){E.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let ht,Mt,kt,Dt,$t,jt,Lt,fe,Te;const Ee=E.isCompressedTexture?E.mipmaps[N]:E.image;H!==null?(ht=H.max.x-H.min.x,Mt=H.max.y-H.min.y,kt=H.isBox3?H.max.z-H.min.z:1,Dt=H.min.x,$t=H.min.y,jt=H.isBox3?H.min.z:0):(ht=Ee.width,Mt=Ee.height,kt=Ee.depth||1,Dt=0,$t=0,jt=0),G!==null?(Lt=G.x,fe=G.y,Te=G.z):(Lt=0,fe=0,Te=0);const ys=Jt.convert(U.format),me=Jt.convert(U.type);let zt;U.isData3DTexture?(R.setTexture3D(U,0),zt=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),zt=D.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),zt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const di=D.getParameter(D.UNPACK_ROW_LENGTH),ge=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Fs=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),Ms=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Dt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);const Sa=E.isDataArrayTexture||E.isData3DTexture,Ae=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const js=St.get(E),Ta=St.get(U),Ds=St.get(js.__renderTarget),ki=St.get(Ta.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Ds.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Di=0;Di<kt;Di++)Sa&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(E).__webglTexture,N,jt+Di),E.isDepthTexture?(Ae&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(U).__webglTexture,N,Te+Di),D.blitFramebuffer(Dt,$t,ht,Mt,Lt,fe,ht,Mt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ae?D.copyTexSubImage3D(zt,N,Lt,fe,Te+Di,Dt,$t,ht,Mt):D.copyTexSubImage2D(zt,N,Lt,fe,Te+Di,Dt,$t,ht,Mt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ae?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(zt,N,Lt,fe,Te,ht,Mt,kt,ys,me,Ee.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(zt,N,Lt,fe,Te,ht,Mt,kt,ys,Ee.data):D.texSubImage3D(zt,N,Lt,fe,Te,ht,Mt,kt,ys,me,Ee):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,Lt,fe,ht,Mt,ys,me,Ee.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,Lt,fe,Ee.width,Ee.height,ys,Ee.data):D.texSubImage2D(D.TEXTURE_2D,N,Lt,fe,ht,Mt,ys,me,Ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,di),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ms),N===0&&U.generateMipmaps&&D.generateMipmap(zt),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,U,H=null,G=null,N=0){return E.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),$a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,H,G,N)},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,ut.reset(),Se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class oh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(t),this.density=e}clone(){return new oh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ra extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ux{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,s){t*=this.stride,s*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[s+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(e,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ds=new P;class bo{constructor(t,e,s,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=s,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,s=this.data.count;e<s;e++)ds.fromBufferAttribute(this,e),ds.applyMatrix4(t),this.setXYZ(e,ds.x,ds.y,ds.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)ds.fromBufferAttribute(this,e),ds.applyNormalMatrix(t),this.setXYZ(e,ds.x,ds.y,ds.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)ds.fromBufferAttribute(this,e),ds.transformDirection(t),this.setXYZ(e,ds.x,ds.y,ds.z);return this}getComponent(t,e){let s=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(s=ii(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=Me(s,this.array)),this.data.array[t*this.data.stride+this.offset+e]=s,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=s,this}setXYZ(t,e,s,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),s=Me(s,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=n,this}setXYZW(t,e,s,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),s=Me(s,this.array),n=Me(n,this.array),a=Me(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let s=0;s<this.count;s++){const n=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let s=0;s<this.count;s++){const n=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rr extends Qi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hn;const La=new P,Gn=new P,Vn=new P,$n=new Z,Ia=new Z,Tf=new de,Br=new P,Ua=new P,Hr=new P,Iu=new Z,Ml=new Z,Uu=new Z;class _o extends Pe{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",Hn===void 0){Hn=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Ux(e,5);Hn.setIndex([0,1,2,0,2,3]),Hn.setAttribute("position",new bo(s,3,0,!1)),Hn.setAttribute("uv",new bo(s,2,3,!1))}this.geometry=Hn,this.material=t,this.center=new Z(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gn.setFromMatrixScale(this.matrixWorld),Tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gn.multiplyScalar(-Vn.z);const s=this.material.rotation;let n,a;s!==0&&(a=Math.cos(s),n=Math.sin(s));const r=this.center;Gr(Br.set(-.5,-.5,0),Vn,r,Gn,n,a),Gr(Ua.set(.5,-.5,0),Vn,r,Gn,n,a),Gr(Hr.set(.5,.5,0),Vn,r,Gn,n,a),Iu.set(0,0),Ml.set(1,0),Uu.set(1,1);let o=t.ray.intersectTriangle(Br,Ua,Hr,!1,La);if(o===null&&(Gr(Ua.set(-.5,.5,0),Vn,r,Gn,n,a),Ml.set(0,1),o=t.ray.intersectTriangle(Br,Hr,Ua,!1,La),o===null))return;const c=t.ray.origin.distanceTo(La);c<t.near||c>t.far||e.push({distance:c,point:La.clone(),uv:Es.getInterpolation(La,Br,Ua,Hr,Iu,Ml,Uu,new Z),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Gr(i,t,e,s,n,a){$n.subVectors(i,e).addScalar(.5).multiply(s),n!==void 0?(Ia.x=a*$n.x-n*$n.y,Ia.y=n*$n.x+a*$n.y):Ia.copy($n),i.copy(t),i.x+=Ia.x,i.y+=Ia.y,i.applyMatrix4(Tf)}class Nx extends ss{constructor(t=null,e=1,s=1,n,a,r,o,c,l=Ps,h=Ps,u,f){super(null,r,o,c,l,h,n,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nu extends be{constructor(t,e,s,n=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wn=new de,zu=new de,Vr=[],Fu=new Ji,zx=new de,Na=new dt,za=new Sn;class Uc extends dt{constructor(t,e,s){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nu(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<s;n++)this.setMatrixAt(n,zx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,Wn),Fu.copy(t.boundingBox).applyMatrix4(Wn),this.boundingBox.union(Fu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<e;s++)this.getMatrixAt(s,Wn),za.copy(t.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const s=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=s.length+1,r=t*a+1;for(let o=0;o<s.length;o++)s[o]=n[r+o]}raycast(t,e){const s=this.matrixWorld,n=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(s),t.ray.intersectsSphere(za)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Wn),zu.multiplyMatrices(s,Wn),Na.matrixWorld=zu,Na.raycast(t,Vr);for(let r=0,o=Vr.length;r<o;r++){const c=Vr[r];c.instanceId=a,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const s=e.morphTargetInfluences,n=s.length+1;this.morphTexture===null&&(this.morphTexture=new Nx(new Float32Array(n*this.count),n,this.count,Qc,ri));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<s.length;l++)r+=s[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=n*t;a[c]=o,a.set(s,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ef extends Qi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mo=new P,wo=new P,Ou=new de,Fa=new ih,$r=new Sn,wl=new P,Bu=new P;class Fx extends Pe{constructor(t=new ve,e=new Ef){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,s=[0];for(let n=1,a=e.count;n<a;n++)Mo.fromBufferAttribute(e,n-1),wo.fromBufferAttribute(e,n),s[n]=s[n-1],s[n]+=Mo.distanceTo(wo);t.setAttribute("lineDistance",new Wt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const s=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),$r.copy(s.boundingSphere),$r.applyMatrix4(n),$r.radius+=a,t.ray.intersectsSphere($r)===!1)return;Ou.copy(n).invert(),Fa.copy(t.ray).applyMatrix4(Ou);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=s.index,f=s.attributes.position;if(h!==null){const d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let m=d,v=g-1;m<v;m+=l){const p=h.getX(m),x=h.getX(m+1),y=Wr(this,t,Fa,c,p,x);y&&e.push(y)}if(this.isLineLoop){const m=h.getX(g-1),v=h.getX(d),p=Wr(this,t,Fa,c,m,v);p&&e.push(p)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let m=d,v=g-1;m<v;m+=l){const p=Wr(this,t,Fa,c,m,m+1);p&&e.push(p)}if(this.isLineLoop){const m=Wr(this,t,Fa,c,g-1,d);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const n=e[s[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Wr(i,t,e,s,n,a){const r=i.geometry.attributes.position;if(Mo.fromBufferAttribute(r,n),wo.fromBufferAttribute(r,a),e.distanceSqToSegment(Mo,wo,wl,Bu)>s)return;wl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(wl);if(!(c<t.near||c>t.far))return{distance:c,point:Bu.clone().applyMatrix4(i.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:i}}const Hu=new P,Gu=new P;class Af extends Fx{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,s=[];for(let n=0,a=e.count;n<a;n+=2)Hu.fromBufferAttribute(e,n),Gu.fromBufferAttribute(e,n+1),s[n]=n===0?0:s[n-1],s[n+1]=s[n]+Hu.distanceTo(Gu);t.setAttribute("lineDistance",new Wt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cf extends Qi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vu=new de,Nc=new ih,qr=new Sn,Xr=new P;class lh extends Pe{constructor(t=new ve,e=new Cf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const s=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),qr.copy(s.boundingSphere),qr.applyMatrix4(n),qr.radius+=a,t.ray.intersectsSphere(qr)===!1)return;Vu.copy(n).invert(),Nc.copy(t.ray).applyMatrix4(Vu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=s.index,u=s.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=f,m=d;g<m;g++){const v=l.getX(g);Xr.fromBufferAttribute(u,v),$u(Xr,v,c,n,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,m=d;g<m;g++)Xr.fromBufferAttribute(u,g),$u(Xr,g,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const n=e[s[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function $u(i,t,e,s,n,a,r){const o=Nc.distanceSqToPoint(i);if(o<e){const c=new P;Nc.closestPointToPoint(i,c),c.applyMatrix4(s);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class va extends ss{constructor(t,e,s,n,a,r,o,c,l){super(t,e,s,n,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){const e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let s,n=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),a+=s.distanceTo(n),e.push(a),n=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const s=this.getLengths();let n=0;const a=s.length;let r;e?r=e:r=t*s[a-1];let o=0,c=a-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=s[n]-r,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,s[n]===r)return n/(a-1);const h=s[n],f=s[n+1]-h,d=(r-h)/f;return(n+d)/(a-1)}getTangent(t,e){let n=t-1e-4,a=t+1e-4;n<0&&(n=0),a>1&&(a=1);const r=this.getPoint(n),o=this.getPoint(a),c=e||(r.isVector2?new Z:new P);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e){const s=new P,n=[],a=[],r=[],o=new P,c=new de;for(let d=0;d<=t;d++){const g=d/t;n[d]=this.getTangentAt(g,new P)}a[0]=new P,r[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,s.set(1,0,0)),u<=l&&(l=u,s.set(0,1,0)),f<=l&&s.set(0,0,1),o.crossVectors(n[0],s).normalize(),a[0].crossVectors(n[0],o),r[0].crossVectors(n[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(es(n[d-1].dot(n[d]),-1,1));a[d].applyMatrix4(c.makeRotationAxis(o,g))}r[d].crossVectors(n[d],a[d])}if(e===!0){let d=Math.acos(es(a[0].dot(a[t]),-1,1));d/=t,n[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let g=1;g<=t;g++)a[g].applyMatrix4(c.makeRotationAxis(n[g],d*g)),r[g].crossVectors(n[g],a[g])}return{tangents:n,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ch extends hi{constructor(t=0,e=0,s=1,n=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Z){const s=e,n=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(r?a=0:a=n),this.aClockwise===!0&&!r&&(a===n?a=-n:a=a-n);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return s.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ox extends ch{constructor(t,e,s,n,a,r){super(t,e,s,s,n,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function hh(){let i=0,t=0,e=0,s=0;function n(a,r,o,c){i=a,t=o,e=-3*a+3*r-2*o-c,s=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){n(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let f=(r-a)/l-(o-a)/(l+h)+(o-r)/h,d=(o-r)/h-(c-r)/(h+u)+(c-o)/u;f*=h,d*=h,n(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+s*o}}}const Yr=new P,Sl=new hh,Tl=new hh,El=new hh;class Rf extends hi{constructor(t=[],e=!1,s="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=n}getPoint(t,e=new P){const s=e,n=this.points,a=n.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%a]:(Yr.subVectors(n[0],n[1]).add(n[0]),l=Yr);const u=n[o%a],f=n[(o+1)%a];if(this.closed||o+2<a?h=n[(o+2)%a]:(Yr.subVectors(n[a-1],n[a-2]).add(n[a-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),g<1e-4&&(g=m),v<1e-4&&(v=m),Sl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,m,v),Tl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,m,v),El.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,m,v)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Tl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),El.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return s.set(Sl.calc(c),Tl.calc(c),El.calc(c)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wu(i,t,e,s,n){const a=(s-t)*.5,r=(n-e)*.5,o=i*i,c=i*o;return(2*e-2*s+a+r)*c+(-3*e+3*s-2*a-r)*o+a*i+e}function Bx(i,t){const e=1-i;return e*e*t}function Hx(i,t){return 2*(1-i)*i*t}function Gx(i,t){return i*i*t}function Ya(i,t,e,s){return Bx(i,t)+Hx(i,e)+Gx(i,s)}function Vx(i,t){const e=1-i;return e*e*e*t}function $x(i,t){const e=1-i;return 3*e*e*i*t}function Wx(i,t){return 3*(1-i)*i*i*t}function qx(i,t){return i*i*i*t}function Ka(i,t,e,s,n){return Vx(i,t)+$x(i,e)+Wx(i,s)+qx(i,n)}class Pf extends hi{constructor(t=new Z,e=new Z,s=new Z,n=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=n}getPoint(t,e=new Z){const s=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return s.set(Ka(t,n.x,a.x,r.x,o.x),Ka(t,n.y,a.y,r.y,o.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xx extends hi{constructor(t=new P,e=new P,s=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=n}getPoint(t,e=new P){const s=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return s.set(Ka(t,n.x,a.x,r.x,o.x),Ka(t,n.y,a.y,r.y,o.y),Ka(t,n.z,a.z,r.z,o.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kf extends hi{constructor(t=new Z,e=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Z){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yx extends hi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Df extends hi{constructor(t=new Z,e=new Z,s=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new Z){const s=e,n=this.v0,a=this.v1,r=this.v2;return s.set(Ya(t,n.x,a.x,r.x),Ya(t,n.y,a.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lf extends hi{constructor(t=new P,e=new P,s=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new P){const s=e,n=this.v0,a=this.v1,r=this.v2;return s.set(Ya(t,n.x,a.x,r.x),Ya(t,n.y,a.y,r.y),Ya(t,n.z,a.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Z){const s=e,n=this.points,a=(n.length-1)*t,r=Math.floor(a),o=a-r,c=n[r===0?r:r-1],l=n[r],h=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return s.set(Wu(o,c.x,l.x,h.x,u.x),Wu(o,c.y,l.y,h.y,u.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){const n=t.points[e];this.points.push(new Z().fromArray(n))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:Ox,CatmullRomCurve3:Rf,CubicBezierCurve:Pf,CubicBezierCurve3:Xx,EllipseCurve:ch,LineCurve:kf,LineCurve3:Yx,QuadraticBezierCurve:Df,QuadraticBezierCurve3:Lf,SplineCurve:If});class Kx extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[s](e,t))}return this}getPoint(t,e){const s=t*this.getLength(),n=this.getCurveLengths();let a=0;for(;a<n.length;){if(n[a]>=s){const r=n[a]-s,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let s=0,n=this.curves.length;s<n;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let s;for(let n=0,a=this.curves;n<a.length;n++){const r=a[n],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){const n=t.curves[e];this.curves.push(new So[n.type]().fromJSON(n))}return this}}class To extends Kx{constructor(t){super(),this.type="Path",this.currentPoint=new Z,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const s=new kf(this.currentPoint.clone(),new Z(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,n){const a=new Df(this.currentPoint.clone(),new Z(t,e),new Z(s,n));return this.curves.push(a),this.currentPoint.set(s,n),this}bezierCurveTo(t,e,s,n,a,r){const o=new Pf(this.currentPoint.clone(),new Z(t,e),new Z(s,n),new Z(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),s=new If(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,n,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,s,n,a,r),this}absarc(t,e,s,n,a,r){return this.absellipse(t,e,s,s,n,a,r),this}ellipse(t,e,s,n,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,s,n,a,r,o,c),this}absellipse(t,e,s,n,a,r,o,c){const l=new ch(t,e,s,n,a,r,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uh extends ve{constructor(t=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],e=12,s=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:n},e=Math.floor(e),n=es(n,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new P,f=new Z,d=new P,g=new P,m=new P;let v=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:v=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-v,d.z=p*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:v=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-v,d.z=p*0,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(g)}for(let x=0;x<=e;x++){const y=s+x*h*n,b=Math.sin(y),A=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*A,r.push(u.x,u.y,u.z),f.x=x/e,f.y=w/(t.length-1),o.push(f.x,f.y);const S=c[3*w+0]*b,C=c[3*w+1],M=c[3*w+0]*A;l.push(S,C,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const b=y+x*t.length,A=b,w=b+t.length,S=b+t.length+1,C=b+1;a.push(A,w,C),a.push(S,C,w)}this.setIndex(a),this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uh(t.points,t.segments,t.phiStart,t.phiLength)}}class As extends uh{constructor(t=1,e=1,s=4,n=8){const a=new To;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(s),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:s,radialSegments:n}}static fromJSON(t){return new As(t.radius,t.length,t.capSegments,t.radialSegments)}}class or extends ve{constructor(t=1,e=32,s=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:s,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new P,h=new Z;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=s+u/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class te extends ve{constructor(t=1,e=1,s=1,n=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;n=Math.floor(n),a=Math.floor(a);const h=[],u=[],f=[],d=[];let g=0;const m=[],v=s/2;let p=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){const b=new P,A=new P;let w=0;const S=(e-t)/s;for(let C=0;C<=a;C++){const M=[],_=C/a,k=_*(e-t)+t;for(let z=0;z<=n;z++){const L=z/n,O=L*c+o,V=Math.sin(O),$=Math.cos(O);A.x=k*V,A.y=-_*s+v,A.z=k*$,u.push(A.x,A.y,A.z),b.set(V,S,$).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-_),M.push(g++)}m.push(M)}for(let C=0;C<n;C++)for(let M=0;M<a;M++){const _=m[M][C],k=m[M+1][C],z=m[M+1][C+1],L=m[M][C+1];(t>0||M!==0)&&(h.push(_,k,L),w+=3),(e>0||M!==a-1)&&(h.push(k,z,L),w+=3)}l.addGroup(p,w,0),p+=w}function y(b){const A=g,w=new Z,S=new P;let C=0;const M=b===!0?t:e,_=b===!0?1:-1;for(let z=1;z<=n;z++)u.push(0,v*_,0),f.push(0,_,0),d.push(.5,.5),g++;const k=g;for(let z=0;z<=n;z++){const O=z/n*c+o,V=Math.cos(O),$=Math.sin(O);S.x=M*$,S.y=v*_,S.z=M*V,u.push(S.x,S.y,S.z),f.push(0,_,0),w.x=V*.5+.5,w.y=$*.5*_+.5,d.push(w.x,w.y),g++}for(let z=0;z<n;z++){const L=A+z,O=k+z;b===!0?h.push(O,O+1,L):h.push(O+1,O,L),C+=3}l.addGroup(p,C,b===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ni extends te{constructor(t=1,e=1,s=32,n=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,s,n,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ni(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fr extends ve{constructor(t=[],e=[],s=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:s,detail:n};const a=[],r=[];o(n),l(s),h(),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(a.slice(),3)),this.setAttribute("uv",new Wt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new P,b=new P,A=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],b),d(e[w+2],A),c(y,b,A,x)}function c(x,y,b,A){const w=A+1,S=[];for(let C=0;C<=w;C++){S[C]=[];const M=x.clone().lerp(b,C/w),_=y.clone().lerp(b,C/w),k=w-C;for(let z=0;z<=k;z++)z===0&&C===w?S[C][z]=M:S[C][z]=M.clone().lerp(_,z/k)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const _=Math.floor(M/2);M%2===0?(f(S[C][_+1]),f(S[C+1][_]),f(S[C][_])):(f(S[C][_+1]),f(S[C+1][_+1]),f(S[C+1][_]))}}function l(x){const y=new P;for(let b=0;b<a.length;b+=3)y.x=a[b+0],y.y=a[b+1],y.z=a[b+2],y.normalize().multiplyScalar(x),a[b+0]=y.x,a[b+1]=y.y,a[b+2]=y.z}function h(){const x=new P;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const b=v(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;r.push(b,1-A)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],b=r[x+2],A=r[x+4],w=Math.max(y,b,A),S=Math.min(y,b,A);w>.9&&S<.1&&(y<.2&&(r[x+0]+=1),b<.2&&(r[x+2]+=1),A<.2&&(r[x+4]+=1))}}function f(x){a.push(x.x,x.y,x.z)}function d(x,y){const b=x*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function g(){const x=new P,y=new P,b=new P,A=new P,w=new Z,S=new Z,C=new Z;for(let M=0,_=0;M<a.length;M+=9,_+=6){x.set(a[M+0],a[M+1],a[M+2]),y.set(a[M+3],a[M+4],a[M+5]),b.set(a[M+6],a[M+7],a[M+8]),w.set(r[_+0],r[_+1]),S.set(r[_+2],r[_+3]),C.set(r[_+4],r[_+5]),A.copy(x).add(y).add(b).divideScalar(3);const k=v(A);m(w,_+0,x,k),m(S,_+2,y,k),m(C,_+4,b,k)}}function m(x,y,b,A){A<0&&x.x===1&&(r[y]=x.x-1),b.x===0&&b.z===0&&(r[y]=A/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fr(t.vertices,t.indices,t.radius,t.details)}}class dh extends fr{constructor(t=1,e=0){const s=(1+Math.sqrt(5))/2,n=1/s,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-s,0,-n,s,0,n,-s,0,n,s,-n,-s,0,-n,s,0,n,-s,0,n,s,0,-s,0,-n,s,0,-n,-s,0,n,s,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new dh(t.radius,t.detail)}}const Kr=new P,jr=new P,Al=new P,Zr=new Es;class jx extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const n=Math.pow(10,4),a=Math.cos(mo*e),r=t.getIndex(),o=t.getAttribute("position"),c=r?r.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){r?(l[0]=r.getX(g),l[1]=r.getX(g+1),l[2]=r.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:m,b:v,c:p}=Zr;if(m.fromBufferAttribute(o,l[0]),v.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Zr.getNormal(Al),u[0]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[1]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const y=(x+1)%3,b=u[x],A=u[y],w=Zr[h[x]],S=Zr[h[y]],C=`${b}_${A}`,M=`${A}_${b}`;M in f&&f[M]?(Al.dot(f[M].normal)<=a&&(d.push(w.x,w.y,w.z),d.push(S.x,S.y,S.z)),f[M]=null):C in f||(f[C]={index0:l[x],index1:l[y],normal:Al.clone()})}}for(const g in f)if(f[g]){const{index0:m,index1:v}=f[g];Kr.fromBufferAttribute(o,m),jr.fromBufferAttribute(o,v),d.push(Kr.x,Kr.y,Kr.z),d.push(jr.x,jr.y,jr.z)}this.setAttribute("position",new Wt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Vs extends To{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let s=0,n=this.holes.length;s<n;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){const n=t.holes[e];this.holes.push(new To().fromJSON(n))}return this}}const Zx={triangulate:function(i,t,e=2){const s=t&&t.length,n=s?t[0]*e:i.length;let a=Uf(i,0,n,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,c,l,h,u,f,d;if(s&&(a=sy(i,t,a,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<n;g+=e)u=i[g],f=i[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return lr(a,r,e,o,c,d,0),r}};function Uf(i,t,e,s,n){let a,r;if(n===fy(i,t,e,s)>0)for(a=t;a<e;a+=s)r=qu(a,i[a],i[a+1],r);else for(a=e-s;a>=t;a-=s)r=qu(a,i[a],i[a+1],r);return r&&No(r,r.next)&&(hr(r),r=r.next),r}function wn(i,t){if(!i)return i;t||(t=i);let e=i,s;do if(s=!1,!e.steiner&&(No(e,e.next)||Fe(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function lr(i,t,e,s,n,a,r){if(!i)return;!r&&a&&oy(i,s,n,a);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,a?Qx(i,s,n,a):Jx(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),hr(i),i=l.next,o=l.next;continue}if(i=l,i===o){r?r===1?(i=ty(wn(i),t,e),lr(i,t,e,s,n,a,2)):r===2&&ey(i,t,e,s,n,a):lr(wn(i),t,e,s,n,a,1);break}}}function Jx(i){const t=i.prev,e=i,s=i.next;if(Fe(t,e,s)>=0)return!1;const n=t.x,a=e.x,r=s.x,o=t.y,c=e.y,l=s.y,h=n<a?n<r?n:r:a<r?a:r,u=o<c?o<l?o:l:c<l?c:l,f=n>a?n>r?n:r:a>r?a:r,d=o>c?o>l?o:l:c>l?c:l;let g=s.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ea(n,o,a,c,r,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qx(i,t,e,s){const n=i.prev,a=i,r=i.next;if(Fe(n,a,r)>=0)return!1;const o=n.x,c=a.x,l=r.x,h=n.y,u=a.y,f=r.y,d=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,m=o>c?o>l?o:l:c>l?c:l,v=h>u?h>f?h:f:u>f?u:f,p=zc(d,g,t,e,s),x=zc(m,v,t,e,s);let y=i.prevZ,b=i.nextZ;for(;y&&y.z>=p&&b&&b.z<=x;){if(y.x>=d&&y.x<=m&&y.y>=g&&y.y<=v&&y!==n&&y!==r&&ea(o,h,c,u,l,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=d&&b.x<=m&&b.y>=g&&b.y<=v&&b!==n&&b!==r&&ea(o,h,c,u,l,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=m&&y.y>=g&&y.y<=v&&y!==n&&y!==r&&ea(o,h,c,u,l,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=d&&b.x<=m&&b.y>=g&&b.y<=v&&b!==n&&b!==r&&ea(o,h,c,u,l,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ty(i,t,e){let s=i;do{const n=s.prev,a=s.next.next;!No(n,a)&&Nf(n,s,s.next,a)&&cr(n,a)&&cr(a,n)&&(t.push(n.i/e|0),t.push(s.i/e|0),t.push(a.i/e|0),hr(s),hr(s.next),s=i=a),s=s.next}while(s!==i);return wn(s)}function ey(i,t,e,s,n,a){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&hy(r,o)){let c=zf(r,o);r=wn(r,r.next),c=wn(c,c.next),lr(r,t,e,s,n,a,0),lr(c,t,e,s,n,a,0);return}o=o.next}r=r.next}while(r!==i)}function sy(i,t,e,s){const n=[];let a,r,o,c,l;for(a=0,r=t.length;a<r;a++)o=t[a]*s,c=a<r-1?t[a+1]*s:i.length,l=Uf(i,o,c,s,!1),l===l.next&&(l.steiner=!0),n.push(cy(l));for(n.sort(iy),a=0;a<n.length;a++)e=ny(n[a],e);return e}function iy(i,t){return i.x-t.x}function ny(i,t){const e=ay(i,t);if(!e)return t;const s=zf(e,i);return wn(s,s.next),wn(e,e.next)}function ay(i,t){let e=t,s=-1/0,n;const a=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=a&&f>s&&(s=f,n=e.x<e.next.x?e:e.next,f===a))return n}e=e.next}while(e!==t);if(!n)return null;const o=n,c=n.x,l=n.y;let h=1/0,u;e=n;do a>=e.x&&e.x>=c&&a!==e.x&&ea(r<l?a:s,r,c,l,r<l?s:a,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(a-e.x),cr(e,i)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&ry(n,e)))&&(n=e,h=u)),e=e.next;while(e!==o);return n}function ry(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function oy(i,t,e,s){let n=i;do n.z===0&&(n.z=zc(n.x,n.y,t,e,s)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==i);n.prevZ.nextZ=null,n.prevZ=null,ly(n)}function ly(i){let t,e,s,n,a,r,o,c,l=1;do{for(e=i,i=null,a=null,r=0;e;){for(r++,s=e,o=0,t=0;t<l&&(o++,s=s.nextZ,!!s);t++);for(c=l;o>0||c>0&&s;)o!==0&&(c===0||!s||e.z<=s.z)?(n=e,e=e.nextZ,o--):(n=s,s=s.nextZ,c--),a?a.nextZ=n:i=n,n.prevZ=a,a=n;e=s}a.nextZ=null,l*=2}while(r>1);return i}function zc(i,t,e,s,n){return i=(i-e)*n|0,t=(t-s)*n|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ea(i,t,e,s,n,a,r,o){return(n-r)*(t-o)>=(i-r)*(a-o)&&(i-r)*(s-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(n-r)*(s-o)}function hy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!uy(i,t)&&(cr(i,t)&&cr(t,i)&&dy(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||No(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function No(i,t){return i.x===t.x&&i.y===t.y}function Nf(i,t,e,s){const n=Qr(Fe(i,t,e)),a=Qr(Fe(i,t,s)),r=Qr(Fe(e,s,i)),o=Qr(Fe(e,s,t));return!!(n!==a&&r!==o||n===0&&Jr(i,e,t)||a===0&&Jr(i,s,t)||r===0&&Jr(e,i,s)||o===0&&Jr(e,t,s))}function Jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qr(i){return i>0?1:i<0?-1:0}function uy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function dy(i,t){let e=i,s=!1;const n=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&n<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==i);return s}function zf(i,t){const e=new Fc(i.i,i.x,i.y),s=new Fc(t.i,t.x,t.y),n=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=n,n.prev=e,s.next=e,e.prev=s,a.next=s,s.prev=a,s}function qu(i,t,e,s){const n=new Fc(i,t,e);return s?(n.next=s.next,n.prev=s,s.next.prev=n,s.next=n):(n.prev=n,n.next=n),n}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fy(i,t,e,s){let n=0;for(let a=t,r=e-s;a<e;a+=s)n+=(i[r]-i[a])*(i[a+1]+i[r+1]),r=a;return n}class ja{static area(t){const e=t.length;let s=0;for(let n=e-1,a=0;a<e;n=a++)s+=t[n].x*t[a].y-t[a].x*t[n].y;return s*.5}static isClockWise(t){return ja.area(t)<0}static triangulateShape(t,e){const s=[],n=[],a=[];Xu(t),Yu(s,t);let r=t.length;e.forEach(Xu);for(let c=0;c<e.length;c++)n.push(r),r+=e[c].length,Yu(s,e[c]);const o=Zx.triangulate(s,n);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function Xu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fh extends ve{constructor(t=new Vs([new Z(.5,.5),new Z(-.5,.5),new Z(-.5,-.5),new Z(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const s=this,n=[],a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];r(l)}this.setAttribute("position",new Wt(n,3)),this.setAttribute("uv",new Wt(a,2)),this.computeVertexNormals();function r(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:py;let y,b=!1,A,w,S,C;p&&(y=p.getSpacedPoints(h),b=!0,f=!1,A=p.computeFrenetFrames(h,!1),w=new P,S=new P,C=new P),f||(v=0,d=0,g=0,m=0);const M=o.extractPoints(l);let _=M.shape;const k=M.holes;if(!ja.isClockWise(_)){_=_.reverse();for(let j=0,nt=k.length;j<nt;j++){const D=k[j];ja.isClockWise(D)&&(k[j]=D.reverse())}}const L=ja.triangulateShape(_,k),O=_;for(let j=0,nt=k.length;j<nt;j++){const D=k[j];_=_.concat(D)}function V(j,nt,D){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(nt,D)}const $=_.length,Y=L.length;function B(j,nt,D){let Rt,it,bt;const ut=j.x-nt.x,Nt=j.y-nt.y,St=D.x-j.x,R=D.y-j.y,T=ut*ut+Nt*Nt,F=ut*R-Nt*St;if(Math.abs(F)>Number.EPSILON){const X=Math.sqrt(T),Q=Math.sqrt(St*St+R*R),K=nt.x-Nt/X,Pt=nt.y+ut/X,vt=D.x-R/Q,Tt=D.y+St/Q,ie=((vt-K)*R-(Tt-Pt)*St)/(ut*R-Nt*St);Rt=K+ut*ie-j.x,it=Pt+Nt*ie-j.y;const at=Rt*Rt+it*it;if(at<=2)return new Z(Rt,it);bt=Math.sqrt(at/2)}else{let X=!1;ut>Number.EPSILON?St>Number.EPSILON&&(X=!0):ut<-Number.EPSILON?St<-Number.EPSILON&&(X=!0):Math.sign(Nt)===Math.sign(R)&&(X=!0),X?(Rt=-Nt,it=ut,bt=Math.sqrt(T)):(Rt=ut,it=Nt,bt=Math.sqrt(T/2))}return new Z(Rt/bt,it/bt)}const lt=[];for(let j=0,nt=O.length,D=nt-1,Rt=j+1;j<nt;j++,D++,Rt++)D===nt&&(D=0),Rt===nt&&(Rt=0),lt[j]=B(O[j],O[D],O[Rt]);const ft=[];let mt,Ft=lt.concat();for(let j=0,nt=k.length;j<nt;j++){const D=k[j];mt=[];for(let Rt=0,it=D.length,bt=it-1,ut=Rt+1;Rt<it;Rt++,bt++,ut++)bt===it&&(bt=0),ut===it&&(ut=0),mt[Rt]=B(D[Rt],D[bt],D[ut]);ft.push(mt),Ft=Ft.concat(mt)}for(let j=0;j<v;j++){const nt=j/v,D=d*Math.cos(nt*Math.PI/2),Rt=g*Math.sin(nt*Math.PI/2)+m;for(let it=0,bt=O.length;it<bt;it++){const ut=V(O[it],lt[it],Rt);ct(ut.x,ut.y,-D)}for(let it=0,bt=k.length;it<bt;it++){const ut=k[it];mt=ft[it];for(let Nt=0,St=ut.length;Nt<St;Nt++){const R=V(ut[Nt],mt[Nt],Rt);ct(R.x,R.y,-D)}}}const Yt=g+m;for(let j=0;j<$;j++){const nt=f?V(_[j],Ft[j],Yt):_[j];b?(S.copy(A.normals[0]).multiplyScalar(nt.x),w.copy(A.binormals[0]).multiplyScalar(nt.y),C.copy(y[0]).add(S).add(w),ct(C.x,C.y,C.z)):ct(nt.x,nt.y,0)}for(let j=1;j<=h;j++)for(let nt=0;nt<$;nt++){const D=f?V(_[nt],Ft[nt],Yt):_[nt];b?(S.copy(A.normals[j]).multiplyScalar(D.x),w.copy(A.binormals[j]).multiplyScalar(D.y),C.copy(y[j]).add(S).add(w),ct(C.x,C.y,C.z)):ct(D.x,D.y,u/h*j)}for(let j=v-1;j>=0;j--){const nt=j/v,D=d*Math.cos(nt*Math.PI/2),Rt=g*Math.sin(nt*Math.PI/2)+m;for(let it=0,bt=O.length;it<bt;it++){const ut=V(O[it],lt[it],Rt);ct(ut.x,ut.y,u+D)}for(let it=0,bt=k.length;it<bt;it++){const ut=k[it];mt=ft[it];for(let Nt=0,St=ut.length;Nt<St;Nt++){const R=V(ut[Nt],mt[Nt],Rt);b?ct(R.x,R.y+y[h-1].y,y[h-1].x+D):ct(R.x,R.y,u+D)}}}q(),rt();function q(){const j=n.length/3;if(f){let nt=0,D=$*nt;for(let Rt=0;Rt<Y;Rt++){const it=L[Rt];Ut(it[2]+D,it[1]+D,it[0]+D)}nt=h+v*2,D=$*nt;for(let Rt=0;Rt<Y;Rt++){const it=L[Rt];Ut(it[0]+D,it[1]+D,it[2]+D)}}else{for(let nt=0;nt<Y;nt++){const D=L[nt];Ut(D[2],D[1],D[0])}for(let nt=0;nt<Y;nt++){const D=L[nt];Ut(D[0]+$*h,D[1]+$*h,D[2]+$*h)}}s.addGroup(j,n.length/3-j,0)}function rt(){const j=n.length/3;let nt=0;Et(O,nt),nt+=O.length;for(let D=0,Rt=k.length;D<Rt;D++){const it=k[D];Et(it,nt),nt+=it.length}s.addGroup(j,n.length/3-j,1)}function Et(j,nt){let D=j.length;for(;--D>=0;){const Rt=D;let it=D-1;it<0&&(it=j.length-1);for(let bt=0,ut=h+v*2;bt<ut;bt++){const Nt=$*bt,St=$*(bt+1),R=nt+Rt+Nt,T=nt+it+Nt,F=nt+it+St,X=nt+Rt+St;xt(R,T,F,X)}}}function ct(j,nt,D){c.push(j),c.push(nt),c.push(D)}function Ut(j,nt,D){It(j),It(nt),It(D);const Rt=n.length/3,it=x.generateTopUV(s,n,Rt-3,Rt-2,Rt-1);se(it[0]),se(it[1]),se(it[2])}function xt(j,nt,D,Rt){It(j),It(nt),It(Rt),It(nt),It(D),It(Rt);const it=n.length/3,bt=x.generateSideWallUV(s,n,it-6,it-3,it-2,it-1);se(bt[0]),se(bt[1]),se(bt[3]),se(bt[1]),se(bt[2]),se(bt[3])}function It(j){n.push(c[j*3+0]),n.push(c[j*3+1]),n.push(c[j*3+2])}function se(j){a.push(j.x),a.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return my(e,s,t)}static fromJSON(t,e){const s=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];s.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new So[n.type]().fromJSON(n)),new fh(s,t.options)}}const py={generateTopUV:function(i,t,e,s,n){const a=t[e*3],r=t[e*3+1],o=t[s*3],c=t[s*3+1],l=t[n*3],h=t[n*3+1];return[new Z(a,r),new Z(o,c),new Z(l,h)]},generateSideWallUV:function(i,t,e,s,n,a){const r=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[s*3],h=t[s*3+1],u=t[s*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],m=t[a*3],v=t[a*3+1],p=t[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new Z(r,1-c),new Z(l,1-u),new Z(f,1-g),new Z(m,1-p)]:[new Z(o,1-c),new Z(h,1-u),new Z(d,1-g),new Z(v,1-p)]}};function my(i,t,e){if(e.shapes=[],Array.isArray(i))for(let s=0,n=i.length;s<n;s++){const a=i[s];e.shapes.push(a.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Us extends fr{constructor(t=1,e=0){const s=(1+Math.sqrt(5))/2,n=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Us(t.radius,t.detail)}}class Za extends fr{constructor(t=1,e=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Pi extends ve{constructor(t=1,e=32,s=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],g=[],m=[],v=[];for(let p=0;p<=s;p++){const x=[],y=p/s;let b=0;p===0&&r===0?b=.5/e:p===s&&c===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){const w=A/e;u.x=-t*Math.cos(n+w*a)*Math.sin(r+y*o),u.y=t*Math.cos(r+y*o),u.z=t*Math.sin(n+w*a)*Math.sin(r+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),v.push(w+b,1-y),x.push(l++)}h.push(x)}for(let p=0;p<s;p++)for(let x=0;x<e;x++){const y=h[p][x+1],b=h[p][x],A=h[p+1][x],w=h[p+1][x+1];(p!==0||r>0)&&d.push(y,b,w),(p!==s-1||c<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vs extends ve{constructor(t=1,e=.4,s=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:n,arc:a},s=Math.floor(s),n=Math.floor(n);const r=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=s;d++)for(let g=0;g<=n;g++){const m=g/n*a,v=d/s*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(m),u.y=(t+e*Math.cos(v))*Math.sin(m),u.z=e*Math.sin(v),o.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/n),l.push(d/s)}for(let d=1;d<=s;d++)for(let g=1;g<=n;g++){const m=(n+1)*d+g-1,v=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,x=(n+1)*d+g;r.push(m,v,x),r.push(v,p,x)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ph extends ve{constructor(t=1,e=.4,s=64,n=8,a=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:s,radialSegments:n,p:a,q:r},s=Math.floor(s),n=Math.floor(n);const o=[],c=[],l=[],h=[],u=new P,f=new P,d=new P,g=new P,m=new P,v=new P,p=new P;for(let y=0;y<=s;++y){const b=y/s*a*Math.PI*2;x(b,a,r,t,d),x(b+.01,a,r,t,g),v.subVectors(g,d),p.addVectors(g,d),m.crossVectors(v,p),p.crossVectors(m,v),m.normalize(),p.normalize();for(let A=0;A<=n;++A){const w=A/n*Math.PI*2,S=-e*Math.cos(w),C=e*Math.sin(w);u.x=d.x+(S*p.x+C*m.x),u.y=d.y+(S*p.y+C*m.y),u.z=d.z+(S*p.z+C*m.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(y/s),h.push(A/n)}}for(let y=1;y<=s;y++)for(let b=1;b<=n;b++){const A=(n+1)*(y-1)+(b-1),w=(n+1)*y+(b-1),S=(n+1)*y+b,C=(n+1)*(y-1)+b;o.push(A,w,C),o.push(w,S,C)}this.setIndex(o),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2));function x(y,b,A,w,S){const C=Math.cos(y),M=Math.sin(y),_=A/b*y,k=Math.cos(_);S.x=w*(2+k)*.5*C,S.y=w*(2+k)*M*.5,S.z=w*Math.sin(_)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ph(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class mh extends ve{constructor(t=new Lf(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,s=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:n,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new P,c=new P,l=new Z;let h=new P;const u=[],f=[],d=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function m(){for(let y=0;y<e;y++)v(y);v(a===!1?e:0),x(),p()}function v(y){h=t.getPointAt(y/e,h);const b=r.normals[y],A=r.binormals[y];for(let w=0;w<=n;w++){const S=w/n*Math.PI*2,C=Math.sin(S),M=-Math.cos(S);c.x=M*b.x+C*A.x,c.y=M*b.y+C*A.y,c.z=M*b.z+C*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+s*c.x,o.y=h.y+s*c.y,o.z=h.z+s*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let b=1;b<=n;b++){const A=(n+1)*(y-1)+(b-1),w=(n+1)*y+(b-1),S=(n+1)*y+b,C=(n+1)*(y-1)+b;g.push(A,w,C),g.push(w,S,C)}}function x(){for(let y=0;y<=e;y++)for(let b=0;b<=n;b++)l.x=y/e,l.y=b/n,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new mh(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class gy extends Ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ee extends Qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vy extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return es(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Ku={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class xy{constructor(t,e,s){const n=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const yy=new xy;class gh{constructor(t){this.manager=t!==void 0?t:yy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const s=this;return new Promise(function(n,a){s.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}gh.DEFAULT_MATERIAL_NAME="__DEFAULT";class by extends gh{constructor(t){super(t)}load(t,e,s,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Ku.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=ir("img");function c(){h(),Ku.add(t,this),e&&e(this),a.manager.itemEnd(t)}function l(u){h(),n&&n(u),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class vh extends gh{constructor(t){super(t)}load(t,e,s,n){const a=new ss,r=new by(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},s,n),a}}class xh extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yh extends xh{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Cl=new de,ju=new P,Zu=new P;class Ff{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nh,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,s=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ju=new de,Oa=new P,Rl=new P;class _y extends Ff{constructor(){super(new ls(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const s=this.camera,n=this.matrix,a=t.distance||s.far;a!==s.far&&(s.far=a,s.updateProjectionMatrix()),Oa.setFromMatrixPosition(t.matrixWorld),s.position.copy(Oa),Rl.copy(s.position),Rl.add(this._cubeDirections[e]),s.up.copy(this._cubeUps[e]),s.lookAt(Rl),s.updateMatrixWorld(),n.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Ju.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ju)}}class My extends xh{constructor(t,e,s=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=n,this.shadow=new _y}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wy extends Ff{constructor(){super(new ah(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ur extends xh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new wy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Qu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Qu(){return performance.now()}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);const We=512,os=512,Pl=new Map;function _i(i=We,t=os){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Ty(i,t=8){const e=Ts(i),s=[];for(let n=0;n<(t+1)*(t+1);n++)s.push(e());return(n,a)=>{const r=n*t,o=a*t,c=Math.floor(r)%t,l=Math.floor(o)%t,h=r-Math.floor(r),u=o-Math.floor(o),f=s[l*(t+1)+c],d=s[l*(t+1)+c+1],g=s[(l+1)*(t+1)+c],m=s[(l+1)*(t+1)+c+1],v=h*h*(3-2*h),p=u*u*(3-2*u);return f+(d-f)*v+(g-f)*p+(f-d-g+m)*v*p}}function Ne(i,t=4,e=5){const s=[];for(let n=0;n<e;n++)s.push(Ty(i+n*101,t<<n));return(n,a)=>{let r=0,o=.5,c=0;for(let l=0;l<e;l++)r+=s[l](n,a)*o,c+=o,o*=.5;return r/c}}function ne(i){const t=parseInt(i.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function ke(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}function De(i,t=1,e=!1){const s=_i(),n=s.getContext("2d"),a=n.createImageData(We,os);let r=null,o=null;e&&(r=_i(),o=r.getContext("2d").createImageData(We,os));const c={c:[0,0,0],e:[0,0,0]};for(let l=0;l<os;l++)for(let h=0;h<We;h++){c.e[0]=c.e[1]=c.e[2]=0,i(h/We,l/os,c,h,l);const u=(l*We+h)*4;a.data[u]=c.c[0],a.data[u+1]=c.c[1],a.data[u+2]=c.c[2],a.data[u+3]=255,o&&(o.data[u]=c.e[0],o.data[u+1]=c.e[1],o.data[u+2]=c.e[2],o.data[u+3]=255)}return n.putImageData(a,0,0),o&&r.getContext("2d").putImageData(o,0,0),{map:s,emissive:r}}const td={steel(i){const t=Ne(3,2,4),e=ne(i[0]),s=ne(i[1]);return De((n,a,r)=>{const o=t(n*.1,a*3)*.6+t(n,a)*.4;r.c=ke(s,e,.6+o*.5)})},solid(i){const t=Ne(5,4,3),e=ne(i[0]),s=ne(i[1]);return De((n,a,r)=>{r.c=ke(e,s,t(n,a)*.6)})},camo(i,t=11){const e=Ne(t,3,4),s=Ne(t+50,3,4),n=Ne(t+90,4,3),a=i.map(ne);return De((r,o,c)=>{const l=e(r,o),h=s(r,o),u=n(r,o);let f=a[0];l>.55&&(f=a[1]),h>.58&&(f=a[2]),u>.62&&(f=a[3]),c.c=f})},carbon(i){const t=ne(i[0]),e=ne(i[1]);return De((s,n,a,r,o)=>{const l=Math.floor(r/16),h=Math.floor(o/16),u=r%16/16,f=o%16/16,d=(l+h)%2===0,g=Math.sin(d?f*Math.PI:u*Math.PI);a.c=ke(t,e,g*.8)})},digital(i){const t=i.map(ne),e=Ts(77),s=[];for(let a=0;a<64*64;a++)s.push(e());const n=Ne(21,3,3);return De((a,r,o,c,l)=>{const h=Math.floor(c/8)%64,u=Math.floor(l/8)%64,f=n(h/64,u/64)*.7+s[u*64+h]*.3;o.c=f<.38?t[2]:f<.5?t[0]:f<.62?t[1]:t[3]})},rust(i){const t=Ne(31,4,6),e=Ne(37,8,4),s=i.map(ne);return De((n,a,r)=>{const o=t(n,a),c=e(n,a);r.c=o>.56?ke(s[0],s[1],c):o>.5?s[2]:ke(s[3],s[2],c*.5)})},stripes(i){const t=Ne(41,3,4),e=ne(i[0]),s=ne(i[1]);return De((n,a,r)=>{const o=Math.sin((n*7+t(n,a)*2.2)*Math.PI*2);r.c=o>.35?s:e})},hazard(i){const t=ne(i[0]),e=ne(i[1]);return De((s,n,a,r,o)=>{a.c=(r+o)%96<48?t:e})},damascus(i){const t=Ne(51,3,5),e=ne(i[0]),s=ne(i[1]);return De((n,a,r)=>{const o=Math.sin((a*24+t(n,a)*10+n*4)*Math.PI);r.c=ke(s,e,.5+o*.5)})},waves(i){const t=Ne(61,3,5),e=i.map(ne);return De((s,n,a)=>{const r=t(s,n),o=Math.sin((s*6+r*4)*Math.PI*2+n*8)*.5+.5,c=ke(e[0],e[1],r);a.c=ke(c,e[2],Math.pow(o,8)*.8)})},marble(i){const t=Ne(71,3,6),e=ne(i[0]),s=ne(i[1]);return De((n,a,r)=>{const o=Math.abs(Math.sin((n*3+a*2+t(n,a)*4)*Math.PI));r.c=ke(e,s,Math.pow(1-o,6))})},blobs(i){const t=i.map(ne),e=Ne(81,3,3),s=Ne(83,3,3);return De((n,a,r)=>{const o=e(n,a),c=s(n,a);r.c=o>.55?t[0]:c>.52?t[1]:t[2]})},fade(i){const t=i.map(ne),e=Ne(91,2,3);return De((s,n,a)=>{const r=Math.min(1,Math.max(0,n*1.1+(e(s,n)-.5)*.3));a.c=r<.5?ke(t[0],t[1],r*2):ke(t[1],t[2],(r-.5)*2)})},circuit(i){ne(i[0]),ne(i[1]);const t=_i(),e=t.getContext("2d");e.fillStyle=i[0],e.fillRect(0,0,We,os);const s=_i(),n=s.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,We,os);const a=Ts(5);for(const o of[e,n])o.strokeStyle=i[1],o.lineWidth=4,o.fillStyle=i[1];const r=[];for(let o=0;o<70;o++){let c=Math.floor(a()*32)*16,l=Math.floor(a()*32)*16;const h=[[c,l]];for(let u=0;u<6;u++){const f=Math.floor(a()*4),d=(1+Math.floor(a()*4))*16;f===0?c+=d:f===1?c-=d:f===2?l+=d:l-=d,h.push([c,l])}r.push(h)}for(const o of[e,n])for(const c of r){o.beginPath(),o.moveTo(c[0][0],c[0][1]);for(const h of c)o.lineTo(h[0],h[1]);o.stroke();const l=c[c.length-1];o.beginPath(),o.arc(l[0],l[1],6,0,Math.PI*2),o.fill()}return{map:t,emissive:s}},slime(i){const t=Ne(101,3,5),e=ne(i[0]),s=ne(i[1]);return De((n,a,r)=>{const o=t(n,a),c=o>.52?Math.min(1,(o-.52)*8):0;r.c=ke(e,s,c),r.e=[s[0]*c,s[1]*c,s[2]*c]},1,!0)},veins(i){const t=Ne(111,3,6),e=ne(i[0]),s=ne(i[1]);return De((n,a,r)=>{const o=Math.pow(1-Math.abs(t(n,a)-.5)*2,18);r.c=ke(e,s,o),r.e=[s[0]*o,s[1]*o,s[2]*o]},1,!0)},crystal(i){const t=i.map(ne),e=Ts(121),s=[];for(let n=0;n<40;n++)s.push([e(),e(),e()]);return De((n,a,r)=>{let o=9,c=9,l=0;for(let f=0;f<s.length;f++){let d=Math.abs(n-s[f][0]);d=Math.min(d,1-d);let g=Math.abs(a-s[f][1]);g=Math.min(g,1-g);const m=d*d+g*g;m<o?(c=o,o=m,l=f):m<c&&(c=m)}const h=Math.sqrt(c)-Math.sqrt(o),u=ke(t[0],t[1],s[l][2]*.6);r.c=h<.008?t[2]:u})},chrome(i){const t=ne(i[0]),e=ne(i[1]);return De((s,n,a)=>{const r=Math.sin(n*Math.PI*3+s*2)*.5+.5;a.c=ke(e,t,.4+r*.6)})},galaxy(i){const t=i.map(ne),e=Ne(131,3,6),s=Ne(137,4,5),n=Ts(139),a=new Set;for(let r=0;r<900;r++)a.add(Math.floor(n()*We)+Math.floor(n()*os)*We);return De((r,o,c,l,h)=>{const u=e(r,o),f=s(r,o);let d=ke(t[0],t[1],Math.pow(Math.max(0,u-.4)*1.7,2));d=ke(d,t[2],Math.pow(Math.max(0,f-.45)*1.8,2));const g=a.has(h*We+l)?255:0;c.c=[Math.min(255,d[0]+g),Math.min(255,d[1]+g),Math.min(255,d[2]+g)],c.e=[d[0]*.6+g,d[1]*.6+g,d[2]*.6+g]},1,!0)},scales(i){const t=ne(i[0]),e=ne(i[1]);return De((s,n,a,r,o)=>{const l=Math.floor(o/24),h=l%2*32/2,u=Math.floor((r+h)/32)*32-h+32/2,f=l*32*.75,d=Math.hypot(r-u,(o-f)*1.2)/(32*.62),g=d>.85?1:0,m=Math.min(1,d);a.c=g?e:ke(e,t,m*.9+.1);const v=g?1:Math.pow(1-m,3)*.4;a.e=[e[0]*v,e[1]*v,e[2]*v]},1,!0)},lava(i){const t=i.map(ne),e=Ne(141,3,6);return De((s,n,a)=>{const r=e(s,n),o=Math.pow(Math.max(0,r-.45)/.55,1.3);a.c=o>.05?ke(t[1],t[2],o):t[0],a.e=o>.05?ke(t[1],t[2],o).map(c=>c*Math.min(1,o*3)):[0,0,0]},1,!0)},petals(i){i.map(ne);const t=_i(),e=t.getContext("2d");e.fillStyle=i[0],e.fillRect(0,0,We,os);const s=Ts(151);for(let n=0;n<90;n++){const a=s()*We,r=s()*os,o=10+s()*22,c=s()*Math.PI;e.save(),e.translate(a,r),e.rotate(c);for(let l=0;l<5;l++)e.rotate(Math.PI*2/5),e.fillStyle=s()<.5?i[1]:"#ffc0da",e.beginPath(),e.ellipse(0,o*.6,o*.35,o*.6,0,0,Math.PI*2),e.fill();e.fillStyle=i[2],e.beginPath(),e.arc(0,0,o*.18,0,Math.PI*2),e.fill(),e.restore()}return{map:t}},holo(i){const t=Ne(161,3,4);return De((e,s,n)=>{const r=(e*2+s*3+t(e,s))%1*6,o=200+55*Math.sin(r);n.c=[o,210+45*Math.sin(r+2),230+25*Math.sin(r+4)]})},void(i){const t=i.map(ne),e=Ne(171,3,6);return De((s,n,a)=>{const r=s-.5,o=n-.5,c=Math.atan2(o,r),l=Math.hypot(r,o),h=Math.sin(c*3+l*30+e(s,n)*6),u=Math.pow(Math.max(0,h),6)*(1-l),f=ke(t[0],ke(t[1],t[2],e(s,n)),u);a.c=f,a.e=f.map(d=>d*1.2)},1,!0)},lightning(i){const t=_i(),e=t.getContext("2d");e.fillStyle=i[0],e.fillRect(0,0,We,os);const s=_i(),n=s.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,We,os);for(const a of[e,n]){const r=Ts(183);for(let o=0;o<16;o++){let c=r()*We,l=0;for(a.strokeStyle=o%3===0?i[2]:i[1],a.lineWidth=1.5+r()*3,a.shadowColor=i[1],a.shadowBlur=10,a.beginPath(),a.moveTo(c,l);l<os;)c+=(r()-.5)*50,l+=10+r()*30,a.lineTo(c,l);a.stroke()}}return{map:t,emissive:s}},glitch(i){const t=_i(),e=t.getContext("2d");e.fillStyle=i[0],e.fillRect(0,0,We,os);const s=_i(),n=s.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,We,os);const a=Ts(191);for(let r=0;r<140;r++){const o=a()*os,c=2+a()*14,l=a()*We,h=20+a()*220,u=a()<.45?i[1]:a()<.85?i[2]:"#ffffff";for(const f of[e,n])f.fillStyle=u,f.globalAlpha=.5+a()*.5,f.fillRect(l,o,h,c)}return e.globalAlpha=1,n.globalAlpha=1,{map:t,emissive:s}},prism(){return De((i,t,e)=>{const s=(i+t)*2;e.c=[180+75*Math.sin(s*6.28),180+75*Math.sin(s*6.28+2.1),180+75*Math.sin(s*6.28+4.2)],e.e=e.c.map(n=>n*.3)},1,!0)},aurora(i){const t=i.map(ne),e=Ne(201,3,5);return De((s,n,a)=>{const r=e(s,n),o=Math.pow(Math.max(0,Math.sin((n*3+r*2)*Math.PI*2)),4),c=ke(t[1],t[2],s);a.c=ke(t[0],c,o),a.e=a.c.map(l=>l*o)},1,!0)}};function Of(i){if(Pl.has(i))return Pl.get(i);const t=ai[i],s=(td[t.p]||td.steel)(t.c),n=new va(s.map);n.colorSpace=ze,n.wrapS=n.wrapT=Ks,n.anisotropy=8;let a=null;s.emissive&&(a=new va(s.emissive),a.colorSpace=ze,a.wrapS=a.wrapT=Ks);const r={map:n,emissive:a,canvas:s.map};return Pl.set(i,r),r}function Zn(i){const t=Of(i);try{return t.canvas.toDataURL("image/jpeg",.7)}catch{return""}}const Ey=`
float fxHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fxNoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(fxHash(i), fxHash(i+vec2(1,0)), u.x), mix(fxHash(i+vec2(0,1)), fxHash(i+vec2(1,1)), u.x), u.y); }
float fxFbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += fxNoise(p)*a; p *= 2.1; a *= 0.5; } return s; }
`,ed={flow:"float f = sin(fxUv.y*14.0 - uFxTime*4.0 + sin(fxUv.x*7.0 + uFxTime)*1.2); f = smoothstep(0.55, 1.0, f); totalEmissiveRadiance += mix(uFxA, uFxB, fxUv.y) * f * 2.6 + uFxA * fr * 0.9;",scan:"float d = abs(fract(fxUv.y*0.8 - uFxTime*0.5) - 0.5); float b = smoothstep(0.05, 0.0, d); totalEmissiveRadiance += mix(uFxA, uFxB, b) * (b * 4.0 + fr * 0.8);",pulse:"float p = 0.5 + 0.5*sin(uFxTime*4.0 + fxUv.y*6.0); totalEmissiveRadiance += mix(uFxA, uFxB, p) * (fr * 2.2 * p + p * 0.5);",sparkle:"vec2 g = floor(fxUv*70.0); float h = fxHash(g); float tw = step(0.965, h) * pow(0.5 + 0.5*sin(uFxTime*5.0 + h*60.0), 10.0); totalEmissiveRadiance += uFxB * tw * 9.0 + uFxA * fr * 1.1;",fire:"float n = fxFbm(fxUv*vec2(5.0, 9.0) - vec2(0.0, uFxTime*1.8)); float f = smoothstep(0.42, 0.85, n * (1.25 - fxUv.y*0.4)); totalEmissiveRadiance += mix(uFxA, uFxB, f*f) * f * 3.4 + uFxA * fr * 0.6;",rainbow:"vec3 hc = 0.5 + 0.5*cos(6.2831*(fxUv.y*1.6 + uFxTime*0.35 + vec3(0.0, 0.33, 0.67))); totalEmissiveRadiance += hc * (0.45 + fr * 1.8);",electric:"float a = abs(sin(fxUv.y*38.0 + sin(fxUv.x*25.0 + uFxTime*22.0)*2.2)); float gate = step(0.45, fxHash(vec2(floor(uFxTime*14.0), 3.0))); float bolt = smoothstep(0.09, 0.0, a) * gate; totalEmissiveRadiance += uFxA * bolt * 6.0 + uFxB * fr * 1.2;",glitch:"float row = floor(fxUv.y*34.0); float r = fxHash(vec2(row, floor(uFxTime*11.0))); float on = step(0.82, r); totalEmissiveRadiance += mix(uFxA, uFxB, step(0.5, fract(r*7.0))) * on * 3.0 + uFxA * fr * 0.5;",void:"vec2 c = fxUv - 0.5; float sw = sin(atan(c.y, c.x)*5.0 + uFxTime*2.5 + length(c)*24.0); totalEmissiveRadiance += uFxA * pow(fr, 1.4) * 3.2 + uFxB * smoothstep(0.75, 1.0, sw) * 1.8;"},Bf={value:0};function Ay(i,t,e,s){ed[t]&&(i.onBeforeCompile=n=>{n.uniforms.uFxTime=Bf,n.uniforms.uFxA={value:new st(e||"#ffffff")},n.uniforms.uFxB={value:new st(s||"#ffffff")},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFxTime; uniform vec3 uFxA; uniform vec3 uFxB;
`+Ey).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        #ifdef USE_MAP
          vec2 fxUv = vMapUv;
        #else
          vec2 fxUv = vec2(0.5);
        #endif
        float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
        ${ed[t]}`)},i.customProgramCacheKey=()=>`fx-${t}-${e}-${s}`)}function Ja(i,t="knife"){var f,d,g,m,v;const e=ai[i]||ai.factory,s=Of(i),n=new vy({map:s.map,metalness:(f=e.metal)!=null?f:.8,roughness:(d=e.rough)!=null?d:.3,clearcoat:(g=e.clearcoat)!=null?g:.3,clearcoatRoughness:.1,envMapIntensity:.55});(s.emissive||e.glow)&&(n.emissiveMap=s.emissive||s.map,n.emissive=new st(16777215),n.emissiveIntensity=(m=e.glow)!=null?m:1),e.irid&&(n.iridescence=1,n.iridescenceIOR=1.6,n.iridescenceThicknessRange=[200,900]);const a=new st(e.c[e.c.length>2?2:1]).multiplyScalar(.45),r=new ee({color:a,roughness:.6,metalness:.2,envMapIntensity:.7});t==="gloves"&&(r.map=s.map,r.color.set(i==="factory"?3817286:10132122),r.roughness=.78,r.metalness=.05,e.glow&&s.emissive&&(r.emissiveMap=s.emissive,r.emissive=new st(16777215),r.emissiveIntensity=e.glow*.6));const o=new ee({color:new st(e.c[0]).lerp(new st("#d0d4d8"),.5),metalness:1,roughness:.25});e.fx&&t==="knife"&&Ay(n,e.fx,e.fxA,e.fxB);const c=new st(e.fxA||e.c[1]||"#ffffff"),l=e.anim,h=(v=e.glow)!=null?v:1;return{blade:n,handle:r,accent:o,glowColor:c,update:p=>{if(Bf.value=p,!!l)switch(l){case"scroll":s.map.offset.y=-p*.08,n.emissiveMap&&(n.emissiveMap.offset.y=-p*.08);break;case"hue":{const x=new st().setHSL(p*.15%1,.6,.75);n.color.copy(x);break}case"rainbow":{const x=new st().setHSL(p*.25%1,.85,.62);n.color.copy(x),n.emissive&&n.emissive.copy(x);break}case"pulse":n.emissiveIntensity=h*(.6+.5*Math.sin(p*3));break;case"flicker":n.emissiveIntensity=h*(Math.random()<.08?.2:.8+Math.random()*.4);break;case"glitch":s.map.offset.x=Math.random()<.1?(Math.random()-.5)*.2:0,n.emissiveMap&&(n.emissiveMap.offset.x=s.map.offset.x),n.emissiveIntensity=h*(.7+Math.random()*.6);break}},def:e}}const pe=(i,t="0 0 24 24")=>`<svg viewBox="${t}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`,tt={play:pe('<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>'),gear:pe('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),back:pe('<path d="M15 18l-6-6 6-6"/>'),lock:pe('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),star:pe('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="currentColor" stroke="none"/>'),trophy:pe('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),target:pe('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),wave:pe('<path d="M2 15c3 0 3-5 6.5-5S12 18 15.5 18 19 10 22 10"/><path d="M2 20c3 0 3-3 6.5-3s3.5 3 7 3"/>'),infinity:pe('<path d="M18.2 8.4C21.4 8.4 23 10.2 23 12s-1.6 3.6-4.8 3.6C14.2 15.6 9.8 8.4 5.8 8.4 2.6 8.4 1 10.2 1 12s1.6 3.6 4.8 3.6c4 0 8.4-7.2 12.4-7.2z"/>'),calendar:pe('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.5" fill="currentColor"/>'),knife:pe('<path d="M3 21l7-7"/><path d="M10 14L21 3c-1 6-4 10-8 13z" fill="currentColor" fill-opacity=".25"/>'),crate:pe('<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),list:pe('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),check:pe('<path d="M5 12l5 5 9-11"/>'),refresh:pe('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),flag:pe('<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>'),home:pe('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),next:pe('<path d="M5 4l10 8-10 8z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>'),bolt:pe('<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none"/>'),eye:pe('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),pause:pe('<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'),glove:pe('<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V4.5a1.5 1.5 0 0 1 3 0V11M16 11V7.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L7 13"/>'),gift:pe('<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8zM12 8c2-4 6-4 6-1.5S15 8 12 8z"/>'),ad:pe('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'),sound:pe('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),monitor:pe('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),keyboard:pe('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),phone:pe('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),user:pe('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),trash:pe('<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'),grid:pe('<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>')},sd={tactical:"M8 60 L70 54 Q96 50 120 40 Q104 58 74 62 L74 66 L8 66 Z",talon:"M30 70 Q14 60 22 48 Q30 40 40 50 Q60 36 104 22 Q86 46 52 60 Q44 66 30 70 Z M26 54 a6 6 0 1 0 0.1 0",balisong:"M6 58 L66 56 L66 64 L6 66 Z M66 56 L104 52 L118 58 L104 64 L66 64 Z",bayonet:"M6 58 L46 57 L46 52 L50 52 L50 56 L106 54 L122 59 L106 64 L50 63 L50 67 L46 67 L46 62 L6 62 Z",kukri:"M8 64 L52 60 Q80 62 98 46 Q116 34 120 44 Q112 66 80 70 L52 68 L8 68 Z",cleaver:"M8 62 L52 60 L52 40 L118 38 L120 66 L52 68 L52 66 L8 66 Z",kunai:"M14 60 a7 7 0 1 0 0.1 0 M21 60 L64 58 L64 54 L70 54 Q96 52 118 60 Q96 68 70 66 L64 66 L64 62 L21 62 Z",gloves:"M40 84 L40 48 Q40 40 46 40 Q52 40 52 48 L52 30 Q52 22 58 22 Q64 22 64 30 L64 26 Q64 18 70 18 Q76 18 76 26 L76 32 Q76 26 82 26 Q88 26 88 34 L88 64 Q88 84 70 88 L52 88 Q44 88 40 84 Z"};function Jn(i,t,e){const s=sd[i]||sd.tactical,n="p"+e;return`<svg viewBox="${i==="gloves"?"20 10 88 86":"0 20 128 60"}" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="${n}" patternUnits="userSpaceOnUse" width="128" height="128"><image href="${t}" width="128" height="128" preserveAspectRatio="none"/></pattern>
    <linearGradient id="g${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
    <path d="${s}" fill="url(#${n})" stroke="rgba(255,255,255,.55)" stroke-width="1.2" fill-rule="evenodd"/>
    <path d="${s}" fill="url(#g${n})" fill-rule="evenodd"/>
  </svg>`}function qa(i,t){return`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ct${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${i}"/><stop offset="1" stop-color="#0b1424"/></linearGradient>
      <linearGradient id="cs${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a44"/><stop offset="1" stop-color="#0a101c"/></linearGradient>
    </defs>
    <path d="M60 14 L104 36 L60 58 L16 36 Z" fill="url(#ct${t})" stroke="#fff" stroke-opacity=".35"/>
    <path d="M16 36 L60 58 L60 106 L16 84 Z" fill="url(#cs${t})" stroke="#fff" stroke-opacity=".2"/>
    <path d="M104 36 L60 58 L60 106 L104 84 Z" fill="#0d1628" stroke="#fff" stroke-opacity=".2"/>
    <path d="M16 52 L60 74 L104 52" stroke="${i}" stroke-width="3" fill="none"/>
    <path d="M38 25 L82 47 L82 62" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/>
    <circle cx="60" cy="80" r="7" fill="${i}"/>
    <path d="M60 76 v8 M56 80 h8" stroke="#0b1424" stroke-width="2"/>
  </svg>`}class Hf extends ra{constructor(){super();const t=new oe;t.deleteAttribute("uv");const e=new ee({side:hs}),s=new ee,n=new My(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new dt(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new dt(t,s);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const o=new dt(t,s);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new dt(t,s);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new dt(t,s);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new dt(t,s);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new dt(t,s);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new dt(t,qn(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new dt(t,qn(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new dt(t,qn(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const m=new dt(t,qn(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const v=new dt(t,qn(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const p=new dt(t,qn(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function qn(i){const t=new Xe;return t.color.setScalar(i),t}function Gf(i,t=1){i.computeBoundingBox();const e=i.boundingBox,s=e.max.x-e.min.x||1,n=e.max.y-e.min.y||1,a=Math.max(s,n),r=i.attributes.position,o=i.attributes.uv;for(let c=0;c<r.count;c++)o.setXY(c,(r.getX(c)-e.min.x)/a*t,(r.getY(c)-e.min.y)/a*t);return o.needsUpdate=!0,i}function Zs(i,t=.3,e=.22){const s=new fh(i,{depth:t,bevelEnabled:!0,bevelThickness:.1,bevelSize:e,bevelSegments:2,curveSegments:24});return s.translate(0,0,-t/2),Gf(s),s.computeVertexNormals(),s}function ln(i,t,e=1,s=1){const n=new As(i,t,6,16);return n.scale(e,1,s),Gf(n),n}function Vt(i,t){const e=new dt(i,t);return e.castShadow=!1,e}function Ba(i,t,e,s,n,a){for(let r=0;r<n;r++){const o=new dt(new vs(a,.18,6,20),t);o.rotation.x=Math.PI/2,o.position.y=e+(s-e)*(r/(n-1)),i.add(o)}}const id={flip(i){const t=new ce,e=new ce,s=new Vs;s.moveTo(-1.2,0),s.lineTo(-1.3,9.6),s.quadraticCurveTo(-.7,13.6,.5,15.2),s.quadraticCurveTo(1.95,10.6,1.55,0),s.closePath(),e.add(Vt(Zs(s,.3,.18),i.blade));const n=Vt(new oe(1.1,1,.35),i.accent);n.position.set(-1.75,.7,0),e.add(n),t.add(e);const a=Vt(ln(1.05,8.2,1.3,.72),i.handle);a.position.y=-4.9,t.add(a);const r=Vt(new te(.6,.6,2,16),i.accent);r.rotation.x=Math.PI/2,r.position.y=-.3,t.add(r);const o=Vt(new oe(.45,8.4,1),i.accent);return o.position.set(-1.3,-4.9,0),t.add(o),{group:t,tipY:15.2,tipX:.5,gripRadius:1.25,handles:[e,new Pe],folding:!0}},gut(i){const t=new ce,e=new Vs;e.moveTo(-1.3,0),e.lineTo(-1.4,7),e.lineTo(-.9,7.5),e.quadraticCurveTo(-.1,7.9,-.45,9.1),e.lineTo(-1.65,9.7),e.quadraticCurveTo(-1.3,12.8,.3,13.6),e.quadraticCurveTo(2.3,9.6,1.65,0),e.closePath(),t.add(Vt(Zs(e,.34,.2),i.blade));const s=Vt(new oe(3.6,.6,1.5),i.accent);s.position.y=-.3,t.add(s);const n=Vt(ln(1.15,7.4,1.15,.85),i.handle);return n.position.y=-4.6,t.add(n),Ba(t,i.accent,-7.2,-2.4,4,1.3),{group:t,tipY:13.6,tipX:.3,gripRadius:1.3}},huntsman(i){const t=new ce,e=new Vs;e.moveTo(-1.6,0),e.lineTo(-1.75,12),e.lineTo(-.5,15),e.quadraticCurveTo(.2,17.6,.6,19.2),e.quadraticCurveTo(2.4,13.4,1.95,0),e.closePath(),t.add(Vt(Zs(e,.4,.22),i.blade));for(let r=0;r<7;r++){const o=Vt(new ni(.38,.9,4),i.blade);o.rotation.z=Math.PI/2,o.position.set(-2.05,3.2+r*1.2,0),t.add(o)}const s=Vt(new oe(5.6,.8,2),i.accent);s.position.y=-.4,t.add(s);const n=Vt(ln(1.3,8.2,1.1,.9),i.handle);n.position.y=-5.4,t.add(n),Ba(t,i.accent,-8.4,-2.6,4,1.42);const a=Vt(new te(1,1.45,1.3,16),i.accent);return a.position.y=-10.6,t.add(a),{group:t,tipY:19.2,tipX:.6,gripRadius:1.4}},tactical(i){const t=new ce,e=new Vs;e.moveTo(-1.35,0),e.lineTo(-1.45,11.5),e.quadraticCurveTo(-1,15.2,.25,17.2),e.quadraticCurveTo(1.8,12.5,1.65,7.5),e.lineTo(1.55,0),e.closePath();const s=Vt(Zs(e),i.blade);t.add(s);const n=Vt(new oe(4.4,.7,1.7),i.accent);t.add(n);const a=Vt(ln(1.2,8.5,1.15,.8),i.handle);a.position.y=-5.4,t.add(a),Ba(t,i.accent,-2.2,-8.6,4,1.18);const r=Vt(new te(1.1,1.3,1,16),i.accent);return r.position.y=-10.6,t.add(r),{group:t,tipY:17.2,tipX:.25,gripRadius:1.3}},talon(i){const t=new ce,e=new Vs;e.moveTo(-1.3,0),e.bezierCurveTo(-2.7,5.6,-.6,11.2,5,12.2),e.bezierCurveTo(2.2,9.6,1.2,5.2,1.55,0),e.closePath();const s=Vt(Zs(e,.32,.2),i.blade);s.rotation.z=.18,t.add(s);const n=Vt(ln(1.15,6.8,1.1,.8),i.handle);n.position.set(.45,-4.1,0),n.rotation.z=.14,t.add(n),Ba(t,i.accent,-6.4,-2,3,1.25);const a=Vt(new vs(1.9,.55,12,32),i.accent);a.position.set(1,-9.8,0),t.add(a);const r=Vt(new te(1.35,1.25,.8,16),i.accent);return r.position.y=-.2,t.add(r),{group:t,tipY:12.2,tipX:5,gripRadius:1.25,ringAt:new P(1,-9.8,0)}},balisong(i){const t=new ce,e=new Vs;e.moveTo(-1.1,.2),e.lineTo(-1.1,9),e.lineTo(.3,11.2),e.lineTo(1.25,8.6),e.lineTo(1.25,.2),e.closePath();const s=new ce,n=Vt(Zs(e,.28,.18),i.blade);s.add(n);const a=Vt(new oe(2.4,1.2,.3),i.accent);s.add(a),t.add(s);const r=[];for(const o of[-1,1]){const c=new ce;c.position.set(o*.55,0,o*.55);const l=new ce,h=Vt(new oe(1.25,11,.75),i.handle);h.position.y=-5.5,l.add(h);const u=Vt(new oe(.7,9.5,.8),i.blade);u.position.y=-5.5,l.add(u);const f=Vt(new te(.35,.35,1,10),i.accent);if(f.rotation.x=Math.PI/2,l.add(f),o===1){const d=Vt(new oe(.4,2.2,.4),i.accent);d.position.set(0,-11.2,0),l.add(d)}c.add(l),t.add(c),r.push(c)}return{group:t,tipY:11.2,tipX:.3,gripRadius:1.2,handles:r,bladeGroup:s}},bayonet(i){const t=new ce,e=new Vs;e.moveTo(-1.3,0),e.lineTo(-1.3,15.2),e.lineTo(.1,19.6),e.lineTo(1.55,15.2),e.lineTo(1.55,0),e.closePath(),t.add(Vt(Zs(e,.34,.24),i.blade));const s=Vt(new oe(.35,12,.5),i.handle);s.position.set(-.4,7.5,0),t.add(s);const n=Vt(new oe(6.8,.9,1.7),i.accent);t.add(n);const a=Vt(new vs(1.1,.3,8,20),i.accent);a.position.set(-3.6,0,0),a.rotation.x=Math.PI/2,t.add(a);const r=Vt(new te(1.15,1.3,10,18),i.handle);r.position.y=-5.4,t.add(r),Ba(t,i.handle,-1.5,-9.5,7,1.28);const o=Vt(new Pi(1.45,16,10),i.accent);return o.position.y=-10.8,o.scale.set(1,.7,1),t.add(o),{group:t,tipY:19.6,tipX:.1,gripRadius:1.3}},kukri(i){const t=new ce,e=new Vs;e.moveTo(-1.2,0),e.quadraticCurveTo(-1.9,8.5,2,16.2),e.quadraticCurveTo(4.6,10.5,2.3,5.2),e.quadraticCurveTo(1.6,2.4,1.5,0),e.closePath(),t.add(Vt(Zs(e,.4,.26),i.blade));const s=Vt(new oe(3.4,.9,1.9),i.accent);t.add(s);const n=Vt(ln(1.3,8,1.1,.85),i.handle);n.position.y=-5.2,t.add(n);const a=Vt(new Pi(1.7,16,10),i.accent);return a.scale.set(1.2,.6,.9),a.position.y=-10.2,t.add(a),{group:t,tipY:16.2,tipX:2,gripRadius:1.35}},cleaver(i){const t=new ce,e=new Vs;e.moveTo(-1,0),e.lineTo(-1,14.2),e.lineTo(5.4,14.6),e.lineTo(5.6,1.8),e.quadraticCurveTo(3.2,0,1.4,0),e.closePath();const s=new To;s.absarc(3.9,12.7,.7,0,Math.PI*2,!0),e.holes.push(s),t.add(Vt(Zs(e,.34,.2),i.blade));const n=Vt(ln(1.2,8.5,1.15,.8),i.handle);n.position.y=-5.4,t.add(n);for(let a=0;a<3;a++){const r=Vt(new te(.35,.35,2,10),i.accent);r.rotation.x=Math.PI/2,r.position.set(0,-2.5-a*3,0),t.add(r)}return{group:t,tipY:14.6,tipX:5.4,gripRadius:1.3}},kunai(i){const t=new ce,e=new Vs;e.moveTo(0,0),e.quadraticCurveTo(-2.4,3.2,0,11),e.quadraticCurveTo(2.4,3.2,0,0),e.closePath();const s=Vt(Zs(e,.5,.35),i.blade);s.position.y=.4,t.add(s);const n=Vt(new te(.9,.9,.6,14),i.accent);t.add(n);const a=Vt(new te(.75,.8,9,14),i.handle);a.position.y=-4.8,t.add(a);const r=[];for(let l=0;l<=120;l++){const h=l/120,u=h*Math.PI*2*9;r.push(new P(Math.cos(u)*.86,-.6-h*8.4,Math.sin(u)*.86))}const o=Vt(new mh(new Rf(r),240,.16,5,!1),i.blade);t.add(o);const c=Vt(new vs(1.7,.4,10,28),i.accent);return c.position.y=-11,t.add(c),{group:t,tipY:11.4,tipX:0,gripRadius:.9,ringAt:new P(0,-11,0)}}};function Oc(i,t){const e=(id[i]||id.tactical)(t),s=new Pe;return s.position.set(e.tipX,e.tipY,0),e.group.add(s),e.tip=s,e.type=i,e}function Vf(i,t,e=1.3){const s=new ce,n=.82,a=e+n*.9;for(let m=0;m<4;m++){const v=Math.PI*1.32,p=new dt(new vs(a,n*(m===3?.82:1),8,18,v),i);p.rotation.x=Math.PI/2,p.rotation.z=-Math.PI/2+(Math.PI*2-v)/2+Math.PI,p.position.y=-1.6-m*1.95;const x=new dt(new Pi(n*.98,10,8),i);x.position.set(Math.cos(v)*a,Math.sin(v)*a,0),p.add(x),s.add(p)}const r=new dt(new As(2,4.6,6,14),i);r.scale.set(1.25,1,.62),r.position.set(-.6,-5,-2.25),s.add(r);const o=new dt(new As(1.15,6,6,12),i);o.position.set(1.9,-4.6,-.6),o.rotation.z=.05,s.add(o);const c=new dt(new As(.95,2.6,6,12),i);c.position.set(-1.6,-.9,-1.2),c.rotation.set(.6,0,.9),s.add(c);const l=new dt(new As(.88,2,6,12),i);l.position.set(-.6,-.2,.9),l.rotation.set(1.3,0,.6),s.add(l);const h=new ce;h.position.set(-.4,-6.5,-3.2),h.rotation.x=-1.15;const u=new dt(new te(2.15,2.3,5,18),i);u.position.y=-2,u.scale.set(1.15,1,.85),h.add(u);const f=new dt(new vs(2.55,.55,8,24),t);f.rotation.x=Math.PI/2,f.position.y=-4.4,f.scale.set(1.12,.85,1),h.add(f);const d=new dt(new te(2.9,3.4,26,20),t);d.position.y=-17.5,d.scale.set(1.1,1,.95),h.add(d);const g=new dt(new te(3.05,3.1,1.4,20),new ee({color:1119256,roughness:.6}));return g.position.y=-9,g.scale.set(1.1,1,.95),h.add(g),s.add(h),s}function $f(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#2b323b",t.fillRect(0,0,128,128);for(let s=0;s<2e3;s++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.06})`,t.fillRect(Math.random()*128,Math.random()*128,2,2);t.strokeStyle="rgba(0,0,0,0.25)";for(let s=0;s<128;s+=4)t.beginPath(),t.moveTo(0,s),t.lineTo(128,s+2),t.stroke();const e=new va(i);return e.colorSpace=ze,e.wrapS=e.wrapT=Ks,e.repeat.set(2,3),new ee({map:e,roughness:.85,metalness:.05})}const kl=360,Dl=200,oa=new Map,Eo=[];let Is=null,Mi=null,Qn=null,Wf=null,nd=!1,Ll=!1;function Cy(){if(Is||nd)return!!Is;try{const i=document.createElement("canvas");i.width=kl,i.height=Dl,Is=new Sf({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"}),Is.setPixelRatio(1),Is.setSize(kl,Dl,!1),Is.outputColorSpace=ze,Is.toneMapping=Do,Is.toneMappingExposure=1.15,Is.setClearColor(0,0),Mi=new ra;const t=new ar(Is);Mi.environment=t.fromScene(new Hf,.04).texture,Mi.environmentIntensity=1.05,new vh().load("assets/env/studio.jpg",n=>{n.mapping=er,n.colorSpace=ze,Mi.environment=t.fromEquirectangular(n).texture,Mi.environmentIntensity=1.25,n.dispose()});const e=new ur(16777215,2.4);e.position.set(-2,4,5);const s=new ur(10469631,2);return s.position.set(4,1,-3),Mi.add(e,s,new yh(16777215,3359846,.7)),Qn=new ls(28,kl/Dl,1,1e3),Wf=$f(),!0}catch{return nd=!0,!1}}function Ry(i){i.traverse(t=>{t.geometry&&t.geometry.dispose()})}function Py(i){const t=ae(i);if(!t)return null;const e=new ce,s=[];if(t.slot==="gloves"){const h=Ja(t.skin,"gloves"),u=Ja("factory","knife");s.push(h,u);const f=Oc("tactical",u),d=Vf(h.handle,Wf,f.gripRadius),g=new ce;f.group.rotation.y=Math.PI,g.add(f.group,d),g.rotation.set(.35,.9,-.95),e.add(g),h.update&&h.update(1.2)}else{const h=Ja(t.skin,"knife");s.push(h);const u=Oc(t.weapon,h),f=new ce;f.add(u.group),f.rotation.set(.12,.42,-Math.PI/2+.32),e.add(f),h.update&&h.update(1.2)}e.updateMatrixWorld(!0);const n=new Ji().setFromObject(e),a=n.getSize(new P),r=n.getCenter(new P);e.position.sub(r);const o=Math.tan(Qn.fov*Math.PI/180/2),c=Math.max(a.y/2/o,a.x/2/(o*Qn.aspect))*1.12+a.z/2;Qn.position.set(0,0,c),Qn.lookAt(0,0,0),Mi.add(e),Is.render(Mi,Qn);const l=Is.domElement.toDataURL("image/png");Mi.remove(e),Ry(e);for(const h of s)h.blade.dispose(),h.handle.dispose(),h.accent.dispose();return l}function qf(i,t){i.innerHTML=`<img src="${t}" alt="" draggable="false">`,i.classList.add("ready")}function ky(){if(Ll)return;Ll=!0;const i=()=>{let t=Eo.shift();for(;t&&!oa.has(t.id)&&!t.els.some(s=>s.isConnected);)t=Eo.shift();if(!t){Ll=!1;return}let e=oa.get(t.id);if(!e){try{e=Py(t.id)}catch{e=null}e&&oa.set(t.id,e)}if(e)for(const s of t.els)s.isConnected&&qf(s,e);requestAnimationFrame(i)};requestAnimationFrame(i)}const $s={wrap(i,t){const e=oa.get(i);return e?`<span class="t3d ready" data-thumb="${i}"><img src="${e}" alt="" draggable="false"></span>`:`<span class="t3d" data-thumb="${i}">${t}</span>`},hydrate(i){if(!i||!Cy())return;const t=[...i.querySelectorAll(".t3d:not(.ready)")],e=new Map;for(const s of t){const n=s.dataset.thumb;if(oa.has(n)){qf(s,oa.get(n));continue}e.has(n)||e.set(n,[]),e.get(n).push(s)}for(const[s,n]of e){const a=Eo.find(r=>r.id===s);a?a.els.push(...n):Eo.push({id:s,els:n})}ky()}},to=new Map;function bs(i,t){const e=parseInt(String(i||"#888888").slice(1),16),s=Math.min(255,Math.max(0,(e>>16&255)*t)),n=Math.min(255,Math.max(0,(e>>8&255)*t)),a=Math.min(255,Math.max(0,(e&255)*t));return`rgb(${s|0},${n|0},${a|0})`}const Dy={keep:"#b08a6a",mine:"#8a6440",dojo:"#efe6d6",icecave:"#bfe2f4",aqueduct:"#a9b49a",facility:"#9aa1a8",temple:"#c79a62",neon:"#1c1f33",castle:"#7a5246",glacier:"#9fc6e6",lab:"#b9c8b6",grid:"#8a939c",station:"#a9b2bd"},Ly={water:"#1d6f9a",lava:"#ff5a1a",void:"#5a2aff",toxic:"#6aff2a"};function Iy(i,t){const e=Le[t],s=_n[e.base],n=400,a=180,r=document.createElement("canvas");r.width=n,r.height=a;const o=r.getContext("2d"),c=Ts(ya(i)),l=n*(.42+c()*.16),h=a*.42,u=o.createLinearGradient(0,0,0,h);u.addColorStop(0,e.roof?"#1a1f1a":s.sky.top),u.addColorStop(1,e.roof?"#2a332a":s.sky.horizon),o.fillStyle=u,o.fillRect(0,0,n,a);const f=Dy[t]||"#888",d=(p,x)=>{o.beginPath(),o.moveTo(p[0][0],p[0][1]);for(const y of p.slice(1))o.lineTo(y[0],y[1]);o.closePath(),o.fillStyle=x,o.fill()};d([[0,a],[n,a],[l+30,h+22],[l-30,h+22]],Ly[e.liquid]||"#1d6f9a");const g=o.createLinearGradient(0,a*.5,0,a);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,0.45)"),o.fillStyle=g,o.fillRect(0,a*.5,n,a*.5),d([[l-30,h-40],[l+30,h-40],[l+30,h+22],[l-30,h+22]],bs(f,.8)),o.fillStyle="#0b0b0b",o.fillRect(l-12,h-10,24,32),o.strokeStyle=e.trim,o.lineWidth=1.5,o.strokeRect(l-12,h-10,24,32),d([[0,0],[l-30,h-40],[l-30,h+22],[0,a]],bs(f,1)),d([[n,0],[l+30,h-40],[l+30,h+22],[n,a]],bs(f,.72)),e.roof&&d([[0,0],[n,0],[l+30,h-40],[l-30,h-40]],bs(f,.45));for(let p=0;p<7;p++){const x=Math.pow(p/7,1.6);for(const y of[-1,1]){const b=y<0?0:n,A=y<0?l-30:l+30,w=b+(A-b)*x,S=0+(h-40)*x,C=a+(h+22-a)*x;o.fillStyle="rgba(0,0,0,0.35)",o.fillRect(w-3*(1-x)-1,S,6*(1-x)+2,C-S);const M=S+(C-S)*.35,_=o.createRadialGradient(w,M,0,w,M,22*(1-x)+4);_.addColorStop(0,e.lamp),_.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=_,o.fillRect(w-30,M-30,60,60)}}o.strokeStyle=e.trim,o.lineWidth=2,o.shadowColor=e.trim,o.shadowBlur=8,o.beginPath(),o.moveTo(0,a*.78),o.lineTo(l-30,h+14),o.moveTo(n,a*.78),o.lineTo(l+30,h+14),o.stroke(),o.shadowBlur=0;const m=[];for(let p=0;p<8;p++){const x=1-Math.pow(p/8,.7),y=Math.sin(p*1.3+c()*2)*.35;m.push({t:x,lat:y})}m.sort((p,x)=>p.t-x.t);for(const p of m){const x=6+p.t*46,y=l+p.lat*n*.6*p.t,b=h+22+a*.62*p.t*.85;o.fillStyle=bs(e.block.color,.55),o.fillRect(y-x*.8,b,x*1.6,x*.9),o.fillStyle=bs(e.block.color,.95),d([[y-x,b],[y-x*.7,b-x*.32],[y+x*.7,b-x*.32],[y+x,b]],bs(e.block.color,1)),o.strokeStyle=e.block.glow||e.block.edge,o.lineWidth=1.2,o.beginPath(),o.moveTo(y-x,b),o.lineTo(y-x*.7,b-x*.32),o.lineTo(y+x*.7,b-x*.32),o.lineTo(y+x,b),o.closePath(),o.stroke()}const v=o.createRadialGradient(n/2,a/2,a*.3,n/2,a/2,n*.7);return v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=v,o.fillRect(0,0,n,a),r.toDataURL("image/jpeg",.82)}function Uy(i,t,e=!1,s=null){const n=i+t+(s||"");if(to.has(n))return to.get(n);if(s&&Le[s]&&!Le[s].outdoor){const A=Iy(i,s);return to.set(n,A),A}s&&Le[s]&&(t=Le[s].base);const a=_n[t]||_n.proto,r=400,o=180,c=document.createElement("canvas");c.width=r,c.height=o;const l=c.getContext("2d"),h=Ts(ya(i)),u=l.createLinearGradient(0,0,0,o);if(u.addColorStop(0,a.sky.top),u.addColorStop(.62,a.sky.horizon),u.addColorStop(1,a.sky.bottom),l.fillStyle=u,l.fillRect(0,0,r,o),a.sky.stars>0)for(let A=0;A<80*a.sky.stars;A++)l.fillStyle=`rgba(255,255,255,${.3+h()*.7})`,l.fillRect(h()*r,h()*o*.6,1.4,1.4);const f=r*(.25+h()*.5),d=o*(.25+(1-a.sky.sunDir[1])*.25),g=l.createRadialGradient(f,d,0,f,d,90);g.addColorStop(0,a.sky.sun),g.addColorStop(.12,a.sky.sun),g.addColorStop(.2,"rgba(255,255,255,0.25)"),g.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=g,l.fillRect(0,0,r,o),a.sky.planet&&(l.fillStyle="#d9874a",l.beginPath(),l.arc(r*.2,o*.3,34,0,Math.PI*2),l.fill(),l.fillStyle="rgba(0,0,0,0.5)",l.beginPath(),l.arc(r*.2-12,o*.3+6,34,0,Math.PI*2),l.fill()),l.fillStyle=bs(a.fog.color,.75);for(let A=0;A<14;A++){const w=h()*r,S=10+h()*30,C=20+h()*70;l.globalAlpha=.5,l.fillRect(w,o*.62-C,S,C+80)}l.globalAlpha=1;const m=l.createLinearGradient(0,o*.7,0,o);m.addColorStop(0,bs(a.failColor,.5)),m.addColorStop(1,bs(a.failColor,a.fail==="lava"||a.fail==="toxic"?1.1:.8)),l.fillStyle=m,l.fillRect(0,o*.74,r,o);const v=l.createLinearGradient(0,o*.5,0,o*.8);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.5,a.fog.color+"99"),v.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=v,l.fillRect(0,o*.5,r,o*.3);const p=a.top.base||(a.top.tex==="ice"?"#cdeaff":a.top.tex==="basalt"?"#3a302c":"#9aa"),x=a.side.base||"#556";if(e)for(let A=0;A<4;A++){const w=r*(.15+A*.25)+h()*20,S=o*(.55+A*.08),C=50-A*6,M=46-A*5;l.fillStyle=bs(x,1.1),l.beginPath(),l.moveTo(w-M,S),l.lineTo(w,S-C),l.lineTo(w+M*.2,S-C+4),l.lineTo(w-M*.6,S+8),l.fill(),l.fillStyle=bs(x,.6),l.beginPath(),l.moveTo(w,S-C),l.lineTo(w+M,S),l.lineTo(w+M*.5,S+8),l.lineTo(w+M*.2,S-C+4),l.fill(),l.strokeStyle=a.trim,l.lineWidth=2,l.shadowColor=a.trim,l.shadowBlur=8,l.beginPath(),l.moveTo(w,S-C),l.lineTo(w+M*.2,S-C+4),l.stroke(),l.shadowBlur=0}else{const A=[];for(let w=0;w<9;w++){const S=1-w/9;A.push({x:r*.5+Math.sin(w*.9+h())*r*.32*S,y:o*.5+S*o*.32,s:12+S*42,d:S})}A.sort((w,S)=>w.d-S.d);for(const w of A){const S=w.s,C=w.x,M=w.y;l.fillStyle=bs(x,.75),l.fillRect(C-S,M,S*2,S*.5),l.fillStyle=bs(p,.95+w.d*.15),l.beginPath(),l.moveTo(C-S,M),l.lineTo(C-S*.7,M-S*.32),l.lineTo(C+S*.7,M-S*.32),l.lineTo(C+S,M),l.fill(),l.strokeStyle=a.trim,l.lineWidth=1.5,l.shadowColor=a.trim,l.shadowBlur=6,l.beginPath(),l.moveTo(C-S,M+2),l.lineTo(C+S,M+2),l.stroke(),l.shadowBlur=0}}const y=l.createRadialGradient(r/2,o/2,o*.3,r/2,o/2,r*.7);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(0,0,0,0.55)"),l.fillStyle=y,l.fillRect(0,0,r,o);const b=c.toDataURL("image/jpeg",.82);return to.set(n,b),b}const Ny=[["TWIRL","FLICK","ROLL"],["DOUBLE TWIRL","AERIAL FLIP","CYCLONE"],["TORNADO","SKY FLIP","HYPER SPIN","ZERO-G"]];function zy(i){return i<260?"#ffffff":i<400?"#7dffb0":i<600?"#36e2ff":i<850?"#9b7bff":i<1200?"#ff5ad8":"#ff9a2a"}class Fy{constructor(t,e){this.root=t,this.input=e,t.innerHTML=`
      <div class="hud-flash"></div>
      <div class="crosshair"></div>
      <div class="hud-tl"><div class="mapname"></div><div class="mode"></div></div>
      <div class="hud-tr"><div class="hud-cp"></div><div class="hud-fps"></div></div>
      <div class="hud-top">
        <div class="hud-timer ready">READY</div>
        <div class="hud-sub"><span class="target"></span></div>
        <div class="hud-split"></div>
      </div>
      <div class="hud-tip hidden"></div>
      <div class="hud-center-msg"></div>
      <div class="hud-trick"></div>
      <div class="hud-streak"></div>
      <div class="hud-speed">
        <div class="gain"></div>
        <div class="num">0</div>
        <div class="unit">U/S</div>
        <div class="speed-gauge"><i></i></div>
      </div>
      <div class="hud-keys">
        <div class="k arr al">&#9664;</div><div class="k kw">W</div><div class="k arr ar">&#9654;</div>
        <div class="k ka">A</div><div class="k ks">S</div><div class="k kd">D</div>
        <div class="k space">SPACE</div>
      </div>
      <div class="hud-stats">
        <div class="r"><span>JUMPS</span><b class="s-jumps">0</b></div>
        <div class="r"><span>SYNC</span><b class="s-sync">0%</b></div>
        <div class="r"><span>CHIPS</span><b class="s-coins">0</b></div>
        <div class="r s-core-row"><span>CORES</span><b class="s-cores">0/3</b></div>
      </div>`;const s=n=>t.querySelector(n);this.el={flash:s(".hud-flash"),cross:s(".crosshair"),mapname:s(".mapname"),mode:s(".mode"),cp:s(".hud-cp"),fps:s(".hud-fps"),timer:s(".hud-timer"),target:s(".target"),split:s(".hud-split"),tip:s(".hud-tip"),center:s(".hud-center-msg"),trick:s(".hud-trick"),streak:s(".hud-streak"),gain:s(".gain"),num:s(".hud-speed .num"),gauge:s(".speed-gauge i"),keys:s(".hud-keys"),kw:s(".kw"),ka:s(".ka"),ks:s(".ks"),kd:s(".kd"),space:s(".space"),al:s(".al"),ar:s(".ar"),jumps:s(".s-jumps"),sync:s(".s-sync"),coins:s(".s-coins"),cores:s(".s-cores"),coreRow:s(".s-core-row"),stats:s(".hud-stats")},this.last={},this.lastSpeedShown=-1,this.gainTimer=0,this.splitTimer=0,this.currentTip=null,this.applySettings()}applySettings(){const t=et.s;this.root.style.setProperty("--hud-scale",t.hudScale),this.el.keys.classList.toggle("hidden",!t.showKeys),this.el.fps.classList.toggle("hidden",!t.fpsCounter),this.renderCrosshair();const e=this.input.label.bind(this.input);this.el.kw.textContent=e("KeyW"),this.el.ka.textContent=e("KeyA"),this.el.ks.textContent=e("KeyS"),this.el.kd.textContent=e("KeyD")}renderCrosshair(){const t=et.s,e=t.crosshairColor,s="filter: drop-shadow(0 0 2px rgba(0,0,0,.9));";let n="";t.crosshair==="cross"?n=`<svg width="28" height="28" viewBox="0 0 28 28" style="${s}"><path d="M14 4v7M14 17v7M4 14h7M17 14h7" stroke="${e}" stroke-width="2.2"/></svg>`:t.crosshair==="dot"?n=`<svg width="10" height="10" style="${s}"><circle cx="5" cy="5" r="3" fill="${e}"/></svg>`:t.crosshair==="circle"&&(n=`<svg width="30" height="30" style="${s}"><circle cx="15" cy="15" r="9" stroke="${e}" stroke-width="2" fill="none"/><circle cx="15" cy="15" r="1.6" fill="${e}"/></svg>`),this.el.cross.innerHTML=n}setMap(t,e,s,n,a){this.el.mapname.textContent=t,this.el.mode.textContent=e,this.el.cp.innerHTML=s>0?Array.from({length:s},()=>"<i></i>").join(""):"",this.cpCount=s,this.el.coreRow.classList.toggle("hidden",!n),this.coreTotal=n,this.endless=a}setTarget(t){this.el.target.innerHTML=t||""}resetRun(){this.el.timer.textContent=this.endless?"0 m":"READY",this.el.timer.classList.toggle("ready",!this.endless),this.el.cp.querySelectorAll("i").forEach(t=>t.classList.remove("on")),this.el.split.classList.remove("show"),this.el.streak.classList.remove("show"),this.el.coins.textContent="0",this.last={}}onTimerStart(){this.el.timer.classList.remove("ready")}flash(t){const e=this.el.flash;e.style.transition="none",e.style.background=t,e.style.opacity="1",requestAnimationFrame(()=>{e.style.transition="opacity .5s",e.style.opacity="0"})}centerMsg(t,e="#3dff8b"){const s=this.el.center;s.textContent=t,s.style.color=e,s.style.textShadow=`0 0 20px ${e}`,s.classList.remove("show"),s.offsetWidth,s.classList.add("show")}checkpoint(t,e,s,n){const a=this.el.cp.querySelectorAll("i");for(let r=0;r<a.length;r++)a[r].classList.toggle("on",r<t);if(this.centerMsg(`CHECKPOINT ${t}/${e}`),s!=null){const r=this.el.split;if(n!=null){const o=s-n;r.textContent=`${o<=0?"−":"+"}${qe(Math.abs(o))}`,r.className="hud-split show "+(o<=0?"good":"bad")}else r.textContent=qe(s),r.className="hud-split show neutral";this.splitTimer=2.5}}coin(t){this.el.coins.textContent=t}core(t,e){this.el.cores.textContent=`${t}/${e}`,this.centerMsg("HIDDEN CORE FOUND!","#c77dff")}trick(t,e){const s=Ny[Re(t,0,2)],n=this.el.trick;n.textContent=s[Math.floor(Math.random()*s.length)]+(e>2?`  ×${e}`:""),n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}trickName(t,e=0){const s=this.el.trick;s.textContent=t+(e>2?`  ×${e}`:""),s.classList.remove("show"),s.offsetWidth,s.classList.add("show")}tip(t){const e=document.body.classList.contains("touch-mode")||this.input.touch&&this.input.touch.active||window.matchMedia&&matchMedia("(pointer: coarse)").matches,s=t?t.text+(e?"|t":""):null;if(s===this.currentTipKey)return;this.currentTipKey=s,this.currentTip=t;const n=this.el.tip;if(!t){n.classList.add("hidden");return}const a=o=>this.input.label(o),r=(e&&t.touch?t.touch:t.text).replace(/\{JUMP\}/g,'<span class="kbd">JUMP</span>').replace(/\{SPACE\}/g,'<span class="kbd">SPACE</span>').replace(/\{W\}/g,`<span class="kbd">${a("KeyW")}</span>`).replace(/\{A\}/g,`<span class="kbd">${a("KeyA")}</span>`).replace(/\{S\}/g,`<span class="kbd">${a("KeyS")}</span>`).replace(/\{D\}/g,`<span class="kbd">${a("KeyD")}</span>`);n.innerHTML=r,n.classList.remove("hidden")}update(t,e){var c;const s=t.player,n=t.run,a=this.el,r=Math.round(s.horizontalSpeed());if(r!==this.lastSpeedShown&&(a.num.textContent=r,a.num.style.color=zy(r),a.gauge.style.transform=`scaleX(${Re(r/1500,0,1).toFixed(3)})`,this.lastSpeedShown=r),t._lastHudJumps!==n.jumps){if(t._lastHudJumps!=null&&n.jumps>0&&this._prevJumpSpeed!=null){const l=Math.round(n.lastJumpSpeed-this._prevJumpSpeed);Math.abs(l)>=1&&(a.gain.textContent=(l>0?"+":"")+l,a.gain.className="gain "+(l>0?"up":"down"),this.gainTimer=1.2)}this._prevJumpSpeed=n.lastJumpSpeed,t._lastHudJumps=n.jumps}if(this.gainTimer>0&&(this.gainTimer-=e,this.gainTimer<=0&&(a.gain.textContent="")),this.splitTimer>0&&(this.splitTimer-=e,this.splitTimer<=0&&a.split.classList.remove("show")),t.endless){const l=t.endless.meters;this.last.m!==l&&(a.timer.textContent=`${l} m`,this.last.m=l)}else if(n.timer==="running"){const l=(t.tick-n.startTick)*10+t.acc*1e3;this.timerAcc=(this.timerAcc||0)+e,this.timerAcc>=.033&&(this.timerAcc=0,a.timer.textContent=qe(l))}else n.timer==="ready"&&this.last.timer!=="ready"&&(a.timer.textContent="READY",a.timer.classList.add("ready"));if(this.last.timer=n.timer,n.streak>=3){const l=`HOP STREAK ×${n.streak}`;this.last.streak!==n.streak&&(a.streak.textContent=l,a.streak.classList.add("show"),a.streak.classList.remove("bump"),a.streak.offsetWidth,a.streak.classList.add("bump"),this.last.streak=n.streak)}else this.last.streak&&(a.streak.classList.remove("show"),this.last.streak=0);this.last.jumps!==n.jumps&&(a.jumps.textContent=n.jumps,this.last.jumps=n.jumps);const o=n.turnTicks>30?Math.round(n.syncTicks/n.turnTicks*100):0;if(this.last.sync!==o&&(a.sync.textContent=o+"%",this.last.sync=o),et.s.showKeys){const l=this.input,h=l.moveAxes();a.kw.classList.toggle("on",h.forward>.3),a.ks.classList.toggle("on",h.forward<-.3),a.ka.classList.toggle("on",h.side<-.3),a.kd.classList.toggle("on",h.side>.3),a.space.classList.toggle("on",l.jumpHeld());const u=t.player.yaw-((c=this._lastYaw)!=null?c:t.player.yaw);this._lastYaw=t.player.yaw,a.al.classList.toggle("on",u>.002),a.ar.classList.toggle("on",u<-.002)}et.s.fpsCounter&&(a.fps.textContent=`${Math.round(t.fps)} FPS`)}}const ad=1.8;class Oy{constructor(t,e,s){this.root=t,this.input=e,this.ui=s,t.innerHTML=`
      <div class="zone-move"></div>
      <div class="zone-look"></div>
      <div class="stick"><i></i></div>
      <button class="tbtn jump" data-role="jump">JUMP</button>
      <button class="tbtn act slash" data-role="slash">SLASH</button>
      <button class="tbtn act stab" data-role="stab">STAB</button>
      <button class="tbtn act spin" data-role="spin">SPIN</button>
      <button class="tbtn small b-pause" data-role="pause">${tt.pause}</button>
      <button class="tbtn small b-restart" data-role="restart">${tt.refresh}</button>
      <button class="tbtn small b-cp" data-role="cp">${tt.flag}</button>
      <button class="tbtn small b-insp" data-role="inspect">${tt.eye}</button>`,this.stick=t.querySelector(".stick"),this.knob=t.querySelector(".stick i"),this.jumpBtn=t.querySelector(".jump"),this.fingers=new Map;const n={passive:!1};t.addEventListener("touchstart",a=>this.onStart(a),n),t.addEventListener("touchmove",a=>this.onMove(a),n),t.addEventListener("touchend",a=>this.onEnd(a),n),t.addEventListener("touchcancel",a=>this.onEnd(a),n),t.addEventListener("pointerdown",a=>{a.pointerType==="mouse"&&this.onStart(this.fakeTouch(a))}),window.addEventListener("pointermove",a=>{a.pointerType==="mouse"&&this.fingers.has("m")&&this.onMove(this.fakeTouch(a))}),window.addEventListener("pointerup",a=>{a.pointerType==="mouse"&&this.fingers.has("m")&&this.onEnd(this.fakeTouch(a))}),window.addEventListener("blur",()=>this.reset())}fakeTouch(t){return{preventDefault(){},changedTouches:[{identifier:"m",clientX:t.clientX,clientY:t.clientY,target:t.target}]}}roleFor(t){const e=t.closest&&t.closest("[data-role]");return e?{role:e.dataset.role,el:e}:t.closest&&t.closest(".zone-move")?{role:"move"}:{role:"look"}}onStart(t){t.preventDefault();const e=this.input.touch;e.active=!0;for(const s of t.changedTouches){const{role:n,el:a}=this.roleFor(s.target),r={role:n,el:a,x:s.clientX,y:s.clientY,ox:s.clientX,oy:s.clientY};switch(this.fingers.set(s.identifier,r),a&&a.classList.add("on"),n){case"move":this.stick.style.display="block",this.stick.style.left=s.clientX+"px",this.stick.style.top=s.clientY+"px",this.knob.style.transform="translate(-50%,-50%)";break;case"jump":e.jump=!0,e.jumpPressed=!0;break;case"slash":this.input.mousePressed.add(0);break;case"stab":this.input.mousePressed.add(2);break;case"spin":this.input.pressed.add("KeyQ");break;case"inspect":this.input.pressed.add("KeyF");break;case"cp":this.input.pressed.add("KeyC");break;case"restart":this.input.pressed.add("KeyR");break;case"pause":this.ui.pause();break}}}onMove(t){t.preventDefault();const e=this.input.touch;for(const s of t.changedTouches){const n=this.fingers.get(s.identifier);if(!n)continue;const a=s.clientX-n.x,r=s.clientY-n.y;if(n.x=s.clientX,n.y=s.clientY,n.role==="move"){let c=s.clientX-n.ox,l=s.clientY-n.oy;const h=Math.hypot(c,l);if(h>52*1.6){const m=(h-83.2)/h;n.ox+=c*m,n.oy+=l*m,this.stick.style.left=n.ox+"px",this.stick.style.top=n.oy+"px",c=s.clientX-n.ox,l=s.clientY-n.oy}const u=Math.hypot(c,l),f=8,d=u<f?0:Math.min(1,(u-f)/(52-f));e.moveX=u>0?c/u*d:0,e.moveY=u>0?l/u*d:0;const g=Math.min(1,52/Math.max(u,1));this.knob.style.transform=`translate(calc(-50% + ${c*g}px), calc(-50% + ${l*g}px))`}else(n.role==="look"||n.role==="jump")&&(e.lookDX+=a*ad,e.lookDY+=r*ad)}}onEnd(t){t.preventDefault();const e=this.input.touch;for(const s of t.changedTouches){const n=this.fingers.get(s.identifier);n&&(this.fingers.delete(s.identifier),n.el&&n.el.classList.remove("on"),n.role==="move"?(e.moveX=0,e.moveY=0,this.stick.style.display="none"):n.role==="jump"&&([...this.fingers.values()].some(a=>a.role==="jump")||(e.jump=!1)))}}show(t){this.root.classList.toggle("hidden",!t),document.body.classList.toggle("touch-mode",!!t),t||this.reset()}reset(){const t=this.input.touch;t.moveX=0,t.moveY=0,t.jump=!1,this.fingers.clear(),this.stick.style.display="none",this.root.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))}}const Je=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);let Gi=0;const Xn='<span class="key-ico"></span>';function Ao(i,t=++Gi){const e=qs[i]?qs[i].color:"#888";return`<svg viewBox="0 0 100 86" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="cb${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="#2a1a10"/></linearGradient>
    <linearGradient id="cl${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="${e}"/><stop offset="1" stop-color="#3a2410"/></linearGradient></defs>
    <path d="M10 40 L90 40 L86 80 Q50 86 14 80 Z" fill="url(#cb${t})" stroke="#1a0f08" stroke-width="2"/>
    <path d="M8 40 Q10 12 50 10 Q90 12 92 40 Z" fill="url(#cl${t})" stroke="#1a0f08" stroke-width="2"/>
    <rect x="44" y="34" width="12" height="18" rx="2" fill="#1a0f08"/><rect x="47" y="38" width="6" height="8" rx="1" fill="${e}"/>
    <path d="M22 14 L22 80 M78 14 L78 80" stroke="#1a0f08" stroke-width="4" opacity=".55"/>
  </svg>`}function cn(i){if(i<=0)return"READY";const t=Math.floor(i/36e5),e=Math.floor(i%36e5/6e4),s=Math.floor(i%6e4/1e3);return t?`${t}h ${e}m`:e?`${e}m ${s}s`:`${s}s`}function hn(i,t=""){return`<span class="price ${t}"><span class="coin-ico"></span>${_e(i)}</span>`}function By(i){const t=i.prototype;t.topbar=function(e=null,s=""){const n=et.data;Ot.ensure();const a=sa(n.level),r=Math.min(100,n.xp/xn(n.level)*100),o=Ot.pending(),c=pt.ensureMissions().list.filter(d=>!d.claimed&&d.progress>=d.target).length+(pt.canClaimStreak()?1:0),l=d=>d?`<span class="badge">${d>9?"9+":d}</span>`:"",h=this.navActive||"home",u=[["home","PLAY",tt.play],["shop","SHOP",tt.gift],["crates","CRATES",tt.crate],["loadout","LOADOUT",tt.knife],["pass","HOP PASS",tt.star],["missions","MISSIONS",tt.list]],f={shop:Ot.deals().featured&&!Ot.deals().featured.bought?"!":0,crates:(o.freeCrate?1:0)+o.tokens,pass:o.pass,missions:c};return`
      <div class="topbar">
        ${e?`<button class="btn ghost small back-btn" data-back="${e}">${tt.back} BACK</button>${s?`<div class="page-title title-sm">${s}</div>`:""}`:'<div class="logo brand"><span class="l1">BUNNY HOP</span></div>'}
        <nav class="mainnav">${u.map(([d,g,m])=>`<button class="navbtn ${h===d?"on":""}" data-nav="${d}">${m}<span>${g}</span>${f[d]?l(f[d]):""}</button>`).join("")}</nav>
        <div class="spacer"></div>
        <div class="wallet">
          <button class="chip coins-chip" data-nav="shop" title="Credits"><span class="coin-ico"></span><b class="coin-val">${_e(n.coins)}</b><i class="plus">+</i></button>
          <button class="chip keys-chip" data-nav="packs" title="Keys">${Xn}<b class="key-val">${Ot.keys}</b><i class="plus">+</i></button>
        </div>
        <div class="profile" title="${a.name}">
          <div class="rank-emblem" style="--rc:${a.color}"><span>${n.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${a.color}">${a.name}</div><div class="xpbar"><i style="width:${r}%"></i></div></div>
        </div>
        <button class="icon-btn b-settings" title="Settings">${tt.gear}</button>
      </div>`},t.refreshTopbar=function(){const e=this.q(".topbar")||this.q(".h4-top");if(!e)return;const s=et.data,n=e.querySelector(".coin-val");n&&(n.textContent=_e(s.coins));const a=e.querySelector(".key-val");a&&(a.textContent=Ot.keys);const r=sa(s.level),o=e.querySelector(".rank-emblem");o&&(o.style.setProperty("--rc",r.color),o.querySelector("span").textContent=s.level);const c=e.querySelector(".xpbar i");c&&(c.style.width=Math.min(100,s.xp/xn(s.level)*100)+"%")},t.bindTopbar=function(){this.on(".b-settings","click",()=>this.showSettings(this.screen)),this.on("[data-back]","click",e=>{ot.uiBack(),e.currentTarget.dataset.back==="pause"?this.showPause():this.showMenu()}),this.on("[data-nav]","click",e=>this.go(e.currentTarget.dataset.nav))},t.go=function(e){e==="home"?this.showMenu():e==="shop"?this.showShop("featured"):e==="packs"?this.showShop("packs"):e==="crates"?this.showCrates():e==="loadout"?this.showLoadout():e==="pass"?this.showPass():e==="missions"&&this.showMissions()},t.menuMaps=function(){return[...gs,...si]},t.menuMapId=function(){const e=this.menuMaps(),s=et.data.menuMap;return s&&e.some(a=>a.id===s)?s:(this.nextCampaignMap()||e[e.length-1]||gs[0]).id},t.showMenu=function(){document.body.classList.remove("in-game"),this.screen="menu",this.navActive="home",this.hudRoot.classList.add("hidden"),this.touch.show(!1);const e=this.game,s=this.menuMapId();(e.state!=="menu"||!e.data||e.data.id!==s)&&(e.state!=="menu"&&e.toMenu(),e.setupMenuScene(s)),e.showViewmodelInMenu=!0,e.viewmodel.showcaseHand=!1,e.viewmodel.setShowcase(!1),this.restoreEquip();const n=et.data;Ot.ensure();const r=Ot.deals().featured,o=ae(r.item),c=Ot.chests(),l=Ot.pending(),u=pt.ensureMissions().list.filter(L=>!L.claimed&&L.progress>=L.target).length+(pt.canClaimStreak()?1:0),f=sa(n.level),d=Math.min(100,n.xp/xn(n.level)*100),g=this.menuMaps(),m=lo(s)||gs[0],v=!!m.surf,p=m.style&&Le[m.style].name||(_n[m.style?Le[m.style].base:m.theme]||{}).name||"",x=v?{name:"SURF",color:"#2f7bff",id:"S"}:un[m.tier-1],y=n.maps[m.id]||{},b=Math.min(3,y.medal||0),A=g.findIndex(L=>L.id===m.id),w=!n.tutorialDone,S=L=>L?`<span class="h4-badge">${L>9?"9+":L}</span>`:"",C=!this._menuQuiet;this._menuQuiet=!1,this.html(`
      <div class="screen home home4 ${C?"intro":""}">
        <div class="h4-shade"></div>
        <header class="h4-top">
          <div class="h4-logo"><span class="a">BUNNY</span><span class="b">HOP</span><i class="hopdot"></i></div>
          <div class="spacer"></div>
          <button class="h4-pill coins-chip" data-nav="shop"><span class="coin-ico"></span><b class="coin-val">${_e(n.coins)}</b><i>+</i></button>
          <button class="h4-pill keys-chip" data-nav="packs">${Xn}<b class="key-val">${Ot.keys}</b><i>+</i></button>
          <div class="h4-level" title="${f.name}"><b>${n.level}</b><span><em style="color:${f.color}">${f.name}</em><i><u style="width:${d}%"></u></i></span></div>
          <button class="h4-icon b-settings" title="Settings">${tt.gear}</button>
        </header>

        <section class="h4-map h4-tilt">
          ${w?`
            <div class="h4-tier" style="--tc:#2bb673">FIRST TIME?</div>
            <div class="h4-name solo">TRAINING</div>
            <div class="h4-info">Learn to bunny hop in about 2 minutes</div>
            <div class="h4-playwrap"><button class="h4-play b-play"><i class="stripes"></i><i class="shine"></i>${tt.play}<span>START</span></button></div>
            <div class="h4-subs"><button class="h4-sub b-maps">${tt.grid}MAPS</button><button class="h4-sub b-skip">SKIP</button></div>
          `:`
            <div class="h4-tier" style="--tc:${x.color}">${v?"SURF":`TIER ${x.id} · ${x.name}`}</div>
            <div class="h4-switch">
              <button class="h4-arrow b-prev" ${g.length<2?"disabled":""} aria-label="Previous map">${tt.back}</button>
              <div class="h4-name"><span class="${m.name.length>14?"xlong":m.name.length>10?"long":""}">${Je(m.name)}</span><small>MAP ${A+1} / ${g.length}${p?" · "+Je(p.toUpperCase()):""}</small></div>
              <button class="h4-arrow next b-next" ${g.length<2?"disabled":""} aria-label="Next map">${tt.back}</button>
            </div>
            <div class="h4-info"><span class="h4-stars">${"★".repeat(b)}<em>${"★".repeat(3-b)}</em></span><span>${y.best?"BEST "+qe(y.best):"NOT CLEARED YET"}</span></div>
            <div class="h4-playwrap"><button class="h4-play b-play"><i class="stripes"></i><i class="shine"></i>${tt.play}<span>PLAY</span></button></div>
            <div class="h4-subs">
              <button class="h4-sub b-maps">${tt.grid}ALL MAPS</button>
              <button class="h4-sub b-daily">${tt.calendar}DAILY</button>
              <button class="h4-sub b-endless">${tt.infinity}ENDLESS</button>
            </div>`}
        </section>

        <section class="h4-right">
          <button class="h4-card h4-deal h4-tilt b-deal" style="--rc:${o.rarity.color}">
            <div class="h4-cap"><b>HOT DEAL</b><span class="timer rot" data-until="${Date.now()+Ot.msToRotation()}">${cn(Ot.msToRotation())}</span></div>
            <div class="art"><i class="rays"></i><i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i>${$s.wrap(r.item,Jn(o.weapon,Zn(o.skin),++Gi))}${r.bought?"":`<span class="h4-off">-${r.off}%</span>`}</div>
            <div class="row">
              <div><div class="rar" style="color:${o.rarity.color}">${o.rarity.name}</div><div class="nm">${Je(o.skinName)}</div><div class="wp">${Je(o.weaponName)}</div></div>
              <div class="pr">${r.bought?'<b class="owned">OWNED</b>':`<s>${_e(r.base)}</s>${hn(r.price)}`}</div>
            </div>
          </button>
          <div class="h4-card h4-chests h4-tilt">
            <div class="h4-cap"><b>CHESTS</b><span>${c.some(Boolean)?"":"Win runs to earn"}</span></div>
            <div class="chest-row">${c.map((L,O)=>this.chestSlot(L,O)).join("")}</div>
          </div>
        </section>

        <div class="h4-speedo"><div class="lbl"><i class="rec"></i>LIVE DEMO RUN</div><b class="v">0</b><small>U/S</small><div class="bar"><i></i></div></div>
        <nav class="h4-dock">
          <button class="h4-dbtn b-loadout" style="--dc:#7c5cff"><span class="ic">${tt.knife}</span><span>LOADOUT</span></button>
          <button class="h4-dbtn b-shop" style="--dc:#ff8a1f"><span class="ic">${tt.gift}</span><span>SHOP</span>${S(r.bought?0:1)}</button>
          <button class="h4-dbtn b-crates" style="--dc:#2bb673"><span class="ic">${tt.crate}</span><span>CRATES</span>${S((l.freeCrate?1:0)+l.tokens)}</button>
          <button class="h4-dbtn b-pass" style="--dc:#2f7bff"><span class="ic">${tt.star}</span><span>HOP PASS</span>${S(l.pass)}</button>
          <button class="h4-dbtn b-missions" style="--dc:#ff4d6d"><span class="ic">${tt.list}</span><span>MISSIONS</span>${S(u)}</button>
        </nav>
      </div>`),this.on("[data-nav]","click",L=>this.go(L.currentTarget.dataset.nav)),this.on(".b-settings","click",()=>this.showSettings("menu"));const M=L=>{if(g.length<2)return;const O=(A+L+g.length)%g.length;et.data.menuMap=g[O].id,et.save(),ot.uiClick&&ot.uiClick(),this.root.querySelector(".home4").classList.add("swap"),this._menuQuiet=!0,setTimeout(()=>this.showMenu(),120)};this.on(".b-prev","click",()=>M(-1)),this.on(".b-next","click",()=>M(1)),this.on(".b-play","click",()=>{w?this.startMode({type:"tutorial",id:"tutorial"}):this.startMode({type:v?"surf":"campaign",id:m.id})}),this.on(".b-skip","click",()=>{et.data.tutorialDone=!0,et.save(!0),this.showMenu()}),this.on(".b-maps","click",()=>this.showMaps(v?"surf":"campaign")),this.on(".b-daily","click",()=>this.startMode({type:"daily",id:"daily"})),this.on(".b-endless","click",()=>this.startMode({type:"endless",id:"endless"})),this.on(".b-loadout","click",()=>this.showLoadout()),this.on(".b-shop","click",()=>this.showShop("featured")),this.on(".b-crates","click",()=>this.showCrates()),this.on(".b-pass","click",()=>this.showPass()),this.on(".b-missions","click",()=>this.showMissions()),this.on(".b-deal","click",()=>this.showShop("featured")),this.bindChests(),this.startTimers();const _=this.root.querySelector(".h4-speedo .v"),k=this.root.querySelector(".h4-speedo .bar i");cancelAnimationFrame(this._speedoRaf);const z=()=>{if(this.screen!=="menu"||!_||!_.isConnected)return;const L=e.demo?Math.round(e.demo.speed):0;_.textContent=L,_.style.color=L>750?"#ffb02e":L>520?"#ffd94a":"#fff",k.style.width=Math.min(100,L/9)+"%",this._speedoRaf=requestAnimationFrame(z)};z();for(const L of this.root.querySelectorAll(".h4-tilt"))L.addEventListener("pointermove",O=>{if(O.pointerType!=="mouse")return;const V=L.getBoundingClientRect();L.style.setProperty("--ry",(((O.clientX-V.left)/V.width-.5)*9).toFixed(2)+"deg"),L.style.setProperty("--rx",(-((O.clientY-V.top)/V.height-.5)*9).toFixed(2)+"deg")}),L.addEventListener("pointerleave",()=>{L.style.setProperty("--ry","0deg"),L.style.setProperty("--rx","0deg")})},t.compact=function(){return document.body.classList.contains("compact")},t.chestSlot=function(e,s){if(!e)return'<div class="chest-slot empty"><span>EMPTY</span></div>';const n=qs[e.type],a=e.state==="unlocking"?e.unlockAt-Date.now():0,r=e.state==="ready"?"OPEN":e.state==="unlocking"?cn(a):"TAP TO UNLOCK";return`<button class="chest-slot ${e.state}" data-chest="${s}" style="--cc:${n.color}">
      <div class="chest-art">${Ao(e.type)}</div>
      <div class="chest-lbl" ${e.state==="unlocking"?`data-until="${e.unlockAt}"`:""}>${r}</div>
    </button>`},t.bindChests=function(){this.on("[data-chest]","click",e=>this.chestModal(+e.currentTarget.dataset.chest))},t.startTimers=function(){clearInterval(this._timer),this._timer=setInterval(()=>{if(this.root.isConnected)for(const e of this.root.querySelectorAll("[data-until]")){const s=+e.dataset.until-Date.now();if(e.textContent=cn(s),s<=0&&(e.classList.contains("chest-lbl")||e.classList.contains("rot"))){this.refreshScreen();return}}},1e3)},t.refreshScreen=function(){this.screen==="menu"?this.showMenu():this.screen==="shop"&&this.showShop(this.shopTab)},t.chestModal=function(e){const s=Ot.chests()[e];if(!s)return;const n=qs[s.type],a=Ot.chests().some(d=>d&&d.state==="unlocking"),r=document.createElement("div");r.className="modal-wrap";const o=Ot.skipCost(e);r.innerHTML=`
      <div class="modal panel chest-modal" style="--cc:${n.color}">
        <div class="chest-big">${Ao(s.type)}</div>
        <h2 style="color:${n.color}">${n.name.toUpperCase()}</h2>
        <div class="chest-odds">
          <span><span class="coin-ico"></span>${n.credits[0]}–${n.credits[1]}</span>
          <span>${Xn}${n.keys[0]}–${n.keys[1]}</span>
          ${n.crate?`<span>${tt.crate} ${Math.round(n.crate*100)}% crate</span>`:""}
          <span>${tt.knife} ${Math.round(n.skin*100)}% skin</span>
        </div>
        <div class="actions">
          ${s.state==="ready"?'<button class="btn gold big b-open">OPEN CHEST</button>':""}
          ${s.state==="locked"&&!a?`<button class="btn primary b-start">START UNLOCK · ${cn(n.time)}</button>`:""}
          ${s.state==="locked"&&a?'<div class="muted">Another chest is unlocking. Open it first or skip with keys.</div>':""}
          ${s.state!=="ready"?`<button class="btn gold b-skip" ${Ot.keys>=o?"":"disabled"}>OPEN NOW · ${o} ${Xn}</button>`:""}
          <button class="btn ghost b-close">CLOSE</button>
        </div>
      </div>`,document.getElementById("overlay").appendChild(r),$s.hydrate(r);const c=()=>r.remove();r.querySelector(".b-close").addEventListener("click",c);const l=d=>{const g=Ot.openChest(e,d);if(c(),!g){ot.error();return}ot.coinsBurst(),this.rewardModal(`${n.name.toUpperCase()} OPENED`,g,n.color)},h=r.querySelector(".b-open");h&&h.addEventListener("click",()=>l(!1));const u=r.querySelector(".b-skip");u&&u.addEventListener("click",()=>l(!0));const f=r.querySelector(".b-start");f&&f.addEventListener("click",()=>{Ot.startUnlock(e),ot.uiClick(),c(),this.refreshScreen()})},t.rewardModal=function(e,s,n="#ffcc33"){const a=(s.items||[]).filter(Boolean),r=document.createElement("div");r.className="modal-wrap reward-wrap";const o=a.reduce((u,f)=>Math.max(u,ae(f.item).rarityIndex),-1),c=o>=0?bn[o].color:n;r.innerHTML=`
      <div class="reveal" style="--rc:${c}">
        <div class="rays"></div>
        <h2 style="color:${n};text-shadow:0 0 26px ${n}">${e}</h2>
        <div class="reward-grid">
          ${s.credits?`<div class="rw-card"><span class="coin-ico big"></span><b>+${_e(s.credits)}</b><small>CREDITS</small></div>`:""}
          ${s.keys?`<div class="rw-card"><span class="key-ico big"></span><b>+${s.keys}</b><small>KEYS</small></div>`:""}
          ${Object.entries(s.tokens||{}).map(([u,f])=>`<div class="rw-card">${qa(wi.find(d=>d.id===u).color,"rt"+ ++Gi)}<b>+${f}</b><small>${Je(wi.find(d=>d.id===u).name.toUpperCase())}</small></div>`).join("")}
          ${a.map(u=>this.itemCard(u,{noEq:!0})).join("")}
        </div>
        <div class="actions" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          ${a.length===1?'<button class="btn primary b-eq">EQUIP</button>':""}
          <button class="btn gold b-collect">COLLECT</button>
        </div>
      </div>`,document.getElementById("overlay").appendChild(r),$s.hydrate(r),ot.reveal(Math.max(2,o)),o>=4&&ue.happytime(),a.length===1&&(this.game.showViewmodelInMenu=!0,this.previewItem(a[0].item));const l=()=>{r.remove(),this._equipKey=null,this.restoreEquip(),this.refreshScreen(),this.refreshTopbar()};r.querySelector(".b-collect").addEventListener("click",()=>{ot.coinsBurst(),l()});const h=r.querySelector(".b-eq");h&&h.addEventListener("click",()=>{pt.equip(a[0].uid),this.toast("Equipped!","good",tt.check),l()})},t.confirmBuy=function(e,s,n){if(!e.dataset.armed){e.dataset.armed="1";const a=e.innerHTML;e.innerHTML=`CONFIRM ${s}`,e.classList.add("armed"),setTimeout(()=>{e.isConnected&&e.dataset.armed&&(delete e.dataset.armed,e.innerHTML=a,e.classList.remove("armed"))},3e3),ot.uiClick();return}delete e.dataset.armed,n()},t.showShop=function(e="featured"){this.screen="shop",this.navActive="shop",this.shopTab=e,this.game.showViewmodelInMenu=!1;const s=Ot.deals(),n=[["featured","FEATURED"],["deals","DEALS"],["skins","ITEM SHOP"],["packs","KEYS & PACKS"]];let a="";e==="featured"?a=this.shopFeatured(s):e==="deals"?a=this.shopDeals(s):e==="skins"?a=this.shopSkins():a=this.shopPacks(),this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head">
            <div class="tabs">${n.map(([r,o])=>`<button class="tab ${r===e?"active":""}" data-stab="${r}">${o}</button>`).join("")}</div>
            <div style="flex:1"></div>
            <span class="muted small">New stock in <b class="timer rot" data-until="${Date.now()+Ot.msToRotation()}">${cn(Ot.msToRotation())}</b></span>
          </div>
          <div class="scroll shop-body" style="flex:1">${a}</div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-stab]","click",r=>this.showShop(r.currentTarget.dataset.stab)),this.on("[data-buydeal]","click",r=>{const o=r.currentTarget.dataset.buydeal,c=o==="featured"?s.featured:s.deals[+o];this.confirmBuy(r.currentTarget,_e(c.price),()=>{const l=Ot.buyDeal(o==="featured"?"featured":+o);if(!l){ot.error(),this.toast("Not enough credits — finish runs and open chests to earn more","info");return}ot.gem(),this.rewardModal("PURCHASED",{items:[l]})})}),this.on("[data-buyskin]","click",r=>{const o=r.currentTarget.dataset.buyskin;this.confirmBuy(r.currentTarget,_e(Ot.priceOf(o)),()=>{const c=Ot.buySkin(o);if(!c){ot.error(),this.toast("Not enough credits","info");return}ot.gem(),this.rewardModal("PURCHASED",{items:[c]})})}),this.on("[data-bundle]","click",r=>{const o=Kn.find(c=>c.id===r.currentTarget.dataset.bundle);this.confirmBuy(r.currentTarget,_e(o.price),()=>{const c=Ot.buyBundle(o.id);if(!c){ot.error(),this.toast("Not enough credits","info");return}ot.gem(),this.rewardModal(o.name.toUpperCase(),c,o.color)})}),this.on("[data-knife]","click",r=>{this.shopKnife=r.currentTarget.dataset.knife,this.showShop("skins")}),this.on(".b-refresh","click",r=>{this.confirmBuy(r.currentTarget,_e(Ot.refreshCost()),()=>{Ot.refreshDeals()?(ot.purchase(),this.showShop("deals")):(ot.error(),this.toast("Not enough credits","info"))})}),this.on("[data-preview]","click",r=>{const o=r.currentTarget.dataset.preview;this.previewModal(o)}),this.startTimers()},t.dealCard=function(e,s,n=!1){const a=ae(e.item);return`<div class="shop-card ${n?"big":""} ${a.rarity.id}" style="--rc:${a.rarity.color}">
      <button class="shop-art" data-preview="${e.item}">${$s.wrap(e.item,Jn(a.weapon,Zn(a.skin),++Gi))}<span class="off">-${e.off}%</span>${ai[a.skin].fx?'<span class="fx-tag">ANIMATED</span>':""}</button>
      <div class="shop-info"><div class="rar" style="color:${a.rarity.color}">${a.rarity.name}</div><div class="nm">${Je(a.skinName)}</div><div class="wp">${Je(a.weaponName)}</div></div>
      <div class="shop-buy">${e.bought?'<b class="owned">OWNED</b>':`<s>${_e(e.base)}</s><button class="btn gold small" data-buydeal="${s}">${hn(e.price)}</button>`}</div>
    </div>`},t.shopFeatured=function(e){const s=Kn.find(r=>r.id==="starter"),n=e.featured,a=ae(n.item);return`
      <div class="featured-grid">
        <div class="hero-offer" style="--rc:${a.rarity.color}">
          <div class="hero-label">HOT DEAL · SIGNATURE FINISH · ROTATES EVERY 4H</div>
          <button class="hero-art" data-preview="${n.item}">${$s.wrap(n.item,Jn(a.weapon,Zn(a.skin),++Gi))}<span class="off big">-${n.off}%</span></button>
          <div class="hero-meta"><div><div class="rar" style="color:${a.rarity.color}">${a.rarity.name} · ANIMATED · AURA</div><h3>${Je(a.skinName)}</h3><div class="wp">${Je(a.weaponName)}</div></div>
          <div class="hero-buy">${n.bought?'<b class="owned">OWNED</b>':`<s>${_e(n.base)}</s><button class="btn gold big" data-buydeal="featured">${hn(n.price)}</button>`}</div></div>
        </div>
        <div class="side-offers">
          ${Ot.bundleAvailable(s)?this.bundleCard(s):this.bundleCard(Kn.find(r=>r.id==="apex3"))}
          ${this.bundleCard(Kn.find(r=>r.id==="keys15"))}
        </div>
      </div>
      <h3 class="section-title">IN THE SHOP NOW <span class="muted small">rotates every 4 hours</span></h3>
      <div class="shop-grid">${e.stock.slice(0,5).map(r=>this.skinCard(r)).join("")}</div>
      <h3 class="section-title">DEALS</h3>
      <div class="shop-grid">${e.deals.map((r,o)=>this.dealCard(r,o)).join("")}</div>`},t.shopDeals=function(e){return`<div class="shop-grid wide">${this.dealCard(e.featured,"featured",!0)}${e.deals.map((s,n)=>this.dealCard(s,n,!0)).join("")}</div>
      <div class="refresh-row"><button class="btn b-refresh">${tt.refresh} NEW DEALS · ${hn(Ot.refreshCost())}</button><span class="muted small">Deals also refresh every day at midnight.</span></div>`},t.skinCard=function(e){const s=ae(e),n=Ot.owns(e);return`<div class="shop-card ${s.rarity.id}" style="--rc:${s.rarity.color}">
      <button class="shop-art" data-preview="${e}">${$s.wrap(e,Jn(s.weapon,Zn(s.skin),++Gi))}${ai[s.skin].fx?'<span class="fx-tag">ANIMATED</span>':""}</button>
      <div class="shop-info"><div class="rar" style="color:${s.rarity.color}">${s.rarity.name}</div><div class="nm">${Je(s.skinName)}</div><div class="wp">${Je(s.weaponName)}</div></div>
      <div class="shop-buy">${n?'<b class="owned">OWNED</b>':`<button class="btn small ${s.rarityIndex>=4?"gold":""}" data-buyskin="${e}">${hn(Cd[s.rarity.id])}</button>`}</div>
    </div>`},t.shopSkins=function(){const e=Ot.deals();return`<h3 class="section-title">ITEM SHOP <span class="muted small">new stock in <b class="timer rot" data-until="${Date.now()+Ot.msToRotation()}">${cn(Ot.msToRotation())}</b> · every skin can also drop from crates</span></h3>
      <div class="shop-grid wide">${e.stock.map(s=>this.skinCard(s)).join("")}</div>`},t.bundleCard=function(e){const s=Ot.bundleAvailable(e),n=Math.round((1-e.price/e.value)*100),a=e.contents,r=[a.keys?`<span class="bi">${Xn}×${a.keys}</span>`:"",...Object.entries(a.tokens||{}).map(([o,c])=>`<span class="bi">${qa(wi.find(l=>l.id===o).color,"bc"+ ++Gi)}×${c}</span>`),a.skinMin?`<span class="bi">${tt.knife} ${a.skinMin.toUpperCase()}+</span>`:""].join("");return`<div class="bundle-card" style="--bc:${e.color}">
      ${e.tag?`<span class="bundle-tag">${e.tag}</span>`:""}
      <h3>${Je(e.name)}</h3>
      <div class="bundle-icons">${r}</div>
      <p>${Je(e.desc)}</p>
      <div class="bundle-buy">${n>0?`<span class="save">SAVE ${n}%</span>`:""}${s?`<button class="btn gold" data-bundle="${e.id}">${hn(e.price)}</button>`:'<b class="owned">PURCHASED</b>'}</div>
    </div>`},t.shopPacks=function(){return`<div class="bundle-grid">${Kn.map(e=>this.bundleCard(e)).join("")}</div>`},t.previewModal=function(e){const s=ae(e),n=this.screen;this.game.showViewmodelInMenu=!0,this.game.viewmodel.setShowcase(!0),this.game.viewmodel.showcaseHand=s.slot==="gloves",this.game.viewmodel.showNdc.set(.18,.1),this.previewItem(e);const a=document.createElement("div");a.className="preview-wrap",a.innerHTML=`<div class="preview-panel" style="--rc:${s.rarity.color}">
      <div class="rar" style="color:${s.rarity.color}">${s.rarity.name}${ai[s.skin].fx?" · ANIMATED":""}${ai[s.skin].aura?" · AURA":""}</div>
      <h2>${Je(s.skinName)}</h2><div class="wp">${Je(s.weaponName)}</div>
      <div class="actions"><button class="btn b-spin">${tt.refresh} SPIN</button><button class="btn b-insp">${tt.eye} INSPECT</button><button class="btn ghost b-back">${tt.back} BACK</button></div>
    </div>`,document.getElementById("overlay").appendChild(a),$s.hydrate(a),this.root.classList.add("dimmed"),a.querySelector(".b-spin").addEventListener("click",()=>{this.game.viewmodel.spin(),ot.trick(1)}),a.querySelector(".b-insp").addEventListener("click",()=>{this.game.viewmodel.inspect(),ot.drawSound()}),a.querySelector(".b-back").addEventListener("click",()=>{a.remove(),this.root.classList.remove("dimmed"),this._equipKey=null,this.restoreEquip(),this.game.showViewmodelInMenu=n==="menu",this.game.viewmodel.showcaseHand=!1,n==="menu"&&this.game.viewmodel.setShowcase(!1)})},t.showPass=function(){this.screen="pass",this.navActive="pass",this.game.showViewmodelInMenu=!1;const e=Ot.passTier(),s=Ot.ensure(),n=[];for(let c=1;c<=Ot.PASS_TIERS;c++){const l=Ot.passReward(c),h=s.pass.claimed[c],u=c<=e;let f="";if(l.kind==="credits")f='<span class="coin-ico big"></span>';else if(l.kind==="keys")f='<span class="key-ico big"></span>';else if(l.kind==="token")f=qa(wi.find(g=>g.id===l.crate).color,"pt"+c);else{const g=ae(l.item);f=$s.wrap(l.item,Jn(g.weapon,Zn(g.skin),++Gi))}const d=l.kind==="item"?ae(l.item).rarity.color:l.kind==="token"?"#38bdf8":l.kind==="keys"?"#ffcc33":"#9aa7b4";n.push(`<div class="pass-card ${u?"unlocked":""} ${h?"claimed":""} ${l.kind==="item"?"big":""}" style="--rc:${d}">
        <div class="pt">${c}</div><div class="pa">${f}</div><div class="pl">${Je(l.label)}</div>
        ${h?`<div class="pc">${tt.check}</div>`:u?`<button class="btn gold small" data-claim="${c}">CLAIM</button>`:`<div class="plock">${tt.lock}</div>`}
      </div>`)}this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="pass-head">
            <div><div class="tagline">SEASON 1 · VELOCITY</div><h2>HOP PASS</h2><div class="muted">Earn pass XP from every run. Every tier gives a free reward; tiers 10, 20, 30 and 40 unlock signature knives.</div></div>
            <div class="pass-progress"><div class="pass-ring big" style="--p:${Ot.passProgress()*100}%"><span>${e}</span></div><div><b>TIER ${e} / ${Ot.PASS_TIERS}</b><div class="muted small">${Math.round(Ot.passProgress()*Ot.PASS_XP)} / ${Ot.PASS_XP} XP to next tier</div>
            ${Ot.passClaimable()>1?'<button class="btn gold small b-claimall">CLAIM ALL</button>':""}</div></div>
          </div>
          <div class="pass-track scroll-x">${n.join("")}</div>
        </div>
      </div>`),this.bindTopbar();const a=c=>{const l=Ot.claimPass(c);return l||null};this.on("[data-claim]","click",c=>{const l=a(+c.currentTarget.dataset.claim);l&&(ot.gem(),l.kind==="item"?this.rewardModal("PASS REWARD",{items:[l.entry]}):this.rewardModal("PASS REWARD",l.kind==="credits"?{credits:l.n}:l.kind==="keys"?{keys:l.n}:{tokens:{[l.crate]:l.n}}),this.showPass())}),this.on(".b-claimall","click",()=>{const c={credits:0,keys:0,tokens:{},items:[]};for(let l=1;l<=e;l++){const h=a(l);h&&(h.kind==="credits"?c.credits+=h.n:h.kind==="keys"?c.keys+=h.n:h.kind==="token"?c.tokens[h.crate]=(c.tokens[h.crate]||0)+h.n:c.items.push(h.entry))}ot.gem(),this.showPass(),this.rewardModal("PASS REWARDS",c)});const r=this.q(".pass-track"),o=r&&r.children[Math.max(0,e-2)];o&&(r.scrollLeft=o.offsetLeft-20)},t.showPause=function(){this.screen="pause";const e=this.game,s=e.run,n=e.data,a=s.timer==="running"?qe((e.tick-s.startTick)*10):"--:--.---",r=u=>this.input.label(u),o=n.checkpoints?n.checkpoints.length-1:0,c=n.medals,l=et.data.maps[n.id],h={campaign:"CAMPAIGN",surf:"SURF",tutorial:"TRAINING",daily:"DAILY RUN",endless:"ENDLESS"}[(this.currentMode||{}).type]||"";this.html(`
      <div class="pause-screen">
        <section class="pause-left">
          <div class="pause-map">${Je(h)} <b>${Je(n.name)}</b></div>
          <div class="pause-title">PAUSED</div>
          <div class="pause-actions">
            <button class="btn primary b-resume"><span>${tt.play} RESUME</span>${this.touchMode?"":'<span class="kbd">CLICK</span>'}</button>
            <button class="btn b-restart"><span>${tt.refresh} RESTART RUN</span>${this.touchMode?"":`<span class="kbd">${r("KeyR")}</span>`}</button>
            ${s.cp>0&&!e.endless?`<button class="btn b-cp"><span>${tt.flag} LAST CHECKPOINT</span>${this.touchMode?"":`<span class="kbd">${r("KeyC")}</span>`}</button>`:""}
            <button class="btn b-set"><span>${tt.gear} SETTINGS</span></button>
            <button class="btn ghost b-quit"><span>${tt.home} EXIT TO LOBBY</span></button>
          </div>
        </section>
        <section class="pause-right">
          <div class="panel pause-card">
            <h4>CURRENT RUN</h4>
            <div class="pause-stats">
              <div class="stat"><div class="k">${e.endless?"Distance":"Time"}</div><div class="v">${e.endless?e.endless.meters+" m":a}</div></div>
              <div class="stat"><div class="k">Top speed</div><div class="v">${Math.round(s.maxSpeed)}</div></div>
              <div class="stat"><div class="k">Jumps</div><div class="v">${s.jumps}</div></div>
              <div class="stat"><div class="k">Checkpoint</div><div class="v">${s.cp} / ${Math.max(0,o)}</div></div>
              <div class="stat"><div class="k">Best streak</div><div class="v">${s.bestStreak}</div></div>
              <div class="stat"><div class="k">Chips</div><div class="v">${s.coins}</div></div>
            </div>
            ${c?`<div class="pause-medals">${[1,2,3,4].map(u=>`<span class="medal-target"><span class="medal m${u}"></span>${qe(c[["","bronze","silver","gold","author"][u]])}</span>`).join("")}</div>`:""}
            ${l&&l.best!=null?`<div class="muted small" style="margin-top:8px">PERSONAL BEST <b style="color:#fff">${qe(l.best)}</b></div>`:""}
          </div>
          <div class="panel pause-card">
            <h4>CONTROLS</h4>
            ${this.touchMode?`<div class="pause-keys">
              <span><span class="kbd">LEFT</span></span><span>Drag to move · steer while in the air</span>
              <span><span class="kbd">JUMP</span></span><span>Hold to bunny hop · drag it to look</span>
              <span><span class="kbd">RIGHT</span></span><span>Drag to look around</span>
              <span><span class="kbd">SLASH</span> <span class="kbd">STAB</span> <span class="kbd">SPIN</span></span><span>Knife combat and routines</span>
            </div>`:`<div class="pause-keys">
              <span><span class="kbd">${r("KeyW")}</span><span class="kbd">${r("KeyA")}</span><span class="kbd">${r("KeyS")}</span><span class="kbd">${r("KeyD")}</span></span><span>Move · air strafe with ${r("KeyA")}/${r("KeyD")} + mouse</span>
              <span><span class="kbd">SPACE</span></span><span>Hold to bunny hop</span>
              <span><span class="kbd">LMB</span> <span class="kbd">RMB</span></span><span>Slash combo · lunge stab</span>
              <span><span class="kbd">Q</span> <span class="kbd">F</span></span><span>Knife routine · inspect</span>`}
            </div>
          </div>
        </section>
      </div>`),this.on(".b-resume","click",()=>this.resume()),this.on(".b-restart","click",()=>{e.restartRun(),this.resume()}),this.on(".b-cp","click",()=>{e.respawn("manual"),this.resume()}),this.on(".b-set","click",()=>this.showSettings("pause")),this.on(".b-quit","click",()=>this.showMenu())},t.showCrates=function(){this.screen="crates",this.navActive="crates",this.game.showViewmodelInMenu=!1;const e=et.data,s=Ot.ensure(),n=wi.map((a,r)=>{const o=a.free,c=o?pt.freeCrateReady():e.coins>=a.price,l=o?pt.freeCrateRemaining():0,h=bn.filter(d=>a.weights[d.id]>0).map(d=>`<div><span style="color:${d.color}">${d.name}</span><span>${a.weights[d.id]}%</span></div>`).join(""),u=s.tokens[a.id]||0,f=Pd[a.id];return`<div class="crate-card" style="--cc:${a.color};animation-delay:${r*60}ms">
        ${u?`<span class="token-badge">×${u} OWNED</span>`:""}
        <div class="crate-art"><div class="glow"></div>${qa(a.color,"c"+r)}</div>
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
        <div class="odds">${h}</div>
        <div class="crate-buttons">
          ${u?`<button class="btn primary" data-open="${a.id}" data-method="token">OPEN · OWNED</button>`:""}
          ${o?`<button class="btn good" data-open="${a.id}" data-method="free" ${c?"":"disabled"}>${c?"OPEN FREE":`READY IN <span data-until="${Date.now()+l}">${cn(l)}</span>`}</button>`:`<button class="btn gold" data-open="${a.id}" data-method="credits" ${c?"":"disabled"}>${hn(a.price)}</button>`}
          ${f?`<button class="btn" data-open="${a.id}" data-method="keys" ${Ot.keys>=f?"":"disabled"}>${f} ${Xn}</button>`:""}
        </div>
      </div>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head"><span class="sub">Every crate can be opened with credits or keys. Earn both by playing — no real money, ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${n}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-open]","click",a=>this.openCrate(a.currentTarget.dataset.open,a.currentTarget.dataset.method)),this.startTimers()}}const Hy=["NO MEDAL","BRONZE","SILVER","GOLD","APEX"],Qe=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);let Gy=0;class Xf{constructor(t){this.input=t,this.root=document.getElementById("ui-root"),this.toasts=document.getElementById("toasts"),this.hudRoot=document.getElementById("hud"),this.hud=new Fy(this.hudRoot,t),this.touch=new Oy(document.getElementById("touch"),t,this),this.touch.show(!1),this.hudRoot.classList.add("hidden"),this.screen=null,this.mapTab={campaign:1},this.invTab="knife",this.setTab="gameplay",this.selectedUid=null,this.root.addEventListener("mouseover",e=>{const s=e.target.closest("button");s&&s!==this._hovered&&(this._hovered=s,ot.uiHover())}),this.root.addEventListener("click",e=>{e.target.closest("button")&&ot.uiClick()},!0),t.onLockChange((e,s)=>this.onLockChange(e,s)),pt.on((e,s)=>this.onEconomy(e,s))}setGame(t){this.game=t}get touchMode(){const t=et.s.touchControls;return t==="on"?!0:t==="off"?!1:ue.deviceType()!=="desktop"}html(t){return this.root.innerHTML=t,$s.hydrate(this.root),this.root}q(t){return this.root.querySelector(t)}qa(t){return[...this.root.querySelectorAll(t)]}on(t,e,s){this.qa(t).forEach(n=>n.addEventListener(e,s))}toast(t,e="info",s=null){const n=document.createElement("div");n.className="toast "+e,n.innerHTML=(s||"")+`<span>${t}</span>`,this.toasts.appendChild(n),setTimeout(()=>n.classList.add("out"),2800),setTimeout(()=>n.remove(),3300)}onEconomy(t,e){if(t==="levelup"){ot.levelUp();const s=sa(e.level);this.toast(`LEVEL UP! Level ${e.level} · ${s.name} <b style="color:var(--gold)">+${e.reward}</b>`,"gold",tt.star)}else t==="achievement"?(ot.purchase(),this.toast(`Achievement: <b>${Qe(e.name)}</b> <span style="color:var(--gold)">+${e.reward}</span>`,"gold",tt.trophy)):t==="mission_complete"&&this.toast(`Mission complete: ${Qe(e.text)} — claim it in Missions`,"good",tt.check);["menu","loadout","crates","missions","maps","shop","pass"].includes(this.screen)&&this.refreshTopbar()}topbar(t=null,e="",s=!1){const n=et.data,a=sa(n.level),r=Math.min(100,n.xp/xn(n.level)*100);return`
      <div class="topbar">
        ${t?`<button class="btn ghost small back-btn" data-back="${t}">${tt.back} BACK</button><div class="page-title title-sm" style="font-size:20px">${e}</div>`:s?"":'<div class="logo"><span class="l1">BUNNY HOP</span></div>'}
        <div class="spacer"></div>
        <div class="profile" title="${a.name}">
          <div class="rank-emblem" style="--rc:${a.color}"><span>${n.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${a.color}">${a.name}</div><div class="xpbar"><i style="width:${r}%"></i></div></div>
        </div>
        <div class="chip coins-chip"><span class="coin-ico"></span><b class="coin-val">${_e(n.coins)}</b></div>
        <button class="icon-btn b-settings" title="Settings">${tt.gear}</button>
      </div>`}refreshTopbar(){const t=this.q(".topbar");if(!t)return;const e=et.data,s=t.querySelector(".coin-val");s&&(s.textContent=_e(e.coins));const n=sa(e.level),a=t.querySelector(".rank-emblem");a&&(a.style.setProperty("--rc",n.color),a.querySelector("span").textContent=e.level);const r=t.querySelector(".rank-name");r&&(r.textContent=n.name,r.style.color=n.color);const o=t.querySelector(".xpbar i");o&&(o.style.width=Math.min(100,e.xp/xn(e.level)*100)+"%")}bindTopbar(){this.on(".b-settings","click",()=>this.showSettings(this.screen)),this.on("[data-back]","click",t=>{ot.uiBack();const e=t.currentTarget.dataset.back;e==="menu"?this.showMenu():e==="pause"?this.showPause():this.showMenu()})}totalStars(){let t=0;for(const e of gs)t+=Math.min(3,(et.data.maps[e.id]||{}).medal||0);return t}showMenu(){this.screen="menu",this.hudRoot.classList.add("hidden"),this.touch.show(!1);const t=this.game;t.state!=="menu"&&(t.toMenu(),t.setupMenuScene(this.menuMapId())),t.showViewmodelInMenu=!0,this.restoreEquip();const e=et.data,n=pt.ensureMissions().list.filter(h=>!h.claimed&&h.progress>=h.target).length+(pt.canClaimStreak()?1:0),a=pt.freeCrateReady(),r=e.daily.day===$i()?e.daily:{best:null,rewarded:!1},o=pt.equippedItem("knife"),c=o?ae(o.item):null,l=this.nextCampaignMap();this.html(`
      <div class="screen">
        <div class="backdrop"></div>
        ${this.topbar(null,"",!0)}
        <div class="menu-main">
          <div class="menu-hero">
            <div class="logo"><span class="l1">BUNNY HOP</span><span class="l2">BHOP · SURF · SPEED</span></div>
            <div class="tag">Chain perfect hops, carve through the air, never touch the ground.</div>
          </div>
          <button class="play-btn b-play">${tt.play}<div>${e.tutorialDone?"PLAY":"START TRAINING"}<small>${e.tutorialDone?l?"NEXT: "+Qe(l.name.toUpperCase()):"CAMPAIGN":"LEARN TO BHOP IN 2 MINUTES"}</small></div></button>
          <div class="mode-grid">
            <button class="mode-card b-campaign" style="--mc:#36e2ff">${tt.target.replace("<svg",'<svg class="ico"')}<h3>CAMPAIGN</h3><p>${gs.length} bhop courses across 8 worlds.</p><div class="meta">${this.totalStars()} / ${gs.length*3} ★</div></button>
            <button class="mode-card b-surf" style="--mc:#ff3df0">${tt.wave.replace("<svg",'<svg class="ico"')}<h3>SURF</h3><p>Slide along ramps at insane speed.</p><div class="meta">${si.filter(h=>(e.maps[h.id]||{}).completions).length} / ${si.length} cleared</div></button>
            <button class="mode-card b-endless" style="--mc:#3dff8b">${tt.infinity.replace("<svg",'<svg class="ico"')}<h3>ENDLESS</h3><p>Infinite procedural course. How far can you go?</p><div class="meta">BEST ${_e(e.endless.best)} m</div></button>
            <button class="mode-card b-daily" style="--mc:#ffcc33">${tt.calendar.replace("<svg",'<svg class="ico"')}<h3>DAILY RUN</h3><p>New course every day. Bonus reward.</p><div class="meta">${r.rewarded?"BEST "+qe(r.best):"+500 BONUS AVAILABLE"}</div></button>
          </div>
          <div class="sub-row">
            <button class="btn b-loadout">${tt.knife} LOADOUT</button>
            <button class="btn b-crates" style="position:relative">${tt.crate} CRATES ${a?'<span class="badge">!</span>':""}</button>
            <button class="btn b-missions" style="position:relative">${tt.list} MISSIONS ${n?`<span class="badge">${n}</span>`:""}</button>
          </div>
          <div class="menu-foot">
            <span><kbd>${this.input.label("KeyW")}</kbd><kbd>${this.input.label("KeyA")}</kbd><kbd>${this.input.label("KeyS")}</kbd><kbd>${this.input.label("KeyD")}</kbd> move</span>
            <span><kbd>SPACE</kbd> hold to hop</span>
            <span><kbd>F</kbd> inspect</span>
            <span><kbd>R</kbd> restart</span>
            <span>v${vn.version}</span>
          </div>
        </div>
        ${c?`<div class="showcase-label"><div class="rar" style="color:${c.rarity.color}">${c.rarity.name}</div><div class="nm">${Qe(c.skinName)}</div><div class="wp">${Qe(c.weaponName)}</div></div>`:""}
      </div>`),this.bindTopbar(),this.on(".b-play","click",()=>{et.data.tutorialDone?l?this.startMode({type:"campaign",id:l.id}):this.showMaps("campaign"):this.startMode({type:"tutorial",id:"tutorial"})}),this.on(".b-campaign","click",()=>this.showMaps("campaign")),this.on(".b-surf","click",()=>this.showMaps("surf")),this.on(".b-endless","click",()=>this.startMode({type:"endless",id:"endless"})),this.on(".b-daily","click",()=>this.startMode({type:"daily",id:"daily"})),this.on(".b-loadout","click",()=>this.showLoadout()),this.on(".b-crates","click",()=>this.showCrates()),this.on(".b-missions","click",()=>this.showMissions())}pickMenuMap(){const t=["b03","b06","b09","b11","b12","b10"];return t[Math.floor(Math.random()*t.length)]}nextCampaignMap(){const t=this.totalStars();for(const e of gs){const s=un[e.tier-1];if(t<s.unlockStars)return null;if(!(et.data.maps[e.id]||{}).completions)return e}return null}restoreEquip(){const t=this.game,e=pt.equippedItem("knife"),s=pt.equippedItem("gloves"),n=(e&&e.item)+"|"+(s&&s.item);this._equipKey!==n&&(this._equipKey=n,t.equipFromSave())}previewItem(t,e=!0){const s=ae(t);if(!s)return;const n=pt.equippedItem("knife"),a=pt.equippedItem("gloves"),r=ae(n.item),o=ae(a.item),c=s.slot==="knife"?s:r,l=s.slot==="gloves"?s:o;this.game.viewmodel.equip(c.weapon,c.skin,l.skin),this._equipKey="preview",e&&setTimeout(()=>this.game.viewmodel.inspect(),250)}showMaps(t){this.screen="maps";const e=et.data,s=this.totalStars(),n=t==="surf",a=this.mapTab[t]||1,r=n?si:gs.filter(l=>l.tier===a),o=n?"":`<div class="tabs">${un.map(l=>`<button class="tab ${l.id===a?"active":""} ${s<l.unlockStars?"locked":""}" data-tier="${l.id}" style="${l.id===a?`border-color:${l.color}`:""}">${s<l.unlockStars?tt.lock.replace("<svg",'<svg width="14" height="14"'):""}<span style="color:${l.color}">TIER ${l.id}</span> ${l.name}</button>`).join("")}</div>`,c=r.map((l,h)=>{const u=e.maps[l.id]||{},f=Yl(l),d=_n[l.theme];let g=!1,m="";n?h>0&&!(e.maps[si[h-1].id]||{}).completions&&(g=!0,m=`Finish ${si[h-1].name}`):s<un[l.tier-1].unlockStars&&(g=!0,m=`${un[l.tier-1].unlockStars} ★ required`);const v=f.cores.length?`<span class="cores">${f.cores.map((x,y)=>`<i class="${u.cores&&u.cores[y]?"on":""}"></i>`).join("")}</span>`:"",p=f.medals;return`
        <button class="map-card" data-map="${l.id}" style="--tc:${d.accent};animation-delay:${h*40}ms" ${g?'data-locked="1"':""}>
          <div class="art"><img src="${Uy(l.id,l.theme,n,l.style)}" alt=""><div class="num">${n?"S":""}${String(n?h+1:gs.indexOf(l)+1).padStart(2,"0")}</div><div class="theme">${l.style?(Le[l.style].name||l.style).toUpperCase():d.name}</div></div>
          <div class="body">
            <div class="row"><span class="name">${Qe(l.name)}</span><span class="medal m${u.medal||0}"></span></div>
            <div class="row"><span>BEST <b class="best">${u.best!=null?qe(u.best):"--:--.---"}</b></span>${v}</div>
            <div class="row medal-row">
              <span class="medal-target"><span class="medal m1"></span>${qe(p.bronze,!1)}</span>
              <span class="medal-target"><span class="medal m3"></span>${qe(p.gold)}</span>
              <span class="medal-target"><span class="medal m4"></span>${qe(p.author)}</span>
            </div>
          </div>
          ${g?`<div class="lock">${tt.lock}<span>${m}</span></div>`:""}
        </button>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar("menu",n?"SURF":"CAMPAIGN")}
        <div class="page">
          <div class="page-head">
            ${o}
            <div style="flex:1"></div>
            <span class="stars-total">${tt.star} ${s} / ${gs.length*3}</span>
          </div>
          <div class="scroll" style="flex:1"><div class="map-grid">${c}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-tier]","click",l=>{const h=+l.currentTarget.dataset.tier;this.mapTab[t]=h,this.showMaps(t)}),this.on(".map-card","click",l=>{const h=l.currentTarget;if(h.dataset.locked){ot.error(),this.toast("Locked — earn more stars to unlock","info",tt.lock);return}this.startMode({type:n?"surf":"campaign",id:h.dataset.map})})}startMode(t){this.touchMode||this.input.requestLock(),this.root.innerHTML="",this.screen="loading",this.game.showViewmodelInMenu=!1,this.game.viewmodel.showcaseHand=!1,this.game.viewmodel.setShowcase(!1),document.body.classList.add("in-game"),this.restoreEquip(),this.game.startMode(t)}onModeStarted(t,e){this.screen="play",this.currentMode=t,this.hudRoot.classList.remove("hidden");const s={campaign:"CAMPAIGN",surf:"SURF",tutorial:"TRAINING",daily:"DAILY RUN",endless:"ENDLESS"}[t.type],n=t.type==="endless"?0:e.checkpoints.length-1;if(this.hud.setMap(e.name.toUpperCase(),s,n,e.cores.length,t.type==="endless"),this.hud.applySettings(),this.hud.resetRun(),this.hud.tip(null),e.medals&&t.type!=="tutorial"){const o=et.data.maps[e.id],c=o&&o.best!=null?`PB ${qe(o.best)}`:"";this.hud.setTarget(`<span class="medal m3"></span>${qe(e.medals.gold)} <span class="medal m4"></span>${qe(e.medals.author)} <span style="opacity:.8">${c}</span>`)}else t.type==="endless"?this.hud.setTarget(`BEST ${_e(et.data.endless.best)} m`):this.hud.setTarget("");const a=et.data.maps[e.id],r=a?a.cores.filter(Boolean).length:0;this.hud.el.cores.textContent=`${r}/${e.cores.length}`,this.touchMode?(this.touch.show(!0),this.game.resumeGame&&(this.game.state="play"),ue.gameplayStart()):this.input.locked?ue.gameplayStart():(this.game.state="pause",this.showClickToPlay())}showClickToPlay(){this.screen="click";const t=this.game.data,e=s=>this.input.label(s);this.html(`
      <div class="click-overlay">
        <div class="map-title">${Qe(t.name)}</div>
        <div class="big">CLICK TO PLAY</div>
        ${this.input.fallback?'<div class="muted">Free-look mode: move the mouse to look, press P or ESC to pause</div>':""}
        <div class="keys-hint">
          <span><span class="kbd">${e("KeyW")}</span><span class="kbd">${e("KeyA")}</span><span class="kbd">${e("KeyS")}</span><span class="kbd">${e("KeyD")}</span> Move</span>
          <span><span class="kbd">SPACE</span> Hold to bunny hop</span>
          <span><span class="kbd">${e("KeyA")}</span>/<span class="kbd">${e("KeyD")}</span> + mouse: Air strafe</span>
          <span><span class="kbd">R</span> Restart</span>
          <span><span class="kbd">C</span> Last checkpoint</span>
          <span><span class="kbd">F</span> Inspect</span>
          <span><span class="kbd">ESC</span> Pause</span>
        </div>
      </div>`),this.q(".click-overlay").addEventListener("click",()=>this.input.requestLock())}onLockChange(t,e){const s=this.game;s&&(t?(this.screen==="click"||this.screen==="pause")&&(this.root.innerHTML="",this.screen="play",s.resumeGame(),s.state="play",s.run.timer==="running"||s.endless,ue.gameplayStart()):e||s.state==="play"&&this.screen==="play"&&this.pause())}pause(){const t=this.game;t.state==="play"&&(t.pauseGame(),this.input.exitLock(),this.showPause())}showPause(){this.screen="pause";const t=this.game,e=t.run,s=e.timer==="running"?qe((t.tick-e.startTick)*10):"--:--.---";this.html(`
      <div class="modal-wrap">
        <div class="modal panel pause-menu">
          <h2>PAUSED</h2>
          <div style="text-align:center" class="muted">${Qe(t.data.name)} · ${t.endless?t.endless.meters+" m":s}</div>
          <button class="btn primary big b-resume">${tt.play} RESUME</button>
          <button class="btn b-restart">${tt.refresh} RESTART <span class="kbd" style="margin-left:6px">R</span></button>
          ${e.cp>0&&!t.endless?`<button class="btn b-cp">${tt.flag} LAST CHECKPOINT <span class="kbd" style="margin-left:6px">C</span></button>`:""}
          <button class="btn b-set">${tt.gear} SETTINGS</button>
          <button class="btn ghost b-quit">${tt.home} EXIT TO MENU</button>
        </div>
      </div>`),this.on(".b-resume","click",()=>this.resume()),this.on(".b-restart","click",()=>{t.restartRun(),this.resume()}),this.on(".b-cp","click",()=>{t.respawn("manual"),this.resume()}),this.on(".b-set","click",()=>this.showSettings("pause")),this.on(".b-quit","click",()=>this.showMenu())}resume(){const t=this.game;if(this.touchMode){this.root.innerHTML="",this.screen="play",t.resumeGame(),t.state="play",ue.gameplayStart();return}this.input.requestLock().then(e=>{!e&&!this.input.locked&&this.showClickToPlay()}),this.input.locked||setTimeout(()=>{!this.input.locked&&this.screen==="pause"&&this.showClickToPlay()},400)}async betweenRuns(t){ue.ok&&(this.html('<div class="modal-wrap"><div class="title-sm muted">LOADING…</div></div>'),await ue.requestAd("midgame",{onStart:()=>{ot.setAdMuted(!0)},onEnd:()=>{ot.setAdMuted(!1)}}),ot.setAdMuted(!1)),t()}showFinish(t){this.screen="finish",this.touch.show(!1);const e=this.game,s=t.mode.type==="tutorial",n=e.nextMapDef();let a="";if(t.pb!=null){const c=t.ms-t.pb;a=`<div class="delta ${c<=0?"good":"bad"}">${c<=0?"−":"+"}${qe(Math.abs(c))} vs PB</div>`}const r=t.data.medals,o=n&&n.tier&&un[n.tier-1]&&this.totalStars()<un[n.tier-1].unlockStars;this.html(`
      <div class="modal-wrap">
        <div class="modal panel finish">
          <div class="fin-cols"><div class="fin-a">
          <h2>${s?"TRAINING COMPLETE":"COURSE COMPLETE"}</h2>
          <div class="medal-wrap">
            <div class="medal big m${t.medal}"></div>
            <div>
              <div class="medal-name" style="color:${["#8d9bb5","#e0995c","#dfe6ee","#ffcc33","#ff7ae0"][t.medal]}">${Hy[t.medal]}</div>
              <div class="time">${qe(t.ms)}</div>
              ${a}
              ${t.newPB?'<div style="text-align:center"><span class="new-pb">NEW PERSONAL BEST</span></div>':""}
            </div>
          </div>
          ${r?`<div class="medal-row" style="justify-content:center">${[1,2,3,4].map(c=>`<span class="medal-target"><span class="medal m${c}"></span>${qe(r[["","bronze","silver","gold","author"][c]])}</span>`).join("")}</div>`:""}
          </div><div class="fin-b">
          <div class="stat-grid">
            <div class="stat"><div class="k">Max speed</div><div class="v">${Math.round(t.maxSpeed)}</div></div>
            <div class="stat"><div class="k">Avg speed</div><div class="v">${Math.round(t.avgSpeed)}</div></div>
            <div class="stat"><div class="k">Jumps</div><div class="v">${t.jumps}</div></div>
            <div class="stat"><div class="k">Strafe sync</div><div class="v">${Math.round(t.sync*100)}%</div></div>
            <div class="stat"><div class="k">Best streak</div><div class="v">${t.bestStreak}</div></div>
            <div class="stat"><div class="k">Chips</div><div class="v">${t.coins}/${t.coinsTotal}</div></div>
            <div class="stat"><div class="k">Cores</div><div class="v">${t.cores}</div></div>
            <div class="stat"><div class="k">Falls</div><div class="v">${t.fails}</div></div>
          </div>
          <div class="rewards">
            <div class="reward"><span class="coin-ico"></span>+<b class="cnt" data-to="${t.rewards.coins}">0</b></div>
            <div class="reward xp">${tt.star.replace("<svg",'<svg width="20" height="20" style="color:var(--accent)"')}+<b class="cnt" data-to="${t.rewards.xp}">0</b> XP</div>
            ${t.dailyBonus?'<div class="reward">DAILY BONUS INCLUDED</div>':""}
            ${t.chest?`<div class="reward chest-reward" style="--cc:${qs[t.chest].color}"><span class="mini-chest">${Ao(t.chest)}</span>+1 ${qs[t.chest].name.toUpperCase()}</div>`:""}
            ${t.chestFull?'<div class="reward" style="border-color:var(--bad)">CHEST SLOTS FULL · OPEN CHESTS IN THE MENU</div>':""}
          </div>
          <div class="actions">
            ${s?`<button class="btn primary big b-cont">${tt.next} CONTINUE</button>`:""}
            ${!s&&n&&!o?`<button class="btn primary b-next">${tt.next} NEXT COURSE</button>`:""}
            <button class="btn b-retry">${tt.refresh} RETRY</button>
            <button class="btn ghost b-menu">${tt.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`),this.countUp(),this.on(".b-cont","click",()=>{this.showMenu(),setTimeout(()=>this.toast("Training complete! +300 credits. Try the Campaign next.","gold",tt.trophy),300)}),this.on(".b-next","click",()=>this.betweenRuns(()=>this.startMode({type:t.mode.type,id:n.id}))),this.on(".b-retry","click",()=>this.betweenRuns(()=>this.startMode(t.mode))),this.on(".b-menu","click",()=>this.showMenu()),t.levelUps&&t.levelUps.length&&this.refreshTopbar()}countUp(){this.qa(".cnt").forEach(t=>{const e=+t.dataset.to,s=performance.now(),n=()=>{const a=Math.min(1,(performance.now()-s)/1100);t.textContent=_e(e*(1-Math.pow(1-a,3))),a<1&&requestAnimationFrame(n)};requestAnimationFrame(n)})}showEndlessOver(t){this.screen="finish",this.touch.show(!1);const e=et.data.coins>=150;this.html(`
      <div class="modal-wrap">
        <div class="modal panel finish">
          <div class="fin-cols"><div class="fin-a">
          <h2>RUN OVER</h2>
          <div class="time">${_e(t.meters)} m</div>
          ${t.newBest?'<div style="text-align:center"><span class="new-pb">NEW BEST DISTANCE</span></div>':`<div class="delta" style="color:var(--muted)">BEST ${_e(t.best)} m</div>`}
          </div><div class="fin-b">
          <div class="stat-grid">
            <div class="stat"><div class="k">Max speed</div><div class="v">${Math.round(t.maxSpeed)}</div></div>
            <div class="stat"><div class="k">Jumps</div><div class="v">${t.jumps}</div></div>
            <div class="stat"><div class="k">Chips</div><div class="v">${t.coins}</div></div>
            <div class="stat"><div class="k">Tier</div><div class="v">${this.game.endless.tier}</div></div>
          </div>
          <div class="rewards">
            <div class="reward"><span class="coin-ico"></span>+<b class="cnt" data-to="${t.rewards.coins}">0</b></div>
            <div class="reward xp">+<b class="cnt" data-to="${t.rewards.xp}">0</b> XP</div>
            ${t.chest?`<div class="reward chest-reward" style="--cc:${qs[t.chest].color}"><span class="mini-chest">${Ao(t.chest)}</span>+1 ${qs[t.chest].name.toUpperCase()}</div>`:""}
          </div>
          <div class="actions">
            ${t.canContinue?`<button class="btn gold b-continue" ${e?"":"disabled"}>${tt.bolt} CONTINUE · 150 <span class="coin-ico"></span></button>`:""}
            ${t.canContinue&&ue.rewardedAvailable()?`<button class="btn gold b-continue-ad">${tt.ad} CONTINUE (WATCH AD)</button>`:""}
            <button class="btn primary b-again">${tt.refresh} PLAY AGAIN</button>
            <button class="btn ghost b-menu">${tt.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`),this.countUp();const s=()=>{this.root.innerHTML="",this.screen="play",this.game.continueEndless(),this.touchMode?(this.touch.show(!0),ue.gameplayStart()):(this.game.state="pause",this.showClickToPlay(),this.input.requestLock())};this.on(".b-continue","click",()=>{if(!pt.spend(150)){ot.error();return}s()}),this.on(".b-continue-ad","click",async()=>{const n=await ue.requestAd("rewarded",{onStart:()=>ot.setAdMuted(!0),onEnd:()=>ot.setAdMuted(!1)});ot.setAdMuted(!1),n?s():this.toast("No ad available right now — try again later","info")}),this.on(".b-again","click",()=>this.betweenRuns(()=>this.startMode({type:"endless",id:"endless"}))),this.on(".b-menu","click",()=>this.showMenu())}itemCard(t,e={}){const s=ae(t.item);if(!s)return"";const n=et.data.equipped[s.slot]===t.uid,a=Zn(s.skin);return`<button class="item-card ${s.rarity.id} ${e.selected?"selected":""}" data-uid="${t.uid||""}" style="--rc:${s.rarity.color}">
      <div class="thumb">${$s.wrap(t.item,Jn(s.weapon,a,++Gy))}</div>
      <div class="rbar"></div>
      <div class="nm">${Qe(s.skinName)}</div>
      <div class="wp">${Qe(s.weaponName)}</div>
      ${n&&!e.noEq?'<span class="eq">EQUIPPED</span>':""}
      ${t.isNew&&!e.noEq?'<span class="new">NEW</span>':""}
    </button>`}showLoadout(){this.screen="loadout",this.navActive="loadout",this.game.showViewmodelInMenu=!0;const t=et.data,e=this.invTab;this.game.viewmodel.setShowcase(!0),this.game.viewmodel.showcaseHand=e==="gloves",this.game.viewmodel.showNdc.set(.5,.3);const s=t.inventory.filter(c=>{const l=ae(c.item);return l&&l.slot===e}).sort((c,l)=>ae(l.item).rarityIndex-ae(c.item).rarityIndex||l.t-c.t);(!this.selectedUid||!s.find(c=>c.uid===this.selectedUid))&&(this.selectedUid=t.equipped[e]);const n=s.find(c=>c.uid===this.selectedUid)||s[0],a=n?ae(n.item):null,r=n&&t.equipped[e]===n.uid,o=new Set(t.inventory.map(c=>c.item));e==="knife"&&Xa.length*Object.keys(bn).length,this.html(`
      <div class="screen">
        <div class="backdrop"></div>
        ${this.topbar()}
        <div class="page">
          <div class="loadout">
            <div class="panel inv-panel">
              <div class="page-head" style="margin:0 0 10px">
                <div class="tabs">
                  <button class="tab ${e==="knife"?"active":""}" data-slot="knife">${tt.knife.replace("<svg",'<svg width="16" height="16"')} KNIVES</button>
                  <button class="tab ${e==="gloves"?"active":""}" data-slot="gloves">${tt.glove.replace("<svg",'<svg width="16" height="16"')} GLOVES</button>
                </div>
                <div style="flex:1"></div>
                <span class="muted">${s.length} items · ${o.size} unique</span>
              </div>
              <div class="scroll" style="flex:1"><div class="inv-grid">${s.map(c=>this.itemCard(c,{selected:n&&c.uid===n.uid})).join("")}</div></div>
            </div>
            ${a?`<div class="panel detail-panel">
              <div class="rar" style="color:${a.rarity.color}">${a.rarity.name}</div>
              <h3>${Qe(a.skinName)}</h3>
              <div class="wp">${Qe(a.weaponName)}</div>
              <div class="muted" style="font-size:15px">${Qe(Rd[a.weapon].desc)}</div>
              <div class="stats"><span>HOP COUNTER <b>${_e(n.jumps||0)}</b></span><span>SCRAP VALUE <b>${a.rarity.scrap}</b></span></div>
              <div class="actions">
                <button class="btn ${r?"good":"primary"} b-equip" ${r?"disabled":""}>${r?tt.check+" EQUIPPED":"EQUIP"}</button>
                <button class="btn b-inspect">${tt.eye} INSPECT</button>
                <button class="btn ghost b-scrap" ${r||t.inventory.length<=2?"disabled":""}>${tt.trash} SCRAP +${a.rarity.scrap}</button>
              </div>
            </div>`:""}
          </div>
        </div>
      </div>`),this.bindTopbar(),n&&this.previewItem(n.item),this.on("[data-slot]","click",c=>{this.invTab=c.currentTarget.dataset.slot,this.selectedUid=null,this.showLoadout()}),this.on(".item-card","click",c=>{const l=c.currentTarget.dataset.uid;this.selectedUid=l;const h=et.data.inventory.find(u=>u.uid===l);h&&h.isNew&&(h.isNew=!1,et.save()),this.showLoadout()}),this.on(".b-equip","click",()=>{pt.equip(n.uid),ot.purchase(),this._equipKey=null,this.restoreEquip(),this.showLoadout()}),this.on(".b-inspect","click",()=>this.game.viewmodel.inspect()),this.on(".b-scrap","click",c=>{const l=c.currentTarget;if(!l.dataset.armed){l.dataset.armed="1",l.innerHTML=`CONFIRM SCRAP +${a.rarity.scrap}`,l.classList.add("danger"),setTimeout(()=>{l.isConnected&&(delete l.dataset.armed,l.innerHTML=`${tt.trash} SCRAP +${a.rarity.scrap}`,l.classList.remove("danger"))},3e3);return}const h=pt.scrap(n.uid);h&&(this.toast(`Scrapped for +${h}`,"gold"),this.selectedUid=null,this.showLoadout())})}showCrates(){this.screen="crates",this.game.showViewmodelInMenu=!1;const t=et.data,e=wi.map((s,n)=>{const a=s.free,r=a?pt.freeCrateReady():t.coins>=s.price,o=a?pt.freeCrateRemaining():0,c=Math.floor(o/36e5),l=Math.floor(o%36e5/6e4),h=bn.filter(u=>s.weights[u.id]>0).map(u=>`<div><span style="color:${u.color}">${u.name}</span><span>${s.weights[u.id]}%</span></div>`).join("");return`<div class="crate-card" style="--cc:${s.color};animation-delay:${n*60}ms">
        <div class="crate-art"><div class="glow"></div>${qa(s.color,"c"+n)}</div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="odds">${h}</div>
        <button class="btn ${a?"good":"gold"} b-open" data-crate="${s.id}" ${r?"":"disabled"}>
          ${a?r?"OPEN FREE":`READY IN ${c}h ${l}m`:`OPEN · ${_e(s.price)} <span class="coin-ico"></span>`}
        </button>
      </div>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar("menu","CRATES")}
        <div class="page">
          <div class="page-head"><span class="sub">Earn credits by finishing courses, missions, achievements and daily streaks. No real money — ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${e}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on(".b-open","click",s=>this.openCrate(s.currentTarget.dataset.crate))}openCrate(t,e="credits"){const s=e==="token"||e==="keys"?Ot.openCrateWith(t,e):pt.openCrate(t);if(!s){ot.error(),this.toast("Not enough credits","info");return}this.screen="opening";const n=s.crate,a=fp(n,50),r=40;a[r]=s.item;const o=a.map(y=>this.itemCard({item:y},{noEq:!0})).join("");this.html(`
      <div class="modal-wrap" style="flex-direction:column;gap:26px">
        <div class="title-sm" style="font-size:22px;color:${n.color}">${n.name.toUpperCase()}</div>
        <div class="reel-wrap"><div class="reel-marker"></div><div class="reel">${o}</div></div>
        <button class="btn ghost small b-skip">SKIP</button>
      </div>`);const c=this.q(".reel"),l=this.q(".reel-wrap"),h=160,u=r*h+h/2-l.clientWidth/2+(Math.random()-.5)*(h*.7),f=5200,d=performance.now();let g=-1,m=!1;const v=y=>1-Math.pow(1-y,4),p=()=>{m||(m=!0,c.style.transform=`translateX(${-u}px)`,setTimeout(()=>this.showReveal(s),350))},x=()=>{if(m)return;const y=Math.min(1,(performance.now()-d)/f),b=v(y)*u;c.style.transform=`translateX(${-b}px)`;const A=Math.floor((b+l.clientWidth/2)/h);A!==g&&(g=A,ot.reelTick(1+(1-y)*.3)),y<1?requestAnimationFrame(x):p()};requestAnimationFrame(x),this.on(".b-skip","click",p)}showReveal(t){const e=ae(t.item);ot.reveal(e.rarityIndex),e.rarityIndex>=4&&ue.happytime(),this.game.showViewmodelInMenu=!0,this.previewItem(t.item,!1);const s=this.game.viewmodel;s.setShowcase(!0),s.showcaseHand=e.slot==="gloves",s.showNdc.set(0,0),this.html(`
      <div class="modal-wrap reveal-wrap" style="--rc:${e.rarity.color}">
        <div class="reveal" style="--rc:${e.rarity.color}">
          <div class="rays"></div>
          <div class="rar">${e.rarity.name}</div>
          <h2>${Qe(e.skinName)}</h2>
          <div class="wp">${Qe(e.weaponName)}</div>
          <div style="height:min(32vh,260px)"></div>
          <div class="actions" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn primary b-eq">EQUIP NOW</button>
            <button class="btn b-again">${tt.crate} OPEN ANOTHER</button>
            <button class="btn ghost b-sc">${tt.trash} SCRAP +${e.rarity.scrap}</button>
            <button class="btn ghost b-close">CLOSE</button>
          </div>
        </div>
      </div>`),this.on(".b-eq","click",()=>{pt.equip(t.entry.uid),this._equipKey=null,this.restoreEquip(),this.toast("Equipped!","good",tt.check),this.showCrates()}),this.on(".b-again","click",()=>this.showCrates()),this.on(".b-sc","click",()=>{const n=pt.scrap(t.entry.uid);n&&this.toast(`Scrapped for +${n}`,"gold"),this.showCrates()}),this.on(".b-close","click",()=>this.showCrates())}showMissions(){this.screen="missions",this.navActive="missions",this.game.showViewmodelInMenu=!1;const t=et.data,e=pt.ensureMissions(),s=new Date,a=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1)-s,r=Math.floor(a/36e5),o=Math.floor(a%36e5/6e4),c=((t.streak.count-1)%7+7)%7,l=pt.canClaimStreak(),h=Ga.map((m,v)=>`<div class="streak-day ${v<c||v===c&&!l?"done":""} ${v===c&&l?"today":""}"><span class="muted">DAY ${v+1}</span><b><span class="coin-ico"></span>${m}</b>${v<c||v===c&&!l?tt.check.replace("<svg",'<svg width="16" height="16" style="color:var(--good)"'):""}</div>`).join(""),u=e.list.map((m,v)=>{const p=Math.min(100,m.progress/m.target*100),x=m.progress>=m.target;return`<div class="mission ${x?"done":""}">
        <div class="t">${Qe(m.text)}</div>
        <div>${m.claimed?`<span class="muted">${tt.check.replace("<svg",'<svg width="18" height="18"')} CLAIMED</span>`:x?`<button class="btn good small b-claim" data-i="${v}">CLAIM +${m.reward}</button>`:`<span class="chip"><span class="coin-ico"></span>${m.reward}</span>`}</div>
        <div class="bar"><i style="width:${p}%"></i></div>
        <div class="p">${_e(m.progress)} / ${_e(m.target)}</div>
      </div>`}).join(""),f=Wl.map(m=>`<div class="ach ${t.achievements[m.id]?"on":""}"><div class="ic">${tt.trophy}</div><div><div class="n">${Qe(m.name)}</div><div class="d">${Qe(m.desc)}</div></div><div class="rw"><span class="coin-ico"></span>${m.reward}</div></div>`).join(""),d=Object.keys(t.achievements).length,g=t.stats;this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="cols">
            <div class="panel col scroll">
              <h3>DAILY LOGIN <span class="muted" style="font-size:14px">STREAK ${t.streak.count} DAY${t.streak.count===1?"":"S"}</span></h3>
              <div class="streak-row">${h}</div>
              ${l?`<button class="btn gold b-streak">${tt.gift} CLAIM DAY ${c+1} REWARD</button>`:'<div class="muted" style="text-align:center">Come back tomorrow to keep your streak!</div>'}
              <h3 style="margin-top:8px">DAILY MISSIONS <span class="muted" style="font-size:14px">RESETS IN ${r}h ${o}m</span></h3>
              ${u}
              <h3 style="margin-top:8px">CAREER</h3>
              <div class="stat-grid">
                <div class="stat"><div class="k">Jumps</div><div class="v">${_e(g.jumps)}</div></div>
                <div class="stat"><div class="k">Top speed</div><div class="v">${_e(g.maxSpeed)}</div></div>
                <div class="stat"><div class="k">Finishes</div><div class="v">${_e(g.finishes)}</div></div>
                <div class="stat"><div class="k">Distance</div><div class="v">${_e(g.distance/52500)} km</div></div>
                <div class="stat"><div class="k">Play time</div><div class="v">${Math.floor(g.playtime/3600)}h ${Math.floor(g.playtime%3600/60)}m</div></div>
                <div class="stat"><div class="k">Perfect hops</div><div class="v">${_e(g.perfectJumps)}</div></div>
                <div class="stat"><div class="k">Cores</div><div class="v">${g.coresFound}/48</div></div>
                <div class="stat"><div class="k">Crates</div><div class="v">${g.cratesOpened}</div></div>
              </div>
            </div>
            <div class="panel col">
              <h3>ACHIEVEMENTS <span class="muted" style="font-size:14px">${d} / ${Wl.length}</span></h3>
              <div class="scroll" style="flex:1;display:flex;flex-direction:column;gap:8px">${f}</div>
            </div>
          </div>
        </div>
      </div>`),this.bindTopbar(),this.on(".b-claim","click",m=>{pt.claimMission(+m.currentTarget.dataset.i)&&(ot.purchase(),this.showMissions())}),this.on(".b-streak","click",()=>{const m=pt.claimStreak();m&&(ot.purchase(),this.toast(`Daily reward +${m}`,"gold",tt.gift),this.showMissions())})}showDailyReward(){if(!pt.canClaimStreak())return;const e=((et.data.streak.count-1)%7+7)%7,s=this.screen;this.screen="daily";const n=document.createElement("div");n.className="modal-wrap",n.innerHTML=`
      <div class="modal panel">
        <h2>DAILY REWARD</h2>
        <div class="muted" style="text-align:center">Log in every day to grow your streak — day 7 pays ${Ga[6]} credits!</div>
        <div class="streak-row">${Ga.map((a,r)=>`<div class="streak-day ${r<e?"done":""} ${r===e?"today":""}"><span class="muted">DAY ${r+1}</span><b><span class="coin-ico"></span>${a}</b></div>`).join("")}</div>
        <div class="actions"><button class="btn gold big b-claimday">${tt.gift} CLAIM +${Ga[e]}</button></div>
      </div>`,document.getElementById("overlay").appendChild(n),$s.hydrate(n),n.querySelector(".b-claimday").addEventListener("click",()=>{ot.ensure();const a=pt.claimStreak();ot.purchase(),n.remove(),this.screen=s,this.toast(`Daily reward +${a}`,"gold",tt.gift),this.refreshTopbar()})}showSettings(t="menu"){const e=t==="pause";this.screen="settings",this.game.showViewmodelInMenu=!1;const s=et.s,n=this.setTab,a=(u,f,d,g,m,v=x=>x,p="")=>`
      <div class="set-row"><label>${f}${p?`<span class="hint">${p}</span>`:""}</label>
      <div class="set-ctl"><input type="range" data-key="${u}" min="${d}" max="${g}" step="${m}" value="${s[u]}"><span class="val" data-val="${u}">${v(s[u])}</span></div></div>`,r=(u,f,d="")=>`
      <div class="set-row"><label>${f}${d?`<span class="hint">${d}</span>`:""}</label><div class="set-ctl"><button class="toggle ${s[u]?"on":""}" data-toggle="${u}"></button></div></div>`,o=(u,f,d,g="")=>`
      <div class="set-row"><label>${f}${g?`<span class="hint">${g}</span>`:""}</label><div class="set-ctl"><div class="seg">${d.map(([m,v])=>`<button class="${s[u]===m?"on":""}" data-seg="${u}" data-v="${m}">${v}</button>`).join("")}</div></div></div>`,c=u=>this.input.label(u),l={gameplay:`
        ${a("sensitivity","Mouse sensitivity",.2,6,.05,u=>(+u).toFixed(2),"Same scale as classic FPS games (0.022° per count)")}
        ${a("fov","Field of view",70,120,1,u=>u+"°","Horizontal FOV at 4:3")}
        ${a("viewmodelFov","Viewmodel FOV",50,90,1,u=>u+"°")}
        ${r("autoHop","Auto bunny hop","Hold jump to hop automatically on landing")}
        ${r("airControl","Air steering","In the air: W follows your view, A / D carve sideways, S brakes. Mouse strafing still gains speed")}
        ${r("invertY","Invert mouse Y")}
        ${r("showGhost","Show personal-best ghost")}
        ${r("speedFov","Speed FOV effect","Widen the view at high speed")}
        ${r("viewBob","Weapon bob")}`,hud:`
        ${o("crosshair","Crosshair",[["cross","Cross"],["dot","Dot"],["circle","Circle"],["none","None"]])}
        <div class="set-row"><label>Crosshair color</label><div class="set-ctl"><div class="color-dots">${["#7CFFB2","#36e2ff","#ffffff","#ff3df0","#ffcc33","#ff4d6d"].map(u=>`<button style="background:${u}" class="${s.crosshairColor===u?"on":""}" data-color="${u}"></button>`).join("")}</div></div></div>
        ${a("hudScale","HUD scale",.7,1.3,.05,u=>Math.round(u*100)+"%")}
        ${r("showKeys","Show keys overlay")}
        ${r("showSpeedLines","Speed lines")}
        ${r("fpsCounter","FPS counter")}`,graphics:`
        ${o("quality","Graphics quality",[["auto","Auto"],["low","Low"],["medium","Medium"],["high","High"],["ultra","Ultra"]],"Auto adapts to your device")}
        <div class="set-row"><label>Current preset<span class="hint">Bloom, shadows, anti-aliasing and resolution scale</span></label><div class="set-ctl"><span class="val">${(this.game.quality||"").toUpperCase()}</span></div></div>`,audio:`
        ${a("master","Master volume",0,1,.01,u=>Math.round(u*100)+"%")}
        ${a("music","Music",0,1,.01,u=>Math.round(u*100)+"%")}
        ${a("sfx","Effects",0,1,.01,u=>Math.round(u*100)+"%")}`,controls:`
        <div class="keys-table">
          <span><span class="kbd">${c("KeyW")}</span> <span class="kbd">${c("KeyA")}</span> <span class="kbd">${c("KeyS")}</span> <span class="kbd">${c("KeyD")}</span></span><span>Move (follows your keyboard layout)</span>
          <span><span class="kbd">SPACE</span> / <span class="kbd">WHEEL</span></span><span>Jump (hold for auto hop)</span>
          <span><span class="kbd">MOUSE</span></span><span>Look / air strafe</span>
          <span><span class="kbd">LMB</span> <span class="kbd">RMB</span></span><span>Slash / heavy stab</span>
          <span><span class="kbd">F</span></span><span>Inspect knife</span>
          <span><span class="kbd">R</span></span><span>Restart run</span>
          <span><span class="kbd">C</span></span><span>Teleport to last checkpoint</span>
          <span><span class="kbd">ESC</span> / <span class="kbd">P</span> / <span class="kbd">TAB</span></span><span>Pause & release mouse</span>
        </div>
        <div class="muted" style="margin-top:16px;line-height:1.5">HOW TO GAIN SPEED: jump, release ${c("KeyW")}, then hold ${c("KeyA")} while smoothly turning the mouse left. On the next jump switch to ${c("KeyD")} while turning right. Smooth, synced turns give the most speed.</div>`,touch:`
        ${o("touchControls","Touch controls",[["auto","Auto"],["on","On"],["off","Off"]])}
        ${a("touchSensitivity","Touch look sensitivity",.3,3,.05,u=>(+u).toFixed(2))}
        ${r("autoStrafeTouch","Strafe assist","Automatically strafes toward the direction you turn while airborne")}`,data:`
        <div class="set-row"><label>Reset all progress<span class="hint">Deletes medals, items, credits and settings. Cannot be undone.</span></label><div class="set-ctl"><button class="btn danger small b-reset">${tt.trash} RESET</button></div></div>
        <div class="set-row"><label>Restore default settings</label><div class="set-ctl"><button class="btn small b-defaults">RESTORE</button></div></div>
        <div class="muted" style="margin-top:14px">Progress is saved automatically${ue.ok?" to your CrazyGames profile":" on this device"}.</div>`},h=[["gameplay","Gameplay",tt.target],["hud","HUD",tt.eye],["graphics","Graphics",tt.monitor],["audio","Audio",tt.sound],["controls","Controls",tt.keyboard],["touch","Touch",tt.phone],["data","Data",tt.user]];this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar(e?"pause":"menu","SETTINGS")}
        <div class="page" style="align-items:center">
          <div class="settings">
            <div class="panel side">${h.map(([u,f,d])=>`<button class="tab ${u===n?"active":""}" data-stab="${u}">${d.replace("<svg",'<svg width="16" height="16"')} ${f}</button>`).join("")}</div>
            <div class="panel body scroll">${l[n]}</div>
          </div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-stab]","click",u=>{this.setTab=u.currentTarget.dataset.stab,this.showSettings(t)}),this.on("input[type=range]","input",u=>{const f=u.target.dataset.key;s[f]=+u.target.value;const d=this.q(`[data-val="${f}"]`);if(d){const g={sensitivity:m=>m.toFixed(2),touchSensitivity:m=>m.toFixed(2),fov:m=>m+"°",viewmodelFov:m=>m+"°",hudScale:m=>Math.round(m*100)+"%"};d.textContent=(g[f]||(m=>Math.round(m*100)+"%"))(s[f])}this.applySettings()}),this.on("[data-toggle]","click",u=>{const f=u.currentTarget.dataset.toggle;s[f]=!s[f],u.currentTarget.classList.toggle("on",s[f]),this.applySettings()}),this.on("[data-seg]","click",u=>{const f=u.currentTarget.dataset.seg;s[f]=u.currentTarget.dataset.v,this.applySettings(f==="quality"),this.showSettings(t)}),this.on("[data-color]","click",u=>{s.crosshairColor=u.currentTarget.dataset.color,this.applySettings(),this.showSettings(t)}),this.on(".b-reset","click",u=>{const f=u.currentTarget;if(!f.dataset.armed){f.dataset.armed="1",f.textContent="CLICK AGAIN TO ERASE",setTimeout(()=>{f.isConnected&&(delete f.dataset.armed,f.innerHTML=`${tt.trash} RESET`)},3e3);return}et.reset(),location.reload()}),this.on(".b-defaults","click",()=>{et.data.settings={...Ed},this.applySettings(!0),this.showSettings(t)})}applySettings(t=!1){const e=et.s;ot.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),this.hud.applySettings(),t&&(this.game._autoQuality=null,this.game.applyQuality()),et.save()}}By(Xf);const Yf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class wa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Vy=new ah(-1,1,1,-1,0,1);class $y extends ve{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}}const Wy=new $y;class bh{constructor(t){this._mesh=new dt(Wy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Vy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Kf extends wa{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=nr.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new bh(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class rd extends wa{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class qy extends wa{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Xy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const s=t.getSize(new Z);this._width=s.width,this._height=s.height,e=new Ns(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kf(Yf),this.copyPass.material.blending=Ti,this.clock=new Sy}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let s=!1;for(let n=0,a=this.passes.length;n<a;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),r.needsSwap){if(s){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}rd!==void 0&&(r instanceof rd?s=!0:r instanceof qy&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const s=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(s,n),this.renderTarget2.setSize(s,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class od extends wa{constructor(t,e,s=null,n=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new st}render(t,e,s){const n=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const Yy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new st(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class xa extends wa{constructor(t,e,s,n){super(),this.strength=e!==void 0?e:1,this.radius=s,this.threshold=n,this.resolution=t!==void 0?new Z(t.x,t.y):new Z(256,256),this.clearColor=new st(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ns(a,r,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Ns(a,r,{type:oi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ns(a,r,{type:oi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=Yy;this.highPassUniforms=nr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Z(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Yf;this.copyUniforms=nr.clone(h.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ts,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new st,this.oldClearAlpha=1,this.basic=new Xe,this.fsQuad=new bh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let s=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(s,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,n),this.renderTargetsVertical[a].setSize(s,n),this.separableBlurMaterials[a].uniforms.invSize.value=new Z(1/s,1/n),s=Math.round(s/2),n=Math.round(n/2)}render(t,e,s,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=xa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=xa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}xa.BlurDirectionX=new Z(1,0);xa.BlurDirectionY=new Z(0,1);const Ky={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class jy extends wa{constructor(){super();const t=Ky;this.uniforms=nr.clone(t.uniforms),this.material=new gy({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new bh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$d?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function dr(i,t=!1){const e=i[0].index!==null,s=new Set(Object.keys(i[0].attributes)),n=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,c=new ve;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.attributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in a){const u=ld(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let m=0;m<r[h].length;++m)d.push(r[h][m][f]);const g=ld(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ld(i){let t,e,s,n=-1,a=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new be(r,e,s);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const m=h.getComponent(f,g);o.setComponent(f+u,g,m)}}else r.set(h.array,c);c+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const Co=512,Oe=new Map;let _h=8;function Zy(i){_h=i}function xs(i){const t=Ts(i),e=256,s=new Float32Array(e*e);for(let n=0;n<s.length;n++)s[n]=t();return function(a,r,o){const c=Math.floor(a),l=Math.floor(r),h=a-c,u=r-l,f=(c%o+o)%o,d=(l%o+o)%o,g=(f+1)%o,m=(d+1)%o,v=s[d*e+f],p=s[d*e+g],x=s[m*e+f],y=s[m*e+g],b=h*h*(3-2*h),A=u*u*(3-2*u);return v+(p-v)*b+(x-v)*A+(v-p-x+y)*b*A}}function He(i,t,e,s,n=5,a=.5){let r=0,o=.5,c=0,l=s;for(let h=0;h<n;h++)r+=i(t*l,e*l,l)*o,c+=o,o*=a,l*=2;return r/c}function ci(i=Co,t=Co){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function je(i){const t=parseInt(i.replace("#",""),16);return[t>>16&255,t>>8&255,t&255]}function li(i,{srgb:t=!0,repeat:e=!0}={}){const s=new va(i);return t&&(s.colorSpace=ze),e&&(s.wrapS=Ks,s.wrapT=Ks),s.anisotropy=_h,s.generateMipmaps=!0,s.minFilter=Wi,s.magFilter=Xs,s.needsUpdate=!0,s}function Jy(i,t,e,s=2){const n=ci(t,e),a=n.getContext("2d"),r=a.createImageData(t,e),o=r.data;for(let c=0;c<e;c++)for(let l=0;l<t;l++){const h=i[c*t+(l-1+t)%t],u=i[c*t+(l+1)%t],f=i[(c-1+e)%e*t+l],d=i[(c+1)%e*t+l];let g=(h-u)*s,m=(d-f)*s,v=1;const p=Math.hypot(g,m,v);g/=p,m/=p,v/=p;const x=(c*t+l)*4;o[x]=(g*.5+.5)*255,o[x+1]=(m*.5+.5)*255,o[x+2]=(v*.5+.5)*255,o[x+3]=255}return a.putImageData(r,0,0),n}function is(i,t,{w:e=Co,h:s=Co,normalStrength:n=2,emissive:a=!1}={}){if(Oe.has(i))return Oe.get(i);const r=ci(e,s),o=r.getContext("2d"),c=o.createImageData(e,s),l=c.data,h=new Float32Array(e*s);let u=null,f=null,d=null;a&&(u=ci(e,s),d=u.getContext("2d").createImageData(e,s),f=d.data);const g={r:0,g:0,b:0,h:0,er:0,eg:0,eb:0};for(let v=0;v<s;v++)for(let p=0;p<e;p++){g.er=g.eg=g.eb=0,t(p/e,v/s,p,v,g);const x=(v*e+p)*4;l[x]=g.r,l[x+1]=g.g,l[x+2]=g.b,l[x+3]=255,h[v*e+p]=g.h,f&&(f[x]=g.er,f[x+1]=g.eg,f[x+2]=g.eb,f[x+3]=255)}o.putImageData(c,0,0),d&&u.getContext("2d").putImageData(d,0,0);const m={map:li(r),normalMap:li(Jy(h,e,s,n),{srgb:!1}),emissiveMap:u?li(u):null,canvas:r};return Oe.set(i,m),m}function jf(i,t="#e8833a",e="#ffffff",s={}){const n=`dev:${i}:${t}:${e}`;if(Oe.has(n))return Oe.get(n);const a=xs(11),[r,o,c]=je(t),[l,h,u]=je(e),f=is(n,(g,m,v,p,x)=>{var lt;const y=He(a,g,m,8,4),b=64,A=256,w=v%b,S=p%b,C=v%A,M=p%A,_=w<2||S<2?1:0,k=C<5||M<5?1:0,z=Math.min(C,M,A-1-C,A-1-M),L=Math.min(1,z/6);let O=.9+y*.18;Math.floor(v/A)+Math.floor(p/A)&1||(O*=(lt=s.checker)!=null?lt:.94);let V=r*O,$=o*O,Y=c*O;const B=k?.55:_?.22:0;V=V*(1-B)+l*B,$=$*(1-B)+h*B,Y=Y*(1-B)+u*B,x.r=V,x.g=$,x.b=Y,x.h=L*.6+y*.15-_*.08},{normalStrength:3}),d=f.canvas.getContext("2d");d.font='bold 30px "Barlow Condensed", Arial, sans-serif',d.fillStyle=`rgba(${l},${h},${u},0.55)`;for(let g=0;g<2;g++)for(let m=0;m<2;m++)d.fillText(s.label||"128",m*256+16,g*256+40);return f.map.needsUpdate=!0,f}function cd(i="concrete",t="#9a9a9a"){const e=xs(21),[s,n,a]=je(t);return is(`concrete:${i}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,4,6,.55),d=He(e,r+.37,o+.71,32,2)>.72?-.12:0,g=.78+u*.35+d;h.r=s*g,h.g=n*g,h.b=a*g,h.h=u+d*2},{normalStrength:2.2})}function Qy(i="metal",t="#8c949c",e=null){const s=xs(31),[n,a,r]=je(t),o=e?je(e):null;return is(`metal:${i}:${t}:${e}`,(c,l,h,u,f)=>{const g=h%256,m=u%256,v=Math.min(g,m,255-g,255-m),p=v<3?1:0,x=Math.min(1,v/10),y=He(s,c,l,16,3),b=He(s,c*.05,l*8,16,2);let A=0;for(const S of[16,240])for(const C of[16,240]){const M=Math.hypot(g-S,m-C);M<6&&(A=Math.max(A,1-M/6))}let w=.75+y*.2+b*.12+A*.3-p*.45;f.r=n*w,f.g=a*w,f.b=r*w,o&&m>230&&m<242&&g>40&&g<216&&(g+m)%24<12&&(f.r=o[0]*.9,f.g=o[1]*.9,f.b=o[2]*.9),f.h=x*.7+A*.9+y*.1-p},{normalStrength:3})}function t2(i="tiles",t="#d8d2c8",e="#5a5650",s=128){const n=xs(41),[a,r,o]=je(t),[c,l,h]=je(e);return is(`tiles:${i}:${t}:${e}:${s}`,(u,f,d,g,m)=>{const v=d%s,p=g%s,x=Math.min(v,p,s-1-v,s-1-p),y=x<3,b=Math.floor(d/s)*7+Math.floor(g/s)*13,A=He(n,u,f,8,4),w=(b*9301+49297)%233280/233280,S=.86+A*.16+w*.08;y?(m.r=c,m.g=l,m.b=h,m.h=0):(m.r=a*S,m.g=r*S,m.b=o*S,m.h=Math.min(1,x/5)*.8+A*.1)},{normalStrength:3})}function Zf(i="sand",t="#d9a86c"){const e=xs(51),[s,n,a]=je(t);return is(`sand:${i}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,4,5),f=Math.sin((o*12+u*2.2)*Math.PI*2)*.5+.5,d=l%128,g=(c+Math.floor(l/128)%2*128)%256,m=d<3||g<3,v=.8+f*.12+u*.18-(m?.3:0);h.r=s*v,h.g=n*v,h.b=a*v,h.h=(m?0:.6)+f*.2+u*.2},{normalStrength:2.5})}function e2(i="ice"){const t=xs(61);return is(`ice:${i}`,(e,s,n,a,r)=>{const o=He(t,e,s,4,6),c=He(t,e+3.1,s+1.7,8,4),l=Math.abs(c-.5)<.012?1:0,h=.85+o*.2;r.r=190*h+l*50,r.g=225*h+l*30,r.b=250*h,r.h=o*.5-l*.6},{normalStrength:1.6})}function s2(i="basalt"){const t=xs(71);return is(`basalt:${i}`,(e,s,n,a,r)=>{const o=He(t,e,s,4,6,.6),c=He(t,e+5.2,s+2.3,4,5),l=Math.max(0,1-Math.abs(c-.5)*40),h=.18+o*.25;r.r=60*h*2.2,r.g=52*h*2,r.b=50*h*2,r.h=o-l*.8,r.er=255*l,r.eg=90*l,r.eb=10*l},{normalStrength:3,emissive:!0})}function i2(i="marble",t="#f2efe9",e="#8c8478"){const s=xs(81),[n,a,r]=je(t),[o,c,l]=je(e);return is(`marble:${i}:${t}:${e}`,(h,u,f,d,g)=>{const m=He(s,h,u,4,6),v=Math.abs(Math.sin((h*3+u*2+m*3.5)*Math.PI)),p=Math.pow(1-v,12)*.85,x=.92+m*.08;g.r=n*x*(1-p)+o*p,g.g=a*x*(1-p)+c*p,g.b=r*x*(1-p)+l*p;const y=f%256,b=d%256,A=Math.min(y,b,255-y,255-b);g.h=Math.min(1,A/4)*.5+m*.05},{normalStrength:2})}function Jf(i="neon",t="#0b0f1e",e="#00e5ff",s=64){const n=xs(91),[a,r,o]=je(t),[c,l,h]=je(e);return is(`neon:${i}:${t}:${e}:${s}`,(u,f,d,g,m)=>{const v=d%s,p=g%s,x=Math.min(v,p,s-v,s-p),y=Math.max(0,1-x/2.2),b=d%(s*4)<3||g%(s*4)<3?1:0,A=He(n,u,f,8,3),w=.8+A*.4;m.r=a*w+c*y*.25,m.g=r*w+l*y*.25,m.b=o*w+h*y*.25,m.h=.5-y*.3+A*.1;const S=Math.max(y*.7,b*1);m.er=c*S,m.eg=l*S,m.eb=h*S},{normalStrength:1.5,emissive:!0})}function Qf(i="hex",t="#1a2030",e="#4cc9ff"){const s=xs(101),[n,a,r]=je(t),[o,c,l]=je(e);return is(`hex:${i}:${t}:${e}`,(h,u,f,d,g)=>{const v=Math.sqrt(3)*32,p=f/v,x=d/(1.5*32);let y=Math.floor(x),b=Math.floor(p-(y&1)*.5),A=1e9,w=1e9;for(let k=-1;k<=1;k++)for(let z=-1;z<=1;z++){const L=y+k,V=(b+z+(L&1)*.5+.5)*v,$=L*1.5*32+32,Y=Math.hypot(f-V,d-$);Y<A?(w=A,A=Y):Y<w&&(w=Y)}const S=w-A,C=Math.max(0,1-S/3),_=.7+He(s,h,u,8,3)*.5;g.r=n*_,g.g=a*_,g.b=r*_,g.h=Math.min(1,S/8)*.8,g.er=o*C*.9,g.eg=c*C*.9,g.eb=l*C*.9},{normalStrength:2.5,emissive:!0})}function tp(i="hazard"){return is(`hazard:${i}`,(t,e,s,n,a)=>{const r=(s+n)%128<64;a.r=r?235:25,a.g=r?180:25,a.b=r?20:28,a.h=r?.6:.4},{w:256,h:256,normalStrength:1})}function hd(i="lava"){const t=xs(111);return is(`lava:${i}`,(e,s,n,a,r)=>{const o=He(t,e,s,4,6,.6),c=He(t,e+o*.3,s+o*.2,4,5),l=Math.pow(Math.max(0,c-.38)/.62,1.5),h=1-l;r.r=30+l*225,r.g=10+l*120,r.b=8+l*20,r.h=h,r.er=255*l,r.eg=110*l*l+30*l,r.eb=10*l},{normalStrength:3,emissive:!0})}function ud(i="toxic"){const t=xs(121);return is(`toxic:${i}`,(e,s,n,a,r)=>{const o=He(t,e,s,4,5),c=He(t,e*2+1.3,s*2+.4,8,3),l=c>.66?(c-.66)*3:0;r.r=40+o*60,r.g=160+o*90,r.b=30+o*30,r.h=o+l,r.er=60*o+120*l,r.eg=200*o+55*l,r.eb=20},{normalStrength:2,emissive:!0})}function dd(i="void",t="#b04cff"){const[e,s,n]=je(t);return is(`void:${i}:${t}`,(a,r,o,c,l)=>{const u=o%128,f=c%128,d=Math.min(u,f,128-u,128-f),g=Math.max(0,1-d/3);l.r=6,l.g=4,l.b=14,l.h=.5,l.er=e*g,l.eg=s*g,l.eb=n*g},{normalStrength:1,emissive:!0})}function fd(i="water",t="#1d6f9a"){const e=xs(131),[s,n,a]=je(t);return is(`water:${i}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,8,5),f=.7+u*.5;h.r=s*f,h.g=n*f,h.b=a*f,h.h=u},{normalStrength:4})}function ep(i="grass",t="#5c9a3c"){const e=xs(141),[s,n,a]=je(t);return is(`grass:${i}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,8,6,.6),f=He(e,r*4,o*4,64,2),d=.65+u*.4+f*.2;h.r=s*d,h.g=n*d,h.b=a*d,h.h=u*.5+f*.5},{normalStrength:2})}function n2(i="wood",t="#9b6a3f"){const e=xs(151),[s,n,a]=je(t);return is(`wood:${i}:${t}`,(r,o,c,l,h)=>{const u=Math.floor(c/64),f=He(e,r*.25+u*.13,o*4,4,5),d=Math.sin((f*18+u)*Math.PI)*.5+.5,g=c%64<2?1:0,m=.7+d*.2+f*.15-g*.4;h.r=s*m,h.g=n*m,h.b=a*m,h.h=.5+d*.2-g},{normalStrength:2})}function la(){const i="sprite:soft";if(Oe.has(i))return Oe.get(i);const t=ci(64,64),e=t.getContext("2d"),s=e.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,64,64);const n=li(t,{repeat:!1});return Oe.set(i,n),n}function pd(i="#00ffc8"){const t=`arrow:${i}`;if(Oe.has(t))return Oe.get(t);const e=ci(128,256),s=e.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,128,256),s.strokeStyle=i,s.lineWidth=16,s.lineJoin="round",s.shadowColor=i,s.shadowBlur=12;for(let a=0;a<2;a++){const r=a*128+96;s.beginPath(),s.moveTo(20,r),s.lineTo(64,r-56),s.lineTo(108,r),s.stroke()}const n=li(e);return Oe.set(t,n),n}function sp(i,t="#ffffff",e="#00e5ff",s=1024,n=256){const a=`label:${i}:${t}:${e}:${s}`;if(Oe.has(a))return Oe.get(a);const r=ci(s,n),o=r.getContext("2d");o.clearRect(0,0,s,n),o.font=`800 ${Math.floor(n*.7)}px "Barlow Condensed", Arial, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.shadowColor=e,o.shadowBlur=28,o.fillStyle=t,o.fillText(i,s/2,n/2+4),o.shadowBlur=0,o.fillText(i,s/2,n/2+4);const c=li(r,{repeat:!1});return Oe.set(a,c),c}const Il=new Map;let eo=null;function zo(i){if(Il.has(i))return Il.get(i);eo=eo||new vh;const t=(s,n)=>(s.wrapS=s.wrapT=Ks,s.anisotropy=_h,n&&(s.colorSpace=ze),s),e={map:t(eo.load(`assets/tex/${i}_c.jpg`),!0),normalMap:t(eo.load(`assets/tex/${i}_n.jpg`),!1)};return Il.set(i,e),e}function a2(i="#f08a24",t="#3a2208",e=null){const s=`blocktop:${i}:${t}:${e}`;if(Oe.has(s))return Oe.get(s);const n=256,a=ci(n,n),r=a.getContext("2d"),o=r.createLinearGradient(0,0,n,n);o.addColorStop(0,Bc(i,1.12)),o.addColorStop(1,Bc(i,.9)),r.fillStyle=o,r.fillRect(0,0,n,n);const c=Ts(7);for(let f=0;f<1400;f++)r.fillStyle=c()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",r.fillRect(c()*n,c()*n,2,2);r.lineWidth=16,r.strokeStyle=e||t,r.strokeRect(8,8,n-16,n-16),r.lineWidth=3,r.strokeStyle="rgba(255,255,255,0.35)",r.strokeRect(18,18,n-36,n-36),r.strokeStyle="rgba(0,0,0,0.25)",r.lineWidth=2,r.strokeRect(40,40,n-80,n-80),r.strokeStyle=e||"rgba(0,0,0,0.3)",r.lineWidth=5,r.beginPath(),r.moveTo(n/2,n/2-22),r.lineTo(n/2+22,n/2),r.lineTo(n/2,n/2+22),r.lineTo(n/2-22,n/2),r.closePath(),r.stroke();const l=li(a,{repeat:!1});let h=null;if(e){const f=ci(n,n),d=f.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,n,n),d.lineWidth=16,d.strokeStyle=e,d.strokeRect(8,8,n-16,n-16),d.lineWidth=5,d.beginPath(),d.moveTo(n/2,n/2-22),d.lineTo(n/2+22,n/2),d.lineTo(n/2,n/2+22),d.lineTo(n/2-22,n/2),d.closePath(),d.stroke(),h=li(f,{repeat:!1})}const u={map:l,emissiveMap:h};return Oe.set(s,u),u}function r2(i="#f08a24",t="#3a2208"){const e=`blockside:${i}:${t}`;if(Oe.has(e))return Oe.get(e);const s=ci(256,64),n=s.getContext("2d");n.fillStyle=Bc(i,.72),n.fillRect(0,0,256,64),n.fillStyle=t,n.fillRect(0,0,256,8),n.fillRect(0,56,256,8),n.fillStyle="rgba(255,255,255,0.15)",n.fillRect(0,8,256,3);const a={map:li(s)};return Oe.set(e,a),a}function o2(i="#ffffff"){const t=`arrowdecal:${i}`;if(Oe.has(t))return Oe.get(t);const e=ci(256,256),s=e.getContext("2d");s.clearRect(0,0,256,256),s.fillStyle=i,s.globalAlpha=.85;for(let a=0;a<2;a++){const r=150-a*80;s.beginPath(),s.moveTo(48,r+40),s.lineTo(128,r-30),s.lineTo(208,r+40),s.lineTo(176,r+40),s.lineTo(128,r),s.lineTo(80,r+40),s.closePath(),s.fill()}const n=li(e,{repeat:!1});return Oe.set(t,n),n}function Bc(i,t){const[e,s,n]=je(i),a=r=>Math.max(0,Math.min(255,Math.round(r*t)));return`rgb(${a(e)},${a(s)},${a(n)})`}const ca=new Map;function l2(i,t){switch(i.tex){case"dev":return jf(t,i.base,i.line,{label:i.label});case"neon":return Jf(t,i.base,i.glow);case"metal":return Qy(t,i.base,i.accent);case"sand":return Zf(t,i.base);case"tiles":return t2(t,i.base,i.grout);case"ice":return e2(t);case"concrete":return cd(t,i.base);case"basalt":return s2(t);case"marble":return i2(t,i.base,i.vein);case"hex":return Qf(t,i.base,i.glow);case"hazard":return tp(t);case"wood":return n2(t,i.base);case"grass":return ep(t,i.base);default:return cd(t,i.base||"#999999")}}function Js(i,t,e,s={}){var o,c,l,h;const n=`${i}:${t}:${s.tint||""}`;if(ca.has(n))return ca.get(n);const a=l2(e,`${i}-${t}`),r=new ee({map:a.map,normalMap:a.normalMap,normalScale:new Z(.9,.9),roughness:(o=e.rough)!=null?o:.7,metalness:(c=e.metal)!=null?c:0,color:s.tint?new st(s.tint):new st(16777215)});return a.emissiveMap&&(r.emissiveMap=a.emissiveMap,r.emissive=new st(16777215),r.emissiveIntensity=(l=s.emissiveIntensity)!=null?l:1.6),s.emissive&&(r.emissive=new st(s.emissive),r.emissiveIntensity=(h=s.emissiveIntensity)!=null?h:.3),ca.set(n,r),r}function Qs(i,t=2){const e=`glow:${i}:${t}`;if(ca.has(e))return ca.get(e);const s=new st(i).multiplyScalar(t),n=new Xe({color:s,toneMapped:!0});return ca.set(e,n),n}const Ul=new Map,ha=new Map;function Ge(i,t){if(ha.has(i))return ha.get(i);const e=new ee({flatShading:!0,roughness:.85,metalness:0,...t});return ha.set(i,e),e}function Nl(i,t,e,s=1,n=.7){if(ha.has(i))return ha.get(i);const r=zo(t).map.clone();r.needsUpdate=!0,r.repeat.set(s,s);const o=new ee({map:r,color:new st(e),roughness:n,metalness:0});return ha.set(i,o),o}const c2=i=>i.index?i.toNonIndexed():i;function Ce(i){const t=dr(i.map(c2));return i.forEach(e=>e.dispose()),t.computeVertexNormals(),t}function Hi(i,t,e){const s=new Zi(e),n=i.attributes.position,a=new Map;for(let r=0;r<n.count;r++){const o=`${n.getX(r).toFixed(3)},${n.getY(r).toFixed(3)},${n.getZ(r).toFixed(3)}`;a.has(o)||a.set(o,[(s.float()-.5)*t,(s.float()-.5)*t,(s.float()-.5)*t]);const c=a.get(o);n.setXYZ(r,n.getX(r)+c[0],n.getY(r)+c[1],n.getZ(r)+c[2])}return i}function md(i,t){const e=new Cs(i,t,8,2),s=e.attributes.position;for(let n=0;n<s.count;n++){const a=s.getX(n)+i/2,r=s.getY(n),o=a/i;s.setXYZ(n,a,-o*o*i*.42+Math.abs(r)*.2,r*(1-o*.85))}return e.rotateX(-Math.PI/2),e}const Hc={palm(){const i=[];let t=0,e=0;for(let a=0;a<9;a++){const r=new te(9-a*.45,11-a*.45,46,7,1),o=a*a*.55;r.translate(o,e+23,0),i.push(r),t=o,e+=44}const s=[];for(let a=0;a<9;a++){const r=md(210+a%3*25,52);r.rotateZ(.25),r.rotateY(a*(Math.PI*2/9)+a%2*.2),r.translate(t,e,0),s.push(r)}const n=[];for(let a=0;a<3;a++){const r=new Us(10,0);r.translate(t+Math.cos(a*2.1)*12,e-10,Math.sin(a*2.1)*12),n.push(r)}return[{geo:Ce(i),mat:Ge("palmTrunk",{color:"#9a7350"})},{geo:Ce(s),mat:Ge("palmLeaf",{color:"#3fae4e",side:cs})},{geo:Ce(n),mat:Ge("palmNut",{color:"#6b4a2b"})}]},cherry(){const i=new te(10,17,170,7);i.translate(0,85,0);const t=new te(6,9,110,6);t.rotateZ(.8),t.translate(-38,185,0);const e=new te(6,9,100,6);e.rotateZ(-.7),e.translate(36,180,10);const s=[];return[[0,250,0,90],[-80,225,20,70],[80,220,-10,72],[10,300,-30,66],[-40,280,-60,58],[50,270,60,60],[-20,210,80,55]].forEach(([a,r,o,c],l)=>s.push(Hi(new Us(c,1),c*.25,40+l).translate(a,r,o))),[{geo:Ce([i,t,e]),mat:Ge("cherryBark",{color:"#5d3b33"})},{geo:Ce(s),mat:Ge("cherryBloom",{color:"#ffa6cf"}),tint:!0}]},pine(){const i=new te(9,13,90,7);i.translate(0,45,0);const t=[];return[[120,150,70],[98,130,150],[74,112,225],[48,90,295]].forEach(([e,s,n])=>{const a=new ni(e,s,9);a.translate(0,n+s/2-20,0),t.push(a)}),[{geo:Ce([i]),mat:Ge("pineBark",{color:"#5a3d28"})},{geo:Ce(t),mat:Ge("pineLeaf",{color:"#2f7d4f"}),tint:!0}]},pineSnow(){const i=Hc.pine(),t=[];return[[70,60,200],[52,50,270],[34,46,335]].forEach(([e,s,n])=>{const a=new ni(e,s,9);a.translate(0,n+s/2,0),t.push(a)}),i.push({geo:Ce(t),mat:Ge("snowCap",{color:"#f4fbff",roughness:.6})}),i},cypress(){const i=new te(7,10,60,6);i.translate(0,30,0);const t=Hi(new Us(1,2),.12,9);return t.scale(60,170,60),t.translate(0,210,0),[{geo:Ce([i]),mat:Ge("cypBark",{color:"#5a4030"})},{geo:Ce([t]),mat:Ge("cypLeaf",{color:"#2e6b3c"})}]},lolly(){const i=new te(9,12,170,8);i.translate(0,85,0);const t=new Us(92,2);return t.translate(0,230,0),[{geo:Ce([i]),mat:Ge("lollyStick",{color:"#f6efe4"})},{geo:Ce([t]),mat:Ge("lollyTop",{color:"#ffffff",roughness:.4}),tint:!0}]},column(){const i=new oe(76,22,76);i.translate(0,11,0);const t=new te(32,36,16,16);t.translate(0,30,0);const e=new te(24,27,330,16);e.translate(0,203,0);const s=new te(33,25,18,16);s.translate(0,377,0);const n=new oe(84,22,84);return n.translate(0,397,0),[{geo:Ce([i,t,e,s,n]),mat:Nl("propMarble","marble","#f6f2ea",1,.45)}]},columnBroken(){const i=new oe(76,22,76);i.translate(0,11,0);const t=new te(32,36,16,16);t.translate(0,30,0);const e=Hi(new te(24,27,150,12,3),3,77);e.translate(0,113,0);const s=Hi(new dh(26,0),6,78);return s.translate(55,20,30),[{geo:Ce([i,t,e,s]),mat:Nl("propMarble","marble","#f6f2ea",1,.45)}]},rock(){return[{geo:Ce([Hi(new Us(1,1),.35,5)]),mat:Ge("rock",{color:"#ffffff",roughness:.95}),tint:!0}]},cactus(){const i=new As(20,190,4,8);i.translate(0,115,0);const t=new As(13,70,4,8);t.translate(-44,140,0);const e=new As(13,40,4,8);e.rotateZ(Math.PI/2),e.translate(-24,112,0);const s=new As(12,56,4,8);s.translate(42,170,0);const n=new As(12,34,4,8);return n.rotateZ(Math.PI/2),n.translate(24,148,0),[{geo:Ce([i,t,e,s,n]),mat:Ge("cactus",{color:"#4f9e4a"})}]},bush(){const i=[[0,34,0,46],[-40,26,12,34],[38,24,-10,36],[8,30,38,30]].map(([t,e,s,n],a)=>Hi(new Us(n,1),n*.2,60+a).translate(t,e,s));return[{geo:Ce(i),mat:Ge("bush",{color:"#ffffff"}),tint:!0}]},fern(){const i=[];for(let t=0;t<7;t++){const e=md(120,30);e.rotateZ(.7),e.rotateY(t*.9),e.translate(0,18,0),i.push(e)}return[{geo:Ce(i),mat:Ge("fern",{color:"#3c9a3a",side:cs})}]},cloud(){const i=[[0,0,0,1],[-.9,-.15,.2,.7],[.95,-.1,-.1,.75],[.3,.35,.4,.6],[-.4,.3,-.45,.55],[1.6,-.3,.3,.45],[-1.6,-.3,-.2,.42]].map(([t,e,s,n],a)=>Hi(new Us(n,1),n*.15,90+a).translate(t,e,s));return[{geo:Ce(i),mat:Ge("cloud",{color:"#ffffff",emissive:"#c9dcf0",emissiveIntensity:.35,roughness:1}),noShadow:!0}]},island(){const i=Hi(new ni(1,1.7,9,3),.18,31);i.rotateX(Math.PI),i.translate(0,-.85-.08,0);const t=new te(1.04,.98,.16,9);return t.translate(0,-.08,0),[{geo:Ce([i]),mat:Ge("islandRock",{color:"#8a6f5a"})},{geo:Ce([t]),mat:Ge("islandGrass",{color:"#ffffff"}),tint:!0}]},post(){const i=new te(9,10,1,7);return i.translate(0,.5,0),[{geo:Ce([i]),mat:Nl("propWood","planks","#a07850",.5,.8)}]},torch(){const i=new te(6,8,150,6);i.translate(0,75,0);const t=new te(18,9,16,8);t.translate(0,158,0);const e=new ni(14,44,7);return e.translate(0,186,0),[{geo:Ce([i,t]),mat:Ge("torchWood",{color:"#4a3326"})},{geo:Ce([e]),mat:new Xe({color:new st("#ffb347").multiplyScalar(2.2)}),noShadow:!0}]},crystal(){const i=[[0,0,0,1,2.6],[.6,0,.3,.6,1.6],[-.55,0,-.2,.55,1.4]].map(([t,e,s,n,a],r)=>{const o=new ni(n,a,6);return o.translate(t,a/2,s),o.rotateZ((r-1)*.25),o});return[{geo:Ce(i),mat:Ge("crystal",{color:"#ffffff",roughness:.25,metalness:.1,emissive:"#222222"}),tint:!0}]}};function h2(i){return Ul.has(i)||Ul.set(i,Hc[i]?Hc[i]():[]),Ul.get(i)}function u2(i,t,e="high"){const s=[];if(!t||!t.length)return s;const n=e==="low"?.55:1,a=new Map;t.forEach((f,d)=>{n<1&&f.optional&&(d*2654435761>>>0)%100>n*100||(a.has(f.type)||a.set(f.type,[]),a.get(f.type).push(f))});const r=new de,o=new ji,c=new _s,l=new P,h=new P,u=new st;for(const[f,d]of a)for(const g of h2(f)){const m=new Uc(g.geo,g.mat,d.length);d.forEach((v,p)=>{c.set(0,v.ry||0,0),o.setFromEuler(c);const x=v.s||1;h.set((v.sx||1)*x,(v.sy||1)*x,(v.sz||1)*x),r.compose(l.set(v.pos[0],v.pos[1],v.pos[2]),o,h),m.setMatrixAt(p,r),g.tint&&m.setColorAt(p,u.set(v.color||"#ffffff"))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0),m.castShadow=!g.noShadow,m.receiveShadow=!0,m.computeBoundingSphere(),i.group.add(m),s.push(m)}return s}const Rs=new Map;function xi(i,t,e){var a,r,o,c;const s=`arch:${i}:${t}`;if(Rs.has(s))return Rs.get(s);let n;if(e.proc){const l=e.proc==="dev"?jf(`${i}-${t}`,e.base,e.line,{label:e.label}):e.proc==="neon"?Jf(`${i}-${t}`,e.base,e.glow):Qf(`${i}-${t}`,e.base,e.glow);n=new ee({map:l.map,normalMap:l.normalMap,roughness:(a=e.rough)!=null?a:.7,metalness:(r=e.metal)!=null?r:.05}),l.emissiveMap&&(n.emissiveMap=l.emissiveMap,n.emissive=new st(16777215),n.emissiveIntensity=1.4)}else{const l=zo(e.photo),h=l.map.clone();h.needsUpdate=!0;const u=l.normalMap.clone();u.needsUpdate=!0;const f=e.scale||1;h.repeat.set(f,f),u.repeat.set(f,f),n=new ee({map:h,normalMap:u,normalScale:new Z(1,1),color:new st(e.tint||"#ffffff"),roughness:(o=e.rough)!=null?o:.8,metalness:(c=e.metal)!=null?c:0})}return Rs.set(s,n),n}function so(i,t,e){const s=`archblock:${i}:${t}`;if(Rs.has(s))return Rs.get(s);if(e.photo){const l=zo(e.photo),h=f=>{var m;const d=l.map.clone();d.needsUpdate=!0,d.repeat.set(f,f);const g=l.normalMap.clone();return g.needsUpdate=!0,g.repeat.set(f,f),new ee({map:d,normalMap:g,color:new st(e.tint||"#ffffff"),roughness:(m=e.rough)!=null?m:.6,metalness:0})},u={top:h(1),side:h(1)};return Rs.set(s,u),u}const n=a2(e.color,e.edge,e.glow||null),a=r2(e.color,e.edge),r=new ee({map:n.map,roughness:.55,metalness:.1});n.emissiveMap&&(r.emissiveMap=n.emissiveMap,r.emissive=new st(16777215),r.emissiveIntensity=2.2);const o=new ee({map:a.map,roughness:.6,metalness:.1});e.glow&&(o.emissive=new st(e.glow),o.emissiveIntensity=.35);const c={top:r,side:o};return Rs.set(s,c),c}function io(i,t){const e=`archglow:${i}:${t}`;if(Rs.has(e))return Rs.get(e);const s=new Xe({color:new st(i).multiplyScalar(t)});return Rs.set(e,s),s}function d2(){const i="archhazard";if(Rs.has(i))return Rs.get(i);const e=tp("arch").map.clone();e.needsUpdate=!0,e.repeat.set(1,1);const s=new ee({map:e,roughness:.6});return Rs.set(i,s),s}class f2{constructor(t=1/256){this.pos=[],this.nrm=[],this.uv=[],this.scale=t}addPoly(t,e){let s;if(Math.abs(e[1])>.9)s=[1,0,0];else{s=Yi([0,1,0],e);const a=Math.hypot(...s);s=s.map(r=>r/a)}const n=Yi(e,s);for(let a=1;a<t.length-1;a++)for(const r of[t[0],t[a],t[a+1]])this.pos.push(r[0],r[1],r[2]),this.nrm.push(e[0],e[1],e[2]),this.uv.push(Ci(r,s)*this.scale,Ci(r,n)*this.scale)}addBox(t,e){const s=ko(t,e);for(const n of tr(s))this.addPoly(n.verts,n.normal)}geometry(){if(!this.pos.length)return null;const t=new ve;return t.setAttribute("position",new Wt(this.pos,3)),t.setAttribute("normal",new Wt(this.nrm,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.computeBoundingSphere(),t}}class gd{constructor(){this.top=[],this.side=[]}add(t,e){const s=new oe(e[0]-t[0],e[1]-t[1],e[2]-t[2]);s.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);const n=s.index.array,a=s.attributes.position,r=s.attributes.normal,o=s.attributes.uv;for(let c=0;c<6;c++){const l=c===2?this.top:this.side,h=c===0||c===1?e[2]-t[2]:e[0]-t[0];for(let u=0;u<6;u++){const f=n[c*6+u];l.push([a.getX(f),a.getY(f),a.getZ(f),r.getX(f),r.getY(f),r.getZ(f),c===2?o.getX(f):o.getX(f)*Math.max(1,h/96),o.getY(f)])}}s.dispose()}static geo(t){if(!t.length)return null;const e=new Float32Array(t.length*3),s=new Float32Array(t.length*3),n=new Float32Array(t.length*2);t.forEach((r,o)=>{e.set(r.slice(0,3),o*3),s.set(r.slice(3,6),o*3),n.set(r.slice(6,8),o*2)});const a=new ve;return a.setAttribute("position",new be(e,3)),a.setAttribute("normal",new be(s,3)),a.setAttribute("uv",new be(n,2)),a.computeBoundingSphere(),a}}function p2(i){const t=Le[i];return{style:t,wall:xi(i,"wall",t.wall),pillar:xi(i,"pillar",t.pillar),floor:xi(i,"floor",t.floor),finish:xi(i,"floor",t.floor),stem:xi(i,"stem",t.stem),ceiling:xi(i,"ceiling",t.ceiling),ramp:xi(i,"ramp",t.ramp||t.pillar),rampEdge:io(t.trim,1.25),beam:xi(i,"beam",t.beam),pitfloor:xi(i,"pitfloor",t.pitfloor),block:so(i,"block",t.block),special:so(i,"special",t.special),fragile:so(i,"fragile",t.fragile),ice:so(i,"ice",{color:"#cfeeff",edge:"#3d7fb8"}),trim:io(t.trim,1.6),lamp:io(t.lamp,3.2),panel:io(t.lamp,1.6),cornice:new ee({color:new st(t.cornice),roughness:.6,metalness:.3}),hazard:d2()}}function vd(i,t,e){const s={meshes:[],geos:[],brushes:[],fragiles:[],sprites:[]},n=new Map,a=d=>(n.has(d)||n.set(d,new f2),n.get(d)),r=new Map,o=d=>(r.has(d)||r.set(d,new gd),r.get(d)),c=new Map,l=new Map;for(const d of t.blocks||[]){const g=d.stemTo!=null?{...d,min:[d.min[0],d.stemTo,d.min[2]]}:d,m=Cp(g,{kind:d.kind,material:d.mat,data:d.data||null});if(d.brush=m,d.landing&&(m.landing=!0),m.center=[(d.min[0]+d.max[0])/2,d.max[1],(d.min[2]+d.max[2])/2],i.world.add(m),s.brushes.push(m),d.kind==="fragile"){const v=e.fragile;s.fragiles.push(i._buildFragile(d,m,v.top,v.side,!0));continue}if(d.shape){const v=d.shape==="hex"?6:d.shape==="diamond"?4:12,p=Math.min(d.max[0]-d.min[0],d.max[2]-d.min[2])/2,x=d.shape==="diamond"?p*1.25:p/Math.cos(Math.PI/v),y=(d.min[0]+d.max[0])/2,b=(d.min[2]+d.max[2])/2,A=d.stemTo!=null?d.stemTo:d.min[1],w=d.max[1],S=w-A,C=d.shape==="hex"?Math.PI/6:0,M=new te(x,x,S,v,1,!0,C),_=M.attributes.uv;for(let L=0;L<_.count;L++)_.setXY(L,_.getX(L)*(2*Math.PI*x/160),_.getY(L)*(S/160));M.translate(y,A+S/2,b);const k=new or(x,v,0);k.rotateX(-Math.PI/2),k.translate(y,w,b);const z=d.mat in e&&e[d.mat].top?d.mat:"block";c.has(z)||(c.set(z,[]),l.set(z,[])),c.get(z).push(k),l.get(z).push(M)}else if(d.cap)o(d.mat in e?d.mat:"block").add(d.min,d.max);else for(const v of tr(m))a(v.normal[1]>.7?d.mat==="finish"?"finish":"floor":"wall").addPoly(v.verts,v.normal)}for(const d of t.solids||[]){const g=ko(d.min,d.max,{kind:"solid",material:d.mat});i.world.add(g),s.brushes.push(g),a(d.mat in e?d.mat:"wall").addBox(d.min,d.max)}for(const d of t.decor||[])a(d.mat in e?d.mat:"trim").addBox(d.min,d.max);for(const d of t.ramps||[]){const g=qc(d.pts,{kind:"solid",material:"ramp",rideDist:d.rideDist});i.world.add(g),s.brushes.push(g);for(const C of tr(g))a("ramp").addPoly(C.verts,C.normal);const m=d.pts.T0,v=d.pts.T1,p=v[0]-m[0],x=v[2]-m[2],y=Math.hypot(p,x)||1,b=-x/y*5,A=p/y*5,w=a("rampEdge"),S=[[m[0]-b,m[1]+1.5,m[2]-A],[m[0]+b,m[1]+1.5,m[2]+A],[v[0]+b,v[1]+1.5,v[2]+A],[v[0]-b,v[1]+1.5,v[2]-A]];w.addPoly(S,[0,1,0]),w.addPoly(S.slice().reverse(),[0,1,0])}for(const[d,g]of n){const m=g.geometry();if(!m)continue;const v=e[d]&&e[d].isMaterial?e[d]:e.wall,p=new dt(m,v),x=d==="trim"||d==="lamp"||d==="panel"||d==="rampEdge";p.castShadow=!x&&d!=="ceiling",p.receiveShadow=!x,p.matrixAutoUpdate=!1,i.group.add(p),s.meshes.push(p),s.geos.push(m)}for(const[d,g]of r){const m=e[d]&&e[d].top?e[d]:e.block;for(const[v,p]of[[g.top,m.top],[g.side,m.side]]){const x=gd.geo(v);if(!x)continue;const y=new dt(x,p);y.castShadow=!0,y.receiveShadow=!0,y.matrixAutoUpdate=!1,i.group.add(y),s.meshes.push(y),s.geos.push(x)}}for(const[d,g]of c){const m=e[d]&&e[d].top?e[d]:e.block;for(const[v,p]of[[g,m.top],[l.get(d),m.side]]){const x=dr(v);v.forEach(b=>b.dispose());const y=new dt(x,p);y.castShadow=!0,y.receiveShadow=!0,y.matrixAutoUpdate=!1,i.group.add(y),s.meshes.push(y),s.geos.push(x)}}s.instanced=u2(i,t.props,i.quality);for(const d of t.liquids||[]){const g=d.max[0]-d.min[0],m=d.max[2]-d.min[2],v=new Cs(g,m);v.rotateX(-Math.PI/2);const p=v.attributes.uv,x=v.attributes.position;for(let b=0;b<p.count;b++)p.setXY(b,(x.getX(b)+(d.min[0]+d.max[0])/2)/512,(x.getZ(b)+(d.min[2]+d.max[2])/2)/512);const y=new dt(v,i.liquidMaterial(d.type));y.position.set((d.min[0]+d.max[0])/2,d.min[1],(d.min[2]+d.max[2])/2),y.receiveShadow=!0,i.group.add(y),s.meshes.push(y),s.geos.push(v)}const h=la(),u=e.style;for(const d of t.lamps||[]){const g=new _o(new rr({map:h,color:new st(u.lamp),transparent:!0,opacity:.55,blending:ts,depthWrite:!1}));g.scale.setScalar(110),g.position.set(d.pos[0]+d.normal[0]*10,d.pos[1],d.pos[2]+d.normal[2]*10),i.group.add(g),s.meshes.push(g),s.sprites.push(g.material)}for(const d of t.signs||[]){const g=d.gold?"#ffe28a":d.big?u.trim:"#ffffff",m=sp(d.text,g,d.gold?"#ffb020":u.trim,1024,256),v=new Xe({map:m,transparent:!0,depthWrite:!1,color:new st(d.big?1.3:1.6,d.big?1.3:1.6,d.big?1.3:1.6),opacity:d.big?.75:1}),p=d.size*.25,x=new dt(new Cs(d.size,d.big?d.size*.25:p),v);d.big&&(x.geometry.dispose(),x.geometry=new Cs(d.size*1.6,d.size*.4)),x.position.set(d.pos[0]+d.normal[0]*1.5,d.pos[1],d.pos[2]+d.normal[2]*1.5),x.lookAt(x.position.x+d.normal[0],x.position.y,x.position.z+d.normal[2]),i.group.add(x),s.meshes.push(x),s.geos.push(x.geometry),s.sprites.push(v)}for(const d of t.arrows||[]){const g=new Xe({map:o2("#ffffff"),color:new st(u.trim).multiplyScalar(1.6),transparent:!0,depthWrite:!1}),m=new dt(new Cs(d.size,d.size),g);m.rotation.x=-Math.PI/2,m.rotation.z=Math.atan2(-d.dir[0],-d.dir[2]),m.position.set(d.pos[0],d.pos[1],d.pos[2]),i.group.add(m),s.meshes.push(m),s.geos.push(m.geometry),s.sprites.push(g)}const f=new ee({color:9081756,metalness:.9,roughness:.35});s.sprites.push(f);for(const d of t.ladders||[]){const g=[],m=Math.abs(d.normal[0])>.5?"z":"x",v=[(d.min[0]+d.max[0])/2,0,(d.min[2]+d.max[2])/2],p=m==="x"?(d.max[0]-d.min[0])/2:(d.max[2]-d.min[2])/2,x=d.max[1]-d.min[1];for(const A of[-1,1]){const w=new oe(5,x+24,5);w.translate(v[0]+(m==="x"?A*p*.8:0),d.min[1]+x/2,v[2]+(m==="z"?A*p*.8:0)),g.push(w)}for(let A=12;A<x;A+=18){const w=new oe(m==="x"?p*1.6:3,3,m==="z"?p*1.6:3);w.translate(v[0],d.min[1]+A,v[2]),g.push(w)}const y=dr(g);g.forEach(A=>A.dispose());const b=new dt(y,f);b.castShadow=!0,i.group.add(b),s.meshes.push(b),s.geos.push(y)}return s}function zl(i,t){for(const e of t.instanced||[])e.removeFromParent(),e.dispose();for(const e of t.meshes)e.removeFromParent();for(const e of t.geos)e.dispose();for(const e of t.sprites)e.dispose();for(const e of t.brushes)i.world.remove(e);for(const e of t.fragiles){e.mesh.removeFromParent();const s=i.fragiles.indexOf(e);s>=0&&i.fragiles.splice(s,1)}}const Ro=1/256,m2=qc;class g2{constructor(){this.pos=[],this.nrm=[],this.uv=[]}addPoly(t,e){let s;if(Math.abs(e[1])>.9)s=[1,0,0];else{s=Yi([0,1,0],e);const a=Math.hypot(...s);s=s.map(r=>r/a)}const n=Yi(e,s);for(let a=1;a<t.length-1;a++)for(const r of[t[0],t[a],t[a+1]])this.pos.push(r[0],r[1],r[2]),this.nrm.push(e[0],e[1],e[2]),this.uv.push(Ci(r,s)*Ro,Ci(r,n)*Ro)}geometry(){if(!this.pos.length)return null;const t=new ve;return t.setAttribute("position",new Wt(this.pos,3)),t.setAttribute("normal",new Wt(this.nrm,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.computeBoundingSphere(),t}}const Fl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,v2=`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 2.2);
  float lines = 0.55 + 0.45 * sin(vUv.y * 60.0 - uTime * 5.0);
  float edge = smoothstep(0.0, 0.04, vUv.y) ;
  gl_FragColor = vec4(uColor, a * lines * uAlpha * edge + pow(1.0 - vUv.y, 30.0) * 0.6 * uAlpha);
}
`,xd=`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 1.5) * (0.5 + 0.5 * sin(vUv.y * 30.0 - uTime * 3.0));
  float side = 1.0 - abs(vUv.x - 0.5) * 2.0;
  gl_FragColor = vec4(uColor, a * uAlpha * 0.5 * (0.4 + 0.6 * side));
}
`;class x2{constructor(t,e,s){this.game=t,this.data=e,this.quality=s,this.theme=_n[e.theme],this.group=new ce,this.world=new Id,this.fragiles=[],this.animated=[],this.curtainMats=[],this.coreState=[],this.time=0,this.disposables=[],this.build()}build(){const t=this.data,e=this.theme,s=t.theme,n={top:Js(s,"top",e.top),side:Js(s,"side",e.side),special:Js(s,"special",e.special),start:Js(s,"special",e.special),finish:Js(s,"finishTop",e.special,{tint:"#ffe2a8"}),fragileTop:Js(s,"top",e.top,{tint:"#ff8f7a",emissive:"#ff2a00",emissiveIntensity:.25}),ice:Js(s,"iceTop",{tex:"ice",rough:.08,metal:.15}),ramp:Js(s,"rampSide",e.side.tex==="metal"?e.side:{...e.top})};if(n.fragileTop.emissiveMap==null&&!n.fragileTop.emissive&&(n.fragileTop.emissive=new st("#ff2a00")),this.mats=n,t.arch)this.archMats=p2(t.style),this.archPart=vd(this,t,this.archMats),this.mats.fragileTop=this.archMats.fragile.top;else{const a=this._buildGeometry(t.blocks,t.ramps);this.staticMeshes=a.meshes,this.disposables.push(...a.geos)}this._buildZones(),this._buildBoosters(),this._buildLaunchers(),this._buildCoins(),this._buildCores(),this._buildTargets(),t.arch||this._buildFailPlane(),(!t.arch||!this.archMats.style.roof)&&this._buildDecor(),this._buildParticles()}liquidMaterial(t){if(this._liquids=this._liquids||{},this._liquids[t])return this._liquids[t];let e;switch(t){case"lava":{const s=zo("lava");hd(),e=new ee({map:s.map,normalMap:s.normalMap,emissiveMap:s.map,emissive:16777215,emissiveIntensity:1.5,roughness:.85});break}case"toxic":{const s=ud();e=new ee({map:s.map,normalMap:s.normalMap,emissiveMap:s.emissiveMap,emissive:16777215,emissiveIntensity:1.3,roughness:.25});break}case"void":{const s=dd("void",this.theme.failColor||"#b04cff");e=new ee({map:s.map,emissiveMap:s.emissiveMap,emissive:16777215,emissiveIntensity:1.6,roughness:.4,metalness:.6});break}case"water":default:{const s=fd("water","#1d6f9a");e=new ee({color:new st("#1a5f86"),normalMap:s.normalMap,normalScale:new Z(.7,.7),roughness:.05,metalness:.4,envMapIntensity:1.6,transparent:!0,opacity:.92})}}return this._liquids[t]=e,this.liquidMats=this.liquidMats||[],this.liquidMats.push({mat:e,type:t}),this.disposables.push(e),e}_buildGeometry(t,e){const s=this.mats,n=this.theme,a=new Map,r=l=>(a.has(l)||a.set(l,new g2),a.get(l)),o=[],c={meshes:[],brushes:[],geos:[],fragiles:[]};for(const l of t){const h=l.kind,u=ko(l.min,l.max,{kind:h,material:l.mat,data:l.data||null});l.brush=u,this.world.add(u),c.brushes.push(u);const f=l.mat==="fragile"?"fragileTop":l.mat==="ice"?"ice":l.mat||"top";if(h==="fragile"){c.fragiles.push(this._buildFragile(l,u,s.fragileTop,s.side));continue}const d=tr(u);for(const v of d){const p=v.normal[1]>.7;r(p?f:"side").addPoly(v.verts,v.normal)}const g=l.max[1]-l.min[1],m=new oe(l.max[0]-l.min[0]+1.2,Math.min(5,g*.2),l.max[2]-l.min[2]+1.2);m.translate((l.min[0]+l.max[0])/2,l.max[1]-6,(l.min[2]+l.max[2])/2),o.push(m)}for(const l of e||[]){const h=m2(l.pts,{kind:"solid",material:"ramp"});this.world.add(h),c.brushes.push(h);for(const v of tr(h))r(v.normal[1]>.7?"top":"ramp").addPoly(v.verts,v.normal);const u=new P(...l.pts.T0),f=new P(...l.pts.T1),d=u.distanceTo(f),g=new oe(6,6,d),m=new de().lookAt(u,f,new P(0,1,0));g.applyMatrix4(m),g.translate((u.x+f.x)/2,(u.y+f.y)/2+1,(u.z+f.z)/2),o.push(g)}for(const[l,h]of a){const u=h.geometry();if(!u)continue;const f=new dt(u,s[l]||s.top);f.castShadow=!0,f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.updateMatrix(),this.group.add(f),c.meshes.push(f),c.geos.push(u)}if(o.length){const l=dr(o,!1);o.forEach(u=>u.dispose());const h=new dt(l,Qs(n.trim,n.trimIntensity));h.matrixAutoUpdate=!1,this.group.add(h),c.meshes.push(h),c.geos.push(l)}return c}appendChunk(t,e){const s=this._buildGeometry(t,[]),n=e.map(a=>({p:a,taken:!1}));return this.coinList.push(...n),{built:s,coinObjs:n}}appendArchChunk(t,e){const s=vd(this,t,this.archMats);this.fragiles.push(...s.fragiles.filter(a=>!this.fragiles.includes(a)));const n=e.map(a=>({p:a,taken:!1}));return this.coinList.push(...n),this.archChunks=this.archChunks||[],this.archChunks.push(s),{built:s,coinObjs:n}}removeArchChunk(t){zl(this,t.built),this.archChunks&&(this.archChunks=this.archChunks.filter(s=>s!==t.built));const e=new Set(t.coinObjs);this.coinList=this.coinList.filter(s=>!e.has(s))}removeChunk(t){for(const s of t.built.meshes)s.removeFromParent();for(const s of t.built.geos)s.dispose();for(const s of t.built.brushes)this.world.remove(s);for(const s of t.built.fragiles){s.mesh.removeFromParent();const n=this.fragiles.indexOf(s);n>=0&&this.fragiles.splice(n,1)}const e=new Set(t.coinObjs);this.coinList=this.coinList.filter(s=>!e.has(s))}_buildFragile(t,e,s,n,a=!1){const r=t.max[0]-t.min[0],o=t.max[1]-t.min[1],c=t.max[2]-t.min[2],l=new oe(r,o,c),h=l.attributes.uv;for(let g=0;g<(a?0:h.count);g++){const m=Math.floor(g/4),v=m<2?c:r,p=m===2||m===3?c:o;h.setXY(g,h.getX(g)*v*Ro,h.getY(g)*p*Ro)}const u=new dt(l,[n,n,s,n,n,n]);u.position.set((t.min[0]+t.max[0])/2,(t.min[1]+t.max[1])/2,(t.min[2]+t.max[2])/2),u.castShadow=!0,u.receiveShadow=!0;const f=new Af(new jx(l),new Ef({color:16734762,transparent:!0,opacity:.8}));u.add(f),this.group.add(u),this.disposables.push(l,f.geometry,f.material);const d={brush:e,mesh:u,home:u.position.clone(),state:"idle",t:0};return this.fragiles.push(d),d}touchFragile(t){const e=this.fragiles.find(s=>s.brush===t);e&&e.state==="idle"&&(e.state="shaking",e.t=0)}resetFragiles(){this.game&&(this.game.shadowKey="");for(const t of this.fragiles)t.state="idle",t.t=0,t.brush.active=!0,t.mesh.visible=!0,t.mesh.position.copy(t.home),t.mesh.rotation.set(0,0,0)}_curtain(t,e,s=80){const n=new Ie({vertexShader:Fl,fragmentShader:v2,uniforms:{uColor:{value:new st(e)},uTime:{value:0},uAlpha:{value:.32}},transparent:!0,depthWrite:!1,side:cs,blending:ts});this.curtainMats.push(n);const[a,r,o]=t.min,[c,,l]=t.max,h=[],u=(g,m,v,p)=>{const x=new Cs(g,s);x.rotateY(p),x.translate(m,r+s/2+.5,v),h.push(x)};u(c-a,(a+c)/2,o+1,0),u(c-a,(a+c)/2,l-1,0),u(l-o,a+1,(o+l)/2,Math.PI/2),u(l-o,c-1,(o+l)/2,Math.PI/2);const f=dr(h);h.forEach(g=>g.dispose());const d=new dt(f,n);return d.renderOrder=5,this.group.add(d),this.disposables.push(f,n),{mesh:d,mat:n}}_gate(t,e,s,n){const a=(t.min[0]+t.max[0])/2,r=(t.min[2]+t.max[2])/2,o=t.min[1],c=Math.min(t.max[0]-t.min[0],t.max[2]-t.min[2])*.92,l=new ce,h=this.mats.side,u=Qs(s,1.7),f=230;for(const p of[-1,1]){const x=new dt(new oe(22,f,22),h);x.position.set(p*c/2,f/2,0),x.castShadow=!0,l.add(x);const y=new dt(new oe(5,f*.85,2),u);y.position.set(p*c/2,f/2,11.5),l.add(y);const b=y.clone();b.position.z=-11.5,l.add(b)}const d=new dt(new oe(c+30,46,26),h);d.position.set(0,f,0),d.castShadow=!0,l.add(d);const g=sp(e,"#ffffff",s),m=new Xe({map:g,transparent:!0,depthWrite:!1,color:new st(1.6,1.6,1.6)});for(const p of[1,-1]){const x=new dt(new Cs(c*.8,c*.2),m);x.position.set(0,f+60,p*2),p<0&&(x.rotation.y=Math.PI),l.add(x)}const v=new dt(new oe(c+32,4,27),u);return v.position.set(0,f-25,0),l.add(v),l.position.set(a,o,r),l.rotation.y=n,this.group.add(l),this.disposables.push(m),l}_buildZones(){const t=this.data;if(t.zones.start){this.startCurtain=this._curtain(t.zones.start,"#3dff8b");const s=t.zones.start,n=t.spawn.yaw,a=-Math.sin(n),r=-Math.cos(n),o=(s.max[0]-s.min[0])/2,c={min:[s.min[0]+a*o,s.min[1],s.min[2]+r*o],max:[s.max[0]+a*o,s.max[1],s.max[2]+r*o]};t.arch||this._gate(c,"START","#3dff8b",n)}if(t.zones.end){this.endCurtain=this._curtain(t.zones.end,"#ffcc33",150),t.arch||this._gate(t.zones.end,"FINISH","#ffcc33",0);const s=t.zones.end,n=new dt(new ph(26,7,96,12),new ee({color:16765773,metalness:1,roughness:.2,emissive:10053120,emissiveIntensity:.6}));n.position.set((s.min[0]+s.max[0])/2,s.min[1]+130,(s.min[2]+s.max[2])/2),this.group.add(n),this.animated.push(a=>{n.rotation.y=a*1.2,n.position.y=s.min[1]+130+Math.sin(a*2)*8}),this.disposables.push(n.geometry,n.material)}this.cpVisuals=[];const e=new vs(70,4,12,64);this.disposables.push(e);for(const s of t.checkpoints){if(s.index===0){this.cpVisuals.push(null);continue}const n=this._curtain(s,"#36c6ff",90),a=(s.min[0]+s.max[0])/2,r=(s.min[2]+s.max[2])/2,o=Qs("#36c6ff",2.5).clone(),c=new dt(e,o);c.position.set(a,s.min[1]+110,r);const l=new dt(e,o);l.scale.setScalar(.7),c.add(l),this.group.add(c);const h=new Ie({vertexShader:Fl,fragmentShader:xd,uniforms:{uColor:{value:new st("#36c6ff")},uTime:{value:0},uAlpha:{value:1}},transparent:!0,depthWrite:!1,blending:ts,side:cs}),u=new dt(new te(60,60,t.arch?240:600,24,1,!0),h);u.geometry.translate(0,t.arch?120:300,0),u.position.set(a,s.min[1],r),this.group.add(u),this.curtainMats.push(h),this.disposables.push(o,h,u.geometry);const f={ring:c,ring2:l,ringMat:o,beamMat:h,curtain:n,reached:!1};this.cpVisuals.push(f),this.animated.push(d=>{c.rotation.y=d*.9,c.rotation.x=Math.sin(d*.7)*.3+Math.PI/2*0,l.rotation.x=d*1.7,c.position.y=s.min[1]+110+Math.sin(d*1.5+a)*6})}}markCheckpoint(t){const e=this.cpVisuals[t];if(!e||e.reached)return;e.reached=!0;const s=new st("#3dff8b");e.ringMat.color.copy(s).multiplyScalar(2.5),e.beamMat.uniforms.uColor.value.copy(s),e.curtain.mat.uniforms.uColor.value.copy(s)}resetCheckpoints(){for(const t of this.cpVisuals){if(!t)continue;t.reached=!1;const e=new st("#36c6ff");t.ringMat.color.copy(e).multiplyScalar(2.5),t.beamMat.uniforms.uColor.value.copy(e),t.curtain.mat.uniforms.uColor.value.copy(e)}}_buildLaunchers(){this.launchMeshes=[];for(const t of this.data.launchers||[]){const e=t.kind==="gate",s=new vs(t.r,e?15:9,10,56),n=new Xe({color:new st(e?"#ffbf1a":"#1fd6ff").multiplyScalar(1.15),toneMapped:!1}),a=new dt(s,n);a.position.set(t.pos[0],t.pos[1],t.pos[2]),a.rotation.order="YXZ",a.rotation.y=Math.atan2(t.dir[0],t.dir[1]);const r=new dt(new or(t.r*.96,48),new Xe({color:new st(e?"#ffb020":"#2fd0ff"),transparent:!0,opacity:.12,blending:ts,depthWrite:!1,side:cs}));a.add(r),this.group.add(a),this.launchMeshes.push(a),this.disposables.push(s,n,r.geometry,r.material)}}_buildBoosters(){const t=this.data,e=pd("#00ffd0"),s=pd("#ffb020");this.boosterMats=[];for(const n of t.boosters){const a=e.clone();a.needsUpdate=!0,a.wrapS=a.wrapT=Ks,a.repeat.set(1,1.5);const r=new Xe({map:a,transparent:!0,blending:ts,depthWrite:!1,color:new st(2,2,2)}),o=n.max[0]-n.min[0],c=new dt(new Cs(o,o),r);c.rotation.x=-Math.PI/2,c.rotation.z=Math.atan2(n.dir[0],n.dir[2])+Math.PI,c.position.set(n.pos[0],n.pos[1]+.8,n.pos[2]),this.group.add(c),this.boosterMats.push(a),this.disposables.push(a,r,c.geometry)}this.padVisuals=[];for(const n of t.pads){const a=new ce,r=new dt(new te(64,72,10,32),new ee({color:2239027,metalness:.9,roughness:.3}));r.position.y=5,a.add(r);const o=Qs("#ffb020",3),c=new dt(new vs(52,4,8,40),o);c.rotation.x=Math.PI/2,c.position.y=11,a.add(c);const l=new dt(new or(48,32),new Xe({map:s,transparent:!0,blending:ts,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=10.5,a.add(l);const h=new Ie({vertexShader:Fl,fragmentShader:xd,uniforms:{uColor:{value:new st("#ffb020")},uTime:{value:0},uAlpha:{value:1}},transparent:!0,depthWrite:!1,blending:ts,side:cs});this.curtainMats.push(h);const u=new dt(new te(50,50,260,24,1,!0),h);u.position.y=140,a.add(u),a.position.set(n.pos[0],n.pos[1],n.pos[2]),this.group.add(a),this.padVisuals.push({ring:c,g:a}),this.disposables.push(r.geometry,r.material,c.geometry,l.geometry,l.material,u.geometry,h),this.animated.push(f=>{c.scale.setScalar(1+Math.sin(f*6)*.06),l.rotation.z=f})}}_buildCoins(){const t=this.data,e=new te(11,11,3,24);e.rotateX(Math.PI/2);const s=new ee({color:16762941,metalness:1,roughness:.22,emissive:16751104,emissiveIntensity:.55});this.coinList=t.coins.map(n=>({p:n,taken:!1})),this.coinCap=t.endless?400:Math.max(1,t.coins.length),this.coinMesh=new Uc(e,s,this.coinCap),this.coinMesh.count=Math.min(this.coinCap,this.coinList.length),this.coinMesh.frustumCulled=!1,this.group.add(this.coinMesh),this.disposables.push(e,s),this._dummy=new Pe,this.updateCoins(0)}updateCoins(t){const e=this._dummy,s=Math.min(this.coinCap,this.coinList.length);this.coinMesh.count=s;for(let n=0;n<s;n++){const a=this.coinList[n],r=a.p;a.taken?e.scale.setScalar(1e-4):e.scale.setScalar(1),e.position.set(r[0],r[1]+Math.sin(t*2.5+n)*4,r[2]),e.rotation.set(0,t*2.4+n*.7,0),e.updateMatrix(),this.coinMesh.setMatrixAt(n,e.matrix)}this.coinMesh.instanceMatrix.needsUpdate=!0}resetCoins(){for(const t of this.coinList)t.taken=!1}_buildCores(){const t=this.data;this.cores=[];const e=new Us(16,0),s=new Us(24,1),n=new vs(30,1.6,6,48);this.disposables.push(e,s,n);const a=la();t.cores.forEach((r,o)=>{const c=new ce,l=new dt(e,new ee({color:12946431,emissive:10502399,emissiveIntensity:2.2,metalness:.3,roughness:.2,flatShading:!0})),h=new dt(s,new Xe({color:14264575,wireframe:!0,transparent:!0,opacity:.45})),u=new dt(n,Qs("#c77dff",2.2)),f=new dt(n,Qs("#7df9ff",2.2));f.scale.setScalar(1.25);const d=new _o(new rr({map:a,color:11758591,transparent:!0,blending:ts,depthWrite:!1,opacity:.8}));d.scale.setScalar(150),c.add(l,h,u,f,d),c.position.set(r[0],r[1],r[2]),this.group.add(c),this.cores.push({g:c,core:l,shell:h,r1:u,r2:f,pos:r,collected:!1,i:o}),this.disposables.push(l.material,h.material,d.material)})}_buildTargets(){this.targets=[];const t=this.data.targets||[];if(!t.length)return;const e=new Za(13,0);e.scale(1,1.7,1);const s=new Za(6,0),n=new vs(24,1.4,6,40);this.disposables.push(e,s,n);const a=la(),r=["#36e2ff","#ff3df0","#ffcc33"];t.forEach((o,c)=>{const l=new st(r[c%r.length]),h=new ce,u=new dt(e,new ee({color:l,emissive:l,emissiveIntensity:.7,metalness:.3,roughness:.1,flatShading:!0,transparent:!0,opacity:.88})),f=new dt(s,new Xe({color:l.clone().multiplyScalar(3)})),d=new dt(n,new Xe({color:l.clone().multiplyScalar(2),transparent:!0,opacity:.8}));d.rotation.x=Math.PI/2;const g=new _o(new rr({map:a,color:l,transparent:!0,blending:ts,depthWrite:!1,opacity:.6}));g.scale.setScalar(90),h.add(u,f,d,g),h.position.set(o[0],o[1],o[2]),this.group.add(h),this.disposables.push(u.material,f.material,d.material,g.material),this.targets.push({pos:o,g:h,ring:d,shell:u,color:l,broken:!1,i:c})})}resetTargets(){for(const t of this.targets||[])t.broken=!1,t.g.visible=!0}setCoreCollected(t,e){const s=this.cores[t];s&&(s.collected=e,s.g.visible=!e)}_buildFailPlane(){const t=this.data,e=this.theme,s=t.bounds,n=(s.min[0]+s.max[0])/2,a=(s.min[2]+s.max[2])/2,r=Math.max(s.max[0]-s.min[0],s.max[2]-s.min[2])+3e4;let o;const c=new Cs(r,r);c.rotateX(-Math.PI/2);const l=r/1024,h=f=>{f&&f.repeat.set(l,l)};switch(e.fail){case"lava":{const f=hd();o=new ee({map:f.map,normalMap:f.normalMap,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:2.2,roughness:.9});break}case"water":{const f=fd("water",e.failColor);o=new ee({color:new st(e.failColor),normalMap:f.normalMap,normalScale:new Z(.6,.6),roughness:.06,metalness:.35,envMapIntensity:1.4});break}case"void":{const f=dd("void",e.failColor);o=new ee({map:f.map,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:1.6,roughness:.4,metalness:.6});break}case"toxic":{const f=ud();o=new ee({map:f.map,normalMap:f.normalMap,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:1.4,roughness:.25});break}case"sand":{const f=Zf("quicksand","#a8743f");o=new ee({map:f.map,normalMap:f.normalMap,roughness:1});break}case"clouds":default:o=new Xe({color:16777215,transparent:!0,opacity:0,depthWrite:!1})}[o.map,o.normalMap,o.emissiveMap].forEach(h),this.failMat=o;const u=new dt(c,o);u.position.set(n,t.failY,a),u.receiveShadow=e.fail!=="lava"&&e.fail!=="void",this.group.add(u),this.failPlane=u,this.disposables.push(c,o)}_buildDecor(){const t=this.data,e=this.theme,s=new Zi((t.def&&t.def.seed||1)*31+7),n=t.path;if(!n.length)return;const a=this.quality,r=a==="low"?16:a==="medium"?28:40,o=[];let c=0;for(;o.length<r&&c<r*20;){c++;const d=n[s.int(0,n.length-1)],g=s.float(0,Math.PI*2),m=s.float(1700,6500),v=d[0]+Math.cos(g)*m,p=d[2]+Math.sin(g)*m;let x=!0;for(let y=0;y<n.length;y+=1){const b=n[y];if((b[0]-v)**2+(b[2]-p)**2<1400*1400){x=!1;break}}x&&o.push([v,d[1],p,s.next(),s.next()])}const l=t.failY,h=new Pe,u=(d,g,m,v,p=!1)=>{if(!m.length)return null;const x=new Uc(d,g,m.length);return m.forEach((y,b)=>{v(h,y,b),h.updateMatrix(),x.setMatrixAt(b,h.matrix)}),x.instanceMatrix.needsUpdate=!0,x.castShadow=p,x.receiveShadow=!0,this.group.add(x),this.disposables.push(d),x},f=this.mats.side;switch(this.mats.top,e.decor){case"pillars":{const d=new oe(1,1,1);u(d,f,o,(m,v)=>{const p=180+v[3]*420,x=900+v[4]*2600;m.position.set(v[0],l-200+x/2+v[1]*.3,v[2]),m.scale.set(p,x,p*(.6+v[4]*.8)),m.rotation.set(0,v[3]*3,0)});const g=new oe(1,1,1);u(g,Qs(e.trim,e.trimIntensity),o.filter((m,v)=>v%3===0),(m,v)=>{const p=180+v[3]*420,x=900+v[4]*2600;m.position.set(v[0],l-200+x*.82+v[1]*.3,v[2]),m.scale.set(p+6,14,p*(.6+v[4]*.8)+6),m.rotation.set(0,v[3]*3,0)});break}case"city":{const d=y2(e.accent,e.trim),g=new ee({color:1382442,metalness:.7,roughness:.35,emissiveMap:d,emissive:16777215,emissiveIntensity:1.1,map:d});d.repeat.set(1,2);const m=new oe(1,1,1);u(m,g,o,(p,x)=>{const y=260+x[3]*520,b=1400+x[4]*4200;p.position.set(x[0],l-400+b/2,x[2]),p.scale.set(y,b,y),p.rotation.set(0,0,0)}),this.disposables.push(g,d);const v=new Pi(18,8,6);u(v,Qs("#ff2050",4),o.filter((p,x)=>x%2===0),(p,x)=>{const y=1400+x[4]*4200;p.position.set(x[0],l-400+y+30,x[2]),p.scale.setScalar(1)});break}case"mesas":{const d=new te(.75,1,1,9,3);no(d,s,.08),u(d,f,o,(g,m)=>{const v=500+m[3]*1200,p=500+m[4]*1500;g.position.set(m[0],l-100+p/2,m[2]),g.scale.set(v,p,v*(.7+m[3]*.5)),g.rotation.set(0,m[4]*6,0)});break}case"crystals":{const d=new Za(1,0);d.scale(.35,1,.35);const g=new ee({color:10479871,metalness:.1,roughness:.05,emissive:2789375,emissiveIntensity:.35,transparent:!0,opacity:.85,envMapIntensity:2});u(d,g,o,(m,v)=>{const p=500+v[4]*1900;m.position.set(v[0],l+p*.3,v[2]),m.scale.set(p*.9,p,p*.9),m.rotation.set((v[3]-.5)*.5,v[4]*6,(v[4]-.5)*.5)}),this.disposables.push(g);break}case"spires":{const d=new ni(1,1,7,4);no(d,s,.06),u(d,f,o,(g,m)=>{const v=900+m[4]*2800,p=160+m[3]*360;g.position.set(m[0],l+v/2-60,m[2]),g.scale.set(p,v,p),g.rotation.set((m[3]-.5)*.2,m[4]*6,0)});break}case"islands":{const d=new ni(1,1,9,3);d.rotateX(Math.PI),no(d,s,.1);const g=ep("grass","#6fae46"),m=new ee({map:g.map,normalMap:g.normalMap,roughness:.95}),v=new te(1,1,1,9),p=Js("temple","rock",{tex:"concrete",base:"#9b8f80",rough:.95}),x=(y,b,A=0,w=1)=>{const S=250+b[3]*700,C=b[1]-300+(b[4]-.5)*900;y.position.set(b[0],C+A*S,b[2]),y.scale.set(S,S*(w===1?1.4:.08),S),y.rotation.set(0,b[3]*6,0)};u(d,p,o,(y,b)=>x(y,b,-.7)),u(v,m,o,(y,b)=>x(y,b,0,0)),this.disposables.push(m);break}case"tanks":{const d=new te(1,1,1,24),g=new ee({color:8029068,metalness:.85,roughness:.35});u(d,g,o,(p,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;p.position.set(x[0],l+b/2-50,x[2]),p.scale.set(y,b,y)});const m=new Pi(1,24,12,0,Math.PI*2,0,Math.PI/2);u(m,g,o,(p,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;p.position.set(x[0],l+b-50,x[2]),p.scale.set(y,y*.5,y)});const v=new te(1.02,1.02,1,24,1,!0);u(v,Qs(e.trim,2),o,(p,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;p.position.set(x[0],l+b*.7,x[2]),p.scale.set(y,24,y)}),this.disposables.push(g);break}case"asteroids":{const d=new Us(1,1);no(d,s,.25),d.computeVertexNormals();const g=Js("orbit","rock",{tex:"concrete",base:"#6b6670",rough:.95});u(d,g,o,(x,y)=>{const b=80+y[3]*600;x.position.set(y[0],y[1]+(y[4]-.5)*2400,y[2]),x.scale.set(b,b*(.6+y[4]*.6),b),x.rotation.set(y[3]*6,y[4]*6,0)});const m=new dt(new vs(2600,120,16,96),new ee({color:13159636,metalness:.9,roughness:.3})),v=t.bounds;m.position.set((v.min[0]+v.max[0])/2+6e3,1500,(v.min[2]+v.max[2])/2-5e3),m.rotation.set(1.1,.3,0),this.group.add(m);const p=new dt(new vs(2600,30,8,96),Qs("#4cc9ff",3));m.add(p),p.position.z=120,this.animated.push(x=>{m.rotation.z=x*.02}),this.disposables.push(m.geometry,m.material,p.geometry);break}}}_buildParticles(){const t=this.theme.particles;if(t==="none")return;const e=this.quality,s=e==="low"?150:e==="medium"?350:600,n=new ve,a=new Float32Array(s*3),r=new Float32Array(s);for(let h=0;h<s;h++)a[h*3]=(Math.random()-.5)*2400,a[h*3+1]=(Math.random()-.5)*1400,a[h*3+2]=(Math.random()-.5)*2400,r[h]=Math.random();n.setAttribute("position",new be(a,3));const o={snow:{color:16777215,size:7,add:!1,vy:-60,sway:30,opacity:.9},embers:{color:16742954,size:6,add:!0,vy:70,sway:40,opacity:1},dust:{color:16773328,size:4,add:!0,vy:4,sway:12,opacity:.4},sparks:{color:8058879,size:5,add:!0,vy:30,sway:10,opacity:.8},spores:{color:11206502,size:6,add:!0,vy:10,sway:25,opacity:.7},petals:{color:16765160,size:8,add:!1,vy:-30,sway:60,opacity:.9}}[t]||{color:16777215,size:4,add:!0,vy:0,sway:10,opacity:.5},c=new Cf({color:o.color,size:o.size,map:la(),transparent:!0,opacity:o.opacity,depthWrite:!1,blending:o.add?ts:yn,sizeAttenuation:!0}),l=new lh(n,c);l.frustumCulled=!1,this.group.add(l),this.particles={pts:l,pos:a,seed:r,cfg:o,N:s},this.disposables.push(n,c)}updateParticles(t,e){const s=this.particles;if(!s)return;const{pos:n,seed:a,cfg:r,N:o}=s,c=e.x,l=e.y,h=e.z,u=this.time;for(let f=0;f<o;f++){const d=f*3;n[d+1]+=r.vy*t*(.6+a[f]*.8),n[d]+=Math.sin(u*.7+a[f]*20)*r.sway*t,n[d+2]+=Math.cos(u*.6+a[f]*17)*r.sway*t;let g=n[d]-c,m=n[d+1]-l,v=n[d+2]-h;g>1200?n[d]-=2400:g<-1200&&(n[d]+=2400),m>700?n[d+1]-=1400:m<-700&&(n[d+1]+=1400),v>1200?n[d+2]-=2400:v<-1200&&(n[d+2]+=2400)}s.pts.geometry.attributes.position.needsUpdate=!0}update(t,e){if(this.launchMeshes){this._lt=(this._lt||0)+t;for(let n=0;n<this.launchMeshes.length;n++){const a=this.launchMeshes[n];a.rotation.z+=t*.9;const r=1+Math.sin(this._lt*4+n)*.05;a.scale.set(r,r,r)}}this.time+=t;const s=this.time;for(const n of this.animated)n(s);for(const n of this.curtainMats)n.uniforms.uTime.value=s;this.updateCoins(s);for(const n of this.targets||[])n.broken||(n.g.rotation.y=s*1.4+n.i,n.ring.rotation.y=s*2.2,n.ring.rotation.x=Math.PI/2+Math.sin(s*1.3+n.i)*.4,n.g.position.y=n.pos[1]+Math.sin(s*2+n.i)*5);for(const n of this.cores)n.collected||(n.core.rotation.y=s*1.5,n.core.rotation.x=s*.7,n.shell.rotation.y=-s*.6,n.r1.rotation.x=s*2,n.r1.rotation.y=s*.5,n.r2.rotation.y=s*1.6,n.r2.rotation.z=s*.8,n.g.position.y=n.pos[1]+Math.sin(s*2+n.i)*6);if(this.boosterMats)for(const n of this.boosterMats)n.offset.y=-s*1.6;if(this.liquidMats)for(const{mat:n,type:a}of this.liquidMats){const r=a==="lava"?.006:a==="water"?.012:a==="toxic"?.008:0;n.map&&n.map.offset.set(s*r,s*r*.7),n.normalMap&&n.normalMap.offset.set(-s*r*.8,s*r),n.emissiveMap&&n.emissiveMap.offset.set(s*r,s*r*.7),(a==="lava"||a==="toxic")&&(n.emissiveIntensity=1.3+Math.sin(s*1.4)*.3)}if(this.failMat){const n=this.theme.fail,a=n==="lava"?.004:n==="water"?.01:n==="toxic"?.006:0;this.failMat.map&&this.failMat.map.offset.set(s*a,s*a*.6),this.failMat.normalMap&&this.failMat.normalMap.offset.set(-s*a*.7,s*a),this.failMat.emissiveMap&&this.failMat.emissiveMap.offset.set(s*a,s*a*.6),(n==="lava"||n==="toxic")&&(this.failMat.emissiveIntensity=1.8+Math.sin(s*1.3)*.4)}for(const n of this.fragiles)n.state==="shaking"?(n.t+=t,n.mesh.position.set(n.home.x+(Math.random()-.5)*3,n.home.y+(Math.random()-.5)*2,n.home.z+(Math.random()-.5)*3),n.t>.42&&(n.state="falling",n.t=0,n.brush.active=!1,this.game.shadowKey="",n.vy=0,this.game&&this.game.onFragileBreak&&this.game.onFragileBreak(n))):n.state==="falling"?(n.t+=t,n.vy-=900*t,n.mesh.position.y+=n.vy*t,n.mesh.rotation.x+=t*.8,n.mesh.rotation.z+=t*.5,n.t>1.4&&(n.mesh.visible=!1,n.state="gone",n.t=0)):n.state==="gone"&&(n.t+=t,n.t>2.2&&(n.state="idle",n.brush.active=!0,n.mesh.visible=!0,n.mesh.position.copy(n.home),n.mesh.rotation.set(0,0,0)));e&&this.updateParticles(t,e)}dispose(){if(this.archPart&&zl(this,this.archPart),this.archChunks)for(const t of this.archChunks)zl(this,t);for(const t of this.disposables)try{t.dispose()}catch{}this.group.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.disposed}),this.group.removeFromParent()}}function no(i,t,e){const s=i.attributes.position,n=new Map;for(let a=0;a<s.count;a++){const r=`${s.getX(a).toFixed(3)},${s.getY(a).toFixed(3)},${s.getZ(a).toFixed(3)}`;let o=n.get(r);o||(o=[t.float(-e,e),t.float(-e,e),t.float(-e,e)],n.set(r,o)),s.setXYZ(a,s.getX(a)*(1+o[0]),s.getY(a)*(1+o[1]*.5),s.getZ(a)*(1+o[2]))}i.computeVertexNormals()}function y2(i,t){const e=document.createElement("canvas");e.width=128,e.height=512;const s=e.getContext("2d");s.fillStyle="#04050a",s.fillRect(0,0,128,512);for(let a=0;a<32;a++){const r=a*16+4,o=Math.random()<.12;for(let c=0;c<6;c++){const l=6+c*20;if(!(o||Math.random()<.28)){s.fillStyle="#0c1020",s.fillRect(l,r,14,9);continue}const u=Math.random();s.fillStyle=u<.6?"#ffd9a0":u<.8?i:t,s.globalAlpha=.55+Math.random()*.45,s.fillRect(l,r,14,9),s.globalAlpha=1}}s.fillStyle=t,s.fillRect(0,0,3,512);const n=new va(e);return n.colorSpace=ze,n.wrapS=n.wrapT=Ks,n.anisotropy=4,n}const b2=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w; // push to far plane
}
`,_2=`
precision highp float;
varying vec3 vDir;
uniform vec3 uTop, uHorizon, uBottom, uSun, uCloudColor;
uniform vec3 uSunDir;
uniform float uSunSize, uGlow, uClouds, uStars, uAurora, uNebula, uPlanet, uSynthSun, uTime;

float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), u.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) { s += noise(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}
float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash(i), n100 = hash(i + vec3(1,0,0)), n010 = hash(i + vec3(0,1,0)), n110 = hash(i + vec3(1,1,0));
  float n001 = hash(i + vec3(0,0,1)), n101 = hash(i + vec3(1,0,1)), n011 = hash(i + vec3(0,1,1)), n111 = hash(i + vec3(1,1,1));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y), mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
float fbm3(vec3 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += noise3(p) * a; p *= 2.07; a *= 0.5; }
  return s;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col;
  if (h > 0.0) {
    col = mix(uHorizon, uTop, pow(h, 0.55));
  } else {
    col = mix(uHorizon, uBottom, pow(-h, 0.4));
  }
  // horizon haze band
  col += uHorizon * 0.15 * exp(-abs(h) * 18.0);

  vec3 sd = normalize(uSunDir);
  float sdot = dot(d, sd);

  // nebula
  if (uNebula > 0.0) {
    float n = fbm3(d * 2.2 + vec3(0.0, 0.0, uTime * 0.002));
    float n2 = fbm3(d * 4.5 + vec3(3.1, 1.2, 0.5));
    vec3 neb = mix(vec3(0.35, 0.05, 0.55), vec3(0.05, 0.35, 0.75), n2) * pow(max(n - 0.35, 0.0) * 2.0, 2.0);
    neb += vec3(0.9, 0.3, 0.5) * pow(max(n2 - 0.55, 0.0) * 2.5, 3.0) * 0.6;
    col += neb * uNebula;
  }

  // stars
  if (uStars > 0.0) {
    vec3 sp = d * 420.0;
    vec3 cell = floor(sp);
    float r = hash(cell);
    if (r > 0.985) {
      vec3 center = cell + 0.5 + (vec3(hash(cell + 1.3), hash(cell + 2.1), hash(cell + 3.7)) - 0.5) * 0.6;
      float dist = length(sp - center);
      float tw = 0.6 + 0.4 * sin(uTime * (1.0 + r * 3.0) + r * 50.0);
      float star = smoothstep(0.35, 0.0, dist) * tw;
      vec3 sc = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.85, 0.7), hash(cell + 9.0));
      col += sc * star * uStars * smoothstep(-0.05, 0.25, h) * 1.6;
    }
  }

  // aurora
  if (uAurora > 0.0 && h > 0.0) {
    vec2 ap = d.xz / (h + 0.25);
    float band = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float w = sin(ap.x * (1.2 + fi * 0.4) + uTime * 0.15 + fi * 2.0 + fbm(ap * 0.6 + fi) * 3.0);
      band += smoothstep(0.25, 0.0, abs(ap.y * 0.6 - w * 0.6 - 0.4 + fi * 0.35)) * (0.6 + 0.4 * fbm(ap * 2.0 + uTime * 0.05));
    }
    vec3 ac = mix(vec3(0.1, 1.0, 0.6), vec3(0.6, 0.2, 1.0), clamp(h * 1.5, 0.0, 1.0));
    col += ac * band * 0.35 * uAurora * smoothstep(0.0, 0.3, h);
  }

  // planet
  if (uPlanet > 0.0) {
    vec3 pd = normalize(vec3(-0.6, 0.35, -0.7));
    float pr = 0.22;
    float pdot = dot(d, pd);
    float ang = acos(clamp(pdot, -1.0, 1.0));
    if (ang < pr) {
      vec3 tang = normalize(cross(pd, vec3(0.0, 1.0, 0.0)));
      vec3 bit = cross(tang, pd);
      vec2 uv = vec2(dot(d - pd * pdot, tang), dot(d - pd * pdot, bit)) / pr;
      float z = sqrt(max(0.0, 1.0 - dot(uv, uv)));
      vec3 n = normalize(tang * uv.x + bit * uv.y + pd * z);
      float lam = clamp(dot(n, sd), 0.0, 1.0);
      float bands = fbm(vec2(uv.y * 6.0, uv.x * 0.8 + uTime * 0.003));
      vec3 pc = mix(vec3(0.85, 0.45, 0.25), vec3(0.95, 0.8, 0.55), bands);
      col = pc * (0.04 + lam * 1.1);
      col += vec3(0.3, 0.6, 1.0) * pow(1.0 - z, 3.0) * 0.6 * lam;
    } else {
      col += vec3(0.25, 0.45, 1.0) * exp(-(ang - pr) * 40.0) * 0.35;
    }
  }

  // sun
  if (uSynthSun > 0.0) {
    float ang = acos(clamp(sdot, -1.0, 1.0));
    float R = 0.28;
    if (ang < R) {
      vec3 tang = normalize(cross(sd, vec3(0.0, 1.0, 0.0)));
      vec3 bit = cross(tang, sd);
      float y = dot(d - sd * sdot, bit) / R;
      vec3 sc = mix(vec3(1.0, 0.9, 0.3), vec3(1.0, 0.15, 0.6), clamp(0.5 - y * 0.6, 0.0, 1.0));
      float stripes = step(0.0, sin((y + uTime * 0.03) * 40.0) + (y + 0.2) * 3.5);
      col = mix(col, sc * 1.8, stripes);
    }
    col += uSun * exp(-ang * 4.0) * uGlow * 0.8;
  } else {
    float disk = smoothstep(uSunSize, uSunSize + 0.0004, sdot);
    col += uSun * disk * 8.0;
    col += uSun * pow(max(sdot, 0.0), 64.0) * uGlow;
    col += uSun * pow(max(sdot, 0.0), 6.0) * uGlow * 0.25;
  }

  // clouds
  if (uClouds > 0.0 && h > 0.0) {
    vec2 cp = d.xz / (h + 0.08) * 1.4 + vec2(uTime * 0.008, uTime * 0.003);
    float c = fbm(cp);
    float c2 = fbm(cp * 2.3 + 4.0);
    float density = smoothstep(0.42, 0.78, c * 0.75 + c2 * 0.35) * uClouds;
    float light = 0.75 + 0.35 * pow(max(sdot, 0.0), 4.0);
    vec3 cc = uCloudColor * light + uSun * pow(max(sdot, 0.0), 12.0) * 0.4;
    float fade = smoothstep(0.0, 0.18, h);
    col = mix(col, cc, density * fade * 0.92);
  }
  // cloud sea below horizon (sky temple)
  if (uClouds > 0.8 && h < 0.0) {
    vec2 cp = d.xz / (-h + 0.05) * 1.2 + vec2(uTime * 0.01, 0.0);
    float c = fbm(cp);
    col = mix(col, uCloudColor * (0.85 + c * 0.2), smoothstep(0.3, 0.6, c) * smoothstep(0.0, -0.15, h));
  }

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;class M2{constructor(){this.uniforms={uTop:{value:new st},uHorizon:{value:new st},uBottom:{value:new st},uSun:{value:new st},uCloudColor:{value:new st},uSunDir:{value:new P(0,1,0)},uSunSize:{value:.9995},uGlow:{value:.4},uClouds:{value:.5},uStars:{value:0},uAurora:{value:0},uNebula:{value:0},uPlanet:{value:0},uSynthSun:{value:0},uTime:{value:0}};const t=new Ie({vertexShader:b2,fragmentShader:_2,uniforms:this.uniforms,side:hs,depthWrite:!1,depthTest:!0,fog:!1});this.mesh=new dt(new Pi(1e3,48,24),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}apply(t){const e=t.sky,s=this.uniforms;s.uTop.value.set(e.top),s.uHorizon.value.set(e.horizon),s.uBottom.value.set(e.bottom),s.uSun.value.set(e.sun),s.uCloudColor.value.set(e.cloudColor),s.uSunDir.value.set(...e.sunDir).normalize(),s.uSunSize.value=e.sunSize,s.uGlow.value=e.glow,s.uClouds.value=e.clouds,s.uStars.value=e.stars,s.uAurora.value=e.aurora,s.uNebula.value=e.nebula,s.uPlanet.value=e.planet,s.uSynthSun.value=e.synthSun||0}update(t,e){this.uniforms.uTime.value+=t,this.mesh.position.copy(e.position)}}const Gs=1200;class w2{constructor(t){this.scene=t;const e=new ve;this.pos=new Float32Array(Gs*3),this.col=new Float32Array(Gs*3),this.size=new Float32Array(Gs),this.alpha=new Float32Array(Gs),this.vel=new Float32Array(Gs*3),this.life=new Float32Array(Gs),this.maxLife=new Float32Array(Gs),this.grav=new Float32Array(Gs),this.baseSize=new Float32Array(Gs),e.setAttribute("position",new be(this.pos,3)),e.setAttribute("color",new be(this.col,3)),e.setAttribute("size",new be(this.size,1)),e.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Ie({uniforms:{uMap:{value:la()},uScale:{value:600}},vertexShader:`
        attribute float size; attribute float alpha; attribute vec3 color;
        varying float vA; varying vec3 vC;
        uniform float uScale;
        void main() {
          vA = alpha; vC = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uScale / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D uMap; varying float vA; varying vec3 vC;
        void main() {
          vec4 t = texture2D(uMap, gl_PointCoord);
          gl_FragColor = vec4(vC * 1.5, t.a * vA);
        }`,transparent:!0,depthWrite:!1,blending:ts}),this.points=new lh(e,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.cursor=0,this._c=new st}setScale(t){this.mat.uniforms.uScale.value=t*.6}emit(t,e,s,n,a,r,o,c,l,h=0){const u=this.cursor;this.cursor=(this.cursor+1)%Gs,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=s,this.vel[u*3]=n,this.vel[u*3+1]=a,this.vel[u*3+2]=r,this._c.set(o),this.col[u*3]=this._c.r,this.col[u*3+1]=this._c.g,this.col[u*3+2]=this._c.b,this.baseSize[u]=c,this.size[u]=c,this.life[u]=l,this.maxLife[u]=l,this.grav[u]=h,this.alpha[u]=1}ring(t,e,s,n,a=18,r=160,o=10,c=.45){for(let l=0;l<a;l++){const h=l/a*Math.PI*2+Math.random()*.3,u=r*(.6+Math.random()*.6);this.emit(t,e+2,s,Math.cos(h)*u,15+Math.random()*30,Math.sin(h)*u,n,o*(.7+Math.random()*.6),c*(.7+Math.random()*.6),-60)}}burst(t,e,s,n,a=30,r=260,o=12,c=.8,l=300){for(let h=0;h<a;h++){const u=Math.random()*2-1,f=Math.random()*Math.PI*2,d=Math.sqrt(1-u*u),g=r*(.4+Math.random()*.8);this.emit(t,e,s,d*Math.cos(f)*g,u*g+r*.3,d*Math.sin(f)*g,n,o*(.6+Math.random()*.8),c*(.6+Math.random()*.7),l)}}fountain(t,e,s,n,a=20){for(let r=0;r<a;r++){const o=Math.random()*Math.PI*2,c=Math.random()*50;this.emit(t+Math.cos(o)*c,e,s+Math.sin(o)*c,0,300+Math.random()*300,0,n,10+Math.random()*8,.8,200)}}update(t){let e=!1;for(let s=0;s<Gs;s++){if(this.life[s]<=0){this.alpha[s]!==0&&(this.alpha[s]=0,e=!0);continue}e=!0,this.life[s]-=t;const n=s*3;this.vel[n+1]-=this.grav[s]*t,this.vel[n]*=1-t*1.5,this.vel[n+2]*=1-t*1.5,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;const a=Math.max(0,this.life[s]/this.maxLife[s]);this.alpha[s]=a,this.size[s]=this.baseSize[s]*(.5+a*.7)}if(e){const s=this.points.geometry;s.attributes.position.needsUpdate=!0,s.attributes.alpha.needsUpdate=!0,s.attributes.size.needsUpdate=!0,s.attributes.color.needsUpdate=!0}}clear(){this.life.fill(0),this.alpha.fill(0)}}class S2{constructor(){this.N=90;const t=new ve;this.pos=new Float32Array(this.N*6),this.alpha=new Float32Array(this.N*2),this.data=[];for(let e=0;e<this.N;e++)this.data.push(this._spawn({},!0));t.setAttribute("position",new be(this.pos,3)),t.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Ie({uniforms:{uColor:{value:new st(16777215)},uOpacity:{value:0}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);}",fragmentShader:"uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor, vA * uOpacity); }",transparent:!0,depthWrite:!1,depthTest:!1,blending:ts}),this.mesh=new Af(t,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.level=0}_spawn(t,e=!1){const s=Math.random()*Math.PI*2,n=14+Math.random()*40;return t.x=Math.cos(s)*n,t.y=Math.sin(s)*n*.7,t.z=e?-Math.random()*180:-180-Math.random()*40,t.len=10+Math.random()*30,t.speed=.7+Math.random()*.6,t}update(t,e,s){const n=s?Math.max(0,Math.min(1,(e-520)/900)):0;if(this.level+=(n-this.level)*Math.min(1,t*4),this.mat.uniforms.uOpacity.value=this.level*.55,this.mesh.visible=this.level>.01,!this.mesh.visible)return;const a=e*.5;for(let r=0;r<this.N;r++){const o=this.data[r];o.z+=a*o.speed*t,o.z>-5&&this._spawn(o);const c=r*6;this.pos[c]=o.x,this.pos[c+1]=o.y,this.pos[c+2]=o.z,this.pos[c+3]=o.x*1.04,this.pos[c+4]=o.y*1.04,this.pos[c+5]=o.z-o.len*(.5+this.level);const l=Math.min(1,-o.z/40)*Math.min(1,(o.z+220)/60);this.alpha[r*2]=.9*l,this.alpha[r*2+1]=0}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.alpha.needsUpdate=!0}}const Gc=10;class T2{constructor(){this.samples=[],this.acc=0}reset(){this.samples=[],this.acc=0}push(t,e,s){this.acc+=t,(this.samples.length===0||this.acc>=1/Gc)&&(this.acc=this.samples.length===0?0:this.acc-1/Gc,this.samples.push([Math.round(e[0]),Math.round(e[1]),Math.round(e[2]),Math.round(s*100)]))}encode(){const t=this.samples;if(t.length<2)return null;const e=new Int32Array(4);e.set(t[0]);const s=new Int16Array((t.length-1)*4);for(let r=1;r<t.length;r++)for(let o=0;o<4;o++){let c=t[r][o]-t[r-1][o];o===3&&(c=((c+314)%628+628)%628-314),s[(r-1)*4+o]=Math.max(-32768,Math.min(32767,c))}const n=new Uint8Array(16+s.byteLength);n.set(new Uint8Array(e.buffer),0),n.set(new Uint8Array(s.buffer),16);let a="";for(let r=0;r<n.length;r++)a+=String.fromCharCode(n[r]);return btoa(a)}}function E2(i){try{const t=atob(i),e=new Uint8Array(t.length);for(let r=0;r<t.length;r++)e[r]=t.charCodeAt(r);const s=new Int32Array(e.buffer.slice(0,16)),n=new Int16Array(e.buffer.slice(16)),a=[[s[0],s[1],s[2],s[3]]];for(let r=0;r<n.length/4;r++){const o=a[a.length-1];a.push([o[0]+n[r*4],o[1]+n[r*4+1],o[2]+n[r*4+2],o[3]+n[r*4+3]])}return a}catch{return null}}class A2{constructor(t){this.group=new ce;const e=new Ie({uniforms:{uColor:{value:new st(8255999)},uTime:{value:0}},vertexShader:`
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vec4 mv = viewMatrix * wp;
          vV = normalize(-mv.xyz);
          vY = position.y;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uColor; uniform float uTime;
        varying vec3 vN; varying vec3 vV; varying float vY;
        void main() {
          float f = pow(1.0 - abs(dot(vN, vV)), 2.0);
          float scan = 0.6 + 0.4 * sin(vY * 0.6 - uTime * 6.0);
          gl_FragColor = vec4(uColor * (0.6 + f * 1.8), (0.12 + f * 0.75) * scan);
        }`,transparent:!0,depthWrite:!1,blending:ts});this.mat=e;const s=new dt(new As(13,34,6,16),e);s.position.y=30;const n=new dt(new Pi(10,16,12),e);n.position.y=64;const a=new dt(new oe(14,4,6),new Xe({color:new st(8255999).multiplyScalar(3)}));a.position.set(0,65,-8),this.group.add(s,n,a);const r=document.createElement("canvas");r.width=256,r.height=64;const o=r.getContext("2d");o.font='700 40px "Barlow Condensed", Arial',o.textAlign="center",o.fillStyle="#7df9ff",o.shadowColor="#00c8ff",o.shadowBlur=12,o.fillText("PERSONAL BEST",128,44);const c=new va(r);c.colorSpace=ze;const l=new _o(new rr({map:c,transparent:!0,depthWrite:!1}));l.scale.set(80,20,1),l.position.y=92,this.group.add(l),this.group.visible=!1,t.add(this.group),this.samples=null,this.t=0}load(t){this.samples=t,this.t=0,this.group.visible=!!t}restart(){this.t=0}stop(){this.group.visible=!1}update(t,e,s){if(!this.samples||!s){this.group.visible=!1;return}this.mat.uniforms.uTime.value+=t,e&&(this.t+=t);const n=this.t*Gc,a=Math.floor(n);if(a>=this.samples.length-1){this.group.visible=!1;return}this.group.visible=!0;const r=this.samples[a],o=this.samples[a+1],c=n-a;this.group.position.set(r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,r[2]+(o[2]-r[2])*c);let l=o[3]-r[3];this.group.rotation.y=(r[3]+l*c)/100}dispose(){this.group.removeFromParent()}}const yd=["blocks","solids","decor","liquids","lamps","signs","arrows","ladders","coins","boosters","pads","path"];function C2(i){const t=Object.keys(Le).filter(o=>Le[o].outdoor),e=t[i%t.length],s={id:"endless",name:"Endless",style:e,seed:i,liquid:Le[e].liquid,coinEvery:1,gravity:e==="station"?.7:1},n=new Yc(s);n.start();const a=n.build(),r={};for(const[o,c]of Object.entries(a))r[o]=Array.isArray(c)?c.slice():c;return Object.assign(r,{id:"endless",name:"Endless",style:e,theme:Le[e].base,endless:!0,gravity:s.gravity,medals:null,def:{seed:i},zones:{start:a.zones.start,end:null}}),{data:r,course:n}}class R2{constructor(t,e){this.level=t,this.c=e,this.rng=new Zi((e.def.seed||1)*7+3),this.idx={};for(const s of yd)this.idx[s]=e[s].length;this.chunks=[],this.stageCount=0,this.pathLen=[0],this.bestIndex=0,this.distance=0,this.boosters=[],this.pads=[],this.killY=e.killBelow[0];for(const s of e.blocks)s.data={pathIndex:0,killY:this.killY};this.generateChunk(),this.generateChunk()}get tier(){return Math.min(4,1+Math.floor(this.stageCount/3))}generateChunk(){const t=this.c,e=this.rng,s=this.tier,n=185+s*18,a=205+s*22,r=132-s*10,o=[f=>f.line(5,{D:[n,a],size:r}),f=>f.zig(7,{D:a,size:r-8,amp:60+s*12}),f=>f.wave(8,{D:a,size:r-8,amp:120+s*25,period:e.int(5,8)}),f=>f.diag(6,{D:a,size:r-8,from:-160,to:160}),f=>f.pairs(5,{D:a,size:r-12,gapX:260+s*15}),f=>s>=2?f.sinkers(5,{D:[n,a],size:r}):f.line(5,{D:n,size:r}),f=>f.stairs(4,{D:n,size:r,rise:26,amp:50}),f=>f.boost({gapD:380+s*40})];this.stageCount>0&&this.stageCount%3===0&&t.turn(e.chance(.5)?"left":"right"),t.stage({W:700},f=>{e.pick(o)(f),e.pick(o)(f),e.chance(.6)&&f.secret({side:e.sign()})}),this.stageCount++;const c={};for(const f of yd)c[f]=t[f].slice(this.idx[f]),this.idx[f]=t[f].length;const l=t.killBelow[t.killBelow.length-1],h=t.path.length-c.path.length;for(const f of c.blocks){const d=(f.min[0]+f.max[0])/2,g=(f.min[2]+f.max[2])/2;let m=-1;for(let v=0;v<c.path.length;v++){const p=c.path[v];if(Math.abs(p[0]-d)<1&&Math.abs(p[2]-g)<1){m=h+v;break}}f.data={pathIndex:m>=0?m:null,killY:l}}for(let f=Math.max(1,this.pathLen.length);f<t.path.length;f++){const d=t.path[f-1],g=t.path[f];this.pathLen[f]=this.pathLen[f-1]+Math.hypot(g[0]-d[0],g[2]-d[2])}for(const f of t.cores.splice(0))c.coins.push(f);const u=this.level.appendArchChunk(c,c.coins);this.boosters.push(...c.boosters),this.pads.push(...c.pads),this.chunks.push({handle:u,lastPath:t.path.length-1})}onGround(t){const e=t&&t.data;if(!e)return;e.killY!=null&&(this.killY=e.killY);const s=e.pathIndex;if(s==null)return;s>this.bestIndex&&(this.bestIndex=s,this.distance=this.pathLen[s]||this.distance);const n=this.chunks[this.chunks.length-1];for(n&&s>n.lastPath-10&&this.generateChunk();this.chunks.length>4&&this.chunks[0].lastPath<s-14;){const a=this.chunks.shift();this.level.removeArchChunk(a.handle)}}get meters(){return Math.floor(this.distance/52.5)}}const Xt=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Xi=i=>1-Math.pow(1-i,3),Vc=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2),re=i=>Math.sin(Math.PI*Re(i,0,1)),qt=(i,t,e)=>Re((i-t)/(e-t),0,1),P2={twirl:{dur:.55,fn:(i,t)=>{t.kRot.y=Xt(i)*Math.PI*2,t.aRot.z=re(i)*.15}},doubleTwirl:{dur:.75,fn:(i,t)=>{t.kRot.y=Xt(i)*Math.PI*4,t.aRot.z=re(i)*.2,t.aPos.y=re(i)*1.5}},roll:{dur:.6,fn:(i,t)=>{t.kRot.z=-Xt(i)*Math.PI*2,t.aRot.y=re(i)*.2}},helicopter:{dur:1,fn:(i,t)=>{const e=re(i);t.aPos.set(-3*e,4*e,2*e),t.aRot.x=-.5*e,t.kRot.x=Xt(qt(i,.1,.9))*Math.PI*6,t.release=i>.1&&i<.9}},flip:{dur:.85,fn:(i,t)=>{const e=qt(i,.12,.82);t.kPos.y=re(e)*14,t.kPos.z=-re(e)*3,t.kRot.x=-Xt(e)*Math.PI*2,t.aPos.y=-re(i)*2+(i<.15?Math.sin(i/.15*Math.PI)*2:0),t.release=e>0&&e<1}},bigFlip:{dur:1.05,fn:(i,t)=>{const e=qt(i,.1,.88);t.kPos.y=re(e)*22,t.kPos.x=Math.sin(e*Math.PI*2)*2,t.kRot.x=-Xt(e)*Math.PI*4,t.kRot.y=Xt(e)*Math.PI,t.aPos.y=-re(i)*3,t.release=e>0&&e<1}},throwCatch:{dur:1.3,fn:(i,t)=>{const e=qt(i,.12,.85);t.kPos.y=re(e)*30,t.kPos.x=-Math.sin(e*Math.PI)*6,t.kPos.z=-re(e)*8,t.kRot.z=Xt(e)*Math.PI*4,t.kRot.x=-Xt(e)*Math.PI*2,t.aPos.y=re(qt(i,.55,1))*5-re(qt(i,0,.2))*3,t.aRot.z=re(qt(i,.55,1))*.3,t.release=e>0&&e<1}},bladeDance:{dur:1.1,fn:(i,t)=>{const e=i*4,s=Math.floor(e),n=Xt(e-s);t.kRot.z=(s%2?1-n:n)*Math.PI*(s%2?-1:1),t.kRot.y=Xt(i)*Math.PI*2,t.aRot.y=Math.sin(i*Math.PI*4)*.12,t.aPos.y=re(i)*2}},reverseGrip:{dur:1,fn:(i,t)=>{const e=Vc(qt(i,0,.3)),s=Xt(qt(i,.65,1));t.kRot.z=(e-s)*Math.PI,t.aRot.x=(e-s)*.25,t.aPos.y=-(e-s)*2}},ringSpin:{dur:.75,fn:(i,t,e)=>{t.pivot=e.ringAt||null,t.kRot.z=Xt(i)*Math.PI*4,t.aRot.z=re(i)*.1}},ringStorm:{dur:1.2,fn:(i,t,e)=>{t.pivot=e.ringAt||null,t.kRot.z=Xt(i)*Math.PI*8,t.aPos.y=re(i)*3,t.aRot.z=Math.sin(i*Math.PI*2)*.2}},balisongAerial:{dur:1,fn:(i,t)=>{const e=Xt(qt(i,0,.45)),s=Xt(qt(i,.55,1));t.handleA=(e-s)*Math.PI,t.handleB=-(e-s)*Math.PI,t.kRot.y=Xt(i)*Math.PI*2,t.aRot.z=re(i)*.2}},balisongFan:{dur:1.2,fn:(i,t)=>{const e=Math.sin(i*Math.PI*4);t.handleA=Math.max(0,e)*Math.PI,t.handleB=-Math.max(0,-e)*Math.PI,t.kRot.z=Math.sin(i*Math.PI*2)*.6,t.kRot.y=Xt(i)*Math.PI*2}},balisongStorm:{dur:1.6,fn:(i,t)=>{const e=Math.sin(i*Math.PI*6);t.handleA=Math.max(0,e)*Math.PI,t.handleB=-Math.max(0,-e)*Math.PI;const s=qt(i,.45,.85);t.kPos.y=re(s)*18,t.kRot.x=-Xt(s)*Math.PI*2,t.kRot.y=Xt(i)*Math.PI*4,t.release=s>0&&s<1}},flipOpen:{dur:1.1,fn:(i,t)=>{const e=Xt(qt(i,0,.25)),s=Vc(qt(i,.5,.68));t.handleA=Math.PI*.97*e*(1-s),t.aRot.z=re(qt(i,.45,.85))*.28,t.aPos.y=-re(qt(i,0,.5))*1.2+re(qt(i,.5,.85))*1.6}},cartwheel:{dur:1,fn:(i,t,e)=>{t.pivot=e.ringAt||null,t.kRot.x=Xt(i)*Math.PI*4,t.aRot.y=re(i)*.25,t.aPos.y=re(i)*1.2}},hookFlick:{dur:.7,fn:(i,t)=>{const e=re(qt(i,0,.6));t.kRot.x=-e*1.3,t.kRot.z=Math.sin(i*Math.PI*2)*.3,t.aPos.z=-e*3,t.aRot.x=e*.2}},palmSpin:{dur:1.3,fn:(i,t)=>{const e=Xt(qt(i,0,.15))*(1-Xt(qt(i,.85,1)));t.kRot.x=-e*Math.PI/2,t.kRot.z=Xt(qt(i,.12,.88))*Math.PI*6,t.aPos.y=e*1.5,t.aRot.x=e*.3}},heavySlam:{dur:1,fn:(i,t)=>{const e=qt(i,.1,.75),s=e<.5?Xi(e*2)*.5:.5+Xt((e-.5)*2)*.5;t.kRot.z=-s*Math.PI*2,t.aPos.y=re(qt(i,0,.5))*3-re(qt(i,.75,1))*2,t.aRot.x=-re(qt(i,.75,1))*.25}},toss:{dur:.9,fn:(i,t)=>{const e=qt(i,.1,.85);t.kPos.y=re(e)*18,t.kRot.z=Xt(e)*Math.PI*3,t.kRot.y=Xt(e)*Math.PI*2,t.release=e>0&&e<1}}},k2={twirl:"TWIRL",doubleTwirl:"DOUBLE TWIRL",roll:"KNUCKLE ROLL",helicopter:"HELICOPTER",flip:"FLIP",bigFlip:"SKY FLIP",throwCatch:"OVER THE TOP",bladeDance:"BLADE DANCE",reverseGrip:"REVERSE FLICK",ringSpin:"RING SPIN",ringStorm:"RING STORM",balisongAerial:"AERIAL",balisongFan:"FAN",balisongStorm:"BUTTERFLY STORM",toss:"TOSS",flipOpen:"FLIP OPEN",cartwheel:"CARTWHEEL",hookFlick:"HOOK FLICK",palmSpin:"PALM SPIN",heavySlam:"HAMMER"},bd={tactical:[["twirl","roll","reverseGrip"],["doubleTwirl","flip","bladeDance"],["bigFlip","helicopter","throwCatch"]],talon:[["ringSpin","cartwheel"],["cartwheel","reverseGrip","ringSpin"],["ringStorm","cartwheel","throwCatch"]],flip:[["flipOpen"],["flipOpen","twirl"],["flipOpen","bigFlip","throwCatch"]],gut:[["hookFlick","twirl"],["hookFlick","roll","reverseGrip"],["palmSpin","hookFlick","throwCatch"]],huntsman:[["heavySlam"],["twirl","heavySlam"],["bigFlip","heavySlam","throwCatch"]],balisong:[["balisongAerial"],["balisongAerial","balisongFan"],["balisongStorm","balisongFan","throwCatch"]],bayonet:[["twirl","roll"],["flip","doubleTwirl","reverseGrip"],["bigFlip","helicopter","throwCatch"]],kukri:[["roll","twirl"],["flip","bladeDance"],["bigFlip","throwCatch","helicopter"]],cleaver:[["roll","flip"],["flip","doubleTwirl"],["bigFlip","throwCatch"]],kunai:[["ringSpin","toss"],["toss","ringSpin","bladeDance"],["ringStorm","throwCatch","helicopter"]]},D2={dur:.32,fn:(i,t)=>{t.aPos.y=-Math.sin(i*Math.PI)*1.6,t.aRot.x=Math.sin(i*Math.PI)*.12}},_d={tactical:[["twirl","flip","doubleTwirl"],["reverseGrip","bladeDance","throwCatch"],["helicopter","bigFlip"],["roll","palmSpin","throwCatch"]],talon:[["ringSpin","ringStorm"],["cartwheel","ringSpin","throwCatch"],["reverseGrip","ringStorm","cartwheel"],["cartwheel","palmSpin","ringStorm"]],flip:[["flipOpen","doubleTwirl","flipOpen"],["palmSpin","flipOpen"],["flipOpen","helicopter","throwCatch"]],gut:[["hookFlick","palmSpin","hookFlick"],["roll","hookFlick","throwCatch"],["reverseGrip","palmSpin","bigFlip"]],huntsman:[["heavySlam","palmSpin","heavySlam"],["helicopter","heavySlam"],["doubleTwirl","throwCatch","heavySlam"]],balisong:[["balisongAerial","balisongFan","balisongStorm"],["balisongFan","throwCatch"],["balisongAerial","bigFlip","balisongAerial"]],bayonet:[["twirl","flip","reverseGrip"],["helicopter","throwCatch"],["doubleTwirl","bigFlip","roll"]],kukri:[["roll","bladeDance","flip"],["helicopter","throwCatch"],["twirl","bigFlip"]],cleaver:[["roll","flip","doubleTwirl"],["bigFlip","throwCatch"],["reverseGrip","helicopter"]],kunai:[["toss","ringSpin","throwCatch"],["ringStorm","toss"],["helicopter","bladeDance","toss"]]},Md=[{dur:3.2,fn:(i,t,e)=>{const s=Xi(qt(i,0,.18))*(1-Xt(qt(i,.85,1)));t.aPos.set(-6*s,3*s,2*s);const n=Xt(qt(i,.2,.5))*Math.PI*.9-Xt(qt(i,.55,.8))*Math.PI*.9;if(t.aRot.set(Math.sin(i*Math.PI*2)*.1*s,n*s,-.9*s),e.handles){const a=Math.sin(qt(i,.3,.8)*Math.PI*3);t.handleA=Math.max(0,a)*Math.PI*s,t.handleB=-Math.max(0,-a)*Math.PI*s}t.kRot.y=Xt(qt(i,.6,.8))*Math.PI*2*s}},{dur:3.4,fn:(i,t)=>{const e=Xi(qt(i,0,.2))*(1-Xt(qt(i,.82,1)));t.aPos.set(-9*e,5*e,6*e),t.aRot.set(-.3*e,(.4+Math.sin(qt(i,.2,.8)*Math.PI)*.8)*e,-1.2*e),t.kRot.z=Math.sin(qt(i,.55,.75)*Math.PI*2)*.25*e,t.kRot.x=Xt(qt(i,.25,.5))*Math.PI*e-Xt(qt(i,.5,.7))*Math.PI*e}},{dur:3.6,fn:(i,t)=>{const e=Xi(qt(i,.05,.25))*(1-Xt(qt(i,.78,.95)));t.aPos.set(-2*e,-4*e,0),t.kPos.set(-10*e,12*e,-6*e),t.kRot.set(.4*e,Xt(qt(i,.2,.8))*Math.PI*4,-.6*e),t.release=e>.05}}],L2=[{dur:.32,fn:(i,t)=>{const e=i<.35?-Xi(i/.35):-1+Xt((i-.35)/.65);t.aRot.y=-e*.9,t.aRot.z=e*.7,t.aPos.x=e*5,t.aPos.z=-re(i)*4}},{dur:.32,fn:(i,t)=>{const e=i<.35?Xi(i/.35):1-Xt((i-.35)/.65);t.aRot.y=-e*.8,t.aRot.z=e*.9,t.aPos.x=e*5,t.aPos.y=e*2,t.aPos.z=-re(i)*4}},{dur:.42,fn:(i,t)=>{const e=i<.3?Xi(i/.3):1-Xt((i-.3)/.7);t.aRot.x=e*1.1-re(qt(i,0,.25))*.6,t.aPos.y=-e*4+re(qt(i,0,.25))*4,t.aPos.z=-re(i)*6,t.kRot.y=e*Math.PI*.5}}],I2={dur:.6,fn:(i,t)=>{const e=i<.25?Xt(i/.25):i<.42?1:1-Xt((i-.42)/.58);t.aPos.z=-e*14,t.aPos.y=e*2.5,t.aRot.x=-e*.95,t.aPos.x=-e*4}},Ol={dur:.7,fn:(i,t)=>{const e=1-Vc(i);t.aPos.y=-e*18,t.aRot.x=e*1.2,t.kRot.y=(1-Xi(i))*Math.PI*2}};function U2(i){i.kPos.set(0,0,0),i.kRot.set(0,0,0),i.aPos.set(0,0,0),i.aRot.set(0,0,0),i.handleA=0,i.handleB=0,i.release=!1,i.pivot=null}const wd={embers:{color:[1,.45,.1],color2:[1,.85,.3],vel:[0,9,0],spread:3,size:1.6,life:.9,grav:-4},frost:{color:[.6,.9,1],color2:[1,1,1],vel:[0,-2,0],spread:2,size:1.3,life:1.2,grav:2},sparks:{color:[.3,.9,1],color2:[1,.3,.95],vel:[0,0,0],spread:14,size:1,life:.4,grav:10},void:{color:[.6,.2,1],color2:[1,.3,.8],vel:[0,0,0],spread:4,size:1.8,life:.8,grav:0,swirl:!0},electric:{color:[.5,.9,1],color2:[1,1,1],vel:[0,0,0],spread:18,size:.9,life:.18,grav:0},rainbow:{color:[1,1,1],color2:[1,1,1],vel:[0,4,0],spread:4,size:1.4,life:1,grav:0,hue:!0},petals:{color:[1,.6,.8],color2:[1,.9,.95],vel:[-2,-3,0],spread:3,size:1.8,life:1.4,grav:2},stars:{color:[.8,.85,1],color2:[1,.9,.6],vel:[0,1,0],spread:2,size:1.2,life:1.5,grav:0,twinkle:!0},toxic:{color:[.5,1,.2],color2:[.9,1,.4],vel:[0,5,0],spread:3,size:1.5,life:1,grav:-2},glitch:{color:[1,.1,.4],color2:[.1,.95,1],vel:[0,0,0],spread:10,size:1.2,life:.15,grav:0}};class N2{constructor(){this.N=160;const t=new ve;this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3),this.size=new Float32Array(this.N),this.alpha=new Float32Array(this.N),this.vel=new Float32Array(this.N*3),this.life=new Float32Array(this.N),this.max=new Float32Array(this.N),this.base=new Float32Array(this.N),t.setAttribute("position",new be(this.pos,3)),t.setAttribute("color",new be(this.col,3)),t.setAttribute("size",new be(this.size,1)),t.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Ie({uniforms:{uMap:{value:la()}},vertexShader:"attribute float size; attribute float alpha; attribute vec3 color; varying float vA; varying vec3 vC; void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * 300.0 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D uMap; varying float vA; varying vec3 vC; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC * 2.0, t.a * vA); }",transparent:!0,depthWrite:!1,depthTest:!1,blending:ts}),this.points=new lh(t,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=20,this.cursor=0,this.type=null,this.acc=0}setType(t){this.type=t&&wd[t]?t:null,this.life.fill(0),this.alpha.fill(0)}emitAt(t,e,s=1){const n=this.cursor;this.cursor=(this.cursor+1)%this.N;const a=e.spread*s;this.pos.set([t.x,t.y,t.z],n*3),this.vel.set([e.vel[0]+(Math.random()-.5)*a,e.vel[1]+(Math.random()-.5)*a,e.vel[2]+(Math.random()-.5)*a],n*3);const r=Math.random()<.5?e.color:e.color2;if(e.hue){const o=new st().setHSL(Math.random(),1,.6);this.col.set([o.r,o.g,o.b],n*3)}else this.col.set(r,n*3);this.base[n]=e.size*(.6+Math.random()*.8),this.max[n]=this.life[n]=e.life*(.6+Math.random()*.7)}update(t,e,s){if(!this.type){this.points.visible=!1;return}this.points.visible=!0;const n=wd[this.type];for(this.acc+=t*s;this.acc>1&&e;){this.acc-=1;const r=Math.random(),o=e.a.clone().lerp(e.b,r);this.emitAt(o,n,s>60?1.8:1)}for(let r=0;r<this.N;r++){if(this.life[r]<=0){this.alpha[r]=0;continue}this.life[r]-=t;const o=r*3;if(this.vel[o+1]-=(n.grav||0)*t,n.swirl){const l=this.vel[o],h=this.vel[o+2];this.vel[o]=l*Math.cos(t*6)-h*Math.sin(t*6),this.vel[o+2]=l*Math.sin(t*6)+h*Math.cos(t*6)}this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t;const c=this.life[r]/this.max[r];this.alpha[r]=n.twinkle?c*(.5+.5*Math.sin(this.life[r]*30)):c,this.size[r]=this.base[r]*(.4+c*.8)}const a=this.points.geometry;a.attributes.position.needsUpdate=!0,a.attributes.alpha.needsUpdate=!0,a.attributes.size.needsUpdate=!0,a.attributes.color.needsUpdate=!0}}const Bl=48,z2=new st(8956671);class F2{constructor(t){this.renderer=t,this.scene=new ra,this.camera=new ls(68,1,.5,200);const e=new ar(t);this.env=e.fromScene(new Hf,.04).texture,this.scene.environment=this.env,this.scene.environmentIntensity=.8,new vh().load("assets/env/studio.jpg",s=>{s.mapping=er,s.colorSpace=ze;const n=e.fromEquirectangular(s);this.scene.environment=n.texture,this.scene.environmentIntensity=1.1,s.dispose(),e.dispose()},void 0,()=>e.dispose()),this.key=new ur(16777215,1.6),this.key.position.set(-3,5,4),this.scene.add(this.key),this.rim=new ur(8956671,1.2),this.rim.position.set(4,2,-3),this.scene.add(this.rim),this.ambient=new yh(16777215,4210752,.6),this.scene.add(this.ambient),this.root=new ce,this.armGroup=new ce,this.handAnchor=new ce,this.knifeHolder=new ce,this.root.add(this.armGroup),this.armGroup.add(this.handAnchor),this.camera.add(this.root),this.scene.add(this.camera),this.sleeveMat=$f(),this.offsets={kPos:new P,kRot:new _s,aPos:new P,aRot:new _s,handleA:0,handleB:0,release:!1,pivot:null},this.sway=new Z,this.bobT=0,this.bobAmt=0,this.landDip=0,this.landVel=0,this.airLift=0,this.current=null,this.slashIndex=0,this.lastSlash=0,this.inspectIndex=0,this.trickCycle=0,this.time=0,this.freeze=0,this.trail=new O2,this.camera.add(this.trail.mesh),this.aura=new N2,this.camera.add(this.aura.points),this.visible=!0,this.showcase=0,this.showcaseOn=!1,this.showNdc=new Z(.1,.06),this.showcaseHand=!1,this.showPos=new P(0,0,-Bl),this.showQuat=new ji,this.showEuler=new _s,this.keyBase=1.6,this.lastTrickName=""}setLighting(t,e=1){this.key.color.set(t),this.key.intensity=1.1+e*.2,this.keyBase=this.key.intensity}equip(t,e,s){this.knife&&(this.handAnchor.remove(this.knifeHolder),this.knifeHolder=new ce),this.hand&&this.handAnchor.remove(this.hand),this.disposeMats(),this.knifeMats=Ja(e,"knife"),this.gloveMats=Ja(s,"gloves");const n=Oc(t,this.knifeMats);this.knife=n,this.knifeType=t,this.knifeHolder.add(n.group),this.hand=Vf(this.gloveMats.handle,this.sleeveMat,n.gripRadius),this.handAnchor.add(this.hand),this.handAnchor.add(this.knifeHolder);const a=new P(9.5,-10.5,-22),r=new P(-.55,.62,-.58).normalize(),o=a.clone().negate().normalize();o.sub(r.clone().multiplyScalar(o.dot(r))).normalize();const c=new P().crossVectors(r,o).normalize();this.basePos=a,this.baseQuat=new ji().setFromRotationMatrix(new de().makeBasis(c,r,o)),this.handAnchor.quaternion.copy(this.baseQuat),this.handAnchor.position.copy(a),this.handAnchor.scale.setScalar(.76),n.group.rotation.y=Math.PI,this.bladeA=new Pe,this.bladeA.position.set(0,n.tipY*.15,0),n.group.add(this.bladeA),this.trail.setColor(this.knifeMats.glowColor,this.knifeMats.def.trailWidth||1),this.aura.setType(this.knifeMats.def.aura||null),this.play(Ol)}disposeMats(){for(const t of[this.knifeMats,this.gloveMats])t&&(t.blade.dispose(),t.handle.dispose(),t.accent.dispose())}play(t){return this.queue=[],this.current={def:t,t:0},!0}isBusy(){return!!this.current}playRoutine(t,e=1.35){const s=[];return t.forEach((n,a)=>{const r=P2[n];r&&(s.push({dur:r.dur*e,fn:r.fn}),a<t.length-1&&s.push(D2))}),s.length?(this.queue=s.slice(1),this.current={def:s[0],t:0},this.lastTrickName=t.map(n=>k2[n]||n.toUpperCase()).join(" › "),this.lastTrickName):!1}trick(t=0){if(this.current&&this.current.def!==Ol)return!1;const e=bd[this.knifeType]||bd.tactical,s=e[Re(t,0,e.length-1)],n=()=>s[Math.floor(Math.random()*s.length)],a=t>=2?[n(),n()]:[n()];return this.trail.burst=.8,this.playRoutine(a,1.3)}spin(){const t=_d[this.knifeType]||_d.tactical,e=t[this.trickCycle++%t.length];return this.trail.burst=1.2,this.playRoutine(e,1.35)}inspect(){this.play(Md[this.inspectIndex++%Md.length])}slash(t=!1){const e=this.time;if(t)return this.play(I2),this.trail.burst=.45,{kind:"stab",step:0};e-this.lastSlash>.65&&(this.slashIndex=0);const s=this.slashIndex%3;return this.play(L2[s]),this.slashIndex++,this.lastSlash=e,this.trail.burst=.4,{kind:"slash",step:s}}hitStop(t=.06){this.freeze=Math.max(this.freeze,t)}onLand(t){this.landVel-=Re(t,0,1.4)*22}onJump(){this.landVel+=10}setShowcase(t){t!==this.showcaseOn&&this.trail.reset(),this.showcaseOn=t}update(t,e){this.time+=t,this.knifeMats&&this.knifeMats.update(this.time),this.gloveMats&&this.gloveMats.update(this.time),this.showcase=Ws(this.showcase,this.showcaseOn?1:0,5,t);const s=Re(-e.mouseDX*.012,-2.2,2.2),n=Re(e.mouseDY*.012,-2.2,2.2);this.sway.x=Ws(this.sway.x,s,10,t),this.sway.y=Ws(this.sway.y,n,10,t);const a=e.onGround&&e.speed>30;this.bobAmt=Ws(this.bobAmt,a&&e.bob?Re(e.speed/250,0,1.2):0,8,t),this.bobT+=t*(6+Re(e.speed/250,0,2)*4),this.airLift=Ws(this.airLift,e.onGround?0:Re(e.vy/400,-1,1),6,t),this.landVel+=(-this.landDip*180-this.landVel*14)*t,this.landDip+=this.landVel*t;const r=this.root,o=1-this.showcase;r.position.set((this.sway.x*1.2+Math.cos(this.bobT)*.6*this.bobAmt)*o,(-this.sway.y+Math.abs(Math.sin(this.bobT))*-.6*this.bobAmt+this.landDip*.12+this.airLift*.8)*o,0),r.rotation.set((this.sway.y*.05-this.airLift*.04)*o,this.sway.x*.07*o,(this.sway.x*.04+Math.cos(this.bobT)*.012*this.bobAmt)*o),this.armGroup.position.set(0,Math.sin(this.time*1.6)*.25,0);const c=this.offsets;if(U2(c),this.freeze>0&&(this.freeze-=t),this.current){const l=this.current;if(this.freeze<=0&&(l.t+=t/l.def.dur),l.t>=1){const h=this.queue&&this.queue.shift();this.current=h?{def:h,t:0}:null,h&&(this.trail.burst=Math.max(this.trail.burst,.5),this.onBeat&&this.onBeat())}else l.def.fn(l.t,c,this.knife||{})}if(this.armGroup.position.add(c.aPos),this.armGroup.rotation.set(c.aRot.x,c.aRot.y,c.aRot.z),this.knife&&this.basePos){const l=this.showcase,h=this.camera,u=Math.tan(h.fov*Math.PI/360)*Bl;this.showPos.set(u*h.aspect*this.showNdc.x,u*this.showNdc.y+Math.sin(this.time*1.1)*.45,-Bl),this.showQuat.setFromEuler(this.showEuler.set(.1,this.time*.5,-.6,"YXZ")),this.handAnchor.position.copy(this.basePos).lerp(this.showPos,l),this.handAnchor.quaternion.copy(this.baseQuat).slerp(this.showQuat,l),this.handAnchor.scale.setScalar(.76-l*.1),this.hand&&(this.hand.visible=l<.5||this.showcaseHand),this.key.intensity=this.keyBase+(2.4-this.keyBase)*l,this.knifeMats&&this.rim.color.copy(z2).lerp(this.knifeMats.glowColor,l*.85),this.rim.intensity=1.2+l*2.2}if(c.pivot){const l=c.pivot;this.knifeHolder.position.set(-l.x,l.y,-l.z).add(c.kPos),this.knifeHolder.rotation.set(c.kRot.x,c.kRot.y,c.kRot.z),this.knife.group.position.set(l.x,-l.y,l.z)}else this.knifeHolder.position.copy(c.kPos),this.showcase>.01&&this.knife&&!this.showcaseHand&&(this.knifeHolder.position.y-=(this.knife.tipY-9)*.5*this.showcase),this.knifeHolder.rotation.set(c.kRot.x,c.kRot.y,c.kRot.z),this.knife&&this.knife.group.position.set(0,0,0);if(this.knife&&this.knife.handles&&(this.knife.handles[0].rotation.z=c.handleA,this.knife.handles[1].rotation.z=c.handleB),this.hand){const l=c.release?1:0;for(let h=0;h<4;h++)this.hand.children[h].scale.setScalar(1+l*.08)}if(this.knife){this.camera.updateMatrixWorld(!0);const l=new P,h=new P;this.bladeA.getWorldPosition(l),this.knife.tip.getWorldPosition(h),this.camera.worldToLocal(l),this.camera.worldToLocal(h);const u=this.current&&this.current.def!==Ol;this.trail.update(t,h,u||e.speed>900);const f=(u?90:16)+this.showcase*30;this.aura.update(t,{a:l,b:h},f)}}}class O2{constructor(){this.N=26,this.points=[];const t=new ve;this.pos=new Float32Array(this.N*2*3),this.alpha=new Float32Array(this.N*2),t.setAttribute("position",new be(this.pos,3)),t.setAttribute("alpha",new be(this.alpha,1));const e=[];for(let s=0;s<this.N-1;s++){const n=s*2;e.push(n,n+1,n+2,n+1,n+3,n+2)}t.setIndex(e),this.mat=new Ie({uniforms:{uColor:{value:new st(6737151)}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; varying float vA; void main(){ gl_FragColor = vec4(uColor * 1.8, vA); }",transparent:!0,depthWrite:!1,blending:ts,side:cs}),this.mesh=new dt(t,this.mat),this.mesh.frustumCulled=!1,this.burst=0,this.strength=0,this.width=1}setColor(t,e=1){this.mat.uniforms.uColor.value.copy(t),this.width=e,this.reset()}reset(){this.points.length=0,this.strength=0,this.mesh.visible=!1}update(t,e,s){this.burst=Math.max(0,this.burst-t);const n=s||this.burst>0;n&&this.strength<.02&&(this.points.length=0),this.strength=Ws(this.strength,n?1:0,10,t),this.points.unshift(e.clone()),this.points.length>this.N&&(this.points.length=this.N);for(let a=0;a<this.N;a++){const r=this.points[Math.min(a,this.points.length-1)],o=this.points[Math.min(a+1,this.points.length-1)],c=new P().subVectors(r,o),l=1*this.width*(1-a/this.N),h=new P(-c.y,c.x,0).normalize().multiplyScalar(l);isFinite(h.x)||h.set(0,l,0),this.pos.set([r.x+h.x,r.y+h.y,r.z],a*6),this.pos.set([r.x-h.x,r.y-h.y,r.z],a*6+3);const u=Math.pow(1-a/this.N,1.6)*this.strength*.8;this.alpha[a*2]=u,this.alpha[a*2+1]=u}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.alpha.needsUpdate=!0,this.mesh.visible=this.strength>.01}}const fs=1/vn.physicsHz,Ha=Math.PI/180;function B2(){try{const i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl");if(!t)return"low";const e=t.getExtension("WEBGL_debug_renderer_info"),s=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),n=t.getExtension("WEBGL_lose_context");return n&&n.loseContext(),/swiftshader|llvmpipe|software|basic render|mali|adreno|powervr/i.test(s)||/intel.*hd graphics|intel\(r\) hd|gma/i.test(s)?"low":/intel|iris|uhd|radeon\(tm\) graphics|vega \d|apple gpu/i.test(s)?"medium":"high"}catch{return"medium"}}class H2{constructor(t,e,s){this.canvas=t,this.input=e,this.ui=s,this.state="menu",this.mode=null,this.level=null,this.player=new Ud,this.prevOrigin=[0,0,0],this.acc=0,this.tick=0,this.time=0,this.run=this._newRun(),this.lastYaw=0,this.cameraKick=0,this.fovBoost=0,this.fps=60,this.fpsAcc=0,this.fpsFrames=0,this.lowFpsTime=0,this.stepCycle=0,this.shake=0,this.initRenderer(),this.scene=new ra,this.camera=new ls(75,16/9,2,6e4),this.camera.rotation.order="YXZ",this.sky=new M2,this.scene.add(this.sky.mesh),this.sun=new ur(16777215,2.5),this.sun.castShadow=!0,this.scene.add(this.sun,this.sun.target),this.hemi=new yh(16777215,4473924,1),this.scene.add(this.hemi),this.effects=new w2(this.scene),this.ghost=new A2(this.scene),this.recorder=new T2,this.viewmodel=new F2(this.renderer),this.viewmodel.onBeat=()=>{ot.clink(),ot.trick(0)},this.speedLines=new S2,this.viewmodel.camera.add(this.speedLines.mesh),this.applyQuality(),this.equipFromSave(),window.addEventListener("resize",()=>this.resize()),this.resize()}_newRun(){return{timer:"ready",startTick:0,endTick:0,cp:0,splits:[],jumps:0,maxSpeed:0,speedSum:0,speedSamples:0,syncTicks:0,turnTicks:0,coins:0,cores:[],streak:0,bestStreak:0,fails:0,tricks:0,perfect:0,lastJumpSpeed:0,practice:!1,endlessOver:!1,continued:!1,distanceUnits:0}}initRenderer(){const t=this.resolvedQuality(),e=ue.deviceType()==="desktop",s=new Sf({canvas:this.canvas,antialias:e&&t!=="high"&&t!=="ultra"||t==="low"||t==="medium",powerPreference:"high-performance",stencil:!1});s.outputColorSpace=ze,s.toneMapping=Do,s.toneMappingExposure=1,s.shadowMap.enabled=!0,s.shadowMap.type=xo,s.shadowMap.autoUpdate=!1,this.shadowKey="",this.renderer=s,Zy(Math.min(e?8:2,s.capabilities.getMaxAnisotropy()))}resolvedQuality(){const t=et.s.quality;if(t!=="auto")return t;if(this._autoQuality)return this._autoQuality;const e=ue.deviceType(),s=B2();return this._autoQuality=e!=="desktop"?"low":s,this._autoQuality}applyQuality(){const t=this.resolvedQuality();this.quality=t;const e=window.devicePixelRatio||1,s=ue.deviceType()==="desktop";this.prMin=Math.min(e,s?1:1.25),this.prMax=Math.min(e,2);const n={low:Math.min(e,1.5),medium:Math.min(e,s?1.75:1.5),high:Math.min(e,1.75),ultra:Math.min(e,2)}[t];(this.drsPR==null||et.s.quality!=="auto")&&(this.drsPR=n);const a=Math.max(this.prMin,Math.min(this.prMax,this.drsPR));this.basePR=a,this.renderer.setPixelRatio(a),this.renderer.shadowMap.enabled=t!=="low"&&!this.noShadows,this.renderer.shadowMap.type=t==="ultra"?Gd:xo,this.renderer.shadowMap.autoUpdate=!0,this.shadowKey="";const r={low:512,medium:1024,high:1024,ultra:2048}[t];this.shadowTexel=2800/r,this.sun.shadow.mapSize.set(r,r),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null);const o=this.sun.shadow.camera;o.left=-1400,o.right=1400,o.top=1400,o.bottom=-1400,o.near=10,o.far=9e3,o.updateProjectionMatrix(),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=2.5,this.useComposer=(t==="high"||t==="ultra")&&!this.noBloom,this.setupComposer(),this.resize()}setupComposer(){if(this.composer&&(this.composer.dispose(),this.composer=null),!this.useComposer)return;const t=this.renderer.getDrawingBufferSize(new Z),e=new Ns(t.x,t.y,{type:oi,samples:this.renderer.getPixelRatio()>=1.75?0:this.quality==="ultra"?8:4}),s=new Xy(this.renderer,e);this.renderPass=new od(this.scene||new ra,this.camera||new ls),s.addPass(this.renderPass);const n=new od(this.viewmodel.scene,this.viewmodel.camera);n.clear=!1,n.clearDepth=!0,s.addPass(n),this.vmPass=n,s.addPass(new Kf({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), c.a); }"}));const a=this.quality==="ultra"?1:.5;this.bloom=new xa(new Z(Math.round(t.x*a),Math.round(t.y*a)),.42,.5,.92),s.addPass(this.bloom),s.addPass(new jy),this.composer=s}resize(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix()),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e)),this.effects&&this.effects.setScale(e*this.renderer.getPixelRatio()),this.aspect=t/e}equipFromSave(){const t=pt.equippedItem("knife"),e=pt.equippedItem("gloves"),s=t?ae(t.item):null,n=e?ae(e.item):null;this.viewmodel.equip(s?s.weapon:"tactical",s?s.skin:"factory",n?n.skin:"factory"),this.equippedKnifeUid=t?t.uid:null}setLevel(t){this.level&&(this.level.dispose(),this.level=null),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.effects.clear();const e=new x2(this,t,this.quality);this.scene.add(e.group),this.level=e,this.lowSpecMaterials(),this.movement=new Nd(e.world);const s=_n[t.theme];this.theme=s,this.sky.apply(s),this.scene.fog=new oh(new st(s.fog.color),s.fog.density),this.sun.color.set(s.light.sun),this.sun.intensity=s.light.sunI,this.sunDir=new P(...s.sky.sunDir).normalize(),this.hemi.color.set(s.light.sky),this.hemi.groundColor.set(s.light.ground),this.hemi.intensity=s.light.hemiI;const n=new ar(this.renderer),a=new ra,r=new dt(this.sky.mesh.geometry,this.sky.mesh.material);a.add(r),this.envRT=n.fromScene(a,.02,1,5e3),n.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=s.light.env,this.viewmodel.setLighting(s.light.sun,s.light.sunI),this.player.gravityScale=t.gravity||1,this.shadowKey="",this.renderPass&&(this.renderPass.scene=this.scene)}startMode(t){this.demo=null,this.mode=t;let e;if(this.endless=null,t.type==="endless"){const n=Date.now()%1e5+7,a=C2(n);e=a.data,this.setLevel(e),this.endless=new R2(this.level,a.course)}else{const n=t.type==="daily"?Hd():lo(t.id);e=Yl(n),this.setLevel(e)}this.data=e,this.mapRecord=t.type==="campaign"||t.type==="surf"?et.mapRecord(e.id):null,this.mapRecord&&this.level.cores.forEach((n,a)=>this.level.setCoreCollected(a,!!this.mapRecord.cores[a]));const s=this.mapRecord&&this.mapRecord.ghost?E2(this.mapRecord.ghost):null;this.ghost.load(s),this.restartRun(),this.state="play",ot.playMusic("run"),this.ui.onModeStarted(t,e)}restartRun(){const t=this.data;this.run=this._newRun(),this.player.reset(t.spawn.pos,t.spawn.yaw),this.prevOrigin=this.player.origin.slice(),this.lastYaw=this.player.yaw,this.level.resetCoins(),this.level.resetFragiles(),this.level.resetCheckpoints(),this.level.resetTargets&&this.level.resetTargets(),this.recorder.reset(),this.ghost.restart(),this.run.timer="ready",this.cpSpawn={pos:t.spawn.pos.slice(),yaw:t.spawn.yaw},this.ui.hud.resetRun()}respawn(t="fail"){const e=this.cpSpawn;this.player.reset(e.pos,e.yaw),this.prevOrigin=this.player.origin.slice(),this.lastYaw=this.player.yaw,this.run.streak=0,t==="fail"&&(this.run.fails++,et.data.stats.fails++,ot.fail(),this.ui.hud.flash("rgba(255,40,60,0.35)"),this.run.timer==="ready"&&this.level.resetFragiles()),ot.respawn(),this.effects.ring(e.pos[0],e.pos[1],e.pos[2],"#7df9ff",24,180,12,.6)}slowMo(t,e){this.timeScale=t,this.slowT=e}frame(t){var w;this.timeScale==null&&(this.timeScale=1),this.slowT>0?this.slowT-=Math.min(t,.1):this.timeScale=Math.min(1,this.timeScale+Math.min(t,.1)*1.8),this.state!=="play"&&(this.timeScale=1);const e=Math.min(t,.1)*this.timeScale;this.time+=e,this._fps(t);const s=et.s,n=this.state==="play",a=this.input;let[r,o]=a.consumeMouse();if(this.state==="menu"&&(window.__camOverride?window.__camOverride(e,this):this.updateDemo(e)||this.updateMenuCamera(e),r=Math.sin(this.time*.7)*1.2,o=Math.cos(this.time*.5)*.6,this.menuTrickT=(this.menuTrickT||0)+e,this.showViewmodelInMenu&&this.menuTrickT>7&&!this.viewmodel.isBusy()&&(this.menuTrickT=0,Math.random()<.3?this.viewmodel.inspect():this.viewmodel.trick(1+Math.floor(Math.random()*2)))),n){const S=s.sensitivity*.022*Ha,C=a.touch.active?.25*s.touchSensitivity/(s.sensitivity*.022):1;this.player.yaw-=r*S*C,this.player.pitch-=o*S*C*(s.invertY?-1:1),this.player.pitch=Re(this.player.pitch,-89*Ha,89*Ha),this.handleActions()}if(n){this.acc+=e;let S=0;for(;this.acc>=fs&&S<12;)this.physicsTick(),this.acc-=fs,S++;S>=12&&(this.acc=0)}const c=n?this.acc/fs:1,l=this.player,h=this.prevOrigin[0]+(l.origin[0]-this.prevOrigin[0])*c,u=this.prevOrigin[1]+(l.origin[1]-this.prevOrigin[1])*c,f=this.prevOrigin[2]+(l.origin[2]-this.prevOrigin[2])*c,d=l.horizontalSpeed();this.cameraKick=Ws(this.cameraKick,0,10,e),this.shake=Math.max(0,this.shake-e*3);const g=this.shake*this.shake,m=u+Uh;this.eyeY==null||!l.onGround||!n||Math.abs(m-this.eyeY)>24?this.eyeY=m:this.eyeY=Ws(this.eyeY,m,22,e),this.camera.position.set(h+(Math.random()-.5)*g*4,this.eyeY+this.cameraKick+(Math.random()-.5)*g*4,f);const v=n?this.input.moveAxes().side:0,p=(l.yaw-((w=this._rollYaw)!=null?w:l.yaw))/Math.max(e,.001);this._rollYaw=l.yaw;const x=this.state==="menu"&&this.demo?this.demo.roll:s.viewRoll===!1||!n?0:Re(-v*.025+(l.onGround?0:Re(p,-4,4)*.008),-.06,.06);this.roll=Ws(this.roll||0,x,6,e),this.camera.rotation.set(l.pitch,l.yaw,this.roll);const y=s.speedFov&&(n||this.state==="pause")?Re((d-400)/90,0,14):0;this.fovBoost=Ws(this.fovBoost,y,3,e);const b=(s.fov+this.fovBoost)*Ha,A=2*Math.atan(Math.tan(b/2)*.75)/Ha;if(Math.abs(this.camera.fov-A)>.01&&(this.camera.fov=A,this.camera.updateProjectionMatrix()),this.sunDir){const S=this.shadowTexel||2.8,C=Math.round(h/S)*S,M=Math.round(f/S)*S,_=Math.round(u/64)*64,k=C+","+_+","+M;k!==this.shadowKey&&(this.shadowKey=k,this.sun.target.position.set(C,_,M),this.sun.position.set(C+this.sunDir.x*4e3,_+this.sunDir.y*4e3,M+this.sunDir.z*4e3),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld())}if(this.level&&this.level.update(e,this.camera.position),this.endless&&this.level.failPlane){const S=this.level.failPlane;S.position.x=Math.round(h/1024)*1024,S.position.z=Math.round(f/1024)*1024}this.sky.update(e,this.camera),this.effects.update(e),this.ghost.update(e,n&&this.run.timer==="running",s.showGhost&&!this.endless),this.speedLines.update(e,n||this.state==="menu"&&this.demo?d:0,s.showSpeedLines),this.viewmodel.visible=this.state!=="menu"||!!this.showViewmodelInMenu,this.viewmodel.update(e,{mouseDX:r,mouseDY:o,speed:d,onGround:l.onGround,vy:l.velocity[1],bob:s.viewBob}),n?ot.setWind(Math.hypot(d,l.velocity[1]*.5),!l.onGround):ot.silenceWind(),n&&this.ui.hud.update(this,e),this.render(),a.endFrame()}_fps(t){this.fpsAcc+=t,this.fpsFrames++,this.fpsAcc>=.5&&(this.fps=this.fpsFrames/this.fpsAcc,this.fpsAcc=0,this.fpsFrames=0,et.s.quality==="auto"&&this.state==="play"&&this.governFrameRate())}governFrameRate(){const t=this.fps;this.refreshEst=Math.max(this.refreshEst||60,Math.min(240,Math.round(t)));const e=t>=this.refreshEst*.93,s=t<Math.min(55,this.refreshEst*.82);this.drsSlow=s?(this.drsSlow||0)+1:0,this.drsFast=e?(this.drsFast||0)+1:0,this.drsHold=Math.max(0,(this.drsHold||0)-1);const n=this.renderer.getPixelRatio();this.drsSlow>=2?(this.drsSlow=0,n>this.prMin+.01?(this.setRenderScale(Math.max(this.prMin,n-.25)),this.drsHold=20):!this.noShadows&&this.quality!=="low"?(this.noShadows=!0,this.applyQuality()):!this.noBloom&&this.useComposer&&(this.noBloom=!0,this.applyQuality())):this.drsFast>=8&&!this.drsHold&&n<this.prMax-.01&&(this.drsFast=0,this.setRenderScale(Math.min(this.prMax,n+.125)),this.drsHold=6)}setRenderScale(t){this.drsPR=t,this.renderer.setPixelRatio(t),this.basePR=t,this.composer&&this.setupComposer(),this.resize()}render(){const e=this.state==="menu"?Math.round((et.s.viewmodelFov+(44-et.s.viewmodelFov)*this.viewmodel.showcase)*10)/10:et.s.viewmodelFov,s=this.scene,n=this.camera;if((this.viewmodel.camera.aspect!==this.aspect||this.viewmodel.camera.fov!==e)&&(this.viewmodel.camera.aspect=this.aspect,this.viewmodel.camera.fov=e,this.viewmodel.camera.updateProjectionMatrix()),this.composer)this.renderPass.scene=s,this.renderPass.camera=n,this.vmPass.enabled=this.viewmodel.visible,this.composer.render();else{const a=this.renderer;a.autoClear=!0,a.render(s,n),this.viewmodel.visible&&(a.autoClear=!1,a.clearDepth(),a.render(this.viewmodel.scene,this.viewmodel.camera),a.autoClear=!0)}}handleActions(){const t=this.input;if(t.mouseHit(0)){const e=this.viewmodel.slash(!1);ot.slashSound(e.step),this.knifeHit(e.step===2?84:74,e.step===2)}if(t.mouseHit(2)&&(this.viewmodel.slash(!0),ot.stabSound(),this.knifeHit(92,!0)),t.hit("KeyQ")||t.mouseHit(1)){const e=this.viewmodel.spin();ot.trick(1),this.ui.hud.trickName(e),this.run.tricks++,pt.track("trick")}t.hit("KeyF")&&(this.viewmodel.inspect(),ot.drawSound()),t.hit("KeyR")&&(this.restartRun(),ot.respawn()),t.hit("KeyC")&&this.run.cp>0&&this.respawn("manual"),(t.hit("KeyP")||t.hit("Tab")||t.fallback&&t.hit("Escape"))&&this.ui.pause()}knifeHit(t,e){const s=this.player,n=[s.origin[0],s.origin[1]+Uh,s.origin[2]],a=Math.cos(s.pitch),r=[-Math.sin(s.yaw)*a,Math.sin(s.pitch),-Math.cos(s.yaw)*a];for(const l of this.level&&this.level.targets||[]){if(l.broken)continue;const h=[l.g.position.x-n[0],l.g.position.y-n[1],l.g.position.z-n[2]],u=Math.hypot(h[0],h[1],h[2]);if(u>t+30)continue;if((h[0]*r[0]+h[1]*r[1]+h[2]*r[2])/u>.82){l.broken=!0,l.g.visible=!1;const d=l.g.position;this.effects.burst(d.x,d.y,d.z,"#"+l.color.getHexString(),70,420,13,1.1,260),this.effects.burst(d.x,d.y,d.z,"#ffffff",25,250,8,.6,100),ot.shatter(),this.viewmodel.hitStop(.09),this.shake=Math.max(this.shake,.35),this.run.coins+=3,this.ui.hud.coin(this.run.coins),this.ui.hud.centerMsg("CRYSTAL SHATTERED  +3","#"+l.color.getHexString());return}}const o=[n[0]+r[0]*t,n[1]+r[1]*t,n[2]+r[2]*t],c=this.level.world.trace(n,o,[-2,-2,-2],[2,2,2]);if(c.fraction<1&&!c.startsolid){const l=c.endpos;this.effects.burst(l[0],l[1],l[2],"#ffd27a",e?34:22,260,6,.45,600),this.effects.burst(l[0],l[1],l[2],"#ffffff",8,120,10,.25,0),ot.knifeHit(e),this.viewmodel.hitStop(e?.08:.05),this.shake=Math.max(this.shake,e?.3:.18)}}physicsTick(){const t=this.player,e=this.run,s=et.s,n=this.input;this.tick++,n.physicsTick(),this.prevOrigin[0]=t.origin[0],this.prevOrigin[1]=t.origin[1],this.prevOrigin[2]=t.origin[2];let{forward:a,side:r}=n.moveAxes();const o=t.yaw-this.lastYaw;this.lastYaw=t.yaw;const c=this.findLadder()?null:zd(t),l=!!c;if(c&&(n.touch.active||r===0)&&(a=c.forward,r=c.side),!n.touch.active&&s.airControl!==!1&&!t.onGround&&!l&&(a||r)&&!this.findLadder()){const p=Math.hypot(t.velocity[0],t.velocity[2]);if(p>60)if(a<0){const x=Math.max(0,p-950*fs);t.velocity[0]*=x/p,t.velocity[2]*=x/p}else{const x=t.yaw-Math.sign(r)*(a>0?.6:.95),y=Math.atan2(-t.velocity[0],-t.velocity[2]);let b=x-y;for(;b>Math.PI;)b-=Math.PI*2;for(;b<-Math.PI;)b+=Math.PI*2;const A=(2+2.4*Re(1-p/650,0,1))*fs,w=y+Re(b,-A,A);t.velocity[0]=-Math.sin(w)*p,t.velocity[2]=-Math.cos(w)*p}}if(n.touch.active&&s.autoStrafeTouch&&!t.onGround&&!l&&!this.findLadder()){const p=Math.hypot(t.velocity[0],t.velocity[2]);if(p>120){const x=n.touch.moveX,y=n.touch.moveY,b=Math.hypot(x,y)>.3?t.yaw+Math.atan2(-x,-y):t.yaw,A=Math.atan2(-t.velocity[0],-t.velocity[2]);let w=b-A;for(;w>Math.PI;)w-=Math.PI*2;for(;w<-Math.PI;)w+=Math.PI*2;const S=Math.min(1,Math.hypot(x,y));let C=0;if(Math.abs(w)>2.2&&S>.3){const M=Math.max(0,p-1500*S*fs);t.velocity[0]*=M/p,t.velocity[2]*=M/p}else{const M=(4.2+3.2*Re(1-p/600,0,1))*fs;C=Re(w,-M,M);const _=A+C,k=p+(Math.abs(w)<2.2?Math.abs(C)*18:0);t.velocity[0]=-Math.sin(_)*k,t.velocity[2]=-Math.cos(_)*k}a=0,r=0,Math.abs(C)>1e-4&&(e.turnTicks++,e.syncTicks++)}}const h=n.jumpHeld();if(l&&h&&!this.prevJumpHeld){const p=t.surfNormal,x=Math.hypot(p[0],p[2])||1;t.velocity[0]+=p[0]/x*230,t.velocity[2]+=p[2]/x*230,t.velocity[1]=Math.max(t.velocity[1],0)+300,t.onGround=!1,t.surfing=!1,ot.boost(),this.fovBoost+=4}this.prevJumpHeld=h;const u={forward:a,side:r,jump:h&&!l,autoHop:s.autoHop,ladder:this.findLadder()},f=t.horizontalSpeed();if(this.movement.tick(t,u,fs),t.onGround&&t.groundBrush&&t.groundBrush.landing){const p=Math.hypot(t.velocity[0],t.velocity[2]);if(p>450){const x=Math.max(450,p*.55)/p;t.velocity[0]*=x,t.velocity[2]*=x}}const d=t.horizontalSpeed();!t.onGround&&Math.abs(o)>2e-4&&r!==0&&(e.turnTicks++,(o>0&&r<0||o<0&&r>0)&&e.syncTicks++);for(const p of t.events)p==="jump"?this.onJump(f):p==="land"&&this.onLand();t.onGround&&d>80&&(this.stepCycle+=d*fs,this.stepCycle>140&&(this.stepCycle=0,ot.footstep(this.surfaceType(),d))),t.onGround&&t.groundTicks>2&&(e.streak=0),t.onGround&&t.groundBrush&&(t.groundBrush.kind==="fragile"&&(this.level.fragiles.find(p=>p.brush===t.groundBrush&&p.state==="idle")&&ot.crumble(),this.level.touchFragile(t.groundBrush)),this.endless&&this.endless.onGround(t.groundBrush)),this.checkTriggers(d),e.timer==="running"&&(e.maxSpeed=Math.max(e.maxSpeed,d),e.speedSum+=d,e.speedSamples++,this.recorder.push(fs,t.origin,t.yaw));const g=[400,600,800,1e3,1500,2e3,3e3],m=g.filter(p=>d>=p).length;if(m>(e.milestone||0)&&(e.milestone=m,m>=2)){const p=["#7dffb0","#36e2ff","#9b7bff","#ff5ad8","#ff9a2a","#ffe14a","#ffffff"][m-1];this.ui.hud.centerMsg(`${g[m-1]} U/S`,p),ot.milestone(m),this.fovBoost+=3}const v=et.data.stats;d>v.maxSpeed&&(v.maxSpeed=Math.round(d),this.tick%50===0&&pt.track("speed",d)),this.tick%25===0&&pt.track("speed",d),v.distance+=d*fs,v.playtime+=fs}findLadder(){const t=this.data&&this.data.ladders;if(!t||!t.length)return null;const e=this.player.origin;for(const s of t)if(e[0]+18>s.min[0]&&e[0]-18<s.max[0]&&e[2]+18>s.min[2]&&e[2]-18<s.max[2]&&e[1]+72>s.min[1]&&e[1]<s.max[1]+8)return s;return null}surfaceType(){const t=this.data&&this.data.style;if(t==="neon"||t==="station"||t==="lab")return"metal";if(t==="glacier")return"ice";if(t==="temple")return"sand";const e=this.theme&&this.theme.top.tex;return e==="metal"||e==="hex"||e==="neon"?"metal":e==="ice"?"ice":e==="sand"?"sand":"concrete"}onJump(t){const e=this.run,s=this.player;e.jumps++,et.data.stats.jumps++,pt.track("jump");const n=s.horizontalSpeed();if(s.groundTicks<=1&&t>200?(e.streak++,e.perfect++,et.data.stats.perfectJumps++,e.bestStreak=Math.max(e.bestStreak,e.streak),e.streak>=5&&e.streak%5===0&&(ot.streak(e.streak/5),pt.track("streak",e.streak))):e.streak=1,ot.jump(),this.viewmodel.onJump(),e.streak>=2&&n>290&&!this.viewmodel.isBusy()){const r=n<480?0:n<760?1:2,o=this.viewmodel.trick(r);o&&(ot.trick(r),e.tricks++,pt.track("trick"),this.ui.hud.trickName(o,e.streak))}this.effects.ring(s.origin[0],s.origin[1],s.origin[2],this.theme?this.theme.accent:"#ffffff",10,90,8,.35);const a=this.equippedKnifeUid&&et.data.inventory.find(r=>r.uid===this.equippedKnifeUid);a&&(a.jumps=(a.jumps||0)+1),e.lastJumpSpeed=n}onLand(){const t=this.player,e=t.lastLandSpeed,s=Re(e/700,0,1.5);this.viewmodel.onLand(s),this.cameraKick=-Re(e/120,0,6),e>650&&(this.shake=Math.min(1,(e-650)/600)),ot.land(s,this.surfaceType()),e>380?this.effects.ring(t.origin[0],t.origin[1],t.origin[2],"#ffffff",16,140+e*.1,10,.4):e>160&&this.effects.ring(t.origin[0],t.origin[1]+1,t.origin[2],"#ffffff",10,70+e*.15,6,.28)}lowSpecMaterials(){this.quality!=="low"||!this.level||this.level.group.traverse(t=>{const e=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(const s of e)s.normalMap&&(s.normalMap=null,s.needsUpdate=!0)})}inZone(t,e=0){const s=this.player.origin;return s[0]+oo[0]>t.min[0]-e&&s[0]+Xl[0]<t.max[0]+e&&s[2]+oo[2]>t.min[2]-e&&s[2]+Xl[2]<t.max[2]+e&&s[1]+oo[1]>t.min[1]-2&&s[1]<t.max[1]}checkTriggers(t){var g;const e=this.data,s=this.run,n=this.player,a=this.level,r=n.origin;if(e.zones.start){const m=this.inZone(e.zones.start,-16);if(s.timer==="ready"&&!m){if(s.timer="running",s.startTick=this.tick,t>290){const v=290/t;n.velocity[0]*=v,n.velocity[2]*=v}ot.start(),this.ui.hud.onTimerStart(),this.recorder.reset(),this.ghost.restart(),ue.gameplayStart()}else s.timer==="running"&&m&&!this.endless&&this.tick-s.startTick>50&&(s.timer="ready",s.cp=0,s.splits=[],this.cpSpawn={pos:e.spawn.pos.slice(),yaw:e.spawn.yaw},a.resetCheckpoints(),this.ui.hud.resetRun())}for(const m of e.checkpoints)if(!(m.index<=s.cp)&&this.inZone(m)){s.cp=m.index;const v=(this.tick-s.startTick)*fs*1e3;s.splits[m.index]=s.timer==="running"?v:null,this.cpSpawn={pos:m.spawn.slice(),yaw:m.yaw},a.markCheckpoint(m.index),ot.checkpoint();const p=this.mapRecord&&this.mapRecord.splits?this.mapRecord.splits[m.index]:null;this.ui.hud.checkpoint(m.index,e.checkpoints.length-1,s.timer==="running"?v:null,p),this.effects.burst(r[0],r[1]+40,r[2],"#3dff8b",40,300,12,.9,200);break}if(e.zones.end&&s.timer==="running"&&this.inZone(e.zones.end)){this.finishRun();return}const o=r[0],c=r[1]+36,l=r[2];for(const m of a.coinList){if(m.taken)continue;const v=m.p[0]-o,p=m.p[1]-c,x=m.p[2]-l;v*v+p*p+x*x<52*52&&(m.taken=!0,s.coins++,ot.coin(1+Math.min(s.coins,20)*.01),this.effects.burst(m.p[0],m.p[1],m.p[2],"#ffd34d",12,160,8,.5,100),pt.track("coin"),this.ui.hud.coin(s.coins))}for(const m of a.cores){if(m.collected||s.cores.includes(m.i))continue;const v=m.pos[0]-o,p=m.pos[1]-c,x=m.pos[2]-l;v*v+p*p+x*x<64*64&&(s.cores.push(m.i),a.setCoreCollected(m.i,!0),ot.core(),this.effects.burst(m.pos[0],m.pos[1],m.pos[2],"#c77dff",60,380,14,1.2,150),this.ui.hud.core(s.cores.length+(this.mapRecord?this.mapRecord.cores.filter(Boolean).length:0),a.cores.length))}const h=this.endless?this.endless.boosters:e.boosters;for(const m of h)if(r[0]>m.min[0]-16&&r[0]<m.max[0]+16&&r[2]>m.min[2]-16&&r[2]<m.max[2]+16&&r[1]>=m.min[1]-2&&r[1]<m.max[1]){const v=n.velocity[0]*m.dir[0]+n.velocity[2]*m.dir[2];if(v<m.power-5){const p=n.velocity[0]-m.dir[0]*v,x=n.velocity[2]-m.dir[2]*v;n.velocity[0]=m.dir[0]*m.power+p*.25,n.velocity[2]=m.dir[2]*m.power+x*.25,n.velocity[1]=Math.max(n.velocity[1],ks.jumpImpulse*ks.boostLift),n.onGround=!1,ot.boost(),this.effects.fountain(m.pos[0],m.pos[1],m.pos[2],"#00ffd0",16),this.fovBoost+=8,this.shake=Math.max(this.shake,.25)}}if(this.launchCool=Math.max(0,(this.launchCool||0)-fs),n.surfing&&(this.lastSurfAt=this.time),!this.endless&&e.launchers&&!this.launchCool)for(const m of e.launchers){const v=r[1]+36;if(r[0]>m.min[0]&&r[0]<m.max[0]&&r[2]>m.min[2]&&r[2]<m.max[2]&&v>m.min[1]&&v<m.max[1]){if(m.needJump&&(!this.input.jumpHeld()||n.surfing||this.time-((g=this.lastSurfAt)!=null?g:-99)>.8))continue;m.runA?Dp(n,m.runA,m.runB):kp(n,m.target,m.apex+0),this.launchCool=.7,ot.boost(),ot.pad();const x=m.kind==="gate"?"#ffd23c":"#5ff7ff";this.effects.ring(m.pos[0],m.pos[1],m.pos[2],x,30,m.r*2.2,18,.7),this.effects.fountain(r[0],r[1],r[2],x,m.kind==="gate"?40:22),this.fovBoost+=m.kind==="gate"?18:11,this.shake=Math.max(this.shake,m.kind==="gate"?.55:.32);break}}const u=this.endless?this.endless.pads:e.pads;for(const m of u)r[0]>m.min[0]-10&&r[0]<m.max[0]+10&&r[2]>m.min[2]-10&&r[2]<m.max[2]+10&&r[1]>=m.min[1]-2&&r[1]<m.max[1]&&n.velocity[1]<m.power*.8&&(n.velocity[1]=m.power,n.onGround=!1,ot.pad(),this.effects.fountain(m.pos[0],m.pos[1],m.pos[2],"#ffb020",26),this.effects.ring(m.pos[0],m.pos[1]+4,m.pos[2],"#ffd23c",26,220,14,.5),this.fovBoost+=7,this.shake=Math.max(this.shake,.32));if(e.tips&&e.tips.length){let m=null;for(const v of e.tips)this.inZone(v)&&(m=v);this.ui.hud.tip(m)}const f=e.checkpoints[s.cp]?e.checkpoints[s.cp].section:0,d=this.endless?this.endless.killY:Math.max(e.failY+8,e.killBelow&&e.killBelow[f]!=null?e.killBelow[f]:-1/0);r[1]<d&&(this.endless?this.endlessOver():this.respawn("fail"))}medalFor(t){const e=this.data.medals;return e?t<=e.author?4:t<=e.gold?3:t<=e.silver?2:t<=e.bronze?1:0:0}finishRun(){const t=this.run,e=this.data,s=this.mode;t.timer="finished",t.endTick=this.tick;const n=(t.endTick-t.startTick)*fs*1e3;this.state="finish",ue.gameplayStop(),this.input.exitLock();const a=et.data.stats;a.finishes++;const r={ms:n,mode:s,data:e,jumps:t.jumps,maxSpeed:t.maxSpeed,avgSpeed:t.speedSamples?t.speedSum/t.speedSamples:0,sync:t.turnTicks?t.syncTicks/t.turnTicks:0,coins:t.coins,coinsTotal:e.coins.length,fails:t.fails,bestStreak:t.bestStreak,cores:t.cores.length,medal:0,prevMedal:0,pb:null,newPB:!1,rewards:{coins:0,xp:0},splits:t.splits};let o=t.coins*2,c=120+Math.round(t.jumps*.5);if(s.type==="campaign"||s.type==="surf"||s.type==="tutorial"){const h=s.type==="tutorial"?null:et.mapRecord(e.id),u=this.medalFor(n);if(r.medal=u,h){r.prevMedal=h.medal,r.pb=h.best;const f={1:120,2:180,3:260,4:360,surf:320}[e.def.tier]||150;o+=h.completions===0?f*2:Math.round(f*.4);for(let m=h.medal+1;m<=u;m++)o+=[0,60,120,220,500][m];h.completions++;const d=s.type==="surf"?si:gs,g=d.findIndex(m=>m.id===e.id);g>=0&&(et.data.menuMap=(d[g+1]||(s.type==="surf"?gs[0]:si[0])||d[0]).id),(h.best==null||n<h.best)&&(r.newPB=h.best!=null,h.best=Math.round(n),h.ghost=this.recorder.encode(),h.splits=t.splits.map(m=>m==null?null:Math.round(m))),h.medal=Math.max(h.medal,u),t.cores.forEach(m=>{h.cores[m]||(h.cores[m]=!0,a.coresFound++,o+=150,pt.track("core"))}),u>=3&&pt.track("gold"),s.type==="surf"&&pt.track("surf_finish"),(u>=3&&r.prevMedal<3||u===4&&r.prevMedal<4)&&ue.happytime()}else o+=300,et.data.tutorialDone=!0;c+=u*60}else if(s.type==="daily"){const h=et.data.daily,u=$i();h.day!==u&&(h.day=u,h.best=null,h.rewarded=!1),r.pb=h.best,(h.best==null||n<h.best)&&(r.newPB=h.best!=null,h.best=Math.round(n)),h.rewarded||(h.rewarded=!0,o+=500,c+=300,r.dailyBonus=!0,pt.track("daily")),r.medal=this.medalFor(n),c+=r.medal*60}pt.track("finish");{const h=e.def&&e.def.tier,u=["bronze","silver","gold","diamond"];let f=s.type==="tutorial"?1:s.type==="daily"||h==="surf"?2:Math.max(0,(h||1)-1);r.medal>=3&&f++,r.medal>=4&&f++,f=Math.min(3,f);const d=Ot.earnChest(u[f]);r.chest=d>=0?u[f]:null,r.chestFull=d<0}r.rewards={coins:o,xp:c},pt.addCoins(o,"finish");const l=pt.addXP(c);r.levelUps=l,pt.checkAchievements(),et.save(!0),ot.finish(r.medal>=3),ot.silenceWind(),this.effects.burst(this.player.origin[0],this.player.origin[1]+60,this.player.origin[2],"#ffd34d",120,500,16,1.6,250),this.ui.showFinish(r)}endlessOver(){const t=this.run;if(t.endlessOver)return;t.endlessOver=!0,this.state="finish",ue.gameplayStop(),this.input.exitLock(),ot.fail(),ot.silenceWind();const e=this.endless.meters,s=et.data.endless,n=s.best,a=e>s.best;a&&(s.best=e),s.runs++,pt.track("endless_dist",e);const r=t.coins*2+Math.floor(e/8);let o=null;if(e>=100){const h=e>=1500?"diamond":e>=800?"gold":e>=350?"silver":"bronze";Ot.earnChest(h)>=0&&(o=h)}const c=50+Math.floor(e*.6)+t.jumps;pt.addCoins(r,"endless");const l=pt.addXP(c);a&&n>100&&ue.happytime(),pt.checkAchievements(),et.save(!0),this.ui.showEndlessOver({chest:o,meters:e,best:s.best,newBest:a,coins:t.coins,rewards:{coins:r,xp:c},jumps:t.jumps,maxSpeed:t.maxSpeed,levelUps:l,canContinue:!t.continued})}continueEndless(){const t=this.endless.c,e=Math.max(0,this.endless.bestIndex),s=t.path[e]||t.path[0],n=t.path[e+1]||s,a=Math.atan2(-(n[0]-s[0]),-(n[2]-s[2]));this.cpSpawn={pos:[s[0],s[1]+1,s[2]],yaw:a},this.run.continued=!0,this.run.endlessOver=!1,this.respawn("continue"),this.state="play"}pauseGame(){this.state==="play"&&(this.state="pause",ue.gameplayStop(),ot.silenceWind())}resumeGame(){this.state!=="pause"&&this.state!=="finish"||(this.state="play",this.acc=0,this.run.timer==="running"&&ue.gameplayStart())}toMenu(){this.state="menu",ue.gameplayStop(),ot.silenceWind(),ot.playMusic("menu"),et.save(!0)}nextMapDef(){const t=this.mode;if(!t)return null;const e=t.type==="surf"?si:t.type==="campaign"?gs:null;if(!e)return null;const s=e.findIndex(n=>n.id===t.id);return e[s+1]||null}setupMenuScene(t){const e=lo(t)||gs[0];if(!this.data||this.data.id!==e.id||this.mode){const n=Yl(e);this.setLevel(n),this.data=n}this.endless=null,this.mode=null,this.state="menu",this.ghost.stop();const s=this.data.spawn;this.player.reset(s.pos,s.yaw),this.prevOrigin=this.player.origin.slice(),this.menuYaw=s.yaw,this.menuT=0,this.startDemo()}startDemo(){const t=this.data&&this.data.path||[],e=this.data&&lo(this.data.id);this.demo=t.length>2?{path:t,seg:0,u:0,speed:300,yaw:null,side:1,roll:0,surf:!!(e&&e.surf),air:!1}:null}updateDemo(t){const e=this.demo;if(!e)return!1;const s=e.path,n=A=>Math.hypot(s[A+1][0]-s[A][0],s[A+1][2]-s[A][2])||1;let a=e.speed*t;for(;a>0;){const A=n(e.seg),w=(1-e.u)*A;if(a<w){e.u+=a/A,a=0;break}a-=w,e.seg++,e.u=0,e.side=-e.side,e.air&&(this.viewmodel.onLand(.45),e.air=!1),e.seg>=s.length-1&&(e.seg=0,e.speed=300,e.yaw=null,a=0)}const r=s[e.seg],o=s[e.seg+1],c=n(e.seg),l=!e.surf&&c>70;l&&!e.air&&e.u<.5&&(this.viewmodel.onJump(),e.air=!0);const h=l?Math.min(48,c*.2):0,u=r[0]+(o[0]-r[0])*e.u,f=r[2]+(o[2]-r[2])*e.u,d=r[1]+(o[1]-r[1])*e.u+Math.sin(Math.PI*e.u)*h,g=this.player;g.origin=[u,d,f],this.prevOrigin=g.origin.slice();const m=(o[0]-r[0])/c,v=(o[2]-r[2])/c;g.velocity=[m*e.speed,l?Math.cos(Math.PI*e.u)*h*3:0,v*e.speed],g.onGround=!l;const p=s[Math.min(s.length-1,e.seg+2)],x=Math.atan2(-(p[0]-u),-(p[2]-f));e.yaw==null&&(e.yaw=x);let y=x-e.yaw;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;e.yaw+=y*Math.min(1,t*2.5);const b=l?Math.sin(Math.PI*e.u)*e.side:0;return g.yaw=e.yaw+b*.1,g.pitch=Ws(g.pitch,-.07-(l?Math.cos(Math.PI*e.u)*.05:0),4,t),e.roll=-b*.035,e.speed=Math.min(900,e.speed+t*30),!0}updateMenuCamera(t){this.menuT=(this.menuT||0)+t;const e=this.menuT;this.player.yaw=(this.menuYaw||0)+Math.sin(e*.21)*.09+Math.sin(e*.07)*.05,this.player.pitch=-.06+Math.sin(e*.29)*.02}precompile(){this.renderer.compile(this.scene,this.camera),this.renderer.compile(this.viewmodel.scene,this.viewmodel.camera)}}const $c=document.querySelector(".load-text"),Sd=document.querySelector(".ld-fill"),Td=document.querySelector(".ld-speed b"),Po=document.querySelector(".ld-tip"),Qa=["Hold SPACE to keep hopping — never touch the ground","In the air: hold A and turn left, hold D and turn right","Release W in the air. Strafing is what builds speed","Slash the glowing crystals for bonus credits","Press Q to spin your knife, F to inspect it","Win runs to earn chests — gold medals give better ones"];window.matchMedia&&matchMedia("(pointer: coarse)").matches&&(Qa.splice(0,Qa.length,"Hold JUMP to keep hopping — never touch the ground","In the air, drag the stick left or right to carve and gain speed","Drag the right side of the screen to look around","Slash the glowing crystals for bonus credits","Tap SPIN for knife routines","Win runs to earn chests — gold medals give better ones"),Po&&(Po.textContent=Qa[0]));let Hl=0;const G2=setInterval(()=>{Po&&(Hl=(Hl+1)%Qa.length,Po.textContent=Qa[Hl])},1800);let ao=0,ip=0;(function i(){ao+=(ip-ao)*.12,Sd&&(Sd.style.strokeDashoffset=String(252*(1-ao))),Td&&(Td.textContent=Math.round(ao*1e3)),document.getElementById("loading")?requestAnimationFrame(i):clearInterval(G2)})();function Yn(i,t){ip=i,t&&$c&&($c.textContent=t)}const Gl=()=>new Promise(i=>requestAnimationFrame(()=>i())),V2=/[?&]debug\b/.test(location.search),$2=performance.now(),ro=i=>{V2&&console.log(`[boot] ${i}: ${Math.round(performance.now()-$2)}ms`)};window.addEventListener("keydown",i=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault()});window.addEventListener("wheel",i=>i.preventDefault(),{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());function Mh(){const i=window.innerWidth,t=window.innerHeight;let e=Math.min(i/1280,t/720);e=i>=t?Math.max(.6,Math.min(1.35,e)):Math.max(.5,Math.min(1,i/760));const s=i/e,n=t/e,a=document.documentElement,r=document.body;a.style.setProperty("--uiscale",e.toFixed(4)),r.classList.toggle("compact",s<900||n<560),r.classList.toggle("short",n<460),r.classList.toggle("h700",n<700),r.classList.toggle("lt1200",s<1200),r.classList.toggle("lt1050",s<1050),r.classList.toggle("lt1450",s<1450),r.classList.toggle("lt1320",s<1320&&s>=1200),r.classList.toggle("portrait",i<t&&s<600)}Mh();window.addEventListener("resize",Mh);window.addEventListener("orientationchange",()=>setTimeout(Mh,200));async function W2(){Yn(.05,"Connecting"),await ue.init(),ue.loadingStart(),Yn(.2,"Loading profile"),et.load(),Ot.ensure();const i=pt.checkLoginStreak();pt.ensureMissions(),await Gl(),ro("sdk+save"),Yn(.35,"Starting engine");const t=document.getElementById("game"),e=new up(t),s=new Xf(e);let n;try{n=new H2(t,e,s)}catch(l){console.error(l),$c.textContent="WebGL is not available on this device/browser.",ue.loadingStop();return}s.setGame(n),window.__game=n,ot.setVolumes({master:et.s.master,music:et.s.music,sfx:et.s.sfx}),ot.setPlatformMuted(!!ue.settings.muteAudio),ue.onSettings(l=>ot.setPlatformMuted(!!l.muteAudio));const a=()=>{ot.ensure()&&(ot.applyVolumes(),ot.playMusic(n.state==="menu"?"menu":"run"))};window.addEventListener("pointerdown",a,{capture:!0}),window.addEventListener("keydown",a,{capture:!0}),ro("game created"),Yn(.55,"Building map"),await Gl(),n.setupMenuScene(s.menuMapId()),s.restoreEquip(),ro("menu scene built"),Yn(.8,"Compiling shaders"),await Gl(),n.precompile(),n.render(),ro("first render"),Yn(1,"Ready"),await new Promise(l=>setTimeout(l,450));let r=performance.now();/[?&]capture\b/.test(location.search)&&(window.__save=et,window.__store=Ot,window.__econ=pt);const o=l=>{if(window.__captureHold){r=l,requestAnimationFrame(o);return}const h=Math.max(0,(l-r)/1e3);r=l;try{n.frame(h)}catch(u){console.error(u)}requestAnimationFrame(o)};requestAnimationFrame(o),document.addEventListener("visibilitychange",()=>{document.hidden&&n.state==="play"&&s.pause(),document.hidden&&et.save(!0)}),window.addEventListener("beforeunload",()=>et.save(!0)),setInterval(()=>et.save(),15e3),ue.loadingStop();const c=document.getElementById("loading");c.classList.add("fade"),setTimeout(()=>c.remove(),600),et.data.tutorialDone?(s.showMenu(),i&&pt.canClaimStreak()&&setTimeout(()=>s.showDailyReward(),600)):(s.startMode({type:"tutorial",id:"tutorial"}),q2(s))}function q2(i){const t=document.createElement("button");t.className="btn small skip-training",t.textContent="SKIP TRAINING",t.addEventListener("click",s=>{s.stopPropagation(),et.data.tutorialDone=!0,et.save(!0),t.remove(),i.showMenu()}),document.getElementById("overlay").appendChild(t);const e=setInterval(()=>{if(i.screen==="menu"||i.screen==="finish"||et.data.tutorialDone){t.remove(),clearInterval(e);return}t.style.display=i.game&&i.game.state==="play"?"":"none"},150)}W2();
