(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();const vn={title:"AIRSTRAFE",version:"1.0.0",saveKey:"airstrafe_save_v1",rewardedAds:!1,midgameAds:!0,useDataModule:!0,physicsHz:100},Ph=new Set,ue={env:"disabled",inited:!1,adsDisabled:!1,adPlaying:!1,_gameplay:!1,_loading:!1,settings:{muteAudio:!1,disableChat:!1},systemInfo:null,hasAdblock:!1,get api(){return window.CrazyGames&&window.CrazyGames.SDK},get ok(){return this.inited&&(this.env==="crazygames"||this.env==="local")},async init(){const s=this.api;if(!s){console.info("[SDK] CrazyGames SDK not present, running standalone");return}try{await Promise.race([s.init(),new Promise((t,e)=>setTimeout(()=>e(new Error("SDK init timeout")),6e3))]),this.env=s.environment,this.inited=!0}catch(t){console.warn("[SDK] init failed",t);return}if(this.ok){try{this.settings={...this.settings,...s.game.settings||{}},s.game.addSettingsChangeListener(t=>{this.settings={...this.settings,...t},Ph.forEach(e=>e(this.settings))})}catch{}try{this.systemInfo=s.user.systemInfo||null}catch{}try{s.ad.hasAdblock().then(t=>{this.hasAdblock=!!t}).catch(()=>{})}catch{}}},onSettings(s){Ph.add(s)},deviceType(){const s=this.systemInfo&&this.systemInfo.device&&this.systemInfo.device.type;if(s)return s;const t=navigator.userAgent||"";return/iPad|Tablet/i.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1&&!matchMedia("(pointer:fine)").matches?"tablet":/Android|iPhone|iPod|Mobile|IEMobile|Opera Mini/i.test(t)?"mobile":"desktop"},locale(){return this.systemInfo&&this.systemInfo.locale||navigator.language||"en-US"},loadingStart(){if(!(!this.ok||this._loading)){this._loading=!0;try{this.api.game.loadingStart()}catch{}}},loadingStop(){if(!(!this.ok||!this._loading)){this._loading=!1;try{this.api.game.loadingStop()}catch{}}},gameplayStart(){if(!this._gameplay&&(this._gameplay=!0,!!this.ok))try{this.api.game.gameplayStart()}catch{}},gameplayStop(){if(this._gameplay&&(this._gameplay=!1,!!this.ok))try{this.api.game.gameplayStop()}catch{}},happytime(){if(this.ok)try{this.api.game.happytime()}catch{}},rewardedAvailable(){return vn.rewardedAds},requestAd(s,t={}){return new Promise(e=>{if(!this.ok||this.adPlaying||s==="rewarded"&&!this.rewardedAvailable()){e(!1);return}let i=!1;const n=a=>{i||(i=!0,this.adPlaying&&(this.adPlaying=!1,t.onEnd&&t.onEnd()),e(a))};try{this.api.ad.requestAd(s,{adStarted:()=>{this.adPlaying=!0,t.onStart&&t.onStart()},adFinished:()=>n(!0),adError:a=>{a&&a.code==="adsDisabled"&&(this.adsDisabled=!0),n(!1)}})}catch{n(!1)}})},getItem(s){if(this.ok&&vn.useDataModule)try{return this.api.data.getItem(s)}catch{}try{return localStorage.getItem(s)}catch{return null}},setItem(s,t){let e=!1;if(this.ok&&vn.useDataModule)try{this.api.data.setItem(s,t),e=!0}catch{}try{localStorage.setItem(s,t),e=!0}catch{}return e},async getUser(){if(!this.ok)return null;try{return this.api.user.isUserAccountAvailable?await this.api.user.getUser():null}catch{return null}}};function Ti(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ya(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}class Zs{constructor(t){this.next=Ti(typeof t=="string"?ya(t):t)}float(t=0,e=1){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.float(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}range(t){return Array.isArray(t)?this.float(t[0],t[1]):t}}function $s(s=new Date){const t=s.getFullYear(),e=String(s.getMonth()+1).padStart(2,"0"),i=String(s.getDate()).padStart(2,"0");return`${t}-${e}-${i}`}function rp(s,t){const e=new Date(s+"T00:00:00"),i=new Date(t+"T00:00:00");return Math.round((i-e)/864e5)}function qe(s,t=!0){if(s==null||!isFinite(s))return"--:--.---";const e=s<0;s=Math.abs(s);const i=Math.floor(s/6e4),n=Math.floor(s%6e4/1e3),a=Math.floor(s%1e3),r=`${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}`+(t?`.${String(a).padStart(3,"0")}`:"");return(e?"-":"")+r}function Re(s,t,e){return s<t?t:s>e?e:s}function op(s,t,e){return s+(t-s)*e}function $i(s,t,e,i){return op(s,t,1-Math.exp(-e*i))}function _e(s){return Math.round(s).toLocaleString("en-US")}const Td={sensitivity:1.6,fov:100,viewmodelFov:68,invertY:!1,autoHop:!0,quality:"auto",master:.8,music:.45,sfx:.85,showKeys:!0,showSpeedLines:!0,speedFov:!0,viewRoll:!0,viewBob:!0,crosshair:"cross",crosshairColor:"#7CFFB2",touchControls:"auto",autoStrafeTouch:!0,airControl:!0,touchSensitivity:1,showGhost:!0,hudScale:1,fpsCounter:!1};function mr(){return{v:1,created:Date.now(),coins:250,xp:0,level:1,tutorialDone:!1,settings:{...Td},maps:{},inventory:[{uid:"starter_knife",item:"tactical:factory",jumps:0,isNew:!1,t:Date.now()},{uid:"starter_gloves",item:"gloves:factory",jumps:0,isNew:!1,t:Date.now()}],equipped:{knife:"starter_knife",gloves:"starter_gloves"},stats:{jumps:0,distance:0,playtime:0,maxSpeed:0,finishes:0,cratesOpened:0,perfectJumps:0,fails:0,coresFound:0,surfDistance:0},missions:{day:"",list:[],rerolled:!1},achievements:{},streak:{last:"",count:0,claimedDay:""},endless:{best:0,runs:0},daily:{day:"",best:null,rewarded:!1},freeCrateAt:0,lastSession:$s(),uidCounter:1}}function Ed(s,t){if(t==null)return s;if(typeof s!="object"||Array.isArray(s)||s===null)return t;const e={...s};for(const i of Object.keys(t))e[i]=i in s?Ed(s[i],t[i]):t[i];return e}class lp{constructor(){this.data=mr(),this._timer=null,this.listeners=new Set}load(){let t=null;try{t=ue.getItem(vn.saveKey)}catch{t=null}if(t)try{const e=JSON.parse(t);this.data=Ed(mr(),e)}catch(e){console.warn("save parse failed, starting fresh",e),this.data=mr()}return this.data}save(t=!1){clearTimeout(this._timer);const e=()=>{try{ue.setItem(vn.saveKey,JSON.stringify(this.data))}catch(i){console.warn("save failed",i)}};t?e():this._timer=setTimeout(e,400),this.listeners.forEach(i=>i(this.data))}onChange(t){this.listeners.add(t)}get s(){return this.data.settings}mapRecord(t){return this.data.maps[t]||(this.data.maps[t]={best:null,medal:0,completions:0,cores:[],ghost:null,splits:null}),this.data.maps[t]}newUid(){return"i"+Date.now().toString(36)+(this.data.uidCounter++).toString(36)}reset(){this.data=mr(),this.save(!0)}}const it=new lp,cp=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Backspace"]);class hp{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseButtons=0,this.mousePressed=new Set,this.locked=!1,this.enabled=!0,this.lockListeners=new Set,this.keyLabels={KeyW:"W",KeyA:"A",KeyS:"S",KeyD:"D"},this.lastLockExit=0,this.wantLock=!1,this.touch={active:!1,moveX:0,moveY:0,lookDX:0,lookDY:0,jump:!1,jumpPressed:!1},window.addEventListener("keydown",e=>{cp.has(e.code)&&e.preventDefault();const i=e.target&&e.target.tagName||"";i==="INPUT"||i==="SELECT"||i==="TEXTAREA"||(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code))},{capture:!0}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)},{capture:!0}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons=0}),window.addEventListener("mousemove",e=>{this.locked&&(Math.abs(e.movementX)>600||Math.abs(e.movementY)>600||(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY))}),window.addEventListener("mousedown",e=>{this.locked&&(this.mouseButtons|=1<<e.button,this.mousePressed.add(e.button))}),window.addEventListener("mouseup",e=>{this.mouseButtons&=~(1<<e.button)}),this.wheelJumpTicks=0,window.addEventListener("wheel",e=>{(this.locked||e.target===t)&&e.preventDefault(),this.locked&&Math.abs(e.deltaY)>0&&(this.wheelJumpTicks=3)},{passive:!1}),document.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{const e=this.locked;this.locked=document.pointerLockElement===this.canvas,e&&!this.locked&&(this.lastLockExit=performance.now()),this.lockListeners.forEach(i=>i(this.locked))}),document.addEventListener("pointerlockerror",()=>{this._lockRefused()||this.lockListeners.forEach(e=>e(!1,!0))}),this._detectLayout()}async _detectLayout(){try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap){const t=await navigator.keyboard.getLayoutMap();for(const e of["KeyW","KeyA","KeyS","KeyD","KeyR","KeyF","KeyC"]){const i=t.get(e);i&&(this.keyLabels[e]=i.toUpperCase())}}else{const t=(navigator.language||"").toLowerCase();(t.startsWith("fr")||t.startsWith("be"))&&(this.keyLabels={KeyW:"Z",KeyA:"Q",KeyS:"S",KeyD:"D",KeyR:"R",KeyF:"F",KeyC:"C"})}}catch{}this.keyLabels.KeyR||(this.keyLabels.KeyR="R"),this.keyLabels.KeyF||(this.keyLabels.KeyF="F"),this.keyLabels.KeyC||(this.keyLabels.KeyC="C")}label(t){return this.keyLabels[t]||t.replace("Key","")}onLockChange(t){this.lockListeners.add(t)}_lockRefused(){return performance.now()-this.lastLockExit<1600?!1:(this.fallback||(this.fallback=!0,console.info("[input] pointer lock unavailable, using free-look mode")),this._setFallbackLocked(!0),!0)}_setFallbackLocked(t){this.locked!==t&&(this.locked=t,t||(this.lastLockExit=0),this.lockListeners.forEach(e=>e(t)))}requestLock(){if(this.locked)return Promise.resolve(!0);if(this.fallback||!this.canvas.requestPointerLock)return this.fallback=!0,this._setFallbackLocked(!0),Promise.resolve(!0);try{const t=this.canvas.requestPointerLock({unadjustedMovement:!0});return t&&t.then?t.then(()=>!0).catch(()=>{let e;try{e=this.canvas.requestPointerLock()}catch{e=null}return e&&e.then?e.then(()=>!0).catch(()=>!!this._lockRefused()):!!this._lockRefused()}):Promise.resolve(!0)}catch{return Promise.resolve(this._lockRefused())}}exitLock(){if(this.fallback){this._setFallbackLocked(!1);return}document.pointerLockElement&&document.exitPointerLock()}down(t){return this.keys.has(t)}hit(t){return this.pressed.has(t)}mouseHit(t){return this.mousePressed.has(t)}mouseDown(t){return(this.mouseButtons&1<<t)!==0}moveAxes(){let t=0,e=0;return(this.down("KeyW")||this.down("ArrowUp"))&&(t+=1),(this.down("KeyS")||this.down("ArrowDown"))&&(t-=1),(this.down("KeyD")||this.down("ArrowRight"))&&(e+=1),(this.down("KeyA")||this.down("ArrowLeft"))&&(e-=1),this.touch.active&&(t+=-this.touch.moveY,e+=this.touch.moveX),{forward:Math.max(-1,Math.min(1,t)),side:Math.max(-1,Math.min(1,e))}}jumpHeld(){return this.down("Space")||this.touch.jump||this.wheelJumpTicks>0}physicsTick(){this.wheelJumpTicks>0&&this.wheelJumpTicks--}consumeMouse(){const t=this.touch.lookDX+(this._tcx||0),e=this.touch.lookDY+(this._tcy||0),i=t*.6,n=e*.6;this._tcx=Math.abs(t-i)>.05?t-i:0,this._tcy=Math.abs(e-n)>.05?e-n:0;const a=this.mouseDX+i,r=this.mouseDY+n;return this.mouseDX=0,this.mouseDY=0,this.touch.lookDX=0,this.touch.lookDY=0,[a,r]}endFrame(){this.pressed.clear(),this.mousePressed.clear(),this.touch.jumpPressed=!1}}const bn=[{id:"common",name:"Common",color:"#b0bec5",weight:45,scrap:15},{id:"uncommon",name:"Uncommon",color:"#5ee37a",weight:27,scrap:40},{id:"rare",name:"Rare",color:"#3fa9ff",weight:15,scrap:100},{id:"epic",name:"Epic",color:"#b46bff",weight:8,scrap:260},{id:"legendary",name:"Legendary",color:"#ffb43a",weight:3.6,scrap:700},{id:"mythic",name:"Mythic",color:"#ff3b5c",weight:1.2,scrap:1800},{id:"exotic",name:"Exotic",color:"#fff36b",weight:.2,scrap:5e3,rainbow:!0}],Ad={common:180,uncommon:450,rare:1e3,epic:2200,legendary:4800,mythic:9500,exotic:19e3},Gl=Object.fromEntries(bn.map((s,t)=>[s.id,t])),Cd={tactical:{name:"Tactical Knife",slot:"knife",desc:"Reliable clip-point blade. Smooth twirls."},talon:{name:"Karambit",slot:"knife",desc:"Crescent claw blade with a finger ring. Ring spins and cartwheels."},balisong:{name:"Butterfly Knife",slot:"knife",desc:"Twin-handle flipper. Insane aerial flips."},bayonet:{name:"Trench Bayonet",slot:"knife",desc:"Long military blade with crossguard."},kukri:{name:"Kukri",slot:"knife",desc:"Forward-curved chopper. Heavy rolls."},cleaver:{name:"Cleaver",slot:"knife",desc:"Brutal square blade. Big flips."},kunai:{name:"Kunai",slot:"knife",desc:"Throwing blade with ring pommel. Toss tricks."},flip:{name:"Flip Knife",slot:"knife",desc:"Folding blade that snaps open on a flick."},gut:{name:"Gut Knife",slot:"knife",desc:"Hooked spine, quick hook flicks."},huntsman:{name:"Huntsman",slot:"knife",desc:"Heavy sawback survival blade. Hammer flips."},gloves:{name:"Gloves",slot:"gloves",desc:"Tactical gloves."}},Xa=["tactical","talon","balisong","flip","gut","huntsman","bayonet","kukri","cleaver","kunai"],ns={factory:{name:"Factory",rarity:"common",p:"steel",c:["#aab1b8","#5d656d"],metal:1,rough:.32},forest_camo:{name:"Woodland",rarity:"common",p:"camo",c:["#3e4a2c","#5f6b3a","#2a2f1e","#8a8a5a"],metal:.2,rough:.7},urban_camo:{name:"Concrete Jungle",rarity:"common",p:"camo",c:["#6a6e73","#9aa0a6","#3d4044","#c4c8cc"],metal:.2,rough:.65},desert_camo:{name:"Dune Patrol",rarity:"common",p:"camo",c:["#c2a36b","#a07c48","#e0c895","#7a5a34"],metal:.2,rough:.7},blackout:{name:"Blackout",rarity:"common",p:"solid",c:["#1b1d20","#2b2e33"],metal:.6,rough:.45},carbon:{name:"Carbon Weave",rarity:"uncommon",p:"carbon",c:["#16181b","#3a3f46"],metal:.5,rough:.3,clearcoat:1},digital:{name:"Night Pixel",rarity:"uncommon",p:"digital",c:["#1c2a44","#2e4a7a","#0f1626","#5d7fb8"],metal:.3,rough:.5},oxidized:{name:"Oxidized",rarity:"uncommon",p:"rust",c:["#7a3d1c","#b86a2c","#4a2a18","#c9ced4"],metal:.6,rough:.8},tiger:{name:"Tiger Stripe",rarity:"uncommon",p:"stripes",c:["#ff9b1a","#1a1208"],metal:.4,rough:.45},safety:{name:"Hazard",rarity:"uncommon",p:"hazard",c:["#ffcc00","#151515"],metal:.3,rough:.5},arctic:{name:"Whiteout",rarity:"uncommon",p:"camo",c:["#e8eef4","#b9c6d2","#ffffff","#8fa2b4"],metal:.2,rough:.6},damascus:{name:"Damascus",rarity:"rare",p:"damascus",c:["#9aa2ab","#454b52"],metal:1,rough:.22},deep_tide:{name:"Deep Tide",rarity:"rare",p:"waves",c:["#06355c","#0f7fb8","#7fe3ff"],metal:.7,rough:.25,clearcoat:1},glacier:{name:"Glacier Marble",rarity:"rare",p:"marble",c:["#e9f6ff","#4aa3d8"],metal:.2,rough:.15,clearcoat:1},bubblegum:{name:"Bubblegum",rarity:"rare",p:"blobs",c:["#ff8fd1","#7fe0ff","#fff07f"],metal:.2,rough:.3,clearcoat:1},monochrome:{name:"Monochrome",rarity:"rare",p:"stripes",c:["#f2f2f2","#111111"],metal:.4,rough:.35},jade:{name:"Jade Dynasty",rarity:"rare",p:"marble",c:["#1f8a5a","#a8ffd4"],metal:.3,rough:.2,clearcoat:1},sundown:{name:"Sundown Gradient",rarity:"epic",p:"fade",c:["#ffd23f","#ff4f8b","#7b3fff"],metal:1,rough:.12,clearcoat:1},circuitry:{name:"Circuitry",rarity:"epic",p:"circuit",c:["#0a0f1a","#00e5ff"],metal:.8,rough:.3,glow:2.2},biohazard:{name:"Biohazard",rarity:"epic",p:"slime",c:["#1a2a10","#7dff3a"],metal:.4,rough:.3,glow:1.6},bloodline:{name:"Bloodline",rarity:"epic",p:"veins",c:["#2a0508","#ff1f3d"],metal:.7,rough:.25,glow:1.2},frostbite:{name:"Frostbite",rarity:"epic",p:"crystal",c:["#bfefff","#3a8cff","#ffffff"],metal:.6,rough:.1,clearcoat:1},ocean_fade:{name:"Lagoon Gradient",rarity:"epic",p:"fade",c:["#7fffd4","#00a3ff","#2a2aff"],metal:1,rough:.12,clearcoat:1},midas:{name:"Midas",rarity:"legendary",p:"chrome",c:["#ffd56a","#b8860b"],metal:1,rough:.08},nebula:{name:"Nebula",rarity:"legendary",p:"galaxy",c:["#090418","#ff4fd8","#4f8bff"],metal:.6,rough:.2,glow:1.4,clearcoat:1,fx:"sparkle",fxA:"#7f6bff",fxB:"#ffffff",aura:"stars"},dragon_scale:{name:"Dragon Scale",rarity:"legendary",p:"scales",c:["#2a0a04","#ff7a1a"],metal:.8,rough:.3,glow:1.8,fx:"pulse",fxA:"#ff5a1a",fxB:"#ffb03a",aura:"embers"},magma:{name:"Magma Flow",rarity:"legendary",p:"lava",c:["#1a0604","#ff5a00","#ffd000"],metal:.3,rough:.6,glow:2.4,anim:"scroll",fx:"fire",fxA:"#ff4a00",fxB:"#ffd23a",aura:"embers"},sakura:{name:"Sakura",rarity:"legendary",p:"petals",c:["#fff0f6","#ff8fbf","#7a2a4a"],metal:.3,rough:.25,clearcoat:1},emerald:{name:"Emerald Chrome",rarity:"legendary",p:"chrome",c:["#3dff9b","#0a6b3a"],metal:1,rough:.06},hologram:{name:"Hologram",rarity:"mythic",p:"holo",c:["#d8e6ff","#ffffff"],metal:1,rough:.08,irid:1,anim:"hue",fx:"scan",fxA:"#7df9ff",fxB:"#ff7ae0",aura:"sparks"},event_horizon:{name:"Singularity",rarity:"mythic",p:"void",c:["#030008","#a040ff","#ff40d0"],metal:.9,rough:.15,glow:2.6,anim:"pulse",fx:"void",fxA:"#a040ff",fxB:"#ff40d0",aura:"void",trailWidth:1.4},overcharge:{name:"Overcharge",rarity:"mythic",p:"lightning",c:["#05081a","#6ee7ff","#ffffff"],metal:.8,rough:.2,glow:3,anim:"flicker",fx:"electric",fxA:"#6ee7ff",fxB:"#2a6bff",aura:"electric",trailWidth:1.3},glitch:{name:"Glitch",rarity:"mythic",p:"glitch",c:["#0a0a0a","#ff004c","#00f0ff"],metal:.6,rough:.3,glow:2,anim:"glitch",fx:"glitch",fxA:"#ff004c",fxB:"#00f0ff",aura:"glitch"},ruby_chrome:{name:"Ruby Chrome",rarity:"mythic",p:"chrome",c:["#ff2a4a","#6b0012"],metal:1,rough:.05,clearcoat:1},prismatic:{name:"Prismatic",rarity:"exotic",p:"prism",c:["#ffffff","#ffffff"],metal:1,rough:.05,irid:1,anim:"rainbow",glow:.6,fx:"rainbow",aura:"rainbow",trailWidth:1.6},aurora:{name:"Aurora",rarity:"exotic",p:"aurora",c:["#020812","#3dffb0","#a54bff"],metal:.7,rough:.12,glow:2.2,anim:"scroll",clearcoat:1,fx:"flow",fxA:"#3dffb0",fxB:"#a54bff",aura:"stars",trailWidth:1.5},quantum:{name:"Quantum",rarity:"exotic",p:"galaxy",c:["#000000","#ffffff","#00ffe1"],metal:.9,rough:.1,glow:2,irid:1,anim:"rainbow",fx:"sparkle",fxA:"#00ffe1",fxB:"#ffffff",aura:"stars",trailWidth:1.5},liquid_chrome:{name:"Liquid Chrome",rarity:"legendary",p:"chrome",c:["#f4f8ff","#8f9fb8"],metal:1,rough:.02,fx:"flow",fxA:"#9fd8ff",fxB:"#ffffff",aura:"sparks"},toxic_rush:{name:"Toxic Rush",rarity:"legendary",p:"slime",c:["#0c1a08","#8dff3a"],metal:.5,rough:.25,glow:1.8,fx:"pulse",fxA:"#8dff3a",fxB:"#e6ff6a",aura:"toxic"},gilded_ghost:{name:"Gilded Ghost",rarity:"legendary",p:"chrome",c:["#fff1b8","#b8860b"],metal:1,rough:.06,fx:"scan",fxA:"#ffe08a",fxB:"#ffffff",aura:"stars"},cryo_shard:{name:"Cryo Shard",rarity:"mythic",p:"crystal",c:["#d8f6ff","#3a9cff","#ffffff"],metal:.4,rough:.05,clearcoat:1,fx:"scan",fxA:"#6ee7ff",fxB:"#ffffff",aura:"frost",trailWidth:1.3},hellfire:{name:"Hellfire",rarity:"mythic",p:"lava",c:["#0a0202","#ff2a00","#ffb000"],metal:.4,rough:.5,glow:2.6,anim:"scroll",fx:"fire",fxA:"#ff2a00",fxB:"#ffcc33",aura:"embers",trailWidth:1.5},abyssal:{name:"Abyssal",rarity:"mythic",p:"void",c:["#010004","#5a2aff","#00d0ff"],metal:.9,rough:.1,glow:2.4,fx:"void",fxA:"#5a2aff",fxB:"#00d0ff",aura:"void",trailWidth:1.5},pixel_riot:{name:"Pixel Riot",rarity:"mythic",p:"glitch",c:["#05010a","#ffe600","#ff2bd6"],metal:.5,rough:.3,glow:2.2,anim:"glitch",fx:"glitch",fxA:"#ffe600",fxB:"#ff2bd6",aura:"glitch"},thunderhead:{name:"Thunderhead",rarity:"mythic",p:"lightning",c:["#0a0418","#c08aff","#ffffff"],metal:.8,rough:.15,glow:3,anim:"flicker",fx:"electric",fxA:"#c08aff",fxB:"#6ee7ff",aura:"electric",trailWidth:1.4},solar_flare:{name:"Solar Flare",rarity:"exotic",p:"fade",c:["#fff3a0","#ff8a00","#ff2a00"],metal:1,rough:.08,glow:1.2,clearcoat:1,fx:"fire",fxA:"#ff6a00",fxB:"#fff0a0",aura:"embers",trailWidth:1.8},neon_ronin:{name:"Neon Ronin",rarity:"exotic",p:"circuit",c:["#05030c","#ff2bd6"],metal:.8,rough:.2,glow:2.6,fx:"flow",fxA:"#ff2bd6",fxB:"#00e5ff",aura:"sparks",trailWidth:1.7},celestial:{name:"Celestial",rarity:"exotic",p:"galaxy",c:["#02010c","#ffd88a","#8ab4ff"],metal:.9,rough:.08,glow:2,irid:1,fx:"sparkle",fxA:"#ffd88a",fxB:"#ffffff",aura:"stars",trailWidth:1.7},sakura_storm:{name:"Sakura Storm",rarity:"exotic",p:"petals",c:["#fff0f6","#ff6fae","#5a1a3a"],metal:.4,rough:.2,clearcoat:1,glow:.8,fx:"flow",fxA:"#ff6fae",fxB:"#ffffff",aura:"petals",trailWidth:1.6}},up=["liquid_chrome","hellfire","neon_ronin","factory","forest_camo","urban_camo","desert_camo","blackout","carbon","digital","tiger","arctic","deep_tide","bubblegum","jade","circuitry","sundown","biohazard","nebula","dragon_scale","sakura","hologram","overcharge","prismatic","aurora"];function ne(s){const[t,e]=s.split(":"),i=Cd[t],n=ns[e];if(!i||!n)return null;const a=bn[Gl[n.rarity]];return{id:s,weapon:t,skin:e,weaponName:i.name,skinName:n.name,slot:i.slot,rarity:a,rarityIndex:Gl[n.rarity],def:n}}function Vl(s=null){const t=[];for(const e of Xa)for(const i of Object.keys(ns))t.push(`${e}:${i}`);for(const e of up)t.push(`gloves:${e}`);return s?t.filter(e=>ne(e).slot===s):t}const Ms=[{id:"supply",name:"Supply Drop",price:0,free:!0,cooldownH:4,desc:"Free every 4 hours. Mostly common gear with a small shot at something rare.",color:"#4ade80",weights:{common:60,uncommon:28,rare:9,epic:2.5,legendary:.45,mythic:.05,exotic:0},slots:["knife","gloves"]},{id:"velocity",name:"Velocity Crate",price:900,desc:"The standard crate. Any knife, any skin.",color:"#38bdf8",weights:{common:42,uncommon:28,rare:16,epic:9,legendary:3.8,mythic:1,exotic:.2},slots:["knife"]},{id:"glove",name:"Grip Crate",price:1200,desc:"Gloves only. Style your hands.",color:"#f472b6",weights:{common:35,uncommon:30,rare:18,epic:11,legendary:4.5,mythic:1.3,exotic:.2},slots:["gloves"]},{id:"apex",name:"Apex Crate",price:2800,desc:"No commons. Boosted Legendary, Mythic and Exotic odds.",color:"#fb923c",weights:{common:0,uncommon:0,rare:46,epic:32,legendary:15,mythic:5.5,exotic:1.5},slots:["knife","gloves"]}];function mo(s,t=Math.random){const e=Vl().filter(l=>s.slots.includes(ne(l).slot)),i={};for(const l of e){const h=ne(l).def.rarity;(i[h]=i[h]||[]).push(l)}const n=Object.entries(s.weights).filter(([l,h])=>h>0&&i[l]),a=n.reduce((l,[,h])=>l+h,0);let r=t()*a,o=n[0][0];for(const[l,h]of n){if(r<h){o=l;break}r-=h}const c=i[o];return c[Math.floor(t()*c.length)]}function dp(s,t,e=Math.random){const i=[];for(let n=0;n<t;n++)i.push(mo(s,e));return i}const kh=[{min:1,name:"Rookie",color:"#9aa7b4"},{min:5,name:"Hopper",color:"#5ee37a"},{min:10,name:"Strafer",color:"#3fa9ff"},{min:15,name:"Glider",color:"#7c8cff"},{min:20,name:"Aerialist",color:"#b46bff"},{min:30,name:"Velocity",color:"#ff7ad9"},{min:40,name:"Skyrunner",color:"#ffb43a"},{min:50,name:"Stratos",color:"#ff3b5c"},{min:75,name:"Ascendant",color:"#fff36b"}];function ia(s){let t=kh[0];for(const e of kh)s>=e.min&&(t=e);return t}function xn(s){return 350+s*140}const fp=[{id:"jumps",text:"Perform {n} jumps",n:[150,300],reward:120,ev:"jump"},{id:"finish",text:"Finish {n} maps",n:[2,4],reward:180,ev:"finish"},{id:"speed",text:"Reach {n} u/s",n:[450,900],reward:150,ev:"speed",max:!0},{id:"coins",text:"Collect {n} credits chips on maps",n:[25,60],reward:120,ev:"coin"},{id:"gold",text:"Earn {n} gold medal(s)",n:[1,2],reward:220,ev:"gold"},{id:"endless",text:"Travel {n} m in Endless",n:[300,900],reward:200,ev:"endless_dist",max:!0},{id:"streak",text:"Chain a {n} hop streak",n:[10,25],reward:160,ev:"streak",max:!0},{id:"tricks",text:"Land {n} knife tricks",n:[20,50],reward:120,ev:"trick"},{id:"core",text:"Find {n} hidden core(s)",n:[1,3],reward:200,ev:"core"},{id:"surf",text:"Finish {n} surf map(s)",n:[1,2],reward:220,ev:"surf_finish"},{id:"crate",text:"Open {n} crate(s)",n:[1,2],reward:100,ev:"crate"},{id:"daily",text:"Complete the Daily Run",n:[1,1],reward:200,ev:"daily"}],$l=[{id:"first_finish",name:"Lift Off",desc:"Finish your first map",reward:150,check:s=>s.stats.finishes>=1},{id:"finish_10",name:"Frequent Flyer",desc:"Finish 10 maps",reward:400,check:s=>s.stats.finishes>=10},{id:"finish_50",name:"Course Crusher",desc:"Finish 50 maps",reward:1200,check:s=>s.stats.finishes>=50},{id:"speed_500",name:"Sonic Hop",desc:"Reach 500 u/s",reward:150,check:s=>s.stats.maxSpeed>=500},{id:"speed_800",name:"Afterburner",desc:"Reach 800 u/s",reward:300,check:s=>s.stats.maxSpeed>=800},{id:"speed_1200",name:"Escape Velocity",desc:"Reach 1200 u/s",reward:600,check:s=>s.stats.maxSpeed>=1200},{id:"speed_2000",name:"Lightspeed",desc:"Reach 2000 u/s",reward:1500,check:s=>s.stats.maxSpeed>=2e3},{id:"jumps_1k",name:"Bouncy",desc:"1,000 jumps",reward:200,check:s=>s.stats.jumps>=1e3},{id:"jumps_10k",name:"Spring Loaded",desc:"10,000 jumps",reward:800,check:s=>s.stats.jumps>=1e4},{id:"jumps_50k",name:"Anti-Gravity",desc:"50,000 jumps",reward:2500,check:s=>s.stats.jumps>=5e4},{id:"cores_5",name:"Scavenger",desc:"Find 5 hidden cores",reward:300,check:s=>s.stats.coresFound>=5},{id:"cores_25",name:"Core Hunter",desc:"Find 25 hidden cores",reward:900,check:s=>s.stats.coresFound>=25},{id:"cores_all",name:"Completionist",desc:"Find all 48 campaign cores",reward:4e3,check:s=>s.stats.coresFound>=48},{id:"crate_1",name:"Unboxed",desc:"Open a crate",reward:100,check:s=>s.stats.cratesOpened>=1},{id:"crate_25",name:"Collector",desc:"Open 25 crates",reward:1e3,check:s=>s.stats.cratesOpened>=25},{id:"legendary",name:"Golden Touch",desc:"Own a Legendary or better item",reward:500,check:s=>s.inventory.some(t=>(ne(t.item)||{}).rarityIndex>=4)},{id:"exotic",name:"One in a Thousand",desc:"Own an Exotic item",reward:3e3,check:s=>s.inventory.some(t=>(ne(t.item)||{}).rarityIndex>=6)},{id:"level_10",name:"Getting Serious",desc:"Reach level 10",reward:500,check:s=>s.level>=10},{id:"level_25",name:"Veteran Hopper",desc:"Reach level 25",reward:1500,check:s=>s.level>=25},{id:"endless_1k",name:"Marathon",desc:"Travel 1,000 m in a single Endless run",reward:600,check:s=>s.endless.best>=1e3},{id:"endless_3k",name:"Ultramarathon",desc:"Travel 3,000 m in a single Endless run",reward:1500,check:s=>s.endless.best>=3e3},{id:"author_1",name:"Dev Time",desc:"Beat an Author medal time",reward:800,check:s=>Object.values(s.maps).some(t=>t.medal>=4)},{id:"gold_all_t1",name:"Rookie Master",desc:"Gold on every Rookie map",reward:800,check:s=>["b01","b02","b03","b04"].every(t=>(s.maps[t]||{}).medal>=3)},{id:"streak_7",name:"Dedicated",desc:"Log in 7 days in a row",reward:700,check:s=>s.streak.count>=7},{id:"surf_all",name:"Wave Rider",desc:"Finish every surf map",reward:1200,check:s=>["s01","s02","s03","s04"].every(t=>(s.maps[t]||{}).completions>0)}],Ga=[100,150,200,300,400,500,1200];class pp{constructor(){this.listeners=new Set,this.notify=()=>{}}get d(){return it.data}on(t){this.listeners.add(t)}emit(t,e){this.listeners.forEach(i=>i(t,e))}addCoins(t,e=""){t&&(this.d.coins=Math.max(0,Math.round(this.d.coins+t)),this.emit("coins",{n:t,reason:e,total:this.d.coins}),it.save())}spend(t){return this.d.coins<t?!1:(this.d.coins-=t,this.emit("coins",{n:-t,total:this.d.coins}),it.save(),!0)}addXP(t){const e=this.d;e.xp+=Math.round(t),e.pass||(e.pass={xp:0,claimed:{}}),e.pass.xp+=Math.round(t);let i=[];for(;e.xp>=xn(e.level);){e.xp-=xn(e.level),e.level++;const n=150+e.level*15;e.coins+=n,i.push({level:e.level,reward:n})}return this.emit("xp",{n:t,leveled:i}),i.length&&this.emit("levelup",i[i.length-1]),it.save(),this.checkAchievements(),i}ensureMissions(){const t=$s(),e=this.d.missions;if(e.day===t&&e.list.length)return e;const i=new Zs(ya(t+":"+(this.d.created||0))),n=fp.slice(),a=[];for(;a.length<3&&n.length;){const r=i.int(0,n.length-1),o=n.splice(r,1)[0];let c=i.int(o.n[0],o.n[1]);c>50&&(c=Math.round(c/10)*10),a.push({id:o.id,text:o.text.replace("{n}",c.toLocaleString("en-US")),target:c,progress:0,reward:o.reward,ev:o.ev,max:!!o.max,claimed:!1})}return this.d.missions={day:t,list:a,rerolled:!1},it.save(),this.d.missions}track(t,e=1){const i=this.ensureMissions();let n=!1;for(const a of i.list){if(a.ev!==t||a.claimed)continue;const r=a.progress;a.max?a.progress=Math.max(a.progress,Math.floor(e)):a.progress=Math.min(a.target,a.progress+e),a.progress>=a.target&&r<a.target&&(a.progress=a.target,this.emit("mission_complete",a)),a.progress!==r&&(n=!0)}n&&it.save()}claimMission(t){const e=this.d.missions.list[t];return!e||e.claimed||e.progress<e.target?!1:(e.claimed=!0,this.addCoins(e.reward,"mission"),this.addXP(150),!0)}checkLoginStreak(){const t=$s(),e=this.d.streak;return e.last===t?null:(e.last&&rp(e.last,t)===1?e.count=e.count+1:e.count=1,e.last=t,it.save(),this.checkAchievements(),{day:(e.count-1)%7+1,count:e.count})}canClaimStreak(){return this.d.streak.claimedDay!==$s()}claimStreak(){if(!this.canClaimStreak())return 0;const t=(this.d.streak.count-1)%7,e=Ga[t];return this.d.streak.claimedDay=$s(),this.addCoins(e,"streak"),e}checkAchievements(){const t=this.d;for(const e of $l)t.achievements[e.id]||e.check(t)&&(t.achievements[e.id]=Date.now(),t.coins+=e.reward,this.emit("achievement",e));it.save()}freeCrateReady(){return Date.now()>=(this.d.freeCrateAt||0)}freeCrateRemaining(){return Math.max(0,(this.d.freeCrateAt||0)-Date.now())}openCrate(t){const e=Ms.find(a=>a.id===t);if(!e)return null;if(e.free){if(!this.freeCrateReady())return null;this.d.freeCrateAt=Date.now()+e.cooldownH*3600*1e3}else if(!this.spend(e.price))return null;const i=mo(e),n=this.addItem(i);return this.d.stats.cratesOpened++,this.track("crate"),it.save(!0),this.checkAchievements(),{crate:e,item:i,entry:n}}addItem(t){const e={uid:it.newUid(),item:t,jumps:0,isNew:!0,t:Date.now()};return this.d.inventory.push(e),it.save(),e}equip(t){const e=this.d.inventory.find(n=>n.uid===t);if(!e)return!1;const i=ne(e.item);return this.d.equipped[i.slot]=t,e.isNew=!1,it.save(),this.emit("equip",{slot:i.slot,entry:e}),!0}scrap(t){const e=this.d;if(e.equipped.knife===t||e.equipped.gloves===t)return 0;const i=e.inventory.findIndex(r=>r.uid===t);if(i<0)return 0;const n=ne(e.inventory[i].item);if(e.inventory.length<=2)return 0;e.inventory.splice(i,1);const a=n?n.rarity.scrap:10;return this.addCoins(a,"scrap"),a}equippedItem(t){const e=this.d.equipped[t];let i=this.d.inventory.find(n=>n.uid===e);return i||(i=this.d.inventory.find(n=>(ne(n.item)||{}).slot===t)),i}rarityOf(t){const e=ne(t);return e?e.rarity:bn[0]}}const mt=new pp,Fo=4*3600*1e3,Va=60*1e3,Wi={bronze:{name:"Bronze Chest",color:"#d08a4e",time:5*Va,credits:[90,170],keys:[0,1],crate:0,skin:.03},silver:{name:"Silver Chest",color:"#cfd8e4",time:20*Va,credits:[220,380],keys:[1,2],crate:.15,skin:.08},gold:{name:"Gold Chest",color:"#ffcc33",time:60*Va,credits:[450,750],keys:[2,3],crate:.6,skin:.18},diamond:{name:"Diamond Chest",color:"#7df9ff",time:3*60*Va,credits:[900,1500],keys:[4,6],crate:1,skin:.5}},Kn=[{id:"starter",name:"Starter Pack",once:!0,price:1200,value:3600,color:"#3dff8b",tag:"ONE TIME",contents:{keys:5,tokens:{velocity:2},skinMin:"epic"},desc:"Epic knife skin, 2 Velocity crates and 5 keys."},{id:"keys5",name:"Key Ring",price:1100,value:1250,color:"#ffcc33",contents:{keys:5},desc:"5 keys for crates, chests and skips."},{id:"keys15",name:"Key Vault",price:2900,value:3750,color:"#ffcc33",tag:"BEST VALUE",contents:{keys:15},desc:"15 keys at a big discount."},{id:"velocity3",name:"Velocity Triple",price:2300,value:2700,color:"#38bdf8",contents:{tokens:{velocity:3}},desc:"3 Velocity crates."},{id:"apex3",name:"Apex Stack",price:7e3,value:8400,color:"#fb923c",tag:"HOT",contents:{tokens:{apex:3}},desc:"3 Apex crates: no commons, boosted Exotic odds."},{id:"glove2",name:"Grip Duo",price:2e3,value:2400,color:"#f472b6",contents:{tokens:{glove:2}},desc:"2 Grip crates for new gloves."}],Rd={velocity:2,glove:2,apex:5},gr=["solar_flare","neon_ronin","celestial","sakura_storm","abyssal","hellfire","cryo_shard","thunderhead","pixel_riot","liquid_chrome","gilded_ghost","toxic_rush"];function Pd(){return it.data}function Ue(){const s=Pd();return s.keys==null&&(s.keys=3),s.shop||(s.shop={day:"",deals:[],featured:null,bought:{},refreshes:0}),s.tokens||(s.tokens={}),s.chests||(s.chests=[null,null,null,null]),s.pass||(s.pass={xp:0,claimed:{}}),s}const Nt={ensure:Ue,get keys(){return Ue().keys},addKeys(s){Ue().keys+=s,mt.emit("coins",{}),it.save()},spendKeys(s){const t=Ue();return t.keys<s?!1:(t.keys-=s,mt.emit("coins",{}),it.save(),!0)},priceOf(s){const t=ne(s);return t?Ad[t.rarity.id]:0},owns(s){return Pd().inventory.some(t=>t.item===s)},rotationKey(){return"r"+Math.floor(Date.now()/Fo)},msToRotation(){return Fo-Date.now()%Fo},deals(){const s=Ue(),t=this.rotationKey();return(s.shop.day!==t||!s.shop.deals.length||!s.shop.stock)&&(s.shop.refreshes=0,this.rollDeals(t,0)),s.shop},rollDeals(s=this.rotationKey(),t=0){const e=Ue(),i=new Zs(ya(`deals:${s}:${e.created}:${t}`)),n=Vl(),a=(u,f)=>{for(let d=0;d<200;d++){const p=i.pick(n),v=ne(p).rarityIndex;if(v>=u&&v<=f&&!this.owns(p))return p}return i.pick(n)},r=(u,f)=>{const d=this.priceOf(u);return{item:u,base:d,price:Math.round(d*(1-f)/10)*10,off:Math.round(f*100),bought:!1}},o=gr[i.int(0,gr.length-1)],c=`${i.pick(Xa)}:${o}`;e.shop.featured=r(c,i.float(.35,.5)),e.shop.deals=[r(a(2,3),i.float(.2,.35)),r(a(3,4),i.float(.25,.4)),r(a(4,5),i.float(.3,.45)),r(a(1,3),i.float(.2,.3))];const l=u=>u.split(":")[1],h=new Set([c,...e.shop.deals.map(u=>u.item)].map(l));e.shop.stock=[];for(const[u,f]of[[2,2],[2,3],[3,3],[3,4],[4,4],[4,5],[5,5],[5,6]]){let d=a(u,f),p=0;for(;h.has(l(d))&&p++<40;)d=a(u,f);h.add(l(d)),e.shop.stock.push(d)}e.shop.stock.sort((u,f)=>ne(f).rarityIndex-ne(u).rarityIndex),e.shop.day=s,it.save()},refreshDeals(){const s=Ue(),t=250+s.shop.refreshes*150;return mt.spend(t)?(s.shop.refreshes++,this.rollDeals(this.rotationKey(),s.shop.refreshes),!0):!1},refreshCost(){return 250+Ue().shop.refreshes*150},buyDeal(s){const t=Ue(),e=s==="featured"?t.shop.featured:t.shop.deals[s];if(!e||e.bought||!mt.spend(e.price))return null;e.bought=!0;const i=mt.addItem(e.item);return it.save(!0),mt.checkAchievements(),i},buySkin(s){const t=this.priceOf(s);if(!mt.spend(t))return null;const e=mt.addItem(s);return it.save(!0),mt.checkAchievements(),e},bundleAvailable(s){return!(s.once&&Ue().shop.bought[s.id])},buyBundle(s){const t=Kn.find(n=>n.id===s),e=Ue();if(!t||!this.bundleAvailable(t)||!mt.spend(t.price))return null;e.shop.bought[t.id]=(e.shop.bought[t.id]||0)+1;const i={keys:0,tokens:{},items:[]};t.contents.keys&&(e.keys+=t.contents.keys,i.keys=t.contents.keys);for(const[n,a]of Object.entries(t.contents.tokens||{}))e.tokens[n]=(e.tokens[n]||0)+a,i.tokens[n]=a;if(t.contents.skinMin){const n=Gl[t.contents.skinMin],a=Vl("knife").filter(o=>ne(o).rarityIndex>=n&&ne(o).rarityIndex<=n+1),r=a[Math.floor(Math.random()*a.length)];i.items.push(mt.addItem(r))}return it.save(!0),mt.emit("coins",{}),i},openCrateWith(s,t){const e=Ue(),i=Ms.find(r=>r.id===s);if(!i)return null;if(t==="token"){if(!e.tokens[s])return null;e.tokens[s]--}else if(t==="keys"){if(!this.spendKeys(Rd[s]||99))return null}else return mt.openCrate(s);const n=mo(i),a=mt.addItem(n);return e.stats.cratesOpened++,mt.track("crate"),it.save(!0),mt.checkAchievements(),{crate:i,item:n,entry:a}},chests(){const s=Ue(),t=Date.now();for(const e of s.chests)e&&e.state==="unlocking"&&t>=e.unlockAt&&(e.state="ready");return s.chests},earnChest(s){const t=Ue(),e=t.chests.findIndex(i=>!i);return e<0?-1:(t.chests[e]={type:s,state:"locked",unlockAt:0,t:Date.now()},t.chests.some(i=>i&&i.state==="unlocking")||this.startUnlock(e),it.save(),e)},startUnlock(s){const t=Ue(),e=t.chests[s];return!e||e.state!=="locked"||t.chests.some(i=>i&&i.state==="unlocking")?!1:(e.state="unlocking",e.unlockAt=Date.now()+Wi[e.type].time,it.save(),!0)},skipCost(s){const t=Ue().chests[s];if(!t)return 0;const e=t.state==="unlocking"?t.unlockAt-Date.now():Wi[t.type].time;return Math.max(1,Math.ceil(e/(15*Va)))},openChest(s,t=!1){const e=Ue();this.chests();const i=e.chests[s];if(!i||i.state!=="ready"&&(!t||!this.spendKeys(this.skipCost(s))))return null;const n=Wi[i.type],a=Math.random,r={type:i.type,credits:Math.round(n.credits[0]+a()*(n.credits[1]-n.credits[0])),keys:n.keys[0]+Math.floor(a()*(n.keys[1]-n.keys[0]+1)),tokens:{},items:[]};if(a()<n.crate){const c=i.type==="diamond"?"apex":"velocity";e.tokens[c]=(e.tokens[c]||0)+1,r.tokens[c]=1}if(a()<n.skin){const c=Ms.find(l=>l.id===(i.type==="diamond"?"apex":"velocity"));r.items.push(mt.addItem(mo(c)))}e.keys+=r.keys,e.chests[s]=null;const o=e.chests.findIndex(c=>c&&c.state==="locked");return o>=0&&this.startUnlock(o),mt.addCoins(r.credits,"chest"),it.save(!0),r},PASS_TIERS:40,PASS_XP:450,passReward(s){if(s%10===0){const e=gr[(s/10-1)%gr.length];return{kind:"item",item:`${Xa[(s/10+1)%Xa.length]}:${e}`,label:ns[e].name}}if(s%5===0)return{kind:"token",crate:s%15===0?"apex":"velocity",n:1,label:s%15===0?"Apex Crate":"Velocity Crate"};if(s%3===0)return{kind:"keys",n:2+Math.floor(s/12),label:`${2+Math.floor(s/12)} Keys`};const t=150+s*20;return{kind:"credits",n:t,label:`${t} Credits`}},passTier(){return Math.min(this.PASS_TIERS,Math.floor(Ue().pass.xp/this.PASS_XP))},passProgress(){return Ue().pass.xp%this.PASS_XP/this.PASS_XP},passClaimable(){const s=Ue();let t=0;for(let e=1;e<=this.passTier();e++)s.pass.claimed[e]||t++;return t},claimPass(s){const t=Ue();if(s>this.passTier()||t.pass.claimed[s])return null;const e=this.passReward(s);return t.pass.claimed[s]=!0,e.kind==="credits"?mt.addCoins(e.n,"pass"):e.kind==="keys"?t.keys+=e.n:e.kind==="token"?t.tokens[e.crate]=(t.tokens[e.crate]||0)+e.n:e.kind==="item"&&(e.entry=mt.addItem(e.item)),it.save(!0),mt.emit("coins",{}),e},addPassXP(s){Ue().pass.xp+=Math.round(s)},pending(){const s=Ue(),t=this.chests().filter(i=>i&&i.state==="ready").length,e=Object.values(s.tokens).reduce((i,n)=>i+n,0);return{chests:t,pass:this.passClaimable(),tokens:e,freeCrate:mt.freeCrateReady()}}};class mp{constructor(){this.ctx=null,this.master=null,this.sfxBus=null,this.musicBus=null,this.muted=!1,this.adMuted=!1,this.volumes={master:.8,music:.45,sfx:.85},this.noiseBuf=null,this.wind=null,this.music=null,this.started=!1}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=12,this.comp.ratio.value=4,this.comp.attack.value=.004,this.comp.release.value=.2,this.master.connect(this.comp),this.comp.connect(e.destination),this.sfxBus=e.createGain(),this.musicBus=e.createGain(),this.sfxBus.connect(this.master),this.musicBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._impulse(2.2,2.5),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.22,this.reverbSend.connect(this.reverb),this.reverb.connect(this.master);const i=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,i,e.sampleRate);const n=this.noiseBuf.getChannelData(0);for(let r=0;r<i;r++)n[r]=Math.random()*2-1;this.applyVolumes();const a=()=>{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})};return document.addEventListener("touchend",a,{passive:!0}),document.addEventListener("click",a),document.addEventListener("keydown",a),document.addEventListener("visibilitychange",()=>{if(!this.ctx)return;const r=this.music&&this.music.el;if(document.hidden)this.ctx.suspend().catch(()=>{}),r&&r.pause();else if(this.ctx.resume().catch(()=>{}),r&&!this.music.stopped){const o=r.play();o&&o.catch&&o.catch(()=>{})}}),this._startWind(),this.loadSamples(),!0}loadSamples(){this.samples={};const t=["step1","step2","step3","step4","step5","step6","land","land_heavy","pad","boost","checkpoint","finish","respawn","coin","core","ui_click","ui_hover","ui_back","error","purchase","reel","reveal","levelup","crumble","swish1","swish2","swish3","swish4","swish5","swish6","slash1","slash2","slash3","hit1","hit2","hit3","stab","draw","trick","gem","coins","heavy","clink1","clink2","clink3"];for(const e of t)fetch(`assets/sfx/${e}.mp3`).then(i=>i.ok?i.arrayBuffer():Promise.reject(i.status)).then(i=>this.ctx.decodeAudioData(i)).then(i=>{this.samples[e]=i}).catch(()=>{})}sample(t,e=1,i=1,n=!1){const a=this.samples&&this.samples[t];if(!a||!this.ctx)return!1;const r=this.ctx.createBufferSource();r.buffer=a,r.playbackRate.value=i;const o=this.ctx.createGain();return o.gain.value=e,r.connect(o),o.connect(this.sfxBus),n&&o.connect(this.reverbSend),r.start(),!0}_impulse(t,e){const i=this.ctx,n=Math.floor(i.sampleRate*t),a=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){const o=a.getChannelData(r);for(let c=0;c<n;c++)o[c]=(Math.random()*2-1)*Math.pow(1-c/n,e)}return a}setVolumes(t){this.volumes={...this.volumes,...t},this.applyVolumes()}setPlatformMuted(t){this.muted=t,this.applyVolumes()}setAdMuted(t){this.adMuted=t,this.applyVolumes()}applyVolumes(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.muted||this.adMuted?0:this.volumes.master;this.master.gain.setTargetAtTime(e,t,.05),this.sfxBus.gain.setTargetAtTime(this.volumes.sfx,t,.05),this.musicBus.gain.setTargetAtTime(this.volumes.music*.55,t,.1),this.music&&this.music.el&&!this.music.routed&&(this.music.el.volume=Math.min(1,e*this.volumes.music*.55))}get now(){return this.ctx?this.ctx.currentTime:0}_env(t,e,i,n,a,r=0){const o=t.gain;o.cancelScheduledValues(e),o.setValueAtTime(1e-4,e),o.linearRampToValueAtTime(n,e+i),o.exponentialRampToValueAtTime(Math.max(1e-4,r||1e-4),e+i+a)}_osc(t,e,i,n,a,r,o={}){const c=this.ctx,l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,i),o.to&&l.frequency.exponentialRampToValueAtTime(o.to,i+(o.glide||n)),o.detune&&(l.detune.value=o.detune);const h=c.createGain();return this._env(h,i,o.attack||.005,a,n),l.connect(h),h.connect(r||this.sfxBus),o.reverb&&h.connect(this.reverbSend),l.start(i),l.stop(i+(o.attack||.005)+n+.05),l}_noise(t,e,i,n,a,r,o,c={}){const l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;const u=l.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(a,t),c.to&&u.frequency.exponentialRampToValueAtTime(c.to,t+e),u.Q.value=r||1;const f=l.createGain();this._env(f,t,c.attack||.002,i,e),h.connect(u),u.connect(f),f.connect(o||this.sfxBus),c.reverb&&f.connect(this.reverbSend),h.start(t,Math.random()*1.5),h.stop(t+e+.1)}footstep(t="concrete",e=250){if(!this.ctx||this.sample("step"+(1+Math.floor(Math.random()*6)),Re(e/300,.35,1)*.55,.92+Math.random()*.16))return;const i=this.now,n=Re(e/300,.35,1)*.32,a=t==="metal"?2400:t==="ice"?3200:t==="sand"?900:1500;this._noise(i,.07,n,"bandpass",a*(.85+Math.random()*.3),1.2),this._osc("sine",90+Math.random()*30,i,.06,n*.7,null,{to:50}),t==="metal"&&this._osc("triangle",1800+Math.random()*400,i,.08,n*.15)}jump(){if(!this.ctx)return;const t=this.now;if(this.sample("step"+(1+Math.floor(Math.random()*6)),.3,1.08+Math.random()*.08)){this._noise(t+.01,.12,.05,"bandpass",900,.6,null,{to:2600});return}this._noise(t,.09,.16,"highpass",1800,.7,null,{to:4e3}),this._osc("sine",140,t,.08,.12,null,{to:220})}land(t=.5,e="concrete"){if(!this.ctx)return;const i=this.now,n=Re(t,.15,1);if(this.sample(n>.7?"land_heavy":"land",.25+n*.45,.95+Math.random()*.1)){this._osc("sine",110,i,.1,.25*n,null,{to:45});return}this._osc("sine",120,i,.12,.45*n,null,{to:40}),this._noise(i,.1,.3*n,"lowpass",e==="metal"?3e3:1300,.8),e==="metal"&&this._osc("square",220,i,.05,.03*n,null,{to:180})}_startWind(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=500,i.Q.value=.6;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=2500;const a=t.createGain();a.gain.value=0,e.connect(i),i.connect(n),n.connect(a),a.connect(this.sfxBus),e.start(),this.wind={src:e,f:i,g:a}}setWind(t,e){if(!this.wind)return;const i=this.now,n=Re((t-280)/1400,0,1),a=n*n*.34*(e?1:.6);this.wind.g.gain.setTargetAtTime(a,i,.12),this.wind.f.frequency.setTargetAtTime(350+n*1300,i,.15)}silenceWind(){this.wind&&this.wind.g.gain.setTargetAtTime(0,this.now,.05)}checkpoint(){if(!this.ctx)return;const t=this.now;if(this.sample("checkpoint",.8,1,!0)){this._osc("sine",1568,t+.08,.4,.05,null,{reverb:!0});return}[784,988,1175].forEach((e,i)=>this._osc("triangle",e,t+i*.06,.35,.16,null,{reverb:!0})),this._osc("sine",1568,t+.18,.5,.08,null,{reverb:!0})}start(){if(!this.ctx)return;const t=this.now;this._osc("sawtooth",220,t,.25,.08,null,{to:880,glide:.2}),this._noise(t,.2,.08,"highpass",3e3,.5)}finish(t){if(!this.ctx)return;this.sample("finish",.7,1,!0);const e=this.now;(t?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((n,a)=>{this._osc("square",n,e+a*.09,.4,.06,null,{reverb:!0}),this._osc("triangle",n*2,e+a*.09,.5,.07,null,{reverb:!0})}),this._osc("sine",130,e,.8,.2,null,{to:65})}fail(){if(!this.ctx)return;const t=this.now;this._osc("sawtooth",300,t,.35,.09,null,{to:70}),this._noise(t,.35,.18,"lowpass",2e3,.6,null,{to:200})}respawn(){if(!this.ctx||this.sample("respawn",.6))return;const t=this.now;this._osc("sine",300,t,.25,.12,null,{to:900,reverb:!0})}coin(t=1){if(!this.ctx||this.sample("coin",.7,t*1.1))return;const e=this.now;this._osc("square",1318*t,e,.06,.05),this._osc("square",1760*t,e+.05,.18,.05,null,{reverb:!0})}core(){if(!this.ctx)return;const t=this.now;if(this.sample("core",.55,1.2,!0)){[880,1319].forEach((e,i)=>this._osc("sine",e,t+i*.08,.6,.05,null,{reverb:!0}));return}[659,880,1109,1319,1760].forEach((e,i)=>this._osc("sine",e,t+i*.05,.6,.09,null,{reverb:!0})),this._noise(t,.6,.06,"highpass",6e3,.5,null,{reverb:!0})}boost(){if(!this.ctx||this.sample("boost",.6,1.1))return;const t=this.now;this._osc("sawtooth",120,t,.35,.12,null,{to:600}),this._noise(t,.3,.2,"bandpass",800,1,null,{to:5e3})}pad(){if(!this.ctx||this.sample("pad",.75))return;const t=this.now;this._osc("sine",180,t,.4,.3,null,{to:720}),this._osc("square",360,t,.25,.05,null,{to:1440})}crumble(){if(!this.ctx||this.sample("crumble",.6,.8))return;const t=this.now;this._noise(t,.4,.2,"lowpass",900,.7,null,{to:200}),this._osc("sine",70,t,.3,.2,null,{to:35})}swish(t=!1){if(!this.ctx||this.sample(t?"heavy":"swish"+(1+Math.floor(Math.random()*6)),t?.7:.55,.9+Math.random()*.25))return;const e=this.now;this._noise(e,t?.22:.15,t?.3:.22,"bandpass",t?900:1400,2.2,null,{to:t?3500:5e3,attack:.03})}knifeHit(t=!1){this.ctx&&(this.sample("hit"+(1+Math.floor(Math.random()*3)),t?.8:.6,.95+Math.random()*.15),this._osc("sine",t?90:130,this.now,.1,t?.3:.18,null,{to:50}))}slashSound(t=0){this.ctx&&(this.sample("slash"+(1+t%3),.5,1+t*.06)||this.swish(!1))}stabSound(){this.ctx&&(this.sample("stab",.7,1.05)||this.swish(!0))}drawSound(){this.ctx&&this.sample("draw",.45,1.1)}clink(){this.ctx&&this.sample("clink"+(1+Math.floor(Math.random()*3)),.35,1.2+Math.random()*.3)}gem(t=1){this.ctx&&!this.sample("gem",.7,t)&&this.coin(t)}coinsBurst(){this.ctx&&!this.sample("coins",.7)&&this.coin(1.2)}shatter(){this.ctx&&(this.sample("gem",.8,.8),this._noise(this.now,.25,.25,"highpass",3e3,.8,null,{to:9e3}),[1568,2093,2637].forEach((t,e)=>this._osc("triangle",t,this.now+e*.04,.25,.04,null,{reverb:!0})))}milestone(t=0){if(!this.ctx)return;const e=this.now;[523,784,1047].forEach((i,n)=>this._osc("square",i*(1+t*.12),e+n*.05,.16,.05,null,{reverb:!0})),this._noise(e,.4,.12,"bandpass",1500,1,null,{to:6e3})}trick(t=1){if(!this.ctx)return;if(this.sample("trick",.35,1.2+Math.random()*.2)){setTimeout(()=>this.clink(),420+t*120);return}const e=this.now;for(let i=0;i<2+Math.floor(t*2);i++)this._noise(e+i*.07,.08,.08,"bandpass",2400+i*400,3,null,{attack:.02});this._osc("triangle",2600,e+.05,.05,.02)}flick(){if(!this.ctx)return;const t=this.now;this._osc("square",2200+Math.random()*400,t,.03,.04),this._noise(t,.04,.06,"highpass",5e3,1)}uiHover(){this.ctx&&(this.sample("ui_hover",.35)||this._osc("sine",1800,this.now,.035,.03))}uiClick(){if(!this.ctx||this.sample("ui_click",.6))return;const t=this.now;this._osc("triangle",900,t,.05,.08),this._osc("sine",1400,t+.02,.06,.05)}uiBack(){this.ctx&&(this.sample("ui_back",.6)||this._osc("triangle",700,this.now,.07,.07,null,{to:450}))}error(){if(!this.ctx||this.sample("error",.6))return;const t=this.now;this._osc("square",200,t,.12,.05),this._osc("square",150,t+.12,.15,.05)}purchase(){if(!this.ctx||this.sample("purchase",.7))return;const t=this.now;[1046,1318,1568].forEach((e,i)=>this._osc("triangle",e,t+i*.05,.2,.08,null,{reverb:!0}))}reelTick(t=1){this.ctx&&(this.sample("reel",.5,t)||this._osc("square",1600*t,this.now,.025,.05))}reveal(t=0){if(!this.ctx)return;this.sample("reveal",.5+t*.06,.9+t*.05,!0);const e=this.now,i=392*Math.pow(1.122,t);[1,1.25,1.5,2,2.5].slice(0,3+Math.min(2,Math.floor(t/2))).forEach((a,r)=>{this._osc("sawtooth",i*a,e+r*.04,1.2,.04,null,{reverb:!0,attack:.02}),this._osc("sine",i*a*2,e+r*.04,1.4,.05,null,{reverb:!0})}),t>=4&&this._noise(e,1.2,.08,"highpass",7e3,.5,null,{reverb:!0}),this._osc("sine",80,e,.6,.3,null,{to:40})}levelUp(){if(!this.ctx)return;this.sample("levelup",.7);const t=this.now;[523,659,784,1047,784,1047,1319].forEach((e,i)=>this._osc("square",e,t+i*.07,.25,.05,null,{reverb:!0}))}streak(t){if(!this.ctx)return;const e=600*Math.pow(1.06,Math.min(t,24));this._osc("triangle",e,this.now,.08,.05)}playMusic(t){this.ctx&&(this.music&&this.music.track===t||(this.stopMusic(),this.music=new gp(this,t),this.music.start()))}stopMusic(){this.music&&(this.music.stop(),this.music=null)}}const Wl=["run1","run2","run3","run4","run5","run6"];let Oo=Math.floor(Math.random()*Wl.length);class gp{constructor(t,e){this.e=t,this.track=e;const i=document.createElement("audio");i.preload="auto",i.loop=e==="menu",this.el=i;const n=t.ctx;this.out=n.createGain(),this.out.gain.value=0,this.out.connect(t.musicBus),this.routed=!1;try{n.createMediaElementSource(i).connect(this.out),this.routed=!0}catch{}i.addEventListener("ended",()=>{!this.stopped&&!i.loop&&this.next()}),i.addEventListener("error",()=>this.fallback())}file(){return this.track==="menu"?"menu":Wl[Oo%Wl.length]}start(){this.el.src=`assets/music/${this.file()}.mp3`;const t=this.el.play();t&&t.catch&&t.catch(()=>{});const e=this.e.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(1e-4,e),this.out.gain.linearRampToValueAtTime(.95,e+1.4),this.e.applyVolumes()}next(){Oo++,this.el.src=`assets/music/${this.file()}.mp3`;const t=this.el.play();t&&t.catch&&t.catch(()=>{})}fallback(){this.stopped||this.synth||(this.synth=new xp(this.e,this.track),this.synth.start())}stop(){this.stopped=!0,this.track!=="menu"&&Oo++;const t=this.e.ctx.currentTime;this.out.gain.cancelScheduledValues(t),this.out.gain.setValueAtTime(this.out.gain.value,t),this.out.gain.linearRampToValueAtTime(1e-4,t+.5);const e=this.el;setTimeout(()=>{e.pause(),e.removeAttribute("src"),e.load();try{this.out.disconnect()}catch{}},600),this.synth&&this.synth.stop()}}const vp=[0,2,3,5,7,8,10];class xp{constructor(t,e){this.e=t,this.track=e,this.bpm=e==="menu"?96:128,this.step=0,this.timer=null,this.out=t.ctx.createGain(),this.out.gain.value=0,this.filter=t.ctx.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=e==="menu"?2600:5200,this.out.connect(this.filter),this.filter.connect(t.musicBus),this.delay=t.ctx.createDelay(1),this.delay.delayTime.value=60/this.bpm*.75,this.fb=t.ctx.createGain(),this.fb.gain.value=.3,this.delay.connect(this.fb),this.fb.connect(this.delay),this.delay.connect(this.out),this.nextTime=0,this.prog=e==="menu"?[0,5,3,4]:[0,0,5,6,3,3,4,4],this.root=57}midi(t){return 440*Math.pow(2,(t-69)/12)}degree(t,e=0){const i=(t%7+7)%7,n=Math.floor(t/7);return this.root+vp[i]+12*(n+e)}start(){const t=this.e.ctx;this.nextTime=t.currentTime+.1,this.out.gain.setTargetAtTime(1,t.currentTime,.8),this.timer=setInterval(()=>this.schedule(),50)}stop(){clearInterval(this.timer);const t=this.e.ctx;this.out.gain.setTargetAtTime(0,t.currentTime,.3);const e=this.out;setTimeout(()=>{try{e.disconnect()}catch{}},2e3)}schedule(){const t=this.e.ctx;if(t.state!=="running"){this.nextTime=t.currentTime+.1;return}const e=60/this.bpm/4;for(;this.nextTime<t.currentTime+.2;)this.playStep(this.step,this.nextTime,e),this.step++,this.nextTime+=e}voice(t,e,i,n,a,r={}){const o=this.e.ctx,c=o.createOscillator();c.type=t,c.frequency.value=e,r.detune&&(c.detune.value=r.detune);const l=o.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(a,i+(r.a||.01)),l.gain.setValueAtTime(a*(r.s||.7),i+n*.6),l.gain.exponentialRampToValueAtTime(1e-4,i+n+(r.r||.1));let h=c;if(r.lp){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(r.lp,i),r.lpTo&&u.frequency.exponentialRampToValueAtTime(r.lpTo,i+n),u.Q.value=r.q||4,c.connect(u),h=u}h.connect(l),l.connect(this.out),r.send&&l.connect(this.delay),c.start(i),c.stop(i+n+(r.r||.1)+.05)}kick(t,e=.55){const i=this.e.ctx,n=i.createOscillator();n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.12);const a=i.createGain();a.gain.setValueAtTime(e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.32),n.connect(a),a.connect(this.out),n.start(t),n.stop(t+.35),this.out.gain.setValueAtTime(.55,t),this.out.gain.linearRampToValueAtTime(1,t+.18)}hat(t,e=.06,i=!1){const n=this.e.ctx,a=n.createBufferSource();a.buffer=this.e.noiseBuf;const r=n.createBiquadFilter();r.type="highpass",r.frequency.value=8e3;const o=n.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+(i?.18:.04)),a.connect(r),r.connect(o),o.connect(this.out),a.start(t,Math.random()),a.stop(t+.2)}snare(t,e=.18){const i=this.e.ctx,n=i.createBufferSource();n.buffer=this.e.noiseBuf;const a=i.createBiquadFilter();a.type="bandpass",a.frequency.value=1800,a.Q.value=.8;const r=i.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.2),n.connect(a),a.connect(r),r.connect(this.out),r.connect(this.e.reverbSend),n.start(t,Math.random()),n.stop(t+.25),this.voice("triangle",190,t,.06,.12,{r:.05})}playStep(t,e,i){const n=Math.floor(t/16),a=t%16,r=this.prog[n%this.prog.length],o=Math.floor(n/8)%4;if(this.track==="menu"){if(a===0&&[0,2,4,7].forEach((c,l)=>{const h=this.midi(this.degree(r+c,0));this.voice("sawtooth",h,e,i*16,.035,{a:.6,r:.8,lp:900,q:1,detune:l*6-9}),this.voice("sawtooth",h,e,i*16,.025,{a:.6,r:.8,lp:900,q:1,detune:9-l*6})}),a%4===0&&this.voice("triangle",this.midi(this.degree(r,-2)),e,i*3,.16,{r:.05}),o>0&&a%2===0){const c=[0,2,4,7,9,7,4,2],l=this.midi(this.degree(r+c[a/2%8],1));this.voice("square",l,e,i*1.2,.03,{lp:2400,send:!0,r:.05})}o>=2&&((a===0||a===8)&&this.kick(e,.35),(a===4||a===12)&&this.snare(e,.08),a%2===1&&this.hat(e,.025))}else{a%4===0&&this.kick(e,.5),(a===4||a===12)&&this.snare(e,.15),a%2===1&&this.hat(e,.05,a===7||a===15),(a%2===0||a===15)&&this.hat(e,.02);const c=this.degree(r,-2);if((a%4===2||a%4===3)&&this.voice("sawtooth",this.midi(c),e,i*.9,.12,{lp:700,lpTo:200,q:8,r:.03}),a%4===0&&this.voice("square",this.midi(c-12),e,i*1.5,.08,{lp:300,r:.03}),o!==0||n%2===1){const l=[0,4,7,9,7,4,11,7,0,4,7,12,9,7,4,2],h=this.degree(r+l[a]%7+7*Math.floor(l[a]/7)*0,1)+(l[a]>=7?12:0);this.voice("sawtooth",this.midi(h),e,i*.8,.028,{lp:3500,lpTo:1200,q:3,send:!0,r:.04})}a===0&&n%2===0&&[0,2,4].forEach((l,h)=>{const u=this.midi(this.degree(r+l,0));this.voice("sawtooth",u,e,i*30,.02,{a:.3,r:.6,lp:1400,q:1,detune:h*7-7})})}}}const ut=new mp,kd=800,Bo=301.993;function yp(s,t=1){const e=kd*t,i=Bo*Bo-2*e*s;return i<=0?.2:(Bo+Math.sqrt(i))/e}const bp={0:{gain:0,vmax:250,safety:.78},1:{gain:8,vmax:330,safety:.8},2:{gain:16,vmax:470,safety:.82},3:{gain:24,vmax:620,safety:.8},4:{gain:30,vmax:760,safety:.8}};class _p{constructor(t){var e;this.def=t,this.rng=new Zs(t.seed||t.id||1),this.tier=bp[(e=t.tier)!=null?e:1],this.gScale=t.gravity||1,this.blocks=[],this.ramps=[],this.checkpoints=[],this.coins=[],this.cores=[],this.boosters=[],this.pads=[],this.tips=[],this.path=[],this.zones={start:null,end:null},this.heading=t.heading||0,this.last=null,this.hop=0,this.section=0,this.sectionMin=[1/0],this.style=t.blockStyle||"floating",this.coinEvery=t.coinEvery||2,this.coinCounter=0,this.blockCount=0}dir(t){return[-Math.sin(t),-Math.cos(t)]}right(t){return[Math.cos(t),-Math.sin(t)]}ext(t,e,i){return Math.abs(e)*t.hx+Math.abs(i)*t.hz}expectedSpeed(){return Math.min(this.tier.vmax,250+this.tier.gain*this.hop)}maxCenterDist(t,e){return(e||this.expectedSpeed())*yp(t,this.gScale)*this.tier.safety+16}addBlock(t,e="solid",i="top"){const n=this.style==="pillars"?null:t.thick||this.rng.float(28,56),a={min:[t.cx-t.hx,n==null?-99999:t.top-n,t.cz-t.hz],max:[t.cx+t.hx,t.top,t.cz+t.hz],kind:e,mat:i,section:this.section};return this.blocks.push(a),this.blockCount++,t.top<this.sectionMin[this.section]&&(this.sectionMin[this.section]=t.top),a}platform(t,e,i,n,a,r,o,c){const l={cx:t,top:e,cz:i,hx:n,hz:a,thick:c};return l.block=this.addBlock(l,r,o),this.path.push([t,e,i]),this.last=l,l}nextPlatform({ang:t,gap:e,hx:i,hz:n,dy:a=0,kind:r="solid",mat:o="top",speed:c=null,coin:l=!0,thick:h}){const[u,f]=this.dir(t),d=this.last,p={hx:i,hz:n},v=this.ext(d,u,f),g=this.ext(p,u,f);let m=e+v+g;const x=this.maxCenterDist(a,c);m>x&&(m=Math.max(x,v+g+36));const y=d.cx+u*m,b=d.cz+f*m,A=d.top+a;if(l&&(this.coinCounter++,this.coinCounter%this.coinEvery===0)){const w=Math.max(d.top,A)+58;this.coins.push([(d.cx+y)/2,w,(d.cz+b)/2])}return this.hop++,this.platform(y,A,b,i,n,r,o,h)}size(t){const e=this.rng,i=e.range(t);if(!e.chance(.25))return[i/2,i/2];const a=i*e.float(1.3,1.9);return e.chance(.5)?[i/2,a/2]:[a/2,i/2]}start(){this.platform(0,0,0,224,224,"solid","start",64),this.zones.start={min:[-224,0,-224],max:[224,160,224]},this.spawn={pos:[0,1,96],yaw:this.heading},this.checkpoints.push({index:0,min:[-224,0,-224],max:[224,160,224],spawn:[0,1,96],yaw:this.heading,section:0})}checkpoint(t={}){const e=this.heading,i=t.gap||70,n=this.nextPlatform({ang:e,gap:i,hx:176,hz:176,dy:t.dy||0,mat:"special",thick:64});this.section++,this.sectionMin.push(n.top);const a=this.checkpoints.length,[r,o]=this.dir(e);return this.checkpoints.push({index:a,min:[n.cx-n.hx,n.top,n.cz-n.hz],max:[n.cx+n.hx,n.top+180,n.cz+n.hz],spawn:[n.cx-r*90,n.top+1,n.cz-o*90],yaw:e,section:this.section}),this.hop=0,n}finish(t={}){const e=this.heading,i=this.nextPlatform({ang:e,gap:t.gap||80,hx:240,hz:240,dy:t.dy||0,mat:"finish",thick:64});return this.zones.end={min:[i.cx-i.hx,i.top,i.cz-i.hz],max:[i.cx+i.hx,i.top+200,i.cz+i.hz]},i}hops({n:t=6,gap:e=[60,120],size:i=[112,144],dy:n=[0,0],turn:a=0,zig:r=0,kind:o="solid",jitter:c=.08,mat:l="top"}={}){const h=this.rng;let u=h.sign();for(let f=0;f<t;f++){const d=Array.isArray(a)?h.float(a[0],a[1]):a;this.heading+=d;let p=this.heading+h.float(-c,c);r&&(p+=u*r,u=-u);const[v,g]=this.size(i),m=o==="mixed"?h.chance(.35)?"fragile":"solid":o;this.nextPlatform({ang:p,gap:h.range(e),hx:v,hz:g,dy:h.range(n),kind:m,mat:m==="fragile"?"fragile":l})}}stairs({n:t=5,rise:e=[28,40],gap:i=[50,90],size:n=[112,140]}={}){this.hops({n:t,gap:i,size:n,dy:e,jitter:.12})}drop({n:t=5,fall:e=[-60,-36],gap:i=[80,140],size:n=[112,140]}={}){this.hops({n:t,gap:i,size:n,dy:e,jitter:.12})}curve({n:t=8,total:e=Math.PI/2,dir:i=null,gap:n=[60,120],size:a=[104,136]}={}){const r=Math.min(Math.abs(e),Math.PI*.85),o=this.def.heading||0,c=this.heading-o,l=i||(Math.abs(c)>.15?-Math.sign(c):this.rng.sign());this.hops({n:t,gap:n,size:a,turn:r/t*l,jitter:.04})}zigzag({n:t=8,angle:e=.55,gap:i=[60,110],size:n=[96,128]}={}){this.hops({n:t,gap:i,size:n,zig:e,jitter:.03})}pillars({n:t=8,gap:e=[70,120],size:i=[56,72]}={}){this.hops({n:t,gap:e,size:i,jitter:.15})}fragile({n:t=6,gap:e=[60,110],size:i=[104,128]}={}){this.hops({n:t,gap:e,size:i,kind:"fragile",jitter:.1})}booster({power:t=650,gap:e=[320,420],landSize:i=200}={}){const n=this.heading,a=this.nextPlatform({ang:n,gap:70,hx:112,hz:112,mat:"special"}),[r,o]=this.dir(n);this.boosters.push({min:[a.cx-80,a.top,a.cz-80],max:[a.cx+80,a.top+40,a.cz+80],dir:[r,0,o],power:t,pos:[a.cx,a.top,a.cz]});const c=this.rng.range(e);this.nextPlatform({ang:n,gap:c,hx:i/2,hz:i/2,speed:t*.95,coin:!0})}pad({power:t=720,rise:e=[180,240],gap:i=[160,240]}={}){const n=this.heading,a=this.nextPlatform({ang:n,gap:70,hx:112,hz:112,mat:"special"});this.pads.push({min:[a.cx-70,a.top,a.cz-70],max:[a.cx+70,a.top+30,a.cz+70],power:t,pos:[a.cx,a.top,a.cz]});const r=this.rng.range(e),o=kd*this.gScale,c=t*t-2*o*r,l=(t+Math.sqrt(Math.max(0,c)))/o,u=Math.max(250,this.expectedSpeed())*l*.8,[f,d]=[140,140],[p,v]=this.dir(n),g=Math.min(this.rng.range(i)+a.hx+f,u);this.hop++,this.platform(a.cx+p*g,a.top+r,a.cz+v*g,f,d,"solid","top")}long({n:t=3,gap:e=[200,300],size:i=[140,180]}={}){for(let n=0;n<t;n++){const[a,r]=this.size(i);this.nextPlatform({ang:this.heading+this.rng.float(-.1,.1),gap:this.rng.range(e),hx:a,hz:r})}}ice({n:t=5,gap:e=[70,120],size:i=[128,176]}={}){this.hops({n:t,gap:e,size:i,kind:"ice",mat:"ice",jitter:.1})}turn(t){this.heading+=t}tip(t,e={}){const i=this.last;this.tips.push({text:t,min:[i.cx-i.hx-40,i.top-20,i.cz-i.hz-40],max:[i.cx+i.hx+40,i.top+200,i.cz+i.hz+40],keys:e.keys||null})}secret(t=!0){const e=this.last,i=this.rng.sign(),[n,a]=this.right(this.heading),[r,o]=this.dir(this.heading),c=this.rng.float(340,400),l=this.rng.float(-40,60),h=e.cx+n*c*i+r*l,u=e.cz+a*c*i+o*l,f=e.top+this.rng.float(10,40);this.addBlock({cx:h,top:f,cz:u,hx:44,hz:44,thick:36},"solid","special"),t&&this.cores.push([h,f+48,u])}snapHeading(){const t=Math.round(this.heading/(Math.PI/2));this.heading=t*(Math.PI/2)}surf({ramps:t=4,length:e=[1400,2200],drop:i=[140,220],shift:n=[80,220],halfBase:a=288,height:r=400,slope:o=.12,flipChance:c=.35}={}){this.snapHeading();const l=this.rng,h=this.heading,[u,f]=this.dir(h),[d,p]=this.right(h),v=this.last;let g=0,m=this.ext(v,u,f)+40,x=v.top-50,y=1;const b=v.cx,A=v.cz;for(let k=0;k<t;k++){const z=l.range(e),L=g+y*a*.5,F=x-z*o,B=(dt,st,Lt)=>[b+u*dt+d*st,Lt,A+f*dt+p*st],$=m+z,Y=x-r,G=F-r,ct={L0:B(m,L-a,Y),R0:B(m,L+a,Y),T0:B(m,L,x),L1:B($,L-a,G),R1:B($,L+a,G),T1:B($,L,F)};this.ramps.push({pts:ct,section:this.section}),this.sectionMin[this.section]=Math.min(this.sectionMin[this.section],G);for(let dt=1;dt<=3;dt++){const st=m+z*dt/4,Lt=x-(st-m)*o,ae=L-y*a*.42;this.coins.push(B(st,ae,Lt-r*.42+40))}this.path.push(B(m+z/2,L-y*a*.4,(x+F)/2-r*.4)),g=L-y*a*.42,m=$+l.float(140,260),x=F-l.range(i),l.chance(c)&&(y=-y),g+=l.float(-1,1)*l.range(n)*.5}const w=x+10-r*.35,S=b+u*(m+420)+d*g,C=A+f*(m+420)+p*g,M=Math.abs(u)>.5?480:360,_=Math.abs(u)>.5?360:480;this.platform(S,w,C,M,_,"solid","special",80),this.hop=4}surfCheckpoint(){const t=this.last,[e,i]=this.dir(this.heading);this.section++,this.sectionMin.push(t.top),this.checkpoints.push({index:this.checkpoints.length,min:[t.cx-t.hx,t.top,t.cz-t.hz],max:[t.cx+t.hx,t.top+200,t.cz+t.hz],spawn:[t.cx-e*200,t.top+1,t.cz-i*200],yaw:this.heading,section:this.section}),this.boosters.push({min:[t.cx+e*200-90,t.top,t.cz+i*200-90],max:[t.cx+e*200+90,t.top+40,t.cz+i*200+90],dir:[e,0,i],power:520,pos:[t.cx+e*200,t.top,t.cz+i*200]})}surfFinish(){const t=this.last;t.block.mat="finish",this.zones.end={min:[t.cx-t.hx,t.top,t.cz-t.hz],max:[t.cx+t.hx,t.top+220,t.cz+t.hz]}}build(){let t=1/0,e=-1/0;const i=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0],a=l=>{for(let h=0;h<3;h++)i[h]=Math.min(i[h],l[h]),n[h]=Math.max(n[h],l[h])};for(const l of this.blocks)t=Math.min(t,l.max[1]),e=Math.max(e,l.max[1]),a([l.min[0],l.max[1],l.min[2]]),a(l.max);for(const l of this.ramps)for(const h of Object.keys(l.pts))a(l.pts[h]),t=Math.min(t,l.pts[h][1]);const r=t-(this.ramps.length?120:190);for(const l of this.blocks)l.min[1]<-9999&&(l.min[1]=r-40);const o=this.sectionMin.map((l,h)=>{var f;const u=(f=this.sectionMin[h+1])!=null?f:l;return Math.min(l,u)-(this.ramps.length?420:260)});let c=0;for(let l=1;l<this.path.length;l++){const h=this.path[l-1],u=this.path[l];c+=Math.hypot(u[0]-h[0],u[2]-h[2])+Math.abs(u[1]-h[1])*.3}return{blocks:this.blocks,ramps:this.ramps,checkpoints:this.checkpoints,coins:this.coins,cores:this.cores,boosters:this.boosters,pads:this.pads,tips:this.tips,path:this.path,zones:this.zones,spawn:this.spawn,failY:r,killBelow:o,bounds:{min:i,max:n},length:c}}}const Ho=.03125;let Mp=1;class $c{constructor(t,e={}){this.id=Mp++,this.planes=t,this.min=e.min||[-1/0,-1/0,-1/0],this.max=e.max||[1/0,1/0,1/0],this.solid=e.solid!==!1,this.active=!0,this.kind=e.kind||"solid",this.material=e.material||"floor",this.data=e.data||null,this.visualPlanes=e.visualPlanes||t,this.stamp=0}}function Qi(s,t,e,i){return{n:[s,t,e],d:i}}function Dd(s,t,e){const i=[[1,0,0,e[0]],[-1,0,0,-t[0]],[0,1,0,e[1]],[0,-1,0,-t[1]],[0,0,1,e[2]],[0,0,-1,-t[2]]],n=s.slice();for(const a of i)s.some(o=>Math.abs(o.n[0]-a[0])<1e-6&&Math.abs(o.n[1]-a[1])<1e-6&&Math.abs(o.n[2]-a[2])<1e-6)||n.push(Qi(a[0],a[1],a[2],a[3]));return n}function Ro(s,t,e={}){const i=[Qi(1,0,0,t[0]),Qi(-1,0,0,-s[0]),Qi(0,1,0,t[1]),Qi(0,-1,0,-s[1]),Qi(0,0,1,t[2]),Qi(0,0,-1,-s[2])];return new $c(i,{...e,min:s.slice(),max:t.slice(),visualPlanes:i})}function Wc(s,t={}){const e=[[s.L0,s.T0,s.T1,s.L1],[s.R0,s.R1,s.T1,s.T0],[s.L0,s.L1,s.R1,s.R0],[s.L0,s.R0,s.T0],[s.L1,s.T1,s.R1]],i=[s.L0,s.R0,s.T0,s.L1,s.R1,s.T1],n=[0,0,0];for(const u of i)n[0]+=u[0]/6,n[1]+=u[1]/6,n[2]+=u[2]/6;const a=e.map(u=>{const f=u[0],d=u[1],p=u[2];let v=Ys([d[0]-f[0],d[1]-f[1],d[2]-f[2]],[p[0]-f[0],p[1]-f[1],p[2]-f[2]]);const g=Math.hypot(v[0],v[1],v[2]);v=[v[0]/g,v[1]/g,v[2]/g];let m=As(v,f);return As(v,n)-m>0&&(v=[-v[0],-v[1],-v[2]],m=-m),{n:v,d:m}}),r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(const u of i)for(let f=0;f<3;f++)r[f]=Math.min(r[f],u[f]),o[f]=Math.max(o[f],u[f]);const c=Dd(a,r,o),l=new $c(c,{...t,min:r,max:o,visualPlanes:a}),h=Math.hypot(s.T1[0]-s.T0[0],s.T1[2]-s.T0[2])||1;return l.rampSlope=Math.abs(s.T0[1]-s.T1[1])/h,l.ridge=[s.T0,s.T1],t.rideDist&&(l.rideDist=t.rideDist),l}function tr(s){const t=s.visualPlanes,e=[];for(let i=0;i<t.length;i++){const n=t[i],a=n.n;let r=Math.abs(a[1])<.99?[0,1,0]:[1,0,0],o=Ys(r,a);o=Tp(o);let c=Ys(a,o);const l=[a[0]*n.d,a[1]*n.d,a[2]*n.d],h=65536;let u=[xs(l,xs(Ls(o,-h),Ls(c,-h))),xs(l,xs(Ls(o,h),Ls(c,-h))),xs(l,xs(Ls(o,h),Ls(c,h))),xs(l,xs(Ls(o,-h),Ls(c,h)))];for(let f=0;f<t.length&&u.length>=3;f++)f!==i&&(u=wp(u,t[f]));u.length>=3&&Sp(u,a)>.01&&e.push({verts:u,normal:a.slice(),planeIndex:i})}return e}function wp(s,t){const e=[],i=t.n;for(let n=0;n<s.length;n++){const a=s[n],r=s[(n+1)%s.length],o=As(i,a)-t.d,c=As(i,r)-t.d,l=o<=1e-4,h=c<=1e-4;if(l&&e.push(a),l!==h){const u=o/(o-c);e.push([a[0]+(r[0]-a[0])*u,a[1]+(r[1]-a[1])*u,a[2]+(r[2]-a[2])*u])}}return e}function Sp(s,t){let e=[0,0,0];for(let i=0;i<s.length;i++){const n=s[i],a=s[(i+1)%s.length];e=xs(e,Ys(n,a))}return Math.abs(As(e,t))*.5}function As(s,t){return s[0]*t[0]+s[1]*t[1]+s[2]*t[2]}function Ys(s,t){return[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]]}function xs(s,t){return[s[0]+t[0],s[1]+t[1],s[2]+t[2]]}function Ls(s,t){return[s[0]*t,s[1]*t,s[2]*t]}function Tp(s){const t=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]}const Is=256;class Ld{constructor(){this.brushes=[],this.grid=new Map,this.stamp=1}clear(){this.brushes.length=0,this.grid.clear()}_key(t,e){return t*73856093^e*19349663}add(t){this.brushes.push(t);const e=Math.floor(t.min[0]/Is),i=Math.floor(t.max[0]/Is),n=Math.floor(t.min[2]/Is),a=Math.floor(t.max[2]/Is);t._cells=[];for(let r=e;r<=i;r++)for(let o=n;o<=a;o++){const c=this._key(r,o);let l=this.grid.get(c);l||(l=[],this.grid.set(c,l)),l.push(t),t._cells.push(c)}return t}remove(t){const e=this.brushes.indexOf(t);if(e>=0&&this.brushes.splice(e,1),t._cells)for(const i of t._cells){const n=this.grid.get(i);if(!n)continue;const a=n.indexOf(t);a>=0&&n.splice(a,1),n.length===0&&this.grid.delete(i)}}query(t,e,i){i.length=0;const n=++this.stamp,a=Math.floor(t[0]/Is),r=Math.floor(e[0]/Is),o=Math.floor(t[2]/Is),c=Math.floor(e[2]/Is);for(let l=a;l<=r;l++)for(let h=o;h<=c;h++){const u=this.grid.get(this._key(l,h));if(u)for(let f=0;f<u.length;f++){const d=u[f];d.stamp!==n&&(d.stamp=n,!(d.max[0]<t[0]||d.min[0]>e[0]||d.max[1]<t[1]||d.min[1]>e[1]||d.max[2]<t[2]||d.min[2]>e[2])&&i.push(d))}}return i}trace(t,e,i,n,a){a=a||qc(),a.fraction=1,a.startsolid=!1,a.allsolid=!1,a.brush=null,a.normal[0]=0,a.normal[1]=0,a.normal[2]=0;const r=Go,o=Vo;for(let h=0;h<3;h++)r[h]=Math.min(t[h],e[h])+i[h]-1,o[h]=Math.max(t[h],e[h])+n[h]+1;const c=this.query(r,o,Dh);for(let h=0;h<c.length;h++){const u=c[h];if(!(!u.active||!u.solid)&&(Ep(t,e,i,n,u,a),a.allsolid))break}const l=a.fraction;return a.endpos[0]=t[0]+(e[0]-t[0])*l,a.endpos[1]=t[1]+(e[1]-t[1])*l,a.endpos[2]=t[2]+(e[2]-t[2])*l,a}overlapKind(t,e,i,n){for(let r=0;r<3;r++)Go[r]=t[r]+e[r],Vo[r]=t[r]+i[r];const a=this.query(Go,Vo,Dh);for(const r of a)if(r.kind===n&&r.active)return r;return null}}const Go=[0,0,0],Vo=[0,0,0],Dh=[];function qc(){return{fraction:1,endpos:[0,0,0],normal:[0,0,0],brush:null,startsolid:!1,allsolid:!1}}function Ep(s,t,e,i,n,a){let r=-1,o=1,c=null,l=!1,h=!1;const u=n.planes;for(let f=0;f<u.length;f++){const d=u[f],p=d.n,v=p[0]*(p[0]<0?i[0]:e[0])+p[1]*(p[1]<0?i[1]:e[1])+p[2]*(p[2]<0?i[2]:e[2]),g=d.d-v,m=p[0]*s[0]+p[1]*s[1]+p[2]*s[2]-g,x=p[0]*t[0]+p[1]*t[1]+p[2]*t[2]-g;if(x>0&&(l=!0),m>0&&(h=!0),m>0&&(x>=Ho||x>=m))return;if(!(m<=0&&x<=0))if(m>x){let y=(m-Ho)/(m-x);y<0&&(y=0),y>r&&(r=y,c=d)}else{let y=(m+Ho)/(m-x);y>1&&(y=1),y<o&&(o=y)}}if(!h){a.startsolid=!0,l||(a.allsolid=!0),a.fraction=0,a.brush=n;return}r<o&&r>-1&&r<a.fraction&&(r<0&&(r=0),a.fraction=r,a.normal[0]=c.n[0],a.normal[1]=c.n[1],a.normal[2]=c.n[2],a.brush=n)}function Ap(s,t,e,i,n,a,r=0,o={}){const c=[];for(let u=0;u<i;u++){const f=r+(u+.5)*(Math.PI*2/i),d=Math.cos(f),p=Math.sin(f),v=e*Math.cos(Math.PI/i);c.push(Qi(d,0,p,d*s+p*t+v))}c.push(Qi(0,1,0,a),Qi(0,-1,0,-n));const l=[s-e,n,t-e],h=[s+e,a,t+e];return new $c(Dd(c,l,h),{...o,min:l,max:h,visualPlanes:c})}function Cp(s,t={}){if(s.shape==="hex"||s.shape==="round"){const e=(s.min[0]+s.max[0])/2,i=(s.min[2]+s.max[2])/2,n=Math.min(s.max[0]-s.min[0],s.max[2]-s.min[2])/2,a=s.shape==="hex"?6:12;return Ap(e,i,n/Math.cos(Math.PI/a),a,s.min[1],s.max[1],0,t)}return Ro(s.min,s.max,t)}const Cs={tickRate:100,gravity:800,accelerate:6.5,airAccelerate:220,airCap:33,friction:6.2,stopSpeed:100,maxSpeed:290,jumpImpulse:318,boostLift:1.15,fallGravity:1.25,maxVelocity:3500,stepSize:18,minWalkNormal:.7,nonJumpVelocity:140},ql=[-16,0,-16],ao=[16,72,16],Lh=64,Rp=5;class Id{constructor(){this.origin=[0,0,0],this.velocity=[0,0,0],this.onGround=!1,this.groundBrush=null,this.groundNormal=[0,1,0],this.yaw=0,this.pitch=0,this.jumpHeldLast=!1,this.gravityScale=1,this.surfing=!1,this.events=[],this.lastLandSpeed=0,this.airTicks=0,this.groundTicks=0}reset(t,e=0){this.origin=t.slice(),this.velocity=[0,0,0],this.onGround=!1,this.groundBrush=null,this.yaw=e,this.pitch=0,this.airTicks=0,this.groundTicks=0,this.surfing=!1}horizontalSpeed(){return Math.hypot(this.velocity[0],this.velocity[2])}}const Ea=qc(),Ih=qc(),Ve=[0,0,0];function Uh(s,t,e,i){const n=(s[0]*t[0]+s[1]*t[1]+s[2]*t[2])*i;e[0]=s[0]-t[0]*n,e[1]=s[1]-t[1]*n,e[2]=s[2]-t[2]*n;const a=e[0]*t[0]+e[1]*t[1]+e[2]*t[2];a<0&&(e[0]-=t[0]*a,e[1]-=t[1]*a,e[2]-=t[2]*a)}class Ud{constructor(t){this.world=t,this.params={...Cs}}traceHull(t,e,i){return this.world.trace(t,e,ql,ao,i)}tick(t,e,i){const n=this.params;if(t.events.length=0,t.ladderCooldown>0&&t.ladderCooldown--,e.ladder&&!(t.ladderCooldown>0)){this.ladderMove(t,e,i);return}const a=n.gravity*t.gravityScale,r=()=>t.velocity[1]<0?a*n.fallGravity:a;if(t.onGround||(t.velocity[1]-=r()*.5*i),e.jump&&(e.autoHop||!t.jumpHeldLast)&&t.onGround){const w=-Math.sin(t.yaw),S=-Math.cos(t.yaw),C=Math.cos(t.yaw),M=-Math.sin(t.yaw);let _=w*e.forward+C*e.side,k=S*e.forward+M*e.side;const z=Math.hypot(_,k),L=Math.hypot(t.velocity[0],t.velocity[2]),F=n.maxSpeed*.96;if(z>.1&&L<F){_/=z,k/=z,t.velocity[0]+=_*(F-L),t.velocity[2]+=k*(F-L);const B=Math.hypot(t.velocity[0],t.velocity[2]);B>F&&(t.velocity[0]*=F/B,t.velocity[2]*=F/B)}t.velocity[1]=n.jumpImpulse,t.onGround=!1,t.groundBrush=null,t.events.push("jump"),t.velocity[1]-=a*.5*i}t.jumpHeldLast=e.jump,t.onGround&&t.groundTicks>=3&&this.friction(t,i),this.checkVelocity(t);const c=Math.sin(t.yaw),l=Math.cos(t.yaw),h=-c,u=-l,f=l,d=-c;let p=e.forward*n.maxSpeed,v=e.side*n.maxSpeed,g=h*p+f*v,m=u*p+d*v,x=Math.hypot(g,m),y=0,b=0;x>1e-4&&(y=g/x,b=m/x),x>n.maxSpeed&&(x=n.maxSpeed),t.onGround?this.walkMove(t,y,b,x,i):this.airMove(t,y,b,x,i);const A=t.onGround;this.categorizePosition(t),!A&&t.onGround&&(t.lastLandSpeed=-t.velocity[1],t.events.push("land")),t.onGround?t.velocity[1]=0:t.velocity[1]-=r()*.5*i,this.checkVelocity(t),t.onGround?(t.groundTicks++,t.airTicks=0):(t.airTicks++,t.groundTicks=0)}ladderMove(t,e,i){const n=e.ladder,a=n.normal,r=e.jump&&!t.jumpHeldLast;if(t.jumpHeldLast=e.jump,t.onLadder=!0,r){t.velocity[0]=a[0]*270,t.velocity[1]=160,t.velocity[2]=a[2]*270,t.ladderCooldown=30,t.onGround=!1,t.onLadder=!1,t.events.push("jump"),this.tryPlayerMove(t,i);return}let o=0;e.forward!==0&&(o=e.forward*210*(t.pitch<-.4?-1:1));const c=Math.cos(t.yaw),l=-Math.sin(t.yaw);let h=c*e.side*130,u=l*e.side*130;const f=h*a[0]+u*a[2];h-=a[0]*f,u-=a[2]*f,h-=a[0]*30,u-=a[2]*30,o>0&&t.origin[1]>n.top-40&&(h-=a[0]*220,u-=a[2]*220,o=Math.max(o,160)),t.velocity[0]=h,t.velocity[1]=o,t.velocity[2]=u,this.tryPlayerMove(t,i),this.categorizePosition(t),t.onGround&&o<=0&&(t.velocity[1]=0)}checkVelocity(t){const e=this.params.maxVelocity;for(let i=0;i<3;i++)t.velocity[i]>e?t.velocity[i]=e:t.velocity[i]<-e&&(t.velocity[i]=-e)}friction(t,e){const i=this.params,n=t.velocity,a=Math.hypot(n[0],n[1],n[2]);if(a<.1)return;let r=i.friction;t.groundBrush&&t.groundBrush.kind==="ice"&&(r*=.08);const c=(a<i.stopSpeed?i.stopSpeed:a)*r*e;let l=a-c;l<0&&(l=0),l/=a,n[0]*=l,n[1]*=l,n[2]*=l}accelerate(t,e,i,n,a,r){const o=t.velocity,c=o[0]*e+o[2]*i,l=n-c;if(l<=0)return;let h=a*r*n;h>l&&(h=l),o[0]+=h*e,o[2]+=h*i}airAccelerate(t,e,i,n,a,r){const o=t.velocity;let c=n;c>this.params.airCap&&(c=this.params.airCap);const l=o[0]*e+o[2]*i,h=c-l;if(h<=0)return;let u=a*n*r;u>h&&(u=h),o[0]+=u*e,o[2]+=u*i}walkMove(t,e,i,n,a){const r=t.velocity;r[1]=0;let o=this.params.accelerate;if(t.groundBrush&&t.groundBrush.kind==="ice"&&(o*=.15),this.accelerate(t,e,i,n,o,a),r[1]=0,Math.hypot(r[0],r[2])<1){r[0]=0,r[2]=0;return}Ve[0]=t.origin[0]+r[0]*a,Ve[1]=t.origin[1],Ve[2]=t.origin[2]+r[2]*a;const l=this.traceHull(t.origin,Ve,Ea);if(l.fraction===1){t.origin[0]=l.endpos[0],t.origin[1]=l.endpos[1],t.origin[2]=l.endpos[2],this.stayOnGround(t);return}this.stepMove(t,a),this.stayOnGround(t)}airMove(t,e,i,n,a){this.airAccelerate(t,e,i,n,this.params.airAccelerate,a),this.tryPlayerMove(t,a)}stepMove(t,e){const i=this.params,n=t.origin.slice(),a=t.velocity.slice();this.tryPlayerMove(t,e);const r=t.origin.slice(),o=t.velocity.slice();t.origin[0]=n[0],t.origin[1]=n[1],t.origin[2]=n[2],t.velocity[0]=a[0],t.velocity[1]=a[1],t.velocity[2]=a[2],Ve[0]=t.origin[0],Ve[1]=t.origin[1]+i.stepSize,Ve[2]=t.origin[2];let c=this.traceHull(t.origin,Ve,Ea);if(!c.startsolid&&!c.allsolid&&(t.origin[0]=c.endpos[0],t.origin[1]=c.endpos[1],t.origin[2]=c.endpos[2]),this.tryPlayerMove(t,e),Ve[0]=t.origin[0],Ve[1]=t.origin[1]-i.stepSize,Ve[2]=t.origin[2],c=this.traceHull(t.origin,Ve,Ea),c.fraction<1&&c.normal[1]<i.minWalkNormal){t.origin[0]=r[0],t.origin[1]=r[1],t.origin[2]=r[2],t.velocity[0]=o[0],t.velocity[1]=o[1],t.velocity[2]=o[2];return}!c.startsolid&&!c.allsolid&&(t.origin[0]=c.endpos[0],t.origin[1]=c.endpos[1],t.origin[2]=c.endpos[2]);const l=t.origin,h=(r[0]-n[0])**2+(r[2]-n[2])**2,u=(l[0]-n[0])**2+(l[2]-n[2])**2;h>u?(t.origin[0]=r[0],t.origin[1]=r[1],t.origin[2]=r[2],t.velocity[0]=o[0],t.velocity[1]=o[1],t.velocity[2]=o[2]):(t.velocity[1]=o[1],l[1]-n[1]>1&&t.events.push("step"))}stayOnGround(t){const e=this.params,i=[t.origin[0],t.origin[1]+2,t.origin[2]],n=[t.origin[0],t.origin[1]-e.stepSize,t.origin[2]];let a=this.traceHull(t.origin,i,Ih);i[0]=a.endpos[0],i[1]=a.endpos[1],i[2]=a.endpos[2],a=this.traceHull(i,n,Ih),a.fraction>0&&a.fraction<1&&!a.startsolid&&a.normal[1]>=e.minWalkNormal&&Math.abs(t.origin[1]-a.endpos[1])>.5&&(t.origin[0]=a.endpos[0],t.origin[1]=a.endpos[1],t.origin[2]=a.endpos[2])}tryPlayerMove(t,e){const i=t.velocity,n=i.slice(),a=i.slice(),r=[],o=[0,0,0];let c=e,l=0,h=0;t.surfing=!1;for(let u=0;u<4&&!(i[0]===0&&i[1]===0&&i[2]===0);u++){Ve[0]=t.origin[0]+i[0]*c,Ve[1]=t.origin[1]+i[1]*c,Ve[2]=t.origin[2]+i[2]*c;const f=this.traceHull(t.origin,Ve,Ea);if(l+=f.fraction,f.allsolid)return i[0]=i[1]=i[2]=0,4;if(f.fraction>0&&(t.origin[0]=f.endpos[0],t.origin[1]=f.endpos[1],t.origin[2]=f.endpos[2],n[0]=i[0],n[1]=i[1],n[2]=i[2],r.length=0),f.fraction===1)break;const d=f.normal;if(d[1]>.7&&(h|=1),d[1]===0&&(h|=2),d[1]>.05&&d[1]<this.params.minWalkNormal&&(t.surfing=!0,t.surfNormal=[d[0],d[1],d[2]],t.surfBrush=f.brush),f.brush&&f.brush.kind==="bouncy"&&d[1]>.7&&i[1]<-200&&t.events.push("bounce"),c-=c*f.fraction,r.length>=Rp){i[0]=i[1]=i[2]=0;break}let p=!1;for(let v=0;v<r.length;v++)if(d[0]*r[v][0]+d[1]*r[v][1]+d[2]*r[v][2]>.99){p=!0;break}if(p){i[0]+=d[0],i[1]+=d[1],i[2]+=d[2];continue}if(r.push([d[0],d[1],d[2]]),r.length===1&&!t.onGround)Uh(n,r[0],o,1),i[0]=n[0]=o[0],i[1]=n[1]=o[1],i[2]=n[2]=o[2];else{let v;for(v=0;v<r.length;v++){Uh(n,r[v],i,1);let m;for(m=0;m<r.length&&!(m!==v&&i[0]*r[m][0]+i[1]*r[m][1]+i[2]*r[m][2]<-1e-4);m++);if(m===r.length)break}if(v===r.length){if(r.length!==2){i[0]=i[1]=i[2]=0;break}const m=r[0],x=r[1];let y=m[1]*x[2]-m[2]*x[1],b=m[2]*x[0]-m[0]*x[2],A=m[0]*x[1]-m[1]*x[0];const w=Math.hypot(y,b,A)||1;y/=w,b/=w,A/=w;const S=y*i[0]+b*i[1]+A*i[2];i[0]=y*S,i[1]=b*S,i[2]=A*S}if(i[0]*a[0]+i[1]*a[1]+i[2]*a[2]<=0){i[0]=i[1]=i[2]=0;break}}}return l===0&&(i[0]=i[1]=i[2]=0),h}categorizePosition(t){const e=this.params;if(Ve[0]=t.origin[0],Ve[1]=t.origin[1]-2,Ve[2]=t.origin[2],t.velocity[1]>e.nonJumpVelocity){t.onGround=!1,t.groundBrush=null;return}const i=this.traceHull(t.origin,Ve,Ea);i.fraction===1||i.normal[1]<e.minWalkNormal?(t.onGround=!1,t.groundBrush=null,i.fraction<1&&i.normal[1]>.05&&(t.surfing=!0,t.surfNormal=[i.normal[0],i.normal[1],i.normal[2]],t.surfBrush=i.brush)):(t.onGround=!0,t.groundBrush=i.brush,t.groundNormal[0]=i.normal[0],t.groundNormal[1]=i.normal[1],t.groundNormal[2]=i.normal[2],!i.startsolid&&i.fraction>0&&(t.origin[0]=i.endpos[0],t.origin[1]=i.endpos[1],t.origin[2]=i.endpos[2]))}}function Pp(s,t=1){const e=Cs.gravity*t;return s/e*(1+1/Math.sqrt(Cs.fallGravity))}function Nd(s){if(s.onGround||!s.surfing||!s.surfNormal||s.surfNormal[1]>=Cs.minWalkNormal)return null;const t=s.surfNormal,e=s.velocity,i=Math.hypot(e[0],e[2])||1,n=e[0]/i,a=e[2]/i;let r=-t[0],o=-t[2];const c=r*n+o*a;r-=c*n,o-=c*a;const l=Math.hypot(r,o);if(l<1e-4)return null;r/=l,o/=l;const h=s.surfBrush,u=h&&h.rampSlope!=null?h.rampSlope:.13;let f=Math.max(0,Math.min(1,(-u*i-e[1])/40));if(h&&h.rideDist&&h.ridge){const[v,g]=h.ridge,m=g[0]-v[0],x=g[2]-v[2],y=Math.hypot(m,x)||1,b=Math.abs(((s.origin[0]-v[0])*x-(s.origin[2]-v[2])*m)/y);f=Math.max(0,Math.min(1,.5+(b-h.rideDist)/70+(-u*i-e[1])/90))}const d=Math.sin(s.yaw),p=Math.cos(s.yaw);return{forward:(r*-d+o*-p)*f,side:(r*p+o*-d)*f}}const _n={proto:{name:"Proto Grid",sky:{top:"#2a6fd6",horizon:"#bfe3ff",bottom:"#6d8fb0",sun:"#fff3d6",sunDir:[.4,.55,-.6],sunSize:.9994,glow:.35,clouds:.75,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#b9d8f2",density:11e-5},light:{sun:"#fff1dc",sunI:2.6,sky:"#cfe6ff",ground:"#6a5a48",hemiI:1.1,env:.55},top:{tex:"dev",base:"#e48a3c",line:"#fff4e6",label:"64",rough:.75,metal:0},side:{tex:"dev",base:"#8d949c",line:"#e8eef4",label:"32",rough:.85,metal:0},special:{tex:"dev",base:"#3c8de4",line:"#e6f2ff",label:"CP",rough:.7,metal:0},trim:"#ffb04a",trimIntensity:1.2,fail:"water",failColor:"#1f78b4",particles:"dust",decor:"pillars",accent:"#ffb347"},neon:{name:"Neon District",sky:{top:"#05010f",horizon:"#3b0f5c",bottom:"#0a0218",sun:"#ff4fd8",sunDir:[0,.12,-1],sunSize:.997,glow:.8,clouds:.15,cloudColor:"#5a1f7a",stars:.9,aurora:0,nebula:.25,planet:0,synthSun:1},fog:{color:"#1c0830",density:16e-5},light:{sun:"#ff8af0",sunI:1.2,sky:"#7a5cff",ground:"#1a0a2a",hemiI:.9,env:.9},top:{tex:"neon",base:"#0d1024",glow:"#00e5ff",rough:.35,metal:.6},side:{tex:"metal",base:"#262a3c",rough:.4,metal:.8},special:{tex:"neon",base:"#140a24",glow:"#ff3cf0",rough:.35,metal:.6},trim:"#ff2bd6",trimIntensity:3.2,fail:"void",failColor:"#b04cff",particles:"sparks",decor:"city",accent:"#00e5ff"},dunes:{name:"Sunset Dunes",sky:{top:"#3b4f9a",horizon:"#ffb46b",bottom:"#c9824f",sun:"#ffd28a",sunDir:[-.7,.12,-.7],sunSize:.9992,glow:.9,clouds:.45,cloudColor:"#ffc49a",stars:.05,aurora:0,nebula:0,planet:0},fog:{color:"#e9a877",density:13e-5},light:{sun:"#ffc78a",sunI:2.8,sky:"#ffd7b0",ground:"#7a4a2a",hemiI:.9,env:.5},top:{tex:"sand",base:"#d9a86c",rough:.9,metal:0},side:{tex:"sand",base:"#b8834f",rough:.95,metal:0},special:{tex:"tiles",base:"#3a9fb0",grout:"#d8c39a",rough:.5,metal:.1},trim:"#ffd27a",trimIntensity:1,fail:"sand",failColor:"#c08a4e",particles:"dust",decor:"mesas",accent:"#ffcf70"},glacier:{name:"Glacier Peak",sky:{top:"#061733",horizon:"#3e7aa8",bottom:"#14304d",sun:"#dff6ff",sunDir:[.3,.25,.9],sunSize:.9996,glow:.3,clouds:.2,cloudColor:"#9fc4e6",stars:.7,aurora:1,nebula:0,planet:0},fog:{color:"#5c87ad",density:14e-5},light:{sun:"#cfeeff",sunI:2,sky:"#9ad4ff",ground:"#2b4058",hemiI:1.2,env:.8},top:{tex:"ice",rough:.15,metal:.1},side:{tex:"concrete",base:"#7f97ad",rough:.7,metal:0},special:{tex:"hex",base:"#0e2a44",glow:"#6ef3ff",rough:.3,metal:.5},trim:"#6ef3ff",trimIntensity:2.2,fail:"water",failColor:"#0b3a5c",particles:"snow",decor:"crystals",accent:"#8ef0ff"},inferno:{name:"Inferno Core",sky:{top:"#12020a",horizon:"#a8241a",bottom:"#2a0505",sun:"#ff8a3a",sunDir:[.5,.2,-.8],sunSize:.998,glow:1,clouds:.6,cloudColor:"#4a0f0a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#4a0f08",density:18e-5},light:{sun:"#ff9a5a",sunI:1.8,sky:"#ff6a3a",ground:"#200404",hemiI:.8,env:.6},top:{tex:"basalt",rough:.85,metal:0},side:{tex:"basalt",rough:.9,metal:0},special:{tex:"metal",base:"#5a3a30",rough:.5,metal:.8,accent:"#ff7a1a"},trim:"#ff5a1a",trimIntensity:2.6,fail:"lava",failColor:"#ff5a1a",particles:"embers",decor:"spires",accent:"#ff7a2a"},temple:{name:"Sky Temple",sky:{top:"#3d8be6",horizon:"#f2f6ff",bottom:"#ffffff",sun:"#fffaf0",sunDir:[-.3,.7,-.5],sunSize:.9994,glow:.4,clouds:.95,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#e6efff",density:1e-4},light:{sun:"#fff6e8",sunI:3,sky:"#d9ecff",ground:"#c7b89c",hemiI:1.2,env:.7},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.25,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.35,metal:0},special:{tex:"tiles",base:"#e8c766",grout:"#8f7a3e",rough:.3,metal:.8},trim:"#ffd56a",trimIntensity:1.4,fail:"clouds",failColor:"#ffffff",particles:"petals",decor:"islands",accent:"#ffd56a"},toxic:{name:"Toxic Labs",sky:{top:"#0d1a12",horizon:"#4f6b3a",bottom:"#1a2414",sun:"#d4ff8a",sunDir:[.2,.35,.9],sunSize:.999,glow:.6,clouds:.7,cloudColor:"#3a4a2a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#2e3d22",density:17e-5},light:{sun:"#e5ffb0",sunI:1.8,sky:"#a8d080",ground:"#1a2010",hemiI:1,env:.7},top:{tex:"metal",base:"#8a929a",rough:.45,metal:.85,accent:"#e8c31a"},side:{tex:"metal",base:"#5c646c",rough:.5,metal:.85},special:{tex:"hazard",rough:.6,metal:.2},trim:"#7dff3a",trimIntensity:2.4,fail:"toxic",failColor:"#6aff2a",particles:"spores",decor:"tanks",accent:"#9dff4a"},orbit:{name:"Orbital Station",sky:{top:"#000004",horizon:"#06081a",bottom:"#000000",sun:"#ffffff",sunDir:[.8,.3,-.5],sunSize:.9997,glow:.25,clouds:0,cloudColor:"#000000",stars:1,aurora:0,nebula:1,planet:1},fog:{color:"#05060f",density:5e-5},light:{sun:"#ffffff",sunI:3,sky:"#5a6aa8",ground:"#0a0a14",hemiI:.7,env:.9},top:{tex:"hex",base:"#1c2233",glow:"#4cc9ff",rough:.35,metal:.7},side:{tex:"metal",base:"#d8dde4",rough:.35,metal:.9},special:{tex:"neon",base:"#0a1020",glow:"#ffb84c",rough:.3,metal:.6},trim:"#4cc9ff",trimIntensity:2.8,fail:"void",failColor:"#3a6aff",particles:"none",decor:"asteroids",accent:"#4cc9ff",gravity:.6},w_ruins:{name:"Marble Ruins",sky:{top:"#2f7fe6",horizon:"#d9efff",bottom:"#ffffff",sun:"#fff6e0",sunDir:[.35,.62,-.55],sunSize:.9994,glow:.35,clouds:.9,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#d6ebff",density:8e-5},light:{sun:"#fff4e2",sunI:2.9,sky:"#d7ecff",ground:"#9bb07a",hemiI:1.25,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ffd56a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"dust",decor:"none",accent:"#ffd56a"},w_sakura:{name:"Sakura Sky",sky:{top:"#6aa8f0",horizon:"#ffe1f0",bottom:"#fff4fa",sun:"#fff2f6",sunDir:[-.4,.55,-.6],sunSize:.9994,glow:.5,clouds:1,cloudColor:"#fff0f6",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#f5dceb",density:9e-5},light:{sun:"#fff0f4",sunI:2.7,sky:"#ffe6f2",ground:"#c99ab0",hemiI:1.3,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff8fc7",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"petals",decor:"none",accent:"#ff8fc7"},w_tropic:{name:"Tropic Pier",sky:{top:"#1f8fe0",horizon:"#bff3ff",bottom:"#e6fbff",sun:"#fff8e0",sunDir:[.5,.6,-.5],sunSize:.9994,glow:.45,clouds:.7,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#c8f0ff",density:7e-5},light:{sun:"#fff2d6",sunI:3,sky:"#d0f4ff",ground:"#d9c08a",hemiI:1.2,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#2fd0c0",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"none",decor:"none",accent:"#2fd0c0"},w_canyon:{name:"Red Canyon",sky:{top:"#3c74c9",horizon:"#ffd3a0",bottom:"#f6c48c",sun:"#ffe0b0",sunDir:[-.6,.35,-.7],sunSize:.9994,glow:.8,clouds:.4,cloudColor:"#ffe2c4",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#f0c49a",density:11e-5},light:{sun:"#ffd9a8",sunI:2.9,sky:"#ffe2c0",ground:"#a0603a",hemiI:1,env:.5},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff9a4a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"dust",decor:"none",accent:"#ff9a4a"},w_frost:{name:"Frost Peaks",sky:{top:"#5c9ee8",horizon:"#e8f6ff",bottom:"#ffffff",sun:"#ffffff",sunDir:[.3,.5,-.7],sunSize:.9994,glow:.4,clouds:.8,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#e4f2ff",density:12e-5},light:{sun:"#f4f9ff",sunI:2.6,sky:"#e4f2ff",ground:"#b8c8d8",hemiI:1.3,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#7fd3ff",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"snow",decor:"none",accent:"#7fd3ff"},w_toys:{name:"Toy Blocks",sky:{top:"#2e8cff",horizon:"#bfe4ff",bottom:"#ffffff",sun:"#fffaf0",sunDir:[.4,.65,-.5],sunSize:.9994,glow:.3,clouds:.85,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#cfe8ff",density:7e-5},light:{sun:"#ffffff",sunI:2.8,sky:"#dcefff",ground:"#ffd6a0",hemiI:1.3,env:.55},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ffcc33",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"none",decor:"none",accent:"#ffcc33"},w_volcano:{name:"Volcano Rim",sky:{top:"#3a1d2e",horizon:"#ff7a3a",bottom:"#ff5a1e",sun:"#ffb070",sunDir:[.5,.2,-.6],sunSize:.9994,glow:1,clouds:.5,cloudColor:"#ff9a6a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#8a3a2a",density:14e-5},light:{sun:"#ffb37a",sunI:2.4,sky:"#ff9a6a",ground:"#3a1a12",hemiI:.9,env:.4},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff7a2a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"embers",decor:"none",accent:"#ff7a2a"},w_jungle:{name:"Jungle Temple",sky:{top:"#3f8fd0",horizon:"#d8f5d0",bottom:"#e9ffe2",sun:"#fff6d6",sunDir:[-.3,.6,-.6],sunSize:.9994,glow:.5,clouds:.75,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#cfe8c4",density:12e-5},light:{sun:"#fff1cf",sunI:2.8,sky:"#e0f5d8",ground:"#5f7f3a",hemiI:1.2,env:.55},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#8fdc5a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"spores",decor:"none",accent:"#8fdc5a"}},Le={facility:{name:"Facility",base:"proto",liquid:"water",roof:!1,ramp:{photo:"concrete",tint:"#eef1f4",rough:.8,scale:1},wall:{photo:"concrete",tint:"#d7dbe0",rough:.92,scale:1},pillar:{photo:"metal2",tint:"#c9d0d8",rough:.6,metal:.6,scale:2},floor:{photo:"tiles",tint:"#e8e4dc",rough:.55,scale:2},stem:{photo:"metal",tint:"#9aa4ae",rough:.55,metal:.7,scale:3},ceiling:{photo:"corrugated",tint:"#b9c0c8",rough:.7,metal:.5,scale:2},beam:{photo:"metal2",tint:"#8f99a4",rough:.6,metal:.7,scale:2},pitfloor:{photo:"concrete2",tint:"#7b858f",rough:1,scale:1},block:{color:"#f2851e",edge:"#3a1f06"},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e63b2e",edge:"#3a0b06"},trim:"#ffb347",lamp:"#ffe6b8",cornice:"#5d6670"},temple:{name:"Sun Temple",base:"dunes",liquid:"lava",roof:!1,ramp:{photo:"sandtiles",tint:"#ffe2b4",rough:.85,scale:1.5},wall:{photo:"sandbricks",tint:"#f0d6a8",rough:.95,scale:1.5},pillar:{photo:"sandtiles",tint:"#e9c58a",rough:.9,scale:1},floor:{photo:"sandtiles",tint:"#ffe0b0",rough:.85,scale:1.5},stem:{photo:"sandbricks",tint:"#c99b62",rough:.95,scale:2},ceiling:{photo:"planks",rough:.8,scale:2},beam:{photo:"planks",tint:"#b07a4a",rough:.8,scale:2},pitfloor:{photo:"rock",tint:"#5a3a28",rough:1,scale:1},block:{color:"#d9a35b",edge:"#4a2a10"},special:{color:"#2fb39a",edge:"#08332b"},fragile:{color:"#b8452a",edge:"#3a1006"},trim:"#ff9a3a",lamp:"#ffb066",cornice:"#a87a48"},neon:{base:"neon",liquid:"void",roof:!1,wall:{photo:"metal",tint:"#3a3f58",rough:.45,metal:.8,scale:2},pillar:{photo:"metal2",tint:"#22253a",rough:.35,metal:.9,scale:2},floor:{proc:"neon",base:"#0d1024",glow:"#00e5ff"},stem:{photo:"metal2",tint:"#1c1f30",rough:.4,metal:.9,scale:3},ceiling:{photo:"metal",tint:"#1a1c2a",rough:.5,metal:.8,scale:2},beam:{photo:"metal2",tint:"#2a2d44",rough:.4,metal:.9,scale:2},pitfloor:{photo:"metal2",tint:"#0c0c14",rough:.5,scale:1},block:{color:"#15182c",edge:"#0a0c18",glow:"#00e5ff"},special:{color:"#1a0f2c",edge:"#0a0612",glow:"#ff3cf0"},fragile:{color:"#2a0c14",edge:"#12040a",glow:"#ff4d4d"},trim:"#ff2bd6",lamp:"#7af7ff",cornice:"#ff2bd6"},castle:{base:"inferno",liquid:"lava",roof:!1,ramp:{photo:"paving",tint:"#d8ccbc",rough:.9,scale:1.5},wall:{photo:"bricks",tint:"#b88a78",rough:.95,scale:1.5},pillar:{photo:"paving",tint:"#9a8f86",rough:.95,scale:1},floor:{photo:"paving",tint:"#c2b6a8",rough:.95,scale:1.5},stem:{photo:"rock",tint:"#7a6a62",rough:1,scale:2},ceiling:{photo:"wood",rough:.8,scale:2},beam:{photo:"wood",tint:"#7a5232",rough:.85,scale:2},pitfloor:{photo:"rock",tint:"#3a2018",rough:1,scale:1},block:{color:"#8f7d6c",edge:"#2a201a"},special:{color:"#c9a03a",edge:"#3a2a08"},fragile:{color:"#a3402a",edge:"#2a0b06"},trim:"#ff6a2a",lamp:"#ffa04a",cornice:"#6a5a50"},glacier:{base:"glacier",liquid:"water",roof:!1,ramp:{photo:"ice",tint:"#cfe8ff",rough:.25,scale:1},wall:{photo:"ice",tint:"#cfe8ff",rough:.25,metal:.1,scale:1},pillar:{photo:"snow",tint:"#ffffff",rough:.8,scale:1},floor:{photo:"snow",tint:"#f4f9ff",rough:.85,scale:1.5},stem:{photo:"ice",tint:"#a9d4ff",rough:.3,scale:2},ceiling:{photo:"ice",rough:.3,scale:1},beam:{photo:"snow",rough:.8,scale:1},pitfloor:{photo:"rock",tint:"#33475a",rough:1,scale:1},block:{color:"#e9f6ff",edge:"#3d7fb8"},special:{color:"#5fe0ff",edge:"#0a3550"},fragile:{color:"#ff8a7a",edge:"#5a1a12"},trim:"#6ef3ff",lamp:"#bff6ff",cornice:"#8fb8d8"},lab:{base:"toxic",liquid:"toxic",roof:!0,wall:{photo:"plaster",tint:"#e6eee6",rough:.7,scale:1},pillar:{photo:"diamond",tint:"#c8ccc8",rough:.5,metal:.7,scale:2},floor:{photo:"tiles",tint:"#dfe8e0",rough:.5,scale:2},stem:{photo:"metal",tint:"#8a948e",rough:.5,metal:.8,scale:3},ceiling:{photo:"metal2",tint:"#a8b0aa",rough:.6,metal:.6,scale:2},beam:{photo:"diamond",tint:"#9aa29c",rough:.5,metal:.8,scale:2},pitfloor:{photo:"metal2",tint:"#2a332a",rough:.6,scale:1},block:{color:"#e9eef0",edge:"#2d6b3a"},special:{color:"#ffd23a",edge:"#3a2c06"},fragile:{color:"#e5483a",edge:"#3a0f0a"},trim:"#7dff3a",lamp:"#eaffd8",cornice:"#7a857c"},grid:{name:"Classic",base:"proto",liquid:"water",roof:!1,ramp:{proc:"dev",base:"#5d9be8",line:"#e6f2ff",label:"SURF"},wall:{proc:"dev",base:"#9aa3ad",line:"#eef3f8",label:"64"},pillar:{proc:"dev",base:"#7d8690",line:"#dfe6ee",label:"32"},floor:{proc:"dev",base:"#c7ccd2",line:"#ffffff",label:"128"},stem:{proc:"dev",base:"#6e7780",line:"#cfd6de",label:"16"},ceiling:{proc:"dev",base:"#8f98a2",line:"#e6ecf2",label:"64"},beam:{proc:"dev",base:"#6e7780",line:"#cfd6de",label:"16"},pitfloor:{proc:"dev",base:"#4e5862",line:"#9aa4ae",label:""},block:{color:"#ff8a1e",edge:"#3a1f06"},special:{color:"#3aa0ff",edge:"#0b2246"},fragile:{color:"#ff3d3d",edge:"#3a0606"},trim:"#ffb04a",lamp:"#ffffff",cornice:"#6e7780"},station:{base:"orbit",liquid:"void",roof:!1,wall:{photo:"metal",tint:"#d8dee6",rough:.4,metal:.8,scale:2},pillar:{photo:"diamond",tint:"#b9c2cc",rough:.4,metal:.9,scale:2},floor:{proc:"hex",base:"#1c2233",glow:"#4cc9ff"},stem:{photo:"metal2",tint:"#5a6470",rough:.4,metal:.9,scale:3},ceiling:{photo:"metal",rough:.4,metal:.8,scale:2},beam:{photo:"metal2",rough:.4,metal:.9,scale:2},pitfloor:{photo:"metal2",tint:"#0a0c14",rough:.5,scale:1},block:{color:"#cfd8e4",edge:"#24476a",glow:"#4cc9ff"},special:{color:"#ffb84c",edge:"#4a2c06"},fragile:{color:"#ff6a5a",edge:"#4a120a"},trim:"#4cc9ff",lamp:"#d8f2ff",cornice:"#8a96a4"},keep:{name:"Castle",base:"w_ruins",liquid:"lava",roof:!1,ramp:{photo:"paving",tint:"#efe4d4",rough:.85,scale:1.5},wall:{photo:"bricks",tint:"#d6c4b2",rough:.95,scale:1.5},pillar:{photo:"paving",tint:"#bdb1a4",rough:.95,scale:1},floor:{photo:"paving",tint:"#dcd0c0",rough:.9,scale:1.5},stem:{photo:"rock",tint:"#8f8076",rough:1,scale:2},ceiling:{photo:"wood",tint:"#a8805e",rough:.85,scale:2},beam:{photo:"wood",tint:"#6e4c32",rough:.85,scale:2},pitfloor:{photo:"rock",tint:"#3a2a22",rough:1,scale:1},block:{color:"#e2a24e",edge:"#4a2a10"},special:{color:"#3a9cff",edge:"#0b2246"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#ffb347",lamp:"#ffd08a",cornice:"#8a7a6a"},mine:{name:"Mine Shaft",base:"w_canyon",liquid:"water",roof:!1,ramp:{photo:"planks",tint:"#e2b07c",rough:.8,scale:1},wall:{photo:"planks",tint:"#b8875a",rough:.85,scale:1},pillar:{photo:"wood",tint:"#7a5232",rough:.85,scale:1},floor:{photo:"rock",tint:"#b8a38c",rough:.95,scale:1.5},stem:{photo:"wood",tint:"#6a4a30",rough:.85,scale:1},ceiling:{photo:"planks",tint:"#a0764e",rough:.85,scale:1},beam:{photo:"wood",tint:"#5a3c26",rough:.85,scale:1},pitfloor:{photo:"rock",tint:"#3e342c",rough:1,scale:1},block:{color:"#d8b07a",edge:"#3a2410"},special:{color:"#ffcf3a",edge:"#4a3600"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#ffb040",lamp:"#ffd890",cornice:"#5a3e28"},dojo:{name:"Dojo",base:"w_sakura",liquid:"water",roof:!1,ramp:{photo:"planks",tint:"#f2d6ae",rough:.75,scale:1},wall:{photo:"plaster",tint:"#f6efe2",rough:.8,scale:1},pillar:{photo:"wood",tint:"#8a5634",rough:.8,scale:1},floor:{photo:"planks",tint:"#e8c79c",rough:.75,scale:1},stem:{photo:"wood",tint:"#5a3420",rough:.85,scale:1},ceiling:{photo:"planks",tint:"#d9b48a",rough:.8,scale:1},beam:{photo:"wood",tint:"#5a3420",rough:.85,scale:1},pitfloor:{photo:"rock",tint:"#4a5a6a",rough:1,scale:1},block:{color:"#f4e8d6",edge:"#9a2a2a"},special:{color:"#ff5fa8",edge:"#4a0b2a"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#ff6a8a",lamp:"#ffe6d0",cornice:"#6a3a24"},icecave:{name:"Ice Cave",base:"w_frost",liquid:"water",roof:!1,ramp:{photo:"ice",tint:"#bfe6ff",rough:.2,scale:1},wall:{photo:"ice",tint:"#d6f0ff",rough:.25,metal:.1,scale:1},pillar:{photo:"snow",tint:"#ffffff",rough:.8,scale:1},floor:{photo:"snow",tint:"#f6fbff",rough:.85,scale:1.5},stem:{photo:"ice",tint:"#a9d4ff",rough:.3,scale:2},ceiling:{photo:"ice",tint:"#e2f4ff",rough:.3,scale:1},beam:{photo:"snow",tint:"#ffffff",rough:.8,scale:1},pitfloor:{photo:"rock",tint:"#33475a",rough:1,scale:1},block:{color:"#eaf6ff",edge:"#3d7fb8"},special:{color:"#ff8a3d",edge:"#4a1a06"},fragile:{color:"#ff7a6a",edge:"#5a1a12"},trim:"#7fd3ff",lamp:"#eaf8ff",cornice:"#a8c4d8"},aqueduct:{name:"Aqueduct",base:"w_jungle",liquid:"water",roof:!1,ramp:{photo:"marble",tint:"#ece6d6",rough:.45,scale:1.5},wall:{photo:"bricks",tint:"#c2cbb2",rough:.95,scale:1.5},pillar:{photo:"marble",tint:"#dcd6c4",rough:.5,scale:1},floor:{photo:"paving",tint:"#d2d8c2",rough:.85,scale:1.5},stem:{photo:"bricks",tint:"#9aa688",rough:.95,scale:1},ceiling:{photo:"marble",tint:"#e8e4d6",rough:.5,scale:1.5},beam:{photo:"marble",tint:"#cfc8b4",rough:.5,scale:1},pitfloor:{photo:"moss",tint:"#ffffff",rough:1,scale:1},block:{color:"#86c95e",edge:"#1f4a12"},special:{color:"#3a9cff",edge:"#0b2246"},fragile:{color:"#d9483a",edge:"#3a0b06"},trim:"#9fe06a",lamp:"#fff1c4",cornice:"#8a947a"},ruins:{base:"w_ruins",liquid:"none",roof:!1,ramp:{photo:"marble",tint:"#f6f2ea",rough:.4,scale:1.5},wall:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},pillar:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},floor:{photo:"marble",tint:"#f3efe6",rough:.45,scale:1.5},stem:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},ceiling:{photo:"marble",tint:"#f3efe6",rough:.45,scale:1.5},beam:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},pitfloor:{photo:"grass",tint:"#ffffff",rough:1,scale:8},block:{photo:"marble",tint:"#f7f3ea",rough:.4},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ffd56a",lamp:"#fff1c4",cornice:"#c9bfae",outdoor:{ground:!0,shape:"box",stem:"full",props:"ruins",gates:!0}},sakura:{base:"w_sakura",liquid:"none",roof:!1,ramp:{photo:"paving",tint:"#f9dceb",rough:.7,scale:1.5},wall:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},pillar:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},floor:{photo:"paving",tint:"#efe6f2",rough:.7,scale:1.5},stem:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},ceiling:{photo:"paving",tint:"#efe6f2",rough:.7,scale:1.5},beam:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},pitfloor:{photo:"grass",tint:"#ffffff",rough:1,scale:6},block:{photo:"paving",tint:"#f1e8f4",rough:.7},special:{color:"#ff5fa8",edge:"#4a0b2a"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff8fc7",lamp:"#ffe0f0",cornice:"#c9a6bc",outdoor:{ground:!1,shape:"hex",stem:"none",props:"sakura",clouds:!0}},tropic:{base:"w_tropic",liquid:"water",roof:!1,ramp:{photo:"planks",tint:"#e8b880",rough:.75,scale:1},wall:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},pillar:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},floor:{photo:"planks",tint:"#d6a36a",rough:.8,scale:1},stem:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},ceiling:{photo:"planks",tint:"#d6a36a",rough:.8,scale:1},beam:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},pitfloor:{photo:"sand",tint:"#ffffff",rough:1,scale:6},block:{photo:"planks",tint:"#dcae78",rough:.75},special:{color:"#2fd0c0",edge:"#063a35"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#2fd0c0",lamp:"#fff6d0",cornice:"#a07850",outdoor:{ground:!1,shape:"plank",stem:"post",props:"tropic",sea:!0}},canyon:{base:"w_canyon",liquid:"none",roof:!1,ramp:{photo:"sandtiles",tint:"#f4c896",rough:.85,scale:1.5},wall:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},pillar:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},floor:{photo:"sandtiles",tint:"#efbd8c",rough:.85,scale:1.5},stem:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},ceiling:{photo:"sandtiles",tint:"#efbd8c",rough:.85,scale:1.5},beam:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},pitfloor:{photo:"sand",tint:"#f2c89a",rough:1,scale:8},block:{photo:"sandbricks",tint:"#eaa06a",rough:.9},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff9a4a",lamp:"#ffe2b8",cornice:"#b06a3a",outdoor:{ground:!0,shape:"round",stem:"full",props:"canyon"}},frost:{base:"w_frost",liquid:"none",roof:!1,ramp:{photo:"ice",tint:"#d4f0ff",rough:.2,scale:1},wall:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},pillar:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},floor:{photo:"snow",tint:"#ffffff",rough:.8,scale:1.5},stem:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},ceiling:{photo:"snow",tint:"#ffffff",rough:.8,scale:1.5},beam:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},pitfloor:{photo:"snow",tint:"#ffffff",rough:1,scale:6},block:{photo:"ice",tint:"#e3f6ff",rough:.15},special:{color:"#ff8a3d",edge:"#4a1a06"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#7fd3ff",lamp:"#eaf8ff",cornice:"#a8c4d8",outdoor:{ground:!0,shape:"box",stem:"full",props:"frost",gates:!0}},toys:{base:"w_toys",liquid:"none",roof:!1,ramp:{photo:"tiles",tint:"#8fd6ff",rough:.45,scale:2},wall:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},pillar:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},floor:{photo:"tiles",tint:"#ffffff",rough:.5,scale:2},stem:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},ceiling:{photo:"tiles",tint:"#ffffff",rough:.5,scale:2},beam:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},pitfloor:{photo:"grass",tint:"#c8ff9a",rough:1,scale:8},block:{color:"#ff5b3d",edge:"#7a1a0a"},special:{color:"#3dbbff",edge:"#0b3a5a"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ffcc33",lamp:"#fff6d0",cornice:"#ffb84a",outdoor:{ground:!0,shape:"box",stem:"full",props:"toys",clouds:!0}},volcano:{base:"w_volcano",liquid:"lava",roof:!1,ramp:{photo:"rock",tint:"#8a6a60",rough:.9,scale:1.5},wall:{photo:"rock",tint:"#3e3433",rough:1,scale:1},pillar:{photo:"rock",tint:"#3e3433",rough:1,scale:1},floor:{photo:"rock",tint:"#6a5652",rough:.95,scale:1.5},stem:{photo:"rock",tint:"#3e3433",rough:1,scale:1},ceiling:{photo:"rock",tint:"#6a5652",rough:.95,scale:1.5},beam:{photo:"rock",tint:"#3e3433",rough:1,scale:1},pitfloor:{photo:"rock",tint:"#2a2222",rough:1,scale:6},block:{photo:"rock",tint:"#4f4442",rough:.9},special:{color:"#ffb02e",edge:"#4a2a00"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff7a2a",lamp:"#ffb070",cornice:"#5a3a30",outdoor:{ground:!1,shape:"hex",stem:"full",props:"volcano",sea:!0}},jungle:{base:"w_jungle",liquid:"none",roof:!1,ramp:{photo:"marble",tint:"#e8e4d2",rough:.45,scale:1.5},wall:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},pillar:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},floor:{photo:"moss",tint:"#ffffff",rough:.9,scale:1.5},stem:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},ceiling:{photo:"moss",tint:"#ffffff",rough:.9,scale:1.5},beam:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},pitfloor:{photo:"moss",tint:"#ffffff",rough:1,scale:6},block:{photo:"bricks",tint:"#b7c49e",rough:.85},special:{color:"#ffcf3a",edge:"#4a3600"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#8fdc5a",lamp:"#fff1c4",cornice:"#6f7a5a",outdoor:{ground:!0,shape:"box",stem:"full",props:"jungle",gates:!0}}},$o=1.12,Ft=32,fi=176,jn=116,Aa=16,hi=320,En=[[0,-1],[-1,0],[0,1],[1,0]],Ca=[[1,0],[0,-1],[-1,0],[0,1]];class Xc{constructor(t){this.def=t,this.rng=new Zs(t.seed||1),this.h=0,this.origin=[0,0],this.y=0,this.blocks=[],this.solids=[],this.decor=[],this.liquids=[],this.lamps=[],this.signs=[],this.arrows=[],this.ladders=[],this.coins=[],this.targets=[],this.cores=[],this.boosters=[],this.pads=[],this.ramps=[],this.tips=[],this.path=[],this.checkpoints=[],this.killBelow=[],this.zones={start:null,end:null},this.stageNo=0,this.prevExitDoor=!1,this.coinEvery=t.coinEvery||2,this.coinCounter=0,this.spaces=[],this.st=Le[t.style]||null,this.out=this.st&&this.st.outdoor||null,this.props=[],this.floors=[0]}dress(t,e,{exit:i="front",sideDoor:n=null}={}){const a=this.out,r=kp[a.props]||{},o=this.rng,c=t/2;this.floors.push(this.y);const l=(f,d,p,v={})=>this.props.push({type:f,pos:this.w(d,0,p),ry:o.float(0,Math.PI*2),...v}),h=f=>{const d=f.reduce((v,g)=>v+g[1],0);let p=o.float(0,d);for(const v of f)if((p-=v[1])<=0)return v;return f[0]};if(r.row)for(let f=90;f<e-40;f+=r.rowEvery)for(const d of[-1,1]){if(n===d&&Math.abs(f-e/2)<300)continue;const p=r.row(o);p&&l(p,d*(c+80),f,{ground:!0,reach:this.y+(p==="torch"?0:250),ry:0,s:1})}const u=Math.max(2,Math.round(e/150));for(const f of[-1,1])for(let d=0;d<u;d++){const[p,,v,g]=h(r.scatter||[["bush",1,[1,1]]]),m=f*(c+o.float(r.islands?280:170,r.islands?820:720)),x=o.float(-60,e+60),y=o.float(v[0],v[1]),b=g?o.pick(g):void 0,A=p==="rock"||p==="crystal",w={s:y,color:b,optional:d%2===1};if(A&&(w.sx=o.float(.8,1.3),w.sy=o.float(.6,1.1),w.sz=o.float(.8,1.3)),r.islands){const S=r.sea||a.sea?null:o.float(-300,-40),C=o.float(140,260),M={type:"island",pos:this.w(m,S!=null?S:0,x),s:C,sy:.9,ry:o.float(0,6.28),color:r.islandTint,optional:w.optional};S==null&&(M.sea=!0),this.props.push(M),this.props.push({type:p,pos:this.w(m,S!=null?S:0,x),ry:o.float(0,6.28),...w,sea:S==null,seaLift:4})}else l(p,m,x,{...w,ground:!!a.ground,sea:!a.ground&&!!a.sea,seaLift:A?0:6})}for(const[f,d,p]of r.far||[])for(const v of[-1,1]){if(!o.chance(.6))continue;const m={s:o.float(d[0],d[1]),color:p?o.pick(p):void 0,optional:!0};f==="rock"&&(m.sx=o.float(.9,1.6),m.sy=o.float(.7,1.4),m.sz=o.float(.9,1.6)),l(f,v*(c+o.float(900,1700)),o.float(0,e),{...m,ground:!!a.ground,sea:!a.ground&&!!a.sea,far:!0})}if(a.clouds||r.clouds){const f=a.clouds&&!a.ground;for(let d=0;d<3;d++){const p=o.float(160,380);this.props.push({type:"cloud",pos:this.w(o.sign()*(c+o.float(300,1500)),f?o.float(-900,-380):o.float(700,1300),o.float(0,e)),s:p,sy:.6,ry:o.float(0,6.28),far:!0,optional:!0})}}if(a.gates&&i==="front"){const f=Math.min(c-60,250);for(const d of[-1,1])this.props.push({type:"column",pos:this.w(d*f,0,e-30),s:1,ry:0,ground:!0,reach:this.y+hi+8,gate:!0});this.deco(-f-50,hi,e-60,f+50,hi+46,e,"pillar")}}w(t,e,i){const n=En[this.h],a=Ca[this.h];return[this.origin[0]+a[0]*t+n[0]*i,this.y+e,this.origin[1]+a[1]*t+n[1]*i]}box(t,e,i,n,a,r){const o=this.w(t,e,i),c=this.w(n,a,r);return{min:[Math.min(o[0],c[0]),Math.min(o[1],c[1]),Math.min(o[2],c[2])],max:[Math.max(o[0],c[0]),Math.max(o[1],c[1]),Math.max(o[2],c[2])]}}solid(t,e,i,n,a,r,o,c={}){const l=this.box(t,e,i,n,a,r);return this.solids.push({...l,mat:o,...c}),l}deco(t,e,i,n,a,r,o){const c=this.box(t,e,i,n,a,r);return this.decor.push({...c,mat:o}),c}yaw(){return this.h*Math.PI/2}walls(t,e,{H:i=448,bottom:n=-fi,exit:a="front",roof:r=!1,lampEvery:o=384,entryOpen:c=this.prevExitDoor,sideDoor:l=null,doorY:h=0}={}){if(this.out){this.dress(t,e,{exit:a,sideDoor:l});return}const u=i,f=t/2,d=Math.min(t-96,384),p=c?0:-Ft;for(const g of[-1,1]){const m=g<0?-f-Ft:f,x=g<0?-f:f+Ft,y=a==="front"?e:e+Ft;if(l===g){const b=e/2,A=b-d/2,w=b+d/2;this.solid(m,n,p,x,u,A,"wall"),this.solid(m,n,w,x,u,y,"wall"),this.solid(m,hi,A,x,u,w,"wall"),this.doorFrame("side",g,f,A,w)}else this.solid(m,n,p,x,u,y,"wall")}if(!c)this.solid(-f-Ft,n,-Ft,f+Ft,u,0,"wall");else if(this.prevWidth&&t>this.prevWidth+1){const g=this.prevWidth/2+Ft;this.solid(-f-Ft,n,-Ft,-g,u,0,"wall"),this.solid(g,n,-Ft,f+Ft,u,0,"wall")}a==="front"?(this.solid(-f-Ft,n,e,-d/2,u,e+Ft,"wall"),this.solid(d/2,n,e,f+Ft,u,e+Ft,"wall"),this.solid(-d/2,h+hi,e,d/2,u,e+Ft,"wall"),this.doorFrame("front",0,0,-d/2,d/2,e,h)):this.solid(-f-Ft,n,e,f+Ft,u,e+Ft,"wall");const v=Math.max(1,Math.floor(e/o));for(let g=0;g<=v;g++){const m=Math.min(e-24,Math.max(24,g*e/v));for(const x of[-1,1]){if(l===x&&Math.abs(m-e/2)<d/2+40)continue;const y=x*f;this.solid(y-x*18,n,m-22,y,u,m+22,"pillar");const b=y-x*18;this.deco(b-x*4,196,m-10,b,236,m+10,"lamp"),this.lamps.push({pos:this.w(b-x*6,216,m),normal:this.dirLocal(-x,0)})}}for(const g of[-1,1]){const m=g*f;this.deco(m-g*3,6,p+Ft,m,10,(a==="front"?e:e+Ft)-Ft,"trim"),this.deco(m-g*14,u-18,p,m,u,a==="front"?e:e+Ft,"cornice")}if(this.prevWidth=l?e:t,r){this.solid(-f-Ft,u,p,f+Ft,u+24,e+Ft,"ceiling");for(let g=160;g<e-80;g+=320)this.solid(-f,u-36,g-16,f,u,g+16,"beam"),g+160<e&&this.deco(-f*.5,u-2,g+100,f*.5,u,g+220,"panel")}}dirLocal(t,e){const i=En[this.h],n=Ca[this.h];return[n[0]*t+i[0]*e,0,n[1]*t+i[1]*e]}doorFrame(t,e,i,n,a,r,o=0){if(t==="front")this.deco(n-10,o,r-3,n,o+hi,r+Ft+3,"trim"),this.deco(a,o,r-3,a+10,o+hi,r+Ft+3,"trim"),this.deco(n-10,o+hi,r-3,a+10,o+hi+10,r+Ft+3,"trim");else{const c=e<0?-i-Ft-3:i-3,l=e<0?-i+3:i+Ft+3;this.deco(c,0,n-10,l,hi,n,"trim"),this.deco(c,0,a,l,hi,a+10,"trim"),this.deco(c,hi,n-10,l,hi+10,a+10,"trim")}}platform(t,e,i,n,a,r="floor"){var l;const o=this.box(t,a-(a- -fi),e,i,a,n);o.min[1]=this.y+((l=this.pitBottom)!=null?l:Math.min(0,a)-fi),o.max[1]=this.y+a;const c={min:o.min,max:o.max,kind:"solid",mat:r,platform:!0};return this.blocks.push(c),c}pathPoint(t){this.path.push([(t.min[0]+t.max[0])/2,t.max[1],(t.min[2]+t.max[2])/2])}start({W:t=640,L:e=520,roof:i=!1,H:n=448}={}){this.walls(t,e,{exit:"front",roof:i,H:n,entryOpen:!1});const a=this.platform(-t/2,0,t/2,e,0,"floor");this.pathPoint(a),this.zones.start={min:a.min.slice(),max:[a.max[0],a.max[1]+220,a.max[2]]},this.zones.start.min[1]=a.max[1];const r=this.w(0,1,e*.3);this.spawn={pos:r,yaw:this.yaw()},this.checkpoints.push({index:0,...this.zones.start,spawn:r,yaw:this.yaw(),section:0}),this.killBelow.push(this.y-jn+4),this.signs.push({pos:this.w(0,hi+70,e-2),normal:this.dirLocal(0,-1),text:"STAGE 1",size:300}),this.arrows.push({pos:this.w(0,.6,e*.62),dir:this.dirLocal(0,1),size:120}),this.out||this.signs.push({pos:this.w(-t/2+2,220,e*.45),normal:this.dirLocal(1,0),text:this.def.name.toUpperCase(),size:Math.min(420,e*.8),small:!0}),this.advance(e)}advance(t){const e=En[this.h];this.origin=[this.origin[0]+e[0]*(t+Ft),this.origin[1]+e[1]*(t+Ft)],this.prevExitDoor=!0;const i=En[this.h],n=Ca[this.h],a=this.origin[0]-i[0]*Ft,r=this.origin[1]-i[1]*Ft,o=[a-n[0]*192,r-n[1]*192],c=[a+n[0]*192+i[0]*Ft,r+n[1]*192+i[1]*Ft];this.solids.push({min:[Math.min(o[0],c[0]),this.y-fi,Math.min(o[1],c[1])],max:[Math.max(o[0],c[0]),this.y,Math.max(o[1],c[1])],mat:"floor"})}stage(t,e){const{W:i=640,roof:n=!1,H:a=n?400:448,E:r=320,X:o=288,liquid:c=null}=t;let l=this.pendingTurn||null;this.pendingTurn=null,!l&&this.def.autoTurn!==!1&&this.def.id!=="tutorial"&&this.stageNo>=1&&(l={dir:this.lastTurnDir==="left"?"right":"left",opts:{}}),this.stageNo++;const h=new Dp(this,r);if(e(h),this.def.flow!==!1&&this.def.id!=="tutorial"&&this.stageNo>1&&h.tail!==0&&!h.surfEnd){const x=this.stageNo%3;x===2?h.pad({D:205,size:152,rise:150,landD:245,land:200}):x===0&&h.y>=3*46?h.drop(3,{D:210,size:132,fall:46,amp:55}):x===1?h.boost({D:200,size:150,gapD:430,land:230}):h.stairs(3,{D:200,size:132,rise:30,amp:50})}const u=h.z+(h.tail?Math.max(120,h.tail-70):0)+o;let f=Math.min(0,h.y);for(const x of h.items)x.type==="block"&&!x.noPath&&(f=Math.min(f,x.y));this.pitBottom=f-fi;for(const x of h.items)if(x.type==="ramp"){this.out||Od(x.pts,Math.max(this.pitBottom,Math.min(x.pts.L0[1],x.pts.L1[1])-520));for(const y of["L0","R0","L1","R1"])h.maxX=Math.max(h.maxX,Math.abs(x.pts[y][0]))}const d=Math.max(i,h.maxX*2+160);l&&this.layTurn(l,d),this.lastWidth=d;const p=h.y,v=this.platform(-d/2,0,d/2,r,0,"floor");if(this.pathPoint(v),this.stageNo>1||this.checkpoints.length===0){const x=this.w(0,1,r*.35),y=this.checkpoints.length;this.checkpoints.push({index:y,min:[v.min[0],v.max[1],v.min[2]],max:[v.max[0],v.max[1]+220,v.max[2]],spawn:x,yaw:this.yaw(),section:y}),this.killBelow.push(this.y+f-jn+4)}else if(this.killBelow.length){const x=this.killBelow.length-1;this.killBelow[x]=Math.min(this.killBelow[x],this.y+f-jn+4)}this.arrows.push({pos:this.w(0,.6,r*.6),dir:this.dirLocal(0,1),size:110});const g=this.stageNo%2?1:-1;if(this.targets.push(this.w(g*(d/2-90),96,r*.55)),this.stageNo%2===0&&this.targets.push(this.w(-g*(d/2-90),130,r*.3)),!this.out){this.signs.push({pos:this.w(-d/2+2,230,r*.5),normal:this.dirLocal(1,0),text:String(this.stageNo),size:260,big:!0}),this.solids.push({...this.box(-d/2,f-fi-24,r,d/2,f-fi,u-o),mat:"pitfloor"});const x=this.box(-d/2,f-jn,r,d/2,f-jn,u-o);this.liquids.push({min:x.min,max:x.max,type:c||this.def.liquid||"water"})}this.deco(-d/2,-10,r-1,d/2,0,r+1,"hazard"),this.deco(-d/2,p-10,u-o-1,d/2,p,u-o+1,"hazard");for(const x of h.items)this.emit(x,u-o);const m=this.platform(-d/2,u-o,d/2,u,p,"floor");return this.pathPoint(m),h.coinsOnExit&&this.coins.push(this.w(0,p+50,u-o/2)),this.walls(d,u,{exit:t.exit||"front",roof:n,H:Math.max(a,p+400,h.top+260),doorY:p,bottom:f-fi}),this.pitBottom=null,this.lastExitSign={pos:this.w(0,p+hi+70,u-2),normal:this.dirLocal(0,-1),text:`STAGE ${this.stageNo+1}`,size:300},this.signs.push(this.lastExitSign),this.y+=p,this.advanceFrom(u,p),this}advanceFrom(t,e){this.y-=0;const i=En[this.h];this.origin=[this.origin[0]+i[0]*(t+Ft),this.origin[1]+i[1]*(t+Ft)],this.prevExitDoor=!0;const n=Ca[this.h],a=this.origin[0]-i[0]*Ft,r=this.origin[1]-i[1]*Ft,o=[a-n[0]*192,r-n[1]*192],c=[a+n[0]*192+i[0]*Ft,r+n[1]*192+i[1]*Ft];this.solids.push({min:[Math.min(o[0],c[0]),this.y-fi,Math.min(o[1],c[1])],max:[Math.max(o[0],c[0]),this.y,Math.max(o[1],c[1])],mat:"floor"})}emit(t,e){var i;if(t.type==="block"){const n=t.sx/2,a=t.sz/2,r=this.box(t.x-n,t.y-Aa,t.z-a,t.x+n,t.y,t.z+a),o=t.kind||"solid",c={min:r.min,max:r.max,kind:o,mat:t.mat||(o==="fragile"?"fragile":o==="ice"?"ice":"block"),cap:!0};t.landing&&(c.landing=!0);const l=this.out,h=l&&(l.shape==="hex"||l.shape==="round")&&Math.abs(t.sx-t.sz)<1&&!t.booster&&!t.pad&&o!=="fragile";if(h&&(c.shape=l.shape),this.blocks.push(c),t.noPath||this.pathPoint(c),o!=="fragile"&&!t.noStem){const u=Math.min((i=this.pitBottom)!=null?i:-fi,t.y-Aa-8);if(l){if(l.stem==="full")if(h)c.stemTo=this.y+u;else{const f=Math.min(10,n*.25,a*.25);this.solids.push({...this.box(t.x-n+f,u,t.z-a+f,t.x+n-f,t.y-Aa,t.z+a-f),mat:"stem",stem:!0})}else if(l.stem==="post")for(const f of[-1,1]){const d=t.x+f*n*.6;this.solids.push({...this.box(d-8,u,t.z-8,d+8,t.y-Aa,t.z+8),mat:"stem",stem:!0})}}else{const f=Math.min(10,n*.25,a*.25);this.solids.push({...this.box(t.x-n+f,u,t.z-a+f,t.x+n-f,t.y-Aa,t.z+a-f),mat:"stem"})}}if(t.coin&&this.coins.push(this.w(t.coin[0],t.coin[1],t.coin[2])),t.core&&this.cores.push(this.w(t.x,t.y+48,t.z)),t.booster){const u=this.w(t.x,t.y,t.z),f=this.dirLocal(0,1);this.boosters.push({min:[u[0]-n,u[1],u[2]-a].map((v,g)=>v),max:[u[0]+n,u[1]+40,u[2]+a],dir:f,power:t.booster,pos:u});const d=this.boosters[this.boosters.length-1],p=this.box(t.x-n,t.y,t.z-a,t.x+n,t.y+40,t.z+a);d.min=p.min,d.max=p.max}if(t.pad){const u=this.w(t.x,t.y,t.z),f=this.box(t.x-n,t.y,t.z-a,t.x+n,t.y+30,t.z+a);this.pads.push({min:f.min,max:f.max,power:t.pad,pos:u})}}else if(t.type==="wallblock"){const n=t.y0===-fi&&this.pitBottom!=null?this.pitBottom:t.y0;this.solids.push({...this.box(t.x0,n,t.z0,t.x1,t.y1,t.z1),mat:t.mat||"pillar"})}else if(t.type==="ramp"){const n={};for(const a of["L0","R0","T0","L1","R1","T1"])n[a]=this.w(t.pts[a][0],t.pts[a][1],t.pts[a][2]);if(this.ramps.push({pts:n,dir:this.dirLocal(0,1),rideDist:t.K}),t.entry){const a=this.w(t.entry[0],t.entry[1],t.entry[2]);a.ramp=this.ramps.length-1,this.path.push(a)}}else if(t.type==="coin")this.coins.push(this.w(t.pos[0],t.pos[1],t.pos[2]));else if(t.type==="ladder"){const n=this.box(t.x-t.w/2,t.y0,t.z-8,t.x+t.w/2,t.y1,t.z+8);this.ladders.push({min:n.min,max:n.max,normal:this.dirLocal(0,-1),top:this.y+t.y1})}else if(t.type==="tip"){const n=this.box(-400,-40,t.z0,400,260,t.z1);this.tips.push({text:t.text,touch:t.touch,min:n.min,max:n.max})}}turn(t="left",e={}){this.pendingTurn={dir:t,opts:e},this.lastTurnDir=t}layTurn(t,e){const i=Math.max(t.opts.S||896,(this.lastWidth||0)+96,e+96);this.cornerRoom(t.dir,{...t.opts,S:i})}cornerRoom(t="left",{S:e=896,roof:i=!1}={}){this.lastTurnDir=t,this.turnedSinceStage=!0;const n=t==="left"?-1:1;this.walls(e,e,{exit:"side",sideDoor:n,roof:i});const a=this.platform(-e/2,0,e/2,e,0,"floor");this.pathPoint(a),this.arrows.push({pos:this.w(n*e*.18,.6,e*.5),dir:this.dirLocal(n,0),size:120});const r=Ca[this.h],o=En[this.h],c=this.origin[0]+o[0]*(e/2)+r[0]*n*(e/2+Ft/2),l=this.origin[1]+o[1]*(e/2)+r[1]*n*(e/2+Ft/2),h=Math.abs(r[0])>.5?Ft/2:192,u=Math.abs(r[0])>.5?192:Ft/2;this.solids.push({min:[c-h,this.y-fi,l-u],max:[c+h,this.y,l+u],mat:"floor"});const f=this.origin[0]+o[0]*(e/2)+r[0]*n*(e/2+Ft),d=this.origin[1]+o[1]*(e/2)+r[1]*n*(e/2+Ft);this.origin=[f,d],this.h=(this.h+(n<0?1:3))%4,this.prevExitDoor=!0}finish({W:t=704,L:e=640,roof:i=!1}={}){if(this.pendingTurn){const a=this.pendingTurn;this.pendingTurn=null,this.layTurn(a,t)}this.lastExitSign&&(this.lastExitSign.text="FINISH",this.lastExitSign.gold=!0),this.walls(t,e,{exit:"none",roof:i,H:520});const n=this.platform(-t/2,0,t/2,e,0,"finish");this.pathPoint(n),this.zones.end={min:[n.min[0],n.max[1],n.min[2]],max:[n.max[0],n.max[1]+240,n.max[2]]},this.signs.push({pos:this.w(0,300,e-2),normal:this.dirLocal(0,-1),text:"FINISH",size:420,gold:!0}),this.finishCenter=this.w(0,0,e/2)}build(){this.out&&this.finishOutdoor();const t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(const n of[...this.blocks,...this.solids])if(!n.ground)for(let a=0;a<3;a++)t[a]=Math.min(t[a],n.min[a]),e[a]=Math.max(e[a],n.max[a]);let i=0;for(let n=1;n<this.path.length;n++){const a=this.path[n-1],r=this.path[n];i+=Math.hypot(r[0]-a[0],r[2]-a[2])}return{arch:!0,blocks:this.blocks,solids:this.solids,decor:this.decor,liquids:this.liquids,lamps:this.lamps,props:this.props,outdoor:!!this.out,signs:this.signs,arrows:this.arrows,ladders:this.ladders,ramps:this.ramps,checkpoints:this.checkpoints,coins:this.coins,cores:this.cores,targets:this.targets,boosters:this.boosters,pads:this.pads,tips:this.tips,path:this.path,zones:this.zones,spawn:this.spawn,failY:t[1]-200,killBelow:this.killBelow,bounds:{min:t,max:e},length:i}}}Xc.prototype.finishOutdoor=function(){const s=this.out,t=Math.min(...this.floors,...this.blocks.filter(h=>h.cap).map(h=>h.max[1]-40)),e=t-fi,i=t-jn,n=s.ground?e:s.sea?i-40:null;for(const h of this.solids)h.stem&&n!=null&&(h.min[1]=n);for(const h of this.blocks){if(h.platform&&s.stem==="post"){h.min[1]=h.max[1]-36;const u=h.max[0]-h.min[0],f=h.max[2]-h.min[2];for(let d=0;d<=2;d++)for(let p=0;p<=2;p++){if(d===1&&p===1)continue;const v=h.min[0]+24+(u-48)*d/2,g=h.min[2]+24+(f-48)*p/2;this.solids.push({min:[v-10,i-40,g-10],max:[v+10,h.min[1],g+10],mat:"stem",stem:!0})}}else h.platform&&n!=null&&(h.min[1]=n);h.stemTo!=null&&(h.stemTo=n!=null?n:h.stemTo)}if(n!=null)for(const h of this.ramps){const u=["0","1"].map(f=>(h.pts["T"+f][1]-n)/(h.pts["T"+f][1]-h.pts["L"+f][1]));Math.min(...u)>1&&Math.max(...u)<2.4&&Od(h.pts,n)}const a=this.path,r=(h,u,f)=>{for(let d=1;d<a.length;d++){const p=a[d-1],v=a[d],g=v[0]-p[0],m=v[2]-p[2],x=g*g+m*m||1,y=Math.max(0,Math.min(1,((h-p[0])*g+(u-p[2])*m)/x));if(Math.hypot(h-(p[0]+g*y),u-(p[2]+m*y))<f)return!0}return!1};this.props=this.props.filter(h=>{if(h.gate)return!0;const u=h.type==="cloud"?0:h.far?520:h.type==="column"||h.type==="columnBroken"||h.type==="torch"?170:300;return!u||!r(h.pos[0],h.pos[2],u)});for(const h of this.props)h.ground?h.pos[1]=e:h.sea&&(h.pos[1]=i+(h.seaLift||0)),h.reach!=null&&(h.s=Math.max(.7,(h.reach-h.pos[1])/420));const o=[1/0,1/0],c=[-1/0,-1/0];for(const h of[...this.blocks,...this.solids])o[0]=Math.min(o[0],h.min[0]),o[1]=Math.min(o[1],h.min[2]),c[0]=Math.max(c[0],h.max[0]),c[1]=Math.max(c[1],h.max[2]);const l=2400;s.ground&&this.solids.push({min:[o[0]-l,e-40,o[1]-l],max:[c[0]+l,e,c[1]+l],mat:"pitfloor",ground:!0}),s.sea&&this.liquids.push({min:[o[0]-l*2,i,o[1]-l*2],max:[c[0]+l*2,i,c[1]+l*2],type:this.st.liquid||"water"})};const kp={ruins:{row:s=>s.chance(.2)?"columnBroken":"column",rowEvery:300,scatter:[["palm",3,[.85,1.25]],["cypress",3,[.85,1.25]],["bush",2,[.8,1.4],["#5fa94a","#6fb85a"]],["columnBroken",1,[.9,1.1]]],far:[["cypress",[1.3,1.7]],["rock",[140,260],["#d8d0c0"]]]},sakura:{islands:!0,islandTint:"#86cf6e",scatter:[["cherry",5,[.8,1.25],["#ffa6cf","#ffc2dd","#ff8fbf","#ffb8d8"]],["bush",1,[.8,1.2],["#86cf6e"]]]},tropic:{islands:!0,sea:!0,islandTint:"#f2d9a0",scatter:[["palm",5,[.85,1.3]],["bush",1,[.7,1.1],["#4caf50"]],["rock",1,[40,90],["#9a8f86"]]]},canyon:{scatter:[["cactus",4,[.8,1.3]],["rock",4,[50,150],["#c4643a","#b0552e","#d9874f"]],["bush",1,[.6,1],["#b9a060"]]],far:[["rock",[280,560],["#b85a32","#c96a3a"]]]},frost:{scatter:[["pineSnow",6,[.85,1.35]],["rock",2,[50,120],["#a8b8c8"]],["crystal",1,[40,80],["#9fe0ff"]]],far:[["pineSnow",[1.5,2.1]],["rock",[260,460],["#c8d6e4"]]]},toys:{scatter:[["lolly",5,[.8,1.3],["#ff5b3d","#ffcc33","#3dbbff","#7ad84a","#c86bff","#ff7ab8"]],["bush",2,[.8,1.3],["#5fd34a","#7ae05a"]]],clouds:!0},volcano:{scatter:[["rock",4,[60,160],["#3a302e","#2e2624","#4a3a36"]],["crystal",2,[40,90],["#ff8a3a","#ffb02e"]],["torch",2,[.9,1.1]]],far:[["rock",[300,600],["#2a2220","#352a28"]]]},jungle:{row:s=>s.chance(.45)?"torch":null,rowEvery:380,scatter:[["palm",3,[.85,1.25]],["fern",3,[.9,1.5]],["bush",2,[.9,1.6],["#3f8f3a","#2f7a33","#4fa043"]],["cypress",1,[.9,1.2]]],far:[["palm",[1.3,1.6]]]}};class Dp{constructor(t,e){this.c=t,this.items=[],this.z=e,this.x=0,this.y=0,this.maxX=0,this.tail=200,this.count=0,this.first=!0,this.top=0,this.lastSz=120}place(t,e,i,n={}){e*=$o,this.wasAfterRail=!!this.afterRail,this.afterRail&&(i=Math.max(i,150),this.afterRail=!1);const a=e*.6;!this.first&&Math.abs(t-this.x)>a&&(t=this.x+Math.sign(t-this.x)*a);const r=t-this.x,o=this.x,c=this.z,l=this.y-(n.rise||0);let h;this.first?(h=Math.max(i/2+100,e-100),this.first=!1):h=Math.sqrt(Math.max(e*e-r*r,(e*.45)**2)),this.z+=h;const u=this.c.out&&this.c.out.shape==="plank"&&!n.sx&&!n.booster&&!n.pad&&!this.wasAfterRail,f=n.sx||(u?i*1.7:i),d=n.sz||(u?Math.max(i*.7,76):i),p={type:"block",x:t,y:this.y,z:this.z,sx:f,sz:d,...n};return delete p.rise,this.count++,p.coin===void 0&&this.c.coinEvery&&this.count%this.c.coinEvery===0&&(p.coin=[(o+t)/2,Math.max(l,this.y)+62,(c+this.z)/2]),this.items.push(p),this.maxX=Math.max(this.maxX,Math.abs(t)+f/2),this.x=t,this.tail=e,this.lastSz=d,this.top=Math.max(this.top,this.y),p}ramp(t,e,i){return Array.isArray(t)?t[0]+(t[1]-t[0])*(i>1?e/(i-1):0):t}line(t,{D:e=190,size:i=120,x:n=0,kind:a}={}){for(let r=0;r<t;r++)this.place(n,this.ramp(e,r,t),i,{kind:a});return this}zig(t,{D:e=190,size:i=112,amp:n=70,kind:a}={}){for(let r=0;r<t;r++){const o=this.ramp(e,r,t);this.place((r%2?1:-1)*Math.min(n,o*.28),o,i,{kind:a})}return this}wave(t,{D:e=190,size:i=112,amp:n=150,period:a=8,phase:r=0,kind:o}={}){for(let c=0;c<t;c++)this.place(Math.round(Math.sin(c/a*Math.PI*2+r)*n),this.ramp(e,c,t),i,{kind:o});return this}diag(t,{D:e=190,size:i=112,from:n=-160,to:a=160,kind:r}={}){for(let o=0;o<t;o++)this.place(n+(a-n)*(t>1?o/(t-1):0),this.ramp(e,o,t),i,{kind:r});return this}stairs(t,{D:e=180,size:i=120,rise:n=26,x:a=0,amp:r=0}={}){for(let o=0;o<t;o++)this.y+=n,this.place(a+(r?o%2?r:-r:0),e,i,{rise:n});return this}drop(t,{D:e=200,size:i=120,fall:n=28,x:a=0,amp:r=0}={}){for(let o=0;o<t;o++)this.y-=n,this.place(a+(r?o%2?r:-r:0),e,i,{rise:-n});return this}pairs(t,{D:e=200,size:i=100,gapX:n=240,kind:a}={}){for(let r=0;r<t;r++){const o=this.ramp(e,r,t),c=this.x;this.x=-n/2+(c+n/2),this.place(-n/2,o,i,{kind:a});const l={...this.items[this.items.length-1],x:n/2,noPath:!0,coin:null};this.items.push(l),this.maxX=Math.max(this.maxX,n/2+i/2)}return this}rail(t=448,{D:e=200,width:i=44,x:n=0}={}){i=Math.max(i,64);const a=this.place(n,e+t/2-70,i,{sx:i,sz:t});return this.z+=t/2-100,a.z=this.z-(t/2-100),this.tail=220,this.afterRail=!0,this}gap({D:t=320,size:e=176,x:i=0}={}){return this.place(i,t,e),this.tail=230,this}sinkers(t,e={}){return this.line(t,{...e,kind:"fragile"})}sinkZig(t,e={}){return this.zig(t,{...e,kind:"fragile"})}boost({power:t=650,D:e=190,size:i=144,land:n=208,gapD:a=400,x:r=0}={}){const o=this.c.def.gravity||1;t=Math.round(a*$o/Pp(Cs.jumpImpulse*Cs.boostLift,o)*1.02);const c=this.items.length&&this.items[this.items.length-1]===this.boostLand;return this.place(r,c?Math.max(e,this.boostGap*.95):e,i,{booster:t,mat:"special"}),this.boostLand=this.place(r,a,n),this.boostGap=a,this.tail=240,this}pad({power:t=720,D:e=190,size:i=144,rise:n=200,landD:a=300,land:r=200,x:o=0}={}){return this.place(o,e,i,{pad:t,mat:"special"}),this.y+=n,this.place(o,a,r,{rise:n}),this.tail=230,this}secret({side:t=1,off:e=210,rise:i=24,size:n=72}={}){let a=this.x+t*e;return Math.abs(a)>330&&(a=this.x-t*e),a=Math.max(-330,Math.min(330,a)),this.items.push({type:"block",x:a,y:this.y+i,z:this.z+30,sx:n,sz:n,noPath:!0,core:!0,mat:"special",coin:null}),this.maxX=Math.max(this.maxX,Math.abs(a)+n/2),this}column({size:t=96,height:e=420,x:i=0,dz:n=0}={}){const a=this.z+n;return this.items.push({type:"wallblock",x0:i-t/2,y0:-fi,z0:a-t/2,x1:i+t/2,y1:e,z1:a+t/2,mat:"pillar"}),this.maxX=Math.max(this.maxX,Math.abs(i)+t/2),this}ladderUp(t=256,{D:e=170,ledge:i=176}={}){this.place(0,e,i,{sx:224,sz:i,coin:null});const n=this.z+i/2,a=220;return this.items.push({type:"wallblock",x0:-224,y0:-fi,z0:n,x1:224,y1:this.y+t,z1:n+a,mat:"pillar"}),this.items.push({type:"ladder",x:0,w:88,y0:this.y,y1:this.y+t,z:n-8}),this.y+=t,this.z=n+a-70,this.lastSz=140,this.tail=0,this}surf(t=1,e={}){const i=!!e.mega,n=!!e.transfer,{D:a=210,L:r=i?[2300,2900]:n?[1300,1600]:[1500,1850],hb:o=i?n?480:420:n?370:300,h:c=i?n?740:660:n?560:470,slope:l=i?.13:.12,curve:h=0,bend:u=.4,faces:f=null,land:d=i?420:340,landDrop:p=i?220:180}=e,v=this.c.def.gravity||1,g={lat:this.x,y:this.y,z:this.z+this.lastSz/2-24},m=f?f[0]:this.c.stageNo%2?1:-1,x=(st,Lt)=>[this.x+m*st,this.y-70+Lt,this.z+this.lastSz/2+Math.max(50,a*$o-170)],y=Array.from({length:t},(st,Lt)=>this.ramp(r,Lt,t)),b=(st,Lt,ae)=>{const q=Math.round(o*Lt),at=q*c/o;let yt=m,lt=0,Ut=x(q,at);const Ot=[],zt=[];for(let Yt=0;Yt<t;Yt++){const Z=Yt===0?.5:1,ot=(ae?-yt*st:st?(Yt%2?-1:1)*st:0)*Z,D=Lp(Ut,lt,ot,y[Yt],l,o,c,q,yt);D[0].entry=Nh(D[0].pts,yt,q,at,170),Ot.push(...D);for(let St=1;St<=3;St++){const et=D[Math.min(D.length-1,Math.floor(St/4*D.length))],Mt=Nh(et.pts,yt,q,at,0);zt.push({type:"coin",pos:[Mt[0],Mt[1]+50,Mt[2]]})}if(Yt<t-1){const St=Up(Ot,g,v);if(!St)return null;yt=f?f[Yt+1]:ae?-yt:yt,lt=Math.atan2(St.vel[0],St.vel[2]);const et=[Math.cos(lt),0,-Math.sin(lt)];Ut=[St.pos[0]+yt*et[0]*q,St.pos[1]-100+at,St.pos[2]+yt*et[2]*q]}}return{segs:Ot,extra:zt,sim:Np(Ot,g,p,v)}},A=n?[[u,.42],[u*1.15,.5],[u*.8,.5],[u*1.3,.42],[u*.6,.42]]:h?[[h,.42],[h*.75,.5],[h*.5,.42]]:[[0,.42],[0,.5]];let w=null;const S=st=>{st&&(!w||st.sim.touch.length>w.sim.touch.length)&&(w=st)};for(const[st,Lt]of A)if(S(b(st,Lt,n)),w&&w.sim.touch.length===sa.length)break;(!w||w.sim.touch.length<sa.length-1)&&S(b(0,.42,!1));const{segs:C,extra:M,sim:_}=w;for(const st of C)this.items.push(st),this.top=Math.max(this.top,st.pts.T0[1]);this.items.push(...M);const k=_.touch;this.y=Math.round(_.landY);const z=C[C.length-1].pts.T1;let L,F,B;k.length?(L=Math.max(Math.min(...k.map(st=>st[1]))-300,Math.max(...C.slice(-3).map(st=>Math.max(st.pts.T1[2],st.pts.L1[2],st.pts.R1[2])))+60),F=Math.max(...k.map(st=>st[1]))+150,B=k.reduce((st,Lt)=>st+Lt[0],0)/k.length):(L=z[2]+200,F=z[2]+700,B=z[0]),(this.c.surfStats=this.c.surfStats||[]).push(`${t}${n?"t":h?"c":""}:${k.length}/${sa.length}`);const $=Math.round(F-L),Y=(L+F)/2,G=Math.max(d/2,Math.max(...k.map(st=>Math.abs(st[0]-B)),0)+100),ct=Math.min(B-G,-160),dt=Math.max(B+G,160);return this.items.push({type:"block",x:(ct+dt)/2,y:this.y,z:Y,sx:Math.round(dt-ct),sz:$,mat:"special",landing:!0}),this.maxX=Math.max(this.maxX,Math.abs(ct),Math.abs(dt)),this.x=0,this.z=F-90,this.tail=160,this.surfEnd=!0,this.lastSz=180,this.afterRail=!1,this}tip(t,e=null,i=200){return this.items.push({type:"tip",text:t,touch:e,z0:this.z-i,z1:this.z+400}),this}}function Lp(s,t,e,i,n,a,r,o,c){const l=e?Math.max(8,Math.ceil(i/110)):1,h=i/l,u=e?Math.floor(l*.45):0,f=m=>m<=u?0:e*(m-u)/(l-u),d=[{T:s.slice(),psi:t}];for(let m=0;m<l;m++){const x=t+(f(m)+f(m+1))/2,y=d[m].T;d.push({T:[y[0]+Math.sin(x)*h,y[1]-n*h,y[2]+Math.cos(x)*h],psi:t+f(m+1)})}const p=(m,x)=>{const y=[Math.cos(m.psi),-Math.sin(m.psi)];return{T:[m.T[0],m.T[1]-x,m.T[2]],L:[m.T[0]-y[0]*a,m.T[1]-r-x,m.T[2]-y[1]*a],R:[m.T[0]+y[0]*a,m.T[1]-r-x,m.T[2]+y[1]*a]}},v=[],g=u>1?u:0;if(g){const m=p(d[0],0),x=p(d[g],0);v.push({type:"ramp",K:o,face:c,pts:{T0:m.T,L0:m.L,R0:m.R,T1:x.T,L1:x.L,R1:x.R}})}for(let m=g;m<l;m++){const x=m>0?14:0,y=d[m],b=y.psi+(d[m+1].psi-y.psi)/2,A={T:[y.T[0]-Math.sin(b)*x,y.T[1]+n*x,y.T[2]-Math.cos(b)*x],psi:y.psi},w=p(A,(m-g+1)*6),S=p(d[m+1],(m-g+1)*6);v.push({type:"ramp",K:o,face:c,pts:{T0:w.T,L0:w.L,R0:w.R,T1:S.T,L1:S.L,R1:S.R}})}return v}function Nh(s,t,e,i,n){const a=s.T1[0]-s.T0[0],r=s.T1[2]-s.T0[2],o=Math.hypot(a,r)||1,c=[a/o,r/o],l=[c[1],-c[0]],h=Math.min(1,n/o);return[s.T0[0]+a*h-t*l[0]*e,s.T0[1]+(s.T1[1]-s.T0[1])*h-i,s.T0[2]+r*h-t*l[1]*e]}function zd(s){const t=new Ld,e=i=>[i[0],i[1],-i[2]];for(const i of s){const n=i.pts;t.add(Wc({L0:e(n.L0),R0:e(n.R0),T0:e(n.T0),L1:e(n.L1),R1:e(n.R1),T1:e(n.T1)},{rideDist:i.K}))}return t}function Fd(s,t,e,i){const n=new Ud(s),a=new Id;return a.gravityScale=i,a.reset([t.lat,t.y+1,-t.z],0),a.velocity=[0,Cs.jumpImpulse,-e],{p:a,step:()=>{a.onGround||(a.yaw=Math.atan2(-a.velocity[0],-a.velocity[2]));const o=Nd(a);n.tick(a,{forward:o?o.forward:0,side:o?o.side:0,jump:!1,autoHop:!1},.01)}}}function Ip(s,t,e,i=360){const n=zd(s),a=s[s.length-1].pts,r=a.T1[0]-a.T0[0],o=a.T1[2]-a.T0[2],c=Math.hypot(r,o)||1,{p:l,step:h}=Fd(n,t,i,e);let u=-1;for(let f=0;f<6e3;f++){if(h(),l.onGround)return null;const d=l.origin[0],p=-l.origin[2],v=((d-a.T1[0])*r+(p-a.T1[2])*o)/c;if(v>0&&!l.surfing&&u<0&&(u=f),u>=0){const g=Math.hypot(l.velocity[0],l.velocity[2]);if(v>Math.max(110,g*.12))return{pos:[d,l.origin[1],p],vel:[l.velocity[0],l.velocity[1],-l.velocity[2]]}}if(l.origin[1]<a.T1[1]-3e3)return null}return null}const sa=[[285,-50],[340,50],[400,-25],[470,25],[340,-50],[400,50],[540,0]];function Up(s,t,e){const i=sa.map(([o,c])=>Ip(s,{...t,lat:t.lat+c},e,o)).filter(Boolean);if(i.length<sa.length-1)return null;const n=o=>i.reduce((c,l)=>c+o(l),0)/i.length,a=n(o=>o.vel[0]/Math.hypot(o.vel[0],o.vel[2])),r=n(o=>o.vel[2]/Math.hypot(o.vel[0],o.vel[2]));return{pos:[n(o=>o.pos[0]),Math.min(...i.map(o=>o.pos[1])),n(o=>o.pos[2])],vel:[a,0,r]}}function Np(s,t,e,i){const n=zd(s),a=s[s.length-1].pts,r=a.T1[0]-a.T0[0],o=a.T1[2]-a.T0[2],c=Math.hypot(r,o)||1,l=[];for(const[f,d]of sa){const{p,step:v}=Fd(n,{...t,lat:t.lat+d},f,i),g=[];for(let m=0;m<8e3&&(v(),!p.onGround);m++){const x=p.origin[0],y=-p.origin[2];if(((x-a.T1[0])*r+(y-a.T1[2])*o)/c>0&&!p.surfing&&g.push([x,p.origin[1],y]),g.length>300||p.origin[1]<a.T1[1]-4e3)break}g.length>20&&(g.v0=f,l.push(g))}const h=[];if(!l.length)return{touch:h,landY:a.T1[1]-600};const u=Math.min(...l.map(f=>f[0][1]))-e;for(const f of l)for(let d=1;d<f.length;d++)if(f[d-1][1]>=u&&f[d][1]<u){h.push([f[d][0],f[d][2],f.v0]);break}return{touch:h,landY:u}}function Od(s,t){for(const e of["0","1"]){const i=s["T"+e];for(const n of["L","R"]){const a=s[n+e];if(a[1]<=t)continue;const r=(i[1]-t)/(i[1]-a[1]);s[n+e]=[i[0]+(a[0]-i[0])*r,t,i[2]+(a[2]-i[2])*r]}}}const zp=[{id:"b01",name:"Toy Box",style:"toys",tier:1,seed:11,build:s=>{s.start(),s.stage({},t=>t.line(6,{D:185,size:136}).secret({side:1})),s.stage({},t=>t.zig(7,{D:190,size:128,amp:64})),s.turn("right"),s.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),s.stage({},t=>t.stairs(4,{D:175,size:136,rise:24}).line(3,{D:190,size:128}).secret({side:-1})),s.stage({},t=>t.wave(9,{D:192,size:124,amp:150,period:9}).secret({side:1,off:190})),s.finish()}},{id:"b02",name:"Marble Steps",style:"ruins",tier:1,seed:12,build:s=>{s.start(),s.stage({},t=>t.line(4,{D:185,size:128}).diag(5,{D:190,size:120,from:0,to:180}).secret({side:-1,off:260})),s.stage({roof:!0},t=>t.pairs(6,{D:195,size:112,gapX:260})),s.turn("left"),s.stage({},t=>t.zig(8,{D:195,size:120,amp:80}).secret({side:1})),s.stage({},t=>t.line(3,{D:190,size:128}).stairs(3,{D:180,size:128,rise:26}).drop(3,{D:200,size:128,fall:26}).secret({side:-1})),s.stage({},t=>t.line(2,{D:190,size:136}).surf(2,{curve:.3})),s.finish()}},{id:"b03",name:"Vine Temple",style:"jungle",tier:1,seed:13,build:s=>{s.start(),s.stage({},t=>t.wave(8,{D:190,size:128,amp:120,period:8}).secret({side:1})),s.stage({},t=>t.line(3,{D:185,size:128}).column({x:0,dz:190}).diag(4,{D:195,size:120,from:150,to:150}).diag(3,{D:195,size:120,from:60,to:-60})),s.turn("right"),s.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),s.stage({},t=>t.stairs(5,{D:180,size:132,rise:28,amp:50}).ladderUp(224).secret({side:-1,off:160})),s.stage({},t=>t.zig(8,{D:195,size:120,amp:75}).secret({side:1})),s.finish()}},{id:"b04",name:"Frostbite Ridge",style:"frost",tier:1,seed:14,build:s=>{s.start(),s.stage({},t=>t.line(7,{D:[180,200],size:132}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.pairs(5,{D:195,size:116,gapX:280}).wave(5,{D:195,size:120,amp:110,period:5})),s.stage({},t=>t.diag(7,{D:195,size:120,from:-190,to:190}).secret({side:1})),s.turn("right"),s.stage({},t=>t.stairs(4,{D:180,size:132,rise:26}).zig(5,{D:195,size:120,amp:70}).secret({side:-1})),s.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),s.finish()}},{id:"c01",name:"Castle Keep",style:"keep",tier:1,seed:51,autoTurn:!1,build:s=>{s.start(),s.stage({},t=>t.line(5,{D:185,size:136}).secret({side:1})),s.stage({},t=>t.zig(6,{D:190,size:128,amp:70}).stairs(3,{D:180,size:132,rise:26})),s.turn("left"),s.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),s.stage({},t=>t.pairs(5,{D:195,size:116,gapX:260}).secret({side:-1})),s.turn("right"),s.stage({},t=>t.line(2,{D:185,size:136}).ladderUp(224).zig(5,{D:195,size:120,amp:75})),s.finish()}},{id:"o01",name:"Petal Drift",style:"sakura",tier:1,seed:15,build:s=>{s.start(),s.stage({},t=>t.line(4,{D:182,size:140}).wave(6,{D:188,size:132,amp:120,period:6}).secret({side:1})),s.stage({},t=>t.stairs(4,{D:182,size:136,rise:26,amp:60}).line(3,{D:190,size:130})),s.turn("left"),s.stage({},t=>t.line(2,{D:190,size:136}).surf(1)),s.stage({},t=>t.zig(6,{D:190,size:128,amp:80}).pad({D:190,size:150,rise:140,landD:240,land:200})),s.stage({},t=>t.diag(6,{D:192,size:126,from:-170,to:170}).secret({side:-1})),s.finish()}},{id:"o02",name:"Lagoon Planks",style:"tropic",tier:1,seed:16,build:s=>{s.start(),s.stage({},t=>t.line(6,{D:180,size:150}).secret({side:-1})),s.stage({},t=>t.zig(6,{D:186,size:142,amp:70}).boost({D:186,size:150,gapD:420,land:220})),s.turn("right"),s.stage({},t=>t.wave(7,{D:188,size:140,amp:140,period:7}).secret({side:1})),s.stage({},t=>t.stairs(3,{D:184,size:140,rise:28}).line(3,{D:190,size:136}).drop(3,{D:196,size:136,fall:28})),s.stage({},t=>t.line(2,{D:190,size:136}).surf(2,{transfer:!0})),s.finish()}},{id:"c02",name:"Old Mine",style:"mine",tier:1,seed:52,autoTurn:!1,build:s=>{s.start(),s.stage({},t=>t.line(4,{D:185,size:140}).wave(6,{D:190,size:128,amp:120,period:6})),s.stage({roof:!0},t=>t.sinkers(5,{D:195,size:128}).secret({side:1})),s.turn("right",{roof:!0}),s.stage({},t=>t.line(2,{D:190,size:136}).surf(2,{curve:.35})),s.stage({},t=>t.boost({D:190,size:150,gapD:430,land:220}).rail(448,{D:210,width:72}).line(3,{D:195,size:130})),s.turn("left"),s.stage({},t=>t.stairs(4,{D:180,size:132,rise:28,amp:50}).ladderUp(240).secret({side:-1,off:160})),s.finish()}},{id:"b05",name:"Candy Arcade",style:"toys",tier:2,seed:21,build:s=>{s.start(),s.stage({},t=>t.zig(8,{D:[195,225],size:108,amp:90}).secret({side:1})),s.stage({},t=>t.line(4,{D:210,size:104}).boost({power:620,gapD:420}).rail(448,{D:230})),s.turn("right"),s.stage({},t=>t.line(2,{D:200,size:128}).surf(2,{curve:.45})),s.stage({},t=>t.wave(10,{D:220,size:100,amp:170,period:6}).secret({side:-1})),s.stage({},t=>t.pairs(6,{D:225,size:96,gapX:300}).sinkers(4,{D:215,size:104}).secret({side:1})),s.finish()}},{id:"b06",name:"Cloud Garden",style:"sakura",tier:2,seed:22,build:s=>{s.start(),s.stage({},t=>t.diag(6,{D:210,size:108,from:-180,to:180}).diag(6,{D:215,size:104,from:140,to:-140}).secret({side:-1,off:160})),s.stage({},t=>t.line(3,{D:205,size:112}).pad({power:700,rise:180,landD:280}).zig(5,{D:215,size:104,amp:80})),s.turn("left"),s.stage({},t=>t.sinkers(6,{D:[205,225],size:108}).secret({side:1})),s.stage({},t=>t.stairs(4,{D:200,size:112,rise:30,amp:70}).ladderUp(240).secret({side:1,off:160})),s.stage({},t=>t.line(2,{D:200,size:128}).surf(3,{mega:!0})),s.finish()}},{id:"c03",name:"Sakura Dojo",style:"dojo",tier:2,seed:53,autoTurn:!1,build:s=>{s.start(),s.stage({},t=>t.zig(8,{D:[195,220],size:112,amp:85}).secret({side:1})),s.stage({},t=>t.line(2,{D:200,size:128}).surf(3,{mega:!0})),s.turn("left"),s.stage({},t=>t.diag(6,{D:210,size:108,from:-180,to:180}).pad({D:200,size:150,rise:170,landD:250,land:200})),s.stage({},t=>t.pairs(5,{D:215,size:104,gapX:280}).sinkers(4,{D:210,size:110}).secret({side:-1})),s.turn("right"),s.stage({},t=>t.wave(9,{D:215,size:104,amp:170,period:6})),s.finish()}},{id:"b07",name:"Dust Devil",style:"canyon",tier:2,seed:23,build:s=>{s.start({roof:!0}),s.stage({roof:!0},t=>t.line(4,{D:205,size:112}).sinkZig(6,{D:215,size:104,amp:80}).secret({side:1})),s.stage({roof:!0},t=>t.wave(10,{D:220,size:100,amp:160,period:5})),s.turn("right",{roof:!0}),s.stage({},t=>t.line(2,{D:200,size:128}).surf(2,{transfer:!0})),s.stage({roof:!0},t=>t.diag(5,{D:215,size:104,from:-170,to:170}).pairs(4,{D:225,size:96,gapX:280}).secret({side:-1})),s.stage({roof:!0},t=>t.zig(8,{D:[210,235],size:100,amp:95}).secret({side:1})),s.finish({roof:!0})}},{id:"b08",name:"Coral Bay",style:"tropic",tier:2,seed:24,build:s=>{s.start(),s.stage({},t=>t.line(5,{D:[200,230],size:108}).boost({power:640,gapD:430}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.wave(10,{D:225,size:100,amp:190,period:7}).secret({side:1})),s.stage({},t=>t.drop(4,{D:210,size:108,fall:28}).zig(6,{D:225,size:100,amp:90})),s.turn("right"),s.stage({},t=>t.pairs(5,{D:225,size:96,gapX:320}).line(4,{D:230,size:100}).secret({side:1})),s.stage({},t=>t.line(2,{D:200,size:128}).surf(3,{mega:!0})),s.finish()}},{id:"o03",name:"Olympus Gate",style:"ruins",tier:2,seed:25,build:s=>{s.start(),s.stage({},t=>t.line(3,{D:196,size:118}).pairs(5,{D:200,size:108,gapX:250}).secret({side:1})),s.stage({},t=>t.stairs(4,{D:192,size:116,rise:30,amp:70}).zig(5,{D:205,size:112,amp:85})),s.turn("left"),s.stage({},t=>t.line(2,{D:200,size:128}).surf(4,{curve:.3})),s.stage({},t=>t.sinkers(6,{D:[198,212],size:114}).secret({side:-1})),s.stage({},t=>t.wave(8,{D:206,size:110,amp:170,period:6}).pad({D:200,size:150,rise:150,landD:250,land:200})),s.finish()}},{id:"o04",name:"Ice Fang",style:"frost",tier:2,seed:26,build:s=>{s.start(),s.stage({},t=>t.zig(7,{D:[196,212],size:116,amp:90}).secret({side:1})),s.stage({},t=>t.line(3,{D:200,size:114}).pairs(4,{D:205,size:108,gapX:260}).line(3,{D:205,size:116})),s.turn("right"),s.stage({},t=>t.diag(5,{D:206,size:112,from:180,to:-180}).diag(4,{D:206,size:112,from:-120,to:120}).secret({side:-1})),s.stage({},t=>t.stairs(4,{D:196,size:116,rise:30}).drop(4,{D:210,size:112,fall:30,amp:60})),s.stage({},t=>t.line(2,{D:200,size:128}).surf(5,{transfer:!0})),s.finish()}},{id:"c04",name:"Ice Cavern",style:"icecave",tier:2,seed:54,autoTurn:!1,build:s=>{s.start({roof:!0}),s.stage({roof:!0},t=>t.line(4,{D:200,size:118}).zig(6,{D:210,size:110,amp:85}).secret({side:1})),s.stage({roof:!0},t=>t.line(2,{D:200,size:128}).surf(3,{curve:.3,faces:[1,1,1]})),s.turn("right",{roof:!0}),s.stage({roof:!0},t=>t.sinkZig(6,{D:[205,220],size:112,amp:80}).secret({side:-1})),s.stage({roof:!0},t=>t.boost({D:200,size:150,gapD:450,land:230}).diag(5,{D:215,size:108,from:160,to:-160})),s.turn("left",{roof:!0}),s.stage({roof:!0},t=>t.stairs(4,{D:200,size:116,rise:30,amp:60}).ladderUp(240).wave(5,{D:215,size:108,amp:140,period:5})),s.finish({roof:!0})}},{id:"b09",name:"Ember Steps",style:"volcano",tier:3,seed:31,build:s=>{s.start(),s.stage({W:720},t=>t.line(4,{D:[205,240],size:100}).wave(10,{D:250,size:92,amp:220,period:6}).secret({side:1})),s.stage({},t=>t.boost({power:760,gapD:480}).rail(512,{D:250,width:40}).zig(6,{D:255,size:92,amp:100})),s.turn("left"),s.stage({},t=>t.line(2,{D:212,size:120}).surf(5,{mega:!0,curve:.3})),s.stage({},t=>t.sinkZig(8,{D:[225,250],size:96,amp:90}).secret({side:-1})),s.stage({W:720},t=>t.diag(6,{D:250,size:92,from:220,to:-220}).diag(6,{D:255,size:92,from:-180,to:180})),s.turn("right"),s.stage({},t=>t.pairs(6,{D:255,size:88,gapX:320}).line(4,{D:260,size:92}).secret({side:1})),s.finish()}},{id:"b10",name:"Red Rock Run",style:"canyon",tier:3,seed:32,build:s=>{s.start(),s.stage({},t=>t.line(3,{D:210,size:104}).sinkers(6,{D:[225,245],size:96}).secret({side:1})),s.stage({},t=>t.pad({power:760,rise:220,landD:300}).zig(7,{D:245,size:92,amp:105})),s.turn("right"),s.stage({W:720},t=>t.wave(10,{D:250,size:90,amp:230,period:5}).secret({side:-1})),s.stage({},t=>t.stairs(4,{D:225,size:100,rise:32,amp:80}).ladderUp(256).secret({side:1,off:170})),s.stage({},t=>t.sinkZig(8,{D:[235,255],size:92,amp:95})),s.stage({},t=>t.line(2,{D:212,size:120}).surf(3,{transfer:!0})),s.finish()}},{id:"c05",name:"Sun Tomb",style:"temple",tier:3,seed:55,autoTurn:!1,build:s=>{s.start(),s.stage({W:720},t=>t.line(3,{D:210,size:108}).wave(9,{D:235,size:98,amp:200,period:6}).secret({side:1})),s.stage({},t=>t.line(2,{D:215,size:120}).surf(4,{mega:!0,transfer:!0})),s.turn("left"),s.stage({},t=>t.sinkZig(7,{D:[220,240],size:100,amp:95}).secret({side:-1})),s.stage({},t=>t.pad({D:210,size:150,rise:200,landD:280,land:190}).rail(512,{D:240,width:64}).zig(5,{D:240,size:100,amp:100})),s.turn("right"),s.stage({},t=>t.pairs(6,{D:240,size:96,gapX:300}).boost({D:220,size:150,gapD:480,land:220})),s.finish()}},{id:"b11",name:"Aurora Peaks",style:"frost",tier:3,seed:33,gravity:.7,build:s=>{s.start(),s.stage({},t=>t.line(5,{D:[230,280],size:104}).secret({side:1})),s.stage({W:760},t=>t.wave(10,{D:285,size:96,amp:240,period:6})),s.turn("left"),s.stage({},t=>t.line(2,{D:212,size:120}).surf(2,{curve:.5})),s.stage({},t=>t.pad({power:640,rise:260,landD:360}).zig(7,{D:290,size:92,amp:120}).secret({side:-1})),s.stage({},t=>t.boost({power:820,gapD:560}).rail(512,{D:290,width:44}).line(4,{D:300,size:92}).secret({side:1})),s.finish()}},{id:"b12",name:"Sky Lanterns",style:"sakura",tier:3,seed:34,build:s=>{s.start(),s.stage({},t=>t.zig(9,{D:[220,250],size:96,amp:110}).secret({side:1})),s.turn("right"),s.stage({W:720},t=>t.diag(5,{D:250,size:92,from:-220,to:220}).column({x:0,dz:120}).diag(5,{D:250,size:92,from:220,to:-220})),s.stage({},t=>t.sinkers(7,{D:[235,255],size:92}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.wave(10,{D:255,size:88,amp:200,period:5}).secret({side:1})),s.stage({},t=>t.line(2,{D:212,size:120}).surf(4,{mega:!0,transfer:!0})),s.finish()}},{id:"o05",name:"Lost Idol",style:"jungle",tier:3,seed:35,build:s=>{s.start(),s.stage({W:700},t=>t.wave(9,{D:[215,235],size:102,amp:200,period:6}).secret({side:1})),s.stage({},t=>t.line(3,{D:220,size:104}).boost({power:700,gapD:450}).zig(5,{D:228,size:100,amp:95})),s.turn("left"),s.stage({},t=>t.line(2,{D:212,size:120}).surf(6,{transfer:!0})),s.stage({},t=>t.sinkZig(6,{D:[220,236],size:100,amp:85}).secret({side:-1})),s.stage({},t=>t.stairs(4,{D:214,size:104,rise:32,amp:80}).ladderUp(224).secret({side:1,off:160})),s.finish()}},{id:"o06",name:"Colossus",style:"ruins",tier:3,seed:36,build:s=>{s.start(),s.stage({W:720},t=>t.diag(5,{D:228,size:100,from:-210,to:210}).column({x:0,dz:120}).diag(5,{D:228,size:100,from:210,to:-210})),s.stage({},t=>t.pairs(6,{D:225,size:98,gapX:270}).secret({side:-1})),s.turn("right"),s.stage({},t=>t.zig(8,{D:[222,242],size:98,amp:110}).secret({side:1})),s.stage({},t=>t.line(3,{D:224,size:102}).rail(480,{D:232,width:64}).wave(5,{D:235,size:98,amp:160,period:5})),s.stage({},t=>t.line(2,{D:212,size:120}).surf(4,{curve:.35})),s.finish()}},{id:"c06",name:"Test Facility",style:"facility",tier:3,seed:56,autoTurn:!1,build:s=>{s.start({roof:!0}),s.stage({roof:!0},t=>t.zig(8,{D:[215,240],size:100,amp:100}).secret({side:1})),s.stage({roof:!0},t=>t.boost({D:210,size:150,gapD:470,land:220}).boost({D:210,size:150,gapD:500,land:230}).line(3,{D:235,size:104})),s.turn("left",{roof:!0}),s.stage({},t=>t.line(2,{D:215,size:120}).surf(3,{mega:!0,curve:.4})),s.stage({roof:!0},t=>t.sinkers(7,{D:[225,245],size:98}).secret({side:-1})),s.turn("right",{roof:!0}),s.stage({roof:!0},t=>t.stairs(4,{D:215,size:104,rise:32,amp:80}).ladderUp(256).diag(5,{D:240,size:96,from:-180,to:180})),s.finish({roof:!0})}},{id:"b13",name:"Magma Core",style:"volcano",tier:4,seed:41,build:s=>{s.start(),s.stage({},t=>t.line(3,{D:[197,225],size:96}).zig(8,{D:243,size:84,amp:120}).secret({side:1})),s.stage({},t=>t.sinkZig(8,{D:[225,243],size:84,amp:110})),s.turn("left"),s.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{mega:!0,transfer:!0})),s.stage({W:760},t=>t.wave(12,{D:248,size:80,amp:260,period:6}).secret({side:-1})),s.stage({},t=>t.pad({power:800,rise:240,landD:303}).diag(6,{D:248,size:80,from:200,to:-200}).secret({side:1})),s.turn("right"),s.stage({},t=>t.pairs(6,{D:253,size:80,gapX:340}).sinkers(5,{D:248,size:84})),s.finish()}},{id:"b14",name:"Serpent Ruins",style:"jungle",tier:4,seed:42,build:s=>{s.start({roof:!0}),s.stage({roof:!0},t=>t.zig(10,{D:[207,243],size:84,amp:115}).secret({side:1})),s.stage({roof:!0},t=>t.sinkers(8,{D:239,size:84}).secret({side:-1})),s.turn("right",{roof:!0}),s.stage({roof:!0,W:760},t=>t.wave(12,{D:248,size:80,amp:250,period:4})),s.stage({roof:!0},t=>t.diag(6,{D:248,size:80,from:-210,to:210}).sinkZig(6,{D:243,size:84,amp:110}).secret({side:1})),s.stage({},t=>t.line(2,{D:222,size:114}).surf(2,{transfer:!0})),s.finish({roof:!0})}},{id:"c07",name:"Aqueduct",style:"aqueduct",tier:4,seed:57,autoTurn:!1,build:s=>{s.start(),s.stage({W:760},t=>t.line(3,{D:[205,230],size:96}).wave(11,{D:250,size:86,amp:240,period:5}).secret({side:1})),s.stage({},t=>t.line(2,{D:220,size:116}).surf(5,{mega:!0})),s.turn("right"),s.stage({},t=>t.sinkZig(8,{D:[230,250],size:88,amp:110}).secret({side:-1})),s.stage({},t=>t.boost({D:220,size:150,gapD:500,land:220}).rail(576,{D:250,width:64}).pairs(5,{D:250,size:86,gapX:320})),s.turn("left"),s.stage({},t=>t.pad({D:220,size:150,rise:220,landD:300,land:190}).zig(7,{D:250,size:86,amp:120})),s.stage({},t=>t.line(2,{D:220,size:116}).surf(6,{transfer:!0})),s.finish()}},{id:"b15",name:"Shipwreck Reef",style:"tropic",tier:4,autoTurn:!1,seed:43,build:s=>{s.start(),s.stage({W:760},t=>t.line(3,{D:[202,230],size:92}).wave(12,{D:253,size:80,amp:250,period:5}).secret({side:1})),s.stage({},t=>t.boost({power:880,gapD:515}).rail(576,{D:262,width:36}).zig(6,{D:262,size:80,amp:120})),s.turn("left"),s.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{mega:!0})),s.stage({},t=>t.sinkZig(10,{D:[234,257],size:80,amp:120}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.pairs(6,{D:262,size:76,gapX:340}).line(5,{D:266,size:80}).secret({side:1})),s.finish()}},{id:"b16",name:"Bounce Castle",style:"toys",tier:4,seed:44,gravity:.7,build:s=>{s.start(),s.stage({},t=>t.zig(9,{D:[220,276],size:88,amp:130}).secret({side:1})),s.stage({W:800},t=>t.wave(12,{D:285,size:84,amp:280,period:5})),s.turn("right"),s.stage({},t=>t.pad({power:660,rise:280,landD:349}).sinkZig(7,{D:276,size:84,amp:120}).secret({side:-1})),s.stage({},t=>t.boost({power:900,gapD:570}).diag(6,{D:285,size:80,from:220,to:-220}).secret({side:1})),s.stage({},t=>t.line(2,{D:222,size:114}).surf(6,{curve:.3})),s.finish()}},{id:"o07",name:"Mesa Madness",style:"canyon",tier:4,seed:45,build:s=>{s.start(),s.stage({W:740},t=>t.wave(10,{D:[235,252],size:92,amp:230,period:5}).secret({side:1})),s.stage({},t=>t.zig(8,{D:248,size:90,amp:115}).boost({power:760,gapD:480})),s.turn("left"),s.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{transfer:!0})),s.stage({},t=>t.sinkers(7,{D:[238,254],size:90}).secret({side:-1})),s.stage({},t=>t.diag(6,{D:250,size:88,from:-220,to:220}).stairs(4,{D:232,size:94,rise:32,amp:90})),s.finish()}},{id:"o08",name:"Caldera",style:"volcano",tier:4,seed:46,build:s=>{s.start(),s.stage({},t=>t.zig(9,{D:[236,254],size:90,amp:120}).secret({side:1})),s.stage({W:720},t=>t.pairs(5,{D:246,size:90,gapX:280}).wave(5,{D:250,size:88,amp:200,period:5})),s.turn("right"),s.stage({},t=>t.line(3,{D:240,size:94}).rail(520,{D:250,width:64}).sinkZig(5,{D:246,size:90,amp:100})),s.stage({},t=>t.diag(6,{D:252,size:86,from:230,to:-230}).secret({side:-1})),s.stage({},t=>t.line(2,{D:222,size:114}).surf(5,{mega:!0,transfer:!0})),s.finish()}},{id:"c08",name:"bhop_classic",style:"grid",tier:4,seed:58,autoTurn:!1,build:s=>{s.start(),s.stage({},t=>t.line(4,{D:[205,235],size:100}).zig(8,{D:248,size:84,amp:120}).secret({side:1})),s.stage({},t=>t.line(2,{D:220,size:116}).surf(5,{mega:!0})),s.turn("left"),s.stage({W:760},t=>t.wave(12,{D:250,size:80,amp:250,period:5}).secret({side:-1})),s.stage({},t=>t.sinkers(6,{D:245,size:84}).ladderUp(256).pairs(5,{D:250,size:80,gapX:340})),s.turn("right"),s.stage({},t=>t.boost({D:220,size:150,gapD:520,land:220}).boost({D:220,size:150,gapD:540,land:230}).diag(6,{D:250,size:80,from:220,to:-220})),s.stage({},t=>t.line(2,{D:220,size:116}).surf(3,{transfer:!0})),s.finish()}}],zh={id:"tutorial",name:"Training Ground",style:"toys",tier:0,seed:7,tutorial:!0,build:s=>{s.start(),s.stage({},t=>t.tip("MOVE with {W}{A}{S}{D}, look with the MOUSE and press {SPACE} to jump onto the blocks","Drag the LEFT side to move, the RIGHT side to look. Tap {JUMP} onto the blocks",1200).line(4,{D:175,size:170}).tip("LAUNCH PAD! Land on the orange pad and it throws you up","LAUNCH PAD! Land on the orange pad and it throws you up").pad({D:185,size:170,rise:160,landD:230,land:220})),s.stage({},t=>t.tip("HOLD {SPACE} to BUNNY HOP. Never stop on the ground and you keep all your speed","HOLD {JUMP} to BUNNY HOP. Never stop on the ground and you keep all your speed").line(4,{D:182,size:155}).stairs(3,{D:190,size:155,rise:32}).drop(3,{D:200,size:155,fall:32})),s.turn("left"),s.stage({},t=>t.tip("AIR STRAFE: in the air hold {A} + move the mouse LEFT, then {D} + mouse RIGHT","AIR STEER: in the air drag the stick LEFT or RIGHT to carve through the turns").wave(7,{D:185,size:150,amp:130,period:7})),s.stage({},t=>t.tip("SPEED BOOSTER! Hop onto the glowing pad and fly over the gap","SPEED BOOSTER! Hop onto the glowing pad and fly over the gap").line(2,{D:185,size:150}).boost({D:185,size:160,gapD:470,land:230}).tip("FALLING BLOCKS! They drop after you land, so keep hopping","FALLING BLOCKS! They drop after you land, so keep hopping").sinkers(4,{D:200,size:150})),s.stage({},t=>t.tip("SURF RAMP! Land on its slope and ride it. Hold {A} or {D} TOWARD the ramp to stick","SURF RAMP! Land on its slope and ride it. You stick to it automatically, just look ahead").line(2,{D:185,size:150}).surf(1)),s.turn("right"),s.stage({},t=>t.tip("GAIN SPEED: release {W} in the air and alternate {A}+left / {D}+right every jump","GAIN SPEED: steer left, then right, every jump. Grab the glowing CORE on the side!").zig(6,{D:[185,205],size:140,amp:70}).secret({side:1,off:200}).stairs(3,{D:190,size:150,rise:30}).tip("DOUBLE LAUNCH! Pad to pad, straight to the finish","DOUBLE LAUNCH! Pad to pad, straight to the finish").pad({D:190,size:170,rise:150,landD:240,land:200}).pad({D:200,size:180,rise:160,landD:250,land:240})),s.finish()}},Fp={0:240,1:300,2:360,3:340,4:330,surf:900},un=[{id:1,name:"ROOKIE",color:"#4ade80",unlockStars:0},{id:2,name:"SKILLED",color:"#38bdf8",unlockStars:0},{id:3,name:"VETERAN",color:"#c084fc",unlockStars:0},{id:4,name:"ELITE",color:"#fb923c",unlockStars:0}],es=[{id:"s01",name:"Glide",style:"toys",tier:"surf",seed:2101,surf:!0,flow:!1,goldTime:60,build:s=>{s.start(),s.stage({},t=>t.line(2,{D:205,size:150}).surf(3,{mega:!0})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(3,{mega:!0,curve:.35})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,transfer:!0})),s.finish()}},{id:"s02",name:"Petal Wave",style:"sakura",tier:"surf",seed:2202,surf:!0,flow:!1,goldTime:63,build:s=>{s.start(),s.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,curve:.3})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(5,{mega:!0,transfer:!0})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0})),s.finish()}},{id:"s03",name:"Icefall",style:"frost",tier:"surf",seed:2303,surf:!0,flow:!1,goldTime:98,build:s=>{s.start(),s.stage({},t=>t.line(2,{D:205,size:150}).surf(3,{mega:!0,transfer:!0})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,curve:.3})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(6,{transfer:!0})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0})),s.finish()}},{id:"s04",name:"Molten Slide",style:"volcano",tier:"surf",seed:2404,surf:!0,flow:!1,goldTime:100,build:s=>{s.start(),s.stage({},t=>t.line(2,{D:205,size:150}).surf(5,{mega:!0})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(4,{mega:!0,transfer:!0})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(5,{mega:!0,curve:.3})),s.stage({},t=>t.line(2,{D:205,size:150}).surf(6,{mega:!0,transfer:!0})),s.finish()}}],pi=zp.map(s=>({...s,theme:Le[s.style].base})),Op={...zh,theme:Le[zh.style].base};function Bp(s,t,e=0){const i=Fp[t]||400,n=s/i+1.2+e;return{author:n*.84,gold:n,silver:n*1.3,bronze:n*1.75}}const Wo=new Map;function Xl(s){if(Wo.has(s.id)&&!s.dynamic)return Wo.get(s.id);let t;if(s.style){const n=new Xc({...s,liquid:s.liquid||Le[s.style].liquid});s.build(n),t=n.build(),t.style=s.style,t.surfStats=n.surfStats||[]}else{const n=new _p(s);s.build(n),t=n.build()}t.def=s,t.id=s.id,t.name=s.name,t.theme=s.style?Le[s.style].base:s.theme,t.gravity=s.gravity||1,t.surf=!!s.surf;const e=s.surf?"surf":s.tier,i=Bp(t.length,e,t.checkpoints.length*.3);return s.goldTime&&(i.gold=s.goldTime,i.author=s.goldTime*.84,i.silver=s.goldTime*1.3,i.bronze=s.goldTime*1.75),t.medals={author:Math.round(i.author*1e3),gold:Math.round(i.gold*1e3),silver:Math.round(i.silver*1e3),bronze:Math.round(i.bronze*1e3)},s.dynamic||Wo.set(s.id,t),t}function ro(s){return s==="tutorial"?Op:s&&s.startsWith("daily")?Bd():pi.find(t=>t.id===s)||es.find(t=>t.id===s)||null}function Bd(s=$s()){const t=ya("daily:"+s),e=Object.keys(Le).filter(n=>Le[n].outdoor),i=e[t%e.length];return{id:"daily-"+s,name:"Daily Run",style:i,theme:Le[i].base,tier:3,seed:t,dynamic:!0,daily:!0,gravity:i==="station"?.7:1,build:n=>{const a=new Zs(t+1),r=[o=>o.zig(8,{D:[205,240],size:100,amp:a.int(70,110)}),o=>o.wave(9,{D:235,size:96,amp:a.int(140,210),period:a.int(5,8)}),o=>o.diag(6,{D:235,size:96,from:-180,to:180}),o=>o.sinkers(6,{D:[215,240],size:100}),o=>o.boost({power:700,gapD:460}),o=>o.pairs(5,{D:235,size:96,gapX:300}),o=>o.stairs(4,{D:210,size:108,rise:28,amp:60}),o=>o.line(5,{D:[215,245],size:100})];n.start();for(let o=0;o<4;o++)n.stage({W:700,roof:Le[i].roof},c=>{a.pick(r)(c),a.pick(r)(c),o%2===0&&c.secret({side:a.sign()})}),o===1&&n.turn(a.chance(.5)?"left":"right",{roof:Le[i].roof});n.finish({roof:Le[i].roof})}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yc="170",Hp=0,Fh=1,Gp=2,go=1,Hd=2,ys=3,Ks=0,ci=1,mi=2,Ss=0,yn=1,ti=2,Oh=3,Bh=4,Vp=5,pn=100,$p=101,Wp=102,qp=103,Xp=104,Yp=200,Kp=201,jp=202,Zp=203,Yl=204,Kl=205,Jp=206,Qp=207,t0=208,e0=209,i0=210,s0=211,n0=212,a0=213,r0=214,jl=0,Zl=1,Jl=2,ua=3,Ql=4,tc=5,ec=6,ic=7,Gd=0,o0=1,l0=2,qs=0,Vd=1,$d=2,Wd=3,Po=4,c0=5,qd=6,Xd=7,Yd=300,da=301,fa=302,er=303,sc=304,ko=306,Yi=1e3,gn=1001,nc=1002,Pi=1003,h0=1004,vr=1005,qi=1006,qo=1007,Ws=1008,Rs=1009,Kd=1010,jd=1011,ir=1012,Kc=1013,Mn=1014,as=1015,rs=1016,jc=1017,Zc=1018,pa=1020,Zd=35902,Jd=1021,Qd=1022,Xi=1023,tf=1024,ef=1025,na=1026,ma=1027,Jc=1028,Qc=1029,sf=1030,th=1031,eh=1033,oo=33776,lo=33777,co=33778,ho=33779,ac=35840,rc=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,vc=37813,xc=37814,yc=37815,bc=37816,_c=37817,Mc=37818,wc=37819,Sc=37820,Tc=37821,uo=36492,Ec=36494,Ac=36495,nf=36283,Cc=36284,Rc=36285,Pc=36286,u0=3200,d0=3201,af=0,f0=1,Vs="",ze="srgb",ba="srgb-linear",Do="linear",ye="srgb",An=7680,Hh=519,p0=512,m0=513,g0=514,rf=515,v0=516,x0=517,y0=518,b0=519,kc=35044,Gh="300 es",ws=2e3,vo=2001;class _a{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fo=Math.PI/180,Dc=180/Math.PI;function Ts(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function Qe(s,t,e){return Math.max(t,Math.min(e,s))}function _0(s,t){return(s%t+t)%t}function Xo(s,t,e){return(1-e)*s+e*t}function is(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class j{constructor(t=0,e=0){j.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,i,n,a,r,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l)}set(t,e,i,n,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=n[0],g=n[3],m=n[6],x=n[1],y=n[4],b=n[7],A=n[2],w=n[5],S=n[8];return a[0]=r*v+o*x+c*A,a[3]=r*g+o*y+c*w,a[6]=r*m+o*b+c*S,a[1]=l*v+h*x+u*A,a[4]=l*g+h*y+u*w,a[7]=l*m+h*b+u*S,a[2]=f*v+d*x+p*A,a[5]=f*g+d*y+p*w,a[8]=f*m+d*b+p*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-i*a*h+i*o*c+n*a*l-n*r*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,f=o*c-h*a,d=l*a-r*c,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=f*v,t[4]=(h*e-n*c)*v,t[5]=(n*a-o*e)*v,t[6]=d*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-n*l,n*c,-n*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new Zt;function of(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function M0(){const s=sr("canvas");return s.style.display="block",s}const Vh={};function $a(s){s in Vh||(Vh[s]=!0,console.warn(s))}function w0(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function S0(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function T0(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?Do:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function aa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const $h=[.64,.33,.3,.6,.15,.06],Wh=[.2126,.7152,.0722],qh=[.3127,.329],Xh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[ba]:{primaries:$h,whitePoint:qh,transfer:Do,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:Wh,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:$h,whitePoint:qh,transfer:ye,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:Wh,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});let Cn;class E0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cn===void 0&&(Cn=sr("canvas")),Cn.width=t.width,Cn.height=t.height;const i=Cn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Cn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=sr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=Es(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Es(e[i]/255)*255):e[i]=Es(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let A0=0;class lf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Ko(n[r].image)):a.push(Ko(n[r]))}else a=Ko(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Ko(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?E0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C0=0;class ii extends _a{constructor(t=ii.DEFAULT_IMAGE,e=ii.DEFAULT_MAPPING,i=gn,n=gn,a=qi,r=Ws,o=Xi,c=Rs,l=ii.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ts(),this.name="",this.source=new lf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Yd;ii.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,i=0,n=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,b=(d+1)/2,A=(m+1)/2,w=(h+f)/4,S=(u+v)/4,C=(p+g)/4;return y>b&&y>A?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=w/i,a=S/i):b>A?b<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(b),i=w/n,a=C/n):A<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(A),i=S/a,n=C/a),this.set(i,n,a,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class R0 extends _a{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ii(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new lf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends R0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class cf extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class P0 extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class js{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3];const f=a[r+0],d=a[r+1],p=a[r+2],v=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-o;const m=c*f+l*d+h*p+u*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),w=Math.atan2(A,m*x);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A}const b=o*x;if(c=c*g+f*b,l=l*g+d*b,h=h*g+p*b,u=u*g+v*b,g===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=a[r],f=a[r+1],d=a[r+2],p=a[r+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(a/2),f=c(i/2),d=c(n/2),p=c(a/2);switch(r){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(r-n)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(a+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(a-l)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(r-n)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*o+n*l-a*c,this._y=n*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-n*o,this._w=r*h-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*n-o*i),h=2*(o*e-a*n),u=2*(a*i-r*e);return this.x=e+c*l+r*u-o*h,this.y=i+c*h+o*l-a*u,this.z=n+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-a*o,this.y=a*r-i*c,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jo=new P,Kh=new js;class Js{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Fi):Fi.fromBufferAttribute(a,r),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xr.copy(i.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ra),yr.subVectors(this.max,Ra),Rn.subVectors(t.a,Ra),Pn.subVectors(t.b,Ra),kn.subVectors(t.c,Ra),Us.subVectors(Pn,Rn),Ns.subVectors(kn,Pn),en.subVectors(Rn,kn);let e=[0,-Us.z,Us.y,0,-Ns.z,Ns.y,0,-en.z,en.y,Us.z,0,-Us.x,Ns.z,0,-Ns.x,en.z,0,-en.x,-Us.y,Us.x,0,-Ns.y,Ns.x,0,-en.y,en.x,0];return!Zo(e,Rn,Pn,kn,yr)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,Rn,Pn,kn,yr))?!1:(br.crossVectors(Us,Ns),e=[br.x,br.y,br.z],Zo(e,Rn,Pn,kn,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ds=[new P,new P,new P,new P,new P,new P,new P,new P],Fi=new P,xr=new Js,Rn=new P,Pn=new P,kn=new P,Us=new P,Ns=new P,en=new P,Ra=new P,yr=new P,br=new P,sn=new P;function Zo(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){sn.fromArray(s,a);const o=n.x*Math.abs(sn.x)+n.y*Math.abs(sn.y)+n.z*Math.abs(sn.z),c=t.dot(sn),l=e.dot(sn),h=i.dot(sn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const k0=new Js,Pa=new P,Jo=new P;class Sn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):k0.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);const e=Pa.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Pa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Jo)),this.expandByPoint(Pa.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fs=new P,Qo=new P,_r=new P,zs=new P,tl=new P,Mr=new P,el=new P;class ih{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Qo.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),zs.copy(this.origin).sub(Qo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(_r),o=zs.dot(this.direction),c=-zs.dot(_r),l=zs.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*c-o,f=r*o-c,p=a*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*c)+l}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-a,-c),a),d=f*(f+2*c)+l):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Qo).addScaledVector(_r,f),d}intersectSphere(t,e){fs.subVectors(t.center,this.origin);const i=fs.dot(this.direction),n=fs.dot(fs)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,n,a){tl.subVectors(e,t),Mr.subVectors(i,t),el.crossVectors(tl,Mr);let r=this.direction.dot(el),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zs.subVectors(this.origin,t);const c=o*this.direction.dot(Mr.crossVectors(zs,Mr));if(c<0)return null;const l=o*this.direction.dot(tl.cross(zs));if(l<0||c+l>r)return null;const h=-o*zs.dot(el);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,n,a,r,o,c,l,h,u,f,d,p,v,g){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l,h,u,f,d,p,v,g)}set(t,e,i,n,a,r,o,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Dn.setFromMatrixColumn(t,0).length(),a=1/Dn.setFromMatrixColumn(t,1).length(),r=1/Dn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,p=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=o*h,v=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*c,d=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D0,t,L0)}lookAt(t,e,i){const n=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Fs.crossVectors(i,wi),Fs.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Fs.crossVectors(i,wi)),Fs.normalize(),wr.crossVectors(wi,Fs),n[0]=Fs.x,n[4]=wr.x,n[8]=wi.x,n[1]=Fs.y,n[5]=wr.y,n[9]=wi.y,n[2]=Fs.z,n[6]=wr.z,n[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],y=i[7],b=i[11],A=i[15],w=n[0],S=n[4],C=n[8],M=n[12],_=n[1],k=n[5],z=n[9],L=n[13],F=n[2],B=n[6],$=n[10],Y=n[14],G=n[3],ct=n[7],dt=n[11],st=n[15];return a[0]=r*w+o*_+c*F+l*G,a[4]=r*S+o*k+c*B+l*ct,a[8]=r*C+o*z+c*$+l*dt,a[12]=r*M+o*L+c*Y+l*st,a[1]=h*w+u*_+f*F+d*G,a[5]=h*S+u*k+f*B+d*ct,a[9]=h*C+u*z+f*$+d*dt,a[13]=h*M+u*L+f*Y+d*st,a[2]=p*w+v*_+g*F+m*G,a[6]=p*S+v*k+g*B+m*ct,a[10]=p*C+v*z+g*$+m*dt,a[14]=p*M+v*L+g*Y+m*st,a[3]=x*w+y*_+b*F+A*G,a[7]=x*S+y*k+b*B+A*ct,a[11]=x*C+y*z+b*$+A*dt,a[15]=x*M+y*L+b*Y+A*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+a*c*u-n*l*u-a*o*f+i*l*f+n*o*d-i*c*d)+v*(+e*c*d-e*l*f+a*r*f-n*r*d+n*l*h-a*c*h)+g*(+e*l*u-e*o*d-a*r*u+i*r*d+a*o*h-i*l*h)+m*(-n*o*h-e*c*u+e*o*f+n*r*u-i*r*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=u*g*l-v*f*l+v*c*d-o*g*d-u*c*m+o*f*m,y=p*f*l-h*g*l-p*c*d+r*g*d+h*c*m-r*f*m,b=h*v*l-p*u*l+p*o*d-r*v*d-h*o*m+r*u*m,A=p*u*c-h*v*c-p*o*f+r*v*f+h*o*g-r*u*g,w=e*x+i*y+n*b+a*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return t[0]=x*S,t[1]=(v*f*a-u*g*a-v*n*d+i*g*d+u*n*m-i*f*m)*S,t[2]=(o*g*a-v*c*a+v*n*l-i*g*l-o*n*m+i*c*m)*S,t[3]=(u*c*a-o*f*a-u*n*l+i*f*l+o*n*d-i*c*d)*S,t[4]=y*S,t[5]=(h*g*a-p*f*a+p*n*d-e*g*d-h*n*m+e*f*m)*S,t[6]=(p*c*a-r*g*a-p*n*l+e*g*l+r*n*m-e*c*m)*S,t[7]=(r*f*a-h*c*a+h*n*l-e*f*l-r*n*d+e*c*d)*S,t[8]=b*S,t[9]=(p*u*a-h*v*a-p*i*d+e*v*d+h*i*m-e*u*m)*S,t[10]=(r*v*a-p*o*a+p*i*l-e*v*l-r*i*m+e*o*m)*S,t[11]=(h*o*a-r*u*a-h*i*l+e*u*l+r*i*d-e*o*d)*S,t[12]=A*S,t[13]=(h*v*n-p*u*n+p*i*f-e*v*f-h*i*g+e*u*g)*S,t[14]=(p*o*n-r*v*n-p*i*c+e*v*c+r*i*g-e*o*g)*S,t[15]=(r*u*n-h*o*n+h*i*c-e*u*c-r*i*f+e*o*f)*S,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*r,0,l*c-n*o,h*c+n*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,f=a*l,d=a*h,p=a*u,v=r*h,g=r*u,m=o*u,x=c*l,y=c*h,b=c*u,A=i.x,w=i.y,S=i.z;return n[0]=(1-(v+m))*A,n[1]=(d+b)*A,n[2]=(p-y)*A,n[3]=0,n[4]=(d-b)*w,n[5]=(1-(f+m))*w,n[6]=(g+x)*w,n[7]=0,n[8]=(p+y)*S,n[9]=(g-x)*S,n[10]=(1-(f+v))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=Dn.set(n[0],n[1],n[2]).length();const r=Dn.set(n[4],n[5],n[6]).length(),o=Dn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],Oi.copy(this);const l=1/a,h=1/r,u=1/o;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=ws){const c=this.elements,l=2*a/(e-t),h=2*a/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let d,p;if(o===ws)d=-(r+a)/(r-a),p=-2*r*a/(r-a);else if(o===vo)d=-r/(r-a),p=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=ws){const c=this.elements,l=1/(e-t),h=1/(i-n),u=1/(r-a),f=(e+t)*l,d=(i+n)*h;let p,v;if(o===ws)p=(r+a)*u,v=-2*u;else if(o===vo)p=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Dn=new P,Oi=new de,D0=new P(0,0,0),L0=new P(1,1,1),Fs=new P,wr=new P,wi=new P,jh=new de,Zh=new js;class _i{constructor(t=0,e=0,i=0,n=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class hf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let I0=0;const Jh=new P,Ln=new js,ps=new de,Sr=new P,ka=new P,U0=new P,N0=new js,Qh=new P(1,0,0),tu=new P(0,1,0),eu=new P(0,0,1),iu={type:"added"},z0={type:"removed"},In={type:"childadded",child:null},il={type:"childremoved",child:null};class Pe extends _a{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new P,e=new _i,i=new js,n=new P(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Zt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.multiply(Ln),this}rotateOnWorldAxis(t,e){return Ln.setFromAxisAngle(t,e),this.quaternion.premultiply(Ln),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sr.copy(t):Sr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(ka,Sr,this.up):ps.lookAt(Sr,ka,this.up),this.quaternion.setFromRotationMatrix(ps),n&&(ps.extractRotation(n.matrixWorld),Ln.setFromRotationMatrix(ps),this.quaternion.premultiply(Ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),In.child=t,this.dispatchEvent(In),In.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),In.child=t,this.dispatchEvent(In),In.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,t,U0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,N0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Pe.DEFAULT_UP=new P(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new P,ms=new P,sl=new P,gs=new P,Un=new P,Nn=new P,su=new P,nl=new P,al=new P,rl=new P,ol=new we,ll=new we,cl=new we;class Ei{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Bi.subVectors(t,e),n.cross(Bi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Bi.subVectors(n,e),ms.subVectors(i,e),sl.subVectors(t,e);const r=Bi.dot(Bi),o=Bi.dot(ms),c=Bi.dot(sl),l=ms.dot(ms),h=ms.dot(sl),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,p=(r*h-o*c)*f;return a.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,i,n,a,r,o,c){return this.getBarycoord(t,e,i,n,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,gs.x),c.addScaledVector(r,gs.y),c.addScaledVector(o,gs.z),c)}static getInterpolatedAttribute(t,e,i,n,a,r){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,i),cl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(ol,a.x),r.addScaledVector(ll,a.y),r.addScaledVector(cl,a.z),r}static isFrontFacing(t,e,i,n){return Bi.subVectors(i,e),ms.subVectors(t,e),Bi.cross(ms).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Bi.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Ei.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Un.subVectors(n,i),Nn.subVectors(a,i),nl.subVectors(t,i);const c=Un.dot(nl),l=Nn.dot(nl);if(c<=0&&l<=0)return e.copy(i);al.subVectors(t,n);const h=Un.dot(al),u=Nn.dot(al);if(h>=0&&u<=h)return e.copy(n);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(i).addScaledVector(Un,r);rl.subVectors(t,a);const d=Un.dot(rl),p=Nn.dot(rl);if(p>=0&&d<=p)return e.copy(a);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Nn,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return su.subVectors(a,n),o=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(su,o);const m=1/(g+v+f);return r=v*m,o=f*m,e.copy(i).addScaledVector(Un,r).addScaledVector(Nn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function hl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class nt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=_0(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=hl(r,a,t+1/3),this.g=hl(r,a,t),this.b=hl(r,a,t-1/3)}return he.toWorkingColorSpace(this,n),this}setStyle(t,e=ze){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const i=uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}copyLinearToSRGB(t){return this.r=aa(t.r),this.g=aa(t.g),this.b=aa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return he.fromWorkingColorSpace(ri.copy(this),t),Math.round(Qe(ri.r*255,0,255))*65536+Math.round(Qe(ri.g*255,0,255))*256+Math.round(Qe(ri.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(ri.copy(this),e);const i=ri.r,n=ri.g,a=ri.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case i:c=(n-a)/u+(n<a?6:0);break;case n:c=(a-i)/u+2;break;case a:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=ze){he.fromWorkingColorSpace(ri.copy(this),t);const e=ri.r,i=ri.g,n=ri.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+e,Os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Os),t.getHSL(Tr);const i=Xo(Os.h,Tr.h,e),n=Xo(Os.s,Tr.s,e),a=Xo(Os.l,Tr.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ri=new nt;nt.NAMES=uf;let F0=0;class Qs extends _a{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ts(),this.name="",this.blending=yn,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Kl,this.blendEquation=pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=An,this.stencilZFail=An,this.stencilZPass=An,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yn&&(i.blending=this.blending),this.side!==Ks&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yl&&(i.blendSrc=this.blendSrc),this.blendDst!==Kl&&(i.blendDst=this.blendDst),this.blendEquation!==pn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ua&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==An&&(i.stencilFail=this.stencilFail),this.stencilZFail!==An&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==An&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ei extends Qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const $e=new P,Er=new j;class be{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=as,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=is(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=is(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=is(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array),a=Me(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}}class df extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ff extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Wt extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}}let O0=0;const Di=new de,ul=new Pe,zn=new P,Si=new Js,Da=new Js,je=new P;class ve extends _a{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(of(t)?ff:df)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Zt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zn).negate(),this.translate(zn.x,zn.y,zn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,n=e.count;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Si.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(Si.min,Da.min),Si.expandByPoint(je),je.addVectors(Si.max,Da.max),Si.expandByPoint(je)):(Si.expandByPoint(Da.min),Si.expandByPoint(Da.max))}Si.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)je.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(je));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)je.fromBufferAttribute(o,l),c&&(zn.fromBufferAttribute(t,l),je.add(zn)),n=Math.max(n,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new P,c[C]=new P;const l=new P,h=new P,u=new P,f=new j,d=new j,p=new j,v=new P,g=new P;function m(C,M,_){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),f.fromBufferAttribute(a,C),d.fromBufferAttribute(a,M),p.fromBufferAttribute(a,_),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const k=1/(d.x*p.y-p.x*d.y);isFinite(k)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(k),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(k),o[C].add(v),o[M].add(v),o[_].add(v),c[C].add(g),c[M].add(g),c[_].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,M=x.length;C<M;++C){const _=x[C],k=_.start,z=_.count;for(let L=k,F=k+z;L<F;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new P,b=new P,A=new P,w=new P;function S(C){A.fromBufferAttribute(n,C),w.copy(A);const M=o[C];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(w,M);const k=b.dot(c[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,M=x.length;C<M;++C){const _=x[C],k=_.start,z=_.count;for(let L=k,F=k+z;L<F;L+=3)S(t.getX(L+0)),S(t.getX(L+1)),S(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new P,a=new P,r=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nu=new de,nn=new ih,Ar=new Sn,au=new P,Cr=new P,Rr=new P,Pr=new P,dl=new P,kr=new P,ru=new P,Dr=new P;class pt extends Pe{constructor(t=new ve,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){kr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(dl.fromBufferAttribute(u,t),r?kr.addScaledVector(dl,h):kr.addScaledVector(dl.sub(e),h))}e.add(kr)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ar.copy(i.boundingSphere),Ar.applyMatrix4(a),nn.copy(t.ray).recast(t.near),!(Ar.containsPoint(nn.origin)===!1&&(nn.intersectSphere(Ar,au)===null||nn.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(nu.copy(a).invert(),nn.copy(t.ray).applyMatrix4(nu),!(i.boundingBox!==null&&nn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,nn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,A=y;b<A;b+=3){const w=o.getX(b),S=o.getX(b+1),C=o.getX(b+2);n=Lr(this,m,t,i,l,h,u,w,S,C),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);n=Lr(this,r,t,i,l,h,u,x,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,A=y;b<A;b+=3){const w=b,S=b+1,C=b+2;n=Lr(this,m,t,i,l,h,u,w,S,C),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=g,y=g+1,b=g+2;n=Lr(this,r,t,i,l,h,u,x,y,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function B0(s,t,e,i,n,a,r,o){let c;if(t.side===ci?c=i.intersectTriangle(r,a,n,!0,o):c=i.intersectTriangle(n,a,r,t.side===Ks,o),c===null)return null;Dr.copy(o),Dr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Dr);return l<e.near||l>e.far?null:{distance:l,point:Dr.clone(),object:s}}function Lr(s,t,e,i,n,a,r,o,c,l){s.getVertexPosition(o,Cr),s.getVertexPosition(c,Rr),s.getVertexPosition(l,Pr);const h=B0(s,t,e,i,Cr,Rr,Pr,ru);if(h){const u=new P;Ei.getBarycoord(ru,Cr,Rr,Pr,u),n&&(h.uv=Ei.getInterpolatedAttribute(n,o,c,l,u,new j)),a&&(h.uv1=Ei.getInterpolatedAttribute(a,o,c,l,u,new j)),r&&(h.normal=Ei.getInterpolatedAttribute(r,o,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};Ei.getNormal(Cr,Rr,Pr,f.normal),h.face=f,h.barycoord=u}return h}class oe extends ve{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,r,a,0),p("z","y","x",1,-1,i,e,-t,r,a,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,a,4),p("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function p(v,g,m,x,y,b,A,w,S,C,M){const _=b/S,k=A/C,z=b/2,L=A/2,F=w/2,B=S+1,$=C+1;let Y=0,G=0;const ct=new P;for(let dt=0;dt<$;dt++){const st=dt*k-L;for(let Lt=0;Lt<B;Lt++){const ae=Lt*_-z;ct[v]=ae*x,ct[g]=st*y,ct[m]=F,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[g]=0,ct[m]=w>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Lt/S),u.push(1-dt/C),Y+=1}}for(let dt=0;dt<C;dt++)for(let st=0;st<S;st++){const Lt=f+st+B*dt,ae=f+st+B*(dt+1),q=f+(st+1)+B*(dt+1),at=f+(st+1)+B*dt;c.push(Lt,ae,at),c.push(ae,q,at),G+=6}o.addGroup(d,G,M),d+=G,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ga(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function di(s){const t={};for(let e=0;e<s.length;e++){const i=ga(s[e]);for(const n in i)t[n]=i[n]}return t}function H0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function pf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const nr={clone:ga,merge:di};var G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends Qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ga(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class mf extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ws}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new P,ou=new j,lu=new j;class li extends mf{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dc*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,ou,lu),e.subVectors(lu,ou)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*n/c,e-=r.offsetY*i/l,n*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fn=-90,On=1;class $0 extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new li(Fn,On,t,e);n.layers=this.layers,this.add(n);const a=new li(Fn,On,t,e);a.layers=this.layers,this.add(a);const r=new li(Fn,On,t,e);r.layers=this.layers,this.add(r);const o=new li(Fn,On,t,e);o.layers=this.layers,this.add(o);const c=new li(Fn,On,t,e);c.layers=this.layers,this.add(c);const l=new li(Fn,On,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===ws)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class gf extends ii{constructor(t,e,i,n,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:da,super(t,e,i,n,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class W0 extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new gf(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new oe(5,5,5),a=new Ie({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:Ss});a.uniforms.tEquirect.value=e;const r=new pt(n,a),o=e.minFilter;return e.minFilter===Ws&&(e.minFilter=qi),new $0(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const fl=new P,q0=new P,X0=new Zt;class dn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=fl.subVectors(i,e).cross(q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||X0.getNormalMatrix(t),n=this.coplanarPoint(fl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const an=new Sn,Ir=new P;class sh{constructor(t=new dn,e=new dn,i=new dn,n=new dn,a=new dn,r=new dn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ws){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],c=n[3],l=n[4],h=n[5],u=n[6],f=n[7],d=n[8],p=n[9],v=n[10],g=n[11],m=n[12],x=n[13],y=n[14],b=n[15];if(i[0].setComponents(c-a,f-l,g-d,b-m).normalize(),i[1].setComponents(c+a,f+l,g+d,b+m).normalize(),i[2].setComponents(c+r,f+h,g+p,b+x).normalize(),i[3].setComponents(c-r,f-h,g-p,b-x).normalize(),i[4].setComponents(c-o,f-u,g-v,b-y).normalize(),e===ws)i[5].setComponents(c+o,f+u,g+v,b+y).normalize();else if(e===vo)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),an.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),an.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(an)}intersectsSprite(t){return an.center.set(0,0,0),an.radius=.7071067811865476,an.applyMatrix4(t.matrixWorld),this.intersectsSphere(an)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ir.x=n.normal.x>0?t.max.x:t.min.x,Ir.y=n.normal.y>0?t.max.y:t.min.y,Ir.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vf(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Y0(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:r}}class Ci extends ve{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const x=m*f-r;for(let y=0;y<l;y++){const b=y*u-a;p.push(b,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){const y=x+l*m,b=x+l*(m+1),A=x+1+l*(m+1),w=x+1+l*m;d.push(y,b,w),d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.widthSegments,t.heightSegments)}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Xm=`struct PhysicalMaterial {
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
}`,Ym=`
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,ev=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,pv=`#define NORMAL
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
}`,mv=`#define NORMAL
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
}`,gv=`#define PHONG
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
}`,vv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,_v=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:K0,alphahash_pars_fragment:j0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:Q0,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:nm,begin_vertex:am,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:vm,common:xm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:bm,displacementmap_pars_vertex:_m,displacementmap_vertex:Mm,emissivemap_fragment:wm,emissivemap_pars_fragment:Sm,colorspace_fragment:Tm,colorspace_pars_fragment:Em,envmap_fragment:Am,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Rm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Hm,envmap_vertex:km,fog_vertex:Dm,fog_pars_vertex:Lm,fog_fragment:Im,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:zm,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Om,lights_pars_begin:Bm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Vm,lights_phong_fragment:$m,lights_phong_pars_fragment:Wm,lights_physical_fragment:qm,lights_physical_pars_fragment:Xm,lights_fragment_begin:Ym,lights_fragment_maps:Km,lights_fragment_end:jm,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:ng,metalnessmap_fragment:ag,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:_g,opaque_fragment:Mg,packing:wg,premultiplied_alpha_fragment:Sg,project_vertex:Tg,dithering_fragment:Eg,dithering_pars_fragment:Ag,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:kg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Lg,skinbase_vertex:Ig,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:zg,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:Hg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:$g,uv_pars_vertex:Wg,uv_vertex:qg,worldpos_vertex:Xg,background_vert:Yg,background_frag:Kg,backgroundCube_vert:jg,backgroundCube_frag:Zg,cube_vert:Jg,cube_frag:Qg,depth_vert:tv,depth_frag:ev,distanceRGBA_vert:iv,distanceRGBA_frag:sv,equirect_vert:nv,equirect_frag:av,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:lv,meshbasic_frag:cv,meshlambert_vert:hv,meshlambert_frag:uv,meshmatcap_vert:dv,meshmatcap_frag:fv,meshnormal_vert:pv,meshnormal_frag:mv,meshphong_vert:gv,meshphong_frag:vv,meshphysical_vert:xv,meshphysical_frag:yv,meshtoon_vert:bv,meshtoon_frag:_v,points_vert:Mv,points_frag:wv,shadow_vert:Sv,shadow_frag:Tv,sprite_vert:Ev,sprite_frag:Av},gt={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ts={basic:{uniforms:di([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:di([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:di([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:di([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:di([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:di([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:di([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:di([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:di([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:di([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:di([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:di([gt.common,gt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:di([gt.lights,gt.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ts.physical={uniforms:di([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ur={r:0,b:0,g:0},rn=new _i,Cv=new de;function Rv(s,t,e,i,n,a,r){const o=new nt(0);let c=a===!0?0:1,l,h,u=null,f=0,d=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const b=p(x);b===null?m(o,c):b&&b.isColor&&(m(b,1),y=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){const b=p(y);b&&(b.isCubeTexture||b.mapping===ko)?(h===void 0&&(h=new pt(new oe(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:ga(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),rn.copy(y.backgroundRotation),rn.x*=-1,rn.y*=-1,rn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rn.y*=-1,rn.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(rn)),h.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,(u!==b||f!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new pt(new Ci(2,2),new Ie({name:"BackgroundMaterial",uniforms:ga(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Ur,pf(s)),i.buffers.color.setClear(Ur.r,Ur.g,Ur.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(o,c)},render:v,addToRenderList:g}}function Pv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let a=n,r=!1;function o(_,k,z,L,F){let B=!1;const $=u(L,z,k);a!==$&&(a=$,l(a.object)),B=d(_,L,z,F),B&&p(_,L,z,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,b(_,k,z,L),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,k,z){const L=z.wireframe===!0;let F=i[_.id];F===void 0&&(F={},i[_.id]=F);let B=F[k.id];B===void 0&&(B={},F[k.id]=B);let $=B[L];return $===void 0&&($=f(c()),B[L]=$),$}function f(_){const k=[],z=[],L=[];for(let F=0;F<e;F++)k[F]=0,z[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:z,attributeDivisors:L,object:_,attributes:{},index:null}}function d(_,k,z,L){const F=a.attributes,B=k.attributes;let $=0;const Y=z.getAttributes();for(const G in Y)if(Y[G].location>=0){const dt=F[G];let st=B[G];if(st===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),dt===void 0||dt.attribute!==st||st&&dt.data!==st.data)return!0;$++}return a.attributesNum!==$||a.index!==L}function p(_,k,z,L){const F={},B=k.attributes;let $=0;const Y=z.getAttributes();for(const G in Y)if(Y[G].location>=0){let dt=B[G];dt===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor));const st={};st.attribute=dt,dt&&dt.data&&(st.data=dt.data),F[G]=st,$++}a.attributes=F,a.attributesNum=$,a.index=L}function v(){const _=a.newAttributes;for(let k=0,z=_.length;k<z;k++)_[k]=0}function g(_){m(_,0)}function m(_,k){const z=a.newAttributes,L=a.enabledAttributes,F=a.attributeDivisors;z[_]=1,L[_]===0&&(s.enableVertexAttribArray(_),L[_]=1),F[_]!==k&&(s.vertexAttribDivisor(_,k),F[_]=k)}function x(){const _=a.newAttributes,k=a.enabledAttributes;for(let z=0,L=k.length;z<L;z++)k[z]!==_[z]&&(s.disableVertexAttribArray(z),k[z]=0)}function y(_,k,z,L,F,B,$){$===!0?s.vertexAttribIPointer(_,k,z,F,B):s.vertexAttribPointer(_,k,z,L,F,B)}function b(_,k,z,L){v();const F=L.attributes,B=z.getAttributes(),$=k.defaultAttributeValues;for(const Y in B){const G=B[Y];if(G.location>=0){let ct=F[Y];if(ct===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),ct!==void 0){const dt=ct.normalized,st=ct.itemSize,Lt=t.get(ct);if(Lt===void 0)continue;const ae=Lt.buffer,q=Lt.type,at=Lt.bytesPerElement,yt=q===s.INT||q===s.UNSIGNED_INT||ct.gpuType===Kc;if(ct.isInterleavedBufferAttribute){const lt=ct.data,Ut=lt.stride,Ot=ct.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let zt=0;zt<G.locationSize;zt++)y(G.location+zt,st/G.locationSize,q,dt,Ut*at,(Ot+st/G.locationSize*zt)*at,yt)}else{if(ct.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt,ct.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);s.bindBuffer(s.ARRAY_BUFFER,ae);for(let lt=0;lt<G.locationSize;lt++)y(G.location+lt,st/G.locationSize,q,dt,st*at,st/G.locationSize*lt*at,yt)}}else if($!==void 0){const dt=$[Y];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(G.location,dt);break;case 3:s.vertexAttrib3fv(G.location,dt);break;case 4:s.vertexAttrib4fv(G.location,dt);break;default:s.vertexAttrib1fv(G.location,dt)}}}}x()}function A(){C();for(const _ in i){const k=i[_];for(const z in k){const L=k[z];for(const F in L)h(L[F].object),delete L[F];delete k[z]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const k=i[_.id];for(const z in k){const L=k[z];for(const F in L)h(L[F].object),delete L[F];delete k[z]}delete i[_.id]}function S(_){for(const k in i){const z=i[k];if(z[_.id]===void 0)continue;const L=z[_.id];for(const F in L)h(L[F].object),delete L[F];delete z[_.id]}}function C(){M(),r=!0,a!==n&&(a=n,l(a.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function kv(s,t,e){let i;function n(l){i=l}function a(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)r(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Dv(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){return!(S!==Xi&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const C=S===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Rs&&i.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==as&&!C)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:w}}function Lv(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new dn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||a&&!g)a?h(null):l();else{const x=a?0:i,y=x*4;let b=m.clippingState||null;c.value=b,b=h(p,f,y,d);for(let A=0;A!==y;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=d;y!==v;++y,b+=4)r.copy(u[y]).applyMatrix4(x,o),r.normal.toArray(g,b),g[b+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Iv(s){let t=new WeakMap;function e(r,o){return o===er?r.mapping=da:o===sc&&(r.mapping=fa),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===er||o===sc)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new W0(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",n),e(l.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class nh extends mf{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ta=4,cu=[.125,.215,.35,.446,.526,.582],mn=20,pl=new nh,hu=new nt;let ml=null,gl=0,vl=0,xl=!1;const fn=(1+Math.sqrt(5))/2,Bn=1/fn,uu=[new P(-fn,Bn,0),new P(fn,Bn,0),new P(-Bn,0,fn),new P(Bn,0,fn),new P(0,fn,-Bn),new P(0,fn,Bn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class ar{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,gl,vl),this._renderer.xr.enabled=xl,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===da||t.mapping===fa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:rs,format:Xi,colorSpace:ba,depthBuffer:!1},n=du(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(a)),this._blurMaterial=Nv(a,t,e)}return n}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,pl)}_sceneToCubeUV(t,e,i,n){const o=new li(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(hu),h.toneMapping=qs,h.autoClear=!1;const d=new ei({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),p=new pt(new oe,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(hu),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):x===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const y=this._cubeSize;Nr(n,x*y,m>2?y:0,y,y),h.setRenderTarget(n),v&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===da||t.mapping===fa;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new pt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;Nr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,pl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=uu[(n-a-1)%uu.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pt(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*mn-1),v=a/p,g=isFinite(a)?1+Math.floor(h*v):mn;g>mn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mn}`);const m=[];let x=0;for(let S=0;S<mn;++S){const C=S/v,M=Math.exp(-C*C/2);m.push(M),S===0?x+=M:S<g&&(x+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-i;const b=this._sizeLods[n],A=3*b*(n>y-ta?n-y+ta:0),w=4*(this._cubeSize-b);Nr(e,A,w,3*b,2*b),c.setRenderTarget(e),c.render(u,pl)}}function Uv(s){const t=[],e=[],i=[];let n=s;const a=s-ta+1+cu.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let c=1/o;r>s-ta?c=cu[r-s+ta-1]:r===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*d),y=new Float32Array(g*p*d),b=new Float32Array(m*p*d);for(let w=0;w<d;w++){const S=w%3*2/3-1,C=w>2?0:-1,M=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];x.set(M,v*p*w),y.set(f,g*p*w);const _=[w,w,w,w,w,w];b.set(_,m*p*w)}const A=new ve;A.setAttribute("position",new be(x,v)),A.setAttribute("uv",new be(y,g)),A.setAttribute("faceIndex",new be(b,m)),t.push(A),n>ta&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function du(s,t,e){const i=new Ui(s,t,e);return i.texture.mapping=ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Nv(s,t,e){const i=new Float32Array(mn),n=new P(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:mn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function fu(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function pu(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function zv(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===er||c===sc,h=c===da||c===fa;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new ar(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new ar(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function n(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Fv(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&$a("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Ov(s,t,e,i){const n={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",r),delete n[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",r),n[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let y=0,b=x.length;y<b;y+=3){const A=x[y+0],w=x[y+1],S=x[y+2];f.push(A,w,w,S,S,A)}}else if(p!==void 0){const x=p.array;v=p.version;for(let y=0,b=x.length/3-1;y<b;y+=3){const A=y+0,w=y+1,S=y+2;f.push(A,w,w,S,S,A)}}else return;const g=new(of(f)?ff:df)(f,1);g.version=v;const m=a.get(u);m&&t.remove(m),a.set(u,g)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Bv(s,t,e){let i;function n(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,d){s.drawElements(i,d,a,f*r),e.update(d,i,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(i,d,a,f*r,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/r,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,a,f,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*v[x];e.update(m,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Gv(s,t,e){const i=new WeakMap,n=new we;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let _=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let A=o.attributes.position.count*b,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const S=new Float32Array(A*w*4*u),C=new cf(S,A,w,u);C.type=as,C.needsUpdate=!0;const M=b*4;for(let k=0;k<u;k++){const z=m[k],L=x[k],F=y[k],B=A*w*4*k;for(let $=0;$<z.count;$++){const Y=$*M;p===!0&&(n.fromBufferAttribute(z,$),S[B+Y+0]=n.x,S[B+Y+1]=n.y,S[B+Y+2]=n.z,S[B+Y+3]=0),v===!0&&(n.fromBufferAttribute(L,$),S[B+Y+4]=n.x,S[B+Y+5]=n.y,S[B+Y+6]=n.z,S[B+Y+7]=0),g===!0&&(n.fromBufferAttribute(F,$),S[B+Y+8]=n.x,S[B+Y+9]=n.y,S[B+Y+10]=n.z,S[B+Y+11]=F.itemSize===4?n.w:1)}}f={count:u,texture:C,size:new j(A,w)},i.set(o,f),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function Vv(s,t,e,i){let n=new WeakMap;function a(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function r(){n=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class xf extends ii{constructor(t,e,i,n,a,r,o,c,l,h=na){if(h!==na&&h!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===na&&(i=Mn),i===void 0&&h===ma&&(i=pa),super(null,n,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pi,this.minFilter=c!==void 0?c:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const yf=new ii,mu=new xf(1,1),bf=new cf,_f=new P0,Mf=new gf,gu=[],vu=[],xu=new Float32Array(16),yu=new Float32Array(9),bu=new Float32Array(4);function Ma(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=gu[n];if(a===void 0&&(a=new Float32Array(n),gu[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Lo(s,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function $v(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function Xv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function Yv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;bu.set(i),s.uniformMatrix2fv(this.addr,!1,bu),Ye(e,i)}}function Kv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;yu.set(i),s.uniformMatrix3fv(this.addr,!1,yu),Ye(e,i)}}function jv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,i))return;xu.set(i),s.uniformMatrix4fv(this.addr,!1,xu),Ye(e,i)}}function Zv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function Qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function t1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function e1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function i1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function s1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function n1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function a1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(mu.compareFunction=rf,a=mu):a=yf,e.setTexture2D(t||a,n)}function r1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||_f,n)}function o1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Mf,n)}function l1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||bf,n)}function c1(s){switch(s){case 5126:return $v;case 35664:return Wv;case 35665:return qv;case 35666:return Xv;case 35674:return Yv;case 35675:return Kv;case 35676:return jv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return i1;case 36295:return s1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return l1}}function h1(s,t){s.uniform1fv(this.addr,t)}function u1(s,t){const e=Ma(t,this.size,2);s.uniform2fv(this.addr,e)}function d1(s,t){const e=Ma(t,this.size,3);s.uniform3fv(this.addr,e)}function f1(s,t){const e=Ma(t,this.size,4);s.uniform4fv(this.addr,e)}function p1(s,t){const e=Ma(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function m1(s,t){const e=Ma(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function g1(s,t){const e=Ma(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function v1(s,t){s.uniform1iv(this.addr,t)}function x1(s,t){s.uniform2iv(this.addr,t)}function y1(s,t){s.uniform3iv(this.addr,t)}function b1(s,t){s.uniform4iv(this.addr,t)}function _1(s,t){s.uniform1uiv(this.addr,t)}function M1(s,t){s.uniform2uiv(this.addr,t)}function w1(s,t){s.uniform3uiv(this.addr,t)}function S1(s,t){s.uniform4uiv(this.addr,t)}function T1(s,t,e){const i=this.cache,n=t.length,a=Lo(e,n);Xe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||yf,a[r])}function E1(s,t,e){const i=this.cache,n=t.length,a=Lo(e,n);Xe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||_f,a[r])}function A1(s,t,e){const i=this.cache,n=t.length,a=Lo(e,n);Xe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Mf,a[r])}function C1(s,t,e){const i=this.cache,n=t.length,a=Lo(e,n);Xe(i,a)||(s.uniform1iv(this.addr,a),Ye(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||bf,a[r])}function R1(s){switch(s){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return v1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return b1;case 5125:return _1;case 36294:return M1;case 36295:return w1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return C1}}class P1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=c1(e.type)}}class k1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R1(e.type)}}class D1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const yl=/(\w+)(\])?(\[|\.)?/g;function _u(s,t){s.seq.push(t),s.map[t.id]=t}function L1(s,t,e){const i=s.name,n=i.length;for(yl.lastIndex=0;;){const a=yl.exec(i),r=yl.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===n){_u(e,l===void 0?new P1(o,s,t):new k1(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new D1(o),_u(e,u)),e=u}}}class po{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);L1(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Mu(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const I1=37297;let U1=0;function N1(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const wu=new Zt;function z1(s){he._getMatrix(wu,he.workingColorSpace,s);const t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case Do:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Su(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+N1(s.getShaderSource(t),r)}else return n}function F1(s,t){const e=z1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O1(s,t){let e;switch(t){case Vd:e="Linear";break;case $d:e="Reinhard";break;case Wd:e="Cineon";break;case Po:e="ACESFilmic";break;case qd:e="AgX";break;case Xd:e="Neutral";break;case c0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zr=new P;function B1(){he.getLuminanceCoefficients(zr);const s=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function G1(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V1(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Wa(s){return s!==""}function Tu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(s){return s.replace($1,q1)}const W1=new Map;function q1(s,t){let e=Qt[t];if(e===void 0){const i=W1.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}const X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(s){return s.replace(X1,Y1)}function Y1(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Cu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===go?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ys&&(t="SHADOWMAP_TYPE_VSM"),t}function j1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case da:case fa:t="ENVMAP_TYPE_CUBE";break;case ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fa:t="ENVMAP_MODE_REFRACTION";break}return t}function J1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gd:t="ENVMAP_BLENDING_MULTIPLY";break;case o0:t="ENVMAP_BLENDING_MIX";break;case l0:t="ENVMAP_BLENDING_ADD";break}return t}function Q1(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function tx(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=K1(e),l=j1(e),h=Z1(e),u=J1(e),f=Q1(e),d=H1(e),p=G1(a),v=n.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(g=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qs?"#define TONE_MAPPING":"",e.toneMapping!==qs?Qt.tonemapping_pars_fragment:"",e.toneMapping!==qs?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),B1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),r=Lc(r),r=Tu(r,e),r=Eu(r,e),o=Lc(o),o=Tu(o,e),o=Eu(o,e),r=Au(r),o=Au(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+g+r,b=x+m+o,A=Mu(n,n.VERTEX_SHADER,y),w=Mu(n,n.FRAGMENT_SHADER,b);n.attachShader(v,A),n.attachShader(v,w),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function S(k){if(s.debug.checkShaderErrors){const z=n.getProgramInfoLog(v).trim(),L=n.getShaderInfoLog(A).trim(),F=n.getShaderInfoLog(w).trim();let B=!0,$=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,A,w);else{const Y=Su(n,A,"vertex"),G=Su(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+z+`
`+Y+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||F==="")&&($=!1);$&&(k.diagnostics={runnable:B,programLog:z,vertexShader:{log:L,prefix:g},fragmentShader:{log:F,prefix:m}})}n.deleteShader(A),n.deleteShader(w),C=new po(n,v),M=V1(n,v)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(v,I1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let ex=0;class ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sx(t),e.set(t,i)),i}}class sx{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}}function nx(s,t,e,i,n,a,r){const o=new hf,c=new ix,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures;let d=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,k,z,L){const F=z.fog,B=L.geometry,$=M.isMeshStandardMaterial?z.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),G=Y&&Y.mapping===ko?Y.image.height:null,ct=p[M.type];M.precision!==null&&(d=n.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const dt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,st=dt!==void 0?dt.length:0;let Lt=0;B.morphAttributes.position!==void 0&&(Lt=1),B.morphAttributes.normal!==void 0&&(Lt=2),B.morphAttributes.color!==void 0&&(Lt=3);let ae,q,at,yt;if(ct){const xe=ts[ct];ae=xe.vertexShader,q=xe.fragmentShader}else ae=M.vertexShader,q=M.fragmentShader,c.update(M),at=c.getVertexShaderID(M),yt=c.getFragmentShaderID(M);const lt=s.getRenderTarget(),Ut=s.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,zt=L.isBatchedMesh===!0,Yt=!!M.map,Z=!!M.matcap,ot=!!Y,D=!!M.aoMap,St=!!M.lightMap,et=!!M.bumpMap,Mt=!!M.normalMap,ft=!!M.displacementMap,Bt=!!M.emissiveMap,Tt=!!M.metalnessMap,R=!!M.roughnessMap,T=M.anisotropy>0,O=M.clearcoat>0,X=M.dispersion>0,Q=M.iridescence>0,K=M.sheen>0,Rt=M.transmission>0,vt=T&&!!M.anisotropyMap,Et=O&&!!M.clearcoatMap,ie=O&&!!M.clearcoatNormalMap,rt=O&&!!M.clearcoatRoughnessMap,At=Q&&!!M.iridescenceMap,Ht=Q&&!!M.iridescenceThicknessMap,Gt=K&&!!M.sheenColorMap,Ct=K&&!!M.sheenRoughnessMap,le=!!M.specularMap,Jt=!!M.specularColorMap,Se=!!M.specularIntensityMap,I=Rt&&!!M.transmissionMap,xt=Rt&&!!M.thicknessMap,W=!!M.gradientMap,J=!!M.alphaMap,wt=M.alphaTest>0,bt=!!M.alphaHash,Kt=!!M.extensions;let Be=qs;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Be=s.toneMapping);const ni={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:q,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:zt,batchingColor:zt&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ba,alphaToCoverage:!!M.alphaToCoverage,map:Yt,matcap:Z,envMap:ot,envMapMode:ot&&Y.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:St,bumpMap:et,normalMap:Mt,displacementMap:f&&ft,emissiveMap:Bt,normalMapObjectSpace:Mt&&M.normalMapType===f0,normalMapTangentSpace:Mt&&M.normalMapType===af,metalnessMap:Tt,roughnessMap:R,anisotropy:T,anisotropyMap:vt,clearcoat:O,clearcoatMap:Et,clearcoatNormalMap:ie,clearcoatRoughnessMap:rt,dispersion:X,iridescence:Q,iridescenceMap:At,iridescenceThicknessMap:Ht,sheen:K,sheenColorMap:Gt,sheenRoughnessMap:Ct,specularMap:le,specularColorMap:Jt,specularIntensityMap:Se,transmission:Rt,transmissionMap:I,thicknessMap:xt,gradientMap:W,opaque:M.transparent===!1&&M.blending===yn&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:wt,alphaHash:bt,combine:M.combine,mapUv:Yt&&v(M.map.channel),aoMapUv:D&&v(M.aoMap.channel),lightMapUv:St&&v(M.lightMap.channel),bumpMapUv:et&&v(M.bumpMap.channel),normalMapUv:Mt&&v(M.normalMap.channel),displacementMapUv:ft&&v(M.displacementMap.channel),emissiveMapUv:Bt&&v(M.emissiveMap.channel),metalnessMapUv:Tt&&v(M.metalnessMap.channel),roughnessMapUv:R&&v(M.roughnessMap.channel),anisotropyMapUv:vt&&v(M.anisotropyMap.channel),clearcoatMapUv:Et&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(M.sheenRoughnessMap.channel),specularMapUv:le&&v(M.specularMap.channel),specularColorMapUv:Jt&&v(M.specularColorMap.channel),specularIntensityMapUv:Se&&v(M.specularIntensityMap.channel),transmissionMapUv:I&&v(M.transmissionMap.channel),thicknessMapUv:xt&&v(M.thicknessMap.channel),alphaMapUv:J&&v(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Mt||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Yt||J),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Lt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:Be,decodeVideoTexture:Yt&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:Bt&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mi,flipSided:M.side===ci,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Kt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&M.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ni.vertexUv1s=l.has(1),ni.vertexUv2s=l.has(2),ni.vertexUv3s=l.has(3),l.clear(),ni}function m(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const k in M.defines)_.push(k),_.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(x(_,M),y(_,M),_.push(s.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function x(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){const _=p[M.type];let k;if(_){const z=ts[_];k=nr.clone(z.uniforms)}else k=M.uniforms;return k}function A(M,_){let k;for(let z=0,L=h.length;z<L;z++){const F=h[z];if(F.cacheKey===_){k=F,++k.usedTimes;break}}return k===void 0&&(k=new tx(s,_,M,a),h.push(k)),k}function w(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function S(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:C}}function ax(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function rx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ru(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pu(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u,f,d,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function o(u,f,d,p,v,g){const m=r(u,f,d,p,v,g);d.transmission>0?i.push(m):d.transparent===!0?n.push(m):e.push(m)}function c(u,f,d,p,v,g){const m=r(u,f,d,p,v,g);d.transmission>0?i.unshift(m):d.transparent===!0?n.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||rx),i.length>1&&i.sort(f||Ru),n.length>1&&n.sort(f||Ru)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:c,finish:h,sort:l}}function ox(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Pu,s.set(i,[r])):n>=a.length?(r=new Pu,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function lx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new nt};break;case"SpotLight":e={position:new P,direction:new P,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":e={color:new nt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function cx(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let hx=0;function ux(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dx(s){const t=new lx,e=cx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const n=new P,a=new de,r=new de;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,x=0,y=0,b=0,A=0,w=0,S=0;l.sort(ux);for(let M=0,_=l.length;M<_;M++){const k=l[M],z=k.color,L=k.intensity,F=k.distance,B=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=z.r*L,u+=z.g*L,f+=z.b*L;else if(k.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(k.sh.coefficients[$],L);S++}else if(k.isDirectionalLight){const $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,G=e.get(k);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=B,i.directionalShadowMatrix[d]=k.shadow.matrix,x++}i.directional[d]=$,d++}else if(k.isSpotLight){const $=t.get(k);$.position.setFromMatrixPosition(k.matrixWorld),$.color.copy(z).multiplyScalar(L),$.distance=F,$.coneCos=Math.cos(k.angle),$.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),$.decay=k.decay,i.spot[v]=$;const Y=k.shadow;if(k.map&&(i.spotLightMap[A]=k.map,A++,Y.updateMatrices(k),k.castShadow&&w++),i.spotLightMatrix[v]=Y.matrix,k.castShadow){const G=e.get(k);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=B,b++}v++}else if(k.isRectAreaLight){const $=t.get(k);$.color.copy(z).multiplyScalar(L),$.halfWidth.set(k.width*.5,0,0),$.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=$,g++}else if(k.isPointLight){const $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),$.distance=k.distance,$.decay=k.decay,k.castShadow){const Y=k.shadow,G=e.get(k);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=k.shadow.matrix,y++}i.point[p]=$,p++}else if(k.isHemisphereLight){const $=t.get(k);$.skyColor.copy(k.color).multiplyScalar(L),$.groundColor.copy(k.groundColor).multiplyScalar(L),i.hemi[m]=$,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=b+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=S,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=S,i.version=hx++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const y=l[m];if(y.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),u++}else if(y.isSpotLight){const b=i.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const b=i.rectArea[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),r.identity(),a.copy(y.matrixWorld),a.premultiply(g),r.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),p++}else if(y.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const b=i.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function ku(s){const t=new dx(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function fx(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new ku(s),t.set(n,[o])):a>=r.length?(o=new ku(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class px extends Qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=u0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mx extends Qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`;function xx(s,t,e){let i=new sh;const n=new j,a=new j,r=new we,o=new px({depthPacking:d0}),c=new mx,l={},h=e.maxTextureSize,u={[Ks]:ci,[ci]:Ks,[mi]:mi},f=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:gx,fragmentShader:vx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ve;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let m=this.type;this.render=function(w,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const M=s.getRenderTarget(),_=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Ss),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const L=m!==ys&&this.type===ys,F=m===ys&&this.type!==ys;for(let B=0,$=w.length;B<$;B++){const Y=w[B],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const ct=G.getFrameExtents();if(n.multiply(ct),a.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/ct.x),n.x=a.x*ct.x,G.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/ct.y),n.y=a.y*ct.y,G.mapSize.y=a.y)),G.map===null||L===!0||F===!0){const st=this.type!==ys?{minFilter:Pi,magFilter:Pi}:{};G.map!==null&&G.map.dispose(),G.map=new Ui(n.x,n.y,st),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const dt=G.getViewportCount();for(let st=0;st<dt;st++){const Lt=G.getViewport(st);r.set(a.x*Lt.x,a.y*Lt.y,a.x*Lt.z,a.y*Lt.w),z.viewport(r),G.updateMatrices(Y,st),i=G.getFrustum(),b(S,C,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===ys&&x(G,C),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,_,k)};function x(w,S){const C=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ui(n.x,n.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,C,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,C,d,v,null)}function y(w,S,C,M){let _=null;const k=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)_=k;else if(_=C.isPointLight===!0?c:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const z=_.uuid,L=S.uuid;let F=l[z];F===void 0&&(F={},l[z]=F);let B=F[L];B===void 0&&(B=_.clone(),F[L]=B,S.addEventListener("dispose",A)),_=B}if(_.visible=S.visible,_.wireframe=S.wireframe,M===ys?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const z=s.properties.get(_);z.light=C}return _}function b(w,S,C,M,_){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===ys)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const L=t.update(w),F=w.material;if(Array.isArray(F)){const B=L.groups;for(let $=0,Y=B.length;$<Y;$++){const G=B[$],ct=F[G.materialIndex];if(ct&&ct.visible){const dt=y(w,ct,M,_);w.onBeforeShadow(s,w,S,C,L,dt,G),s.renderBufferDirect(C,null,L,dt,w,G),w.onAfterShadow(s,w,S,C,L,dt,G)}}}else if(F.visible){const B=y(w,F,M,_);w.onBeforeShadow(s,w,S,C,L,B,null),s.renderBufferDirect(C,null,L,B,w,null),w.onAfterShadow(s,w,S,C,L,B,null)}}const z=w.children;for(let L=0,F=z.length;L<F;L++)b(z[L],S,C,M,_)}function A(w){w.target.removeEventListener("dispose",A);for(const C in l){const M=l[C],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const yx={[jl]:Zl,[Jl]:ec,[Ql]:ic,[ua]:tc,[Zl]:jl,[ec]:Jl,[ic]:Ql,[tc]:ua};function bx(s,t){function e(){let I=!1;const xt=new we;let W=null;const J=new we(0,0,0,0);return{setMask:function(wt){W!==wt&&!I&&(s.colorMask(wt,wt,wt,wt),W=wt)},setLocked:function(wt){I=wt},setClear:function(wt,bt,Kt,Be,ni){ni===!0&&(wt*=Be,bt*=Be,Kt*=Be),xt.set(wt,bt,Kt,Be),J.equals(xt)===!1&&(s.clearColor(wt,bt,Kt,Be),J.copy(xt))},reset:function(){I=!1,W=null,J.set(-1,0,0,0)}}}function i(){let I=!1,xt=!1,W=null,J=null,wt=null;return{setReversed:function(bt){if(xt!==bt){const Kt=t.get("EXT_clip_control");xt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);const Be=wt;wt=null,this.setClear(Be)}xt=bt},getReversed:function(){return xt},setTest:function(bt){bt?lt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(bt){W!==bt&&!I&&(s.depthMask(bt),W=bt)},setFunc:function(bt){if(xt&&(bt=yx[bt]),J!==bt){switch(bt){case jl:s.depthFunc(s.NEVER);break;case Zl:s.depthFunc(s.ALWAYS);break;case Jl:s.depthFunc(s.LESS);break;case ua:s.depthFunc(s.LEQUAL);break;case Ql:s.depthFunc(s.EQUAL);break;case tc:s.depthFunc(s.GEQUAL);break;case ec:s.depthFunc(s.GREATER);break;case ic:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=bt}},setLocked:function(bt){I=bt},setClear:function(bt){wt!==bt&&(xt&&(bt=1-bt),s.clearDepth(bt),wt=bt)},reset:function(){I=!1,W=null,J=null,wt=null,xt=!1}}}function n(){let I=!1,xt=null,W=null,J=null,wt=null,bt=null,Kt=null,Be=null,ni=null;return{setTest:function(xe){I||(xe?lt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(xe){xt!==xe&&!I&&(s.stencilMask(xe),xt=xe)},setFunc:function(xe,Ni,hs){(W!==xe||J!==Ni||wt!==hs)&&(s.stencilFunc(xe,Ni,hs),W=xe,J=Ni,wt=hs)},setOp:function(xe,Ni,hs){(bt!==xe||Kt!==Ni||Be!==hs)&&(s.stencilOp(xe,Ni,hs),bt=xe,Kt=Ni,Be=hs)},setLocked:function(xe){I=xe},setClear:function(xe){ni!==xe&&(s.clearStencil(xe),ni=xe)},reset:function(){I=!1,xt=null,W=null,J=null,wt=null,bt=null,Kt=null,Be=null,ni=null}}}const a=new e,r=new i,o=new n,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,y=null,b=null,A=null,w=null,S=new nt(0,0,0),C=0,M=!1,_=null,k=null,z=null,L=null,F=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Y=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=Y>=2);let ct=null,dt={};const st=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),ae=new we().fromArray(st),q=new we().fromArray(Lt);function at(I,xt,W,J){const wt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(I,bt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<W;Kt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(xt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return bt}const yt={};yt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(s.DEPTH_TEST),r.setFunc(ua),et(!1),Mt(Fh),lt(s.CULL_FACE),D(Ss);function lt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ot(I,xt){return u[I]!==xt?(s.bindFramebuffer(I,xt),u[I]=xt,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=xt),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function zt(I,xt){let W=d,J=!1;if(I){W=f.get(xt),W===void 0&&(W=[],f.set(xt,W));const wt=I.textures;if(W.length!==wt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Kt=wt.length;bt<Kt;bt++)W[bt]=s.COLOR_ATTACHMENT0+bt;W.length=wt.length,J=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,J=!0);J&&s.drawBuffers(W)}function Yt(I){return p!==I?(s.useProgram(I),p=I,!0):!1}const Z={[pn]:s.FUNC_ADD,[$p]:s.FUNC_SUBTRACT,[Wp]:s.FUNC_REVERSE_SUBTRACT};Z[qp]=s.MIN,Z[Xp]=s.MAX;const ot={[Yp]:s.ZERO,[Kp]:s.ONE,[jp]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[i0]:s.SRC_ALPHA_SATURATE,[t0]:s.DST_COLOR,[Jp]:s.DST_ALPHA,[Zp]:s.ONE_MINUS_SRC_COLOR,[Kl]:s.ONE_MINUS_SRC_ALPHA,[e0]:s.ONE_MINUS_DST_COLOR,[Qp]:s.ONE_MINUS_DST_ALPHA,[s0]:s.CONSTANT_COLOR,[n0]:s.ONE_MINUS_CONSTANT_COLOR,[a0]:s.CONSTANT_ALPHA,[r0]:s.ONE_MINUS_CONSTANT_ALPHA};function D(I,xt,W,J,wt,bt,Kt,Be,ni,xe){if(I===Ss){v===!0&&(Ut(s.BLEND),v=!1);return}if(v===!1&&(lt(s.BLEND),v=!0),I!==Vp){if(I!==g||xe!==M){if((m!==pn||b!==pn)&&(s.blendEquation(s.FUNC_ADD),m=pn,b=pn),xe)switch(I){case yn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFunc(s.ONE,s.ONE);break;case Oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case yn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,y=null,A=null,w=null,S.set(0,0,0),C=0,g=I,M=xe}return}wt=wt||xt,bt=bt||W,Kt=Kt||J,(xt!==m||wt!==b)&&(s.blendEquationSeparate(Z[xt],Z[wt]),m=xt,b=wt),(W!==x||J!==y||bt!==A||Kt!==w)&&(s.blendFuncSeparate(ot[W],ot[J],ot[bt],ot[Kt]),x=W,y=J,A=bt,w=Kt),(Be.equals(S)===!1||ni!==C)&&(s.blendColor(Be.r,Be.g,Be.b,ni),S.copy(Be),C=ni),g=I,M=!1}function St(I,xt){I.side===mi?Ut(s.CULL_FACE):lt(s.CULL_FACE);let W=I.side===ci;xt&&(W=!W),et(W),I.blending===yn&&I.transparent===!1?D(Ss):D(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Bt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(I){_!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),_=I)}function Mt(I){I!==Hp?(lt(s.CULL_FACE),I!==k&&(I===Fh?s.cullFace(s.BACK):I===Gp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),k=I}function ft(I){I!==z&&($&&s.lineWidth(I),z=I)}function Bt(I,xt,W){I?(lt(s.POLYGON_OFFSET_FILL),(L!==xt||F!==W)&&(s.polygonOffset(xt,W),L=xt,F=W)):Ut(s.POLYGON_OFFSET_FILL)}function Tt(I){I?lt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function R(I){I===void 0&&(I=s.TEXTURE0+B-1),ct!==I&&(s.activeTexture(I),ct=I)}function T(I,xt,W){W===void 0&&(ct===null?W=s.TEXTURE0+B-1:W=ct);let J=dt[W];J===void 0&&(J={type:void 0,texture:void 0},dt[W]=J),(J.type!==I||J.texture!==xt)&&(ct!==W&&(s.activeTexture(W),ct=W),s.bindTexture(I,xt||yt[I]),J.type=I,J.texture=xt)}function O(){const I=dt[ct];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function X(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ht(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(I){ae.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),ae.copy(I))}function Ct(I){q.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),q.copy(I))}function le(I,xt){let W=l.get(xt);W===void 0&&(W=new WeakMap,l.set(xt,W));let J=W.get(I);J===void 0&&(J=s.getUniformBlockIndex(xt,I.name),W.set(I,J))}function Jt(I,xt){const J=l.get(xt).get(I);c.get(xt)!==J&&(s.uniformBlockBinding(xt,J,I.__bindingPointIndex),c.set(xt,J))}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,dt={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,y=null,b=null,A=null,w=null,S=new nt(0,0,0),C=0,M=!1,_=null,k=null,z=null,L=null,F=null,ae.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:Ut,bindFramebuffer:Ot,drawBuffers:zt,useProgram:Yt,setBlending:D,setMaterial:St,setFlipSided:et,setCullFace:Mt,setLineWidth:ft,setPolygonOffset:Bt,setScissorTest:Tt,activeTexture:R,bindTexture:T,unbindTexture:O,compressedTexImage2D:X,compressedTexImage3D:Q,texImage2D:At,texImage3D:Ht,updateUBOMapping:le,uniformBlockBinding:Jt,texStorage2D:ie,texStorage3D:rt,texSubImage2D:K,texSubImage3D:Rt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Et,scissor:Gt,viewport:Ct,reset:Se}}function Du(s,t,e,i){const n=_x(i);switch(e){case Jd:return s*t;case tf:return s*t;case ef:return s*t*2;case Jc:return s*t/n.components*n.byteLength;case Qc:return s*t/n.components*n.byteLength;case sf:return s*t*2/n.components*n.byteLength;case th:return s*t*2/n.components*n.byteLength;case Qd:return s*t*3/n.components*n.byteLength;case Xi:return s*t*4/n.components*n.byteLength;case eh:return s*t*4/n.components*n.byteLength;case oo:case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rc:case lc:return Math.max(s,16)*Math.max(t,8)/4;case ac:case oc:return Math.max(s,8)*Math.max(t,8)/2;case cc:case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case uo:case Ec:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nf:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Rc:case Pc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _x(s){switch(s){case Rs:case Kd:return{byteLength:1,components:1};case ir:case jd:case rs:return{byteLength:2,components:1};case jc:case Zc:return{byteLength:2,components:4};case Mn:case Kc:case as:return{byteLength:4,components:1};case Zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Mx(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new j,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return d?new OffscreenCanvas(R,T):sr("canvas")}function v(R,T,O){let X=1;const Q=Tt(R);if((Q.width>O||Q.height>O)&&(X=O/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const K=Math.floor(X*Q.width),Rt=Math.floor(X*Q.height);u===void 0&&(u=p(K,Rt));const vt=T?p(K,Rt):u;return vt.width=K,vt.height=Rt,vt.getContext("2d").drawImage(R,0,0,K,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Rt+")."),vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,T,O,X,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=T;if(T===s.RED&&(O===s.FLOAT&&(K=s.R32F),O===s.HALF_FLOAT&&(K=s.R16F),O===s.UNSIGNED_BYTE&&(K=s.R8)),T===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.R8UI),O===s.UNSIGNED_SHORT&&(K=s.R16UI),O===s.UNSIGNED_INT&&(K=s.R32UI),O===s.BYTE&&(K=s.R8I),O===s.SHORT&&(K=s.R16I),O===s.INT&&(K=s.R32I)),T===s.RG&&(O===s.FLOAT&&(K=s.RG32F),O===s.HALF_FLOAT&&(K=s.RG16F),O===s.UNSIGNED_BYTE&&(K=s.RG8)),T===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.RG8UI),O===s.UNSIGNED_SHORT&&(K=s.RG16UI),O===s.UNSIGNED_INT&&(K=s.RG32UI),O===s.BYTE&&(K=s.RG8I),O===s.SHORT&&(K=s.RG16I),O===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.RGB8UI),O===s.UNSIGNED_SHORT&&(K=s.RGB16UI),O===s.UNSIGNED_INT&&(K=s.RGB32UI),O===s.BYTE&&(K=s.RGB8I),O===s.SHORT&&(K=s.RGB16I),O===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),O===s.UNSIGNED_INT&&(K=s.RGBA32UI),O===s.BYTE&&(K=s.RGBA8I),O===s.SHORT&&(K=s.RGBA16I),O===s.INT&&(K=s.RGBA32I)),T===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),T===s.RGBA){const Rt=Q?Do:he.getTransfer(X);O===s.FLOAT&&(K=s.RGBA32F),O===s.HALF_FLOAT&&(K=s.RGBA16F),O===s.UNSIGNED_BYTE&&(K=Rt===ye?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function b(R,T){let O;return R?T===null||T===Mn||T===pa?O=s.DEPTH24_STENCIL8:T===as?O=s.DEPTH32F_STENCIL8:T===ir&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mn||T===pa?O=s.DEPTH_COMPONENT24:T===as?O=s.DEPTH_COMPONENT32F:T===ir&&(O=s.DEPTH_COMPONENT16),O}function A(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pi&&R.minFilter!==qi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){const T=R.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&h.delete(T)}function S(R){const T=R.target;T.removeEventListener("dispose",S),_(T)}function C(R){const T=i.get(R);if(T.__webglInit===void 0)return;const O=R.source,X=f.get(O);if(X){const Q=X[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(X).length===0&&f.delete(O)}i.remove(R)}function M(R){const T=i.get(R);s.deleteTexture(T.__webglTexture);const O=R.source,X=f.get(O);delete X[T.__cacheKey],r.memory.textures--}function _(R){const T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let Q=0;Q<T.__webglFramebuffer[X].length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[X][Q]);else s.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)s.deleteFramebuffer(T.__webglFramebuffer[X]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const O=R.textures;for(let X=0,Q=O.length;X<Q;X++){const K=i.get(O[X]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),r.memory.textures--),i.remove(O[X])}i.remove(R)}let k=0;function z(){k=0}function L(){const R=k;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),k+=1,R}function F(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function B(R,T){const O=i.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,R,T);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+T)}function $(R,T){const O=i.get(R);if(R.version>0&&O.__version!==R.version){q(O,R,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+T)}function Y(R,T){const O=i.get(R);if(R.version>0&&O.__version!==R.version){q(O,R,T);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+T)}function G(R,T){const O=i.get(R);if(R.version>0&&O.__version!==R.version){at(O,R,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+T)}const ct={[Yi]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[nc]:s.MIRRORED_REPEAT},dt={[Pi]:s.NEAREST,[h0]:s.NEAREST_MIPMAP_NEAREST,[vr]:s.NEAREST_MIPMAP_LINEAR,[qi]:s.LINEAR,[qo]:s.LINEAR_MIPMAP_NEAREST,[Ws]:s.LINEAR_MIPMAP_LINEAR},st={[p0]:s.NEVER,[b0]:s.ALWAYS,[m0]:s.LESS,[rf]:s.LEQUAL,[g0]:s.EQUAL,[y0]:s.GEQUAL,[v0]:s.GREATER,[x0]:s.NOTEQUAL};function Lt(R,T){if(T.type===as&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===qi||T.magFilter===qo||T.magFilter===vr||T.magFilter===Ws||T.minFilter===qi||T.minFilter===qo||T.minFilter===vr||T.minFilter===Ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ct[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ct[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ct[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,dt[T.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,dt[T.minFilter]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,st[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pi||T.minFilter!==vr&&T.minFilter!==Ws||T.type===as&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ae(R,T){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));const X=T.source;let Q=f.get(X);Q===void 0&&(Q={},f.set(X,Q));const K=F(T);if(K!==R.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Q[K].usedTimes++;const Rt=Q[R.__cacheKey];Rt!==void 0&&(Q[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(T)),R.__cacheKey=K,R.__webglTexture=Q[K].texture}return O}function q(R,T,O){let X=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=s.TEXTURE_3D);const Q=ae(R,T),K=T.source;e.bindTexture(X,R.__webglTexture,s.TEXTURE0+O);const Rt=i.get(K);if(K.version!==Rt.__version||Q===!0){e.activeTexture(s.TEXTURE0+O);const vt=he.getPrimaries(he.workingColorSpace),Et=T.colorSpace===Vs?null:he.getPrimaries(T.colorSpace),ie=T.colorSpace===Vs||vt===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let rt=v(T.image,!1,n.maxTextureSize);rt=Bt(T,rt);const At=a.convert(T.format,T.colorSpace),Ht=a.convert(T.type);let Gt=y(T.internalFormat,At,Ht,T.colorSpace,T.isVideoTexture);Lt(X,T);let Ct;const le=T.mipmaps,Jt=T.isVideoTexture!==!0,Se=Rt.__version===void 0||Q===!0,I=K.dataReady,xt=A(T,rt);if(T.isDepthTexture)Gt=b(T.format===ma,T.type),Se&&(Jt?e.texStorage2D(s.TEXTURE_2D,1,Gt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Gt,rt.width,rt.height,0,At,Ht,null));else if(T.isDataTexture)if(le.length>0){Jt&&Se&&e.texStorage2D(s.TEXTURE_2D,xt,Gt,le[0].width,le[0].height);for(let W=0,J=le.length;W<J;W++)Ct=le[W],Jt?I&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(s.TEXTURE_2D,W,Gt,Ct.width,Ct.height,0,At,Ht,Ct.data);T.generateMipmaps=!1}else Jt?(Se&&e.texStorage2D(s.TEXTURE_2D,xt,Gt,rt.width,rt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,At,Ht,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Gt,rt.width,rt.height,0,At,Ht,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Jt&&Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Gt,le[0].width,le[0].height,rt.depth);for(let W=0,J=le.length;W<J;W++)if(Ct=le[W],T.format!==Xi)if(At!==null)if(Jt){if(I)if(T.layerUpdates.size>0){const wt=Du(Ct.width,Ct.height,T.format,T.type);for(const bt of T.layerUpdates){const Kt=Ct.data.subarray(bt*wt/Ct.data.BYTES_PER_ELEMENT,(bt+1)*wt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,bt,Ct.width,Ct.height,1,At,Kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Ct.width,Ct.height,rt.depth,At,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Gt,Ct.width,Ct.height,rt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Ct.width,Ct.height,rt.depth,At,Ht,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Gt,Ct.width,Ct.height,rt.depth,0,At,Ht,Ct.data)}else{Jt&&Se&&e.texStorage2D(s.TEXTURE_2D,xt,Gt,le[0].width,le[0].height);for(let W=0,J=le.length;W<J;W++)Ct=le[W],T.format!==Xi?At!==null?Jt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?I&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(s.TEXTURE_2D,W,Gt,Ct.width,Ct.height,0,At,Ht,Ct.data)}else if(T.isDataArrayTexture)if(Jt){if(Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Gt,rt.width,rt.height,rt.depth),I)if(T.layerUpdates.size>0){const W=Du(rt.width,rt.height,T.format,T.type);for(const J of T.layerUpdates){const wt=rt.data.subarray(J*W/rt.data.BYTES_PER_ELEMENT,(J+1)*W/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,rt.width,rt.height,1,At,Ht,wt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,At,Ht,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,rt.width,rt.height,rt.depth,0,At,Ht,rt.data);else if(T.isData3DTexture)Jt?(Se&&e.texStorage3D(s.TEXTURE_3D,xt,Gt,rt.width,rt.height,rt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,At,Ht,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,rt.width,rt.height,rt.depth,0,At,Ht,rt.data);else if(T.isFramebufferTexture){if(Se)if(Jt)e.texStorage2D(s.TEXTURE_2D,xt,Gt,rt.width,rt.height);else{let W=rt.width,J=rt.height;for(let wt=0;wt<xt;wt++)e.texImage2D(s.TEXTURE_2D,wt,Gt,W,J,0,At,Ht,null),W>>=1,J>>=1}}else if(le.length>0){if(Jt&&Se){const W=Tt(le[0]);e.texStorage2D(s.TEXTURE_2D,xt,Gt,W.width,W.height)}for(let W=0,J=le.length;W<J;W++)Ct=le[W],Jt?I&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,At,Ht,Ct):e.texImage2D(s.TEXTURE_2D,W,Gt,At,Ht,Ct);T.generateMipmaps=!1}else if(Jt){if(Se){const W=Tt(rt);e.texStorage2D(s.TEXTURE_2D,xt,Gt,W.width,W.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ht,rt)}else e.texImage2D(s.TEXTURE_2D,0,Gt,At,Ht,rt);g(T)&&m(X),Rt.__version=K.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function at(R,T,O){if(T.image.length!==6)return;const X=ae(R,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);const K=i.get(Q);if(Q.version!==K.__version||X===!0){e.activeTexture(s.TEXTURE0+O);const Rt=he.getPrimaries(he.workingColorSpace),vt=T.colorSpace===Vs?null:he.getPrimaries(T.colorSpace),Et=T.colorSpace===Vs||Rt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const ie=T.isCompressedTexture||T.image[0].isCompressedTexture,rt=T.image[0]&&T.image[0].isDataTexture,At=[];for(let J=0;J<6;J++)!ie&&!rt?At[J]=v(T.image[J],!0,n.maxCubemapSize):At[J]=rt?T.image[J].image:T.image[J],At[J]=Bt(T,At[J]);const Ht=At[0],Gt=a.convert(T.format,T.colorSpace),Ct=a.convert(T.type),le=y(T.internalFormat,Gt,Ct,T.colorSpace),Jt=T.isVideoTexture!==!0,Se=K.__version===void 0||X===!0,I=Q.dataReady;let xt=A(T,Ht);Lt(s.TEXTURE_CUBE_MAP,T);let W;if(ie){Jt&&Se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,le,Ht.width,Ht.height);for(let J=0;J<6;J++){W=At[J].mipmaps;for(let wt=0;wt<W.length;wt++){const bt=W[wt];T.format!==Xi?Gt!==null?Jt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,bt.width,bt.height,Gt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,le,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,0,0,bt.width,bt.height,Gt,Ct,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt,le,bt.width,bt.height,0,Gt,Ct,bt.data)}}}else{if(W=T.mipmaps,Jt&&Se){W.length>0&&xt++;const J=Tt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,le,J.width,J.height)}for(let J=0;J<6;J++)if(rt){Jt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,At[J].width,At[J].height,Gt,Ct,At[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,le,At[J].width,At[J].height,0,Gt,Ct,At[J].data);for(let wt=0;wt<W.length;wt++){const Kt=W[wt].image[J].image;Jt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,Kt.width,Kt.height,Gt,Ct,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,le,Kt.width,Kt.height,0,Gt,Ct,Kt.data)}}else{Jt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Gt,Ct,At[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,le,Gt,Ct,At[J]);for(let wt=0;wt<W.length;wt++){const bt=W[wt];Jt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,0,0,Gt,Ct,bt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,wt+1,le,Gt,Ct,bt.image[J])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),K.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function yt(R,T,O,X,Q,K){const Rt=a.convert(O.format,O.colorSpace),vt=a.convert(O.type),Et=y(O.internalFormat,Rt,vt,O.colorSpace),ie=i.get(T),rt=i.get(O);if(rt.__renderTarget=T,!ie.__hasExternalTextures){const At=Math.max(1,T.width>>K),Ht=Math.max(1,T.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,Et,At,Ht,T.depth,0,Rt,vt,null):e.texImage2D(Q,K,Et,At,Ht,0,Rt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,Q,rt.__webglTexture,0,et(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,Q,rt.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(R,T,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){const X=T.depthTexture,Q=X&&X.isDepthTexture?X.type:null,K=b(T.stencilBuffer,Q),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=et(T);Mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,K,T.width,T.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,K,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,K,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,R)}else{const X=T.textures;for(let Q=0;Q<X.length;Q++){const K=X[Q],Rt=a.convert(K.format,K.colorSpace),vt=a.convert(K.type),Et=y(K.internalFormat,Rt,vt,K.colorSpace),ie=et(T);O&&Mt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,Et,T.width,T.height):Mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,Et,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Et,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const Q=X.__webglTexture,K=et(T);if(T.depthTexture.format===na)Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(T.depthTexture.format===ma)Mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ot(R){const T=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const X=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=X}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ut(T.__webglFramebuffer,R)}else if(O){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=s.createRenderbuffer(),lt(T.__webglDepthbuffer[X],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),lt(T.__webglDepthbuffer,R,!1);else{const X=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(R,T,O){const X=i.get(R);T!==void 0&&yt(X.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ot(R)}function Yt(R){const T=R.texture,O=i.get(R),X=i.get(T);R.addEventListener("dispose",S);const Q=R.textures,K=R.isWebGLCubeRenderTarget===!0,Rt=Q.length>1;if(Rt||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=T.version,r.memory.textures++),K){O.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[vt]=[];for(let Et=0;Et<T.mipmaps.length;Et++)O.__webglFramebuffer[vt][Et]=s.createFramebuffer()}else O.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)O.__webglFramebuffer[vt]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let vt=0,Et=Q.length;vt<Et;vt++){const ie=i.get(Q[vt]);ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&Mt(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let vt=0;vt<Q.length;vt++){const Et=Q[vt];O.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[vt]);const ie=a.convert(Et.format,Et.colorSpace),rt=a.convert(Et.type),At=y(Et.internalFormat,ie,rt,Et.colorSpace,R.isXRRenderTarget===!0),Ht=et(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,At,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,O.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)yt(O.__webglFramebuffer[vt][Et],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Et);else yt(O.__webglFramebuffer[vt],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(T)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let vt=0,Et=Q.length;vt<Et;vt++){const ie=Q[vt],rt=i.get(ie);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),Lt(s.TEXTURE_2D,ie),yt(O.__webglFramebuffer,R,ie,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),g(ie)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,X.__webglTexture),Lt(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)yt(O.__webglFramebuffer[Et],R,T,s.COLOR_ATTACHMENT0,vt,Et);else yt(O.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,vt,0);g(T)&&m(vt),e.unbindTexture()}R.depthBuffer&&Ot(R)}function Z(R){const T=R.textures;for(let O=0,X=T.length;O<X;O++){const Q=T[O];if(g(Q)){const K=x(R),Rt=i.get(Q).__webglTexture;e.bindTexture(K,Rt),m(K),e.unbindTexture()}}}const ot=[],D=[];function St(R){if(R.samples>0){if(Mt(R)===!1){const T=R.textures,O=R.width,X=R.height;let Q=s.COLOR_BUFFER_BIT;const K=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(R),vt=T.length>1;if(vt)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const ie=i.get(T[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,O,X,0,0,O,X,Q,s.NEAREST),c===!0&&(ot.length=0,D.length=0,ot.push(s.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(K),D.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const ie=i.get(T[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,ie,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function et(R){return Math.min(n.maxSamples,R.samples)}function Mt(R){const T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(R){const T=r.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Bt(R,T){const O=R.colorSpace,X=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==ba&&O!==Vs&&(he.getTransfer(O)===ye?(X!==Xi||Q!==Rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function Tt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=z,this.setTexture2D=B,this.setTexture2DArray=$,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=zt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Mt}function wx(s,t){function e(i,n=Vs){let a;const r=he.getTransfer(n);if(i===Rs)return s.UNSIGNED_BYTE;if(i===jc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Zd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return s.BYTE;if(i===jd)return s.SHORT;if(i===ir)return s.UNSIGNED_SHORT;if(i===Kc)return s.INT;if(i===Mn)return s.UNSIGNED_INT;if(i===as)return s.FLOAT;if(i===rs)return s.HALF_FLOAT;if(i===Jd)return s.ALPHA;if(i===Qd)return s.RGB;if(i===Xi)return s.RGBA;if(i===tf)return s.LUMINANCE;if(i===ef)return s.LUMINANCE_ALPHA;if(i===na)return s.DEPTH_COMPONENT;if(i===ma)return s.DEPTH_STENCIL;if(i===Jc)return s.RED;if(i===Qc)return s.RED_INTEGER;if(i===sf)return s.RG;if(i===th)return s.RG_INTEGER;if(i===eh)return s.RGBA_INTEGER;if(i===oo||i===lo||i===co||i===ho)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===oo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===oo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===rc||i===oc||i===lc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ac)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cc||i===hc)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===uc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dc||i===fc||i===pc||i===mc||i===gc||i===vc||i===xc||i===yc||i===bc||i===_c||i===Mc||i===wc||i===Sc||i===Tc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===dc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uo||i===Ec||i===Ac)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===uo)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ac)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nf||i===Cc||i===Rc||i===Pc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===uo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Cc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class Sx extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ce extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tx={type:"move"};class bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tx)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`;class Cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ii,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ie({vertexShader:Ex,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rx extends _a{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=new Cx,g=e.getContextAttributes();let m=null,x=null;const y=[],b=[],A=new j;let w=null;const S=new li;S.viewport=new we;const C=new li;C.viewport=new we;const M=[S,C],_=new Sx;let k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=y[q];return at===void 0&&(at=new bl,y[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=y[q];return at===void 0&&(at=new bl,y[q]=at),at.getGripSpace()},this.getHand=function(q){let at=y[q];return at===void 0&&(at=new bl,y[q]=at),at.getHandSpace()};function L(q){const at=b.indexOf(q.inputSource);if(at===-1)return;const yt=y[at];yt!==void 0&&(yt.update(q.inputSource,q.frame,l||r),yt.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){n.removeEventListener("select",L),n.removeEventListener("selectstart",L),n.removeEventListener("selectend",L),n.removeEventListener("squeeze",L),n.removeEventListener("squeezestart",L),n.removeEventListener("squeezeend",L),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",B);for(let q=0;q<y.length;q++){const at=b[q];at!==null&&(b[q]=null,y[q].disconnect(at))}k=null,z=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,n=null,x=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",L),n.addEventListener("selectstart",L),n.addEventListener("selectend",L),n.addEventListener("squeeze",L),n.addEventListener("squeezestart",L),n.addEventListener("squeezeend",L),n.addEventListener("end",F),n.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),n.renderState.layers===void 0){const at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(n,e,at),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ui(d.framebufferWidth,d.framebufferHeight,{format:Xi,type:Rs,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,yt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?ma:na,yt=g.stencil?pa:Mn);const Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:a};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Ut),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ui(f.textureWidth,f.textureHeight,{format:Xi,type:Rs,depthTexture:new xf(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await n.requestReferenceSpace(o),ae.setContext(n),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(q){for(let at=0;at<q.removed.length;at++){const yt=q.removed[at],lt=b.indexOf(yt);lt>=0&&(b[lt]=null,y[lt].disconnect(yt))}for(let at=0;at<q.added.length;at++){const yt=q.added[at];let lt=b.indexOf(yt);if(lt===-1){for(let Ot=0;Ot<y.length;Ot++)if(Ot>=b.length){b.push(yt),lt=Ot;break}else if(b[Ot]===null){b[Ot]=yt,lt=Ot;break}if(lt===-1)break}const Ut=y[lt];Ut&&Ut.connect(yt)}}const $=new P,Y=new P;function G(q,at,yt){$.setFromMatrixPosition(at.matrixWorld),Y.setFromMatrixPosition(yt.matrixWorld);const lt=$.distanceTo(Y),Ut=at.projectionMatrix.elements,Ot=yt.projectionMatrix.elements,zt=Ut[14]/(Ut[10]-1),Yt=Ut[14]/(Ut[10]+1),Z=(Ut[9]+1)/Ut[5],ot=(Ut[9]-1)/Ut[5],D=(Ut[8]-1)/Ut[0],St=(Ot[8]+1)/Ot[0],et=zt*D,Mt=zt*St,ft=lt/(-D+St),Bt=ft*-D;if(at.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Bt),q.translateZ(ft),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ut[10]===-1)q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Tt=zt+ft,R=Yt+ft,T=et-Bt,O=Mt+(lt-Bt),X=Z*Yt/R*Tt,Q=ot*Yt/R*Tt;q.projectionMatrix.makePerspective(T,O,X,Q,Tt,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ct(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let at=q.near,yt=q.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),_.near=C.near=S.near=at,_.far=C.far=S.far=yt,(k!==_.near||z!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),k=_.near,z=_.far),S.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,_.layers.mask=S.layers.mask|C.layers.mask;const lt=q.parent,Ut=_.cameras;ct(_,lt);for(let Ot=0;Ot<Ut.length;Ot++)ct(Ut[Ot],lt);Ut.length===2?G(_,S,C):_.projectionMatrix.copy(S.projectionMatrix),dt(q,_,lt)};function dt(q,at,yt){yt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(yt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Dc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let st=null;function Lt(q,at){if(h=at.getViewerPose(l||r),p=at,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let lt=!1;yt.length!==_.cameras.length&&(_.cameras.length=0,lt=!0);for(let Ot=0;Ot<yt.length;Ot++){const zt=yt[Ot];let Yt=null;if(d!==null)Yt=d.getViewport(zt);else{const ot=u.getViewSubImage(f,zt);Yt=ot.viewport,Ot===0&&(t.setRenderTargetTextures(x,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(x))}let Z=M[Ot];Z===void 0&&(Z=new li,Z.layers.enable(Ot),Z.viewport=new we,M[Ot]=Z),Z.matrix.fromArray(zt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(zt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Ot===0&&(_.matrix.copy(Z.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),lt===!0&&_.cameras.push(Z)}const Ut=n.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Ot=u.getDepthInformation(yt[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,n.renderState)}}for(let yt=0;yt<y.length;yt++){const lt=b[yt],Ut=y[yt];lt!==null&&Ut!==void 0&&Ut.update(lt,at,l||r)}st&&st(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}const ae=new vf;ae.setAnimationLoop(Lt),this.setAnimationLoop=function(q){st=q},this.dispose=function(){}}}const on=new _i,Px=new de;function kx(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,pf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,y,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m)):m.isMeshStandardMaterial?(a(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ci&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ci&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,b=x.envMapRotation;y&&(g.envMap.value=y,on.copy(b),on.x*=-1,on.y*=-1,on.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(on.y*=-1,on.z*=-1),g.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(on)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ci&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Dx(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const b=y.program;i.uniformBlockBinding(x,b)}function l(x,y){let b=n[x.id];b===void 0&&(p(x),b=h(x),n[x.id]=b,x.addEventListener("dispose",g));const A=y.program;i.updateUBOMapping(x,A);const w=t.render.frame;a[x.id]!==w&&(f(x),a[x.id]=w)}function h(x){const y=u();x.__bindingPointIndex=y;const b=s.createBuffer(),A=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,b),b}function u(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=n[x.id],b=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,S=b.length;w<S;w++){const C=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,_=C.length;M<_;M++){const k=C[M];if(d(k,w,M,A)===!0){const z=k.__offset,L=Array.isArray(k.value)?k.value:[k.value];let F=0;for(let B=0;B<L.length;B++){const $=L[B],Y=v($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,z+F,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,F),F+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,y,b,A){const w=x.value,S=y+"_"+b;if(A[S]===void 0)return typeof w=="number"||typeof w=="boolean"?A[S]=w:A[S]=w.clone(),!0;{const C=A[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function p(x){const y=x.uniforms;let b=0;const A=16;for(let S=0,C=y.length;S<C;S++){const M=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,k=M.length;_<k;_++){const z=M[_],L=Array.isArray(z.value)?z.value:[z.value];for(let F=0,B=L.length;F<B;F++){const $=L[F],Y=v($),G=b%A,ct=G%Y.boundary,dt=G+ct;b+=ct,dt!==0&&A-dt<Y.storage&&(b+=A-dt),z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=Y.storage}}}const w=b%A;return w>0&&(b+=A-w),x.__size=b,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const b=r.indexOf(y.__bindingPointIndex);r.splice(b,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function m(){for(const x in n)s.deleteBuffer(n[x]);r=[],n={},a={}}return{bind:c,update:l,dispose:m}}class wf{constructor(t={}){const{canvas:e=M0(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=qs,this.toneMappingExposure=1;const b=this;let A=!1,w=0,S=0,C=null,M=-1,_=null;const k=new we,z=new we;let L=null;const F=new nt(0);let B=0,$=e.width,Y=e.height,G=1,ct=null,dt=null;const st=new we(0,0,$,Y),Lt=new we(0,0,$,Y);let ae=!1;const q=new sh;let at=!1,yt=!1;const lt=new de,Ut=new de,Ot=new P,zt=new we,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function ot(){return C===null?G:1}let D=i;function St(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){const U="webgl2";if(D=St(U,E),D===null)throw St(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let et,Mt,ft,Bt,Tt,R,T,O,X,Q,K,Rt,vt,Et,ie,rt,At,Ht,Gt,Ct,le,Jt,Se,I;function xt(){et=new Fv(D),et.init(),Jt=new wx(D,et),Mt=new Dv(D,et,t,Jt),ft=new bx(D,et),Mt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Bt=new Hv(D),Tt=new ax,R=new Mx(D,et,ft,Tt,Mt,Jt,Bt),T=new Iv(b),O=new zv(b),X=new Y0(D),Se=new Pv(D,X),Q=new Ov(D,X,Bt,Se),K=new Vv(D,Q,X,Bt),Gt=new Gv(D,Mt,R),rt=new Lv(Tt),Rt=new nx(b,T,O,et,Mt,Se,rt),vt=new kx(b,Tt),Et=new ox,ie=new fx(et),Ht=new Rv(b,T,O,ft,K,d,c),At=new xx(b,K,Mt),I=new Dx(D,Bt,Mt,ft),Ct=new kv(D,et,Bt),le=new Bv(D,et,Bt),Bt.programs=Rt.programs,b.capabilities=Mt,b.extensions=et,b.properties=Tt,b.renderLists=Et,b.shadowMap=At,b.state=ft,b.info=Bt}xt();const W=new Rx(b,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize($,Y,!1))},this.getSize=function(E){return E.set($,Y)},this.setSize=function(E,U,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,Y=U,e.width=Math.floor(E*G),e.height=Math.floor(U*G),H===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set($*G,Y*G).floor()},this.setDrawingBufferSize=function(E,U,H){$=E,Y=U,G=H,e.width=Math.floor(E*H),e.height=Math.floor(U*H),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,U,H,V){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,U,H,V),ft.viewport(k.copy(st).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,U,H,V){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,U,H,V),ft.scissor(z.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){ft.setScissorTest(ae=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(E=!0,U=!0,H=!0){let V=0;if(E){let N=!1;if(C!==null){const ht=C.texture.format;N=ht===eh||ht===th||ht===Qc}if(N){const ht=C.texture.type,_t=ht===Rs||ht===Mn||ht===ir||ht===pa||ht===jc||ht===Zc,Pt=Ht.getClearColor(),kt=Ht.getClearAlpha(),$t=Pt.r,jt=Pt.g,Dt=Pt.b;_t?(p[0]=$t,p[1]=jt,p[2]=Dt,p[3]=kt,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=$t,v[1]=jt,v[2]=Dt,v[3]=kt,D.clearBufferiv(D.COLOR,0,v))}else V|=D.COLOR_BUFFER_BIT}U&&(V|=D.DEPTH_BUFFER_BIT),H&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Et.dispose(),ie.dispose(),Tt.dispose(),T.dispose(),O.dispose(),K.dispose(),Se.dispose(),I.dispose(),Rt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Mh),W.removeEventListener("sessionend",wh),tn.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Bt.autoReset,U=At.enabled,H=At.autoUpdate,V=At.needsUpdate,N=At.type;xt(),Bt.autoReset=E,At.enabled=U,At.autoUpdate=H,At.needsUpdate=V,At.type=N}function bt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){const U=E.target;U.removeEventListener("dispose",Kt),Be(U)}function Be(E){ni(E),Tt.remove(E)}function ni(E){const U=Tt.get(E).programs;U!==void 0&&(U.forEach(function(H){Rt.releaseProgram(H)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,H,V,N,ht){U===null&&(U=Yt);const _t=N.isMesh&&N.matrixWorld.determinant()<0,Pt=sp(E,U,H,V,N);ft.setMaterial(V,_t);let kt=H.index,$t=1;if(V.wireframe===!0){if(kt=Q.getWireframeAttribute(H),kt===void 0)return;$t=2}const jt=H.drawRange,Dt=H.attributes.position;let fe=jt.start*$t,Te=(jt.start+jt.count)*$t;ht!==null&&(fe=Math.max(fe,ht.start*$t),Te=Math.min(Te,(ht.start+ht.count)*$t)),kt!==null?(fe=Math.max(fe,0),Te=Math.min(Te,kt.count)):Dt!=null&&(fe=Math.max(fe,0),Te=Math.min(Te,Dt.count));const Ee=Te-fe;if(Ee<0||Ee===1/0)return;Se.setup(N,V,Pt,H,kt);let vi,me=Ct;if(kt!==null&&(vi=X.get(kt),me=le,me.setIndex(vi)),N.isMesh)V.wireframe===!0?(ft.setLineWidth(V.wireframeLinewidth*ot()),me.setMode(D.LINES)):me.setMode(D.TRIANGLES);else if(N.isLine){let It=V.linewidth;It===void 0&&(It=1),ft.setLineWidth(It*ot()),N.isLineSegments?me.setMode(D.LINES):N.isLineLoop?me.setMode(D.LINE_LOOP):me.setMode(D.LINE_STRIP)}else N.isPoints?me.setMode(D.POINTS):N.isSprite&&me.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)me.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))me.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const It=N._multiDrawStarts,us=N._multiDrawCounts,ge=N._multiDrawCount,zi=kt?X.get(kt).bytesPerElement:1,Tn=Tt.get(V).currentProgram.getUniforms();for(let Mi=0;Mi<ge;Mi++)Tn.setValue(D,"_gl_DrawID",Mi),me.render(It[Mi]/zi,us[Mi])}else if(N.isInstancedMesh)me.renderInstances(fe,Ee,N.count);else if(H.isInstancedBufferGeometry){const It=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,us=Math.min(H.instanceCount,It);me.renderInstances(fe,Ee,us)}else me.render(fe,Ee)};function xe(E,U,H){E.transparent===!0&&E.side===mi&&E.forceSinglePass===!1?(E.side=ci,E.needsUpdate=!0,pr(E,U,H),E.side=Ks,E.needsUpdate=!0,pr(E,U,H),E.side=mi):pr(E,U,H)}this.compile=function(E,U,H=null){H===null&&(H=E),m=ie.get(H),m.init(U),y.push(m),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),E!==H&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const V=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ht=N.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){const Pt=ht[_t];xe(Pt,H,N),V.add(Pt)}else xe(ht,H,N),V.add(ht)}),y.pop(),m=null,V},this.compileAsync=function(E,U,H=null){const V=this.compile(E,U,H);return new Promise(N=>{function ht(){if(V.forEach(function(_t){Tt.get(_t).currentProgram.isReady()&&V.delete(_t)}),V.size===0){N(E);return}setTimeout(ht,10)}et.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ni=null;function hs(E){Ni&&Ni(E)}function Mh(){tn.stop()}function wh(){tn.start()}const tn=new vf;tn.setAnimationLoop(hs),typeof self!="undefined"&&tn.setContext(self),this.setAnimationLoop=function(E){Ni=E,W.setAnimationLoop(E),E===null?tn.stop():tn.start()},W.addEventListener("sessionstart",Mh),W.addEventListener("sessionend",wh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,U,C),m=ie.get(E,y.length),m.init(U),y.push(m),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ut),yt=this.localClippingEnabled,at=rt.init(this.clippingPlanes,yt),g=Et.get(E,x.length),g.init(),x.push(g),W.enabled===!0&&W.isPresenting===!0){const ht=b.xr.getDepthSensingMesh();ht!==null&&zo(ht,U,-1/0,b.sortObjects)}zo(E,U,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(ct,dt),Z=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Z&&Ht.addToRenderList(g,E),this.info.render.frame++,at===!0&&rt.beginShadows();const H=m.state.shadowsArray;At.render(H,E,U),at===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,N=g.transmissive;if(m.setupLights(),U.isArrayCamera){const ht=U.cameras;if(N.length>0)for(let _t=0,Pt=ht.length;_t<Pt;_t++){const kt=ht[_t];Th(V,N,E,kt)}Z&&Ht.render(E);for(let _t=0,Pt=ht.length;_t<Pt;_t++){const kt=ht[_t];Sh(g,E,kt,kt.viewport)}}else N.length>0&&Th(V,N,E,U),Z&&Ht.render(E),Sh(g,E,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(b,E,U),Se.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(m=y[y.length-1],at===!0&&rt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function zo(E,U,H,V){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){V&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ut);const _t=K.update(E),Pt=E.material;Pt.visible&&g.push(E,_t,Pt,H,zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const _t=K.update(E),Pt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),zt.copy(_t.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(Ut)),Array.isArray(Pt)){const kt=_t.groups;for(let $t=0,jt=kt.length;$t<jt;$t++){const Dt=kt[$t],fe=Pt[Dt.materialIndex];fe&&fe.visible&&g.push(E,_t,fe,H,zt.z,Dt)}}else Pt.visible&&g.push(E,_t,Pt,H,zt.z,null)}}const ht=E.children;for(let _t=0,Pt=ht.length;_t<Pt;_t++)zo(ht[_t],U,H,V)}function Sh(E,U,H,V){const N=E.opaque,ht=E.transmissive,_t=E.transparent;m.setupLightsView(H),at===!0&&rt.setGlobalState(b.clippingPlanes,H),V&&ft.viewport(k.copy(V)),N.length>0&&fr(N,U,H),ht.length>0&&fr(ht,U,H),_t.length>0&&fr(_t,U,H),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Th(E,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Ui(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?rs:Rs,minFilter:Ws,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const ht=m.state.transmissionRenderTarget[V.id],_t=V.viewport||k;ht.setSize(_t.z,_t.w);const Pt=b.getRenderTarget();b.setRenderTarget(ht),b.getClearColor(F),B=b.getClearAlpha(),B<1&&b.setClearColor(16777215,.5),b.clear(),Z&&Ht.render(H);const kt=b.toneMapping;b.toneMapping=qs;const $t=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),at===!0&&rt.setGlobalState(b.clippingPlanes,V),fr(E,H,V),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),et.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Dt=0,fe=U.length;Dt<fe;Dt++){const Te=U[Dt],Ee=Te.object,vi=Te.geometry,me=Te.material,It=Te.group;if(me.side===mi&&Ee.layers.test(V.layers)){const us=me.side;me.side=ci,me.needsUpdate=!0,Eh(Ee,H,V,vi,me,It),me.side=us,me.needsUpdate=!0,jt=!0}}jt===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}b.setRenderTarget(Pt),b.setClearColor(F,B),$t!==void 0&&(V.viewport=$t),b.toneMapping=kt}function fr(E,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ht=E.length;N<ht;N++){const _t=E[N],Pt=_t.object,kt=_t.geometry,$t=V===null?_t.material:V,jt=_t.group;Pt.layers.test(H.layers)&&Eh(Pt,U,H,kt,$t,jt)}}function Eh(E,U,H,V,N,ht){E.onBeforeRender(b,U,H,V,N,ht),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(b,U,H,V,E,ht),N.transparent===!0&&N.side===mi&&N.forceSinglePass===!1?(N.side=ci,N.needsUpdate=!0,b.renderBufferDirect(H,U,V,N,E,ht),N.side=Ks,N.needsUpdate=!0,b.renderBufferDirect(H,U,V,N,E,ht),N.side=mi):b.renderBufferDirect(H,U,V,N,E,ht),E.onAfterRender(b,U,H,V,N,ht)}function pr(E,U,H){U.isScene!==!0&&(U=Yt);const V=Tt.get(E),N=m.state.lights,ht=m.state.shadowsArray,_t=N.state.version,Pt=Rt.getParameters(E,N.state,ht,U,H),kt=Rt.getProgramCacheKey(Pt);let $t=V.programs;V.environment=E.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(E.isMeshStandardMaterial?O:T).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",Kt),$t=new Map,V.programs=$t);let jt=$t.get(kt);if(jt!==void 0){if(V.currentProgram===jt&&V.lightsStateVersion===_t)return Ch(E,Pt),jt}else Pt.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Pt,b),jt=Rt.acquireProgram(Pt,kt),$t.set(kt,jt),V.uniforms=Pt.uniforms;const Dt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=rt.uniform),Ch(E,Pt),V.needsLights=ap(E),V.lightsStateVersion=_t,V.needsLights&&(Dt.ambientLightColor.value=N.state.ambient,Dt.lightProbe.value=N.state.probe,Dt.directionalLights.value=N.state.directional,Dt.directionalLightShadows.value=N.state.directionalShadow,Dt.spotLights.value=N.state.spot,Dt.spotLightShadows.value=N.state.spotShadow,Dt.rectAreaLights.value=N.state.rectArea,Dt.ltc_1.value=N.state.rectAreaLTC1,Dt.ltc_2.value=N.state.rectAreaLTC2,Dt.pointLights.value=N.state.point,Dt.pointLightShadows.value=N.state.pointShadow,Dt.hemisphereLights.value=N.state.hemi,Dt.directionalShadowMap.value=N.state.directionalShadowMap,Dt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Dt.spotShadowMap.value=N.state.spotShadowMap,Dt.spotLightMatrix.value=N.state.spotLightMatrix,Dt.spotLightMap.value=N.state.spotLightMap,Dt.pointShadowMap.value=N.state.pointShadowMap,Dt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=jt,V.uniformsList=null,jt}function Ah(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=po.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Ch(E,U){const H=Tt.get(E);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function sp(E,U,H,V,N){U.isScene!==!0&&(U=Yt),R.resetTextureUnits();const ht=U.fog,_t=V.isMeshStandardMaterial?U.environment:null,Pt=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ba,kt=(V.isMeshStandardMaterial?O:T).get(V.envMap||_t),$t=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,jt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!H.morphAttributes.position,fe=!!H.morphAttributes.normal,Te=!!H.morphAttributes.color;let Ee=qs;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ee=b.toneMapping);const vi=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,me=vi!==void 0?vi.length:0,It=Tt.get(V),us=m.state.lights;if(at===!0&&(yt===!0||E!==_)){const ki=E===_&&V.id===M;rt.setState(V,E,ki)}let ge=!1;V.version===It.__version?(It.needsLights&&It.lightsStateVersion!==us.state.version||It.outputColorSpace!==Pt||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==kt||V.fog===!0&&It.fog!==ht||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==rt.numPlanes||It.numIntersection!==rt.numIntersection)||It.vertexAlphas!==$t||It.vertexTangents!==jt||It.morphTargets!==Dt||It.morphNormals!==fe||It.morphColors!==Te||It.toneMapping!==Ee||It.morphTargetsCount!==me)&&(ge=!0):(ge=!0,It.__version=V.version);let zi=It.currentProgram;ge===!0&&(zi=pr(V,U,N));let Tn=!1,Mi=!1,Sa=!1;const Ae=zi.getUniforms(),Ki=It.uniforms;if(ft.useProgram(zi.program)&&(Tn=!0,Mi=!0,Sa=!0),V.id!==M&&(M=V.id,Mi=!0),Tn||_!==E){ft.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),S0(lt),T0(lt),Ae.setValue(D,"projectionMatrix",lt)):Ae.setValue(D,"projectionMatrix",E.projectionMatrix),Ae.setValue(D,"viewMatrix",E.matrixWorldInverse);const ks=Ae.map.cameraPosition;ks!==void 0&&ks.setValue(D,Ot.setFromMatrixPosition(E.matrixWorld)),Mt.logarithmicDepthBuffer&&Ae.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ae.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Mi=!0,Sa=!0)}if(N.isSkinnedMesh){Ae.setOptional(D,N,"bindMatrix"),Ae.setOptional(D,N,"bindMatrixInverse");const ki=N.skeleton;ki&&(ki.boneTexture===null&&ki.computeBoneTexture(),Ae.setValue(D,"boneTexture",ki.boneTexture,R))}N.isBatchedMesh&&(Ae.setOptional(D,N,"batchingTexture"),Ae.setValue(D,"batchingTexture",N._matricesTexture,R),Ae.setOptional(D,N,"batchingIdTexture"),Ae.setValue(D,"batchingIdTexture",N._indirectTexture,R),Ae.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(D,"batchingColorTexture",N._colorsTexture,R));const Ta=H.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0)&&Gt.update(N,H,zi),(Mi||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,Ae.setValue(D,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ki.envMap.value=kt,Ki.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(Ki.envMapIntensity.value=U.environmentIntensity),Mi&&(Ae.setValue(D,"toneMappingExposure",b.toneMappingExposure),It.needsLights&&np(Ki,Sa),ht&&V.fog===!0&&vt.refreshFogUniforms(Ki,ht),vt.refreshMaterialUniforms(Ki,V,G,Y,m.state.transmissionRenderTarget[E.id]),po.upload(D,Ah(It),Ki,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(po.upload(D,Ah(It),Ki,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ae.setValue(D,"center",N.center),Ae.setValue(D,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(D,"normalMatrix",N.normalMatrix),Ae.setValue(D,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const ki=V.uniformsGroups;for(let ks=0,Ds=ki.length;ks<Ds;ks++){const Rh=ki[ks];I.update(Rh,zi),I.bind(Rh,zi)}}return zi}function np(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function ap(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,H){Tt.get(E.texture).__webglTexture=U,Tt.get(E.depthTexture).__webglTexture=H;const V=Tt.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const H=Tt.get(E);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,H=0){C=E,w=U,S=H;let V=!0,N=null,ht=!1,_t=!1;if(E){const kt=Tt.get(E);if(kt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(kt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(kt.__hasExternalTextures)R.rebindTextures(E,Tt.get(E.texture).__webglTexture,Tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Dt=E.depthTexture;if(kt.__boundDepthTexture!==Dt){if(Dt!==null&&Tt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(_t=!0);const jt=Tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[U])?N=jt[U][H]:N=jt[U],ht=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=Tt.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?N=jt[H]:N=jt,k.copy(E.viewport),z.copy(E.scissor),L=E.scissorTest}else k.copy(st).multiplyScalar(G).floor(),z.copy(Lt).multiplyScalar(G).floor(),L=ae;if(ft.bindFramebuffer(D.FRAMEBUFFER,N)&&V&&ft.drawBuffers(E,N),ft.viewport(k),ft.scissor(z),ft.setScissorTest(L),ht){const kt=Tt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,kt.__webglTexture,H)}else if(_t){const kt=Tt.get(E.texture),$t=U||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,H||0,$t)}M=-1},this.readRenderTargetPixels=function(E,U,H,V,N,ht,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Pt=Pt[_t]),Pt){ft.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const kt=E.texture,$t=kt.format,jt=kt.type;if(!Mt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-V&&H>=0&&H<=E.height-N&&D.readPixels(U,H,V,N,Jt.convert($t),Jt.convert(jt),ht)}finally{const kt=C!==null?Tt.get(C).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,U,H,V,N,ht,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Pt=Pt[_t]),Pt){const kt=E.texture,$t=kt.format,jt=kt.type;if(!Mt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-V&&H>=0&&H<=E.height-N){ft.bindFramebuffer(D.FRAMEBUFFER,Pt);const Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(U,H,V,N,Jt.convert($t),Jt.convert(jt),0);const fe=C!==null?Tt.get(C).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,fe);const Te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await w0(D,Te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(Dt),D.deleteSync(Te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,H=0){E.isTexture!==!0&&($a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-H),N=Math.floor(E.image.width*V),ht=Math.floor(E.image.height*V),_t=U!==null?U.x:0,Pt=U!==null?U.y:0;R.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,_t,Pt,N,ht),ft.unbindTexture()},this.copyTextureToTexture=function(E,U,H=null,V=null,N=0){E.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,H=null);let ht,_t,Pt,kt,$t,jt,Dt,fe,Te;const Ee=E.isCompressedTexture?E.mipmaps[N]:E.image;H!==null?(ht=H.max.x-H.min.x,_t=H.max.y-H.min.y,Pt=H.isBox3?H.max.z-H.min.z:1,kt=H.min.x,$t=H.min.y,jt=H.isBox3?H.min.z:0):(ht=Ee.width,_t=Ee.height,Pt=Ee.depth||1,kt=0,$t=0,jt=0),V!==null?(Dt=V.x,fe=V.y,Te=V.z):(Dt=0,fe=0,Te=0);const vi=Jt.convert(U.format),me=Jt.convert(U.type);let It;U.isData3DTexture?(R.setTexture3D(U,0),It=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),It=D.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),It=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const us=D.getParameter(D.UNPACK_ROW_LENGTH),ge=D.getParameter(D.UNPACK_IMAGE_HEIGHT),zi=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),Mi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);const Sa=E.isDataArrayTexture||E.isData3DTexture,Ae=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Ki=Tt.get(E),Ta=Tt.get(U),ki=Tt.get(Ki.__renderTarget),ks=Tt.get(Ta.__renderTarget);ft.bindFramebuffer(D.READ_FRAMEBUFFER,ki.__webglFramebuffer),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,ks.__webglFramebuffer);for(let Ds=0;Ds<Pt;Ds++)Sa&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(E).__webglTexture,N,jt+Ds),E.isDepthTexture?(Ae&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,N,Te+Ds),D.blitFramebuffer(kt,$t,ht,_t,Dt,fe,ht,_t,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ae?D.copyTexSubImage3D(It,N,Dt,fe,Te+Ds,kt,$t,ht,_t):D.copyTexSubImage2D(It,N,Dt,fe,Te+Ds,kt,$t,ht,_t);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ae?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(It,N,Dt,fe,Te,ht,_t,Pt,vi,me,Ee.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(It,N,Dt,fe,Te,ht,_t,Pt,vi,Ee.data):D.texSubImage3D(It,N,Dt,fe,Te,ht,_t,Pt,vi,me,Ee):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,Dt,fe,ht,_t,vi,me,Ee.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,Dt,fe,Ee.width,Ee.height,vi,Ee.data):D.texSubImage2D(D.TEXTURE_2D,N,Dt,fe,ht,_t,vi,me,Ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,us),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mi),N===0&&U.generateMipmaps&&D.generateMipmap(It),ft.unbindTexture()},this.copyTextureToTexture3D=function(E,U,H=null,V=null,N=0){return E.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),$a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,H,V,N)},this.initRenderTarget=function(E){Tt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,ft.reset(),Se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class rh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(t),this.density=e}clone(){return new rh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ra extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ui=new P;class xo{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=is(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=is(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=is(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=is(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array),a=Me(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rr extends Qs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hn;const La=new P,Gn=new P,Vn=new P,$n=new j,Ia=new j,Sf=new de,Fr=new P,Ua=new P,Or=new P,Lu=new j,_l=new j,Iu=new j;class yo extends Pe{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",Hn===void 0){Hn=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lx(e,5);Hn.setIndex([0,1,2,0,2,3]),Hn.setAttribute("position",new xo(i,3,0,!1)),Hn.setAttribute("uv",new xo(i,2,3,!1))}this.geometry=Hn,this.material=t,this.center=new j(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gn.setFromMatrixScale(this.matrixWorld),Sf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gn.multiplyScalar(-Vn.z);const i=this.material.rotation;let n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));const r=this.center;Br(Fr.set(-.5,-.5,0),Vn,r,Gn,n,a),Br(Ua.set(.5,-.5,0),Vn,r,Gn,n,a),Br(Or.set(.5,.5,0),Vn,r,Gn,n,a),Lu.set(0,0),_l.set(1,0),Iu.set(1,1);let o=t.ray.intersectTriangle(Fr,Ua,Or,!1,La);if(o===null&&(Br(Ua.set(-.5,.5,0),Vn,r,Gn,n,a),_l.set(0,1),o=t.ray.intersectTriangle(Fr,Or,Ua,!1,La),o===null))return;const c=t.ray.origin.distanceTo(La);c<t.near||c>t.far||e.push({distance:c,point:La.clone(),uv:Ei.getInterpolation(La,Fr,Ua,Or,Lu,_l,Iu,new j),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Br(s,t,e,i,n,a){$n.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Ia.x=a*$n.x-n*$n.y,Ia.y=n*$n.x+a*$n.y):Ia.copy($n),s.copy(t),s.x+=Ia.x,s.y+=Ia.y,s.applyMatrix4(Sf)}class Ix extends ii{constructor(t=null,e=1,i=1,n,a,r,o,c,l=Pi,h=Pi,u,f){super(null,r,o,c,l,h,n,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uu extends be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wn=new de,Nu=new de,Hr=[],zu=new Js,Ux=new de,Na=new pt,za=new Sn;class Ic extends pt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ux)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Js),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wn),zu.copy(t.boundingBox).applyMatrix4(Wn),this.boundingBox.union(zu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wn),za.copy(t.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(i),t.ray.intersectsSphere(za)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Wn),Nu.multiplyMatrices(i,Wn),Na.matrixWorld=Nu,Na.raycast(t,Hr);for(let r=0,o=Hr.length;r<o;r++){const c=Hr[r];c.instanceId=a,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ix(new Float32Array(n*this.count),n,this.count,Jc,as));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=n*t;a[c]=o,a.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Tf extends Qs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const bo=new P,_o=new P,Fu=new de,Fa=new ih,Gr=new Sn,Ml=new P,Ou=new P;class Nx extends Pe{constructor(t=new ve,e=new Tf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)bo.fromBufferAttribute(e,n-1),_o.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=bo.distanceTo(_o);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(n),Gr.radius+=a,t.ray.intersectsSphere(Gr)===!1)return;Fu.copy(n).invert(),Fa.copy(t.ray).applyMatrix4(Fu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),x=h.getX(v+1),y=Vr(this,t,Fa,c,m,x);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=Vr(this,t,Fa,c,v,g);m&&e.push(m)}}else{const d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let v=d,g=p-1;v<g;v+=l){const m=Vr(this,t,Fa,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=Vr(this,t,Fa,c,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Vr(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(bo.fromBufferAttribute(r,n),_o.fromBufferAttribute(r,a),e.distanceSqToSegment(bo,_o,Ml,Ou)>i)return;Ml.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ml);if(!(c<t.near||c>t.far))return{distance:c,point:Ou.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const Bu=new P,Hu=new P;class Ef extends Nx{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Bu.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Bu.distanceTo(Hu);t.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Af extends Qs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gu=new de,Uc=new ih,$r=new Sn,Wr=new P;class oh extends Pe{constructor(t=new ve,e=new Af){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(n),$r.radius+=a,t.ray.intersectsSphere($r)===!1)return;Gu.copy(n).invert(),Uc.copy(t.ray).applyMatrix4(Gu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);Wr.fromBufferAttribute(u,g),Vu(Wr,g,c,n,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=f,v=d;p<v;p++)Wr.fromBufferAttribute(u,p),Vu(Wr,p,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Vu(s,t,e,i,n,a,r){const o=Uc.distanceSqToPoint(s);if(o<e){const c=new P;Uc.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class va extends ii{constructor(t,e,i,n,a,r,o,c,l){super(t,e,i,n,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(n),e.push(a),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const a=i.length;let r;e?r=e:r=t*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-r,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===r)return n/(a-1);const h=i[n],f=i[n+1]-h,d=(r-h)/f;return(n+d)/(a-1)}getTangent(t,e){let n=t-1e-4,a=t+1e-4;n<0&&(n=0),a>1&&(a=1);const r=this.getPoint(n),o=this.getPoint(a),c=e||(r.isVector2?new j:new P);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new P,n=[],a=[],r=[],o=new P,c=new de;for(let d=0;d<=t;d++){const p=d/t;n[d]=this.getTangentAt(p,new P)}a[0]=new P,r[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),r[0].crossVectors(n[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qe(n[d-1].dot(n[d]),-1,1));a[d].applyMatrix4(c.makeRotationAxis(o,p))}r[d].crossVectors(n[d],a[d])}if(e===!0){let d=Math.acos(Qe(a[0].dot(a[t]),-1,1));d/=t,n[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let p=1;p<=t;p++)a[p].applyMatrix4(c.makeRotationAxis(n[p],d*p)),r[p].crossVectors(n[p],a[p])}return{tangents:n,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lh extends cs{constructor(t=0,e=0,i=1,n=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new j){const i=e,n=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(r?a=0:a=n),this.aClockwise===!0&&!r&&(a===n?a=-n:a=a-n);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zx extends lh{constructor(t,e,i,n,a,r){super(t,e,i,i,n,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ch(){let s=0,t=0,e=0,i=0;function n(a,r,o,c){s=a,t=o,e=-3*a+3*r-2*o-c,i=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){n(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let f=(r-a)/l-(o-a)/(l+h)+(o-r)/h,d=(o-r)/h-(c-r)/(h+u)+(c-o)/u;f*=h,d*=h,n(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+i*o}}}const qr=new P,wl=new ch,Sl=new ch,Tl=new ch;class Cf extends cs{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){const i=e,n=this.points,a=n.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%a]:(qr.subVectors(n[0],n[1]).add(n[0]),l=qr);const u=n[o%a],f=n[(o+1)%a];if(this.closed||o+2<a?h=n[(o+2)%a]:(qr.subVectors(n[a-1],n[a-2]).add(n[a-1]),h=qr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),wl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),Sl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),Tl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Sl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Tl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(wl.calc(c),Sl.calc(c),Tl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $u(s,t,e,i,n){const a=(i-t)*.5,r=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+a+r)*c+(-3*e+3*i-2*a-r)*o+a*s+e}function Fx(s,t){const e=1-s;return e*e*t}function Ox(s,t){return 2*(1-s)*s*t}function Bx(s,t){return s*s*t}function Ya(s,t,e,i){return Fx(s,t)+Ox(s,e)+Bx(s,i)}function Hx(s,t){const e=1-s;return e*e*e*t}function Gx(s,t){const e=1-s;return 3*e*e*s*t}function Vx(s,t){return 3*(1-s)*s*s*t}function $x(s,t){return s*s*s*t}function Ka(s,t,e,i,n){return Hx(s,t)+Gx(s,e)+Vx(s,i)+$x(s,n)}class Rf extends cs{constructor(t=new j,e=new j,i=new j,n=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new j){const i=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ka(t,n.x,a.x,r.x,o.x),Ka(t,n.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wx extends cs{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){const i=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ka(t,n.x,a.x,r.x,o.x),Ka(t,n.y,a.y,r.y,o.y),Ka(t,n.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pf extends cs{constructor(t=new j,e=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new j){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qx extends cs{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends cs{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){const i=e,n=this.v0,a=this.v1,r=this.v2;return i.set(Ya(t,n.x,a.x,r.x),Ya(t,n.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Df extends cs{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){const i=e,n=this.v0,a=this.v1,r=this.v2;return i.set(Ya(t,n.x,a.x,r.x),Ya(t,n.y,a.y,r.y),Ya(t,n.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lf extends cs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new j){const i=e,n=this.points,a=(n.length-1)*t,r=Math.floor(a),o=a-r,c=n[r===0?r:r-1],l=n[r],h=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return i.set($u(o,c.x,l.x,h.x,u.x),$u(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new j().fromArray(n))}return this}}var Mo=Object.freeze({__proto__:null,ArcCurve:zx,CatmullRomCurve3:Cf,CubicBezierCurve:Rf,CubicBezierCurve3:Wx,EllipseCurve:lh,LineCurve:Pf,LineCurve3:qx,QuadraticBezierCurve:kf,QuadraticBezierCurve3:Df,SplineCurve:Lf});class Xx extends cs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let a=0;for(;a<n.length;){if(n[a]>=i){const r=n[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,a=this.curves;n<a.length;n++){const r=a[n],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Mo[n.type]().fromJSON(n))}return this}}class wo extends Xx{constructor(t){super(),this.type="Path",this.currentPoint=new j,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Pf(this.currentPoint.clone(),new j(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const a=new kf(this.currentPoint.clone(),new j(t,e),new j(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,a,r){const o=new Rf(this.currentPoint.clone(),new j(t,e),new j(i,n),new j(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Lf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,n,a,r),this}absarc(t,e,i,n,a,r){return this.absellipse(t,e,i,i,n,a,r),this}ellipse(t,e,i,n,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,a,r,o,c),this}absellipse(t,e,i,n,a,r,o,c){const l=new lh(t,e,i,n,a,r,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class hh extends ve{constructor(t=[new j(0,-.5),new j(.5,0),new j(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Qe(n,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new P,f=new j,d=new P,p=new P,v=new P;let g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=e;x++){const y=i+x*h*n,b=Math.sin(y),A=Math.cos(y);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*b,u.y=t[w].y,u.z=t[w].x*A,r.push(u.x,u.y,u.z),f.x=x/e,f.y=w/(t.length-1),o.push(f.x,f.y);const S=c[3*w+0]*b,C=c[3*w+1],M=c[3*w+0]*A;l.push(S,C,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const b=y+x*t.length,A=b,w=b+t.length,S=b+t.length+1,C=b+1;a.push(A,w,C),a.push(S,C,w)}this.setIndex(a),this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hh(t.points,t.segments,t.phiStart,t.phiLength)}}class Ai extends hh{constructor(t=1,e=1,i=4,n=8){const a=new wo;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new Ai(t.radius,t.length,t.capSegments,t.radialSegments)}}class Io extends ve{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new P,h=new j;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Io(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class te extends ve{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;n=Math.floor(n),a=Math.floor(a);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=i/2;let m=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){const b=new P,A=new P;let w=0;const S=(e-t)/i;for(let C=0;C<=a;C++){const M=[],_=C/a,k=_*(e-t)+t;for(let z=0;z<=n;z++){const L=z/n,F=L*c+o,B=Math.sin(F),$=Math.cos(F);A.x=k*B,A.y=-_*i+g,A.z=k*$,u.push(A.x,A.y,A.z),b.set(B,S,$).normalize(),f.push(b.x,b.y,b.z),d.push(L,1-_),M.push(p++)}v.push(M)}for(let C=0;C<n;C++)for(let M=0;M<a;M++){const _=v[M][C],k=v[M+1][C],z=v[M+1][C+1],L=v[M][C+1];(t>0||M!==0)&&(h.push(_,k,L),w+=3),(e>0||M!==a-1)&&(h.push(k,z,L),w+=3)}l.addGroup(m,w,0),m+=w}function y(b){const A=p,w=new j,S=new P;let C=0;const M=b===!0?t:e,_=b===!0?1:-1;for(let z=1;z<=n;z++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),p++;const k=p;for(let z=0;z<=n;z++){const F=z/n*c+o,B=Math.cos(F),$=Math.sin(F);S.x=M*$,S.y=g*_,S.z=M*B,u.push(S.x,S.y,S.z),f.push(0,_,0),w.x=B*.5+.5,w.y=$*.5*_+.5,d.push(w.x,w.y),p++}for(let z=0;z<n;z++){const L=A+z,F=k+z;b===!0?h.push(F,F+1,L):h.push(F+1,F,L),C+=3}l.addGroup(m,C,b===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ss extends te{constructor(t=1,e=1,i=32,n=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ss(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dr extends ve{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),l(i),h(),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(a.slice(),3)),this.setAttribute("uv",new Wt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new P,b=new P,A=new P;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],b),d(e[w+2],A),c(y,b,A,x)}function c(x,y,b,A){const w=A+1,S=[];for(let C=0;C<=w;C++){S[C]=[];const M=x.clone().lerp(b,C/w),_=y.clone().lerp(b,C/w),k=w-C;for(let z=0;z<=k;z++)z===0&&C===w?S[C][z]=M:S[C][z]=M.clone().lerp(_,z/k)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const _=Math.floor(M/2);M%2===0?(f(S[C][_+1]),f(S[C+1][_]),f(S[C][_])):(f(S[C][_+1]),f(S[C+1][_+1]),f(S[C+1][_]))}}function l(x){const y=new P;for(let b=0;b<a.length;b+=3)y.x=a[b+0],y.y=a[b+1],y.z=a[b+2],y.normalize().multiplyScalar(x),a[b+0]=y.x,a[b+1]=y.y,a[b+2]=y.z}function h(){const x=new P;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const b=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;r.push(b,1-A)}p(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],b=r[x+2],A=r[x+4],w=Math.max(y,b,A),S=Math.min(y,b,A);w>.9&&S<.1&&(y<.2&&(r[x+0]+=1),b<.2&&(r[x+2]+=1),A<.2&&(r[x+4]+=1))}}function f(x){a.push(x.x,x.y,x.z)}function d(x,y){const b=x*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function p(){const x=new P,y=new P,b=new P,A=new P,w=new j,S=new j,C=new j;for(let M=0,_=0;M<a.length;M+=9,_+=6){x.set(a[M+0],a[M+1],a[M+2]),y.set(a[M+3],a[M+4],a[M+5]),b.set(a[M+6],a[M+7],a[M+8]),w.set(r[_+0],r[_+1]),S.set(r[_+2],r[_+3]),C.set(r[_+4],r[_+5]),A.copy(x).add(y).add(b).divideScalar(3);const k=g(A);v(w,_+0,x,k),v(S,_+2,y,k),v(C,_+4,b,k)}}function v(x,y,b,A){A<0&&x.x===1&&(r[y]=x.x-1),b.x===0&&b.z===0&&(r[y]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.vertices,t.indices,t.radius,t.details)}}class uh extends dr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new uh(t.radius,t.detail)}}const Xr=new P,Yr=new P,El=new P,Kr=new Ei;class Yx extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const n=Math.pow(10,4),a=Math.cos(fo*e),r=t.getIndex(),o=t.getAttribute("position"),c=r?r.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){r?(l[0]=r.getX(p),l[1]=r.getX(p+1),l[2]=r.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:v,b:g,c:m}=Kr;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),Kr.getNormal(El),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[2]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const y=(x+1)%3,b=u[x],A=u[y],w=Kr[h[x]],S=Kr[h[y]],C=`${b}_${A}`,M=`${A}_${b}`;M in f&&f[M]?(El.dot(f[M].normal)<=a&&(d.push(w.x,w.y,w.z),d.push(S.x,S.y,S.z)),f[M]=null):C in f||(f[C]={index0:l[x],index1:l[y],normal:El.clone()})}}for(const p in f)if(f[p]){const{index0:v,index1:g}=f[p];Xr.fromBufferAttribute(o,v),Yr.fromBufferAttribute(o,g),d.push(Xr.x,Xr.y,Xr.z),d.push(Yr.x,Yr.y,Yr.z)}this.setAttribute("position",new Wt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Gi extends wo{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new wo().fromJSON(n))}return this}}const Kx={triangulate:function(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let a=If(s,0,n,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,c,l,h,u,f,d;if(i&&(a=ty(s,t,a,e)),s.length>80*e){o=l=s[0],c=h=s[1];for(let p=e;p<n;p+=e)u=s[p],f=s[p+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return or(a,r,e,o,c,d,0),r}};function If(s,t,e,i,n){let a,r;if(n===uy(s,t,e,i)>0)for(a=t;a<e;a+=i)r=Wu(a,s[a],s[a+1],r);else for(a=e-i;a>=t;a-=i)r=Wu(a,s[a],s[a+1],r);return r&&Uo(r,r.next)&&(cr(r),r=r.next),r}function wn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Uo(e,e.next)||Fe(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function or(s,t,e,i,n,a,r){if(!s)return;!r&&a&&ay(s,i,n,a);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,a?Zx(s,i,n,a):jx(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),cr(s),s=l.next,o=l.next;continue}if(s=l,s===o){r?r===1?(s=Jx(wn(s),t,e),or(s,t,e,i,n,a,2)):r===2&&Qx(s,t,e,i,n,a):or(wn(s),t,e,i,n,a,1);break}}}function jx(s){const t=s.prev,e=s,i=s.next;if(Fe(t,e,i)>=0)return!1;const n=t.x,a=e.x,r=i.x,o=t.y,c=e.y,l=i.y,h=n<a?n<r?n:r:a<r?a:r,u=o<c?o<l?o:l:c<l?c:l,f=n>a?n>r?n:r:a>r?a:r,d=o>c?o>l?o:l:c>l?c:l;let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ea(n,o,a,c,r,l,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zx(s,t,e,i){const n=s.prev,a=s,r=s.next;if(Fe(n,a,r)>=0)return!1;const o=n.x,c=a.x,l=r.x,h=n.y,u=a.y,f=r.y,d=o<c?o<l?o:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=o>c?o>l?o:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=Nc(d,p,t,e,i),x=Nc(v,g,t,e,i);let y=s.prevZ,b=s.nextZ;for(;y&&y.z>=m&&b&&b.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==n&&y!==r&&ea(o,h,c,u,l,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==n&&b!==r&&ea(o,h,c,u,l,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==n&&y!==r&&ea(o,h,c,u,l,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==n&&b!==r&&ea(o,h,c,u,l,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jx(s,t,e){let i=s;do{const n=i.prev,a=i.next.next;!Uo(n,a)&&Uf(n,i,i.next,a)&&lr(n,a)&&lr(a,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(a.i/e|0),cr(i),cr(i.next),i=s=a),i=i.next}while(i!==s);return wn(i)}function Qx(s,t,e,i,n,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&ly(r,o)){let c=Nf(r,o);r=wn(r,r.next),c=wn(c,c.next),or(r,t,e,i,n,a,0),or(c,t,e,i,n,a,0);return}o=o.next}r=r.next}while(r!==s)}function ty(s,t,e,i){const n=[];let a,r,o,c,l;for(a=0,r=t.length;a<r;a++)o=t[a]*i,c=a<r-1?t[a+1]*i:s.length,l=If(s,o,c,i,!1),l===l.next&&(l.steiner=!0),n.push(oy(l));for(n.sort(ey),a=0;a<n.length;a++)e=iy(n[a],e);return e}function ey(s,t){return s.x-t.x}function iy(s,t){const e=sy(s,t);if(!e)return t;const i=Nf(e,s);return wn(i,i.next),wn(e,e.next)}function sy(s,t){let e=t,i=-1/0,n;const a=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=a&&f>i&&(i=f,n=e.x<e.next.x?e:e.next,f===a))return n}e=e.next}while(e!==t);if(!n)return null;const o=n,c=n.x,l=n.y;let h=1/0,u;e=n;do a>=e.x&&e.x>=c&&a!==e.x&&ea(r<l?a:i,r,c,l,r<l?i:a,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(a-e.x),lr(e,s)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&ny(n,e)))&&(n=e,h=u)),e=e.next;while(e!==o);return n}function ny(s,t){return Fe(s.prev,s,t.prev)<0&&Fe(t.next,s,s.next)<0}function ay(s,t,e,i){let n=s;do n.z===0&&(n.z=Nc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,ry(n)}function ry(s){let t,e,i,n,a,r,o,c,l=1;do{for(e=s,s=null,a=null,r=0;e;){for(r++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,c--),a?a.nextZ=n:s=n,n.prevZ=a,a=n;e=i}a.nextZ=null,l*=2}while(r>1);return s}function Nc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function oy(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ea(s,t,e,i,n,a,r,o){return(n-r)*(t-o)>=(s-r)*(a-o)&&(s-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(n-r)*(i-o)}function ly(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!cy(s,t)&&(lr(s,t)&&lr(t,s)&&hy(s,t)&&(Fe(s.prev,s,t.prev)||Fe(s,t.prev,t))||Uo(s,t)&&Fe(s.prev,s,s.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Uo(s,t){return s.x===t.x&&s.y===t.y}function Uf(s,t,e,i){const n=Zr(Fe(s,t,e)),a=Zr(Fe(s,t,i)),r=Zr(Fe(e,i,s)),o=Zr(Fe(e,i,t));return!!(n!==a&&r!==o||n===0&&jr(s,e,t)||a===0&&jr(s,i,t)||r===0&&jr(e,s,i)||o===0&&jr(e,t,i))}function jr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zr(s){return s>0?1:s<0?-1:0}function cy(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function lr(s,t){return Fe(s.prev,s,s.next)<0?Fe(s,t,s.next)>=0&&Fe(s,s.prev,t)>=0:Fe(s,t,s.prev)<0||Fe(s,s.next,t)<0}function hy(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&n<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Nf(s,t){const e=new zc(s.i,s.x,s.y),i=new zc(t.i,t.x,t.y),n=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function Wu(s,t,e,i){const n=new zc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function cr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uy(s,t,e,i){let n=0;for(let a=t,r=e-i;a<e;a+=i)n+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return n}class ja{static area(t){const e=t.length;let i=0;for(let n=e-1,a=0;a<e;n=a++)i+=t[n].x*t[a].y-t[a].x*t[n].y;return i*.5}static isClockWise(t){return ja.area(t)<0}static triangulateShape(t,e){const i=[],n=[],a=[];qu(t),Xu(i,t);let r=t.length;e.forEach(qu);for(let c=0;c<e.length;c++)n.push(r),r+=e[c].length,Xu(i,e[c]);const o=Kx.triangulate(i,n);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function qu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class dh extends ve{constructor(t=new Gi([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];r(l)}this.setAttribute("position",new Wt(n,3)),this.setAttribute("uv",new Wt(a,2)),this.computeVertexNormals();function r(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:dy;let y,b=!1,A,w,S,C;m&&(y=m.getSpacedPoints(h),b=!0,f=!1,A=m.computeFrenetFrames(h,!1),w=new P,S=new P,C=new P),f||(g=0,d=0,p=0,v=0);const M=o.extractPoints(l);let _=M.shape;const k=M.holes;if(!ja.isClockWise(_)){_=_.reverse();for(let Z=0,ot=k.length;Z<ot;Z++){const D=k[Z];ja.isClockWise(D)&&(k[Z]=D.reverse())}}const L=ja.triangulateShape(_,k),F=_;for(let Z=0,ot=k.length;Z<ot;Z++){const D=k[Z];_=_.concat(D)}function B(Z,ot,D){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ot,D)}const $=_.length,Y=L.length;function G(Z,ot,D){let St,et,Mt;const ft=Z.x-ot.x,Bt=Z.y-ot.y,Tt=D.x-Z.x,R=D.y-Z.y,T=ft*ft+Bt*Bt,O=ft*R-Bt*Tt;if(Math.abs(O)>Number.EPSILON){const X=Math.sqrt(T),Q=Math.sqrt(Tt*Tt+R*R),K=ot.x-Bt/X,Rt=ot.y+ft/X,vt=D.x-R/Q,Et=D.y+Tt/Q,ie=((vt-K)*R-(Et-Rt)*Tt)/(ft*R-Bt*Tt);St=K+ft*ie-Z.x,et=Rt+Bt*ie-Z.y;const rt=St*St+et*et;if(rt<=2)return new j(St,et);Mt=Math.sqrt(rt/2)}else{let X=!1;ft>Number.EPSILON?Tt>Number.EPSILON&&(X=!0):ft<-Number.EPSILON?Tt<-Number.EPSILON&&(X=!0):Math.sign(Bt)===Math.sign(R)&&(X=!0),X?(St=-Bt,et=ft,Mt=Math.sqrt(T)):(St=ft,et=Bt,Mt=Math.sqrt(T/2))}return new j(St/Mt,et/Mt)}const ct=[];for(let Z=0,ot=F.length,D=ot-1,St=Z+1;Z<ot;Z++,D++,St++)D===ot&&(D=0),St===ot&&(St=0),ct[Z]=G(F[Z],F[D],F[St]);const dt=[];let st,Lt=ct.concat();for(let Z=0,ot=k.length;Z<ot;Z++){const D=k[Z];st=[];for(let St=0,et=D.length,Mt=et-1,ft=St+1;St<et;St++,Mt++,ft++)Mt===et&&(Mt=0),ft===et&&(ft=0),st[St]=G(D[St],D[Mt],D[ft]);dt.push(st),Lt=Lt.concat(st)}for(let Z=0;Z<g;Z++){const ot=Z/g,D=d*Math.cos(ot*Math.PI/2),St=p*Math.sin(ot*Math.PI/2)+v;for(let et=0,Mt=F.length;et<Mt;et++){const ft=B(F[et],ct[et],St);lt(ft.x,ft.y,-D)}for(let et=0,Mt=k.length;et<Mt;et++){const ft=k[et];st=dt[et];for(let Bt=0,Tt=ft.length;Bt<Tt;Bt++){const R=B(ft[Bt],st[Bt],St);lt(R.x,R.y,-D)}}}const ae=p+v;for(let Z=0;Z<$;Z++){const ot=f?B(_[Z],Lt[Z],ae):_[Z];b?(S.copy(A.normals[0]).multiplyScalar(ot.x),w.copy(A.binormals[0]).multiplyScalar(ot.y),C.copy(y[0]).add(S).add(w),lt(C.x,C.y,C.z)):lt(ot.x,ot.y,0)}for(let Z=1;Z<=h;Z++)for(let ot=0;ot<$;ot++){const D=f?B(_[ot],Lt[ot],ae):_[ot];b?(S.copy(A.normals[Z]).multiplyScalar(D.x),w.copy(A.binormals[Z]).multiplyScalar(D.y),C.copy(y[Z]).add(S).add(w),lt(C.x,C.y,C.z)):lt(D.x,D.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){const ot=Z/g,D=d*Math.cos(ot*Math.PI/2),St=p*Math.sin(ot*Math.PI/2)+v;for(let et=0,Mt=F.length;et<Mt;et++){const ft=B(F[et],ct[et],St);lt(ft.x,ft.y,u+D)}for(let et=0,Mt=k.length;et<Mt;et++){const ft=k[et];st=dt[et];for(let Bt=0,Tt=ft.length;Bt<Tt;Bt++){const R=B(ft[Bt],st[Bt],St);b?lt(R.x,R.y+y[h-1].y,y[h-1].x+D):lt(R.x,R.y,u+D)}}}q(),at();function q(){const Z=n.length/3;if(f){let ot=0,D=$*ot;for(let St=0;St<Y;St++){const et=L[St];Ut(et[2]+D,et[1]+D,et[0]+D)}ot=h+g*2,D=$*ot;for(let St=0;St<Y;St++){const et=L[St];Ut(et[0]+D,et[1]+D,et[2]+D)}}else{for(let ot=0;ot<Y;ot++){const D=L[ot];Ut(D[2],D[1],D[0])}for(let ot=0;ot<Y;ot++){const D=L[ot];Ut(D[0]+$*h,D[1]+$*h,D[2]+$*h)}}i.addGroup(Z,n.length/3-Z,0)}function at(){const Z=n.length/3;let ot=0;yt(F,ot),ot+=F.length;for(let D=0,St=k.length;D<St;D++){const et=k[D];yt(et,ot),ot+=et.length}i.addGroup(Z,n.length/3-Z,1)}function yt(Z,ot){let D=Z.length;for(;--D>=0;){const St=D;let et=D-1;et<0&&(et=Z.length-1);for(let Mt=0,ft=h+g*2;Mt<ft;Mt++){const Bt=$*Mt,Tt=$*(Mt+1),R=ot+St+Bt,T=ot+et+Bt,O=ot+et+Tt,X=ot+St+Tt;Ot(R,T,O,X)}}}function lt(Z,ot,D){c.push(Z),c.push(ot),c.push(D)}function Ut(Z,ot,D){zt(Z),zt(ot),zt(D);const St=n.length/3,et=x.generateTopUV(i,n,St-3,St-2,St-1);Yt(et[0]),Yt(et[1]),Yt(et[2])}function Ot(Z,ot,D,St){zt(Z),zt(ot),zt(St),zt(ot),zt(D),zt(St);const et=n.length/3,Mt=x.generateSideWallUV(i,n,et-6,et-3,et-2,et-1);Yt(Mt[0]),Yt(Mt[1]),Yt(Mt[3]),Yt(Mt[1]),Yt(Mt[2]),Yt(Mt[3])}function zt(Z){n.push(c[Z*3+0]),n.push(c[Z*3+1]),n.push(c[Z*3+2])}function Yt(Z){a.push(Z.x),a.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fy(e,i,t)}static fromJSON(t,e){const i=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Mo[n.type]().fromJSON(n)),new dh(i,t.options)}}const dy={generateTopUV:function(s,t,e,i,n){const a=t[e*3],r=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new j(a,r),new j(o,c),new j(l,h)]},generateSideWallUV:function(s,t,e,i,n,a){const r=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],p=t[n*3+2],v=t[a*3],g=t[a*3+1],m=t[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new j(r,1-c),new j(l,1-u),new j(f,1-p),new j(v,1-m)]:[new j(o,1-c),new j(h,1-u),new j(d,1-p),new j(g,1-m)]}};function fy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const a=s[i];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ii extends dr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ii(t.radius,t.detail)}}class Za extends dr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Za(t.radius,t.detail)}}class Ps extends ve{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const x=[],y=m/i;let b=0;m===0&&r===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){const w=A/e;u.x=-t*Math.cos(n+w*a)*Math.sin(r+y*o),u.y=t*Math.cos(r+y*o),u.z=t*Math.sin(n+w*a)*Math.sin(r+y*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(w+b,1-y),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const y=h[m][x+1],b=h[m][x],A=h[m+1][x],w=h[m+1][x+1];(m!==0||r>0)&&d.push(y,b,w),(m!==i-1||c<Math.PI)&&d.push(b,A,w)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bi extends ve{constructor(t=1,e=.4,i=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=i;d++)for(let p=0;p<=n;p++){const v=p/n*a,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/n),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=n;p++){const v=(n+1)*d+p-1,g=(n+1)*(d-1)+p-1,m=(n+1)*(d-1)+p,x=(n+1)*d+p;r.push(v,g,x),r.push(g,m,x)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fh extends ve{constructor(t=1,e=.4,i=64,n=8,a=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:a,q:r},i=Math.floor(i),n=Math.floor(n);const o=[],c=[],l=[],h=[],u=new P,f=new P,d=new P,p=new P,v=new P,g=new P,m=new P;for(let y=0;y<=i;++y){const b=y/i*a*Math.PI*2;x(b,a,r,t,d),x(b+.01,a,r,t,p),g.subVectors(p,d),m.addVectors(p,d),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let A=0;A<=n;++A){const w=A/n*Math.PI*2,S=-e*Math.cos(w),C=e*Math.sin(w);u.x=d.x+(S*m.x+C*v.x),u.y=d.y+(S*m.y+C*v.y),u.z=d.z+(S*m.z+C*v.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(y/i),h.push(A/n)}}for(let y=1;y<=i;y++)for(let b=1;b<=n;b++){const A=(n+1)*(y-1)+(b-1),w=(n+1)*y+(b-1),S=(n+1)*y+b,C=(n+1)*(y-1)+b;o.push(A,w,C),o.push(w,S,C)}this.setIndex(o),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2));function x(y,b,A,w,S){const C=Math.cos(y),M=Math.sin(y),_=A/b*y,k=Math.cos(_);S.x=w*(2+k)*.5*C,S.y=w*(2+k)*M*.5,S.z=w*Math.sin(_)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fh(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class ph extends ve{constructor(t=new Df(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new P,c=new P,l=new j;let h=new P;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function v(){for(let y=0;y<e;y++)g(y);g(a===!1?e:0),x(),m()}function g(y){h=t.getPointAt(y/e,h);const b=r.normals[y],A=r.binormals[y];for(let w=0;w<=n;w++){const S=w/n*Math.PI*2,C=Math.sin(S),M=-Math.cos(S);c.x=M*b.x+C*A.x,c.y=M*b.y+C*A.y,c.z=M*b.z+C*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=n;b++){const A=(n+1)*(y-1)+(b-1),w=(n+1)*y+(b-1),S=(n+1)*y+b,C=(n+1)*(y-1)+b;p.push(A,w,C),p.push(w,S,C)}}function x(){for(let y=0;y<=e;y++)for(let b=0;b<=n;b++)l.x=y/e,l.y=b/n,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ph(new Mo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class py extends Ie{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ee extends Qs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class my extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Yu={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class gy{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const vy=new gy;class mh{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}mh.DEFAULT_MATERIAL_NAME="__DEFAULT";class xy extends mh{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Yu.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=sr("img");function c(){h(),Yu.add(t,this),e&&e(this),a.manager.itemEnd(t)}function l(u){h(),n&&n(u),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class gh extends mh{constructor(t){super(t)}load(t,e,i,n){const a=new ii,r=new xy(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class vh extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xh extends vh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Al=new de,Ku=new P,ju=new P;class zf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sh,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zu=new de,Oa=new P,Cl=new P;class yy extends zf{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Oa.setFromMatrixPosition(t.matrixWorld),i.position.copy(Oa),Cl.copy(i.position),Cl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Cl),i.updateMatrixWorld(),n.makeTranslation(-Oa.x,-Oa.y,-Oa.z),Zu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu)}}class by extends vh{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new yy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _y extends zf{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hr extends vh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new _y}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class My{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ju(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ju();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ju(){return performance.now()}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yc);const We=512,oi=512,Rl=new Map;function bs(s=We,t=oi){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function wy(s,t=8){const e=Ti(s),i=[];for(let n=0;n<(t+1)*(t+1);n++)i.push(e());return(n,a)=>{const r=n*t,o=a*t,c=Math.floor(r)%t,l=Math.floor(o)%t,h=r-Math.floor(r),u=o-Math.floor(o),f=i[l*(t+1)+c],d=i[l*(t+1)+c+1],p=i[(l+1)*(t+1)+c],v=i[(l+1)*(t+1)+c+1],g=h*h*(3-2*h),m=u*u*(3-2*u);return f+(d-f)*g+(p-f)*m+(f-d-p+v)*g*m}}function Ne(s,t=4,e=5){const i=[];for(let n=0;n<e;n++)i.push(wy(s+n*101,t<<n));return(n,a)=>{let r=0,o=.5,c=0;for(let l=0;l<e;l++)r+=i[l](n,a)*o,c+=o,o*=.5;return r/c}}function se(s){const t=parseInt(s.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function ke(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function De(s,t=1,e=!1){const i=bs(),n=i.getContext("2d"),a=n.createImageData(We,oi);let r=null,o=null;e&&(r=bs(),o=r.getContext("2d").createImageData(We,oi));const c={c:[0,0,0],e:[0,0,0]};for(let l=0;l<oi;l++)for(let h=0;h<We;h++){c.e[0]=c.e[1]=c.e[2]=0,s(h/We,l/oi,c,h,l);const u=(l*We+h)*4;a.data[u]=c.c[0],a.data[u+1]=c.c[1],a.data[u+2]=c.c[2],a.data[u+3]=255,o&&(o.data[u]=c.e[0],o.data[u+1]=c.e[1],o.data[u+2]=c.e[2],o.data[u+3]=255)}return n.putImageData(a,0,0),o&&r.getContext("2d").putImageData(o,0,0),{map:i,emissive:r}}const Qu={steel(s){const t=Ne(3,2,4),e=se(s[0]),i=se(s[1]);return De((n,a,r)=>{const o=t(n*.1,a*3)*.6+t(n,a)*.4;r.c=ke(i,e,.6+o*.5)})},solid(s){const t=Ne(5,4,3),e=se(s[0]),i=se(s[1]);return De((n,a,r)=>{r.c=ke(e,i,t(n,a)*.6)})},camo(s,t=11){const e=Ne(t,3,4),i=Ne(t+50,3,4),n=Ne(t+90,4,3),a=s.map(se);return De((r,o,c)=>{const l=e(r,o),h=i(r,o),u=n(r,o);let f=a[0];l>.55&&(f=a[1]),h>.58&&(f=a[2]),u>.62&&(f=a[3]),c.c=f})},carbon(s){const t=se(s[0]),e=se(s[1]);return De((i,n,a,r,o)=>{const l=Math.floor(r/16),h=Math.floor(o/16),u=r%16/16,f=o%16/16,d=(l+h)%2===0,p=Math.sin(d?f*Math.PI:u*Math.PI);a.c=ke(t,e,p*.8)})},digital(s){const t=s.map(se),e=Ti(77),i=[];for(let a=0;a<64*64;a++)i.push(e());const n=Ne(21,3,3);return De((a,r,o,c,l)=>{const h=Math.floor(c/8)%64,u=Math.floor(l/8)%64,f=n(h/64,u/64)*.7+i[u*64+h]*.3;o.c=f<.38?t[2]:f<.5?t[0]:f<.62?t[1]:t[3]})},rust(s){const t=Ne(31,4,6),e=Ne(37,8,4),i=s.map(se);return De((n,a,r)=>{const o=t(n,a),c=e(n,a);r.c=o>.56?ke(i[0],i[1],c):o>.5?i[2]:ke(i[3],i[2],c*.5)})},stripes(s){const t=Ne(41,3,4),e=se(s[0]),i=se(s[1]);return De((n,a,r)=>{const o=Math.sin((n*7+t(n,a)*2.2)*Math.PI*2);r.c=o>.35?i:e})},hazard(s){const t=se(s[0]),e=se(s[1]);return De((i,n,a,r,o)=>{a.c=(r+o)%96<48?t:e})},damascus(s){const t=Ne(51,3,5),e=se(s[0]),i=se(s[1]);return De((n,a,r)=>{const o=Math.sin((a*24+t(n,a)*10+n*4)*Math.PI);r.c=ke(i,e,.5+o*.5)})},waves(s){const t=Ne(61,3,5),e=s.map(se);return De((i,n,a)=>{const r=t(i,n),o=Math.sin((i*6+r*4)*Math.PI*2+n*8)*.5+.5,c=ke(e[0],e[1],r);a.c=ke(c,e[2],Math.pow(o,8)*.8)})},marble(s){const t=Ne(71,3,6),e=se(s[0]),i=se(s[1]);return De((n,a,r)=>{const o=Math.abs(Math.sin((n*3+a*2+t(n,a)*4)*Math.PI));r.c=ke(e,i,Math.pow(1-o,6))})},blobs(s){const t=s.map(se),e=Ne(81,3,3),i=Ne(83,3,3);return De((n,a,r)=>{const o=e(n,a),c=i(n,a);r.c=o>.55?t[0]:c>.52?t[1]:t[2]})},fade(s){const t=s.map(se),e=Ne(91,2,3);return De((i,n,a)=>{const r=Math.min(1,Math.max(0,n*1.1+(e(i,n)-.5)*.3));a.c=r<.5?ke(t[0],t[1],r*2):ke(t[1],t[2],(r-.5)*2)})},circuit(s){se(s[0]),se(s[1]);const t=bs(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,We,oi);const i=bs(),n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,We,oi);const a=Ti(5);for(const o of[e,n])o.strokeStyle=s[1],o.lineWidth=4,o.fillStyle=s[1];const r=[];for(let o=0;o<70;o++){let c=Math.floor(a()*32)*16,l=Math.floor(a()*32)*16;const h=[[c,l]];for(let u=0;u<6;u++){const f=Math.floor(a()*4),d=(1+Math.floor(a()*4))*16;f===0?c+=d:f===1?c-=d:f===2?l+=d:l-=d,h.push([c,l])}r.push(h)}for(const o of[e,n])for(const c of r){o.beginPath(),o.moveTo(c[0][0],c[0][1]);for(const h of c)o.lineTo(h[0],h[1]);o.stroke();const l=c[c.length-1];o.beginPath(),o.arc(l[0],l[1],6,0,Math.PI*2),o.fill()}return{map:t,emissive:i}},slime(s){const t=Ne(101,3,5),e=se(s[0]),i=se(s[1]);return De((n,a,r)=>{const o=t(n,a),c=o>.52?Math.min(1,(o-.52)*8):0;r.c=ke(e,i,c),r.e=[i[0]*c,i[1]*c,i[2]*c]},1,!0)},veins(s){const t=Ne(111,3,6),e=se(s[0]),i=se(s[1]);return De((n,a,r)=>{const o=Math.pow(1-Math.abs(t(n,a)-.5)*2,18);r.c=ke(e,i,o),r.e=[i[0]*o,i[1]*o,i[2]*o]},1,!0)},crystal(s){const t=s.map(se),e=Ti(121),i=[];for(let n=0;n<40;n++)i.push([e(),e(),e()]);return De((n,a,r)=>{let o=9,c=9,l=0;for(let f=0;f<i.length;f++){let d=Math.abs(n-i[f][0]);d=Math.min(d,1-d);let p=Math.abs(a-i[f][1]);p=Math.min(p,1-p);const v=d*d+p*p;v<o?(c=o,o=v,l=f):v<c&&(c=v)}const h=Math.sqrt(c)-Math.sqrt(o),u=ke(t[0],t[1],i[l][2]*.6);r.c=h<.008?t[2]:u})},chrome(s){const t=se(s[0]),e=se(s[1]);return De((i,n,a)=>{const r=Math.sin(n*Math.PI*3+i*2)*.5+.5;a.c=ke(e,t,.4+r*.6)})},galaxy(s){const t=s.map(se),e=Ne(131,3,6),i=Ne(137,4,5),n=Ti(139),a=new Set;for(let r=0;r<900;r++)a.add(Math.floor(n()*We)+Math.floor(n()*oi)*We);return De((r,o,c,l,h)=>{const u=e(r,o),f=i(r,o);let d=ke(t[0],t[1],Math.pow(Math.max(0,u-.4)*1.7,2));d=ke(d,t[2],Math.pow(Math.max(0,f-.45)*1.8,2));const p=a.has(h*We+l)?255:0;c.c=[Math.min(255,d[0]+p),Math.min(255,d[1]+p),Math.min(255,d[2]+p)],c.e=[d[0]*.6+p,d[1]*.6+p,d[2]*.6+p]},1,!0)},scales(s){const t=se(s[0]),e=se(s[1]);return De((i,n,a,r,o)=>{const l=Math.floor(o/24),h=l%2*32/2,u=Math.floor((r+h)/32)*32-h+32/2,f=l*32*.75,d=Math.hypot(r-u,(o-f)*1.2)/(32*.62),p=d>.85?1:0,v=Math.min(1,d);a.c=p?e:ke(e,t,v*.9+.1);const g=p?1:Math.pow(1-v,3)*.4;a.e=[e[0]*g,e[1]*g,e[2]*g]},1,!0)},lava(s){const t=s.map(se),e=Ne(141,3,6);return De((i,n,a)=>{const r=e(i,n),o=Math.pow(Math.max(0,r-.45)/.55,1.3);a.c=o>.05?ke(t[1],t[2],o):t[0],a.e=o>.05?ke(t[1],t[2],o).map(c=>c*Math.min(1,o*3)):[0,0,0]},1,!0)},petals(s){s.map(se);const t=bs(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,We,oi);const i=Ti(151);for(let n=0;n<90;n++){const a=i()*We,r=i()*oi,o=10+i()*22,c=i()*Math.PI;e.save(),e.translate(a,r),e.rotate(c);for(let l=0;l<5;l++)e.rotate(Math.PI*2/5),e.fillStyle=i()<.5?s[1]:"#ffc0da",e.beginPath(),e.ellipse(0,o*.6,o*.35,o*.6,0,0,Math.PI*2),e.fill();e.fillStyle=s[2],e.beginPath(),e.arc(0,0,o*.18,0,Math.PI*2),e.fill(),e.restore()}return{map:t}},holo(s){const t=Ne(161,3,4);return De((e,i,n)=>{const r=(e*2+i*3+t(e,i))%1*6,o=200+55*Math.sin(r);n.c=[o,210+45*Math.sin(r+2),230+25*Math.sin(r+4)]})},void(s){const t=s.map(se),e=Ne(171,3,6);return De((i,n,a)=>{const r=i-.5,o=n-.5,c=Math.atan2(o,r),l=Math.hypot(r,o),h=Math.sin(c*3+l*30+e(i,n)*6),u=Math.pow(Math.max(0,h),6)*(1-l),f=ke(t[0],ke(t[1],t[2],e(i,n)),u);a.c=f,a.e=f.map(d=>d*1.2)},1,!0)},lightning(s){const t=bs(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,We,oi);const i=bs(),n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,We,oi);for(const a of[e,n]){const r=Ti(183);for(let o=0;o<16;o++){let c=r()*We,l=0;for(a.strokeStyle=o%3===0?s[2]:s[1],a.lineWidth=1.5+r()*3,a.shadowColor=s[1],a.shadowBlur=10,a.beginPath(),a.moveTo(c,l);l<oi;)c+=(r()-.5)*50,l+=10+r()*30,a.lineTo(c,l);a.stroke()}}return{map:t,emissive:i}},glitch(s){const t=bs(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,We,oi);const i=bs(),n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,We,oi);const a=Ti(191);for(let r=0;r<140;r++){const o=a()*oi,c=2+a()*14,l=a()*We,h=20+a()*220,u=a()<.45?s[1]:a()<.85?s[2]:"#ffffff";for(const f of[e,n])f.fillStyle=u,f.globalAlpha=.5+a()*.5,f.fillRect(l,o,h,c)}return e.globalAlpha=1,n.globalAlpha=1,{map:t,emissive:i}},prism(){return De((s,t,e)=>{const i=(s+t)*2;e.c=[180+75*Math.sin(i*6.28),180+75*Math.sin(i*6.28+2.1),180+75*Math.sin(i*6.28+4.2)],e.e=e.c.map(n=>n*.3)},1,!0)},aurora(s){const t=s.map(se),e=Ne(201,3,5);return De((i,n,a)=>{const r=e(i,n),o=Math.pow(Math.max(0,Math.sin((n*3+r*2)*Math.PI*2)),4),c=ke(t[1],t[2],i);a.c=ke(t[0],c,o),a.e=a.c.map(l=>l*o)},1,!0)}};function Ff(s){if(Rl.has(s))return Rl.get(s);const t=ns[s],i=(Qu[t.p]||Qu.steel)(t.c),n=new va(i.map);n.colorSpace=ze,n.wrapS=n.wrapT=Yi,n.anisotropy=8;let a=null;i.emissive&&(a=new va(i.emissive),a.colorSpace=ze,a.wrapS=a.wrapT=Yi);const r={map:n,emissive:a,canvas:i.map};return Rl.set(s,r),r}function Zn(s){const t=Ff(s);try{return t.canvas.toDataURL("image/jpeg",.7)}catch{return""}}const Sy=`
float fxHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fxNoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(fxHash(i), fxHash(i+vec2(1,0)), u.x), mix(fxHash(i+vec2(0,1)), fxHash(i+vec2(1,1)), u.x), u.y); }
float fxFbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += fxNoise(p)*a; p *= 2.1; a *= 0.5; } return s; }
`,td={flow:"float f = sin(fxUv.y*14.0 - uFxTime*4.0 + sin(fxUv.x*7.0 + uFxTime)*1.2); f = smoothstep(0.55, 1.0, f); totalEmissiveRadiance += mix(uFxA, uFxB, fxUv.y) * f * 2.6 + uFxA * fr * 0.9;",scan:"float d = abs(fract(fxUv.y*0.8 - uFxTime*0.5) - 0.5); float b = smoothstep(0.05, 0.0, d); totalEmissiveRadiance += mix(uFxA, uFxB, b) * (b * 4.0 + fr * 0.8);",pulse:"float p = 0.5 + 0.5*sin(uFxTime*4.0 + fxUv.y*6.0); totalEmissiveRadiance += mix(uFxA, uFxB, p) * (fr * 2.2 * p + p * 0.5);",sparkle:"vec2 g = floor(fxUv*70.0); float h = fxHash(g); float tw = step(0.965, h) * pow(0.5 + 0.5*sin(uFxTime*5.0 + h*60.0), 10.0); totalEmissiveRadiance += uFxB * tw * 9.0 + uFxA * fr * 1.1;",fire:"float n = fxFbm(fxUv*vec2(5.0, 9.0) - vec2(0.0, uFxTime*1.8)); float f = smoothstep(0.42, 0.85, n * (1.25 - fxUv.y*0.4)); totalEmissiveRadiance += mix(uFxA, uFxB, f*f) * f * 3.4 + uFxA * fr * 0.6;",rainbow:"vec3 hc = 0.5 + 0.5*cos(6.2831*(fxUv.y*1.6 + uFxTime*0.35 + vec3(0.0, 0.33, 0.67))); totalEmissiveRadiance += hc * (0.45 + fr * 1.8);",electric:"float a = abs(sin(fxUv.y*38.0 + sin(fxUv.x*25.0 + uFxTime*22.0)*2.2)); float gate = step(0.45, fxHash(vec2(floor(uFxTime*14.0), 3.0))); float bolt = smoothstep(0.09, 0.0, a) * gate; totalEmissiveRadiance += uFxA * bolt * 6.0 + uFxB * fr * 1.2;",glitch:"float row = floor(fxUv.y*34.0); float r = fxHash(vec2(row, floor(uFxTime*11.0))); float on = step(0.82, r); totalEmissiveRadiance += mix(uFxA, uFxB, step(0.5, fract(r*7.0))) * on * 3.0 + uFxA * fr * 0.5;",void:"vec2 c = fxUv - 0.5; float sw = sin(atan(c.y, c.x)*5.0 + uFxTime*2.5 + length(c)*24.0); totalEmissiveRadiance += uFxA * pow(fr, 1.4) * 3.2 + uFxB * smoothstep(0.75, 1.0, sw) * 1.8;"},Of={value:0};function Ty(s,t,e,i){td[t]&&(s.onBeforeCompile=n=>{n.uniforms.uFxTime=Of,n.uniforms.uFxA={value:new nt(e||"#ffffff")},n.uniforms.uFxB={value:new nt(i||"#ffffff")},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFxTime; uniform vec3 uFxA; uniform vec3 uFxB;
`+Sy).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        #ifdef USE_MAP
          vec2 fxUv = vMapUv;
        #else
          vec2 fxUv = vec2(0.5);
        #endif
        float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
        ${td[t]}`)},s.customProgramCacheKey=()=>`fx-${t}-${e}-${i}`)}function Ja(s,t="knife"){var f,d,p,v,g;const e=ns[s]||ns.factory,i=Ff(s),n=new my({map:i.map,metalness:(f=e.metal)!=null?f:.8,roughness:(d=e.rough)!=null?d:.3,clearcoat:(p=e.clearcoat)!=null?p:.3,clearcoatRoughness:.1,envMapIntensity:.55});(i.emissive||e.glow)&&(n.emissiveMap=i.emissive||i.map,n.emissive=new nt(16777215),n.emissiveIntensity=(v=e.glow)!=null?v:1),e.irid&&(n.iridescence=1,n.iridescenceIOR=1.6,n.iridescenceThicknessRange=[200,900]);const a=new nt(e.c[e.c.length>2?2:1]).multiplyScalar(.45),r=new ee({color:a,roughness:.6,metalness:.2,envMapIntensity:.7});t==="gloves"&&(r.map=i.map,r.color.set(s==="factory"?3817286:10132122),r.roughness=.78,r.metalness=.05,e.glow&&i.emissive&&(r.emissiveMap=i.emissive,r.emissive=new nt(16777215),r.emissiveIntensity=e.glow*.6));const o=new ee({color:new nt(e.c[0]).lerp(new nt("#d0d4d8"),.5),metalness:1,roughness:.25});e.fx&&t==="knife"&&Ty(n,e.fx,e.fxA,e.fxB);const c=new nt(e.fxA||e.c[1]||"#ffffff"),l=e.anim,h=(g=e.glow)!=null?g:1;return{blade:n,handle:r,accent:o,glowColor:c,update:m=>{if(Of.value=m,!!l)switch(l){case"scroll":i.map.offset.y=-m*.08,n.emissiveMap&&(n.emissiveMap.offset.y=-m*.08);break;case"hue":{const x=new nt().setHSL(m*.15%1,.6,.75);n.color.copy(x);break}case"rainbow":{const x=new nt().setHSL(m*.25%1,.85,.62);n.color.copy(x),n.emissive&&n.emissive.copy(x);break}case"pulse":n.emissiveIntensity=h*(.6+.5*Math.sin(m*3));break;case"flicker":n.emissiveIntensity=h*(Math.random()<.08?.2:.8+Math.random()*.4);break;case"glitch":i.map.offset.x=Math.random()<.1?(Math.random()-.5)*.2:0,n.emissiveMap&&(n.emissiveMap.offset.x=i.map.offset.x),n.emissiveIntensity=h*(.7+Math.random()*.6);break}},def:e}}const pe=(s,t="0 0 24 24")=>`<svg viewBox="${t}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,tt={play:pe('<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>'),gear:pe('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),back:pe('<path d="M15 18l-6-6 6-6"/>'),lock:pe('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),star:pe('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="currentColor" stroke="none"/>'),trophy:pe('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),target:pe('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),wave:pe('<path d="M2 15c3 0 3-5 6.5-5S12 18 15.5 18 19 10 22 10"/><path d="M2 20c3 0 3-3 6.5-3s3.5 3 7 3"/>'),infinity:pe('<path d="M18.2 8.4C21.4 8.4 23 10.2 23 12s-1.6 3.6-4.8 3.6C14.2 15.6 9.8 8.4 5.8 8.4 2.6 8.4 1 10.2 1 12s1.6 3.6 4.8 3.6c4 0 8.4-7.2 12.4-7.2z"/>'),calendar:pe('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.5" fill="currentColor"/>'),knife:pe('<path d="M3 21l7-7"/><path d="M10 14L21 3c-1 6-4 10-8 13z" fill="currentColor" fill-opacity=".25"/>'),crate:pe('<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),list:pe('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),check:pe('<path d="M5 12l5 5 9-11"/>'),refresh:pe('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),flag:pe('<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>'),home:pe('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),next:pe('<path d="M5 4l10 8-10 8z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>'),bolt:pe('<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none"/>'),eye:pe('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),pause:pe('<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'),glove:pe('<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V4.5a1.5 1.5 0 0 1 3 0V11M16 11V7.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L7 13"/>'),gift:pe('<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8zM12 8c2-4 6-4 6-1.5S15 8 12 8z"/>'),ad:pe('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'),sound:pe('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),monitor:pe('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),keyboard:pe('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),phone:pe('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),user:pe('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),trash:pe('<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'),grid:pe('<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>')},ed={tactical:"M8 60 L70 54 Q96 50 120 40 Q104 58 74 62 L74 66 L8 66 Z",talon:"M30 70 Q14 60 22 48 Q30 40 40 50 Q60 36 104 22 Q86 46 52 60 Q44 66 30 70 Z M26 54 a6 6 0 1 0 0.1 0",balisong:"M6 58 L66 56 L66 64 L6 66 Z M66 56 L104 52 L118 58 L104 64 L66 64 Z",bayonet:"M6 58 L46 57 L46 52 L50 52 L50 56 L106 54 L122 59 L106 64 L50 63 L50 67 L46 67 L46 62 L6 62 Z",kukri:"M8 64 L52 60 Q80 62 98 46 Q116 34 120 44 Q112 66 80 70 L52 68 L8 68 Z",cleaver:"M8 62 L52 60 L52 40 L118 38 L120 66 L52 68 L52 66 L8 66 Z",kunai:"M14 60 a7 7 0 1 0 0.1 0 M21 60 L64 58 L64 54 L70 54 Q96 52 118 60 Q96 68 70 66 L64 66 L64 62 L21 62 Z",gloves:"M40 84 L40 48 Q40 40 46 40 Q52 40 52 48 L52 30 Q52 22 58 22 Q64 22 64 30 L64 26 Q64 18 70 18 Q76 18 76 26 L76 32 Q76 26 82 26 Q88 26 88 34 L88 64 Q88 84 70 88 L52 88 Q44 88 40 84 Z"};function Jn(s,t,e){const i=ed[s]||ed.tactical,n="p"+e;return`<svg viewBox="${s==="gloves"?"20 10 88 86":"0 20 128 60"}" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="${n}" patternUnits="userSpaceOnUse" width="128" height="128"><image href="${t}" width="128" height="128" preserveAspectRatio="none"/></pattern>
    <linearGradient id="g${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
    <path d="${i}" fill="url(#${n})" stroke="rgba(255,255,255,.55)" stroke-width="1.2" fill-rule="evenodd"/>
    <path d="${i}" fill="url(#g${n})" fill-rule="evenodd"/>
  </svg>`}function qa(s,t){return`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ct${t}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s}"/><stop offset="1" stop-color="#0b1424"/></linearGradient>
      <linearGradient id="cs${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a44"/><stop offset="1" stop-color="#0a101c"/></linearGradient>
    </defs>
    <path d="M60 14 L104 36 L60 58 L16 36 Z" fill="url(#ct${t})" stroke="#fff" stroke-opacity=".35"/>
    <path d="M16 36 L60 58 L60 106 L16 84 Z" fill="url(#cs${t})" stroke="#fff" stroke-opacity=".2"/>
    <path d="M104 36 L60 58 L60 106 L104 84 Z" fill="#0d1628" stroke="#fff" stroke-opacity=".2"/>
    <path d="M16 52 L60 74 L104 52" stroke="${s}" stroke-width="3" fill="none"/>
    <path d="M38 25 L82 47 L82 62" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/>
    <circle cx="60" cy="80" r="7" fill="${s}"/>
    <path d="M60 76 v8 M56 80 h8" stroke="#0b1424" stroke-width="2"/>
  </svg>`}class Bf extends ra{constructor(){super();const t=new oe;t.deleteAttribute("uv");const e=new ee({side:ci}),i=new ee,n=new by(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new pt(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new pt(t,i);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const o=new pt(t,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new pt(t,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new pt(t,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new pt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new pt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new pt(t,qn(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new pt(t,qn(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const p=new pt(t,qn(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const v=new pt(t,qn(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const g=new pt(t,qn(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const m=new pt(t,qn(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function qn(s){const t=new ei;return t.color.setScalar(s),t}function Hf(s,t=1){s.computeBoundingBox();const e=s.boundingBox,i=e.max.x-e.min.x||1,n=e.max.y-e.min.y||1,a=Math.max(i,n),r=s.attributes.position,o=s.attributes.uv;for(let c=0;c<r.count;c++)o.setXY(c,(r.getX(c)-e.min.x)/a*t,(r.getY(c)-e.min.y)/a*t);return o.needsUpdate=!0,s}function ji(s,t=.3,e=.22){const i=new dh(s,{depth:t,bevelEnabled:!0,bevelThickness:.1,bevelSize:e,bevelSegments:2,curveSegments:24});return i.translate(0,0,-t/2),Hf(i),i.computeVertexNormals(),i}function ln(s,t,e=1,i=1){const n=new Ai(s,t,6,16);return n.scale(e,1,i),Hf(n),n}function Vt(s,t){const e=new pt(s,t);return e.castShadow=!1,e}function Ba(s,t,e,i,n,a){for(let r=0;r<n;r++){const o=new pt(new bi(a,.18,6,20),t);o.rotation.x=Math.PI/2,o.position.y=e+(i-e)*(r/(n-1)),s.add(o)}}const id={flip(s){const t=new ce,e=new ce,i=new Gi;i.moveTo(-1.2,0),i.lineTo(-1.3,9.6),i.quadraticCurveTo(-.7,13.6,.5,15.2),i.quadraticCurveTo(1.95,10.6,1.55,0),i.closePath(),e.add(Vt(ji(i,.3,.18),s.blade));const n=Vt(new oe(1.1,1,.35),s.accent);n.position.set(-1.75,.7,0),e.add(n),t.add(e);const a=Vt(ln(1.05,8.2,1.3,.72),s.handle);a.position.y=-4.9,t.add(a);const r=Vt(new te(.6,.6,2,16),s.accent);r.rotation.x=Math.PI/2,r.position.y=-.3,t.add(r);const o=Vt(new oe(.45,8.4,1),s.accent);return o.position.set(-1.3,-4.9,0),t.add(o),{group:t,tipY:15.2,tipX:.5,gripRadius:1.25,handles:[e,new Pe],folding:!0}},gut(s){const t=new ce,e=new Gi;e.moveTo(-1.3,0),e.lineTo(-1.4,7),e.lineTo(-.9,7.5),e.quadraticCurveTo(-.1,7.9,-.45,9.1),e.lineTo(-1.65,9.7),e.quadraticCurveTo(-1.3,12.8,.3,13.6),e.quadraticCurveTo(2.3,9.6,1.65,0),e.closePath(),t.add(Vt(ji(e,.34,.2),s.blade));const i=Vt(new oe(3.6,.6,1.5),s.accent);i.position.y=-.3,t.add(i);const n=Vt(ln(1.15,7.4,1.15,.85),s.handle);return n.position.y=-4.6,t.add(n),Ba(t,s.accent,-7.2,-2.4,4,1.3),{group:t,tipY:13.6,tipX:.3,gripRadius:1.3}},huntsman(s){const t=new ce,e=new Gi;e.moveTo(-1.6,0),e.lineTo(-1.75,12),e.lineTo(-.5,15),e.quadraticCurveTo(.2,17.6,.6,19.2),e.quadraticCurveTo(2.4,13.4,1.95,0),e.closePath(),t.add(Vt(ji(e,.4,.22),s.blade));for(let r=0;r<7;r++){const o=Vt(new ss(.38,.9,4),s.blade);o.rotation.z=Math.PI/2,o.position.set(-2.05,3.2+r*1.2,0),t.add(o)}const i=Vt(new oe(5.6,.8,2),s.accent);i.position.y=-.4,t.add(i);const n=Vt(ln(1.3,8.2,1.1,.9),s.handle);n.position.y=-5.4,t.add(n),Ba(t,s.accent,-8.4,-2.6,4,1.42);const a=Vt(new te(1,1.45,1.3,16),s.accent);return a.position.y=-10.6,t.add(a),{group:t,tipY:19.2,tipX:.6,gripRadius:1.4}},tactical(s){const t=new ce,e=new Gi;e.moveTo(-1.35,0),e.lineTo(-1.45,11.5),e.quadraticCurveTo(-1,15.2,.25,17.2),e.quadraticCurveTo(1.8,12.5,1.65,7.5),e.lineTo(1.55,0),e.closePath();const i=Vt(ji(e),s.blade);t.add(i);const n=Vt(new oe(4.4,.7,1.7),s.accent);t.add(n);const a=Vt(ln(1.2,8.5,1.15,.8),s.handle);a.position.y=-5.4,t.add(a),Ba(t,s.accent,-2.2,-8.6,4,1.18);const r=Vt(new te(1.1,1.3,1,16),s.accent);return r.position.y=-10.6,t.add(r),{group:t,tipY:17.2,tipX:.25,gripRadius:1.3}},talon(s){const t=new ce,e=new Gi;e.moveTo(-1.3,0),e.bezierCurveTo(-2.7,5.6,-.6,11.2,5,12.2),e.bezierCurveTo(2.2,9.6,1.2,5.2,1.55,0),e.closePath();const i=Vt(ji(e,.32,.2),s.blade);i.rotation.z=.18,t.add(i);const n=Vt(ln(1.15,6.8,1.1,.8),s.handle);n.position.set(.45,-4.1,0),n.rotation.z=.14,t.add(n),Ba(t,s.accent,-6.4,-2,3,1.25);const a=Vt(new bi(1.9,.55,12,32),s.accent);a.position.set(1,-9.8,0),t.add(a);const r=Vt(new te(1.35,1.25,.8,16),s.accent);return r.position.y=-.2,t.add(r),{group:t,tipY:12.2,tipX:5,gripRadius:1.25,ringAt:new P(1,-9.8,0)}},balisong(s){const t=new ce,e=new Gi;e.moveTo(-1.1,.2),e.lineTo(-1.1,9),e.lineTo(.3,11.2),e.lineTo(1.25,8.6),e.lineTo(1.25,.2),e.closePath();const i=new ce,n=Vt(ji(e,.28,.18),s.blade);i.add(n);const a=Vt(new oe(2.4,1.2,.3),s.accent);i.add(a),t.add(i);const r=[];for(const o of[-1,1]){const c=new ce;c.position.set(o*.55,0,o*.55);const l=new ce,h=Vt(new oe(1.25,11,.75),s.handle);h.position.y=-5.5,l.add(h);const u=Vt(new oe(.7,9.5,.8),s.blade);u.position.y=-5.5,l.add(u);const f=Vt(new te(.35,.35,1,10),s.accent);if(f.rotation.x=Math.PI/2,l.add(f),o===1){const d=Vt(new oe(.4,2.2,.4),s.accent);d.position.set(0,-11.2,0),l.add(d)}c.add(l),t.add(c),r.push(c)}return{group:t,tipY:11.2,tipX:.3,gripRadius:1.2,handles:r,bladeGroup:i}},bayonet(s){const t=new ce,e=new Gi;e.moveTo(-1.3,0),e.lineTo(-1.3,15.2),e.lineTo(.1,19.6),e.lineTo(1.55,15.2),e.lineTo(1.55,0),e.closePath(),t.add(Vt(ji(e,.34,.24),s.blade));const i=Vt(new oe(.35,12,.5),s.handle);i.position.set(-.4,7.5,0),t.add(i);const n=Vt(new oe(6.8,.9,1.7),s.accent);t.add(n);const a=Vt(new bi(1.1,.3,8,20),s.accent);a.position.set(-3.6,0,0),a.rotation.x=Math.PI/2,t.add(a);const r=Vt(new te(1.15,1.3,10,18),s.handle);r.position.y=-5.4,t.add(r),Ba(t,s.handle,-1.5,-9.5,7,1.28);const o=Vt(new Ps(1.45,16,10),s.accent);return o.position.y=-10.8,o.scale.set(1,.7,1),t.add(o),{group:t,tipY:19.6,tipX:.1,gripRadius:1.3}},kukri(s){const t=new ce,e=new Gi;e.moveTo(-1.2,0),e.quadraticCurveTo(-1.9,8.5,2,16.2),e.quadraticCurveTo(4.6,10.5,2.3,5.2),e.quadraticCurveTo(1.6,2.4,1.5,0),e.closePath(),t.add(Vt(ji(e,.4,.26),s.blade));const i=Vt(new oe(3.4,.9,1.9),s.accent);t.add(i);const n=Vt(ln(1.3,8,1.1,.85),s.handle);n.position.y=-5.2,t.add(n);const a=Vt(new Ps(1.7,16,10),s.accent);return a.scale.set(1.2,.6,.9),a.position.y=-10.2,t.add(a),{group:t,tipY:16.2,tipX:2,gripRadius:1.35}},cleaver(s){const t=new ce,e=new Gi;e.moveTo(-1,0),e.lineTo(-1,14.2),e.lineTo(5.4,14.6),e.lineTo(5.6,1.8),e.quadraticCurveTo(3.2,0,1.4,0),e.closePath();const i=new wo;i.absarc(3.9,12.7,.7,0,Math.PI*2,!0),e.holes.push(i),t.add(Vt(ji(e,.34,.2),s.blade));const n=Vt(ln(1.2,8.5,1.15,.8),s.handle);n.position.y=-5.4,t.add(n);for(let a=0;a<3;a++){const r=Vt(new te(.35,.35,2,10),s.accent);r.rotation.x=Math.PI/2,r.position.set(0,-2.5-a*3,0),t.add(r)}return{group:t,tipY:14.6,tipX:5.4,gripRadius:1.3}},kunai(s){const t=new ce,e=new Gi;e.moveTo(0,0),e.quadraticCurveTo(-2.4,3.2,0,11),e.quadraticCurveTo(2.4,3.2,0,0),e.closePath();const i=Vt(ji(e,.5,.35),s.blade);i.position.y=.4,t.add(i);const n=Vt(new te(.9,.9,.6,14),s.accent);t.add(n);const a=Vt(new te(.75,.8,9,14),s.handle);a.position.y=-4.8,t.add(a);const r=[];for(let l=0;l<=120;l++){const h=l/120,u=h*Math.PI*2*9;r.push(new P(Math.cos(u)*.86,-.6-h*8.4,Math.sin(u)*.86))}const o=Vt(new ph(new Cf(r),240,.16,5,!1),s.blade);t.add(o);const c=Vt(new bi(1.7,.4,10,28),s.accent);return c.position.y=-11,t.add(c),{group:t,tipY:11.4,tipX:0,gripRadius:.9,ringAt:new P(0,-11,0)}}};function Fc(s,t){const e=(id[s]||id.tactical)(t),i=new Pe;return i.position.set(e.tipX,e.tipY,0),e.group.add(i),e.tip=i,e.type=s,e}function Gf(s,t,e=1.3){const i=new ce,n=.82,a=e+n*.9;for(let v=0;v<4;v++){const g=Math.PI*1.32,m=new pt(new bi(a,n*(v===3?.82:1),8,18,g),s);m.rotation.x=Math.PI/2,m.rotation.z=-Math.PI/2+(Math.PI*2-g)/2+Math.PI,m.position.y=-1.6-v*1.95;const x=new pt(new Ps(n*.98,10,8),s);x.position.set(Math.cos(g)*a,Math.sin(g)*a,0),m.add(x),i.add(m)}const r=new pt(new Ai(2,4.6,6,14),s);r.scale.set(1.25,1,.62),r.position.set(-.6,-5,-2.25),i.add(r);const o=new pt(new Ai(1.15,6,6,12),s);o.position.set(1.9,-4.6,-.6),o.rotation.z=.05,i.add(o);const c=new pt(new Ai(.95,2.6,6,12),s);c.position.set(-1.6,-.9,-1.2),c.rotation.set(.6,0,.9),i.add(c);const l=new pt(new Ai(.88,2,6,12),s);l.position.set(-.6,-.2,.9),l.rotation.set(1.3,0,.6),i.add(l);const h=new ce;h.position.set(-.4,-6.5,-3.2),h.rotation.x=-1.15;const u=new pt(new te(2.15,2.3,5,18),s);u.position.y=-2,u.scale.set(1.15,1,.85),h.add(u);const f=new pt(new bi(2.55,.55,8,24),t);f.rotation.x=Math.PI/2,f.position.y=-4.4,f.scale.set(1.12,.85,1),h.add(f);const d=new pt(new te(2.9,3.4,26,20),t);d.position.y=-17.5,d.scale.set(1.1,1,.95),h.add(d);const p=new pt(new te(3.05,3.1,1.4,20),new ee({color:1119256,roughness:.6}));return p.position.y=-9,p.scale.set(1.1,1,.95),h.add(p),i.add(h),i}function Vf(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");t.fillStyle="#2b323b",t.fillRect(0,0,128,128);for(let i=0;i<2e3;i++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.06})`,t.fillRect(Math.random()*128,Math.random()*128,2,2);t.strokeStyle="rgba(0,0,0,0.25)";for(let i=0;i<128;i+=4)t.beginPath(),t.moveTo(0,i),t.lineTo(128,i+2),t.stroke();const e=new va(s);return e.colorSpace=ze,e.wrapS=e.wrapT=Yi,e.repeat.set(2,3),new ee({map:e,roughness:.85,metalness:.05})}const Pl=360,kl=200,oa=new Map,So=[];let Li=null,_s=null,Qn=null,$f=null,sd=!1,Dl=!1;function Ey(){if(Li||sd)return!!Li;try{const s=document.createElement("canvas");s.width=Pl,s.height=kl,Li=new wf({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"}),Li.setPixelRatio(1),Li.setSize(Pl,kl,!1),Li.outputColorSpace=ze,Li.toneMapping=Po,Li.toneMappingExposure=1.15,Li.setClearColor(0,0),_s=new ra;const t=new ar(Li);_s.environment=t.fromScene(new Bf,.04).texture,_s.environmentIntensity=1.05,new gh().load("assets/env/studio.jpg",n=>{n.mapping=er,n.colorSpace=ze,_s.environment=t.fromEquirectangular(n).texture,_s.environmentIntensity=1.25,n.dispose()});const e=new hr(16777215,2.4);e.position.set(-2,4,5);const i=new hr(10469631,2);return i.position.set(4,1,-3),_s.add(e,i,new xh(16777215,3359846,.7)),Qn=new li(28,Pl/kl,1,1e3),$f=Vf(),!0}catch{return sd=!0,!1}}function Ay(s){s.traverse(t=>{t.geometry&&t.geometry.dispose()})}function Cy(s){const t=ne(s);if(!t)return null;const e=new ce,i=[];if(t.slot==="gloves"){const h=Ja(t.skin,"gloves"),u=Ja("factory","knife");i.push(h,u);const f=Fc("tactical",u),d=Gf(h.handle,$f,f.gripRadius),p=new ce;f.group.rotation.y=Math.PI,p.add(f.group,d),p.rotation.set(.35,.9,-.95),e.add(p),h.update&&h.update(1.2)}else{const h=Ja(t.skin,"knife");i.push(h);const u=Fc(t.weapon,h),f=new ce;f.add(u.group),f.rotation.set(.12,.42,-Math.PI/2+.32),e.add(f),h.update&&h.update(1.2)}e.updateMatrixWorld(!0);const n=new Js().setFromObject(e),a=n.getSize(new P),r=n.getCenter(new P);e.position.sub(r);const o=Math.tan(Qn.fov*Math.PI/180/2),c=Math.max(a.y/2/o,a.x/2/(o*Qn.aspect))*1.12+a.z/2;Qn.position.set(0,0,c),Qn.lookAt(0,0,0),_s.add(e),Li.render(_s,Qn);const l=Li.domElement.toDataURL("image/png");_s.remove(e),Ay(e);for(const h of i)h.blade.dispose(),h.handle.dispose(),h.accent.dispose();return l}function Wf(s,t){s.innerHTML=`<img src="${t}" alt="" draggable="false">`,s.classList.add("ready")}function Ry(){if(Dl)return;Dl=!0;const s=()=>{let t=So.shift();for(;t&&!oa.has(t.id)&&!t.els.some(i=>i.isConnected);)t=So.shift();if(!t){Dl=!1;return}let e=oa.get(t.id);if(!e){try{e=Cy(t.id)}catch{e=null}e&&oa.set(t.id,e)}if(e)for(const i of t.els)i.isConnected&&Wf(i,e);requestAnimationFrame(s)};requestAnimationFrame(s)}const Vi={wrap(s,t){const e=oa.get(s);return e?`<span class="t3d ready" data-thumb="${s}"><img src="${e}" alt="" draggable="false"></span>`:`<span class="t3d" data-thumb="${s}">${t}</span>`},hydrate(s){if(!s||!Ey())return;const t=[...s.querySelectorAll(".t3d:not(.ready)")],e=new Map;for(const i of t){const n=i.dataset.thumb;if(oa.has(n)){Wf(i,oa.get(n));continue}e.has(n)||e.set(n,[]),e.get(n).push(i)}for(const[i,n]of e){const a=So.find(r=>r.id===i);a?a.els.push(...n):So.push({id:i,els:n})}Ry()}},Jr=new Map;function yi(s,t){const e=parseInt(String(s||"#888888").slice(1),16),i=Math.min(255,Math.max(0,(e>>16&255)*t)),n=Math.min(255,Math.max(0,(e>>8&255)*t)),a=Math.min(255,Math.max(0,(e&255)*t));return`rgb(${i|0},${n|0},${a|0})`}const Py={keep:"#b08a6a",mine:"#8a6440",dojo:"#efe6d6",icecave:"#bfe2f4",aqueduct:"#a9b49a",facility:"#9aa1a8",temple:"#c79a62",neon:"#1c1f33",castle:"#7a5246",glacier:"#9fc6e6",lab:"#b9c8b6",grid:"#8a939c",station:"#a9b2bd"},ky={water:"#1d6f9a",lava:"#ff5a1a",void:"#5a2aff",toxic:"#6aff2a"};function Dy(s,t){const e=Le[t],i=_n[e.base],n=400,a=180,r=document.createElement("canvas");r.width=n,r.height=a;const o=r.getContext("2d"),c=Ti(ya(s)),l=n*(.42+c()*.16),h=a*.42,u=o.createLinearGradient(0,0,0,h);u.addColorStop(0,e.roof?"#1a1f1a":i.sky.top),u.addColorStop(1,e.roof?"#2a332a":i.sky.horizon),o.fillStyle=u,o.fillRect(0,0,n,a);const f=Py[t]||"#888",d=(m,x)=>{o.beginPath(),o.moveTo(m[0][0],m[0][1]);for(const y of m.slice(1))o.lineTo(y[0],y[1]);o.closePath(),o.fillStyle=x,o.fill()};d([[0,a],[n,a],[l+30,h+22],[l-30,h+22]],ky[e.liquid]||"#1d6f9a");const p=o.createLinearGradient(0,a*.5,0,a);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(1,"rgba(0,0,0,0.45)"),o.fillStyle=p,o.fillRect(0,a*.5,n,a*.5),d([[l-30,h-40],[l+30,h-40],[l+30,h+22],[l-30,h+22]],yi(f,.8)),o.fillStyle="#0b0b0b",o.fillRect(l-12,h-10,24,32),o.strokeStyle=e.trim,o.lineWidth=1.5,o.strokeRect(l-12,h-10,24,32),d([[0,0],[l-30,h-40],[l-30,h+22],[0,a]],yi(f,1)),d([[n,0],[l+30,h-40],[l+30,h+22],[n,a]],yi(f,.72)),e.roof&&d([[0,0],[n,0],[l+30,h-40],[l-30,h-40]],yi(f,.45));for(let m=0;m<7;m++){const x=Math.pow(m/7,1.6);for(const y of[-1,1]){const b=y<0?0:n,A=y<0?l-30:l+30,w=b+(A-b)*x,S=0+(h-40)*x,C=a+(h+22-a)*x;o.fillStyle="rgba(0,0,0,0.35)",o.fillRect(w-3*(1-x)-1,S,6*(1-x)+2,C-S);const M=S+(C-S)*.35,_=o.createRadialGradient(w,M,0,w,M,22*(1-x)+4);_.addColorStop(0,e.lamp),_.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=_,o.fillRect(w-30,M-30,60,60)}}o.strokeStyle=e.trim,o.lineWidth=2,o.shadowColor=e.trim,o.shadowBlur=8,o.beginPath(),o.moveTo(0,a*.78),o.lineTo(l-30,h+14),o.moveTo(n,a*.78),o.lineTo(l+30,h+14),o.stroke(),o.shadowBlur=0;const v=[];for(let m=0;m<8;m++){const x=1-Math.pow(m/8,.7),y=Math.sin(m*1.3+c()*2)*.35;v.push({t:x,lat:y})}v.sort((m,x)=>m.t-x.t);for(const m of v){const x=6+m.t*46,y=l+m.lat*n*.6*m.t,b=h+22+a*.62*m.t*.85;o.fillStyle=yi(e.block.color,.55),o.fillRect(y-x*.8,b,x*1.6,x*.9),o.fillStyle=yi(e.block.color,.95),d([[y-x,b],[y-x*.7,b-x*.32],[y+x*.7,b-x*.32],[y+x,b]],yi(e.block.color,1)),o.strokeStyle=e.block.glow||e.block.edge,o.lineWidth=1.2,o.beginPath(),o.moveTo(y-x,b),o.lineTo(y-x*.7,b-x*.32),o.lineTo(y+x*.7,b-x*.32),o.lineTo(y+x,b),o.closePath(),o.stroke()}const g=o.createRadialGradient(n/2,a/2,a*.3,n/2,a/2,n*.7);return g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=g,o.fillRect(0,0,n,a),r.toDataURL("image/jpeg",.82)}function Ly(s,t,e=!1,i=null){const n=s+t+(i||"");if(Jr.has(n))return Jr.get(n);if(i&&Le[i]&&!Le[i].outdoor){const A=Dy(s,i);return Jr.set(n,A),A}i&&Le[i]&&(t=Le[i].base);const a=_n[t]||_n.proto,r=400,o=180,c=document.createElement("canvas");c.width=r,c.height=o;const l=c.getContext("2d"),h=Ti(ya(s)),u=l.createLinearGradient(0,0,0,o);if(u.addColorStop(0,a.sky.top),u.addColorStop(.62,a.sky.horizon),u.addColorStop(1,a.sky.bottom),l.fillStyle=u,l.fillRect(0,0,r,o),a.sky.stars>0)for(let A=0;A<80*a.sky.stars;A++)l.fillStyle=`rgba(255,255,255,${.3+h()*.7})`,l.fillRect(h()*r,h()*o*.6,1.4,1.4);const f=r*(.25+h()*.5),d=o*(.25+(1-a.sky.sunDir[1])*.25),p=l.createRadialGradient(f,d,0,f,d,90);p.addColorStop(0,a.sky.sun),p.addColorStop(.12,a.sky.sun),p.addColorStop(.2,"rgba(255,255,255,0.25)"),p.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=p,l.fillRect(0,0,r,o),a.sky.planet&&(l.fillStyle="#d9874a",l.beginPath(),l.arc(r*.2,o*.3,34,0,Math.PI*2),l.fill(),l.fillStyle="rgba(0,0,0,0.5)",l.beginPath(),l.arc(r*.2-12,o*.3+6,34,0,Math.PI*2),l.fill()),l.fillStyle=yi(a.fog.color,.75);for(let A=0;A<14;A++){const w=h()*r,S=10+h()*30,C=20+h()*70;l.globalAlpha=.5,l.fillRect(w,o*.62-C,S,C+80)}l.globalAlpha=1;const v=l.createLinearGradient(0,o*.7,0,o);v.addColorStop(0,yi(a.failColor,.5)),v.addColorStop(1,yi(a.failColor,a.fail==="lava"||a.fail==="toxic"?1.1:.8)),l.fillStyle=v,l.fillRect(0,o*.74,r,o);const g=l.createLinearGradient(0,o*.5,0,o*.8);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(.5,a.fog.color+"99"),g.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=g,l.fillRect(0,o*.5,r,o*.3);const m=a.top.base||(a.top.tex==="ice"?"#cdeaff":a.top.tex==="basalt"?"#3a302c":"#9aa"),x=a.side.base||"#556";if(e)for(let A=0;A<4;A++){const w=r*(.15+A*.25)+h()*20,S=o*(.55+A*.08),C=50-A*6,M=46-A*5;l.fillStyle=yi(x,1.1),l.beginPath(),l.moveTo(w-M,S),l.lineTo(w,S-C),l.lineTo(w+M*.2,S-C+4),l.lineTo(w-M*.6,S+8),l.fill(),l.fillStyle=yi(x,.6),l.beginPath(),l.moveTo(w,S-C),l.lineTo(w+M,S),l.lineTo(w+M*.5,S+8),l.lineTo(w+M*.2,S-C+4),l.fill(),l.strokeStyle=a.trim,l.lineWidth=2,l.shadowColor=a.trim,l.shadowBlur=8,l.beginPath(),l.moveTo(w,S-C),l.lineTo(w+M*.2,S-C+4),l.stroke(),l.shadowBlur=0}else{const A=[];for(let w=0;w<9;w++){const S=1-w/9;A.push({x:r*.5+Math.sin(w*.9+h())*r*.32*S,y:o*.5+S*o*.32,s:12+S*42,d:S})}A.sort((w,S)=>w.d-S.d);for(const w of A){const S=w.s,C=w.x,M=w.y;l.fillStyle=yi(x,.75),l.fillRect(C-S,M,S*2,S*.5),l.fillStyle=yi(m,.95+w.d*.15),l.beginPath(),l.moveTo(C-S,M),l.lineTo(C-S*.7,M-S*.32),l.lineTo(C+S*.7,M-S*.32),l.lineTo(C+S,M),l.fill(),l.strokeStyle=a.trim,l.lineWidth=1.5,l.shadowColor=a.trim,l.shadowBlur=6,l.beginPath(),l.moveTo(C-S,M+2),l.lineTo(C+S,M+2),l.stroke(),l.shadowBlur=0}}const y=l.createRadialGradient(r/2,o/2,o*.3,r/2,o/2,r*.7);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(0,0,0,0.55)"),l.fillStyle=y,l.fillRect(0,0,r,o);const b=c.toDataURL("image/jpeg",.82);return Jr.set(n,b),b}const Iy=[["TWIRL","FLICK","ROLL"],["DOUBLE TWIRL","AERIAL FLIP","CYCLONE"],["TORNADO","SKY FLIP","HYPER SPIN","ZERO-G"]];function Uy(s){return s<260?"#ffffff":s<400?"#7dffb0":s<600?"#36e2ff":s<850?"#9b7bff":s<1200?"#ff5ad8":"#ff9a2a"}class Ny{constructor(t,e){this.root=t,this.input=e,t.innerHTML=`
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
      </div>`;const i=n=>t.querySelector(n);this.el={flash:i(".hud-flash"),cross:i(".crosshair"),mapname:i(".mapname"),mode:i(".mode"),cp:i(".hud-cp"),fps:i(".hud-fps"),timer:i(".hud-timer"),target:i(".target"),split:i(".hud-split"),tip:i(".hud-tip"),center:i(".hud-center-msg"),trick:i(".hud-trick"),streak:i(".hud-streak"),gain:i(".gain"),num:i(".hud-speed .num"),gauge:i(".speed-gauge i"),keys:i(".hud-keys"),kw:i(".kw"),ka:i(".ka"),ks:i(".ks"),kd:i(".kd"),space:i(".space"),al:i(".al"),ar:i(".ar"),jumps:i(".s-jumps"),sync:i(".s-sync"),coins:i(".s-coins"),cores:i(".s-cores"),coreRow:i(".s-core-row"),stats:i(".hud-stats")},this.last={},this.lastSpeedShown=-1,this.gainTimer=0,this.splitTimer=0,this.currentTip=null,this.applySettings()}applySettings(){const t=it.s;this.root.style.setProperty("--hud-scale",t.hudScale),this.el.keys.classList.toggle("hidden",!t.showKeys),this.el.fps.classList.toggle("hidden",!t.fpsCounter),this.renderCrosshair();const e=this.input.label.bind(this.input);this.el.kw.textContent=e("KeyW"),this.el.ka.textContent=e("KeyA"),this.el.ks.textContent=e("KeyS"),this.el.kd.textContent=e("KeyD")}renderCrosshair(){const t=it.s,e=t.crosshairColor,i="filter: drop-shadow(0 0 2px rgba(0,0,0,.9));";let n="";t.crosshair==="cross"?n=`<svg width="28" height="28" viewBox="0 0 28 28" style="${i}"><path d="M14 4v7M14 17v7M4 14h7M17 14h7" stroke="${e}" stroke-width="2.2"/></svg>`:t.crosshair==="dot"?n=`<svg width="10" height="10" style="${i}"><circle cx="5" cy="5" r="3" fill="${e}"/></svg>`:t.crosshair==="circle"&&(n=`<svg width="30" height="30" style="${i}"><circle cx="15" cy="15" r="9" stroke="${e}" stroke-width="2" fill="none"/><circle cx="15" cy="15" r="1.6" fill="${e}"/></svg>`),this.el.cross.innerHTML=n}setMap(t,e,i,n,a){this.el.mapname.textContent=t,this.el.mode.textContent=e,this.el.cp.innerHTML=i>0?Array.from({length:i},()=>"<i></i>").join(""):"",this.cpCount=i,this.el.coreRow.classList.toggle("hidden",!n),this.coreTotal=n,this.endless=a}setTarget(t){this.el.target.innerHTML=t||""}resetRun(){this.el.timer.textContent=this.endless?"0 m":"READY",this.el.timer.classList.toggle("ready",!this.endless),this.el.cp.querySelectorAll("i").forEach(t=>t.classList.remove("on")),this.el.split.classList.remove("show"),this.el.streak.classList.remove("show"),this.el.coins.textContent="0",this.last={}}onTimerStart(){this.el.timer.classList.remove("ready")}flash(t){const e=this.el.flash;e.style.transition="none",e.style.background=t,e.style.opacity="1",requestAnimationFrame(()=>{e.style.transition="opacity .5s",e.style.opacity="0"})}centerMsg(t,e="#3dff8b"){const i=this.el.center;i.textContent=t,i.style.color=e,i.style.textShadow=`0 0 20px ${e}`,i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}checkpoint(t,e,i,n){const a=this.el.cp.querySelectorAll("i");for(let r=0;r<a.length;r++)a[r].classList.toggle("on",r<t);if(this.centerMsg(`CHECKPOINT ${t}/${e}`),i!=null){const r=this.el.split;if(n!=null){const o=i-n;r.textContent=`${o<=0?"−":"+"}${qe(Math.abs(o))}`,r.className="hud-split show "+(o<=0?"good":"bad")}else r.textContent=qe(i),r.className="hud-split show neutral";this.splitTimer=2.5}}coin(t){this.el.coins.textContent=t}core(t,e){this.el.cores.textContent=`${t}/${e}`,this.centerMsg("HIDDEN CORE FOUND!","#c77dff")}trick(t,e){const i=Iy[Re(t,0,2)],n=this.el.trick;n.textContent=i[Math.floor(Math.random()*i.length)]+(e>2?`  ×${e}`:""),n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}trickName(t,e=0){const i=this.el.trick;i.textContent=t+(e>2?`  ×${e}`:""),i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}tip(t){const e=document.body.classList.contains("touch-mode")||this.input.touch&&this.input.touch.active||window.matchMedia&&matchMedia("(pointer: coarse)").matches,i=t?t.text+(e?"|t":""):null;if(i===this.currentTipKey)return;this.currentTipKey=i,this.currentTip=t;const n=this.el.tip;if(!t){n.classList.add("hidden");return}const a=o=>this.input.label(o),r=(e&&t.touch?t.touch:t.text).replace(/\{JUMP\}/g,'<span class="kbd">JUMP</span>').replace(/\{SPACE\}/g,'<span class="kbd">SPACE</span>').replace(/\{W\}/g,`<span class="kbd">${a("KeyW")}</span>`).replace(/\{A\}/g,`<span class="kbd">${a("KeyA")}</span>`).replace(/\{S\}/g,`<span class="kbd">${a("KeyS")}</span>`).replace(/\{D\}/g,`<span class="kbd">${a("KeyD")}</span>`);n.innerHTML=r,n.classList.remove("hidden")}update(t,e){var c;const i=t.player,n=t.run,a=this.el,r=Math.round(i.horizontalSpeed());if(r!==this.lastSpeedShown&&(a.num.textContent=r,a.num.style.color=Uy(r),a.gauge.style.transform=`scaleX(${Re(r/1500,0,1).toFixed(3)})`,this.lastSpeedShown=r),t._lastHudJumps!==n.jumps){if(t._lastHudJumps!=null&&n.jumps>0&&this._prevJumpSpeed!=null){const l=Math.round(n.lastJumpSpeed-this._prevJumpSpeed);Math.abs(l)>=1&&(a.gain.textContent=(l>0?"+":"")+l,a.gain.className="gain "+(l>0?"up":"down"),this.gainTimer=1.2)}this._prevJumpSpeed=n.lastJumpSpeed,t._lastHudJumps=n.jumps}if(this.gainTimer>0&&(this.gainTimer-=e,this.gainTimer<=0&&(a.gain.textContent="")),this.splitTimer>0&&(this.splitTimer-=e,this.splitTimer<=0&&a.split.classList.remove("show")),t.endless){const l=t.endless.meters;this.last.m!==l&&(a.timer.textContent=`${l} m`,this.last.m=l)}else if(n.timer==="running"){const l=(t.tick-n.startTick)*10+t.acc*1e3;this.timerAcc=(this.timerAcc||0)+e,this.timerAcc>=.033&&(this.timerAcc=0,a.timer.textContent=qe(l))}else n.timer==="ready"&&this.last.timer!=="ready"&&(a.timer.textContent="READY",a.timer.classList.add("ready"));if(this.last.timer=n.timer,n.streak>=3){const l=`HOP STREAK ×${n.streak}`;this.last.streak!==n.streak&&(a.streak.textContent=l,a.streak.classList.add("show"),a.streak.classList.remove("bump"),a.streak.offsetWidth,a.streak.classList.add("bump"),this.last.streak=n.streak)}else this.last.streak&&(a.streak.classList.remove("show"),this.last.streak=0);this.last.jumps!==n.jumps&&(a.jumps.textContent=n.jumps,this.last.jumps=n.jumps);const o=n.turnTicks>30?Math.round(n.syncTicks/n.turnTicks*100):0;if(this.last.sync!==o&&(a.sync.textContent=o+"%",this.last.sync=o),it.s.showKeys){const l=this.input,h=l.moveAxes();a.kw.classList.toggle("on",h.forward>.3),a.ks.classList.toggle("on",h.forward<-.3),a.ka.classList.toggle("on",h.side<-.3),a.kd.classList.toggle("on",h.side>.3),a.space.classList.toggle("on",l.jumpHeld());const u=t.player.yaw-((c=this._lastYaw)!=null?c:t.player.yaw);this._lastYaw=t.player.yaw,a.al.classList.toggle("on",u>.002),a.ar.classList.toggle("on",u<-.002)}it.s.fpsCounter&&(a.fps.textContent=`${Math.round(t.fps)} FPS`)}}const nd=1.8;class zy{constructor(t,e,i){this.root=t,this.input=e,this.ui=i,t.innerHTML=`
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
      <button class="tbtn small b-insp" data-role="inspect">${tt.eye}</button>`,this.stick=t.querySelector(".stick"),this.knob=t.querySelector(".stick i"),this.jumpBtn=t.querySelector(".jump"),this.fingers=new Map;const n={passive:!1};t.addEventListener("touchstart",a=>this.onStart(a),n),t.addEventListener("touchmove",a=>this.onMove(a),n),t.addEventListener("touchend",a=>this.onEnd(a),n),t.addEventListener("touchcancel",a=>this.onEnd(a),n),t.addEventListener("pointerdown",a=>{a.pointerType==="mouse"&&this.onStart(this.fakeTouch(a))}),window.addEventListener("pointermove",a=>{a.pointerType==="mouse"&&this.fingers.has("m")&&this.onMove(this.fakeTouch(a))}),window.addEventListener("pointerup",a=>{a.pointerType==="mouse"&&this.fingers.has("m")&&this.onEnd(this.fakeTouch(a))}),window.addEventListener("blur",()=>this.reset())}fakeTouch(t){return{preventDefault(){},changedTouches:[{identifier:"m",clientX:t.clientX,clientY:t.clientY,target:t.target}]}}roleFor(t){const e=t.closest&&t.closest("[data-role]");return e?{role:e.dataset.role,el:e}:t.closest&&t.closest(".zone-move")?{role:"move"}:{role:"look"}}onStart(t){t.preventDefault();const e=this.input.touch;e.active=!0;for(const i of t.changedTouches){const{role:n,el:a}=this.roleFor(i.target),r={role:n,el:a,x:i.clientX,y:i.clientY,ox:i.clientX,oy:i.clientY};switch(this.fingers.set(i.identifier,r),a&&a.classList.add("on"),n){case"move":this.stick.style.display="block",this.stick.style.left=i.clientX+"px",this.stick.style.top=i.clientY+"px",this.knob.style.transform="translate(-50%,-50%)";break;case"jump":e.jump=!0,e.jumpPressed=!0;break;case"slash":this.input.mousePressed.add(0);break;case"stab":this.input.mousePressed.add(2);break;case"spin":this.input.pressed.add("KeyQ");break;case"inspect":this.input.pressed.add("KeyF");break;case"cp":this.input.pressed.add("KeyC");break;case"restart":this.input.pressed.add("KeyR");break;case"pause":this.ui.pause();break}}}onMove(t){t.preventDefault();const e=this.input.touch;for(const i of t.changedTouches){const n=this.fingers.get(i.identifier);if(!n)continue;const a=i.clientX-n.x,r=i.clientY-n.y;if(n.x=i.clientX,n.y=i.clientY,n.role==="move"){let c=i.clientX-n.ox,l=i.clientY-n.oy;const h=Math.hypot(c,l);if(h>52*1.6){const v=(h-83.2)/h;n.ox+=c*v,n.oy+=l*v,this.stick.style.left=n.ox+"px",this.stick.style.top=n.oy+"px",c=i.clientX-n.ox,l=i.clientY-n.oy}const u=Math.hypot(c,l),f=8,d=u<f?0:Math.min(1,(u-f)/(52-f));e.moveX=u>0?c/u*d:0,e.moveY=u>0?l/u*d:0;const p=Math.min(1,52/Math.max(u,1));this.knob.style.transform=`translate(calc(-50% + ${c*p}px), calc(-50% + ${l*p}px))`}else(n.role==="look"||n.role==="jump")&&(e.lookDX+=a*nd,e.lookDY+=r*nd)}}onEnd(t){t.preventDefault();const e=this.input.touch;for(const i of t.changedTouches){const n=this.fingers.get(i.identifier);n&&(this.fingers.delete(i.identifier),n.el&&n.el.classList.remove("on"),n.role==="move"?(e.moveX=0,e.moveY=0,this.stick.style.display="none"):n.role==="jump"&&([...this.fingers.values()].some(a=>a.role==="jump")||(e.jump=!1)))}}show(t){this.root.classList.toggle("hidden",!t),document.body.classList.toggle("touch-mode",!!t),t||this.reset()}reset(){const t=this.input.touch;t.moveX=0,t.moveY=0,t.jump=!1,this.fingers.clear(),this.stick.style.display="none",this.root.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))}}const Ze=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);let Gs=0;const Xn='<span class="key-ico"></span>';function To(s,t=++Gs){const e=Wi[s]?Wi[s].color:"#888";return`<svg viewBox="0 0 100 86" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="cb${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="#2a1a10"/></linearGradient>
    <linearGradient id="cl${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="${e}"/><stop offset="1" stop-color="#3a2410"/></linearGradient></defs>
    <path d="M10 40 L90 40 L86 80 Q50 86 14 80 Z" fill="url(#cb${t})" stroke="#1a0f08" stroke-width="2"/>
    <path d="M8 40 Q10 12 50 10 Q90 12 92 40 Z" fill="url(#cl${t})" stroke="#1a0f08" stroke-width="2"/>
    <rect x="44" y="34" width="12" height="18" rx="2" fill="#1a0f08"/><rect x="47" y="38" width="6" height="8" rx="1" fill="${e}"/>
    <path d="M22 14 L22 80 M78 14 L78 80" stroke="#1a0f08" stroke-width="4" opacity=".55"/>
  </svg>`}function cn(s){if(s<=0)return"READY";const t=Math.floor(s/36e5),e=Math.floor(s%36e5/6e4),i=Math.floor(s%6e4/1e3);return t?`${t}h ${e}m`:e?`${e}m ${i}s`:`${i}s`}function hn(s,t=""){return`<span class="price ${t}"><span class="coin-ico"></span>${_e(s)}</span>`}function Fy(s){const t=s.prototype;t.topbar=function(e=null,i=""){const n=it.data;Nt.ensure();const a=ia(n.level),r=Math.min(100,n.xp/xn(n.level)*100),o=Nt.pending(),c=mt.ensureMissions().list.filter(d=>!d.claimed&&d.progress>=d.target).length+(mt.canClaimStreak()?1:0),l=d=>d?`<span class="badge">${d>9?"9+":d}</span>`:"",h=this.navActive||"home",u=[["home","PLAY",tt.play],["shop","SHOP",tt.gift],["crates","CRATES",tt.crate],["loadout","LOADOUT",tt.knife],["pass","HOP PASS",tt.star],["missions","MISSIONS",tt.list]],f={shop:Nt.deals().featured&&!Nt.deals().featured.bought?"!":0,crates:(o.freeCrate?1:0)+o.tokens,pass:o.pass,missions:c};return`
      <div class="topbar">
        ${e?`<button class="btn ghost small back-btn" data-back="${e}">${tt.back} BACK</button>${i?`<div class="page-title title-sm">${i}</div>`:""}`:'<div class="logo brand"><span class="l1">AIRSTRAFE</span></div>'}
        <nav class="mainnav">${u.map(([d,p,v])=>`<button class="navbtn ${h===d?"on":""}" data-nav="${d}">${v}<span>${p}</span>${f[d]?l(f[d]):""}</button>`).join("")}</nav>
        <div class="spacer"></div>
        <div class="wallet">
          <button class="chip coins-chip" data-nav="shop" title="Credits"><span class="coin-ico"></span><b class="coin-val">${_e(n.coins)}</b><i class="plus">+</i></button>
          <button class="chip keys-chip" data-nav="packs" title="Keys">${Xn}<b class="key-val">${Nt.keys}</b><i class="plus">+</i></button>
        </div>
        <div class="profile" title="${a.name}">
          <div class="rank-emblem" style="--rc:${a.color}"><span>${n.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${a.color}">${a.name}</div><div class="xpbar"><i style="width:${r}%"></i></div></div>
        </div>
        <button class="icon-btn b-settings" title="Settings">${tt.gear}</button>
      </div>`},t.refreshTopbar=function(){const e=this.q(".topbar")||this.q(".h4-top");if(!e)return;const i=it.data,n=e.querySelector(".coin-val");n&&(n.textContent=_e(i.coins));const a=e.querySelector(".key-val");a&&(a.textContent=Nt.keys);const r=ia(i.level),o=e.querySelector(".rank-emblem");o&&(o.style.setProperty("--rc",r.color),o.querySelector("span").textContent=i.level);const c=e.querySelector(".xpbar i");c&&(c.style.width=Math.min(100,i.xp/xn(i.level)*100)+"%")},t.bindTopbar=function(){this.on(".b-settings","click",()=>this.showSettings(this.screen)),this.on("[data-back]","click",e=>{ut.uiBack(),e.currentTarget.dataset.back==="pause"?this.showPause():this.showMenu()}),this.on("[data-nav]","click",e=>this.go(e.currentTarget.dataset.nav))},t.go=function(e){e==="home"?this.showMenu():e==="shop"?this.showShop("featured"):e==="packs"?this.showShop("packs"):e==="crates"?this.showCrates():e==="loadout"?this.showLoadout():e==="pass"?this.showPass():e==="missions"&&this.showMissions()},t.menuMaps=function(){return[...pi,...es]},t.menuMapId=function(){const e=this.menuMaps(),i=it.data.menuMap;return i&&e.some(a=>a.id===i)?i:(this.nextCampaignMap()||e[e.length-1]||pi[0]).id},t.showMenu=function(){document.body.classList.remove("in-game"),this.screen="menu",this.navActive="home",this.hudRoot.classList.add("hidden"),this.touch.show(!1);const e=this.game,i=this.menuMapId();(e.state!=="menu"||!e.data||e.data.id!==i)&&(e.state!=="menu"&&e.toMenu(),e.setupMenuScene(i)),e.showViewmodelInMenu=!0,e.viewmodel.showcaseHand=!1,e.viewmodel.setShowcase(!1),this.restoreEquip();const n=it.data;Nt.ensure();const r=Nt.deals().featured,o=ne(r.item),c=Nt.chests(),l=Nt.pending(),u=mt.ensureMissions().list.filter(L=>!L.claimed&&L.progress>=L.target).length+(mt.canClaimStreak()?1:0),f=ia(n.level),d=Math.min(100,n.xp/xn(n.level)*100),p=this.menuMaps(),v=ro(i)||pi[0],g=!!v.surf,m=v.style&&Le[v.style].name||(_n[v.style?Le[v.style].base:v.theme]||{}).name||"",x=g?{name:"SURF",color:"#2f7bff",id:"S"}:un[v.tier-1],y=n.maps[v.id]||{},b=Math.min(3,y.medal||0),A=p.findIndex(L=>L.id===v.id),w=!n.tutorialDone,S=L=>L?`<span class="h4-badge">${L>9?"9+":L}</span>`:"",C=!this._menuQuiet;this._menuQuiet=!1,this.html(`
      <div class="screen home home4 ${C?"intro":""}">
        <div class="h4-shade"></div>
        <header class="h4-top">
          <div class="h4-logo"><span class="a">AIR</span><span class="b">STRAFE</span><i class="hopdot"></i></div>
          <div class="spacer"></div>
          <button class="h4-pill coins-chip" data-nav="shop"><span class="coin-ico"></span><b class="coin-val">${_e(n.coins)}</b><i>+</i></button>
          <button class="h4-pill keys-chip" data-nav="packs">${Xn}<b class="key-val">${Nt.keys}</b><i>+</i></button>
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
            <div class="h4-tier" style="--tc:${x.color}">${g?"SURF":`TIER ${x.id} · ${x.name}`}</div>
            <div class="h4-switch">
              <button class="h4-arrow b-prev" ${p.length<2?"disabled":""} aria-label="Previous map">${tt.back}</button>
              <div class="h4-name"><span class="${v.name.length>14?"xlong":v.name.length>10?"long":""}">${Ze(v.name)}</span><small>MAP ${A+1} / ${p.length}${m?" · "+Ze(m.toUpperCase()):""}</small></div>
              <button class="h4-arrow next b-next" ${p.length<2?"disabled":""} aria-label="Next map">${tt.back}</button>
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
            <div class="h4-cap"><b>HOT DEAL</b><span class="timer rot" data-until="${Date.now()+Nt.msToRotation()}">${cn(Nt.msToRotation())}</span></div>
            <div class="art"><i class="rays"></i><i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i>${Vi.wrap(r.item,Jn(o.weapon,Zn(o.skin),++Gs))}${r.bought?"":`<span class="h4-off">-${r.off}%</span>`}</div>
            <div class="row">
              <div><div class="rar" style="color:${o.rarity.color}">${o.rarity.name}</div><div class="nm">${Ze(o.skinName)}</div><div class="wp">${Ze(o.weaponName)}</div></div>
              <div class="pr">${r.bought?'<b class="owned">OWNED</b>':`<s>${_e(r.base)}</s>${hn(r.price)}`}</div>
            </div>
          </button>
          <div class="h4-card h4-chests h4-tilt">
            <div class="h4-cap"><b>CHESTS</b><span>${c.some(Boolean)?"":"Win runs to earn"}</span></div>
            <div class="chest-row">${c.map((L,F)=>this.chestSlot(L,F)).join("")}</div>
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
      </div>`),this.on("[data-nav]","click",L=>this.go(L.currentTarget.dataset.nav)),this.on(".b-settings","click",()=>this.showSettings("menu"));const M=L=>{if(p.length<2)return;const F=(A+L+p.length)%p.length;it.data.menuMap=p[F].id,it.save(),ut.uiClick&&ut.uiClick(),this.root.querySelector(".home4").classList.add("swap"),this._menuQuiet=!0,setTimeout(()=>this.showMenu(),120)};this.on(".b-prev","click",()=>M(-1)),this.on(".b-next","click",()=>M(1)),this.on(".b-play","click",()=>{w?this.startMode({type:"tutorial",id:"tutorial"}):this.startMode({type:g?"surf":"campaign",id:v.id})}),this.on(".b-skip","click",()=>{it.data.tutorialDone=!0,it.save(!0),this.showMenu()}),this.on(".b-maps","click",()=>this.showMaps(g?"surf":"campaign")),this.on(".b-daily","click",()=>this.startMode({type:"daily",id:"daily"})),this.on(".b-endless","click",()=>this.startMode({type:"endless",id:"endless"})),this.on(".b-loadout","click",()=>this.showLoadout()),this.on(".b-shop","click",()=>this.showShop("featured")),this.on(".b-crates","click",()=>this.showCrates()),this.on(".b-pass","click",()=>this.showPass()),this.on(".b-missions","click",()=>this.showMissions()),this.on(".b-deal","click",()=>this.showShop("featured")),this.bindChests(),this.startTimers();const _=this.root.querySelector(".h4-speedo .v"),k=this.root.querySelector(".h4-speedo .bar i");cancelAnimationFrame(this._speedoRaf);const z=()=>{if(this.screen!=="menu"||!_||!_.isConnected)return;const L=e.demo?Math.round(e.demo.speed):0;_.textContent=L,_.style.color=L>750?"#ffb02e":L>520?"#ffd94a":"#fff",k.style.width=Math.min(100,L/9)+"%",this._speedoRaf=requestAnimationFrame(z)};z();for(const L of this.root.querySelectorAll(".h4-tilt"))L.addEventListener("pointermove",F=>{if(F.pointerType!=="mouse")return;const B=L.getBoundingClientRect();L.style.setProperty("--ry",(((F.clientX-B.left)/B.width-.5)*9).toFixed(2)+"deg"),L.style.setProperty("--rx",(-((F.clientY-B.top)/B.height-.5)*9).toFixed(2)+"deg")}),L.addEventListener("pointerleave",()=>{L.style.setProperty("--ry","0deg"),L.style.setProperty("--rx","0deg")})},t.compact=function(){return document.body.classList.contains("compact")},t.chestSlot=function(e,i){if(!e)return'<div class="chest-slot empty"><span>EMPTY</span></div>';const n=Wi[e.type],a=e.state==="unlocking"?e.unlockAt-Date.now():0,r=e.state==="ready"?"OPEN":e.state==="unlocking"?cn(a):"TAP TO UNLOCK";return`<button class="chest-slot ${e.state}" data-chest="${i}" style="--cc:${n.color}">
      <div class="chest-art">${To(e.type)}</div>
      <div class="chest-lbl" ${e.state==="unlocking"?`data-until="${e.unlockAt}"`:""}>${r}</div>
    </button>`},t.bindChests=function(){this.on("[data-chest]","click",e=>this.chestModal(+e.currentTarget.dataset.chest))},t.startTimers=function(){clearInterval(this._timer),this._timer=setInterval(()=>{if(this.root.isConnected)for(const e of this.root.querySelectorAll("[data-until]")){const i=+e.dataset.until-Date.now();if(e.textContent=cn(i),i<=0&&(e.classList.contains("chest-lbl")||e.classList.contains("rot"))){this.refreshScreen();return}}},1e3)},t.refreshScreen=function(){this.screen==="menu"?this.showMenu():this.screen==="shop"&&this.showShop(this.shopTab)},t.chestModal=function(e){const i=Nt.chests()[e];if(!i)return;const n=Wi[i.type],a=Nt.chests().some(d=>d&&d.state==="unlocking"),r=document.createElement("div");r.className="modal-wrap";const o=Nt.skipCost(e);r.innerHTML=`
      <div class="modal panel chest-modal" style="--cc:${n.color}">
        <div class="chest-big">${To(i.type)}</div>
        <h2 style="color:${n.color}">${n.name.toUpperCase()}</h2>
        <div class="chest-odds">
          <span><span class="coin-ico"></span>${n.credits[0]}–${n.credits[1]}</span>
          <span>${Xn}${n.keys[0]}–${n.keys[1]}</span>
          ${n.crate?`<span>${tt.crate} ${Math.round(n.crate*100)}% crate</span>`:""}
          <span>${tt.knife} ${Math.round(n.skin*100)}% skin</span>
        </div>
        <div class="actions">
          ${i.state==="ready"?'<button class="btn gold big b-open">OPEN CHEST</button>':""}
          ${i.state==="locked"&&!a?`<button class="btn primary b-start">START UNLOCK · ${cn(n.time)}</button>`:""}
          ${i.state==="locked"&&a?'<div class="muted">Another chest is unlocking. Open it first or skip with keys.</div>':""}
          ${i.state!=="ready"?`<button class="btn gold b-skip" ${Nt.keys>=o?"":"disabled"}>OPEN NOW · ${o} ${Xn}</button>`:""}
          <button class="btn ghost b-close">CLOSE</button>
        </div>
      </div>`,document.getElementById("overlay").appendChild(r),Vi.hydrate(r);const c=()=>r.remove();r.querySelector(".b-close").addEventListener("click",c);const l=d=>{const p=Nt.openChest(e,d);if(c(),!p){ut.error();return}ut.coinsBurst(),this.rewardModal(`${n.name.toUpperCase()} OPENED`,p,n.color)},h=r.querySelector(".b-open");h&&h.addEventListener("click",()=>l(!1));const u=r.querySelector(".b-skip");u&&u.addEventListener("click",()=>l(!0));const f=r.querySelector(".b-start");f&&f.addEventListener("click",()=>{Nt.startUnlock(e),ut.uiClick(),c(),this.refreshScreen()})},t.rewardModal=function(e,i,n="#ffcc33"){const a=(i.items||[]).filter(Boolean),r=document.createElement("div");r.className="modal-wrap reward-wrap";const o=a.reduce((u,f)=>Math.max(u,ne(f.item).rarityIndex),-1),c=o>=0?bn[o].color:n;r.innerHTML=`
      <div class="reveal" style="--rc:${c}">
        <div class="rays"></div>
        <h2 style="color:${n};text-shadow:0 0 26px ${n}">${e}</h2>
        <div class="reward-grid">
          ${i.credits?`<div class="rw-card"><span class="coin-ico big"></span><b>+${_e(i.credits)}</b><small>CREDITS</small></div>`:""}
          ${i.keys?`<div class="rw-card"><span class="key-ico big"></span><b>+${i.keys}</b><small>KEYS</small></div>`:""}
          ${Object.entries(i.tokens||{}).map(([u,f])=>`<div class="rw-card">${qa(Ms.find(d=>d.id===u).color,"rt"+ ++Gs)}<b>+${f}</b><small>${Ze(Ms.find(d=>d.id===u).name.toUpperCase())}</small></div>`).join("")}
          ${a.map(u=>this.itemCard(u,{noEq:!0})).join("")}
        </div>
        <div class="actions" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          ${a.length===1?'<button class="btn primary b-eq">EQUIP</button>':""}
          <button class="btn gold b-collect">COLLECT</button>
        </div>
      </div>`,document.getElementById("overlay").appendChild(r),Vi.hydrate(r),ut.reveal(Math.max(2,o)),o>=4&&ue.happytime(),a.length===1&&(this.game.showViewmodelInMenu=!0,this.previewItem(a[0].item));const l=()=>{r.remove(),this._equipKey=null,this.restoreEquip(),this.refreshScreen(),this.refreshTopbar()};r.querySelector(".b-collect").addEventListener("click",()=>{ut.coinsBurst(),l()});const h=r.querySelector(".b-eq");h&&h.addEventListener("click",()=>{mt.equip(a[0].uid),this.toast("Equipped!","good",tt.check),l()})},t.confirmBuy=function(e,i,n){if(!e.dataset.armed){e.dataset.armed="1";const a=e.innerHTML;e.innerHTML=`CONFIRM ${i}`,e.classList.add("armed"),setTimeout(()=>{e.isConnected&&e.dataset.armed&&(delete e.dataset.armed,e.innerHTML=a,e.classList.remove("armed"))},3e3),ut.uiClick();return}delete e.dataset.armed,n()},t.showShop=function(e="featured"){this.screen="shop",this.navActive="shop",this.shopTab=e,this.game.showViewmodelInMenu=!1;const i=Nt.deals(),n=[["featured","FEATURED"],["deals","DEALS"],["skins","ITEM SHOP"],["packs","KEYS & PACKS"]];let a="";e==="featured"?a=this.shopFeatured(i):e==="deals"?a=this.shopDeals(i):e==="skins"?a=this.shopSkins():a=this.shopPacks(),this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head">
            <div class="tabs">${n.map(([r,o])=>`<button class="tab ${r===e?"active":""}" data-stab="${r}">${o}</button>`).join("")}</div>
            <div style="flex:1"></div>
            <span class="muted small">New stock in <b class="timer rot" data-until="${Date.now()+Nt.msToRotation()}">${cn(Nt.msToRotation())}</b></span>
          </div>
          <div class="scroll shop-body" style="flex:1">${a}</div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-stab]","click",r=>this.showShop(r.currentTarget.dataset.stab)),this.on("[data-buydeal]","click",r=>{const o=r.currentTarget.dataset.buydeal,c=o==="featured"?i.featured:i.deals[+o];this.confirmBuy(r.currentTarget,_e(c.price),()=>{const l=Nt.buyDeal(o==="featured"?"featured":+o);if(!l){ut.error(),this.toast("Not enough credits — finish runs and open chests to earn more","info");return}ut.gem(),this.rewardModal("PURCHASED",{items:[l]})})}),this.on("[data-buyskin]","click",r=>{const o=r.currentTarget.dataset.buyskin;this.confirmBuy(r.currentTarget,_e(Nt.priceOf(o)),()=>{const c=Nt.buySkin(o);if(!c){ut.error(),this.toast("Not enough credits","info");return}ut.gem(),this.rewardModal("PURCHASED",{items:[c]})})}),this.on("[data-bundle]","click",r=>{const o=Kn.find(c=>c.id===r.currentTarget.dataset.bundle);this.confirmBuy(r.currentTarget,_e(o.price),()=>{const c=Nt.buyBundle(o.id);if(!c){ut.error(),this.toast("Not enough credits","info");return}ut.gem(),this.rewardModal(o.name.toUpperCase(),c,o.color)})}),this.on("[data-knife]","click",r=>{this.shopKnife=r.currentTarget.dataset.knife,this.showShop("skins")}),this.on(".b-refresh","click",r=>{this.confirmBuy(r.currentTarget,_e(Nt.refreshCost()),()=>{Nt.refreshDeals()?(ut.purchase(),this.showShop("deals")):(ut.error(),this.toast("Not enough credits","info"))})}),this.on("[data-preview]","click",r=>{const o=r.currentTarget.dataset.preview;this.previewModal(o)}),this.startTimers()},t.dealCard=function(e,i,n=!1){const a=ne(e.item);return`<div class="shop-card ${n?"big":""} ${a.rarity.id}" style="--rc:${a.rarity.color}">
      <button class="shop-art" data-preview="${e.item}">${Vi.wrap(e.item,Jn(a.weapon,Zn(a.skin),++Gs))}<span class="off">-${e.off}%</span>${ns[a.skin].fx?'<span class="fx-tag">ANIMATED</span>':""}</button>
      <div class="shop-info"><div class="rar" style="color:${a.rarity.color}">${a.rarity.name}</div><div class="nm">${Ze(a.skinName)}</div><div class="wp">${Ze(a.weaponName)}</div></div>
      <div class="shop-buy">${e.bought?'<b class="owned">OWNED</b>':`<s>${_e(e.base)}</s><button class="btn gold small" data-buydeal="${i}">${hn(e.price)}</button>`}</div>
    </div>`},t.shopFeatured=function(e){const i=Kn.find(r=>r.id==="starter"),n=e.featured,a=ne(n.item);return`
      <div class="featured-grid">
        <div class="hero-offer" style="--rc:${a.rarity.color}">
          <div class="hero-label">HOT DEAL · SIGNATURE FINISH · ROTATES EVERY 4H</div>
          <button class="hero-art" data-preview="${n.item}">${Vi.wrap(n.item,Jn(a.weapon,Zn(a.skin),++Gs))}<span class="off big">-${n.off}%</span></button>
          <div class="hero-meta"><div><div class="rar" style="color:${a.rarity.color}">${a.rarity.name} · ANIMATED · AURA</div><h3>${Ze(a.skinName)}</h3><div class="wp">${Ze(a.weaponName)}</div></div>
          <div class="hero-buy">${n.bought?'<b class="owned">OWNED</b>':`<s>${_e(n.base)}</s><button class="btn gold big" data-buydeal="featured">${hn(n.price)}</button>`}</div></div>
        </div>
        <div class="side-offers">
          ${Nt.bundleAvailable(i)?this.bundleCard(i):this.bundleCard(Kn.find(r=>r.id==="apex3"))}
          ${this.bundleCard(Kn.find(r=>r.id==="keys15"))}
        </div>
      </div>
      <h3 class="section-title">IN THE SHOP NOW <span class="muted small">rotates every 4 hours</span></h3>
      <div class="shop-grid">${e.stock.slice(0,5).map(r=>this.skinCard(r)).join("")}</div>
      <h3 class="section-title">DEALS</h3>
      <div class="shop-grid">${e.deals.map((r,o)=>this.dealCard(r,o)).join("")}</div>`},t.shopDeals=function(e){return`<div class="shop-grid wide">${this.dealCard(e.featured,"featured",!0)}${e.deals.map((i,n)=>this.dealCard(i,n,!0)).join("")}</div>
      <div class="refresh-row"><button class="btn b-refresh">${tt.refresh} NEW DEALS · ${hn(Nt.refreshCost())}</button><span class="muted small">Deals also refresh every day at midnight.</span></div>`},t.skinCard=function(e){const i=ne(e),n=Nt.owns(e);return`<div class="shop-card ${i.rarity.id}" style="--rc:${i.rarity.color}">
      <button class="shop-art" data-preview="${e}">${Vi.wrap(e,Jn(i.weapon,Zn(i.skin),++Gs))}${ns[i.skin].fx?'<span class="fx-tag">ANIMATED</span>':""}</button>
      <div class="shop-info"><div class="rar" style="color:${i.rarity.color}">${i.rarity.name}</div><div class="nm">${Ze(i.skinName)}</div><div class="wp">${Ze(i.weaponName)}</div></div>
      <div class="shop-buy">${n?'<b class="owned">OWNED</b>':`<button class="btn small ${i.rarityIndex>=4?"gold":""}" data-buyskin="${e}">${hn(Ad[i.rarity.id])}</button>`}</div>
    </div>`},t.shopSkins=function(){const e=Nt.deals();return`<h3 class="section-title">ITEM SHOP <span class="muted small">new stock in <b class="timer rot" data-until="${Date.now()+Nt.msToRotation()}">${cn(Nt.msToRotation())}</b> · every skin can also drop from crates</span></h3>
      <div class="shop-grid wide">${e.stock.map(i=>this.skinCard(i)).join("")}</div>`},t.bundleCard=function(e){const i=Nt.bundleAvailable(e),n=Math.round((1-e.price/e.value)*100),a=e.contents,r=[a.keys?`<span class="bi">${Xn}×${a.keys}</span>`:"",...Object.entries(a.tokens||{}).map(([o,c])=>`<span class="bi">${qa(Ms.find(l=>l.id===o).color,"bc"+ ++Gs)}×${c}</span>`),a.skinMin?`<span class="bi">${tt.knife} ${a.skinMin.toUpperCase()}+</span>`:""].join("");return`<div class="bundle-card" style="--bc:${e.color}">
      ${e.tag?`<span class="bundle-tag">${e.tag}</span>`:""}
      <h3>${Ze(e.name)}</h3>
      <div class="bundle-icons">${r}</div>
      <p>${Ze(e.desc)}</p>
      <div class="bundle-buy">${n>0?`<span class="save">SAVE ${n}%</span>`:""}${i?`<button class="btn gold" data-bundle="${e.id}">${hn(e.price)}</button>`:'<b class="owned">PURCHASED</b>'}</div>
    </div>`},t.shopPacks=function(){return`<div class="bundle-grid">${Kn.map(e=>this.bundleCard(e)).join("")}</div>`},t.previewModal=function(e){const i=ne(e),n=this.screen;this.game.showViewmodelInMenu=!0,this.game.viewmodel.setShowcase(!0),this.game.viewmodel.showcaseHand=i.slot==="gloves",this.game.viewmodel.showNdc.set(.18,.1),this.previewItem(e);const a=document.createElement("div");a.className="preview-wrap",a.innerHTML=`<div class="preview-panel" style="--rc:${i.rarity.color}">
      <div class="rar" style="color:${i.rarity.color}">${i.rarity.name}${ns[i.skin].fx?" · ANIMATED":""}${ns[i.skin].aura?" · AURA":""}</div>
      <h2>${Ze(i.skinName)}</h2><div class="wp">${Ze(i.weaponName)}</div>
      <div class="actions"><button class="btn b-spin">${tt.refresh} SPIN</button><button class="btn b-insp">${tt.eye} INSPECT</button><button class="btn ghost b-back">${tt.back} BACK</button></div>
    </div>`,document.getElementById("overlay").appendChild(a),Vi.hydrate(a),this.root.classList.add("dimmed"),a.querySelector(".b-spin").addEventListener("click",()=>{this.game.viewmodel.spin(),ut.trick(1)}),a.querySelector(".b-insp").addEventListener("click",()=>{this.game.viewmodel.inspect(),ut.drawSound()}),a.querySelector(".b-back").addEventListener("click",()=>{a.remove(),this.root.classList.remove("dimmed"),this._equipKey=null,this.restoreEquip(),this.game.showViewmodelInMenu=n==="menu",this.game.viewmodel.showcaseHand=!1,n==="menu"&&this.game.viewmodel.setShowcase(!1)})},t.showPass=function(){this.screen="pass",this.navActive="pass",this.game.showViewmodelInMenu=!1;const e=Nt.passTier(),i=Nt.ensure(),n=[];for(let c=1;c<=Nt.PASS_TIERS;c++){const l=Nt.passReward(c),h=i.pass.claimed[c],u=c<=e;let f="";if(l.kind==="credits")f='<span class="coin-ico big"></span>';else if(l.kind==="keys")f='<span class="key-ico big"></span>';else if(l.kind==="token")f=qa(Ms.find(p=>p.id===l.crate).color,"pt"+c);else{const p=ne(l.item);f=Vi.wrap(l.item,Jn(p.weapon,Zn(p.skin),++Gs))}const d=l.kind==="item"?ne(l.item).rarity.color:l.kind==="token"?"#38bdf8":l.kind==="keys"?"#ffcc33":"#9aa7b4";n.push(`<div class="pass-card ${u?"unlocked":""} ${h?"claimed":""} ${l.kind==="item"?"big":""}" style="--rc:${d}">
        <div class="pt">${c}</div><div class="pa">${f}</div><div class="pl">${Ze(l.label)}</div>
        ${h?`<div class="pc">${tt.check}</div>`:u?`<button class="btn gold small" data-claim="${c}">CLAIM</button>`:`<div class="plock">${tt.lock}</div>`}
      </div>`)}this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="pass-head">
            <div><div class="tagline">SEASON 1 · VELOCITY</div><h2>HOP PASS</h2><div class="muted">Earn pass XP from every run. Every tier gives a free reward; tiers 10, 20, 30 and 40 unlock signature knives.</div></div>
            <div class="pass-progress"><div class="pass-ring big" style="--p:${Nt.passProgress()*100}%"><span>${e}</span></div><div><b>TIER ${e} / ${Nt.PASS_TIERS}</b><div class="muted small">${Math.round(Nt.passProgress()*Nt.PASS_XP)} / ${Nt.PASS_XP} XP to next tier</div>
            ${Nt.passClaimable()>1?'<button class="btn gold small b-claimall">CLAIM ALL</button>':""}</div></div>
          </div>
          <div class="pass-track scroll-x">${n.join("")}</div>
        </div>
      </div>`),this.bindTopbar();const a=c=>{const l=Nt.claimPass(c);return l||null};this.on("[data-claim]","click",c=>{const l=a(+c.currentTarget.dataset.claim);l&&(ut.gem(),l.kind==="item"?this.rewardModal("PASS REWARD",{items:[l.entry]}):this.rewardModal("PASS REWARD",l.kind==="credits"?{credits:l.n}:l.kind==="keys"?{keys:l.n}:{tokens:{[l.crate]:l.n}}),this.showPass())}),this.on(".b-claimall","click",()=>{const c={credits:0,keys:0,tokens:{},items:[]};for(let l=1;l<=e;l++){const h=a(l);h&&(h.kind==="credits"?c.credits+=h.n:h.kind==="keys"?c.keys+=h.n:h.kind==="token"?c.tokens[h.crate]=(c.tokens[h.crate]||0)+h.n:c.items.push(h.entry))}ut.gem(),this.showPass(),this.rewardModal("PASS REWARDS",c)});const r=this.q(".pass-track"),o=r&&r.children[Math.max(0,e-2)];o&&(r.scrollLeft=o.offsetLeft-20)},t.showPause=function(){this.screen="pause";const e=this.game,i=e.run,n=e.data,a=i.timer==="running"?qe((e.tick-i.startTick)*10):"--:--.---",r=u=>this.input.label(u),o=n.checkpoints?n.checkpoints.length-1:0,c=n.medals,l=it.data.maps[n.id],h={campaign:"CAMPAIGN",surf:"SURF",tutorial:"TRAINING",daily:"DAILY RUN",endless:"ENDLESS"}[(this.currentMode||{}).type]||"";this.html(`
      <div class="pause-screen">
        <section class="pause-left">
          <div class="pause-map">${Ze(h)} <b>${Ze(n.name)}</b></div>
          <div class="pause-title">PAUSED</div>
          <div class="pause-actions">
            <button class="btn primary b-resume"><span>${tt.play} RESUME</span>${this.touchMode?"":'<span class="kbd">CLICK</span>'}</button>
            <button class="btn b-restart"><span>${tt.refresh} RESTART RUN</span>${this.touchMode?"":`<span class="kbd">${r("KeyR")}</span>`}</button>
            ${i.cp>0&&!e.endless?`<button class="btn b-cp"><span>${tt.flag} LAST CHECKPOINT</span>${this.touchMode?"":`<span class="kbd">${r("KeyC")}</span>`}</button>`:""}
            <button class="btn b-set"><span>${tt.gear} SETTINGS</span></button>
            <button class="btn ghost b-quit"><span>${tt.home} EXIT TO LOBBY</span></button>
          </div>
        </section>
        <section class="pause-right">
          <div class="panel pause-card">
            <h4>CURRENT RUN</h4>
            <div class="pause-stats">
              <div class="stat"><div class="k">${e.endless?"Distance":"Time"}</div><div class="v">${e.endless?e.endless.meters+" m":a}</div></div>
              <div class="stat"><div class="k">Top speed</div><div class="v">${Math.round(i.maxSpeed)}</div></div>
              <div class="stat"><div class="k">Jumps</div><div class="v">${i.jumps}</div></div>
              <div class="stat"><div class="k">Checkpoint</div><div class="v">${i.cp} / ${Math.max(0,o)}</div></div>
              <div class="stat"><div class="k">Best streak</div><div class="v">${i.bestStreak}</div></div>
              <div class="stat"><div class="k">Chips</div><div class="v">${i.coins}</div></div>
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
      </div>`),this.on(".b-resume","click",()=>this.resume()),this.on(".b-restart","click",()=>{e.restartRun(),this.resume()}),this.on(".b-cp","click",()=>{e.respawn("manual"),this.resume()}),this.on(".b-set","click",()=>this.showSettings("pause")),this.on(".b-quit","click",()=>this.showMenu())},t.showCrates=function(){this.screen="crates",this.navActive="crates",this.game.showViewmodelInMenu=!1;const e=it.data,i=Nt.ensure(),n=Ms.map((a,r)=>{const o=a.free,c=o?mt.freeCrateReady():e.coins>=a.price,l=o?mt.freeCrateRemaining():0,h=bn.filter(d=>a.weights[d.id]>0).map(d=>`<div><span style="color:${d.color}">${d.name}</span><span>${a.weights[d.id]}%</span></div>`).join(""),u=i.tokens[a.id]||0,f=Rd[a.id];return`<div class="crate-card" style="--cc:${a.color};animation-delay:${r*60}ms">
        ${u?`<span class="token-badge">×${u} OWNED</span>`:""}
        <div class="crate-art"><div class="glow"></div>${qa(a.color,"c"+r)}</div>
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
        <div class="odds">${h}</div>
        <div class="crate-buttons">
          ${u?`<button class="btn primary" data-open="${a.id}" data-method="token">OPEN · OWNED</button>`:""}
          ${o?`<button class="btn good" data-open="${a.id}" data-method="free" ${c?"":"disabled"}>${c?"OPEN FREE":`READY IN <span data-until="${Date.now()+l}">${cn(l)}</span>`}</button>`:`<button class="btn gold" data-open="${a.id}" data-method="credits" ${c?"":"disabled"}>${hn(a.price)}</button>`}
          ${f?`<button class="btn" data-open="${a.id}" data-method="keys" ${Nt.keys>=f?"":"disabled"}>${f} ${Xn}</button>`:""}
        </div>
      </div>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head"><span class="sub">Every crate can be opened with credits or keys. Earn both by playing — no real money, ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${n}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-open]","click",a=>this.openCrate(a.currentTarget.dataset.open,a.currentTarget.dataset.method)),this.startTimers()}}const Oy=["NO MEDAL","BRONZE","SILVER","GOLD","APEX"],Je=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);let By=0;class qf{constructor(t){this.input=t,this.root=document.getElementById("ui-root"),this.toasts=document.getElementById("toasts"),this.hudRoot=document.getElementById("hud"),this.hud=new Ny(this.hudRoot,t),this.touch=new zy(document.getElementById("touch"),t,this),this.touch.show(!1),this.hudRoot.classList.add("hidden"),this.screen=null,this.mapTab={campaign:1},this.invTab="knife",this.setTab="gameplay",this.selectedUid=null,this.root.addEventListener("mouseover",e=>{const i=e.target.closest("button");i&&i!==this._hovered&&(this._hovered=i,ut.uiHover())}),this.root.addEventListener("click",e=>{e.target.closest("button")&&ut.uiClick()},!0),t.onLockChange((e,i)=>this.onLockChange(e,i)),mt.on((e,i)=>this.onEconomy(e,i))}setGame(t){this.game=t}get touchMode(){const t=it.s.touchControls;return t==="on"?!0:t==="off"?!1:ue.deviceType()!=="desktop"}html(t){return this.root.innerHTML=t,Vi.hydrate(this.root),this.root}q(t){return this.root.querySelector(t)}qa(t){return[...this.root.querySelectorAll(t)]}on(t,e,i){this.qa(t).forEach(n=>n.addEventListener(e,i))}toast(t,e="info",i=null){const n=document.createElement("div");n.className="toast "+e,n.innerHTML=(i||"")+`<span>${t}</span>`,this.toasts.appendChild(n),setTimeout(()=>n.classList.add("out"),2800),setTimeout(()=>n.remove(),3300)}onEconomy(t,e){if(t==="levelup"){ut.levelUp();const i=ia(e.level);this.toast(`LEVEL UP! Level ${e.level} · ${i.name} <b style="color:var(--gold)">+${e.reward}</b>`,"gold",tt.star)}else t==="achievement"?(ut.purchase(),this.toast(`Achievement: <b>${Je(e.name)}</b> <span style="color:var(--gold)">+${e.reward}</span>`,"gold",tt.trophy)):t==="mission_complete"&&this.toast(`Mission complete: ${Je(e.text)} — claim it in Missions`,"good",tt.check);["menu","loadout","crates","missions","maps","shop","pass"].includes(this.screen)&&this.refreshTopbar()}topbar(t=null,e="",i=!1){const n=it.data,a=ia(n.level),r=Math.min(100,n.xp/xn(n.level)*100);return`
      <div class="topbar">
        ${t?`<button class="btn ghost small back-btn" data-back="${t}">${tt.back} BACK</button><div class="page-title title-sm" style="font-size:20px">${e}</div>`:i?"":'<div class="logo"><span class="l1">AIRSTRAFE</span></div>'}
        <div class="spacer"></div>
        <div class="profile" title="${a.name}">
          <div class="rank-emblem" style="--rc:${a.color}"><span>${n.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${a.color}">${a.name}</div><div class="xpbar"><i style="width:${r}%"></i></div></div>
        </div>
        <div class="chip coins-chip"><span class="coin-ico"></span><b class="coin-val">${_e(n.coins)}</b></div>
        <button class="icon-btn b-settings" title="Settings">${tt.gear}</button>
      </div>`}refreshTopbar(){const t=this.q(".topbar");if(!t)return;const e=it.data,i=t.querySelector(".coin-val");i&&(i.textContent=_e(e.coins));const n=ia(e.level),a=t.querySelector(".rank-emblem");a&&(a.style.setProperty("--rc",n.color),a.querySelector("span").textContent=e.level);const r=t.querySelector(".rank-name");r&&(r.textContent=n.name,r.style.color=n.color);const o=t.querySelector(".xpbar i");o&&(o.style.width=Math.min(100,e.xp/xn(e.level)*100)+"%")}bindTopbar(){this.on(".b-settings","click",()=>this.showSettings(this.screen)),this.on("[data-back]","click",t=>{ut.uiBack();const e=t.currentTarget.dataset.back;e==="menu"?this.showMenu():e==="pause"?this.showPause():this.showMenu()})}totalStars(){let t=0;for(const e of pi)t+=Math.min(3,(it.data.maps[e.id]||{}).medal||0);return t}showMenu(){this.screen="menu",this.hudRoot.classList.add("hidden"),this.touch.show(!1);const t=this.game;t.state!=="menu"&&(t.toMenu(),t.setupMenuScene(this.menuMapId())),t.showViewmodelInMenu=!0,this.restoreEquip();const e=it.data,n=mt.ensureMissions().list.filter(h=>!h.claimed&&h.progress>=h.target).length+(mt.canClaimStreak()?1:0),a=mt.freeCrateReady(),r=e.daily.day===$s()?e.daily:{best:null,rewarded:!1},o=mt.equippedItem("knife"),c=o?ne(o.item):null,l=this.nextCampaignMap();this.html(`
      <div class="screen">
        <div class="backdrop"></div>
        ${this.topbar(null,"",!0)}
        <div class="menu-main">
          <div class="menu-hero">
            <div class="logo"><span class="l1">AIRSTRAFE</span><span class="l2">BHOP · SURF · SPEED</span></div>
            <div class="tag">Chain perfect hops, carve through the air, never touch the ground.</div>
          </div>
          <button class="play-btn b-play">${tt.play}<div>${e.tutorialDone?"PLAY":"START TRAINING"}<small>${e.tutorialDone?l?"NEXT: "+Je(l.name.toUpperCase()):"CAMPAIGN":"LEARN TO BHOP IN 2 MINUTES"}</small></div></button>
          <div class="mode-grid">
            <button class="mode-card b-campaign" style="--mc:#36e2ff">${tt.target.replace("<svg",'<svg class="ico"')}<h3>CAMPAIGN</h3><p>${pi.length} bhop courses across 8 worlds.</p><div class="meta">${this.totalStars()} / ${pi.length*3} ★</div></button>
            <button class="mode-card b-surf" style="--mc:#ff3df0">${tt.wave.replace("<svg",'<svg class="ico"')}<h3>SURF</h3><p>Slide along ramps at insane speed.</p><div class="meta">${es.filter(h=>(e.maps[h.id]||{}).completions).length} / ${es.length} cleared</div></button>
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
        ${c?`<div class="showcase-label"><div class="rar" style="color:${c.rarity.color}">${c.rarity.name}</div><div class="nm">${Je(c.skinName)}</div><div class="wp">${Je(c.weaponName)}</div></div>`:""}
      </div>`),this.bindTopbar(),this.on(".b-play","click",()=>{it.data.tutorialDone?l?this.startMode({type:"campaign",id:l.id}):this.showMaps("campaign"):this.startMode({type:"tutorial",id:"tutorial"})}),this.on(".b-campaign","click",()=>this.showMaps("campaign")),this.on(".b-surf","click",()=>this.showMaps("surf")),this.on(".b-endless","click",()=>this.startMode({type:"endless",id:"endless"})),this.on(".b-daily","click",()=>this.startMode({type:"daily",id:"daily"})),this.on(".b-loadout","click",()=>this.showLoadout()),this.on(".b-crates","click",()=>this.showCrates()),this.on(".b-missions","click",()=>this.showMissions())}pickMenuMap(){const t=["b03","b06","b09","b11","b12","b10"];return t[Math.floor(Math.random()*t.length)]}nextCampaignMap(){const t=this.totalStars();for(const e of pi){const i=un[e.tier-1];if(t<i.unlockStars)return null;if(!(it.data.maps[e.id]||{}).completions)return e}return null}restoreEquip(){const t=this.game,e=mt.equippedItem("knife"),i=mt.equippedItem("gloves"),n=(e&&e.item)+"|"+(i&&i.item);this._equipKey!==n&&(this._equipKey=n,t.equipFromSave())}previewItem(t,e=!0){const i=ne(t);if(!i)return;const n=mt.equippedItem("knife"),a=mt.equippedItem("gloves"),r=ne(n.item),o=ne(a.item),c=i.slot==="knife"?i:r,l=i.slot==="gloves"?i:o;this.game.viewmodel.equip(c.weapon,c.skin,l.skin),this._equipKey="preview",e&&setTimeout(()=>this.game.viewmodel.inspect(),250)}showMaps(t){this.screen="maps";const e=it.data,i=this.totalStars(),n=t==="surf",a=this.mapTab[t]||1,r=n?es:pi.filter(l=>l.tier===a),o=n?"":`<div class="tabs">${un.map(l=>`<button class="tab ${l.id===a?"active":""} ${i<l.unlockStars?"locked":""}" data-tier="${l.id}" style="${l.id===a?`border-color:${l.color}`:""}">${i<l.unlockStars?tt.lock.replace("<svg",'<svg width="14" height="14"'):""}<span style="color:${l.color}">TIER ${l.id}</span> ${l.name}</button>`).join("")}</div>`,c=r.map((l,h)=>{const u=e.maps[l.id]||{},f=Xl(l),d=_n[l.theme];let p=!1,v="";n?h>0&&!(e.maps[es[h-1].id]||{}).completions&&(p=!0,v=`Finish ${es[h-1].name}`):i<un[l.tier-1].unlockStars&&(p=!0,v=`${un[l.tier-1].unlockStars} ★ required`);const g=f.cores.length?`<span class="cores">${f.cores.map((x,y)=>`<i class="${u.cores&&u.cores[y]?"on":""}"></i>`).join("")}</span>`:"",m=f.medals;return`
        <button class="map-card" data-map="${l.id}" style="--tc:${d.accent};animation-delay:${h*40}ms" ${p?'data-locked="1"':""}>
          <div class="art"><img src="${Ly(l.id,l.theme,n,l.style)}" alt=""><div class="num">${n?"S":""}${String(n?h+1:pi.indexOf(l)+1).padStart(2,"0")}</div><div class="theme">${l.style?(Le[l.style].name||l.style).toUpperCase():d.name}</div></div>
          <div class="body">
            <div class="row"><span class="name">${Je(l.name)}</span><span class="medal m${u.medal||0}"></span></div>
            <div class="row"><span>BEST <b class="best">${u.best!=null?qe(u.best):"--:--.---"}</b></span>${g}</div>
            <div class="row medal-row">
              <span class="medal-target"><span class="medal m1"></span>${qe(m.bronze,!1)}</span>
              <span class="medal-target"><span class="medal m3"></span>${qe(m.gold)}</span>
              <span class="medal-target"><span class="medal m4"></span>${qe(m.author)}</span>
            </div>
          </div>
          ${p?`<div class="lock">${tt.lock}<span>${v}</span></div>`:""}
        </button>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar("menu",n?"SURF":"CAMPAIGN")}
        <div class="page">
          <div class="page-head">
            ${o}
            <div style="flex:1"></div>
            <span class="stars-total">${tt.star} ${i} / ${pi.length*3}</span>
          </div>
          <div class="scroll" style="flex:1"><div class="map-grid">${c}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-tier]","click",l=>{const h=+l.currentTarget.dataset.tier;this.mapTab[t]=h,this.showMaps(t)}),this.on(".map-card","click",l=>{const h=l.currentTarget;if(h.dataset.locked){ut.error(),this.toast("Locked — earn more stars to unlock","info",tt.lock);return}this.startMode({type:n?"surf":"campaign",id:h.dataset.map})})}startMode(t){this.touchMode||this.input.requestLock(),this.root.innerHTML="",this.screen="loading",this.game.showViewmodelInMenu=!1,this.game.viewmodel.showcaseHand=!1,this.game.viewmodel.setShowcase(!1),document.body.classList.add("in-game"),this.restoreEquip(),this.game.startMode(t)}onModeStarted(t,e){this.screen="play",this.currentMode=t,this.hudRoot.classList.remove("hidden");const i={campaign:"CAMPAIGN",surf:"SURF",tutorial:"TRAINING",daily:"DAILY RUN",endless:"ENDLESS"}[t.type],n=t.type==="endless"?0:e.checkpoints.length-1;if(this.hud.setMap(e.name.toUpperCase(),i,n,e.cores.length,t.type==="endless"),this.hud.applySettings(),this.hud.resetRun(),this.hud.tip(null),e.medals&&t.type!=="tutorial"){const o=it.data.maps[e.id],c=o&&o.best!=null?`PB ${qe(o.best)}`:"";this.hud.setTarget(`<span class="medal m3"></span>${qe(e.medals.gold)} <span class="medal m4"></span>${qe(e.medals.author)} <span style="opacity:.8">${c}</span>`)}else t.type==="endless"?this.hud.setTarget(`BEST ${_e(it.data.endless.best)} m`):this.hud.setTarget("");const a=it.data.maps[e.id],r=a?a.cores.filter(Boolean).length:0;this.hud.el.cores.textContent=`${r}/${e.cores.length}`,this.touchMode?(this.touch.show(!0),this.game.resumeGame&&(this.game.state="play"),ue.gameplayStart()):this.input.locked?ue.gameplayStart():(this.game.state="pause",this.showClickToPlay())}showClickToPlay(){this.screen="click";const t=this.game.data,e=i=>this.input.label(i);this.html(`
      <div class="click-overlay">
        <div class="map-title">${Je(t.name)}</div>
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
      </div>`),this.q(".click-overlay").addEventListener("click",()=>this.input.requestLock())}onLockChange(t,e){const i=this.game;i&&(t?(this.screen==="click"||this.screen==="pause")&&(this.root.innerHTML="",this.screen="play",i.resumeGame(),i.state="play",i.run.timer==="running"||i.endless,ue.gameplayStart()):e||i.state==="play"&&this.screen==="play"&&this.pause())}pause(){const t=this.game;t.state==="play"&&(t.pauseGame(),this.input.exitLock(),this.showPause())}showPause(){this.screen="pause";const t=this.game,e=t.run,i=e.timer==="running"?qe((t.tick-e.startTick)*10):"--:--.---";this.html(`
      <div class="modal-wrap">
        <div class="modal panel pause-menu">
          <h2>PAUSED</h2>
          <div style="text-align:center" class="muted">${Je(t.data.name)} · ${t.endless?t.endless.meters+" m":i}</div>
          <button class="btn primary big b-resume">${tt.play} RESUME</button>
          <button class="btn b-restart">${tt.refresh} RESTART <span class="kbd" style="margin-left:6px">R</span></button>
          ${e.cp>0&&!t.endless?`<button class="btn b-cp">${tt.flag} LAST CHECKPOINT <span class="kbd" style="margin-left:6px">C</span></button>`:""}
          <button class="btn b-set">${tt.gear} SETTINGS</button>
          <button class="btn ghost b-quit">${tt.home} EXIT TO MENU</button>
        </div>
      </div>`),this.on(".b-resume","click",()=>this.resume()),this.on(".b-restart","click",()=>{t.restartRun(),this.resume()}),this.on(".b-cp","click",()=>{t.respawn("manual"),this.resume()}),this.on(".b-set","click",()=>this.showSettings("pause")),this.on(".b-quit","click",()=>this.showMenu())}resume(){const t=this.game;if(this.touchMode){this.root.innerHTML="",this.screen="play",t.resumeGame(),t.state="play",ue.gameplayStart();return}this.input.requestLock().then(e=>{!e&&!this.input.locked&&this.showClickToPlay()}),this.input.locked||setTimeout(()=>{!this.input.locked&&this.screen==="pause"&&this.showClickToPlay()},400)}async betweenRuns(t){ue.ok&&(this.html('<div class="modal-wrap"><div class="title-sm muted">LOADING…</div></div>'),await ue.requestAd("midgame",{onStart:()=>{ut.setAdMuted(!0)},onEnd:()=>{ut.setAdMuted(!1)}}),ut.setAdMuted(!1)),t()}showFinish(t){this.screen="finish",this.touch.show(!1);const e=this.game,i=t.mode.type==="tutorial",n=e.nextMapDef();let a="";if(t.pb!=null){const c=t.ms-t.pb;a=`<div class="delta ${c<=0?"good":"bad"}">${c<=0?"−":"+"}${qe(Math.abs(c))} vs PB</div>`}const r=t.data.medals,o=n&&n.tier&&un[n.tier-1]&&this.totalStars()<un[n.tier-1].unlockStars;this.html(`
      <div class="modal-wrap">
        <div class="modal panel finish">
          <div class="fin-cols"><div class="fin-a">
          <h2>${i?"TRAINING COMPLETE":"COURSE COMPLETE"}</h2>
          <div class="medal-wrap">
            <div class="medal big m${t.medal}"></div>
            <div>
              <div class="medal-name" style="color:${["#8d9bb5","#e0995c","#dfe6ee","#ffcc33","#ff7ae0"][t.medal]}">${Oy[t.medal]}</div>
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
            ${t.chest?`<div class="reward chest-reward" style="--cc:${Wi[t.chest].color}"><span class="mini-chest">${To(t.chest)}</span>+1 ${Wi[t.chest].name.toUpperCase()}</div>`:""}
            ${t.chestFull?'<div class="reward" style="border-color:var(--bad)">CHEST SLOTS FULL · OPEN CHESTS IN THE MENU</div>':""}
          </div>
          <div class="actions">
            ${i?`<button class="btn primary big b-cont">${tt.next} CONTINUE</button>`:""}
            ${!i&&n&&!o?`<button class="btn primary b-next">${tt.next} NEXT COURSE</button>`:""}
            <button class="btn b-retry">${tt.refresh} RETRY</button>
            <button class="btn ghost b-menu">${tt.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`),this.countUp(),this.on(".b-cont","click",()=>{this.showMenu(),setTimeout(()=>this.toast("Training complete! +300 credits. Try the Campaign next.","gold",tt.trophy),300)}),this.on(".b-next","click",()=>this.betweenRuns(()=>this.startMode({type:t.mode.type,id:n.id}))),this.on(".b-retry","click",()=>this.betweenRuns(()=>this.startMode(t.mode))),this.on(".b-menu","click",()=>this.showMenu()),t.levelUps&&t.levelUps.length&&this.refreshTopbar()}countUp(){this.qa(".cnt").forEach(t=>{const e=+t.dataset.to,i=performance.now(),n=()=>{const a=Math.min(1,(performance.now()-i)/1100);t.textContent=_e(e*(1-Math.pow(1-a,3))),a<1&&requestAnimationFrame(n)};requestAnimationFrame(n)})}showEndlessOver(t){this.screen="finish",this.touch.show(!1);const e=it.data.coins>=150;this.html(`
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
            ${t.chest?`<div class="reward chest-reward" style="--cc:${Wi[t.chest].color}"><span class="mini-chest">${To(t.chest)}</span>+1 ${Wi[t.chest].name.toUpperCase()}</div>`:""}
          </div>
          <div class="actions">
            ${t.canContinue?`<button class="btn gold b-continue" ${e?"":"disabled"}>${tt.bolt} CONTINUE · 150 <span class="coin-ico"></span></button>`:""}
            ${t.canContinue&&ue.rewardedAvailable()?`<button class="btn gold b-continue-ad">${tt.ad} CONTINUE (WATCH AD)</button>`:""}
            <button class="btn primary b-again">${tt.refresh} PLAY AGAIN</button>
            <button class="btn ghost b-menu">${tt.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`),this.countUp();const i=()=>{this.root.innerHTML="",this.screen="play",this.game.continueEndless(),this.touchMode?(this.touch.show(!0),ue.gameplayStart()):(this.game.state="pause",this.showClickToPlay(),this.input.requestLock())};this.on(".b-continue","click",()=>{if(!mt.spend(150)){ut.error();return}i()}),this.on(".b-continue-ad","click",async()=>{const n=await ue.requestAd("rewarded",{onStart:()=>ut.setAdMuted(!0),onEnd:()=>ut.setAdMuted(!1)});ut.setAdMuted(!1),n?i():this.toast("No ad available right now — try again later","info")}),this.on(".b-again","click",()=>this.betweenRuns(()=>this.startMode({type:"endless",id:"endless"}))),this.on(".b-menu","click",()=>this.showMenu())}itemCard(t,e={}){const i=ne(t.item);if(!i)return"";const n=it.data.equipped[i.slot]===t.uid,a=Zn(i.skin);return`<button class="item-card ${i.rarity.id} ${e.selected?"selected":""}" data-uid="${t.uid||""}" style="--rc:${i.rarity.color}">
      <div class="thumb">${Vi.wrap(t.item,Jn(i.weapon,a,++By))}</div>
      <div class="rbar"></div>
      <div class="nm">${Je(i.skinName)}</div>
      <div class="wp">${Je(i.weaponName)}</div>
      ${n&&!e.noEq?'<span class="eq">EQUIPPED</span>':""}
      ${t.isNew&&!e.noEq?'<span class="new">NEW</span>':""}
    </button>`}showLoadout(){this.screen="loadout",this.navActive="loadout",this.game.showViewmodelInMenu=!0;const t=it.data,e=this.invTab;this.game.viewmodel.setShowcase(!0),this.game.viewmodel.showcaseHand=e==="gloves",this.game.viewmodel.showNdc.set(.5,.3);const i=t.inventory.filter(c=>{const l=ne(c.item);return l&&l.slot===e}).sort((c,l)=>ne(l.item).rarityIndex-ne(c.item).rarityIndex||l.t-c.t);(!this.selectedUid||!i.find(c=>c.uid===this.selectedUid))&&(this.selectedUid=t.equipped[e]);const n=i.find(c=>c.uid===this.selectedUid)||i[0],a=n?ne(n.item):null,r=n&&t.equipped[e]===n.uid,o=new Set(t.inventory.map(c=>c.item));e==="knife"&&Xa.length*Object.keys(bn).length,this.html(`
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
                <span class="muted">${i.length} items · ${o.size} unique</span>
              </div>
              <div class="scroll" style="flex:1"><div class="inv-grid">${i.map(c=>this.itemCard(c,{selected:n&&c.uid===n.uid})).join("")}</div></div>
            </div>
            ${a?`<div class="panel detail-panel">
              <div class="rar" style="color:${a.rarity.color}">${a.rarity.name}</div>
              <h3>${Je(a.skinName)}</h3>
              <div class="wp">${Je(a.weaponName)}</div>
              <div class="muted" style="font-size:15px">${Je(Cd[a.weapon].desc)}</div>
              <div class="stats"><span>HOP COUNTER <b>${_e(n.jumps||0)}</b></span><span>SCRAP VALUE <b>${a.rarity.scrap}</b></span></div>
              <div class="actions">
                <button class="btn ${r?"good":"primary"} b-equip" ${r?"disabled":""}>${r?tt.check+" EQUIPPED":"EQUIP"}</button>
                <button class="btn b-inspect">${tt.eye} INSPECT</button>
                <button class="btn ghost b-scrap" ${r||t.inventory.length<=2?"disabled":""}>${tt.trash} SCRAP +${a.rarity.scrap}</button>
              </div>
            </div>`:""}
          </div>
        </div>
      </div>`),this.bindTopbar(),n&&this.previewItem(n.item),this.on("[data-slot]","click",c=>{this.invTab=c.currentTarget.dataset.slot,this.selectedUid=null,this.showLoadout()}),this.on(".item-card","click",c=>{const l=c.currentTarget.dataset.uid;this.selectedUid=l;const h=it.data.inventory.find(u=>u.uid===l);h&&h.isNew&&(h.isNew=!1,it.save()),this.showLoadout()}),this.on(".b-equip","click",()=>{mt.equip(n.uid),ut.purchase(),this._equipKey=null,this.restoreEquip(),this.showLoadout()}),this.on(".b-inspect","click",()=>this.game.viewmodel.inspect()),this.on(".b-scrap","click",c=>{const l=c.currentTarget;if(!l.dataset.armed){l.dataset.armed="1",l.innerHTML=`CONFIRM SCRAP +${a.rarity.scrap}`,l.classList.add("danger"),setTimeout(()=>{l.isConnected&&(delete l.dataset.armed,l.innerHTML=`${tt.trash} SCRAP +${a.rarity.scrap}`,l.classList.remove("danger"))},3e3);return}const h=mt.scrap(n.uid);h&&(this.toast(`Scrapped for +${h}`,"gold"),this.selectedUid=null,this.showLoadout())})}showCrates(){this.screen="crates",this.game.showViewmodelInMenu=!1;const t=it.data,e=Ms.map((i,n)=>{const a=i.free,r=a?mt.freeCrateReady():t.coins>=i.price,o=a?mt.freeCrateRemaining():0,c=Math.floor(o/36e5),l=Math.floor(o%36e5/6e4),h=bn.filter(u=>i.weights[u.id]>0).map(u=>`<div><span style="color:${u.color}">${u.name}</span><span>${i.weights[u.id]}%</span></div>`).join("");return`<div class="crate-card" style="--cc:${i.color};animation-delay:${n*60}ms">
        <div class="crate-art"><div class="glow"></div>${qa(i.color,"c"+n)}</div>
        <h3>${i.name}</h3>
        <p>${i.desc}</p>
        <div class="odds">${h}</div>
        <button class="btn ${a?"good":"gold"} b-open" data-crate="${i.id}" ${r?"":"disabled"}>
          ${a?r?"OPEN FREE":`READY IN ${c}h ${l}m`:`OPEN · ${_e(i.price)} <span class="coin-ico"></span>`}
        </button>
      </div>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar("menu","CRATES")}
        <div class="page">
          <div class="page-head"><span class="sub">Earn credits by finishing courses, missions, achievements and daily streaks. No real money — ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${e}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on(".b-open","click",i=>this.openCrate(i.currentTarget.dataset.crate))}openCrate(t,e="credits"){const i=e==="token"||e==="keys"?Nt.openCrateWith(t,e):mt.openCrate(t);if(!i){ut.error(),this.toast("Not enough credits","info");return}this.screen="opening";const n=i.crate,a=dp(n,50),r=40;a[r]=i.item;const o=a.map(y=>this.itemCard({item:y},{noEq:!0})).join("");this.html(`
      <div class="modal-wrap" style="flex-direction:column;gap:26px">
        <div class="title-sm" style="font-size:22px;color:${n.color}">${n.name.toUpperCase()}</div>
        <div class="reel-wrap"><div class="reel-marker"></div><div class="reel">${o}</div></div>
        <button class="btn ghost small b-skip">SKIP</button>
      </div>`);const c=this.q(".reel"),l=this.q(".reel-wrap"),h=160,u=r*h+h/2-l.clientWidth/2+(Math.random()-.5)*(h*.7),f=5200,d=performance.now();let p=-1,v=!1;const g=y=>1-Math.pow(1-y,4),m=()=>{v||(v=!0,c.style.transform=`translateX(${-u}px)`,setTimeout(()=>this.showReveal(i),350))},x=()=>{if(v)return;const y=Math.min(1,(performance.now()-d)/f),b=g(y)*u;c.style.transform=`translateX(${-b}px)`;const A=Math.floor((b+l.clientWidth/2)/h);A!==p&&(p=A,ut.reelTick(1+(1-y)*.3)),y<1?requestAnimationFrame(x):m()};requestAnimationFrame(x),this.on(".b-skip","click",m)}showReveal(t){const e=ne(t.item);ut.reveal(e.rarityIndex),e.rarityIndex>=4&&ue.happytime(),this.game.showViewmodelInMenu=!0,this.previewItem(t.item,!1);const i=this.game.viewmodel;i.setShowcase(!0),i.showcaseHand=e.slot==="gloves",i.showNdc.set(0,0),this.html(`
      <div class="modal-wrap reveal-wrap" style="--rc:${e.rarity.color}">
        <div class="reveal" style="--rc:${e.rarity.color}">
          <div class="rays"></div>
          <div class="rar">${e.rarity.name}</div>
          <h2>${Je(e.skinName)}</h2>
          <div class="wp">${Je(e.weaponName)}</div>
          <div style="height:min(32vh,260px)"></div>
          <div class="actions" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn primary b-eq">EQUIP NOW</button>
            <button class="btn b-again">${tt.crate} OPEN ANOTHER</button>
            <button class="btn ghost b-sc">${tt.trash} SCRAP +${e.rarity.scrap}</button>
            <button class="btn ghost b-close">CLOSE</button>
          </div>
        </div>
      </div>`),this.on(".b-eq","click",()=>{mt.equip(t.entry.uid),this._equipKey=null,this.restoreEquip(),this.toast("Equipped!","good",tt.check),this.showCrates()}),this.on(".b-again","click",()=>this.showCrates()),this.on(".b-sc","click",()=>{const n=mt.scrap(t.entry.uid);n&&this.toast(`Scrapped for +${n}`,"gold"),this.showCrates()}),this.on(".b-close","click",()=>this.showCrates())}showMissions(){this.screen="missions",this.navActive="missions",this.game.showViewmodelInMenu=!1;const t=it.data,e=mt.ensureMissions(),i=new Date,a=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1)-i,r=Math.floor(a/36e5),o=Math.floor(a%36e5/6e4),c=((t.streak.count-1)%7+7)%7,l=mt.canClaimStreak(),h=Ga.map((v,g)=>`<div class="streak-day ${g<c||g===c&&!l?"done":""} ${g===c&&l?"today":""}"><span class="muted">DAY ${g+1}</span><b><span class="coin-ico"></span>${v}</b>${g<c||g===c&&!l?tt.check.replace("<svg",'<svg width="16" height="16" style="color:var(--good)"'):""}</div>`).join(""),u=e.list.map((v,g)=>{const m=Math.min(100,v.progress/v.target*100),x=v.progress>=v.target;return`<div class="mission ${x?"done":""}">
        <div class="t">${Je(v.text)}</div>
        <div>${v.claimed?`<span class="muted">${tt.check.replace("<svg",'<svg width="18" height="18"')} CLAIMED</span>`:x?`<button class="btn good small b-claim" data-i="${g}">CLAIM +${v.reward}</button>`:`<span class="chip"><span class="coin-ico"></span>${v.reward}</span>`}</div>
        <div class="bar"><i style="width:${m}%"></i></div>
        <div class="p">${_e(v.progress)} / ${_e(v.target)}</div>
      </div>`}).join(""),f=$l.map(v=>`<div class="ach ${t.achievements[v.id]?"on":""}"><div class="ic">${tt.trophy}</div><div><div class="n">${Je(v.name)}</div><div class="d">${Je(v.desc)}</div></div><div class="rw"><span class="coin-ico"></span>${v.reward}</div></div>`).join(""),d=Object.keys(t.achievements).length,p=t.stats;this.html(`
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
                <div class="stat"><div class="k">Jumps</div><div class="v">${_e(p.jumps)}</div></div>
                <div class="stat"><div class="k">Top speed</div><div class="v">${_e(p.maxSpeed)}</div></div>
                <div class="stat"><div class="k">Finishes</div><div class="v">${_e(p.finishes)}</div></div>
                <div class="stat"><div class="k">Distance</div><div class="v">${_e(p.distance/52500)} km</div></div>
                <div class="stat"><div class="k">Play time</div><div class="v">${Math.floor(p.playtime/3600)}h ${Math.floor(p.playtime%3600/60)}m</div></div>
                <div class="stat"><div class="k">Perfect hops</div><div class="v">${_e(p.perfectJumps)}</div></div>
                <div class="stat"><div class="k">Cores</div><div class="v">${p.coresFound}/48</div></div>
                <div class="stat"><div class="k">Crates</div><div class="v">${p.cratesOpened}</div></div>
              </div>
            </div>
            <div class="panel col">
              <h3>ACHIEVEMENTS <span class="muted" style="font-size:14px">${d} / ${$l.length}</span></h3>
              <div class="scroll" style="flex:1;display:flex;flex-direction:column;gap:8px">${f}</div>
            </div>
          </div>
        </div>
      </div>`),this.bindTopbar(),this.on(".b-claim","click",v=>{mt.claimMission(+v.currentTarget.dataset.i)&&(ut.purchase(),this.showMissions())}),this.on(".b-streak","click",()=>{const v=mt.claimStreak();v&&(ut.purchase(),this.toast(`Daily reward +${v}`,"gold",tt.gift),this.showMissions())})}showDailyReward(){if(!mt.canClaimStreak())return;const e=((it.data.streak.count-1)%7+7)%7,i=this.screen;this.screen="daily";const n=document.createElement("div");n.className="modal-wrap",n.innerHTML=`
      <div class="modal panel">
        <h2>DAILY REWARD</h2>
        <div class="muted" style="text-align:center">Log in every day to grow your streak — day 7 pays ${Ga[6]} credits!</div>
        <div class="streak-row">${Ga.map((a,r)=>`<div class="streak-day ${r<e?"done":""} ${r===e?"today":""}"><span class="muted">DAY ${r+1}</span><b><span class="coin-ico"></span>${a}</b></div>`).join("")}</div>
        <div class="actions"><button class="btn gold big b-claimday">${tt.gift} CLAIM +${Ga[e]}</button></div>
      </div>`,document.getElementById("overlay").appendChild(n),Vi.hydrate(n),n.querySelector(".b-claimday").addEventListener("click",()=>{ut.ensure();const a=mt.claimStreak();ut.purchase(),n.remove(),this.screen=i,this.toast(`Daily reward +${a}`,"gold",tt.gift),this.refreshTopbar()})}showSettings(t="menu"){const e=t==="pause";this.screen="settings",this.game.showViewmodelInMenu=!1;const i=it.s,n=this.setTab,a=(u,f,d,p,v,g=x=>x,m="")=>`
      <div class="set-row"><label>${f}${m?`<span class="hint">${m}</span>`:""}</label>
      <div class="set-ctl"><input type="range" data-key="${u}" min="${d}" max="${p}" step="${v}" value="${i[u]}"><span class="val" data-val="${u}">${g(i[u])}</span></div></div>`,r=(u,f,d="")=>`
      <div class="set-row"><label>${f}${d?`<span class="hint">${d}</span>`:""}</label><div class="set-ctl"><button class="toggle ${i[u]?"on":""}" data-toggle="${u}"></button></div></div>`,o=(u,f,d,p="")=>`
      <div class="set-row"><label>${f}${p?`<span class="hint">${p}</span>`:""}</label><div class="set-ctl"><div class="seg">${d.map(([v,g])=>`<button class="${i[u]===v?"on":""}" data-seg="${u}" data-v="${v}">${g}</button>`).join("")}</div></div></div>`,c=u=>this.input.label(u),l={gameplay:`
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
        <div class="set-row"><label>Crosshair color</label><div class="set-ctl"><div class="color-dots">${["#7CFFB2","#36e2ff","#ffffff","#ff3df0","#ffcc33","#ff4d6d"].map(u=>`<button style="background:${u}" class="${i.crosshairColor===u?"on":""}" data-color="${u}"></button>`).join("")}</div></div></div>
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
      </div>`),this.bindTopbar(),this.on("[data-stab]","click",u=>{this.setTab=u.currentTarget.dataset.stab,this.showSettings(t)}),this.on("input[type=range]","input",u=>{const f=u.target.dataset.key;i[f]=+u.target.value;const d=this.q(`[data-val="${f}"]`);if(d){const p={sensitivity:v=>v.toFixed(2),touchSensitivity:v=>v.toFixed(2),fov:v=>v+"°",viewmodelFov:v=>v+"°",hudScale:v=>Math.round(v*100)+"%"};d.textContent=(p[f]||(v=>Math.round(v*100)+"%"))(i[f])}this.applySettings()}),this.on("[data-toggle]","click",u=>{const f=u.currentTarget.dataset.toggle;i[f]=!i[f],u.currentTarget.classList.toggle("on",i[f]),this.applySettings()}),this.on("[data-seg]","click",u=>{const f=u.currentTarget.dataset.seg;i[f]=u.currentTarget.dataset.v,this.applySettings(f==="quality"),this.showSettings(t)}),this.on("[data-color]","click",u=>{i.crosshairColor=u.currentTarget.dataset.color,this.applySettings(),this.showSettings(t)}),this.on(".b-reset","click",u=>{const f=u.currentTarget;if(!f.dataset.armed){f.dataset.armed="1",f.textContent="CLICK AGAIN TO ERASE",setTimeout(()=>{f.isConnected&&(delete f.dataset.armed,f.innerHTML=`${tt.trash} RESET`)},3e3);return}it.reset(),location.reload()}),this.on(".b-defaults","click",()=>{it.data.settings={...Td},this.applySettings(!0),this.showSettings(t)})}applySettings(t=!1){const e=it.s;ut.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),this.hud.applySettings(),t&&(this.game._autoQuality=null,this.game.applyQuality()),it.save()}}Fy(qf);const Xf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class wa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Hy=new nh(-1,1,1,-1,0,1);class Gy extends ve{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}}const Vy=new Gy;class yh{constructor(t){this._mesh=new pt(Vy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Hy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Yf extends wa{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=nr.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new yh(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ad extends wa{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class $y extends wa{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Wy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new j);this._width=i.width,this._height=i.height,e=new Ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:rs}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yf(Xf),this.copyPass.material.blending=Ss,this.clock=new My}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,a=this.passes.length;n<a;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ad!==void 0&&(r instanceof ad?i=!0:r instanceof $y&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new j);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class rd extends wa{constructor(t,e,i=null,n=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const qy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class xa extends wa{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new j(t.x,t.y):new j(256,256),this.clearColor=new nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ui(a,r,{type:rs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Ui(a,r,{type:rs});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ui(a,r,{type:rs});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=qy;this.highPassUniforms=nr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new j(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Xf;this.copyUniforms=nr.clone(h.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new nt,this.oldClearAlpha=1,this.basic=new ei,this.fsQuad=new yh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,n),this.renderTargetsVertical[a].setSize(i,n),this.separableBlurMaterials[a].uniforms.invSize.value=new j(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=xa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=xa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new j(.5,.5)},direction:{value:new j(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}xa.BlurDirectionX=new j(1,0);xa.BlurDirectionY=new j(0,1);const Xy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Yy extends wa{constructor(){super();const t=Xy;this.uniforms=nr.clone(t.uniforms),this.material=new py({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new yh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$d?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function ur(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new ve;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in a){const u=od(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<r[h].length;++v)d.push(r[h][v][f]);const p=od(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function od(s){let t,e,i,n=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new be(r,e,i);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else r.set(h.array,c);c+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const Eo=512,Oe=new Map;let bh=8;function Ky(s){bh=s}function gi(s){const t=Ti(s),e=256,i=new Float32Array(e*e);for(let n=0;n<i.length;n++)i[n]=t();return function(a,r,o){const c=Math.floor(a),l=Math.floor(r),h=a-c,u=r-l,f=(c%o+o)%o,d=(l%o+o)%o,p=(f+1)%o,v=(d+1)%o,g=i[d*e+f],m=i[d*e+p],x=i[v*e+f],y=i[v*e+p],b=h*h*(3-2*h),A=u*u*(3-2*u);return g+(m-g)*b+(x-g)*A+(g-m-x+y)*b*A}}function He(s,t,e,i,n=5,a=.5){let r=0,o=.5,c=0,l=i;for(let h=0;h<n;h++)r+=s(t*l,e*l,l)*o,c+=o,o*=a,l*=2;return r/c}function ls(s=Eo,t=Eo){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Ke(s){const t=parseInt(s.replace("#",""),16);return[t>>16&255,t>>8&255,t&255]}function os(s,{srgb:t=!0,repeat:e=!0}={}){const i=new va(s);return t&&(i.colorSpace=ze),e&&(i.wrapS=Yi,i.wrapT=Yi),i.anisotropy=bh,i.generateMipmaps=!0,i.minFilter=Ws,i.magFilter=qi,i.needsUpdate=!0,i}function jy(s,t,e,i=2){const n=ls(t,e),a=n.getContext("2d"),r=a.createImageData(t,e),o=r.data;for(let c=0;c<e;c++)for(let l=0;l<t;l++){const h=s[c*t+(l-1+t)%t],u=s[c*t+(l+1)%t],f=s[(c-1+e)%e*t+l],d=s[(c+1)%e*t+l];let p=(h-u)*i,v=(d-f)*i,g=1;const m=Math.hypot(p,v,g);p/=m,v/=m,g/=m;const x=(c*t+l)*4;o[x]=(p*.5+.5)*255,o[x+1]=(v*.5+.5)*255,o[x+2]=(g*.5+.5)*255,o[x+3]=255}return a.putImageData(r,0,0),n}function si(s,t,{w:e=Eo,h:i=Eo,normalStrength:n=2,emissive:a=!1}={}){if(Oe.has(s))return Oe.get(s);const r=ls(e,i),o=r.getContext("2d"),c=o.createImageData(e,i),l=c.data,h=new Float32Array(e*i);let u=null,f=null,d=null;a&&(u=ls(e,i),d=u.getContext("2d").createImageData(e,i),f=d.data);const p={r:0,g:0,b:0,h:0,er:0,eg:0,eb:0};for(let g=0;g<i;g++)for(let m=0;m<e;m++){p.er=p.eg=p.eb=0,t(m/e,g/i,m,g,p);const x=(g*e+m)*4;l[x]=p.r,l[x+1]=p.g,l[x+2]=p.b,l[x+3]=255,h[g*e+m]=p.h,f&&(f[x]=p.er,f[x+1]=p.eg,f[x+2]=p.eb,f[x+3]=255)}o.putImageData(c,0,0),d&&u.getContext("2d").putImageData(d,0,0);const v={map:os(r),normalMap:os(jy(h,e,i,n),{srgb:!1}),emissiveMap:u?os(u):null,canvas:r};return Oe.set(s,v),v}function Kf(s,t="#e8833a",e="#ffffff",i={}){const n=`dev:${s}:${t}:${e}`;if(Oe.has(n))return Oe.get(n);const a=gi(11),[r,o,c]=Ke(t),[l,h,u]=Ke(e),f=si(n,(p,v,g,m,x)=>{var ct;const y=He(a,p,v,8,4),b=64,A=256,w=g%b,S=m%b,C=g%A,M=m%A,_=w<2||S<2?1:0,k=C<5||M<5?1:0,z=Math.min(C,M,A-1-C,A-1-M),L=Math.min(1,z/6);let F=.9+y*.18;Math.floor(g/A)+Math.floor(m/A)&1||(F*=(ct=i.checker)!=null?ct:.94);let B=r*F,$=o*F,Y=c*F;const G=k?.55:_?.22:0;B=B*(1-G)+l*G,$=$*(1-G)+h*G,Y=Y*(1-G)+u*G,x.r=B,x.g=$,x.b=Y,x.h=L*.6+y*.15-_*.08},{normalStrength:3}),d=f.canvas.getContext("2d");d.font='bold 30px "Barlow Condensed", Arial, sans-serif',d.fillStyle=`rgba(${l},${h},${u},0.55)`;for(let p=0;p<2;p++)for(let v=0;v<2;v++)d.fillText(i.label||"128",v*256+16,p*256+40);return f.map.needsUpdate=!0,f}function ld(s="concrete",t="#9a9a9a"){const e=gi(21),[i,n,a]=Ke(t);return si(`concrete:${s}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,4,6,.55),d=He(e,r+.37,o+.71,32,2)>.72?-.12:0,p=.78+u*.35+d;h.r=i*p,h.g=n*p,h.b=a*p,h.h=u+d*2},{normalStrength:2.2})}function Zy(s="metal",t="#8c949c",e=null){const i=gi(31),[n,a,r]=Ke(t),o=e?Ke(e):null;return si(`metal:${s}:${t}:${e}`,(c,l,h,u,f)=>{const p=h%256,v=u%256,g=Math.min(p,v,255-p,255-v),m=g<3?1:0,x=Math.min(1,g/10),y=He(i,c,l,16,3),b=He(i,c*.05,l*8,16,2);let A=0;for(const S of[16,240])for(const C of[16,240]){const M=Math.hypot(p-S,v-C);M<6&&(A=Math.max(A,1-M/6))}let w=.75+y*.2+b*.12+A*.3-m*.45;f.r=n*w,f.g=a*w,f.b=r*w,o&&v>230&&v<242&&p>40&&p<216&&(p+v)%24<12&&(f.r=o[0]*.9,f.g=o[1]*.9,f.b=o[2]*.9),f.h=x*.7+A*.9+y*.1-m},{normalStrength:3})}function Jy(s="tiles",t="#d8d2c8",e="#5a5650",i=128){const n=gi(41),[a,r,o]=Ke(t),[c,l,h]=Ke(e);return si(`tiles:${s}:${t}:${e}:${i}`,(u,f,d,p,v)=>{const g=d%i,m=p%i,x=Math.min(g,m,i-1-g,i-1-m),y=x<3,b=Math.floor(d/i)*7+Math.floor(p/i)*13,A=He(n,u,f,8,4),w=(b*9301+49297)%233280/233280,S=.86+A*.16+w*.08;y?(v.r=c,v.g=l,v.b=h,v.h=0):(v.r=a*S,v.g=r*S,v.b=o*S,v.h=Math.min(1,x/5)*.8+A*.1)},{normalStrength:3})}function jf(s="sand",t="#d9a86c"){const e=gi(51),[i,n,a]=Ke(t);return si(`sand:${s}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,4,5),f=Math.sin((o*12+u*2.2)*Math.PI*2)*.5+.5,d=l%128,p=(c+Math.floor(l/128)%2*128)%256,v=d<3||p<3,g=.8+f*.12+u*.18-(v?.3:0);h.r=i*g,h.g=n*g,h.b=a*g,h.h=(v?0:.6)+f*.2+u*.2},{normalStrength:2.5})}function Qy(s="ice"){const t=gi(61);return si(`ice:${s}`,(e,i,n,a,r)=>{const o=He(t,e,i,4,6),c=He(t,e+3.1,i+1.7,8,4),l=Math.abs(c-.5)<.012?1:0,h=.85+o*.2;r.r=190*h+l*50,r.g=225*h+l*30,r.b=250*h,r.h=o*.5-l*.6},{normalStrength:1.6})}function t2(s="basalt"){const t=gi(71);return si(`basalt:${s}`,(e,i,n,a,r)=>{const o=He(t,e,i,4,6,.6),c=He(t,e+5.2,i+2.3,4,5),l=Math.max(0,1-Math.abs(c-.5)*40),h=.18+o*.25;r.r=60*h*2.2,r.g=52*h*2,r.b=50*h*2,r.h=o-l*.8,r.er=255*l,r.eg=90*l,r.eb=10*l},{normalStrength:3,emissive:!0})}function e2(s="marble",t="#f2efe9",e="#8c8478"){const i=gi(81),[n,a,r]=Ke(t),[o,c,l]=Ke(e);return si(`marble:${s}:${t}:${e}`,(h,u,f,d,p)=>{const v=He(i,h,u,4,6),g=Math.abs(Math.sin((h*3+u*2+v*3.5)*Math.PI)),m=Math.pow(1-g,12)*.85,x=.92+v*.08;p.r=n*x*(1-m)+o*m,p.g=a*x*(1-m)+c*m,p.b=r*x*(1-m)+l*m;const y=f%256,b=d%256,A=Math.min(y,b,255-y,255-b);p.h=Math.min(1,A/4)*.5+v*.05},{normalStrength:2})}function Zf(s="neon",t="#0b0f1e",e="#00e5ff",i=64){const n=gi(91),[a,r,o]=Ke(t),[c,l,h]=Ke(e);return si(`neon:${s}:${t}:${e}:${i}`,(u,f,d,p,v)=>{const g=d%i,m=p%i,x=Math.min(g,m,i-g,i-m),y=Math.max(0,1-x/2.2),b=d%(i*4)<3||p%(i*4)<3?1:0,A=He(n,u,f,8,3),w=.8+A*.4;v.r=a*w+c*y*.25,v.g=r*w+l*y*.25,v.b=o*w+h*y*.25,v.h=.5-y*.3+A*.1;const S=Math.max(y*.7,b*1);v.er=c*S,v.eg=l*S,v.eb=h*S},{normalStrength:1.5,emissive:!0})}function Jf(s="hex",t="#1a2030",e="#4cc9ff"){const i=gi(101),[n,a,r]=Ke(t),[o,c,l]=Ke(e);return si(`hex:${s}:${t}:${e}`,(h,u,f,d,p)=>{const g=Math.sqrt(3)*32,m=f/g,x=d/(1.5*32);let y=Math.floor(x),b=Math.floor(m-(y&1)*.5),A=1e9,w=1e9;for(let k=-1;k<=1;k++)for(let z=-1;z<=1;z++){const L=y+k,B=(b+z+(L&1)*.5+.5)*g,$=L*1.5*32+32,Y=Math.hypot(f-B,d-$);Y<A?(w=A,A=Y):Y<w&&(w=Y)}const S=w-A,C=Math.max(0,1-S/3),_=.7+He(i,h,u,8,3)*.5;p.r=n*_,p.g=a*_,p.b=r*_,p.h=Math.min(1,S/8)*.8,p.er=o*C*.9,p.eg=c*C*.9,p.eb=l*C*.9},{normalStrength:2.5,emissive:!0})}function Qf(s="hazard"){return si(`hazard:${s}`,(t,e,i,n,a)=>{const r=(i+n)%128<64;a.r=r?235:25,a.g=r?180:25,a.b=r?20:28,a.h=r?.6:.4},{w:256,h:256,normalStrength:1})}function cd(s="lava"){const t=gi(111);return si(`lava:${s}`,(e,i,n,a,r)=>{const o=He(t,e,i,4,6,.6),c=He(t,e+o*.3,i+o*.2,4,5),l=Math.pow(Math.max(0,c-.38)/.62,1.5),h=1-l;r.r=30+l*225,r.g=10+l*120,r.b=8+l*20,r.h=h,r.er=255*l,r.eg=110*l*l+30*l,r.eb=10*l},{normalStrength:3,emissive:!0})}function hd(s="toxic"){const t=gi(121);return si(`toxic:${s}`,(e,i,n,a,r)=>{const o=He(t,e,i,4,5),c=He(t,e*2+1.3,i*2+.4,8,3),l=c>.66?(c-.66)*3:0;r.r=40+o*60,r.g=160+o*90,r.b=30+o*30,r.h=o+l,r.er=60*o+120*l,r.eg=200*o+55*l,r.eb=20},{normalStrength:2,emissive:!0})}function ud(s="void",t="#b04cff"){const[e,i,n]=Ke(t);return si(`void:${s}:${t}`,(a,r,o,c,l)=>{const u=o%128,f=c%128,d=Math.min(u,f,128-u,128-f),p=Math.max(0,1-d/3);l.r=6,l.g=4,l.b=14,l.h=.5,l.er=e*p,l.eg=i*p,l.eb=n*p},{normalStrength:1,emissive:!0})}function dd(s="water",t="#1d6f9a"){const e=gi(131),[i,n,a]=Ke(t);return si(`water:${s}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,8,5),f=.7+u*.5;h.r=i*f,h.g=n*f,h.b=a*f,h.h=u},{normalStrength:4})}function tp(s="grass",t="#5c9a3c"){const e=gi(141),[i,n,a]=Ke(t);return si(`grass:${s}:${t}`,(r,o,c,l,h)=>{const u=He(e,r,o,8,6,.6),f=He(e,r*4,o*4,64,2),d=.65+u*.4+f*.2;h.r=i*d,h.g=n*d,h.b=a*d,h.h=u*.5+f*.5},{normalStrength:2})}function i2(s="wood",t="#9b6a3f"){const e=gi(151),[i,n,a]=Ke(t);return si(`wood:${s}:${t}`,(r,o,c,l,h)=>{const u=Math.floor(c/64),f=He(e,r*.25+u*.13,o*4,4,5),d=Math.sin((f*18+u)*Math.PI)*.5+.5,p=c%64<2?1:0,v=.7+d*.2+f*.15-p*.4;h.r=i*v,h.g=n*v,h.b=a*v,h.h=.5+d*.2-p},{normalStrength:2})}function la(){const s="sprite:soft";if(Oe.has(s))return Oe.get(s);const t=ls(64,64),e=t.getContext("2d"),i=e.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,0.8)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const n=os(t,{repeat:!1});return Oe.set(s,n),n}function fd(s="#00ffc8"){const t=`arrow:${s}`;if(Oe.has(t))return Oe.get(t);const e=ls(128,256),i=e.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,128,256),i.strokeStyle=s,i.lineWidth=16,i.lineJoin="round",i.shadowColor=s,i.shadowBlur=12;for(let a=0;a<2;a++){const r=a*128+96;i.beginPath(),i.moveTo(20,r),i.lineTo(64,r-56),i.lineTo(108,r),i.stroke()}const n=os(e);return Oe.set(t,n),n}function ep(s,t="#ffffff",e="#00e5ff",i=1024,n=256){const a=`label:${s}:${t}:${e}:${i}`;if(Oe.has(a))return Oe.get(a);const r=ls(i,n),o=r.getContext("2d");o.clearRect(0,0,i,n),o.font=`800 ${Math.floor(n*.7)}px "Barlow Condensed", Arial, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.shadowColor=e,o.shadowBlur=28,o.fillStyle=t,o.fillText(s,i/2,n/2+4),o.shadowBlur=0,o.fillText(s,i/2,n/2+4);const c=os(r,{repeat:!1});return Oe.set(a,c),c}const Ll=new Map;let Qr=null;function No(s){if(Ll.has(s))return Ll.get(s);Qr=Qr||new gh;const t=(i,n)=>(i.wrapS=i.wrapT=Yi,i.anisotropy=bh,n&&(i.colorSpace=ze),i),e={map:t(Qr.load(`assets/tex/${s}_c.jpg`),!0),normalMap:t(Qr.load(`assets/tex/${s}_n.jpg`),!1)};return Ll.set(s,e),e}function s2(s="#f08a24",t="#3a2208",e=null){const i=`blocktop:${s}:${t}:${e}`;if(Oe.has(i))return Oe.get(i);const n=256,a=ls(n,n),r=a.getContext("2d"),o=r.createLinearGradient(0,0,n,n);o.addColorStop(0,Oc(s,1.12)),o.addColorStop(1,Oc(s,.9)),r.fillStyle=o,r.fillRect(0,0,n,n);const c=Ti(7);for(let f=0;f<1400;f++)r.fillStyle=c()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",r.fillRect(c()*n,c()*n,2,2);r.lineWidth=16,r.strokeStyle=e||t,r.strokeRect(8,8,n-16,n-16),r.lineWidth=3,r.strokeStyle="rgba(255,255,255,0.35)",r.strokeRect(18,18,n-36,n-36),r.strokeStyle="rgba(0,0,0,0.25)",r.lineWidth=2,r.strokeRect(40,40,n-80,n-80),r.strokeStyle=e||"rgba(0,0,0,0.3)",r.lineWidth=5,r.beginPath(),r.moveTo(n/2,n/2-22),r.lineTo(n/2+22,n/2),r.lineTo(n/2,n/2+22),r.lineTo(n/2-22,n/2),r.closePath(),r.stroke();const l=os(a,{repeat:!1});let h=null;if(e){const f=ls(n,n),d=f.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,n,n),d.lineWidth=16,d.strokeStyle=e,d.strokeRect(8,8,n-16,n-16),d.lineWidth=5,d.beginPath(),d.moveTo(n/2,n/2-22),d.lineTo(n/2+22,n/2),d.lineTo(n/2,n/2+22),d.lineTo(n/2-22,n/2),d.closePath(),d.stroke(),h=os(f,{repeat:!1})}const u={map:l,emissiveMap:h};return Oe.set(i,u),u}function n2(s="#f08a24",t="#3a2208"){const e=`blockside:${s}:${t}`;if(Oe.has(e))return Oe.get(e);const i=ls(256,64),n=i.getContext("2d");n.fillStyle=Oc(s,.72),n.fillRect(0,0,256,64),n.fillStyle=t,n.fillRect(0,0,256,8),n.fillRect(0,56,256,8),n.fillStyle="rgba(255,255,255,0.15)",n.fillRect(0,8,256,3);const a={map:os(i)};return Oe.set(e,a),a}function a2(s="#ffffff"){const t=`arrowdecal:${s}`;if(Oe.has(t))return Oe.get(t);const e=ls(256,256),i=e.getContext("2d");i.clearRect(0,0,256,256),i.fillStyle=s,i.globalAlpha=.85;for(let a=0;a<2;a++){const r=150-a*80;i.beginPath(),i.moveTo(48,r+40),i.lineTo(128,r-30),i.lineTo(208,r+40),i.lineTo(176,r+40),i.lineTo(128,r),i.lineTo(80,r+40),i.closePath(),i.fill()}const n=os(e,{repeat:!1});return Oe.set(t,n),n}function Oc(s,t){const[e,i,n]=Ke(s),a=r=>Math.max(0,Math.min(255,Math.round(r*t)));return`rgb(${a(e)},${a(i)},${a(n)})`}const ca=new Map;function r2(s,t){switch(s.tex){case"dev":return Kf(t,s.base,s.line,{label:s.label});case"neon":return Zf(t,s.base,s.glow);case"metal":return Zy(t,s.base,s.accent);case"sand":return jf(t,s.base);case"tiles":return Jy(t,s.base,s.grout);case"ice":return Qy(t);case"concrete":return ld(t,s.base);case"basalt":return t2(t);case"marble":return e2(t,s.base,s.vein);case"hex":return Jf(t,s.base,s.glow);case"hazard":return Qf(t);case"wood":return i2(t,s.base);case"grass":return tp(t,s.base);default:return ld(t,s.base||"#999999")}}function Zi(s,t,e,i={}){var o,c,l,h;const n=`${s}:${t}:${i.tint||""}`;if(ca.has(n))return ca.get(n);const a=r2(e,`${s}-${t}`),r=new ee({map:a.map,normalMap:a.normalMap,normalScale:new j(.9,.9),roughness:(o=e.rough)!=null?o:.7,metalness:(c=e.metal)!=null?c:0,color:i.tint?new nt(i.tint):new nt(16777215)});return a.emissiveMap&&(r.emissiveMap=a.emissiveMap,r.emissive=new nt(16777215),r.emissiveIntensity=(l=i.emissiveIntensity)!=null?l:1.6),i.emissive&&(r.emissive=new nt(i.emissive),r.emissiveIntensity=(h=i.emissiveIntensity)!=null?h:.3),ca.set(n,r),r}function Ji(s,t=2){const e=`glow:${s}:${t}`;if(ca.has(e))return ca.get(e);const i=new nt(s).multiplyScalar(t),n=new ei({color:i,toneMapped:!0});return ca.set(e,n),n}const Il=new Map,ha=new Map;function Ge(s,t){if(ha.has(s))return ha.get(s);const e=new ee({flatShading:!0,roughness:.85,metalness:0,...t});return ha.set(s,e),e}function Ul(s,t,e,i=1,n=.7){if(ha.has(s))return ha.get(s);const r=No(t).map.clone();r.needsUpdate=!0,r.repeat.set(i,i);const o=new ee({map:r,color:new nt(e),roughness:n,metalness:0});return ha.set(s,o),o}const o2=s=>s.index?s.toNonIndexed():s;function Ce(s){const t=ur(s.map(o2));return s.forEach(e=>e.dispose()),t.computeVertexNormals(),t}function Hs(s,t,e){const i=new Zs(e),n=s.attributes.position,a=new Map;for(let r=0;r<n.count;r++){const o=`${n.getX(r).toFixed(3)},${n.getY(r).toFixed(3)},${n.getZ(r).toFixed(3)}`;a.has(o)||a.set(o,[(i.float()-.5)*t,(i.float()-.5)*t,(i.float()-.5)*t]);const c=a.get(o);n.setXYZ(r,n.getX(r)+c[0],n.getY(r)+c[1],n.getZ(r)+c[2])}return s}function pd(s,t){const e=new Ci(s,t,8,2),i=e.attributes.position;for(let n=0;n<i.count;n++){const a=i.getX(n)+s/2,r=i.getY(n),o=a/s;i.setXYZ(n,a,-o*o*s*.42+Math.abs(r)*.2,r*(1-o*.85))}return e.rotateX(-Math.PI/2),e}const Bc={palm(){const s=[];let t=0,e=0;for(let a=0;a<9;a++){const r=new te(9-a*.45,11-a*.45,46,7,1),o=a*a*.55;r.translate(o,e+23,0),s.push(r),t=o,e+=44}const i=[];for(let a=0;a<9;a++){const r=pd(210+a%3*25,52);r.rotateZ(.25),r.rotateY(a*(Math.PI*2/9)+a%2*.2),r.translate(t,e,0),i.push(r)}const n=[];for(let a=0;a<3;a++){const r=new Ii(10,0);r.translate(t+Math.cos(a*2.1)*12,e-10,Math.sin(a*2.1)*12),n.push(r)}return[{geo:Ce(s),mat:Ge("palmTrunk",{color:"#9a7350"})},{geo:Ce(i),mat:Ge("palmLeaf",{color:"#3fae4e",side:mi})},{geo:Ce(n),mat:Ge("palmNut",{color:"#6b4a2b"})}]},cherry(){const s=new te(10,17,170,7);s.translate(0,85,0);const t=new te(6,9,110,6);t.rotateZ(.8),t.translate(-38,185,0);const e=new te(6,9,100,6);e.rotateZ(-.7),e.translate(36,180,10);const i=[];return[[0,250,0,90],[-80,225,20,70],[80,220,-10,72],[10,300,-30,66],[-40,280,-60,58],[50,270,60,60],[-20,210,80,55]].forEach(([a,r,o,c],l)=>i.push(Hs(new Ii(c,1),c*.25,40+l).translate(a,r,o))),[{geo:Ce([s,t,e]),mat:Ge("cherryBark",{color:"#5d3b33"})},{geo:Ce(i),mat:Ge("cherryBloom",{color:"#ffa6cf"}),tint:!0}]},pine(){const s=new te(9,13,90,7);s.translate(0,45,0);const t=[];return[[120,150,70],[98,130,150],[74,112,225],[48,90,295]].forEach(([e,i,n])=>{const a=new ss(e,i,9);a.translate(0,n+i/2-20,0),t.push(a)}),[{geo:Ce([s]),mat:Ge("pineBark",{color:"#5a3d28"})},{geo:Ce(t),mat:Ge("pineLeaf",{color:"#2f7d4f"}),tint:!0}]},pineSnow(){const s=Bc.pine(),t=[];return[[70,60,200],[52,50,270],[34,46,335]].forEach(([e,i,n])=>{const a=new ss(e,i,9);a.translate(0,n+i/2,0),t.push(a)}),s.push({geo:Ce(t),mat:Ge("snowCap",{color:"#f4fbff",roughness:.6})}),s},cypress(){const s=new te(7,10,60,6);s.translate(0,30,0);const t=Hs(new Ii(1,2),.12,9);return t.scale(60,170,60),t.translate(0,210,0),[{geo:Ce([s]),mat:Ge("cypBark",{color:"#5a4030"})},{geo:Ce([t]),mat:Ge("cypLeaf",{color:"#2e6b3c"})}]},lolly(){const s=new te(9,12,170,8);s.translate(0,85,0);const t=new Ii(92,2);return t.translate(0,230,0),[{geo:Ce([s]),mat:Ge("lollyStick",{color:"#f6efe4"})},{geo:Ce([t]),mat:Ge("lollyTop",{color:"#ffffff",roughness:.4}),tint:!0}]},column(){const s=new oe(76,22,76);s.translate(0,11,0);const t=new te(32,36,16,16);t.translate(0,30,0);const e=new te(24,27,330,16);e.translate(0,203,0);const i=new te(33,25,18,16);i.translate(0,377,0);const n=new oe(84,22,84);return n.translate(0,397,0),[{geo:Ce([s,t,e,i,n]),mat:Ul("propMarble","marble","#f6f2ea",1,.45)}]},columnBroken(){const s=new oe(76,22,76);s.translate(0,11,0);const t=new te(32,36,16,16);t.translate(0,30,0);const e=Hs(new te(24,27,150,12,3),3,77);e.translate(0,113,0);const i=Hs(new uh(26,0),6,78);return i.translate(55,20,30),[{geo:Ce([s,t,e,i]),mat:Ul("propMarble","marble","#f6f2ea",1,.45)}]},rock(){return[{geo:Ce([Hs(new Ii(1,1),.35,5)]),mat:Ge("rock",{color:"#ffffff",roughness:.95}),tint:!0}]},cactus(){const s=new Ai(20,190,4,8);s.translate(0,115,0);const t=new Ai(13,70,4,8);t.translate(-44,140,0);const e=new Ai(13,40,4,8);e.rotateZ(Math.PI/2),e.translate(-24,112,0);const i=new Ai(12,56,4,8);i.translate(42,170,0);const n=new Ai(12,34,4,8);return n.rotateZ(Math.PI/2),n.translate(24,148,0),[{geo:Ce([s,t,e,i,n]),mat:Ge("cactus",{color:"#4f9e4a"})}]},bush(){const s=[[0,34,0,46],[-40,26,12,34],[38,24,-10,36],[8,30,38,30]].map(([t,e,i,n],a)=>Hs(new Ii(n,1),n*.2,60+a).translate(t,e,i));return[{geo:Ce(s),mat:Ge("bush",{color:"#ffffff"}),tint:!0}]},fern(){const s=[];for(let t=0;t<7;t++){const e=pd(120,30);e.rotateZ(.7),e.rotateY(t*.9),e.translate(0,18,0),s.push(e)}return[{geo:Ce(s),mat:Ge("fern",{color:"#3c9a3a",side:mi})}]},cloud(){const s=[[0,0,0,1],[-.9,-.15,.2,.7],[.95,-.1,-.1,.75],[.3,.35,.4,.6],[-.4,.3,-.45,.55],[1.6,-.3,.3,.45],[-1.6,-.3,-.2,.42]].map(([t,e,i,n],a)=>Hs(new Ii(n,1),n*.15,90+a).translate(t,e,i));return[{geo:Ce(s),mat:Ge("cloud",{color:"#ffffff",emissive:"#c9dcf0",emissiveIntensity:.35,roughness:1}),noShadow:!0}]},island(){const s=Hs(new ss(1,1.7,9,3),.18,31);s.rotateX(Math.PI),s.translate(0,-.85-.08,0);const t=new te(1.04,.98,.16,9);return t.translate(0,-.08,0),[{geo:Ce([s]),mat:Ge("islandRock",{color:"#8a6f5a"})},{geo:Ce([t]),mat:Ge("islandGrass",{color:"#ffffff"}),tint:!0}]},post(){const s=new te(9,10,1,7);return s.translate(0,.5,0),[{geo:Ce([s]),mat:Ul("propWood","planks","#a07850",.5,.8)}]},torch(){const s=new te(6,8,150,6);s.translate(0,75,0);const t=new te(18,9,16,8);t.translate(0,158,0);const e=new ss(14,44,7);return e.translate(0,186,0),[{geo:Ce([s,t]),mat:Ge("torchWood",{color:"#4a3326"})},{geo:Ce([e]),mat:new ei({color:new nt("#ffb347").multiplyScalar(2.2)}),noShadow:!0}]},crystal(){const s=[[0,0,0,1,2.6],[.6,0,.3,.6,1.6],[-.55,0,-.2,.55,1.4]].map(([t,e,i,n,a],r)=>{const o=new ss(n,a,6);return o.translate(t,a/2,i),o.rotateZ((r-1)*.25),o});return[{geo:Ce(s),mat:Ge("crystal",{color:"#ffffff",roughness:.25,metalness:.1,emissive:"#222222"}),tint:!0}]}};function l2(s){return Il.has(s)||Il.set(s,Bc[s]?Bc[s]():[]),Il.get(s)}function c2(s,t,e="high"){const i=[];if(!t||!t.length)return i;const n=e==="low"?.55:1,a=new Map;t.forEach((f,d)=>{n<1&&f.optional&&(d*2654435761>>>0)%100>n*100||(a.has(f.type)||a.set(f.type,[]),a.get(f.type).push(f))});const r=new de,o=new js,c=new _i,l=new P,h=new P,u=new nt;for(const[f,d]of a)for(const p of l2(f)){const v=new Ic(p.geo,p.mat,d.length);d.forEach((g,m)=>{c.set(0,g.ry||0,0),o.setFromEuler(c);const x=g.s||1;h.set((g.sx||1)*x,(g.sy||1)*x,(g.sz||1)*x),r.compose(l.set(g.pos[0],g.pos[1],g.pos[2]),o,h),v.setMatrixAt(m,r),p.tint&&v.setColorAt(m,u.set(g.color||"#ffffff"))}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.castShadow=!p.noShadow,v.receiveShadow=!0,v.computeBoundingSphere(),s.group.add(v),i.push(v)}return i}const Ri=new Map;function vs(s,t,e){var a,r,o,c;const i=`arch:${s}:${t}`;if(Ri.has(i))return Ri.get(i);let n;if(e.proc){const l=e.proc==="dev"?Kf(`${s}-${t}`,e.base,e.line,{label:e.label}):e.proc==="neon"?Zf(`${s}-${t}`,e.base,e.glow):Jf(`${s}-${t}`,e.base,e.glow);n=new ee({map:l.map,normalMap:l.normalMap,roughness:(a=e.rough)!=null?a:.7,metalness:(r=e.metal)!=null?r:.05}),l.emissiveMap&&(n.emissiveMap=l.emissiveMap,n.emissive=new nt(16777215),n.emissiveIntensity=1.4)}else{const l=No(e.photo),h=l.map.clone();h.needsUpdate=!0;const u=l.normalMap.clone();u.needsUpdate=!0;const f=e.scale||1;h.repeat.set(f,f),u.repeat.set(f,f),n=new ee({map:h,normalMap:u,normalScale:new j(1,1),color:new nt(e.tint||"#ffffff"),roughness:(o=e.rough)!=null?o:.8,metalness:(c=e.metal)!=null?c:0})}return Ri.set(i,n),n}function to(s,t,e){const i=`archblock:${s}:${t}`;if(Ri.has(i))return Ri.get(i);if(e.photo){const l=No(e.photo),h=f=>{var v;const d=l.map.clone();d.needsUpdate=!0,d.repeat.set(f,f);const p=l.normalMap.clone();return p.needsUpdate=!0,p.repeat.set(f,f),new ee({map:d,normalMap:p,color:new nt(e.tint||"#ffffff"),roughness:(v=e.rough)!=null?v:.6,metalness:0})},u={top:h(1),side:h(1)};return Ri.set(i,u),u}const n=s2(e.color,e.edge,e.glow||null),a=n2(e.color,e.edge),r=new ee({map:n.map,roughness:.55,metalness:.1});n.emissiveMap&&(r.emissiveMap=n.emissiveMap,r.emissive=new nt(16777215),r.emissiveIntensity=2.2);const o=new ee({map:a.map,roughness:.6,metalness:.1});e.glow&&(o.emissive=new nt(e.glow),o.emissiveIntensity=.35);const c={top:r,side:o};return Ri.set(i,c),c}function eo(s,t){const e=`archglow:${s}:${t}`;if(Ri.has(e))return Ri.get(e);const i=new ei({color:new nt(s).multiplyScalar(t)});return Ri.set(e,i),i}function h2(){const s="archhazard";if(Ri.has(s))return Ri.get(s);const e=Qf("arch").map.clone();e.needsUpdate=!0,e.repeat.set(1,1);const i=new ee({map:e,roughness:.6});return Ri.set(s,i),i}class u2{constructor(t=1/256){this.pos=[],this.nrm=[],this.uv=[],this.scale=t}addPoly(t,e){let i;if(Math.abs(e[1])>.9)i=[1,0,0];else{i=Ys([0,1,0],e);const a=Math.hypot(...i);i=i.map(r=>r/a)}const n=Ys(e,i);for(let a=1;a<t.length-1;a++)for(const r of[t[0],t[a],t[a+1]])this.pos.push(r[0],r[1],r[2]),this.nrm.push(e[0],e[1],e[2]),this.uv.push(As(r,i)*this.scale,As(r,n)*this.scale)}addBox(t,e){const i=Ro(t,e);for(const n of tr(i))this.addPoly(n.verts,n.normal)}geometry(){if(!this.pos.length)return null;const t=new ve;return t.setAttribute("position",new Wt(this.pos,3)),t.setAttribute("normal",new Wt(this.nrm,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.computeBoundingSphere(),t}}class md{constructor(){this.top=[],this.side=[]}add(t,e){const i=new oe(e[0]-t[0],e[1]-t[1],e[2]-t[2]);i.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);const n=i.index.array,a=i.attributes.position,r=i.attributes.normal,o=i.attributes.uv;for(let c=0;c<6;c++){const l=c===2?this.top:this.side,h=c===0||c===1?e[2]-t[2]:e[0]-t[0];for(let u=0;u<6;u++){const f=n[c*6+u];l.push([a.getX(f),a.getY(f),a.getZ(f),r.getX(f),r.getY(f),r.getZ(f),c===2?o.getX(f):o.getX(f)*Math.max(1,h/96),o.getY(f)])}}i.dispose()}static geo(t){if(!t.length)return null;const e=new Float32Array(t.length*3),i=new Float32Array(t.length*3),n=new Float32Array(t.length*2);t.forEach((r,o)=>{e.set(r.slice(0,3),o*3),i.set(r.slice(3,6),o*3),n.set(r.slice(6,8),o*2)});const a=new ve;return a.setAttribute("position",new be(e,3)),a.setAttribute("normal",new be(i,3)),a.setAttribute("uv",new be(n,2)),a.computeBoundingSphere(),a}}function d2(s){const t=Le[s];return{style:t,wall:vs(s,"wall",t.wall),pillar:vs(s,"pillar",t.pillar),floor:vs(s,"floor",t.floor),finish:vs(s,"floor",t.floor),stem:vs(s,"stem",t.stem),ceiling:vs(s,"ceiling",t.ceiling),ramp:vs(s,"ramp",t.ramp||t.pillar),rampEdge:eo(t.trim,1.25),beam:vs(s,"beam",t.beam),pitfloor:vs(s,"pitfloor",t.pitfloor),block:to(s,"block",t.block),special:to(s,"special",t.special),fragile:to(s,"fragile",t.fragile),ice:to(s,"ice",{color:"#cfeeff",edge:"#3d7fb8"}),trim:eo(t.trim,1.6),lamp:eo(t.lamp,3.2),panel:eo(t.lamp,1.6),cornice:new ee({color:new nt(t.cornice),roughness:.6,metalness:.3}),hazard:h2()}}function gd(s,t,e){const i={meshes:[],geos:[],brushes:[],fragiles:[],sprites:[]},n=new Map,a=d=>(n.has(d)||n.set(d,new u2),n.get(d)),r=new Map,o=d=>(r.has(d)||r.set(d,new md),r.get(d)),c=new Map,l=new Map;for(const d of t.blocks||[]){const p=d.stemTo!=null?{...d,min:[d.min[0],d.stemTo,d.min[2]]}:d,v=Cp(p,{kind:d.kind,material:d.mat,data:d.data||null});if(d.brush=v,d.landing&&(v.landing=!0),v.center=[(d.min[0]+d.max[0])/2,d.max[1],(d.min[2]+d.max[2])/2],s.world.add(v),i.brushes.push(v),d.kind==="fragile"){const g=e.fragile;i.fragiles.push(s._buildFragile(d,v,g.top,g.side,!0));continue}if(d.shape){const g=d.shape==="hex"?6:12,m=Math.min(d.max[0]-d.min[0],d.max[2]-d.min[2])/2/Math.cos(Math.PI/g),x=(d.min[0]+d.max[0])/2,y=(d.min[2]+d.max[2])/2,b=d.stemTo!=null?d.stemTo:d.min[1],A=d.max[1],w=A-b,S=d.shape==="hex"?Math.PI/6:0,C=new te(m,m,w,g,1,!0,S),M=C.attributes.uv;for(let z=0;z<M.count;z++)M.setXY(z,M.getX(z)*(2*Math.PI*m/160),M.getY(z)*(w/160));C.translate(x,b+w/2,y);const _=new Io(m,g,0);_.rotateX(-Math.PI/2),_.translate(x,A,y);const k=d.mat in e&&e[d.mat].top?d.mat:"block";c.has(k)||(c.set(k,[]),l.set(k,[])),c.get(k).push(_),l.get(k).push(C)}else if(d.cap)o(d.mat in e?d.mat:"block").add(d.min,d.max);else for(const g of tr(v))a(g.normal[1]>.7?d.mat==="finish"?"finish":"floor":"wall").addPoly(g.verts,g.normal)}for(const d of t.solids||[]){const p=Ro(d.min,d.max,{kind:"solid",material:d.mat});s.world.add(p),i.brushes.push(p),a(d.mat in e?d.mat:"wall").addBox(d.min,d.max)}for(const d of t.decor||[])a(d.mat in e?d.mat:"trim").addBox(d.min,d.max);for(const d of t.ramps||[]){const p=Wc(d.pts,{kind:"solid",material:"ramp",rideDist:d.rideDist});s.world.add(p),i.brushes.push(p);for(const C of tr(p))a("ramp").addPoly(C.verts,C.normal);const v=d.pts.T0,g=d.pts.T1,m=g[0]-v[0],x=g[2]-v[2],y=Math.hypot(m,x)||1,b=-x/y*5,A=m/y*5,w=a("rampEdge"),S=[[v[0]-b,v[1]+1.5,v[2]-A],[v[0]+b,v[1]+1.5,v[2]+A],[g[0]+b,g[1]+1.5,g[2]+A],[g[0]-b,g[1]+1.5,g[2]-A]];w.addPoly(S,[0,1,0]),w.addPoly(S.slice().reverse(),[0,1,0])}for(const[d,p]of n){const v=p.geometry();if(!v)continue;const g=e[d]&&e[d].isMaterial?e[d]:e.wall,m=new pt(v,g),x=d==="trim"||d==="lamp"||d==="panel"||d==="rampEdge";m.castShadow=!x&&d!=="ceiling",m.receiveShadow=!x,m.matrixAutoUpdate=!1,s.group.add(m),i.meshes.push(m),i.geos.push(v)}for(const[d,p]of r){const v=e[d]&&e[d].top?e[d]:e.block;for(const[g,m]of[[p.top,v.top],[p.side,v.side]]){const x=md.geo(g);if(!x)continue;const y=new pt(x,m);y.castShadow=!0,y.receiveShadow=!0,y.matrixAutoUpdate=!1,s.group.add(y),i.meshes.push(y),i.geos.push(x)}}for(const[d,p]of c){const v=e[d]&&e[d].top?e[d]:e.block;for(const[g,m]of[[p,v.top],[l.get(d),v.side]]){const x=ur(g);g.forEach(b=>b.dispose());const y=new pt(x,m);y.castShadow=!0,y.receiveShadow=!0,y.matrixAutoUpdate=!1,s.group.add(y),i.meshes.push(y),i.geos.push(x)}}i.instanced=c2(s,t.props,s.quality);for(const d of t.liquids||[]){const p=d.max[0]-d.min[0],v=d.max[2]-d.min[2],g=new Ci(p,v);g.rotateX(-Math.PI/2);const m=g.attributes.uv,x=g.attributes.position;for(let b=0;b<m.count;b++)m.setXY(b,(x.getX(b)+(d.min[0]+d.max[0])/2)/512,(x.getZ(b)+(d.min[2]+d.max[2])/2)/512);const y=new pt(g,s.liquidMaterial(d.type));y.position.set((d.min[0]+d.max[0])/2,d.min[1],(d.min[2]+d.max[2])/2),y.receiveShadow=!0,s.group.add(y),i.meshes.push(y),i.geos.push(g)}const h=la(),u=e.style;for(const d of t.lamps||[]){const p=new yo(new rr({map:h,color:new nt(u.lamp),transparent:!0,opacity:.55,blending:ti,depthWrite:!1}));p.scale.setScalar(110),p.position.set(d.pos[0]+d.normal[0]*10,d.pos[1],d.pos[2]+d.normal[2]*10),s.group.add(p),i.meshes.push(p),i.sprites.push(p.material)}for(const d of t.signs||[]){const p=d.gold?"#ffe28a":d.big?u.trim:"#ffffff",v=ep(d.text,p,d.gold?"#ffb020":u.trim,1024,256),g=new ei({map:v,transparent:!0,depthWrite:!1,color:new nt(d.big?1.3:1.6,d.big?1.3:1.6,d.big?1.3:1.6),opacity:d.big?.75:1}),m=d.size*.25,x=new pt(new Ci(d.size,d.big?d.size*.25:m),g);d.big&&(x.geometry.dispose(),x.geometry=new Ci(d.size*1.6,d.size*.4)),x.position.set(d.pos[0]+d.normal[0]*1.5,d.pos[1],d.pos[2]+d.normal[2]*1.5),x.lookAt(x.position.x+d.normal[0],x.position.y,x.position.z+d.normal[2]),s.group.add(x),i.meshes.push(x),i.geos.push(x.geometry),i.sprites.push(g)}for(const d of t.arrows||[]){const p=new ei({map:a2("#ffffff"),color:new nt(u.trim).multiplyScalar(1.6),transparent:!0,depthWrite:!1}),v=new pt(new Ci(d.size,d.size),p);v.rotation.x=-Math.PI/2,v.rotation.z=Math.atan2(-d.dir[0],-d.dir[2]),v.position.set(d.pos[0],d.pos[1],d.pos[2]),s.group.add(v),i.meshes.push(v),i.geos.push(v.geometry),i.sprites.push(p)}const f=new ee({color:9081756,metalness:.9,roughness:.35});i.sprites.push(f);for(const d of t.ladders||[]){const p=[],v=Math.abs(d.normal[0])>.5?"z":"x",g=[(d.min[0]+d.max[0])/2,0,(d.min[2]+d.max[2])/2],m=v==="x"?(d.max[0]-d.min[0])/2:(d.max[2]-d.min[2])/2,x=d.max[1]-d.min[1];for(const A of[-1,1]){const w=new oe(5,x+24,5);w.translate(g[0]+(v==="x"?A*m*.8:0),d.min[1]+x/2,g[2]+(v==="z"?A*m*.8:0)),p.push(w)}for(let A=12;A<x;A+=18){const w=new oe(v==="x"?m*1.6:3,3,v==="z"?m*1.6:3);w.translate(g[0],d.min[1]+A,g[2]),p.push(w)}const y=ur(p);p.forEach(A=>A.dispose());const b=new pt(y,f);b.castShadow=!0,s.group.add(b),i.meshes.push(b),i.geos.push(y)}return i}function Nl(s,t){for(const e of t.instanced||[])e.removeFromParent(),e.dispose();for(const e of t.meshes)e.removeFromParent();for(const e of t.geos)e.dispose();for(const e of t.sprites)e.dispose();for(const e of t.brushes)s.world.remove(e);for(const e of t.fragiles){e.mesh.removeFromParent();const i=s.fragiles.indexOf(e);i>=0&&s.fragiles.splice(i,1)}}const Ao=1/256,f2=Wc;class p2{constructor(){this.pos=[],this.nrm=[],this.uv=[]}addPoly(t,e){let i;if(Math.abs(e[1])>.9)i=[1,0,0];else{i=Ys([0,1,0],e);const a=Math.hypot(...i);i=i.map(r=>r/a)}const n=Ys(e,i);for(let a=1;a<t.length-1;a++)for(const r of[t[0],t[a],t[a+1]])this.pos.push(r[0],r[1],r[2]),this.nrm.push(e[0],e[1],e[2]),this.uv.push(As(r,i)*Ao,As(r,n)*Ao)}geometry(){if(!this.pos.length)return null;const t=new ve;return t.setAttribute("position",new Wt(this.pos,3)),t.setAttribute("normal",new Wt(this.nrm,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.computeBoundingSphere(),t}}const zl=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,m2=`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 2.2);
  float lines = 0.55 + 0.45 * sin(vUv.y * 60.0 - uTime * 5.0);
  float edge = smoothstep(0.0, 0.04, vUv.y) ;
  gl_FragColor = vec4(uColor, a * lines * uAlpha * edge + pow(1.0 - vUv.y, 30.0) * 0.6 * uAlpha);
}
`,vd=`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 1.5) * (0.5 + 0.5 * sin(vUv.y * 30.0 - uTime * 3.0));
  float side = 1.0 - abs(vUv.x - 0.5) * 2.0;
  gl_FragColor = vec4(uColor, a * uAlpha * 0.5 * (0.4 + 0.6 * side));
}
`;class g2{constructor(t,e,i){this.game=t,this.data=e,this.quality=i,this.theme=_n[e.theme],this.group=new ce,this.world=new Ld,this.fragiles=[],this.animated=[],this.curtainMats=[],this.coreState=[],this.time=0,this.disposables=[],this.build()}build(){const t=this.data,e=this.theme,i=t.theme,n={top:Zi(i,"top",e.top),side:Zi(i,"side",e.side),special:Zi(i,"special",e.special),start:Zi(i,"special",e.special),finish:Zi(i,"finishTop",e.special,{tint:"#ffe2a8"}),fragileTop:Zi(i,"top",e.top,{tint:"#ff8f7a",emissive:"#ff2a00",emissiveIntensity:.25}),ice:Zi(i,"iceTop",{tex:"ice",rough:.08,metal:.15}),ramp:Zi(i,"rampSide",e.side.tex==="metal"?e.side:{...e.top})};if(n.fragileTop.emissiveMap==null&&!n.fragileTop.emissive&&(n.fragileTop.emissive=new nt("#ff2a00")),this.mats=n,t.arch)this.archMats=d2(t.style),this.archPart=gd(this,t,this.archMats),this.mats.fragileTop=this.archMats.fragile.top;else{const a=this._buildGeometry(t.blocks,t.ramps);this.staticMeshes=a.meshes,this.disposables.push(...a.geos)}this._buildZones(),this._buildBoosters(),this._buildCoins(),this._buildCores(),this._buildTargets(),t.arch||this._buildFailPlane(),(!t.arch||!this.archMats.style.roof)&&this._buildDecor(),this._buildParticles()}liquidMaterial(t){if(this._liquids=this._liquids||{},this._liquids[t])return this._liquids[t];let e;switch(t){case"lava":{const i=No("lava");cd(),e=new ee({map:i.map,normalMap:i.normalMap,emissiveMap:i.map,emissive:16777215,emissiveIntensity:1.5,roughness:.85});break}case"toxic":{const i=hd();e=new ee({map:i.map,normalMap:i.normalMap,emissiveMap:i.emissiveMap,emissive:16777215,emissiveIntensity:1.3,roughness:.25});break}case"void":{const i=ud("void",this.theme.failColor||"#b04cff");e=new ee({map:i.map,emissiveMap:i.emissiveMap,emissive:16777215,emissiveIntensity:1.6,roughness:.4,metalness:.6});break}case"water":default:{const i=dd("water","#1d6f9a");e=new ee({color:new nt("#1a5f86"),normalMap:i.normalMap,normalScale:new j(.7,.7),roughness:.05,metalness:.4,envMapIntensity:1.6,transparent:!0,opacity:.92})}}return this._liquids[t]=e,this.liquidMats=this.liquidMats||[],this.liquidMats.push({mat:e,type:t}),this.disposables.push(e),e}_buildGeometry(t,e){const i=this.mats,n=this.theme,a=new Map,r=l=>(a.has(l)||a.set(l,new p2),a.get(l)),o=[],c={meshes:[],brushes:[],geos:[],fragiles:[]};for(const l of t){const h=l.kind,u=Ro(l.min,l.max,{kind:h,material:l.mat,data:l.data||null});l.brush=u,this.world.add(u),c.brushes.push(u);const f=l.mat==="fragile"?"fragileTop":l.mat==="ice"?"ice":l.mat||"top";if(h==="fragile"){c.fragiles.push(this._buildFragile(l,u,i.fragileTop,i.side));continue}const d=tr(u);for(const g of d){const m=g.normal[1]>.7;r(m?f:"side").addPoly(g.verts,g.normal)}const p=l.max[1]-l.min[1],v=new oe(l.max[0]-l.min[0]+1.2,Math.min(5,p*.2),l.max[2]-l.min[2]+1.2);v.translate((l.min[0]+l.max[0])/2,l.max[1]-6,(l.min[2]+l.max[2])/2),o.push(v)}for(const l of e||[]){const h=f2(l.pts,{kind:"solid",material:"ramp"});this.world.add(h),c.brushes.push(h);for(const g of tr(h))r(g.normal[1]>.7?"top":"ramp").addPoly(g.verts,g.normal);const u=new P(...l.pts.T0),f=new P(...l.pts.T1),d=u.distanceTo(f),p=new oe(6,6,d),v=new de().lookAt(u,f,new P(0,1,0));p.applyMatrix4(v),p.translate((u.x+f.x)/2,(u.y+f.y)/2+1,(u.z+f.z)/2),o.push(p)}for(const[l,h]of a){const u=h.geometry();if(!u)continue;const f=new pt(u,i[l]||i.top);f.castShadow=!0,f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.updateMatrix(),this.group.add(f),c.meshes.push(f),c.geos.push(u)}if(o.length){const l=ur(o,!1);o.forEach(u=>u.dispose());const h=new pt(l,Ji(n.trim,n.trimIntensity));h.matrixAutoUpdate=!1,this.group.add(h),c.meshes.push(h),c.geos.push(l)}return c}appendChunk(t,e){const i=this._buildGeometry(t,[]),n=e.map(a=>({p:a,taken:!1}));return this.coinList.push(...n),{built:i,coinObjs:n}}appendArchChunk(t,e){const i=gd(this,t,this.archMats);this.fragiles.push(...i.fragiles.filter(a=>!this.fragiles.includes(a)));const n=e.map(a=>({p:a,taken:!1}));return this.coinList.push(...n),this.archChunks=this.archChunks||[],this.archChunks.push(i),{built:i,coinObjs:n}}removeArchChunk(t){Nl(this,t.built),this.archChunks&&(this.archChunks=this.archChunks.filter(i=>i!==t.built));const e=new Set(t.coinObjs);this.coinList=this.coinList.filter(i=>!e.has(i))}removeChunk(t){for(const i of t.built.meshes)i.removeFromParent();for(const i of t.built.geos)i.dispose();for(const i of t.built.brushes)this.world.remove(i);for(const i of t.built.fragiles){i.mesh.removeFromParent();const n=this.fragiles.indexOf(i);n>=0&&this.fragiles.splice(n,1)}const e=new Set(t.coinObjs);this.coinList=this.coinList.filter(i=>!e.has(i))}_buildFragile(t,e,i,n,a=!1){const r=t.max[0]-t.min[0],o=t.max[1]-t.min[1],c=t.max[2]-t.min[2],l=new oe(r,o,c),h=l.attributes.uv;for(let p=0;p<(a?0:h.count);p++){const v=Math.floor(p/4),g=v<2?c:r,m=v===2||v===3?c:o;h.setXY(p,h.getX(p)*g*Ao,h.getY(p)*m*Ao)}const u=new pt(l,[n,n,i,n,n,n]);u.position.set((t.min[0]+t.max[0])/2,(t.min[1]+t.max[1])/2,(t.min[2]+t.max[2])/2),u.castShadow=!0,u.receiveShadow=!0;const f=new Ef(new Yx(l),new Tf({color:16734762,transparent:!0,opacity:.8}));u.add(f),this.group.add(u),this.disposables.push(l,f.geometry,f.material);const d={brush:e,mesh:u,home:u.position.clone(),state:"idle",t:0};return this.fragiles.push(d),d}touchFragile(t){const e=this.fragiles.find(i=>i.brush===t);e&&e.state==="idle"&&(e.state="shaking",e.t=0)}resetFragiles(){this.game&&(this.game.shadowKey="");for(const t of this.fragiles)t.state="idle",t.t=0,t.brush.active=!0,t.mesh.visible=!0,t.mesh.position.copy(t.home),t.mesh.rotation.set(0,0,0)}_curtain(t,e,i=80){const n=new Ie({vertexShader:zl,fragmentShader:m2,uniforms:{uColor:{value:new nt(e)},uTime:{value:0},uAlpha:{value:.32}},transparent:!0,depthWrite:!1,side:mi,blending:ti});this.curtainMats.push(n);const[a,r,o]=t.min,[c,,l]=t.max,h=[],u=(p,v,g,m)=>{const x=new Ci(p,i);x.rotateY(m),x.translate(v,r+i/2+.5,g),h.push(x)};u(c-a,(a+c)/2,o+1,0),u(c-a,(a+c)/2,l-1,0),u(l-o,a+1,(o+l)/2,Math.PI/2),u(l-o,c-1,(o+l)/2,Math.PI/2);const f=ur(h);h.forEach(p=>p.dispose());const d=new pt(f,n);return d.renderOrder=5,this.group.add(d),this.disposables.push(f,n),{mesh:d,mat:n}}_gate(t,e,i,n){const a=(t.min[0]+t.max[0])/2,r=(t.min[2]+t.max[2])/2,o=t.min[1],c=Math.min(t.max[0]-t.min[0],t.max[2]-t.min[2])*.92,l=new ce,h=this.mats.side,u=Ji(i,1.7),f=230;for(const m of[-1,1]){const x=new pt(new oe(22,f,22),h);x.position.set(m*c/2,f/2,0),x.castShadow=!0,l.add(x);const y=new pt(new oe(5,f*.85,2),u);y.position.set(m*c/2,f/2,11.5),l.add(y);const b=y.clone();b.position.z=-11.5,l.add(b)}const d=new pt(new oe(c+30,46,26),h);d.position.set(0,f,0),d.castShadow=!0,l.add(d);const p=ep(e,"#ffffff",i),v=new ei({map:p,transparent:!0,depthWrite:!1,color:new nt(1.6,1.6,1.6)});for(const m of[1,-1]){const x=new pt(new Ci(c*.8,c*.2),v);x.position.set(0,f+60,m*2),m<0&&(x.rotation.y=Math.PI),l.add(x)}const g=new pt(new oe(c+32,4,27),u);return g.position.set(0,f-25,0),l.add(g),l.position.set(a,o,r),l.rotation.y=n,this.group.add(l),this.disposables.push(v),l}_buildZones(){const t=this.data;if(t.zones.start){this.startCurtain=this._curtain(t.zones.start,"#3dff8b");const i=t.zones.start,n=t.spawn.yaw,a=-Math.sin(n),r=-Math.cos(n),o=(i.max[0]-i.min[0])/2,c={min:[i.min[0]+a*o,i.min[1],i.min[2]+r*o],max:[i.max[0]+a*o,i.max[1],i.max[2]+r*o]};t.arch||this._gate(c,"START","#3dff8b",n)}if(t.zones.end){this.endCurtain=this._curtain(t.zones.end,"#ffcc33",150),t.arch||this._gate(t.zones.end,"FINISH","#ffcc33",0);const i=t.zones.end,n=new pt(new fh(26,7,96,12),new ee({color:16765773,metalness:1,roughness:.2,emissive:10053120,emissiveIntensity:.6}));n.position.set((i.min[0]+i.max[0])/2,i.min[1]+130,(i.min[2]+i.max[2])/2),this.group.add(n),this.animated.push(a=>{n.rotation.y=a*1.2,n.position.y=i.min[1]+130+Math.sin(a*2)*8}),this.disposables.push(n.geometry,n.material)}this.cpVisuals=[];const e=new bi(70,4,12,64);this.disposables.push(e);for(const i of t.checkpoints){if(i.index===0){this.cpVisuals.push(null);continue}const n=this._curtain(i,"#36c6ff",90),a=(i.min[0]+i.max[0])/2,r=(i.min[2]+i.max[2])/2,o=Ji("#36c6ff",2.5).clone(),c=new pt(e,o);c.position.set(a,i.min[1]+110,r);const l=new pt(e,o);l.scale.setScalar(.7),c.add(l),this.group.add(c);const h=new Ie({vertexShader:zl,fragmentShader:vd,uniforms:{uColor:{value:new nt("#36c6ff")},uTime:{value:0},uAlpha:{value:1}},transparent:!0,depthWrite:!1,blending:ti,side:mi}),u=new pt(new te(60,60,t.arch?240:600,24,1,!0),h);u.geometry.translate(0,t.arch?120:300,0),u.position.set(a,i.min[1],r),this.group.add(u),this.curtainMats.push(h),this.disposables.push(o,h,u.geometry);const f={ring:c,ring2:l,ringMat:o,beamMat:h,curtain:n,reached:!1};this.cpVisuals.push(f),this.animated.push(d=>{c.rotation.y=d*.9,c.rotation.x=Math.sin(d*.7)*.3+Math.PI/2*0,l.rotation.x=d*1.7,c.position.y=i.min[1]+110+Math.sin(d*1.5+a)*6})}}markCheckpoint(t){const e=this.cpVisuals[t];if(!e||e.reached)return;e.reached=!0;const i=new nt("#3dff8b");e.ringMat.color.copy(i).multiplyScalar(2.5),e.beamMat.uniforms.uColor.value.copy(i),e.curtain.mat.uniforms.uColor.value.copy(i)}resetCheckpoints(){for(const t of this.cpVisuals){if(!t)continue;t.reached=!1;const e=new nt("#36c6ff");t.ringMat.color.copy(e).multiplyScalar(2.5),t.beamMat.uniforms.uColor.value.copy(e),t.curtain.mat.uniforms.uColor.value.copy(e)}}_buildBoosters(){const t=this.data,e=fd("#00ffd0"),i=fd("#ffb020");this.boosterMats=[];for(const n of t.boosters){const a=e.clone();a.needsUpdate=!0,a.wrapS=a.wrapT=Yi,a.repeat.set(1,1.5);const r=new ei({map:a,transparent:!0,blending:ti,depthWrite:!1,color:new nt(2,2,2)}),o=n.max[0]-n.min[0],c=new pt(new Ci(o,o),r);c.rotation.x=-Math.PI/2,c.rotation.z=Math.atan2(n.dir[0],n.dir[2])+Math.PI,c.position.set(n.pos[0],n.pos[1]+.8,n.pos[2]),this.group.add(c),this.boosterMats.push(a),this.disposables.push(a,r,c.geometry)}this.padVisuals=[];for(const n of t.pads){const a=new ce,r=new pt(new te(64,72,10,32),new ee({color:2239027,metalness:.9,roughness:.3}));r.position.y=5,a.add(r);const o=Ji("#ffb020",3),c=new pt(new bi(52,4,8,40),o);c.rotation.x=Math.PI/2,c.position.y=11,a.add(c);const l=new pt(new Io(48,32),new ei({map:i,transparent:!0,blending:ti,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=10.5,a.add(l);const h=new Ie({vertexShader:zl,fragmentShader:vd,uniforms:{uColor:{value:new nt("#ffb020")},uTime:{value:0},uAlpha:{value:1}},transparent:!0,depthWrite:!1,blending:ti,side:mi});this.curtainMats.push(h);const u=new pt(new te(50,50,260,24,1,!0),h);u.position.y=140,a.add(u),a.position.set(n.pos[0],n.pos[1],n.pos[2]),this.group.add(a),this.padVisuals.push({ring:c,g:a}),this.disposables.push(r.geometry,r.material,c.geometry,l.geometry,l.material,u.geometry,h),this.animated.push(f=>{c.scale.setScalar(1+Math.sin(f*6)*.06),l.rotation.z=f})}}_buildCoins(){const t=this.data,e=new te(11,11,3,24);e.rotateX(Math.PI/2);const i=new ee({color:16762941,metalness:1,roughness:.22,emissive:16751104,emissiveIntensity:.55});this.coinList=t.coins.map(n=>({p:n,taken:!1})),this.coinCap=t.endless?400:Math.max(1,t.coins.length),this.coinMesh=new Ic(e,i,this.coinCap),this.coinMesh.count=Math.min(this.coinCap,this.coinList.length),this.coinMesh.frustumCulled=!1,this.group.add(this.coinMesh),this.disposables.push(e,i),this._dummy=new Pe,this.updateCoins(0)}updateCoins(t){const e=this._dummy,i=Math.min(this.coinCap,this.coinList.length);this.coinMesh.count=i;for(let n=0;n<i;n++){const a=this.coinList[n],r=a.p;a.taken?e.scale.setScalar(1e-4):e.scale.setScalar(1),e.position.set(r[0],r[1]+Math.sin(t*2.5+n)*4,r[2]),e.rotation.set(0,t*2.4+n*.7,0),e.updateMatrix(),this.coinMesh.setMatrixAt(n,e.matrix)}this.coinMesh.instanceMatrix.needsUpdate=!0}resetCoins(){for(const t of this.coinList)t.taken=!1}_buildCores(){const t=this.data;this.cores=[];const e=new Ii(16,0),i=new Ii(24,1),n=new bi(30,1.6,6,48);this.disposables.push(e,i,n);const a=la();t.cores.forEach((r,o)=>{const c=new ce,l=new pt(e,new ee({color:12946431,emissive:10502399,emissiveIntensity:2.2,metalness:.3,roughness:.2,flatShading:!0})),h=new pt(i,new ei({color:14264575,wireframe:!0,transparent:!0,opacity:.45})),u=new pt(n,Ji("#c77dff",2.2)),f=new pt(n,Ji("#7df9ff",2.2));f.scale.setScalar(1.25);const d=new yo(new rr({map:a,color:11758591,transparent:!0,blending:ti,depthWrite:!1,opacity:.8}));d.scale.setScalar(150),c.add(l,h,u,f,d),c.position.set(r[0],r[1],r[2]),this.group.add(c),this.cores.push({g:c,core:l,shell:h,r1:u,r2:f,pos:r,collected:!1,i:o}),this.disposables.push(l.material,h.material,d.material)})}_buildTargets(){this.targets=[];const t=this.data.targets||[];if(!t.length)return;const e=new Za(13,0);e.scale(1,1.7,1);const i=new Za(6,0),n=new bi(24,1.4,6,40);this.disposables.push(e,i,n);const a=la(),r=["#36e2ff","#ff3df0","#ffcc33"];t.forEach((o,c)=>{const l=new nt(r[c%r.length]),h=new ce,u=new pt(e,new ee({color:l,emissive:l,emissiveIntensity:.7,metalness:.3,roughness:.1,flatShading:!0,transparent:!0,opacity:.88})),f=new pt(i,new ei({color:l.clone().multiplyScalar(3)})),d=new pt(n,new ei({color:l.clone().multiplyScalar(2),transparent:!0,opacity:.8}));d.rotation.x=Math.PI/2;const p=new yo(new rr({map:a,color:l,transparent:!0,blending:ti,depthWrite:!1,opacity:.6}));p.scale.setScalar(90),h.add(u,f,d,p),h.position.set(o[0],o[1],o[2]),this.group.add(h),this.disposables.push(u.material,f.material,d.material,p.material),this.targets.push({pos:o,g:h,ring:d,shell:u,color:l,broken:!1,i:c})})}resetTargets(){for(const t of this.targets||[])t.broken=!1,t.g.visible=!0}setCoreCollected(t,e){const i=this.cores[t];i&&(i.collected=e,i.g.visible=!e)}_buildFailPlane(){const t=this.data,e=this.theme,i=t.bounds,n=(i.min[0]+i.max[0])/2,a=(i.min[2]+i.max[2])/2,r=Math.max(i.max[0]-i.min[0],i.max[2]-i.min[2])+3e4;let o;const c=new Ci(r,r);c.rotateX(-Math.PI/2);const l=r/1024,h=f=>{f&&f.repeat.set(l,l)};switch(e.fail){case"lava":{const f=cd();o=new ee({map:f.map,normalMap:f.normalMap,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:2.2,roughness:.9});break}case"water":{const f=dd("water",e.failColor);o=new ee({color:new nt(e.failColor),normalMap:f.normalMap,normalScale:new j(.6,.6),roughness:.06,metalness:.35,envMapIntensity:1.4});break}case"void":{const f=ud("void",e.failColor);o=new ee({map:f.map,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:1.6,roughness:.4,metalness:.6});break}case"toxic":{const f=hd();o=new ee({map:f.map,normalMap:f.normalMap,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:1.4,roughness:.25});break}case"sand":{const f=jf("quicksand","#a8743f");o=new ee({map:f.map,normalMap:f.normalMap,roughness:1});break}case"clouds":default:o=new ei({color:16777215,transparent:!0,opacity:0,depthWrite:!1})}[o.map,o.normalMap,o.emissiveMap].forEach(h),this.failMat=o;const u=new pt(c,o);u.position.set(n,t.failY,a),u.receiveShadow=e.fail!=="lava"&&e.fail!=="void",this.group.add(u),this.failPlane=u,this.disposables.push(c,o)}_buildDecor(){const t=this.data,e=this.theme,i=new Zs((t.def&&t.def.seed||1)*31+7),n=t.path;if(!n.length)return;const a=this.quality,r=a==="low"?16:a==="medium"?28:40,o=[];let c=0;for(;o.length<r&&c<r*20;){c++;const d=n[i.int(0,n.length-1)],p=i.float(0,Math.PI*2),v=i.float(1700,6500),g=d[0]+Math.cos(p)*v,m=d[2]+Math.sin(p)*v;let x=!0;for(let y=0;y<n.length;y+=1){const b=n[y];if((b[0]-g)**2+(b[2]-m)**2<1400*1400){x=!1;break}}x&&o.push([g,d[1],m,i.next(),i.next()])}const l=t.failY,h=new Pe,u=(d,p,v,g,m=!1)=>{if(!v.length)return null;const x=new Ic(d,p,v.length);return v.forEach((y,b)=>{g(h,y,b),h.updateMatrix(),x.setMatrixAt(b,h.matrix)}),x.instanceMatrix.needsUpdate=!0,x.castShadow=m,x.receiveShadow=!0,this.group.add(x),this.disposables.push(d),x},f=this.mats.side;switch(this.mats.top,e.decor){case"pillars":{const d=new oe(1,1,1);u(d,f,o,(v,g)=>{const m=180+g[3]*420,x=900+g[4]*2600;v.position.set(g[0],l-200+x/2+g[1]*.3,g[2]),v.scale.set(m,x,m*(.6+g[4]*.8)),v.rotation.set(0,g[3]*3,0)});const p=new oe(1,1,1);u(p,Ji(e.trim,e.trimIntensity),o.filter((v,g)=>g%3===0),(v,g)=>{const m=180+g[3]*420,x=900+g[4]*2600;v.position.set(g[0],l-200+x*.82+g[1]*.3,g[2]),v.scale.set(m+6,14,m*(.6+g[4]*.8)+6),v.rotation.set(0,g[3]*3,0)});break}case"city":{const d=v2(e.accent,e.trim),p=new ee({color:1382442,metalness:.7,roughness:.35,emissiveMap:d,emissive:16777215,emissiveIntensity:1.1,map:d});d.repeat.set(1,2);const v=new oe(1,1,1);u(v,p,o,(m,x)=>{const y=260+x[3]*520,b=1400+x[4]*4200;m.position.set(x[0],l-400+b/2,x[2]),m.scale.set(y,b,y),m.rotation.set(0,0,0)}),this.disposables.push(p,d);const g=new Ps(18,8,6);u(g,Ji("#ff2050",4),o.filter((m,x)=>x%2===0),(m,x)=>{const y=1400+x[4]*4200;m.position.set(x[0],l-400+y+30,x[2]),m.scale.setScalar(1)});break}case"mesas":{const d=new te(.75,1,1,9,3);io(d,i,.08),u(d,f,o,(p,v)=>{const g=500+v[3]*1200,m=500+v[4]*1500;p.position.set(v[0],l-100+m/2,v[2]),p.scale.set(g,m,g*(.7+v[3]*.5)),p.rotation.set(0,v[4]*6,0)});break}case"crystals":{const d=new Za(1,0);d.scale(.35,1,.35);const p=new ee({color:10479871,metalness:.1,roughness:.05,emissive:2789375,emissiveIntensity:.35,transparent:!0,opacity:.85,envMapIntensity:2});u(d,p,o,(v,g)=>{const m=500+g[4]*1900;v.position.set(g[0],l+m*.3,g[2]),v.scale.set(m*.9,m,m*.9),v.rotation.set((g[3]-.5)*.5,g[4]*6,(g[4]-.5)*.5)}),this.disposables.push(p);break}case"spires":{const d=new ss(1,1,7,4);io(d,i,.06),u(d,f,o,(p,v)=>{const g=900+v[4]*2800,m=160+v[3]*360;p.position.set(v[0],l+g/2-60,v[2]),p.scale.set(m,g,m),p.rotation.set((v[3]-.5)*.2,v[4]*6,0)});break}case"islands":{const d=new ss(1,1,9,3);d.rotateX(Math.PI),io(d,i,.1);const p=tp("grass","#6fae46"),v=new ee({map:p.map,normalMap:p.normalMap,roughness:.95}),g=new te(1,1,1,9),m=Zi("temple","rock",{tex:"concrete",base:"#9b8f80",rough:.95}),x=(y,b,A=0,w=1)=>{const S=250+b[3]*700,C=b[1]-300+(b[4]-.5)*900;y.position.set(b[0],C+A*S,b[2]),y.scale.set(S,S*(w===1?1.4:.08),S),y.rotation.set(0,b[3]*6,0)};u(d,m,o,(y,b)=>x(y,b,-.7)),u(g,v,o,(y,b)=>x(y,b,0,0)),this.disposables.push(v);break}case"tanks":{const d=new te(1,1,1,24),p=new ee({color:8029068,metalness:.85,roughness:.35});u(d,p,o,(m,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;m.position.set(x[0],l+b/2-50,x[2]),m.scale.set(y,b,y)});const v=new Ps(1,24,12,0,Math.PI*2,0,Math.PI/2);u(v,p,o,(m,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;m.position.set(x[0],l+b-50,x[2]),m.scale.set(y,y*.5,y)});const g=new te(1.02,1.02,1,24,1,!0);u(g,Ji(e.trim,2),o,(m,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;m.position.set(x[0],l+b*.7,x[2]),m.scale.set(y,24,y)}),this.disposables.push(p);break}case"asteroids":{const d=new Ii(1,1);io(d,i,.25),d.computeVertexNormals();const p=Zi("orbit","rock",{tex:"concrete",base:"#6b6670",rough:.95});u(d,p,o,(x,y)=>{const b=80+y[3]*600;x.position.set(y[0],y[1]+(y[4]-.5)*2400,y[2]),x.scale.set(b,b*(.6+y[4]*.6),b),x.rotation.set(y[3]*6,y[4]*6,0)});const v=new pt(new bi(2600,120,16,96),new ee({color:13159636,metalness:.9,roughness:.3})),g=t.bounds;v.position.set((g.min[0]+g.max[0])/2+6e3,1500,(g.min[2]+g.max[2])/2-5e3),v.rotation.set(1.1,.3,0),this.group.add(v);const m=new pt(new bi(2600,30,8,96),Ji("#4cc9ff",3));v.add(m),m.position.z=120,this.animated.push(x=>{v.rotation.z=x*.02}),this.disposables.push(v.geometry,v.material,m.geometry);break}}}_buildParticles(){const t=this.theme.particles;if(t==="none")return;const e=this.quality,i=e==="low"?150:e==="medium"?350:600,n=new ve,a=new Float32Array(i*3),r=new Float32Array(i);for(let h=0;h<i;h++)a[h*3]=(Math.random()-.5)*2400,a[h*3+1]=(Math.random()-.5)*1400,a[h*3+2]=(Math.random()-.5)*2400,r[h]=Math.random();n.setAttribute("position",new be(a,3));const o={snow:{color:16777215,size:7,add:!1,vy:-60,sway:30,opacity:.9},embers:{color:16742954,size:6,add:!0,vy:70,sway:40,opacity:1},dust:{color:16773328,size:4,add:!0,vy:4,sway:12,opacity:.4},sparks:{color:8058879,size:5,add:!0,vy:30,sway:10,opacity:.8},spores:{color:11206502,size:6,add:!0,vy:10,sway:25,opacity:.7},petals:{color:16765160,size:8,add:!1,vy:-30,sway:60,opacity:.9}}[t]||{color:16777215,size:4,add:!0,vy:0,sway:10,opacity:.5},c=new Af({color:o.color,size:o.size,map:la(),transparent:!0,opacity:o.opacity,depthWrite:!1,blending:o.add?ti:yn,sizeAttenuation:!0}),l=new oh(n,c);l.frustumCulled=!1,this.group.add(l),this.particles={pts:l,pos:a,seed:r,cfg:o,N:i},this.disposables.push(n,c)}updateParticles(t,e){const i=this.particles;if(!i)return;const{pos:n,seed:a,cfg:r,N:o}=i,c=e.x,l=e.y,h=e.z,u=this.time;for(let f=0;f<o;f++){const d=f*3;n[d+1]+=r.vy*t*(.6+a[f]*.8),n[d]+=Math.sin(u*.7+a[f]*20)*r.sway*t,n[d+2]+=Math.cos(u*.6+a[f]*17)*r.sway*t;let p=n[d]-c,v=n[d+1]-l,g=n[d+2]-h;p>1200?n[d]-=2400:p<-1200&&(n[d]+=2400),v>700?n[d+1]-=1400:v<-700&&(n[d+1]+=1400),g>1200?n[d+2]-=2400:g<-1200&&(n[d+2]+=2400)}i.pts.geometry.attributes.position.needsUpdate=!0}update(t,e){this.time+=t;const i=this.time;for(const n of this.animated)n(i);for(const n of this.curtainMats)n.uniforms.uTime.value=i;this.updateCoins(i);for(const n of this.targets||[])n.broken||(n.g.rotation.y=i*1.4+n.i,n.ring.rotation.y=i*2.2,n.ring.rotation.x=Math.PI/2+Math.sin(i*1.3+n.i)*.4,n.g.position.y=n.pos[1]+Math.sin(i*2+n.i)*5);for(const n of this.cores)n.collected||(n.core.rotation.y=i*1.5,n.core.rotation.x=i*.7,n.shell.rotation.y=-i*.6,n.r1.rotation.x=i*2,n.r1.rotation.y=i*.5,n.r2.rotation.y=i*1.6,n.r2.rotation.z=i*.8,n.g.position.y=n.pos[1]+Math.sin(i*2+n.i)*6);if(this.boosterMats)for(const n of this.boosterMats)n.offset.y=-i*1.6;if(this.liquidMats)for(const{mat:n,type:a}of this.liquidMats){const r=a==="lava"?.006:a==="water"?.012:a==="toxic"?.008:0;n.map&&n.map.offset.set(i*r,i*r*.7),n.normalMap&&n.normalMap.offset.set(-i*r*.8,i*r),n.emissiveMap&&n.emissiveMap.offset.set(i*r,i*r*.7),(a==="lava"||a==="toxic")&&(n.emissiveIntensity=1.3+Math.sin(i*1.4)*.3)}if(this.failMat){const n=this.theme.fail,a=n==="lava"?.004:n==="water"?.01:n==="toxic"?.006:0;this.failMat.map&&this.failMat.map.offset.set(i*a,i*a*.6),this.failMat.normalMap&&this.failMat.normalMap.offset.set(-i*a*.7,i*a),this.failMat.emissiveMap&&this.failMat.emissiveMap.offset.set(i*a,i*a*.6),(n==="lava"||n==="toxic")&&(this.failMat.emissiveIntensity=1.8+Math.sin(i*1.3)*.4)}for(const n of this.fragiles)n.state==="shaking"?(n.t+=t,n.mesh.position.set(n.home.x+(Math.random()-.5)*3,n.home.y+(Math.random()-.5)*2,n.home.z+(Math.random()-.5)*3),n.t>.42&&(n.state="falling",n.t=0,n.brush.active=!1,this.game.shadowKey="",n.vy=0,this.game&&this.game.onFragileBreak&&this.game.onFragileBreak(n))):n.state==="falling"?(n.t+=t,n.vy-=900*t,n.mesh.position.y+=n.vy*t,n.mesh.rotation.x+=t*.8,n.mesh.rotation.z+=t*.5,n.t>1.4&&(n.mesh.visible=!1,n.state="gone",n.t=0)):n.state==="gone"&&(n.t+=t,n.t>2.2&&(n.state="idle",n.brush.active=!0,n.mesh.visible=!0,n.mesh.position.copy(n.home),n.mesh.rotation.set(0,0,0)));e&&this.updateParticles(t,e)}dispose(){if(this.archPart&&Nl(this,this.archPart),this.archChunks)for(const t of this.archChunks)Nl(this,t);for(const t of this.disposables)try{t.dispose()}catch{}this.group.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.disposed}),this.group.removeFromParent()}}function io(s,t,e){const i=s.attributes.position,n=new Map;for(let a=0;a<i.count;a++){const r=`${i.getX(a).toFixed(3)},${i.getY(a).toFixed(3)},${i.getZ(a).toFixed(3)}`;let o=n.get(r);o||(o=[t.float(-e,e),t.float(-e,e),t.float(-e,e)],n.set(r,o)),i.setXYZ(a,i.getX(a)*(1+o[0]),i.getY(a)*(1+o[1]*.5),i.getZ(a)*(1+o[2]))}s.computeVertexNormals()}function v2(s,t){const e=document.createElement("canvas");e.width=128,e.height=512;const i=e.getContext("2d");i.fillStyle="#04050a",i.fillRect(0,0,128,512);for(let a=0;a<32;a++){const r=a*16+4,o=Math.random()<.12;for(let c=0;c<6;c++){const l=6+c*20;if(!(o||Math.random()<.28)){i.fillStyle="#0c1020",i.fillRect(l,r,14,9);continue}const u=Math.random();i.fillStyle=u<.6?"#ffd9a0":u<.8?s:t,i.globalAlpha=.55+Math.random()*.45,i.fillRect(l,r,14,9),i.globalAlpha=1}}i.fillStyle=t,i.fillRect(0,0,3,512);const n=new va(e);return n.colorSpace=ze,n.wrapS=n.wrapT=Yi,n.anisotropy=4,n}const x2=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w; // push to far plane
}
`,y2=`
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
`;class b2{constructor(){this.uniforms={uTop:{value:new nt},uHorizon:{value:new nt},uBottom:{value:new nt},uSun:{value:new nt},uCloudColor:{value:new nt},uSunDir:{value:new P(0,1,0)},uSunSize:{value:.9995},uGlow:{value:.4},uClouds:{value:.5},uStars:{value:0},uAurora:{value:0},uNebula:{value:0},uPlanet:{value:0},uSynthSun:{value:0},uTime:{value:0}};const t=new Ie({vertexShader:x2,fragmentShader:y2,uniforms:this.uniforms,side:ci,depthWrite:!1,depthTest:!0,fog:!1});this.mesh=new pt(new Ps(1e3,48,24),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}apply(t){const e=t.sky,i=this.uniforms;i.uTop.value.set(e.top),i.uHorizon.value.set(e.horizon),i.uBottom.value.set(e.bottom),i.uSun.value.set(e.sun),i.uCloudColor.value.set(e.cloudColor),i.uSunDir.value.set(...e.sunDir).normalize(),i.uSunSize.value=e.sunSize,i.uGlow.value=e.glow,i.uClouds.value=e.clouds,i.uStars.value=e.stars,i.uAurora.value=e.aurora,i.uNebula.value=e.nebula,i.uPlanet.value=e.planet,i.uSynthSun.value=e.synthSun||0}update(t,e){this.uniforms.uTime.value+=t,this.mesh.position.copy(e.position)}}const Hi=1200;class _2{constructor(t){this.scene=t;const e=new ve;this.pos=new Float32Array(Hi*3),this.col=new Float32Array(Hi*3),this.size=new Float32Array(Hi),this.alpha=new Float32Array(Hi),this.vel=new Float32Array(Hi*3),this.life=new Float32Array(Hi),this.maxLife=new Float32Array(Hi),this.grav=new Float32Array(Hi),this.baseSize=new Float32Array(Hi),e.setAttribute("position",new be(this.pos,3)),e.setAttribute("color",new be(this.col,3)),e.setAttribute("size",new be(this.size,1)),e.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Ie({uniforms:{uMap:{value:la()},uScale:{value:600}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:ti}),this.points=new oh(e,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.cursor=0,this._c=new nt}setScale(t){this.mat.uniforms.uScale.value=t*.6}emit(t,e,i,n,a,r,o,c,l,h=0){const u=this.cursor;this.cursor=(this.cursor+1)%Hi,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=n,this.vel[u*3+1]=a,this.vel[u*3+2]=r,this._c.set(o),this.col[u*3]=this._c.r,this.col[u*3+1]=this._c.g,this.col[u*3+2]=this._c.b,this.baseSize[u]=c,this.size[u]=c,this.life[u]=l,this.maxLife[u]=l,this.grav[u]=h,this.alpha[u]=1}ring(t,e,i,n,a=18,r=160,o=10,c=.45){for(let l=0;l<a;l++){const h=l/a*Math.PI*2+Math.random()*.3,u=r*(.6+Math.random()*.6);this.emit(t,e+2,i,Math.cos(h)*u,15+Math.random()*30,Math.sin(h)*u,n,o*(.7+Math.random()*.6),c*(.7+Math.random()*.6),-60)}}burst(t,e,i,n,a=30,r=260,o=12,c=.8,l=300){for(let h=0;h<a;h++){const u=Math.random()*2-1,f=Math.random()*Math.PI*2,d=Math.sqrt(1-u*u),p=r*(.4+Math.random()*.8);this.emit(t,e,i,d*Math.cos(f)*p,u*p+r*.3,d*Math.sin(f)*p,n,o*(.6+Math.random()*.8),c*(.6+Math.random()*.7),l)}}fountain(t,e,i,n,a=20){for(let r=0;r<a;r++){const o=Math.random()*Math.PI*2,c=Math.random()*50;this.emit(t+Math.cos(o)*c,e,i+Math.sin(o)*c,0,300+Math.random()*300,0,n,10+Math.random()*8,.8,200)}}update(t){let e=!1;for(let i=0;i<Hi;i++){if(this.life[i]<=0){this.alpha[i]!==0&&(this.alpha[i]=0,e=!0);continue}e=!0,this.life[i]-=t;const n=i*3;this.vel[n+1]-=this.grav[i]*t,this.vel[n]*=1-t*1.5,this.vel[n+2]*=1-t*1.5,this.pos[n]+=this.vel[n]*t,this.pos[n+1]+=this.vel[n+1]*t,this.pos[n+2]+=this.vel[n+2]*t;const a=Math.max(0,this.life[i]/this.maxLife[i]);this.alpha[i]=a,this.size[i]=this.baseSize[i]*(.5+a*.7)}if(e){const i=this.points.geometry;i.attributes.position.needsUpdate=!0,i.attributes.alpha.needsUpdate=!0,i.attributes.size.needsUpdate=!0,i.attributes.color.needsUpdate=!0}}clear(){this.life.fill(0),this.alpha.fill(0)}}class M2{constructor(){this.N=90;const t=new ve;this.pos=new Float32Array(this.N*6),this.alpha=new Float32Array(this.N*2),this.data=[];for(let e=0;e<this.N;e++)this.data.push(this._spawn({},!0));t.setAttribute("position",new be(this.pos,3)),t.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Ie({uniforms:{uColor:{value:new nt(16777215)},uOpacity:{value:0}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);}",fragmentShader:"uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor, vA * uOpacity); }",transparent:!0,depthWrite:!1,depthTest:!1,blending:ti}),this.mesh=new Ef(t,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.level=0}_spawn(t,e=!1){const i=Math.random()*Math.PI*2,n=14+Math.random()*40;return t.x=Math.cos(i)*n,t.y=Math.sin(i)*n*.7,t.z=e?-Math.random()*180:-180-Math.random()*40,t.len=10+Math.random()*30,t.speed=.7+Math.random()*.6,t}update(t,e,i){const n=i?Math.max(0,Math.min(1,(e-520)/900)):0;if(this.level+=(n-this.level)*Math.min(1,t*4),this.mat.uniforms.uOpacity.value=this.level*.55,this.mesh.visible=this.level>.01,!this.mesh.visible)return;const a=e*.5;for(let r=0;r<this.N;r++){const o=this.data[r];o.z+=a*o.speed*t,o.z>-5&&this._spawn(o);const c=r*6;this.pos[c]=o.x,this.pos[c+1]=o.y,this.pos[c+2]=o.z,this.pos[c+3]=o.x*1.04,this.pos[c+4]=o.y*1.04,this.pos[c+5]=o.z-o.len*(.5+this.level);const l=Math.min(1,-o.z/40)*Math.min(1,(o.z+220)/60);this.alpha[r*2]=.9*l,this.alpha[r*2+1]=0}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.alpha.needsUpdate=!0}}const Hc=10;class w2{constructor(){this.samples=[],this.acc=0}reset(){this.samples=[],this.acc=0}push(t,e,i){this.acc+=t,(this.samples.length===0||this.acc>=1/Hc)&&(this.acc=this.samples.length===0?0:this.acc-1/Hc,this.samples.push([Math.round(e[0]),Math.round(e[1]),Math.round(e[2]),Math.round(i*100)]))}encode(){const t=this.samples;if(t.length<2)return null;const e=new Int32Array(4);e.set(t[0]);const i=new Int16Array((t.length-1)*4);for(let r=1;r<t.length;r++)for(let o=0;o<4;o++){let c=t[r][o]-t[r-1][o];o===3&&(c=((c+314)%628+628)%628-314),i[(r-1)*4+o]=Math.max(-32768,Math.min(32767,c))}const n=new Uint8Array(16+i.byteLength);n.set(new Uint8Array(e.buffer),0),n.set(new Uint8Array(i.buffer),16);let a="";for(let r=0;r<n.length;r++)a+=String.fromCharCode(n[r]);return btoa(a)}}function S2(s){try{const t=atob(s),e=new Uint8Array(t.length);for(let r=0;r<t.length;r++)e[r]=t.charCodeAt(r);const i=new Int32Array(e.buffer.slice(0,16)),n=new Int16Array(e.buffer.slice(16)),a=[[i[0],i[1],i[2],i[3]]];for(let r=0;r<n.length/4;r++){const o=a[a.length-1];a.push([o[0]+n[r*4],o[1]+n[r*4+1],o[2]+n[r*4+2],o[3]+n[r*4+3]])}return a}catch{return null}}class T2{constructor(t){this.group=new ce;const e=new Ie({uniforms:{uColor:{value:new nt(8255999)},uTime:{value:0}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:ti});this.mat=e;const i=new pt(new Ai(13,34,6,16),e);i.position.y=30;const n=new pt(new Ps(10,16,12),e);n.position.y=64;const a=new pt(new oe(14,4,6),new ei({color:new nt(8255999).multiplyScalar(3)}));a.position.set(0,65,-8),this.group.add(i,n,a);const r=document.createElement("canvas");r.width=256,r.height=64;const o=r.getContext("2d");o.font='700 40px "Barlow Condensed", Arial',o.textAlign="center",o.fillStyle="#7df9ff",o.shadowColor="#00c8ff",o.shadowBlur=12,o.fillText("PERSONAL BEST",128,44);const c=new va(r);c.colorSpace=ze;const l=new yo(new rr({map:c,transparent:!0,depthWrite:!1}));l.scale.set(80,20,1),l.position.y=92,this.group.add(l),this.group.visible=!1,t.add(this.group),this.samples=null,this.t=0}load(t){this.samples=t,this.t=0,this.group.visible=!!t}restart(){this.t=0}stop(){this.group.visible=!1}update(t,e,i){if(!this.samples||!i){this.group.visible=!1;return}this.mat.uniforms.uTime.value+=t,e&&(this.t+=t);const n=this.t*Hc,a=Math.floor(n);if(a>=this.samples.length-1){this.group.visible=!1;return}this.group.visible=!0;const r=this.samples[a],o=this.samples[a+1],c=n-a;this.group.position.set(r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,r[2]+(o[2]-r[2])*c);let l=o[3]-r[3];this.group.rotation.y=(r[3]+l*c)/100}dispose(){this.group.removeFromParent()}}const xd=["blocks","solids","decor","liquids","lamps","signs","arrows","ladders","coins","boosters","pads","path"];function E2(s){const t=Object.keys(Le).filter(o=>Le[o].outdoor),e=t[s%t.length],i={id:"endless",name:"Endless",style:e,seed:s,liquid:Le[e].liquid,coinEvery:1,gravity:e==="station"?.7:1},n=new Xc(i);n.start();const a=n.build(),r={};for(const[o,c]of Object.entries(a))r[o]=Array.isArray(c)?c.slice():c;return Object.assign(r,{id:"endless",name:"Endless",style:e,theme:Le[e].base,endless:!0,gravity:i.gravity,medals:null,def:{seed:s},zones:{start:a.zones.start,end:null}}),{data:r,course:n}}class A2{constructor(t,e){this.level=t,this.c=e,this.rng=new Zs((e.def.seed||1)*7+3),this.idx={};for(const i of xd)this.idx[i]=e[i].length;this.chunks=[],this.stageCount=0,this.pathLen=[0],this.bestIndex=0,this.distance=0,this.boosters=[],this.pads=[],this.killY=e.killBelow[0];for(const i of e.blocks)i.data={pathIndex:0,killY:this.killY};this.generateChunk(),this.generateChunk()}get tier(){return Math.min(4,1+Math.floor(this.stageCount/3))}generateChunk(){const t=this.c,e=this.rng,i=this.tier,n=185+i*18,a=205+i*22,r=132-i*10,o=[f=>f.line(5,{D:[n,a],size:r}),f=>f.zig(7,{D:a,size:r-8,amp:60+i*12}),f=>f.wave(8,{D:a,size:r-8,amp:120+i*25,period:e.int(5,8)}),f=>f.diag(6,{D:a,size:r-8,from:-160,to:160}),f=>f.pairs(5,{D:a,size:r-12,gapX:260+i*15}),f=>i>=2?f.sinkers(5,{D:[n,a],size:r}):f.line(5,{D:n,size:r}),f=>f.stairs(4,{D:n,size:r,rise:26,amp:50}),f=>f.boost({gapD:380+i*40})];this.stageCount>0&&this.stageCount%3===0&&t.turn(e.chance(.5)?"left":"right"),t.stage({W:700},f=>{e.pick(o)(f),e.pick(o)(f),e.chance(.6)&&f.secret({side:e.sign()})}),this.stageCount++;const c={};for(const f of xd)c[f]=t[f].slice(this.idx[f]),this.idx[f]=t[f].length;const l=t.killBelow[t.killBelow.length-1],h=t.path.length-c.path.length;for(const f of c.blocks){const d=(f.min[0]+f.max[0])/2,p=(f.min[2]+f.max[2])/2;let v=-1;for(let g=0;g<c.path.length;g++){const m=c.path[g];if(Math.abs(m[0]-d)<1&&Math.abs(m[2]-p)<1){v=h+g;break}}f.data={pathIndex:v>=0?v:null,killY:l}}for(let f=Math.max(1,this.pathLen.length);f<t.path.length;f++){const d=t.path[f-1],p=t.path[f];this.pathLen[f]=this.pathLen[f-1]+Math.hypot(p[0]-d[0],p[2]-d[2])}for(const f of t.cores.splice(0))c.coins.push(f);const u=this.level.appendArchChunk(c,c.coins);this.boosters.push(...c.boosters),this.pads.push(...c.pads),this.chunks.push({handle:u,lastPath:t.path.length-1})}onGround(t){const e=t&&t.data;if(!e)return;e.killY!=null&&(this.killY=e.killY);const i=e.pathIndex;if(i==null)return;i>this.bestIndex&&(this.bestIndex=i,this.distance=this.pathLen[i]||this.distance);const n=this.chunks[this.chunks.length-1];for(n&&i>n.lastPath-10&&this.generateChunk();this.chunks.length>4&&this.chunks[0].lastPath<i-14;){const a=this.chunks.shift();this.level.removeArchChunk(a.handle)}}get meters(){return Math.floor(this.distance/52.5)}}const Xt=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2,Xs=s=>1-Math.pow(1-s,3),Gc=s=>1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2),re=s=>Math.sin(Math.PI*Re(s,0,1)),qt=(s,t,e)=>Re((s-t)/(e-t),0,1),C2={twirl:{dur:.55,fn:(s,t)=>{t.kRot.y=Xt(s)*Math.PI*2,t.aRot.z=re(s)*.15}},doubleTwirl:{dur:.75,fn:(s,t)=>{t.kRot.y=Xt(s)*Math.PI*4,t.aRot.z=re(s)*.2,t.aPos.y=re(s)*1.5}},roll:{dur:.6,fn:(s,t)=>{t.kRot.z=-Xt(s)*Math.PI*2,t.aRot.y=re(s)*.2}},helicopter:{dur:1,fn:(s,t)=>{const e=re(s);t.aPos.set(-3*e,4*e,2*e),t.aRot.x=-.5*e,t.kRot.x=Xt(qt(s,.1,.9))*Math.PI*6,t.release=s>.1&&s<.9}},flip:{dur:.85,fn:(s,t)=>{const e=qt(s,.12,.82);t.kPos.y=re(e)*14,t.kPos.z=-re(e)*3,t.kRot.x=-Xt(e)*Math.PI*2,t.aPos.y=-re(s)*2+(s<.15?Math.sin(s/.15*Math.PI)*2:0),t.release=e>0&&e<1}},bigFlip:{dur:1.05,fn:(s,t)=>{const e=qt(s,.1,.88);t.kPos.y=re(e)*22,t.kPos.x=Math.sin(e*Math.PI*2)*2,t.kRot.x=-Xt(e)*Math.PI*4,t.kRot.y=Xt(e)*Math.PI,t.aPos.y=-re(s)*3,t.release=e>0&&e<1}},throwCatch:{dur:1.3,fn:(s,t)=>{const e=qt(s,.12,.85);t.kPos.y=re(e)*30,t.kPos.x=-Math.sin(e*Math.PI)*6,t.kPos.z=-re(e)*8,t.kRot.z=Xt(e)*Math.PI*4,t.kRot.x=-Xt(e)*Math.PI*2,t.aPos.y=re(qt(s,.55,1))*5-re(qt(s,0,.2))*3,t.aRot.z=re(qt(s,.55,1))*.3,t.release=e>0&&e<1}},bladeDance:{dur:1.1,fn:(s,t)=>{const e=s*4,i=Math.floor(e),n=Xt(e-i);t.kRot.z=(i%2?1-n:n)*Math.PI*(i%2?-1:1),t.kRot.y=Xt(s)*Math.PI*2,t.aRot.y=Math.sin(s*Math.PI*4)*.12,t.aPos.y=re(s)*2}},reverseGrip:{dur:1,fn:(s,t)=>{const e=Gc(qt(s,0,.3)),i=Xt(qt(s,.65,1));t.kRot.z=(e-i)*Math.PI,t.aRot.x=(e-i)*.25,t.aPos.y=-(e-i)*2}},ringSpin:{dur:.75,fn:(s,t,e)=>{t.pivot=e.ringAt||null,t.kRot.z=Xt(s)*Math.PI*4,t.aRot.z=re(s)*.1}},ringStorm:{dur:1.2,fn:(s,t,e)=>{t.pivot=e.ringAt||null,t.kRot.z=Xt(s)*Math.PI*8,t.aPos.y=re(s)*3,t.aRot.z=Math.sin(s*Math.PI*2)*.2}},balisongAerial:{dur:1,fn:(s,t)=>{const e=Xt(qt(s,0,.45)),i=Xt(qt(s,.55,1));t.handleA=(e-i)*Math.PI,t.handleB=-(e-i)*Math.PI,t.kRot.y=Xt(s)*Math.PI*2,t.aRot.z=re(s)*.2}},balisongFan:{dur:1.2,fn:(s,t)=>{const e=Math.sin(s*Math.PI*4);t.handleA=Math.max(0,e)*Math.PI,t.handleB=-Math.max(0,-e)*Math.PI,t.kRot.z=Math.sin(s*Math.PI*2)*.6,t.kRot.y=Xt(s)*Math.PI*2}},balisongStorm:{dur:1.6,fn:(s,t)=>{const e=Math.sin(s*Math.PI*6);t.handleA=Math.max(0,e)*Math.PI,t.handleB=-Math.max(0,-e)*Math.PI;const i=qt(s,.45,.85);t.kPos.y=re(i)*18,t.kRot.x=-Xt(i)*Math.PI*2,t.kRot.y=Xt(s)*Math.PI*4,t.release=i>0&&i<1}},flipOpen:{dur:1.1,fn:(s,t)=>{const e=Xt(qt(s,0,.25)),i=Gc(qt(s,.5,.68));t.handleA=Math.PI*.97*e*(1-i),t.aRot.z=re(qt(s,.45,.85))*.28,t.aPos.y=-re(qt(s,0,.5))*1.2+re(qt(s,.5,.85))*1.6}},cartwheel:{dur:1,fn:(s,t,e)=>{t.pivot=e.ringAt||null,t.kRot.x=Xt(s)*Math.PI*4,t.aRot.y=re(s)*.25,t.aPos.y=re(s)*1.2}},hookFlick:{dur:.7,fn:(s,t)=>{const e=re(qt(s,0,.6));t.kRot.x=-e*1.3,t.kRot.z=Math.sin(s*Math.PI*2)*.3,t.aPos.z=-e*3,t.aRot.x=e*.2}},palmSpin:{dur:1.3,fn:(s,t)=>{const e=Xt(qt(s,0,.15))*(1-Xt(qt(s,.85,1)));t.kRot.x=-e*Math.PI/2,t.kRot.z=Xt(qt(s,.12,.88))*Math.PI*6,t.aPos.y=e*1.5,t.aRot.x=e*.3}},heavySlam:{dur:1,fn:(s,t)=>{const e=qt(s,.1,.75),i=e<.5?Xs(e*2)*.5:.5+Xt((e-.5)*2)*.5;t.kRot.z=-i*Math.PI*2,t.aPos.y=re(qt(s,0,.5))*3-re(qt(s,.75,1))*2,t.aRot.x=-re(qt(s,.75,1))*.25}},toss:{dur:.9,fn:(s,t)=>{const e=qt(s,.1,.85);t.kPos.y=re(e)*18,t.kRot.z=Xt(e)*Math.PI*3,t.kRot.y=Xt(e)*Math.PI*2,t.release=e>0&&e<1}}},R2={twirl:"TWIRL",doubleTwirl:"DOUBLE TWIRL",roll:"KNUCKLE ROLL",helicopter:"HELICOPTER",flip:"FLIP",bigFlip:"SKY FLIP",throwCatch:"OVER THE TOP",bladeDance:"BLADE DANCE",reverseGrip:"REVERSE FLICK",ringSpin:"RING SPIN",ringStorm:"RING STORM",balisongAerial:"AERIAL",balisongFan:"FAN",balisongStorm:"BUTTERFLY STORM",toss:"TOSS",flipOpen:"FLIP OPEN",cartwheel:"CARTWHEEL",hookFlick:"HOOK FLICK",palmSpin:"PALM SPIN",heavySlam:"HAMMER"},yd={tactical:[["twirl","roll","reverseGrip"],["doubleTwirl","flip","bladeDance"],["bigFlip","helicopter","throwCatch"]],talon:[["ringSpin","cartwheel"],["cartwheel","reverseGrip","ringSpin"],["ringStorm","cartwheel","throwCatch"]],flip:[["flipOpen"],["flipOpen","twirl"],["flipOpen","bigFlip","throwCatch"]],gut:[["hookFlick","twirl"],["hookFlick","roll","reverseGrip"],["palmSpin","hookFlick","throwCatch"]],huntsman:[["heavySlam"],["twirl","heavySlam"],["bigFlip","heavySlam","throwCatch"]],balisong:[["balisongAerial"],["balisongAerial","balisongFan"],["balisongStorm","balisongFan","throwCatch"]],bayonet:[["twirl","roll"],["flip","doubleTwirl","reverseGrip"],["bigFlip","helicopter","throwCatch"]],kukri:[["roll","twirl"],["flip","bladeDance"],["bigFlip","throwCatch","helicopter"]],cleaver:[["roll","flip"],["flip","doubleTwirl"],["bigFlip","throwCatch"]],kunai:[["ringSpin","toss"],["toss","ringSpin","bladeDance"],["ringStorm","throwCatch","helicopter"]]},P2={dur:.32,fn:(s,t)=>{t.aPos.y=-Math.sin(s*Math.PI)*1.6,t.aRot.x=Math.sin(s*Math.PI)*.12}},bd={tactical:[["twirl","flip","doubleTwirl"],["reverseGrip","bladeDance","throwCatch"],["helicopter","bigFlip"],["roll","palmSpin","throwCatch"]],talon:[["ringSpin","ringStorm"],["cartwheel","ringSpin","throwCatch"],["reverseGrip","ringStorm","cartwheel"],["cartwheel","palmSpin","ringStorm"]],flip:[["flipOpen","doubleTwirl","flipOpen"],["palmSpin","flipOpen"],["flipOpen","helicopter","throwCatch"]],gut:[["hookFlick","palmSpin","hookFlick"],["roll","hookFlick","throwCatch"],["reverseGrip","palmSpin","bigFlip"]],huntsman:[["heavySlam","palmSpin","heavySlam"],["helicopter","heavySlam"],["doubleTwirl","throwCatch","heavySlam"]],balisong:[["balisongAerial","balisongFan","balisongStorm"],["balisongFan","throwCatch"],["balisongAerial","bigFlip","balisongAerial"]],bayonet:[["twirl","flip","reverseGrip"],["helicopter","throwCatch"],["doubleTwirl","bigFlip","roll"]],kukri:[["roll","bladeDance","flip"],["helicopter","throwCatch"],["twirl","bigFlip"]],cleaver:[["roll","flip","doubleTwirl"],["bigFlip","throwCatch"],["reverseGrip","helicopter"]],kunai:[["toss","ringSpin","throwCatch"],["ringStorm","toss"],["helicopter","bladeDance","toss"]]},_d=[{dur:3.2,fn:(s,t,e)=>{const i=Xs(qt(s,0,.18))*(1-Xt(qt(s,.85,1)));t.aPos.set(-6*i,3*i,2*i);const n=Xt(qt(s,.2,.5))*Math.PI*.9-Xt(qt(s,.55,.8))*Math.PI*.9;if(t.aRot.set(Math.sin(s*Math.PI*2)*.1*i,n*i,-.9*i),e.handles){const a=Math.sin(qt(s,.3,.8)*Math.PI*3);t.handleA=Math.max(0,a)*Math.PI*i,t.handleB=-Math.max(0,-a)*Math.PI*i}t.kRot.y=Xt(qt(s,.6,.8))*Math.PI*2*i}},{dur:3.4,fn:(s,t)=>{const e=Xs(qt(s,0,.2))*(1-Xt(qt(s,.82,1)));t.aPos.set(-9*e,5*e,6*e),t.aRot.set(-.3*e,(.4+Math.sin(qt(s,.2,.8)*Math.PI)*.8)*e,-1.2*e),t.kRot.z=Math.sin(qt(s,.55,.75)*Math.PI*2)*.25*e,t.kRot.x=Xt(qt(s,.25,.5))*Math.PI*e-Xt(qt(s,.5,.7))*Math.PI*e}},{dur:3.6,fn:(s,t)=>{const e=Xs(qt(s,.05,.25))*(1-Xt(qt(s,.78,.95)));t.aPos.set(-2*e,-4*e,0),t.kPos.set(-10*e,12*e,-6*e),t.kRot.set(.4*e,Xt(qt(s,.2,.8))*Math.PI*4,-.6*e),t.release=e>.05}}],k2=[{dur:.32,fn:(s,t)=>{const e=s<.35?-Xs(s/.35):-1+Xt((s-.35)/.65);t.aRot.y=-e*.9,t.aRot.z=e*.7,t.aPos.x=e*5,t.aPos.z=-re(s)*4}},{dur:.32,fn:(s,t)=>{const e=s<.35?Xs(s/.35):1-Xt((s-.35)/.65);t.aRot.y=-e*.8,t.aRot.z=e*.9,t.aPos.x=e*5,t.aPos.y=e*2,t.aPos.z=-re(s)*4}},{dur:.42,fn:(s,t)=>{const e=s<.3?Xs(s/.3):1-Xt((s-.3)/.7);t.aRot.x=e*1.1-re(qt(s,0,.25))*.6,t.aPos.y=-e*4+re(qt(s,0,.25))*4,t.aPos.z=-re(s)*6,t.kRot.y=e*Math.PI*.5}}],D2={dur:.6,fn:(s,t)=>{const e=s<.25?Xt(s/.25):s<.42?1:1-Xt((s-.42)/.58);t.aPos.z=-e*14,t.aPos.y=e*2.5,t.aRot.x=-e*.95,t.aPos.x=-e*4}},Fl={dur:.7,fn:(s,t)=>{const e=1-Gc(s);t.aPos.y=-e*18,t.aRot.x=e*1.2,t.kRot.y=(1-Xs(s))*Math.PI*2}};function L2(s){s.kPos.set(0,0,0),s.kRot.set(0,0,0),s.aPos.set(0,0,0),s.aRot.set(0,0,0),s.handleA=0,s.handleB=0,s.release=!1,s.pivot=null}const Md={embers:{color:[1,.45,.1],color2:[1,.85,.3],vel:[0,9,0],spread:3,size:1.6,life:.9,grav:-4},frost:{color:[.6,.9,1],color2:[1,1,1],vel:[0,-2,0],spread:2,size:1.3,life:1.2,grav:2},sparks:{color:[.3,.9,1],color2:[1,.3,.95],vel:[0,0,0],spread:14,size:1,life:.4,grav:10},void:{color:[.6,.2,1],color2:[1,.3,.8],vel:[0,0,0],spread:4,size:1.8,life:.8,grav:0,swirl:!0},electric:{color:[.5,.9,1],color2:[1,1,1],vel:[0,0,0],spread:18,size:.9,life:.18,grav:0},rainbow:{color:[1,1,1],color2:[1,1,1],vel:[0,4,0],spread:4,size:1.4,life:1,grav:0,hue:!0},petals:{color:[1,.6,.8],color2:[1,.9,.95],vel:[-2,-3,0],spread:3,size:1.8,life:1.4,grav:2},stars:{color:[.8,.85,1],color2:[1,.9,.6],vel:[0,1,0],spread:2,size:1.2,life:1.5,grav:0,twinkle:!0},toxic:{color:[.5,1,.2],color2:[.9,1,.4],vel:[0,5,0],spread:3,size:1.5,life:1,grav:-2},glitch:{color:[1,.1,.4],color2:[.1,.95,1],vel:[0,0,0],spread:10,size:1.2,life:.15,grav:0}};class I2{constructor(){this.N=160;const t=new ve;this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3),this.size=new Float32Array(this.N),this.alpha=new Float32Array(this.N),this.vel=new Float32Array(this.N*3),this.life=new Float32Array(this.N),this.max=new Float32Array(this.N),this.base=new Float32Array(this.N),t.setAttribute("position",new be(this.pos,3)),t.setAttribute("color",new be(this.col,3)),t.setAttribute("size",new be(this.size,1)),t.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Ie({uniforms:{uMap:{value:la()}},vertexShader:"attribute float size; attribute float alpha; attribute vec3 color; varying float vA; varying vec3 vC; void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * 300.0 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D uMap; varying float vA; varying vec3 vC; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC * 2.0, t.a * vA); }",transparent:!0,depthWrite:!1,depthTest:!1,blending:ti}),this.points=new oh(t,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=20,this.cursor=0,this.type=null,this.acc=0}setType(t){this.type=t&&Md[t]?t:null,this.life.fill(0),this.alpha.fill(0)}emitAt(t,e,i=1){const n=this.cursor;this.cursor=(this.cursor+1)%this.N;const a=e.spread*i;this.pos.set([t.x,t.y,t.z],n*3),this.vel.set([e.vel[0]+(Math.random()-.5)*a,e.vel[1]+(Math.random()-.5)*a,e.vel[2]+(Math.random()-.5)*a],n*3);const r=Math.random()<.5?e.color:e.color2;if(e.hue){const o=new nt().setHSL(Math.random(),1,.6);this.col.set([o.r,o.g,o.b],n*3)}else this.col.set(r,n*3);this.base[n]=e.size*(.6+Math.random()*.8),this.max[n]=this.life[n]=e.life*(.6+Math.random()*.7)}update(t,e,i){if(!this.type){this.points.visible=!1;return}this.points.visible=!0;const n=Md[this.type];for(this.acc+=t*i;this.acc>1&&e;){this.acc-=1;const r=Math.random(),o=e.a.clone().lerp(e.b,r);this.emitAt(o,n,i>60?1.8:1)}for(let r=0;r<this.N;r++){if(this.life[r]<=0){this.alpha[r]=0;continue}this.life[r]-=t;const o=r*3;if(this.vel[o+1]-=(n.grav||0)*t,n.swirl){const l=this.vel[o],h=this.vel[o+2];this.vel[o]=l*Math.cos(t*6)-h*Math.sin(t*6),this.vel[o+2]=l*Math.sin(t*6)+h*Math.cos(t*6)}this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t;const c=this.life[r]/this.max[r];this.alpha[r]=n.twinkle?c*(.5+.5*Math.sin(this.life[r]*30)):c,this.size[r]=this.base[r]*(.4+c*.8)}const a=this.points.geometry;a.attributes.position.needsUpdate=!0,a.attributes.alpha.needsUpdate=!0,a.attributes.size.needsUpdate=!0,a.attributes.color.needsUpdate=!0}}const Ol=48,U2=new nt(8956671);class N2{constructor(t){this.renderer=t,this.scene=new ra,this.camera=new li(68,1,.5,200);const e=new ar(t);this.env=e.fromScene(new Bf,.04).texture,this.scene.environment=this.env,this.scene.environmentIntensity=.8,new gh().load("assets/env/studio.jpg",i=>{i.mapping=er,i.colorSpace=ze;const n=e.fromEquirectangular(i);this.scene.environment=n.texture,this.scene.environmentIntensity=1.1,i.dispose(),e.dispose()},void 0,()=>e.dispose()),this.key=new hr(16777215,1.6),this.key.position.set(-3,5,4),this.scene.add(this.key),this.rim=new hr(8956671,1.2),this.rim.position.set(4,2,-3),this.scene.add(this.rim),this.ambient=new xh(16777215,4210752,.6),this.scene.add(this.ambient),this.root=new ce,this.armGroup=new ce,this.handAnchor=new ce,this.knifeHolder=new ce,this.root.add(this.armGroup),this.armGroup.add(this.handAnchor),this.camera.add(this.root),this.scene.add(this.camera),this.sleeveMat=Vf(),this.offsets={kPos:new P,kRot:new _i,aPos:new P,aRot:new _i,handleA:0,handleB:0,release:!1,pivot:null},this.sway=new j,this.bobT=0,this.bobAmt=0,this.landDip=0,this.landVel=0,this.airLift=0,this.current=null,this.slashIndex=0,this.lastSlash=0,this.inspectIndex=0,this.trickCycle=0,this.time=0,this.freeze=0,this.trail=new z2,this.camera.add(this.trail.mesh),this.aura=new I2,this.camera.add(this.aura.points),this.visible=!0,this.showcase=0,this.showcaseOn=!1,this.showNdc=new j(.1,.06),this.showcaseHand=!1,this.showPos=new P(0,0,-Ol),this.showQuat=new js,this.showEuler=new _i,this.keyBase=1.6,this.lastTrickName=""}setLighting(t,e=1){this.key.color.set(t),this.key.intensity=1.1+e*.2,this.keyBase=this.key.intensity}equip(t,e,i){this.knife&&(this.handAnchor.remove(this.knifeHolder),this.knifeHolder=new ce),this.hand&&this.handAnchor.remove(this.hand),this.disposeMats(),this.knifeMats=Ja(e,"knife"),this.gloveMats=Ja(i,"gloves");const n=Fc(t,this.knifeMats);this.knife=n,this.knifeType=t,this.knifeHolder.add(n.group),this.hand=Gf(this.gloveMats.handle,this.sleeveMat,n.gripRadius),this.handAnchor.add(this.hand),this.handAnchor.add(this.knifeHolder);const a=new P(9.5,-10.5,-22),r=new P(-.55,.62,-.58).normalize(),o=a.clone().negate().normalize();o.sub(r.clone().multiplyScalar(o.dot(r))).normalize();const c=new P().crossVectors(r,o).normalize();this.basePos=a,this.baseQuat=new js().setFromRotationMatrix(new de().makeBasis(c,r,o)),this.handAnchor.quaternion.copy(this.baseQuat),this.handAnchor.position.copy(a),this.handAnchor.scale.setScalar(.76),n.group.rotation.y=Math.PI,this.bladeA=new Pe,this.bladeA.position.set(0,n.tipY*.15,0),n.group.add(this.bladeA),this.trail.setColor(this.knifeMats.glowColor,this.knifeMats.def.trailWidth||1),this.aura.setType(this.knifeMats.def.aura||null),this.play(Fl)}disposeMats(){for(const t of[this.knifeMats,this.gloveMats])t&&(t.blade.dispose(),t.handle.dispose(),t.accent.dispose())}play(t){return this.queue=[],this.current={def:t,t:0},!0}isBusy(){return!!this.current}playRoutine(t,e=1.35){const i=[];return t.forEach((n,a)=>{const r=C2[n];r&&(i.push({dur:r.dur*e,fn:r.fn}),a<t.length-1&&i.push(P2))}),i.length?(this.queue=i.slice(1),this.current={def:i[0],t:0},this.lastTrickName=t.map(n=>R2[n]||n.toUpperCase()).join(" › "),this.lastTrickName):!1}trick(t=0){if(this.current&&this.current.def!==Fl)return!1;const e=yd[this.knifeType]||yd.tactical,i=e[Re(t,0,e.length-1)],n=()=>i[Math.floor(Math.random()*i.length)],a=t>=2?[n(),n()]:[n()];return this.trail.burst=.8,this.playRoutine(a,1.3)}spin(){const t=bd[this.knifeType]||bd.tactical,e=t[this.trickCycle++%t.length];return this.trail.burst=1.2,this.playRoutine(e,1.35)}inspect(){this.play(_d[this.inspectIndex++%_d.length])}slash(t=!1){const e=this.time;if(t)return this.play(D2),this.trail.burst=.45,{kind:"stab",step:0};e-this.lastSlash>.65&&(this.slashIndex=0);const i=this.slashIndex%3;return this.play(k2[i]),this.slashIndex++,this.lastSlash=e,this.trail.burst=.4,{kind:"slash",step:i}}hitStop(t=.06){this.freeze=Math.max(this.freeze,t)}onLand(t){this.landVel-=Re(t,0,1.4)*22}onJump(){this.landVel+=10}setShowcase(t){t!==this.showcaseOn&&this.trail.reset(),this.showcaseOn=t}update(t,e){this.time+=t,this.knifeMats&&this.knifeMats.update(this.time),this.gloveMats&&this.gloveMats.update(this.time),this.showcase=$i(this.showcase,this.showcaseOn?1:0,5,t);const i=Re(-e.mouseDX*.012,-2.2,2.2),n=Re(e.mouseDY*.012,-2.2,2.2);this.sway.x=$i(this.sway.x,i,10,t),this.sway.y=$i(this.sway.y,n,10,t);const a=e.onGround&&e.speed>30;this.bobAmt=$i(this.bobAmt,a&&e.bob?Re(e.speed/250,0,1.2):0,8,t),this.bobT+=t*(6+Re(e.speed/250,0,2)*4),this.airLift=$i(this.airLift,e.onGround?0:Re(e.vy/400,-1,1),6,t),this.landVel+=(-this.landDip*180-this.landVel*14)*t,this.landDip+=this.landVel*t;const r=this.root,o=1-this.showcase;r.position.set((this.sway.x*1.2+Math.cos(this.bobT)*.6*this.bobAmt)*o,(-this.sway.y+Math.abs(Math.sin(this.bobT))*-.6*this.bobAmt+this.landDip*.12+this.airLift*.8)*o,0),r.rotation.set((this.sway.y*.05-this.airLift*.04)*o,this.sway.x*.07*o,(this.sway.x*.04+Math.cos(this.bobT)*.012*this.bobAmt)*o),this.armGroup.position.set(0,Math.sin(this.time*1.6)*.25,0);const c=this.offsets;if(L2(c),this.freeze>0&&(this.freeze-=t),this.current){const l=this.current;if(this.freeze<=0&&(l.t+=t/l.def.dur),l.t>=1){const h=this.queue&&this.queue.shift();this.current=h?{def:h,t:0}:null,h&&(this.trail.burst=Math.max(this.trail.burst,.5),this.onBeat&&this.onBeat())}else l.def.fn(l.t,c,this.knife||{})}if(this.armGroup.position.add(c.aPos),this.armGroup.rotation.set(c.aRot.x,c.aRot.y,c.aRot.z),this.knife&&this.basePos){const l=this.showcase,h=this.camera,u=Math.tan(h.fov*Math.PI/360)*Ol;this.showPos.set(u*h.aspect*this.showNdc.x,u*this.showNdc.y+Math.sin(this.time*1.1)*.45,-Ol),this.showQuat.setFromEuler(this.showEuler.set(.1,this.time*.5,-.6,"YXZ")),this.handAnchor.position.copy(this.basePos).lerp(this.showPos,l),this.handAnchor.quaternion.copy(this.baseQuat).slerp(this.showQuat,l),this.handAnchor.scale.setScalar(.76-l*.1),this.hand&&(this.hand.visible=l<.5||this.showcaseHand),this.key.intensity=this.keyBase+(2.4-this.keyBase)*l,this.knifeMats&&this.rim.color.copy(U2).lerp(this.knifeMats.glowColor,l*.85),this.rim.intensity=1.2+l*2.2}if(c.pivot){const l=c.pivot;this.knifeHolder.position.set(-l.x,l.y,-l.z).add(c.kPos),this.knifeHolder.rotation.set(c.kRot.x,c.kRot.y,c.kRot.z),this.knife.group.position.set(l.x,-l.y,l.z)}else this.knifeHolder.position.copy(c.kPos),this.showcase>.01&&this.knife&&!this.showcaseHand&&(this.knifeHolder.position.y-=(this.knife.tipY-9)*.5*this.showcase),this.knifeHolder.rotation.set(c.kRot.x,c.kRot.y,c.kRot.z),this.knife&&this.knife.group.position.set(0,0,0);if(this.knife&&this.knife.handles&&(this.knife.handles[0].rotation.z=c.handleA,this.knife.handles[1].rotation.z=c.handleB),this.hand){const l=c.release?1:0;for(let h=0;h<4;h++)this.hand.children[h].scale.setScalar(1+l*.08)}if(this.knife){this.camera.updateMatrixWorld(!0);const l=new P,h=new P;this.bladeA.getWorldPosition(l),this.knife.tip.getWorldPosition(h),this.camera.worldToLocal(l),this.camera.worldToLocal(h);const u=this.current&&this.current.def!==Fl;this.trail.update(t,h,u||e.speed>900);const f=(u?90:16)+this.showcase*30;this.aura.update(t,{a:l,b:h},f)}}}class z2{constructor(){this.N=26,this.points=[];const t=new ve;this.pos=new Float32Array(this.N*2*3),this.alpha=new Float32Array(this.N*2),t.setAttribute("position",new be(this.pos,3)),t.setAttribute("alpha",new be(this.alpha,1));const e=[];for(let i=0;i<this.N-1;i++){const n=i*2;e.push(n,n+1,n+2,n+1,n+3,n+2)}t.setIndex(e),this.mat=new Ie({uniforms:{uColor:{value:new nt(6737151)}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; varying float vA; void main(){ gl_FragColor = vec4(uColor * 1.8, vA); }",transparent:!0,depthWrite:!1,blending:ti,side:mi}),this.mesh=new pt(t,this.mat),this.mesh.frustumCulled=!1,this.burst=0,this.strength=0,this.width=1}setColor(t,e=1){this.mat.uniforms.uColor.value.copy(t),this.width=e,this.reset()}reset(){this.points.length=0,this.strength=0,this.mesh.visible=!1}update(t,e,i){this.burst=Math.max(0,this.burst-t);const n=i||this.burst>0;n&&this.strength<.02&&(this.points.length=0),this.strength=$i(this.strength,n?1:0,10,t),this.points.unshift(e.clone()),this.points.length>this.N&&(this.points.length=this.N);for(let a=0;a<this.N;a++){const r=this.points[Math.min(a,this.points.length-1)],o=this.points[Math.min(a+1,this.points.length-1)],c=new P().subVectors(r,o),l=1*this.width*(1-a/this.N),h=new P(-c.y,c.x,0).normalize().multiplyScalar(l);isFinite(h.x)||h.set(0,l,0),this.pos.set([r.x+h.x,r.y+h.y,r.z],a*6),this.pos.set([r.x-h.x,r.y-h.y,r.z],a*6+3);const u=Math.pow(1-a/this.N,1.6)*this.strength*.8;this.alpha[a*2]=u,this.alpha[a*2+1]=u}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.alpha.needsUpdate=!0,this.mesh.visible=this.strength>.01}}const xi=1/vn.physicsHz,Ha=Math.PI/180;function F2(){try{const s=document.createElement("canvas"),t=s.getContext("webgl2")||s.getContext("webgl");if(!t)return"low";const e=t.getExtension("WEBGL_debug_renderer_info"),i=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),n=t.getExtension("WEBGL_lose_context");return n&&n.loseContext(),/swiftshader|llvmpipe|software|basic render|mali|adreno|powervr/i.test(i)||/intel.*hd graphics|intel\(r\) hd|gma/i.test(i)?"low":/intel|iris|uhd|radeon\(tm\) graphics|vega \d|apple gpu/i.test(i)?"medium":"high"}catch{return"medium"}}class O2{constructor(t,e,i){this.canvas=t,this.input=e,this.ui=i,this.state="menu",this.mode=null,this.level=null,this.player=new Id,this.prevOrigin=[0,0,0],this.acc=0,this.tick=0,this.time=0,this.run=this._newRun(),this.lastYaw=0,this.cameraKick=0,this.fovBoost=0,this.fps=60,this.fpsAcc=0,this.fpsFrames=0,this.lowFpsTime=0,this.stepCycle=0,this.shake=0,this.initRenderer(),this.scene=new ra,this.camera=new li(75,16/9,2,6e4),this.camera.rotation.order="YXZ",this.sky=new b2,this.scene.add(this.sky.mesh),this.sun=new hr(16777215,2.5),this.sun.castShadow=!0,this.scene.add(this.sun,this.sun.target),this.hemi=new xh(16777215,4473924,1),this.scene.add(this.hemi),this.effects=new _2(this.scene),this.ghost=new T2(this.scene),this.recorder=new w2,this.viewmodel=new N2(this.renderer),this.viewmodel.onBeat=()=>{ut.clink(),ut.trick(0)},this.speedLines=new M2,this.viewmodel.camera.add(this.speedLines.mesh),this.applyQuality(),this.equipFromSave(),window.addEventListener("resize",()=>this.resize()),this.resize()}_newRun(){return{timer:"ready",startTick:0,endTick:0,cp:0,splits:[],jumps:0,maxSpeed:0,speedSum:0,speedSamples:0,syncTicks:0,turnTicks:0,coins:0,cores:[],streak:0,bestStreak:0,fails:0,tricks:0,perfect:0,lastJumpSpeed:0,practice:!1,endlessOver:!1,continued:!1,distanceUnits:0}}initRenderer(){const t=this.resolvedQuality(),e=ue.deviceType()==="desktop",i=new wf({canvas:this.canvas,antialias:e&&t!=="high"&&t!=="ultra"||t==="low"||t==="medium",powerPreference:"high-performance",stencil:!1});i.outputColorSpace=ze,i.toneMapping=Po,i.toneMappingExposure=1,i.shadowMap.enabled=!0,i.shadowMap.type=go,i.shadowMap.autoUpdate=!1,this.shadowKey="",this.renderer=i,Ky(Math.min(8,i.capabilities.getMaxAnisotropy()))}resolvedQuality(){const t=it.s.quality;if(t!=="auto")return t;if(this._autoQuality)return this._autoQuality;const e=ue.deviceType(),i=F2();return this._autoQuality=e!=="desktop"?"low":i,this._autoQuality}applyQuality(){const t=this.resolvedQuality();this.quality=t;const e=window.devicePixelRatio||1,i=ue.deviceType()==="desktop";this.prMin=Math.min(e,1),this.prMax=Math.min(e,i?2:1.5);const n={low:Math.min(e,1.25),medium:Math.min(e,i?1.75:1.5),high:Math.min(e,1.75),ultra:Math.min(e,2)}[t];(this.drsPR==null||it.s.quality!=="auto")&&(this.drsPR=n);const a=Math.max(this.prMin,Math.min(this.prMax,this.drsPR));this.basePR=a,this.renderer.setPixelRatio(a),this.renderer.shadowMap.enabled=t!=="low"&&!this.noShadows,this.renderer.shadowMap.type=t==="ultra"?Hd:go,this.renderer.shadowMap.autoUpdate=!0,this.shadowKey="";const r={low:512,medium:1024,high:1024,ultra:2048}[t];this.shadowTexel=2800/r,this.sun.shadow.mapSize.set(r,r),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null);const o=this.sun.shadow.camera;o.left=-1400,o.right=1400,o.top=1400,o.bottom=-1400,o.near=10,o.far=9e3,o.updateProjectionMatrix(),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=2.5,this.useComposer=(t==="high"||t==="ultra")&&!this.noBloom,this.setupComposer(),this.resize()}setupComposer(){if(this.composer&&(this.composer.dispose(),this.composer=null),!this.useComposer)return;const t=this.renderer.getDrawingBufferSize(new j),e=new Ui(t.x,t.y,{type:rs,samples:this.renderer.getPixelRatio()>=1.75?0:this.quality==="ultra"?8:4}),i=new Wy(this.renderer,e);this.renderPass=new rd(this.scene||new ra,this.camera||new li),i.addPass(this.renderPass);const n=new rd(this.viewmodel.scene,this.viewmodel.camera);n.clear=!1,n.clearDepth=!0,i.addPass(n),this.vmPass=n,i.addPass(new Yf({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), c.a); }"}));const a=this.quality==="ultra"?1:.5;this.bloom=new xa(new j(Math.round(t.x*a),Math.round(t.y*a)),.42,.5,.92),i.addPass(this.bloom),i.addPass(new Yy),this.composer=i}resize(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix()),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e)),this.effects&&this.effects.setScale(e*this.renderer.getPixelRatio()),this.aspect=t/e}equipFromSave(){const t=mt.equippedItem("knife"),e=mt.equippedItem("gloves"),i=t?ne(t.item):null,n=e?ne(e.item):null;this.viewmodel.equip(i?i.weapon:"tactical",i?i.skin:"factory",n?n.skin:"factory"),this.equippedKnifeUid=t?t.uid:null}setLevel(t){this.level&&(this.level.dispose(),this.level=null),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.effects.clear();const e=new g2(this,t,this.quality);this.scene.add(e.group),this.level=e,this.movement=new Ud(e.world);const i=_n[t.theme];this.theme=i,this.sky.apply(i),this.scene.fog=new rh(new nt(i.fog.color),i.fog.density),this.sun.color.set(i.light.sun),this.sun.intensity=i.light.sunI,this.sunDir=new P(...i.sky.sunDir).normalize(),this.hemi.color.set(i.light.sky),this.hemi.groundColor.set(i.light.ground),this.hemi.intensity=i.light.hemiI;const n=new ar(this.renderer),a=new ra,r=new pt(this.sky.mesh.geometry,this.sky.mesh.material);a.add(r),this.envRT=n.fromScene(a,.02,1,5e3),n.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=i.light.env,this.viewmodel.setLighting(i.light.sun,i.light.sunI),this.player.gravityScale=t.gravity||1,this.shadowKey="",this.renderPass&&(this.renderPass.scene=this.scene)}startMode(t){this.demo=null,this.mode=t;let e;if(this.endless=null,t.type==="endless"){const n=Date.now()%1e5+7,a=E2(n);e=a.data,this.setLevel(e),this.endless=new A2(this.level,a.course)}else{const n=t.type==="daily"?Bd():ro(t.id);e=Xl(n),this.setLevel(e)}this.data=e,this.mapRecord=t.type==="campaign"||t.type==="surf"?it.mapRecord(e.id):null,this.mapRecord&&this.level.cores.forEach((n,a)=>this.level.setCoreCollected(a,!!this.mapRecord.cores[a]));const i=this.mapRecord&&this.mapRecord.ghost?S2(this.mapRecord.ghost):null;this.ghost.load(i),this.restartRun(),this.state="play",ut.playMusic("run"),this.ui.onModeStarted(t,e)}restartRun(){const t=this.data;this.run=this._newRun(),this.player.reset(t.spawn.pos,t.spawn.yaw),this.prevOrigin=this.player.origin.slice(),this.lastYaw=this.player.yaw,this.level.resetCoins(),this.level.resetFragiles(),this.level.resetCheckpoints(),this.level.resetTargets&&this.level.resetTargets(),this.recorder.reset(),this.ghost.restart(),this.run.timer="ready",this.cpSpawn={pos:t.spawn.pos.slice(),yaw:t.spawn.yaw},this.ui.hud.resetRun()}respawn(t="fail"){const e=this.cpSpawn;this.player.reset(e.pos,e.yaw),this.prevOrigin=this.player.origin.slice(),this.lastYaw=this.player.yaw,this.run.streak=0,t==="fail"&&(this.run.fails++,it.data.stats.fails++,ut.fail(),this.ui.hud.flash("rgba(255,40,60,0.35)"),this.run.timer==="ready"&&this.level.resetFragiles()),ut.respawn(),this.effects.ring(e.pos[0],e.pos[1],e.pos[2],"#7df9ff",24,180,12,.6)}frame(t){var w;const e=Math.min(t,.1);this.time+=e,this._fps(t);const i=it.s,n=this.state==="play",a=this.input;let[r,o]=a.consumeMouse();if(this.state==="menu"&&(window.__camOverride?window.__camOverride(e,this):this.updateDemo(e)||this.updateMenuCamera(e),r=Math.sin(this.time*.7)*1.2,o=Math.cos(this.time*.5)*.6,this.menuTrickT=(this.menuTrickT||0)+e,this.showViewmodelInMenu&&this.menuTrickT>7&&!this.viewmodel.isBusy()&&(this.menuTrickT=0,Math.random()<.3?this.viewmodel.inspect():this.viewmodel.trick(1+Math.floor(Math.random()*2)))),n){const S=i.sensitivity*.022*Ha,C=a.touch.active?.25*i.touchSensitivity/(i.sensitivity*.022):1;this.player.yaw-=r*S*C,this.player.pitch-=o*S*C*(i.invertY?-1:1),this.player.pitch=Re(this.player.pitch,-89*Ha,89*Ha),this.handleActions()}if(n){this.acc+=e;let S=0;for(;this.acc>=xi&&S<12;)this.physicsTick(),this.acc-=xi,S++;S>=12&&(this.acc=0)}const c=n?this.acc/xi:1,l=this.player,h=this.prevOrigin[0]+(l.origin[0]-this.prevOrigin[0])*c,u=this.prevOrigin[1]+(l.origin[1]-this.prevOrigin[1])*c,f=this.prevOrigin[2]+(l.origin[2]-this.prevOrigin[2])*c,d=l.horizontalSpeed();this.cameraKick=$i(this.cameraKick,0,10,e),this.shake=Math.max(0,this.shake-e*3);const p=this.shake*this.shake,v=u+Lh;this.eyeY==null||!l.onGround||!n||Math.abs(v-this.eyeY)>24?this.eyeY=v:this.eyeY=$i(this.eyeY,v,22,e),this.camera.position.set(h+(Math.random()-.5)*p*4,this.eyeY+this.cameraKick+(Math.random()-.5)*p*4,f);const g=n?this.input.moveAxes().side:0,m=(l.yaw-((w=this._rollYaw)!=null?w:l.yaw))/Math.max(e,.001);this._rollYaw=l.yaw;const x=this.state==="menu"&&this.demo?this.demo.roll:i.viewRoll===!1||!n?0:Re(-g*.025+(l.onGround?0:Re(m,-4,4)*.008),-.06,.06);this.roll=$i(this.roll||0,x,6,e),this.camera.rotation.set(l.pitch,l.yaw,this.roll);const y=i.speedFov&&(n||this.state==="pause")?Re((d-400)/90,0,14):0;this.fovBoost=$i(this.fovBoost,y,3,e);const b=(i.fov+this.fovBoost)*Ha,A=2*Math.atan(Math.tan(b/2)*.75)/Ha;if(Math.abs(this.camera.fov-A)>.01&&(this.camera.fov=A,this.camera.updateProjectionMatrix()),this.sunDir){const S=this.shadowTexel||2.8,C=Math.round(h/S)*S,M=Math.round(f/S)*S,_=Math.round(u/64)*64,k=C+","+_+","+M;k!==this.shadowKey&&(this.shadowKey=k,this.sun.target.position.set(C,_,M),this.sun.position.set(C+this.sunDir.x*4e3,_+this.sunDir.y*4e3,M+this.sunDir.z*4e3),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld())}if(this.level&&this.level.update(e,this.camera.position),this.endless&&this.level.failPlane){const S=this.level.failPlane;S.position.x=Math.round(h/1024)*1024,S.position.z=Math.round(f/1024)*1024}this.sky.update(e,this.camera),this.effects.update(e),this.ghost.update(e,n&&this.run.timer==="running",i.showGhost&&!this.endless),this.speedLines.update(e,n||this.state==="menu"&&this.demo?d:0,i.showSpeedLines),this.viewmodel.visible=this.state!=="menu"||!!this.showViewmodelInMenu,this.viewmodel.update(e,{mouseDX:r,mouseDY:o,speed:d,onGround:l.onGround,vy:l.velocity[1],bob:i.viewBob}),n?ut.setWind(Math.hypot(d,l.velocity[1]*.5),!l.onGround):ut.silenceWind(),n&&this.ui.hud.update(this,e),this.render(),a.endFrame()}_fps(t){this.fpsAcc+=t,this.fpsFrames++,this.fpsAcc>=.5&&(this.fps=this.fpsFrames/this.fpsAcc,this.fpsAcc=0,this.fpsFrames=0,it.s.quality==="auto"&&this.state==="play"&&this.governFrameRate())}governFrameRate(){const t=this.fps;this.refreshEst=Math.max(this.refreshEst||60,Math.min(240,Math.round(t)));const e=t>=this.refreshEst*.93,i=t<Math.min(55,this.refreshEst*.82);this.drsSlow=i?(this.drsSlow||0)+1:0,this.drsFast=e?(this.drsFast||0)+1:0,this.drsHold=Math.max(0,(this.drsHold||0)-1);const n=this.renderer.getPixelRatio();this.drsSlow>=2?(this.drsSlow=0,n>this.prMin+.01?(this.setRenderScale(Math.max(this.prMin,n-.25)),this.drsHold=20):!this.noShadows&&this.quality!=="low"?(this.noShadows=!0,this.applyQuality()):!this.noBloom&&this.useComposer&&(this.noBloom=!0,this.applyQuality())):this.drsFast>=8&&!this.drsHold&&n<this.prMax-.01&&(this.drsFast=0,this.setRenderScale(Math.min(this.prMax,n+.125)),this.drsHold=6)}setRenderScale(t){this.drsPR=t,this.renderer.setPixelRatio(t),this.basePR=t,this.composer&&this.setupComposer(),this.resize()}render(){const e=this.state==="menu"?Math.round((it.s.viewmodelFov+(44-it.s.viewmodelFov)*this.viewmodel.showcase)*10)/10:it.s.viewmodelFov,i=this.scene,n=this.camera;if((this.viewmodel.camera.aspect!==this.aspect||this.viewmodel.camera.fov!==e)&&(this.viewmodel.camera.aspect=this.aspect,this.viewmodel.camera.fov=e,this.viewmodel.camera.updateProjectionMatrix()),this.composer)this.renderPass.scene=i,this.renderPass.camera=n,this.vmPass.enabled=this.viewmodel.visible,this.composer.render();else{const a=this.renderer;a.autoClear=!0,a.render(i,n),this.viewmodel.visible&&(a.autoClear=!1,a.clearDepth(),a.render(this.viewmodel.scene,this.viewmodel.camera),a.autoClear=!0)}}handleActions(){const t=this.input;if(t.mouseHit(0)){const e=this.viewmodel.slash(!1);ut.slashSound(e.step),this.knifeHit(e.step===2?84:74,e.step===2)}if(t.mouseHit(2)&&(this.viewmodel.slash(!0),ut.stabSound(),this.knifeHit(92,!0)),t.hit("KeyQ")||t.mouseHit(1)){const e=this.viewmodel.spin();ut.trick(1),this.ui.hud.trickName(e),this.run.tricks++,mt.track("trick")}t.hit("KeyF")&&(this.viewmodel.inspect(),ut.drawSound()),t.hit("KeyR")&&(this.restartRun(),ut.respawn()),t.hit("KeyC")&&this.run.cp>0&&this.respawn("manual"),(t.hit("KeyP")||t.hit("Tab")||t.fallback&&t.hit("Escape"))&&this.ui.pause()}knifeHit(t,e){const i=this.player,n=[i.origin[0],i.origin[1]+Lh,i.origin[2]],a=Math.cos(i.pitch),r=[-Math.sin(i.yaw)*a,Math.sin(i.pitch),-Math.cos(i.yaw)*a];for(const l of this.level&&this.level.targets||[]){if(l.broken)continue;const h=[l.g.position.x-n[0],l.g.position.y-n[1],l.g.position.z-n[2]],u=Math.hypot(h[0],h[1],h[2]);if(u>t+30)continue;if((h[0]*r[0]+h[1]*r[1]+h[2]*r[2])/u>.82){l.broken=!0,l.g.visible=!1;const d=l.g.position;this.effects.burst(d.x,d.y,d.z,"#"+l.color.getHexString(),70,420,13,1.1,260),this.effects.burst(d.x,d.y,d.z,"#ffffff",25,250,8,.6,100),ut.shatter(),this.viewmodel.hitStop(.09),this.shake=Math.max(this.shake,.35),this.run.coins+=3,this.ui.hud.coin(this.run.coins),this.ui.hud.centerMsg("CRYSTAL SHATTERED  +3","#"+l.color.getHexString());return}}const o=[n[0]+r[0]*t,n[1]+r[1]*t,n[2]+r[2]*t],c=this.level.world.trace(n,o,[-2,-2,-2],[2,2,2]);if(c.fraction<1&&!c.startsolid){const l=c.endpos;this.effects.burst(l[0],l[1],l[2],"#ffd27a",e?34:22,260,6,.45,600),this.effects.burst(l[0],l[1],l[2],"#ffffff",8,120,10,.25,0),ut.knifeHit(e),this.viewmodel.hitStop(e?.08:.05),this.shake=Math.max(this.shake,e?.3:.18)}}physicsTick(){const t=this.player,e=this.run,i=it.s,n=this.input;this.tick++,n.physicsTick(),this.prevOrigin[0]=t.origin[0],this.prevOrigin[1]=t.origin[1],this.prevOrigin[2]=t.origin[2];let{forward:a,side:r}=n.moveAxes();const o=t.yaw-this.lastYaw;this.lastYaw=t.yaw;const c=this.findLadder()?null:Nd(t),l=!!c;if(c&&(n.touch.active||r===0)&&(a=c.forward,r=c.side),!n.touch.active&&i.airControl!==!1&&!t.onGround&&!l&&(a||r)&&!this.findLadder()){const g=Math.hypot(t.velocity[0],t.velocity[2]);if(g>60)if(a<0){const m=Math.max(0,g-950*xi);t.velocity[0]*=m/g,t.velocity[2]*=m/g}else{const m=t.yaw-Math.sign(r)*(a>0?.6:.95),x=Math.atan2(-t.velocity[0],-t.velocity[2]);let y=m-x;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;const b=(2+2.4*Re(1-g/650,0,1))*xi,A=x+Re(y,-b,b);t.velocity[0]=-Math.sin(A)*g,t.velocity[2]=-Math.cos(A)*g}}if(n.touch.active&&i.autoStrafeTouch&&!t.onGround&&!l&&!this.findLadder()){const g=Math.hypot(t.velocity[0],t.velocity[2]);if(g>120){const m=n.touch.moveX,x=n.touch.moveY,y=Math.hypot(m,x)>.3?t.yaw+Math.atan2(-m,-x):t.yaw,b=Math.atan2(-t.velocity[0],-t.velocity[2]);let A=y-b;for(;A>Math.PI;)A-=Math.PI*2;for(;A<-Math.PI;)A+=Math.PI*2;const w=Math.min(1,Math.hypot(m,x));let S=0;if(Math.abs(A)>2.2&&w>.3){const C=Math.max(0,g-1500*w*xi);t.velocity[0]*=C/g,t.velocity[2]*=C/g}else{const C=(4.2+3.2*Re(1-g/600,0,1))*xi;S=Re(A,-C,C);const M=b+S,_=g+(Math.abs(A)<2.2?Math.abs(S)*18:0);t.velocity[0]=-Math.sin(M)*_,t.velocity[2]=-Math.cos(M)*_}a=0,r=0,Math.abs(S)>1e-4&&(e.turnTicks++,e.syncTicks++)}}const h={forward:a,side:r,jump:n.jumpHeld()&&!l,autoHop:i.autoHop,ladder:this.findLadder()},u=t.horizontalSpeed();if(this.movement.tick(t,h,xi),t.onGround&&t.groundBrush&&t.groundBrush.landing){const g=Math.hypot(t.velocity[0],t.velocity[2]);g>400&&(t.velocity[0]*=400/g,t.velocity[2]*=400/g)}const f=t.horizontalSpeed();!t.onGround&&Math.abs(o)>2e-4&&r!==0&&(e.turnTicks++,(o>0&&r<0||o<0&&r>0)&&e.syncTicks++);for(const g of t.events)g==="jump"?this.onJump(u):g==="land"&&this.onLand();t.onGround&&f>80&&(this.stepCycle+=f*xi,this.stepCycle>140&&(this.stepCycle=0,ut.footstep(this.surfaceType(),f))),t.onGround&&t.groundTicks>2&&(e.streak=0),t.onGround&&t.groundBrush&&(t.groundBrush.kind==="fragile"&&(this.level.fragiles.find(g=>g.brush===t.groundBrush&&g.state==="idle")&&ut.crumble(),this.level.touchFragile(t.groundBrush)),this.endless&&this.endless.onGround(t.groundBrush)),this.checkTriggers(f),e.timer==="running"&&(e.maxSpeed=Math.max(e.maxSpeed,f),e.speedSum+=f,e.speedSamples++,this.recorder.push(xi,t.origin,t.yaw));const d=[400,600,800,1e3,1500,2e3,3e3],p=d.filter(g=>f>=g).length;if(p>(e.milestone||0)&&(e.milestone=p,p>=2)){const g=["#7dffb0","#36e2ff","#9b7bff","#ff5ad8","#ff9a2a","#ffe14a","#ffffff"][p-1];this.ui.hud.centerMsg(`${d[p-1]} U/S`,g),ut.milestone(p),this.fovBoost+=3}const v=it.data.stats;f>v.maxSpeed&&(v.maxSpeed=Math.round(f),this.tick%50===0&&mt.track("speed",f)),this.tick%25===0&&mt.track("speed",f),v.distance+=f*xi,v.playtime+=xi}findLadder(){const t=this.data&&this.data.ladders;if(!t||!t.length)return null;const e=this.player.origin;for(const i of t)if(e[0]+18>i.min[0]&&e[0]-18<i.max[0]&&e[2]+18>i.min[2]&&e[2]-18<i.max[2]&&e[1]+72>i.min[1]&&e[1]<i.max[1]+8)return i;return null}surfaceType(){const t=this.data&&this.data.style;if(t==="neon"||t==="station"||t==="lab")return"metal";if(t==="glacier")return"ice";if(t==="temple")return"sand";const e=this.theme&&this.theme.top.tex;return e==="metal"||e==="hex"||e==="neon"?"metal":e==="ice"?"ice":e==="sand"?"sand":"concrete"}onJump(t){const e=this.run,i=this.player;e.jumps++,it.data.stats.jumps++,mt.track("jump");const n=i.horizontalSpeed();if(i.groundTicks<=1&&t>200?(e.streak++,e.perfect++,it.data.stats.perfectJumps++,e.bestStreak=Math.max(e.bestStreak,e.streak),e.streak>=5&&e.streak%5===0&&(ut.streak(e.streak/5),mt.track("streak",e.streak))):e.streak=1,ut.jump(),this.viewmodel.onJump(),e.streak>=2&&n>290&&!this.viewmodel.isBusy()){const r=n<480?0:n<760?1:2,o=this.viewmodel.trick(r);o&&(ut.trick(r),e.tricks++,mt.track("trick"),this.ui.hud.trickName(o,e.streak))}this.effects.ring(i.origin[0],i.origin[1],i.origin[2],this.theme?this.theme.accent:"#ffffff",10,90,8,.35);const a=this.equippedKnifeUid&&it.data.inventory.find(r=>r.uid===this.equippedKnifeUid);a&&(a.jumps=(a.jumps||0)+1),e.lastJumpSpeed=n}onLand(){const t=this.player,e=t.lastLandSpeed,i=Re(e/700,0,1.5);this.viewmodel.onLand(i),this.cameraKick=-Re(e/120,0,6),e>650&&(this.shake=Math.min(1,(e-650)/600)),ut.land(i,this.surfaceType()),e>380&&this.effects.ring(t.origin[0],t.origin[1],t.origin[2],"#ffffff",16,140+e*.1,10,.4)}inZone(t,e=0){const i=this.player.origin;return i[0]+ao[0]>t.min[0]-e&&i[0]+ql[0]<t.max[0]+e&&i[2]+ao[2]>t.min[2]-e&&i[2]+ql[2]<t.max[2]+e&&i[1]+ao[1]>t.min[1]-2&&i[1]<t.max[1]}checkTriggers(t){const e=this.data,i=this.run,n=this.player,a=this.level,r=n.origin;if(e.zones.start){const p=this.inZone(e.zones.start,-16);if(i.timer==="ready"&&!p){if(i.timer="running",i.startTick=this.tick,t>290){const v=290/t;n.velocity[0]*=v,n.velocity[2]*=v}ut.start(),this.ui.hud.onTimerStart(),this.recorder.reset(),this.ghost.restart(),ue.gameplayStart()}else i.timer==="running"&&p&&!this.endless&&this.tick-i.startTick>50&&(i.timer="ready",i.cp=0,i.splits=[],this.cpSpawn={pos:e.spawn.pos.slice(),yaw:e.spawn.yaw},a.resetCheckpoints(),this.ui.hud.resetRun())}for(const p of e.checkpoints)if(!(p.index<=i.cp)&&this.inZone(p)){i.cp=p.index;const v=(this.tick-i.startTick)*xi*1e3;i.splits[p.index]=i.timer==="running"?v:null,this.cpSpawn={pos:p.spawn.slice(),yaw:p.yaw},a.markCheckpoint(p.index),ut.checkpoint();const g=this.mapRecord&&this.mapRecord.splits?this.mapRecord.splits[p.index]:null;this.ui.hud.checkpoint(p.index,e.checkpoints.length-1,i.timer==="running"?v:null,g),this.effects.burst(r[0],r[1]+40,r[2],"#3dff8b",40,300,12,.9,200);break}if(e.zones.end&&i.timer==="running"&&this.inZone(e.zones.end)){this.finishRun();return}const o=r[0],c=r[1]+36,l=r[2];for(const p of a.coinList){if(p.taken)continue;const v=p.p[0]-o,g=p.p[1]-c,m=p.p[2]-l;v*v+g*g+m*m<52*52&&(p.taken=!0,i.coins++,ut.coin(1+Math.min(i.coins,20)*.01),this.effects.burst(p.p[0],p.p[1],p.p[2],"#ffd34d",12,160,8,.5,100),mt.track("coin"),this.ui.hud.coin(i.coins))}for(const p of a.cores){if(p.collected||i.cores.includes(p.i))continue;const v=p.pos[0]-o,g=p.pos[1]-c,m=p.pos[2]-l;v*v+g*g+m*m<64*64&&(i.cores.push(p.i),a.setCoreCollected(p.i,!0),ut.core(),this.effects.burst(p.pos[0],p.pos[1],p.pos[2],"#c77dff",60,380,14,1.2,150),this.ui.hud.core(i.cores.length+(this.mapRecord?this.mapRecord.cores.filter(Boolean).length:0),a.cores.length))}const h=this.endless?this.endless.boosters:e.boosters;for(const p of h)if(r[0]>p.min[0]-16&&r[0]<p.max[0]+16&&r[2]>p.min[2]-16&&r[2]<p.max[2]+16&&r[1]>=p.min[1]-2&&r[1]<p.max[1]){const v=n.velocity[0]*p.dir[0]+n.velocity[2]*p.dir[2];if(v<p.power-5){const g=n.velocity[0]-p.dir[0]*v,m=n.velocity[2]-p.dir[2]*v;n.velocity[0]=p.dir[0]*p.power+g*.25,n.velocity[2]=p.dir[2]*p.power+m*.25,n.velocity[1]=Math.max(n.velocity[1],Cs.jumpImpulse*Cs.boostLift),n.onGround=!1,ut.boost(),this.effects.fountain(p.pos[0],p.pos[1],p.pos[2],"#00ffd0",16),this.fovBoost+=8,this.shake=Math.max(this.shake,.25)}}const u=this.endless?this.endless.pads:e.pads;for(const p of u)r[0]>p.min[0]-10&&r[0]<p.max[0]+10&&r[2]>p.min[2]-10&&r[2]<p.max[2]+10&&r[1]>=p.min[1]-2&&r[1]<p.max[1]&&n.velocity[1]<p.power*.8&&(n.velocity[1]=p.power,n.onGround=!1,ut.pad(),this.effects.fountain(p.pos[0],p.pos[1],p.pos[2],"#ffb020",26),this.effects.ring(p.pos[0],p.pos[1]+4,p.pos[2],"#ffd23c",26,220,14,.5),this.fovBoost+=7,this.shake=Math.max(this.shake,.32));if(e.tips&&e.tips.length){let p=null;for(const v of e.tips)this.inZone(v)&&(p=v);this.ui.hud.tip(p)}const f=e.checkpoints[i.cp]?e.checkpoints[i.cp].section:0,d=this.endless?this.endless.killY:Math.max(e.failY+8,e.killBelow&&e.killBelow[f]!=null?e.killBelow[f]:-1/0);r[1]<d&&(this.endless?this.endlessOver():this.respawn("fail"))}medalFor(t){const e=this.data.medals;return e?t<=e.author?4:t<=e.gold?3:t<=e.silver?2:t<=e.bronze?1:0:0}finishRun(){const t=this.run,e=this.data,i=this.mode;t.timer="finished",t.endTick=this.tick;const n=(t.endTick-t.startTick)*xi*1e3;this.state="finish",ue.gameplayStop(),this.input.exitLock();const a=it.data.stats;a.finishes++;const r={ms:n,mode:i,data:e,jumps:t.jumps,maxSpeed:t.maxSpeed,avgSpeed:t.speedSamples?t.speedSum/t.speedSamples:0,sync:t.turnTicks?t.syncTicks/t.turnTicks:0,coins:t.coins,coinsTotal:e.coins.length,fails:t.fails,bestStreak:t.bestStreak,cores:t.cores.length,medal:0,prevMedal:0,pb:null,newPB:!1,rewards:{coins:0,xp:0},splits:t.splits};let o=t.coins*2,c=120+Math.round(t.jumps*.5);if(i.type==="campaign"||i.type==="surf"||i.type==="tutorial"){const h=i.type==="tutorial"?null:it.mapRecord(e.id),u=this.medalFor(n);if(r.medal=u,h){r.prevMedal=h.medal,r.pb=h.best;const f={1:120,2:180,3:260,4:360,surf:320}[e.def.tier]||150;o+=h.completions===0?f*2:Math.round(f*.4);for(let v=h.medal+1;v<=u;v++)o+=[0,60,120,220,500][v];h.completions++;const d=i.type==="surf"?es:pi,p=d.findIndex(v=>v.id===e.id);p>=0&&(it.data.menuMap=(d[p+1]||(i.type==="surf"?pi[0]:es[0])||d[0]).id),(h.best==null||n<h.best)&&(r.newPB=h.best!=null,h.best=Math.round(n),h.ghost=this.recorder.encode(),h.splits=t.splits.map(v=>v==null?null:Math.round(v))),h.medal=Math.max(h.medal,u),t.cores.forEach(v=>{h.cores[v]||(h.cores[v]=!0,a.coresFound++,o+=150,mt.track("core"))}),u>=3&&mt.track("gold"),i.type==="surf"&&mt.track("surf_finish"),(u>=3&&r.prevMedal<3||u===4&&r.prevMedal<4)&&ue.happytime()}else o+=300,it.data.tutorialDone=!0;c+=u*60}else if(i.type==="daily"){const h=it.data.daily,u=$s();h.day!==u&&(h.day=u,h.best=null,h.rewarded=!1),r.pb=h.best,(h.best==null||n<h.best)&&(r.newPB=h.best!=null,h.best=Math.round(n)),h.rewarded||(h.rewarded=!0,o+=500,c+=300,r.dailyBonus=!0,mt.track("daily")),r.medal=this.medalFor(n),c+=r.medal*60}mt.track("finish");{const h=e.def&&e.def.tier,u=["bronze","silver","gold","diamond"];let f=i.type==="tutorial"?1:i.type==="daily"||h==="surf"?2:Math.max(0,(h||1)-1);r.medal>=3&&f++,r.medal>=4&&f++,f=Math.min(3,f);const d=Nt.earnChest(u[f]);r.chest=d>=0?u[f]:null,r.chestFull=d<0}r.rewards={coins:o,xp:c},mt.addCoins(o,"finish");const l=mt.addXP(c);r.levelUps=l,mt.checkAchievements(),it.save(!0),ut.finish(r.medal>=3),ut.silenceWind(),this.effects.burst(this.player.origin[0],this.player.origin[1]+60,this.player.origin[2],"#ffd34d",120,500,16,1.6,250),this.ui.showFinish(r)}endlessOver(){const t=this.run;if(t.endlessOver)return;t.endlessOver=!0,this.state="finish",ue.gameplayStop(),this.input.exitLock(),ut.fail(),ut.silenceWind();const e=this.endless.meters,i=it.data.endless,n=i.best,a=e>i.best;a&&(i.best=e),i.runs++,mt.track("endless_dist",e);const r=t.coins*2+Math.floor(e/8);let o=null;if(e>=100){const h=e>=1500?"diamond":e>=800?"gold":e>=350?"silver":"bronze";Nt.earnChest(h)>=0&&(o=h)}const c=50+Math.floor(e*.6)+t.jumps;mt.addCoins(r,"endless");const l=mt.addXP(c);a&&n>100&&ue.happytime(),mt.checkAchievements(),it.save(!0),this.ui.showEndlessOver({chest:o,meters:e,best:i.best,newBest:a,coins:t.coins,rewards:{coins:r,xp:c},jumps:t.jumps,maxSpeed:t.maxSpeed,levelUps:l,canContinue:!t.continued})}continueEndless(){const t=this.endless.c,e=Math.max(0,this.endless.bestIndex),i=t.path[e]||t.path[0],n=t.path[e+1]||i,a=Math.atan2(-(n[0]-i[0]),-(n[2]-i[2]));this.cpSpawn={pos:[i[0],i[1]+1,i[2]],yaw:a},this.run.continued=!0,this.run.endlessOver=!1,this.respawn("continue"),this.state="play"}pauseGame(){this.state==="play"&&(this.state="pause",ue.gameplayStop(),ut.silenceWind())}resumeGame(){this.state!=="pause"&&this.state!=="finish"||(this.state="play",this.acc=0,this.run.timer==="running"&&ue.gameplayStart())}toMenu(){this.state="menu",ue.gameplayStop(),ut.silenceWind(),ut.playMusic("menu"),it.save(!0)}nextMapDef(){const t=this.mode;if(!t)return null;const e=t.type==="surf"?es:t.type==="campaign"?pi:null;if(!e)return null;const i=e.findIndex(n=>n.id===t.id);return e[i+1]||null}setupMenuScene(t){const e=ro(t)||pi[0];if(!this.data||this.data.id!==e.id||this.mode){const n=Xl(e);this.setLevel(n),this.data=n}this.endless=null,this.mode=null,this.state="menu",this.ghost.stop();const i=this.data.spawn;this.player.reset(i.pos,i.yaw),this.prevOrigin=this.player.origin.slice(),this.menuYaw=i.yaw,this.menuT=0,this.startDemo()}startDemo(){const t=this.data&&this.data.path||[],e=this.data&&ro(this.data.id);this.demo=t.length>2?{path:t,seg:0,u:0,speed:300,yaw:null,side:1,roll:0,surf:!!(e&&e.surf),air:!1}:null}updateDemo(t){const e=this.demo;if(!e)return!1;const i=e.path,n=A=>Math.hypot(i[A+1][0]-i[A][0],i[A+1][2]-i[A][2])||1;let a=e.speed*t;for(;a>0;){const A=n(e.seg),w=(1-e.u)*A;if(a<w){e.u+=a/A,a=0;break}a-=w,e.seg++,e.u=0,e.side=-e.side,e.air&&(this.viewmodel.onLand(.45),e.air=!1),e.seg>=i.length-1&&(e.seg=0,e.speed=300,e.yaw=null,a=0)}const r=i[e.seg],o=i[e.seg+1],c=n(e.seg),l=!e.surf&&c>70;l&&!e.air&&e.u<.5&&(this.viewmodel.onJump(),e.air=!0);const h=l?Math.min(48,c*.2):0,u=r[0]+(o[0]-r[0])*e.u,f=r[2]+(o[2]-r[2])*e.u,d=r[1]+(o[1]-r[1])*e.u+Math.sin(Math.PI*e.u)*h,p=this.player;p.origin=[u,d,f],this.prevOrigin=p.origin.slice();const v=(o[0]-r[0])/c,g=(o[2]-r[2])/c;p.velocity=[v*e.speed,l?Math.cos(Math.PI*e.u)*h*3:0,g*e.speed],p.onGround=!l;const m=i[Math.min(i.length-1,e.seg+2)],x=Math.atan2(-(m[0]-u),-(m[2]-f));e.yaw==null&&(e.yaw=x);let y=x-e.yaw;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;e.yaw+=y*Math.min(1,t*2.5);const b=l?Math.sin(Math.PI*e.u)*e.side:0;return p.yaw=e.yaw+b*.1,p.pitch=$i(p.pitch,-.07-(l?Math.cos(Math.PI*e.u)*.05:0),4,t),e.roll=-b*.035,e.speed=Math.min(900,e.speed+t*30),!0}updateMenuCamera(t){this.menuT=(this.menuT||0)+t;const e=this.menuT;this.player.yaw=(this.menuYaw||0)+Math.sin(e*.21)*.09+Math.sin(e*.07)*.05,this.player.pitch=-.06+Math.sin(e*.29)*.02}precompile(){this.renderer.compile(this.scene,this.camera),this.renderer.compile(this.viewmodel.scene,this.viewmodel.camera)}}const Vc=document.querySelector(".load-text"),wd=document.querySelector(".ld-fill"),Sd=document.querySelector(".ld-speed b"),Co=document.querySelector(".ld-tip"),Qa=["Hold SPACE to keep hopping — never touch the ground","In the air: hold A and turn left, hold D and turn right","Release W in the air. Strafing is what builds speed","Slash the glowing crystals for bonus credits","Press Q to spin your knife, F to inspect it","Win runs to earn chests — gold medals give better ones"];window.matchMedia&&matchMedia("(pointer: coarse)").matches&&(Qa.splice(0,Qa.length,"Hold JUMP to keep hopping — never touch the ground","In the air, drag the stick left or right to carve and gain speed","Drag the right side of the screen to look around","Slash the glowing crystals for bonus credits","Tap SPIN for knife routines","Win runs to earn chests — gold medals give better ones"),Co&&(Co.textContent=Qa[0]));let Bl=0;const B2=setInterval(()=>{Co&&(Bl=(Bl+1)%Qa.length,Co.textContent=Qa[Bl])},1800);let so=0,ip=0;(function s(){so+=(ip-so)*.12,wd&&(wd.style.strokeDashoffset=String(252*(1-so))),Sd&&(Sd.textContent=Math.round(so*1e3)),document.getElementById("loading")?requestAnimationFrame(s):clearInterval(B2)})();function Yn(s,t){ip=s,t&&Vc&&(Vc.textContent=t)}const Hl=()=>new Promise(s=>requestAnimationFrame(()=>s())),H2=/[?&]debug\b/.test(location.search),G2=performance.now(),no=s=>{H2&&console.log(`[boot] ${s}: ${Math.round(performance.now()-G2)}ms`)};window.addEventListener("keydown",s=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault()});window.addEventListener("wheel",s=>s.preventDefault(),{passive:!1});document.addEventListener("contextmenu",s=>s.preventDefault());function _h(){const s=window.innerWidth,t=window.innerHeight;let e=Math.min(s/1280,t/720);e=s>=t?Math.max(.6,Math.min(1.35,e)):Math.max(.5,Math.min(1,s/760));const i=s/e,n=t/e,a=document.documentElement,r=document.body;a.style.setProperty("--uiscale",e.toFixed(4)),r.classList.toggle("compact",i<900||n<560),r.classList.toggle("short",n<460),r.classList.toggle("h700",n<700),r.classList.toggle("lt1200",i<1200),r.classList.toggle("lt1050",i<1050),r.classList.toggle("lt1450",i<1450),r.classList.toggle("lt1320",i<1320&&i>=1200),r.classList.toggle("portrait",s<t&&i<600)}_h();window.addEventListener("resize",_h);window.addEventListener("orientationchange",()=>setTimeout(_h,200));async function V2(){Yn(.05,"Connecting"),await ue.init(),ue.loadingStart(),Yn(.2,"Loading profile"),it.load(),Nt.ensure();const s=mt.checkLoginStreak();mt.ensureMissions(),await Hl(),no("sdk+save"),Yn(.35,"Starting engine");const t=document.getElementById("game"),e=new hp(t),i=new qf(e);let n;try{n=new O2(t,e,i)}catch(l){console.error(l),Vc.textContent="WebGL is not available on this device/browser.",ue.loadingStop();return}i.setGame(n),window.__game=n,ut.setVolumes({master:it.s.master,music:it.s.music,sfx:it.s.sfx}),ut.setPlatformMuted(!!ue.settings.muteAudio),ue.onSettings(l=>ut.setPlatformMuted(!!l.muteAudio));const a=()=>{ut.ensure()&&(ut.applyVolumes(),ut.playMusic(n.state==="menu"?"menu":"run"))};window.addEventListener("pointerdown",a,{capture:!0}),window.addEventListener("keydown",a,{capture:!0}),no("game created"),Yn(.55,"Building map"),await Hl(),n.setupMenuScene(i.menuMapId()),i.restoreEquip(),no("menu scene built"),Yn(.8,"Compiling shaders"),await Hl(),n.precompile(),n.render(),no("first render"),Yn(1,"Ready"),await new Promise(l=>setTimeout(l,450));let r=performance.now();/[?&]capture\b/.test(location.search)&&(window.__save=it,window.__store=Nt,window.__econ=mt);const o=l=>{if(window.__captureHold){r=l,requestAnimationFrame(o);return}const h=Math.max(0,(l-r)/1e3);r=l;try{n.frame(h)}catch(u){console.error(u)}requestAnimationFrame(o)};requestAnimationFrame(o),document.addEventListener("visibilitychange",()=>{document.hidden&&n.state==="play"&&i.pause(),document.hidden&&it.save(!0)}),window.addEventListener("beforeunload",()=>it.save(!0)),setInterval(()=>it.save(),15e3),ue.loadingStop();const c=document.getElementById("loading");c.classList.add("fade"),setTimeout(()=>c.remove(),600),it.data.tutorialDone?(i.showMenu(),s&&mt.canClaimStreak()&&setTimeout(()=>i.showDailyReward(),600)):(i.startMode({type:"tutorial",id:"tutorial"}),$2(i))}function $2(s){const t=document.createElement("button");t.className="btn small skip-training",t.textContent="SKIP TRAINING",t.addEventListener("click",i=>{i.stopPropagation(),it.data.tutorialDone=!0,it.save(!0),t.remove(),s.showMenu()}),document.getElementById("overlay").appendChild(t);const e=setInterval(()=>{if(s.screen==="menu"||s.screen==="finish"||it.data.tutorialDone){t.remove(),clearInterval(e);return}t.style.display=s.game&&s.game.state==="play"?"":"none"},150)}V2();
