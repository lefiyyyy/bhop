(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const gs={title:"AIRSTRAFE",version:"1.0.0",saveKey:"airstrafe_save_v1",rewardedAds:!1,midgameAds:!0,useDataModule:!0,physicsHz:100},Ah=new Set,pe={env:"disabled",inited:!1,adsDisabled:!1,adPlaying:!1,_gameplay:!1,_loading:!1,settings:{muteAudio:!1,disableChat:!1},systemInfo:null,hasAdblock:!1,get api(){return window.CrazyGames&&window.CrazyGames.SDK},get ok(){return this.inited&&(this.env==="crazygames"||this.env==="local")},async init(){const s=this.api;if(!s){console.info("[SDK] CrazyGames SDK not present, running standalone");return}try{await Promise.race([s.init(),new Promise((t,e)=>setTimeout(()=>e(new Error("SDK init timeout")),6e3))]),this.env=s.environment,this.inited=!0}catch(t){console.warn("[SDK] init failed",t);return}if(this.ok){try{this.settings={...this.settings,...s.game.settings||{}},s.game.addSettingsChangeListener(t=>{this.settings={...this.settings,...t},Ah.forEach(e=>e(this.settings))})}catch{}try{this.systemInfo=s.user.systemInfo||null}catch{}try{s.ad.hasAdblock().then(t=>{this.hasAdblock=!!t}).catch(()=>{})}catch{}}},onSettings(s){Ah.add(s)},deviceType(){const s=this.systemInfo&&this.systemInfo.device&&this.systemInfo.device.type;if(s)return s;const t=navigator.userAgent||"";return/iPad|Tablet/i.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1&&!matchMedia("(pointer:fine)").matches?"tablet":/Android|iPhone|iPod|Mobile|IEMobile|Opera Mini/i.test(t)?"mobile":"desktop"},locale(){return this.systemInfo&&this.systemInfo.locale||navigator.language||"en-US"},loadingStart(){if(!(!this.ok||this._loading)){this._loading=!0;try{this.api.game.loadingStart()}catch{}}},loadingStop(){if(!(!this.ok||!this._loading)){this._loading=!1;try{this.api.game.loadingStop()}catch{}}},gameplayStart(){if(!this._gameplay&&(this._gameplay=!0,!!this.ok))try{this.api.game.gameplayStart()}catch{}},gameplayStop(){if(this._gameplay&&(this._gameplay=!1,!!this.ok))try{this.api.game.gameplayStop()}catch{}},happytime(){if(this.ok)try{this.api.game.happytime()}catch{}},rewardedAvailable(){return gs.rewardedAds},requestAd(s,t={}){return new Promise(e=>{if(!this.ok||this.adPlaying||s==="rewarded"&&!this.rewardedAvailable()){e(!1);return}let n=!1;const i=a=>{n||(n=!0,this.adPlaying&&(this.adPlaying=!1,t.onEnd&&t.onEnd()),e(a))};try{this.api.ad.requestAd(s,{adStarted:()=>{this.adPlaying=!0,t.onStart&&t.onStart()},adFinished:()=>i(!0),adError:a=>{a&&a.code==="adsDisabled"&&(this.adsDisabled=!0),i(!1)}})}catch{i(!1)}})},getItem(s){if(this.ok&&gs.useDataModule)try{return this.api.data.getItem(s)}catch{}try{return localStorage.getItem(s)}catch{return null}},setItem(s,t){let e=!1;if(this.ok&&gs.useDataModule)try{this.api.data.setItem(s,t),e=!0}catch{}try{localStorage.setItem(s,t),e=!0}catch{}return e},async getUser(){if(!this.ok)return null;try{return this.api.user.isUserAccountAvailable?await this.api.user.getUser():null}catch{return null}}};function Tn(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ga(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}class Zi{constructor(t){this.next=Tn(typeof t=="string"?ga(t):t)}float(t=0,e=1){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.float(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}range(t){return Array.isArray(t)?this.float(t[0],t[1]):t}}function $i(s=new Date){const t=s.getFullYear(),e=String(s.getMonth()+1).padStart(2,"0"),n=String(s.getDate()).padStart(2,"0");return`${t}-${e}-${n}`}function jf(s,t){const e=new Date(s+"T00:00:00"),n=new Date(t+"T00:00:00");return Math.round((n-e)/864e5)}function We(s,t=!0){if(s==null||!isFinite(s))return"--:--.---";const e=s<0;s=Math.abs(s);const n=Math.floor(s/6e4),i=Math.floor(s%6e4/1e3),a=Math.floor(s%1e3),r=`${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`+(t?`.${String(a).padStart(3,"0")}`:"");return(e?"-":"")+r}function Ue(s,t,e){return s<t?t:s>e?e:s}function Zf(s,t,e){return s+(t-s)*e}function Wn(s,t,e,n){return Zf(s,t,1-Math.exp(-e*n))}function _e(s){return Math.round(s).toLocaleString("en-US")}const Md={sensitivity:1.6,fov:100,viewmodelFov:68,invertY:!1,autoHop:!0,quality:"auto",master:.8,music:.45,sfx:.85,showKeys:!0,showSpeedLines:!0,speedFov:!0,viewRoll:!0,viewBob:!0,crosshair:"cross",crosshairColor:"#7CFFB2",touchControls:"auto",autoStrafeTouch:!0,touchSensitivity:1,showGhost:!0,hudScale:1,fpsCounter:!1};function dr(){return{v:1,created:Date.now(),coins:250,xp:0,level:1,tutorialDone:!1,settings:{...Md},maps:{},inventory:[{uid:"starter_knife",item:"tactical:factory",jumps:0,isNew:!1,t:Date.now()},{uid:"starter_gloves",item:"gloves:factory",jumps:0,isNew:!1,t:Date.now()}],equipped:{knife:"starter_knife",gloves:"starter_gloves"},stats:{jumps:0,distance:0,playtime:0,maxSpeed:0,finishes:0,cratesOpened:0,perfectJumps:0,fails:0,coresFound:0,surfDistance:0},missions:{day:"",list:[],rerolled:!1},achievements:{},streak:{last:"",count:0,claimedDay:""},endless:{best:0,runs:0},daily:{day:"",best:null,rewarded:!1},freeCrateAt:0,lastSession:$i(),uidCounter:1}}function wd(s,t){if(t==null)return s;if(typeof s!="object"||Array.isArray(s)||s===null)return t;const e={...s};for(const n of Object.keys(t))e[n]=n in s?wd(s[n],t[n]):t[n];return e}class Jf{constructor(){this.data=dr(),this._timer=null,this.listeners=new Set}load(){let t=null;try{t=pe.getItem(gs.saveKey)}catch{t=null}if(t)try{const e=JSON.parse(t);this.data=wd(dr(),e)}catch(e){console.warn("save parse failed, starting fresh",e),this.data=dr()}return this.data}save(t=!1){clearTimeout(this._timer);const e=()=>{try{pe.setItem(gs.saveKey,JSON.stringify(this.data))}catch(n){console.warn("save failed",n)}};t?e():this._timer=setTimeout(e,400),this.listeners.forEach(n=>n(this.data))}onChange(t){this.listeners.add(t)}get s(){return this.data.settings}mapRecord(t){return this.data.maps[t]||(this.data.maps[t]={best:null,medal:0,completions:0,cores:[],ghost:null,splits:null}),this.data.maps[t]}newUid(){return"i"+Date.now().toString(36)+(this.data.uidCounter++).toString(36)}reset(){this.data=dr(),this.save(!0)}}const et=new Jf,Qf=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Backspace"]);class tp{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.mouseButtons=0,this.mousePressed=new Set,this.locked=!1,this.enabled=!0,this.lockListeners=new Set,this.keyLabels={KeyW:"W",KeyA:"A",KeyS:"S",KeyD:"D"},this.lastLockExit=0,this.wantLock=!1,this.touch={active:!1,moveX:0,moveY:0,lookDX:0,lookDY:0,jump:!1,jumpPressed:!1},window.addEventListener("keydown",e=>{Qf.has(e.code)&&e.preventDefault();const n=e.target&&e.target.tagName||"";n==="INPUT"||n==="SELECT"||n==="TEXTAREA"||(this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code))},{capture:!0}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)},{capture:!0}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons=0}),window.addEventListener("mousemove",e=>{this.locked&&(Math.abs(e.movementX)>600||Math.abs(e.movementY)>600||(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY))}),window.addEventListener("mousedown",e=>{this.locked&&(this.mouseButtons|=1<<e.button,this.mousePressed.add(e.button))}),window.addEventListener("mouseup",e=>{this.mouseButtons&=~(1<<e.button)}),this.wheelJumpTicks=0,window.addEventListener("wheel",e=>{(this.locked||e.target===t)&&e.preventDefault(),this.locked&&Math.abs(e.deltaY)>0&&(this.wheelJumpTicks=3)},{passive:!1}),document.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{const e=this.locked;this.locked=document.pointerLockElement===this.canvas,e&&!this.locked&&(this.lastLockExit=performance.now()),this.lockListeners.forEach(n=>n(this.locked))}),document.addEventListener("pointerlockerror",()=>{this._lockRefused()||this.lockListeners.forEach(e=>e(!1,!0))}),this._detectLayout()}async _detectLayout(){try{if(navigator.keyboard&&navigator.keyboard.getLayoutMap){const t=await navigator.keyboard.getLayoutMap();for(const e of["KeyW","KeyA","KeyS","KeyD","KeyR","KeyF","KeyC"]){const n=t.get(e);n&&(this.keyLabels[e]=n.toUpperCase())}}else{const t=(navigator.language||"").toLowerCase();(t.startsWith("fr")||t.startsWith("be"))&&(this.keyLabels={KeyW:"Z",KeyA:"Q",KeyS:"S",KeyD:"D",KeyR:"R",KeyF:"F",KeyC:"C"})}}catch{}this.keyLabels.KeyR||(this.keyLabels.KeyR="R"),this.keyLabels.KeyF||(this.keyLabels.KeyF="F"),this.keyLabels.KeyC||(this.keyLabels.KeyC="C")}label(t){return this.keyLabels[t]||t.replace("Key","")}onLockChange(t){this.lockListeners.add(t)}_lockRefused(){return performance.now()-this.lastLockExit<1600?!1:(this.fallback||(this.fallback=!0,console.info("[input] pointer lock unavailable, using free-look mode")),this._setFallbackLocked(!0),!0)}_setFallbackLocked(t){this.locked!==t&&(this.locked=t,t||(this.lastLockExit=0),this.lockListeners.forEach(e=>e(t)))}requestLock(){if(this.locked)return Promise.resolve(!0);if(this.fallback||!this.canvas.requestPointerLock)return this.fallback=!0,this._setFallbackLocked(!0),Promise.resolve(!0);try{const t=this.canvas.requestPointerLock({unadjustedMovement:!1});return t&&t.then?t.then(()=>!0).catch(()=>!!this._lockRefused()):Promise.resolve(!0)}catch{return Promise.resolve(this._lockRefused())}}exitLock(){if(this.fallback){this._setFallbackLocked(!1);return}document.pointerLockElement&&document.exitPointerLock()}down(t){return this.keys.has(t)}hit(t){return this.pressed.has(t)}mouseHit(t){return this.mousePressed.has(t)}mouseDown(t){return(this.mouseButtons&1<<t)!==0}moveAxes(){let t=0,e=0;return(this.down("KeyW")||this.down("ArrowUp"))&&(t+=1),(this.down("KeyS")||this.down("ArrowDown"))&&(t-=1),(this.down("KeyD")||this.down("ArrowRight"))&&(e+=1),(this.down("KeyA")||this.down("ArrowLeft"))&&(e-=1),this.touch.active&&(t+=-this.touch.moveY,e+=this.touch.moveX),{forward:Math.max(-1,Math.min(1,t)),side:Math.max(-1,Math.min(1,e))}}jumpHeld(){return this.down("Space")||this.touch.jump||this.wheelJumpTicks>0}physicsTick(){this.wheelJumpTicks>0&&this.wheelJumpTicks--}consumeMouse(){const t=this.touch.lookDX+(this._tcx||0),e=this.touch.lookDY+(this._tcy||0),n=t*.6,i=e*.6;this._tcx=Math.abs(t-n)>.05?t-n:0,this._tcy=Math.abs(e-i)>.05?e-i:0;const a=this.mouseDX+n,r=this.mouseDY+i;return this.mouseDX=0,this.mouseDY=0,this.touch.lookDX=0,this.touch.lookDY=0,[a,r]}endFrame(){this.pressed.clear(),this.mousePressed.clear(),this.touch.jumpPressed=!1}}const ys=[{id:"common",name:"Common",color:"#b0bec5",weight:45,scrap:15},{id:"uncommon",name:"Uncommon",color:"#5ee37a",weight:27,scrap:40},{id:"rare",name:"Rare",color:"#3fa9ff",weight:15,scrap:100},{id:"epic",name:"Epic",color:"#b46bff",weight:8,scrap:260},{id:"legendary",name:"Legendary",color:"#ffb43a",weight:3.6,scrap:700},{id:"mythic",name:"Mythic",color:"#ff3b5c",weight:1.2,scrap:1800},{id:"exotic",name:"Exotic",color:"#fff36b",weight:.2,scrap:5e3,rainbow:!0}],Sd={common:180,uncommon:450,rare:1e3,epic:2200,legendary:4800,mythic:9500,exotic:19e3},Bl=Object.fromEntries(ys.map((s,t)=>[s.id,t])),Td={tactical:{name:"Tactical Knife",slot:"knife",desc:"Reliable clip-point blade. Smooth twirls."},talon:{name:"Karambit",slot:"knife",desc:"Crescent claw blade with a finger ring. Ring spins and cartwheels."},balisong:{name:"Butterfly Knife",slot:"knife",desc:"Twin-handle flipper. Insane aerial flips."},bayonet:{name:"Trench Bayonet",slot:"knife",desc:"Long military blade with crossguard."},kukri:{name:"Kukri",slot:"knife",desc:"Forward-curved chopper. Heavy rolls."},cleaver:{name:"Cleaver",slot:"knife",desc:"Brutal square blade. Big flips."},kunai:{name:"Kunai",slot:"knife",desc:"Throwing blade with ring pommel. Toss tricks."},flip:{name:"Flip Knife",slot:"knife",desc:"Folding blade that snaps open on a flick."},gut:{name:"Gut Knife",slot:"knife",desc:"Hooked spine, quick hook flicks."},huntsman:{name:"Huntsman",slot:"knife",desc:"Heavy sawback survival blade. Hammer flips."},gloves:{name:"Gloves",slot:"gloves",desc:"Tactical gloves."}},Wa=["tactical","talon","balisong","flip","gut","huntsman","bayonet","kukri","cleaver","kunai"],ai={factory:{name:"Factory",rarity:"common",p:"steel",c:["#aab1b8","#5d656d"],metal:1,rough:.32},forest_camo:{name:"Woodland",rarity:"common",p:"camo",c:["#3e4a2c","#5f6b3a","#2a2f1e","#8a8a5a"],metal:.2,rough:.7},urban_camo:{name:"Concrete Jungle",rarity:"common",p:"camo",c:["#6a6e73","#9aa0a6","#3d4044","#c4c8cc"],metal:.2,rough:.65},desert_camo:{name:"Dune Patrol",rarity:"common",p:"camo",c:["#c2a36b","#a07c48","#e0c895","#7a5a34"],metal:.2,rough:.7},blackout:{name:"Blackout",rarity:"common",p:"solid",c:["#1b1d20","#2b2e33"],metal:.6,rough:.45},carbon:{name:"Carbon Weave",rarity:"uncommon",p:"carbon",c:["#16181b","#3a3f46"],metal:.5,rough:.3,clearcoat:1},digital:{name:"Night Pixel",rarity:"uncommon",p:"digital",c:["#1c2a44","#2e4a7a","#0f1626","#5d7fb8"],metal:.3,rough:.5},oxidized:{name:"Oxidized",rarity:"uncommon",p:"rust",c:["#7a3d1c","#b86a2c","#4a2a18","#c9ced4"],metal:.6,rough:.8},tiger:{name:"Tiger Stripe",rarity:"uncommon",p:"stripes",c:["#ff9b1a","#1a1208"],metal:.4,rough:.45},safety:{name:"Hazard",rarity:"uncommon",p:"hazard",c:["#ffcc00","#151515"],metal:.3,rough:.5},arctic:{name:"Whiteout",rarity:"uncommon",p:"camo",c:["#e8eef4","#b9c6d2","#ffffff","#8fa2b4"],metal:.2,rough:.6},damascus:{name:"Damascus",rarity:"rare",p:"damascus",c:["#9aa2ab","#454b52"],metal:1,rough:.22},deep_tide:{name:"Deep Tide",rarity:"rare",p:"waves",c:["#06355c","#0f7fb8","#7fe3ff"],metal:.7,rough:.25,clearcoat:1},glacier:{name:"Glacier Marble",rarity:"rare",p:"marble",c:["#e9f6ff","#4aa3d8"],metal:.2,rough:.15,clearcoat:1},bubblegum:{name:"Bubblegum",rarity:"rare",p:"blobs",c:["#ff8fd1","#7fe0ff","#fff07f"],metal:.2,rough:.3,clearcoat:1},monochrome:{name:"Monochrome",rarity:"rare",p:"stripes",c:["#f2f2f2","#111111"],metal:.4,rough:.35},jade:{name:"Jade Dynasty",rarity:"rare",p:"marble",c:["#1f8a5a","#a8ffd4"],metal:.3,rough:.2,clearcoat:1},sundown:{name:"Sundown Gradient",rarity:"epic",p:"fade",c:["#ffd23f","#ff4f8b","#7b3fff"],metal:1,rough:.12,clearcoat:1},circuitry:{name:"Circuitry",rarity:"epic",p:"circuit",c:["#0a0f1a","#00e5ff"],metal:.8,rough:.3,glow:2.2},biohazard:{name:"Biohazard",rarity:"epic",p:"slime",c:["#1a2a10","#7dff3a"],metal:.4,rough:.3,glow:1.6},bloodline:{name:"Bloodline",rarity:"epic",p:"veins",c:["#2a0508","#ff1f3d"],metal:.7,rough:.25,glow:1.2},frostbite:{name:"Frostbite",rarity:"epic",p:"crystal",c:["#bfefff","#3a8cff","#ffffff"],metal:.6,rough:.1,clearcoat:1},ocean_fade:{name:"Lagoon Gradient",rarity:"epic",p:"fade",c:["#7fffd4","#00a3ff","#2a2aff"],metal:1,rough:.12,clearcoat:1},midas:{name:"Midas",rarity:"legendary",p:"chrome",c:["#ffd56a","#b8860b"],metal:1,rough:.08},nebula:{name:"Nebula",rarity:"legendary",p:"galaxy",c:["#090418","#ff4fd8","#4f8bff"],metal:.6,rough:.2,glow:1.4,clearcoat:1,fx:"sparkle",fxA:"#7f6bff",fxB:"#ffffff",aura:"stars"},dragon_scale:{name:"Dragon Scale",rarity:"legendary",p:"scales",c:["#2a0a04","#ff7a1a"],metal:.8,rough:.3,glow:1.8,fx:"pulse",fxA:"#ff5a1a",fxB:"#ffb03a",aura:"embers"},magma:{name:"Magma Flow",rarity:"legendary",p:"lava",c:["#1a0604","#ff5a00","#ffd000"],metal:.3,rough:.6,glow:2.4,anim:"scroll",fx:"fire",fxA:"#ff4a00",fxB:"#ffd23a",aura:"embers"},sakura:{name:"Sakura",rarity:"legendary",p:"petals",c:["#fff0f6","#ff8fbf","#7a2a4a"],metal:.3,rough:.25,clearcoat:1},emerald:{name:"Emerald Chrome",rarity:"legendary",p:"chrome",c:["#3dff9b","#0a6b3a"],metal:1,rough:.06},hologram:{name:"Hologram",rarity:"mythic",p:"holo",c:["#d8e6ff","#ffffff"],metal:1,rough:.08,irid:1,anim:"hue",fx:"scan",fxA:"#7df9ff",fxB:"#ff7ae0",aura:"sparks"},event_horizon:{name:"Singularity",rarity:"mythic",p:"void",c:["#030008","#a040ff","#ff40d0"],metal:.9,rough:.15,glow:2.6,anim:"pulse",fx:"void",fxA:"#a040ff",fxB:"#ff40d0",aura:"void",trailWidth:1.4},overcharge:{name:"Overcharge",rarity:"mythic",p:"lightning",c:["#05081a","#6ee7ff","#ffffff"],metal:.8,rough:.2,glow:3,anim:"flicker",fx:"electric",fxA:"#6ee7ff",fxB:"#2a6bff",aura:"electric",trailWidth:1.3},glitch:{name:"Glitch",rarity:"mythic",p:"glitch",c:["#0a0a0a","#ff004c","#00f0ff"],metal:.6,rough:.3,glow:2,anim:"glitch",fx:"glitch",fxA:"#ff004c",fxB:"#00f0ff",aura:"glitch"},ruby_chrome:{name:"Ruby Chrome",rarity:"mythic",p:"chrome",c:["#ff2a4a","#6b0012"],metal:1,rough:.05,clearcoat:1},prismatic:{name:"Prismatic",rarity:"exotic",p:"prism",c:["#ffffff","#ffffff"],metal:1,rough:.05,irid:1,anim:"rainbow",glow:.6,fx:"rainbow",aura:"rainbow",trailWidth:1.6},aurora:{name:"Aurora",rarity:"exotic",p:"aurora",c:["#020812","#3dffb0","#a54bff"],metal:.7,rough:.12,glow:2.2,anim:"scroll",clearcoat:1,fx:"flow",fxA:"#3dffb0",fxB:"#a54bff",aura:"stars",trailWidth:1.5},quantum:{name:"Quantum",rarity:"exotic",p:"galaxy",c:["#000000","#ffffff","#00ffe1"],metal:.9,rough:.1,glow:2,irid:1,anim:"rainbow",fx:"sparkle",fxA:"#00ffe1",fxB:"#ffffff",aura:"stars",trailWidth:1.5},liquid_chrome:{name:"Liquid Chrome",rarity:"legendary",p:"chrome",c:["#f4f8ff","#8f9fb8"],metal:1,rough:.02,fx:"flow",fxA:"#9fd8ff",fxB:"#ffffff",aura:"sparks"},toxic_rush:{name:"Toxic Rush",rarity:"legendary",p:"slime",c:["#0c1a08","#8dff3a"],metal:.5,rough:.25,glow:1.8,fx:"pulse",fxA:"#8dff3a",fxB:"#e6ff6a",aura:"toxic"},gilded_ghost:{name:"Gilded Ghost",rarity:"legendary",p:"chrome",c:["#fff1b8","#b8860b"],metal:1,rough:.06,fx:"scan",fxA:"#ffe08a",fxB:"#ffffff",aura:"stars"},cryo_shard:{name:"Cryo Shard",rarity:"mythic",p:"crystal",c:["#d8f6ff","#3a9cff","#ffffff"],metal:.4,rough:.05,clearcoat:1,fx:"scan",fxA:"#6ee7ff",fxB:"#ffffff",aura:"frost",trailWidth:1.3},hellfire:{name:"Hellfire",rarity:"mythic",p:"lava",c:["#0a0202","#ff2a00","#ffb000"],metal:.4,rough:.5,glow:2.6,anim:"scroll",fx:"fire",fxA:"#ff2a00",fxB:"#ffcc33",aura:"embers",trailWidth:1.5},abyssal:{name:"Abyssal",rarity:"mythic",p:"void",c:["#010004","#5a2aff","#00d0ff"],metal:.9,rough:.1,glow:2.4,fx:"void",fxA:"#5a2aff",fxB:"#00d0ff",aura:"void",trailWidth:1.5},pixel_riot:{name:"Pixel Riot",rarity:"mythic",p:"glitch",c:["#05010a","#ffe600","#ff2bd6"],metal:.5,rough:.3,glow:2.2,anim:"glitch",fx:"glitch",fxA:"#ffe600",fxB:"#ff2bd6",aura:"glitch"},thunderhead:{name:"Thunderhead",rarity:"mythic",p:"lightning",c:["#0a0418","#c08aff","#ffffff"],metal:.8,rough:.15,glow:3,anim:"flicker",fx:"electric",fxA:"#c08aff",fxB:"#6ee7ff",aura:"electric",trailWidth:1.4},solar_flare:{name:"Solar Flare",rarity:"exotic",p:"fade",c:["#fff3a0","#ff8a00","#ff2a00"],metal:1,rough:.08,glow:1.2,clearcoat:1,fx:"fire",fxA:"#ff6a00",fxB:"#fff0a0",aura:"embers",trailWidth:1.8},neon_ronin:{name:"Neon Ronin",rarity:"exotic",p:"circuit",c:["#05030c","#ff2bd6"],metal:.8,rough:.2,glow:2.6,fx:"flow",fxA:"#ff2bd6",fxB:"#00e5ff",aura:"sparks",trailWidth:1.7},celestial:{name:"Celestial",rarity:"exotic",p:"galaxy",c:["#02010c","#ffd88a","#8ab4ff"],metal:.9,rough:.08,glow:2,irid:1,fx:"sparkle",fxA:"#ffd88a",fxB:"#ffffff",aura:"stars",trailWidth:1.7},sakura_storm:{name:"Sakura Storm",rarity:"exotic",p:"petals",c:["#fff0f6","#ff6fae","#5a1a3a"],metal:.4,rough:.2,clearcoat:1,glow:.8,fx:"flow",fxA:"#ff6fae",fxB:"#ffffff",aura:"petals",trailWidth:1.6}},ep=["liquid_chrome","hellfire","neon_ronin","factory","forest_camo","urban_camo","desert_camo","blackout","carbon","digital","tiger","arctic","deep_tide","bubblegum","jade","circuitry","sundown","biohazard","nebula","dragon_scale","sakura","hologram","overcharge","prismatic","aurora"];function ie(s){const[t,e]=s.split(":"),n=Td[t],i=ai[e];if(!n||!i)return null;const a=ys[Bl[i.rarity]];return{id:s,weapon:t,skin:e,weaponName:n.name,skinName:i.name,slot:n.slot,rarity:a,rarityIndex:Bl[i.rarity],def:i}}function Hl(s=null){const t=[];for(const e of Wa)for(const n of Object.keys(ai))t.push(`${e}:${n}`);for(const e of ep)t.push(`gloves:${e}`);return s?t.filter(e=>ie(e).slot===s):t}const Mi=[{id:"supply",name:"Supply Drop",price:0,free:!0,cooldownH:4,desc:"Free every 4 hours. Mostly common gear with a small shot at something rare.",color:"#4ade80",weights:{common:60,uncommon:28,rare:9,epic:2.5,legendary:.45,mythic:.05,exotic:0},slots:["knife","gloves"]},{id:"velocity",name:"Velocity Crate",price:900,desc:"The standard crate. Any knife, any skin.",color:"#38bdf8",weights:{common:42,uncommon:28,rare:16,epic:9,legendary:3.8,mythic:1,exotic:.2},slots:["knife"]},{id:"glove",name:"Grip Crate",price:1200,desc:"Gloves only. Style your hands.",color:"#f472b6",weights:{common:35,uncommon:30,rare:18,epic:11,legendary:4.5,mythic:1.3,exotic:.2},slots:["gloves"]},{id:"apex",name:"Apex Crate",price:2800,desc:"No commons. Boosted Legendary, Mythic and Exotic odds.",color:"#fb923c",weights:{common:0,uncommon:0,rare:46,epic:32,legendary:15,mythic:5.5,exotic:1.5},slots:["knife","gloves"]}];function uo(s,t=Math.random){const e=Hl().filter(l=>s.slots.includes(ie(l).slot)),n={};for(const l of e){const h=ie(l).def.rarity;(n[h]=n[h]||[]).push(l)}const i=Object.entries(s.weights).filter(([l,h])=>h>0&&n[l]),a=i.reduce((l,[,h])=>l+h,0);let r=t()*a,o=i[0][0];for(const[l,h]of i){if(r<h){o=l;break}r-=h}const c=n[o];return c[Math.floor(t()*c.length)]}function np(s,t,e=Math.random){const n=[];for(let i=0;i<t;i++)n.push(uo(s,e));return n}const Ch=[{min:1,name:"Rookie",color:"#9aa7b4"},{min:5,name:"Hopper",color:"#5ee37a"},{min:10,name:"Strafer",color:"#3fa9ff"},{min:15,name:"Glider",color:"#7c8cff"},{min:20,name:"Aerialist",color:"#b46bff"},{min:30,name:"Velocity",color:"#ff7ad9"},{min:40,name:"Skyrunner",color:"#ffb43a"},{min:50,name:"Stratos",color:"#ff3b5c"},{min:75,name:"Ascendant",color:"#fff36b"}];function ta(s){let t=Ch[0];for(const e of Ch)s>=e.min&&(t=e);return t}function vs(s){return 350+s*140}const ip=[{id:"jumps",text:"Perform {n} jumps",n:[150,300],reward:120,ev:"jump"},{id:"finish",text:"Finish {n} maps",n:[2,4],reward:180,ev:"finish"},{id:"speed",text:"Reach {n} u/s",n:[450,900],reward:150,ev:"speed",max:!0},{id:"coins",text:"Collect {n} credits chips on maps",n:[25,60],reward:120,ev:"coin"},{id:"gold",text:"Earn {n} gold medal(s)",n:[1,2],reward:220,ev:"gold"},{id:"endless",text:"Travel {n} m in Endless",n:[300,900],reward:200,ev:"endless_dist",max:!0},{id:"streak",text:"Chain a {n} hop streak",n:[10,25],reward:160,ev:"streak",max:!0},{id:"tricks",text:"Land {n} knife tricks",n:[20,50],reward:120,ev:"trick"},{id:"core",text:"Find {n} hidden core(s)",n:[1,3],reward:200,ev:"core"},{id:"surf",text:"Finish {n} surf map(s)",n:[1,2],reward:220,ev:"surf_finish"},{id:"crate",text:"Open {n} crate(s)",n:[1,2],reward:100,ev:"crate"},{id:"daily",text:"Complete the Daily Run",n:[1,1],reward:200,ev:"daily"}],Gl=[{id:"first_finish",name:"Lift Off",desc:"Finish your first map",reward:150,check:s=>s.stats.finishes>=1},{id:"finish_10",name:"Frequent Flyer",desc:"Finish 10 maps",reward:400,check:s=>s.stats.finishes>=10},{id:"finish_50",name:"Course Crusher",desc:"Finish 50 maps",reward:1200,check:s=>s.stats.finishes>=50},{id:"speed_500",name:"Sonic Hop",desc:"Reach 500 u/s",reward:150,check:s=>s.stats.maxSpeed>=500},{id:"speed_800",name:"Afterburner",desc:"Reach 800 u/s",reward:300,check:s=>s.stats.maxSpeed>=800},{id:"speed_1200",name:"Escape Velocity",desc:"Reach 1200 u/s",reward:600,check:s=>s.stats.maxSpeed>=1200},{id:"speed_2000",name:"Lightspeed",desc:"Reach 2000 u/s",reward:1500,check:s=>s.stats.maxSpeed>=2e3},{id:"jumps_1k",name:"Bouncy",desc:"1,000 jumps",reward:200,check:s=>s.stats.jumps>=1e3},{id:"jumps_10k",name:"Spring Loaded",desc:"10,000 jumps",reward:800,check:s=>s.stats.jumps>=1e4},{id:"jumps_50k",name:"Anti-Gravity",desc:"50,000 jumps",reward:2500,check:s=>s.stats.jumps>=5e4},{id:"cores_5",name:"Scavenger",desc:"Find 5 hidden cores",reward:300,check:s=>s.stats.coresFound>=5},{id:"cores_25",name:"Core Hunter",desc:"Find 25 hidden cores",reward:900,check:s=>s.stats.coresFound>=25},{id:"cores_all",name:"Completionist",desc:"Find all 48 campaign cores",reward:4e3,check:s=>s.stats.coresFound>=48},{id:"crate_1",name:"Unboxed",desc:"Open a crate",reward:100,check:s=>s.stats.cratesOpened>=1},{id:"crate_25",name:"Collector",desc:"Open 25 crates",reward:1e3,check:s=>s.stats.cratesOpened>=25},{id:"legendary",name:"Golden Touch",desc:"Own a Legendary or better item",reward:500,check:s=>s.inventory.some(t=>(ie(t.item)||{}).rarityIndex>=4)},{id:"exotic",name:"One in a Thousand",desc:"Own an Exotic item",reward:3e3,check:s=>s.inventory.some(t=>(ie(t.item)||{}).rarityIndex>=6)},{id:"level_10",name:"Getting Serious",desc:"Reach level 10",reward:500,check:s=>s.level>=10},{id:"level_25",name:"Veteran Hopper",desc:"Reach level 25",reward:1500,check:s=>s.level>=25},{id:"endless_1k",name:"Marathon",desc:"Travel 1,000 m in a single Endless run",reward:600,check:s=>s.endless.best>=1e3},{id:"endless_3k",name:"Ultramarathon",desc:"Travel 3,000 m in a single Endless run",reward:1500,check:s=>s.endless.best>=3e3},{id:"author_1",name:"Dev Time",desc:"Beat an Author medal time",reward:800,check:s=>Object.values(s.maps).some(t=>t.medal>=4)},{id:"gold_all_t1",name:"Rookie Master",desc:"Gold on every Rookie map",reward:800,check:s=>["b01","b02","b03","b04"].every(t=>(s.maps[t]||{}).medal>=3)},{id:"streak_7",name:"Dedicated",desc:"Log in 7 days in a row",reward:700,check:s=>s.streak.count>=7},{id:"surf_all",name:"Wave Rider",desc:"Finish every surf map",reward:1200,check:s=>["s01","s02","s03","s04"].every(t=>(s.maps[t]||{}).completions>0)}],Oa=[100,150,200,300,400,500,1200];class sp{constructor(){this.listeners=new Set,this.notify=()=>{}}get d(){return et.data}on(t){this.listeners.add(t)}emit(t,e){this.listeners.forEach(n=>n(t,e))}addCoins(t,e=""){t&&(this.d.coins=Math.max(0,Math.round(this.d.coins+t)),this.emit("coins",{n:t,reason:e,total:this.d.coins}),et.save())}spend(t){return this.d.coins<t?!1:(this.d.coins-=t,this.emit("coins",{n:-t,total:this.d.coins}),et.save(),!0)}addXP(t){const e=this.d;e.xp+=Math.round(t),e.pass||(e.pass={xp:0,claimed:{}}),e.pass.xp+=Math.round(t);let n=[];for(;e.xp>=vs(e.level);){e.xp-=vs(e.level),e.level++;const i=150+e.level*15;e.coins+=i,n.push({level:e.level,reward:i})}return this.emit("xp",{n:t,leveled:n}),n.length&&this.emit("levelup",n[n.length-1]),et.save(),this.checkAchievements(),n}ensureMissions(){const t=$i(),e=this.d.missions;if(e.day===t&&e.list.length)return e;const n=new Zi(ga(t+":"+(this.d.created||0))),i=ip.slice(),a=[];for(;a.length<3&&i.length;){const r=n.int(0,i.length-1),o=i.splice(r,1)[0];let c=n.int(o.n[0],o.n[1]);c>50&&(c=Math.round(c/10)*10),a.push({id:o.id,text:o.text.replace("{n}",c.toLocaleString("en-US")),target:c,progress:0,reward:o.reward,ev:o.ev,max:!!o.max,claimed:!1})}return this.d.missions={day:t,list:a,rerolled:!1},et.save(),this.d.missions}track(t,e=1){const n=this.ensureMissions();let i=!1;for(const a of n.list){if(a.ev!==t||a.claimed)continue;const r=a.progress;a.max?a.progress=Math.max(a.progress,Math.floor(e)):a.progress=Math.min(a.target,a.progress+e),a.progress>=a.target&&r<a.target&&(a.progress=a.target,this.emit("mission_complete",a)),a.progress!==r&&(i=!0)}i&&et.save()}claimMission(t){const e=this.d.missions.list[t];return!e||e.claimed||e.progress<e.target?!1:(e.claimed=!0,this.addCoins(e.reward,"mission"),this.addXP(150),!0)}checkLoginStreak(){const t=$i(),e=this.d.streak;return e.last===t?null:(e.last&&jf(e.last,t)===1?e.count=e.count+1:e.count=1,e.last=t,et.save(),this.checkAchievements(),{day:(e.count-1)%7+1,count:e.count})}canClaimStreak(){return this.d.streak.claimedDay!==$i()}claimStreak(){if(!this.canClaimStreak())return 0;const t=(this.d.streak.count-1)%7,e=Oa[t];return this.d.streak.claimedDay=$i(),this.addCoins(e,"streak"),e}checkAchievements(){const t=this.d;for(const e of Gl)t.achievements[e.id]||e.check(t)&&(t.achievements[e.id]=Date.now(),t.coins+=e.reward,this.emit("achievement",e));et.save()}freeCrateReady(){return Date.now()>=(this.d.freeCrateAt||0)}freeCrateRemaining(){return Math.max(0,(this.d.freeCrateAt||0)-Date.now())}openCrate(t){const e=Mi.find(a=>a.id===t);if(!e)return null;if(e.free){if(!this.freeCrateReady())return null;this.d.freeCrateAt=Date.now()+e.cooldownH*3600*1e3}else if(!this.spend(e.price))return null;const n=uo(e),i=this.addItem(n);return this.d.stats.cratesOpened++,this.track("crate"),et.save(!0),this.checkAchievements(),{crate:e,item:n,entry:i}}addItem(t){const e={uid:et.newUid(),item:t,jumps:0,isNew:!0,t:Date.now()};return this.d.inventory.push(e),et.save(),e}equip(t){const e=this.d.inventory.find(i=>i.uid===t);if(!e)return!1;const n=ie(e.item);return this.d.equipped[n.slot]=t,e.isNew=!1,et.save(),this.emit("equip",{slot:n.slot,entry:e}),!0}scrap(t){const e=this.d;if(e.equipped.knife===t||e.equipped.gloves===t)return 0;const n=e.inventory.findIndex(r=>r.uid===t);if(n<0)return 0;const i=ie(e.inventory[n].item);if(e.inventory.length<=2)return 0;e.inventory.splice(n,1);const a=i?i.rarity.scrap:10;return this.addCoins(a,"scrap"),a}equippedItem(t){const e=this.d.equipped[t];let n=this.d.inventory.find(i=>i.uid===e);return n||(n=this.d.inventory.find(i=>(ie(i.item)||{}).slot===t)),n}rarityOf(t){const e=ie(t);return e?e.rarity:ys[0]}}const ft=new sp,No=4*3600*1e3,Ba=60*1e3,qn={bronze:{name:"Bronze Chest",color:"#d08a4e",time:5*Ba,credits:[90,170],keys:[0,1],crate:0,skin:.03},silver:{name:"Silver Chest",color:"#cfd8e4",time:20*Ba,credits:[220,380],keys:[1,2],crate:.15,skin:.08},gold:{name:"Gold Chest",color:"#ffcc33",time:60*Ba,credits:[450,750],keys:[2,3],crate:.6,skin:.18},diamond:{name:"Diamond Chest",color:"#7df9ff",time:3*60*Ba,credits:[900,1500],keys:[4,6],crate:1,skin:.5}},Ys=[{id:"starter",name:"Starter Pack",once:!0,price:1200,value:3600,color:"#3dff8b",tag:"ONE TIME",contents:{keys:5,tokens:{velocity:2},skinMin:"epic"},desc:"Epic knife skin, 2 Velocity crates and 5 keys."},{id:"keys5",name:"Key Ring",price:1100,value:1250,color:"#ffcc33",contents:{keys:5},desc:"5 keys for crates, chests and skips."},{id:"keys15",name:"Key Vault",price:2900,value:3750,color:"#ffcc33",tag:"BEST VALUE",contents:{keys:15},desc:"15 keys at a big discount."},{id:"velocity3",name:"Velocity Triple",price:2300,value:2700,color:"#38bdf8",contents:{tokens:{velocity:3}},desc:"3 Velocity crates."},{id:"apex3",name:"Apex Stack",price:7e3,value:8400,color:"#fb923c",tag:"HOT",contents:{tokens:{apex:3}},desc:"3 Apex crates: no commons, boosted Exotic odds."},{id:"glove2",name:"Grip Duo",price:2e3,value:2400,color:"#f472b6",contents:{tokens:{glove:2}},desc:"2 Grip crates for new gloves."}],Ed={velocity:2,glove:2,apex:5},fr=["solar_flare","neon_ronin","celestial","sakura_storm","abyssal","hellfire","cryo_shard","thunderhead","pixel_riot","liquid_chrome","gilded_ghost","toxic_rush"];function Ad(){return et.data}function De(){const s=Ad();return s.keys==null&&(s.keys=3),s.shop||(s.shop={day:"",deals:[],featured:null,bought:{},refreshes:0}),s.tokens||(s.tokens={}),s.chests||(s.chests=[null,null,null,null]),s.pass||(s.pass={xp:0,claimed:{}}),s}const It={ensure:De,get keys(){return De().keys},addKeys(s){De().keys+=s,ft.emit("coins",{}),et.save()},spendKeys(s){const t=De();return t.keys<s?!1:(t.keys-=s,ft.emit("coins",{}),et.save(),!0)},priceOf(s){const t=ie(s);return t?Sd[t.rarity.id]:0},owns(s){return Ad().inventory.some(t=>t.item===s)},rotationKey(){return"r"+Math.floor(Date.now()/No)},msToRotation(){return No-Date.now()%No},deals(){const s=De(),t=this.rotationKey();return(s.shop.day!==t||!s.shop.deals.length||!s.shop.stock)&&(s.shop.refreshes=0,this.rollDeals(t,0)),s.shop},rollDeals(s=this.rotationKey(),t=0){const e=De(),n=new Zi(ga(`deals:${s}:${e.created}:${t}`)),i=Hl(),a=(u,f)=>{for(let d=0;d<200;d++){const p=n.pick(i),v=ie(p).rarityIndex;if(v>=u&&v<=f&&!this.owns(p))return p}return n.pick(i)},r=(u,f)=>{const d=this.priceOf(u);return{item:u,base:d,price:Math.round(d*(1-f)/10)*10,off:Math.round(f*100),bought:!1}},o=fr[n.int(0,fr.length-1)],c=`${n.pick(Wa)}:${o}`;e.shop.featured=r(c,n.float(.35,.5)),e.shop.deals=[r(a(2,3),n.float(.2,.35)),r(a(3,4),n.float(.25,.4)),r(a(4,5),n.float(.3,.45)),r(a(1,3),n.float(.2,.3))];const l=u=>u.split(":")[1],h=new Set([c,...e.shop.deals.map(u=>u.item)].map(l));e.shop.stock=[];for(const[u,f]of[[2,2],[2,3],[3,3],[3,4],[4,4],[4,5],[5,5],[5,6]]){let d=a(u,f),p=0;for(;h.has(l(d))&&p++<40;)d=a(u,f);h.add(l(d)),e.shop.stock.push(d)}e.shop.stock.sort((u,f)=>ie(f).rarityIndex-ie(u).rarityIndex),e.shop.day=s,et.save()},refreshDeals(){const s=De(),t=250+s.shop.refreshes*150;return ft.spend(t)?(s.shop.refreshes++,this.rollDeals(this.rotationKey(),s.shop.refreshes),!0):!1},refreshCost(){return 250+De().shop.refreshes*150},buyDeal(s){const t=De(),e=s==="featured"?t.shop.featured:t.shop.deals[s];if(!e||e.bought||!ft.spend(e.price))return null;e.bought=!0;const n=ft.addItem(e.item);return et.save(!0),ft.checkAchievements(),n},buySkin(s){const t=this.priceOf(s);if(!ft.spend(t))return null;const e=ft.addItem(s);return et.save(!0),ft.checkAchievements(),e},bundleAvailable(s){return!(s.once&&De().shop.bought[s.id])},buyBundle(s){const t=Ys.find(i=>i.id===s),e=De();if(!t||!this.bundleAvailable(t)||!ft.spend(t.price))return null;e.shop.bought[t.id]=(e.shop.bought[t.id]||0)+1;const n={keys:0,tokens:{},items:[]};t.contents.keys&&(e.keys+=t.contents.keys,n.keys=t.contents.keys);for(const[i,a]of Object.entries(t.contents.tokens||{}))e.tokens[i]=(e.tokens[i]||0)+a,n.tokens[i]=a;if(t.contents.skinMin){const i=Bl[t.contents.skinMin],a=Hl("knife").filter(o=>ie(o).rarityIndex>=i&&ie(o).rarityIndex<=i+1),r=a[Math.floor(Math.random()*a.length)];n.items.push(ft.addItem(r))}return et.save(!0),ft.emit("coins",{}),n},openCrateWith(s,t){const e=De(),n=Mi.find(r=>r.id===s);if(!n)return null;if(t==="token"){if(!e.tokens[s])return null;e.tokens[s]--}else if(t==="keys"){if(!this.spendKeys(Ed[s]||99))return null}else return ft.openCrate(s);const i=uo(n),a=ft.addItem(i);return e.stats.cratesOpened++,ft.track("crate"),et.save(!0),ft.checkAchievements(),{crate:n,item:i,entry:a}},chests(){const s=De(),t=Date.now();for(const e of s.chests)e&&e.state==="unlocking"&&t>=e.unlockAt&&(e.state="ready");return s.chests},earnChest(s){const t=De(),e=t.chests.findIndex(n=>!n);return e<0?-1:(t.chests[e]={type:s,state:"locked",unlockAt:0,t:Date.now()},t.chests.some(n=>n&&n.state==="unlocking")||this.startUnlock(e),et.save(),e)},startUnlock(s){const t=De(),e=t.chests[s];return!e||e.state!=="locked"||t.chests.some(n=>n&&n.state==="unlocking")?!1:(e.state="unlocking",e.unlockAt=Date.now()+qn[e.type].time,et.save(),!0)},skipCost(s){const t=De().chests[s];if(!t)return 0;const e=t.state==="unlocking"?t.unlockAt-Date.now():qn[t.type].time;return Math.max(1,Math.ceil(e/(15*Ba)))},openChest(s,t=!1){const e=De();this.chests();const n=e.chests[s];if(!n||n.state!=="ready"&&(!t||!this.spendKeys(this.skipCost(s))))return null;const i=qn[n.type],a=Math.random,r={type:n.type,credits:Math.round(i.credits[0]+a()*(i.credits[1]-i.credits[0])),keys:i.keys[0]+Math.floor(a()*(i.keys[1]-i.keys[0]+1)),tokens:{},items:[]};if(a()<i.crate){const c=n.type==="diamond"?"apex":"velocity";e.tokens[c]=(e.tokens[c]||0)+1,r.tokens[c]=1}if(a()<i.skin){const c=Mi.find(l=>l.id===(n.type==="diamond"?"apex":"velocity"));r.items.push(ft.addItem(uo(c)))}e.keys+=r.keys,e.chests[s]=null;const o=e.chests.findIndex(c=>c&&c.state==="locked");return o>=0&&this.startUnlock(o),ft.addCoins(r.credits,"chest"),et.save(!0),r},PASS_TIERS:40,PASS_XP:450,passReward(s){if(s%10===0){const e=fr[(s/10-1)%fr.length];return{kind:"item",item:`${Wa[(s/10+1)%Wa.length]}:${e}`,label:ai[e].name}}if(s%5===0)return{kind:"token",crate:s%15===0?"apex":"velocity",n:1,label:s%15===0?"Apex Crate":"Velocity Crate"};if(s%3===0)return{kind:"keys",n:2+Math.floor(s/12),label:`${2+Math.floor(s/12)} Keys`};const t=150+s*20;return{kind:"credits",n:t,label:`${t} Credits`}},passTier(){return Math.min(this.PASS_TIERS,Math.floor(De().pass.xp/this.PASS_XP))},passProgress(){return De().pass.xp%this.PASS_XP/this.PASS_XP},passClaimable(){const s=De();let t=0;for(let e=1;e<=this.passTier();e++)s.pass.claimed[e]||t++;return t},claimPass(s){const t=De();if(s>this.passTier()||t.pass.claimed[s])return null;const e=this.passReward(s);return t.pass.claimed[s]=!0,e.kind==="credits"?ft.addCoins(e.n,"pass"):e.kind==="keys"?t.keys+=e.n:e.kind==="token"?t.tokens[e.crate]=(t.tokens[e.crate]||0)+e.n:e.kind==="item"&&(e.entry=ft.addItem(e.item)),et.save(!0),ft.emit("coins",{}),e},addPassXP(s){De().pass.xp+=Math.round(s)},pending(){const s=De(),t=this.chests().filter(n=>n&&n.state==="ready").length,e=Object.values(s.tokens).reduce((n,i)=>n+i,0);return{chests:t,pass:this.passClaimable(),tokens:e,freeCrate:ft.freeCrateReady()}}};class ap{constructor(){this.ctx=null,this.master=null,this.sfxBus=null,this.musicBus=null,this.muted=!1,this.adMuted=!1,this.volumes={master:.8,music:.45,sfx:.85},this.noiseBuf=null,this.wind=null,this.music=null,this.started=!1}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.knee.value=12,this.comp.ratio.value=4,this.comp.attack.value=.004,this.comp.release.value=.2,this.master.connect(this.comp),this.comp.connect(e.destination),this.sfxBus=e.createGain(),this.musicBus=e.createGain(),this.sfxBus.connect(this.master),this.musicBus.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this._impulse(2.2,2.5),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.22,this.reverbSend.connect(this.reverb),this.reverb.connect(this.master);const n=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,n,e.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1;this.applyVolumes();const a=()=>{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})};return document.addEventListener("touchend",a,{passive:!0}),document.addEventListener("click",a),document.addEventListener("keydown",a),document.addEventListener("visibilitychange",()=>{if(!this.ctx)return;const r=this.music&&this.music.el;if(document.hidden)this.ctx.suspend().catch(()=>{}),r&&r.pause();else if(this.ctx.resume().catch(()=>{}),r&&!this.music.stopped){const o=r.play();o&&o.catch&&o.catch(()=>{})}}),this._startWind(),this.loadSamples(),!0}loadSamples(){this.samples={};const t=["step1","step2","step3","step4","step5","step6","land","land_heavy","pad","boost","checkpoint","finish","respawn","coin","core","ui_click","ui_hover","ui_back","error","purchase","reel","reveal","levelup","crumble","swish1","swish2","swish3","swish4","swish5","swish6","slash1","slash2","slash3","hit1","hit2","hit3","stab","draw","trick","gem","coins","heavy","clink1","clink2","clink3"];for(const e of t)fetch(`assets/sfx/${e}.mp3`).then(n=>n.ok?n.arrayBuffer():Promise.reject(n.status)).then(n=>this.ctx.decodeAudioData(n)).then(n=>{this.samples[e]=n}).catch(()=>{})}sample(t,e=1,n=1,i=!1){const a=this.samples&&this.samples[t];if(!a||!this.ctx)return!1;const r=this.ctx.createBufferSource();r.buffer=a,r.playbackRate.value=n;const o=this.ctx.createGain();return o.gain.value=e,r.connect(o),o.connect(this.sfxBus),i&&o.connect(this.reverbSend),r.start(),!0}_impulse(t,e){const n=this.ctx,i=Math.floor(n.sampleRate*t),a=n.createBuffer(2,i,n.sampleRate);for(let r=0;r<2;r++){const o=a.getChannelData(r);for(let c=0;c<i;c++)o[c]=(Math.random()*2-1)*Math.pow(1-c/i,e)}return a}setVolumes(t){this.volumes={...this.volumes,...t},this.applyVolumes()}setPlatformMuted(t){this.muted=t,this.applyVolumes()}setAdMuted(t){this.adMuted=t,this.applyVolumes()}applyVolumes(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.muted||this.adMuted?0:this.volumes.master;this.master.gain.setTargetAtTime(e,t,.05),this.sfxBus.gain.setTargetAtTime(this.volumes.sfx,t,.05),this.musicBus.gain.setTargetAtTime(this.volumes.music*.55,t,.1),this.music&&this.music.el&&!this.music.routed&&(this.music.el.volume=Math.min(1,e*this.volumes.music*.55))}get now(){return this.ctx?this.ctx.currentTime:0}_env(t,e,n,i,a,r=0){const o=t.gain;o.cancelScheduledValues(e),o.setValueAtTime(1e-4,e),o.linearRampToValueAtTime(i,e+n),o.exponentialRampToValueAtTime(Math.max(1e-4,r||1e-4),e+n+a)}_osc(t,e,n,i,a,r,o={}){const c=this.ctx,l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,n),o.to&&l.frequency.exponentialRampToValueAtTime(o.to,n+(o.glide||i)),o.detune&&(l.detune.value=o.detune);const h=c.createGain();return this._env(h,n,o.attack||.005,a,i),l.connect(h),h.connect(r||this.sfxBus),o.reverb&&h.connect(this.reverbSend),l.start(n),l.stop(n+(o.attack||.005)+i+.05),l}_noise(t,e,n,i,a,r,o,c={}){const l=this.ctx,h=l.createBufferSource();h.buffer=this.noiseBuf,h.loop=!0;const u=l.createBiquadFilter();u.type=i,u.frequency.setValueAtTime(a,t),c.to&&u.frequency.exponentialRampToValueAtTime(c.to,t+e),u.Q.value=r||1;const f=l.createGain();this._env(f,t,c.attack||.002,n,e),h.connect(u),u.connect(f),f.connect(o||this.sfxBus),c.reverb&&f.connect(this.reverbSend),h.start(t,Math.random()*1.5),h.stop(t+e+.1)}footstep(t="concrete",e=250){if(!this.ctx||this.sample("step"+(1+Math.floor(Math.random()*6)),Ue(e/300,.35,1)*.55,.92+Math.random()*.16))return;const n=this.now,i=Ue(e/300,.35,1)*.32,a=t==="metal"?2400:t==="ice"?3200:t==="sand"?900:1500;this._noise(n,.07,i,"bandpass",a*(.85+Math.random()*.3),1.2),this._osc("sine",90+Math.random()*30,n,.06,i*.7,null,{to:50}),t==="metal"&&this._osc("triangle",1800+Math.random()*400,n,.08,i*.15)}jump(){if(!this.ctx)return;const t=this.now;if(this.sample("step"+(1+Math.floor(Math.random()*6)),.3,1.08+Math.random()*.08)){this._noise(t+.01,.12,.05,"bandpass",900,.6,null,{to:2600});return}this._noise(t,.09,.16,"highpass",1800,.7,null,{to:4e3}),this._osc("sine",140,t,.08,.12,null,{to:220})}land(t=.5,e="concrete"){if(!this.ctx)return;const n=this.now,i=Ue(t,.15,1);if(this.sample(i>.7?"land_heavy":"land",.25+i*.45,.95+Math.random()*.1)){this._osc("sine",110,n,.1,.25*i,null,{to:45});return}this._osc("sine",120,n,.12,.45*i,null,{to:40}),this._noise(n,.1,.3*i,"lowpass",e==="metal"?3e3:1300,.8),e==="metal"&&this._osc("square",220,n,.05,.03*i,null,{to:180})}_startWind(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=500,n.Q.value=.6;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=2500;const a=t.createGain();a.gain.value=0,e.connect(n),n.connect(i),i.connect(a),a.connect(this.sfxBus),e.start(),this.wind={src:e,f:n,g:a}}setWind(t,e){if(!this.wind)return;const n=this.now,i=Ue((t-280)/1400,0,1),a=i*i*.34*(e?1:.6);this.wind.g.gain.setTargetAtTime(a,n,.12),this.wind.f.frequency.setTargetAtTime(350+i*1300,n,.15)}silenceWind(){this.wind&&this.wind.g.gain.setTargetAtTime(0,this.now,.05)}checkpoint(){if(!this.ctx)return;const t=this.now;if(this.sample("checkpoint",.8,1,!0)){this._osc("sine",1568,t+.08,.4,.05,null,{reverb:!0});return}[784,988,1175].forEach((e,n)=>this._osc("triangle",e,t+n*.06,.35,.16,null,{reverb:!0})),this._osc("sine",1568,t+.18,.5,.08,null,{reverb:!0})}start(){if(!this.ctx)return;const t=this.now;this._osc("sawtooth",220,t,.25,.08,null,{to:880,glide:.2}),this._noise(t,.2,.08,"highpass",3e3,.5)}finish(t){if(!this.ctx)return;this.sample("finish",.7,1,!0);const e=this.now;(t?[523,659,784,1047,1319]:[523,659,784,1047]).forEach((i,a)=>{this._osc("square",i,e+a*.09,.4,.06,null,{reverb:!0}),this._osc("triangle",i*2,e+a*.09,.5,.07,null,{reverb:!0})}),this._osc("sine",130,e,.8,.2,null,{to:65})}fail(){if(!this.ctx)return;const t=this.now;this._osc("sawtooth",300,t,.35,.09,null,{to:70}),this._noise(t,.35,.18,"lowpass",2e3,.6,null,{to:200})}respawn(){if(!this.ctx||this.sample("respawn",.6))return;const t=this.now;this._osc("sine",300,t,.25,.12,null,{to:900,reverb:!0})}coin(t=1){if(!this.ctx||this.sample("coin",.7,t*1.1))return;const e=this.now;this._osc("square",1318*t,e,.06,.05),this._osc("square",1760*t,e+.05,.18,.05,null,{reverb:!0})}core(){if(!this.ctx)return;const t=this.now;if(this.sample("core",.55,1.2,!0)){[880,1319].forEach((e,n)=>this._osc("sine",e,t+n*.08,.6,.05,null,{reverb:!0}));return}[659,880,1109,1319,1760].forEach((e,n)=>this._osc("sine",e,t+n*.05,.6,.09,null,{reverb:!0})),this._noise(t,.6,.06,"highpass",6e3,.5,null,{reverb:!0})}boost(){if(!this.ctx||this.sample("boost",.6,1.1))return;const t=this.now;this._osc("sawtooth",120,t,.35,.12,null,{to:600}),this._noise(t,.3,.2,"bandpass",800,1,null,{to:5e3})}pad(){if(!this.ctx||this.sample("pad",.75))return;const t=this.now;this._osc("sine",180,t,.4,.3,null,{to:720}),this._osc("square",360,t,.25,.05,null,{to:1440})}crumble(){if(!this.ctx||this.sample("crumble",.6,.8))return;const t=this.now;this._noise(t,.4,.2,"lowpass",900,.7,null,{to:200}),this._osc("sine",70,t,.3,.2,null,{to:35})}swish(t=!1){if(!this.ctx||this.sample(t?"heavy":"swish"+(1+Math.floor(Math.random()*6)),t?.7:.55,.9+Math.random()*.25))return;const e=this.now;this._noise(e,t?.22:.15,t?.3:.22,"bandpass",t?900:1400,2.2,null,{to:t?3500:5e3,attack:.03})}knifeHit(t=!1){this.ctx&&(this.sample("hit"+(1+Math.floor(Math.random()*3)),t?.8:.6,.95+Math.random()*.15),this._osc("sine",t?90:130,this.now,.1,t?.3:.18,null,{to:50}))}slashSound(t=0){this.ctx&&(this.sample("slash"+(1+t%3),.5,1+t*.06)||this.swish(!1))}stabSound(){this.ctx&&(this.sample("stab",.7,1.05)||this.swish(!0))}drawSound(){this.ctx&&this.sample("draw",.45,1.1)}clink(){this.ctx&&this.sample("clink"+(1+Math.floor(Math.random()*3)),.35,1.2+Math.random()*.3)}gem(t=1){this.ctx&&!this.sample("gem",.7,t)&&this.coin(t)}coinsBurst(){this.ctx&&!this.sample("coins",.7)&&this.coin(1.2)}shatter(){this.ctx&&(this.sample("gem",.8,.8),this._noise(this.now,.25,.25,"highpass",3e3,.8,null,{to:9e3}),[1568,2093,2637].forEach((t,e)=>this._osc("triangle",t,this.now+e*.04,.25,.04,null,{reverb:!0})))}milestone(t=0){if(!this.ctx)return;const e=this.now;[523,784,1047].forEach((n,i)=>this._osc("square",n*(1+t*.12),e+i*.05,.16,.05,null,{reverb:!0})),this._noise(e,.4,.12,"bandpass",1500,1,null,{to:6e3})}trick(t=1){if(!this.ctx)return;if(this.sample("trick",.35,1.2+Math.random()*.2)){setTimeout(()=>this.clink(),420+t*120);return}const e=this.now;for(let n=0;n<2+Math.floor(t*2);n++)this._noise(e+n*.07,.08,.08,"bandpass",2400+n*400,3,null,{attack:.02});this._osc("triangle",2600,e+.05,.05,.02)}flick(){if(!this.ctx)return;const t=this.now;this._osc("square",2200+Math.random()*400,t,.03,.04),this._noise(t,.04,.06,"highpass",5e3,1)}uiHover(){this.ctx&&(this.sample("ui_hover",.35)||this._osc("sine",1800,this.now,.035,.03))}uiClick(){if(!this.ctx||this.sample("ui_click",.6))return;const t=this.now;this._osc("triangle",900,t,.05,.08),this._osc("sine",1400,t+.02,.06,.05)}uiBack(){this.ctx&&(this.sample("ui_back",.6)||this._osc("triangle",700,this.now,.07,.07,null,{to:450}))}error(){if(!this.ctx||this.sample("error",.6))return;const t=this.now;this._osc("square",200,t,.12,.05),this._osc("square",150,t+.12,.15,.05)}purchase(){if(!this.ctx||this.sample("purchase",.7))return;const t=this.now;[1046,1318,1568].forEach((e,n)=>this._osc("triangle",e,t+n*.05,.2,.08,null,{reverb:!0}))}reelTick(t=1){this.ctx&&(this.sample("reel",.5,t)||this._osc("square",1600*t,this.now,.025,.05))}reveal(t=0){if(!this.ctx)return;this.sample("reveal",.5+t*.06,.9+t*.05,!0);const e=this.now,n=392*Math.pow(1.122,t);[1,1.25,1.5,2,2.5].slice(0,3+Math.min(2,Math.floor(t/2))).forEach((a,r)=>{this._osc("sawtooth",n*a,e+r*.04,1.2,.04,null,{reverb:!0,attack:.02}),this._osc("sine",n*a*2,e+r*.04,1.4,.05,null,{reverb:!0})}),t>=4&&this._noise(e,1.2,.08,"highpass",7e3,.5,null,{reverb:!0}),this._osc("sine",80,e,.6,.3,null,{to:40})}levelUp(){if(!this.ctx)return;this.sample("levelup",.7);const t=this.now;[523,659,784,1047,784,1047,1319].forEach((e,n)=>this._osc("square",e,t+n*.07,.25,.05,null,{reverb:!0}))}streak(t){if(!this.ctx)return;const e=600*Math.pow(1.06,Math.min(t,24));this._osc("triangle",e,this.now,.08,.05)}playMusic(t){this.ctx&&(this.music&&this.music.track===t||(this.stopMusic(),this.music=new rp(this,t),this.music.start()))}stopMusic(){this.music&&(this.music.stop(),this.music=null)}}const Vl=["run1","run2","run3","run4","run5","run6"];let Fo=Math.floor(Math.random()*Vl.length);class rp{constructor(t,e){this.e=t,this.track=e;const n=document.createElement("audio");n.preload="auto",n.loop=e==="menu",this.el=n;const i=t.ctx;this.out=i.createGain(),this.out.gain.value=0,this.out.connect(t.musicBus),this.routed=!1;try{i.createMediaElementSource(n).connect(this.out),this.routed=!0}catch{}n.addEventListener("ended",()=>{!this.stopped&&!n.loop&&this.next()}),n.addEventListener("error",()=>this.fallback())}file(){return this.track==="menu"?"menu":Vl[Fo%Vl.length]}start(){this.el.src=`assets/music/${this.file()}.mp3`;const t=this.el.play();t&&t.catch&&t.catch(()=>{});const e=this.e.ctx.currentTime;this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(1e-4,e),this.out.gain.linearRampToValueAtTime(.95,e+1.4),this.e.applyVolumes()}next(){Fo++,this.el.src=`assets/music/${this.file()}.mp3`;const t=this.el.play();t&&t.catch&&t.catch(()=>{})}fallback(){this.stopped||this.synth||(this.synth=new lp(this.e,this.track),this.synth.start())}stop(){this.stopped=!0,this.track!=="menu"&&Fo++;const t=this.e.ctx.currentTime;this.out.gain.cancelScheduledValues(t),this.out.gain.setValueAtTime(this.out.gain.value,t),this.out.gain.linearRampToValueAtTime(1e-4,t+.5);const e=this.el;setTimeout(()=>{e.pause(),e.removeAttribute("src"),e.load();try{this.out.disconnect()}catch{}},600),this.synth&&this.synth.stop()}}const op=[0,2,3,5,7,8,10];class lp{constructor(t,e){this.e=t,this.track=e,this.bpm=e==="menu"?96:128,this.step=0,this.timer=null,this.out=t.ctx.createGain(),this.out.gain.value=0,this.filter=t.ctx.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=e==="menu"?2600:5200,this.out.connect(this.filter),this.filter.connect(t.musicBus),this.delay=t.ctx.createDelay(1),this.delay.delayTime.value=60/this.bpm*.75,this.fb=t.ctx.createGain(),this.fb.gain.value=.3,this.delay.connect(this.fb),this.fb.connect(this.delay),this.delay.connect(this.out),this.nextTime=0,this.prog=e==="menu"?[0,5,3,4]:[0,0,5,6,3,3,4,4],this.root=57}midi(t){return 440*Math.pow(2,(t-69)/12)}degree(t,e=0){const n=(t%7+7)%7,i=Math.floor(t/7);return this.root+op[n]+12*(i+e)}start(){const t=this.e.ctx;this.nextTime=t.currentTime+.1,this.out.gain.setTargetAtTime(1,t.currentTime,.8),this.timer=setInterval(()=>this.schedule(),50)}stop(){clearInterval(this.timer);const t=this.e.ctx;this.out.gain.setTargetAtTime(0,t.currentTime,.3);const e=this.out;setTimeout(()=>{try{e.disconnect()}catch{}},2e3)}schedule(){const t=this.e.ctx;if(t.state!=="running"){this.nextTime=t.currentTime+.1;return}const e=60/this.bpm/4;for(;this.nextTime<t.currentTime+.2;)this.playStep(this.step,this.nextTime,e),this.step++,this.nextTime+=e}voice(t,e,n,i,a,r={}){const o=this.e.ctx,c=o.createOscillator();c.type=t,c.frequency.value=e,r.detune&&(c.detune.value=r.detune);const l=o.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(a,n+(r.a||.01)),l.gain.setValueAtTime(a*(r.s||.7),n+i*.6),l.gain.exponentialRampToValueAtTime(1e-4,n+i+(r.r||.1));let h=c;if(r.lp){const u=o.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(r.lp,n),r.lpTo&&u.frequency.exponentialRampToValueAtTime(r.lpTo,n+i),u.Q.value=r.q||4,c.connect(u),h=u}h.connect(l),l.connect(this.out),r.send&&l.connect(this.delay),c.start(n),c.stop(n+i+(r.r||.1)+.05)}kick(t,e=.55){const n=this.e.ctx,i=n.createOscillator();i.frequency.setValueAtTime(150,t),i.frequency.exponentialRampToValueAtTime(42,t+.12);const a=n.createGain();a.gain.setValueAtTime(e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.32),i.connect(a),a.connect(this.out),i.start(t),i.stop(t+.35),this.out.gain.setValueAtTime(.55,t),this.out.gain.linearRampToValueAtTime(1,t+.18)}hat(t,e=.06,n=!1){const i=this.e.ctx,a=i.createBufferSource();a.buffer=this.e.noiseBuf;const r=i.createBiquadFilter();r.type="highpass",r.frequency.value=8e3;const o=i.createGain();o.gain.setValueAtTime(e,t),o.gain.exponentialRampToValueAtTime(1e-4,t+(n?.18:.04)),a.connect(r),r.connect(o),o.connect(this.out),a.start(t,Math.random()),a.stop(t+.2)}snare(t,e=.18){const n=this.e.ctx,i=n.createBufferSource();i.buffer=this.e.noiseBuf;const a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=1800,a.Q.value=.8;const r=n.createGain();r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.2),i.connect(a),a.connect(r),r.connect(this.out),r.connect(this.e.reverbSend),i.start(t,Math.random()),i.stop(t+.25),this.voice("triangle",190,t,.06,.12,{r:.05})}playStep(t,e,n){const i=Math.floor(t/16),a=t%16,r=this.prog[i%this.prog.length],o=Math.floor(i/8)%4;if(this.track==="menu"){if(a===0&&[0,2,4,7].forEach((c,l)=>{const h=this.midi(this.degree(r+c,0));this.voice("sawtooth",h,e,n*16,.035,{a:.6,r:.8,lp:900,q:1,detune:l*6-9}),this.voice("sawtooth",h,e,n*16,.025,{a:.6,r:.8,lp:900,q:1,detune:9-l*6})}),a%4===0&&this.voice("triangle",this.midi(this.degree(r,-2)),e,n*3,.16,{r:.05}),o>0&&a%2===0){const c=[0,2,4,7,9,7,4,2],l=this.midi(this.degree(r+c[a/2%8],1));this.voice("square",l,e,n*1.2,.03,{lp:2400,send:!0,r:.05})}o>=2&&((a===0||a===8)&&this.kick(e,.35),(a===4||a===12)&&this.snare(e,.08),a%2===1&&this.hat(e,.025))}else{a%4===0&&this.kick(e,.5),(a===4||a===12)&&this.snare(e,.15),a%2===1&&this.hat(e,.05,a===7||a===15),(a%2===0||a===15)&&this.hat(e,.02);const c=this.degree(r,-2);if((a%4===2||a%4===3)&&this.voice("sawtooth",this.midi(c),e,n*.9,.12,{lp:700,lpTo:200,q:8,r:.03}),a%4===0&&this.voice("square",this.midi(c-12),e,n*1.5,.08,{lp:300,r:.03}),o!==0||i%2===1){const l=[0,4,7,9,7,4,11,7,0,4,7,12,9,7,4,2],h=this.degree(r+l[a]%7+7*Math.floor(l[a]/7)*0,1)+(l[a]>=7?12:0);this.voice("sawtooth",this.midi(h),e,n*.8,.028,{lp:3500,lpTo:1200,q:3,send:!0,r:.04})}a===0&&i%2===0&&[0,2,4].forEach((l,h)=>{const u=this.midi(this.degree(r+l,0));this.voice("sawtooth",u,e,n*30,.02,{a:.3,r:.6,lp:1400,q:1,detune:h*7-7})})}}}const lt=new ap,Cd=800,zo=301.993;function cp(s,t=1){const e=Cd*t,n=zo*zo-2*e*s;return n<=0?.2:(zo+Math.sqrt(n))/e}const hp={0:{gain:0,vmax:250,safety:.78},1:{gain:8,vmax:330,safety:.8},2:{gain:16,vmax:470,safety:.82},3:{gain:24,vmax:620,safety:.8},4:{gain:30,vmax:760,safety:.8}};class up{constructor(t){var e;this.def=t,this.rng=new Zi(t.seed||t.id||1),this.tier=hp[(e=t.tier)!=null?e:1],this.gScale=t.gravity||1,this.blocks=[],this.ramps=[],this.checkpoints=[],this.coins=[],this.cores=[],this.boosters=[],this.pads=[],this.tips=[],this.path=[],this.zones={start:null,end:null},this.heading=t.heading||0,this.last=null,this.hop=0,this.section=0,this.sectionMin=[1/0],this.style=t.blockStyle||"floating",this.coinEvery=t.coinEvery||2,this.coinCounter=0,this.blockCount=0}dir(t){return[-Math.sin(t),-Math.cos(t)]}right(t){return[Math.cos(t),-Math.sin(t)]}ext(t,e,n){return Math.abs(e)*t.hx+Math.abs(n)*t.hz}expectedSpeed(){return Math.min(this.tier.vmax,250+this.tier.gain*this.hop)}maxCenterDist(t,e){return(e||this.expectedSpeed())*cp(t,this.gScale)*this.tier.safety+16}addBlock(t,e="solid",n="top"){const i=this.style==="pillars"?null:t.thick||this.rng.float(28,56),a={min:[t.cx-t.hx,i==null?-99999:t.top-i,t.cz-t.hz],max:[t.cx+t.hx,t.top,t.cz+t.hz],kind:e,mat:n,section:this.section};return this.blocks.push(a),this.blockCount++,t.top<this.sectionMin[this.section]&&(this.sectionMin[this.section]=t.top),a}platform(t,e,n,i,a,r,o,c){const l={cx:t,top:e,cz:n,hx:i,hz:a,thick:c};return l.block=this.addBlock(l,r,o),this.path.push([t,e,n]),this.last=l,l}nextPlatform({ang:t,gap:e,hx:n,hz:i,dy:a=0,kind:r="solid",mat:o="top",speed:c=null,coin:l=!0,thick:h}){const[u,f]=this.dir(t),d=this.last,p={hx:n,hz:i},v=this.ext(d,u,f),g=this.ext(p,u,f);let m=e+v+g;const x=this.maxCenterDist(a,c);m>x&&(m=Math.max(x,v+g+36));const y=d.cx+u*m,b=d.cz+f*m,A=d.top+a;if(l&&(this.coinCounter++,this.coinCounter%this.coinEvery===0)){const S=Math.max(d.top,A)+58;this.coins.push([(d.cx+y)/2,S,(d.cz+b)/2])}return this.hop++,this.platform(y,A,b,n,i,r,o,h)}size(t){const e=this.rng,n=e.range(t);if(!e.chance(.25))return[n/2,n/2];const a=n*e.float(1.3,1.9);return e.chance(.5)?[n/2,a/2]:[a/2,n/2]}start(){this.platform(0,0,0,224,224,"solid","start",64),this.zones.start={min:[-224,0,-224],max:[224,160,224]},this.spawn={pos:[0,1,96],yaw:this.heading},this.checkpoints.push({index:0,min:[-224,0,-224],max:[224,160,224],spawn:[0,1,96],yaw:this.heading,section:0})}checkpoint(t={}){const e=this.heading,n=t.gap||70,i=this.nextPlatform({ang:e,gap:n,hx:176,hz:176,dy:t.dy||0,mat:"special",thick:64});this.section++,this.sectionMin.push(i.top);const a=this.checkpoints.length,[r,o]=this.dir(e);return this.checkpoints.push({index:a,min:[i.cx-i.hx,i.top,i.cz-i.hz],max:[i.cx+i.hx,i.top+180,i.cz+i.hz],spawn:[i.cx-r*90,i.top+1,i.cz-o*90],yaw:e,section:this.section}),this.hop=0,i}finish(t={}){const e=this.heading,n=this.nextPlatform({ang:e,gap:t.gap||80,hx:240,hz:240,dy:t.dy||0,mat:"finish",thick:64});return this.zones.end={min:[n.cx-n.hx,n.top,n.cz-n.hz],max:[n.cx+n.hx,n.top+200,n.cz+n.hz]},n}hops({n:t=6,gap:e=[60,120],size:n=[112,144],dy:i=[0,0],turn:a=0,zig:r=0,kind:o="solid",jitter:c=.08,mat:l="top"}={}){const h=this.rng;let u=h.sign();for(let f=0;f<t;f++){const d=Array.isArray(a)?h.float(a[0],a[1]):a;this.heading+=d;let p=this.heading+h.float(-c,c);r&&(p+=u*r,u=-u);const[v,g]=this.size(n),m=o==="mixed"?h.chance(.35)?"fragile":"solid":o;this.nextPlatform({ang:p,gap:h.range(e),hx:v,hz:g,dy:h.range(i),kind:m,mat:m==="fragile"?"fragile":l})}}stairs({n:t=5,rise:e=[28,40],gap:n=[50,90],size:i=[112,140]}={}){this.hops({n:t,gap:n,size:i,dy:e,jitter:.12})}drop({n:t=5,fall:e=[-60,-36],gap:n=[80,140],size:i=[112,140]}={}){this.hops({n:t,gap:n,size:i,dy:e,jitter:.12})}curve({n:t=8,total:e=Math.PI/2,dir:n=null,gap:i=[60,120],size:a=[104,136]}={}){const r=Math.min(Math.abs(e),Math.PI*.85),o=this.def.heading||0,c=this.heading-o,l=n||(Math.abs(c)>.15?-Math.sign(c):this.rng.sign());this.hops({n:t,gap:i,size:a,turn:r/t*l,jitter:.04})}zigzag({n:t=8,angle:e=.55,gap:n=[60,110],size:i=[96,128]}={}){this.hops({n:t,gap:n,size:i,zig:e,jitter:.03})}pillars({n:t=8,gap:e=[70,120],size:n=[56,72]}={}){this.hops({n:t,gap:e,size:n,jitter:.15})}fragile({n:t=6,gap:e=[60,110],size:n=[104,128]}={}){this.hops({n:t,gap:e,size:n,kind:"fragile",jitter:.1})}booster({power:t=650,gap:e=[320,420],landSize:n=200}={}){const i=this.heading,a=this.nextPlatform({ang:i,gap:70,hx:112,hz:112,mat:"special"}),[r,o]=this.dir(i);this.boosters.push({min:[a.cx-80,a.top,a.cz-80],max:[a.cx+80,a.top+40,a.cz+80],dir:[r,0,o],power:t,pos:[a.cx,a.top,a.cz]});const c=this.rng.range(e);this.nextPlatform({ang:i,gap:c,hx:n/2,hz:n/2,speed:t*.95,coin:!0})}pad({power:t=720,rise:e=[180,240],gap:n=[160,240]}={}){const i=this.heading,a=this.nextPlatform({ang:i,gap:70,hx:112,hz:112,mat:"special"});this.pads.push({min:[a.cx-70,a.top,a.cz-70],max:[a.cx+70,a.top+30,a.cz+70],power:t,pos:[a.cx,a.top,a.cz]});const r=this.rng.range(e),o=Cd*this.gScale,c=t*t-2*o*r,l=(t+Math.sqrt(Math.max(0,c)))/o,u=Math.max(250,this.expectedSpeed())*l*.8,[f,d]=[140,140],[p,v]=this.dir(i),g=Math.min(this.rng.range(n)+a.hx+f,u);this.hop++,this.platform(a.cx+p*g,a.top+r,a.cz+v*g,f,d,"solid","top")}long({n:t=3,gap:e=[200,300],size:n=[140,180]}={}){for(let i=0;i<t;i++){const[a,r]=this.size(n);this.nextPlatform({ang:this.heading+this.rng.float(-.1,.1),gap:this.rng.range(e),hx:a,hz:r})}}ice({n:t=5,gap:e=[70,120],size:n=[128,176]}={}){this.hops({n:t,gap:e,size:n,kind:"ice",mat:"ice",jitter:.1})}turn(t){this.heading+=t}tip(t,e={}){const n=this.last;this.tips.push({text:t,min:[n.cx-n.hx-40,n.top-20,n.cz-n.hz-40],max:[n.cx+n.hx+40,n.top+200,n.cz+n.hz+40],keys:e.keys||null})}secret(t=!0){const e=this.last,n=this.rng.sign(),[i,a]=this.right(this.heading),[r,o]=this.dir(this.heading),c=this.rng.float(340,400),l=this.rng.float(-40,60),h=e.cx+i*c*n+r*l,u=e.cz+a*c*n+o*l,f=e.top+this.rng.float(10,40);this.addBlock({cx:h,top:f,cz:u,hx:44,hz:44,thick:36},"solid","special"),t&&this.cores.push([h,f+48,u])}snapHeading(){const t=Math.round(this.heading/(Math.PI/2));this.heading=t*(Math.PI/2)}surf({ramps:t=4,length:e=[1400,2200],drop:n=[140,220],shift:i=[80,220],halfBase:a=288,height:r=400,slope:o=.12,flipChance:c=.35}={}){this.snapHeading();const l=this.rng,h=this.heading,[u,f]=this.dir(h),[d,p]=this.right(h),v=this.last;let g=0,m=this.ext(v,u,f)+40,x=v.top-50,y=1;const b=v.cx,A=v.cz;for(let k=0;k<t;k++){const F=l.range(e),D=g+y*a*.5,O=x-F*o,V=(pt,_t,Bt)=>[b+u*pt+d*_t,Bt,A+f*pt+p*_t],$=m+F,Y=x-r,G=O-r,ct={L0:V(m,D-a,Y),R0:V(m,D+a,Y),T0:V(m,D,x),L1:V($,D-a,G),R1:V($,D+a,G),T1:V($,D,O)};this.ramps.push({pts:ct,section:this.section}),this.sectionMin[this.section]=Math.min(this.sectionMin[this.section],G);for(let pt=1;pt<=3;pt++){const _t=m+F*pt/4,Bt=x-(_t-m)*o,ue=D-y*a*.42;this.coins.push(V(_t,ue,Bt-r*.42+40))}this.path.push(V(m+F/2,D-y*a*.4,(x+O)/2-r*.4)),g=D-y*a*.42,m=$+l.float(140,260),x=O-l.range(n),l.chance(c)&&(y=-y),g+=l.float(-1,1)*l.range(i)*.5}const S=x+10-r*.35,T=b+u*(m+420)+d*g,C=A+f*(m+420)+p*g,M=Math.abs(u)>.5?480:360,_=Math.abs(u)>.5?360:480;this.platform(T,S,C,M,_,"solid","special",80),this.hop=4}surfCheckpoint(){const t=this.last,[e,n]=this.dir(this.heading);this.section++,this.sectionMin.push(t.top),this.checkpoints.push({index:this.checkpoints.length,min:[t.cx-t.hx,t.top,t.cz-t.hz],max:[t.cx+t.hx,t.top+200,t.cz+t.hz],spawn:[t.cx-e*200,t.top+1,t.cz-n*200],yaw:this.heading,section:this.section}),this.boosters.push({min:[t.cx+e*200-90,t.top,t.cz+n*200-90],max:[t.cx+e*200+90,t.top+40,t.cz+n*200+90],dir:[e,0,n],power:520,pos:[t.cx+e*200,t.top,t.cz+n*200]})}surfFinish(){const t=this.last;t.block.mat="finish",this.zones.end={min:[t.cx-t.hx,t.top,t.cz-t.hz],max:[t.cx+t.hx,t.top+220,t.cz+t.hz]}}build(){let t=1/0,e=-1/0;const n=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0],a=l=>{for(let h=0;h<3;h++)n[h]=Math.min(n[h],l[h]),i[h]=Math.max(i[h],l[h])};for(const l of this.blocks)t=Math.min(t,l.max[1]),e=Math.max(e,l.max[1]),a([l.min[0],l.max[1],l.min[2]]),a(l.max);for(const l of this.ramps)for(const h of Object.keys(l.pts))a(l.pts[h]),t=Math.min(t,l.pts[h][1]);const r=t-(this.ramps.length?120:190);for(const l of this.blocks)l.min[1]<-9999&&(l.min[1]=r-40);const o=this.sectionMin.map((l,h)=>{var f;const u=(f=this.sectionMin[h+1])!=null?f:l;return Math.min(l,u)-(this.ramps.length?420:260)});let c=0;for(let l=1;l<this.path.length;l++){const h=this.path[l-1],u=this.path[l];c+=Math.hypot(u[0]-h[0],u[2]-h[2])+Math.abs(u[1]-h[1])*.3}return{blocks:this.blocks,ramps:this.ramps,checkpoints:this.checkpoints,coins:this.coins,cores:this.cores,boosters:this.boosters,pads:this.pads,tips:this.tips,path:this.path,zones:this.zones,spawn:this.spawn,failY:r,killBelow:o,bounds:{min:n,max:i},length:c}}}const Oo=.03125;let dp=1;class Gc{constructor(t,e={}){this.id=dp++,this.planes=t,this.min=e.min||[-1/0,-1/0,-1/0],this.max=e.max||[1/0,1/0,1/0],this.solid=e.solid!==!1,this.active=!0,this.kind=e.kind||"solid",this.material=e.material||"floor",this.data=e.data||null,this.visualPlanes=e.visualPlanes||t,this.stamp=0}}function ti(s,t,e,n){return{n:[s,t,e],d:n}}function Rd(s,t,e){const n=[[1,0,0,e[0]],[-1,0,0,-t[0]],[0,1,0,e[1]],[0,-1,0,-t[1]],[0,0,1,e[2]],[0,0,-1,-t[2]]],i=s.slice();for(const a of n)s.some(o=>Math.abs(o.n[0]-a[0])<1e-6&&Math.abs(o.n[1]-a[1])<1e-6&&Math.abs(o.n[2]-a[2])<1e-6)||i.push(ti(a[0],a[1],a[2],a[3]));return i}function Ao(s,t,e={}){const n=[ti(1,0,0,t[0]),ti(-1,0,0,-s[0]),ti(0,1,0,t[1]),ti(0,-1,0,-s[1]),ti(0,0,1,t[2]),ti(0,0,-1,-s[2])];return new Gc(n,{...e,min:s.slice(),max:t.slice(),visualPlanes:n})}function fp(s,t={}){const e=[[s.L0,s.T0,s.T1,s.L1],[s.R0,s.R1,s.T1,s.T0],[s.L0,s.L1,s.R1,s.R0],[s.L0,s.R0,s.T0],[s.L1,s.T1,s.R1]],n=[s.L0,s.R0,s.T0,s.L1,s.R1,s.T1],i=[0,0,0];for(const l of n)i[0]+=l[0]/6,i[1]+=l[1]/6,i[2]+=l[2]/6;const a=e.map(l=>{const h=l[0],u=l[1],f=l[2];let d=Yi([u[0]-h[0],u[1]-h[1],u[2]-h[2]],[f[0]-h[0],f[1]-h[1],f[2]-h[2]]);const p=Math.hypot(d[0],d[1],d[2]);d=[d[0]/p,d[1]/p,d[2]/p];let v=Ai(d,h);return Ai(d,i)-v>0&&(d=[-d[0],-d[1],-d[2]],v=-v),{n:d,d:v}}),r=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(const l of n)for(let h=0;h<3;h++)r[h]=Math.min(r[h],l[h]),o[h]=Math.max(o[h],l[h]);const c=Rd(a,r,o);return new Gc(c,{...t,min:r,max:o,visualPlanes:a})}function fo(s){const t=s.visualPlanes,e=[];for(let n=0;n<t.length;n++){const i=t[n],a=i.n;let r=Math.abs(a[1])<.99?[0,1,0]:[1,0,0],o=Yi(r,a);o=gp(o);let c=Yi(a,o);const l=[a[0]*i.d,a[1]*i.d,a[2]*i.d],h=65536;let u=[xi(l,xi(Li(o,-h),Li(c,-h))),xi(l,xi(Li(o,h),Li(c,-h))),xi(l,xi(Li(o,h),Li(c,h))),xi(l,xi(Li(o,-h),Li(c,h)))];for(let f=0;f<t.length&&u.length>=3;f++)f!==n&&(u=pp(u,t[f]));u.length>=3&&mp(u,a)>.01&&e.push({verts:u,normal:a.slice(),planeIndex:n})}return e}function pp(s,t){const e=[],n=t.n;for(let i=0;i<s.length;i++){const a=s[i],r=s[(i+1)%s.length],o=Ai(n,a)-t.d,c=Ai(n,r)-t.d,l=o<=1e-4,h=c<=1e-4;if(l&&e.push(a),l!==h){const u=o/(o-c);e.push([a[0]+(r[0]-a[0])*u,a[1]+(r[1]-a[1])*u,a[2]+(r[2]-a[2])*u])}}return e}function mp(s,t){let e=[0,0,0];for(let n=0;n<s.length;n++){const i=s[n],a=s[(n+1)%s.length];e=xi(e,Yi(i,a))}return Math.abs(Ai(e,t))*.5}function Ai(s,t){return s[0]*t[0]+s[1]*t[1]+s[2]*t[2]}function Yi(s,t){return[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]]}function xi(s,t){return[s[0]+t[0],s[1]+t[1],s[2]+t[2]]}function Li(s,t){return[s[0]*t,s[1]*t,s[2]*t]}function gp(s){const t=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]}const Di=256;class vp{constructor(){this.brushes=[],this.grid=new Map,this.stamp=1}clear(){this.brushes.length=0,this.grid.clear()}_key(t,e){return t*73856093^e*19349663}add(t){this.brushes.push(t);const e=Math.floor(t.min[0]/Di),n=Math.floor(t.max[0]/Di),i=Math.floor(t.min[2]/Di),a=Math.floor(t.max[2]/Di);t._cells=[];for(let r=e;r<=n;r++)for(let o=i;o<=a;o++){const c=this._key(r,o);let l=this.grid.get(c);l||(l=[],this.grid.set(c,l)),l.push(t),t._cells.push(c)}return t}remove(t){const e=this.brushes.indexOf(t);if(e>=0&&this.brushes.splice(e,1),t._cells)for(const n of t._cells){const i=this.grid.get(n);if(!i)continue;const a=i.indexOf(t);a>=0&&i.splice(a,1),i.length===0&&this.grid.delete(n)}}query(t,e,n){n.length=0;const i=++this.stamp,a=Math.floor(t[0]/Di),r=Math.floor(e[0]/Di),o=Math.floor(t[2]/Di),c=Math.floor(e[2]/Di);for(let l=a;l<=r;l++)for(let h=o;h<=c;h++){const u=this.grid.get(this._key(l,h));if(u)for(let f=0;f<u.length;f++){const d=u[f];d.stamp!==i&&(d.stamp=i,!(d.max[0]<t[0]||d.min[0]>e[0]||d.max[1]<t[1]||d.min[1]>e[1]||d.max[2]<t[2]||d.min[2]>e[2])&&n.push(d))}}return n}trace(t,e,n,i,a){a=a||Vc(),a.fraction=1,a.startsolid=!1,a.allsolid=!1,a.brush=null,a.normal[0]=0,a.normal[1]=0,a.normal[2]=0;const r=Bo,o=Ho;for(let h=0;h<3;h++)r[h]=Math.min(t[h],e[h])+n[h]-1,o[h]=Math.max(t[h],e[h])+i[h]+1;const c=this.query(r,o,Rh);for(let h=0;h<c.length;h++){const u=c[h];if(!(!u.active||!u.solid)&&(xp(t,e,n,i,u,a),a.allsolid))break}const l=a.fraction;return a.endpos[0]=t[0]+(e[0]-t[0])*l,a.endpos[1]=t[1]+(e[1]-t[1])*l,a.endpos[2]=t[2]+(e[2]-t[2])*l,a}overlapKind(t,e,n,i){for(let r=0;r<3;r++)Bo[r]=t[r]+e[r],Ho[r]=t[r]+n[r];const a=this.query(Bo,Ho,Rh);for(const r of a)if(r.kind===i&&r.active)return r;return null}}const Bo=[0,0,0],Ho=[0,0,0],Rh=[];function Vc(){return{fraction:1,endpos:[0,0,0],normal:[0,0,0],brush:null,startsolid:!1,allsolid:!1}}function xp(s,t,e,n,i,a){let r=-1,o=1,c=null,l=!1,h=!1;const u=i.planes;for(let f=0;f<u.length;f++){const d=u[f],p=d.n,v=p[0]*(p[0]<0?n[0]:e[0])+p[1]*(p[1]<0?n[1]:e[1])+p[2]*(p[2]<0?n[2]:e[2]),g=d.d-v,m=p[0]*s[0]+p[1]*s[1]+p[2]*s[2]-g,x=p[0]*t[0]+p[1]*t[1]+p[2]*t[2]-g;if(x>0&&(l=!0),m>0&&(h=!0),m>0&&(x>=Oo||x>=m))return;if(!(m<=0&&x<=0))if(m>x){let y=(m-Oo)/(m-x);y<0&&(y=0),y>r&&(r=y,c=d)}else{let y=(m+Oo)/(m-x);y>1&&(y=1),y<o&&(o=y)}}if(!h){a.startsolid=!0,l||(a.allsolid=!0),a.fraction=0,a.brush=i;return}r<o&&r>-1&&r<a.fraction&&(r<0&&(r=0),a.fraction=r,a.normal[0]=c.n[0],a.normal[1]=c.n[1],a.normal[2]=c.n[2],a.brush=i)}function yp(s,t,e,n,i,a,r=0,o={}){const c=[];for(let u=0;u<n;u++){const f=r+(u+.5)*(Math.PI*2/n),d=Math.cos(f),p=Math.sin(f),v=e*Math.cos(Math.PI/n);c.push(ti(d,0,p,d*s+p*t+v))}c.push(ti(0,1,0,a),ti(0,-1,0,-i));const l=[s-e,i,t-e],h=[s+e,a,t+e];return new Gc(Rd(c,l,h),{...o,min:l,max:h,visualPlanes:c})}function bp(s,t={}){if(s.shape==="hex"||s.shape==="round"){const e=(s.min[0]+s.max[0])/2,n=(s.min[2]+s.max[2])/2,i=Math.min(s.max[0]-s.min[0],s.max[2]-s.min[2])/2,a=s.shape==="hex"?6:12;return yp(e,n,i/Math.cos(Math.PI/a),a,s.min[1],s.max[1],0,t)}return Ao(s.min,s.max,t)}const bs={tickRate:100,gravity:800,accelerate:6.5,airAccelerate:220,airCap:33,friction:6.2,stopSpeed:100,maxSpeed:290,jumpImpulse:318,boostLift:1.15,fallGravity:1.25,maxVelocity:3500,stepSize:18,minWalkNormal:.7,nonJumpVelocity:140},$l=[-16,0,-16],no=[16,72,16],Ph=64,_p=5;class Mp{constructor(){this.origin=[0,0,0],this.velocity=[0,0,0],this.onGround=!1,this.groundBrush=null,this.groundNormal=[0,1,0],this.yaw=0,this.pitch=0,this.jumpHeldLast=!1,this.gravityScale=1,this.surfing=!1,this.events=[],this.lastLandSpeed=0,this.airTicks=0,this.groundTicks=0}reset(t,e=0){this.origin=t.slice(),this.velocity=[0,0,0],this.onGround=!1,this.groundBrush=null,this.yaw=e,this.pitch=0,this.airTicks=0,this.groundTicks=0,this.surfing=!1}horizontalSpeed(){return Math.hypot(this.velocity[0],this.velocity[2])}}const Sa=Vc(),kh=Vc(),Ge=[0,0,0];function Lh(s,t,e,n){const i=(s[0]*t[0]+s[1]*t[1]+s[2]*t[2])*n;e[0]=s[0]-t[0]*i,e[1]=s[1]-t[1]*i,e[2]=s[2]-t[2]*i;const a=e[0]*t[0]+e[1]*t[1]+e[2]*t[2];a<0&&(e[0]-=t[0]*a,e[1]-=t[1]*a,e[2]-=t[2]*a)}class wp{constructor(t){this.world=t,this.params={...bs}}traceHull(t,e,n){return this.world.trace(t,e,$l,no,n)}tick(t,e,n){const i=this.params;if(t.events.length=0,t.ladderCooldown>0&&t.ladderCooldown--,e.ladder&&!(t.ladderCooldown>0)){this.ladderMove(t,e,n);return}const a=i.gravity*t.gravityScale,r=()=>t.velocity[1]<0?a*i.fallGravity:a;if(t.onGround||(t.velocity[1]-=r()*.5*n),e.jump&&(e.autoHop||!t.jumpHeldLast)&&t.onGround){const S=-Math.sin(t.yaw),T=-Math.cos(t.yaw),C=Math.cos(t.yaw),M=-Math.sin(t.yaw);let _=S*e.forward+C*e.side,k=T*e.forward+M*e.side;const F=Math.hypot(_,k),D=Math.hypot(t.velocity[0],t.velocity[2]),O=i.maxSpeed*.96;if(F>.1&&D<O){_/=F,k/=F,t.velocity[0]+=_*(O-D),t.velocity[2]+=k*(O-D);const V=Math.hypot(t.velocity[0],t.velocity[2]);V>O&&(t.velocity[0]*=O/V,t.velocity[2]*=O/V)}t.velocity[1]=i.jumpImpulse,t.onGround=!1,t.groundBrush=null,t.events.push("jump"),t.velocity[1]-=a*.5*n}t.jumpHeldLast=e.jump,t.onGround&&t.groundTicks>=3&&this.friction(t,n),this.checkVelocity(t);const c=Math.sin(t.yaw),l=Math.cos(t.yaw),h=-c,u=-l,f=l,d=-c;let p=e.forward*i.maxSpeed,v=e.side*i.maxSpeed,g=h*p+f*v,m=u*p+d*v,x=Math.hypot(g,m),y=0,b=0;x>1e-4&&(y=g/x,b=m/x),x>i.maxSpeed&&(x=i.maxSpeed),t.onGround?this.walkMove(t,y,b,x,n):this.airMove(t,y,b,x,n);const A=t.onGround;this.categorizePosition(t),!A&&t.onGround&&(t.lastLandSpeed=-t.velocity[1],t.events.push("land")),t.onGround?t.velocity[1]=0:t.velocity[1]-=r()*.5*n,this.checkVelocity(t),t.onGround?(t.groundTicks++,t.airTicks=0):(t.airTicks++,t.groundTicks=0)}ladderMove(t,e,n){const i=e.ladder,a=i.normal,r=e.jump&&!t.jumpHeldLast;if(t.jumpHeldLast=e.jump,t.onLadder=!0,r){t.velocity[0]=a[0]*270,t.velocity[1]=160,t.velocity[2]=a[2]*270,t.ladderCooldown=30,t.onGround=!1,t.onLadder=!1,t.events.push("jump"),this.tryPlayerMove(t,n);return}let o=0;e.forward!==0&&(o=e.forward*210*(t.pitch<-.4?-1:1));const c=Math.cos(t.yaw),l=-Math.sin(t.yaw);let h=c*e.side*130,u=l*e.side*130;const f=h*a[0]+u*a[2];h-=a[0]*f,u-=a[2]*f,h-=a[0]*30,u-=a[2]*30,o>0&&t.origin[1]>i.top-40&&(h-=a[0]*220,u-=a[2]*220,o=Math.max(o,160)),t.velocity[0]=h,t.velocity[1]=o,t.velocity[2]=u,this.tryPlayerMove(t,n),this.categorizePosition(t),t.onGround&&o<=0&&(t.velocity[1]=0)}checkVelocity(t){const e=this.params.maxVelocity;for(let n=0;n<3;n++)t.velocity[n]>e?t.velocity[n]=e:t.velocity[n]<-e&&(t.velocity[n]=-e)}friction(t,e){const n=this.params,i=t.velocity,a=Math.hypot(i[0],i[1],i[2]);if(a<.1)return;let r=n.friction;t.groundBrush&&t.groundBrush.kind==="ice"&&(r*=.08);const c=(a<n.stopSpeed?n.stopSpeed:a)*r*e;let l=a-c;l<0&&(l=0),l/=a,i[0]*=l,i[1]*=l,i[2]*=l}accelerate(t,e,n,i,a,r){const o=t.velocity,c=o[0]*e+o[2]*n,l=i-c;if(l<=0)return;let h=a*r*i;h>l&&(h=l),o[0]+=h*e,o[2]+=h*n}airAccelerate(t,e,n,i,a,r){const o=t.velocity;let c=i;c>this.params.airCap&&(c=this.params.airCap);const l=o[0]*e+o[2]*n,h=c-l;if(h<=0)return;let u=a*i*r;u>h&&(u=h),o[0]+=u*e,o[2]+=u*n}walkMove(t,e,n,i,a){const r=t.velocity;r[1]=0;let o=this.params.accelerate;if(t.groundBrush&&t.groundBrush.kind==="ice"&&(o*=.15),this.accelerate(t,e,n,i,o,a),r[1]=0,Math.hypot(r[0],r[2])<1){r[0]=0,r[2]=0;return}Ge[0]=t.origin[0]+r[0]*a,Ge[1]=t.origin[1],Ge[2]=t.origin[2]+r[2]*a;const l=this.traceHull(t.origin,Ge,Sa);if(l.fraction===1){t.origin[0]=l.endpos[0],t.origin[1]=l.endpos[1],t.origin[2]=l.endpos[2],this.stayOnGround(t);return}this.stepMove(t,a),this.stayOnGround(t)}airMove(t,e,n,i,a){this.airAccelerate(t,e,n,i,this.params.airAccelerate,a),this.tryPlayerMove(t,a)}stepMove(t,e){const n=this.params,i=t.origin.slice(),a=t.velocity.slice();this.tryPlayerMove(t,e);const r=t.origin.slice(),o=t.velocity.slice();t.origin[0]=i[0],t.origin[1]=i[1],t.origin[2]=i[2],t.velocity[0]=a[0],t.velocity[1]=a[1],t.velocity[2]=a[2],Ge[0]=t.origin[0],Ge[1]=t.origin[1]+n.stepSize,Ge[2]=t.origin[2];let c=this.traceHull(t.origin,Ge,Sa);if(!c.startsolid&&!c.allsolid&&(t.origin[0]=c.endpos[0],t.origin[1]=c.endpos[1],t.origin[2]=c.endpos[2]),this.tryPlayerMove(t,e),Ge[0]=t.origin[0],Ge[1]=t.origin[1]-n.stepSize,Ge[2]=t.origin[2],c=this.traceHull(t.origin,Ge,Sa),c.fraction<1&&c.normal[1]<n.minWalkNormal){t.origin[0]=r[0],t.origin[1]=r[1],t.origin[2]=r[2],t.velocity[0]=o[0],t.velocity[1]=o[1],t.velocity[2]=o[2];return}!c.startsolid&&!c.allsolid&&(t.origin[0]=c.endpos[0],t.origin[1]=c.endpos[1],t.origin[2]=c.endpos[2]);const l=t.origin,h=(r[0]-i[0])**2+(r[2]-i[2])**2,u=(l[0]-i[0])**2+(l[2]-i[2])**2;h>u?(t.origin[0]=r[0],t.origin[1]=r[1],t.origin[2]=r[2],t.velocity[0]=o[0],t.velocity[1]=o[1],t.velocity[2]=o[2]):(t.velocity[1]=o[1],l[1]-i[1]>1&&t.events.push("step"))}stayOnGround(t){const e=this.params,n=[t.origin[0],t.origin[1]+2,t.origin[2]],i=[t.origin[0],t.origin[1]-e.stepSize,t.origin[2]];let a=this.traceHull(t.origin,n,kh);n[0]=a.endpos[0],n[1]=a.endpos[1],n[2]=a.endpos[2],a=this.traceHull(n,i,kh),a.fraction>0&&a.fraction<1&&!a.startsolid&&a.normal[1]>=e.minWalkNormal&&Math.abs(t.origin[1]-a.endpos[1])>.5&&(t.origin[0]=a.endpos[0],t.origin[1]=a.endpos[1],t.origin[2]=a.endpos[2])}tryPlayerMove(t,e){const n=t.velocity,i=n.slice(),a=n.slice(),r=[],o=[0,0,0];let c=e,l=0,h=0;t.surfing=!1;for(let u=0;u<4&&!(n[0]===0&&n[1]===0&&n[2]===0);u++){Ge[0]=t.origin[0]+n[0]*c,Ge[1]=t.origin[1]+n[1]*c,Ge[2]=t.origin[2]+n[2]*c;const f=this.traceHull(t.origin,Ge,Sa);if(l+=f.fraction,f.allsolid)return n[0]=n[1]=n[2]=0,4;if(f.fraction>0&&(t.origin[0]=f.endpos[0],t.origin[1]=f.endpos[1],t.origin[2]=f.endpos[2],i[0]=n[0],i[1]=n[1],i[2]=n[2],r.length=0),f.fraction===1)break;const d=f.normal;if(d[1]>.7&&(h|=1),d[1]===0&&(h|=2),d[1]>.05&&d[1]<this.params.minWalkNormal&&(t.surfing=!0,t.surfNormal=[d[0],d[1],d[2]]),f.brush&&f.brush.kind==="bouncy"&&d[1]>.7&&n[1]<-200&&t.events.push("bounce"),c-=c*f.fraction,r.length>=_p){n[0]=n[1]=n[2]=0;break}let p=!1;for(let v=0;v<r.length;v++)if(d[0]*r[v][0]+d[1]*r[v][1]+d[2]*r[v][2]>.99){p=!0;break}if(p){n[0]+=d[0],n[1]+=d[1],n[2]+=d[2];continue}if(r.push([d[0],d[1],d[2]]),r.length===1&&!t.onGround)Lh(i,r[0],o,1),n[0]=i[0]=o[0],n[1]=i[1]=o[1],n[2]=i[2]=o[2];else{let v;for(v=0;v<r.length;v++){Lh(i,r[v],n,1);let m;for(m=0;m<r.length&&!(m!==v&&n[0]*r[m][0]+n[1]*r[m][1]+n[2]*r[m][2]<-1e-4);m++);if(m===r.length)break}if(v===r.length){if(r.length!==2){n[0]=n[1]=n[2]=0;break}const m=r[0],x=r[1];let y=m[1]*x[2]-m[2]*x[1],b=m[2]*x[0]-m[0]*x[2],A=m[0]*x[1]-m[1]*x[0];const S=Math.hypot(y,b,A)||1;y/=S,b/=S,A/=S;const T=y*n[0]+b*n[1]+A*n[2];n[0]=y*T,n[1]=b*T,n[2]=A*T}if(n[0]*a[0]+n[1]*a[1]+n[2]*a[2]<=0){n[0]=n[1]=n[2]=0;break}}}return l===0&&(n[0]=n[1]=n[2]=0),h}categorizePosition(t){const e=this.params;if(Ge[0]=t.origin[0],Ge[1]=t.origin[1]-2,Ge[2]=t.origin[2],t.velocity[1]>e.nonJumpVelocity){t.onGround=!1,t.groundBrush=null;return}const n=this.traceHull(t.origin,Ge,Sa);n.fraction===1||n.normal[1]<e.minWalkNormal?(t.onGround=!1,t.groundBrush=null,n.fraction<1&&n.normal[1]>.05&&(t.surfing=!0,t.surfNormal=[n.normal[0],n.normal[1],n.normal[2]])):(t.onGround=!0,t.groundBrush=n.brush,t.groundNormal[0]=n.normal[0],t.groundNormal[1]=n.normal[1],t.groundNormal[2]=n.normal[2],!n.startsolid&&n.fraction>0&&(t.origin[0]=n.endpos[0],t.origin[1]=n.endpos[1],t.origin[2]=n.endpos[2]))}}function Sp(s,t=1){const e=bs.gravity*t;return s/e*(1+1/Math.sqrt(bs.fallGravity))}const va={proto:{name:"Proto Grid",sky:{top:"#2a6fd6",horizon:"#bfe3ff",bottom:"#6d8fb0",sun:"#fff3d6",sunDir:[.4,.55,-.6],sunSize:.9994,glow:.35,clouds:.75,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#b9d8f2",density:11e-5},light:{sun:"#fff1dc",sunI:2.6,sky:"#cfe6ff",ground:"#6a5a48",hemiI:1.1,env:.55},top:{tex:"dev",base:"#e48a3c",line:"#fff4e6",label:"64",rough:.75,metal:0},side:{tex:"dev",base:"#8d949c",line:"#e8eef4",label:"32",rough:.85,metal:0},special:{tex:"dev",base:"#3c8de4",line:"#e6f2ff",label:"CP",rough:.7,metal:0},trim:"#ffb04a",trimIntensity:1.2,fail:"water",failColor:"#1f78b4",particles:"dust",decor:"pillars",accent:"#ffb347"},neon:{name:"Neon District",sky:{top:"#05010f",horizon:"#3b0f5c",bottom:"#0a0218",sun:"#ff4fd8",sunDir:[0,.12,-1],sunSize:.997,glow:.8,clouds:.15,cloudColor:"#5a1f7a",stars:.9,aurora:0,nebula:.25,planet:0,synthSun:1},fog:{color:"#1c0830",density:16e-5},light:{sun:"#ff8af0",sunI:1.2,sky:"#7a5cff",ground:"#1a0a2a",hemiI:.9,env:.9},top:{tex:"neon",base:"#0d1024",glow:"#00e5ff",rough:.35,metal:.6},side:{tex:"metal",base:"#262a3c",rough:.4,metal:.8},special:{tex:"neon",base:"#140a24",glow:"#ff3cf0",rough:.35,metal:.6},trim:"#ff2bd6",trimIntensity:3.2,fail:"void",failColor:"#b04cff",particles:"sparks",decor:"city",accent:"#00e5ff"},dunes:{name:"Sunset Dunes",sky:{top:"#3b4f9a",horizon:"#ffb46b",bottom:"#c9824f",sun:"#ffd28a",sunDir:[-.7,.12,-.7],sunSize:.9992,glow:.9,clouds:.45,cloudColor:"#ffc49a",stars:.05,aurora:0,nebula:0,planet:0},fog:{color:"#e9a877",density:13e-5},light:{sun:"#ffc78a",sunI:2.8,sky:"#ffd7b0",ground:"#7a4a2a",hemiI:.9,env:.5},top:{tex:"sand",base:"#d9a86c",rough:.9,metal:0},side:{tex:"sand",base:"#b8834f",rough:.95,metal:0},special:{tex:"tiles",base:"#3a9fb0",grout:"#d8c39a",rough:.5,metal:.1},trim:"#ffd27a",trimIntensity:1,fail:"sand",failColor:"#c08a4e",particles:"dust",decor:"mesas",accent:"#ffcf70"},glacier:{name:"Glacier Peak",sky:{top:"#061733",horizon:"#3e7aa8",bottom:"#14304d",sun:"#dff6ff",sunDir:[.3,.25,.9],sunSize:.9996,glow:.3,clouds:.2,cloudColor:"#9fc4e6",stars:.7,aurora:1,nebula:0,planet:0},fog:{color:"#5c87ad",density:14e-5},light:{sun:"#cfeeff",sunI:2,sky:"#9ad4ff",ground:"#2b4058",hemiI:1.2,env:.8},top:{tex:"ice",rough:.15,metal:.1},side:{tex:"concrete",base:"#7f97ad",rough:.7,metal:0},special:{tex:"hex",base:"#0e2a44",glow:"#6ef3ff",rough:.3,metal:.5},trim:"#6ef3ff",trimIntensity:2.2,fail:"water",failColor:"#0b3a5c",particles:"snow",decor:"crystals",accent:"#8ef0ff"},inferno:{name:"Inferno Core",sky:{top:"#12020a",horizon:"#a8241a",bottom:"#2a0505",sun:"#ff8a3a",sunDir:[.5,.2,-.8],sunSize:.998,glow:1,clouds:.6,cloudColor:"#4a0f0a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#4a0f08",density:18e-5},light:{sun:"#ff9a5a",sunI:1.8,sky:"#ff6a3a",ground:"#200404",hemiI:.8,env:.6},top:{tex:"basalt",rough:.85,metal:0},side:{tex:"basalt",rough:.9,metal:0},special:{tex:"metal",base:"#5a3a30",rough:.5,metal:.8,accent:"#ff7a1a"},trim:"#ff5a1a",trimIntensity:2.6,fail:"lava",failColor:"#ff5a1a",particles:"embers",decor:"spires",accent:"#ff7a2a"},temple:{name:"Sky Temple",sky:{top:"#3d8be6",horizon:"#f2f6ff",bottom:"#ffffff",sun:"#fffaf0",sunDir:[-.3,.7,-.5],sunSize:.9994,glow:.4,clouds:.95,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#e6efff",density:1e-4},light:{sun:"#fff6e8",sunI:3,sky:"#d9ecff",ground:"#c7b89c",hemiI:1.2,env:.7},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.25,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.35,metal:0},special:{tex:"tiles",base:"#e8c766",grout:"#8f7a3e",rough:.3,metal:.8},trim:"#ffd56a",trimIntensity:1.4,fail:"clouds",failColor:"#ffffff",particles:"petals",decor:"islands",accent:"#ffd56a"},toxic:{name:"Toxic Labs",sky:{top:"#0d1a12",horizon:"#4f6b3a",bottom:"#1a2414",sun:"#d4ff8a",sunDir:[.2,.35,.9],sunSize:.999,glow:.6,clouds:.7,cloudColor:"#3a4a2a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#2e3d22",density:17e-5},light:{sun:"#e5ffb0",sunI:1.8,sky:"#a8d080",ground:"#1a2010",hemiI:1,env:.7},top:{tex:"metal",base:"#8a929a",rough:.45,metal:.85,accent:"#e8c31a"},side:{tex:"metal",base:"#5c646c",rough:.5,metal:.85},special:{tex:"hazard",rough:.6,metal:.2},trim:"#7dff3a",trimIntensity:2.4,fail:"toxic",failColor:"#6aff2a",particles:"spores",decor:"tanks",accent:"#9dff4a"},orbit:{name:"Orbital Station",sky:{top:"#000004",horizon:"#06081a",bottom:"#000000",sun:"#ffffff",sunDir:[.8,.3,-.5],sunSize:.9997,glow:.25,clouds:0,cloudColor:"#000000",stars:1,aurora:0,nebula:1,planet:1},fog:{color:"#05060f",density:5e-5},light:{sun:"#ffffff",sunI:3,sky:"#5a6aa8",ground:"#0a0a14",hemiI:.7,env:.9},top:{tex:"hex",base:"#1c2233",glow:"#4cc9ff",rough:.35,metal:.7},side:{tex:"metal",base:"#d8dde4",rough:.35,metal:.9},special:{tex:"neon",base:"#0a1020",glow:"#ffb84c",rough:.3,metal:.6},trim:"#4cc9ff",trimIntensity:2.8,fail:"void",failColor:"#3a6aff",particles:"none",decor:"asteroids",accent:"#4cc9ff",gravity:.6},w_ruins:{name:"Marble Ruins",sky:{top:"#2f7fe6",horizon:"#d9efff",bottom:"#ffffff",sun:"#fff6e0",sunDir:[.35,.62,-.55],sunSize:.9994,glow:.35,clouds:.9,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#d6ebff",density:8e-5},light:{sun:"#fff4e2",sunI:2.9,sky:"#d7ecff",ground:"#9bb07a",hemiI:1.25,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ffd56a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"dust",decor:"none",accent:"#ffd56a"},w_sakura:{name:"Sakura Sky",sky:{top:"#6aa8f0",horizon:"#ffe1f0",bottom:"#fff4fa",sun:"#fff2f6",sunDir:[-.4,.55,-.6],sunSize:.9994,glow:.5,clouds:1,cloudColor:"#fff0f6",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#f5dceb",density:9e-5},light:{sun:"#fff0f4",sunI:2.7,sky:"#ffe6f2",ground:"#c99ab0",hemiI:1.3,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff8fc7",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"petals",decor:"none",accent:"#ff8fc7"},w_tropic:{name:"Tropic Pier",sky:{top:"#1f8fe0",horizon:"#bff3ff",bottom:"#e6fbff",sun:"#fff8e0",sunDir:[.5,.6,-.5],sunSize:.9994,glow:.45,clouds:.7,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#c8f0ff",density:7e-5},light:{sun:"#fff2d6",sunI:3,sky:"#d0f4ff",ground:"#d9c08a",hemiI:1.2,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#2fd0c0",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"none",decor:"none",accent:"#2fd0c0"},w_canyon:{name:"Red Canyon",sky:{top:"#3c74c9",horizon:"#ffd3a0",bottom:"#f6c48c",sun:"#ffe0b0",sunDir:[-.6,.35,-.7],sunSize:.9994,glow:.8,clouds:.4,cloudColor:"#ffe2c4",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#f0c49a",density:11e-5},light:{sun:"#ffd9a8",sunI:2.9,sky:"#ffe2c0",ground:"#a0603a",hemiI:1,env:.5},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff9a4a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"dust",decor:"none",accent:"#ff9a4a"},w_frost:{name:"Frost Peaks",sky:{top:"#5c9ee8",horizon:"#e8f6ff",bottom:"#ffffff",sun:"#ffffff",sunDir:[.3,.5,-.7],sunSize:.9994,glow:.4,clouds:.8,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#e4f2ff",density:12e-5},light:{sun:"#f4f9ff",sunI:2.6,sky:"#e4f2ff",ground:"#b8c8d8",hemiI:1.3,env:.6},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#7fd3ff",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"snow",decor:"none",accent:"#7fd3ff"},w_toys:{name:"Toy Blocks",sky:{top:"#2e8cff",horizon:"#bfe4ff",bottom:"#ffffff",sun:"#fffaf0",sunDir:[.4,.65,-.5],sunSize:.9994,glow:.3,clouds:.85,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#cfe8ff",density:7e-5},light:{sun:"#ffffff",sunI:2.8,sky:"#dcefff",ground:"#ffd6a0",hemiI:1.3,env:.55},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ffcc33",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"none",decor:"none",accent:"#ffcc33"},w_volcano:{name:"Volcano Rim",sky:{top:"#3a1d2e",horizon:"#ff7a3a",bottom:"#ff5a1e",sun:"#ffb070",sunDir:[.5,.2,-.6],sunSize:.9994,glow:1,clouds:.5,cloudColor:"#ff9a6a",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#8a3a2a",density:14e-5},light:{sun:"#ffb37a",sunI:2.4,sky:"#ff9a6a",ground:"#3a1a12",hemiI:.9,env:.4},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#ff7a2a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"embers",decor:"none",accent:"#ff7a2a"},w_jungle:{name:"Jungle Temple",sky:{top:"#3f8fd0",horizon:"#d8f5d0",bottom:"#e9ffe2",sun:"#fff6d6",sunDir:[-.3,.6,-.6],sunSize:.9994,glow:.5,clouds:.75,cloudColor:"#ffffff",stars:0,aurora:0,nebula:0,planet:0},fog:{color:"#cfe8c4",density:12e-5},light:{sun:"#fff1cf",sunI:2.8,sky:"#e0f5d8",ground:"#5f7f3a",hemiI:1.2,env:.55},top:{tex:"marble",base:"#f4f1ea",vein:"#a89a85",rough:.3,metal:0},side:{tex:"marble",base:"#e6dfd2",vein:"#b8a88f",rough:.4,metal:0},special:{tex:"tiles",base:"#3c8de4",grout:"#e6f2ff",rough:.4,metal:.1},trim:"#8fdc5a",trimIntensity:1.2,fail:"clouds",failColor:"#ffffff",particles:"spores",decor:"none",accent:"#8fdc5a"}},Je={facility:{base:"proto",liquid:"water",roof:!1,wall:{photo:"concrete",tint:"#d7dbe0",rough:.92,scale:1},pillar:{photo:"metal2",tint:"#c9d0d8",rough:.6,metal:.6,scale:2},floor:{photo:"tiles",tint:"#e8e4dc",rough:.55,scale:2},stem:{photo:"metal",tint:"#9aa4ae",rough:.55,metal:.7,scale:3},ceiling:{photo:"corrugated",tint:"#b9c0c8",rough:.7,metal:.5,scale:2},beam:{photo:"metal2",tint:"#8f99a4",rough:.6,metal:.7,scale:2},pitfloor:{photo:"concrete2",tint:"#7b858f",rough:1,scale:1},block:{color:"#f2851e",edge:"#3a1f06"},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e63b2e",edge:"#3a0b06"},trim:"#ffb347",lamp:"#ffe6b8",cornice:"#5d6670"},temple:{base:"dunes",liquid:"lava",roof:!1,wall:{photo:"sandbricks",tint:"#f0d6a8",rough:.95,scale:1.5},pillar:{photo:"sandtiles",tint:"#e9c58a",rough:.9,scale:1},floor:{photo:"sandtiles",tint:"#ffe0b0",rough:.85,scale:1.5},stem:{photo:"sandbricks",tint:"#c99b62",rough:.95,scale:2},ceiling:{photo:"planks",rough:.8,scale:2},beam:{photo:"planks",tint:"#b07a4a",rough:.8,scale:2},pitfloor:{photo:"rock",tint:"#5a3a28",rough:1,scale:1},block:{color:"#d9a35b",edge:"#4a2a10"},special:{color:"#2fb39a",edge:"#08332b"},fragile:{color:"#b8452a",edge:"#3a1006"},trim:"#ff9a3a",lamp:"#ffb066",cornice:"#a87a48"},neon:{base:"neon",liquid:"void",roof:!1,wall:{photo:"metal",tint:"#3a3f58",rough:.45,metal:.8,scale:2},pillar:{photo:"metal2",tint:"#22253a",rough:.35,metal:.9,scale:2},floor:{proc:"neon",base:"#0d1024",glow:"#00e5ff"},stem:{photo:"metal2",tint:"#1c1f30",rough:.4,metal:.9,scale:3},ceiling:{photo:"metal",tint:"#1a1c2a",rough:.5,metal:.8,scale:2},beam:{photo:"metal2",tint:"#2a2d44",rough:.4,metal:.9,scale:2},pitfloor:{photo:"metal2",tint:"#0c0c14",rough:.5,scale:1},block:{color:"#15182c",edge:"#0a0c18",glow:"#00e5ff"},special:{color:"#1a0f2c",edge:"#0a0612",glow:"#ff3cf0"},fragile:{color:"#2a0c14",edge:"#12040a",glow:"#ff4d4d"},trim:"#ff2bd6",lamp:"#7af7ff",cornice:"#ff2bd6"},castle:{base:"inferno",liquid:"lava",roof:!1,wall:{photo:"bricks",tint:"#b88a78",rough:.95,scale:1.5},pillar:{photo:"paving",tint:"#9a8f86",rough:.95,scale:1},floor:{photo:"paving",tint:"#c2b6a8",rough:.95,scale:1.5},stem:{photo:"rock",tint:"#7a6a62",rough:1,scale:2},ceiling:{photo:"wood",rough:.8,scale:2},beam:{photo:"wood",tint:"#7a5232",rough:.85,scale:2},pitfloor:{photo:"rock",tint:"#3a2018",rough:1,scale:1},block:{color:"#8f7d6c",edge:"#2a201a"},special:{color:"#c9a03a",edge:"#3a2a08"},fragile:{color:"#a3402a",edge:"#2a0b06"},trim:"#ff6a2a",lamp:"#ffa04a",cornice:"#6a5a50"},glacier:{base:"glacier",liquid:"water",roof:!1,wall:{photo:"ice",tint:"#cfe8ff",rough:.25,metal:.1,scale:1},pillar:{photo:"snow",tint:"#ffffff",rough:.8,scale:1},floor:{photo:"snow",tint:"#f4f9ff",rough:.85,scale:1.5},stem:{photo:"ice",tint:"#a9d4ff",rough:.3,scale:2},ceiling:{photo:"ice",rough:.3,scale:1},beam:{photo:"snow",rough:.8,scale:1},pitfloor:{photo:"rock",tint:"#33475a",rough:1,scale:1},block:{color:"#e9f6ff",edge:"#3d7fb8"},special:{color:"#5fe0ff",edge:"#0a3550"},fragile:{color:"#ff8a7a",edge:"#5a1a12"},trim:"#6ef3ff",lamp:"#bff6ff",cornice:"#8fb8d8"},lab:{base:"toxic",liquid:"toxic",roof:!0,wall:{photo:"plaster",tint:"#e6eee6",rough:.7,scale:1},pillar:{photo:"diamond",tint:"#c8ccc8",rough:.5,metal:.7,scale:2},floor:{photo:"tiles",tint:"#dfe8e0",rough:.5,scale:2},stem:{photo:"metal",tint:"#8a948e",rough:.5,metal:.8,scale:3},ceiling:{photo:"metal2",tint:"#a8b0aa",rough:.6,metal:.6,scale:2},beam:{photo:"diamond",tint:"#9aa29c",rough:.5,metal:.8,scale:2},pitfloor:{photo:"metal2",tint:"#2a332a",rough:.6,scale:1},block:{color:"#e9eef0",edge:"#2d6b3a"},special:{color:"#ffd23a",edge:"#3a2c06"},fragile:{color:"#e5483a",edge:"#3a0f0a"},trim:"#7dff3a",lamp:"#eaffd8",cornice:"#7a857c"},grid:{base:"proto",liquid:"water",roof:!1,wall:{proc:"dev",base:"#9aa3ad",line:"#eef3f8",label:"64"},pillar:{proc:"dev",base:"#7d8690",line:"#dfe6ee",label:"32"},floor:{proc:"dev",base:"#c7ccd2",line:"#ffffff",label:"128"},stem:{proc:"dev",base:"#6e7780",line:"#cfd6de",label:"16"},ceiling:{proc:"dev",base:"#8f98a2",line:"#e6ecf2",label:"64"},beam:{proc:"dev",base:"#6e7780",line:"#cfd6de",label:"16"},pitfloor:{proc:"dev",base:"#4e5862",line:"#9aa4ae",label:""},block:{color:"#ff8a1e",edge:"#3a1f06"},special:{color:"#3aa0ff",edge:"#0b2246"},fragile:{color:"#ff3d3d",edge:"#3a0606"},trim:"#ffb04a",lamp:"#ffffff",cornice:"#6e7780"},station:{base:"orbit",liquid:"void",roof:!1,wall:{photo:"metal",tint:"#d8dee6",rough:.4,metal:.8,scale:2},pillar:{photo:"diamond",tint:"#b9c2cc",rough:.4,metal:.9,scale:2},floor:{proc:"hex",base:"#1c2233",glow:"#4cc9ff"},stem:{photo:"metal2",tint:"#5a6470",rough:.4,metal:.9,scale:3},ceiling:{photo:"metal",rough:.4,metal:.8,scale:2},beam:{photo:"metal2",rough:.4,metal:.9,scale:2},pitfloor:{photo:"metal2",tint:"#0a0c14",rough:.5,scale:1},block:{color:"#cfd8e4",edge:"#24476a",glow:"#4cc9ff"},special:{color:"#ffb84c",edge:"#4a2c06"},fragile:{color:"#ff6a5a",edge:"#4a120a"},trim:"#4cc9ff",lamp:"#d8f2ff",cornice:"#8a96a4"},ruins:{base:"w_ruins",liquid:"none",roof:!1,wall:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},pillar:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},floor:{photo:"marble",tint:"#f3efe6",rough:.45,scale:1.5},stem:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},ceiling:{photo:"marble",tint:"#f3efe6",rough:.45,scale:1.5},beam:{photo:"marble",tint:"#e9e2d4",rough:.5,scale:1},pitfloor:{photo:"grass",tint:"#ffffff",rough:1,scale:8},block:{photo:"marble",tint:"#f7f3ea",rough:.4},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ffd56a",lamp:"#fff1c4",cornice:"#c9bfae",outdoor:{ground:!0,shape:"box",stem:"full",props:"ruins",gates:!0}},sakura:{base:"w_sakura",liquid:"none",roof:!1,wall:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},pillar:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},floor:{photo:"paving",tint:"#efe6f2",rough:.7,scale:1.5},stem:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},ceiling:{photo:"paving",tint:"#efe6f2",rough:.7,scale:1.5},beam:{photo:"rock",tint:"#b9a8b8",rough:.9,scale:1},pitfloor:{photo:"grass",tint:"#ffffff",rough:1,scale:6},block:{photo:"paving",tint:"#f1e8f4",rough:.7},special:{color:"#ff5fa8",edge:"#4a0b2a"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff8fc7",lamp:"#ffe0f0",cornice:"#c9a6bc",outdoor:{ground:!1,shape:"hex",stem:"none",props:"sakura",clouds:!0}},tropic:{base:"w_tropic",liquid:"water",roof:!1,wall:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},pillar:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},floor:{photo:"planks",tint:"#d6a36a",rough:.8,scale:1},stem:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},ceiling:{photo:"planks",tint:"#d6a36a",rough:.8,scale:1},beam:{photo:"wood",tint:"#8a6440",rough:.85,scale:1},pitfloor:{photo:"sand",tint:"#ffffff",rough:1,scale:6},block:{photo:"planks",tint:"#dcae78",rough:.75},special:{color:"#2fd0c0",edge:"#063a35"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#2fd0c0",lamp:"#fff6d0",cornice:"#a07850",outdoor:{ground:!1,shape:"plank",stem:"post",props:"tropic",sea:!0}},canyon:{base:"w_canyon",liquid:"none",roof:!1,wall:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},pillar:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},floor:{photo:"sandtiles",tint:"#efbd8c",rough:.85,scale:1.5},stem:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},ceiling:{photo:"sandtiles",tint:"#efbd8c",rough:.85,scale:1.5},beam:{photo:"sandbricks",tint:"#d98a58",rough:.95,scale:1},pitfloor:{photo:"sand",tint:"#f2c89a",rough:1,scale:8},block:{photo:"sandbricks",tint:"#eaa06a",rough:.9},special:{color:"#2f8fff",edge:"#0b2246"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff9a4a",lamp:"#ffe2b8",cornice:"#b06a3a",outdoor:{ground:!0,shape:"round",stem:"full",props:"canyon"}},frost:{base:"w_frost",liquid:"none",roof:!1,wall:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},pillar:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},floor:{photo:"snow",tint:"#ffffff",rough:.8,scale:1.5},stem:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},ceiling:{photo:"snow",tint:"#ffffff",rough:.8,scale:1.5},beam:{photo:"ice",tint:"#cfeeff",rough:.2,scale:1},pitfloor:{photo:"snow",tint:"#ffffff",rough:1,scale:6},block:{photo:"ice",tint:"#e3f6ff",rough:.15},special:{color:"#ff8a3d",edge:"#4a1a06"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#7fd3ff",lamp:"#eaf8ff",cornice:"#a8c4d8",outdoor:{ground:!0,shape:"box",stem:"full",props:"frost",gates:!0}},toys:{base:"w_toys",liquid:"none",roof:!1,wall:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},pillar:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},floor:{photo:"tiles",tint:"#ffffff",rough:.5,scale:2},stem:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},ceiling:{photo:"tiles",tint:"#ffffff",rough:.5,scale:2},beam:{photo:"plaster",tint:"#ffe08a",rough:.7,scale:1},pitfloor:{photo:"grass",tint:"#c8ff9a",rough:1,scale:8},block:{color:"#ff5b3d",edge:"#7a1a0a"},special:{color:"#3dbbff",edge:"#0b3a5a"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ffcc33",lamp:"#fff6d0",cornice:"#ffb84a",outdoor:{ground:!0,shape:"box",stem:"full",props:"toys",clouds:!0}},volcano:{base:"w_volcano",liquid:"lava",roof:!1,wall:{photo:"rock",tint:"#3e3433",rough:1,scale:1},pillar:{photo:"rock",tint:"#3e3433",rough:1,scale:1},floor:{photo:"rock",tint:"#6a5652",rough:.95,scale:1.5},stem:{photo:"rock",tint:"#3e3433",rough:1,scale:1},ceiling:{photo:"rock",tint:"#6a5652",rough:.95,scale:1.5},beam:{photo:"rock",tint:"#3e3433",rough:1,scale:1},pitfloor:{photo:"rock",tint:"#2a2222",rough:1,scale:6},block:{photo:"rock",tint:"#4f4442",rough:.9},special:{color:"#ffb02e",edge:"#4a2a00"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#ff7a2a",lamp:"#ffb070",cornice:"#5a3a30",outdoor:{ground:!1,shape:"hex",stem:"full",props:"volcano",sea:!0}},jungle:{base:"w_jungle",liquid:"none",roof:!1,wall:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},pillar:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},floor:{photo:"moss",tint:"#ffffff",rough:.9,scale:1.5},stem:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},ceiling:{photo:"moss",tint:"#ffffff",rough:.9,scale:1.5},beam:{photo:"bricks",tint:"#9fae8a",rough:.95,scale:1},pitfloor:{photo:"moss",tint:"#ffffff",rough:1,scale:6},block:{photo:"bricks",tint:"#b7c49e",rough:.85},special:{color:"#ffcf3a",edge:"#4a3600"},fragile:{color:"#e5674a",edge:"#3a1006"},trim:"#8fdc5a",lamp:"#fff1c4",cornice:"#6f7a5a",outdoor:{ground:!0,shape:"box",stem:"full",props:"jungle",gates:!0}}},Dh=1.12,Nt=32,Sn=176,Ha=116,pr=16,un=320,Ts=[[0,-1],[-1,0],[0,1],[1,0]],Ta=[[1,0],[0,-1],[-1,0],[0,1]];class $c{constructor(t){this.def=t,this.rng=new Zi(t.seed||1),this.h=0,this.origin=[0,0],this.y=0,this.blocks=[],this.solids=[],this.decor=[],this.liquids=[],this.lamps=[],this.signs=[],this.arrows=[],this.ladders=[],this.coins=[],this.targets=[],this.cores=[],this.boosters=[],this.pads=[],this.tips=[],this.path=[],this.checkpoints=[],this.killBelow=[],this.zones={start:null,end:null},this.stageNo=0,this.prevExitDoor=!1,this.coinEvery=t.coinEvery||2,this.coinCounter=0,this.spaces=[],this.st=Je[t.style]||null,this.out=this.st&&this.st.outdoor||null,this.props=[],this.floors=[0]}dress(t,e,{exit:n="front",sideDoor:i=null}={}){const a=this.out,r=Tp[a.props]||{},o=this.rng,c=t/2;this.floors.push(this.y);const l=(f,d,p,v={})=>this.props.push({type:f,pos:this.w(d,0,p),ry:o.float(0,Math.PI*2),...v}),h=f=>{const d=f.reduce((v,g)=>v+g[1],0);let p=o.float(0,d);for(const v of f)if((p-=v[1])<=0)return v;return f[0]};if(r.row)for(let f=90;f<e-40;f+=r.rowEvery)for(const d of[-1,1]){if(i===d&&Math.abs(f-e/2)<300)continue;const p=r.row(o);p&&l(p,d*(c+80),f,{ground:!0,reach:this.y+(p==="torch"?0:250),ry:0,s:1})}const u=Math.max(2,Math.round(e/150));for(const f of[-1,1])for(let d=0;d<u;d++){const[p,,v,g]=h(r.scatter||[["bush",1,[1,1]]]),m=f*(c+o.float(r.islands?280:170,r.islands?820:720)),x=o.float(-60,e+60),y=o.float(v[0],v[1]),b=g?o.pick(g):void 0,A=p==="rock"||p==="crystal",S={s:y,color:b,optional:d%2===1};if(A&&(S.sx=o.float(.8,1.3),S.sy=o.float(.6,1.1),S.sz=o.float(.8,1.3)),r.islands){const T=r.sea||a.sea?null:o.float(-300,-40),C=o.float(140,260),M={type:"island",pos:this.w(m,T!=null?T:0,x),s:C,sy:.9,ry:o.float(0,6.28),color:r.islandTint,optional:S.optional};T==null&&(M.sea=!0),this.props.push(M),this.props.push({type:p,pos:this.w(m,T!=null?T:0,x),ry:o.float(0,6.28),...S,sea:T==null,seaLift:4})}else l(p,m,x,{...S,ground:!!a.ground,sea:!a.ground&&!!a.sea,seaLift:A?0:6})}for(const[f,d,p]of r.far||[])for(const v of[-1,1]){if(!o.chance(.6))continue;const m={s:o.float(d[0],d[1]),color:p?o.pick(p):void 0,optional:!0};f==="rock"&&(m.sx=o.float(.9,1.6),m.sy=o.float(.7,1.4),m.sz=o.float(.9,1.6)),l(f,v*(c+o.float(900,1700)),o.float(0,e),{...m,ground:!!a.ground,sea:!a.ground&&!!a.sea,far:!0})}if(a.clouds||r.clouds){const f=a.clouds&&!a.ground;for(let d=0;d<3;d++){const p=o.float(160,380);this.props.push({type:"cloud",pos:this.w(o.sign()*(c+o.float(300,1500)),f?o.float(-900,-380):o.float(700,1300),o.float(0,e)),s:p,sy:.6,ry:o.float(0,6.28),far:!0,optional:!0})}}if(a.gates&&n==="front"){const f=Math.min(c-60,250);for(const d of[-1,1])this.props.push({type:"column",pos:this.w(d*f,0,e-30),s:1,ry:0,ground:!0,reach:this.y+un+8,gate:!0});this.deco(-f-50,un,e-60,f+50,un+46,e,"pillar")}}w(t,e,n){const i=Ts[this.h],a=Ta[this.h];return[this.origin[0]+a[0]*t+i[0]*n,this.y+e,this.origin[1]+a[1]*t+i[1]*n]}box(t,e,n,i,a,r){const o=this.w(t,e,n),c=this.w(i,a,r);return{min:[Math.min(o[0],c[0]),Math.min(o[1],c[1]),Math.min(o[2],c[2])],max:[Math.max(o[0],c[0]),Math.max(o[1],c[1]),Math.max(o[2],c[2])]}}solid(t,e,n,i,a,r,o,c={}){const l=this.box(t,e,n,i,a,r);return this.solids.push({...l,mat:o,...c}),l}deco(t,e,n,i,a,r,o){const c=this.box(t,e,n,i,a,r);return this.decor.push({...c,mat:o}),c}yaw(){return this.h*Math.PI/2}walls(t,e,{H:n=448,bottom:i=-Sn,exit:a="front",roof:r=!1,lampEvery:o=384,entryOpen:c=this.prevExitDoor,sideDoor:l=null,doorY:h=0}={}){if(this.out){this.dress(t,e,{exit:a,sideDoor:l});return}const u=n,f=t/2,d=Math.min(t-96,384),p=c?0:-Nt;for(const g of[-1,1]){const m=g<0?-f-Nt:f,x=g<0?-f:f+Nt,y=a==="front"?e:e+Nt;if(l===g){const b=e/2,A=b-d/2,S=b+d/2;this.solid(m,i,p,x,u,A,"wall"),this.solid(m,i,S,x,u,y,"wall"),this.solid(m,un,A,x,u,S,"wall"),this.doorFrame("side",g,f,A,S)}else this.solid(m,i,p,x,u,y,"wall")}if(!c)this.solid(-f-Nt,i,-Nt,f+Nt,u,0,"wall");else if(this.prevWidth&&t>this.prevWidth+1){const g=this.prevWidth/2+Nt;this.solid(-f-Nt,i,-Nt,-g,u,0,"wall"),this.solid(g,i,-Nt,f+Nt,u,0,"wall")}a==="front"?(this.solid(-f-Nt,i,e,-d/2,u,e+Nt,"wall"),this.solid(d/2,i,e,f+Nt,u,e+Nt,"wall"),this.solid(-d/2,h+un,e,d/2,u,e+Nt,"wall"),this.doorFrame("front",0,0,-d/2,d/2,e,h)):this.solid(-f-Nt,i,e,f+Nt,u,e+Nt,"wall");const v=Math.max(1,Math.floor(e/o));for(let g=0;g<=v;g++){const m=Math.min(e-24,Math.max(24,g*e/v));for(const x of[-1,1]){if(l===x&&Math.abs(m-e/2)<d/2+40)continue;const y=x*f;this.solid(y-x*18,i,m-22,y,u,m+22,"pillar");const b=y-x*18;this.deco(b-x*4,196,m-10,b,236,m+10,"lamp"),this.lamps.push({pos:this.w(b-x*6,216,m),normal:this.dirLocal(-x,0)})}}for(const g of[-1,1]){const m=g*f;this.deco(m-g*3,6,p+Nt,m,10,(a==="front"?e:e+Nt)-Nt,"trim"),this.deco(m-g*14,u-18,p,m,u,a==="front"?e:e+Nt,"cornice")}if(this.prevWidth=l?e:t,r){this.solid(-f-Nt,u,p,f+Nt,u+24,e+Nt,"ceiling");for(let g=160;g<e-80;g+=320)this.solid(-f,u-36,g-16,f,u,g+16,"beam"),g+160<e&&this.deco(-f*.5,u-2,g+100,f*.5,u,g+220,"panel")}}dirLocal(t,e){const n=Ts[this.h],i=Ta[this.h];return[i[0]*t+n[0]*e,0,i[1]*t+n[1]*e]}doorFrame(t,e,n,i,a,r,o=0){if(t==="front")this.deco(i-10,o,r-3,i,o+un,r+Nt+3,"trim"),this.deco(a,o,r-3,a+10,o+un,r+Nt+3,"trim"),this.deco(i-10,o+un,r-3,a+10,o+un+10,r+Nt+3,"trim");else{const c=e<0?-n-Nt-3:n-3,l=e<0?-n+3:n+Nt+3;this.deco(c,0,i-10,l,un,i,"trim"),this.deco(c,0,a,l,un,a+10,"trim"),this.deco(c,un,i-10,l,un+10,a+10,"trim")}}platform(t,e,n,i,a,r="floor"){const o=this.box(t,a-(a- -Sn),e,n,a,i);o.min[1]=this.y-Sn,o.max[1]=this.y+a;const c={min:o.min,max:o.max,kind:"solid",mat:r,platform:!0};return this.blocks.push(c),c}pathPoint(t){this.path.push([(t.min[0]+t.max[0])/2,t.max[1],(t.min[2]+t.max[2])/2])}start({W:t=640,L:e=520,roof:n=!1,H:i=448}={}){this.walls(t,e,{exit:"front",roof:n,H:i,entryOpen:!1});const a=this.platform(-t/2,0,t/2,e,0,"floor");this.pathPoint(a),this.zones.start={min:a.min.slice(),max:[a.max[0],a.max[1]+220,a.max[2]]},this.zones.start.min[1]=a.max[1];const r=this.w(0,1,e*.3);this.spawn={pos:r,yaw:this.yaw()},this.checkpoints.push({index:0,...this.zones.start,spawn:r,yaw:this.yaw(),section:0}),this.killBelow.push(this.y-Ha+4),this.signs.push({pos:this.w(0,un+70,e-2),normal:this.dirLocal(0,-1),text:"STAGE 1",size:300}),this.arrows.push({pos:this.w(0,.6,e*.62),dir:this.dirLocal(0,1),size:120}),this.out||this.signs.push({pos:this.w(-t/2+2,220,e*.45),normal:this.dirLocal(1,0),text:this.def.name.toUpperCase(),size:Math.min(420,e*.8),small:!0}),this.advance(e)}advance(t){const e=Ts[this.h];this.origin=[this.origin[0]+e[0]*(t+Nt),this.origin[1]+e[1]*(t+Nt)],this.prevExitDoor=!0;const n=Ts[this.h],i=Ta[this.h],a=this.origin[0]-n[0]*Nt,r=this.origin[1]-n[1]*Nt,o=[a-i[0]*192,r-i[1]*192],c=[a+i[0]*192+n[0]*Nt,r+i[1]*192+n[1]*Nt];this.solids.push({min:[Math.min(o[0],c[0]),this.y-Sn,Math.min(o[1],c[1])],max:[Math.max(o[0],c[0]),this.y,Math.max(o[1],c[1])],mat:"floor"})}stage(t,e){const{W:n=640,roof:i=!1,H:a=i?400:448,E:r=320,X:o=288,liquid:c=null}=t;this.def.autoTurn!==!1&&this.def.id!=="tutorial"&&this.stageNo>=1&&this.stageNo%2===1&&!this.turnedSinceStage&&this.turn(this.lastTurnDir==="left"?"right":"left"),this.turnedSinceStage=!1,this.stageNo++;const l=new Ep(this,r);if(e(l),this.def.flow!==!1&&this.def.id!=="tutorial"&&this.stageNo>1&&l.tail!==0){const g=this.stageNo%3;g===2?l.pad({D:205,size:152,rise:150,landD:245,land:200}):g===0&&l.y>=3*46?l.drop(3,{D:210,size:132,fall:46,amp:55}):g===1?l.boost({D:200,size:150,gapD:430,land:230}):l.stairs(3,{D:200,size:132,rise:30,amp:50})}const h=l.z+(l.tail?Math.max(120,l.tail-70):0)+o,u=Math.max(n,l.maxX*2+160),f=l.y,d=this.platform(-u/2,0,u/2,r,0,"floor");if(this.pathPoint(d),this.stageNo>1||this.checkpoints.length===0){const g=this.w(0,1,r*.35),m=this.checkpoints.length;this.checkpoints.push({index:m,min:[d.min[0],d.max[1],d.min[2]],max:[d.max[0],d.max[1]+220,d.max[2]],spawn:g,yaw:this.yaw(),section:m}),this.killBelow.push(this.y-Ha+4)}this.arrows.push({pos:this.w(0,.6,r*.6),dir:this.dirLocal(0,1),size:110});const p=this.stageNo%2?1:-1;if(this.targets.push(this.w(p*(u/2-90),96,r*.55)),this.stageNo%2===0&&this.targets.push(this.w(-p*(u/2-90),130,r*.3)),!this.out){this.signs.push({pos:this.w(-u/2+2,230,r*.5),normal:this.dirLocal(1,0),text:String(this.stageNo),size:260,big:!0}),this.solids.push({...this.box(-u/2,-Sn-24,r,u/2,-Sn,h-o),mat:"pitfloor"});const g=this.box(-u/2,-Ha,r,u/2,-Ha,h-o);this.liquids.push({min:g.min,max:g.max,type:c||this.def.liquid||"water"})}this.deco(-u/2,-10,r-1,u/2,0,r+1,"hazard"),this.deco(-u/2,f-10,h-o-1,u/2,f,h-o+1,"hazard");for(const g of l.items)this.emit(g,h-o);const v=this.platform(-u/2,h-o,u/2,h,f,"floor");return this.pathPoint(v),l.coinsOnExit&&this.coins.push(this.w(0,f+50,h-o/2)),this.walls(u,h,{exit:t.exit||"front",roof:i,H:Math.max(a,f+400),doorY:f}),this.lastExitSign={pos:this.w(0,f+un+70,h-2),normal:this.dirLocal(0,-1),text:`STAGE ${this.stageNo+1}`,size:300},this.signs.push(this.lastExitSign),this.y+=f,this.advanceFrom(h,f),this}advanceFrom(t,e){this.y-=0;const n=Ts[this.h];this.origin=[this.origin[0]+n[0]*(t+Nt),this.origin[1]+n[1]*(t+Nt)],this.prevExitDoor=!0;const i=Ta[this.h],a=this.origin[0]-n[0]*Nt,r=this.origin[1]-n[1]*Nt,o=[a-i[0]*192,r-i[1]*192],c=[a+i[0]*192+n[0]*Nt,r+i[1]*192+n[1]*Nt];this.solids.push({min:[Math.min(o[0],c[0]),this.y-Sn,Math.min(o[1],c[1])],max:[Math.max(o[0],c[0]),this.y,Math.max(o[1],c[1])],mat:"floor"})}emit(t,e){if(t.type==="block"){const n=t.sx/2,i=t.sz/2,a=this.box(t.x-n,t.y-pr,t.z-i,t.x+n,t.y,t.z+i),r=t.kind||"solid",o={min:a.min,max:a.max,kind:r,mat:t.mat||(r==="fragile"?"fragile":r==="ice"?"ice":"block"),cap:!0},c=this.out,l=c&&(c.shape==="hex"||c.shape==="round")&&Math.abs(t.sx-t.sz)<1&&!t.booster&&!t.pad&&r!=="fragile";if(l&&(o.shape=c.shape),this.blocks.push(o),t.noPath||this.pathPoint(o),r!=="fragile"&&!t.noStem)if(c){if(c.stem==="full")if(l)o.stemTo=this.y-Sn;else{const h=Math.min(10,n*.25,i*.25);this.solids.push({...this.box(t.x-n+h,-Sn,t.z-i+h,t.x+n-h,t.y-pr,t.z+i-h),mat:"stem",stem:!0})}else if(c.stem==="post")for(const h of[-1,1]){const u=t.x+h*n*.6;this.solids.push({...this.box(u-8,-Sn,t.z-8,u+8,t.y-pr,t.z+8),mat:"stem",stem:!0})}}else{const h=Math.min(10,n*.25,i*.25);this.solids.push({...this.box(t.x-n+h,-Sn,t.z-i+h,t.x+n-h,t.y-pr,t.z+i-h),mat:"stem"})}if(t.coin&&this.coins.push(this.w(t.coin[0],t.coin[1],t.coin[2])),t.core&&this.cores.push(this.w(t.x,t.y+48,t.z)),t.booster){const h=this.w(t.x,t.y,t.z),u=this.dirLocal(0,1);this.boosters.push({min:[h[0]-n,h[1],h[2]-i].map((p,v)=>p),max:[h[0]+n,h[1]+40,h[2]+i],dir:u,power:t.booster,pos:h});const f=this.boosters[this.boosters.length-1],d=this.box(t.x-n,t.y,t.z-i,t.x+n,t.y+40,t.z+i);f.min=d.min,f.max=d.max}if(t.pad){const h=this.w(t.x,t.y,t.z),u=this.box(t.x-n,t.y,t.z-i,t.x+n,t.y+30,t.z+i);this.pads.push({min:u.min,max:u.max,power:t.pad,pos:h})}}else if(t.type==="wallblock")this.solids.push({...this.box(t.x0,t.y0,t.z0,t.x1,t.y1,t.z1),mat:t.mat||"pillar"});else if(t.type==="ladder"){const n=this.box(t.x-t.w/2,t.y0,t.z-8,t.x+t.w/2,t.y1,t.z+8);this.ladders.push({min:n.min,max:n.max,normal:this.dirLocal(0,-1),top:this.y+t.y1})}else if(t.type==="tip"){const n=this.box(-400,-40,t.z0,400,260,t.z1);this.tips.push({text:t.text,touch:t.touch,min:n.min,max:n.max})}}turn(t="left",{S:e=896,roof:n=!1}={}){this.lastTurnDir=t,this.turnedSinceStage=!0;const i=t==="left"?-1:1;this.walls(e,e,{exit:"side",sideDoor:i,roof:n});const a=this.platform(-e/2,0,e/2,e,0,"floor");this.pathPoint(a),this.arrows.push({pos:this.w(i*e*.18,.6,e*.5),dir:this.dirLocal(i,0),size:120});const r=Ta[this.h],o=Ts[this.h],c=this.origin[0]+o[0]*(e/2)+r[0]*i*(e/2+Nt/2),l=this.origin[1]+o[1]*(e/2)+r[1]*i*(e/2+Nt/2),h=Math.abs(r[0])>.5?Nt/2:192,u=Math.abs(r[0])>.5?192:Nt/2;this.solids.push({min:[c-h,this.y-Sn,l-u],max:[c+h,this.y,l+u],mat:"floor"});const f=this.origin[0]+o[0]*(e/2)+r[0]*i*(e/2+Nt),d=this.origin[1]+o[1]*(e/2)+r[1]*i*(e/2+Nt);this.origin=[f,d],this.h=(this.h+(i<0?1:3))%4,this.prevExitDoor=!0}finish({W:t=704,L:e=640,roof:n=!1}={}){this.lastExitSign&&(this.lastExitSign.text="FINISH",this.lastExitSign.gold=!0),this.walls(t,e,{exit:"none",roof:n,H:520});const i=this.platform(-t/2,0,t/2,e,0,"finish");this.pathPoint(i),this.zones.end={min:[i.min[0],i.max[1],i.min[2]],max:[i.max[0],i.max[1]+240,i.max[2]]},this.signs.push({pos:this.w(0,300,e-2),normal:this.dirLocal(0,-1),text:"FINISH",size:420,gold:!0}),this.finishCenter=this.w(0,0,e/2)}build(){this.out&&this.finishOutdoor();const t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(const i of[...this.blocks,...this.solids])if(!i.ground)for(let a=0;a<3;a++)t[a]=Math.min(t[a],i.min[a]),e[a]=Math.max(e[a],i.max[a]);let n=0;for(let i=1;i<this.path.length;i++){const a=this.path[i-1],r=this.path[i];n+=Math.hypot(r[0]-a[0],r[2]-a[2])}return{arch:!0,blocks:this.blocks,solids:this.solids,decor:this.decor,liquids:this.liquids,lamps:this.lamps,props:this.props,outdoor:!!this.out,signs:this.signs,arrows:this.arrows,ladders:this.ladders,ramps:[],checkpoints:this.checkpoints,coins:this.coins,cores:this.cores,targets:this.targets,boosters:this.boosters,pads:this.pads,tips:this.tips,path:this.path,zones:this.zones,spawn:this.spawn,failY:t[1]-200,killBelow:this.killBelow,bounds:{min:t,max:e},length:n}}}$c.prototype.finishOutdoor=function(){const s=this.out,t=Math.min(...this.floors,...this.blocks.filter(h=>h.cap).map(h=>h.max[1]-40)),e=t-Sn,n=t-Ha,i=s.ground?e:s.sea?n-40:null;for(const h of this.solids)h.stem&&i!=null&&(h.min[1]=i);for(const h of this.blocks){if(h.platform&&s.stem==="post"){h.min[1]=h.max[1]-36;const u=h.max[0]-h.min[0],f=h.max[2]-h.min[2];for(let d=0;d<=2;d++)for(let p=0;p<=2;p++){if(d===1&&p===1)continue;const v=h.min[0]+24+(u-48)*d/2,g=h.min[2]+24+(f-48)*p/2;this.solids.push({min:[v-10,n-40,g-10],max:[v+10,h.min[1],g+10],mat:"stem",stem:!0})}}else h.platform&&i!=null&&(h.min[1]=i);h.stemTo!=null&&(h.stemTo=i!=null?i:h.stemTo)}const a=this.path,r=(h,u,f)=>{for(let d=1;d<a.length;d++){const p=a[d-1],v=a[d],g=v[0]-p[0],m=v[2]-p[2],x=g*g+m*m||1,y=Math.max(0,Math.min(1,((h-p[0])*g+(u-p[2])*m)/x));if(Math.hypot(h-(p[0]+g*y),u-(p[2]+m*y))<f)return!0}return!1};this.props=this.props.filter(h=>{if(h.gate)return!0;const u=h.type==="cloud"?0:h.far?520:h.type==="column"||h.type==="columnBroken"||h.type==="torch"?170:300;return!u||!r(h.pos[0],h.pos[2],u)});for(const h of this.props)h.ground?h.pos[1]=e:h.sea&&(h.pos[1]=n+(h.seaLift||0)),h.reach!=null&&(h.s=Math.max(.7,(h.reach-h.pos[1])/420));const o=[1/0,1/0],c=[-1/0,-1/0];for(const h of[...this.blocks,...this.solids])o[0]=Math.min(o[0],h.min[0]),o[1]=Math.min(o[1],h.min[2]),c[0]=Math.max(c[0],h.max[0]),c[1]=Math.max(c[1],h.max[2]);const l=2400;s.ground&&this.solids.push({min:[o[0]-l,e-40,o[1]-l],max:[c[0]+l,e,c[1]+l],mat:"pitfloor",ground:!0}),s.sea&&this.liquids.push({min:[o[0]-l*2,n,o[1]-l*2],max:[c[0]+l*2,n,c[1]+l*2],type:this.st.liquid||"water"})};const Tp={ruins:{row:s=>s.chance(.2)?"columnBroken":"column",rowEvery:300,scatter:[["palm",3,[.85,1.25]],["cypress",3,[.85,1.25]],["bush",2,[.8,1.4],["#5fa94a","#6fb85a"]],["columnBroken",1,[.9,1.1]]],far:[["cypress",[1.3,1.7]],["rock",[140,260],["#d8d0c0"]]]},sakura:{islands:!0,islandTint:"#86cf6e",scatter:[["cherry",5,[.8,1.25],["#ffa6cf","#ffc2dd","#ff8fbf","#ffb8d8"]],["bush",1,[.8,1.2],["#86cf6e"]]]},tropic:{islands:!0,sea:!0,islandTint:"#f2d9a0",scatter:[["palm",5,[.85,1.3]],["bush",1,[.7,1.1],["#4caf50"]],["rock",1,[40,90],["#9a8f86"]]]},canyon:{scatter:[["cactus",4,[.8,1.3]],["rock",4,[50,150],["#c4643a","#b0552e","#d9874f"]],["bush",1,[.6,1],["#b9a060"]]],far:[["rock",[280,560],["#b85a32","#c96a3a"]]]},frost:{scatter:[["pineSnow",6,[.85,1.35]],["rock",2,[50,120],["#a8b8c8"]],["crystal",1,[40,80],["#9fe0ff"]]],far:[["pineSnow",[1.5,2.1]],["rock",[260,460],["#c8d6e4"]]]},toys:{scatter:[["lolly",5,[.8,1.3],["#ff5b3d","#ffcc33","#3dbbff","#7ad84a","#c86bff","#ff7ab8"]],["bush",2,[.8,1.3],["#5fd34a","#7ae05a"]]],clouds:!0},volcano:{scatter:[["rock",4,[60,160],["#3a302e","#2e2624","#4a3a36"]],["crystal",2,[40,90],["#ff8a3a","#ffb02e"]],["torch",2,[.9,1.1]]],far:[["rock",[300,600],["#2a2220","#352a28"]]]},jungle:{row:s=>s.chance(.45)?"torch":null,rowEvery:380,scatter:[["palm",3,[.85,1.25]],["fern",3,[.9,1.5]],["bush",2,[.9,1.6],["#3f8f3a","#2f7a33","#4fa043"]],["cypress",1,[.9,1.2]]],far:[["palm",[1.3,1.6]]]}};class Ep{constructor(t,e){this.c=t,this.items=[],this.z=e,this.x=0,this.y=0,this.maxX=0,this.tail=200,this.count=0,this.first=!0}place(t,e,n,i={}){e*=Dh,this.wasAfterRail=!!this.afterRail,this.afterRail&&(n=Math.max(n,150),this.afterRail=!1);const a=e*.6;!this.first&&Math.abs(t-this.x)>a&&(t=this.x+Math.sign(t-this.x)*a);const r=t-this.x,o=this.x,c=this.z,l=this.y-(i.rise||0);let h;this.first?(h=Math.max(n/2+100,e-100),this.first=!1):h=Math.sqrt(Math.max(e*e-r*r,(e*.45)**2)),this.z+=h;const u=this.c.out&&this.c.out.shape==="plank"&&!i.sx&&!i.booster&&!i.pad&&!this.wasAfterRail,f=i.sx||(u?n*1.7:n),d=i.sz||(u?Math.max(n*.7,76):n),p={type:"block",x:t,y:this.y,z:this.z,sx:f,sz:d,...i};return delete p.rise,this.count++,p.coin===void 0&&this.c.coinEvery&&this.count%this.c.coinEvery===0&&(p.coin=[(o+t)/2,Math.max(l,this.y)+62,(c+this.z)/2]),this.items.push(p),this.maxX=Math.max(this.maxX,Math.abs(t)+f/2),this.x=t,this.tail=e,p}ramp(t,e,n){return Array.isArray(t)?t[0]+(t[1]-t[0])*(n>1?e/(n-1):0):t}line(t,{D:e=190,size:n=120,x:i=0,kind:a}={}){for(let r=0;r<t;r++)this.place(i,this.ramp(e,r,t),n,{kind:a});return this}zig(t,{D:e=190,size:n=112,amp:i=70,kind:a}={}){for(let r=0;r<t;r++){const o=this.ramp(e,r,t);this.place((r%2?1:-1)*Math.min(i,o*.28),o,n,{kind:a})}return this}wave(t,{D:e=190,size:n=112,amp:i=150,period:a=8,phase:r=0,kind:o}={}){for(let c=0;c<t;c++)this.place(Math.round(Math.sin(c/a*Math.PI*2+r)*i),this.ramp(e,c,t),n,{kind:o});return this}diag(t,{D:e=190,size:n=112,from:i=-160,to:a=160,kind:r}={}){for(let o=0;o<t;o++)this.place(i+(a-i)*(t>1?o/(t-1):0),this.ramp(e,o,t),n,{kind:r});return this}stairs(t,{D:e=180,size:n=120,rise:i=26,x:a=0,amp:r=0}={}){for(let o=0;o<t;o++)this.y+=i,this.place(a+(r?o%2?r:-r:0),e,n,{rise:i});return this}drop(t,{D:e=200,size:n=120,fall:i=28,x:a=0,amp:r=0}={}){for(let o=0;o<t;o++)this.y-=i,this.place(a+(r?o%2?r:-r:0),e,n,{rise:-i});return this}pairs(t,{D:e=200,size:n=100,gapX:i=240,kind:a}={}){for(let r=0;r<t;r++){const o=this.ramp(e,r,t),c=this.x;this.x=-i/2+(c+i/2),this.place(-i/2,o,n,{kind:a});const l={...this.items[this.items.length-1],x:i/2,noPath:!0,coin:null};this.items.push(l),this.maxX=Math.max(this.maxX,i/2+n/2)}return this}rail(t=448,{D:e=200,width:n=44,x:i=0}={}){n=Math.max(n,64);const a=this.place(i,e+t/2-70,n,{sx:n,sz:t});return this.z+=t/2-100,a.z=this.z-(t/2-100),this.tail=220,this.afterRail=!0,this}gap({D:t=320,size:e=176,x:n=0}={}){return this.place(n,t,e),this.tail=230,this}sinkers(t,e={}){return this.line(t,{...e,kind:"fragile"})}sinkZig(t,e={}){return this.zig(t,{...e,kind:"fragile"})}boost({power:t=650,D:e=190,size:n=144,land:i=208,gapD:a=400,x:r=0}={}){const o=this.c.def.gravity||1;t=Math.round(a*Dh/Sp(bs.jumpImpulse*bs.boostLift,o)*1.02);const c=this.items.length&&this.items[this.items.length-1]===this.boostLand;return this.place(r,c?Math.max(e,this.boostGap*.95):e,n,{booster:t,mat:"special"}),this.boostLand=this.place(r,a,i),this.boostGap=a,this.tail=240,this}pad({power:t=720,D:e=190,size:n=144,rise:i=200,landD:a=300,land:r=200,x:o=0}={}){return this.place(o,e,n,{pad:t,mat:"special"}),this.y+=i,this.place(o,a,r,{rise:i}),this.tail=230,this}secret({side:t=1,off:e=210,rise:n=24,size:i=72}={}){let a=this.x+t*e;return Math.abs(a)>330&&(a=this.x-t*e),a=Math.max(-330,Math.min(330,a)),this.items.push({type:"block",x:a,y:this.y+n,z:this.z+30,sx:i,sz:i,noPath:!0,core:!0,mat:"special",coin:null}),this.maxX=Math.max(this.maxX,Math.abs(a)+i/2),this}column({size:t=96,height:e=420,x:n=0,dz:i=0}={}){const a=this.z+i;return this.items.push({type:"wallblock",x0:n-t/2,y0:-176,z0:a-t/2,x1:n+t/2,y1:e,z1:a+t/2,mat:"pillar"}),this.maxX=Math.max(this.maxX,Math.abs(n)+t/2),this}ladderUp(t=256,{D:e=170,ledge:n=176}={}){this.place(0,e,n,{sx:224,sz:n,coin:null});const i=this.z+n/2;return this.items.push({type:"wallblock",x0:-224,y0:-176,z0:i,x1:224,y1:this.y+t,z1:i+96,mat:"pillar"}),this.items.push({type:"ladder",x:0,w:88,y0:this.y,y1:this.y+t,z:i-8}),this.y+=t,this.z=i+96,this.tail=0,this}tip(t,e=null,n=200){return this.items.push({type:"tip",text:t,touch:e,z0:this.z-n,z1:this.z+400}),this}}const Ap=[{id:"b01",name:"Toy Box",style:"toys",tier:1,seed:11,build:s=>{s.start(),s.stage({},t=>t.line(6,{D:185,size:136}).secret({side:1})),s.stage({},t=>t.zig(7,{D:190,size:128,amp:64})),s.turn("right"),s.stage({},t=>t.stairs(4,{D:175,size:136,rise:24}).line(3,{D:190,size:128}).secret({side:-1})),s.stage({},t=>t.wave(9,{D:192,size:124,amp:150,period:9}).secret({side:1,off:190})),s.finish()}},{id:"b02",name:"Marble Steps",style:"ruins",tier:1,seed:12,build:s=>{s.start(),s.stage({},t=>t.line(4,{D:185,size:128}).diag(5,{D:190,size:120,from:0,to:180}).secret({side:-1,off:260})),s.stage({roof:!0},t=>t.pairs(6,{D:195,size:112,gapX:260})),s.turn("left"),s.stage({},t=>t.zig(8,{D:195,size:120,amp:80}).secret({side:1})),s.stage({},t=>t.line(3,{D:190,size:128}).stairs(3,{D:180,size:128,rise:26}).drop(3,{D:200,size:128,fall:26}).secret({side:-1})),s.finish()}},{id:"b03",name:"Vine Temple",style:"jungle",tier:1,seed:13,build:s=>{s.start(),s.stage({},t=>t.wave(8,{D:190,size:128,amp:120,period:8}).secret({side:1})),s.stage({},t=>t.line(3,{D:185,size:128}).column({x:0,dz:190}).diag(4,{D:195,size:120,from:150,to:150}).diag(3,{D:195,size:120,from:60,to:-60})),s.turn("right"),s.stage({},t=>t.stairs(5,{D:180,size:132,rise:28,amp:50}).ladderUp(224).secret({side:-1,off:160})),s.stage({},t=>t.zig(8,{D:195,size:120,amp:75}).secret({side:1})),s.finish()}},{id:"b04",name:"Frostbite Ridge",style:"frost",tier:1,seed:14,build:s=>{s.start(),s.stage({},t=>t.line(7,{D:[180,200],size:132}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.pairs(5,{D:195,size:116,gapX:280}).wave(5,{D:195,size:120,amp:110,period:5})),s.stage({},t=>t.diag(7,{D:195,size:120,from:-190,to:190}).secret({side:1})),s.turn("right"),s.stage({},t=>t.stairs(4,{D:180,size:132,rise:26}).zig(5,{D:195,size:120,amp:70}).secret({side:-1})),s.finish()}},{id:"o01",name:"Petal Drift",style:"sakura",tier:1,seed:15,build:s=>{s.start(),s.stage({},t=>t.line(4,{D:182,size:140}).wave(6,{D:188,size:132,amp:120,period:6}).secret({side:1})),s.stage({},t=>t.stairs(4,{D:182,size:136,rise:26,amp:60}).line(3,{D:190,size:130})),s.turn("left"),s.stage({},t=>t.zig(6,{D:190,size:128,amp:80}).pad({D:190,size:150,rise:140,landD:240,land:200})),s.stage({},t=>t.diag(6,{D:192,size:126,from:-170,to:170}).secret({side:-1})),s.finish()}},{id:"o02",name:"Lagoon Planks",style:"tropic",tier:1,seed:16,build:s=>{s.start(),s.stage({},t=>t.line(6,{D:180,size:150}).secret({side:-1})),s.stage({},t=>t.zig(6,{D:186,size:142,amp:70}).boost({D:186,size:150,gapD:420,land:220})),s.turn("right"),s.stage({},t=>t.wave(7,{D:188,size:140,amp:140,period:7}).secret({side:1})),s.stage({},t=>t.stairs(3,{D:184,size:140,rise:28}).line(3,{D:190,size:136}).drop(3,{D:196,size:136,fall:28})),s.finish()}},{id:"b05",name:"Candy Arcade",style:"toys",tier:2,seed:21,build:s=>{s.start(),s.stage({},t=>t.zig(8,{D:[195,225],size:108,amp:90}).secret({side:1})),s.stage({},t=>t.line(4,{D:210,size:104}).boost({power:620,gapD:420}).rail(448,{D:230})),s.turn("right"),s.stage({},t=>t.wave(10,{D:220,size:100,amp:170,period:6}).secret({side:-1})),s.stage({},t=>t.pairs(6,{D:225,size:96,gapX:300}).sinkers(4,{D:215,size:104}).secret({side:1})),s.finish()}},{id:"b06",name:"Cloud Garden",style:"sakura",tier:2,seed:22,build:s=>{s.start(),s.stage({},t=>t.diag(6,{D:210,size:108,from:-180,to:180}).diag(6,{D:215,size:104,from:140,to:-140}).secret({side:-1,off:160})),s.stage({},t=>t.line(3,{D:205,size:112}).pad({power:700,rise:180,landD:280}).zig(5,{D:215,size:104,amp:80})),s.turn("left"),s.stage({},t=>t.sinkers(6,{D:[205,225],size:108}).secret({side:1})),s.stage({},t=>t.stairs(4,{D:200,size:112,rise:30,amp:70}).ladderUp(240).secret({side:1,off:160})),s.finish()}},{id:"b07",name:"Dust Devil",style:"canyon",tier:2,seed:23,build:s=>{s.start({roof:!0}),s.stage({roof:!0},t=>t.line(4,{D:205,size:112}).sinkZig(6,{D:215,size:104,amp:80}).secret({side:1})),s.stage({roof:!0},t=>t.wave(10,{D:220,size:100,amp:160,period:5})),s.turn("right",{roof:!0}),s.stage({roof:!0},t=>t.diag(5,{D:215,size:104,from:-170,to:170}).pairs(4,{D:225,size:96,gapX:280}).secret({side:-1})),s.stage({roof:!0},t=>t.zig(8,{D:[210,235],size:100,amp:95}).secret({side:1})),s.finish({roof:!0})}},{id:"b08",name:"Coral Bay",style:"tropic",tier:2,seed:24,build:s=>{s.start(),s.stage({},t=>t.line(5,{D:[200,230],size:108}).boost({power:640,gapD:430}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.wave(10,{D:225,size:100,amp:190,period:7}).secret({side:1})),s.stage({},t=>t.drop(4,{D:210,size:108,fall:28}).zig(6,{D:225,size:100,amp:90})),s.turn("right"),s.stage({},t=>t.pairs(5,{D:225,size:96,gapX:320}).line(4,{D:230,size:100}).secret({side:1})),s.finish()}},{id:"o03",name:"Olympus Gate",style:"ruins",tier:2,seed:25,build:s=>{s.start(),s.stage({},t=>t.line(3,{D:196,size:118}).pairs(5,{D:200,size:108,gapX:250}).secret({side:1})),s.stage({},t=>t.stairs(4,{D:192,size:116,rise:30,amp:70}).zig(5,{D:205,size:112,amp:85})),s.turn("left"),s.stage({},t=>t.sinkers(6,{D:[198,212],size:114}).secret({side:-1})),s.stage({},t=>t.wave(8,{D:206,size:110,amp:170,period:6}).pad({D:200,size:150,rise:150,landD:250,land:200})),s.finish()}},{id:"o04",name:"Ice Fang",style:"frost",tier:2,seed:26,build:s=>{s.start(),s.stage({},t=>t.zig(7,{D:[196,212],size:116,amp:90}).secret({side:1})),s.stage({},t=>t.line(3,{D:200,size:114}).pairs(4,{D:205,size:108,gapX:260}).line(3,{D:205,size:116})),s.turn("right"),s.stage({},t=>t.diag(5,{D:206,size:112,from:180,to:-180}).diag(4,{D:206,size:112,from:-120,to:120}).secret({side:-1})),s.stage({},t=>t.stairs(4,{D:196,size:116,rise:30}).drop(4,{D:210,size:112,fall:30,amp:60})),s.finish()}},{id:"b09",name:"Ember Steps",style:"volcano",tier:3,seed:31,build:s=>{s.start(),s.stage({W:720},t=>t.line(4,{D:[205,240],size:100}).wave(10,{D:250,size:92,amp:220,period:6}).secret({side:1})),s.stage({},t=>t.boost({power:760,gapD:480}).rail(512,{D:250,width:40}).zig(6,{D:255,size:92,amp:100})),s.turn("left"),s.stage({},t=>t.sinkZig(8,{D:[225,250],size:96,amp:90}).secret({side:-1})),s.stage({W:720},t=>t.diag(6,{D:250,size:92,from:220,to:-220}).diag(6,{D:255,size:92,from:-180,to:180})),s.turn("right"),s.stage({},t=>t.pairs(6,{D:255,size:88,gapX:320}).line(4,{D:260,size:92}).secret({side:1})),s.finish()}},{id:"b10",name:"Red Rock Run",style:"canyon",tier:3,seed:32,build:s=>{s.start(),s.stage({},t=>t.line(3,{D:210,size:104}).sinkers(6,{D:[225,245],size:96}).secret({side:1})),s.stage({},t=>t.pad({power:760,rise:220,landD:300}).zig(7,{D:245,size:92,amp:105})),s.turn("right"),s.stage({W:720},t=>t.wave(10,{D:250,size:90,amp:230,period:5}).secret({side:-1})),s.stage({},t=>t.stairs(4,{D:225,size:100,rise:32,amp:80}).ladderUp(256).secret({side:1,off:170})),s.stage({},t=>t.sinkZig(8,{D:[235,255],size:92,amp:95})),s.finish()}},{id:"b11",name:"Aurora Peaks",style:"frost",tier:3,seed:33,gravity:.7,build:s=>{s.start(),s.stage({},t=>t.line(5,{D:[230,280],size:104}).secret({side:1})),s.stage({W:760},t=>t.wave(10,{D:285,size:96,amp:240,period:6})),s.turn("left"),s.stage({},t=>t.pad({power:640,rise:260,landD:360}).zig(7,{D:290,size:92,amp:120}).secret({side:-1})),s.stage({},t=>t.boost({power:820,gapD:560}).rail(512,{D:290,width:44}).line(4,{D:300,size:92}).secret({side:1})),s.finish()}},{id:"b12",name:"Sky Lanterns",style:"sakura",tier:3,seed:34,build:s=>{s.start(),s.stage({},t=>t.zig(9,{D:[220,250],size:96,amp:110}).secret({side:1})),s.turn("right"),s.stage({W:720},t=>t.diag(5,{D:250,size:92,from:-220,to:220}).column({x:0,dz:120}).diag(5,{D:250,size:92,from:220,to:-220})),s.stage({},t=>t.sinkers(7,{D:[235,255],size:92}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.wave(10,{D:255,size:88,amp:200,period:5}).secret({side:1})),s.finish()}},{id:"o05",name:"Lost Idol",style:"jungle",tier:3,seed:35,build:s=>{s.start(),s.stage({W:700},t=>t.wave(9,{D:[215,235],size:102,amp:200,period:6}).secret({side:1})),s.stage({},t=>t.line(3,{D:220,size:104}).boost({power:700,gapD:450}).zig(5,{D:228,size:100,amp:95})),s.turn("left"),s.stage({},t=>t.sinkZig(6,{D:[220,236],size:100,amp:85}).secret({side:-1})),s.stage({},t=>t.stairs(4,{D:214,size:104,rise:32,amp:80}).ladderUp(224).secret({side:1,off:160})),s.finish()}},{id:"o06",name:"Colossus",style:"ruins",tier:3,seed:36,build:s=>{s.start(),s.stage({W:720},t=>t.diag(5,{D:228,size:100,from:-210,to:210}).column({x:0,dz:120}).diag(5,{D:228,size:100,from:210,to:-210})),s.stage({},t=>t.pairs(6,{D:225,size:98,gapX:270}).secret({side:-1})),s.turn("right"),s.stage({},t=>t.zig(8,{D:[222,242],size:98,amp:110}).secret({side:1})),s.stage({},t=>t.line(3,{D:224,size:102}).rail(480,{D:232,width:64}).wave(5,{D:235,size:98,amp:160,period:5})),s.finish()}},{id:"b13",name:"Magma Core",style:"volcano",tier:4,seed:41,build:s=>{s.start(),s.stage({},t=>t.line(3,{D:[197,225],size:96}).zig(8,{D:243,size:84,amp:120}).secret({side:1})),s.stage({},t=>t.sinkZig(8,{D:[225,243],size:84,amp:110})),s.turn("left"),s.stage({W:760},t=>t.wave(12,{D:248,size:80,amp:260,period:6}).secret({side:-1})),s.stage({},t=>t.pad({power:800,rise:240,landD:303}).diag(6,{D:248,size:80,from:200,to:-200}).secret({side:1})),s.turn("right"),s.stage({},t=>t.pairs(6,{D:253,size:80,gapX:340}).sinkers(5,{D:248,size:84})),s.finish()}},{id:"b14",name:"Serpent Ruins",style:"jungle",tier:4,seed:42,build:s=>{s.start({roof:!0}),s.stage({roof:!0},t=>t.zig(10,{D:[207,243],size:84,amp:115}).secret({side:1})),s.stage({roof:!0},t=>t.sinkers(8,{D:239,size:84}).secret({side:-1})),s.turn("right",{roof:!0}),s.stage({roof:!0,W:760},t=>t.wave(12,{D:248,size:80,amp:250,period:4})),s.stage({roof:!0},t=>t.diag(6,{D:248,size:80,from:-210,to:210}).sinkZig(6,{D:243,size:84,amp:110}).secret({side:1})),s.finish({roof:!0})}},{id:"b15",name:"Shipwreck Reef",style:"tropic",tier:4,autoTurn:!1,seed:43,build:s=>{s.start(),s.stage({W:760},t=>t.line(3,{D:[202,230],size:92}).wave(12,{D:253,size:80,amp:250,period:5}).secret({side:1})),s.stage({},t=>t.boost({power:880,gapD:515}).rail(576,{D:262,width:36}).zig(6,{D:262,size:80,amp:120})),s.turn("left"),s.stage({},t=>t.sinkZig(10,{D:[234,257],size:80,amp:120}).secret({side:-1})),s.turn("left"),s.stage({},t=>t.pairs(6,{D:262,size:76,gapX:340}).line(5,{D:266,size:80}).secret({side:1})),s.finish()}},{id:"b16",name:"Bounce Castle",style:"toys",tier:4,seed:44,gravity:.7,build:s=>{s.start(),s.stage({},t=>t.zig(9,{D:[220,276],size:88,amp:130}).secret({side:1})),s.stage({W:800},t=>t.wave(12,{D:285,size:84,amp:280,period:5})),s.turn("right"),s.stage({},t=>t.pad({power:660,rise:280,landD:349}).sinkZig(7,{D:276,size:84,amp:120}).secret({side:-1})),s.stage({},t=>t.boost({power:900,gapD:570}).diag(6,{D:285,size:80,from:220,to:-220}).secret({side:1})),s.finish()}},{id:"o07",name:"Mesa Madness",style:"canyon",tier:4,seed:45,build:s=>{s.start(),s.stage({W:740},t=>t.wave(10,{D:[235,252],size:92,amp:230,period:5}).secret({side:1})),s.stage({},t=>t.zig(8,{D:248,size:90,amp:115}).boost({power:760,gapD:480})),s.turn("left"),s.stage({},t=>t.sinkers(7,{D:[238,254],size:90}).secret({side:-1})),s.stage({},t=>t.diag(6,{D:250,size:88,from:-220,to:220}).stairs(4,{D:232,size:94,rise:32,amp:90})),s.finish()}},{id:"o08",name:"Caldera",style:"volcano",tier:4,seed:46,build:s=>{s.start(),s.stage({},t=>t.zig(9,{D:[236,254],size:90,amp:120}).secret({side:1})),s.stage({W:720},t=>t.pairs(5,{D:246,size:90,gapX:280}).wave(5,{D:250,size:88,amp:200,period:5})),s.turn("right"),s.stage({},t=>t.line(3,{D:240,size:94}).rail(520,{D:250,width:64}).sinkZig(5,{D:246,size:90,amp:100})),s.stage({},t=>t.diag(6,{D:252,size:86,from:230,to:-230}).secret({side:-1})),s.finish()}}],Ih={id:"tutorial",name:"Training Ground",style:"toys",tier:0,seed:7,tutorial:!0,build:s=>{s.start(),s.stage({},t=>t.tip("MOVE with {W}{A}{S}{D}, look with the MOUSE and press {SPACE} to jump onto the blocks","Drag the LEFT side to move, the RIGHT side to look. Tap {JUMP} onto the blocks",1200).line(4,{D:175,size:170}).tip("LAUNCH PAD! Land on the orange pad and it throws you up","LAUNCH PAD! Land on the orange pad and it throws you up").pad({D:185,size:170,rise:160,landD:230,land:220})),s.stage({},t=>t.tip("HOLD {SPACE} to BUNNY HOP. Never stop on the ground and you keep all your speed","HOLD {JUMP} to BUNNY HOP. Never stop on the ground and you keep all your speed").line(4,{D:182,size:155}).stairs(3,{D:190,size:155,rise:32}).drop(3,{D:200,size:155,fall:32})),s.turn("left"),s.stage({},t=>t.tip("AIR STRAFE: in the air hold {A} + move the mouse LEFT, then {D} + mouse RIGHT","AIR STEER: in the air drag the stick LEFT or RIGHT to carve through the turns").wave(7,{D:185,size:150,amp:130,period:7})),s.stage({},t=>t.tip("SPEED BOOSTER! Hop onto the glowing pad and fly over the gap","SPEED BOOSTER! Hop onto the glowing pad and fly over the gap").line(2,{D:185,size:150}).boost({D:185,size:160,gapD:470,land:230}).tip("FALLING BLOCKS! They drop after you land, so keep hopping","FALLING BLOCKS! They drop after you land, so keep hopping").sinkers(4,{D:200,size:150})),s.turn("right"),s.stage({},t=>t.tip("GAIN SPEED: release {W} in the air and alternate {A}+left / {D}+right every jump","GAIN SPEED: steer left, then right, every jump. Grab the glowing CORE on the side!").zig(6,{D:[185,205],size:140,amp:70}).secret({side:1,off:200}).stairs(3,{D:190,size:150,rise:30}).tip("DOUBLE LAUNCH! Pad to pad, straight to the finish","DOUBLE LAUNCH! Pad to pad, straight to the finish").pad({D:190,size:170,rise:150,landD:240,land:200}).pad({D:200,size:180,rise:160,landD:250,land:240})),s.finish()}},Cp={0:240,1:300,2:360,3:340,4:330,surf:900},hs=[{id:1,name:"ROOKIE",color:"#4ade80",unlockStars:0},{id:2,name:"SKILLED",color:"#38bdf8",unlockStars:0},{id:3,name:"VETERAN",color:"#c084fc",unlockStars:0},{id:4,name:"ELITE",color:"#fb923c",unlockStars:0}],ni=[{id:"s01",name:"Glide",theme:"w_toys",tier:"surf",seed:2101,surf:!0,goldTime:33,build:s=>{s.start(),s.surf({ramps:3,length:[1300,1700],drop:[120,180],flipChance:0}),s.surfCheckpoint(),s.surf({ramps:3,length:[1400,1800],drop:[140,200],flipChance:.3}),s.surfCheckpoint(),s.surf({ramps:4,length:[1400,1900],drop:[150,210],flipChance:.4}),s.surfFinish()}},{id:"s02",name:"Petal Wave",theme:"w_sakura",tier:"surf",seed:2202,surf:!0,goldTime:37.5,build:s=>{s.start(),s.surf({ramps:4,length:[1500,2100],drop:[150,230],flipChance:.4,slope:.14}),s.surfCheckpoint(),s.surf({ramps:4,length:[1600,2200],drop:[160,240],flipChance:.5,slope:.14}),s.surfCheckpoint(),s.surf({ramps:5,length:[1500,2200],drop:[170,250],flipChance:.5,slope:.15}),s.surfFinish()}},{id:"s03",name:"Icefall",theme:"w_frost",tier:"surf",seed:2303,surf:!0,goldTime:38,build:s=>{s.start(),s.surf({ramps:4,length:[1600,2300],drop:[170,250],flipChance:.5,halfBase:256,height:380}),s.surfCheckpoint(),s.surf({ramps:5,length:[1600,2300],drop:[180,260],flipChance:.55,halfBase:256,height:380}),s.surfCheckpoint(),s.surf({ramps:5,length:[1700,2400],drop:[180,270],flipChance:.6,halfBase:240,height:360,slope:.15}),s.surfFinish()}},{id:"s04",name:"Molten Slide",theme:"w_volcano",tier:"surf",seed:2404,surf:!0,goldTime:29,build:s=>{s.start(),s.surf({ramps:5,length:[1700,2500],drop:[180,280],flipChance:.6,halfBase:240,height:360,slope:.15}),s.surfCheckpoint(),s.surf({ramps:5,length:[1800,2600],drop:[200,300],flipChance:.6,halfBase:224,height:340,slope:.16}),s.surfCheckpoint(),s.surf({ramps:6,length:[1800,2600],drop:[200,300],flipChance:.65,halfBase:224,height:340,slope:.17}),s.surfFinish()}}],pn=Ap.map(s=>({...s,theme:Je[s.style].base})),Rp={...Ih,theme:Je[Ih.style].base};function Pp(s,t,e=0){const n=Cp[t]||400,i=s/n+1.2+e;return{author:i*.84,gold:i,silver:i*1.3,bronze:i*1.75}}const Go=new Map;function Wl(s){if(Go.has(s.id)&&!s.dynamic)return Go.get(s.id);let t;if(s.style){const i=new $c({...s,liquid:s.liquid||Je[s.style].liquid});s.build(i),t=i.build(),t.style=s.style}else{const i=new up(s);s.build(i),t=i.build()}t.def=s,t.id=s.id,t.name=s.name,t.theme=s.style?Je[s.style].base:s.theme,t.gravity=s.gravity||1,t.surf=!!s.surf;const e=s.surf?"surf":s.tier,n=Pp(t.length,e,t.checkpoints.length*.3);return s.goldTime&&(n.gold=s.goldTime,n.author=s.goldTime*.84,n.silver=s.goldTime*1.3,n.bronze=s.goldTime*1.75),t.medals={author:Math.round(n.author*1e3),gold:Math.round(n.gold*1e3),silver:Math.round(n.silver*1e3),bronze:Math.round(n.bronze*1e3)},s.dynamic||Go.set(s.id,t),t}function io(s){return s==="tutorial"?Rp:s&&s.startsWith("daily")?Pd():pn.find(t=>t.id===s)||ni.find(t=>t.id===s)||null}function Pd(s=$i()){const t=ga("daily:"+s),e=Object.keys(Je).filter(i=>Je[i].outdoor),n=e[t%e.length];return{id:"daily-"+s,name:"Daily Run",style:n,theme:Je[n].base,tier:3,seed:t,dynamic:!0,daily:!0,gravity:n==="station"?.7:1,build:i=>{const a=new Zi(t+1),r=[o=>o.zig(8,{D:[205,240],size:100,amp:a.int(70,110)}),o=>o.wave(9,{D:235,size:96,amp:a.int(140,210),period:a.int(5,8)}),o=>o.diag(6,{D:235,size:96,from:-180,to:180}),o=>o.sinkers(6,{D:[215,240],size:100}),o=>o.boost({power:700,gapD:460}),o=>o.pairs(5,{D:235,size:96,gapX:300}),o=>o.stairs(4,{D:210,size:108,rise:28,amp:60}),o=>o.line(5,{D:[215,245],size:100})];i.start();for(let o=0;o<4;o++)i.stage({W:700,roof:Je[n].roof},c=>{a.pick(r)(c),a.pick(r)(c),o%2===0&&c.secret({side:a.sign()})}),o===1&&i.turn(a.chance(.5)?"left":"right",{roof:Je[n].roof});i.finish({roof:Je[n].roof})}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wc="170",kp=0,Uh=1,Lp=2,po=1,kd=2,yi=3,Ki=0,hn=1,mn=2,Si=0,xs=1,tn=2,Nh=3,Fh=4,Dp=5,fs=100,Ip=101,Up=102,Np=103,Fp=104,zp=200,Op=201,Bp=202,Hp=203,ql=204,Xl=205,Gp=206,Vp=207,$p=208,Wp=209,qp=210,Xp=211,Yp=212,Kp=213,jp=214,Yl=0,Kl=1,jl=2,la=3,Zl=4,Jl=5,Ql=6,tc=7,Ld=0,Zp=1,Jp=2,qi=0,Dd=1,Id=2,Ud=3,Co=4,Qp=5,Nd=6,Fd=7,zd=300,ca=301,ha=302,Ja=303,ec=304,Ro=306,Kn=1e3,ms=1001,nc=1002,Pn=1003,t0=1004,mr=1005,Xn=1006,Vo=1007,Wi=1008,Ci=1009,Od=1010,Bd=1011,Qa=1012,qc=1013,_s=1014,ri=1015,oi=1016,Xc=1017,Yc=1018,ua=1020,Hd=35902,Gd=1021,Vd=1022,Yn=1023,$d=1024,Wd=1025,ea=1026,da=1027,Kc=1028,jc=1029,qd=1030,Zc=1031,Jc=1033,so=33776,ao=33777,ro=33778,oo=33779,ic=35840,sc=35841,ac=35842,rc=35843,oc=36196,lc=37492,cc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,vc=37815,xc=37816,yc=37817,bc=37818,_c=37819,Mc=37820,wc=37821,lo=36492,Sc=36494,Tc=36495,Xd=36283,Ec=36284,Ac=36285,Cc=36286,e0=3200,n0=3201,Yd=0,i0=1,Vi="",Ne="srgb",xa="srgb-linear",Po="linear",ye="srgb",Es=7680,zh=519,s0=512,a0=513,r0=514,Kd=515,o0=516,l0=517,c0=518,h0=519,Rc=35044,Oh="300 es",wi=2e3,mo=2001;class ya{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],co=Math.PI/180,Pc=180/Math.PI;function Ti(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Qe(s,t,e){return Math.max(t,Math.min(e,s))}function u0(s,t){return(s%t+t)%t}function $o(s,t,e){return(1-e)*s+e*t}function ii(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Me(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class j{constructor(t=0,e=0){j.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,a,r,o,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,c,l)}set(t,e,n,i,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],x=i[1],y=i[4],b=i[7],A=i[2],S=i[5],T=i[8];return a[0]=r*v+o*x+c*A,a[3]=r*g+o*y+c*S,a[6]=r*m+o*b+c*T,a[1]=l*v+h*x+u*A,a[4]=l*g+h*y+u*S,a[7]=l*m+h*b+u*T,a[2]=f*v+d*x+p*A,a[5]=f*g+d*y+p*S,a[8]=f*m+d*b+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+i*a*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,f=o*c-h*a,d=l*a-r*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*a-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-i*l,i*c,-i*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wo=new jt;function jd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function d0(){const s=tr("canvas");return s.style.display="block",s}const Bh={};function Ga(s){s in Bh||(Bh[s]=!0,console.warn(s))}function f0(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function p0(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function m0(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const le={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Po:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function na(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Hh=[.64,.33,.3,.6,.15,.06],Gh=[.2126,.7152,.0722],Vh=[.3127,.329],$h=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[xa]:{primaries:Hh,whitePoint:Vh,transfer:Po,toXYZ:$h,fromXYZ:Wh,luminanceCoefficients:Gh,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Hh,whitePoint:Vh,transfer:ye,toXYZ:$h,fromXYZ:Wh,luminanceCoefficients:Gh,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let As;class g0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=tr("canvas")),As.width=t.width,As.height=t.height;const n=As.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=Ei(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let v0=0;class Zd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(qo(i[r].image)):a.push(qo(i[r]))}else a=qo(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function qo(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?g0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x0=0;class nn extends ya{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=ms,i=ms,a=Xn,r=Wi,o=Yn,c=Ci,l=nn.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Ti(),this.name="",this.source=new Zd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kn:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kn:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=zd;nn.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,i=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,b=(d+1)/2,A=(m+1)/2,S=(h+f)/4,T=(u+v)/4,C=(p+g)/4;return y>b&&y>A?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=S/n,a=T/n):b>A?b<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),n=S/i,a=C/i):A<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(A),n=T/a,i=C/a),this.set(n,i,a,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class y0 extends ya{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new nn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Zd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends y0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jd extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class b0 extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=a[r+0],d=a[r+1],p=a[r+2],v=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==p){let g=1-o;const m=c*f+l*d+h*p+u*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),S=Math.atan2(A,m*x);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A}const b=o*x;if(c=c*g+f*b,l=l*g+d*b,h=h*g+p*b,u=u*g+v*b,g===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=a[r],f=a[r+1],d=a[r+2],p=a[r+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(a/2),f=c(n/2),d=c(i/2),p=c(a/2);switch(r){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-l)*d,this._z=(r-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(a+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(a-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(r-i)/d,this._x=(a+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+i*l-a*c,this._y=i*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-i*o,this._w=r*h-n*o-i*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*i-o*n),h=2*(o*e-a*i),u=2*(a*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-a*u,this.z=i+c*u+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=i*c-a*o,this.y=a*r-n*c,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xo=new P,qh=new ji;class Ji{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,On):On.fromBufferAttribute(a,r),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),vr.subVectors(this.max,Ea),Cs.subVectors(t.a,Ea),Rs.subVectors(t.b,Ea),Ps.subVectors(t.c,Ea),Ii.subVectors(Rs,Cs),Ui.subVectors(Ps,Rs),es.subVectors(Cs,Ps);let e=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!Yo(e,Cs,Rs,Ps,vr)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,Cs,Rs,Ps,vr))?!1:(xr.crossVectors(Ii,Ui),e=[xr.x,xr.y,xr.z],Yo(e,Cs,Rs,Ps,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fi=[new P,new P,new P,new P,new P,new P,new P,new P],On=new P,gr=new Ji,Cs=new P,Rs=new P,Ps=new P,Ii=new P,Ui=new P,es=new P,Ea=new P,vr=new P,xr=new P,ns=new P;function Yo(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){ns.fromArray(s,a);const o=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const _0=new Ji,Aa=new P,Ko=new P;class ws{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_0.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);const e=Aa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Aa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(Ko)),this.expandByPoint(Aa.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new P,jo=new P,yr=new P,Ni=new P,Zo=new P,br=new P,Jo=new P;class Qc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){jo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(jo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(yr),o=Ni.dot(this.direction),c=-Ni.dot(yr),l=Ni.lengthSq(),h=Math.abs(1-r*r);let u,f,d,p;if(h>0)if(u=r*c-o,f=r*o-c,p=a*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*c)+l}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-a,-c),a),d=f*(f+2*c)+l):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+f*(f+2*c)+l);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jo).addScaledVector(yr,f),d}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const n=pi.dot(this.direction),i=pi.dot(pi)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,a){Zo.subVectors(e,t),br.subVectors(n,t),Jo.crossVectors(Zo,br);let r=this.direction.dot(Jo),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ni.subVectors(this.origin,t);const c=o*this.direction.dot(br.crossVectors(Ni,br));if(c<0)return null;const l=o*this.direction.dot(Zo.cross(Ni));if(l<0||c+l>r)return null;const h=-o*Ni.dot(Jo);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,i,a,r,o,c,l,h,u,f,d,p,v,g){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,c,l,h,u,f,d,p,v,g)}set(t,e,n,i,a,r,o,c,l,h,u,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ks.setFromMatrixColumn(t,0).length(),a=1/ks.setFromMatrixColumn(t,1).length(),r=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*h,d=r*u,p=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,v=l*u;e[0]=f-v*o,e[4]=-r*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*h,e[9]=v-f*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,d=r*u,p=o*h,v=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,d=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*c,d=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M0,t,w0)}lookAt(t,e,n){const i=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Fi.crossVectors(n,Mn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Fi.crossVectors(n,Mn)),Fi.normalize(),_r.crossVectors(Mn,Fi),i[0]=Fi.x,i[4]=_r.x,i[8]=Mn.x,i[1]=Fi.y,i[5]=_r.y,i[9]=Mn.y,i[2]=Fi.z,i[6]=_r.z,i[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],y=n[7],b=n[11],A=n[15],S=i[0],T=i[4],C=i[8],M=i[12],_=i[1],k=i[5],F=i[9],D=i[13],O=i[2],V=i[6],$=i[10],Y=i[14],G=i[3],ct=i[7],pt=i[11],_t=i[15];return a[0]=r*S+o*_+c*O+l*G,a[4]=r*T+o*k+c*V+l*ct,a[8]=r*C+o*F+c*$+l*pt,a[12]=r*M+o*D+c*Y+l*_t,a[1]=h*S+u*_+f*O+d*G,a[5]=h*T+u*k+f*V+d*ct,a[9]=h*C+u*F+f*$+d*pt,a[13]=h*M+u*D+f*Y+d*_t,a[2]=p*S+v*_+g*O+m*G,a[6]=p*T+v*k+g*V+m*ct,a[10]=p*C+v*F+g*$+m*pt,a[14]=p*M+v*D+g*Y+m*_t,a[3]=x*S+y*_+b*O+A*G,a[7]=x*T+y*k+b*V+A*ct,a[11]=x*C+y*F+b*$+A*pt,a[15]=x*M+y*D+b*Y+A*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+a*c*u-i*l*u-a*o*f+n*l*f+i*o*d-n*c*d)+v*(+e*c*d-e*l*f+a*r*f-i*r*d+i*l*h-a*c*h)+g*(+e*l*u-e*o*d-a*r*u+n*r*d+a*o*h-n*l*h)+m*(-i*o*h-e*c*u+e*o*f+i*r*u-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=u*g*l-v*f*l+v*c*d-o*g*d-u*c*m+o*f*m,y=p*f*l-h*g*l-p*c*d+r*g*d+h*c*m-r*f*m,b=h*v*l-p*u*l+p*o*d-r*v*d-h*o*m+r*u*m,A=p*u*c-h*v*c-p*o*f+r*v*f+h*o*g-r*u*g,S=e*x+n*y+i*b+a*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=x*T,t[1]=(v*f*a-u*g*a-v*i*d+n*g*d+u*i*m-n*f*m)*T,t[2]=(o*g*a-v*c*a+v*i*l-n*g*l-o*i*m+n*c*m)*T,t[3]=(u*c*a-o*f*a-u*i*l+n*f*l+o*i*d-n*c*d)*T,t[4]=y*T,t[5]=(h*g*a-p*f*a+p*i*d-e*g*d-h*i*m+e*f*m)*T,t[6]=(p*c*a-r*g*a-p*i*l+e*g*l+r*i*m-e*c*m)*T,t[7]=(r*f*a-h*c*a+h*i*l-e*f*l-r*i*d+e*c*d)*T,t[8]=b*T,t[9]=(p*u*a-h*v*a-p*n*d+e*v*d+h*n*m-e*u*m)*T,t[10]=(r*v*a-p*o*a+p*n*l-e*v*l-r*n*m+e*o*m)*T,t[11]=(h*o*a-r*u*a-h*n*l+e*u*l+r*n*d-e*o*d)*T,t[12]=A*T,t[13]=(h*v*i-p*u*i+p*n*f-e*v*f-h*n*g+e*u*g)*T,t[14]=(p*o*i-r*v*i-p*n*c+e*v*c+r*n*g-e*o*g)*T,t[15]=(r*u*i-h*o*i+h*n*c-e*u*c-r*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*r,0,l*c-i*o,h*c+i*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,u=o+o,f=a*l,d=a*h,p=a*u,v=r*h,g=r*u,m=o*u,x=c*l,y=c*h,b=c*u,A=n.x,S=n.y,T=n.z;return i[0]=(1-(v+m))*A,i[1]=(d+b)*A,i[2]=(p-y)*A,i[3]=0,i[4]=(d-b)*S,i[5]=(1-(f+m))*S,i[6]=(g+x)*S,i[7]=0,i[8]=(p+y)*T,i[9]=(g-x)*T,i[10]=(1-(f+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=ks.set(i[0],i[1],i[2]).length();const r=ks.set(i[4],i[5],i[6]).length(),o=ks.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],Bn.copy(this);const l=1/a,h=1/r,u=1/o;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=wi){const c=this.elements,l=2*a/(e-t),h=2*a/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,p;if(o===wi)d=-(r+a)/(r-a),p=-2*r*a/(r-a);else if(o===mo)d=-r/(r-a),p=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=wi){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(r-a),f=(e+t)*l,d=(n+i)*h;let p,v;if(o===wi)p=(r+a)*u,v=-2*u;else if(o===mo)p=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ks=new P,Bn=new he,M0=new P(0,0,0),w0=new P(1,1,1),Fi=new P,_r=new P,Mn=new P,Xh=new he,Yh=new ji;class bn{constructor(t=0,e=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yh.setFromEuler(this),this.setFromQuaternion(Yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Qd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let S0=0;const Kh=new P,Ls=new ji,mi=new he,Mr=new P,Ca=new P,T0=new P,E0=new ji,jh=new P(1,0,0),Zh=new P(0,1,0),Jh=new P(0,0,1),Qh={type:"added"},A0={type:"removed"},Ds={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Re extends ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new P,e=new bn,n=new ji,i=new P(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new jt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Zh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Zh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Ca,Mr,this.up):mi.lookAt(Mr,Ca,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(mi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A0),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,T0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,E0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];a(t.shapes,u)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),p=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new P,gi=new P,tl=new P,vi=new P,Is=new P,Us=new P,tu=new P,el=new P,nl=new P,il=new P,sl=new we,al=new we,rl=new we;class En{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Hn.subVectors(t,e),i.cross(Hn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Hn.subVectors(i,e),gi.subVectors(n,e),tl.subVectors(t,e);const r=Hn.dot(Hn),o=Hn.dot(gi),c=Hn.dot(tl),l=gi.dot(gi),h=gi.dot(tl),u=r*l-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,p=(r*h-o*c)*f;return a.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,i,a,r,o,c){return this.getBarycoord(t,e,n,i,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,vi.x),c.addScaledVector(r,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(t,e,n,i,a,r){return sl.setScalar(0),al.setScalar(0),rl.setScalar(0),sl.fromBufferAttribute(t,e),al.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(sl,a.x),r.addScaledVector(al,a.y),r.addScaledVector(rl,a.z),r}static isFrontFacing(t,e,n,i){return Hn.subVectors(n,e),gi.subVectors(t,e),Hn.cross(gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Hn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return En.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Is.subVectors(i,n),Us.subVectors(a,n),el.subVectors(t,n);const c=Is.dot(el),l=Us.dot(el);if(c<=0&&l<=0)return e.copy(n);nl.subVectors(t,i);const h=Is.dot(nl),u=Us.dot(nl);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Is,r);il.subVectors(t,a);const d=Is.dot(il),p=Us.dot(il);if(p>=0&&d<=p)return e.copy(a);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Us,o);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return tu.subVectors(a,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(tu,o);const m=1/(g+v+f);return r=v*m,o=f*m,e.copy(n).addScaledVector(Is,r).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function ol(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=u0(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=ol(r,a,t+1/3),this.g=ol(r,a,t),this.b=ol(r,a,t-1/3)}return le.toWorkingColorSpace(this,i),this}setStyle(t,e=Ne){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=na(t.r),this.g=na(t.g),this.b=na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return le.fromWorkingColorSpace(on.copy(this),t),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(on.copy(this),e);const n=on.r,i=on.g,a=on.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(i-a)/u+(i<a?6:0);break;case i:c=(a-n)/u+2;break;case a:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ne){le.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,i=on.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(wr);const n=$o(zi.h,wr.h,e),i=$o(zi.s,wr.s,e),a=$o(zi.l,wr.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new nt;nt.NAMES=tf;let C0=0;class Qi extends ya{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ti(),this.name="",this.blending=xs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Xl,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ql&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class en extends Qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new P,Sr=new j;class be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array),a=Me(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}}class ef extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nf extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let R0=0;const Ln=new he,ll=new Re,Ns=new P,wn=new Ji,Ra=new Ji,Ke=new P;class ve extends ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jd(t)?nf:ef)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(wn.min,Ra.min),wn.expandByPoint(Ke),Ke.addVectors(wn.max,Ra.max),wn.expandByPoint(Ke)):(wn.expandByPoint(Ra.min),wn.expandByPoint(Ra.max))}wn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Ke.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Ke));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ke.fromBufferAttribute(o,l),c&&(Ns.fromBufferAttribute(t,l),Ke.add(Ns)),i=Math.max(i,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;const l=new P,h=new P,u=new P,f=new j,d=new j,p=new j,v=new P,g=new P;function m(C,M,_){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),f.fromBufferAttribute(a,C),d.fromBufferAttribute(a,M),p.fromBufferAttribute(a,_),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const k=1/(d.x*p.y-p.x*d.y);isFinite(k)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(k),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(k),o[C].add(v),o[M].add(v),o[_].add(v),c[C].add(g),c[M].add(g),c[_].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,M=x.length;C<M;++C){const _=x[C],k=_.start,F=_.count;for(let D=k,O=k+F;D<O;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new P,b=new P,A=new P,S=new P;function T(C){A.fromBufferAttribute(i,C),S.copy(A);const M=o[C];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(S,M);const k=b.dot(c[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,k)}for(let C=0,M=x.length;C<M;++C){const _=x[C],k=_.start,F=_.count;for(let D=k,O=k+F;D<O;D+=3)T(t.getX(D+0)),T(t.getX(D+1)),T(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,a=new P,r=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,a),u.subVectors(i,a),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new be(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],u=a[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eu=new he,is=new Qc,Tr=new ws,nu=new P,Er=new P,Ar=new P,Cr=new P,cl=new P,Rr=new P,iu=new P,Pr=new P;class dt extends Re{constructor(t=new ve,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){Rr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],u=a[c];h!==0&&(cl.fromBufferAttribute(u,t),r?Rr.addScaledVector(cl,h):Rr.addScaledVector(cl.sub(e),h))}e.add(Rr)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(a),is.copy(t.ray).recast(t.near),!(Tr.containsPoint(is.origin)===!1&&(is.intersectSphere(Tr,nu)===null||is.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(a).invert(),is.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,A=y;b<A;b+=3){const S=o.getX(b),T=o.getX(b+1),C=o.getX(b+2);i=kr(this,m,t,n,l,h,u,S,T,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);i=kr(this,r,t,n,l,h,u,x,y,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=r[g.materialIndex],x=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=x,A=y;b<A;b+=3){const S=b,T=b+1,C=b+2;i=kr(this,m,t,n,l,h,u,S,T,C),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=g,y=g+1,b=g+2;i=kr(this,r,t,n,l,h,u,x,y,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function P0(s,t,e,n,i,a,r,o){let c;if(t.side===hn?c=n.intersectTriangle(r,a,i,!0,o):c=n.intersectTriangle(i,a,r,t.side===Ki,o),c===null)return null;Pr.copy(o),Pr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Pr);return l<e.near||l>e.far?null:{distance:l,point:Pr.clone(),object:s}}function kr(s,t,e,n,i,a,r,o,c,l){s.getVertexPosition(o,Er),s.getVertexPosition(c,Ar),s.getVertexPosition(l,Cr);const h=P0(s,t,e,n,Er,Ar,Cr,iu);if(h){const u=new P;En.getBarycoord(iu,Er,Ar,Cr,u),i&&(h.uv=En.getInterpolatedAttribute(i,o,c,l,u,new j)),a&&(h.uv1=En.getInterpolatedAttribute(a,o,c,l,u,new j)),r&&(h.normal=En.getInterpolatedAttribute(r,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};En.getNormal(Er,Ar,Cr,f.normal),h.face=f,h.barycoord=u}return h}class ae extends ve{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,r,a,0),p("z","y","x",1,-1,n,e,-t,r,a,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,a,4),p("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function p(v,g,m,x,y,b,A,S,T,C,M){const _=b/T,k=A/C,F=b/2,D=A/2,O=S/2,V=T+1,$=C+1;let Y=0,G=0;const ct=new P;for(let pt=0;pt<$;pt++){const _t=pt*k-D;for(let Bt=0;Bt<V;Bt++){const ue=Bt*_-F;ct[v]=ue*x,ct[g]=_t*y,ct[m]=O,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[g]=0,ct[m]=S>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Bt/T),u.push(1-pt/C),Y+=1}}for(let pt=0;pt<C;pt++)for(let _t=0;_t<T;_t++){const Bt=f+_t+V*pt,ue=f+_t+V*(pt+1),K=f+(_t+1)+V*(pt+1),rt=f+(_t+1)+V*pt;c.push(Bt,ue,rt),c.push(ue,K,rt),G+=6}o.addGroup(d,G,M),d+=G,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fa(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function fn(s){const t={};for(let e=0;e<s.length;e++){const n=fa(s[e]);for(const i in n)t[i]=n[i]}return t}function k0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const er={clone:fa,merge:fn};var L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fa(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class af extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new P,su=new j,au=new j;class cn extends af{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,su,au),e.subVectors(au,su)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fs=-90,zs=1;class I0 extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(Fs,zs,t,e);i.layers=this.layers,this.add(i);const a=new cn(Fs,zs,t,e);a.layers=this.layers,this.add(a);const r=new cn(Fs,zs,t,e);r.layers=this.layers,this.add(r);const o=new cn(Fs,zs,t,e);o.layers=this.layers,this.add(o);const c=new cn(Fs,zs,t,e);c.layers=this.layers,this.add(c);const l=new cn(Fs,zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class rf extends nn{constructor(t,e,n,i,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ca,super(t,e,n,i,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class U0 extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new rf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ae(5,5,5),a=new Le({name:"CubemapFromEquirect",uniforms:fa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Si});a.uniforms.tEquirect.value=e;const r=new dt(i,a),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Xn),new I0(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const hl=new P,N0=new P,F0=new jt;class us{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=hl.subVectors(n,e).cross(N0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||F0.getNormalMatrix(t),i=this.coplanarPoint(hl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new ws,Lr=new P;class th{constructor(t=new us,e=new us,n=new us,i=new us,a=new us,r=new us){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],v=i[10],g=i[11],m=i[12],x=i[13],y=i[14],b=i[15];if(n[0].setComponents(c-a,f-l,g-d,b-m).normalize(),n[1].setComponents(c+a,f+l,g+d,b+m).normalize(),n[2].setComponents(c+r,f+h,g+p,b+x).normalize(),n[3].setComponents(c-r,f-h,g-p,b-x).normalize(),n[4].setComponents(c-o,f-u,g-v,b-y).normalize(),e===wi)n[5].setComponents(c+o,f+u,g+v,b+y).normalize();else if(e===mo)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Lr.x=i.normal.x>0?t.max.x:t.min.x,Lr.y=i.normal.y>0?t.max.y:t.min.y,Lr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function of(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function z0(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:a,update:r}}class Cn extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const x=m*f-r;for(let y=0;y<l;y++){const b=y*u-a;p.push(b,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){const y=x+l*m,b=x+l*(m+1),A=x+1+l*(m+1),S=x+1+l*m;d.push(y,b,S),d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.widthSegments,t.heightSegments)}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hm=`vec3 transformedNormal = objectNormal;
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
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Em=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pm=`uniform bool receiveShadow;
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
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,lg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,qg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,dv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,vv=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:O0,alphahash_pars_fragment:B0,alphamap_fragment:H0,alphamap_pars_fragment:G0,alphatest_fragment:V0,alphatest_pars_fragment:$0,aomap_fragment:W0,aomap_pars_fragment:q0,batching_pars_vertex:X0,batching_vertex:Y0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:tm,clipping_planes_pars_fragment:em,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:am,color_pars_vertex:rm,color_vertex:om,common:lm,cube_uv_reflection_fragment:cm,defaultnormal_vertex:hm,displacementmap_pars_vertex:um,displacementmap_vertex:dm,emissivemap_fragment:fm,emissivemap_pars_fragment:pm,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:vm,envmap_common_pars_fragment:xm,envmap_pars_fragment:ym,envmap_pars_vertex:bm,envmap_physical_pars_fragment:km,envmap_vertex:_m,fog_vertex:Mm,fog_pars_vertex:wm,fog_fragment:Sm,fog_pars_fragment:Tm,gradientmap_pars_fragment:Em,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Rm,lights_pars_begin:Pm,lights_toon_fragment:Lm,lights_toon_pars_fragment:Dm,lights_phong_fragment:Im,lights_phong_pars_fragment:Um,lights_physical_fragment:Nm,lights_physical_pars_fragment:Fm,lights_fragment_begin:zm,lights_fragment_maps:Om,lights_fragment_end:Bm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:$m,map_fragment:Wm,map_pars_fragment:qm,map_particle_fragment:Xm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:Qm,morphtarget_pars_vertex:tg,morphtarget_vertex:eg,normal_fragment_begin:ng,normal_fragment_maps:ig,normal_pars_fragment:sg,normal_pars_vertex:ag,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:lg,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:hg,iridescence_pars_fragment:ug,opaque_fragment:dg,packing:fg,premultiplied_alpha_fragment:pg,project_vertex:mg,dithering_fragment:gg,dithering_pars_fragment:vg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:_g,shadowmap_vertex:Mg,shadowmask_pars_fragment:wg,skinbase_vertex:Sg,skinning_pars_vertex:Tg,skinning_vertex:Eg,skinnormal_vertex:Ag,specularmap_fragment:Cg,specularmap_pars_fragment:Rg,tonemapping_fragment:Pg,tonemapping_pars_fragment:kg,transmission_fragment:Lg,transmission_pars_fragment:Dg,uv_pars_fragment:Ig,uv_pars_vertex:Ug,uv_vertex:Ng,worldpos_vertex:Fg,background_vert:zg,background_frag:Og,backgroundCube_vert:Bg,backgroundCube_frag:Hg,cube_vert:Gg,cube_frag:Vg,depth_vert:$g,depth_frag:Wg,distanceRGBA_vert:qg,distanceRGBA_frag:Xg,equirect_vert:Yg,equirect_frag:Kg,linedashed_vert:jg,linedashed_frag:Zg,meshbasic_vert:Jg,meshbasic_frag:Qg,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:av,meshphong_vert:rv,meshphong_frag:ov,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:dv,points_frag:fv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:vv},mt={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ei={basic:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:fn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:fn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new nt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:fn([mt.points,mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:fn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:fn([mt.common,mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:fn([mt.sprite,mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:fn([mt.common,mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:fn([mt.lights,mt.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ei.physical={uniforms:fn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Dr={r:0,b:0,g:0},as=new bn,xv=new he;function yv(s,t,e,n,i,a,r){const o=new nt(0);let c=a===!0?0:1,l,h,u=null,f=0,d=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const b=p(x);b===null?m(o,c):b&&b.isColor&&(m(b,1),y=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){const b=p(y);b&&(b.isCubeTexture||b.mapping===Ro)?(h===void 0&&(h=new dt(new ae(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:fa(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),as.copy(y.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(as)),h.material.toneMapped=le.getTransfer(b.colorSpace)!==ye,(u!==b||f!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new dt(new Cn(2,2),new Le({name:"BackgroundMaterial",uniforms:fa(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Dr,sf(s)),n.buffers.color.setClear(Dr.r,Dr.g,Dr.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(o,c)},render:v,addToRenderList:g}}function bv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let a=i,r=!1;function o(_,k,F,D,O){let V=!1;const $=u(D,F,k);a!==$&&(a=$,l(a.object)),V=d(_,D,F,O),V&&p(_,D,F,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,b(_,k,F,D),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,k,F){const D=F.wireframe===!0;let O=n[_.id];O===void 0&&(O={},n[_.id]=O);let V=O[k.id];V===void 0&&(V={},O[k.id]=V);let $=V[D];return $===void 0&&($=f(c()),V[D]=$),$}function f(_){const k=[],F=[],D=[];for(let O=0;O<e;O++)k[O]=0,F[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,k,F,D){const O=a.attributes,V=k.attributes;let $=0;const Y=F.getAttributes();for(const G in Y)if(Y[G].location>=0){const pt=O[G];let _t=V[G];if(_t===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(_t=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(_t=_.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;$++}return a.attributesNum!==$||a.index!==D}function p(_,k,F,D){const O={},V=k.attributes;let $=0;const Y=F.getAttributes();for(const G in Y)if(Y[G].location>=0){let pt=V[G];pt===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor));const _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),O[G]=_t,$++}a.attributes=O,a.attributesNum=$,a.index=D}function v(){const _=a.newAttributes;for(let k=0,F=_.length;k<F;k++)_[k]=0}function g(_){m(_,0)}function m(_,k){const F=a.newAttributes,D=a.enabledAttributes,O=a.attributeDivisors;F[_]=1,D[_]===0&&(s.enableVertexAttribArray(_),D[_]=1),O[_]!==k&&(s.vertexAttribDivisor(_,k),O[_]=k)}function x(){const _=a.newAttributes,k=a.enabledAttributes;for(let F=0,D=k.length;F<D;F++)k[F]!==_[F]&&(s.disableVertexAttribArray(F),k[F]=0)}function y(_,k,F,D,O,V,$){$===!0?s.vertexAttribIPointer(_,k,F,O,V):s.vertexAttribPointer(_,k,F,D,O,V)}function b(_,k,F,D){v();const O=D.attributes,V=F.getAttributes(),$=k.defaultAttributeValues;for(const Y in V){const G=V[Y];if(G.location>=0){let ct=O[Y];if(ct===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),ct!==void 0){const pt=ct.normalized,_t=ct.itemSize,Bt=t.get(ct);if(Bt===void 0)continue;const ue=Bt.buffer,K=Bt.type,rt=Bt.bytesPerElement,At=K===s.INT||K===s.UNSIGNED_INT||ct.gpuType===qc;if(ct.isInterleavedBufferAttribute){const ht=ct.data,Ut=ht.stride,Vt=ct.offset;if(ht.isInstancedInterleavedBuffer){for(let Ot=0;Ot<G.locationSize;Ot++)m(G.location+Ot,ht.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ot=0;Ot<G.locationSize;Ot++)g(G.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let Ot=0;Ot<G.locationSize;Ot++)y(G.location+Ot,_t/G.locationSize,K,pt,Ut*rt,(Vt+_t/G.locationSize*Ot)*rt,At)}else{if(ct.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht,ct.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let ht=0;ht<G.locationSize;ht++)y(G.location+ht,_t/G.locationSize,K,pt,_t*rt,_t/G.locationSize*ht*rt,At)}}else if($!==void 0){const pt=$[Y];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(G.location,pt);break;case 3:s.vertexAttrib3fv(G.location,pt);break;case 4:s.vertexAttrib4fv(G.location,pt);break;default:s.vertexAttrib1fv(G.location,pt)}}}}x()}function A(){C();for(const _ in n){const k=n[_];for(const F in k){const D=k[F];for(const O in D)h(D[O].object),delete D[O];delete k[F]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;const k=n[_.id];for(const F in k){const D=k[F];for(const O in D)h(D[O].object),delete D[O];delete k[F]}delete n[_.id]}function T(_){for(const k in n){const F=n[k];if(F[_.id]===void 0)continue;const D=F[_.id];for(const O in D)h(D[O].object),delete D[O];delete F[_.id]}}function C(){M(),r=!0,a!==i&&(a=i,l(a.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function _v(s,t,e){let n;function i(l){n=l}function a(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)r(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];e.update(p,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Mv(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Yn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ci&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ri&&!C)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:A,maxSamples:S}}function wv(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new us,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||a&&!g)a?h(null):l();else{const x=a?0:n,y=x*4;let b=m.clippingState||null;c.value=b,b=h(p,f,y,d);for(let A=0;A!==y;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=d;y!==v;++y,b+=4)r.copy(u[y]).applyMatrix4(x,o),r.normal.toArray(g,b),g[b+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Sv(s){let t=new WeakMap;function e(r,o){return o===Ja?r.mapping=ca:o===ec&&(r.mapping=ha),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ja||o===ec)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new U0(c.height);return l.fromEquirectangularTexture(s,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class eh extends af{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Js=4,ru=[.125,.215,.35,.446,.526,.582],ps=20,ul=new eh,ou=new nt;let dl=null,fl=0,pl=0,ml=!1;const ds=(1+Math.sqrt(5))/2,Os=1/ds,lu=[new P(-ds,Os,0),new P(ds,Os,0),new P(-Os,0,ds),new P(Os,0,ds),new P(0,ds,-Os),new P(0,ds,Os),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class nr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,fl,pl),this._renderer.xr.enabled=ml,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ca||t.mapping===ha?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:oi,format:Yn,colorSpace:xa,depthBuffer:!1},i=cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tv(a)),this._blurMaterial=Ev(a,t,e)}return i}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,ul)}_sceneToCubeUV(t,e,n,i){const o=new cn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ou),h.toneMapping=qi,h.autoClear=!1;const d=new en({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new dt(new ae,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(ou),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):x===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const y=this._cubeSize;Ir(i,x*y,m>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ca||t.mapping===ha;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new dt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;Ir(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,ul)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=lu[(i-a-1)%lu.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new dt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*ps-1),v=a/p,g=isFinite(a)?1+Math.floor(h*v):ps;g>ps&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ps}`);const m=[];let x=0;for(let T=0;T<ps;++T){const C=T/v,M=Math.exp(-C*C/2);m.push(M),T===0?x+=M:T<g&&(x+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const b=this._sizeLods[i],A=3*b*(i>y-Js?i-y+Js:0),S=4*(this._cubeSize-b);Ir(e,A,S,3*b,2*b),c.setRenderTarget(e),c.render(u,ul)}}function Tv(s){const t=[],e=[],n=[];let i=s;const a=s-Js+1+ru.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let c=1/o;r>s-Js?c=ru[r-s+Js-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*d),y=new Float32Array(g*p*d),b=new Float32Array(m*p*d);for(let S=0;S<d;S++){const T=S%3*2/3-1,C=S>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];x.set(M,v*p*S),y.set(f,g*p*S);const _=[S,S,S,S,S,S];b.set(_,m*p*S)}const A=new ve;A.setAttribute("position",new be(x,v)),A.setAttribute("uv",new be(y,g)),A.setAttribute("faceIndex",new be(b,m)),t.push(A),i>Js&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cu(s,t,e){const n=new Nn(s,t,e);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ev(s,t,e){const n=new Float32Array(ps),i=new P(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function hu(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function uu(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function Av(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ja||c===ec,h=c===ca||c===ha;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new nr(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new nr(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Cv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ga("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Rv(s,t,e,n){const i={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const v=f.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",r),delete i[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const v=d[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let y=0,b=x.length;y<b;y+=3){const A=x[y+0],S=x[y+1],T=x[y+2];f.push(A,S,S,T,T,A)}}else if(p!==void 0){const x=p.array;v=p.version;for(let y=0,b=x.length/3-1;y<b;y+=3){const A=y+0,S=y+1,T=y+2;f.push(A,S,S,T,T,A)}}else return;const g=new(jd(f)?nf:ef)(f,1);g.version=v;const m=a.get(u);m&&t.remove(m),a.set(u,g)}function h(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Pv(s,t,e){let n;function i(f){n=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function c(f,d){s.drawElements(n,d,a,f*r),e.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,a,f*r,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/r,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,a,f,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*v[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Lv(s,t,e){const n=new WeakMap,i=new we;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let _=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let A=o.attributes.position.count*b,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*S*4*u),C=new Jd(T,A,S,u);C.type=ri,C.needsUpdate=!0;const M=b*4;for(let k=0;k<u;k++){const F=m[k],D=x[k],O=y[k],V=A*S*4*k;for(let $=0;$<F.count;$++){const Y=$*M;p===!0&&(i.fromBufferAttribute(F,$),T[V+Y+0]=i.x,T[V+Y+1]=i.y,T[V+Y+2]=i.z,T[V+Y+3]=0),v===!0&&(i.fromBufferAttribute(D,$),T[V+Y+4]=i.x,T[V+Y+5]=i.y,T[V+Y+6]=i.z,T[V+Y+7]=0),g===!0&&(i.fromBufferAttribute(O,$),T[V+Y+8]=i.x,T[V+Y+9]=i.y,T[V+Y+10]=i.z,T[V+Y+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new j(A,S)},n.set(o,f),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function Dv(s,t,e,n){let i=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function r(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}class lf extends nn{constructor(t,e,n,i,a,r,o,c,l,h=ea){if(h!==ea&&h!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ea&&(n=_s),n===void 0&&h===da&&(n=ua),super(null,i,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pn,this.minFilter=c!==void 0?c:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const cf=new nn,du=new lf(1,1),hf=new Jd,uf=new b0,df=new rf,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),vu=new Float32Array(4);function ba(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=fu[i];if(a===void 0&&(a=new Float32Array(i),fu[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ko(s,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Iv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Uv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function Nv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function Fv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function zv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;vu.set(n),s.uniformMatrix2fv(this.addr,!1,vu),Xe(e,n)}}function Ov(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;gu.set(n),s.uniformMatrix3fv(this.addr,!1,gu),Xe(e,n)}}function Bv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;mu.set(n),s.uniformMatrix4fv(this.addr,!1,mu),Xe(e,n)}}function Hv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Gv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function Vv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function $v(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function Wv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function Xv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function Yv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function Kv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(du.compareFunction=Kd,a=du):a=cf,e.setTexture2D(t||a,i)}function jv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uf,i)}function Zv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||df,i)}function Jv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hf,i)}function Qv(s){switch(s){case 5126:return Iv;case 35664:return Uv;case 35665:return Nv;case 35666:return Fv;case 35674:return zv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Vv;case 35669:case 35673:return $v;case 5125:return Wv;case 36294:return qv;case 36295:return Xv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}function t1(s,t){s.uniform1fv(this.addr,t)}function e1(s,t){const e=ba(t,this.size,2);s.uniform2fv(this.addr,e)}function n1(s,t){const e=ba(t,this.size,3);s.uniform3fv(this.addr,e)}function i1(s,t){const e=ba(t,this.size,4);s.uniform4fv(this.addr,e)}function s1(s,t){const e=ba(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function a1(s,t){const e=ba(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function r1(s,t){const e=ba(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function o1(s,t){s.uniform1iv(this.addr,t)}function l1(s,t){s.uniform2iv(this.addr,t)}function c1(s,t){s.uniform3iv(this.addr,t)}function h1(s,t){s.uniform4iv(this.addr,t)}function u1(s,t){s.uniform1uiv(this.addr,t)}function d1(s,t){s.uniform2uiv(this.addr,t)}function f1(s,t){s.uniform3uiv(this.addr,t)}function p1(s,t){s.uniform4uiv(this.addr,t)}function m1(s,t,e){const n=this.cache,i=t.length,a=ko(e,i);qe(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||cf,a[r])}function g1(s,t,e){const n=this.cache,i=t.length,a=ko(e,i);qe(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||uf,a[r])}function v1(s,t,e){const n=this.cache,i=t.length,a=ko(e,i);qe(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||df,a[r])}function x1(s,t,e){const n=this.cache,i=t.length,a=ko(e,i);qe(n,a)||(s.uniform1iv(this.addr,a),Xe(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||hf,a[r])}function y1(s){switch(s){case 5126:return t1;case 35664:return e1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return a1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return x1}}class b1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qv(e.type)}}class _1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y1(e.type)}}class M1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const gl=/(\w+)(\])?(\[|\.)?/g;function xu(s,t){s.seq.push(t),s.map[t.id]=t}function w1(s,t,e){const n=s.name,i=n.length;for(gl.lastIndex=0;;){const a=gl.exec(n),r=gl.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){xu(e,l===void 0?new b1(o,s,t):new _1(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new M1(o),xu(e,u)),e=u}}}class ho{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);w1(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function yu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const S1=37297;let T1=0;function E1(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const bu=new jt;function A1(s){le._getMatrix(bu,le.workingColorSpace,s);const t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(s)){case Po:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _u(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+E1(s.getShaderSource(t),r)}else return i}function C1(s,t){const e=A1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R1(s,t){let e;switch(t){case Dd:e="Linear";break;case Id:e="Reinhard";break;case Ud:e="Cineon";break;case Co:e="ACESFilmic";break;case Nd:e="AgX";break;case Fd:e="Neutral";break;case Qp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ur=new P;function P1(){le.getLuminanceCoefficients(Ur);const s=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function L1(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D1(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Va(s){return s!==""}function Mu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(s){return s.replace(I1,N1)}const U1=new Map;function N1(s,t){let e=Jt[t];if(e===void 0){const n=U1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(s){return s.replace(F1,z1)}function z1(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Tu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function O1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===po?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function B1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ca:case ha:t="ENVMAP_TYPE_CUBE";break;case Ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ha:t="ENVMAP_MODE_REFRACTION";break}return t}function G1(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ld:t="ENVMAP_BLENDING_MULTIPLY";break;case Zp:t="ENVMAP_BLENDING_MIX";break;case Jp:t="ENVMAP_BLENDING_ADD";break}return t}function V1(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function $1(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=O1(e),l=B1(e),h=H1(e),u=G1(e),f=V1(e),d=k1(e),p=L1(a),v=i.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(g=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==qi?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),P1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),r=kc(r),r=Mu(r,e),r=wu(r,e),o=kc(o),o=Mu(o,e),o=wu(o,e),r=Su(r),o=Su(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+g+r,b=x+m+o,A=yu(i,i.VERTEX_SHADER,y),S=yu(i,i.FRAGMENT_SHADER,b);i.attachShader(v,A),i.attachShader(v,S),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(k){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(v).trim(),D=i.getShaderInfoLog(A).trim(),O=i.getShaderInfoLog(S).trim();let V=!0,$=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,S);else{const Y=_u(i,A,"vertex"),G=_u(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+F+`
`+Y+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||O==="")&&($=!1);$&&(k.diagnostics={runnable:V,programLog:F,vertexShader:{log:D,prefix:g},fragmentShader:{log:O,prefix:m}})}i.deleteShader(A),i.deleteShader(S),C=new ho(i,v),M=D1(i,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,S1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=S,this}let W1=0;class q1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new X1(t),e.set(t,n)),n}}class X1{constructor(t){this.id=W1++,this.code=t,this.usedTimes=0}}function Y1(s,t,e,n,i,a,r){const o=new Qd,c=new q1,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,k,F,D){const O=F.fog,V=D.geometry,$=M.isMeshStandardMaterial?F.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),G=Y&&Y.mapping===Ro?Y.image.height:null,ct=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=pt!==void 0?pt.length:0;let Bt=0;V.morphAttributes.position!==void 0&&(Bt=1),V.morphAttributes.normal!==void 0&&(Bt=2),V.morphAttributes.color!==void 0&&(Bt=3);let ue,K,rt,At;if(ct){const xe=ei[ct];ue=xe.vertexShader,K=xe.fragmentShader}else ue=M.vertexShader,K=M.fragmentShader,c.update(M),rt=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);const ht=s.getRenderTarget(),Ut=s.state.buffers.depth.getReversed(),Vt=D.isInstancedMesh===!0,Ot=D.isBatchedMesh===!0,ce=!!M.map,J=!!M.matcap,at=!!Y,L=!!M.aoMap,Lt=!!M.lightMap,it=!!M.bumpMap,St=!!M.normalMap,ut=!!M.displacementMap,Ft=!!M.emissiveMap,Mt=!!M.metalnessMap,R=!!M.roughnessMap,w=M.anisotropy>0,z=M.clearcoat>0,q=M.dispersion>0,Q=M.iridescence>0,X=M.sheen>0,Ct=M.transmission>0,gt=w&&!!M.anisotropyMap,wt=z&&!!M.clearcoatMap,ee=z&&!!M.clearcoatNormalMap,st=z&&!!M.clearcoatRoughnessMap,Tt=Q&&!!M.iridescenceMap,zt=Q&&!!M.iridescenceThicknessMap,Ht=X&&!!M.sheenColorMap,Et=X&&!!M.sheenRoughnessMap,re=!!M.specularMap,Zt=!!M.specularColorMap,Se=!!M.specularIntensityMap,I=Ct&&!!M.transmissionMap,vt=Ct&&!!M.thicknessMap,W=!!M.gradientMap,Z=!!M.alphaMap,bt=M.alphaTest>0,xt=!!M.alphaHash,Yt=!!M.extensions;let Oe=qi;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Oe=s.toneMapping);const an={shaderID:ct,shaderType:M.type,shaderName:M.name,vertexShader:ue,fragmentShader:K,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&D._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&D.instanceColor!==null,instancingMorph:Vt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:xa,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:J,envMap:at,envMapMode:at&&Y.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Lt,bumpMap:it,normalMap:St,displacementMap:f&&ut,emissiveMap:Ft,normalMapObjectSpace:St&&M.normalMapType===i0,normalMapTangentSpace:St&&M.normalMapType===Yd,metalnessMap:Mt,roughnessMap:R,anisotropy:w,anisotropyMap:gt,clearcoat:z,clearcoatMap:wt,clearcoatNormalMap:ee,clearcoatRoughnessMap:st,dispersion:q,iridescence:Q,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:X,sheenColorMap:Ht,sheenRoughnessMap:Et,specularMap:re,specularColorMap:Zt,specularIntensityMap:Se,transmission:Ct,transmissionMap:I,thicknessMap:vt,gradientMap:W,opaque:M.transparent===!1&&M.blending===xs&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:bt,alphaHash:xt,combine:M.combine,mapUv:ce&&v(M.map.channel),aoMapUv:L&&v(M.aoMap.channel),lightMapUv:Lt&&v(M.lightMap.channel),bumpMapUv:it&&v(M.bumpMap.channel),normalMapUv:St&&v(M.normalMap.channel),displacementMapUv:ut&&v(M.displacementMap.channel),emissiveMapUv:Ft&&v(M.emissiveMap.channel),metalnessMapUv:Mt&&v(M.metalnessMap.channel),roughnessMapUv:R&&v(M.roughnessMap.channel),anisotropyMapUv:gt&&v(M.anisotropyMap.channel),clearcoatMapUv:wt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(M.sheenRoughnessMap.channel),specularMapUv:re&&v(M.specularMap.channel),specularColorMapUv:Zt&&v(M.specularColorMap.channel),specularIntensityMapUv:Se&&v(M.specularIntensityMap.channel),transmissionMapUv:I&&v(M.transmissionMap.channel),thicknessMapUv:vt&&v(M.thicknessMap.channel),alphaMapUv:Z&&v(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(St||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(ce||Z),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Bt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:Oe,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:Ft&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mn,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Yt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&M.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function m(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const k in M.defines)_.push(k),_.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(x(_,M),y(_,M),_.push(s.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function x(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){const _=p[M.type];let k;if(_){const F=ei[_];k=er.clone(F.uniforms)}else k=M.uniforms;return k}function A(M,_){let k;for(let F=0,D=h.length;F<D;F++){const O=h[F];if(O.cacheKey===_){k=O,++k.usedTimes;break}}return k===void 0&&(k=new $1(s,_,M,a),h.push(k)),k}function S(M){if(--M.usedTimes===0){const _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function K1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function j1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Au(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(u,f,d,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function o(u,f,d,p,v,g){const m=r(u,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,p,v,g){const m=r(u,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||j1),n.length>1&&n.sort(f||Eu),i.length>1&&i.sort(f||Eu)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:c,finish:h,sort:l}}function Z1(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Au,s.set(n,[r])):i>=a.length?(r=new Au,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function J1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new nt};break;case"SpotLight":e={position:new P,direction:new P,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":e={color:new nt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Q1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let tx=0;function ex(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function nx(s){const t=new J1,e=Q1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,a=new he,r=new he;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,x=0,y=0,b=0,A=0,S=0,T=0;l.sort(ex);for(let M=0,_=l.length;M<_;M++){const k=l[M],F=k.color,D=k.intensity,O=k.distance,V=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=F.r*D,u+=F.g*D,f+=F.b*D;else if(k.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(k.sh.coefficients[$],D);T++}else if(k.isDirectionalLight){const $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Y=k.shadow,G=e.get(k);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=k.shadow.matrix,x++}n.directional[d]=$,d++}else if(k.isSpotLight){const $=t.get(k);$.position.setFromMatrixPosition(k.matrixWorld),$.color.copy(F).multiplyScalar(D),$.distance=O,$.coneCos=Math.cos(k.angle),$.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),$.decay=k.decay,n.spot[v]=$;const Y=k.shadow;if(k.map&&(n.spotLightMap[A]=k.map,A++,Y.updateMatrices(k),k.castShadow&&S++),n.spotLightMatrix[v]=Y.matrix,k.castShadow){const G=e.get(k);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=V,b++}v++}else if(k.isRectAreaLight){const $=t.get(k);$.color.copy(F).multiplyScalar(D),$.halfWidth.set(k.width*.5,0,0),$.halfHeight.set(0,k.height*.5,0),n.rectArea[g]=$,g++}else if(k.isPointLight){const $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),$.distance=k.distance,$.decay=k.decay,k.castShadow){const Y=k.shadow,G=e.get(k);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=k.shadow.matrix,y++}n.point[p]=$,p++}else if(k.isHemisphereLight){const $=t.get(k);$.skyColor.copy(k.color).multiplyScalar(D),$.groundColor.copy(k.groundColor).multiplyScalar(D),n.hemi[m]=$,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=T,n.version=tx++)}function c(l,h){let u=0,f=0,d=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const y=l[m];if(y.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),u++}else if(y.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const b=n.rectArea[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),r.identity(),a.copy(y.matrixWorld),a.premultiply(g),r.extractRotation(a),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),p++}else if(y.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function Cu(s){const t=new nx(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function ix(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Cu(s),t.set(i,[o])):a>=r.length?(o=new Cu(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class sx extends Qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=e0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ax extends Qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function lx(s,t,e){let n=new th;const i=new j,a=new j,r=new we,o=new sx({depthPacking:n0}),c=new ax,l={},h=e.maxTextureSize,u={[Ki]:hn,[hn]:Ki,[mn]:mn},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ve;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let m=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const M=s.getRenderTarget(),_=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Si),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const D=m!==yi&&this.type===yi,O=m===yi&&this.type!==yi;for(let V=0,$=S.length;V<$;V++){const Y=S[V],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ct=G.getFrameExtents();if(i.multiply(ct),a.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/ct.x),i.x=a.x*ct.x,G.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/ct.y),i.y=a.y*ct.y,G.mapSize.y=a.y)),G.map===null||D===!0||O===!0){const _t=this.type!==yi?{minFilter:Pn,magFilter:Pn}:{};G.map!==null&&G.map.dispose(),G.map=new Nn(i.x,i.y,_t),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const pt=G.getViewportCount();for(let _t=0;_t<pt;_t++){const Bt=G.getViewport(_t);r.set(a.x*Bt.x,a.y*Bt.y,a.x*Bt.z,a.y*Bt.w),F.viewport(r),G.updateMatrices(Y,_t),n=G.getFrustum(),b(T,C,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===yi&&x(G,C),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,_,k)};function x(S,T){const C=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Nn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,C,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,C,d,v,null)}function y(S,T,C,M){let _=null;const k=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)_=k;else if(_=C.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=_.uuid,D=T.uuid;let O=l[F];O===void 0&&(O={},l[F]=O);let V=O[D];V===void 0&&(V=_.clone(),O[D]=V,T.addEventListener("dispose",A)),_=V}if(_.visible=T.visible,_.wireframe=T.wireframe,M===yi?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const F=s.properties.get(_);F.light=C}return _}function b(S,T,C,M,_){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===yi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const D=t.update(S),O=S.material;if(Array.isArray(O)){const V=D.groups;for(let $=0,Y=V.length;$<Y;$++){const G=V[$],ct=O[G.materialIndex];if(ct&&ct.visible){const pt=y(S,ct,M,_);S.onBeforeShadow(s,S,T,C,D,pt,G),s.renderBufferDirect(C,null,D,pt,S,G),S.onAfterShadow(s,S,T,C,D,pt,G)}}}else if(O.visible){const V=y(S,O,M,_);S.onBeforeShadow(s,S,T,C,D,V,null),s.renderBufferDirect(C,null,D,V,S,null),S.onAfterShadow(s,S,T,C,D,V,null)}}const F=S.children;for(let D=0,O=F.length;D<O;D++)b(F[D],T,C,M,_)}function A(S){S.target.removeEventListener("dispose",A);for(const C in l){const M=l[C],_=S.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}const cx={[Yl]:Kl,[jl]:Ql,[Zl]:tc,[la]:Jl,[Kl]:Yl,[Ql]:jl,[tc]:Zl,[Jl]:la};function hx(s,t){function e(){let I=!1;const vt=new we;let W=null;const Z=new we(0,0,0,0);return{setMask:function(bt){W!==bt&&!I&&(s.colorMask(bt,bt,bt,bt),W=bt)},setLocked:function(bt){I=bt},setClear:function(bt,xt,Yt,Oe,an){an===!0&&(bt*=Oe,xt*=Oe,Yt*=Oe),vt.set(bt,xt,Yt,Oe),Z.equals(vt)===!1&&(s.clearColor(bt,xt,Yt,Oe),Z.copy(vt))},reset:function(){I=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let I=!1,vt=!1,W=null,Z=null,bt=null;return{setReversed:function(xt){if(vt!==xt){const Yt=t.get("EXT_clip_control");vt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const Oe=bt;bt=null,this.setClear(Oe)}vt=xt},getReversed:function(){return vt},setTest:function(xt){xt?ht(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(xt){W!==xt&&!I&&(s.depthMask(xt),W=xt)},setFunc:function(xt){if(vt&&(xt=cx[xt]),Z!==xt){switch(xt){case Yl:s.depthFunc(s.NEVER);break;case Kl:s.depthFunc(s.ALWAYS);break;case jl:s.depthFunc(s.LESS);break;case la:s.depthFunc(s.LEQUAL);break;case Zl:s.depthFunc(s.EQUAL);break;case Jl:s.depthFunc(s.GEQUAL);break;case Ql:s.depthFunc(s.GREATER);break;case tc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=xt}},setLocked:function(xt){I=xt},setClear:function(xt){bt!==xt&&(vt&&(xt=1-xt),s.clearDepth(xt),bt=xt)},reset:function(){I=!1,W=null,Z=null,bt=null,vt=!1}}}function i(){let I=!1,vt=null,W=null,Z=null,bt=null,xt=null,Yt=null,Oe=null,an=null;return{setTest:function(xe){I||(xe?ht(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(xe){vt!==xe&&!I&&(s.stencilMask(xe),vt=xe)},setFunc:function(xe,Fn,ui){(W!==xe||Z!==Fn||bt!==ui)&&(s.stencilFunc(xe,Fn,ui),W=xe,Z=Fn,bt=ui)},setOp:function(xe,Fn,ui){(xt!==xe||Yt!==Fn||Oe!==ui)&&(s.stencilOp(xe,Fn,ui),xt=xe,Yt=Fn,Oe=ui)},setLocked:function(xe){I=xe},setClear:function(xe){an!==xe&&(s.clearStencil(xe),an=xe)},reset:function(){I=!1,vt=null,W=null,Z=null,bt=null,xt=null,Yt=null,Oe=null,an=null}}}const a=new e,r=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,y=null,b=null,A=null,S=null,T=new nt(0,0,0),C=0,M=!1,_=null,k=null,F=null,D=null,O=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Y=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=Y>=2);let ct=null,pt={};const _t=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),ue=new we().fromArray(_t),K=new we().fromArray(Bt);function rt(I,vt,W,Z){const bt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(I,xt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<W;Yt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(vt+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return xt}const At={};At[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),r.setFunc(la),it(!1),St(Uh),ht(s.CULL_FACE),L(Si);function ht(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Ut(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Vt(I,vt){return u[I]!==vt?(s.bindFramebuffer(I,vt),u[I]=vt,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=vt),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function Ot(I,vt){let W=d,Z=!1;if(I){W=f.get(vt),W===void 0&&(W=[],f.set(vt,W));const bt=I.textures;if(W.length!==bt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Yt=bt.length;xt<Yt;xt++)W[xt]=s.COLOR_ATTACHMENT0+xt;W.length=bt.length,Z=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,Z=!0);Z&&s.drawBuffers(W)}function ce(I){return p!==I?(s.useProgram(I),p=I,!0):!1}const J={[fs]:s.FUNC_ADD,[Ip]:s.FUNC_SUBTRACT,[Up]:s.FUNC_REVERSE_SUBTRACT};J[Np]=s.MIN,J[Fp]=s.MAX;const at={[zp]:s.ZERO,[Op]:s.ONE,[Bp]:s.SRC_COLOR,[ql]:s.SRC_ALPHA,[qp]:s.SRC_ALPHA_SATURATE,[$p]:s.DST_COLOR,[Gp]:s.DST_ALPHA,[Hp]:s.ONE_MINUS_SRC_COLOR,[Xl]:s.ONE_MINUS_SRC_ALPHA,[Wp]:s.ONE_MINUS_DST_COLOR,[Vp]:s.ONE_MINUS_DST_ALPHA,[Xp]:s.CONSTANT_COLOR,[Yp]:s.ONE_MINUS_CONSTANT_COLOR,[Kp]:s.CONSTANT_ALPHA,[jp]:s.ONE_MINUS_CONSTANT_ALPHA};function L(I,vt,W,Z,bt,xt,Yt,Oe,an,xe){if(I===Si){v===!0&&(Ut(s.BLEND),v=!1);return}if(v===!1&&(ht(s.BLEND),v=!0),I!==Dp){if(I!==g||xe!==M){if((m!==fs||b!==fs)&&(s.blendEquation(s.FUNC_ADD),m=fs,b=fs),xe)switch(I){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tn:s.blendFunc(s.ONE,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,y=null,A=null,S=null,T.set(0,0,0),C=0,g=I,M=xe}return}bt=bt||vt,xt=xt||W,Yt=Yt||Z,(vt!==m||bt!==b)&&(s.blendEquationSeparate(J[vt],J[bt]),m=vt,b=bt),(W!==x||Z!==y||xt!==A||Yt!==S)&&(s.blendFuncSeparate(at[W],at[Z],at[xt],at[Yt]),x=W,y=Z,A=xt,S=Yt),(Oe.equals(T)===!1||an!==C)&&(s.blendColor(Oe.r,Oe.g,Oe.b,an),T.copy(Oe),C=an),g=I,M=!1}function Lt(I,vt){I.side===mn?Ut(s.CULL_FACE):ht(s.CULL_FACE);let W=I.side===hn;vt&&(W=!W),it(W),I.blending===xs&&I.transparent===!1?L(Si):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const Z=I.stencilWrite;o.setTest(Z),Z&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(I){_!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),_=I)}function St(I){I!==kp?(ht(s.CULL_FACE),I!==k&&(I===Uh?s.cullFace(s.BACK):I===Lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),k=I}function ut(I){I!==F&&($&&s.lineWidth(I),F=I)}function Ft(I,vt,W){I?(ht(s.POLYGON_OFFSET_FILL),(D!==vt||O!==W)&&(s.polygonOffset(vt,W),D=vt,O=W)):Ut(s.POLYGON_OFFSET_FILL)}function Mt(I){I?ht(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function R(I){I===void 0&&(I=s.TEXTURE0+V-1),ct!==I&&(s.activeTexture(I),ct=I)}function w(I,vt,W){W===void 0&&(ct===null?W=s.TEXTURE0+V-1:W=ct);let Z=pt[W];Z===void 0&&(Z={type:void 0,texture:void 0},pt[W]=Z),(Z.type!==I||Z.texture!==vt)&&(ct!==W&&(s.activeTexture(W),ct=W),s.bindTexture(I,vt||At[I]),Z.type=I,Z.texture=vt)}function z(){const I=pt[ct];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function zt(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ht(I){ue.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),ue.copy(I))}function Et(I){K.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),K.copy(I))}function re(I,vt){let W=l.get(vt);W===void 0&&(W=new WeakMap,l.set(vt,W));let Z=W.get(I);Z===void 0&&(Z=s.getUniformBlockIndex(vt,I.name),W.set(I,Z))}function Zt(I,vt){const Z=l.get(vt).get(I);c.get(vt)!==Z&&(s.uniformBlockBinding(vt,Z,I.__bindingPointIndex),c.set(vt,Z))}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,pt={},u={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,y=null,b=null,A=null,S=null,T=new nt(0,0,0),C=0,M=!1,_=null,k=null,F=null,D=null,O=null,ue.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ht,disable:Ut,bindFramebuffer:Vt,drawBuffers:Ot,useProgram:ce,setBlending:L,setMaterial:Lt,setFlipSided:it,setCullFace:St,setLineWidth:ut,setPolygonOffset:Ft,setScissorTest:Mt,activeTexture:R,bindTexture:w,unbindTexture:z,compressedTexImage2D:q,compressedTexImage3D:Q,texImage2D:Tt,texImage3D:zt,updateUBOMapping:re,uniformBlockBinding:Zt,texStorage2D:ee,texStorage3D:st,texSubImage2D:X,texSubImage3D:Ct,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:Ht,viewport:Et,reset:Se}}function Ru(s,t,e,n){const i=ux(n);switch(e){case Gd:return s*t;case $d:return s*t;case Wd:return s*t*2;case Kc:return s*t/i.components*i.byteLength;case jc:return s*t/i.components*i.byteLength;case qd:return s*t*2/i.components*i.byteLength;case Zc:return s*t*2/i.components*i.byteLength;case Vd:return s*t*3/i.components*i.byteLength;case Yn:return s*t*4/i.components*i.byteLength;case Jc:return s*t*4/i.components*i.byteLength;case so:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:case rc:return Math.max(s,16)*Math.max(t,8)/4;case ic:case ac:return Math.max(s,8)*Math.max(t,8)/2;case oc:case lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case lo:case Sc:case Tc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xd:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ac:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(s){switch(s){case Ci:case Od:return{byteLength:1,components:1};case Qa:case Bd:case oi:return{byteLength:2,components:1};case Xc:case Yc:return{byteLength:2,components:4};case _s:case qc:case ri:return{byteLength:4,components:1};case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function dx(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new j,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return d?new OffscreenCanvas(R,w):tr("canvas")}function v(R,w,z){let q=1;const Q=Mt(R);if((Q.width>z||Q.height>z)&&(q=z/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){const X=Math.floor(q*Q.width),Ct=Math.floor(q*Q.height);u===void 0&&(u=p(X,Ct));const gt=w?p(X,Ct):u;return gt.width=X,gt.height=Ct,gt.getContext("2d").drawImage(R,0,0,X,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+Ct+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){s.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(R,w,z,q,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=w;if(w===s.RED&&(z===s.FLOAT&&(X=s.R32F),z===s.HALF_FLOAT&&(X=s.R16F),z===s.UNSIGNED_BYTE&&(X=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.R8UI),z===s.UNSIGNED_SHORT&&(X=s.R16UI),z===s.UNSIGNED_INT&&(X=s.R32UI),z===s.BYTE&&(X=s.R8I),z===s.SHORT&&(X=s.R16I),z===s.INT&&(X=s.R32I)),w===s.RG&&(z===s.FLOAT&&(X=s.RG32F),z===s.HALF_FLOAT&&(X=s.RG16F),z===s.UNSIGNED_BYTE&&(X=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RG8UI),z===s.UNSIGNED_SHORT&&(X=s.RG16UI),z===s.UNSIGNED_INT&&(X=s.RG32UI),z===s.BYTE&&(X=s.RG8I),z===s.SHORT&&(X=s.RG16I),z===s.INT&&(X=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGB8UI),z===s.UNSIGNED_SHORT&&(X=s.RGB16UI),z===s.UNSIGNED_INT&&(X=s.RGB32UI),z===s.BYTE&&(X=s.RGB8I),z===s.SHORT&&(X=s.RGB16I),z===s.INT&&(X=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),z===s.UNSIGNED_INT&&(X=s.RGBA32UI),z===s.BYTE&&(X=s.RGBA8I),z===s.SHORT&&(X=s.RGBA16I),z===s.INT&&(X=s.RGBA32I)),w===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),w===s.RGBA){const Ct=Q?Po:le.getTransfer(q);z===s.FLOAT&&(X=s.RGBA32F),z===s.HALF_FLOAT&&(X=s.RGBA16F),z===s.UNSIGNED_BYTE&&(X=Ct===ye?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function b(R,w){let z;return R?w===null||w===_s||w===ua?z=s.DEPTH24_STENCIL8:w===ri?z=s.DEPTH32F_STENCIL8:w===Qa&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_s||w===ua?z=s.DEPTH_COMPONENT24:w===ri?z=s.DEPTH_COMPONENT32F:w===Qa&&(z=s.DEPTH_COMPONENT16),z}function A(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==Xn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){const w=R.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&h.delete(w)}function T(R){const w=R.target;w.removeEventListener("dispose",T),_(w)}function C(R){const w=n.get(R);if(w.__webglInit===void 0)return;const z=R.source,q=f.get(z);if(q){const Q=q[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(q).length===0&&f.delete(z)}n.remove(R)}function M(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const z=R.source,q=f.get(z);delete q[w.__cacheKey],r.memory.textures--}function _(R){const w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let Q=0;Q<w.__webglFramebuffer[q].length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[q][Q]);else s.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)s.deleteFramebuffer(w.__webglFramebuffer[q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const z=R.textures;for(let q=0,Q=z.length;q<Q;q++){const X=n.get(z[q]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(z[q])}n.remove(R)}let k=0;function F(){k=0}function D(){const R=k;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),k+=1,R}function O(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function V(R,w){const z=n.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,R,w);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}function $(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){K(z,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)}function Y(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){K(z,R,w);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)}function G(R,w){const z=n.get(R);if(R.version>0&&z.__version!==R.version){rt(z,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)}const ct={[Kn]:s.REPEAT,[ms]:s.CLAMP_TO_EDGE,[nc]:s.MIRRORED_REPEAT},pt={[Pn]:s.NEAREST,[t0]:s.NEAREST_MIPMAP_NEAREST,[mr]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[Vo]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},_t={[s0]:s.NEVER,[h0]:s.ALWAYS,[a0]:s.LESS,[Kd]:s.LEQUAL,[r0]:s.EQUAL,[c0]:s.GEQUAL,[o0]:s.GREATER,[l0]:s.NOTEQUAL};function Bt(R,w){if(w.type===ri&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Xn||w.magFilter===Vo||w.magFilter===mr||w.magFilter===Wi||w.minFilter===Xn||w.minFilter===Vo||w.minFilter===mr||w.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ct[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ct[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ct[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,pt[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,pt[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pn||w.minFilter!==mr&&w.minFilter!==Wi||w.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ue(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));const q=w.source;let Q=f.get(q);Q===void 0&&(Q={},f.set(q,Q));const X=O(w);if(X!==R.__cacheKey){Q[X]===void 0&&(Q[X]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,z=!0),Q[X].usedTimes++;const Ct=Q[R.__cacheKey];Ct!==void 0&&(Q[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&M(w)),R.__cacheKey=X,R.__webglTexture=Q[X].texture}return z}function K(R,w,z){let q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=s.TEXTURE_3D);const Q=ue(R,w),X=w.source;e.bindTexture(q,R.__webglTexture,s.TEXTURE0+z);const Ct=n.get(X);if(X.version!==Ct.__version||Q===!0){e.activeTexture(s.TEXTURE0+z);const gt=le.getPrimaries(le.workingColorSpace),wt=w.colorSpace===Vi?null:le.getPrimaries(w.colorSpace),ee=w.colorSpace===Vi||gt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let st=v(w.image,!1,i.maxTextureSize);st=Ft(w,st);const Tt=a.convert(w.format,w.colorSpace),zt=a.convert(w.type);let Ht=y(w.internalFormat,Tt,zt,w.colorSpace,w.isVideoTexture);Bt(q,w);let Et;const re=w.mipmaps,Zt=w.isVideoTexture!==!0,Se=Ct.__version===void 0||Q===!0,I=X.dataReady,vt=A(w,st);if(w.isDepthTexture)Ht=b(w.format===da,w.type),Se&&(Zt?e.texStorage2D(s.TEXTURE_2D,1,Ht,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Ht,st.width,st.height,0,Tt,zt,null));else if(w.isDataTexture)if(re.length>0){Zt&&Se&&e.texStorage2D(s.TEXTURE_2D,vt,Ht,re[0].width,re[0].height);for(let W=0,Z=re.length;W<Z;W++)Et=re[W],Zt?I&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Et.width,Et.height,Tt,zt,Et.data):e.texImage2D(s.TEXTURE_2D,W,Ht,Et.width,Et.height,0,Tt,zt,Et.data);w.generateMipmaps=!1}else Zt?(Se&&e.texStorage2D(s.TEXTURE_2D,vt,Ht,st.width,st.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,Tt,zt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,st.width,st.height,0,Tt,zt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Ht,re[0].width,re[0].height,st.depth);for(let W=0,Z=re.length;W<Z;W++)if(Et=re[W],w.format!==Yn)if(Tt!==null)if(Zt){if(I)if(w.layerUpdates.size>0){const bt=Ru(Et.width,Et.height,w.format,w.type);for(const xt of w.layerUpdates){const Yt=Et.data.subarray(xt*bt/Et.data.BYTES_PER_ELEMENT,(xt+1)*bt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,xt,Et.width,Et.height,1,Tt,Yt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,st.depth,Tt,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Ht,Et.width,Et.height,st.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Et.width,Et.height,st.depth,Tt,zt,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Ht,Et.width,Et.height,st.depth,0,Tt,zt,Et.data)}else{Zt&&Se&&e.texStorage2D(s.TEXTURE_2D,vt,Ht,re[0].width,re[0].height);for(let W=0,Z=re.length;W<Z;W++)Et=re[W],w.format!==Yn?Tt!==null?Zt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,Et.width,Et.height,Tt,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?I&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Et.width,Et.height,Tt,zt,Et.data):e.texImage2D(s.TEXTURE_2D,W,Ht,Et.width,Et.height,0,Tt,zt,Et.data)}else if(w.isDataArrayTexture)if(Zt){if(Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Ht,st.width,st.height,st.depth),I)if(w.layerUpdates.size>0){const W=Ru(st.width,st.height,w.format,w.type);for(const Z of w.layerUpdates){const bt=st.data.subarray(Z*W/st.data.BYTES_PER_ELEMENT,(Z+1)*W/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,st.width,st.height,1,Tt,zt,bt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Tt,zt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,st.width,st.height,st.depth,0,Tt,zt,st.data);else if(w.isData3DTexture)Zt?(Se&&e.texStorage3D(s.TEXTURE_3D,vt,Ht,st.width,st.height,st.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Tt,zt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,st.width,st.height,st.depth,0,Tt,zt,st.data);else if(w.isFramebufferTexture){if(Se)if(Zt)e.texStorage2D(s.TEXTURE_2D,vt,Ht,st.width,st.height);else{let W=st.width,Z=st.height;for(let bt=0;bt<vt;bt++)e.texImage2D(s.TEXTURE_2D,bt,Ht,W,Z,0,Tt,zt,null),W>>=1,Z>>=1}}else if(re.length>0){if(Zt&&Se){const W=Mt(re[0]);e.texStorage2D(s.TEXTURE_2D,vt,Ht,W.width,W.height)}for(let W=0,Z=re.length;W<Z;W++)Et=re[W],Zt?I&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Tt,zt,Et):e.texImage2D(s.TEXTURE_2D,W,Ht,Tt,zt,Et);w.generateMipmaps=!1}else if(Zt){if(Se){const W=Mt(st);e.texStorage2D(s.TEXTURE_2D,vt,Ht,W.width,W.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,zt,st)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Tt,zt,st);g(w)&&m(q),Ct.__version=X.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function rt(R,w,z){if(w.image.length!==6)return;const q=ue(R,w),Q=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const X=n.get(Q);if(Q.version!==X.__version||q===!0){e.activeTexture(s.TEXTURE0+z);const Ct=le.getPrimaries(le.workingColorSpace),gt=w.colorSpace===Vi?null:le.getPrimaries(w.colorSpace),wt=w.colorSpace===Vi||Ct===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ee=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let Z=0;Z<6;Z++)!ee&&!st?Tt[Z]=v(w.image[Z],!0,i.maxCubemapSize):Tt[Z]=st?w.image[Z].image:w.image[Z],Tt[Z]=Ft(w,Tt[Z]);const zt=Tt[0],Ht=a.convert(w.format,w.colorSpace),Et=a.convert(w.type),re=y(w.internalFormat,Ht,Et,w.colorSpace),Zt=w.isVideoTexture!==!0,Se=X.__version===void 0||q===!0,I=Q.dataReady;let vt=A(w,zt);Bt(s.TEXTURE_CUBE_MAP,w);let W;if(ee){Zt&&Se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,re,zt.width,zt.height);for(let Z=0;Z<6;Z++){W=Tt[Z].mipmaps;for(let bt=0;bt<W.length;bt++){const xt=W[bt];w.format!==Yn?Ht!==null?Zt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt,0,0,xt.width,xt.height,Ht,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt,re,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt,0,0,xt.width,xt.height,Ht,Et,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt,re,xt.width,xt.height,0,Ht,Et,xt.data)}}}else{if(W=w.mipmaps,Zt&&Se){W.length>0&&vt++;const Z=Mt(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,re,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(st){Zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Tt[Z].width,Tt[Z].height,Ht,Et,Tt[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,re,Tt[Z].width,Tt[Z].height,0,Ht,Et,Tt[Z].data);for(let bt=0;bt<W.length;bt++){const Yt=W[bt].image[Z].image;Zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt+1,0,0,Yt.width,Yt.height,Ht,Et,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt+1,re,Yt.width,Yt.height,0,Ht,Et,Yt.data)}}else{Zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ht,Et,Tt[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,re,Ht,Et,Tt[Z]);for(let bt=0;bt<W.length;bt++){const xt=W[bt];Zt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt+1,0,0,Ht,Et,xt.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,bt+1,re,Ht,Et,xt.image[Z])}}}g(w)&&m(s.TEXTURE_CUBE_MAP),X.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function At(R,w,z,q,Q,X){const Ct=a.convert(z.format,z.colorSpace),gt=a.convert(z.type),wt=y(z.internalFormat,Ct,gt,z.colorSpace),ee=n.get(w),st=n.get(z);if(st.__renderTarget=w,!ee.__hasExternalTextures){const Tt=Math.max(1,w.width>>X),zt=Math.max(1,w.height>>X);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,X,wt,Tt,zt,w.depth,0,Ct,gt,null):e.texImage2D(Q,X,wt,Tt,zt,0,Ct,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),St(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,Q,st.__webglTexture,0,it(w)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,Q,st.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(R,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){const q=w.depthTexture,Q=q&&q.isDepthTexture?q.type:null,X=b(w.stencilBuffer,Q),Ct=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=it(w);St(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,X,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,X,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,X,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,R)}else{const q=w.textures;for(let Q=0;Q<q.length;Q++){const X=q[Q],Ct=a.convert(X.format,X.colorSpace),gt=a.convert(X.type),wt=y(X.internalFormat,Ct,gt,X.colorSpace),ee=it(w);z&&St(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,wt,w.width,w.height):St(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,wt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,wt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const Q=q.__webglTexture,X=it(w);if(w.depthTexture.format===ea)St(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(w.depthTexture.format===da)St(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Vt(R){const w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=q}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ut(w.__webglFramebuffer,R)}else if(z){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=s.createRenderbuffer(),ht(w.__webglDepthbuffer[q],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ht(w.__webglDepthbuffer,R,!1);else{const q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ot(R,w,z){const q=n.get(R);w!==void 0&&At(q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Vt(R)}function ce(R){const w=R.texture,z=n.get(R),q=n.get(w);R.addEventListener("dispose",T);const Q=R.textures,X=R.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=w.version,r.memory.textures++),X){z.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[gt]=[];for(let wt=0;wt<w.mipmaps.length;wt++)z.__webglFramebuffer[gt][wt]=s.createFramebuffer()}else z.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let gt=0;gt<w.mipmaps.length;gt++)z.__webglFramebuffer[gt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let gt=0,wt=Q.length;gt<wt;gt++){const ee=n.get(Q[gt]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&St(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let gt=0;gt<Q.length;gt++){const wt=Q[gt];z.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[gt]);const ee=a.convert(wt.format,wt.colorSpace),st=a.convert(wt.type),Tt=y(wt.internalFormat,ee,st,wt.colorSpace,R.isXRRenderTarget===!0),zt=it(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Tt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,z.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,w);for(let gt=0;gt<6;gt++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)At(z.__webglFramebuffer[gt][wt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else At(z.__webglFramebuffer[gt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(w)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let gt=0,wt=Q.length;gt<wt;gt++){const ee=Q[gt],st=n.get(ee);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),Bt(s.TEXTURE_2D,ee),At(z.__webglFramebuffer,R,ee,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),g(ee)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),Bt(gt,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)At(z.__webglFramebuffer[wt],R,w,s.COLOR_ATTACHMENT0,gt,wt);else At(z.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,gt,0);g(w)&&m(gt),e.unbindTexture()}R.depthBuffer&&Vt(R)}function J(R){const w=R.textures;for(let z=0,q=w.length;z<q;z++){const Q=w[z];if(g(Q)){const X=x(R),Ct=n.get(Q).__webglTexture;e.bindTexture(X,Ct),m(X),e.unbindTexture()}}}const at=[],L=[];function Lt(R){if(R.samples>0){if(St(R)===!1){const w=R.textures,z=R.width,q=R.height;let Q=s.COLOR_BUFFER_BIT;const X=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(R),gt=w.length>1;if(gt)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);const ee=n.get(w[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,z,q,0,0,z,q,Q,s.NEAREST),c===!0&&(at.length=0,L.length=0,at.push(s.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(at.push(X),L.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);const ee=n.get(w[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function it(R){return Math.min(i.maxSamples,R.samples)}function St(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(R){const w=r.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ft(R,w){const z=R.colorSpace,q=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==xa&&z!==Vi&&(le.getTransfer(z)===ye?(q!==Yn||Q!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Mt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=$,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Ot,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=St}function fx(s,t){function e(n,i=Vi){let a;const r=le.getTransfer(i);if(n===Ci)return s.UNSIGNED_BYTE;if(n===Xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Od)return s.BYTE;if(n===Bd)return s.SHORT;if(n===Qa)return s.UNSIGNED_SHORT;if(n===qc)return s.INT;if(n===_s)return s.UNSIGNED_INT;if(n===ri)return s.FLOAT;if(n===oi)return s.HALF_FLOAT;if(n===Gd)return s.ALPHA;if(n===Vd)return s.RGB;if(n===Yn)return s.RGBA;if(n===$d)return s.LUMINANCE;if(n===Wd)return s.LUMINANCE_ALPHA;if(n===ea)return s.DEPTH_COMPONENT;if(n===da)return s.DEPTH_STENCIL;if(n===Kc)return s.RED;if(n===jc)return s.RED_INTEGER;if(n===qd)return s.RG;if(n===Zc)return s.RG_INTEGER;if(n===Jc)return s.RGBA_INTEGER;if(n===so||n===ao||n===ro||n===oo)if(r===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===so)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===so)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===ac||n===rc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ic)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===oc||n===lc)return r===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===cc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc||n===bc||n===_c||n===Mc||n===wc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===hc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return r===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===Sc||n===Tc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===lo)return r===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xd||n===Ec||n===Ac||n===Cc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===lo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ua?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class px extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class oe extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mx={type:"move"};class vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`;class xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new nn,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Le({vertexShader:gx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yx extends ya{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const v=new xx,g=e.getContextAttributes();let m=null,x=null;const y=[],b=[],A=new j;let S=null;const T=new cn;T.viewport=new we;const C=new cn;C.viewport=new we;const M=[T,C],_=new px;let k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=y[K];return rt===void 0&&(rt=new vl,y[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=y[K];return rt===void 0&&(rt=new vl,y[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=y[K];return rt===void 0&&(rt=new vl,y[K]=rt),rt.getHandSpace()};function D(K){const rt=b.indexOf(K.inputSource);if(rt===-1)return;const At=y[rt];At!==void 0&&(At.update(K.inputSource,K.frame,l||r),At.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",V);for(let K=0;K<y.length;K++){const rt=b[K];rt!==null&&(b[K]=null,y[K].disconnect(rt))}k=null,F=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,x=null,ue.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",O),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Nn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,At=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?da:ea,At=g.stencil?ua:_s);const Ut={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:a};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Ut),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Nn(f.textureWidth,f.textureHeight,{format:Yn,type:Ci,depthTexture:new lf(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(K){for(let rt=0;rt<K.removed.length;rt++){const At=K.removed[rt],ht=b.indexOf(At);ht>=0&&(b[ht]=null,y[ht].disconnect(At))}for(let rt=0;rt<K.added.length;rt++){const At=K.added[rt];let ht=b.indexOf(At);if(ht===-1){for(let Vt=0;Vt<y.length;Vt++)if(Vt>=b.length){b.push(At),ht=Vt;break}else if(b[Vt]===null){b[Vt]=At,ht=Vt;break}if(ht===-1)break}const Ut=y[ht];Ut&&Ut.connect(At)}}const $=new P,Y=new P;function G(K,rt,At){$.setFromMatrixPosition(rt.matrixWorld),Y.setFromMatrixPosition(At.matrixWorld);const ht=$.distanceTo(Y),Ut=rt.projectionMatrix.elements,Vt=At.projectionMatrix.elements,Ot=Ut[14]/(Ut[10]-1),ce=Ut[14]/(Ut[10]+1),J=(Ut[9]+1)/Ut[5],at=(Ut[9]-1)/Ut[5],L=(Ut[8]-1)/Ut[0],Lt=(Vt[8]+1)/Vt[0],it=Ot*L,St=Ot*Lt,ut=ht/(-L+Lt),Ft=ut*-L;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ft),K.translateZ(ut),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Mt=Ot+ut,R=ce+ut,w=it-Ft,z=St+(ht-Ft),q=J*ce/R*Mt,Q=at*ce/R*Mt;K.projectionMatrix.makePerspective(w,z,q,Q,Mt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ct(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let rt=K.near,At=K.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(At=v.depthFar)),_.near=C.near=T.near=rt,_.far=C.far=T.far=At,(k!==_.near||F!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),k=_.near,F=_.far),T.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,_.layers.mask=T.layers.mask|C.layers.mask;const ht=K.parent,Ut=_.cameras;ct(_,ht);for(let Vt=0;Vt<Ut.length;Vt++)ct(Ut[Vt],ht);Ut.length===2?G(_,T,C):_.projectionMatrix.copy(T.projectionMatrix),pt(K,_,ht)};function pt(K,rt,At){At===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(At.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Pc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let _t=null;function Bt(K,rt){if(h=rt.getViewerPose(l||r),p=rt,h!==null){const At=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ht=!1;At.length!==_.cameras.length&&(_.cameras.length=0,ht=!0);for(let Vt=0;Vt<At.length;Vt++){const Ot=At[Vt];let ce=null;if(d!==null)ce=d.getViewport(Ot);else{const at=u.getViewSubImage(f,Ot);ce=at.viewport,Vt===0&&(t.setRenderTargetTextures(x,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(x))}let J=M[Vt];J===void 0&&(J=new cn,J.layers.enable(Vt),J.viewport=new we,M[Vt]=J),J.matrix.fromArray(Ot.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ot.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ce.x,ce.y,ce.width,ce.height),Vt===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ht===!0&&_.cameras.push(J)}const Ut=i.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Vt=u.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&v.init(t,Vt,i.renderState)}}for(let At=0;At<y.length;At++){const ht=b[At],Ut=y[At];ht!==null&&Ut!==void 0&&Ut.update(ht,rt,l||r)}_t&&_t(K,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}const ue=new of;ue.setAnimationLoop(Bt),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}}const rs=new bn,bx=new he;function _x(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,sf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,y,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m)):m.isMeshStandardMaterial?(a(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,b=x.envMapRotation;y&&(g.envMap.value=y,rs.copy(b),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),g.envMapRotation.value.setFromMatrix4(bx.makeRotationFromEuler(rs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mx(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const b=y.program;n.uniformBlockBinding(x,b)}function l(x,y){let b=i[x.id];b===void 0&&(p(x),b=h(x),i[x.id]=b,x.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(x,A);const S=t.render.frame;a[x.id]!==S&&(f(x),a[x.id]=S)}function h(x){const y=u();x.__bindingPointIndex=y;const b=s.createBuffer(),A=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,b),b}function u(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=i[x.id],b=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,T=b.length;S<T;S++){const C=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,_=C.length;M<_;M++){const k=C[M];if(d(k,S,M,A)===!0){const F=k.__offset,D=Array.isArray(k.value)?k.value:[k.value];let O=0;for(let V=0;V<D.length;V++){const $=D[V],Y=v($);typeof $=="number"||typeof $=="boolean"?(k.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,F+O,k.__data)):$.isMatrix3?(k.__data[0]=$.elements[0],k.__data[1]=$.elements[1],k.__data[2]=$.elements[2],k.__data[3]=0,k.__data[4]=$.elements[3],k.__data[5]=$.elements[4],k.__data[6]=$.elements[5],k.__data[7]=0,k.__data[8]=$.elements[6],k.__data[9]=$.elements[7],k.__data[10]=$.elements[8],k.__data[11]=0):($.toArray(k.__data,O),O+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,y,b,A){const S=x.value,T=y+"_"+b;if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:A[T]=S.clone(),!0;{const C=A[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(x){const y=x.uniforms;let b=0;const A=16;for(let T=0,C=y.length;T<C;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,k=M.length;_<k;_++){const F=M[_],D=Array.isArray(F.value)?F.value:[F.value];for(let O=0,V=D.length;O<V;O++){const $=D[O],Y=v($),G=b%A,ct=G%Y.boundary,pt=G+ct;b+=ct,pt!==0&&A-pt<Y.storage&&(b+=A-pt),F.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=Y.storage}}}const S=b%A;return S>0&&(b+=A-S),x.__size=b,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const b=r.indexOf(y.__bindingPointIndex);r.splice(b,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete a[y.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},a={}}return{bind:c,update:l,dispose:m}}class ff{constructor(t={}){const{canvas:e=d0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=qi,this.toneMappingExposure=1;const b=this;let A=!1,S=0,T=0,C=null,M=-1,_=null;const k=new we,F=new we;let D=null;const O=new nt(0);let V=0,$=e.width,Y=e.height,G=1,ct=null,pt=null;const _t=new we(0,0,$,Y),Bt=new we(0,0,$,Y);let ue=!1;const K=new th;let rt=!1,At=!1;const ht=new he,Ut=new he,Vt=new P,Ot=new we,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function at(){return C===null?G:1}let L=n;function Lt(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wc}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){const U="webgl2";if(L=Lt(U,E),L===null)throw Lt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,St,ut,Ft,Mt,R,w,z,q,Q,X,Ct,gt,wt,ee,st,Tt,zt,Ht,Et,re,Zt,Se,I;function vt(){it=new Cv(L),it.init(),Zt=new fx(L,it),St=new Mv(L,it,t,Zt),ut=new hx(L,it),St.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ft=new kv(L),Mt=new K1,R=new dx(L,it,ut,Mt,St,Zt,Ft),w=new Sv(b),z=new Av(b),q=new z0(L),Se=new bv(L,q),Q=new Rv(L,q,Ft,Se),X=new Dv(L,Q,q,Ft),Ht=new Lv(L,St,R),st=new wv(Mt),Ct=new Y1(b,w,z,it,St,Se,st),gt=new _x(b,Mt),wt=new Z1,ee=new ix(it),zt=new yv(b,w,z,ut,X,d,c),Tt=new lx(b,X,St),I=new Mx(L,Ft,St,ut),Et=new _v(L,it,Ft),re=new Pv(L,it,Ft),Ft.programs=Ct.programs,b.capabilities=St,b.extensions=it,b.properties=Mt,b.renderLists=wt,b.shadowMap=Tt,b.state=ut,b.info=Ft}vt();const W=new yx(b,L);this.xr=W,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize($,Y,!1))},this.getSize=function(E){return E.set($,Y)},this.setSize=function(E,U,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,Y=U,e.width=Math.floor(E*G),e.height=Math.floor(U*G),B===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set($*G,Y*G).floor()},this.setDrawingBufferSize=function(E,U,B){$=E,Y=U,G=B,e.width=Math.floor(E*B),e.height=Math.floor(U*B),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,U,B,H){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,U,B,H),ut.viewport(k.copy(_t).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Bt)},this.setScissor=function(E,U,B,H){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,U,B,H),ut.scissor(F.copy(Bt).multiplyScalar(G).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){ut.setScissorTest(ue=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(E=!0,U=!0,B=!0){let H=0;if(E){let N=!1;if(C!==null){const ot=C.texture.format;N=ot===Jc||ot===Zc||ot===jc}if(N){const ot=C.texture.type,yt=ot===Ci||ot===_s||ot===Qa||ot===ua||ot===Xc||ot===Yc,Rt=zt.getClearColor(),Pt=zt.getClearAlpha(),$t=Rt.r,Kt=Rt.g,kt=Rt.b;yt?(p[0]=$t,p[1]=Kt,p[2]=kt,p[3]=Pt,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=$t,v[1]=Kt,v[2]=kt,v[3]=Pt,L.clearBufferiv(L.COLOR,0,v))}else H|=L.COLOR_BUFFER_BIT}U&&(H|=L.DEPTH_BUFFER_BIT),B&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),wt.dispose(),ee.dispose(),Mt.dispose(),w.dispose(),z.dispose(),X.dispose(),Se.dispose(),I.dispose(),Ct.dispose(),W.dispose(),W.removeEventListener("sessionstart",yh),W.removeEventListener("sessionend",bh),ts.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Ft.autoReset,U=Tt.enabled,B=Tt.autoUpdate,H=Tt.needsUpdate,N=Tt.type;vt(),Ft.autoReset=E,Tt.enabled=U,Tt.autoUpdate=B,Tt.needsUpdate=H,Tt.type=N}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Yt(E){const U=E.target;U.removeEventListener("dispose",Yt),Oe(U)}function Oe(E){an(E),Mt.remove(E)}function an(E){const U=Mt.get(E).programs;U!==void 0&&(U.forEach(function(B){Ct.releaseProgram(B)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,B,H,N,ot){U===null&&(U=ce);const yt=N.isMesh&&N.matrixWorld.determinant()<0,Rt=Xf(E,U,B,H,N);ut.setMaterial(H,yt);let Pt=B.index,$t=1;if(H.wireframe===!0){if(Pt=Q.getWireframeAttribute(B),Pt===void 0)return;$t=2}const Kt=B.drawRange,kt=B.attributes.position;let de=Kt.start*$t,Te=(Kt.start+Kt.count)*$t;ot!==null&&(de=Math.max(de,ot.start*$t),Te=Math.min(Te,(ot.start+ot.count)*$t)),Pt!==null?(de=Math.max(de,0),Te=Math.min(Te,Pt.count)):kt!=null&&(de=Math.max(de,0),Te=Math.min(Te,kt.count));const Ee=Te-de;if(Ee<0||Ee===1/0)return;Se.setup(N,H,Rt,B,Pt);let vn,me=Et;if(Pt!==null&&(vn=q.get(Pt),me=re,me.setIndex(vn)),N.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*at()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(N.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),ut.setLineWidth(Dt*at()),N.isLineSegments?me.setMode(L.LINES):N.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else N.isPoints?me.setMode(L.POINTS):N.isSprite&&me.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)me.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))me.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Dt=N._multiDrawStarts,di=N._multiDrawCounts,ge=N._multiDrawCount,zn=Pt?q.get(Pt).bytesPerElement:1,Ss=Mt.get(H).currentProgram.getUniforms();for(let _n=0;_n<ge;_n++)Ss.setValue(L,"_gl_DrawID",_n),me.render(Dt[_n]/zn,di[_n])}else if(N.isInstancedMesh)me.renderInstances(de,Ee,N.count);else if(B.isInstancedBufferGeometry){const Dt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,di=Math.min(B.instanceCount,Dt);me.renderInstances(de,Ee,di)}else me.render(de,Ee)};function xe(E,U,B){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,ur(E,U,B),E.side=Ki,E.needsUpdate=!0,ur(E,U,B),E.side=mn):ur(E,U,B)}this.compile=function(E,U,B=null){B===null&&(B=E),m=ee.get(B),m.init(U),y.push(m),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),E!==B&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const H=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ot=N.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){const Rt=ot[yt];xe(Rt,B,N),H.add(Rt)}else xe(ot,B,N),H.add(ot)}),y.pop(),m=null,H},this.compileAsync=function(E,U,B=null){const H=this.compile(E,U,B);return new Promise(N=>{function ot(){if(H.forEach(function(yt){Mt.get(yt).currentProgram.isReady()&&H.delete(yt)}),H.size===0){N(E);return}setTimeout(ot,10)}it.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Fn=null;function ui(E){Fn&&Fn(E)}function yh(){ts.stop()}function bh(){ts.start()}const ts=new of;ts.setAnimationLoop(ui),typeof self!="undefined"&&ts.setContext(self),this.setAnimationLoop=function(E){Fn=E,W.setAnimationLoop(E),E===null?ts.stop():ts.start()},W.addEventListener("sessionstart",yh),W.addEventListener("sessionend",bh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,U,C),m=ee.get(E,y.length),m.init(U),y.push(m),Ut.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(Ut),At=this.localClippingEnabled,rt=st.init(this.clippingPlanes,At),g=wt.get(E,x.length),g.init(),x.push(g),W.enabled===!0&&W.isPresenting===!0){const ot=b.xr.getDepthSensingMesh();ot!==null&&Uo(ot,U,-1/0,b.sortObjects)}Uo(E,U,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(ct,pt),J=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,J&&zt.addToRenderList(g,E),this.info.render.frame++,rt===!0&&st.beginShadows();const B=m.state.shadowsArray;Tt.render(B,E,U),rt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,N=g.transmissive;if(m.setupLights(),U.isArrayCamera){const ot=U.cameras;if(N.length>0)for(let yt=0,Rt=ot.length;yt<Rt;yt++){const Pt=ot[yt];Mh(H,N,E,Pt)}J&&zt.render(E);for(let yt=0,Rt=ot.length;yt<Rt;yt++){const Pt=ot[yt];_h(g,E,Pt,Pt.viewport)}}else N.length>0&&Mh(H,N,E,U),J&&zt.render(E),_h(g,E,U);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(b,E,U),Se.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(m=y[y.length-1],rt===!0&&st.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Uo(E,U,B,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){H&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ut);const yt=X.update(E),Rt=E.material;Rt.visible&&g.push(E,yt,Rt,B,Ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const yt=X.update(E),Rt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(Ut)),Array.isArray(Rt)){const Pt=yt.groups;for(let $t=0,Kt=Pt.length;$t<Kt;$t++){const kt=Pt[$t],de=Rt[kt.materialIndex];de&&de.visible&&g.push(E,yt,de,B,Ot.z,kt)}}else Rt.visible&&g.push(E,yt,Rt,B,Ot.z,null)}}const ot=E.children;for(let yt=0,Rt=ot.length;yt<Rt;yt++)Uo(ot[yt],U,B,H)}function _h(E,U,B,H){const N=E.opaque,ot=E.transmissive,yt=E.transparent;m.setupLightsView(B),rt===!0&&st.setGlobalState(b.clippingPlanes,B),H&&ut.viewport(k.copy(H)),N.length>0&&hr(N,U,B),ot.length>0&&hr(ot,U,B),yt.length>0&&hr(yt,U,B),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Mh(E,U,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new Nn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?oi:Ci,minFilter:Wi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ot=m.state.transmissionRenderTarget[H.id],yt=H.viewport||k;ot.setSize(yt.z,yt.w);const Rt=b.getRenderTarget();b.setRenderTarget(ot),b.getClearColor(O),V=b.getClearAlpha(),V<1&&b.setClearColor(16777215,.5),b.clear(),J&&zt.render(B);const Pt=b.toneMapping;b.toneMapping=qi;const $t=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),rt===!0&&st.setGlobalState(b.clippingPlanes,H),hr(E,B,H),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),it.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let kt=0,de=U.length;kt<de;kt++){const Te=U[kt],Ee=Te.object,vn=Te.geometry,me=Te.material,Dt=Te.group;if(me.side===mn&&Ee.layers.test(H.layers)){const di=me.side;me.side=hn,me.needsUpdate=!0,wh(Ee,B,H,vn,me,Dt),me.side=di,me.needsUpdate=!0,Kt=!0}}Kt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}b.setRenderTarget(Rt),b.setClearColor(O,V),$t!==void 0&&(H.viewport=$t),b.toneMapping=Pt}function hr(E,U,B){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ot=E.length;N<ot;N++){const yt=E[N],Rt=yt.object,Pt=yt.geometry,$t=H===null?yt.material:H,Kt=yt.group;Rt.layers.test(B.layers)&&wh(Rt,U,B,Pt,$t,Kt)}}function wh(E,U,B,H,N,ot){E.onBeforeRender(b,U,B,H,N,ot),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(b,U,B,H,E,ot),N.transparent===!0&&N.side===mn&&N.forceSinglePass===!1?(N.side=hn,N.needsUpdate=!0,b.renderBufferDirect(B,U,H,N,E,ot),N.side=Ki,N.needsUpdate=!0,b.renderBufferDirect(B,U,H,N,E,ot),N.side=mn):b.renderBufferDirect(B,U,H,N,E,ot),E.onAfterRender(b,U,B,H,N,ot)}function ur(E,U,B){U.isScene!==!0&&(U=ce);const H=Mt.get(E),N=m.state.lights,ot=m.state.shadowsArray,yt=N.state.version,Rt=Ct.getParameters(E,N.state,ot,U,B),Pt=Ct.getProgramCacheKey(Rt);let $t=H.programs;H.environment=E.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(E.isMeshStandardMaterial?z:w).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",Yt),$t=new Map,H.programs=$t);let Kt=$t.get(Pt);if(Kt!==void 0){if(H.currentProgram===Kt&&H.lightsStateVersion===yt)return Th(E,Rt),Kt}else Rt.uniforms=Ct.getUniforms(E),E.onBeforeCompile(Rt,b),Kt=Ct.acquireProgram(Rt,Pt),$t.set(Pt,Kt),H.uniforms=Rt.uniforms;const kt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=st.uniform),Th(E,Rt),H.needsLights=Kf(E),H.lightsStateVersion=yt,H.needsLights&&(kt.ambientLightColor.value=N.state.ambient,kt.lightProbe.value=N.state.probe,kt.directionalLights.value=N.state.directional,kt.directionalLightShadows.value=N.state.directionalShadow,kt.spotLights.value=N.state.spot,kt.spotLightShadows.value=N.state.spotShadow,kt.rectAreaLights.value=N.state.rectArea,kt.ltc_1.value=N.state.rectAreaLTC1,kt.ltc_2.value=N.state.rectAreaLTC2,kt.pointLights.value=N.state.point,kt.pointLightShadows.value=N.state.pointShadow,kt.hemisphereLights.value=N.state.hemi,kt.directionalShadowMap.value=N.state.directionalShadowMap,kt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,kt.spotShadowMap.value=N.state.spotShadowMap,kt.spotLightMatrix.value=N.state.spotLightMatrix,kt.spotLightMap.value=N.state.spotLightMap,kt.pointShadowMap.value=N.state.pointShadowMap,kt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Kt,H.uniformsList=null,Kt}function Sh(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=ho.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Th(E,U){const B=Mt.get(E);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Xf(E,U,B,H,N){U.isScene!==!0&&(U=ce),R.resetTextureUnits();const ot=U.fog,yt=H.isMeshStandardMaterial?U.environment:null,Rt=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xa,Pt=(H.isMeshStandardMaterial?z:w).get(H.envMap||yt),$t=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Kt=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),kt=!!B.morphAttributes.position,de=!!B.morphAttributes.normal,Te=!!B.morphAttributes.color;let Ee=qi;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ee=b.toneMapping);const vn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,me=vn!==void 0?vn.length:0,Dt=Mt.get(H),di=m.state.lights;if(rt===!0&&(At===!0||E!==_)){const kn=E===_&&H.id===M;st.setState(H,E,kn)}let ge=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==di.state.version||Dt.outputColorSpace!==Rt||N.isBatchedMesh&&Dt.batching===!1||!N.isBatchedMesh&&Dt.batching===!0||N.isBatchedMesh&&Dt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Dt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Dt.instancing===!1||!N.isInstancedMesh&&Dt.instancing===!0||N.isSkinnedMesh&&Dt.skinning===!1||!N.isSkinnedMesh&&Dt.skinning===!0||N.isInstancedMesh&&Dt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Dt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Dt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Dt.instancingMorph===!1&&N.morphTexture!==null||Dt.envMap!==Pt||H.fog===!0&&Dt.fog!==ot||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==st.numPlanes||Dt.numIntersection!==st.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==Kt||Dt.morphTargets!==kt||Dt.morphNormals!==de||Dt.morphColors!==Te||Dt.toneMapping!==Ee||Dt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Dt.__version=H.version);let zn=Dt.currentProgram;ge===!0&&(zn=ur(H,U,N));let Ss=!1,_n=!1,Ma=!1;const Ae=zn.getUniforms(),jn=Dt.uniforms;if(ut.useProgram(zn.program)&&(Ss=!0,_n=!0,Ma=!0),H.id!==M&&(M=H.id,_n=!0),Ss||_!==E){ut.buffers.depth.getReversed()?(ht.copy(E.projectionMatrix),p0(ht),m0(ht),Ae.setValue(L,"projectionMatrix",ht)):Ae.setValue(L,"projectionMatrix",E.projectionMatrix),Ae.setValue(L,"viewMatrix",E.matrixWorldInverse);const Pi=Ae.map.cameraPosition;Pi!==void 0&&Pi.setValue(L,Vt.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,_n=!0,Ma=!0)}if(N.isSkinnedMesh){Ae.setOptional(L,N,"bindMatrix"),Ae.setOptional(L,N,"bindMatrixInverse");const kn=N.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Ae.setValue(L,"boneTexture",kn.boneTexture,R))}N.isBatchedMesh&&(Ae.setOptional(L,N,"batchingTexture"),Ae.setValue(L,"batchingTexture",N._matricesTexture,R),Ae.setOptional(L,N,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",N._indirectTexture,R),Ae.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",N._colorsTexture,R));const wa=B.morphAttributes;if((wa.position!==void 0||wa.normal!==void 0||wa.color!==void 0)&&Ht.update(N,B,zn),(_n||Dt.receiveShadow!==N.receiveShadow)&&(Dt.receiveShadow=N.receiveShadow,Ae.setValue(L,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(jn.envMap.value=Pt,jn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(jn.envMapIntensity.value=U.environmentIntensity),_n&&(Ae.setValue(L,"toneMappingExposure",b.toneMappingExposure),Dt.needsLights&&Yf(jn,Ma),ot&&H.fog===!0&&gt.refreshFogUniforms(jn,ot),gt.refreshMaterialUniforms(jn,H,G,Y,m.state.transmissionRenderTarget[E.id]),ho.upload(L,Sh(Dt),jn,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ho.upload(L,Sh(Dt),jn,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(L,"center",N.center),Ae.setValue(L,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(L,"normalMatrix",N.normalMatrix),Ae.setValue(L,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const kn=H.uniformsGroups;for(let Pi=0,ki=kn.length;Pi<ki;Pi++){const Eh=kn[Pi];I.update(Eh,zn),I.bind(Eh,zn)}}return zn}function Yf(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Kf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,U,B){Mt.get(E.texture).__webglTexture=U,Mt.get(E.depthTexture).__webglTexture=B;const H=Mt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const B=Mt.get(E);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,B=0){C=E,S=U,T=B;let H=!0,N=null,ot=!1,yt=!1;if(E){const Pt=Mt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Pt.__hasExternalTextures)R.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const kt=E.depthTexture;if(Pt.__boundDepthTexture!==kt){if(kt!==null&&Mt.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(yt=!0);const Kt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Kt[U])?N=Kt[U][B]:N=Kt[U],ot=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Kt)?N=Kt[B]:N=Kt,k.copy(E.viewport),F.copy(E.scissor),D=E.scissorTest}else k.copy(_t).multiplyScalar(G).floor(),F.copy(Bt).multiplyScalar(G).floor(),D=ue;if(ut.bindFramebuffer(L.FRAMEBUFFER,N)&&H&&ut.drawBuffers(E,N),ut.viewport(k),ut.scissor(F),ut.setScissorTest(D),ot){const Pt=Mt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pt.__webglTexture,B)}else if(yt){const Pt=Mt.get(E.texture),$t=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.__webglTexture,B||0,$t)}M=-1},this.readRenderTargetPixels=function(E,U,B,H,N,ot,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){ut.bindFramebuffer(L.FRAMEBUFFER,Rt);try{const Pt=E.texture,$t=Pt.format,Kt=Pt.type;if(!St.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&B>=0&&B<=E.height-N&&L.readPixels(U,B,H,N,Zt.convert($t),Zt.convert(Kt),ot)}finally{const Pt=C!==null?Mt.get(C).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,U,B,H,N,ot,yt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){const Pt=E.texture,$t=Pt.format,Kt=Pt.type;if(!St.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-H&&B>=0&&B<=E.height-N){ut.bindFramebuffer(L.FRAMEBUFFER,Rt);const kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),L.readPixels(U,B,H,N,Zt.convert($t),Zt.convert(Kt),0);const de=C!==null?Mt.get(C).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,de);const Te=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await f0(L,Te,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(kt),L.deleteSync(Te),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,B=0){E.isTexture!==!0&&(Ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-B),N=Math.floor(E.image.width*H),ot=Math.floor(E.image.height*H),yt=U!==null?U.x:0,Rt=U!==null?U.y:0;R.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,B,0,0,yt,Rt,N,ot),ut.unbindTexture()},this.copyTextureToTexture=function(E,U,B=null,H=null,N=0){E.isTexture!==!0&&(Ga("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,B=null);let ot,yt,Rt,Pt,$t,Kt,kt,de,Te;const Ee=E.isCompressedTexture?E.mipmaps[N]:E.image;B!==null?(ot=B.max.x-B.min.x,yt=B.max.y-B.min.y,Rt=B.isBox3?B.max.z-B.min.z:1,Pt=B.min.x,$t=B.min.y,Kt=B.isBox3?B.min.z:0):(ot=Ee.width,yt=Ee.height,Rt=Ee.depth||1,Pt=0,$t=0,Kt=0),H!==null?(kt=H.x,de=H.y,Te=H.z):(kt=0,de=0,Te=0);const vn=Zt.convert(U.format),me=Zt.convert(U.type);let Dt;U.isData3DTexture?(R.setTexture3D(U,0),Dt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Dt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const di=L.getParameter(L.UNPACK_ROW_LENGTH),ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),zn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ss=L.getParameter(L.UNPACK_SKIP_ROWS),_n=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);const Ma=E.isDataArrayTexture||E.isData3DTexture,Ae=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const jn=Mt.get(E),wa=Mt.get(U),kn=Mt.get(jn.__renderTarget),Pi=Mt.get(wa.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,kn.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let ki=0;ki<Rt;ki++)Ma&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,N,Kt+ki),E.isDepthTexture?(Ae&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(U).__webglTexture,N,Te+ki),L.blitFramebuffer(Pt,$t,ot,yt,kt,de,ot,yt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ae?L.copyTexSubImage3D(Dt,N,kt,de,Te+ki,Pt,$t,ot,yt):L.copyTexSubImage2D(Dt,N,kt,de,Te+ki,Pt,$t,ot,yt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ae?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Dt,N,kt,de,Te,ot,yt,Rt,vn,me,Ee.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,N,kt,de,Te,ot,yt,Rt,vn,Ee.data):L.texSubImage3D(Dt,N,kt,de,Te,ot,yt,Rt,vn,me,Ee):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,N,kt,de,ot,yt,vn,me,Ee.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,N,kt,de,Ee.width,Ee.height,vn,Ee.data):L.texSubImage2D(L.TEXTURE_2D,N,kt,de,ot,yt,vn,me,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,di),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ss),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_n),N===0&&U.generateMipmaps&&L.generateMipmap(Dt),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,U,B=null,H=null,N=0){return E.isTexture!==!0&&(Ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,B,H,N)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,ut.reset(),Se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class ih{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(t),this.density=e}clone(){return new ih(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ia extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rc,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new P;class go{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),i=Me(i,this.array),a=Me(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new go(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ir extends Qi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bs;const Pa=new P,Hs=new P,Gs=new P,Vs=new j,ka=new j,pf=new he,Nr=new P,La=new P,Fr=new P,Pu=new j,xl=new j,ku=new j;class vo extends Re{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wx(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new go(n,3,0,!1)),Bs.setAttribute("uv",new go(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new j(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;zr(Nr.set(-.5,-.5,0),Gs,r,Hs,i,a),zr(La.set(.5,-.5,0),Gs,r,Hs,i,a),zr(Fr.set(.5,.5,0),Gs,r,Hs,i,a),Pu.set(0,0),xl.set(1,0),ku.set(1,1);let o=t.ray.intersectTriangle(Nr,La,Fr,!1,Pa);if(o===null&&(zr(La.set(-.5,.5,0),Gs,r,Hs,i,a),xl.set(0,1),o=t.ray.intersectTriangle(Nr,Fr,La,!1,Pa),o===null))return;const c=t.ray.origin.distanceTo(Pa);c<t.near||c>t.far||e.push({distance:c,point:Pa.clone(),uv:En.getInterpolation(Pa,Nr,La,Fr,Pu,xl,ku,new j),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function zr(s,t,e,n,i,a){Vs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ka.x=a*Vs.x-i*Vs.y,ka.y=i*Vs.x+a*Vs.y):ka.copy(Vs),s.copy(t),s.x+=ka.x,s.y+=ka.y,s.applyMatrix4(pf)}class Sx extends nn{constructor(t=null,e=1,n=1,i,a,r,o,c,l=Pn,h=Pn,u,f){super(null,r,o,c,l,h,i,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lu extends be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $s=new he,Du=new he,Or=[],Iu=new Ji,Tx=new he,Da=new dt,Ia=new ws;class Lc extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Iu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Ia.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),t.ray.intersectsSphere(Ia)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,$s),Du.multiplyMatrices(n,$s),Da.matrixWorld=Du,Da.raycast(t,Or);for(let r=0,o=Or.length;r<o;r++){const c=Or[r];c.instanceId=a,c.object=this,e.push(c)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sx(new Float32Array(i*this.count),i,this.count,Kc,ri));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=i*t;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mf extends Qi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xo=new P,yo=new P,Uu=new he,Ua=new Qc,Br=new ws,yl=new P,Nu=new P;class Ex extends Re{constructor(t=new ve,e=new mf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)xo.fromBufferAttribute(e,i-1),yo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xo.distanceTo(yo);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(i),Br.radius+=a,t.ray.intersectsSphere(Br)===!1)return;Uu.copy(i).invert(),Ua.copy(t.ray).applyMatrix4(Uu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=d,g=p-1;v<g;v+=l){const m=h.getX(v),x=h.getX(v+1),y=Hr(this,t,Ua,c,m,x);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(d),m=Hr(this,t,Ua,c,v,g);m&&e.push(m)}}else{const d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let v=d,g=p-1;v<g;v+=l){const m=Hr(this,t,Ua,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=Hr(this,t,Ua,c,p-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Hr(s,t,e,n,i,a){const r=s.geometry.attributes.position;if(xo.fromBufferAttribute(r,i),yo.fromBufferAttribute(r,a),e.distanceSqToSegment(xo,yo,yl,Nu)>n)return;yl.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(yl);if(!(c<t.near||c>t.far))return{distance:c,point:Nu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Fu=new P,zu=new P;class gf extends Ex{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)Fu.fromBufferAttribute(e,i),zu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fu.distanceTo(zu);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vf extends Qi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ou=new he,Dc=new Qc,Gr=new ws,Vr=new P;class sh extends Re{constructor(t=new ve,e=new vf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=a,t.ray.intersectsSphere(Gr)===!1)return;Ou.copy(i).invert(),Dc.copy(t.ray).applyMatrix4(Ou);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);Vr.fromBufferAttribute(u,g),Bu(Vr,g,c,i,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=f,v=d;p<v;p++)Vr.fromBufferAttribute(u,p),Bu(Vr,p,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Bu(s,t,e,n,i,a,r){const o=Dc.distanceSqToPoint(s);if(o<e){const c=new P;Dc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class pa extends nn{constructor(t,e,n,i,a,r,o,c,l){super(t,e,n,i,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(a-1);const h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),c=e||(r.isVector2?new j:new P);return c.copy(o).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],a=[],r=[],o=new P,c=new he;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new P)}a[0]=new P,r[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qe(i[d-1].dot(i[d]),-1,1));a[d].applyMatrix4(c.makeRotationAxis(o,p))}r[d].crossVectors(i[d],a[d])}if(e===!0){let d=Math.acos(Qe(a[0].dot(a[t]),-1,1));d/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let p=1;p<=t;p++)a[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ah extends hi{constructor(t=0,e=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new j){const n=e,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+t*a;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ax extends ah{constructor(t,e,n,i,a,r){super(t,e,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function rh(){let s=0,t=0,e=0,n=0;function i(a,r,o,c){s=a,t=o,e=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){i(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,h,u){let f=(r-a)/l-(o-a)/(l+h)+(o-r)/h,d=(o-r)/h-(c-r)/(h+u)+(c-o)/u;f*=h,d*=h,i(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+n*o}}}const $r=new P,bl=new rh,_l=new rh,Ml=new rh;class xf extends hi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,a=i.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%a]:($r.subVectors(i[0],i[1]).add(i[0]),l=$r);const u=i[o%a],f=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:($r.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),bl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,v,g),_l.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,v,g),Ml.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),_l.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ml.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(bl.calc(c),_l.calc(c),Ml.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hu(s,t,e,n,i){const a=(n-t)*.5,r=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+a+r)*c+(-3*e+3*n-2*a-r)*o+a*s+e}function Cx(s,t){const e=1-s;return e*e*t}function Rx(s,t){return 2*(1-s)*s*t}function Px(s,t){return s*s*t}function qa(s,t,e,n){return Cx(s,t)+Rx(s,e)+Px(s,n)}function kx(s,t){const e=1-s;return e*e*e*t}function Lx(s,t){const e=1-s;return 3*e*e*s*t}function Dx(s,t){return 3*(1-s)*s*s*t}function Ix(s,t){return s*s*s*t}function Xa(s,t,e,n,i){return kx(s,t)+Lx(s,e)+Dx(s,n)+Ix(s,i)}class yf extends hi{constructor(t=new j,e=new j,n=new j,i=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new j){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Xa(t,i.x,a.x,r.x,o.x),Xa(t,i.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ux extends hi{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Xa(t,i.x,a.x,r.x,o.x),Xa(t,i.y,a.y,r.y,o.y),Xa(t,i.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bf extends hi{constructor(t=new j,e=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new j){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nx extends hi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends hi{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(qa(t,i.x,a.x,r.x),qa(t,i.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mf extends hi{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,a=this.v1,r=this.v2;return n.set(qa(t,i.x,a.x,r.x),qa(t,i.y,a.y,r.y),qa(t,i.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wf extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new j){const n=e,i=this.points,a=(i.length-1)*t,r=Math.floor(a),o=a-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Hu(o,c.x,l.x,h.x,u.x),Hu(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new j().fromArray(i))}return this}}var bo=Object.freeze({__proto__:null,ArcCurve:Ax,CatmullRomCurve3:xf,CubicBezierCurve:yf,CubicBezierCurve3:Ux,EllipseCurve:ah,LineCurve:bf,LineCurve3:Nx,QuadraticBezierCurve:_f,QuadraticBezierCurve3:Mf,SplineCurve:wf});class Fx extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const r=i[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const r=a[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new bo[i.type]().fromJSON(i))}return this}}class _o extends Fx{constructor(t){super(),this.type="Path",this.currentPoint=new j,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bf(this.currentPoint.clone(),new j(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const a=new _f(this.currentPoint.clone(),new j(t,e),new j(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,a,r){const o=new yf(this.currentPoint.clone(),new j(t,e),new j(n,i),new j(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,a,r){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,a,r),this}absarc(t,e,n,i,a,r){return this.absellipse(t,e,n,n,i,a,r),this}ellipse(t,e,n,i,a,r,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,a,r,o,c),this}absellipse(t,e,n,i,a,r,o,c){const l=new ah(t,e,n,i,a,r,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class oh extends ve{constructor(t=[new j(0,-.5),new j(.5,0),new j(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Qe(i,0,Math.PI*2);const a=[],r=[],o=[],c=[],l=[],h=1/e,u=new P,f=new j,d=new P,p=new P,v=new P;let g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=e;x++){const y=n+x*h*i,b=Math.sin(y),A=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*A,r.push(u.x,u.y,u.z),f.x=x/e,f.y=S/(t.length-1),o.push(f.x,f.y);const T=c[3*S+0]*b,C=c[3*S+1],M=c[3*S+0]*A;l.push(T,C,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const b=y+x*t.length,A=b,S=b+t.length,T=b+t.length+1,C=b+1;a.push(A,S,C),a.push(T,C,S)}this.setIndex(a),this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oh(t.points,t.segments,t.phiStart,t.phiLength)}}class An extends oh{constructor(t=1,e=1,n=4,i=8){const a=new _o;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new An(t.radius,t.length,t.capSegments,t.radialSegments)}}class Lo extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new P,h=new j;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qt extends ve{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),a=Math.floor(a);const h=[],u=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){const b=new P,A=new P;let S=0;const T=(e-t)/n;for(let C=0;C<=a;C++){const M=[],_=C/a,k=_*(e-t)+t;for(let F=0;F<=i;F++){const D=F/i,O=D*c+o,V=Math.sin(O),$=Math.cos(O);A.x=k*V,A.y=-_*n+g,A.z=k*$,u.push(A.x,A.y,A.z),b.set(V,T,$).normalize(),f.push(b.x,b.y,b.z),d.push(D,1-_),M.push(p++)}v.push(M)}for(let C=0;C<i;C++)for(let M=0;M<a;M++){const _=v[M][C],k=v[M+1][C],F=v[M+1][C+1],D=v[M][C+1];(t>0||M!==0)&&(h.push(_,k,D),S+=3),(e>0||M!==a-1)&&(h.push(k,F,D),S+=3)}l.addGroup(m,S,0),m+=S}function y(b){const A=p,S=new j,T=new P;let C=0;const M=b===!0?t:e,_=b===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),p++;const k=p;for(let F=0;F<=i;F++){const O=F/i*c+o,V=Math.cos(O),$=Math.sin(O);T.x=M*$,T.y=g*_,T.z=M*V,u.push(T.x,T.y,T.z),f.push(0,_,0),S.x=V*.5+.5,S.y=$*.5*_+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){const D=A+F,O=k+F;b===!0?h.push(O,O+1,D):h.push(O+1,O,D),C+=3}l.addGroup(m,C,b===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class si extends Qt{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new si(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cr extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],r=[];o(i),l(n),h(),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(a.slice(),3)),this.setAttribute("uv",new Wt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new P,b=new P,A=new P;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],b),d(e[S+2],A),c(y,b,A,x)}function c(x,y,b,A){const S=A+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const M=x.clone().lerp(b,C/S),_=y.clone().lerp(b,C/S),k=S-C;for(let F=0;F<=k;F++)F===0&&C===S?T[C][F]=M:T[C][F]=M.clone().lerp(_,F/k)}for(let C=0;C<S;C++)for(let M=0;M<2*(S-C)-1;M++){const _=Math.floor(M/2);M%2===0?(f(T[C][_+1]),f(T[C+1][_]),f(T[C][_])):(f(T[C][_+1]),f(T[C+1][_+1]),f(T[C+1][_]))}}function l(x){const y=new P;for(let b=0;b<a.length;b+=3)y.x=a[b+0],y.y=a[b+1],y.z=a[b+2],y.normalize().multiplyScalar(x),a[b+0]=y.x,a[b+1]=y.y,a[b+2]=y.z}function h(){const x=new P;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const b=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;r.push(b,1-A)}p(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],b=r[x+2],A=r[x+4],S=Math.max(y,b,A),T=Math.min(y,b,A);S>.9&&T<.1&&(y<.2&&(r[x+0]+=1),b<.2&&(r[x+2]+=1),A<.2&&(r[x+4]+=1))}}function f(x){a.push(x.x,x.y,x.z)}function d(x,y){const b=x*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function p(){const x=new P,y=new P,b=new P,A=new P,S=new j,T=new j,C=new j;for(let M=0,_=0;M<a.length;M+=9,_+=6){x.set(a[M+0],a[M+1],a[M+2]),y.set(a[M+3],a[M+4],a[M+5]),b.set(a[M+6],a[M+7],a[M+8]),S.set(r[_+0],r[_+1]),T.set(r[_+2],r[_+3]),C.set(r[_+4],r[_+5]),A.copy(x).add(y).add(b).divideScalar(3);const k=g(A);v(S,_+0,x,k),v(T,_+2,y,k),v(C,_+4,b,k)}}function v(x,y,b,A){A<0&&x.x===1&&(r[y]=x.x-1),b.x===0&&b.z===0&&(r[y]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.vertices,t.indices,t.radius,t.details)}}class lh extends cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lh(t.radius,t.detail)}}const Wr=new P,qr=new P,wl=new P,Xr=new En;class zx extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),a=Math.cos(co*e),r=t.getIndex(),o=t.getAttribute("position"),c=r?r.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){r?(l[0]=r.getX(p),l[1]=r.getX(p+1),l[2]=r.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);const{a:v,b:g,c:m}=Xr;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),Xr.getNormal(wl),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const y=(x+1)%3,b=u[x],A=u[y],S=Xr[h[x]],T=Xr[h[y]],C=`${b}_${A}`,M=`${A}_${b}`;M in f&&f[M]?(wl.dot(f[M].normal)<=a&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),f[M]=null):C in f||(f[C]={index0:l[x],index1:l[y],normal:wl.clone()})}}for(const p in f)if(f[p]){const{index0:v,index1:g}=f[p];Wr.fromBufferAttribute(o,v),qr.fromBufferAttribute(o,g),d.push(Wr.x,Wr.y,Wr.z),d.push(qr.x,qr.y,qr.z)}this.setAttribute("position",new Wt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Vn extends _o{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new _o().fromJSON(i))}return this}}const Ox={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let a=Sf(s,0,i,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,c,l,h,u,f,d;if(n&&(a=$x(s,t,a,e)),s.length>80*e){o=l=s[0],c=h=s[1];for(let p=e;p<i;p+=e)u=s[p],f=s[p+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return sr(a,r,e,o,c,d,0),r}};function Sf(s,t,e,n,i){let a,r;if(i===ey(s,t,e,n)>0)for(a=t;a<e;a+=n)r=Gu(a,s[a],s[a+1],r);else for(a=e-n;a>=t;a-=n)r=Gu(a,s[a],s[a+1],r);return r&&Do(r,r.next)&&(rr(r),r=r.next),r}function Ms(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Do(e,e.next)||Fe(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(s,t,e,n,i,a,r){if(!s)return;!r&&a&&Kx(s,n,i,a);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,a?Hx(s,n,i,a):Bx(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),rr(s),s=l.next,o=l.next;continue}if(s=l,s===o){r?r===1?(s=Gx(Ms(s),t,e),sr(s,t,e,n,i,a,2)):r===2&&Vx(s,t,e,n,i,a):sr(Ms(s),t,e,n,i,a,1);break}}}function Bx(s){const t=s.prev,e=s,n=s.next;if(Fe(t,e,n)>=0)return!1;const i=t.x,a=e.x,r=n.x,o=t.y,c=e.y,l=n.y,h=i<a?i<r?i:r:a<r?a:r,u=o<c?o<l?o:l:c<l?c:l,f=i>a?i>r?i:r:a>r?a:r,d=o>c?o>l?o:l:c>l?c:l;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Qs(i,o,a,c,r,l,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hx(s,t,e,n){const i=s.prev,a=s,r=s.next;if(Fe(i,a,r)>=0)return!1;const o=i.x,c=a.x,l=r.x,h=i.y,u=a.y,f=r.y,d=o<c?o<l?o:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,v=o>c?o>l?o:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=Ic(d,p,t,e,n),x=Ic(v,g,t,e,n);let y=s.prevZ,b=s.nextZ;for(;y&&y.z>=m&&b&&b.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Qs(o,h,c,u,l,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==i&&b!==r&&Qs(o,h,c,u,l,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Qs(o,h,c,u,l,f,y.x,y.y)&&Fe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==i&&b!==r&&Qs(o,h,c,u,l,f,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gx(s,t,e){let n=s;do{const i=n.prev,a=n.next.next;!Do(i,a)&&Tf(i,n,n.next,a)&&ar(i,a)&&ar(a,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(a.i/e|0),rr(n),rr(n.next),n=s=a),n=n.next}while(n!==s);return Ms(n)}function Vx(s,t,e,n,i,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Jx(r,o)){let c=Ef(r,o);r=Ms(r,r.next),c=Ms(c,c.next),sr(r,t,e,n,i,a,0),sr(c,t,e,n,i,a,0);return}o=o.next}r=r.next}while(r!==s)}function $x(s,t,e,n){const i=[];let a,r,o,c,l;for(a=0,r=t.length;a<r;a++)o=t[a]*n,c=a<r-1?t[a+1]*n:s.length,l=Sf(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Zx(l));for(i.sort(Wx),a=0;a<i.length;a++)e=qx(i[a],e);return e}function Wx(s,t){return s.x-t.x}function qx(s,t){const e=Xx(s,t);if(!e)return t;const n=Ef(e,s);return Ms(n,n.next),Ms(e,e.next)}function Xx(s,t){let e=t,n=-1/0,i;const a=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=a&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===a))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,c=i.x,l=i.y;let h=1/0,u;e=i;do a>=e.x&&e.x>=c&&a!==e.x&&Qs(r<l?a:n,r,c,l,r<l?n:a,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(a-e.x),ar(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Yx(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function Yx(s,t){return Fe(s.prev,s,t.prev)<0&&Fe(t.next,s,s.next)<0}function Kx(s,t,e,n){let i=s;do i.z===0&&(i.z=Ic(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,jx(i)}function jx(s){let t,e,n,i,a,r,o,c,l=1;do{for(e=s,s=null,a=null,r=0;e;){for(r++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;e=n}a.nextZ=null,l*=2}while(r>1);return s}function Ic(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Zx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qs(s,t,e,n,i,a,r,o){return(i-r)*(t-o)>=(s-r)*(a-o)&&(s-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(i-r)*(n-o)}function Jx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Qx(s,t)&&(ar(s,t)&&ar(t,s)&&ty(s,t)&&(Fe(s.prev,s,t.prev)||Fe(s,t.prev,t))||Do(s,t)&&Fe(s.prev,s,s.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Do(s,t){return s.x===t.x&&s.y===t.y}function Tf(s,t,e,n){const i=Kr(Fe(s,t,e)),a=Kr(Fe(s,t,n)),r=Kr(Fe(e,n,s)),o=Kr(Fe(e,n,t));return!!(i!==a&&r!==o||i===0&&Yr(s,e,t)||a===0&&Yr(s,n,t)||r===0&&Yr(e,s,n)||o===0&&Yr(e,t,n))}function Yr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Kr(s){return s>0?1:s<0?-1:0}function Qx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ar(s,t){return Fe(s.prev,s,s.next)<0?Fe(s,t,s.next)>=0&&Fe(s,s.prev,t)>=0:Fe(s,t,s.prev)<0||Fe(s,s.next,t)<0}function ty(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&i<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ef(s,t){const e=new Uc(s.i,s.x,s.y),n=new Uc(t.i,t.x,t.y),i=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Gu(s,t,e,n){const i=new Uc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function rr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Uc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ey(s,t,e,n){let i=0;for(let a=t,r=e-n;a<e;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}class Ya{static area(t){const e=t.length;let n=0;for(let i=e-1,a=0;a<e;i=a++)n+=t[i].x*t[a].y-t[a].x*t[i].y;return n*.5}static isClockWise(t){return Ya.area(t)<0}static triangulateShape(t,e){const n=[],i=[],a=[];Vu(t),$u(n,t);let r=t.length;e.forEach(Vu);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,$u(n,e[c]);const o=Ox.triangulate(n,i);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}}function Vu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function $u(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ch extends ve{constructor(t=new Vn([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];r(l)}this.setAttribute("position",new Wt(i,3)),this.setAttribute("uv",new Wt(a,2)),this.computeVertexNormals();function r(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:ny;let y,b=!1,A,S,T,C;m&&(y=m.getSpacedPoints(h),b=!0,f=!1,A=m.computeFrenetFrames(h,!1),S=new P,T=new P,C=new P),f||(g=0,d=0,p=0,v=0);const M=o.extractPoints(l);let _=M.shape;const k=M.holes;if(!Ya.isClockWise(_)){_=_.reverse();for(let J=0,at=k.length;J<at;J++){const L=k[J];Ya.isClockWise(L)&&(k[J]=L.reverse())}}const D=Ya.triangulateShape(_,k),O=_;for(let J=0,at=k.length;J<at;J++){const L=k[J];_=_.concat(L)}function V(J,at,L){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(at,L)}const $=_.length,Y=D.length;function G(J,at,L){let Lt,it,St;const ut=J.x-at.x,Ft=J.y-at.y,Mt=L.x-J.x,R=L.y-J.y,w=ut*ut+Ft*Ft,z=ut*R-Ft*Mt;if(Math.abs(z)>Number.EPSILON){const q=Math.sqrt(w),Q=Math.sqrt(Mt*Mt+R*R),X=at.x-Ft/q,Ct=at.y+ut/q,gt=L.x-R/Q,wt=L.y+Mt/Q,ee=((gt-X)*R-(wt-Ct)*Mt)/(ut*R-Ft*Mt);Lt=X+ut*ee-J.x,it=Ct+Ft*ee-J.y;const st=Lt*Lt+it*it;if(st<=2)return new j(Lt,it);St=Math.sqrt(st/2)}else{let q=!1;ut>Number.EPSILON?Mt>Number.EPSILON&&(q=!0):ut<-Number.EPSILON?Mt<-Number.EPSILON&&(q=!0):Math.sign(Ft)===Math.sign(R)&&(q=!0),q?(Lt=-Ft,it=ut,St=Math.sqrt(w)):(Lt=ut,it=Ft,St=Math.sqrt(w/2))}return new j(Lt/St,it/St)}const ct=[];for(let J=0,at=O.length,L=at-1,Lt=J+1;J<at;J++,L++,Lt++)L===at&&(L=0),Lt===at&&(Lt=0),ct[J]=G(O[J],O[L],O[Lt]);const pt=[];let _t,Bt=ct.concat();for(let J=0,at=k.length;J<at;J++){const L=k[J];_t=[];for(let Lt=0,it=L.length,St=it-1,ut=Lt+1;Lt<it;Lt++,St++,ut++)St===it&&(St=0),ut===it&&(ut=0),_t[Lt]=G(L[Lt],L[St],L[ut]);pt.push(_t),Bt=Bt.concat(_t)}for(let J=0;J<g;J++){const at=J/g,L=d*Math.cos(at*Math.PI/2),Lt=p*Math.sin(at*Math.PI/2)+v;for(let it=0,St=O.length;it<St;it++){const ut=V(O[it],ct[it],Lt);ht(ut.x,ut.y,-L)}for(let it=0,St=k.length;it<St;it++){const ut=k[it];_t=pt[it];for(let Ft=0,Mt=ut.length;Ft<Mt;Ft++){const R=V(ut[Ft],_t[Ft],Lt);ht(R.x,R.y,-L)}}}const ue=p+v;for(let J=0;J<$;J++){const at=f?V(_[J],Bt[J],ue):_[J];b?(T.copy(A.normals[0]).multiplyScalar(at.x),S.copy(A.binormals[0]).multiplyScalar(at.y),C.copy(y[0]).add(T).add(S),ht(C.x,C.y,C.z)):ht(at.x,at.y,0)}for(let J=1;J<=h;J++)for(let at=0;at<$;at++){const L=f?V(_[at],Bt[at],ue):_[at];b?(T.copy(A.normals[J]).multiplyScalar(L.x),S.copy(A.binormals[J]).multiplyScalar(L.y),C.copy(y[J]).add(T).add(S),ht(C.x,C.y,C.z)):ht(L.x,L.y,u/h*J)}for(let J=g-1;J>=0;J--){const at=J/g,L=d*Math.cos(at*Math.PI/2),Lt=p*Math.sin(at*Math.PI/2)+v;for(let it=0,St=O.length;it<St;it++){const ut=V(O[it],ct[it],Lt);ht(ut.x,ut.y,u+L)}for(let it=0,St=k.length;it<St;it++){const ut=k[it];_t=pt[it];for(let Ft=0,Mt=ut.length;Ft<Mt;Ft++){const R=V(ut[Ft],_t[Ft],Lt);b?ht(R.x,R.y+y[h-1].y,y[h-1].x+L):ht(R.x,R.y,u+L)}}}K(),rt();function K(){const J=i.length/3;if(f){let at=0,L=$*at;for(let Lt=0;Lt<Y;Lt++){const it=D[Lt];Ut(it[2]+L,it[1]+L,it[0]+L)}at=h+g*2,L=$*at;for(let Lt=0;Lt<Y;Lt++){const it=D[Lt];Ut(it[0]+L,it[1]+L,it[2]+L)}}else{for(let at=0;at<Y;at++){const L=D[at];Ut(L[2],L[1],L[0])}for(let at=0;at<Y;at++){const L=D[at];Ut(L[0]+$*h,L[1]+$*h,L[2]+$*h)}}n.addGroup(J,i.length/3-J,0)}function rt(){const J=i.length/3;let at=0;At(O,at),at+=O.length;for(let L=0,Lt=k.length;L<Lt;L++){const it=k[L];At(it,at),at+=it.length}n.addGroup(J,i.length/3-J,1)}function At(J,at){let L=J.length;for(;--L>=0;){const Lt=L;let it=L-1;it<0&&(it=J.length-1);for(let St=0,ut=h+g*2;St<ut;St++){const Ft=$*St,Mt=$*(St+1),R=at+Lt+Ft,w=at+it+Ft,z=at+it+Mt,q=at+Lt+Mt;Vt(R,w,z,q)}}}function ht(J,at,L){c.push(J),c.push(at),c.push(L)}function Ut(J,at,L){Ot(J),Ot(at),Ot(L);const Lt=i.length/3,it=x.generateTopUV(n,i,Lt-3,Lt-2,Lt-1);ce(it[0]),ce(it[1]),ce(it[2])}function Vt(J,at,L,Lt){Ot(J),Ot(at),Ot(Lt),Ot(at),Ot(L),Ot(Lt);const it=i.length/3,St=x.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);ce(St[0]),ce(St[1]),ce(St[3]),ce(St[1]),ce(St[2]),ce(St[3])}function Ot(J){i.push(c[J*3+0]),i.push(c[J*3+1]),i.push(c[J*3+2])}function ce(J){a.push(J.x),a.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iy(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new bo[i.type]().fromJSON(i)),new ch(n,t.options)}}const ny={generateTopUV:function(s,t,e,n,i){const a=t[e*3],r=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new j(a,r),new j(o,c),new j(l,h)]},generateSideWallUV:function(s,t,e,n,i,a){const r=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[a*3],g=t[a*3+1],m=t[a*3+2];return Math.abs(o-h)<Math.abs(r-l)?[new j(r,1-c),new j(l,1-u),new j(f,1-p),new j(v,1-m)]:[new j(o,1-c),new j(h,1-u),new j(d,1-p),new j(g,1-m)]}};function iy(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const a=s[n];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Un extends cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Un(t.radius,t.detail)}}class Ka extends cr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class Ri extends ve{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let b=0;m===0&&r===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){const S=A/e;u.x=-t*Math.cos(i+S*a)*Math.sin(r+y*o),u.y=t*Math.cos(r+y*o),u.z=t*Math.sin(i+S*a)*Math.sin(r+y*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(S+b,1-y),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=h[m][x+1],b=h[m][x],A=h[m+1][x],S=h[m+1][x+1];(m!==0||r>0)&&d.push(y,b,S),(m!==n-1||c<Math.PI)&&d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(v,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yn extends ve{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const r=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const v=p/i*a,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const v=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,x=(i+1)*d+p;r.push(v,g,x),r.push(g,m,x)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hh extends ve{constructor(t=1,e=.4,n=64,i=8,a=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:a,q:r},n=Math.floor(n),i=Math.floor(i);const o=[],c=[],l=[],h=[],u=new P,f=new P,d=new P,p=new P,v=new P,g=new P,m=new P;for(let y=0;y<=n;++y){const b=y/n*a*Math.PI*2;x(b,a,r,t,d),x(b+.01,a,r,t,p),g.subVectors(p,d),m.addVectors(p,d),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let A=0;A<=i;++A){const S=A/i*Math.PI*2,T=-e*Math.cos(S),C=e*Math.sin(S);u.x=d.x+(T*m.x+C*v.x),u.y=d.y+(T*m.y+C*v.y),u.z=d.z+(T*m.z+C*v.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(y/n),h.push(A/i)}}for(let y=1;y<=n;y++)for(let b=1;b<=i;b++){const A=(i+1)*(y-1)+(b-1),S=(i+1)*y+(b-1),T=(i+1)*y+b,C=(i+1)*(y-1)+b;o.push(A,S,C),o.push(S,T,C)}this.setIndex(o),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2));function x(y,b,A,S,T){const C=Math.cos(y),M=Math.sin(y),_=A/b*y,k=Math.cos(_);T.x=S*(2+k)*.5*C,T.y=S*(2+k)*M*.5,T.z=S*Math.sin(_)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hh(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class uh extends ve{constructor(t=new Mf(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new P,c=new P,l=new j;let h=new P;const u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function v(){for(let y=0;y<e;y++)g(y);g(a===!1?e:0),x(),m()}function g(y){h=t.getPointAt(y/e,h);const b=r.normals[y],A=r.binormals[y];for(let S=0;S<=i;S++){const T=S/i*Math.PI*2,C=Math.sin(T),M=-Math.cos(T);c.x=M*b.x+C*A.x,c.y=M*b.y+C*A.y,c.z=M*b.z+C*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let b=1;b<=i;b++){const A=(i+1)*(y-1)+(b-1),S=(i+1)*y+(b-1),T=(i+1)*y+b,C=(i+1)*(y-1)+b;p.push(A,S,C),p.push(S,T,C)}}function x(){for(let y=0;y<=e;y++)for(let b=0;b<=i;b++)l.x=y/e,l.y=b/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new uh(new bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class sy extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class te extends Qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ay extends te{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Wu={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class ry{constructor(t,e,n){const i=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const oy=new ry;class dh{constructor(t){this.manager=t!==void 0?t:oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,a){n.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}dh.DEFAULT_MATERIAL_NAME="__DEFAULT";class ly extends dh{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Wu.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=tr("img");function c(){h(),Wu.add(t,this),e&&e(this),a.manager.itemEnd(t)}function l(u){h(),i&&i(u),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class fh extends dh{constructor(t){super(t)}load(t,e,n,i){const a=new nn,r=new ly(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},n,i),a}}class ph extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mh extends ph{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Sl=new he,qu=new P,Xu=new P;class Af{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new th,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),Xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xu),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yu=new he,Na=new P,Tl=new P;class cy extends Af{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Na.setFromMatrixPosition(t.matrixWorld),n.position.copy(Na),Tl.copy(n.position),Tl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Tl),n.updateMatrixWorld(),i.makeTranslation(-Na.x,-Na.y,-Na.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}}class hy extends ph{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class uy extends Af{constructor(){super(new eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class or extends ph{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new uy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class dy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ku(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ku();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ku(){return performance.now()}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);const $e=512,ln=512,El=new Map;function bi(s=$e,t=ln){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function fy(s,t=8){const e=Tn(s),n=[];for(let i=0;i<(t+1)*(t+1);i++)n.push(e());return(i,a)=>{const r=i*t,o=a*t,c=Math.floor(r)%t,l=Math.floor(o)%t,h=r-Math.floor(r),u=o-Math.floor(o),f=n[l*(t+1)+c],d=n[l*(t+1)+c+1],p=n[(l+1)*(t+1)+c],v=n[(l+1)*(t+1)+c+1],g=h*h*(3-2*h),m=u*u*(3-2*u);return f+(d-f)*g+(p-f)*m+(f-d-p+v)*g*m}}function Ie(s,t=4,e=5){const n=[];for(let i=0;i<e;i++)n.push(fy(s+i*101,t<<i));return(i,a)=>{let r=0,o=.5,c=0;for(let l=0;l<e;l++)r+=n[l](i,a)*o,c+=o,o*=.5;return r/c}}function ne(s){const t=parseInt(s.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function Pe(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function ke(s,t=1,e=!1){const n=bi(),i=n.getContext("2d"),a=i.createImageData($e,ln);let r=null,o=null;e&&(r=bi(),o=r.getContext("2d").createImageData($e,ln));const c={c:[0,0,0],e:[0,0,0]};for(let l=0;l<ln;l++)for(let h=0;h<$e;h++){c.e[0]=c.e[1]=c.e[2]=0,s(h/$e,l/ln,c,h,l);const u=(l*$e+h)*4;a.data[u]=c.c[0],a.data[u+1]=c.c[1],a.data[u+2]=c.c[2],a.data[u+3]=255,o&&(o.data[u]=c.e[0],o.data[u+1]=c.e[1],o.data[u+2]=c.e[2],o.data[u+3]=255)}return i.putImageData(a,0,0),o&&r.getContext("2d").putImageData(o,0,0),{map:n,emissive:r}}const ju={steel(s){const t=Ie(3,2,4),e=ne(s[0]),n=ne(s[1]);return ke((i,a,r)=>{const o=t(i*.1,a*3)*.6+t(i,a)*.4;r.c=Pe(n,e,.6+o*.5)})},solid(s){const t=Ie(5,4,3),e=ne(s[0]),n=ne(s[1]);return ke((i,a,r)=>{r.c=Pe(e,n,t(i,a)*.6)})},camo(s,t=11){const e=Ie(t,3,4),n=Ie(t+50,3,4),i=Ie(t+90,4,3),a=s.map(ne);return ke((r,o,c)=>{const l=e(r,o),h=n(r,o),u=i(r,o);let f=a[0];l>.55&&(f=a[1]),h>.58&&(f=a[2]),u>.62&&(f=a[3]),c.c=f})},carbon(s){const t=ne(s[0]),e=ne(s[1]);return ke((n,i,a,r,o)=>{const l=Math.floor(r/16),h=Math.floor(o/16),u=r%16/16,f=o%16/16,d=(l+h)%2===0,p=Math.sin(d?f*Math.PI:u*Math.PI);a.c=Pe(t,e,p*.8)})},digital(s){const t=s.map(ne),e=Tn(77),n=[];for(let a=0;a<64*64;a++)n.push(e());const i=Ie(21,3,3);return ke((a,r,o,c,l)=>{const h=Math.floor(c/8)%64,u=Math.floor(l/8)%64,f=i(h/64,u/64)*.7+n[u*64+h]*.3;o.c=f<.38?t[2]:f<.5?t[0]:f<.62?t[1]:t[3]})},rust(s){const t=Ie(31,4,6),e=Ie(37,8,4),n=s.map(ne);return ke((i,a,r)=>{const o=t(i,a),c=e(i,a);r.c=o>.56?Pe(n[0],n[1],c):o>.5?n[2]:Pe(n[3],n[2],c*.5)})},stripes(s){const t=Ie(41,3,4),e=ne(s[0]),n=ne(s[1]);return ke((i,a,r)=>{const o=Math.sin((i*7+t(i,a)*2.2)*Math.PI*2);r.c=o>.35?n:e})},hazard(s){const t=ne(s[0]),e=ne(s[1]);return ke((n,i,a,r,o)=>{a.c=(r+o)%96<48?t:e})},damascus(s){const t=Ie(51,3,5),e=ne(s[0]),n=ne(s[1]);return ke((i,a,r)=>{const o=Math.sin((a*24+t(i,a)*10+i*4)*Math.PI);r.c=Pe(n,e,.5+o*.5)})},waves(s){const t=Ie(61,3,5),e=s.map(ne);return ke((n,i,a)=>{const r=t(n,i),o=Math.sin((n*6+r*4)*Math.PI*2+i*8)*.5+.5,c=Pe(e[0],e[1],r);a.c=Pe(c,e[2],Math.pow(o,8)*.8)})},marble(s){const t=Ie(71,3,6),e=ne(s[0]),n=ne(s[1]);return ke((i,a,r)=>{const o=Math.abs(Math.sin((i*3+a*2+t(i,a)*4)*Math.PI));r.c=Pe(e,n,Math.pow(1-o,6))})},blobs(s){const t=s.map(ne),e=Ie(81,3,3),n=Ie(83,3,3);return ke((i,a,r)=>{const o=e(i,a),c=n(i,a);r.c=o>.55?t[0]:c>.52?t[1]:t[2]})},fade(s){const t=s.map(ne),e=Ie(91,2,3);return ke((n,i,a)=>{const r=Math.min(1,Math.max(0,i*1.1+(e(n,i)-.5)*.3));a.c=r<.5?Pe(t[0],t[1],r*2):Pe(t[1],t[2],(r-.5)*2)})},circuit(s){ne(s[0]),ne(s[1]);const t=bi(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,$e,ln);const n=bi(),i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,$e,ln);const a=Tn(5);for(const o of[e,i])o.strokeStyle=s[1],o.lineWidth=4,o.fillStyle=s[1];const r=[];for(let o=0;o<70;o++){let c=Math.floor(a()*32)*16,l=Math.floor(a()*32)*16;const h=[[c,l]];for(let u=0;u<6;u++){const f=Math.floor(a()*4),d=(1+Math.floor(a()*4))*16;f===0?c+=d:f===1?c-=d:f===2?l+=d:l-=d,h.push([c,l])}r.push(h)}for(const o of[e,i])for(const c of r){o.beginPath(),o.moveTo(c[0][0],c[0][1]);for(const h of c)o.lineTo(h[0],h[1]);o.stroke();const l=c[c.length-1];o.beginPath(),o.arc(l[0],l[1],6,0,Math.PI*2),o.fill()}return{map:t,emissive:n}},slime(s){const t=Ie(101,3,5),e=ne(s[0]),n=ne(s[1]);return ke((i,a,r)=>{const o=t(i,a),c=o>.52?Math.min(1,(o-.52)*8):0;r.c=Pe(e,n,c),r.e=[n[0]*c,n[1]*c,n[2]*c]},1,!0)},veins(s){const t=Ie(111,3,6),e=ne(s[0]),n=ne(s[1]);return ke((i,a,r)=>{const o=Math.pow(1-Math.abs(t(i,a)-.5)*2,18);r.c=Pe(e,n,o),r.e=[n[0]*o,n[1]*o,n[2]*o]},1,!0)},crystal(s){const t=s.map(ne),e=Tn(121),n=[];for(let i=0;i<40;i++)n.push([e(),e(),e()]);return ke((i,a,r)=>{let o=9,c=9,l=0;for(let f=0;f<n.length;f++){let d=Math.abs(i-n[f][0]);d=Math.min(d,1-d);let p=Math.abs(a-n[f][1]);p=Math.min(p,1-p);const v=d*d+p*p;v<o?(c=o,o=v,l=f):v<c&&(c=v)}const h=Math.sqrt(c)-Math.sqrt(o),u=Pe(t[0],t[1],n[l][2]*.6);r.c=h<.008?t[2]:u})},chrome(s){const t=ne(s[0]),e=ne(s[1]);return ke((n,i,a)=>{const r=Math.sin(i*Math.PI*3+n*2)*.5+.5;a.c=Pe(e,t,.4+r*.6)})},galaxy(s){const t=s.map(ne),e=Ie(131,3,6),n=Ie(137,4,5),i=Tn(139),a=new Set;for(let r=0;r<900;r++)a.add(Math.floor(i()*$e)+Math.floor(i()*ln)*$e);return ke((r,o,c,l,h)=>{const u=e(r,o),f=n(r,o);let d=Pe(t[0],t[1],Math.pow(Math.max(0,u-.4)*1.7,2));d=Pe(d,t[2],Math.pow(Math.max(0,f-.45)*1.8,2));const p=a.has(h*$e+l)?255:0;c.c=[Math.min(255,d[0]+p),Math.min(255,d[1]+p),Math.min(255,d[2]+p)],c.e=[d[0]*.6+p,d[1]*.6+p,d[2]*.6+p]},1,!0)},scales(s){const t=ne(s[0]),e=ne(s[1]);return ke((n,i,a,r,o)=>{const l=Math.floor(o/24),h=l%2*32/2,u=Math.floor((r+h)/32)*32-h+32/2,f=l*32*.75,d=Math.hypot(r-u,(o-f)*1.2)/(32*.62),p=d>.85?1:0,v=Math.min(1,d);a.c=p?e:Pe(e,t,v*.9+.1);const g=p?1:Math.pow(1-v,3)*.4;a.e=[e[0]*g,e[1]*g,e[2]*g]},1,!0)},lava(s){const t=s.map(ne),e=Ie(141,3,6);return ke((n,i,a)=>{const r=e(n,i),o=Math.pow(Math.max(0,r-.45)/.55,1.3);a.c=o>.05?Pe(t[1],t[2],o):t[0],a.e=o>.05?Pe(t[1],t[2],o).map(c=>c*Math.min(1,o*3)):[0,0,0]},1,!0)},petals(s){s.map(ne);const t=bi(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,$e,ln);const n=Tn(151);for(let i=0;i<90;i++){const a=n()*$e,r=n()*ln,o=10+n()*22,c=n()*Math.PI;e.save(),e.translate(a,r),e.rotate(c);for(let l=0;l<5;l++)e.rotate(Math.PI*2/5),e.fillStyle=n()<.5?s[1]:"#ffc0da",e.beginPath(),e.ellipse(0,o*.6,o*.35,o*.6,0,0,Math.PI*2),e.fill();e.fillStyle=s[2],e.beginPath(),e.arc(0,0,o*.18,0,Math.PI*2),e.fill(),e.restore()}return{map:t}},holo(s){const t=Ie(161,3,4);return ke((e,n,i)=>{const r=(e*2+n*3+t(e,n))%1*6,o=200+55*Math.sin(r);i.c=[o,210+45*Math.sin(r+2),230+25*Math.sin(r+4)]})},void(s){const t=s.map(ne),e=Ie(171,3,6);return ke((n,i,a)=>{const r=n-.5,o=i-.5,c=Math.atan2(o,r),l=Math.hypot(r,o),h=Math.sin(c*3+l*30+e(n,i)*6),u=Math.pow(Math.max(0,h),6)*(1-l),f=Pe(t[0],Pe(t[1],t[2],e(n,i)),u);a.c=f,a.e=f.map(d=>d*1.2)},1,!0)},lightning(s){const t=bi(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,$e,ln);const n=bi(),i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,$e,ln);for(const a of[e,i]){const r=Tn(183);for(let o=0;o<16;o++){let c=r()*$e,l=0;for(a.strokeStyle=o%3===0?s[2]:s[1],a.lineWidth=1.5+r()*3,a.shadowColor=s[1],a.shadowBlur=10,a.beginPath(),a.moveTo(c,l);l<ln;)c+=(r()-.5)*50,l+=10+r()*30,a.lineTo(c,l);a.stroke()}}return{map:t,emissive:n}},glitch(s){const t=bi(),e=t.getContext("2d");e.fillStyle=s[0],e.fillRect(0,0,$e,ln);const n=bi(),i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,$e,ln);const a=Tn(191);for(let r=0;r<140;r++){const o=a()*ln,c=2+a()*14,l=a()*$e,h=20+a()*220,u=a()<.45?s[1]:a()<.85?s[2]:"#ffffff";for(const f of[e,i])f.fillStyle=u,f.globalAlpha=.5+a()*.5,f.fillRect(l,o,h,c)}return e.globalAlpha=1,i.globalAlpha=1,{map:t,emissive:n}},prism(){return ke((s,t,e)=>{const n=(s+t)*2;e.c=[180+75*Math.sin(n*6.28),180+75*Math.sin(n*6.28+2.1),180+75*Math.sin(n*6.28+4.2)],e.e=e.c.map(i=>i*.3)},1,!0)},aurora(s){const t=s.map(ne),e=Ie(201,3,5);return ke((n,i,a)=>{const r=e(n,i),o=Math.pow(Math.max(0,Math.sin((i*3+r*2)*Math.PI*2)),4),c=Pe(t[1],t[2],n);a.c=Pe(t[0],c,o),a.e=a.c.map(l=>l*o)},1,!0)}};function Cf(s){if(El.has(s))return El.get(s);const t=ai[s],n=(ju[t.p]||ju.steel)(t.c),i=new pa(n.map);i.colorSpace=Ne,i.wrapS=i.wrapT=Kn,i.anisotropy=8;let a=null;n.emissive&&(a=new pa(n.emissive),a.colorSpace=Ne,a.wrapS=a.wrapT=Kn);const r={map:i,emissive:a,canvas:n.map};return El.set(s,r),r}function Ks(s){const t=Cf(s);try{return t.canvas.toDataURL("image/jpeg",.7)}catch{return""}}const py=`
float fxHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float fxNoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(fxHash(i), fxHash(i+vec2(1,0)), u.x), mix(fxHash(i+vec2(0,1)), fxHash(i+vec2(1,1)), u.x), u.y); }
float fxFbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += fxNoise(p)*a; p *= 2.1; a *= 0.5; } return s; }
`,Zu={flow:"float f = sin(fxUv.y*14.0 - uFxTime*4.0 + sin(fxUv.x*7.0 + uFxTime)*1.2); f = smoothstep(0.55, 1.0, f); totalEmissiveRadiance += mix(uFxA, uFxB, fxUv.y) * f * 2.6 + uFxA * fr * 0.9;",scan:"float d = abs(fract(fxUv.y*0.8 - uFxTime*0.5) - 0.5); float b = smoothstep(0.05, 0.0, d); totalEmissiveRadiance += mix(uFxA, uFxB, b) * (b * 4.0 + fr * 0.8);",pulse:"float p = 0.5 + 0.5*sin(uFxTime*4.0 + fxUv.y*6.0); totalEmissiveRadiance += mix(uFxA, uFxB, p) * (fr * 2.2 * p + p * 0.5);",sparkle:"vec2 g = floor(fxUv*70.0); float h = fxHash(g); float tw = step(0.965, h) * pow(0.5 + 0.5*sin(uFxTime*5.0 + h*60.0), 10.0); totalEmissiveRadiance += uFxB * tw * 9.0 + uFxA * fr * 1.1;",fire:"float n = fxFbm(fxUv*vec2(5.0, 9.0) - vec2(0.0, uFxTime*1.8)); float f = smoothstep(0.42, 0.85, n * (1.25 - fxUv.y*0.4)); totalEmissiveRadiance += mix(uFxA, uFxB, f*f) * f * 3.4 + uFxA * fr * 0.6;",rainbow:"vec3 hc = 0.5 + 0.5*cos(6.2831*(fxUv.y*1.6 + uFxTime*0.35 + vec3(0.0, 0.33, 0.67))); totalEmissiveRadiance += hc * (0.45 + fr * 1.8);",electric:"float a = abs(sin(fxUv.y*38.0 + sin(fxUv.x*25.0 + uFxTime*22.0)*2.2)); float gate = step(0.45, fxHash(vec2(floor(uFxTime*14.0), 3.0))); float bolt = smoothstep(0.09, 0.0, a) * gate; totalEmissiveRadiance += uFxA * bolt * 6.0 + uFxB * fr * 1.2;",glitch:"float row = floor(fxUv.y*34.0); float r = fxHash(vec2(row, floor(uFxTime*11.0))); float on = step(0.82, r); totalEmissiveRadiance += mix(uFxA, uFxB, step(0.5, fract(r*7.0))) * on * 3.0 + uFxA * fr * 0.5;",void:"vec2 c = fxUv - 0.5; float sw = sin(atan(c.y, c.x)*5.0 + uFxTime*2.5 + length(c)*24.0); totalEmissiveRadiance += uFxA * pow(fr, 1.4) * 3.2 + uFxB * smoothstep(0.75, 1.0, sw) * 1.8;"},Rf={value:0};function my(s,t,e,n){Zu[t]&&(s.onBeforeCompile=i=>{i.uniforms.uFxTime=Rf,i.uniforms.uFxA={value:new nt(e||"#ffffff")},i.uniforms.uFxB={value:new nt(n||"#ffffff")},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFxTime; uniform vec3 uFxA; uniform vec3 uFxB;
`+py).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        #ifdef USE_MAP
          vec2 fxUv = vMapUv;
        #else
          vec2 fxUv = vec2(0.5);
        #endif
        float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
        ${Zu[t]}`)},s.customProgramCacheKey=()=>`fx-${t}-${e}-${n}`)}function ja(s,t="knife"){var f,d,p,v,g;const e=ai[s]||ai.factory,n=Cf(s),i=new ay({map:n.map,metalness:(f=e.metal)!=null?f:.8,roughness:(d=e.rough)!=null?d:.3,clearcoat:(p=e.clearcoat)!=null?p:.3,clearcoatRoughness:.1,envMapIntensity:.55});(n.emissive||e.glow)&&(i.emissiveMap=n.emissive||n.map,i.emissive=new nt(16777215),i.emissiveIntensity=(v=e.glow)!=null?v:1),e.irid&&(i.iridescence=1,i.iridescenceIOR=1.6,i.iridescenceThicknessRange=[200,900]);const a=new nt(e.c[e.c.length>2?2:1]).multiplyScalar(.45),r=new te({color:a,roughness:.6,metalness:.2,envMapIntensity:.7});t==="gloves"&&(r.map=n.map,r.color.set(s==="factory"?3817286:10132122),r.roughness=.78,r.metalness=.05,e.glow&&n.emissive&&(r.emissiveMap=n.emissive,r.emissive=new nt(16777215),r.emissiveIntensity=e.glow*.6));const o=new te({color:new nt(e.c[0]).lerp(new nt("#d0d4d8"),.5),metalness:1,roughness:.25});e.fx&&t==="knife"&&my(i,e.fx,e.fxA,e.fxB);const c=new nt(e.fxA||e.c[1]||"#ffffff"),l=e.anim,h=(g=e.glow)!=null?g:1;return{blade:i,handle:r,accent:o,glowColor:c,update:m=>{if(Rf.value=m,!!l)switch(l){case"scroll":n.map.offset.y=-m*.08,i.emissiveMap&&(i.emissiveMap.offset.y=-m*.08);break;case"hue":{const x=new nt().setHSL(m*.15%1,.6,.75);i.color.copy(x);break}case"rainbow":{const x=new nt().setHSL(m*.25%1,.85,.62);i.color.copy(x),i.emissive&&i.emissive.copy(x);break}case"pulse":i.emissiveIntensity=h*(.6+.5*Math.sin(m*3));break;case"flicker":i.emissiveIntensity=h*(Math.random()<.08?.2:.8+Math.random()*.4);break;case"glitch":n.map.offset.x=Math.random()<.1?(Math.random()-.5)*.2:0,i.emissiveMap&&(i.emissiveMap.offset.x=n.map.offset.x),i.emissiveIntensity=h*(.7+Math.random()*.6);break}},def:e}}const fe=(s,t="0 0 24 24")=>`<svg viewBox="${t}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,tt={play:fe('<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>'),gear:fe('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),back:fe('<path d="M15 18l-6-6 6-6"/>'),lock:fe('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),star:fe('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="currentColor" stroke="none"/>'),trophy:fe('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),target:fe('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),wave:fe('<path d="M2 15c3 0 3-5 6.5-5S12 18 15.5 18 19 10 22 10"/><path d="M2 20c3 0 3-3 6.5-3s3.5 3 7 3"/>'),infinity:fe('<path d="M18.2 8.4C21.4 8.4 23 10.2 23 12s-1.6 3.6-4.8 3.6C14.2 15.6 9.8 8.4 5.8 8.4 2.6 8.4 1 10.2 1 12s1.6 3.6 4.8 3.6c4 0 8.4-7.2 12.4-7.2z"/>'),calendar:fe('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.5" fill="currentColor"/>'),knife:fe('<path d="M3 21l7-7"/><path d="M10 14L21 3c-1 6-4 10-8 13z" fill="currentColor" fill-opacity=".25"/>'),crate:fe('<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'),list:fe('<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>'),check:fe('<path d="M5 12l5 5 9-11"/>'),refresh:fe('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),flag:fe('<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>'),home:fe('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),next:fe('<path d="M5 4l10 8-10 8z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>'),bolt:fe('<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor" stroke="none"/>'),eye:fe('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>'),pause:fe('<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>'),glove:fe('<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V3.5a1.5 1.5 0 0 1 3 0V10M13 10V4.5a1.5 1.5 0 0 1 3 0V11M16 11V7.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-3-5a1.5 1.5 0 0 1 2.5-1.6L7 13"/>'),gift:fe('<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8zM12 8c2-4 6-4 6-1.5S15 8 12 8z"/>'),ad:fe('<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>'),sound:fe('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>'),monitor:fe('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),keyboard:fe('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),phone:fe('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>'),user:fe('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),trash:fe('<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'),grid:fe('<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>')},Ju={tactical:"M8 60 L70 54 Q96 50 120 40 Q104 58 74 62 L74 66 L8 66 Z",talon:"M30 70 Q14 60 22 48 Q30 40 40 50 Q60 36 104 22 Q86 46 52 60 Q44 66 30 70 Z M26 54 a6 6 0 1 0 0.1 0",balisong:"M6 58 L66 56 L66 64 L6 66 Z M66 56 L104 52 L118 58 L104 64 L66 64 Z",bayonet:"M6 58 L46 57 L46 52 L50 52 L50 56 L106 54 L122 59 L106 64 L50 63 L50 67 L46 67 L46 62 L6 62 Z",kukri:"M8 64 L52 60 Q80 62 98 46 Q116 34 120 44 Q112 66 80 70 L52 68 L8 68 Z",cleaver:"M8 62 L52 60 L52 40 L118 38 L120 66 L52 68 L52 66 L8 66 Z",kunai:"M14 60 a7 7 0 1 0 0.1 0 M21 60 L64 58 L64 54 L70 54 Q96 52 118 60 Q96 68 70 66 L64 66 L64 62 L21 62 Z",gloves:"M40 84 L40 48 Q40 40 46 40 Q52 40 52 48 L52 30 Q52 22 58 22 Q64 22 64 30 L64 26 Q64 18 70 18 Q76 18 76 26 L76 32 Q76 26 82 26 Q88 26 88 34 L88 64 Q88 84 70 88 L52 88 Q44 88 40 84 Z"};function js(s,t,e){const n=Ju[s]||Ju.tactical,i="p"+e;return`<svg viewBox="${s==="gloves"?"20 10 88 86":"0 20 128 60"}" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="${i}" patternUnits="userSpaceOnUse" width="128" height="128"><image href="${t}" width="128" height="128" preserveAspectRatio="none"/></pattern>
    <linearGradient id="g${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
    <path d="${n}" fill="url(#${i})" stroke="rgba(255,255,255,.55)" stroke-width="1.2" fill-rule="evenodd"/>
    <path d="${n}" fill="url(#g${i})" fill-rule="evenodd"/>
  </svg>`}function $a(s,t){return`<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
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
  </svg>`}class Pf extends ia{constructor(){super();const t=new ae;t.deleteAttribute("uv");const e=new te({side:hn}),n=new te,i=new hy(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new dt(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new dt(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const o=new dt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const c=new dt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new dt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new dt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new dt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new dt(t,Ws(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new dt(t,Ws(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const p=new dt(t,Ws(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const v=new dt(t,Ws(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const g=new dt(t,Ws(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const m=new dt(t,Ws(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ws(s){const t=new en;return t.color.setScalar(s),t}function kf(s,t=1){s.computeBoundingBox();const e=s.boundingBox,n=e.max.x-e.min.x||1,i=e.max.y-e.min.y||1,a=Math.max(n,i),r=s.attributes.position,o=s.attributes.uv;for(let c=0;c<r.count;c++)o.setXY(c,(r.getX(c)-e.min.x)/a*t,(r.getY(c)-e.min.y)/a*t);return o.needsUpdate=!0,s}function Zn(s,t=.3,e=.22){const n=new ch(s,{depth:t,bevelEnabled:!0,bevelThickness:.1,bevelSize:e,bevelSegments:2,curveSegments:24});return n.translate(0,0,-t/2),kf(n),n.computeVertexNormals(),n}function os(s,t,e=1,n=1){const i=new An(s,t,6,16);return i.scale(e,1,n),kf(i),i}function Gt(s,t){const e=new dt(s,t);return e.castShadow=!1,e}function Fa(s,t,e,n,i,a){for(let r=0;r<i;r++){const o=new dt(new yn(a,.18,6,20),t);o.rotation.x=Math.PI/2,o.position.y=e+(n-e)*(r/(i-1)),s.add(o)}}const Qu={flip(s){const t=new oe,e=new oe,n=new Vn;n.moveTo(-1.2,0),n.lineTo(-1.3,9.6),n.quadraticCurveTo(-.7,13.6,.5,15.2),n.quadraticCurveTo(1.95,10.6,1.55,0),n.closePath(),e.add(Gt(Zn(n,.3,.18),s.blade));const i=Gt(new ae(1.1,1,.35),s.accent);i.position.set(-1.75,.7,0),e.add(i),t.add(e);const a=Gt(os(1.05,8.2,1.3,.72),s.handle);a.position.y=-4.9,t.add(a);const r=Gt(new Qt(.6,.6,2,16),s.accent);r.rotation.x=Math.PI/2,r.position.y=-.3,t.add(r);const o=Gt(new ae(.45,8.4,1),s.accent);return o.position.set(-1.3,-4.9,0),t.add(o),{group:t,tipY:15.2,tipX:.5,gripRadius:1.25,handles:[e,new Re],folding:!0}},gut(s){const t=new oe,e=new Vn;e.moveTo(-1.3,0),e.lineTo(-1.4,7),e.lineTo(-.9,7.5),e.quadraticCurveTo(-.1,7.9,-.45,9.1),e.lineTo(-1.65,9.7),e.quadraticCurveTo(-1.3,12.8,.3,13.6),e.quadraticCurveTo(2.3,9.6,1.65,0),e.closePath(),t.add(Gt(Zn(e,.34,.2),s.blade));const n=Gt(new ae(3.6,.6,1.5),s.accent);n.position.y=-.3,t.add(n);const i=Gt(os(1.15,7.4,1.15,.85),s.handle);return i.position.y=-4.6,t.add(i),Fa(t,s.accent,-7.2,-2.4,4,1.3),{group:t,tipY:13.6,tipX:.3,gripRadius:1.3}},huntsman(s){const t=new oe,e=new Vn;e.moveTo(-1.6,0),e.lineTo(-1.75,12),e.lineTo(-.5,15),e.quadraticCurveTo(.2,17.6,.6,19.2),e.quadraticCurveTo(2.4,13.4,1.95,0),e.closePath(),t.add(Gt(Zn(e,.4,.22),s.blade));for(let r=0;r<7;r++){const o=Gt(new si(.38,.9,4),s.blade);o.rotation.z=Math.PI/2,o.position.set(-2.05,3.2+r*1.2,0),t.add(o)}const n=Gt(new ae(5.6,.8,2),s.accent);n.position.y=-.4,t.add(n);const i=Gt(os(1.3,8.2,1.1,.9),s.handle);i.position.y=-5.4,t.add(i),Fa(t,s.accent,-8.4,-2.6,4,1.42);const a=Gt(new Qt(1,1.45,1.3,16),s.accent);return a.position.y=-10.6,t.add(a),{group:t,tipY:19.2,tipX:.6,gripRadius:1.4}},tactical(s){const t=new oe,e=new Vn;e.moveTo(-1.35,0),e.lineTo(-1.45,11.5),e.quadraticCurveTo(-1,15.2,.25,17.2),e.quadraticCurveTo(1.8,12.5,1.65,7.5),e.lineTo(1.55,0),e.closePath();const n=Gt(Zn(e),s.blade);t.add(n);const i=Gt(new ae(4.4,.7,1.7),s.accent);t.add(i);const a=Gt(os(1.2,8.5,1.15,.8),s.handle);a.position.y=-5.4,t.add(a),Fa(t,s.accent,-2.2,-8.6,4,1.18);const r=Gt(new Qt(1.1,1.3,1,16),s.accent);return r.position.y=-10.6,t.add(r),{group:t,tipY:17.2,tipX:.25,gripRadius:1.3}},talon(s){const t=new oe,e=new Vn;e.moveTo(-1.3,0),e.bezierCurveTo(-2.7,5.6,-.6,11.2,5,12.2),e.bezierCurveTo(2.2,9.6,1.2,5.2,1.55,0),e.closePath();const n=Gt(Zn(e,.32,.2),s.blade);n.rotation.z=.18,t.add(n);const i=Gt(os(1.15,6.8,1.1,.8),s.handle);i.position.set(.45,-4.1,0),i.rotation.z=.14,t.add(i),Fa(t,s.accent,-6.4,-2,3,1.25);const a=Gt(new yn(1.9,.55,12,32),s.accent);a.position.set(1,-9.8,0),t.add(a);const r=Gt(new Qt(1.35,1.25,.8,16),s.accent);return r.position.y=-.2,t.add(r),{group:t,tipY:12.2,tipX:5,gripRadius:1.25,ringAt:new P(1,-9.8,0)}},balisong(s){const t=new oe,e=new Vn;e.moveTo(-1.1,.2),e.lineTo(-1.1,9),e.lineTo(.3,11.2),e.lineTo(1.25,8.6),e.lineTo(1.25,.2),e.closePath();const n=new oe,i=Gt(Zn(e,.28,.18),s.blade);n.add(i);const a=Gt(new ae(2.4,1.2,.3),s.accent);n.add(a),t.add(n);const r=[];for(const o of[-1,1]){const c=new oe;c.position.set(o*.55,0,o*.55);const l=new oe,h=Gt(new ae(1.25,11,.75),s.handle);h.position.y=-5.5,l.add(h);const u=Gt(new ae(.7,9.5,.8),s.blade);u.position.y=-5.5,l.add(u);const f=Gt(new Qt(.35,.35,1,10),s.accent);if(f.rotation.x=Math.PI/2,l.add(f),o===1){const d=Gt(new ae(.4,2.2,.4),s.accent);d.position.set(0,-11.2,0),l.add(d)}c.add(l),t.add(c),r.push(c)}return{group:t,tipY:11.2,tipX:.3,gripRadius:1.2,handles:r,bladeGroup:n}},bayonet(s){const t=new oe,e=new Vn;e.moveTo(-1.3,0),e.lineTo(-1.3,15.2),e.lineTo(.1,19.6),e.lineTo(1.55,15.2),e.lineTo(1.55,0),e.closePath(),t.add(Gt(Zn(e,.34,.24),s.blade));const n=Gt(new ae(.35,12,.5),s.handle);n.position.set(-.4,7.5,0),t.add(n);const i=Gt(new ae(6.8,.9,1.7),s.accent);t.add(i);const a=Gt(new yn(1.1,.3,8,20),s.accent);a.position.set(-3.6,0,0),a.rotation.x=Math.PI/2,t.add(a);const r=Gt(new Qt(1.15,1.3,10,18),s.handle);r.position.y=-5.4,t.add(r),Fa(t,s.handle,-1.5,-9.5,7,1.28);const o=Gt(new Ri(1.45,16,10),s.accent);return o.position.y=-10.8,o.scale.set(1,.7,1),t.add(o),{group:t,tipY:19.6,tipX:.1,gripRadius:1.3}},kukri(s){const t=new oe,e=new Vn;e.moveTo(-1.2,0),e.quadraticCurveTo(-1.9,8.5,2,16.2),e.quadraticCurveTo(4.6,10.5,2.3,5.2),e.quadraticCurveTo(1.6,2.4,1.5,0),e.closePath(),t.add(Gt(Zn(e,.4,.26),s.blade));const n=Gt(new ae(3.4,.9,1.9),s.accent);t.add(n);const i=Gt(os(1.3,8,1.1,.85),s.handle);i.position.y=-5.2,t.add(i);const a=Gt(new Ri(1.7,16,10),s.accent);return a.scale.set(1.2,.6,.9),a.position.y=-10.2,t.add(a),{group:t,tipY:16.2,tipX:2,gripRadius:1.35}},cleaver(s){const t=new oe,e=new Vn;e.moveTo(-1,0),e.lineTo(-1,14.2),e.lineTo(5.4,14.6),e.lineTo(5.6,1.8),e.quadraticCurveTo(3.2,0,1.4,0),e.closePath();const n=new _o;n.absarc(3.9,12.7,.7,0,Math.PI*2,!0),e.holes.push(n),t.add(Gt(Zn(e,.34,.2),s.blade));const i=Gt(os(1.2,8.5,1.15,.8),s.handle);i.position.y=-5.4,t.add(i);for(let a=0;a<3;a++){const r=Gt(new Qt(.35,.35,2,10),s.accent);r.rotation.x=Math.PI/2,r.position.set(0,-2.5-a*3,0),t.add(r)}return{group:t,tipY:14.6,tipX:5.4,gripRadius:1.3}},kunai(s){const t=new oe,e=new Vn;e.moveTo(0,0),e.quadraticCurveTo(-2.4,3.2,0,11),e.quadraticCurveTo(2.4,3.2,0,0),e.closePath();const n=Gt(Zn(e,.5,.35),s.blade);n.position.y=.4,t.add(n);const i=Gt(new Qt(.9,.9,.6,14),s.accent);t.add(i);const a=Gt(new Qt(.75,.8,9,14),s.handle);a.position.y=-4.8,t.add(a);const r=[];for(let l=0;l<=120;l++){const h=l/120,u=h*Math.PI*2*9;r.push(new P(Math.cos(u)*.86,-.6-h*8.4,Math.sin(u)*.86))}const o=Gt(new uh(new xf(r),240,.16,5,!1),s.blade);t.add(o);const c=Gt(new yn(1.7,.4,10,28),s.accent);return c.position.y=-11,t.add(c),{group:t,tipY:11.4,tipX:0,gripRadius:.9,ringAt:new P(0,-11,0)}}};function Nc(s,t){const e=(Qu[s]||Qu.tactical)(t),n=new Re;return n.position.set(e.tipX,e.tipY,0),e.group.add(n),e.tip=n,e.type=s,e}function Lf(s,t,e=1.3){const n=new oe,i=.82,a=e+i*.9;for(let v=0;v<4;v++){const g=Math.PI*1.32,m=new dt(new yn(a,i*(v===3?.82:1),8,18,g),s);m.rotation.x=Math.PI/2,m.rotation.z=-Math.PI/2+(Math.PI*2-g)/2+Math.PI,m.position.y=-1.6-v*1.95;const x=new dt(new Ri(i*.98,10,8),s);x.position.set(Math.cos(g)*a,Math.sin(g)*a,0),m.add(x),n.add(m)}const r=new dt(new An(2,4.6,6,14),s);r.scale.set(1.25,1,.62),r.position.set(-.6,-5,-2.25),n.add(r);const o=new dt(new An(1.15,6,6,12),s);o.position.set(1.9,-4.6,-.6),o.rotation.z=.05,n.add(o);const c=new dt(new An(.95,2.6,6,12),s);c.position.set(-1.6,-.9,-1.2),c.rotation.set(.6,0,.9),n.add(c);const l=new dt(new An(.88,2,6,12),s);l.position.set(-.6,-.2,.9),l.rotation.set(1.3,0,.6),n.add(l);const h=new oe;h.position.set(-.4,-6.5,-3.2),h.rotation.x=-1.15;const u=new dt(new Qt(2.15,2.3,5,18),s);u.position.y=-2,u.scale.set(1.15,1,.85),h.add(u);const f=new dt(new yn(2.55,.55,8,24),t);f.rotation.x=Math.PI/2,f.position.y=-4.4,f.scale.set(1.12,.85,1),h.add(f);const d=new dt(new Qt(2.9,3.4,26,20),t);d.position.y=-17.5,d.scale.set(1.1,1,.95),h.add(d);const p=new dt(new Qt(3.05,3.1,1.4,20),new te({color:1119256,roughness:.6}));return p.position.y=-9,p.scale.set(1.1,1,.95),h.add(p),n.add(h),n}function Df(){const s=document.createElement("canvas");s.width=128,s.height=128;const t=s.getContext("2d");t.fillStyle="#2b323b",t.fillRect(0,0,128,128);for(let n=0;n<2e3;n++)t.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.06})`,t.fillRect(Math.random()*128,Math.random()*128,2,2);t.strokeStyle="rgba(0,0,0,0.25)";for(let n=0;n<128;n+=4)t.beginPath(),t.moveTo(0,n),t.lineTo(128,n+2),t.stroke();const e=new pa(s);return e.colorSpace=Ne,e.wrapS=e.wrapT=Kn,e.repeat.set(2,3),new te({map:e,roughness:.85,metalness:.05})}const Al=360,Cl=200,sa=new Map,Mo=[];let In=null,_i=null,Zs=null,If=null,td=!1,Rl=!1;function gy(){if(In||td)return!!In;try{const s=document.createElement("canvas");s.width=Al,s.height=Cl,In=new ff({canvas:s,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"}),In.setPixelRatio(1),In.setSize(Al,Cl,!1),In.outputColorSpace=Ne,In.toneMapping=Co,In.toneMappingExposure=1.15,In.setClearColor(0,0),_i=new ia;const t=new nr(In);_i.environment=t.fromScene(new Pf,.04).texture,_i.environmentIntensity=1.05,new fh().load("assets/env/studio.jpg",i=>{i.mapping=Ja,i.colorSpace=Ne,_i.environment=t.fromEquirectangular(i).texture,_i.environmentIntensity=1.25,i.dispose()});const e=new or(16777215,2.4);e.position.set(-2,4,5);const n=new or(10469631,2);return n.position.set(4,1,-3),_i.add(e,n,new mh(16777215,3359846,.7)),Zs=new cn(28,Al/Cl,1,1e3),If=Df(),!0}catch{return td=!0,!1}}function vy(s){s.traverse(t=>{t.geometry&&t.geometry.dispose()})}function xy(s){const t=ie(s);if(!t)return null;const e=new oe,n=[];if(t.slot==="gloves"){const h=ja(t.skin,"gloves"),u=ja("factory","knife");n.push(h,u);const f=Nc("tactical",u),d=Lf(h.handle,If,f.gripRadius),p=new oe;f.group.rotation.y=Math.PI,p.add(f.group,d),p.rotation.set(.35,.9,-.95),e.add(p),h.update&&h.update(1.2)}else{const h=ja(t.skin,"knife");n.push(h);const u=Nc(t.weapon,h),f=new oe;f.add(u.group),f.rotation.set(.12,.42,-Math.PI/2+.32),e.add(f),h.update&&h.update(1.2)}e.updateMatrixWorld(!0);const i=new Ji().setFromObject(e),a=i.getSize(new P),r=i.getCenter(new P);e.position.sub(r);const o=Math.tan(Zs.fov*Math.PI/180/2),c=Math.max(a.y/2/o,a.x/2/(o*Zs.aspect))*1.12+a.z/2;Zs.position.set(0,0,c),Zs.lookAt(0,0,0),_i.add(e),In.render(_i,Zs);const l=In.domElement.toDataURL("image/png");_i.remove(e),vy(e);for(const h of n)h.blade.dispose(),h.handle.dispose(),h.accent.dispose();return l}function Uf(s,t){s.innerHTML=`<img src="${t}" alt="" draggable="false">`,s.classList.add("ready")}function yy(){if(Rl)return;Rl=!0;const s=()=>{let t=Mo.shift();for(;t&&!sa.has(t.id)&&!t.els.some(n=>n.isConnected);)t=Mo.shift();if(!t){Rl=!1;return}let e=sa.get(t.id);if(!e){try{e=xy(t.id)}catch{e=null}e&&sa.set(t.id,e)}if(e)for(const n of t.els)n.isConnected&&Uf(n,e);requestAnimationFrame(s)};requestAnimationFrame(s)}const $n={wrap(s,t){const e=sa.get(s);return e?`<span class="t3d ready" data-thumb="${s}"><img src="${e}" alt="" draggable="false"></span>`:`<span class="t3d" data-thumb="${s}">${t}</span>`},hydrate(s){if(!s||!gy())return;const t=[...s.querySelectorAll(".t3d:not(.ready)")],e=new Map;for(const n of t){const i=n.dataset.thumb;if(sa.has(i)){Uf(n,sa.get(i));continue}e.has(i)||e.set(i,[]),e.get(i).push(n)}for(const[n,i]of e){const a=Mo.find(r=>r.id===n);a?a.els.push(...i):Mo.push({id:n,els:i})}yy()}},jr=new Map;function xn(s,t){const e=parseInt(s.slice(1),16),n=Math.min(255,Math.max(0,(e>>16&255)*t)),i=Math.min(255,Math.max(0,(e>>8&255)*t)),a=Math.min(255,Math.max(0,(e&255)*t));return`rgb(${n|0},${i|0},${a|0})`}const by={facility:"#9aa1a8",temple:"#c79a62",neon:"#1c1f33",castle:"#7a5246",glacier:"#9fc6e6",lab:"#b9c8b6",grid:"#8a939c",station:"#a9b2bd"},_y={water:"#1d6f9a",lava:"#ff5a1a",void:"#5a2aff",toxic:"#6aff2a"};function My(s,t){const e=Je[t],n=va[e.base],i=400,a=180,r=document.createElement("canvas");r.width=i,r.height=a;const o=r.getContext("2d"),c=Tn(ga(s)),l=i*(.42+c()*.16),h=a*.42,u=o.createLinearGradient(0,0,0,h);u.addColorStop(0,e.roof?"#1a1f1a":n.sky.top),u.addColorStop(1,e.roof?"#2a332a":n.sky.horizon),o.fillStyle=u,o.fillRect(0,0,i,a);const f=by[t]||"#888",d=(m,x)=>{o.beginPath(),o.moveTo(m[0][0],m[0][1]);for(const y of m.slice(1))o.lineTo(y[0],y[1]);o.closePath(),o.fillStyle=x,o.fill()};d([[0,a],[i,a],[l+30,h+22],[l-30,h+22]],_y[e.liquid]||"#1d6f9a");const p=o.createLinearGradient(0,a*.5,0,a);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(1,"rgba(0,0,0,0.45)"),o.fillStyle=p,o.fillRect(0,a*.5,i,a*.5),d([[l-30,h-40],[l+30,h-40],[l+30,h+22],[l-30,h+22]],xn(f,.8)),o.fillStyle="#0b0b0b",o.fillRect(l-12,h-10,24,32),o.strokeStyle=e.trim,o.lineWidth=1.5,o.strokeRect(l-12,h-10,24,32),d([[0,0],[l-30,h-40],[l-30,h+22],[0,a]],xn(f,1)),d([[i,0],[l+30,h-40],[l+30,h+22],[i,a]],xn(f,.72)),e.roof&&d([[0,0],[i,0],[l+30,h-40],[l-30,h-40]],xn(f,.45));for(let m=0;m<7;m++){const x=Math.pow(m/7,1.6);for(const y of[-1,1]){const b=y<0?0:i,A=y<0?l-30:l+30,S=b+(A-b)*x,T=0+(h-40)*x,C=a+(h+22-a)*x;o.fillStyle="rgba(0,0,0,0.35)",o.fillRect(S-3*(1-x)-1,T,6*(1-x)+2,C-T);const M=T+(C-T)*.35,_=o.createRadialGradient(S,M,0,S,M,22*(1-x)+4);_.addColorStop(0,e.lamp),_.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=_,o.fillRect(S-30,M-30,60,60)}}o.strokeStyle=e.trim,o.lineWidth=2,o.shadowColor=e.trim,o.shadowBlur=8,o.beginPath(),o.moveTo(0,a*.78),o.lineTo(l-30,h+14),o.moveTo(i,a*.78),o.lineTo(l+30,h+14),o.stroke(),o.shadowBlur=0;const v=[];for(let m=0;m<8;m++){const x=1-Math.pow(m/8,.7),y=Math.sin(m*1.3+c()*2)*.35;v.push({t:x,lat:y})}v.sort((m,x)=>m.t-x.t);for(const m of v){const x=6+m.t*46,y=l+m.lat*i*.6*m.t,b=h+22+a*.62*m.t*.85;o.fillStyle=xn(e.block.color,.55),o.fillRect(y-x*.8,b,x*1.6,x*.9),o.fillStyle=xn(e.block.color,.95),d([[y-x,b],[y-x*.7,b-x*.32],[y+x*.7,b-x*.32],[y+x,b]],xn(e.block.color,1)),o.strokeStyle=e.block.glow||e.block.edge,o.lineWidth=1.2,o.beginPath(),o.moveTo(y-x,b),o.lineTo(y-x*.7,b-x*.32),o.lineTo(y+x*.7,b-x*.32),o.lineTo(y+x,b),o.closePath(),o.stroke()}const g=o.createRadialGradient(i/2,a/2,a*.3,i/2,a/2,i*.7);return g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"rgba(0,0,0,0.5)"),o.fillStyle=g,o.fillRect(0,0,i,a),r.toDataURL("image/jpeg",.82)}function wy(s,t,e=!1,n=null){const i=s+t+(n||"");if(jr.has(i))return jr.get(i);if(n){const A=My(s,n);return jr.set(i,A),A}const a=va[t],r=400,o=180,c=document.createElement("canvas");c.width=r,c.height=o;const l=c.getContext("2d"),h=Tn(ga(s)),u=l.createLinearGradient(0,0,0,o);if(u.addColorStop(0,a.sky.top),u.addColorStop(.62,a.sky.horizon),u.addColorStop(1,a.sky.bottom),l.fillStyle=u,l.fillRect(0,0,r,o),a.sky.stars>0)for(let A=0;A<80*a.sky.stars;A++)l.fillStyle=`rgba(255,255,255,${.3+h()*.7})`,l.fillRect(h()*r,h()*o*.6,1.4,1.4);const f=r*(.25+h()*.5),d=o*(.25+(1-a.sky.sunDir[1])*.25),p=l.createRadialGradient(f,d,0,f,d,90);p.addColorStop(0,a.sky.sun),p.addColorStop(.12,a.sky.sun),p.addColorStop(.2,"rgba(255,255,255,0.25)"),p.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=p,l.fillRect(0,0,r,o),a.sky.planet&&(l.fillStyle="#d9874a",l.beginPath(),l.arc(r*.2,o*.3,34,0,Math.PI*2),l.fill(),l.fillStyle="rgba(0,0,0,0.5)",l.beginPath(),l.arc(r*.2-12,o*.3+6,34,0,Math.PI*2),l.fill()),l.fillStyle=xn(a.fog.color,.75);for(let A=0;A<14;A++){const S=h()*r,T=10+h()*30,C=20+h()*70;l.globalAlpha=.5,l.fillRect(S,o*.62-C,T,C+80)}l.globalAlpha=1;const v=l.createLinearGradient(0,o*.7,0,o);v.addColorStop(0,xn(a.failColor,.5)),v.addColorStop(1,xn(a.failColor,a.fail==="lava"||a.fail==="toxic"?1.1:.8)),l.fillStyle=v,l.fillRect(0,o*.74,r,o);const g=l.createLinearGradient(0,o*.5,0,o*.8);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(.5,a.fog.color+"99"),g.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=g,l.fillRect(0,o*.5,r,o*.3);const m=a.top.base||(a.top.tex==="ice"?"#cdeaff":a.top.tex==="basalt"?"#3a302c":"#9aa"),x=a.side.base||"#556";if(e)for(let A=0;A<4;A++){const S=r*(.15+A*.25)+h()*20,T=o*(.55+A*.08),C=50-A*6,M=46-A*5;l.fillStyle=xn(x,1.1),l.beginPath(),l.moveTo(S-M,T),l.lineTo(S,T-C),l.lineTo(S+M*.2,T-C+4),l.lineTo(S-M*.6,T+8),l.fill(),l.fillStyle=xn(x,.6),l.beginPath(),l.moveTo(S,T-C),l.lineTo(S+M,T),l.lineTo(S+M*.5,T+8),l.lineTo(S+M*.2,T-C+4),l.fill(),l.strokeStyle=a.trim,l.lineWidth=2,l.shadowColor=a.trim,l.shadowBlur=8,l.beginPath(),l.moveTo(S,T-C),l.lineTo(S+M*.2,T-C+4),l.stroke(),l.shadowBlur=0}else{const A=[];for(let S=0;S<9;S++){const T=1-S/9;A.push({x:r*.5+Math.sin(S*.9+h())*r*.32*T,y:o*.5+T*o*.32,s:12+T*42,d:T})}A.sort((S,T)=>S.d-T.d);for(const S of A){const T=S.s,C=S.x,M=S.y;l.fillStyle=xn(x,.75),l.fillRect(C-T,M,T*2,T*.5),l.fillStyle=xn(m,.95+S.d*.15),l.beginPath(),l.moveTo(C-T,M),l.lineTo(C-T*.7,M-T*.32),l.lineTo(C+T*.7,M-T*.32),l.lineTo(C+T,M),l.fill(),l.strokeStyle=a.trim,l.lineWidth=1.5,l.shadowColor=a.trim,l.shadowBlur=6,l.beginPath(),l.moveTo(C-T,M+2),l.lineTo(C+T,M+2),l.stroke(),l.shadowBlur=0}}const y=l.createRadialGradient(r/2,o/2,o*.3,r/2,o/2,r*.7);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(0,0,0,0.55)"),l.fillStyle=y,l.fillRect(0,0,r,o);const b=c.toDataURL("image/jpeg",.82);return jr.set(i,b),b}const Sy=[["TWIRL","FLICK","ROLL"],["DOUBLE TWIRL","AERIAL FLIP","CYCLONE"],["TORNADO","SKY FLIP","HYPER SPIN","ZERO-G"]];function Ty(s){return s<260?"#ffffff":s<400?"#7dffb0":s<600?"#36e2ff":s<850?"#9b7bff":s<1200?"#ff5ad8":"#ff9a2a"}class Ey{constructor(t,e){this.root=t,this.input=e,t.innerHTML=`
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
      </div>`;const n=i=>t.querySelector(i);this.el={flash:n(".hud-flash"),cross:n(".crosshair"),mapname:n(".mapname"),mode:n(".mode"),cp:n(".hud-cp"),fps:n(".hud-fps"),timer:n(".hud-timer"),target:n(".target"),split:n(".hud-split"),tip:n(".hud-tip"),center:n(".hud-center-msg"),trick:n(".hud-trick"),streak:n(".hud-streak"),gain:n(".gain"),num:n(".hud-speed .num"),gauge:n(".speed-gauge i"),keys:n(".hud-keys"),kw:n(".kw"),ka:n(".ka"),ks:n(".ks"),kd:n(".kd"),space:n(".space"),al:n(".al"),ar:n(".ar"),jumps:n(".s-jumps"),sync:n(".s-sync"),coins:n(".s-coins"),cores:n(".s-cores"),coreRow:n(".s-core-row"),stats:n(".hud-stats")},this.last={},this.lastSpeedShown=-1,this.gainTimer=0,this.splitTimer=0,this.currentTip=null,this.applySettings()}applySettings(){const t=et.s;this.root.style.setProperty("--hud-scale",t.hudScale),this.el.keys.classList.toggle("hidden",!t.showKeys),this.el.fps.classList.toggle("hidden",!t.fpsCounter),this.renderCrosshair();const e=this.input.label.bind(this.input);this.el.kw.textContent=e("KeyW"),this.el.ka.textContent=e("KeyA"),this.el.ks.textContent=e("KeyS"),this.el.kd.textContent=e("KeyD")}renderCrosshair(){const t=et.s,e=t.crosshairColor,n="filter: drop-shadow(0 0 2px rgba(0,0,0,.9));";let i="";t.crosshair==="cross"?i=`<svg width="28" height="28" viewBox="0 0 28 28" style="${n}"><path d="M14 4v7M14 17v7M4 14h7M17 14h7" stroke="${e}" stroke-width="2.2"/></svg>`:t.crosshair==="dot"?i=`<svg width="10" height="10" style="${n}"><circle cx="5" cy="5" r="3" fill="${e}"/></svg>`:t.crosshair==="circle"&&(i=`<svg width="30" height="30" style="${n}"><circle cx="15" cy="15" r="9" stroke="${e}" stroke-width="2" fill="none"/><circle cx="15" cy="15" r="1.6" fill="${e}"/></svg>`),this.el.cross.innerHTML=i}setMap(t,e,n,i,a){this.el.mapname.textContent=t,this.el.mode.textContent=e,this.el.cp.innerHTML=n>0?Array.from({length:n},()=>"<i></i>").join(""):"",this.cpCount=n,this.el.coreRow.classList.toggle("hidden",!i),this.coreTotal=i,this.endless=a}setTarget(t){this.el.target.innerHTML=t||""}resetRun(){this.el.timer.textContent=this.endless?"0 m":"READY",this.el.timer.classList.toggle("ready",!this.endless),this.el.cp.querySelectorAll("i").forEach(t=>t.classList.remove("on")),this.el.split.classList.remove("show"),this.el.streak.classList.remove("show"),this.el.coins.textContent="0",this.last={}}onTimerStart(){this.el.timer.classList.remove("ready")}flash(t){const e=this.el.flash;e.style.transition="none",e.style.background=t,e.style.opacity="1",requestAnimationFrame(()=>{e.style.transition="opacity .5s",e.style.opacity="0"})}centerMsg(t,e="#3dff8b"){const n=this.el.center;n.textContent=t,n.style.color=e,n.style.textShadow=`0 0 20px ${e}`,n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}checkpoint(t,e,n,i){const a=this.el.cp.querySelectorAll("i");for(let r=0;r<a.length;r++)a[r].classList.toggle("on",r<t);if(this.centerMsg(`CHECKPOINT ${t}/${e}`),n!=null){const r=this.el.split;if(i!=null){const o=n-i;r.textContent=`${o<=0?"−":"+"}${We(Math.abs(o))}`,r.className="hud-split show "+(o<=0?"good":"bad")}else r.textContent=We(n),r.className="hud-split show neutral";this.splitTimer=2.5}}coin(t){this.el.coins.textContent=t}core(t,e){this.el.cores.textContent=`${t}/${e}`,this.centerMsg("HIDDEN CORE FOUND!","#c77dff")}trick(t,e){const n=Sy[Ue(t,0,2)],i=this.el.trick;i.textContent=n[Math.floor(Math.random()*n.length)]+(e>2?`  ×${e}`:""),i.classList.remove("show"),i.offsetWidth,i.classList.add("show")}trickName(t,e=0){const n=this.el.trick;n.textContent=t+(e>2?`  ×${e}`:""),n.classList.remove("show"),n.offsetWidth,n.classList.add("show")}tip(t){const e=document.body.classList.contains("touch-mode")||this.input.touch&&this.input.touch.active||window.matchMedia&&matchMedia("(pointer: coarse)").matches,n=t?t.text+(e?"|t":""):null;if(n===this.currentTipKey)return;this.currentTipKey=n,this.currentTip=t;const i=this.el.tip;if(!t){i.classList.add("hidden");return}const a=o=>this.input.label(o),r=(e&&t.touch?t.touch:t.text).replace(/\{JUMP\}/g,'<span class="kbd">JUMP</span>').replace(/\{SPACE\}/g,'<span class="kbd">SPACE</span>').replace(/\{W\}/g,`<span class="kbd">${a("KeyW")}</span>`).replace(/\{A\}/g,`<span class="kbd">${a("KeyA")}</span>`).replace(/\{S\}/g,`<span class="kbd">${a("KeyS")}</span>`).replace(/\{D\}/g,`<span class="kbd">${a("KeyD")}</span>`);i.innerHTML=r,i.classList.remove("hidden")}update(t,e){var c;const n=t.player,i=t.run,a=this.el,r=Math.round(n.horizontalSpeed());if(r!==this.lastSpeedShown&&(a.num.textContent=r,a.num.style.color=Ty(r),a.gauge.style.width=`${Ue(r/1500,0,1)*100}%`,this.lastSpeedShown=r),t._lastHudJumps!==i.jumps){if(t._lastHudJumps!=null&&i.jumps>0&&this._prevJumpSpeed!=null){const l=Math.round(i.lastJumpSpeed-this._prevJumpSpeed);Math.abs(l)>=1&&(a.gain.textContent=(l>0?"+":"")+l,a.gain.className="gain "+(l>0?"up":"down"),this.gainTimer=1.2)}this._prevJumpSpeed=i.lastJumpSpeed,t._lastHudJumps=i.jumps}if(this.gainTimer>0&&(this.gainTimer-=e,this.gainTimer<=0&&(a.gain.textContent="")),this.splitTimer>0&&(this.splitTimer-=e,this.splitTimer<=0&&a.split.classList.remove("show")),t.endless){const l=t.endless.meters;this.last.m!==l&&(a.timer.textContent=`${l} m`,this.last.m=l)}else if(i.timer==="running"){const l=(t.tick-i.startTick)*10+t.acc*1e3;a.timer.textContent=We(l)}else i.timer==="ready"&&this.last.timer!=="ready"&&(a.timer.textContent="READY",a.timer.classList.add("ready"));if(this.last.timer=i.timer,i.streak>=3){const l=`HOP STREAK ×${i.streak}`;this.last.streak!==i.streak&&(a.streak.textContent=l,a.streak.classList.add("show"),a.streak.classList.remove("bump"),a.streak.offsetWidth,a.streak.classList.add("bump"),this.last.streak=i.streak)}else this.last.streak&&(a.streak.classList.remove("show"),this.last.streak=0);this.last.jumps!==i.jumps&&(a.jumps.textContent=i.jumps,this.last.jumps=i.jumps);const o=i.turnTicks>30?Math.round(i.syncTicks/i.turnTicks*100):0;if(this.last.sync!==o&&(a.sync.textContent=o+"%",this.last.sync=o),et.s.showKeys){const l=this.input,h=l.moveAxes();a.kw.classList.toggle("on",h.forward>.3),a.ks.classList.toggle("on",h.forward<-.3),a.ka.classList.toggle("on",h.side<-.3),a.kd.classList.toggle("on",h.side>.3),a.space.classList.toggle("on",l.jumpHeld());const u=t.player.yaw-((c=this._lastYaw)!=null?c:t.player.yaw);this._lastYaw=t.player.yaw,a.al.classList.toggle("on",u>.002),a.ar.classList.toggle("on",u<-.002)}et.s.fpsCounter&&(a.fps.textContent=`${Math.round(t.fps)} FPS`)}}const ed=1.8;class Ay{constructor(t,e,n){this.root=t,this.input=e,this.ui=n,t.innerHTML=`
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
      <button class="tbtn small b-insp" data-role="inspect">${tt.eye}</button>`,this.stick=t.querySelector(".stick"),this.knob=t.querySelector(".stick i"),this.jumpBtn=t.querySelector(".jump"),this.fingers=new Map;const i={passive:!1};t.addEventListener("touchstart",a=>this.onStart(a),i),t.addEventListener("touchmove",a=>this.onMove(a),i),t.addEventListener("touchend",a=>this.onEnd(a),i),t.addEventListener("touchcancel",a=>this.onEnd(a),i),t.addEventListener("pointerdown",a=>{a.pointerType==="mouse"&&this.onStart(this.fakeTouch(a))}),window.addEventListener("pointermove",a=>{a.pointerType==="mouse"&&this.fingers.has("m")&&this.onMove(this.fakeTouch(a))}),window.addEventListener("pointerup",a=>{a.pointerType==="mouse"&&this.fingers.has("m")&&this.onEnd(this.fakeTouch(a))}),window.addEventListener("blur",()=>this.reset())}fakeTouch(t){return{preventDefault(){},changedTouches:[{identifier:"m",clientX:t.clientX,clientY:t.clientY,target:t.target}]}}roleFor(t){const e=t.closest&&t.closest("[data-role]");return e?{role:e.dataset.role,el:e}:t.closest&&t.closest(".zone-move")?{role:"move"}:{role:"look"}}onStart(t){t.preventDefault();const e=this.input.touch;e.active=!0;for(const n of t.changedTouches){const{role:i,el:a}=this.roleFor(n.target),r={role:i,el:a,x:n.clientX,y:n.clientY,ox:n.clientX,oy:n.clientY};switch(this.fingers.set(n.identifier,r),a&&a.classList.add("on"),i){case"move":this.stick.style.display="block",this.stick.style.left=n.clientX+"px",this.stick.style.top=n.clientY+"px",this.knob.style.transform="translate(-50%,-50%)";break;case"jump":e.jump=!0,e.jumpPressed=!0;break;case"slash":this.input.mousePressed.add(0);break;case"stab":this.input.mousePressed.add(2);break;case"spin":this.input.pressed.add("KeyQ");break;case"inspect":this.input.pressed.add("KeyF");break;case"cp":this.input.pressed.add("KeyC");break;case"restart":this.input.pressed.add("KeyR");break;case"pause":this.ui.pause();break}}}onMove(t){t.preventDefault();const e=this.input.touch;for(const n of t.changedTouches){const i=this.fingers.get(n.identifier);if(!i)continue;const a=n.clientX-i.x,r=n.clientY-i.y;if(i.x=n.clientX,i.y=n.clientY,i.role==="move"){let c=n.clientX-i.ox,l=n.clientY-i.oy;const h=Math.hypot(c,l);if(h>52*1.6){const v=(h-83.2)/h;i.ox+=c*v,i.oy+=l*v,this.stick.style.left=i.ox+"px",this.stick.style.top=i.oy+"px",c=n.clientX-i.ox,l=n.clientY-i.oy}const u=Math.hypot(c,l),f=8,d=u<f?0:Math.min(1,(u-f)/(52-f));e.moveX=u>0?c/u*d:0,e.moveY=u>0?l/u*d:0;const p=Math.min(1,52/Math.max(u,1));this.knob.style.transform=`translate(calc(-50% + ${c*p}px), calc(-50% + ${l*p}px))`}else(i.role==="look"||i.role==="jump")&&(e.lookDX+=a*ed,e.lookDY+=r*ed)}}onEnd(t){t.preventDefault();const e=this.input.touch;for(const n of t.changedTouches){const i=this.fingers.get(n.identifier);i&&(this.fingers.delete(n.identifier),i.el&&i.el.classList.remove("on"),i.role==="move"?(e.moveX=0,e.moveY=0,this.stick.style.display="none"):i.role==="jump"&&([...this.fingers.values()].some(a=>a.role==="jump")||(e.jump=!1)))}}show(t){this.root.classList.toggle("hidden",!t),document.body.classList.toggle("touch-mode",!!t),t||this.reset()}reset(){const t=this.input.touch;t.moveX=0,t.moveY=0,t.jump=!1,this.fingers.clear(),this.stick.style.display="none",this.root.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))}}const je=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);let Gi=0;const qs='<span class="key-ico"></span>';function wo(s,t=++Gi){const e=qn[s]?qn[s].color:"#888";return`<svg viewBox="0 0 100 86" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="cb${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="#2a1a10"/></linearGradient>
    <linearGradient id="cl${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="${e}"/><stop offset="1" stop-color="#3a2410"/></linearGradient></defs>
    <path d="M10 40 L90 40 L86 80 Q50 86 14 80 Z" fill="url(#cb${t})" stroke="#1a0f08" stroke-width="2"/>
    <path d="M8 40 Q10 12 50 10 Q90 12 92 40 Z" fill="url(#cl${t})" stroke="#1a0f08" stroke-width="2"/>
    <rect x="44" y="34" width="12" height="18" rx="2" fill="#1a0f08"/><rect x="47" y="38" width="6" height="8" rx="1" fill="${e}"/>
    <path d="M22 14 L22 80 M78 14 L78 80" stroke="#1a0f08" stroke-width="4" opacity=".55"/>
  </svg>`}function ls(s){if(s<=0)return"READY";const t=Math.floor(s/36e5),e=Math.floor(s%36e5/6e4),n=Math.floor(s%6e4/1e3);return t?`${t}h ${e}m`:e?`${e}m ${n}s`:`${n}s`}function cs(s,t=""){return`<span class="price ${t}"><span class="coin-ico"></span>${_e(s)}</span>`}function Cy(s){const t=s.prototype;t.topbar=function(e=null,n=""){const i=et.data;It.ensure();const a=ta(i.level),r=Math.min(100,i.xp/vs(i.level)*100),o=It.pending(),c=ft.ensureMissions().list.filter(d=>!d.claimed&&d.progress>=d.target).length+(ft.canClaimStreak()?1:0),l=d=>d?`<span class="badge">${d>9?"9+":d}</span>`:"",h=this.navActive||"home",u=[["home","PLAY",tt.play],["shop","SHOP",tt.gift],["crates","CRATES",tt.crate],["loadout","LOADOUT",tt.knife],["pass","HOP PASS",tt.star],["missions","MISSIONS",tt.list]],f={shop:It.deals().featured&&!It.deals().featured.bought?"!":0,crates:(o.freeCrate?1:0)+o.tokens,pass:o.pass,missions:c};return`
      <div class="topbar">
        ${e?`<button class="btn ghost small back-btn" data-back="${e}">${tt.back} BACK</button>${n?`<div class="page-title title-sm">${n}</div>`:""}`:'<div class="logo brand"><span class="l1">AIRSTRAFE</span></div>'}
        <nav class="mainnav">${u.map(([d,p,v])=>`<button class="navbtn ${h===d?"on":""}" data-nav="${d}">${v}<span>${p}</span>${f[d]?l(f[d]):""}</button>`).join("")}</nav>
        <div class="spacer"></div>
        <div class="wallet">
          <button class="chip coins-chip" data-nav="shop" title="Credits"><span class="coin-ico"></span><b class="coin-val">${_e(i.coins)}</b><i class="plus">+</i></button>
          <button class="chip keys-chip" data-nav="packs" title="Keys">${qs}<b class="key-val">${It.keys}</b><i class="plus">+</i></button>
        </div>
        <div class="profile" title="${a.name}">
          <div class="rank-emblem" style="--rc:${a.color}"><span>${i.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${a.color}">${a.name}</div><div class="xpbar"><i style="width:${r}%"></i></div></div>
        </div>
        <button class="icon-btn b-settings" title="Settings">${tt.gear}</button>
      </div>`},t.refreshTopbar=function(){const e=this.q(".topbar")||this.q(".h4-top");if(!e)return;const n=et.data,i=e.querySelector(".coin-val");i&&(i.textContent=_e(n.coins));const a=e.querySelector(".key-val");a&&(a.textContent=It.keys);const r=ta(n.level),o=e.querySelector(".rank-emblem");o&&(o.style.setProperty("--rc",r.color),o.querySelector("span").textContent=n.level);const c=e.querySelector(".xpbar i");c&&(c.style.width=Math.min(100,n.xp/vs(n.level)*100)+"%")},t.bindTopbar=function(){this.on(".b-settings","click",()=>this.showSettings(this.screen)),this.on("[data-back]","click",e=>{lt.uiBack(),e.currentTarget.dataset.back==="pause"?this.showPause():this.showMenu()}),this.on("[data-nav]","click",e=>this.go(e.currentTarget.dataset.nav))},t.go=function(e){e==="home"?this.showMenu():e==="shop"?this.showShop("featured"):e==="packs"?this.showShop("packs"):e==="crates"?this.showCrates():e==="loadout"?this.showLoadout():e==="pass"?this.showPass():e==="missions"&&this.showMissions()},t.menuMaps=function(){return[...pn,...ni]},t.menuMapId=function(){const e=this.menuMaps(),n=et.data.menuMap;return n&&e.some(a=>a.id===n)?n:(this.nextCampaignMap()||e[e.length-1]||pn[0]).id},t.showMenu=function(){document.body.classList.remove("in-game"),this.screen="menu",this.navActive="home",this.hudRoot.classList.add("hidden"),this.touch.show(!1);const e=this.game,n=this.menuMapId();(e.state!=="menu"||!e.data||e.data.id!==n)&&(e.state!=="menu"&&e.toMenu(),e.setupMenuScene(n)),e.showViewmodelInMenu=!0,e.viewmodel.showcaseHand=!1,e.viewmodel.setShowcase(!1),this.restoreEquip();const i=et.data;It.ensure();const r=It.deals().featured,o=ie(r.item),c=It.chests(),l=It.pending(),u=ft.ensureMissions().list.filter(D=>!D.claimed&&D.progress>=D.target).length+(ft.canClaimStreak()?1:0),f=ta(i.level),d=Math.min(100,i.xp/vs(i.level)*100),p=this.menuMaps(),v=io(n)||pn[0],g=!!v.surf,m=(va[v.style?Je[v.style].base:v.theme]||{}).name||"",x=g?{name:"SURF",color:"#2f7bff",id:"S"}:hs[v.tier-1],y=i.maps[v.id]||{},b=Math.min(3,y.medal||0),A=p.findIndex(D=>D.id===v.id),S=!i.tutorialDone,T=D=>D?`<span class="h4-badge">${D>9?"9+":D}</span>`:"",C=!this._menuQuiet;this._menuQuiet=!1,this.html(`
      <div class="screen home home4 ${C?"intro":""}">
        <div class="h4-shade"></div>
        <header class="h4-top">
          <div class="h4-logo"><span class="a">AIR</span><span class="b">STRAFE</span><i class="hopdot"></i></div>
          <div class="spacer"></div>
          <button class="h4-pill coins-chip" data-nav="shop"><span class="coin-ico"></span><b class="coin-val">${_e(i.coins)}</b><i>+</i></button>
          <button class="h4-pill keys-chip" data-nav="packs">${qs}<b class="key-val">${It.keys}</b><i>+</i></button>
          <div class="h4-level" title="${f.name}"><b>${i.level}</b><span><em style="color:${f.color}">${f.name}</em><i><u style="width:${d}%"></u></i></span></div>
          <button class="h4-icon b-settings" title="Settings">${tt.gear}</button>
        </header>

        <section class="h4-map h4-tilt">
          ${S?`
            <div class="h4-tier" style="--tc:#2bb673">FIRST TIME?</div>
            <div class="h4-name solo">TRAINING</div>
            <div class="h4-info">Learn to bunny hop in about 2 minutes</div>
            <div class="h4-playwrap"><button class="h4-play b-play"><i class="stripes"></i><i class="shine"></i>${tt.play}<span>START</span></button></div>
            <div class="h4-subs"><button class="h4-sub b-maps">${tt.grid}MAPS</button><button class="h4-sub b-skip">SKIP</button></div>
          `:`
            <div class="h4-tier" style="--tc:${x.color}">${g?"SURF":`TIER ${x.id} · ${x.name}`}</div>
            <div class="h4-switch">
              <button class="h4-arrow b-prev" ${p.length<2?"disabled":""} aria-label="Previous map">${tt.back}</button>
              <div class="h4-name"><span class="${v.name.length>14?"xlong":v.name.length>10?"long":""}">${je(v.name)}</span><small>MAP ${A+1} / ${p.length}${m?" · "+je(m.toUpperCase()):""}</small></div>
              <button class="h4-arrow next b-next" ${p.length<2?"disabled":""} aria-label="Next map">${tt.back}</button>
            </div>
            <div class="h4-info"><span class="h4-stars">${"★".repeat(b)}<em>${"★".repeat(3-b)}</em></span><span>${y.best?"BEST "+We(y.best):"NOT CLEARED YET"}</span></div>
            <div class="h4-playwrap"><button class="h4-play b-play"><i class="stripes"></i><i class="shine"></i>${tt.play}<span>PLAY</span></button></div>
            <div class="h4-subs">
              <button class="h4-sub b-maps">${tt.grid}ALL MAPS</button>
              <button class="h4-sub b-daily">${tt.calendar}DAILY</button>
              <button class="h4-sub b-endless">${tt.infinity}ENDLESS</button>
            </div>`}
        </section>

        <section class="h4-right">
          <button class="h4-card h4-deal h4-tilt b-deal" style="--rc:${o.rarity.color}">
            <div class="h4-cap"><b>HOT DEAL</b><span class="timer rot" data-until="${Date.now()+It.msToRotation()}">${ls(It.msToRotation())}</span></div>
            <div class="art"><i class="rays"></i><i class="spark s1"></i><i class="spark s2"></i><i class="spark s3"></i>${$n.wrap(r.item,js(o.weapon,Ks(o.skin),++Gi))}${r.bought?"":`<span class="h4-off">-${r.off}%</span>`}</div>
            <div class="row">
              <div><div class="rar" style="color:${o.rarity.color}">${o.rarity.name}</div><div class="nm">${je(o.skinName)}</div><div class="wp">${je(o.weaponName)}</div></div>
              <div class="pr">${r.bought?'<b class="owned">OWNED</b>':`<s>${_e(r.base)}</s>${cs(r.price)}`}</div>
            </div>
          </button>
          <div class="h4-card h4-chests h4-tilt">
            <div class="h4-cap"><b>CHESTS</b><span>${c.some(Boolean)?"":"Win runs to earn"}</span></div>
            <div class="chest-row">${c.map((D,O)=>this.chestSlot(D,O)).join("")}</div>
          </div>
        </section>

        <div class="h4-speedo"><div class="lbl"><i class="rec"></i>LIVE DEMO RUN</div><b class="v">0</b><small>U/S</small><div class="bar"><i></i></div></div>
        <nav class="h4-dock">
          <button class="h4-dbtn b-loadout" style="--dc:#7c5cff"><span class="ic">${tt.knife}</span><span>LOADOUT</span></button>
          <button class="h4-dbtn b-shop" style="--dc:#ff8a1f"><span class="ic">${tt.gift}</span><span>SHOP</span>${T(r.bought?0:1)}</button>
          <button class="h4-dbtn b-crates" style="--dc:#2bb673"><span class="ic">${tt.crate}</span><span>CRATES</span>${T((l.freeCrate?1:0)+l.tokens)}</button>
          <button class="h4-dbtn b-pass" style="--dc:#2f7bff"><span class="ic">${tt.star}</span><span>HOP PASS</span>${T(l.pass)}</button>
          <button class="h4-dbtn b-missions" style="--dc:#ff4d6d"><span class="ic">${tt.list}</span><span>MISSIONS</span>${T(u)}</button>
        </nav>
      </div>`),this.on("[data-nav]","click",D=>this.go(D.currentTarget.dataset.nav)),this.on(".b-settings","click",()=>this.showSettings("menu"));const M=D=>{if(p.length<2)return;const O=(A+D+p.length)%p.length;et.data.menuMap=p[O].id,et.save(),lt.uiClick&&lt.uiClick(),this.root.querySelector(".home4").classList.add("swap"),this._menuQuiet=!0,setTimeout(()=>this.showMenu(),120)};this.on(".b-prev","click",()=>M(-1)),this.on(".b-next","click",()=>M(1)),this.on(".b-play","click",()=>{S?this.startMode({type:"tutorial",id:"tutorial"}):this.startMode({type:g?"surf":"campaign",id:v.id})}),this.on(".b-skip","click",()=>{et.data.tutorialDone=!0,et.save(!0),this.showMenu()}),this.on(".b-maps","click",()=>this.showMaps(g?"surf":"campaign")),this.on(".b-daily","click",()=>this.startMode({type:"daily",id:"daily"})),this.on(".b-endless","click",()=>this.startMode({type:"endless",id:"endless"})),this.on(".b-loadout","click",()=>this.showLoadout()),this.on(".b-shop","click",()=>this.showShop("featured")),this.on(".b-crates","click",()=>this.showCrates()),this.on(".b-pass","click",()=>this.showPass()),this.on(".b-missions","click",()=>this.showMissions()),this.on(".b-deal","click",()=>this.showShop("featured")),this.bindChests(),this.startTimers();const _=this.root.querySelector(".h4-speedo .v"),k=this.root.querySelector(".h4-speedo .bar i");cancelAnimationFrame(this._speedoRaf);const F=()=>{if(this.screen!=="menu"||!_||!_.isConnected)return;const D=e.demo?Math.round(e.demo.speed):0;_.textContent=D,_.style.color=D>750?"#ffb02e":D>520?"#ffd94a":"#fff",k.style.width=Math.min(100,D/9)+"%",this._speedoRaf=requestAnimationFrame(F)};F();for(const D of this.root.querySelectorAll(".h4-tilt"))D.addEventListener("pointermove",O=>{if(O.pointerType!=="mouse")return;const V=D.getBoundingClientRect();D.style.setProperty("--ry",(((O.clientX-V.left)/V.width-.5)*9).toFixed(2)+"deg"),D.style.setProperty("--rx",(-((O.clientY-V.top)/V.height-.5)*9).toFixed(2)+"deg")}),D.addEventListener("pointerleave",()=>{D.style.setProperty("--ry","0deg"),D.style.setProperty("--rx","0deg")})},t.compact=function(){return document.body.classList.contains("compact")},t.chestSlot=function(e,n){if(!e)return'<div class="chest-slot empty"><span>EMPTY</span></div>';const i=qn[e.type],a=e.state==="unlocking"?e.unlockAt-Date.now():0,r=e.state==="ready"?"OPEN":e.state==="unlocking"?ls(a):"TAP TO UNLOCK";return`<button class="chest-slot ${e.state}" data-chest="${n}" style="--cc:${i.color}">
      <div class="chest-art">${wo(e.type)}</div>
      <div class="chest-lbl" ${e.state==="unlocking"?`data-until="${e.unlockAt}"`:""}>${r}</div>
    </button>`},t.bindChests=function(){this.on("[data-chest]","click",e=>this.chestModal(+e.currentTarget.dataset.chest))},t.startTimers=function(){clearInterval(this._timer),this._timer=setInterval(()=>{if(this.root.isConnected)for(const e of this.root.querySelectorAll("[data-until]")){const n=+e.dataset.until-Date.now();if(e.textContent=ls(n),n<=0&&(e.classList.contains("chest-lbl")||e.classList.contains("rot"))){this.refreshScreen();return}}},1e3)},t.refreshScreen=function(){this.screen==="menu"?this.showMenu():this.screen==="shop"&&this.showShop(this.shopTab)},t.chestModal=function(e){const n=It.chests()[e];if(!n)return;const i=qn[n.type],a=It.chests().some(d=>d&&d.state==="unlocking"),r=document.createElement("div");r.className="modal-wrap";const o=It.skipCost(e);r.innerHTML=`
      <div class="modal panel chest-modal" style="--cc:${i.color}">
        <div class="chest-big">${wo(n.type)}</div>
        <h2 style="color:${i.color}">${i.name.toUpperCase()}</h2>
        <div class="chest-odds">
          <span><span class="coin-ico"></span>${i.credits[0]}–${i.credits[1]}</span>
          <span>${qs}${i.keys[0]}–${i.keys[1]}</span>
          ${i.crate?`<span>${tt.crate} ${Math.round(i.crate*100)}% crate</span>`:""}
          <span>${tt.knife} ${Math.round(i.skin*100)}% skin</span>
        </div>
        <div class="actions">
          ${n.state==="ready"?'<button class="btn gold big b-open">OPEN CHEST</button>':""}
          ${n.state==="locked"&&!a?`<button class="btn primary b-start">START UNLOCK · ${ls(i.time)}</button>`:""}
          ${n.state==="locked"&&a?'<div class="muted">Another chest is unlocking. Open it first or skip with keys.</div>':""}
          ${n.state!=="ready"?`<button class="btn gold b-skip" ${It.keys>=o?"":"disabled"}>OPEN NOW · ${o} ${qs}</button>`:""}
          <button class="btn ghost b-close">CLOSE</button>
        </div>
      </div>`,document.getElementById("overlay").appendChild(r),$n.hydrate(r);const c=()=>r.remove();r.querySelector(".b-close").addEventListener("click",c);const l=d=>{const p=It.openChest(e,d);if(c(),!p){lt.error();return}lt.coinsBurst(),this.rewardModal(`${i.name.toUpperCase()} OPENED`,p,i.color)},h=r.querySelector(".b-open");h&&h.addEventListener("click",()=>l(!1));const u=r.querySelector(".b-skip");u&&u.addEventListener("click",()=>l(!0));const f=r.querySelector(".b-start");f&&f.addEventListener("click",()=>{It.startUnlock(e),lt.uiClick(),c(),this.refreshScreen()})},t.rewardModal=function(e,n,i="#ffcc33"){const a=(n.items||[]).filter(Boolean),r=document.createElement("div");r.className="modal-wrap reward-wrap";const o=a.reduce((u,f)=>Math.max(u,ie(f.item).rarityIndex),-1),c=o>=0?ys[o].color:i;r.innerHTML=`
      <div class="reveal" style="--rc:${c}">
        <div class="rays"></div>
        <h2 style="color:${i};text-shadow:0 0 26px ${i}">${e}</h2>
        <div class="reward-grid">
          ${n.credits?`<div class="rw-card"><span class="coin-ico big"></span><b>+${_e(n.credits)}</b><small>CREDITS</small></div>`:""}
          ${n.keys?`<div class="rw-card"><span class="key-ico big"></span><b>+${n.keys}</b><small>KEYS</small></div>`:""}
          ${Object.entries(n.tokens||{}).map(([u,f])=>`<div class="rw-card">${$a(Mi.find(d=>d.id===u).color,"rt"+ ++Gi)}<b>+${f}</b><small>${je(Mi.find(d=>d.id===u).name.toUpperCase())}</small></div>`).join("")}
          ${a.map(u=>this.itemCard(u,{noEq:!0})).join("")}
        </div>
        <div class="actions" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          ${a.length===1?'<button class="btn primary b-eq">EQUIP</button>':""}
          <button class="btn gold b-collect">COLLECT</button>
        </div>
      </div>`,document.getElementById("overlay").appendChild(r),$n.hydrate(r),lt.reveal(Math.max(2,o)),o>=4&&pe.happytime(),a.length===1&&(this.game.showViewmodelInMenu=!0,this.previewItem(a[0].item));const l=()=>{r.remove(),this._equipKey=null,this.restoreEquip(),this.refreshScreen(),this.refreshTopbar()};r.querySelector(".b-collect").addEventListener("click",()=>{lt.coinsBurst(),l()});const h=r.querySelector(".b-eq");h&&h.addEventListener("click",()=>{ft.equip(a[0].uid),this.toast("Equipped!","good",tt.check),l()})},t.confirmBuy=function(e,n,i){if(!e.dataset.armed){e.dataset.armed="1";const a=e.innerHTML;e.innerHTML=`CONFIRM ${n}`,e.classList.add("armed"),setTimeout(()=>{e.isConnected&&e.dataset.armed&&(delete e.dataset.armed,e.innerHTML=a,e.classList.remove("armed"))},3e3),lt.uiClick();return}delete e.dataset.armed,i()},t.showShop=function(e="featured"){this.screen="shop",this.navActive="shop",this.shopTab=e,this.game.showViewmodelInMenu=!1;const n=It.deals(),i=[["featured","FEATURED"],["deals","DEALS"],["skins","ITEM SHOP"],["packs","KEYS & PACKS"]];let a="";e==="featured"?a=this.shopFeatured(n):e==="deals"?a=this.shopDeals(n):e==="skins"?a=this.shopSkins():a=this.shopPacks(),this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head">
            <div class="tabs">${i.map(([r,o])=>`<button class="tab ${r===e?"active":""}" data-stab="${r}">${o}</button>`).join("")}</div>
            <div style="flex:1"></div>
            <span class="muted small">New stock in <b class="timer rot" data-until="${Date.now()+It.msToRotation()}">${ls(It.msToRotation())}</b></span>
          </div>
          <div class="scroll shop-body" style="flex:1">${a}</div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-stab]","click",r=>this.showShop(r.currentTarget.dataset.stab)),this.on("[data-buydeal]","click",r=>{const o=r.currentTarget.dataset.buydeal,c=o==="featured"?n.featured:n.deals[+o];this.confirmBuy(r.currentTarget,_e(c.price),()=>{const l=It.buyDeal(o==="featured"?"featured":+o);if(!l){lt.error(),this.toast("Not enough credits — finish runs and open chests to earn more","info");return}lt.gem(),this.rewardModal("PURCHASED",{items:[l]})})}),this.on("[data-buyskin]","click",r=>{const o=r.currentTarget.dataset.buyskin;this.confirmBuy(r.currentTarget,_e(It.priceOf(o)),()=>{const c=It.buySkin(o);if(!c){lt.error(),this.toast("Not enough credits","info");return}lt.gem(),this.rewardModal("PURCHASED",{items:[c]})})}),this.on("[data-bundle]","click",r=>{const o=Ys.find(c=>c.id===r.currentTarget.dataset.bundle);this.confirmBuy(r.currentTarget,_e(o.price),()=>{const c=It.buyBundle(o.id);if(!c){lt.error(),this.toast("Not enough credits","info");return}lt.gem(),this.rewardModal(o.name.toUpperCase(),c,o.color)})}),this.on("[data-knife]","click",r=>{this.shopKnife=r.currentTarget.dataset.knife,this.showShop("skins")}),this.on(".b-refresh","click",r=>{this.confirmBuy(r.currentTarget,_e(It.refreshCost()),()=>{It.refreshDeals()?(lt.purchase(),this.showShop("deals")):(lt.error(),this.toast("Not enough credits","info"))})}),this.on("[data-preview]","click",r=>{const o=r.currentTarget.dataset.preview;this.previewModal(o)}),this.startTimers()},t.dealCard=function(e,n,i=!1){const a=ie(e.item);return`<div class="shop-card ${i?"big":""} ${a.rarity.id}" style="--rc:${a.rarity.color}">
      <button class="shop-art" data-preview="${e.item}">${$n.wrap(e.item,js(a.weapon,Ks(a.skin),++Gi))}<span class="off">-${e.off}%</span>${ai[a.skin].fx?'<span class="fx-tag">ANIMATED</span>':""}</button>
      <div class="shop-info"><div class="rar" style="color:${a.rarity.color}">${a.rarity.name}</div><div class="nm">${je(a.skinName)}</div><div class="wp">${je(a.weaponName)}</div></div>
      <div class="shop-buy">${e.bought?'<b class="owned">OWNED</b>':`<s>${_e(e.base)}</s><button class="btn gold small" data-buydeal="${n}">${cs(e.price)}</button>`}</div>
    </div>`},t.shopFeatured=function(e){const n=Ys.find(r=>r.id==="starter"),i=e.featured,a=ie(i.item);return`
      <div class="featured-grid">
        <div class="hero-offer" style="--rc:${a.rarity.color}">
          <div class="hero-label">HOT DEAL · SIGNATURE FINISH · ROTATES EVERY 4H</div>
          <button class="hero-art" data-preview="${i.item}">${$n.wrap(i.item,js(a.weapon,Ks(a.skin),++Gi))}<span class="off big">-${i.off}%</span></button>
          <div class="hero-meta"><div><div class="rar" style="color:${a.rarity.color}">${a.rarity.name} · ANIMATED · AURA</div><h3>${je(a.skinName)}</h3><div class="wp">${je(a.weaponName)}</div></div>
          <div class="hero-buy">${i.bought?'<b class="owned">OWNED</b>':`<s>${_e(i.base)}</s><button class="btn gold big" data-buydeal="featured">${cs(i.price)}</button>`}</div></div>
        </div>
        <div class="side-offers">
          ${It.bundleAvailable(n)?this.bundleCard(n):this.bundleCard(Ys.find(r=>r.id==="apex3"))}
          ${this.bundleCard(Ys.find(r=>r.id==="keys15"))}
        </div>
      </div>
      <h3 class="section-title">IN THE SHOP NOW <span class="muted small">rotates every 4 hours</span></h3>
      <div class="shop-grid">${e.stock.slice(0,5).map(r=>this.skinCard(r)).join("")}</div>
      <h3 class="section-title">DEALS</h3>
      <div class="shop-grid">${e.deals.map((r,o)=>this.dealCard(r,o)).join("")}</div>`},t.shopDeals=function(e){return`<div class="shop-grid wide">${this.dealCard(e.featured,"featured",!0)}${e.deals.map((n,i)=>this.dealCard(n,i,!0)).join("")}</div>
      <div class="refresh-row"><button class="btn b-refresh">${tt.refresh} NEW DEALS · ${cs(It.refreshCost())}</button><span class="muted small">Deals also refresh every day at midnight.</span></div>`},t.skinCard=function(e){const n=ie(e),i=It.owns(e);return`<div class="shop-card ${n.rarity.id}" style="--rc:${n.rarity.color}">
      <button class="shop-art" data-preview="${e}">${$n.wrap(e,js(n.weapon,Ks(n.skin),++Gi))}${ai[n.skin].fx?'<span class="fx-tag">ANIMATED</span>':""}</button>
      <div class="shop-info"><div class="rar" style="color:${n.rarity.color}">${n.rarity.name}</div><div class="nm">${je(n.skinName)}</div><div class="wp">${je(n.weaponName)}</div></div>
      <div class="shop-buy">${i?'<b class="owned">OWNED</b>':`<button class="btn small ${n.rarityIndex>=4?"gold":""}" data-buyskin="${e}">${cs(Sd[n.rarity.id])}</button>`}</div>
    </div>`},t.shopSkins=function(){const e=It.deals();return`<h3 class="section-title">ITEM SHOP <span class="muted small">new stock in <b class="timer rot" data-until="${Date.now()+It.msToRotation()}">${ls(It.msToRotation())}</b> · every skin can also drop from crates</span></h3>
      <div class="shop-grid wide">${e.stock.map(n=>this.skinCard(n)).join("")}</div>`},t.bundleCard=function(e){const n=It.bundleAvailable(e),i=Math.round((1-e.price/e.value)*100),a=e.contents,r=[a.keys?`<span class="bi">${qs}×${a.keys}</span>`:"",...Object.entries(a.tokens||{}).map(([o,c])=>`<span class="bi">${$a(Mi.find(l=>l.id===o).color,"bc"+ ++Gi)}×${c}</span>`),a.skinMin?`<span class="bi">${tt.knife} ${a.skinMin.toUpperCase()}+</span>`:""].join("");return`<div class="bundle-card" style="--bc:${e.color}">
      ${e.tag?`<span class="bundle-tag">${e.tag}</span>`:""}
      <h3>${je(e.name)}</h3>
      <div class="bundle-icons">${r}</div>
      <p>${je(e.desc)}</p>
      <div class="bundle-buy">${i>0?`<span class="save">SAVE ${i}%</span>`:""}${n?`<button class="btn gold" data-bundle="${e.id}">${cs(e.price)}</button>`:'<b class="owned">PURCHASED</b>'}</div>
    </div>`},t.shopPacks=function(){return`<div class="bundle-grid">${Ys.map(e=>this.bundleCard(e)).join("")}</div>`},t.previewModal=function(e){const n=ie(e),i=this.screen;this.game.showViewmodelInMenu=!0,this.game.viewmodel.setShowcase(!0),this.game.viewmodel.showcaseHand=n.slot==="gloves",this.game.viewmodel.showNdc.set(.18,.1),this.previewItem(e);const a=document.createElement("div");a.className="preview-wrap",a.innerHTML=`<div class="preview-panel" style="--rc:${n.rarity.color}">
      <div class="rar" style="color:${n.rarity.color}">${n.rarity.name}${ai[n.skin].fx?" · ANIMATED":""}${ai[n.skin].aura?" · AURA":""}</div>
      <h2>${je(n.skinName)}</h2><div class="wp">${je(n.weaponName)}</div>
      <div class="actions"><button class="btn b-spin">${tt.refresh} SPIN</button><button class="btn b-insp">${tt.eye} INSPECT</button><button class="btn ghost b-back">${tt.back} BACK</button></div>
    </div>`,document.getElementById("overlay").appendChild(a),$n.hydrate(a),this.root.classList.add("dimmed"),a.querySelector(".b-spin").addEventListener("click",()=>{this.game.viewmodel.spin(),lt.trick(1)}),a.querySelector(".b-insp").addEventListener("click",()=>{this.game.viewmodel.inspect(),lt.drawSound()}),a.querySelector(".b-back").addEventListener("click",()=>{a.remove(),this.root.classList.remove("dimmed"),this._equipKey=null,this.restoreEquip(),this.game.showViewmodelInMenu=i==="menu",this.game.viewmodel.showcaseHand=!1,i==="menu"&&this.game.viewmodel.setShowcase(!1)})},t.showPass=function(){this.screen="pass",this.navActive="pass",this.game.showViewmodelInMenu=!1;const e=It.passTier(),n=It.ensure(),i=[];for(let c=1;c<=It.PASS_TIERS;c++){const l=It.passReward(c),h=n.pass.claimed[c],u=c<=e;let f="";if(l.kind==="credits")f='<span class="coin-ico big"></span>';else if(l.kind==="keys")f='<span class="key-ico big"></span>';else if(l.kind==="token")f=$a(Mi.find(p=>p.id===l.crate).color,"pt"+c);else{const p=ie(l.item);f=$n.wrap(l.item,js(p.weapon,Ks(p.skin),++Gi))}const d=l.kind==="item"?ie(l.item).rarity.color:l.kind==="token"?"#38bdf8":l.kind==="keys"?"#ffcc33":"#9aa7b4";i.push(`<div class="pass-card ${u?"unlocked":""} ${h?"claimed":""} ${l.kind==="item"?"big":""}" style="--rc:${d}">
        <div class="pt">${c}</div><div class="pa">${f}</div><div class="pl">${je(l.label)}</div>
        ${h?`<div class="pc">${tt.check}</div>`:u?`<button class="btn gold small" data-claim="${c}">CLAIM</button>`:`<div class="plock">${tt.lock}</div>`}
      </div>`)}this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="pass-head">
            <div><div class="tagline">SEASON 1 · VELOCITY</div><h2>HOP PASS</h2><div class="muted">Earn pass XP from every run. Every tier gives a free reward; tiers 10, 20, 30 and 40 unlock signature knives.</div></div>
            <div class="pass-progress"><div class="pass-ring big" style="--p:${It.passProgress()*100}%"><span>${e}</span></div><div><b>TIER ${e} / ${It.PASS_TIERS}</b><div class="muted small">${Math.round(It.passProgress()*It.PASS_XP)} / ${It.PASS_XP} XP to next tier</div>
            ${It.passClaimable()>1?'<button class="btn gold small b-claimall">CLAIM ALL</button>':""}</div></div>
          </div>
          <div class="pass-track scroll-x">${i.join("")}</div>
        </div>
      </div>`),this.bindTopbar();const a=c=>{const l=It.claimPass(c);return l||null};this.on("[data-claim]","click",c=>{const l=a(+c.currentTarget.dataset.claim);l&&(lt.gem(),l.kind==="item"?this.rewardModal("PASS REWARD",{items:[l.entry]}):this.rewardModal("PASS REWARD",l.kind==="credits"?{credits:l.n}:l.kind==="keys"?{keys:l.n}:{tokens:{[l.crate]:l.n}}),this.showPass())}),this.on(".b-claimall","click",()=>{const c={credits:0,keys:0,tokens:{},items:[]};for(let l=1;l<=e;l++){const h=a(l);h&&(h.kind==="credits"?c.credits+=h.n:h.kind==="keys"?c.keys+=h.n:h.kind==="token"?c.tokens[h.crate]=(c.tokens[h.crate]||0)+h.n:c.items.push(h.entry))}lt.gem(),this.showPass(),this.rewardModal("PASS REWARDS",c)});const r=this.q(".pass-track"),o=r&&r.children[Math.max(0,e-2)];o&&(r.scrollLeft=o.offsetLeft-20)},t.showPause=function(){this.screen="pause";const e=this.game,n=e.run,i=e.data,a=n.timer==="running"?We((e.tick-n.startTick)*10):"--:--.---",r=u=>this.input.label(u),o=i.checkpoints?i.checkpoints.length-1:0,c=i.medals,l=et.data.maps[i.id],h={campaign:"CAMPAIGN",surf:"SURF",tutorial:"TRAINING",daily:"DAILY RUN",endless:"ENDLESS"}[(this.currentMode||{}).type]||"";this.html(`
      <div class="pause-screen">
        <section class="pause-left">
          <div class="pause-map">${je(h)} <b>${je(i.name)}</b></div>
          <div class="pause-title">PAUSED</div>
          <div class="pause-actions">
            <button class="btn primary b-resume"><span>${tt.play} RESUME</span>${this.touchMode?"":'<span class="kbd">CLICK</span>'}</button>
            <button class="btn b-restart"><span>${tt.refresh} RESTART RUN</span>${this.touchMode?"":`<span class="kbd">${r("KeyR")}</span>`}</button>
            ${n.cp>0&&!e.endless?`<button class="btn b-cp"><span>${tt.flag} LAST CHECKPOINT</span>${this.touchMode?"":`<span class="kbd">${r("KeyC")}</span>`}</button>`:""}
            <button class="btn b-set"><span>${tt.gear} SETTINGS</span></button>
            <button class="btn ghost b-quit"><span>${tt.home} EXIT TO LOBBY</span></button>
          </div>
        </section>
        <section class="pause-right">
          <div class="panel pause-card">
            <h4>CURRENT RUN</h4>
            <div class="pause-stats">
              <div class="stat"><div class="k">${e.endless?"Distance":"Time"}</div><div class="v">${e.endless?e.endless.meters+" m":a}</div></div>
              <div class="stat"><div class="k">Top speed</div><div class="v">${Math.round(n.maxSpeed)}</div></div>
              <div class="stat"><div class="k">Jumps</div><div class="v">${n.jumps}</div></div>
              <div class="stat"><div class="k">Checkpoint</div><div class="v">${n.cp} / ${Math.max(0,o)}</div></div>
              <div class="stat"><div class="k">Best streak</div><div class="v">${n.bestStreak}</div></div>
              <div class="stat"><div class="k">Chips</div><div class="v">${n.coins}</div></div>
            </div>
            ${c?`<div class="pause-medals">${[1,2,3,4].map(u=>`<span class="medal-target"><span class="medal m${u}"></span>${We(c[["","bronze","silver","gold","author"][u]])}</span>`).join("")}</div>`:""}
            ${l&&l.best!=null?`<div class="muted small" style="margin-top:8px">PERSONAL BEST <b style="color:#fff">${We(l.best)}</b></div>`:""}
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
      </div>`),this.on(".b-resume","click",()=>this.resume()),this.on(".b-restart","click",()=>{e.restartRun(),this.resume()}),this.on(".b-cp","click",()=>{e.respawn("manual"),this.resume()}),this.on(".b-set","click",()=>this.showSettings("pause")),this.on(".b-quit","click",()=>this.showMenu())},t.showCrates=function(){this.screen="crates",this.navActive="crates",this.game.showViewmodelInMenu=!1;const e=et.data,n=It.ensure(),i=Mi.map((a,r)=>{const o=a.free,c=o?ft.freeCrateReady():e.coins>=a.price,l=o?ft.freeCrateRemaining():0,h=ys.filter(d=>a.weights[d.id]>0).map(d=>`<div><span style="color:${d.color}">${d.name}</span><span>${a.weights[d.id]}%</span></div>`).join(""),u=n.tokens[a.id]||0,f=Ed[a.id];return`<div class="crate-card" style="--cc:${a.color};animation-delay:${r*60}ms">
        ${u?`<span class="token-badge">×${u} OWNED</span>`:""}
        <div class="crate-art"><div class="glow"></div>${$a(a.color,"c"+r)}</div>
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
        <div class="odds">${h}</div>
        <div class="crate-buttons">
          ${u?`<button class="btn primary" data-open="${a.id}" data-method="token">OPEN · OWNED</button>`:""}
          ${o?`<button class="btn good" data-open="${a.id}" data-method="free" ${c?"":"disabled"}>${c?"OPEN FREE":`READY IN <span data-until="${Date.now()+l}">${ls(l)}</span>`}</button>`:`<button class="btn gold" data-open="${a.id}" data-method="credits" ${c?"":"disabled"}>${cs(a.price)}</button>`}
          ${f?`<button class="btn" data-open="${a.id}" data-method="keys" ${It.keys>=f?"":"disabled"}>${f} ${qs}</button>`:""}
        </div>
      </div>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar()}
        <div class="page">
          <div class="page-head"><span class="sub">Every crate can be opened with credits or keys. Earn both by playing — no real money, ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${i}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-open]","click",a=>this.openCrate(a.currentTarget.dataset.open,a.currentTarget.dataset.method)),this.startTimers()}}const Ry=["NO MEDAL","BRONZE","SILVER","GOLD","APEX"],Ze=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);let Py=0;class Nf{constructor(t){this.input=t,this.root=document.getElementById("ui-root"),this.toasts=document.getElementById("toasts"),this.hudRoot=document.getElementById("hud"),this.hud=new Ey(this.hudRoot,t),this.touch=new Ay(document.getElementById("touch"),t,this),this.touch.show(!1),this.hudRoot.classList.add("hidden"),this.screen=null,this.mapTab={campaign:1},this.invTab="knife",this.setTab="gameplay",this.selectedUid=null,this.root.addEventListener("mouseover",e=>{const n=e.target.closest("button");n&&n!==this._hovered&&(this._hovered=n,lt.uiHover())}),this.root.addEventListener("click",e=>{e.target.closest("button")&&lt.uiClick()},!0),t.onLockChange((e,n)=>this.onLockChange(e,n)),ft.on((e,n)=>this.onEconomy(e,n))}setGame(t){this.game=t}get touchMode(){const t=et.s.touchControls;return t==="on"?!0:t==="off"?!1:pe.deviceType()!=="desktop"}html(t){return this.root.innerHTML=t,$n.hydrate(this.root),this.root}q(t){return this.root.querySelector(t)}qa(t){return[...this.root.querySelectorAll(t)]}on(t,e,n){this.qa(t).forEach(i=>i.addEventListener(e,n))}toast(t,e="info",n=null){const i=document.createElement("div");i.className="toast "+e,i.innerHTML=(n||"")+`<span>${t}</span>`,this.toasts.appendChild(i),setTimeout(()=>i.classList.add("out"),2800),setTimeout(()=>i.remove(),3300)}onEconomy(t,e){if(t==="levelup"){lt.levelUp();const n=ta(e.level);this.toast(`LEVEL UP! Level ${e.level} · ${n.name} <b style="color:var(--gold)">+${e.reward}</b>`,"gold",tt.star)}else t==="achievement"?(lt.purchase(),this.toast(`Achievement: <b>${Ze(e.name)}</b> <span style="color:var(--gold)">+${e.reward}</span>`,"gold",tt.trophy)):t==="mission_complete"&&this.toast(`Mission complete: ${Ze(e.text)} — claim it in Missions`,"good",tt.check);["menu","loadout","crates","missions","maps","shop","pass"].includes(this.screen)&&this.refreshTopbar()}topbar(t=null,e="",n=!1){const i=et.data,a=ta(i.level),r=Math.min(100,i.xp/vs(i.level)*100);return`
      <div class="topbar">
        ${t?`<button class="btn ghost small back-btn" data-back="${t}">${tt.back} BACK</button><div class="page-title title-sm" style="font-size:20px">${e}</div>`:n?"":'<div class="logo"><span class="l1">AIRSTRAFE</span></div>'}
        <div class="spacer"></div>
        <div class="profile" title="${a.name}">
          <div class="rank-emblem" style="--rc:${a.color}"><span>${i.level}</span></div>
          <div class="info"><div class="rank-name" style="color:${a.color}">${a.name}</div><div class="xpbar"><i style="width:${r}%"></i></div></div>
        </div>
        <div class="chip coins-chip"><span class="coin-ico"></span><b class="coin-val">${_e(i.coins)}</b></div>
        <button class="icon-btn b-settings" title="Settings">${tt.gear}</button>
      </div>`}refreshTopbar(){const t=this.q(".topbar");if(!t)return;const e=et.data,n=t.querySelector(".coin-val");n&&(n.textContent=_e(e.coins));const i=ta(e.level),a=t.querySelector(".rank-emblem");a&&(a.style.setProperty("--rc",i.color),a.querySelector("span").textContent=e.level);const r=t.querySelector(".rank-name");r&&(r.textContent=i.name,r.style.color=i.color);const o=t.querySelector(".xpbar i");o&&(o.style.width=Math.min(100,e.xp/vs(e.level)*100)+"%")}bindTopbar(){this.on(".b-settings","click",()=>this.showSettings(this.screen)),this.on("[data-back]","click",t=>{lt.uiBack();const e=t.currentTarget.dataset.back;e==="menu"?this.showMenu():e==="pause"?this.showPause():this.showMenu()})}totalStars(){let t=0;for(const e of pn)t+=Math.min(3,(et.data.maps[e.id]||{}).medal||0);return t}showMenu(){this.screen="menu",this.hudRoot.classList.add("hidden"),this.touch.show(!1);const t=this.game;t.state!=="menu"&&(t.toMenu(),t.setupMenuScene(this.menuMapId())),t.showViewmodelInMenu=!0,this.restoreEquip();const e=et.data,i=ft.ensureMissions().list.filter(h=>!h.claimed&&h.progress>=h.target).length+(ft.canClaimStreak()?1:0),a=ft.freeCrateReady(),r=e.daily.day===$i()?e.daily:{best:null,rewarded:!1},o=ft.equippedItem("knife"),c=o?ie(o.item):null,l=this.nextCampaignMap();this.html(`
      <div class="screen">
        <div class="backdrop"></div>
        ${this.topbar(null,"",!0)}
        <div class="menu-main">
          <div class="menu-hero">
            <div class="logo"><span class="l1">AIRSTRAFE</span><span class="l2">BHOP · SURF · SPEED</span></div>
            <div class="tag">Chain perfect hops, carve through the air, never touch the ground.</div>
          </div>
          <button class="play-btn b-play">${tt.play}<div>${e.tutorialDone?"PLAY":"START TRAINING"}<small>${e.tutorialDone?l?"NEXT: "+Ze(l.name.toUpperCase()):"CAMPAIGN":"LEARN TO BHOP IN 2 MINUTES"}</small></div></button>
          <div class="mode-grid">
            <button class="mode-card b-campaign" style="--mc:#36e2ff">${tt.target.replace("<svg",'<svg class="ico"')}<h3>CAMPAIGN</h3><p>${pn.length} bhop courses across 8 worlds.</p><div class="meta">${this.totalStars()} / ${pn.length*3} ★</div></button>
            <button class="mode-card b-surf" style="--mc:#ff3df0">${tt.wave.replace("<svg",'<svg class="ico"')}<h3>SURF</h3><p>Slide along ramps at insane speed.</p><div class="meta">${ni.filter(h=>(e.maps[h.id]||{}).completions).length} / ${ni.length} cleared</div></button>
            <button class="mode-card b-endless" style="--mc:#3dff8b">${tt.infinity.replace("<svg",'<svg class="ico"')}<h3>ENDLESS</h3><p>Infinite procedural course. How far can you go?</p><div class="meta">BEST ${_e(e.endless.best)} m</div></button>
            <button class="mode-card b-daily" style="--mc:#ffcc33">${tt.calendar.replace("<svg",'<svg class="ico"')}<h3>DAILY RUN</h3><p>New course every day. Bonus reward.</p><div class="meta">${r.rewarded?"BEST "+We(r.best):"+500 BONUS AVAILABLE"}</div></button>
          </div>
          <div class="sub-row">
            <button class="btn b-loadout">${tt.knife} LOADOUT</button>
            <button class="btn b-crates" style="position:relative">${tt.crate} CRATES ${a?'<span class="badge">!</span>':""}</button>
            <button class="btn b-missions" style="position:relative">${tt.list} MISSIONS ${i?`<span class="badge">${i}</span>`:""}</button>
          </div>
          <div class="menu-foot">
            <span><kbd>${this.input.label("KeyW")}</kbd><kbd>${this.input.label("KeyA")}</kbd><kbd>${this.input.label("KeyS")}</kbd><kbd>${this.input.label("KeyD")}</kbd> move</span>
            <span><kbd>SPACE</kbd> hold to hop</span>
            <span><kbd>F</kbd> inspect</span>
            <span><kbd>R</kbd> restart</span>
            <span>v${gs.version}</span>
          </div>
        </div>
        ${c?`<div class="showcase-label"><div class="rar" style="color:${c.rarity.color}">${c.rarity.name}</div><div class="nm">${Ze(c.skinName)}</div><div class="wp">${Ze(c.weaponName)}</div></div>`:""}
      </div>`),this.bindTopbar(),this.on(".b-play","click",()=>{et.data.tutorialDone?l?this.startMode({type:"campaign",id:l.id}):this.showMaps("campaign"):this.startMode({type:"tutorial",id:"tutorial"})}),this.on(".b-campaign","click",()=>this.showMaps("campaign")),this.on(".b-surf","click",()=>this.showMaps("surf")),this.on(".b-endless","click",()=>this.startMode({type:"endless",id:"endless"})),this.on(".b-daily","click",()=>this.startMode({type:"daily",id:"daily"})),this.on(".b-loadout","click",()=>this.showLoadout()),this.on(".b-crates","click",()=>this.showCrates()),this.on(".b-missions","click",()=>this.showMissions())}pickMenuMap(){const t=["b03","b06","b09","b11","b12","b10"];return t[Math.floor(Math.random()*t.length)]}nextCampaignMap(){const t=this.totalStars();for(const e of pn){const n=hs[e.tier-1];if(t<n.unlockStars)return null;if(!(et.data.maps[e.id]||{}).completions)return e}return null}restoreEquip(){const t=this.game,e=ft.equippedItem("knife"),n=ft.equippedItem("gloves"),i=(e&&e.item)+"|"+(n&&n.item);this._equipKey!==i&&(this._equipKey=i,t.equipFromSave())}previewItem(t,e=!0){const n=ie(t);if(!n)return;const i=ft.equippedItem("knife"),a=ft.equippedItem("gloves"),r=ie(i.item),o=ie(a.item),c=n.slot==="knife"?n:r,l=n.slot==="gloves"?n:o;this.game.viewmodel.equip(c.weapon,c.skin,l.skin),this._equipKey="preview",e&&setTimeout(()=>this.game.viewmodel.inspect(),250)}showMaps(t){this.screen="maps";const e=et.data,n=this.totalStars(),i=t==="surf",a=this.mapTab[t]||1,r=i?ni:pn.filter(l=>l.tier===a),o=i?"":`<div class="tabs">${hs.map(l=>`<button class="tab ${l.id===a?"active":""} ${n<l.unlockStars?"locked":""}" data-tier="${l.id}" style="${l.id===a?`border-color:${l.color}`:""}">${n<l.unlockStars?tt.lock.replace("<svg",'<svg width="14" height="14"'):""}<span style="color:${l.color}">TIER ${l.id}</span> ${l.name}</button>`).join("")}</div>`,c=r.map((l,h)=>{const u=e.maps[l.id]||{},f=Wl(l),d=va[l.theme];let p=!1,v="";i?h>0&&!(e.maps[ni[h-1].id]||{}).completions&&(p=!0,v=`Finish ${ni[h-1].name}`):n<hs[l.tier-1].unlockStars&&(p=!0,v=`${hs[l.tier-1].unlockStars} ★ required`);const g=f.cores.length?`<span class="cores">${f.cores.map((x,y)=>`<i class="${u.cores&&u.cores[y]?"on":""}"></i>`).join("")}</span>`:"",m=f.medals;return`
        <button class="map-card" data-map="${l.id}" style="--tc:${d.accent};animation-delay:${h*40}ms" ${p?'data-locked="1"':""}>
          <div class="art"><img src="${wy(l.id,l.theme,i,l.style)}" alt=""><div class="num">${i?"S":""}${String(i?h+1:pn.indexOf(l)+1).padStart(2,"0")}</div><div class="theme">${l.style?l.style.toUpperCase():d.name}</div></div>
          <div class="body">
            <div class="row"><span class="name">${Ze(l.name)}</span><span class="medal m${u.medal||0}"></span></div>
            <div class="row"><span>BEST <b class="best">${u.best!=null?We(u.best):"--:--.---"}</b></span>${g}</div>
            <div class="row medal-row">
              <span class="medal-target"><span class="medal m1"></span>${We(m.bronze,!1)}</span>
              <span class="medal-target"><span class="medal m3"></span>${We(m.gold)}</span>
              <span class="medal-target"><span class="medal m4"></span>${We(m.author)}</span>
            </div>
          </div>
          ${p?`<div class="lock">${tt.lock}<span>${v}</span></div>`:""}
        </button>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar("menu",i?"SURF":"CAMPAIGN")}
        <div class="page">
          <div class="page-head">
            ${o}
            <div style="flex:1"></div>
            <span class="stars-total">${tt.star} ${n} / ${pn.length*3}</span>
          </div>
          <div class="scroll" style="flex:1"><div class="map-grid">${c}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-tier]","click",l=>{const h=+l.currentTarget.dataset.tier;this.mapTab[t]=h,this.showMaps(t)}),this.on(".map-card","click",l=>{const h=l.currentTarget;if(h.dataset.locked){lt.error(),this.toast("Locked — earn more stars to unlock","info",tt.lock);return}this.startMode({type:i?"surf":"campaign",id:h.dataset.map})})}startMode(t){this.touchMode||this.input.requestLock(),this.root.innerHTML="",this.screen="loading",this.game.showViewmodelInMenu=!1,this.game.viewmodel.showcaseHand=!1,this.game.viewmodel.setShowcase(!1),document.body.classList.add("in-game"),this.restoreEquip(),this.game.startMode(t)}onModeStarted(t,e){this.screen="play",this.currentMode=t,this.hudRoot.classList.remove("hidden");const n={campaign:"CAMPAIGN",surf:"SURF",tutorial:"TRAINING",daily:"DAILY RUN",endless:"ENDLESS"}[t.type],i=t.type==="endless"?0:e.checkpoints.length-1;if(this.hud.setMap(e.name.toUpperCase(),n,i,e.cores.length,t.type==="endless"),this.hud.applySettings(),this.hud.resetRun(),this.hud.tip(null),e.medals&&t.type!=="tutorial"){const o=et.data.maps[e.id],c=o&&o.best!=null?`PB ${We(o.best)}`:"";this.hud.setTarget(`<span class="medal m3"></span>${We(e.medals.gold)} <span class="medal m4"></span>${We(e.medals.author)} <span style="opacity:.8">${c}</span>`)}else t.type==="endless"?this.hud.setTarget(`BEST ${_e(et.data.endless.best)} m`):this.hud.setTarget("");const a=et.data.maps[e.id],r=a?a.cores.filter(Boolean).length:0;this.hud.el.cores.textContent=`${r}/${e.cores.length}`,this.touchMode?(this.touch.show(!0),this.game.resumeGame&&(this.game.state="play"),pe.gameplayStart()):this.input.locked?pe.gameplayStart():(this.game.state="pause",this.showClickToPlay())}showClickToPlay(){this.screen="click";const t=this.game.data,e=n=>this.input.label(n);this.html(`
      <div class="click-overlay">
        <div class="map-title">${Ze(t.name)}</div>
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
      </div>`),this.q(".click-overlay").addEventListener("click",()=>this.input.requestLock())}onLockChange(t,e){const n=this.game;n&&(t?(this.screen==="click"||this.screen==="pause")&&(this.root.innerHTML="",this.screen="play",n.resumeGame(),n.state="play",n.run.timer==="running"||n.endless,pe.gameplayStart()):e||n.state==="play"&&this.screen==="play"&&this.pause())}pause(){const t=this.game;t.state==="play"&&(t.pauseGame(),this.input.exitLock(),this.showPause())}showPause(){this.screen="pause";const t=this.game,e=t.run,n=e.timer==="running"?We((t.tick-e.startTick)*10):"--:--.---";this.html(`
      <div class="modal-wrap">
        <div class="modal panel pause-menu">
          <h2>PAUSED</h2>
          <div style="text-align:center" class="muted">${Ze(t.data.name)} · ${t.endless?t.endless.meters+" m":n}</div>
          <button class="btn primary big b-resume">${tt.play} RESUME</button>
          <button class="btn b-restart">${tt.refresh} RESTART <span class="kbd" style="margin-left:6px">R</span></button>
          ${e.cp>0&&!t.endless?`<button class="btn b-cp">${tt.flag} LAST CHECKPOINT <span class="kbd" style="margin-left:6px">C</span></button>`:""}
          <button class="btn b-set">${tt.gear} SETTINGS</button>
          <button class="btn ghost b-quit">${tt.home} EXIT TO MENU</button>
        </div>
      </div>`),this.on(".b-resume","click",()=>this.resume()),this.on(".b-restart","click",()=>{t.restartRun(),this.resume()}),this.on(".b-cp","click",()=>{t.respawn("manual"),this.resume()}),this.on(".b-set","click",()=>this.showSettings("pause")),this.on(".b-quit","click",()=>this.showMenu())}resume(){const t=this.game;if(this.touchMode){this.root.innerHTML="",this.screen="play",t.resumeGame(),t.state="play",pe.gameplayStart();return}this.input.requestLock().then(e=>{!e&&!this.input.locked&&this.showClickToPlay()}),this.input.locked||setTimeout(()=>{!this.input.locked&&this.screen==="pause"&&this.showClickToPlay()},400)}async betweenRuns(t){pe.ok&&(this.html('<div class="modal-wrap"><div class="title-sm muted">LOADING…</div></div>'),await pe.requestAd("midgame",{onStart:()=>{lt.setAdMuted(!0)},onEnd:()=>{lt.setAdMuted(!1)}}),lt.setAdMuted(!1)),t()}showFinish(t){this.screen="finish",this.touch.show(!1);const e=this.game,n=t.mode.type==="tutorial",i=e.nextMapDef();let a="";if(t.pb!=null){const c=t.ms-t.pb;a=`<div class="delta ${c<=0?"good":"bad"}">${c<=0?"−":"+"}${We(Math.abs(c))} vs PB</div>`}const r=t.data.medals,o=i&&i.tier&&hs[i.tier-1]&&this.totalStars()<hs[i.tier-1].unlockStars;this.html(`
      <div class="modal-wrap">
        <div class="modal panel finish">
          <div class="fin-cols"><div class="fin-a">
          <h2>${n?"TRAINING COMPLETE":"COURSE COMPLETE"}</h2>
          <div class="medal-wrap">
            <div class="medal big m${t.medal}"></div>
            <div>
              <div class="medal-name" style="color:${["#8d9bb5","#e0995c","#dfe6ee","#ffcc33","#ff7ae0"][t.medal]}">${Ry[t.medal]}</div>
              <div class="time">${We(t.ms)}</div>
              ${a}
              ${t.newPB?'<div style="text-align:center"><span class="new-pb">NEW PERSONAL BEST</span></div>':""}
            </div>
          </div>
          ${r?`<div class="medal-row" style="justify-content:center">${[1,2,3,4].map(c=>`<span class="medal-target"><span class="medal m${c}"></span>${We(r[["","bronze","silver","gold","author"][c]])}</span>`).join("")}</div>`:""}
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
            ${t.chest?`<div class="reward chest-reward" style="--cc:${qn[t.chest].color}"><span class="mini-chest">${wo(t.chest)}</span>+1 ${qn[t.chest].name.toUpperCase()}</div>`:""}
            ${t.chestFull?'<div class="reward" style="border-color:var(--bad)">CHEST SLOTS FULL · OPEN CHESTS IN THE MENU</div>':""}
          </div>
          <div class="actions">
            ${n?`<button class="btn primary big b-cont">${tt.next} CONTINUE</button>`:""}
            ${!n&&i&&!o?`<button class="btn primary b-next">${tt.next} NEXT COURSE</button>`:""}
            <button class="btn b-retry">${tt.refresh} RETRY</button>
            <button class="btn ghost b-menu">${tt.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`),this.countUp(),this.on(".b-cont","click",()=>{this.showMenu(),setTimeout(()=>this.toast("Training complete! +300 credits. Try the Campaign next.","gold",tt.trophy),300)}),this.on(".b-next","click",()=>this.betweenRuns(()=>this.startMode({type:t.mode.type,id:i.id}))),this.on(".b-retry","click",()=>this.betweenRuns(()=>this.startMode(t.mode))),this.on(".b-menu","click",()=>this.showMenu()),t.levelUps&&t.levelUps.length&&this.refreshTopbar()}countUp(){this.qa(".cnt").forEach(t=>{const e=+t.dataset.to,n=performance.now(),i=()=>{const a=Math.min(1,(performance.now()-n)/1100);t.textContent=_e(e*(1-Math.pow(1-a,3))),a<1&&requestAnimationFrame(i)};requestAnimationFrame(i)})}showEndlessOver(t){this.screen="finish",this.touch.show(!1);const e=et.data.coins>=150;this.html(`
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
            ${t.chest?`<div class="reward chest-reward" style="--cc:${qn[t.chest].color}"><span class="mini-chest">${wo(t.chest)}</span>+1 ${qn[t.chest].name.toUpperCase()}</div>`:""}
          </div>
          <div class="actions">
            ${t.canContinue?`<button class="btn gold b-continue" ${e?"":"disabled"}>${tt.bolt} CONTINUE · 150 <span class="coin-ico"></span></button>`:""}
            ${t.canContinue&&pe.rewardedAvailable()?`<button class="btn gold b-continue-ad">${tt.ad} CONTINUE (WATCH AD)</button>`:""}
            <button class="btn primary b-again">${tt.refresh} PLAY AGAIN</button>
            <button class="btn ghost b-menu">${tt.home} MENU</button>
          </div>
          </div></div>
        </div>
      </div>`),this.countUp();const n=()=>{this.root.innerHTML="",this.screen="play",this.game.continueEndless(),this.touchMode?(this.touch.show(!0),pe.gameplayStart()):(this.game.state="pause",this.showClickToPlay(),this.input.requestLock())};this.on(".b-continue","click",()=>{if(!ft.spend(150)){lt.error();return}n()}),this.on(".b-continue-ad","click",async()=>{const i=await pe.requestAd("rewarded",{onStart:()=>lt.setAdMuted(!0),onEnd:()=>lt.setAdMuted(!1)});lt.setAdMuted(!1),i?n():this.toast("No ad available right now — try again later","info")}),this.on(".b-again","click",()=>this.betweenRuns(()=>this.startMode({type:"endless",id:"endless"}))),this.on(".b-menu","click",()=>this.showMenu())}itemCard(t,e={}){const n=ie(t.item);if(!n)return"";const i=et.data.equipped[n.slot]===t.uid,a=Ks(n.skin);return`<button class="item-card ${n.rarity.id} ${e.selected?"selected":""}" data-uid="${t.uid||""}" style="--rc:${n.rarity.color}">
      <div class="thumb">${$n.wrap(t.item,js(n.weapon,a,++Py))}</div>
      <div class="rbar"></div>
      <div class="nm">${Ze(n.skinName)}</div>
      <div class="wp">${Ze(n.weaponName)}</div>
      ${i&&!e.noEq?'<span class="eq">EQUIPPED</span>':""}
      ${t.isNew&&!e.noEq?'<span class="new">NEW</span>':""}
    </button>`}showLoadout(){this.screen="loadout",this.navActive="loadout",this.game.showViewmodelInMenu=!0;const t=et.data,e=this.invTab;this.game.viewmodel.setShowcase(!0),this.game.viewmodel.showcaseHand=e==="gloves",this.game.viewmodel.showNdc.set(.5,.3);const n=t.inventory.filter(c=>{const l=ie(c.item);return l&&l.slot===e}).sort((c,l)=>ie(l.item).rarityIndex-ie(c.item).rarityIndex||l.t-c.t);(!this.selectedUid||!n.find(c=>c.uid===this.selectedUid))&&(this.selectedUid=t.equipped[e]);const i=n.find(c=>c.uid===this.selectedUid)||n[0],a=i?ie(i.item):null,r=i&&t.equipped[e]===i.uid,o=new Set(t.inventory.map(c=>c.item));e==="knife"&&Wa.length*Object.keys(ys).length,this.html(`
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
                <span class="muted">${n.length} items · ${o.size} unique</span>
              </div>
              <div class="scroll" style="flex:1"><div class="inv-grid">${n.map(c=>this.itemCard(c,{selected:i&&c.uid===i.uid})).join("")}</div></div>
            </div>
            ${a?`<div class="panel detail-panel">
              <div class="rar" style="color:${a.rarity.color}">${a.rarity.name}</div>
              <h3>${Ze(a.skinName)}</h3>
              <div class="wp">${Ze(a.weaponName)}</div>
              <div class="muted" style="font-size:15px">${Ze(Td[a.weapon].desc)}</div>
              <div class="stats"><span>HOP COUNTER <b>${_e(i.jumps||0)}</b></span><span>SCRAP VALUE <b>${a.rarity.scrap}</b></span></div>
              <div class="actions">
                <button class="btn ${r?"good":"primary"} b-equip" ${r?"disabled":""}>${r?tt.check+" EQUIPPED":"EQUIP"}</button>
                <button class="btn b-inspect">${tt.eye} INSPECT</button>
                <button class="btn ghost b-scrap" ${r||t.inventory.length<=2?"disabled":""}>${tt.trash} SCRAP +${a.rarity.scrap}</button>
              </div>
            </div>`:""}
          </div>
        </div>
      </div>`),this.bindTopbar(),i&&this.previewItem(i.item),this.on("[data-slot]","click",c=>{this.invTab=c.currentTarget.dataset.slot,this.selectedUid=null,this.showLoadout()}),this.on(".item-card","click",c=>{const l=c.currentTarget.dataset.uid;this.selectedUid=l;const h=et.data.inventory.find(u=>u.uid===l);h&&h.isNew&&(h.isNew=!1,et.save()),this.showLoadout()}),this.on(".b-equip","click",()=>{ft.equip(i.uid),lt.purchase(),this._equipKey=null,this.restoreEquip(),this.showLoadout()}),this.on(".b-inspect","click",()=>this.game.viewmodel.inspect()),this.on(".b-scrap","click",c=>{const l=c.currentTarget;if(!l.dataset.armed){l.dataset.armed="1",l.innerHTML=`CONFIRM SCRAP +${a.rarity.scrap}`,l.classList.add("danger"),setTimeout(()=>{l.isConnected&&(delete l.dataset.armed,l.innerHTML=`${tt.trash} SCRAP +${a.rarity.scrap}`,l.classList.remove("danger"))},3e3);return}const h=ft.scrap(i.uid);h&&(this.toast(`Scrapped for +${h}`,"gold"),this.selectedUid=null,this.showLoadout())})}showCrates(){this.screen="crates",this.game.showViewmodelInMenu=!1;const t=et.data,e=Mi.map((n,i)=>{const a=n.free,r=a?ft.freeCrateReady():t.coins>=n.price,o=a?ft.freeCrateRemaining():0,c=Math.floor(o/36e5),l=Math.floor(o%36e5/6e4),h=ys.filter(u=>n.weights[u.id]>0).map(u=>`<div><span style="color:${u.color}">${u.name}</span><span>${n.weights[u.id]}%</span></div>`).join("");return`<div class="crate-card" style="--cc:${n.color};animation-delay:${i*60}ms">
        <div class="crate-art"><div class="glow"></div>${$a(n.color,"c"+i)}</div>
        <h3>${n.name}</h3>
        <p>${n.desc}</p>
        <div class="odds">${h}</div>
        <button class="btn ${a?"good":"gold"} b-open" data-crate="${n.id}" ${r?"":"disabled"}>
          ${a?r?"OPEN FREE":`READY IN ${c}h ${l}m`:`OPEN · ${_e(n.price)} <span class="coin-ico"></span>`}
        </button>
      </div>`}).join("");this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar("menu","CRATES")}
        <div class="page">
          <div class="page-head"><span class="sub">Earn credits by finishing courses, missions, achievements and daily streaks. No real money — ever.</span></div>
          <div class="scroll" style="flex:1"><div class="crate-grid">${e}</div></div>
        </div>
      </div>`),this.bindTopbar(),this.on(".b-open","click",n=>this.openCrate(n.currentTarget.dataset.crate))}openCrate(t,e="credits"){const n=e==="token"||e==="keys"?It.openCrateWith(t,e):ft.openCrate(t);if(!n){lt.error(),this.toast("Not enough credits","info");return}this.screen="opening";const i=n.crate,a=np(i,50),r=40;a[r]=n.item;const o=a.map(y=>this.itemCard({item:y},{noEq:!0})).join("");this.html(`
      <div class="modal-wrap" style="flex-direction:column;gap:26px">
        <div class="title-sm" style="font-size:22px;color:${i.color}">${i.name.toUpperCase()}</div>
        <div class="reel-wrap"><div class="reel-marker"></div><div class="reel">${o}</div></div>
        <button class="btn ghost small b-skip">SKIP</button>
      </div>`);const c=this.q(".reel"),l=this.q(".reel-wrap"),h=160,u=r*h+h/2-l.clientWidth/2+(Math.random()-.5)*(h*.7),f=5200,d=performance.now();let p=-1,v=!1;const g=y=>1-Math.pow(1-y,4),m=()=>{v||(v=!0,c.style.transform=`translateX(${-u}px)`,setTimeout(()=>this.showReveal(n),350))},x=()=>{if(v)return;const y=Math.min(1,(performance.now()-d)/f),b=g(y)*u;c.style.transform=`translateX(${-b}px)`;const A=Math.floor((b+l.clientWidth/2)/h);A!==p&&(p=A,lt.reelTick(1+(1-y)*.3)),y<1?requestAnimationFrame(x):m()};requestAnimationFrame(x),this.on(".b-skip","click",m)}showReveal(t){const e=ie(t.item);lt.reveal(e.rarityIndex),e.rarityIndex>=4&&pe.happytime(),this.game.showViewmodelInMenu=!0,this.previewItem(t.item,!1);const n=this.game.viewmodel;n.setShowcase(!0),n.showcaseHand=e.slot==="gloves",n.showNdc.set(0,0),this.html(`
      <div class="modal-wrap reveal-wrap" style="--rc:${e.rarity.color}">
        <div class="reveal" style="--rc:${e.rarity.color}">
          <div class="rays"></div>
          <div class="rar">${e.rarity.name}</div>
          <h2>${Ze(e.skinName)}</h2>
          <div class="wp">${Ze(e.weaponName)}</div>
          <div style="height:min(32vh,260px)"></div>
          <div class="actions" style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
            <button class="btn primary b-eq">EQUIP NOW</button>
            <button class="btn b-again">${tt.crate} OPEN ANOTHER</button>
            <button class="btn ghost b-sc">${tt.trash} SCRAP +${e.rarity.scrap}</button>
            <button class="btn ghost b-close">CLOSE</button>
          </div>
        </div>
      </div>`),this.on(".b-eq","click",()=>{ft.equip(t.entry.uid),this._equipKey=null,this.restoreEquip(),this.toast("Equipped!","good",tt.check),this.showCrates()}),this.on(".b-again","click",()=>this.showCrates()),this.on(".b-sc","click",()=>{const i=ft.scrap(t.entry.uid);i&&this.toast(`Scrapped for +${i}`,"gold"),this.showCrates()}),this.on(".b-close","click",()=>this.showCrates())}showMissions(){this.screen="missions",this.navActive="missions",this.game.showViewmodelInMenu=!1;const t=et.data,e=ft.ensureMissions(),n=new Date,a=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n,r=Math.floor(a/36e5),o=Math.floor(a%36e5/6e4),c=((t.streak.count-1)%7+7)%7,l=ft.canClaimStreak(),h=Oa.map((v,g)=>`<div class="streak-day ${g<c||g===c&&!l?"done":""} ${g===c&&l?"today":""}"><span class="muted">DAY ${g+1}</span><b><span class="coin-ico"></span>${v}</b>${g<c||g===c&&!l?tt.check.replace("<svg",'<svg width="16" height="16" style="color:var(--good)"'):""}</div>`).join(""),u=e.list.map((v,g)=>{const m=Math.min(100,v.progress/v.target*100),x=v.progress>=v.target;return`<div class="mission ${x?"done":""}">
        <div class="t">${Ze(v.text)}</div>
        <div>${v.claimed?`<span class="muted">${tt.check.replace("<svg",'<svg width="18" height="18"')} CLAIMED</span>`:x?`<button class="btn good small b-claim" data-i="${g}">CLAIM +${v.reward}</button>`:`<span class="chip"><span class="coin-ico"></span>${v.reward}</span>`}</div>
        <div class="bar"><i style="width:${m}%"></i></div>
        <div class="p">${_e(v.progress)} / ${_e(v.target)}</div>
      </div>`}).join(""),f=Gl.map(v=>`<div class="ach ${t.achievements[v.id]?"on":""}"><div class="ic">${tt.trophy}</div><div><div class="n">${Ze(v.name)}</div><div class="d">${Ze(v.desc)}</div></div><div class="rw"><span class="coin-ico"></span>${v.reward}</div></div>`).join(""),d=Object.keys(t.achievements).length,p=t.stats;this.html(`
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
              <h3>ACHIEVEMENTS <span class="muted" style="font-size:14px">${d} / ${Gl.length}</span></h3>
              <div class="scroll" style="flex:1;display:flex;flex-direction:column;gap:8px">${f}</div>
            </div>
          </div>
        </div>
      </div>`),this.bindTopbar(),this.on(".b-claim","click",v=>{ft.claimMission(+v.currentTarget.dataset.i)&&(lt.purchase(),this.showMissions())}),this.on(".b-streak","click",()=>{const v=ft.claimStreak();v&&(lt.purchase(),this.toast(`Daily reward +${v}`,"gold",tt.gift),this.showMissions())})}showDailyReward(){if(!ft.canClaimStreak())return;const e=((et.data.streak.count-1)%7+7)%7,n=this.screen;this.screen="daily";const i=document.createElement("div");i.className="modal-wrap",i.innerHTML=`
      <div class="modal panel">
        <h2>DAILY REWARD</h2>
        <div class="muted" style="text-align:center">Log in every day to grow your streak — day 7 pays ${Oa[6]} credits!</div>
        <div class="streak-row">${Oa.map((a,r)=>`<div class="streak-day ${r<e?"done":""} ${r===e?"today":""}"><span class="muted">DAY ${r+1}</span><b><span class="coin-ico"></span>${a}</b></div>`).join("")}</div>
        <div class="actions"><button class="btn gold big b-claimday">${tt.gift} CLAIM +${Oa[e]}</button></div>
      </div>`,document.getElementById("overlay").appendChild(i),$n.hydrate(i),i.querySelector(".b-claimday").addEventListener("click",()=>{lt.ensure();const a=ft.claimStreak();lt.purchase(),i.remove(),this.screen=n,this.toast(`Daily reward +${a}`,"gold",tt.gift),this.refreshTopbar()})}showSettings(t="menu"){const e=t==="pause";this.screen="settings",this.game.showViewmodelInMenu=!1;const n=et.s,i=this.setTab,a=(u,f,d,p,v,g=x=>x,m="")=>`
      <div class="set-row"><label>${f}${m?`<span class="hint">${m}</span>`:""}</label>
      <div class="set-ctl"><input type="range" data-key="${u}" min="${d}" max="${p}" step="${v}" value="${n[u]}"><span class="val" data-val="${u}">${g(n[u])}</span></div></div>`,r=(u,f,d="")=>`
      <div class="set-row"><label>${f}${d?`<span class="hint">${d}</span>`:""}</label><div class="set-ctl"><button class="toggle ${n[u]?"on":""}" data-toggle="${u}"></button></div></div>`,o=(u,f,d,p="")=>`
      <div class="set-row"><label>${f}${p?`<span class="hint">${p}</span>`:""}</label><div class="set-ctl"><div class="seg">${d.map(([v,g])=>`<button class="${n[u]===v?"on":""}" data-seg="${u}" data-v="${v}">${g}</button>`).join("")}</div></div></div>`,c=u=>this.input.label(u),l={gameplay:`
        ${a("sensitivity","Mouse sensitivity",.2,6,.05,u=>(+u).toFixed(2),"Same scale as classic FPS games (0.022° per count)")}
        ${a("fov","Field of view",70,120,1,u=>u+"°","Horizontal FOV at 4:3")}
        ${a("viewmodelFov","Viewmodel FOV",50,90,1,u=>u+"°")}
        ${r("autoHop","Auto bunny hop","Hold jump to hop automatically on landing")}
        ${r("invertY","Invert mouse Y")}
        ${r("showGhost","Show personal-best ghost")}
        ${r("speedFov","Speed FOV effect","Widen the view at high speed")}
        ${r("viewBob","Weapon bob")}`,hud:`
        ${o("crosshair","Crosshair",[["cross","Cross"],["dot","Dot"],["circle","Circle"],["none","None"]])}
        <div class="set-row"><label>Crosshair color</label><div class="set-ctl"><div class="color-dots">${["#7CFFB2","#36e2ff","#ffffff","#ff3df0","#ffcc33","#ff4d6d"].map(u=>`<button style="background:${u}" class="${n.crosshairColor===u?"on":""}" data-color="${u}"></button>`).join("")}</div></div></div>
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
        <div class="muted" style="margin-top:14px">Progress is saved automatically${pe.ok?" to your CrazyGames profile":" on this device"}.</div>`},h=[["gameplay","Gameplay",tt.target],["hud","HUD",tt.eye],["graphics","Graphics",tt.monitor],["audio","Audio",tt.sound],["controls","Controls",tt.keyboard],["touch","Touch",tt.phone],["data","Data",tt.user]];this.html(`
      <div class="screen">
        <div class="backdrop full"></div>
        ${this.topbar(e?"pause":"menu","SETTINGS")}
        <div class="page" style="align-items:center">
          <div class="settings">
            <div class="panel side">${h.map(([u,f,d])=>`<button class="tab ${u===i?"active":""}" data-stab="${u}">${d.replace("<svg",'<svg width="16" height="16"')} ${f}</button>`).join("")}</div>
            <div class="panel body scroll">${l[i]}</div>
          </div>
        </div>
      </div>`),this.bindTopbar(),this.on("[data-stab]","click",u=>{this.setTab=u.currentTarget.dataset.stab,this.showSettings(t)}),this.on("input[type=range]","input",u=>{const f=u.target.dataset.key;n[f]=+u.target.value;const d=this.q(`[data-val="${f}"]`);if(d){const p={sensitivity:v=>v.toFixed(2),touchSensitivity:v=>v.toFixed(2),fov:v=>v+"°",viewmodelFov:v=>v+"°",hudScale:v=>Math.round(v*100)+"%"};d.textContent=(p[f]||(v=>Math.round(v*100)+"%"))(n[f])}this.applySettings()}),this.on("[data-toggle]","click",u=>{const f=u.currentTarget.dataset.toggle;n[f]=!n[f],u.currentTarget.classList.toggle("on",n[f]),this.applySettings()}),this.on("[data-seg]","click",u=>{const f=u.currentTarget.dataset.seg;n[f]=u.currentTarget.dataset.v,this.applySettings(f==="quality"),this.showSettings(t)}),this.on("[data-color]","click",u=>{n.crosshairColor=u.currentTarget.dataset.color,this.applySettings(),this.showSettings(t)}),this.on(".b-reset","click",u=>{const f=u.currentTarget;if(!f.dataset.armed){f.dataset.armed="1",f.textContent="CLICK AGAIN TO ERASE",setTimeout(()=>{f.isConnected&&(delete f.dataset.armed,f.innerHTML=`${tt.trash} RESET`)},3e3);return}et.reset(),location.reload()}),this.on(".b-defaults","click",()=>{et.data.settings={...Md},this.applySettings(!0),this.showSettings(t)})}applySettings(t=!1){const e=et.s;lt.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),this.hud.applySettings(),t&&(this.game._autoQuality=null,this.game.applyQuality()),et.save()}}Cy(Nf);const Ff={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _a{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ky=new eh(-1,1,1,-1,0,1);class Ly extends ve{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}}const Dy=new Ly;class gh{constructor(t){this._mesh=new dt(Dy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ky)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class zf extends _a{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=er.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new gh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class nd extends _a{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class Iy extends _a{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Uy{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new j);this._width=n.width,this._height=n.height,e=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zf(Ff),this.copyPass.material.blending=Si,this.clock=new dy}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}nd!==void 0&&(r instanceof nd?n=!0:r instanceof Iy&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new j);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class id extends _a{constructor(t,e,n=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new nt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const Ny={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ma extends _a{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new j(t.x,t.y):new j(256,256),this.clearColor=new nt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(a,r,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Nn(a,r,{type:oi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Nn(a,r,{type:oi});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=Ny;this.highPassUniforms=er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new j(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ff;this.copyUniforms=er.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new nt,this.oldClearAlpha=1,this.basic=new en,this.fsQuad=new gh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new j(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ma.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ma.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new j(.5,.5)},direction:{value:new j(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ma.BlurDirectionX=new j(1,0);ma.BlurDirectionY=new j(0,1);const Fy={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class zy extends _a{constructor(){super();const t=Fy;this.uniforms=er.clone(t.uniforms),this.material=new sy({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new gh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Id?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ud?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function lr(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new ve;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in a){const u=sd(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<r[h].length;++v)d.push(r[h][v][f]);const p=sd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function sd(s){let t,e,n,i=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new be(r,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else r.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const So=512,ze=new Map;let vh=8;function Oy(s){vh=s}function gn(s){const t=Tn(s),e=256,n=new Float32Array(e*e);for(let i=0;i<n.length;i++)n[i]=t();return function(a,r,o){const c=Math.floor(a),l=Math.floor(r),h=a-c,u=r-l,f=(c%o+o)%o,d=(l%o+o)%o,p=(f+1)%o,v=(d+1)%o,g=n[d*e+f],m=n[d*e+p],x=n[v*e+f],y=n[v*e+p],b=h*h*(3-2*h),A=u*u*(3-2*u);return g+(m-g)*b+(x-g)*A+(g-m-x+y)*b*A}}function Be(s,t,e,n,i=5,a=.5){let r=0,o=.5,c=0,l=n;for(let h=0;h<i;h++)r+=s(t*l,e*l,l)*o,c+=o,o*=a,l*=2;return r/c}function ci(s=So,t=So){const e=document.createElement("canvas");return e.width=s,e.height=t,e}function Ye(s){const t=parseInt(s.replace("#",""),16);return[t>>16&255,t>>8&255,t&255]}function li(s,{srgb:t=!0,repeat:e=!0}={}){const n=new pa(s);return t&&(n.colorSpace=Ne),e&&(n.wrapS=Kn,n.wrapT=Kn),n.anisotropy=vh,n.generateMipmaps=!0,n.minFilter=Wi,n.magFilter=Xn,n.needsUpdate=!0,n}function By(s,t,e,n=2){const i=ci(t,e),a=i.getContext("2d"),r=a.createImageData(t,e),o=r.data;for(let c=0;c<e;c++)for(let l=0;l<t;l++){const h=s[c*t+(l-1+t)%t],u=s[c*t+(l+1)%t],f=s[(c-1+e)%e*t+l],d=s[(c+1)%e*t+l];let p=(h-u)*n,v=(d-f)*n,g=1;const m=Math.hypot(p,v,g);p/=m,v/=m,g/=m;const x=(c*t+l)*4;o[x]=(p*.5+.5)*255,o[x+1]=(v*.5+.5)*255,o[x+2]=(g*.5+.5)*255,o[x+3]=255}return a.putImageData(r,0,0),i}function sn(s,t,{w:e=So,h:n=So,normalStrength:i=2,emissive:a=!1}={}){if(ze.has(s))return ze.get(s);const r=ci(e,n),o=r.getContext("2d"),c=o.createImageData(e,n),l=c.data,h=new Float32Array(e*n);let u=null,f=null,d=null;a&&(u=ci(e,n),d=u.getContext("2d").createImageData(e,n),f=d.data);const p={r:0,g:0,b:0,h:0,er:0,eg:0,eb:0};for(let g=0;g<n;g++)for(let m=0;m<e;m++){p.er=p.eg=p.eb=0,t(m/e,g/n,m,g,p);const x=(g*e+m)*4;l[x]=p.r,l[x+1]=p.g,l[x+2]=p.b,l[x+3]=255,h[g*e+m]=p.h,f&&(f[x]=p.er,f[x+1]=p.eg,f[x+2]=p.eb,f[x+3]=255)}o.putImageData(c,0,0),d&&u.getContext("2d").putImageData(d,0,0);const v={map:li(r),normalMap:li(By(h,e,n,i),{srgb:!1}),emissiveMap:u?li(u):null,canvas:r};return ze.set(s,v),v}function Of(s,t="#e8833a",e="#ffffff",n={}){const i=`dev:${s}:${t}:${e}`;if(ze.has(i))return ze.get(i);const a=gn(11),[r,o,c]=Ye(t),[l,h,u]=Ye(e),f=sn(i,(p,v,g,m,x)=>{var ct;const y=Be(a,p,v,8,4),b=64,A=256,S=g%b,T=m%b,C=g%A,M=m%A,_=S<2||T<2?1:0,k=C<5||M<5?1:0,F=Math.min(C,M,A-1-C,A-1-M),D=Math.min(1,F/6);let O=.9+y*.18;Math.floor(g/A)+Math.floor(m/A)&1||(O*=(ct=n.checker)!=null?ct:.94);let V=r*O,$=o*O,Y=c*O;const G=k?.55:_?.22:0;V=V*(1-G)+l*G,$=$*(1-G)+h*G,Y=Y*(1-G)+u*G,x.r=V,x.g=$,x.b=Y,x.h=D*.6+y*.15-_*.08},{normalStrength:3}),d=f.canvas.getContext("2d");d.font='bold 30px "Barlow Condensed", Arial, sans-serif',d.fillStyle=`rgba(${l},${h},${u},0.55)`;for(let p=0;p<2;p++)for(let v=0;v<2;v++)d.fillText(n.label||"128",v*256+16,p*256+40);return f.map.needsUpdate=!0,f}function ad(s="concrete",t="#9a9a9a"){const e=gn(21),[n,i,a]=Ye(t);return sn(`concrete:${s}:${t}`,(r,o,c,l,h)=>{const u=Be(e,r,o,4,6,.55),d=Be(e,r+.37,o+.71,32,2)>.72?-.12:0,p=.78+u*.35+d;h.r=n*p,h.g=i*p,h.b=a*p,h.h=u+d*2},{normalStrength:2.2})}function Hy(s="metal",t="#8c949c",e=null){const n=gn(31),[i,a,r]=Ye(t),o=e?Ye(e):null;return sn(`metal:${s}:${t}:${e}`,(c,l,h,u,f)=>{const p=h%256,v=u%256,g=Math.min(p,v,255-p,255-v),m=g<3?1:0,x=Math.min(1,g/10),y=Be(n,c,l,16,3),b=Be(n,c*.05,l*8,16,2);let A=0;for(const T of[16,240])for(const C of[16,240]){const M=Math.hypot(p-T,v-C);M<6&&(A=Math.max(A,1-M/6))}let S=.75+y*.2+b*.12+A*.3-m*.45;f.r=i*S,f.g=a*S,f.b=r*S,o&&v>230&&v<242&&p>40&&p<216&&(p+v)%24<12&&(f.r=o[0]*.9,f.g=o[1]*.9,f.b=o[2]*.9),f.h=x*.7+A*.9+y*.1-m},{normalStrength:3})}function Gy(s="tiles",t="#d8d2c8",e="#5a5650",n=128){const i=gn(41),[a,r,o]=Ye(t),[c,l,h]=Ye(e);return sn(`tiles:${s}:${t}:${e}:${n}`,(u,f,d,p,v)=>{const g=d%n,m=p%n,x=Math.min(g,m,n-1-g,n-1-m),y=x<3,b=Math.floor(d/n)*7+Math.floor(p/n)*13,A=Be(i,u,f,8,4),S=(b*9301+49297)%233280/233280,T=.86+A*.16+S*.08;y?(v.r=c,v.g=l,v.b=h,v.h=0):(v.r=a*T,v.g=r*T,v.b=o*T,v.h=Math.min(1,x/5)*.8+A*.1)},{normalStrength:3})}function Bf(s="sand",t="#d9a86c"){const e=gn(51),[n,i,a]=Ye(t);return sn(`sand:${s}:${t}`,(r,o,c,l,h)=>{const u=Be(e,r,o,4,5),f=Math.sin((o*12+u*2.2)*Math.PI*2)*.5+.5,d=l%128,p=(c+Math.floor(l/128)%2*128)%256,v=d<3||p<3,g=.8+f*.12+u*.18-(v?.3:0);h.r=n*g,h.g=i*g,h.b=a*g,h.h=(v?0:.6)+f*.2+u*.2},{normalStrength:2.5})}function Vy(s="ice"){const t=gn(61);return sn(`ice:${s}`,(e,n,i,a,r)=>{const o=Be(t,e,n,4,6),c=Be(t,e+3.1,n+1.7,8,4),l=Math.abs(c-.5)<.012?1:0,h=.85+o*.2;r.r=190*h+l*50,r.g=225*h+l*30,r.b=250*h,r.h=o*.5-l*.6},{normalStrength:1.6})}function $y(s="basalt"){const t=gn(71);return sn(`basalt:${s}`,(e,n,i,a,r)=>{const o=Be(t,e,n,4,6,.6),c=Be(t,e+5.2,n+2.3,4,5),l=Math.max(0,1-Math.abs(c-.5)*40),h=.18+o*.25;r.r=60*h*2.2,r.g=52*h*2,r.b=50*h*2,r.h=o-l*.8,r.er=255*l,r.eg=90*l,r.eb=10*l},{normalStrength:3,emissive:!0})}function Wy(s="marble",t="#f2efe9",e="#8c8478"){const n=gn(81),[i,a,r]=Ye(t),[o,c,l]=Ye(e);return sn(`marble:${s}:${t}:${e}`,(h,u,f,d,p)=>{const v=Be(n,h,u,4,6),g=Math.abs(Math.sin((h*3+u*2+v*3.5)*Math.PI)),m=Math.pow(1-g,12)*.85,x=.92+v*.08;p.r=i*x*(1-m)+o*m,p.g=a*x*(1-m)+c*m,p.b=r*x*(1-m)+l*m;const y=f%256,b=d%256,A=Math.min(y,b,255-y,255-b);p.h=Math.min(1,A/4)*.5+v*.05},{normalStrength:2})}function Hf(s="neon",t="#0b0f1e",e="#00e5ff",n=64){const i=gn(91),[a,r,o]=Ye(t),[c,l,h]=Ye(e);return sn(`neon:${s}:${t}:${e}:${n}`,(u,f,d,p,v)=>{const g=d%n,m=p%n,x=Math.min(g,m,n-g,n-m),y=Math.max(0,1-x/2.2),b=d%(n*4)<3||p%(n*4)<3?1:0,A=Be(i,u,f,8,3),S=.8+A*.4;v.r=a*S+c*y*.25,v.g=r*S+l*y*.25,v.b=o*S+h*y*.25,v.h=.5-y*.3+A*.1;const T=Math.max(y*.7,b*1);v.er=c*T,v.eg=l*T,v.eb=h*T},{normalStrength:1.5,emissive:!0})}function Gf(s="hex",t="#1a2030",e="#4cc9ff"){const n=gn(101),[i,a,r]=Ye(t),[o,c,l]=Ye(e);return sn(`hex:${s}:${t}:${e}`,(h,u,f,d,p)=>{const g=Math.sqrt(3)*32,m=f/g,x=d/(1.5*32);let y=Math.floor(x),b=Math.floor(m-(y&1)*.5),A=1e9,S=1e9;for(let k=-1;k<=1;k++)for(let F=-1;F<=1;F++){const D=y+k,V=(b+F+(D&1)*.5+.5)*g,$=D*1.5*32+32,Y=Math.hypot(f-V,d-$);Y<A?(S=A,A=Y):Y<S&&(S=Y)}const T=S-A,C=Math.max(0,1-T/3),_=.7+Be(n,h,u,8,3)*.5;p.r=i*_,p.g=a*_,p.b=r*_,p.h=Math.min(1,T/8)*.8,p.er=o*C*.9,p.eg=c*C*.9,p.eb=l*C*.9},{normalStrength:2.5,emissive:!0})}function Vf(s="hazard"){return sn(`hazard:${s}`,(t,e,n,i,a)=>{const r=(n+i)%128<64;a.r=r?235:25,a.g=r?180:25,a.b=r?20:28,a.h=r?.6:.4},{w:256,h:256,normalStrength:1})}function rd(s="lava"){const t=gn(111);return sn(`lava:${s}`,(e,n,i,a,r)=>{const o=Be(t,e,n,4,6,.6),c=Be(t,e+o*.3,n+o*.2,4,5),l=Math.pow(Math.max(0,c-.38)/.62,1.5),h=1-l;r.r=30+l*225,r.g=10+l*120,r.b=8+l*20,r.h=h,r.er=255*l,r.eg=110*l*l+30*l,r.eb=10*l},{normalStrength:3,emissive:!0})}function od(s="toxic"){const t=gn(121);return sn(`toxic:${s}`,(e,n,i,a,r)=>{const o=Be(t,e,n,4,5),c=Be(t,e*2+1.3,n*2+.4,8,3),l=c>.66?(c-.66)*3:0;r.r=40+o*60,r.g=160+o*90,r.b=30+o*30,r.h=o+l,r.er=60*o+120*l,r.eg=200*o+55*l,r.eb=20},{normalStrength:2,emissive:!0})}function ld(s="void",t="#b04cff"){const[e,n,i]=Ye(t);return sn(`void:${s}:${t}`,(a,r,o,c,l)=>{const u=o%128,f=c%128,d=Math.min(u,f,128-u,128-f),p=Math.max(0,1-d/3);l.r=6,l.g=4,l.b=14,l.h=.5,l.er=e*p,l.eg=n*p,l.eb=i*p},{normalStrength:1,emissive:!0})}function cd(s="water",t="#1d6f9a"){const e=gn(131),[n,i,a]=Ye(t);return sn(`water:${s}:${t}`,(r,o,c,l,h)=>{const u=Be(e,r,o,8,5),f=.7+u*.5;h.r=n*f,h.g=i*f,h.b=a*f,h.h=u},{normalStrength:4})}function $f(s="grass",t="#5c9a3c"){const e=gn(141),[n,i,a]=Ye(t);return sn(`grass:${s}:${t}`,(r,o,c,l,h)=>{const u=Be(e,r,o,8,6,.6),f=Be(e,r*4,o*4,64,2),d=.65+u*.4+f*.2;h.r=n*d,h.g=i*d,h.b=a*d,h.h=u*.5+f*.5},{normalStrength:2})}function qy(s="wood",t="#9b6a3f"){const e=gn(151),[n,i,a]=Ye(t);return sn(`wood:${s}:${t}`,(r,o,c,l,h)=>{const u=Math.floor(c/64),f=Be(e,r*.25+u*.13,o*4,4,5),d=Math.sin((f*18+u)*Math.PI)*.5+.5,p=c%64<2?1:0,v=.7+d*.2+f*.15-p*.4;h.r=n*v,h.g=i*v,h.b=a*v,h.h=.5+d*.2-p},{normalStrength:2})}function aa(){const s="sprite:soft";if(ze.has(s))return ze.get(s);const t=ci(64,64),e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=li(t,{repeat:!1});return ze.set(s,i),i}function hd(s="#00ffc8"){const t=`arrow:${s}`;if(ze.has(t))return ze.get(t);const e=ci(128,256),n=e.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,128,256),n.strokeStyle=s,n.lineWidth=16,n.lineJoin="round",n.shadowColor=s,n.shadowBlur=12;for(let a=0;a<2;a++){const r=a*128+96;n.beginPath(),n.moveTo(20,r),n.lineTo(64,r-56),n.lineTo(108,r),n.stroke()}const i=li(e);return ze.set(t,i),i}function Wf(s,t="#ffffff",e="#00e5ff",n=1024,i=256){const a=`label:${s}:${t}:${e}:${n}`;if(ze.has(a))return ze.get(a);const r=ci(n,i),o=r.getContext("2d");o.clearRect(0,0,n,i),o.font=`800 ${Math.floor(i*.7)}px "Barlow Condensed", Arial, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.shadowColor=e,o.shadowBlur=28,o.fillStyle=t,o.fillText(s,n/2,i/2+4),o.shadowBlur=0,o.fillText(s,n/2,i/2+4);const c=li(r,{repeat:!1});return ze.set(a,c),c}const Pl=new Map;let Zr=null;function Io(s){if(Pl.has(s))return Pl.get(s);Zr=Zr||new fh;const t=(n,i)=>(n.wrapS=n.wrapT=Kn,n.anisotropy=vh,i&&(n.colorSpace=Ne),n),e={map:t(Zr.load(`assets/tex/${s}_c.jpg`),!0),normalMap:t(Zr.load(`assets/tex/${s}_n.jpg`),!1)};return Pl.set(s,e),e}function Xy(s="#f08a24",t="#3a2208",e=null){const n=`blocktop:${s}:${t}:${e}`;if(ze.has(n))return ze.get(n);const i=256,a=ci(i,i),r=a.getContext("2d"),o=r.createLinearGradient(0,0,i,i);o.addColorStop(0,Fc(s,1.12)),o.addColorStop(1,Fc(s,.9)),r.fillStyle=o,r.fillRect(0,0,i,i);const c=Tn(7);for(let f=0;f<1400;f++)r.fillStyle=c()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",r.fillRect(c()*i,c()*i,2,2);r.lineWidth=16,r.strokeStyle=e||t,r.strokeRect(8,8,i-16,i-16),r.lineWidth=3,r.strokeStyle="rgba(255,255,255,0.35)",r.strokeRect(18,18,i-36,i-36),r.strokeStyle="rgba(0,0,0,0.25)",r.lineWidth=2,r.strokeRect(40,40,i-80,i-80),r.strokeStyle=e||"rgba(0,0,0,0.3)",r.lineWidth=5,r.beginPath(),r.moveTo(i/2,i/2-22),r.lineTo(i/2+22,i/2),r.lineTo(i/2,i/2+22),r.lineTo(i/2-22,i/2),r.closePath(),r.stroke();const l=li(a,{repeat:!1});let h=null;if(e){const f=ci(i,i),d=f.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,i,i),d.lineWidth=16,d.strokeStyle=e,d.strokeRect(8,8,i-16,i-16),d.lineWidth=5,d.beginPath(),d.moveTo(i/2,i/2-22),d.lineTo(i/2+22,i/2),d.lineTo(i/2,i/2+22),d.lineTo(i/2-22,i/2),d.closePath(),d.stroke(),h=li(f,{repeat:!1})}const u={map:l,emissiveMap:h};return ze.set(n,u),u}function Yy(s="#f08a24",t="#3a2208"){const e=`blockside:${s}:${t}`;if(ze.has(e))return ze.get(e);const n=ci(256,64),i=n.getContext("2d");i.fillStyle=Fc(s,.72),i.fillRect(0,0,256,64),i.fillStyle=t,i.fillRect(0,0,256,8),i.fillRect(0,56,256,8),i.fillStyle="rgba(255,255,255,0.15)",i.fillRect(0,8,256,3);const a={map:li(n)};return ze.set(e,a),a}function Ky(s="#ffffff"){const t=`arrowdecal:${s}`;if(ze.has(t))return ze.get(t);const e=ci(256,256),n=e.getContext("2d");n.clearRect(0,0,256,256),n.fillStyle=s,n.globalAlpha=.85;for(let a=0;a<2;a++){const r=150-a*80;n.beginPath(),n.moveTo(48,r+40),n.lineTo(128,r-30),n.lineTo(208,r+40),n.lineTo(176,r+40),n.lineTo(128,r),n.lineTo(80,r+40),n.closePath(),n.fill()}const i=li(e,{repeat:!1});return ze.set(t,i),i}function Fc(s,t){const[e,n,i]=Ye(s),a=r=>Math.max(0,Math.min(255,Math.round(r*t)));return`rgb(${a(e)},${a(n)},${a(i)})`}const ra=new Map;function jy(s,t){switch(s.tex){case"dev":return Of(t,s.base,s.line,{label:s.label});case"neon":return Hf(t,s.base,s.glow);case"metal":return Hy(t,s.base,s.accent);case"sand":return Bf(t,s.base);case"tiles":return Gy(t,s.base,s.grout);case"ice":return Vy(t);case"concrete":return ad(t,s.base);case"basalt":return $y(t);case"marble":return Wy(t,s.base,s.vein);case"hex":return Gf(t,s.base,s.glow);case"hazard":return Vf(t);case"wood":return qy(t,s.base);case"grass":return $f(t,s.base);default:return ad(t,s.base||"#999999")}}function Jn(s,t,e,n={}){var o,c,l,h;const i=`${s}:${t}:${n.tint||""}`;if(ra.has(i))return ra.get(i);const a=jy(e,`${s}-${t}`),r=new te({map:a.map,normalMap:a.normalMap,normalScale:new j(.9,.9),roughness:(o=e.rough)!=null?o:.7,metalness:(c=e.metal)!=null?c:0,color:n.tint?new nt(n.tint):new nt(16777215)});return a.emissiveMap&&(r.emissiveMap=a.emissiveMap,r.emissive=new nt(16777215),r.emissiveIntensity=(l=n.emissiveIntensity)!=null?l:1.6),n.emissive&&(r.emissive=new nt(n.emissive),r.emissiveIntensity=(h=n.emissiveIntensity)!=null?h:.3),ra.set(i,r),r}function Qn(s,t=2){const e=`glow:${s}:${t}`;if(ra.has(e))return ra.get(e);const n=new nt(s).multiplyScalar(t),i=new en({color:n,toneMapped:!0});return ra.set(e,i),i}const kl=new Map,oa=new Map;function He(s,t){if(oa.has(s))return oa.get(s);const e=new te({flatShading:!0,roughness:.85,metalness:0,...t});return oa.set(s,e),e}function Ll(s,t,e,n=1,i=.7){if(oa.has(s))return oa.get(s);const r=Io(t).map.clone();r.needsUpdate=!0,r.repeat.set(n,n);const o=new te({map:r,color:new nt(e),roughness:i,metalness:0});return oa.set(s,o),o}const Zy=s=>s.index?s.toNonIndexed():s;function Ce(s){const t=lr(s.map(Zy));return s.forEach(e=>e.dispose()),t.computeVertexNormals(),t}function Bi(s,t,e){const n=new Zi(e),i=s.attributes.position,a=new Map;for(let r=0;r<i.count;r++){const o=`${i.getX(r).toFixed(3)},${i.getY(r).toFixed(3)},${i.getZ(r).toFixed(3)}`;a.has(o)||a.set(o,[(n.float()-.5)*t,(n.float()-.5)*t,(n.float()-.5)*t]);const c=a.get(o);i.setXYZ(r,i.getX(r)+c[0],i.getY(r)+c[1],i.getZ(r)+c[2])}return s}function ud(s,t){const e=new Cn(s,t,8,2),n=e.attributes.position;for(let i=0;i<n.count;i++){const a=n.getX(i)+s/2,r=n.getY(i),o=a/s;n.setXYZ(i,a,-o*o*s*.42+Math.abs(r)*.2,r*(1-o*.85))}return e.rotateX(-Math.PI/2),e}const zc={palm(){const s=[];let t=0,e=0;for(let a=0;a<9;a++){const r=new Qt(9-a*.45,11-a*.45,46,7,1),o=a*a*.55;r.translate(o,e+23,0),s.push(r),t=o,e+=44}const n=[];for(let a=0;a<9;a++){const r=ud(210+a%3*25,52);r.rotateZ(.25),r.rotateY(a*(Math.PI*2/9)+a%2*.2),r.translate(t,e,0),n.push(r)}const i=[];for(let a=0;a<3;a++){const r=new Un(10,0);r.translate(t+Math.cos(a*2.1)*12,e-10,Math.sin(a*2.1)*12),i.push(r)}return[{geo:Ce(s),mat:He("palmTrunk",{color:"#9a7350"})},{geo:Ce(n),mat:He("palmLeaf",{color:"#3fae4e",side:mn})},{geo:Ce(i),mat:He("palmNut",{color:"#6b4a2b"})}]},cherry(){const s=new Qt(10,17,170,7);s.translate(0,85,0);const t=new Qt(6,9,110,6);t.rotateZ(.8),t.translate(-38,185,0);const e=new Qt(6,9,100,6);e.rotateZ(-.7),e.translate(36,180,10);const n=[];return[[0,250,0,90],[-80,225,20,70],[80,220,-10,72],[10,300,-30,66],[-40,280,-60,58],[50,270,60,60],[-20,210,80,55]].forEach(([a,r,o,c],l)=>n.push(Bi(new Un(c,1),c*.25,40+l).translate(a,r,o))),[{geo:Ce([s,t,e]),mat:He("cherryBark",{color:"#5d3b33"})},{geo:Ce(n),mat:He("cherryBloom",{color:"#ffa6cf"}),tint:!0}]},pine(){const s=new Qt(9,13,90,7);s.translate(0,45,0);const t=[];return[[120,150,70],[98,130,150],[74,112,225],[48,90,295]].forEach(([e,n,i])=>{const a=new si(e,n,9);a.translate(0,i+n/2-20,0),t.push(a)}),[{geo:Ce([s]),mat:He("pineBark",{color:"#5a3d28"})},{geo:Ce(t),mat:He("pineLeaf",{color:"#2f7d4f"}),tint:!0}]},pineSnow(){const s=zc.pine(),t=[];return[[70,60,200],[52,50,270],[34,46,335]].forEach(([e,n,i])=>{const a=new si(e,n,9);a.translate(0,i+n/2,0),t.push(a)}),s.push({geo:Ce(t),mat:He("snowCap",{color:"#f4fbff",roughness:.6})}),s},cypress(){const s=new Qt(7,10,60,6);s.translate(0,30,0);const t=Bi(new Un(1,2),.12,9);return t.scale(60,170,60),t.translate(0,210,0),[{geo:Ce([s]),mat:He("cypBark",{color:"#5a4030"})},{geo:Ce([t]),mat:He("cypLeaf",{color:"#2e6b3c"})}]},lolly(){const s=new Qt(9,12,170,8);s.translate(0,85,0);const t=new Un(92,2);return t.translate(0,230,0),[{geo:Ce([s]),mat:He("lollyStick",{color:"#f6efe4"})},{geo:Ce([t]),mat:He("lollyTop",{color:"#ffffff",roughness:.4}),tint:!0}]},column(){const s=new ae(76,22,76);s.translate(0,11,0);const t=new Qt(32,36,16,16);t.translate(0,30,0);const e=new Qt(24,27,330,16);e.translate(0,203,0);const n=new Qt(33,25,18,16);n.translate(0,377,0);const i=new ae(84,22,84);return i.translate(0,397,0),[{geo:Ce([s,t,e,n,i]),mat:Ll("propMarble","marble","#f6f2ea",1,.45)}]},columnBroken(){const s=new ae(76,22,76);s.translate(0,11,0);const t=new Qt(32,36,16,16);t.translate(0,30,0);const e=Bi(new Qt(24,27,150,12,3),3,77);e.translate(0,113,0);const n=Bi(new lh(26,0),6,78);return n.translate(55,20,30),[{geo:Ce([s,t,e,n]),mat:Ll("propMarble","marble","#f6f2ea",1,.45)}]},rock(){return[{geo:Ce([Bi(new Un(1,1),.35,5)]),mat:He("rock",{color:"#ffffff",roughness:.95}),tint:!0}]},cactus(){const s=new An(20,190,4,8);s.translate(0,115,0);const t=new An(13,70,4,8);t.translate(-44,140,0);const e=new An(13,40,4,8);e.rotateZ(Math.PI/2),e.translate(-24,112,0);const n=new An(12,56,4,8);n.translate(42,170,0);const i=new An(12,34,4,8);return i.rotateZ(Math.PI/2),i.translate(24,148,0),[{geo:Ce([s,t,e,n,i]),mat:He("cactus",{color:"#4f9e4a"})}]},bush(){const s=[[0,34,0,46],[-40,26,12,34],[38,24,-10,36],[8,30,38,30]].map(([t,e,n,i],a)=>Bi(new Un(i,1),i*.2,60+a).translate(t,e,n));return[{geo:Ce(s),mat:He("bush",{color:"#ffffff"}),tint:!0}]},fern(){const s=[];for(let t=0;t<7;t++){const e=ud(120,30);e.rotateZ(.7),e.rotateY(t*.9),e.translate(0,18,0),s.push(e)}return[{geo:Ce(s),mat:He("fern",{color:"#3c9a3a",side:mn})}]},cloud(){const s=[[0,0,0,1],[-.9,-.15,.2,.7],[.95,-.1,-.1,.75],[.3,.35,.4,.6],[-.4,.3,-.45,.55],[1.6,-.3,.3,.45],[-1.6,-.3,-.2,.42]].map(([t,e,n,i],a)=>Bi(new Un(i,1),i*.15,90+a).translate(t,e,n));return[{geo:Ce(s),mat:He("cloud",{color:"#ffffff",emissive:"#c9dcf0",emissiveIntensity:.35,roughness:1}),noShadow:!0}]},island(){const s=Bi(new si(1,1.7,9,3),.18,31);s.rotateX(Math.PI),s.translate(0,-.85-.08,0);const t=new Qt(1.04,.98,.16,9);return t.translate(0,-.08,0),[{geo:Ce([s]),mat:He("islandRock",{color:"#8a6f5a"})},{geo:Ce([t]),mat:He("islandGrass",{color:"#ffffff"}),tint:!0}]},post(){const s=new Qt(9,10,1,7);return s.translate(0,.5,0),[{geo:Ce([s]),mat:Ll("propWood","planks","#a07850",.5,.8)}]},torch(){const s=new Qt(6,8,150,6);s.translate(0,75,0);const t=new Qt(18,9,16,8);t.translate(0,158,0);const e=new si(14,44,7);return e.translate(0,186,0),[{geo:Ce([s,t]),mat:He("torchWood",{color:"#4a3326"})},{geo:Ce([e]),mat:new en({color:new nt("#ffb347").multiplyScalar(2.2)}),noShadow:!0}]},crystal(){const s=[[0,0,0,1,2.6],[.6,0,.3,.6,1.6],[-.55,0,-.2,.55,1.4]].map(([t,e,n,i,a],r)=>{const o=new si(i,a,6);return o.translate(t,a/2,n),o.rotateZ((r-1)*.25),o});return[{geo:Ce(s),mat:He("crystal",{color:"#ffffff",roughness:.25,metalness:.1,emissive:"#222222"}),tint:!0}]}};function Jy(s){return kl.has(s)||kl.set(s,zc[s]?zc[s]():[]),kl.get(s)}function Qy(s,t,e="high"){const n=[];if(!t||!t.length)return n;const i=e==="low"?.55:1,a=new Map;t.forEach((f,d)=>{i<1&&f.optional&&(d*2654435761>>>0)%100>i*100||(a.has(f.type)||a.set(f.type,[]),a.get(f.type).push(f))});const r=new he,o=new ji,c=new bn,l=new P,h=new P,u=new nt;for(const[f,d]of a)for(const p of Jy(f)){const v=new Lc(p.geo,p.mat,d.length);d.forEach((g,m)=>{c.set(0,g.ry||0,0),o.setFromEuler(c);const x=g.s||1;h.set((g.sx||1)*x,(g.sy||1)*x,(g.sz||1)*x),r.compose(l.set(g.pos[0],g.pos[1],g.pos[2]),o,h),v.setMatrixAt(m,r),p.tint&&v.setColorAt(m,u.set(g.color||"#ffffff"))}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),v.castShadow=!p.noShadow,v.receiveShadow=!0,v.computeBoundingSphere(),s.group.add(v),n.push(v)}return n}const Rn=new Map;function Hi(s,t,e){var a,r,o,c;const n=`arch:${s}:${t}`;if(Rn.has(n))return Rn.get(n);let i;if(e.proc){const l=e.proc==="dev"?Of(`${s}-${t}`,e.base,e.line,{label:e.label}):e.proc==="neon"?Hf(`${s}-${t}`,e.base,e.glow):Gf(`${s}-${t}`,e.base,e.glow);i=new te({map:l.map,normalMap:l.normalMap,roughness:(a=e.rough)!=null?a:.7,metalness:(r=e.metal)!=null?r:.05}),l.emissiveMap&&(i.emissiveMap=l.emissiveMap,i.emissive=new nt(16777215),i.emissiveIntensity=1.4)}else{const l=Io(e.photo),h=l.map.clone();h.needsUpdate=!0;const u=l.normalMap.clone();u.needsUpdate=!0;const f=e.scale||1;h.repeat.set(f,f),u.repeat.set(f,f),i=new te({map:h,normalMap:u,normalScale:new j(1,1),color:new nt(e.tint||"#ffffff"),roughness:(o=e.rough)!=null?o:.8,metalness:(c=e.metal)!=null?c:0})}return Rn.set(n,i),i}function Jr(s,t,e){const n=`archblock:${s}:${t}`;if(Rn.has(n))return Rn.get(n);if(e.photo){const l=Io(e.photo),h=f=>{var v;const d=l.map.clone();d.needsUpdate=!0,d.repeat.set(f,f);const p=l.normalMap.clone();return p.needsUpdate=!0,p.repeat.set(f,f),new te({map:d,normalMap:p,color:new nt(e.tint||"#ffffff"),roughness:(v=e.rough)!=null?v:.6,metalness:0})},u={top:h(1),side:h(1)};return Rn.set(n,u),u}const i=Xy(e.color,e.edge,e.glow||null),a=Yy(e.color,e.edge),r=new te({map:i.map,roughness:.55,metalness:.1});i.emissiveMap&&(r.emissiveMap=i.emissiveMap,r.emissive=new nt(16777215),r.emissiveIntensity=2.2);const o=new te({map:a.map,roughness:.6,metalness:.1});e.glow&&(o.emissive=new nt(e.glow),o.emissiveIntensity=.35);const c={top:r,side:o};return Rn.set(n,c),c}function Dl(s,t){const e=`archglow:${s}:${t}`;if(Rn.has(e))return Rn.get(e);const n=new en({color:new nt(s).multiplyScalar(t)});return Rn.set(e,n),n}function t2(){const s="archhazard";if(Rn.has(s))return Rn.get(s);const e=Vf("arch").map.clone();e.needsUpdate=!0,e.repeat.set(1,1);const n=new te({map:e,roughness:.6});return Rn.set(s,n),n}class e2{constructor(t=1/256){this.pos=[],this.nrm=[],this.uv=[],this.scale=t}addPoly(t,e){let n;if(Math.abs(e[1])>.9)n=[1,0,0];else{n=Yi([0,1,0],e);const a=Math.hypot(...n);n=n.map(r=>r/a)}const i=Yi(e,n);for(let a=1;a<t.length-1;a++)for(const r of[t[0],t[a],t[a+1]])this.pos.push(r[0],r[1],r[2]),this.nrm.push(e[0],e[1],e[2]),this.uv.push(Ai(r,n)*this.scale,Ai(r,i)*this.scale)}addBox(t,e){const n=Ao(t,e);for(const i of fo(n))this.addPoly(i.verts,i.normal)}geometry(){if(!this.pos.length)return null;const t=new ve;return t.setAttribute("position",new Wt(this.pos,3)),t.setAttribute("normal",new Wt(this.nrm,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.computeBoundingSphere(),t}}class dd{constructor(){this.top=[],this.side=[]}add(t,e){const n=new ae(e[0]-t[0],e[1]-t[1],e[2]-t[2]);n.translate((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2);const i=n.index.array,a=n.attributes.position,r=n.attributes.normal,o=n.attributes.uv;for(let c=0;c<6;c++){const l=c===2?this.top:this.side,h=c===0||c===1?e[2]-t[2]:e[0]-t[0];for(let u=0;u<6;u++){const f=i[c*6+u];l.push([a.getX(f),a.getY(f),a.getZ(f),r.getX(f),r.getY(f),r.getZ(f),c===2?o.getX(f):o.getX(f)*Math.max(1,h/96),o.getY(f)])}}n.dispose()}static geo(t){if(!t.length)return null;const e=new Float32Array(t.length*3),n=new Float32Array(t.length*3),i=new Float32Array(t.length*2);t.forEach((r,o)=>{e.set(r.slice(0,3),o*3),n.set(r.slice(3,6),o*3),i.set(r.slice(6,8),o*2)});const a=new ve;return a.setAttribute("position",new be(e,3)),a.setAttribute("normal",new be(n,3)),a.setAttribute("uv",new be(i,2)),a.computeBoundingSphere(),a}}function n2(s){const t=Je[s];return{style:t,wall:Hi(s,"wall",t.wall),pillar:Hi(s,"pillar",t.pillar),floor:Hi(s,"floor",t.floor),finish:Hi(s,"floor",t.floor),stem:Hi(s,"stem",t.stem),ceiling:Hi(s,"ceiling",t.ceiling),beam:Hi(s,"beam",t.beam),pitfloor:Hi(s,"pitfloor",t.pitfloor),block:Jr(s,"block",t.block),special:Jr(s,"special",t.special),fragile:Jr(s,"fragile",t.fragile),ice:Jr(s,"ice",{color:"#cfeeff",edge:"#3d7fb8"}),trim:Dl(t.trim,1.6),lamp:Dl(t.lamp,3.2),panel:Dl(t.lamp,1.6),cornice:new te({color:new nt(t.cornice),roughness:.6,metalness:.3}),hazard:t2()}}function fd(s,t,e){const n={meshes:[],geos:[],brushes:[],fragiles:[],sprites:[]},i=new Map,a=d=>(i.has(d)||i.set(d,new e2),i.get(d)),r=new Map,o=d=>(r.has(d)||r.set(d,new dd),r.get(d)),c=new Map,l=new Map;for(const d of t.blocks||[]){const p=d.stemTo!=null?{...d,min:[d.min[0],d.stemTo,d.min[2]]}:d,v=bp(p,{kind:d.kind,material:d.mat,data:d.data||null});if(d.brush=v,v.center=[(d.min[0]+d.max[0])/2,d.max[1],(d.min[2]+d.max[2])/2],s.world.add(v),n.brushes.push(v),d.kind==="fragile"){const g=e.fragile;n.fragiles.push(s._buildFragile(d,v,g.top,g.side,!0));continue}if(d.shape){const g=d.shape==="hex"?6:12,m=Math.min(d.max[0]-d.min[0],d.max[2]-d.min[2])/2/Math.cos(Math.PI/g),x=(d.min[0]+d.max[0])/2,y=(d.min[2]+d.max[2])/2,b=d.stemTo!=null?d.stemTo:d.min[1],A=d.max[1],S=A-b,T=d.shape==="hex"?Math.PI/6:0,C=new Qt(m,m,S,g,1,!0,T),M=C.attributes.uv;for(let F=0;F<M.count;F++)M.setXY(F,M.getX(F)*(2*Math.PI*m/160),M.getY(F)*(S/160));C.translate(x,b+S/2,y);const _=new Lo(m,g,0);_.rotateX(-Math.PI/2),_.translate(x,A,y);const k=d.mat in e&&e[d.mat].top?d.mat:"block";c.has(k)||(c.set(k,[]),l.set(k,[])),c.get(k).push(_),l.get(k).push(C)}else if(d.cap)o(d.mat in e?d.mat:"block").add(d.min,d.max);else for(const g of fo(v))a(g.normal[1]>.7?d.mat==="finish"?"finish":"floor":"wall").addPoly(g.verts,g.normal)}for(const d of t.solids||[]){const p=Ao(d.min,d.max,{kind:"solid",material:d.mat});s.world.add(p),n.brushes.push(p),a(d.mat in e?d.mat:"wall").addBox(d.min,d.max)}for(const d of t.decor||[])a(d.mat in e?d.mat:"trim").addBox(d.min,d.max);for(const[d,p]of i){const v=p.geometry();if(!v)continue;const g=e[d]&&e[d].isMaterial?e[d]:e.wall,m=new dt(v,g),x=d==="trim"||d==="lamp"||d==="panel";m.castShadow=!x&&d!=="ceiling",m.receiveShadow=!x,m.matrixAutoUpdate=!1,s.group.add(m),n.meshes.push(m),n.geos.push(v)}for(const[d,p]of r){const v=e[d]&&e[d].top?e[d]:e.block;for(const[g,m]of[[p.top,v.top],[p.side,v.side]]){const x=dd.geo(g);if(!x)continue;const y=new dt(x,m);y.castShadow=!0,y.receiveShadow=!0,y.matrixAutoUpdate=!1,s.group.add(y),n.meshes.push(y),n.geos.push(x)}}for(const[d,p]of c){const v=e[d]&&e[d].top?e[d]:e.block;for(const[g,m]of[[p,v.top],[l.get(d),v.side]]){const x=lr(g);g.forEach(b=>b.dispose());const y=new dt(x,m);y.castShadow=!0,y.receiveShadow=!0,y.matrixAutoUpdate=!1,s.group.add(y),n.meshes.push(y),n.geos.push(x)}}n.instanced=Qy(s,t.props,s.quality);for(const d of t.liquids||[]){const p=d.max[0]-d.min[0],v=d.max[2]-d.min[2],g=new Cn(p,v);g.rotateX(-Math.PI/2);const m=g.attributes.uv,x=g.attributes.position;for(let b=0;b<m.count;b++)m.setXY(b,(x.getX(b)+(d.min[0]+d.max[0])/2)/512,(x.getZ(b)+(d.min[2]+d.max[2])/2)/512);const y=new dt(g,s.liquidMaterial(d.type));y.position.set((d.min[0]+d.max[0])/2,d.min[1],(d.min[2]+d.max[2])/2),y.receiveShadow=!0,s.group.add(y),n.meshes.push(y),n.geos.push(g)}const h=aa(),u=e.style;for(const d of t.lamps||[]){const p=new vo(new ir({map:h,color:new nt(u.lamp),transparent:!0,opacity:.55,blending:tn,depthWrite:!1}));p.scale.setScalar(110),p.position.set(d.pos[0]+d.normal[0]*10,d.pos[1],d.pos[2]+d.normal[2]*10),s.group.add(p),n.meshes.push(p),n.sprites.push(p.material)}for(const d of t.signs||[]){const p=d.gold?"#ffe28a":d.big?u.trim:"#ffffff",v=Wf(d.text,p,d.gold?"#ffb020":u.trim,1024,256),g=new en({map:v,transparent:!0,depthWrite:!1,color:new nt(d.big?1.3:1.6,d.big?1.3:1.6,d.big?1.3:1.6),opacity:d.big?.75:1}),m=d.size*.25,x=new dt(new Cn(d.size,d.big?d.size*.25:m),g);d.big&&(x.geometry.dispose(),x.geometry=new Cn(d.size*1.6,d.size*.4)),x.position.set(d.pos[0]+d.normal[0]*1.5,d.pos[1],d.pos[2]+d.normal[2]*1.5),x.lookAt(x.position.x+d.normal[0],x.position.y,x.position.z+d.normal[2]),s.group.add(x),n.meshes.push(x),n.geos.push(x.geometry),n.sprites.push(g)}for(const d of t.arrows||[]){const p=new en({map:Ky("#ffffff"),color:new nt(u.trim).multiplyScalar(1.6),transparent:!0,depthWrite:!1}),v=new dt(new Cn(d.size,d.size),p);v.rotation.x=-Math.PI/2,v.rotation.z=Math.atan2(-d.dir[0],-d.dir[2]),v.position.set(d.pos[0],d.pos[1],d.pos[2]),s.group.add(v),n.meshes.push(v),n.geos.push(v.geometry),n.sprites.push(p)}const f=new te({color:9081756,metalness:.9,roughness:.35});n.sprites.push(f);for(const d of t.ladders||[]){const p=[],v=Math.abs(d.normal[0])>.5?"z":"x",g=[(d.min[0]+d.max[0])/2,0,(d.min[2]+d.max[2])/2],m=v==="x"?(d.max[0]-d.min[0])/2:(d.max[2]-d.min[2])/2,x=d.max[1]-d.min[1];for(const A of[-1,1]){const S=new ae(5,x+24,5);S.translate(g[0]+(v==="x"?A*m*.8:0),d.min[1]+x/2,g[2]+(v==="z"?A*m*.8:0)),p.push(S)}for(let A=12;A<x;A+=18){const S=new ae(v==="x"?m*1.6:3,3,v==="z"?m*1.6:3);S.translate(g[0],d.min[1]+A,g[2]),p.push(S)}const y=lr(p);p.forEach(A=>A.dispose());const b=new dt(y,f);b.castShadow=!0,s.group.add(b),n.meshes.push(b),n.geos.push(y)}return n}function Il(s,t){for(const e of t.instanced||[])e.removeFromParent(),e.dispose();for(const e of t.meshes)e.removeFromParent();for(const e of t.geos)e.dispose();for(const e of t.sprites)e.dispose();for(const e of t.brushes)s.world.remove(e);for(const e of t.fragiles){e.mesh.removeFromParent();const n=s.fragiles.indexOf(e);n>=0&&s.fragiles.splice(n,1)}}const To=1/256,i2=fp;class s2{constructor(){this.pos=[],this.nrm=[],this.uv=[]}addPoly(t,e){let n;if(Math.abs(e[1])>.9)n=[1,0,0];else{n=Yi([0,1,0],e);const a=Math.hypot(...n);n=n.map(r=>r/a)}const i=Yi(e,n);for(let a=1;a<t.length-1;a++)for(const r of[t[0],t[a],t[a+1]])this.pos.push(r[0],r[1],r[2]),this.nrm.push(e[0],e[1],e[2]),this.uv.push(Ai(r,n)*To,Ai(r,i)*To)}geometry(){if(!this.pos.length)return null;const t=new ve;return t.setAttribute("position",new Wt(this.pos,3)),t.setAttribute("normal",new Wt(this.nrm,3)),t.setAttribute("uv",new Wt(this.uv,2)),t.computeBoundingSphere(),t}}const Ul=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,a2=`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 2.2);
  float lines = 0.55 + 0.45 * sin(vUv.y * 60.0 - uTime * 5.0);
  float edge = smoothstep(0.0, 0.04, vUv.y) ;
  gl_FragColor = vec4(uColor, a * lines * uAlpha * edge + pow(1.0 - vUv.y, 30.0) * 0.6 * uAlpha);
}
`,pd=`
uniform vec3 uColor; uniform float uTime; uniform float uAlpha;
varying vec2 vUv;
void main() {
  float a = pow(1.0 - vUv.y, 1.5) * (0.5 + 0.5 * sin(vUv.y * 30.0 - uTime * 3.0));
  float side = 1.0 - abs(vUv.x - 0.5) * 2.0;
  gl_FragColor = vec4(uColor, a * uAlpha * 0.5 * (0.4 + 0.6 * side));
}
`;class r2{constructor(t,e,n){this.game=t,this.data=e,this.quality=n,this.theme=va[e.theme],this.group=new oe,this.world=new vp,this.fragiles=[],this.animated=[],this.curtainMats=[],this.coreState=[],this.time=0,this.disposables=[],this.build()}build(){const t=this.data,e=this.theme,n=t.theme,i={top:Jn(n,"top",e.top),side:Jn(n,"side",e.side),special:Jn(n,"special",e.special),start:Jn(n,"special",e.special),finish:Jn(n,"finishTop",e.special,{tint:"#ffe2a8"}),fragileTop:Jn(n,"top",e.top,{tint:"#ff8f7a",emissive:"#ff2a00",emissiveIntensity:.25}),ice:Jn(n,"iceTop",{tex:"ice",rough:.08,metal:.15}),ramp:Jn(n,"rampSide",e.side.tex==="metal"?e.side:{...e.top})};if(i.fragileTop.emissiveMap==null&&!i.fragileTop.emissive&&(i.fragileTop.emissive=new nt("#ff2a00")),this.mats=i,t.arch)this.archMats=n2(t.style),this.archPart=fd(this,t,this.archMats),this.mats.fragileTop=this.archMats.fragile.top;else{const a=this._buildGeometry(t.blocks,t.ramps);this.staticMeshes=a.meshes,this.disposables.push(...a.geos)}this._buildZones(),this._buildBoosters(),this._buildCoins(),this._buildCores(),this._buildTargets(),t.arch||this._buildFailPlane(),(!t.arch||!this.archMats.style.roof)&&this._buildDecor(),this._buildParticles()}liquidMaterial(t){if(this._liquids=this._liquids||{},this._liquids[t])return this._liquids[t];let e;switch(t){case"lava":{const n=Io("lava");rd(),e=new te({map:n.map,normalMap:n.normalMap,emissiveMap:n.map,emissive:16777215,emissiveIntensity:1.5,roughness:.85});break}case"toxic":{const n=od();e=new te({map:n.map,normalMap:n.normalMap,emissiveMap:n.emissiveMap,emissive:16777215,emissiveIntensity:1.3,roughness:.25});break}case"void":{const n=ld("void",this.theme.failColor||"#b04cff");e=new te({map:n.map,emissiveMap:n.emissiveMap,emissive:16777215,emissiveIntensity:1.6,roughness:.4,metalness:.6});break}case"water":default:{const n=cd("water","#1d6f9a");e=new te({color:new nt("#1a5f86"),normalMap:n.normalMap,normalScale:new j(.7,.7),roughness:.05,metalness:.4,envMapIntensity:1.6,transparent:!0,opacity:.92})}}return this._liquids[t]=e,this.liquidMats=this.liquidMats||[],this.liquidMats.push({mat:e,type:t}),this.disposables.push(e),e}_buildGeometry(t,e){const n=this.mats,i=this.theme,a=new Map,r=l=>(a.has(l)||a.set(l,new s2),a.get(l)),o=[],c={meshes:[],brushes:[],geos:[],fragiles:[]};for(const l of t){const h=l.kind,u=Ao(l.min,l.max,{kind:h,material:l.mat,data:l.data||null});l.brush=u,this.world.add(u),c.brushes.push(u);const f=l.mat==="fragile"?"fragileTop":l.mat==="ice"?"ice":l.mat||"top";if(h==="fragile"){c.fragiles.push(this._buildFragile(l,u,n.fragileTop,n.side));continue}const d=fo(u);for(const g of d){const m=g.normal[1]>.7;r(m?f:"side").addPoly(g.verts,g.normal)}const p=l.max[1]-l.min[1],v=new ae(l.max[0]-l.min[0]+1.2,Math.min(5,p*.2),l.max[2]-l.min[2]+1.2);v.translate((l.min[0]+l.max[0])/2,l.max[1]-6,(l.min[2]+l.max[2])/2),o.push(v)}for(const l of e||[]){const h=i2(l.pts,{kind:"solid",material:"ramp"});this.world.add(h),c.brushes.push(h);for(const g of fo(h))r(g.normal[1]>.7?"top":"ramp").addPoly(g.verts,g.normal);const u=new P(...l.pts.T0),f=new P(...l.pts.T1),d=u.distanceTo(f),p=new ae(6,6,d),v=new he().lookAt(u,f,new P(0,1,0));p.applyMatrix4(v),p.translate((u.x+f.x)/2,(u.y+f.y)/2+1,(u.z+f.z)/2),o.push(p)}for(const[l,h]of a){const u=h.geometry();if(!u)continue;const f=new dt(u,n[l]||n.top);f.castShadow=!0,f.receiveShadow=!0,f.matrixAutoUpdate=!1,f.updateMatrix(),this.group.add(f),c.meshes.push(f),c.geos.push(u)}if(o.length){const l=lr(o,!1);o.forEach(u=>u.dispose());const h=new dt(l,Qn(i.trim,i.trimIntensity));h.matrixAutoUpdate=!1,this.group.add(h),c.meshes.push(h),c.geos.push(l)}return c}appendChunk(t,e){const n=this._buildGeometry(t,[]),i=e.map(a=>({p:a,taken:!1}));return this.coinList.push(...i),{built:n,coinObjs:i}}appendArchChunk(t,e){const n=fd(this,t,this.archMats);this.fragiles.push(...n.fragiles.filter(a=>!this.fragiles.includes(a)));const i=e.map(a=>({p:a,taken:!1}));return this.coinList.push(...i),this.archChunks=this.archChunks||[],this.archChunks.push(n),{built:n,coinObjs:i}}removeArchChunk(t){Il(this,t.built),this.archChunks&&(this.archChunks=this.archChunks.filter(n=>n!==t.built));const e=new Set(t.coinObjs);this.coinList=this.coinList.filter(n=>!e.has(n))}removeChunk(t){for(const n of t.built.meshes)n.removeFromParent();for(const n of t.built.geos)n.dispose();for(const n of t.built.brushes)this.world.remove(n);for(const n of t.built.fragiles){n.mesh.removeFromParent();const i=this.fragiles.indexOf(n);i>=0&&this.fragiles.splice(i,1)}const e=new Set(t.coinObjs);this.coinList=this.coinList.filter(n=>!e.has(n))}_buildFragile(t,e,n,i,a=!1){const r=t.max[0]-t.min[0],o=t.max[1]-t.min[1],c=t.max[2]-t.min[2],l=new ae(r,o,c),h=l.attributes.uv;for(let p=0;p<(a?0:h.count);p++){const v=Math.floor(p/4),g=v<2?c:r,m=v===2||v===3?c:o;h.setXY(p,h.getX(p)*g*To,h.getY(p)*m*To)}const u=new dt(l,[i,i,n,i,i,i]);u.position.set((t.min[0]+t.max[0])/2,(t.min[1]+t.max[1])/2,(t.min[2]+t.max[2])/2),u.castShadow=!0,u.receiveShadow=!0;const f=new gf(new zx(l),new mf({color:16734762,transparent:!0,opacity:.8}));u.add(f),this.group.add(u),this.disposables.push(l,f.geometry,f.material);const d={brush:e,mesh:u,home:u.position.clone(),state:"idle",t:0};return this.fragiles.push(d),d}touchFragile(t){const e=this.fragiles.find(n=>n.brush===t);e&&e.state==="idle"&&(e.state="shaking",e.t=0)}resetFragiles(){this.game&&(this.game.shadowKey="");for(const t of this.fragiles)t.state="idle",t.t=0,t.brush.active=!0,t.mesh.visible=!0,t.mesh.position.copy(t.home),t.mesh.rotation.set(0,0,0)}_curtain(t,e,n=80){const i=new Le({vertexShader:Ul,fragmentShader:a2,uniforms:{uColor:{value:new nt(e)},uTime:{value:0},uAlpha:{value:.32}},transparent:!0,depthWrite:!1,side:mn,blending:tn});this.curtainMats.push(i);const[a,r,o]=t.min,[c,,l]=t.max,h=[],u=(p,v,g,m)=>{const x=new Cn(p,n);x.rotateY(m),x.translate(v,r+n/2+.5,g),h.push(x)};u(c-a,(a+c)/2,o+1,0),u(c-a,(a+c)/2,l-1,0),u(l-o,a+1,(o+l)/2,Math.PI/2),u(l-o,c-1,(o+l)/2,Math.PI/2);const f=lr(h);h.forEach(p=>p.dispose());const d=new dt(f,i);return d.renderOrder=5,this.group.add(d),this.disposables.push(f,i),{mesh:d,mat:i}}_gate(t,e,n,i){const a=(t.min[0]+t.max[0])/2,r=(t.min[2]+t.max[2])/2,o=t.min[1],c=Math.min(t.max[0]-t.min[0],t.max[2]-t.min[2])*.92,l=new oe,h=this.mats.side,u=Qn(n,1.7),f=230;for(const m of[-1,1]){const x=new dt(new ae(22,f,22),h);x.position.set(m*c/2,f/2,0),x.castShadow=!0,l.add(x);const y=new dt(new ae(5,f*.85,2),u);y.position.set(m*c/2,f/2,11.5),l.add(y);const b=y.clone();b.position.z=-11.5,l.add(b)}const d=new dt(new ae(c+30,46,26),h);d.position.set(0,f,0),d.castShadow=!0,l.add(d);const p=Wf(e,"#ffffff",n),v=new en({map:p,transparent:!0,depthWrite:!1,color:new nt(1.6,1.6,1.6)});for(const m of[1,-1]){const x=new dt(new Cn(c*.8,c*.2),v);x.position.set(0,f+60,m*2),m<0&&(x.rotation.y=Math.PI),l.add(x)}const g=new dt(new ae(c+32,4,27),u);return g.position.set(0,f-25,0),l.add(g),l.position.set(a,o,r),l.rotation.y=i,this.group.add(l),this.disposables.push(v),l}_buildZones(){const t=this.data;if(t.zones.start){this.startCurtain=this._curtain(t.zones.start,"#3dff8b");const n=t.zones.start,i=t.spawn.yaw,a=-Math.sin(i),r=-Math.cos(i),o=(n.max[0]-n.min[0])/2,c={min:[n.min[0]+a*o,n.min[1],n.min[2]+r*o],max:[n.max[0]+a*o,n.max[1],n.max[2]+r*o]};t.arch||this._gate(c,"START","#3dff8b",i)}if(t.zones.end){this.endCurtain=this._curtain(t.zones.end,"#ffcc33",150),t.arch||this._gate(t.zones.end,"FINISH","#ffcc33",0);const n=t.zones.end,i=new dt(new hh(26,7,96,12),new te({color:16765773,metalness:1,roughness:.2,emissive:10053120,emissiveIntensity:.6}));i.position.set((n.min[0]+n.max[0])/2,n.min[1]+130,(n.min[2]+n.max[2])/2),this.group.add(i),this.animated.push(a=>{i.rotation.y=a*1.2,i.position.y=n.min[1]+130+Math.sin(a*2)*8}),this.disposables.push(i.geometry,i.material)}this.cpVisuals=[];const e=new yn(70,4,12,64);this.disposables.push(e);for(const n of t.checkpoints){if(n.index===0){this.cpVisuals.push(null);continue}const i=this._curtain(n,"#36c6ff",90),a=(n.min[0]+n.max[0])/2,r=(n.min[2]+n.max[2])/2,o=Qn("#36c6ff",2.5).clone(),c=new dt(e,o);c.position.set(a,n.min[1]+110,r);const l=new dt(e,o);l.scale.setScalar(.7),c.add(l),this.group.add(c);const h=new Le({vertexShader:Ul,fragmentShader:pd,uniforms:{uColor:{value:new nt("#36c6ff")},uTime:{value:0},uAlpha:{value:1}},transparent:!0,depthWrite:!1,blending:tn,side:mn}),u=new dt(new Qt(60,60,t.arch?240:600,24,1,!0),h);u.geometry.translate(0,t.arch?120:300,0),u.position.set(a,n.min[1],r),this.group.add(u),this.curtainMats.push(h),this.disposables.push(o,h,u.geometry);const f={ring:c,ring2:l,ringMat:o,beamMat:h,curtain:i,reached:!1};this.cpVisuals.push(f),this.animated.push(d=>{c.rotation.y=d*.9,c.rotation.x=Math.sin(d*.7)*.3+Math.PI/2*0,l.rotation.x=d*1.7,c.position.y=n.min[1]+110+Math.sin(d*1.5+a)*6})}}markCheckpoint(t){const e=this.cpVisuals[t];if(!e||e.reached)return;e.reached=!0;const n=new nt("#3dff8b");e.ringMat.color.copy(n).multiplyScalar(2.5),e.beamMat.uniforms.uColor.value.copy(n),e.curtain.mat.uniforms.uColor.value.copy(n)}resetCheckpoints(){for(const t of this.cpVisuals){if(!t)continue;t.reached=!1;const e=new nt("#36c6ff");t.ringMat.color.copy(e).multiplyScalar(2.5),t.beamMat.uniforms.uColor.value.copy(e),t.curtain.mat.uniforms.uColor.value.copy(e)}}_buildBoosters(){const t=this.data,e=hd("#00ffd0"),n=hd("#ffb020");this.boosterMats=[];for(const i of t.boosters){const a=e.clone();a.needsUpdate=!0,a.wrapS=a.wrapT=Kn,a.repeat.set(1,1.5);const r=new en({map:a,transparent:!0,blending:tn,depthWrite:!1,color:new nt(2,2,2)}),o=i.max[0]-i.min[0],c=new dt(new Cn(o,o),r);c.rotation.x=-Math.PI/2,c.rotation.z=Math.atan2(i.dir[0],i.dir[2])+Math.PI,c.position.set(i.pos[0],i.pos[1]+.8,i.pos[2]),this.group.add(c),this.boosterMats.push(a),this.disposables.push(a,r,c.geometry)}this.padVisuals=[];for(const i of t.pads){const a=new oe,r=new dt(new Qt(64,72,10,32),new te({color:2239027,metalness:.9,roughness:.3}));r.position.y=5,a.add(r);const o=Qn("#ffb020",3),c=new dt(new yn(52,4,8,40),o);c.rotation.x=Math.PI/2,c.position.y=11,a.add(c);const l=new dt(new Lo(48,32),new en({map:n,transparent:!0,blending:tn,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=10.5,a.add(l);const h=new Le({vertexShader:Ul,fragmentShader:pd,uniforms:{uColor:{value:new nt("#ffb020")},uTime:{value:0},uAlpha:{value:1}},transparent:!0,depthWrite:!1,blending:tn,side:mn});this.curtainMats.push(h);const u=new dt(new Qt(50,50,260,24,1,!0),h);u.position.y=140,a.add(u),a.position.set(i.pos[0],i.pos[1],i.pos[2]),this.group.add(a),this.padVisuals.push({ring:c,g:a}),this.disposables.push(r.geometry,r.material,c.geometry,l.geometry,l.material,u.geometry,h),this.animated.push(f=>{c.scale.setScalar(1+Math.sin(f*6)*.06),l.rotation.z=f})}}_buildCoins(){const t=this.data,e=new Qt(11,11,3,24);e.rotateX(Math.PI/2);const n=new te({color:16762941,metalness:1,roughness:.22,emissive:16751104,emissiveIntensity:.55});this.coinList=t.coins.map(i=>({p:i,taken:!1})),this.coinCap=t.endless?400:Math.max(1,t.coins.length),this.coinMesh=new Lc(e,n,this.coinCap),this.coinMesh.count=Math.min(this.coinCap,this.coinList.length),this.coinMesh.frustumCulled=!1,this.group.add(this.coinMesh),this.disposables.push(e,n),this._dummy=new Re,this.updateCoins(0)}updateCoins(t){const e=this._dummy,n=Math.min(this.coinCap,this.coinList.length);this.coinMesh.count=n;for(let i=0;i<n;i++){const a=this.coinList[i],r=a.p;a.taken?e.scale.setScalar(1e-4):e.scale.setScalar(1),e.position.set(r[0],r[1]+Math.sin(t*2.5+i)*4,r[2]),e.rotation.set(0,t*2.4+i*.7,0),e.updateMatrix(),this.coinMesh.setMatrixAt(i,e.matrix)}this.coinMesh.instanceMatrix.needsUpdate=!0}resetCoins(){for(const t of this.coinList)t.taken=!1}_buildCores(){const t=this.data;this.cores=[];const e=new Un(16,0),n=new Un(24,1),i=new yn(30,1.6,6,48);this.disposables.push(e,n,i);const a=aa();t.cores.forEach((r,o)=>{const c=new oe,l=new dt(e,new te({color:12946431,emissive:10502399,emissiveIntensity:2.2,metalness:.3,roughness:.2,flatShading:!0})),h=new dt(n,new en({color:14264575,wireframe:!0,transparent:!0,opacity:.45})),u=new dt(i,Qn("#c77dff",2.2)),f=new dt(i,Qn("#7df9ff",2.2));f.scale.setScalar(1.25);const d=new vo(new ir({map:a,color:11758591,transparent:!0,blending:tn,depthWrite:!1,opacity:.8}));d.scale.setScalar(150),c.add(l,h,u,f,d),c.position.set(r[0],r[1],r[2]),this.group.add(c),this.cores.push({g:c,core:l,shell:h,r1:u,r2:f,pos:r,collected:!1,i:o}),this.disposables.push(l.material,h.material,d.material)})}_buildTargets(){this.targets=[];const t=this.data.targets||[];if(!t.length)return;const e=new Ka(13,0);e.scale(1,1.7,1);const n=new Ka(6,0),i=new yn(24,1.4,6,40);this.disposables.push(e,n,i);const a=aa(),r=["#36e2ff","#ff3df0","#ffcc33"];t.forEach((o,c)=>{const l=new nt(r[c%r.length]),h=new oe,u=new dt(e,new te({color:l,emissive:l,emissiveIntensity:.7,metalness:.3,roughness:.1,flatShading:!0,transparent:!0,opacity:.88})),f=new dt(n,new en({color:l.clone().multiplyScalar(3)})),d=new dt(i,new en({color:l.clone().multiplyScalar(2),transparent:!0,opacity:.8}));d.rotation.x=Math.PI/2;const p=new vo(new ir({map:a,color:l,transparent:!0,blending:tn,depthWrite:!1,opacity:.6}));p.scale.setScalar(90),h.add(u,f,d,p),h.position.set(o[0],o[1],o[2]),this.group.add(h),this.disposables.push(u.material,f.material,d.material,p.material),this.targets.push({pos:o,g:h,ring:d,shell:u,color:l,broken:!1,i:c})})}resetTargets(){for(const t of this.targets||[])t.broken=!1,t.g.visible=!0}setCoreCollected(t,e){const n=this.cores[t];n&&(n.collected=e,n.g.visible=!e)}_buildFailPlane(){const t=this.data,e=this.theme,n=t.bounds,i=(n.min[0]+n.max[0])/2,a=(n.min[2]+n.max[2])/2,r=Math.max(n.max[0]-n.min[0],n.max[2]-n.min[2])+3e4;let o;const c=new Cn(r,r);c.rotateX(-Math.PI/2);const l=r/1024,h=f=>{f&&f.repeat.set(l,l)};switch(e.fail){case"lava":{const f=rd();o=new te({map:f.map,normalMap:f.normalMap,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:2.2,roughness:.9});break}case"water":{const f=cd("water",e.failColor);o=new te({color:new nt(e.failColor),normalMap:f.normalMap,normalScale:new j(.6,.6),roughness:.06,metalness:.35,envMapIntensity:1.4});break}case"void":{const f=ld("void",e.failColor);o=new te({map:f.map,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:1.6,roughness:.4,metalness:.6});break}case"toxic":{const f=od();o=new te({map:f.map,normalMap:f.normalMap,emissiveMap:f.emissiveMap,emissive:16777215,emissiveIntensity:1.4,roughness:.25});break}case"sand":{const f=Bf("quicksand","#a8743f");o=new te({map:f.map,normalMap:f.normalMap,roughness:1});break}case"clouds":default:o=new en({color:16777215,transparent:!0,opacity:0,depthWrite:!1})}[o.map,o.normalMap,o.emissiveMap].forEach(h),this.failMat=o;const u=new dt(c,o);u.position.set(i,t.failY,a),u.receiveShadow=e.fail!=="lava"&&e.fail!=="void",this.group.add(u),this.failPlane=u,this.disposables.push(c,o)}_buildDecor(){const t=this.data,e=this.theme,n=new Zi((t.def&&t.def.seed||1)*31+7),i=t.path;if(!i.length)return;const a=this.quality,r=a==="low"?16:a==="medium"?28:40,o=[];let c=0;for(;o.length<r&&c<r*20;){c++;const d=i[n.int(0,i.length-1)],p=n.float(0,Math.PI*2),v=n.float(1700,6500),g=d[0]+Math.cos(p)*v,m=d[2]+Math.sin(p)*v;let x=!0;for(let y=0;y<i.length;y+=1){const b=i[y];if((b[0]-g)**2+(b[2]-m)**2<1400*1400){x=!1;break}}x&&o.push([g,d[1],m,n.next(),n.next()])}const l=t.failY,h=new Re,u=(d,p,v,g,m=!1)=>{if(!v.length)return null;const x=new Lc(d,p,v.length);return v.forEach((y,b)=>{g(h,y,b),h.updateMatrix(),x.setMatrixAt(b,h.matrix)}),x.instanceMatrix.needsUpdate=!0,x.castShadow=m,x.receiveShadow=!0,this.group.add(x),this.disposables.push(d),x},f=this.mats.side;switch(this.mats.top,e.decor){case"pillars":{const d=new ae(1,1,1);u(d,f,o,(v,g)=>{const m=180+g[3]*420,x=900+g[4]*2600;v.position.set(g[0],l-200+x/2+g[1]*.3,g[2]),v.scale.set(m,x,m*(.6+g[4]*.8)),v.rotation.set(0,g[3]*3,0)});const p=new ae(1,1,1);u(p,Qn(e.trim,e.trimIntensity),o.filter((v,g)=>g%3===0),(v,g)=>{const m=180+g[3]*420,x=900+g[4]*2600;v.position.set(g[0],l-200+x*.82+g[1]*.3,g[2]),v.scale.set(m+6,14,m*(.6+g[4]*.8)+6),v.rotation.set(0,g[3]*3,0)});break}case"city":{const d=o2(e.accent,e.trim),p=new te({color:1382442,metalness:.7,roughness:.35,emissiveMap:d,emissive:16777215,emissiveIntensity:1.1,map:d});d.repeat.set(1,2);const v=new ae(1,1,1);u(v,p,o,(m,x)=>{const y=260+x[3]*520,b=1400+x[4]*4200;m.position.set(x[0],l-400+b/2,x[2]),m.scale.set(y,b,y),m.rotation.set(0,0,0)}),this.disposables.push(p,d);const g=new Ri(18,8,6);u(g,Qn("#ff2050",4),o.filter((m,x)=>x%2===0),(m,x)=>{const y=1400+x[4]*4200;m.position.set(x[0],l-400+y+30,x[2]),m.scale.setScalar(1)});break}case"mesas":{const d=new Qt(.75,1,1,9,3);Qr(d,n,.08),u(d,f,o,(p,v)=>{const g=500+v[3]*1200,m=500+v[4]*1500;p.position.set(v[0],l-100+m/2,v[2]),p.scale.set(g,m,g*(.7+v[3]*.5)),p.rotation.set(0,v[4]*6,0)});break}case"crystals":{const d=new Ka(1,0);d.scale(.35,1,.35);const p=new te({color:10479871,metalness:.1,roughness:.05,emissive:2789375,emissiveIntensity:.35,transparent:!0,opacity:.85,envMapIntensity:2});u(d,p,o,(v,g)=>{const m=500+g[4]*1900;v.position.set(g[0],l+m*.3,g[2]),v.scale.set(m*.9,m,m*.9),v.rotation.set((g[3]-.5)*.5,g[4]*6,(g[4]-.5)*.5)}),this.disposables.push(p);break}case"spires":{const d=new si(1,1,7,4);Qr(d,n,.06),u(d,f,o,(p,v)=>{const g=900+v[4]*2800,m=160+v[3]*360;p.position.set(v[0],l+g/2-60,v[2]),p.scale.set(m,g,m),p.rotation.set((v[3]-.5)*.2,v[4]*6,0)});break}case"islands":{const d=new si(1,1,9,3);d.rotateX(Math.PI),Qr(d,n,.1);const p=$f("grass","#6fae46"),v=new te({map:p.map,normalMap:p.normalMap,roughness:.95}),g=new Qt(1,1,1,9),m=Jn("temple","rock",{tex:"concrete",base:"#9b8f80",rough:.95}),x=(y,b,A=0,S=1)=>{const T=250+b[3]*700,C=b[1]-300+(b[4]-.5)*900;y.position.set(b[0],C+A*T,b[2]),y.scale.set(T,T*(S===1?1.4:.08),T),y.rotation.set(0,b[3]*6,0)};u(d,m,o,(y,b)=>x(y,b,-.7)),u(g,v,o,(y,b)=>x(y,b,0,0)),this.disposables.push(v);break}case"tanks":{const d=new Qt(1,1,1,24),p=new te({color:8029068,metalness:.85,roughness:.35});u(d,p,o,(m,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;m.position.set(x[0],l+b/2-50,x[2]),m.scale.set(y,b,y)});const v=new Ri(1,24,12,0,Math.PI*2,0,Math.PI/2);u(v,p,o,(m,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;m.position.set(x[0],l+b-50,x[2]),m.scale.set(y,y*.5,y)});const g=new Qt(1.02,1.02,1,24,1,!0);u(g,Qn(e.trim,2),o,(m,x)=>{const y=200+x[3]*400,b=500+x[4]*1400;m.position.set(x[0],l+b*.7,x[2]),m.scale.set(y,24,y)}),this.disposables.push(p);break}case"asteroids":{const d=new Un(1,1);Qr(d,n,.25),d.computeVertexNormals();const p=Jn("orbit","rock",{tex:"concrete",base:"#6b6670",rough:.95});u(d,p,o,(x,y)=>{const b=80+y[3]*600;x.position.set(y[0],y[1]+(y[4]-.5)*2400,y[2]),x.scale.set(b,b*(.6+y[4]*.6),b),x.rotation.set(y[3]*6,y[4]*6,0)});const v=new dt(new yn(2600,120,16,96),new te({color:13159636,metalness:.9,roughness:.3})),g=t.bounds;v.position.set((g.min[0]+g.max[0])/2+6e3,1500,(g.min[2]+g.max[2])/2-5e3),v.rotation.set(1.1,.3,0),this.group.add(v);const m=new dt(new yn(2600,30,8,96),Qn("#4cc9ff",3));v.add(m),m.position.z=120,this.animated.push(x=>{v.rotation.z=x*.02}),this.disposables.push(v.geometry,v.material,m.geometry);break}}}_buildParticles(){const t=this.theme.particles;if(t==="none")return;const e=this.quality,n=e==="low"?150:e==="medium"?350:600,i=new ve,a=new Float32Array(n*3),r=new Float32Array(n);for(let h=0;h<n;h++)a[h*3]=(Math.random()-.5)*2400,a[h*3+1]=(Math.random()-.5)*1400,a[h*3+2]=(Math.random()-.5)*2400,r[h]=Math.random();i.setAttribute("position",new be(a,3));const o={snow:{color:16777215,size:7,add:!1,vy:-60,sway:30,opacity:.9},embers:{color:16742954,size:6,add:!0,vy:70,sway:40,opacity:1},dust:{color:16773328,size:4,add:!0,vy:4,sway:12,opacity:.4},sparks:{color:8058879,size:5,add:!0,vy:30,sway:10,opacity:.8},spores:{color:11206502,size:6,add:!0,vy:10,sway:25,opacity:.7},petals:{color:16765160,size:8,add:!1,vy:-30,sway:60,opacity:.9}}[t]||{color:16777215,size:4,add:!0,vy:0,sway:10,opacity:.5},c=new vf({color:o.color,size:o.size,map:aa(),transparent:!0,opacity:o.opacity,depthWrite:!1,blending:o.add?tn:xs,sizeAttenuation:!0}),l=new sh(i,c);l.frustumCulled=!1,this.group.add(l),this.particles={pts:l,pos:a,seed:r,cfg:o,N:n},this.disposables.push(i,c)}updateParticles(t,e){const n=this.particles;if(!n)return;const{pos:i,seed:a,cfg:r,N:o}=n,c=e.x,l=e.y,h=e.z,u=this.time;for(let f=0;f<o;f++){const d=f*3;i[d+1]+=r.vy*t*(.6+a[f]*.8),i[d]+=Math.sin(u*.7+a[f]*20)*r.sway*t,i[d+2]+=Math.cos(u*.6+a[f]*17)*r.sway*t;let p=i[d]-c,v=i[d+1]-l,g=i[d+2]-h;p>1200?i[d]-=2400:p<-1200&&(i[d]+=2400),v>700?i[d+1]-=1400:v<-700&&(i[d+1]+=1400),g>1200?i[d+2]-=2400:g<-1200&&(i[d+2]+=2400)}n.pts.geometry.attributes.position.needsUpdate=!0}update(t,e){this.time+=t;const n=this.time;for(const i of this.animated)i(n);for(const i of this.curtainMats)i.uniforms.uTime.value=n;this.updateCoins(n);for(const i of this.targets||[])i.broken||(i.g.rotation.y=n*1.4+i.i,i.ring.rotation.y=n*2.2,i.ring.rotation.x=Math.PI/2+Math.sin(n*1.3+i.i)*.4,i.g.position.y=i.pos[1]+Math.sin(n*2+i.i)*5);for(const i of this.cores)i.collected||(i.core.rotation.y=n*1.5,i.core.rotation.x=n*.7,i.shell.rotation.y=-n*.6,i.r1.rotation.x=n*2,i.r1.rotation.y=n*.5,i.r2.rotation.y=n*1.6,i.r2.rotation.z=n*.8,i.g.position.y=i.pos[1]+Math.sin(n*2+i.i)*6);if(this.boosterMats)for(const i of this.boosterMats)i.offset.y=-n*1.6;if(this.liquidMats)for(const{mat:i,type:a}of this.liquidMats){const r=a==="lava"?.006:a==="water"?.012:a==="toxic"?.008:0;i.map&&i.map.offset.set(n*r,n*r*.7),i.normalMap&&i.normalMap.offset.set(-n*r*.8,n*r),i.emissiveMap&&i.emissiveMap.offset.set(n*r,n*r*.7),(a==="lava"||a==="toxic")&&(i.emissiveIntensity=1.3+Math.sin(n*1.4)*.3)}if(this.failMat){const i=this.theme.fail,a=i==="lava"?.004:i==="water"?.01:i==="toxic"?.006:0;this.failMat.map&&this.failMat.map.offset.set(n*a,n*a*.6),this.failMat.normalMap&&this.failMat.normalMap.offset.set(-n*a*.7,n*a),this.failMat.emissiveMap&&this.failMat.emissiveMap.offset.set(n*a,n*a*.6),(i==="lava"||i==="toxic")&&(this.failMat.emissiveIntensity=1.8+Math.sin(n*1.3)*.4)}for(const i of this.fragiles)i.state==="shaking"?(i.t+=t,i.mesh.position.set(i.home.x+(Math.random()-.5)*3,i.home.y+(Math.random()-.5)*2,i.home.z+(Math.random()-.5)*3),i.t>.42&&(i.state="falling",i.t=0,i.brush.active=!1,this.game.shadowKey="",i.vy=0,this.game&&this.game.onFragileBreak&&this.game.onFragileBreak(i))):i.state==="falling"?(i.t+=t,i.vy-=900*t,i.mesh.position.y+=i.vy*t,i.mesh.rotation.x+=t*.8,i.mesh.rotation.z+=t*.5,i.t>1.4&&(i.mesh.visible=!1,i.state="gone",i.t=0)):i.state==="gone"&&(i.t+=t,i.t>2.2&&(i.state="idle",i.brush.active=!0,i.mesh.visible=!0,i.mesh.position.copy(i.home),i.mesh.rotation.set(0,0,0)));e&&this.updateParticles(t,e)}dispose(){if(this.archPart&&Il(this,this.archPart),this.archChunks)for(const t of this.archChunks)Il(this,t);for(const t of this.disposables)try{t.dispose()}catch{}this.group.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.disposed}),this.group.removeFromParent()}}function Qr(s,t,e){const n=s.attributes.position,i=new Map;for(let a=0;a<n.count;a++){const r=`${n.getX(a).toFixed(3)},${n.getY(a).toFixed(3)},${n.getZ(a).toFixed(3)}`;let o=i.get(r);o||(o=[t.float(-e,e),t.float(-e,e),t.float(-e,e)],i.set(r,o)),n.setXYZ(a,n.getX(a)*(1+o[0]),n.getY(a)*(1+o[1]*.5),n.getZ(a)*(1+o[2]))}s.computeVertexNormals()}function o2(s,t){const e=document.createElement("canvas");e.width=128,e.height=512;const n=e.getContext("2d");n.fillStyle="#04050a",n.fillRect(0,0,128,512);for(let a=0;a<32;a++){const r=a*16+4,o=Math.random()<.12;for(let c=0;c<6;c++){const l=6+c*20;if(!(o||Math.random()<.28)){n.fillStyle="#0c1020",n.fillRect(l,r,14,9);continue}const u=Math.random();n.fillStyle=u<.6?"#ffd9a0":u<.8?s:t,n.globalAlpha=.55+Math.random()*.45,n.fillRect(l,r,14,9),n.globalAlpha=1}}n.fillStyle=t,n.fillRect(0,0,3,512);const i=new pa(e);return i.colorSpace=Ne,i.wrapS=i.wrapT=Kn,i.anisotropy=4,i}const l2=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_Position.z = gl_Position.w; // push to far plane
}
`,c2=`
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
`;class h2{constructor(){this.uniforms={uTop:{value:new nt},uHorizon:{value:new nt},uBottom:{value:new nt},uSun:{value:new nt},uCloudColor:{value:new nt},uSunDir:{value:new P(0,1,0)},uSunSize:{value:.9995},uGlow:{value:.4},uClouds:{value:.5},uStars:{value:0},uAurora:{value:0},uNebula:{value:0},uPlanet:{value:0},uSynthSun:{value:0},uTime:{value:0}};const t=new Le({vertexShader:l2,fragmentShader:c2,uniforms:this.uniforms,side:hn,depthWrite:!1,depthTest:!0,fog:!1});this.mesh=new dt(new Ri(1e3,48,24),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}apply(t){const e=t.sky,n=this.uniforms;n.uTop.value.set(e.top),n.uHorizon.value.set(e.horizon),n.uBottom.value.set(e.bottom),n.uSun.value.set(e.sun),n.uCloudColor.value.set(e.cloudColor),n.uSunDir.value.set(...e.sunDir).normalize(),n.uSunSize.value=e.sunSize,n.uGlow.value=e.glow,n.uClouds.value=e.clouds,n.uStars.value=e.stars,n.uAurora.value=e.aurora,n.uNebula.value=e.nebula,n.uPlanet.value=e.planet,n.uSynthSun.value=e.synthSun||0}update(t,e){this.uniforms.uTime.value+=t,this.mesh.position.copy(e.position)}}const Gn=1200;class u2{constructor(t){this.scene=t;const e=new ve;this.pos=new Float32Array(Gn*3),this.col=new Float32Array(Gn*3),this.size=new Float32Array(Gn),this.alpha=new Float32Array(Gn),this.vel=new Float32Array(Gn*3),this.life=new Float32Array(Gn),this.maxLife=new Float32Array(Gn),this.grav=new Float32Array(Gn),this.baseSize=new Float32Array(Gn),e.setAttribute("position",new be(this.pos,3)),e.setAttribute("color",new be(this.col,3)),e.setAttribute("size",new be(this.size,1)),e.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Le({uniforms:{uMap:{value:aa()},uScale:{value:600}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:tn}),this.points=new sh(e,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.cursor=0,this._c=new nt}setScale(t){this.mat.uniforms.uScale.value=t*.6}emit(t,e,n,i,a,r,o,c,l,h=0){const u=this.cursor;this.cursor=(this.cursor+1)%Gn,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=n,this.vel[u*3]=i,this.vel[u*3+1]=a,this.vel[u*3+2]=r,this._c.set(o),this.col[u*3]=this._c.r,this.col[u*3+1]=this._c.g,this.col[u*3+2]=this._c.b,this.baseSize[u]=c,this.size[u]=c,this.life[u]=l,this.maxLife[u]=l,this.grav[u]=h,this.alpha[u]=1}ring(t,e,n,i,a=18,r=160,o=10,c=.45){for(let l=0;l<a;l++){const h=l/a*Math.PI*2+Math.random()*.3,u=r*(.6+Math.random()*.6);this.emit(t,e+2,n,Math.cos(h)*u,15+Math.random()*30,Math.sin(h)*u,i,o*(.7+Math.random()*.6),c*(.7+Math.random()*.6),-60)}}burst(t,e,n,i,a=30,r=260,o=12,c=.8,l=300){for(let h=0;h<a;h++){const u=Math.random()*2-1,f=Math.random()*Math.PI*2,d=Math.sqrt(1-u*u),p=r*(.4+Math.random()*.8);this.emit(t,e,n,d*Math.cos(f)*p,u*p+r*.3,d*Math.sin(f)*p,i,o*(.6+Math.random()*.8),c*(.6+Math.random()*.7),l)}}fountain(t,e,n,i,a=20){for(let r=0;r<a;r++){const o=Math.random()*Math.PI*2,c=Math.random()*50;this.emit(t+Math.cos(o)*c,e,n+Math.sin(o)*c,0,300+Math.random()*300,0,i,10+Math.random()*8,.8,200)}}update(t){let e=!1;for(let n=0;n<Gn;n++){if(this.life[n]<=0){this.alpha[n]!==0&&(this.alpha[n]=0,e=!0);continue}e=!0,this.life[n]-=t;const i=n*3;this.vel[i+1]-=this.grav[n]*t,this.vel[i]*=1-t*1.5,this.vel[i+2]*=1-t*1.5,this.pos[i]+=this.vel[i]*t,this.pos[i+1]+=this.vel[i+1]*t,this.pos[i+2]+=this.vel[i+2]*t;const a=Math.max(0,this.life[n]/this.maxLife[n]);this.alpha[n]=a,this.size[n]=this.baseSize[n]*(.5+a*.7)}if(e){const n=this.points.geometry;n.attributes.position.needsUpdate=!0,n.attributes.alpha.needsUpdate=!0,n.attributes.size.needsUpdate=!0,n.attributes.color.needsUpdate=!0}}clear(){this.life.fill(0),this.alpha.fill(0)}}class d2{constructor(){this.N=90;const t=new ve;this.pos=new Float32Array(this.N*6),this.alpha=new Float32Array(this.N*2),this.data=[];for(let e=0;e<this.N;e++)this.data.push(this._spawn({},!0));t.setAttribute("position",new be(this.pos,3)),t.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Le({uniforms:{uColor:{value:new nt(16777215)},uOpacity:{value:0}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);}",fragmentShader:"uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor, vA * uOpacity); }",transparent:!0,depthWrite:!1,depthTest:!1,blending:tn}),this.mesh=new gf(t,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.level=0}_spawn(t,e=!1){const n=Math.random()*Math.PI*2,i=14+Math.random()*40;return t.x=Math.cos(n)*i,t.y=Math.sin(n)*i*.7,t.z=e?-Math.random()*180:-180-Math.random()*40,t.len=10+Math.random()*30,t.speed=.7+Math.random()*.6,t}update(t,e,n){const i=n?Math.max(0,Math.min(1,(e-520)/900)):0;if(this.level+=(i-this.level)*Math.min(1,t*4),this.mat.uniforms.uOpacity.value=this.level*.55,this.mesh.visible=this.level>.01,!this.mesh.visible)return;const a=e*.5;for(let r=0;r<this.N;r++){const o=this.data[r];o.z+=a*o.speed*t,o.z>-5&&this._spawn(o);const c=r*6;this.pos[c]=o.x,this.pos[c+1]=o.y,this.pos[c+2]=o.z,this.pos[c+3]=o.x*1.04,this.pos[c+4]=o.y*1.04,this.pos[c+5]=o.z-o.len*(.5+this.level);const l=Math.min(1,-o.z/40)*Math.min(1,(o.z+220)/60);this.alpha[r*2]=.9*l,this.alpha[r*2+1]=0}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.alpha.needsUpdate=!0}}const Oc=10;class f2{constructor(){this.samples=[],this.acc=0}reset(){this.samples=[],this.acc=0}push(t,e,n){this.acc+=t,(this.samples.length===0||this.acc>=1/Oc)&&(this.acc=this.samples.length===0?0:this.acc-1/Oc,this.samples.push([Math.round(e[0]),Math.round(e[1]),Math.round(e[2]),Math.round(n*100)]))}encode(){const t=this.samples;if(t.length<2)return null;const e=new Int32Array(4);e.set(t[0]);const n=new Int16Array((t.length-1)*4);for(let r=1;r<t.length;r++)for(let o=0;o<4;o++){let c=t[r][o]-t[r-1][o];o===3&&(c=((c+314)%628+628)%628-314),n[(r-1)*4+o]=Math.max(-32768,Math.min(32767,c))}const i=new Uint8Array(16+n.byteLength);i.set(new Uint8Array(e.buffer),0),i.set(new Uint8Array(n.buffer),16);let a="";for(let r=0;r<i.length;r++)a+=String.fromCharCode(i[r]);return btoa(a)}}function p2(s){try{const t=atob(s),e=new Uint8Array(t.length);for(let r=0;r<t.length;r++)e[r]=t.charCodeAt(r);const n=new Int32Array(e.buffer.slice(0,16)),i=new Int16Array(e.buffer.slice(16)),a=[[n[0],n[1],n[2],n[3]]];for(let r=0;r<i.length/4;r++){const o=a[a.length-1];a.push([o[0]+i[r*4],o[1]+i[r*4+1],o[2]+i[r*4+2],o[3]+i[r*4+3]])}return a}catch{return null}}class m2{constructor(t){this.group=new oe;const e=new Le({uniforms:{uColor:{value:new nt(8255999)},uTime:{value:0}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:tn});this.mat=e;const n=new dt(new An(13,34,6,16),e);n.position.y=30;const i=new dt(new Ri(10,16,12),e);i.position.y=64;const a=new dt(new ae(14,4,6),new en({color:new nt(8255999).multiplyScalar(3)}));a.position.set(0,65,-8),this.group.add(n,i,a);const r=document.createElement("canvas");r.width=256,r.height=64;const o=r.getContext("2d");o.font='700 40px "Barlow Condensed", Arial',o.textAlign="center",o.fillStyle="#7df9ff",o.shadowColor="#00c8ff",o.shadowBlur=12,o.fillText("PERSONAL BEST",128,44);const c=new pa(r);c.colorSpace=Ne;const l=new vo(new ir({map:c,transparent:!0,depthWrite:!1}));l.scale.set(80,20,1),l.position.y=92,this.group.add(l),this.group.visible=!1,t.add(this.group),this.samples=null,this.t=0}load(t){this.samples=t,this.t=0,this.group.visible=!!t}restart(){this.t=0}stop(){this.group.visible=!1}update(t,e,n){if(!this.samples||!n){this.group.visible=!1;return}this.mat.uniforms.uTime.value+=t,e&&(this.t+=t);const i=this.t*Oc,a=Math.floor(i);if(a>=this.samples.length-1){this.group.visible=!1;return}this.group.visible=!0;const r=this.samples[a],o=this.samples[a+1],c=i-a;this.group.position.set(r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,r[2]+(o[2]-r[2])*c);let l=o[3]-r[3];this.group.rotation.y=(r[3]+l*c)/100}dispose(){this.group.removeFromParent()}}const md=["blocks","solids","decor","liquids","lamps","signs","arrows","ladders","coins","boosters","pads","path"];function g2(s){const t=Object.keys(Je).filter(o=>Je[o].outdoor),e=t[s%t.length],n={id:"endless",name:"Endless",style:e,seed:s,liquid:Je[e].liquid,coinEvery:1,gravity:e==="station"?.7:1},i=new $c(n);i.start();const a=i.build(),r={};for(const[o,c]of Object.entries(a))r[o]=Array.isArray(c)?c.slice():c;return Object.assign(r,{id:"endless",name:"Endless",style:e,theme:Je[e].base,endless:!0,gravity:n.gravity,medals:null,def:{seed:s},zones:{start:a.zones.start,end:null}}),{data:r,course:i}}class v2{constructor(t,e){this.level=t,this.c=e,this.rng=new Zi((e.def.seed||1)*7+3),this.idx={};for(const n of md)this.idx[n]=e[n].length;this.chunks=[],this.stageCount=0,this.pathLen=[0],this.bestIndex=0,this.distance=0,this.boosters=[],this.pads=[],this.killY=e.killBelow[0];for(const n of e.blocks)n.data={pathIndex:0,killY:this.killY};this.generateChunk(),this.generateChunk()}get tier(){return Math.min(4,1+Math.floor(this.stageCount/3))}generateChunk(){const t=this.c,e=this.rng,n=this.tier,i=185+n*18,a=205+n*22,r=132-n*10,o=[f=>f.line(5,{D:[i,a],size:r}),f=>f.zig(7,{D:a,size:r-8,amp:60+n*12}),f=>f.wave(8,{D:a,size:r-8,amp:120+n*25,period:e.int(5,8)}),f=>f.diag(6,{D:a,size:r-8,from:-160,to:160}),f=>f.pairs(5,{D:a,size:r-12,gapX:260+n*15}),f=>n>=2?f.sinkers(5,{D:[i,a],size:r}):f.line(5,{D:i,size:r}),f=>f.stairs(4,{D:i,size:r,rise:26,amp:50}),f=>f.boost({gapD:380+n*40})];this.stageCount>0&&this.stageCount%3===0&&t.turn(e.chance(.5)?"left":"right"),t.stage({W:700},f=>{e.pick(o)(f),e.pick(o)(f),e.chance(.6)&&f.secret({side:e.sign()})}),this.stageCount++;const c={};for(const f of md)c[f]=t[f].slice(this.idx[f]),this.idx[f]=t[f].length;const l=t.killBelow[t.killBelow.length-1],h=t.path.length-c.path.length;for(const f of c.blocks){const d=(f.min[0]+f.max[0])/2,p=(f.min[2]+f.max[2])/2;let v=-1;for(let g=0;g<c.path.length;g++){const m=c.path[g];if(Math.abs(m[0]-d)<1&&Math.abs(m[2]-p)<1){v=h+g;break}}f.data={pathIndex:v>=0?v:null,killY:l}}for(let f=Math.max(1,this.pathLen.length);f<t.path.length;f++){const d=t.path[f-1],p=t.path[f];this.pathLen[f]=this.pathLen[f-1]+Math.hypot(p[0]-d[0],p[2]-d[2])}for(const f of t.cores.splice(0))c.coins.push(f);const u=this.level.appendArchChunk(c,c.coins);this.boosters.push(...c.boosters),this.pads.push(...c.pads),this.chunks.push({handle:u,lastPath:t.path.length-1})}onGround(t){const e=t&&t.data;if(!e)return;e.killY!=null&&(this.killY=e.killY);const n=e.pathIndex;if(n==null)return;n>this.bestIndex&&(this.bestIndex=n,this.distance=this.pathLen[n]||this.distance);const i=this.chunks[this.chunks.length-1];for(i&&n>i.lastPath-10&&this.generateChunk();this.chunks.length>4&&this.chunks[0].lastPath<n-14;){const a=this.chunks.shift();this.level.removeArchChunk(a.handle)}}get meters(){return Math.floor(this.distance/52.5)}}const Xt=s=>s<.5?2*s*s:1-Math.pow(-2*s+2,2)/2,Xi=s=>1-Math.pow(1-s,3),Bc=s=>1+2.70158*Math.pow(s-1,3)+1.70158*Math.pow(s-1,2),se=s=>Math.sin(Math.PI*Ue(s,0,1)),qt=(s,t,e)=>Ue((s-t)/(e-t),0,1),x2={twirl:{dur:.55,fn:(s,t)=>{t.kRot.y=Xt(s)*Math.PI*2,t.aRot.z=se(s)*.15}},doubleTwirl:{dur:.75,fn:(s,t)=>{t.kRot.y=Xt(s)*Math.PI*4,t.aRot.z=se(s)*.2,t.aPos.y=se(s)*1.5}},roll:{dur:.6,fn:(s,t)=>{t.kRot.z=-Xt(s)*Math.PI*2,t.aRot.y=se(s)*.2}},helicopter:{dur:1,fn:(s,t)=>{const e=se(s);t.aPos.set(-3*e,4*e,2*e),t.aRot.x=-.5*e,t.kRot.x=Xt(qt(s,.1,.9))*Math.PI*6,t.release=s>.1&&s<.9}},flip:{dur:.85,fn:(s,t)=>{const e=qt(s,.12,.82);t.kPos.y=se(e)*14,t.kPos.z=-se(e)*3,t.kRot.x=-Xt(e)*Math.PI*2,t.aPos.y=-se(s)*2+(s<.15?Math.sin(s/.15*Math.PI)*2:0),t.release=e>0&&e<1}},bigFlip:{dur:1.05,fn:(s,t)=>{const e=qt(s,.1,.88);t.kPos.y=se(e)*22,t.kPos.x=Math.sin(e*Math.PI*2)*2,t.kRot.x=-Xt(e)*Math.PI*4,t.kRot.y=Xt(e)*Math.PI,t.aPos.y=-se(s)*3,t.release=e>0&&e<1}},throwCatch:{dur:1.3,fn:(s,t)=>{const e=qt(s,.12,.85);t.kPos.y=se(e)*30,t.kPos.x=-Math.sin(e*Math.PI)*6,t.kPos.z=-se(e)*8,t.kRot.z=Xt(e)*Math.PI*4,t.kRot.x=-Xt(e)*Math.PI*2,t.aPos.y=se(qt(s,.55,1))*5-se(qt(s,0,.2))*3,t.aRot.z=se(qt(s,.55,1))*.3,t.release=e>0&&e<1}},bladeDance:{dur:1.1,fn:(s,t)=>{const e=s*4,n=Math.floor(e),i=Xt(e-n);t.kRot.z=(n%2?1-i:i)*Math.PI*(n%2?-1:1),t.kRot.y=Xt(s)*Math.PI*2,t.aRot.y=Math.sin(s*Math.PI*4)*.12,t.aPos.y=se(s)*2}},reverseGrip:{dur:1,fn:(s,t)=>{const e=Bc(qt(s,0,.3)),n=Xt(qt(s,.65,1));t.kRot.z=(e-n)*Math.PI,t.aRot.x=(e-n)*.25,t.aPos.y=-(e-n)*2}},ringSpin:{dur:.75,fn:(s,t,e)=>{t.pivot=e.ringAt||null,t.kRot.z=Xt(s)*Math.PI*4,t.aRot.z=se(s)*.1}},ringStorm:{dur:1.2,fn:(s,t,e)=>{t.pivot=e.ringAt||null,t.kRot.z=Xt(s)*Math.PI*8,t.aPos.y=se(s)*3,t.aRot.z=Math.sin(s*Math.PI*2)*.2}},balisongAerial:{dur:1,fn:(s,t)=>{const e=Xt(qt(s,0,.45)),n=Xt(qt(s,.55,1));t.handleA=(e-n)*Math.PI,t.handleB=-(e-n)*Math.PI,t.kRot.y=Xt(s)*Math.PI*2,t.aRot.z=se(s)*.2}},balisongFan:{dur:1.2,fn:(s,t)=>{const e=Math.sin(s*Math.PI*4);t.handleA=Math.max(0,e)*Math.PI,t.handleB=-Math.max(0,-e)*Math.PI,t.kRot.z=Math.sin(s*Math.PI*2)*.6,t.kRot.y=Xt(s)*Math.PI*2}},balisongStorm:{dur:1.6,fn:(s,t)=>{const e=Math.sin(s*Math.PI*6);t.handleA=Math.max(0,e)*Math.PI,t.handleB=-Math.max(0,-e)*Math.PI;const n=qt(s,.45,.85);t.kPos.y=se(n)*18,t.kRot.x=-Xt(n)*Math.PI*2,t.kRot.y=Xt(s)*Math.PI*4,t.release=n>0&&n<1}},flipOpen:{dur:1.1,fn:(s,t)=>{const e=Xt(qt(s,0,.25)),n=Bc(qt(s,.5,.68));t.handleA=Math.PI*.97*e*(1-n),t.aRot.z=se(qt(s,.45,.85))*.28,t.aPos.y=-se(qt(s,0,.5))*1.2+se(qt(s,.5,.85))*1.6}},cartwheel:{dur:1,fn:(s,t,e)=>{t.pivot=e.ringAt||null,t.kRot.x=Xt(s)*Math.PI*4,t.aRot.y=se(s)*.25,t.aPos.y=se(s)*1.2}},hookFlick:{dur:.7,fn:(s,t)=>{const e=se(qt(s,0,.6));t.kRot.x=-e*1.3,t.kRot.z=Math.sin(s*Math.PI*2)*.3,t.aPos.z=-e*3,t.aRot.x=e*.2}},palmSpin:{dur:1.3,fn:(s,t)=>{const e=Xt(qt(s,0,.15))*(1-Xt(qt(s,.85,1)));t.kRot.x=-e*Math.PI/2,t.kRot.z=Xt(qt(s,.12,.88))*Math.PI*6,t.aPos.y=e*1.5,t.aRot.x=e*.3}},heavySlam:{dur:1,fn:(s,t)=>{const e=qt(s,.1,.75),n=e<.5?Xi(e*2)*.5:.5+Xt((e-.5)*2)*.5;t.kRot.z=-n*Math.PI*2,t.aPos.y=se(qt(s,0,.5))*3-se(qt(s,.75,1))*2,t.aRot.x=-se(qt(s,.75,1))*.25}},toss:{dur:.9,fn:(s,t)=>{const e=qt(s,.1,.85);t.kPos.y=se(e)*18,t.kRot.z=Xt(e)*Math.PI*3,t.kRot.y=Xt(e)*Math.PI*2,t.release=e>0&&e<1}}},y2={twirl:"TWIRL",doubleTwirl:"DOUBLE TWIRL",roll:"KNUCKLE ROLL",helicopter:"HELICOPTER",flip:"FLIP",bigFlip:"SKY FLIP",throwCatch:"OVER THE TOP",bladeDance:"BLADE DANCE",reverseGrip:"REVERSE FLICK",ringSpin:"RING SPIN",ringStorm:"RING STORM",balisongAerial:"AERIAL",balisongFan:"FAN",balisongStorm:"BUTTERFLY STORM",toss:"TOSS",flipOpen:"FLIP OPEN",cartwheel:"CARTWHEEL",hookFlick:"HOOK FLICK",palmSpin:"PALM SPIN",heavySlam:"HAMMER"},gd={tactical:[["twirl","roll","reverseGrip"],["doubleTwirl","flip","bladeDance"],["bigFlip","helicopter","throwCatch"]],talon:[["ringSpin","cartwheel"],["cartwheel","reverseGrip","ringSpin"],["ringStorm","cartwheel","throwCatch"]],flip:[["flipOpen"],["flipOpen","twirl"],["flipOpen","bigFlip","throwCatch"]],gut:[["hookFlick","twirl"],["hookFlick","roll","reverseGrip"],["palmSpin","hookFlick","throwCatch"]],huntsman:[["heavySlam"],["twirl","heavySlam"],["bigFlip","heavySlam","throwCatch"]],balisong:[["balisongAerial"],["balisongAerial","balisongFan"],["balisongStorm","balisongFan","throwCatch"]],bayonet:[["twirl","roll"],["flip","doubleTwirl","reverseGrip"],["bigFlip","helicopter","throwCatch"]],kukri:[["roll","twirl"],["flip","bladeDance"],["bigFlip","throwCatch","helicopter"]],cleaver:[["roll","flip"],["flip","doubleTwirl"],["bigFlip","throwCatch"]],kunai:[["ringSpin","toss"],["toss","ringSpin","bladeDance"],["ringStorm","throwCatch","helicopter"]]},b2={dur:.32,fn:(s,t)=>{t.aPos.y=-Math.sin(s*Math.PI)*1.6,t.aRot.x=Math.sin(s*Math.PI)*.12}},vd={tactical:[["twirl","flip","doubleTwirl"],["reverseGrip","bladeDance","throwCatch"],["helicopter","bigFlip"],["roll","palmSpin","throwCatch"]],talon:[["ringSpin","ringStorm"],["cartwheel","ringSpin","throwCatch"],["reverseGrip","ringStorm","cartwheel"],["cartwheel","palmSpin","ringStorm"]],flip:[["flipOpen","doubleTwirl","flipOpen"],["palmSpin","flipOpen"],["flipOpen","helicopter","throwCatch"]],gut:[["hookFlick","palmSpin","hookFlick"],["roll","hookFlick","throwCatch"],["reverseGrip","palmSpin","bigFlip"]],huntsman:[["heavySlam","palmSpin","heavySlam"],["helicopter","heavySlam"],["doubleTwirl","throwCatch","heavySlam"]],balisong:[["balisongAerial","balisongFan","balisongStorm"],["balisongFan","throwCatch"],["balisongAerial","bigFlip","balisongAerial"]],bayonet:[["twirl","flip","reverseGrip"],["helicopter","throwCatch"],["doubleTwirl","bigFlip","roll"]],kukri:[["roll","bladeDance","flip"],["helicopter","throwCatch"],["twirl","bigFlip"]],cleaver:[["roll","flip","doubleTwirl"],["bigFlip","throwCatch"],["reverseGrip","helicopter"]],kunai:[["toss","ringSpin","throwCatch"],["ringStorm","toss"],["helicopter","bladeDance","toss"]]},xd=[{dur:3.2,fn:(s,t,e)=>{const n=Xi(qt(s,0,.18))*(1-Xt(qt(s,.85,1)));t.aPos.set(-6*n,3*n,2*n);const i=Xt(qt(s,.2,.5))*Math.PI*.9-Xt(qt(s,.55,.8))*Math.PI*.9;if(t.aRot.set(Math.sin(s*Math.PI*2)*.1*n,i*n,-.9*n),e.handles){const a=Math.sin(qt(s,.3,.8)*Math.PI*3);t.handleA=Math.max(0,a)*Math.PI*n,t.handleB=-Math.max(0,-a)*Math.PI*n}t.kRot.y=Xt(qt(s,.6,.8))*Math.PI*2*n}},{dur:3.4,fn:(s,t)=>{const e=Xi(qt(s,0,.2))*(1-Xt(qt(s,.82,1)));t.aPos.set(-9*e,5*e,6*e),t.aRot.set(-.3*e,(.4+Math.sin(qt(s,.2,.8)*Math.PI)*.8)*e,-1.2*e),t.kRot.z=Math.sin(qt(s,.55,.75)*Math.PI*2)*.25*e,t.kRot.x=Xt(qt(s,.25,.5))*Math.PI*e-Xt(qt(s,.5,.7))*Math.PI*e}},{dur:3.6,fn:(s,t)=>{const e=Xi(qt(s,.05,.25))*(1-Xt(qt(s,.78,.95)));t.aPos.set(-2*e,-4*e,0),t.kPos.set(-10*e,12*e,-6*e),t.kRot.set(.4*e,Xt(qt(s,.2,.8))*Math.PI*4,-.6*e),t.release=e>.05}}],_2=[{dur:.32,fn:(s,t)=>{const e=s<.35?-Xi(s/.35):-1+Xt((s-.35)/.65);t.aRot.y=-e*.9,t.aRot.z=e*.7,t.aPos.x=e*5,t.aPos.z=-se(s)*4}},{dur:.32,fn:(s,t)=>{const e=s<.35?Xi(s/.35):1-Xt((s-.35)/.65);t.aRot.y=-e*.8,t.aRot.z=e*.9,t.aPos.x=e*5,t.aPos.y=e*2,t.aPos.z=-se(s)*4}},{dur:.42,fn:(s,t)=>{const e=s<.3?Xi(s/.3):1-Xt((s-.3)/.7);t.aRot.x=e*1.1-se(qt(s,0,.25))*.6,t.aPos.y=-e*4+se(qt(s,0,.25))*4,t.aPos.z=-se(s)*6,t.kRot.y=e*Math.PI*.5}}],M2={dur:.6,fn:(s,t)=>{const e=s<.25?Xt(s/.25):s<.42?1:1-Xt((s-.42)/.58);t.aPos.z=-e*14,t.aPos.y=e*2.5,t.aRot.x=-e*.95,t.aPos.x=-e*4}},Nl={dur:.7,fn:(s,t)=>{const e=1-Bc(s);t.aPos.y=-e*18,t.aRot.x=e*1.2,t.kRot.y=(1-Xi(s))*Math.PI*2}};function w2(s){s.kPos.set(0,0,0),s.kRot.set(0,0,0),s.aPos.set(0,0,0),s.aRot.set(0,0,0),s.handleA=0,s.handleB=0,s.release=!1,s.pivot=null}const yd={embers:{color:[1,.45,.1],color2:[1,.85,.3],vel:[0,9,0],spread:3,size:1.6,life:.9,grav:-4},frost:{color:[.6,.9,1],color2:[1,1,1],vel:[0,-2,0],spread:2,size:1.3,life:1.2,grav:2},sparks:{color:[.3,.9,1],color2:[1,.3,.95],vel:[0,0,0],spread:14,size:1,life:.4,grav:10},void:{color:[.6,.2,1],color2:[1,.3,.8],vel:[0,0,0],spread:4,size:1.8,life:.8,grav:0,swirl:!0},electric:{color:[.5,.9,1],color2:[1,1,1],vel:[0,0,0],spread:18,size:.9,life:.18,grav:0},rainbow:{color:[1,1,1],color2:[1,1,1],vel:[0,4,0],spread:4,size:1.4,life:1,grav:0,hue:!0},petals:{color:[1,.6,.8],color2:[1,.9,.95],vel:[-2,-3,0],spread:3,size:1.8,life:1.4,grav:2},stars:{color:[.8,.85,1],color2:[1,.9,.6],vel:[0,1,0],spread:2,size:1.2,life:1.5,grav:0,twinkle:!0},toxic:{color:[.5,1,.2],color2:[.9,1,.4],vel:[0,5,0],spread:3,size:1.5,life:1,grav:-2},glitch:{color:[1,.1,.4],color2:[.1,.95,1],vel:[0,0,0],spread:10,size:1.2,life:.15,grav:0}};class S2{constructor(){this.N=160;const t=new ve;this.pos=new Float32Array(this.N*3),this.col=new Float32Array(this.N*3),this.size=new Float32Array(this.N),this.alpha=new Float32Array(this.N),this.vel=new Float32Array(this.N*3),this.life=new Float32Array(this.N),this.max=new Float32Array(this.N),this.base=new Float32Array(this.N),t.setAttribute("position",new be(this.pos,3)),t.setAttribute("color",new be(this.col,3)),t.setAttribute("size",new be(this.size,1)),t.setAttribute("alpha",new be(this.alpha,1)),this.mat=new Le({uniforms:{uMap:{value:aa()}},vertexShader:"attribute float size; attribute float alpha; attribute vec3 color; varying float vA; varying vec3 vC; void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * 300.0 / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D uMap; varying float vA; varying vec3 vC; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC * 2.0, t.a * vA); }",transparent:!0,depthWrite:!1,depthTest:!1,blending:tn}),this.points=new sh(t,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=20,this.cursor=0,this.type=null,this.acc=0}setType(t){this.type=t&&yd[t]?t:null,this.life.fill(0),this.alpha.fill(0)}emitAt(t,e,n=1){const i=this.cursor;this.cursor=(this.cursor+1)%this.N;const a=e.spread*n;this.pos.set([t.x,t.y,t.z],i*3),this.vel.set([e.vel[0]+(Math.random()-.5)*a,e.vel[1]+(Math.random()-.5)*a,e.vel[2]+(Math.random()-.5)*a],i*3);const r=Math.random()<.5?e.color:e.color2;if(e.hue){const o=new nt().setHSL(Math.random(),1,.6);this.col.set([o.r,o.g,o.b],i*3)}else this.col.set(r,i*3);this.base[i]=e.size*(.6+Math.random()*.8),this.max[i]=this.life[i]=e.life*(.6+Math.random()*.7)}update(t,e,n){if(!this.type){this.points.visible=!1;return}this.points.visible=!0;const i=yd[this.type];for(this.acc+=t*n;this.acc>1&&e;){this.acc-=1;const r=Math.random(),o=e.a.clone().lerp(e.b,r);this.emitAt(o,i,n>60?1.8:1)}for(let r=0;r<this.N;r++){if(this.life[r]<=0){this.alpha[r]=0;continue}this.life[r]-=t;const o=r*3;if(this.vel[o+1]-=(i.grav||0)*t,i.swirl){const l=this.vel[o],h=this.vel[o+2];this.vel[o]=l*Math.cos(t*6)-h*Math.sin(t*6),this.vel[o+2]=l*Math.sin(t*6)+h*Math.cos(t*6)}this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t;const c=this.life[r]/this.max[r];this.alpha[r]=i.twinkle?c*(.5+.5*Math.sin(this.life[r]*30)):c,this.size[r]=this.base[r]*(.4+c*.8)}const a=this.points.geometry;a.attributes.position.needsUpdate=!0,a.attributes.alpha.needsUpdate=!0,a.attributes.size.needsUpdate=!0,a.attributes.color.needsUpdate=!0}}const Fl=48,T2=new nt(8956671);class E2{constructor(t){this.renderer=t,this.scene=new ia,this.camera=new cn(68,1,.5,200);const e=new nr(t);this.env=e.fromScene(new Pf,.04).texture,this.scene.environment=this.env,this.scene.environmentIntensity=.8,new fh().load("assets/env/studio.jpg",n=>{n.mapping=Ja,n.colorSpace=Ne;const i=e.fromEquirectangular(n);this.scene.environment=i.texture,this.scene.environmentIntensity=1.1,n.dispose(),e.dispose()},void 0,()=>e.dispose()),this.key=new or(16777215,1.6),this.key.position.set(-3,5,4),this.scene.add(this.key),this.rim=new or(8956671,1.2),this.rim.position.set(4,2,-3),this.scene.add(this.rim),this.ambient=new mh(16777215,4210752,.6),this.scene.add(this.ambient),this.root=new oe,this.armGroup=new oe,this.handAnchor=new oe,this.knifeHolder=new oe,this.root.add(this.armGroup),this.armGroup.add(this.handAnchor),this.camera.add(this.root),this.scene.add(this.camera),this.sleeveMat=Df(),this.offsets={kPos:new P,kRot:new bn,aPos:new P,aRot:new bn,handleA:0,handleB:0,release:!1,pivot:null},this.sway=new j,this.bobT=0,this.bobAmt=0,this.landDip=0,this.landVel=0,this.airLift=0,this.current=null,this.slashIndex=0,this.lastSlash=0,this.inspectIndex=0,this.trickCycle=0,this.time=0,this.freeze=0,this.trail=new A2,this.camera.add(this.trail.mesh),this.aura=new S2,this.camera.add(this.aura.points),this.visible=!0,this.showcase=0,this.showcaseOn=!1,this.showNdc=new j(.1,.06),this.showcaseHand=!1,this.showPos=new P(0,0,-Fl),this.showQuat=new ji,this.showEuler=new bn,this.keyBase=1.6,this.lastTrickName=""}setLighting(t,e=1){this.key.color.set(t),this.key.intensity=1.1+e*.2,this.keyBase=this.key.intensity}equip(t,e,n){this.knife&&(this.handAnchor.remove(this.knifeHolder),this.knifeHolder=new oe),this.hand&&this.handAnchor.remove(this.hand),this.disposeMats(),this.knifeMats=ja(e,"knife"),this.gloveMats=ja(n,"gloves");const i=Nc(t,this.knifeMats);this.knife=i,this.knifeType=t,this.knifeHolder.add(i.group),this.hand=Lf(this.gloveMats.handle,this.sleeveMat,i.gripRadius),this.handAnchor.add(this.hand),this.handAnchor.add(this.knifeHolder);const a=new P(9.5,-10.5,-22),r=new P(-.55,.62,-.58).normalize(),o=a.clone().negate().normalize();o.sub(r.clone().multiplyScalar(o.dot(r))).normalize();const c=new P().crossVectors(r,o).normalize();this.basePos=a,this.baseQuat=new ji().setFromRotationMatrix(new he().makeBasis(c,r,o)),this.handAnchor.quaternion.copy(this.baseQuat),this.handAnchor.position.copy(a),this.handAnchor.scale.setScalar(.76),i.group.rotation.y=Math.PI,this.bladeA=new Re,this.bladeA.position.set(0,i.tipY*.15,0),i.group.add(this.bladeA),this.trail.setColor(this.knifeMats.glowColor,this.knifeMats.def.trailWidth||1),this.aura.setType(this.knifeMats.def.aura||null),this.play(Nl)}disposeMats(){for(const t of[this.knifeMats,this.gloveMats])t&&(t.blade.dispose(),t.handle.dispose(),t.accent.dispose())}play(t){return this.queue=[],this.current={def:t,t:0},!0}isBusy(){return!!this.current}playRoutine(t,e=1.35){const n=[];return t.forEach((i,a)=>{const r=x2[i];r&&(n.push({dur:r.dur*e,fn:r.fn}),a<t.length-1&&n.push(b2))}),n.length?(this.queue=n.slice(1),this.current={def:n[0],t:0},this.lastTrickName=t.map(i=>y2[i]||i.toUpperCase()).join(" › "),this.lastTrickName):!1}trick(t=0){if(this.current&&this.current.def!==Nl)return!1;const e=gd[this.knifeType]||gd.tactical,n=e[Ue(t,0,e.length-1)],i=()=>n[Math.floor(Math.random()*n.length)],a=t>=2?[i(),i()]:[i()];return this.trail.burst=.8,this.playRoutine(a,1.3)}spin(){const t=vd[this.knifeType]||vd.tactical,e=t[this.trickCycle++%t.length];return this.trail.burst=1.2,this.playRoutine(e,1.35)}inspect(){this.play(xd[this.inspectIndex++%xd.length])}slash(t=!1){const e=this.time;if(t)return this.play(M2),this.trail.burst=.45,{kind:"stab",step:0};e-this.lastSlash>.65&&(this.slashIndex=0);const n=this.slashIndex%3;return this.play(_2[n]),this.slashIndex++,this.lastSlash=e,this.trail.burst=.4,{kind:"slash",step:n}}hitStop(t=.06){this.freeze=Math.max(this.freeze,t)}onLand(t){this.landVel-=Ue(t,0,1.4)*22}onJump(){this.landVel+=10}setShowcase(t){t!==this.showcaseOn&&this.trail.reset(),this.showcaseOn=t}update(t,e){this.time+=t,this.knifeMats&&this.knifeMats.update(this.time),this.gloveMats&&this.gloveMats.update(this.time),this.showcase=Wn(this.showcase,this.showcaseOn?1:0,5,t);const n=Ue(-e.mouseDX*.012,-2.2,2.2),i=Ue(e.mouseDY*.012,-2.2,2.2);this.sway.x=Wn(this.sway.x,n,10,t),this.sway.y=Wn(this.sway.y,i,10,t);const a=e.onGround&&e.speed>30;this.bobAmt=Wn(this.bobAmt,a&&e.bob?Ue(e.speed/250,0,1.2):0,8,t),this.bobT+=t*(6+Ue(e.speed/250,0,2)*4),this.airLift=Wn(this.airLift,e.onGround?0:Ue(e.vy/400,-1,1),6,t),this.landVel+=(-this.landDip*180-this.landVel*14)*t,this.landDip+=this.landVel*t;const r=this.root,o=1-this.showcase;r.position.set((this.sway.x*1.2+Math.cos(this.bobT)*.6*this.bobAmt)*o,(-this.sway.y+Math.abs(Math.sin(this.bobT))*-.6*this.bobAmt+this.landDip*.12+this.airLift*.8)*o,0),r.rotation.set((this.sway.y*.05-this.airLift*.04)*o,this.sway.x*.07*o,(this.sway.x*.04+Math.cos(this.bobT)*.012*this.bobAmt)*o),this.armGroup.position.set(0,Math.sin(this.time*1.6)*.25,0);const c=this.offsets;if(w2(c),this.freeze>0&&(this.freeze-=t),this.current){const l=this.current;if(this.freeze<=0&&(l.t+=t/l.def.dur),l.t>=1){const h=this.queue&&this.queue.shift();this.current=h?{def:h,t:0}:null,h&&(this.trail.burst=Math.max(this.trail.burst,.5),this.onBeat&&this.onBeat())}else l.def.fn(l.t,c,this.knife||{})}if(this.armGroup.position.add(c.aPos),this.armGroup.rotation.set(c.aRot.x,c.aRot.y,c.aRot.z),this.knife&&this.basePos){const l=this.showcase,h=this.camera,u=Math.tan(h.fov*Math.PI/360)*Fl;this.showPos.set(u*h.aspect*this.showNdc.x,u*this.showNdc.y+Math.sin(this.time*1.1)*.45,-Fl),this.showQuat.setFromEuler(this.showEuler.set(.1,this.time*.5,-.6,"YXZ")),this.handAnchor.position.copy(this.basePos).lerp(this.showPos,l),this.handAnchor.quaternion.copy(this.baseQuat).slerp(this.showQuat,l),this.handAnchor.scale.setScalar(.76-l*.1),this.hand&&(this.hand.visible=l<.5||this.showcaseHand),this.key.intensity=this.keyBase+(2.4-this.keyBase)*l,this.knifeMats&&this.rim.color.copy(T2).lerp(this.knifeMats.glowColor,l*.85),this.rim.intensity=1.2+l*2.2}if(c.pivot){const l=c.pivot;this.knifeHolder.position.set(-l.x,l.y,-l.z).add(c.kPos),this.knifeHolder.rotation.set(c.kRot.x,c.kRot.y,c.kRot.z),this.knife.group.position.set(l.x,-l.y,l.z)}else this.knifeHolder.position.copy(c.kPos),this.showcase>.01&&this.knife&&!this.showcaseHand&&(this.knifeHolder.position.y-=(this.knife.tipY-9)*.5*this.showcase),this.knifeHolder.rotation.set(c.kRot.x,c.kRot.y,c.kRot.z),this.knife&&this.knife.group.position.set(0,0,0);if(this.knife&&this.knife.handles&&(this.knife.handles[0].rotation.z=c.handleA,this.knife.handles[1].rotation.z=c.handleB),this.hand){const l=c.release?1:0;for(let h=0;h<4;h++)this.hand.children[h].scale.setScalar(1+l*.08)}if(this.knife){this.camera.updateMatrixWorld(!0);const l=new P,h=new P;this.bladeA.getWorldPosition(l),this.knife.tip.getWorldPosition(h),this.camera.worldToLocal(l),this.camera.worldToLocal(h);const u=this.current&&this.current.def!==Nl;this.trail.update(t,h,u||e.speed>900);const f=(u?90:16)+this.showcase*30;this.aura.update(t,{a:l,b:h},f)}}}class A2{constructor(){this.N=26,this.points=[];const t=new ve;this.pos=new Float32Array(this.N*2*3),this.alpha=new Float32Array(this.N*2),t.setAttribute("position",new be(this.pos,3)),t.setAttribute("alpha",new be(this.alpha,1));const e=[];for(let n=0;n<this.N-1;n++){const i=n*2;e.push(i,i+1,i+2,i+1,i+3,i+2)}t.setIndex(e),this.mat=new Le({uniforms:{uColor:{value:new nt(6737151)}},vertexShader:"attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 uColor; varying float vA; void main(){ gl_FragColor = vec4(uColor * 1.8, vA); }",transparent:!0,depthWrite:!1,blending:tn,side:mn}),this.mesh=new dt(t,this.mat),this.mesh.frustumCulled=!1,this.burst=0,this.strength=0,this.width=1}setColor(t,e=1){this.mat.uniforms.uColor.value.copy(t),this.width=e,this.reset()}reset(){this.points.length=0,this.strength=0,this.mesh.visible=!1}update(t,e,n){this.burst=Math.max(0,this.burst-t);const i=n||this.burst>0;i&&this.strength<.02&&(this.points.length=0),this.strength=Wn(this.strength,i?1:0,10,t),this.points.unshift(e.clone()),this.points.length>this.N&&(this.points.length=this.N);for(let a=0;a<this.N;a++){const r=this.points[Math.min(a,this.points.length-1)],o=this.points[Math.min(a+1,this.points.length-1)],c=new P().subVectors(r,o),l=1*this.width*(1-a/this.N),h=new P(-c.y,c.x,0).normalize().multiplyScalar(l);isFinite(h.x)||h.set(0,l,0),this.pos.set([r.x+h.x,r.y+h.y,r.z],a*6),this.pos.set([r.x-h.x,r.y-h.y,r.z],a*6+3);const u=Math.pow(1-a/this.N,1.6)*this.strength*.8;this.alpha[a*2]=u,this.alpha[a*2+1]=u}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.alpha.needsUpdate=!0,this.mesh.visible=this.strength>.01}}const Dn=1/gs.physicsHz,za=Math.PI/180;function C2(){try{const s=document.createElement("canvas"),t=s.getContext("webgl2")||s.getContext("webgl");if(!t)return"low";const e=t.getExtension("WEBGL_debug_renderer_info"),n=String(e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),i=t.getExtension("WEBGL_lose_context");return i&&i.loseContext(),/swiftshader|llvmpipe|software|basic render|mali|adreno|powervr/i.test(n)||/intel.*hd graphics|intel\(r\) hd|gma/i.test(n)?"low":/intel|iris|uhd|radeon\(tm\) graphics|vega \d|apple gpu/i.test(n)?"medium":"high"}catch{return"medium"}}class R2{constructor(t,e,n){this.canvas=t,this.input=e,this.ui=n,this.state="menu",this.mode=null,this.level=null,this.player=new Mp,this.prevOrigin=[0,0,0],this.acc=0,this.tick=0,this.time=0,this.run=this._newRun(),this.lastYaw=0,this.cameraKick=0,this.fovBoost=0,this.fps=60,this.fpsAcc=0,this.fpsFrames=0,this.lowFpsTime=0,this.stepCycle=0,this.shake=0,this.initRenderer(),this.scene=new ia,this.camera=new cn(75,16/9,2,6e4),this.camera.rotation.order="YXZ",this.sky=new h2,this.scene.add(this.sky.mesh),this.sun=new or(16777215,2.5),this.sun.castShadow=!0,this.scene.add(this.sun,this.sun.target),this.hemi=new mh(16777215,4473924,1),this.scene.add(this.hemi),this.effects=new u2(this.scene),this.ghost=new m2(this.scene),this.recorder=new f2,this.viewmodel=new E2(this.renderer),this.viewmodel.onBeat=()=>{lt.clink(),lt.trick(0)},this.speedLines=new d2,this.viewmodel.camera.add(this.speedLines.mesh),this.applyQuality(),this.equipFromSave(),window.addEventListener("resize",()=>this.resize()),this.resize()}_newRun(){return{timer:"ready",startTick:0,endTick:0,cp:0,splits:[],jumps:0,maxSpeed:0,speedSum:0,speedSamples:0,syncTicks:0,turnTicks:0,coins:0,cores:[],streak:0,bestStreak:0,fails:0,tricks:0,perfect:0,lastJumpSpeed:0,practice:!1,endlessOver:!1,continued:!1,distanceUnits:0}}initRenderer(){const t=this.resolvedQuality(),e=new ff({canvas:this.canvas,antialias:t==="low"||t==="medium",powerPreference:"high-performance",stencil:!1});e.outputColorSpace=Ne,e.toneMapping=Co,e.toneMappingExposure=1,e.shadowMap.enabled=!0,e.shadowMap.type=po,e.shadowMap.autoUpdate=!1,this.shadowKey="",this.renderer=e,Oy(Math.min(8,e.capabilities.getMaxAnisotropy()))}resolvedQuality(){const t=et.s.quality;if(t!=="auto")return t;if(this._autoQuality)return this._autoQuality;const e=pe.deviceType(),n=C2();return this._autoQuality=e!=="desktop"?"low":n,this._autoQuality}applyQuality(){const t=this.resolvedQuality();this.quality=t;const e=window.devicePixelRatio||1,n={low:Math.min(e,1.25),medium:Math.min(e,1.5),high:Math.min(e,1.5),ultra:Math.min(e,2)}[t];this.basePR=n,this.renderer.setPixelRatio(n),this.renderer.shadowMap.enabled=t!=="low",this.renderer.shadowMap.type=t==="ultra"?kd:po,this.shadowKey="";const i={low:512,medium:1024,high:2048,ultra:4096}[t];this.sun.shadow.mapSize.set(i,i),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null);const a=this.sun.shadow.camera;a.left=-1400,a.right=1400,a.top=1400,a.bottom=-1400,a.near=10,a.far=9e3,a.updateProjectionMatrix(),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=2.5,this.useComposer=t==="high"||t==="ultra",this.setupComposer(),this.resize()}setupComposer(){if(this.composer&&(this.composer.dispose(),this.composer=null),!this.useComposer)return;const t=this.renderer.getDrawingBufferSize(new j),e=new Nn(t.x,t.y,{type:oi,samples:this.quality==="ultra"?8:this.quality==="high"?4:0}),n=new Uy(this.renderer,e);this.renderPass=new id(this.scene||new ia,this.camera||new cn),n.addPass(this.renderPass);const i=new id(this.viewmodel.scene,this.viewmodel.camera);i.clear=!1,i.clearDepth=!0,n.addPass(i),this.vmPass=i,n.addPass(new zf({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0); gl_FragColor = vec4(clamp(c.rgb, 0.0, 48.0), c.a); }"}));const a=this.quality==="ultra"?1:.5;this.bloom=new ma(new j(Math.round(t.x*a),Math.round(t.y*a)),.42,.5,.92),n.addPass(this.bloom),n.addPass(new zy),this.composer=n}resize(){const t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix()),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e)),this.effects&&this.effects.setScale(e*this.renderer.getPixelRatio()),this.aspect=t/e}equipFromSave(){const t=ft.equippedItem("knife"),e=ft.equippedItem("gloves"),n=t?ie(t.item):null,i=e?ie(e.item):null;this.viewmodel.equip(n?n.weapon:"tactical",n?n.skin:"factory",i?i.skin:"factory"),this.equippedKnifeUid=t?t.uid:null}setLevel(t){this.level&&(this.level.dispose(),this.level=null),this.envRT&&(this.envRT.dispose(),this.envRT=null),this.effects.clear();const e=new r2(this,t,this.quality);this.scene.add(e.group),this.level=e,this.movement=new wp(e.world);const n=va[t.theme];this.theme=n,this.sky.apply(n),this.scene.fog=new ih(new nt(n.fog.color),n.fog.density),this.sun.color.set(n.light.sun),this.sun.intensity=n.light.sunI,this.sunDir=new P(...n.sky.sunDir).normalize(),this.hemi.color.set(n.light.sky),this.hemi.groundColor.set(n.light.ground),this.hemi.intensity=n.light.hemiI;const i=new nr(this.renderer),a=new ia,r=new dt(this.sky.mesh.geometry,this.sky.mesh.material);a.add(r),this.envRT=i.fromScene(a,.02,1,5e3),i.dispose(),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=n.light.env,this.viewmodel.setLighting(n.light.sun,n.light.sunI),this.player.gravityScale=t.gravity||1,this.shadowKey="",this.renderPass&&(this.renderPass.scene=this.scene)}startMode(t){this.demo=null,this.mode=t;let e;if(this.endless=null,t.type==="endless"){const i=Date.now()%1e5+7,a=g2(i);e=a.data,this.setLevel(e),this.endless=new v2(this.level,a.course)}else{const i=t.type==="daily"?Pd():io(t.id);e=Wl(i),this.setLevel(e)}this.data=e,this.mapRecord=t.type==="campaign"||t.type==="surf"?et.mapRecord(e.id):null,this.mapRecord&&this.level.cores.forEach((i,a)=>this.level.setCoreCollected(a,!!this.mapRecord.cores[a]));const n=this.mapRecord&&this.mapRecord.ghost?p2(this.mapRecord.ghost):null;this.ghost.load(n),this.restartRun(),this.state="play",lt.playMusic("run"),this.ui.onModeStarted(t,e)}restartRun(){const t=this.data;this.run=this._newRun(),this.player.reset(t.spawn.pos,t.spawn.yaw),this.prevOrigin=this.player.origin.slice(),this.lastYaw=this.player.yaw,this.level.resetCoins(),this.level.resetFragiles(),this.level.resetCheckpoints(),this.level.resetTargets&&this.level.resetTargets(),this.recorder.reset(),this.ghost.restart(),this.run.timer="ready",this.cpSpawn={pos:t.spawn.pos.slice(),yaw:t.spawn.yaw},this.ui.hud.resetRun()}respawn(t="fail"){const e=this.cpSpawn;this.player.reset(e.pos,e.yaw),this.prevOrigin=this.player.origin.slice(),this.lastYaw=this.player.yaw,this.run.streak=0,t==="fail"&&(this.run.fails++,et.data.stats.fails++,lt.fail(),this.ui.hud.flash("rgba(255,40,60,0.35)"),this.run.timer==="ready"&&this.level.resetFragiles()),lt.respawn(),this.effects.ring(e.pos[0],e.pos[1],e.pos[2],"#7df9ff",24,180,12,.6)}frame(t){var S;const e=Math.min(t,.1);this.time+=e,this._fps(t);const n=et.s,i=this.state==="play",a=this.input;let[r,o]=a.consumeMouse();if(this.state==="menu"&&(window.__camOverride?window.__camOverride(e,this):this.updateDemo(e)||this.updateMenuCamera(e),r=Math.sin(this.time*.7)*1.2,o=Math.cos(this.time*.5)*.6,this.menuTrickT=(this.menuTrickT||0)+e,this.showViewmodelInMenu&&this.menuTrickT>7&&!this.viewmodel.isBusy()&&(this.menuTrickT=0,Math.random()<.3?this.viewmodel.inspect():this.viewmodel.trick(1+Math.floor(Math.random()*2)))),i){const T=n.sensitivity*.022*za,C=a.touch.active?.25*n.touchSensitivity/(n.sensitivity*.022):1;this.player.yaw-=r*T*C,this.player.pitch-=o*T*C*(n.invertY?-1:1),this.player.pitch=Ue(this.player.pitch,-89*za,89*za),this.handleActions()}if(i){this.acc+=e;let T=0;for(;this.acc>=Dn&&T<12;)this.physicsTick(),this.acc-=Dn,T++;T>=12&&(this.acc=0)}const c=i?this.acc/Dn:1,l=this.player,h=this.prevOrigin[0]+(l.origin[0]-this.prevOrigin[0])*c,u=this.prevOrigin[1]+(l.origin[1]-this.prevOrigin[1])*c,f=this.prevOrigin[2]+(l.origin[2]-this.prevOrigin[2])*c,d=l.horizontalSpeed();this.cameraKick=Wn(this.cameraKick,0,10,e),this.shake=Math.max(0,this.shake-e*3);const p=this.shake*this.shake,v=u+Ph;this.eyeY==null||!l.onGround||!i||Math.abs(v-this.eyeY)>24?this.eyeY=v:this.eyeY=Wn(this.eyeY,v,22,e),this.camera.position.set(h+(Math.random()-.5)*p*4,this.eyeY+this.cameraKick+(Math.random()-.5)*p*4,f);const g=i?this.input.moveAxes().side:0,m=(l.yaw-((S=this._rollYaw)!=null?S:l.yaw))/Math.max(e,.001);this._rollYaw=l.yaw;const x=this.state==="menu"&&this.demo?this.demo.roll:n.viewRoll===!1||!i?0:Ue(-g*.025+(l.onGround?0:Ue(m,-4,4)*.008),-.06,.06);this.roll=Wn(this.roll||0,x,6,e),this.camera.rotation.set(l.pitch,l.yaw,this.roll);const y=n.speedFov&&(i||this.state==="pause")?Ue((d-400)/90,0,14):0;this.fovBoost=Wn(this.fovBoost,y,3,e);const b=(n.fov+this.fovBoost)*za,A=2*Math.atan(Math.tan(b/2)*.75)/za;if(Math.abs(this.camera.fov-A)>.01&&(this.camera.fov=A,this.camera.updateProjectionMatrix()),this.sunDir){const C=Math.round(h/160)*160,M=Math.round(f/160)*160,_=Math.round(u/160)*160,k=C+","+_+","+M;k!==this.shadowKey&&(this.shadowKey=k,this.sun.target.position.set(C,_,M),this.sun.position.set(C+this.sunDir.x*4e3,_+this.sunDir.y*4e3,M+this.sunDir.z*4e3),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),this.renderer.shadowMap.needsUpdate=!0)}if(this.level&&this.level.update(e,this.camera.position),this.endless&&this.level.failPlane){const T=this.level.failPlane;T.position.x=Math.round(h/1024)*1024,T.position.z=Math.round(f/1024)*1024}this.sky.update(e,this.camera),this.effects.update(e),this.ghost.update(e,i&&this.run.timer==="running",n.showGhost&&!this.endless),this.speedLines.update(e,i||this.state==="menu"&&this.demo?d:0,n.showSpeedLines),this.viewmodel.visible=this.state!=="menu"||!!this.showViewmodelInMenu,this.viewmodel.update(e,{mouseDX:r,mouseDY:o,speed:d,onGround:l.onGround,vy:l.velocity[1],bob:n.viewBob}),i?lt.setWind(Math.hypot(d,l.velocity[1]*.5),!l.onGround):lt.silenceWind(),i&&this.ui.hud.update(this,e),this.render(),a.endFrame()}_fps(t){if(this.fpsAcc+=t,this.fpsFrames++,this.fpsAcc>=.5&&(this.fps=this.fpsFrames/this.fpsAcc,this.fpsAcc=0,this.fpsFrames=0,et.s.quality==="auto"&&this.state==="play"&&(this.fps<50?this.lowFpsTime+=.5:this.lowFpsTime=Math.max(0,this.lowFpsTime-.25),this.lowFpsTime>2.5))){const e=["ultra","high","medium","low"],n=e.indexOf(this.quality);n<e.length-1&&(this._autoQuality=e[n+1],this.applyQuality(),this.ui.toast(`Graphics adjusted to ${this._autoQuality.toUpperCase()} for smoother play`,"info")),this.lowFpsTime=0}}render(){const e=this.state==="menu"?Math.round((et.s.viewmodelFov+(44-et.s.viewmodelFov)*this.viewmodel.showcase)*10)/10:et.s.viewmodelFov,n=this.scene,i=this.camera;if((this.viewmodel.camera.aspect!==this.aspect||this.viewmodel.camera.fov!==e)&&(this.viewmodel.camera.aspect=this.aspect,this.viewmodel.camera.fov=e,this.viewmodel.camera.updateProjectionMatrix()),this.composer)this.renderPass.scene=n,this.renderPass.camera=i,this.vmPass.enabled=this.viewmodel.visible,this.composer.render();else{const a=this.renderer;a.autoClear=!0,a.render(n,i),this.viewmodel.visible&&(a.autoClear=!1,a.clearDepth(),a.render(this.viewmodel.scene,this.viewmodel.camera),a.autoClear=!0)}}handleActions(){const t=this.input;if(t.mouseHit(0)){const e=this.viewmodel.slash(!1);lt.slashSound(e.step),this.knifeHit(e.step===2?84:74,e.step===2)}if(t.mouseHit(2)&&(this.viewmodel.slash(!0),lt.stabSound(),this.knifeHit(92,!0)),t.hit("KeyQ")||t.mouseHit(1)){const e=this.viewmodel.spin();lt.trick(1),this.ui.hud.trickName(e),this.run.tricks++,ft.track("trick")}t.hit("KeyF")&&(this.viewmodel.inspect(),lt.drawSound()),t.hit("KeyR")&&(this.restartRun(),lt.respawn()),t.hit("KeyC")&&this.run.cp>0&&this.respawn("manual"),(t.hit("KeyP")||t.hit("Tab")||t.fallback&&t.hit("Escape"))&&this.ui.pause()}knifeHit(t,e){const n=this.player,i=[n.origin[0],n.origin[1]+Ph,n.origin[2]],a=Math.cos(n.pitch),r=[-Math.sin(n.yaw)*a,Math.sin(n.pitch),-Math.cos(n.yaw)*a];for(const l of this.level&&this.level.targets||[]){if(l.broken)continue;const h=[l.g.position.x-i[0],l.g.position.y-i[1],l.g.position.z-i[2]],u=Math.hypot(h[0],h[1],h[2]);if(u>t+30)continue;if((h[0]*r[0]+h[1]*r[1]+h[2]*r[2])/u>.82){l.broken=!0,l.g.visible=!1;const d=l.g.position;this.effects.burst(d.x,d.y,d.z,"#"+l.color.getHexString(),70,420,13,1.1,260),this.effects.burst(d.x,d.y,d.z,"#ffffff",25,250,8,.6,100),lt.shatter(),this.viewmodel.hitStop(.09),this.shake=Math.max(this.shake,.35),this.run.coins+=3,this.ui.hud.coin(this.run.coins),this.ui.hud.centerMsg("CRYSTAL SHATTERED  +3","#"+l.color.getHexString());return}}const o=[i[0]+r[0]*t,i[1]+r[1]*t,i[2]+r[2]*t],c=this.level.world.trace(i,o,[-2,-2,-2],[2,2,2]);if(c.fraction<1&&!c.startsolid){const l=c.endpos;this.effects.burst(l[0],l[1],l[2],"#ffd27a",e?34:22,260,6,.45,600),this.effects.burst(l[0],l[1],l[2],"#ffffff",8,120,10,.25,0),lt.knifeHit(e),this.viewmodel.hitStop(e?.08:.05),this.shake=Math.max(this.shake,e?.3:.18)}}physicsTick(){const t=this.player,e=this.run,n=et.s,i=this.input;this.tick++,i.physicsTick(),this.prevOrigin[0]=t.origin[0],this.prevOrigin[1]=t.origin[1],this.prevOrigin[2]=t.origin[2];let{forward:a,side:r}=i.moveAxes();const o=t.yaw-this.lastYaw;if(this.lastYaw=t.yaw,i.touch.active&&n.autoStrafeTouch&&!t.onGround&&!this.findLadder()){const p=Math.hypot(t.velocity[0],t.velocity[2]);if(p>120){const v=i.touch.moveX,g=i.touch.moveY,m=Math.hypot(v,g)>.3?t.yaw+Math.atan2(-v,-g):t.yaw,x=Math.atan2(-t.velocity[0],-t.velocity[2]);let y=m-x;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;const b=Math.min(1,Math.hypot(v,g));let A=0;if(Math.abs(y)>2.2&&b>.3){const S=Math.max(0,p-1500*b*Dn);t.velocity[0]*=S/p,t.velocity[2]*=S/p}else{const S=(4.2+3.2*Ue(1-p/600,0,1))*Dn;A=Ue(y,-S,S);const T=x+A,C=p+(Math.abs(y)<2.2?Math.abs(A)*18:0);t.velocity[0]=-Math.sin(T)*C,t.velocity[2]=-Math.cos(T)*C}a=0,r=0,Math.abs(A)>1e-4&&(e.turnTicks++,e.syncTicks++)}}const c={forward:a,side:r,jump:i.jumpHeld(),autoHop:n.autoHop,ladder:this.findLadder()},l=t.horizontalSpeed();this.movement.tick(t,c,Dn);const h=t.horizontalSpeed();!t.onGround&&Math.abs(o)>2e-4&&r!==0&&(e.turnTicks++,(o>0&&r<0||o<0&&r>0)&&e.syncTicks++);for(const p of t.events)p==="jump"?this.onJump(l):p==="land"&&this.onLand();t.onGround&&h>80&&(this.stepCycle+=h*Dn,this.stepCycle>140&&(this.stepCycle=0,lt.footstep(this.surfaceType(),h))),t.onGround&&t.groundTicks>2&&(e.streak=0),t.onGround&&t.groundBrush&&(t.groundBrush.kind==="fragile"&&(this.level.fragiles.find(p=>p.brush===t.groundBrush&&p.state==="idle")&&lt.crumble(),this.level.touchFragile(t.groundBrush)),this.endless&&this.endless.onGround(t.groundBrush)),this.checkTriggers(h),e.timer==="running"&&(e.maxSpeed=Math.max(e.maxSpeed,h),e.speedSum+=h,e.speedSamples++,this.recorder.push(Dn,t.origin,t.yaw));const u=[400,600,800,1e3,1500,2e3,3e3],f=u.filter(p=>h>=p).length;if(f>(e.milestone||0)&&(e.milestone=f,f>=2)){const p=["#7dffb0","#36e2ff","#9b7bff","#ff5ad8","#ff9a2a","#ffe14a","#ffffff"][f-1];this.ui.hud.centerMsg(`${u[f-1]} U/S`,p),lt.milestone(f),this.fovBoost+=3}const d=et.data.stats;h>d.maxSpeed&&(d.maxSpeed=Math.round(h),this.tick%50===0&&ft.track("speed",h)),this.tick%25===0&&ft.track("speed",h),d.distance+=h*Dn,d.playtime+=Dn}findLadder(){const t=this.data&&this.data.ladders;if(!t||!t.length)return null;const e=this.player.origin;for(const n of t)if(e[0]+18>n.min[0]&&e[0]-18<n.max[0]&&e[2]+18>n.min[2]&&e[2]-18<n.max[2]&&e[1]+72>n.min[1]&&e[1]<n.max[1]+8)return n;return null}surfaceType(){const t=this.data&&this.data.style;if(t==="neon"||t==="station"||t==="lab")return"metal";if(t==="glacier")return"ice";if(t==="temple")return"sand";const e=this.theme&&this.theme.top.tex;return e==="metal"||e==="hex"||e==="neon"?"metal":e==="ice"?"ice":e==="sand"?"sand":"concrete"}onJump(t){const e=this.run,n=this.player;e.jumps++,et.data.stats.jumps++,ft.track("jump");const i=n.horizontalSpeed();if(n.groundTicks<=1&&t>200?(e.streak++,e.perfect++,et.data.stats.perfectJumps++,e.bestStreak=Math.max(e.bestStreak,e.streak),e.streak>=5&&e.streak%5===0&&(lt.streak(e.streak/5),ft.track("streak",e.streak))):e.streak=1,lt.jump(),this.viewmodel.onJump(),e.streak>=2&&i>290&&!this.viewmodel.isBusy()){const r=i<480?0:i<760?1:2,o=this.viewmodel.trick(r);o&&(lt.trick(r),e.tricks++,ft.track("trick"),this.ui.hud.trickName(o,e.streak))}this.effects.ring(n.origin[0],n.origin[1],n.origin[2],this.theme?this.theme.accent:"#ffffff",10,90,8,.35);const a=this.equippedKnifeUid&&et.data.inventory.find(r=>r.uid===this.equippedKnifeUid);a&&(a.jumps=(a.jumps||0)+1),e.lastJumpSpeed=i}onLand(){const t=this.player,e=t.lastLandSpeed,n=Ue(e/700,0,1.5);this.viewmodel.onLand(n),this.cameraKick=-Ue(e/120,0,6),e>650&&(this.shake=Math.min(1,(e-650)/600)),lt.land(n,this.surfaceType()),e>380&&this.effects.ring(t.origin[0],t.origin[1],t.origin[2],"#ffffff",16,140+e*.1,10,.4)}inZone(t,e=0){const n=this.player.origin;return n[0]+no[0]>t.min[0]-e&&n[0]+$l[0]<t.max[0]+e&&n[2]+no[2]>t.min[2]-e&&n[2]+$l[2]<t.max[2]+e&&n[1]+no[1]>t.min[1]-2&&n[1]<t.max[1]}checkTriggers(t){const e=this.data,n=this.run,i=this.player,a=this.level,r=i.origin;if(e.zones.start){const p=this.inZone(e.zones.start,-16);if(n.timer==="ready"&&!p){if(n.timer="running",n.startTick=this.tick,t>290){const v=290/t;i.velocity[0]*=v,i.velocity[2]*=v}lt.start(),this.ui.hud.onTimerStart(),this.recorder.reset(),this.ghost.restart(),pe.gameplayStart()}else n.timer==="running"&&p&&!this.endless&&this.tick-n.startTick>50&&(n.timer="ready",n.cp=0,n.splits=[],this.cpSpawn={pos:e.spawn.pos.slice(),yaw:e.spawn.yaw},a.resetCheckpoints(),this.ui.hud.resetRun())}for(const p of e.checkpoints)if(!(p.index<=n.cp)&&this.inZone(p)){n.cp=p.index;const v=(this.tick-n.startTick)*Dn*1e3;n.splits[p.index]=n.timer==="running"?v:null,this.cpSpawn={pos:p.spawn.slice(),yaw:p.yaw},a.markCheckpoint(p.index),lt.checkpoint();const g=this.mapRecord&&this.mapRecord.splits?this.mapRecord.splits[p.index]:null;this.ui.hud.checkpoint(p.index,e.checkpoints.length-1,n.timer==="running"?v:null,g),this.effects.burst(r[0],r[1]+40,r[2],"#3dff8b",40,300,12,.9,200);break}if(e.zones.end&&n.timer==="running"&&this.inZone(e.zones.end)){this.finishRun();return}const o=r[0],c=r[1]+36,l=r[2];for(const p of a.coinList){if(p.taken)continue;const v=p.p[0]-o,g=p.p[1]-c,m=p.p[2]-l;v*v+g*g+m*m<52*52&&(p.taken=!0,n.coins++,lt.coin(1+Math.min(n.coins,20)*.01),this.effects.burst(p.p[0],p.p[1],p.p[2],"#ffd34d",12,160,8,.5,100),ft.track("coin"),this.ui.hud.coin(n.coins))}for(const p of a.cores){if(p.collected||n.cores.includes(p.i))continue;const v=p.pos[0]-o,g=p.pos[1]-c,m=p.pos[2]-l;v*v+g*g+m*m<64*64&&(n.cores.push(p.i),a.setCoreCollected(p.i,!0),lt.core(),this.effects.burst(p.pos[0],p.pos[1],p.pos[2],"#c77dff",60,380,14,1.2,150),this.ui.hud.core(n.cores.length+(this.mapRecord?this.mapRecord.cores.filter(Boolean).length:0),a.cores.length))}const h=this.endless?this.endless.boosters:e.boosters;for(const p of h)if(r[0]>p.min[0]-16&&r[0]<p.max[0]+16&&r[2]>p.min[2]-16&&r[2]<p.max[2]+16&&r[1]>=p.min[1]-2&&r[1]<p.max[1]){const v=i.velocity[0]*p.dir[0]+i.velocity[2]*p.dir[2];if(v<p.power-5){const g=i.velocity[0]-p.dir[0]*v,m=i.velocity[2]-p.dir[2]*v;i.velocity[0]=p.dir[0]*p.power+g*.25,i.velocity[2]=p.dir[2]*p.power+m*.25,i.velocity[1]=Math.max(i.velocity[1],bs.jumpImpulse*bs.boostLift),i.onGround=!1,lt.boost(),this.effects.fountain(p.pos[0],p.pos[1],p.pos[2],"#00ffd0",16),this.fovBoost+=8,this.shake=Math.max(this.shake,.25)}}const u=this.endless?this.endless.pads:e.pads;for(const p of u)r[0]>p.min[0]-10&&r[0]<p.max[0]+10&&r[2]>p.min[2]-10&&r[2]<p.max[2]+10&&r[1]>=p.min[1]-2&&r[1]<p.max[1]&&i.velocity[1]<p.power*.8&&(i.velocity[1]=p.power,i.onGround=!1,lt.pad(),this.effects.fountain(p.pos[0],p.pos[1],p.pos[2],"#ffb020",26),this.effects.ring(p.pos[0],p.pos[1]+4,p.pos[2],"#ffd23c",26,220,14,.5),this.fovBoost+=7,this.shake=Math.max(this.shake,.32));if(e.tips&&e.tips.length){let p=null;for(const v of e.tips)this.inZone(v)&&(p=v);this.ui.hud.tip(p)}const f=e.checkpoints[n.cp]?e.checkpoints[n.cp].section:0,d=this.endless?this.endless.killY:Math.max(e.failY+8,e.killBelow&&e.killBelow[f]!=null?e.killBelow[f]:-1/0);r[1]<d&&(this.endless?this.endlessOver():this.respawn("fail"))}medalFor(t){const e=this.data.medals;return e?t<=e.author?4:t<=e.gold?3:t<=e.silver?2:t<=e.bronze?1:0:0}finishRun(){const t=this.run,e=this.data,n=this.mode;t.timer="finished",t.endTick=this.tick;const i=(t.endTick-t.startTick)*Dn*1e3;this.state="finish",pe.gameplayStop(),this.input.exitLock();const a=et.data.stats;a.finishes++;const r={ms:i,mode:n,data:e,jumps:t.jumps,maxSpeed:t.maxSpeed,avgSpeed:t.speedSamples?t.speedSum/t.speedSamples:0,sync:t.turnTicks?t.syncTicks/t.turnTicks:0,coins:t.coins,coinsTotal:e.coins.length,fails:t.fails,bestStreak:t.bestStreak,cores:t.cores.length,medal:0,prevMedal:0,pb:null,newPB:!1,rewards:{coins:0,xp:0},splits:t.splits};let o=t.coins*2,c=120+Math.round(t.jumps*.5);if(n.type==="campaign"||n.type==="surf"||n.type==="tutorial"){const h=n.type==="tutorial"?null:et.mapRecord(e.id),u=this.medalFor(i);if(r.medal=u,h){r.prevMedal=h.medal,r.pb=h.best;const f={1:120,2:180,3:260,4:360,surf:320}[e.def.tier]||150;o+=h.completions===0?f*2:Math.round(f*.4);for(let v=h.medal+1;v<=u;v++)o+=[0,60,120,220,500][v];h.completions++;const d=n.type==="surf"?ni:pn,p=d.findIndex(v=>v.id===e.id);p>=0&&(et.data.menuMap=(d[p+1]||(n.type==="surf"?pn[0]:ni[0])||d[0]).id),(h.best==null||i<h.best)&&(r.newPB=h.best!=null,h.best=Math.round(i),h.ghost=this.recorder.encode(),h.splits=t.splits.map(v=>v==null?null:Math.round(v))),h.medal=Math.max(h.medal,u),t.cores.forEach(v=>{h.cores[v]||(h.cores[v]=!0,a.coresFound++,o+=150,ft.track("core"))}),u>=3&&ft.track("gold"),n.type==="surf"&&ft.track("surf_finish"),(u>=3&&r.prevMedal<3||u===4&&r.prevMedal<4)&&pe.happytime()}else o+=300,et.data.tutorialDone=!0;c+=u*60}else if(n.type==="daily"){const h=et.data.daily,u=$i();h.day!==u&&(h.day=u,h.best=null,h.rewarded=!1),r.pb=h.best,(h.best==null||i<h.best)&&(r.newPB=h.best!=null,h.best=Math.round(i)),h.rewarded||(h.rewarded=!0,o+=500,c+=300,r.dailyBonus=!0,ft.track("daily")),r.medal=this.medalFor(i),c+=r.medal*60}ft.track("finish");{const h=e.def&&e.def.tier,u=["bronze","silver","gold","diamond"];let f=n.type==="tutorial"?1:n.type==="daily"||h==="surf"?2:Math.max(0,(h||1)-1);r.medal>=3&&f++,r.medal>=4&&f++,f=Math.min(3,f);const d=It.earnChest(u[f]);r.chest=d>=0?u[f]:null,r.chestFull=d<0}r.rewards={coins:o,xp:c},ft.addCoins(o,"finish");const l=ft.addXP(c);r.levelUps=l,ft.checkAchievements(),et.save(!0),lt.finish(r.medal>=3),lt.silenceWind(),this.effects.burst(this.player.origin[0],this.player.origin[1]+60,this.player.origin[2],"#ffd34d",120,500,16,1.6,250),this.ui.showFinish(r)}endlessOver(){const t=this.run;if(t.endlessOver)return;t.endlessOver=!0,this.state="finish",pe.gameplayStop(),this.input.exitLock(),lt.fail(),lt.silenceWind();const e=this.endless.meters,n=et.data.endless,i=n.best,a=e>n.best;a&&(n.best=e),n.runs++,ft.track("endless_dist",e);const r=t.coins*2+Math.floor(e/8);let o=null;if(e>=100){const h=e>=1500?"diamond":e>=800?"gold":e>=350?"silver":"bronze";It.earnChest(h)>=0&&(o=h)}const c=50+Math.floor(e*.6)+t.jumps;ft.addCoins(r,"endless");const l=ft.addXP(c);a&&i>100&&pe.happytime(),ft.checkAchievements(),et.save(!0),this.ui.showEndlessOver({chest:o,meters:e,best:n.best,newBest:a,coins:t.coins,rewards:{coins:r,xp:c},jumps:t.jumps,maxSpeed:t.maxSpeed,levelUps:l,canContinue:!t.continued})}continueEndless(){const t=this.endless.c,e=Math.max(0,this.endless.bestIndex),n=t.path[e]||t.path[0],i=t.path[e+1]||n,a=Math.atan2(-(i[0]-n[0]),-(i[2]-n[2]));this.cpSpawn={pos:[n[0],n[1]+1,n[2]],yaw:a},this.run.continued=!0,this.run.endlessOver=!1,this.respawn("continue"),this.state="play"}pauseGame(){this.state==="play"&&(this.state="pause",pe.gameplayStop(),lt.silenceWind())}resumeGame(){this.state!=="pause"&&this.state!=="finish"||(this.state="play",this.acc=0,this.run.timer==="running"&&pe.gameplayStart())}toMenu(){this.state="menu",pe.gameplayStop(),lt.silenceWind(),lt.playMusic("menu"),et.save(!0)}nextMapDef(){const t=this.mode;if(!t)return null;const e=t.type==="surf"?ni:t.type==="campaign"?pn:null;if(!e)return null;const n=e.findIndex(i=>i.id===t.id);return e[n+1]||null}setupMenuScene(t){const e=io(t)||pn[0];if(!this.data||this.data.id!==e.id||this.mode){const i=Wl(e);this.setLevel(i),this.data=i}this.endless=null,this.mode=null,this.state="menu",this.ghost.stop();const n=this.data.spawn;this.player.reset(n.pos,n.yaw),this.prevOrigin=this.player.origin.slice(),this.menuYaw=n.yaw,this.menuT=0,this.startDemo()}startDemo(){const t=this.data&&this.data.path||[],e=this.data&&io(this.data.id);this.demo=t.length>2?{path:t,seg:0,u:0,speed:300,yaw:null,side:1,roll:0,surf:!!(e&&e.surf),air:!1}:null}updateDemo(t){const e=this.demo;if(!e)return!1;const n=e.path,i=A=>Math.hypot(n[A+1][0]-n[A][0],n[A+1][2]-n[A][2])||1;let a=e.speed*t;for(;a>0;){const A=i(e.seg),S=(1-e.u)*A;if(a<S){e.u+=a/A,a=0;break}a-=S,e.seg++,e.u=0,e.side=-e.side,e.air&&(this.viewmodel.onLand(.45),e.air=!1),e.seg>=n.length-1&&(e.seg=0,e.speed=300,e.yaw=null,a=0)}const r=n[e.seg],o=n[e.seg+1],c=i(e.seg),l=!e.surf&&c>70;l&&!e.air&&e.u<.5&&(this.viewmodel.onJump(),e.air=!0);const h=l?Math.min(48,c*.2):0,u=r[0]+(o[0]-r[0])*e.u,f=r[2]+(o[2]-r[2])*e.u,d=r[1]+(o[1]-r[1])*e.u+Math.sin(Math.PI*e.u)*h,p=this.player;p.origin=[u,d,f],this.prevOrigin=p.origin.slice();const v=(o[0]-r[0])/c,g=(o[2]-r[2])/c;p.velocity=[v*e.speed,l?Math.cos(Math.PI*e.u)*h*3:0,g*e.speed],p.onGround=!l;const m=n[Math.min(n.length-1,e.seg+2)],x=Math.atan2(-(m[0]-u),-(m[2]-f));e.yaw==null&&(e.yaw=x);let y=x-e.yaw;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;e.yaw+=y*Math.min(1,t*2.5);const b=l?Math.sin(Math.PI*e.u)*e.side:0;return p.yaw=e.yaw+b*.1,p.pitch=Wn(p.pitch,-.07-(l?Math.cos(Math.PI*e.u)*.05:0),4,t),e.roll=-b*.035,e.speed=Math.min(900,e.speed+t*30),!0}updateMenuCamera(t){this.menuT=(this.menuT||0)+t;const e=this.menuT;this.player.yaw=(this.menuYaw||0)+Math.sin(e*.21)*.09+Math.sin(e*.07)*.05,this.player.pitch=-.06+Math.sin(e*.29)*.02}precompile(){this.renderer.compile(this.scene,this.camera),this.renderer.compile(this.viewmodel.scene,this.viewmodel.camera)}}const Hc=document.querySelector(".load-text"),bd=document.querySelector(".ld-fill"),_d=document.querySelector(".ld-speed b"),Eo=document.querySelector(".ld-tip"),Za=["Hold SPACE to keep hopping — never touch the ground","In the air: hold A and turn left, hold D and turn right","Release W in the air. Strafing is what builds speed","Slash the glowing crystals for bonus credits","Press Q to spin your knife, F to inspect it","Win runs to earn chests — gold medals give better ones"];window.matchMedia&&matchMedia("(pointer: coarse)").matches&&(Za.splice(0,Za.length,"Hold JUMP to keep hopping — never touch the ground","In the air, drag the stick left or right to carve and gain speed","Drag the right side of the screen to look around","Slash the glowing crystals for bonus credits","Tap SPIN for knife routines","Win runs to earn chests — gold medals give better ones"),Eo&&(Eo.textContent=Za[0]));let zl=0;const P2=setInterval(()=>{Eo&&(zl=(zl+1)%Za.length,Eo.textContent=Za[zl])},1800);let to=0,qf=0;(function s(){to+=(qf-to)*.12,bd&&(bd.style.strokeDashoffset=String(252*(1-to))),_d&&(_d.textContent=Math.round(to*1e3)),document.getElementById("loading")?requestAnimationFrame(s):clearInterval(P2)})();function Xs(s,t){qf=s,t&&Hc&&(Hc.textContent=t)}const Ol=()=>new Promise(s=>requestAnimationFrame(()=>s())),k2=/[?&]debug\b/.test(location.search),L2=performance.now(),eo=s=>{k2&&console.log(`[boot] ${s}: ${Math.round(performance.now()-L2)}ms`)};window.addEventListener("keydown",s=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault()});window.addEventListener("wheel",s=>s.preventDefault(),{passive:!1});document.addEventListener("contextmenu",s=>s.preventDefault());function xh(){const s=window.innerWidth,t=window.innerHeight;let e=Math.min(s/1280,t/720);e=s>=t?Math.max(.6,Math.min(1.35,e)):Math.max(.5,Math.min(1,s/760));const n=s/e,i=t/e,a=document.documentElement,r=document.body;a.style.setProperty("--uiscale",e.toFixed(4)),r.classList.toggle("compact",n<900||i<560),r.classList.toggle("short",i<460),r.classList.toggle("h700",i<700),r.classList.toggle("lt1200",n<1200),r.classList.toggle("lt1050",n<1050),r.classList.toggle("lt1450",n<1450),r.classList.toggle("lt1320",n<1320&&n>=1200),r.classList.toggle("portrait",s<t&&n<600)}xh();window.addEventListener("resize",xh);window.addEventListener("orientationchange",()=>setTimeout(xh,200));async function D2(){Xs(.05,"Connecting"),await pe.init(),pe.loadingStart(),Xs(.2,"Loading profile"),et.load(),It.ensure();const s=ft.checkLoginStreak();ft.ensureMissions(),await Ol(),eo("sdk+save"),Xs(.35,"Starting engine");const t=document.getElementById("game"),e=new tp(t),n=new Nf(e);let i;try{i=new R2(t,e,n)}catch(l){console.error(l),Hc.textContent="WebGL is not available on this device/browser.",pe.loadingStop();return}n.setGame(i),window.__game=i,lt.setVolumes({master:et.s.master,music:et.s.music,sfx:et.s.sfx}),lt.setPlatformMuted(!!pe.settings.muteAudio),pe.onSettings(l=>lt.setPlatformMuted(!!l.muteAudio));const a=()=>{lt.ensure()&&(lt.applyVolumes(),lt.playMusic(i.state==="menu"?"menu":"run"))};window.addEventListener("pointerdown",a,{capture:!0}),window.addEventListener("keydown",a,{capture:!0}),eo("game created"),Xs(.55,"Building map"),await Ol(),i.setupMenuScene(n.menuMapId()),n.restoreEquip(),eo("menu scene built"),Xs(.8,"Compiling shaders"),await Ol(),i.precompile(),i.render(),eo("first render"),Xs(1,"Ready"),await new Promise(l=>setTimeout(l,450));let r=performance.now();/[?&]capture\b/.test(location.search)&&(window.__save=et,window.__store=It,window.__econ=ft);const o=l=>{if(window.__captureHold){r=l,requestAnimationFrame(o);return}const h=Math.max(0,(l-r)/1e3);r=l;try{i.frame(h)}catch(u){console.error(u)}requestAnimationFrame(o)};requestAnimationFrame(o),document.addEventListener("visibilitychange",()=>{document.hidden&&i.state==="play"&&n.pause(),document.hidden&&et.save(!0)}),window.addEventListener("beforeunload",()=>et.save(!0)),setInterval(()=>et.save(),15e3),pe.loadingStop();const c=document.getElementById("loading");c.classList.add("fade"),setTimeout(()=>c.remove(),600),et.data.tutorialDone?(n.showMenu(),s&&ft.canClaimStreak()&&setTimeout(()=>n.showDailyReward(),600)):(n.startMode({type:"tutorial",id:"tutorial"}),I2(n))}function I2(s){const t=document.createElement("button");t.className="btn small skip-training",t.textContent="SKIP TRAINING",t.addEventListener("click",n=>{n.stopPropagation(),et.data.tutorialDone=!0,et.save(!0),t.remove(),s.showMenu()}),document.getElementById("overlay").appendChild(t);const e=setInterval(()=>{if(s.screen==="menu"||s.screen==="finish"||et.data.tutorialDone){t.remove(),clearInterval(e);return}t.style.display=s.game&&s.game.state==="play"?"":"none"},150)}D2();
