var Zg=Object.defineProperty;var Yg=(t,e,i)=>e in t?Zg(t,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):t[e]=i;var fo=(t,e,i)=>Yg(t,typeof e!="symbol"?e+"":e,i);import{P as H}from"./phaser-0RJB29YE.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&r(n)}).observe(document,{childList:!0,subtree:!0});function i(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=i(s);fetch(s.href,a)}})();const Ir=32,mo=40,go=30,Xg=70,k={TILE_SIZE:Ir,COLUMNS:mo,ROWS:go,WIDTH:mo*Ir,HEIGHT:go*Ir,HUD_HEIGHT:Xg},be={BACKGROUND:0,PACMAN_YELLOW:16776960,GHOST_RED:16711680,GHOST_PINK:16759039,GHOST_CYAN:65535,GHOST_ORANGE:16758866,WALL_COLOR:2171358,PELLLET_COLOR:16758958,TEXT_MAIN:16777215,DYNAMIC_WALL_COLOR:6710886,TRAP_COLOR:16729156,TELEPORT_COLOR:65535,GHOST_HOUSE_COLOR:4473924,CHERRY_COLOR:16720452,POISONED_CHERRY_COLOR:4521830,PHASING_COLOR:11158783},fe={PLAYER_SPEED:80,GHOST_SPEED:80,FRIGHTENED_SPEED:50,POWER_MODE_DURATION:1e4,SCREEN_SHAKE_INTENSITY:0,TRAP_SLOWDOWN:.5,TRAP_CATCH_DURATION:2500,GHOST_TELEPORT_COOLDOWN:5e3,GHOST_TELEPORT_INTERVAL_MIN:1e4,GHOST_TELEPORT_INTERVAL_MAX:2e4,GHOST_PHASE_DURATION:4e3,GHOST_PHASE_INTERVAL_MIN:2e4,GHOST_PHASE_INTERVAL_MAX:35e3,RESILIENT_CHANCE:.15,CHERRY_POINTS:200,MOVING_PELLET_CHANCE:.22,MOVING_PELLET_RADIUS:4,MAZE_CHANGE_MIN_INTERVAL:2e3,MAZE_CHANGE_MAX_INTERVAL:4500};var J=(t=>(t[t.EMPTY=0]="EMPTY",t[t.WALL=1]="WALL",t[t.PELLET=2]="PELLET",t[t.POWER_PELLET=3]="POWER_PELLET",t[t.TRAP=4]="TRAP",t[t.TELEPORT=5]="TELEPORT",t[t.GHOST_HOUSE=6]="GHOST_HOUSE",t[t.CHERRY=7]="CHERRY",t))(J||{});class Qg{constructor(e){this.scene=e}generateAll(){this.createWallTexture(),this.createPlayerTexture(),this.createGhostTextures(),this.createPelletTexture(),this.createTrapTileTexture(),this.createParticleTexture()}createWallTexture(){const e=this.scene.make.graphics({x:0,y:0});e.lineStyle(2,be.WALL_COLOR,1),e.strokeRect(1,1,k.TILE_SIZE-2,k.TILE_SIZE-2),e.strokeRect(k.TILE_SIZE*.25,k.TILE_SIZE*.25,k.TILE_SIZE*.5,k.TILE_SIZE*.5),e.generateTexture("wall",k.TILE_SIZE,k.TILE_SIZE),e.destroy()}createPlayerTexture(){const e=this.scene.make.graphics({x:0,y:0}),i=k.TILE_SIZE,r=i/2;e.fillStyle(be.PACMAN_YELLOW,1),e.fillCircle(r,r,i*.4),e.generateTexture("player",i,i),e.destroy()}createGhostTextures(){const e=k.TILE_SIZE,i=this.scene.make.graphics({x:0,y:0});i.fillStyle(16777215,1),i.fillCircle(e/2,e/2-2,e/2-2),i.fillRect(2,e/2,e-4,e/2-2),i.fillCircle(4,e-2,3),i.fillCircle(e/2,e-2,3),i.fillCircle(e-4,e-2,3),i.generateTexture("ghost-base",e,e),i.destroy()}createPelletTexture(){const e=k.TILE_SIZE/2,i=this.scene.make.graphics({x:0,y:0});i.fillStyle(be.PELLLET_COLOR,1),i.fillRect(e-2,e-2,4,4),i.generateTexture("pellet",e*2,e*2),i.destroy()}createTrapTileTexture(){const e=this.scene.make.graphics({x:0,y:0}),i=k.TILE_SIZE;e.fillStyle(be.TRAP_COLOR,1),e.fillCircle(i/2,i/2,i/2-2),e.lineStyle(2,10027008,1),e.strokeCircle(i/2,i/2,i/2-3),e.generateTexture("trap-tile",i,i),e.destroy()}createParticleTexture(){const e=this.scene.make.graphics({x:0,y:0});e.fillStyle(16777215,1),e.fillRect(0,0,4,4),e.generateTexture("particle",4,4),e.destroy()}}class Jg extends H.Scene{constructor(){super("BootScene")}preload(){}create(){new Qg(this).generateAll(),this.scene.start("MenuScene")}}class ey extends H.Scene{constructor(){super("MenuScene")}create(){this.createBackground(),this.createTitle(),this.createSubtitle(),this.createStartText(),this.createInstructions(),this.setupInput()}createBackground(){this.add.rectangle(k.WIDTH/2,k.HEIGHT/2,k.WIDTH,k.HEIGHT,be.BACKGROUND)}createTitle(){this.add.text(this.scale.width/2,180,"PAC-DEVIL",{fontFamily:'"Press Start 2P"',fontSize:"48px",color:`#${be.PACMAN_YELLOW.toString(16).padStart(6,"0")}`,align:"center"}).setOrigin(.5)}createSubtitle(){this.add.text(this.scale.width/2,260,"RETRO EDITION",{fontFamily:'"Press Start 2P"',fontSize:"20px",color:`#${be.GHOST_CYAN.toString(16).padStart(6,"0")}`,align:"center"}).setOrigin(.5)}createStartText(){const i=this.add.text(this.scale.width/2,450,"PRESS SPACE TO START",{fontFamily:'"Press Start 2P"',fontSize:"20px",color:"#ffffff",align:"center"}).setOrigin(.5);this.tweens.add({targets:i,alpha:0,duration:500,yoyo:!0,repeat:-1,ease:"Step"})}createInstructions(){this.add.text(this.scale.width/2,520,"USE ARROW KEYS TO MOVE",{fontFamily:'"Press Start 2P"',fontSize:"14px",color:`#${be.TEXT_MAIN.toString(16).padStart(6,"0")}`,align:"center"}).setOrigin(.5)}setupInput(){this.input.keyboard&&this.input.keyboard.once("keydown-SPACE",()=>{this.scene.start("GameScene")})}}class ty extends H.Physics.Arcade.Sprite{constructor(e,i,r,s){super(e,i,r,"player"),this.currentDirection=new H.Math.Vector2(0,0),this.nextDirection=new H.Math.Vector2(0,0),this.mouthOpenValue=0,this.mouthAnimTween=null,this.isInvincible=!1,this.gameScene=e,this.fxManager=s,this.init(),this.createGraphics(),this.setupAnimations()}init(){this.scene.add.existing(this),this.scene.physics.world.enable(this);const e=this.body;e.setSize(k.TILE_SIZE*.8,k.TILE_SIZE*.8),e.setCollideWorldBounds(!0),this.setOrigin(.5),this.setDepth(10),this.setVisible(!1)}createGraphics(){this.pacman=this.scene.add.graphics(),this.pacman.setPosition(this.x,this.y),this.pacman.setDepth(10)}setupAnimations(){this.mouthAnimTween=this.scene.tweens.addCounter({from:0,to:45,duration:150,yoyo:!0,repeat:-1,paused:!0,onUpdate:e=>{const i=e.getValue();this.mouthOpenValue=typeof i=="number"?i:0,this.updateGraphics()}})}update(e){if(!e)return;this.handleInput(e),this.processMovement(),this.pacman.setPosition(this.x,this.y);const i=this.body;i.speed>10?this.mouthAnimTween&&this.mouthAnimTween.isPaused()&&this.mouthAnimTween.resume():this.mouthAnimTween&&!this.mouthAnimTween.isPaused()&&(this.mouthAnimTween.pause(),this.mouthOpenValue=30,this.updateGraphics()),i.speed<=10&&this.updateGraphics()}handleInput(e){!!this.getData("controlsInverted")||!!this.gameScene.controlsInverted?e.left.isDown?this.nextDirection.set(1,0):e.right.isDown?this.nextDirection.set(-1,0):e.up.isDown?this.nextDirection.set(0,-1):e.down.isDown&&this.nextDirection.set(0,1):e.left.isDown?this.nextDirection.set(-1,0):e.right.isDown?this.nextDirection.set(1,0):e.up.isDown?this.nextDirection.set(0,-1):e.down.isDown&&this.nextDirection.set(0,1)}processMovement(){const e=this.body;if(this.getData("caught")){this.setVelocity(0,0);return}let i=fe.PLAYER_SPEED;this.getData("trapEffect")&&(i*=fe.TRAP_SLOWDOWN),this.getData("poisoned")&&(i*=.6),this.nextDirection.length()>0&&this.tryTurn(this.nextDirection)&&(this.currentDirection.copy(this.nextDirection),this.nextDirection.set(0,0)),this.isValidMove(this.currentDirection)?(this.setVelocity(this.currentDirection.x*i,this.currentDirection.y*i),this.gameScene.soundManager.playWaka()):(this.setVelocity(0,0),e.velocity.length()===0&&this.snapToGrid())}tryTurn(e){const i=this.gameScene.worldToTile(this.x,this.y),r=i.x,s=i.y,a=r+e.x,n=s+e.y;if(!this.gameScene.isValidTile(a,n))return!1;const o=r*k.TILE_SIZE+this.gameScene.mazeX+k.TILE_SIZE/2,u=s*k.TILE_SIZE+this.gameScene.mazeY+k.TILE_SIZE/2;return H.Math.Distance.Between(this.x,this.y,o,u)<8?(e.x!==0?this.y=u:this.x=o,!0):!1}isValidMove(e){if(e.length()===0)return!1;const i=this.x+e.x*(k.TILE_SIZE/2+2),r=this.y+e.y*(k.TILE_SIZE/2+2),s=this.gameScene.worldToTile(i,r);return this.gameScene.isValidTile(s.x,s.y)}snapToGrid(){const e=this.gameScene.worldToTile(this.x,this.y);this.x=e.x*k.TILE_SIZE+this.gameScene.mazeX+k.TILE_SIZE/2,this.y=e.y*k.TILE_SIZE+this.gameScene.mazeY+k.TILE_SIZE/2}updateGraphics(){this.pacman.clear();let e=0;this.currentDirection.x===1?e=0:this.currentDirection.x===-1?e=180:this.currentDirection.y===-1?e=270:this.currentDirection.y===1&&(e=90);const i=k.TILE_SIZE/2-2,r=this.mouthOpenValue,s=H.Math.DegToRad(e+r),a=H.Math.DegToRad(e+360-r);this.pacman.fillStyle(16776960,1),this.pacman.slice(0,0,i,s,a,!1),this.pacman.fillPath();const n=i*.2;let o=0,u=0;this.currentDirection.x===1?(o=2,u=-7):this.currentDirection.x===-1?(o=-2,u=-7):this.currentDirection.y===-1?(o=-7,u=-2):this.currentDirection.y===1?(o=-7,u=2):(o=2,u=-7),this.pacman.fillStyle(0,1),this.pacman.fillCircle(o,u,n),this.pacman.fillStyle(16777215,1),this.pacman.fillCircle(o+1,u-1,n*.3)}collectPellet(e){const i=e;this.fxManager.spawnPelletParticles(i.x,i.y),e.destroy()}activatePowerMode(){}damage(){this.isInvincible||(this.isInvincible=!0,this.scene.cameras.main.shake(100,fe.SCREEN_SHAKE_INTENSITY),this.fxManager.spawnDamageParticles(this.x,this.y),this.pacman.alpha=.5,this.scene.time.delayedCall(1500,()=>{this.isInvincible=!1,this.pacman.alpha=1}))}}/*!
 * ONNX Runtime Web v1.24.3
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Vs=Object.defineProperty,iy=Object.getOwnPropertyDescriptor,ry=Object.getOwnPropertyNames,sy=Object.prototype.hasOwnProperty,ay=(t=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(t,{get:(e,i)=>(typeof require<"u"?require:e)[i]}):t)(function(t){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+t+'" is not supported')}),U=(t,e)=>()=>(t&&(e=t(t=0)),e),Zt=(t,e)=>{for(var i in e)Vs(t,i,{get:e[i],enumerable:!0})},ny=(t,e,i,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ry(e))!sy.call(t,s)&&s!==i&&Vs(t,s,{get:()=>e[s],enumerable:!(r=iy(e,s))||r.enumerable});return t},wi=t=>ny(Vs({},"__esModule",{value:!0}),t),ii,_t,qt,yo,ic,rc=U(()=>{ii=new Map,_t=[],qt=(t,e,i)=>{if(e&&typeof e.init=="function"&&typeof e.createInferenceSessionHandler=="function"){let r=ii.get(t);if(r===void 0)ii.set(t,{backend:e,priority:i});else{if(r.priority>i)return;if(r.priority===i&&r.backend!==e)throw new Error(`cannot register backend "${t}" using priority ${i}`)}if(i>=0){let s=_t.indexOf(t);s!==-1&&_t.splice(s,1);for(let a=0;a<_t.length;a++)if(ii.get(_t[a]).priority<=i){_t.splice(a,0,t);return}_t.push(t)}return}throw new TypeError("not a valid backend")},yo=async t=>{let e=ii.get(t);if(!e)return"backend not found.";if(e.initialized)return e.backend;if(e.aborted)return e.error;{let i=!!e.initPromise;try{return i||(e.initPromise=e.backend.init(t)),await e.initPromise,e.initialized=!0,e.backend}catch(r){return i||(e.error=`${r}`,e.aborted=!0),e.error}finally{delete e.initPromise}}},ic=async t=>{let e=t.executionProviders||[],i=e.map(u=>typeof u=="string"?u:u.name),r=i.length===0?_t:i,s,a=[],n=new Set;for(let u of r){let d=await yo(u);typeof d=="string"?a.push({name:u,err:d}):(s||(s=d),s===d&&n.add(u))}if(!s)throw new Error(`no available backend found. ERR: ${a.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:d}of a)i.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${d}`);let o=e.filter(u=>n.has(typeof u=="string"?u:u.name));return[s,new Proxy(t,{get:(u,d)=>d==="executionProviders"?o:Reflect.get(u,d)})]}}),oy=U(()=>{rc()}),sc,ly=U(()=>{sc="1.24.3"}),Cr,ze,ac=U(()=>{ly(),Cr="warning",ze={wasm:{},webgl:{},webgpu:{},versions:{common:sc},set logLevel(t){if(t!==void 0){if(typeof t!="string"||["verbose","info","warning","error","fatal"].indexOf(t)===-1)throw new Error(`Unsupported logging level: ${t}`);Cr=t}},get logLevel(){return Cr}},Object.defineProperty(ze,"logLevel",{enumerable:!0})}),Te,uy=U(()=>{ac(),Te=ze}),nc,oc,dy=U(()=>{nc=(t,e)=>{let i=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);i.width=t.dims[3],i.height=t.dims[2];let r=i.getContext("2d");if(r!=null){let s,a;(e==null?void 0:e.tensorLayout)!==void 0&&e.tensorLayout==="NHWC"?(s=t.dims[2],a=t.dims[3]):(s=t.dims[3],a=t.dims[2]);let n=(e==null?void 0:e.format)!==void 0?e.format:"RGB",o=e==null?void 0:e.norm,u,d;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let p=a*s,h=0,g=p,y=p*2,_=-1;n==="RGBA"?(h=0,g=p,y=p*2,_=p*3):n==="RGB"?(h=0,g=p,y=p*2):n==="RBG"&&(h=0,y=p,g=p*2);for(let w=0;w<a;w++)for(let S=0;S<s;S++){let $=(t.data[h++]-d[0])*u[0],b=(t.data[g++]-d[1])*u[1],T=(t.data[y++]-d[2])*u[2],E=_===-1?255:(t.data[_++]-d[3])*u[3];r.fillStyle="rgba("+$+","+b+","+T+","+E+")",r.fillRect(S,w,1,1)}if("toDataURL"in i)return i.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},oc=(t,e)=>{let i=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),r;if(i!=null){let s,a,n;(e==null?void 0:e.tensorLayout)!==void 0&&e.tensorLayout==="NHWC"?(s=t.dims[2],a=t.dims[1],n=t.dims[3]):(s=t.dims[3],a=t.dims[2],n=t.dims[1]);let o=e!==void 0&&e.format!==void 0?e.format:"RGB",u=e==null?void 0:e.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let h=a*s;if(e!==void 0&&(e.format!==void 0&&n===4&&e.format!=="RGBA"||n===3&&e.format!=="RGB"&&e.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let g=4,y=0,_=1,w=2,S=3,$=0,b=h,T=h*2,E=-1;o==="RGBA"?($=0,b=h,T=h*2,E=h*3):o==="RGB"?($=0,b=h,T=h*2):o==="RBG"&&($=0,T=h,b=h*2),r=i.createImageData(s,a);for(let C=0;C<a*s;y+=g,_+=g,w+=g,S+=g,C++)r.data[y]=(t.data[$++]-p[0])*d[0],r.data[_]=(t.data[b++]-p[1])*d[1],r.data[w]=(t.data[T++]-p[2])*d[2],r.data[S]=E===-1?255:(t.data[E++]-p[3])*d[3]}else throw new Error("Can not access image data");return r}}),Di,lc,uc,dc,cc,pc,cy=U(()=>{Hs(),Di=(t,e)=>{if(t===void 0)throw new Error("Image buffer must be defined");if(e.height===void 0||e.width===void 0)throw new Error("Image height and width must be defined");if(e.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:i,width:r}=e,s=e.norm??{mean:255,bias:0},a,n;typeof s.mean=="number"?a=[s.mean,s.mean,s.mean,s.mean]:a=[s.mean[0],s.mean[1],s.mean[2],s.mean[3]??255],typeof s.bias=="number"?n=[s.bias,s.bias,s.bias,s.bias]:n=[s.bias[0],s.bias[1],s.bias[2],s.bias[3]??0];let o=e.format!==void 0?e.format:"RGBA",u=e.tensorFormat!==void 0&&e.tensorFormat!==void 0?e.tensorFormat:"RGB",d=i*r,p=u==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),h=4,g=0,y=1,_=2,w=3,S=0,$=d,b=d*2,T=-1;o==="RGB"&&(h=3,g=0,y=1,_=2,w=-1),u==="RGBA"?T=d*3:u==="RBG"?(S=0,b=d,$=d*2):u==="BGR"&&(b=0,$=d,S=d*2);for(let E=0;E<d;E++,g+=h,_+=h,y+=h,w+=h)p[S++]=(t[g]+n[0])/a[0],p[$++]=(t[y]+n[1])/a[1],p[b++]=(t[_]+n[2])/a[2],T!==-1&&w!==-1&&(p[T++]=(t[w]+n[3])/a[3]);return u==="RGBA"?new Ue("float32",p,[1,4,i,r]):new Ue("float32",p,[1,3,i,r])},lc=async(t,e)=>{let i=typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement,r=typeof ImageData<"u"&&t instanceof ImageData,s=typeof ImageBitmap<"u"&&t instanceof ImageBitmap,a=typeof t=="string",n,o=e??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=p=>typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||p instanceof OffscreenCanvas?p.getContext("2d"):null;if(i){let p=u();p.width=t.width,p.height=t.height;let h=d(p);if(h!=null){let g=t.height,y=t.width;if(e!==void 0&&e.resizedHeight!==void 0&&e.resizedWidth!==void 0&&(g=e.resizedHeight,y=e.resizedWidth),e!==void 0){if(o=e,e.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=g,o.width=y}else o.tensorFormat="RGBA",o.height=g,o.width=y;h.drawImage(t,0,0),n=h.getImageData(0,0,y,g).data}else throw new Error("Can not access image data")}else if(r){let p,h;if(e!==void 0&&e.resizedWidth!==void 0&&e.resizedHeight!==void 0?(p=e.resizedHeight,h=e.resizedWidth):(p=t.height,h=t.width),e!==void 0&&(o=e),o.format="RGBA",o.height=p,o.width=h,e!==void 0){let g=u();g.width=h,g.height=p;let y=d(g);if(y!=null)y.putImageData(t,0,0),n=y.getImageData(0,0,h,p).data;else throw new Error("Can not access image data")}else n=t.data}else if(s){if(e===void 0)throw new Error("Please provide image config with format for Imagebitmap");let p=u();p.width=t.width,p.height=t.height;let h=d(p);if(h!=null){let g=t.height,y=t.width;return h.drawImage(t,0,0,y,g),n=h.getImageData(0,0,y,g).data,o.height=g,o.width=y,Di(n,o)}else throw new Error("Can not access image data")}else{if(a)return new Promise((p,h)=>{let g=u(),y=d(g);if(!t||!y)return h();let _=new Image;_.crossOrigin="Anonymous",_.src=t,_.onload=()=>{g.width=_.width,g.height=_.height,y.drawImage(_,0,0,g.width,g.height);let w=y.getImageData(0,0,g.width,g.height);o.height=g.height,o.width=g.width,p(Di(w.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(n!==void 0)return Di(n,o);throw new Error("Input data provided is not supported - aborted tensor creation")},uc=(t,e)=>{let{width:i,height:r,download:s,dispose:a}=e,n=[1,r,i,4];return new Ue({location:"texture",type:"float32",texture:t,dims:n,download:s,dispose:a})},dc=(t,e)=>{let{dataType:i,dims:r,download:s,dispose:a}=e;return new Ue({location:"gpu-buffer",type:i??"float32",gpuBuffer:t,dims:r,download:s,dispose:a})},cc=(t,e)=>{let{dataType:i,dims:r,download:s,dispose:a}=e;return new Ue({location:"ml-tensor",type:i??"float32",mlTensor:t,dims:r,download:s,dispose:a})},pc=(t,e,i)=>new Ue({location:"cpu-pinned",type:t,data:e,dims:i??[e.length]})}),zt,hi,kr,hc,py=U(()=>{zt=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),hi=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),kr=!1,hc=()=>{if(!kr){kr=!0;let t=typeof BigInt64Array<"u"&&BigInt64Array.from,e=typeof BigUint64Array<"u"&&BigUint64Array.from,i=globalThis.Float16Array,r=typeof i<"u"&&i.from;t&&(zt.set("int64",BigInt64Array),hi.set(BigInt64Array,"int64")),e&&(zt.set("uint64",BigUint64Array),hi.set(BigUint64Array,"uint64")),r?(zt.set("float16",i),hi.set(i,"float16")):zt.set("float16",Uint16Array)}}}),fc,mc,hy=U(()=>{Hs(),fc=t=>{let e=1;for(let i=0;i<t.length;i++){let r=t[i];if(typeof r!="number"||!Number.isSafeInteger(r))throw new TypeError(`dims[${i}] must be an integer, got: ${r}`);if(r<0)throw new RangeError(`dims[${i}] must be a non-negative integer, got: ${r}`);e*=r}return e},mc=(t,e)=>{switch(t.location){case"cpu":return new Ue(t.type,t.data,e);case"cpu-pinned":return new Ue({location:"cpu-pinned",data:t.data,type:t.type,dims:e});case"texture":return new Ue({location:"texture",texture:t.texture,type:t.type,dims:e});case"gpu-buffer":return new Ue({location:"gpu-buffer",gpuBuffer:t.gpuBuffer,type:t.type,dims:e});case"ml-tensor":return new Ue({location:"ml-tensor",mlTensor:t.mlTensor,type:t.type,dims:e});default:throw new Error(`tensorReshape: tensor location ${t.location} is not supported`)}}}),Ue,Hs=U(()=>{dy(),cy(),py(),hy(),Ue=class{constructor(t,e,i){hc();let r,s;if(typeof t=="object"&&"location"in t)switch(this.dataLocation=t.location,r=t.type,s=t.dims,t.location){case"cpu-pinned":{let n=zt.get(r);if(!n)throw new TypeError(`unsupported type "${r}" to create tensor from pinned buffer`);if(!(t.data instanceof n))throw new TypeError(`buffer should be of type ${n.name}`);this.cpuData=t.data;break}case"texture":{if(r!=="float32")throw new TypeError(`unsupported type "${r}" to create tensor from texture`);this.gpuTextureData=t.texture,this.downloader=t.download,this.disposer=t.dispose;break}case"gpu-buffer":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from gpu buffer`);this.gpuBufferData=t.gpuBuffer,this.downloader=t.download,this.disposer=t.dispose;break}case"ml-tensor":{if(r!=="float32"&&r!=="float16"&&r!=="int32"&&r!=="int64"&&r!=="uint32"&&r!=="uint64"&&r!=="int8"&&r!=="uint8"&&r!=="bool"&&r!=="uint4"&&r!=="int4")throw new TypeError(`unsupported type "${r}" to create tensor from MLTensor`);this.mlTensorData=t.mlTensor,this.downloader=t.download,this.disposer=t.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let n,o;if(typeof t=="string")if(r=t,o=i,t==="string"){if(!Array.isArray(e))throw new TypeError("A string tensor's data must be a string array.");n=e}else{let u=zt.get(t);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${t}.`);if(Array.isArray(e)){if(t==="float16"&&u===Uint16Array||t==="uint4"||t==="int4")throw new TypeError(`Creating a ${t} tensor from number array is not supported. Please use ${u.name} as data.`);t==="uint64"||t==="int64"?n=u.from(e,BigInt):n=u.from(e)}else if(e instanceof u)n=e;else if(e instanceof Uint8ClampedArray)if(t==="uint8")n=Uint8Array.from(e);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(t==="float16"&&e instanceof Uint16Array&&u!==Uint16Array)n=new globalThis.Float16Array(e.buffer,e.byteOffset,e.length);else throw new TypeError(`A ${r} tensor's data must be type of ${u}`)}else if(o=e,Array.isArray(t)){if(t.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof t[0];if(u==="string")r="string",n=t;else if(u==="boolean")r="bool",n=Uint8Array.from(t);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(t instanceof Uint8ClampedArray)r="uint8",n=Uint8Array.from(t);else{let u=hi.get(t.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${t.constructor}.`);r=u,n=t}if(o===void 0)o=[n.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");s=o,this.cpuData=n,this.dataLocation="cpu"}let a=fc(s);if(this.cpuData&&a!==this.cpuData.length&&!((r==="uint4"||r==="int4")&&Math.ceil(a/2)===this.cpuData.length))throw new Error(`Tensor's size(${a}) does not match data length(${this.cpuData.length}).`);this.type=r,this.dims=s,this.size=a}static async fromImage(t,e){return lc(t,e)}static fromTexture(t,e){return uc(t,e)}static fromGpuBuffer(t,e){return dc(t,e)}static fromMLTensor(t,e){return cc(t,e)}static fromPinnedBuffer(t,e,i){return pc(t,e,i)}toDataURL(t){return nc(this,t)}toImageData(t){return oc(this,t)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(t){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let e=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=e,t&&this.disposer&&(this.disposer(),this.disposer=void 0),e}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(t){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return mc(this,t)}}}),Qe,gc=U(()=>{Hs(),Qe=Ue}),Yi,Or,st,Je,Rt,Dt,yc=U(()=>{ac(),Yi=(t,e)=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||console.timeStamp(`${t}::ORT::${e}`)},Or=(t,e)=>{var s;let i=((s=new Error().stack)==null?void 0:s.split(/\r\n|\r|\n/g))||[],r=!1;for(let a=0;a<i.length;a++){if(r&&!i[a].includes("TRACE_FUNC")){let n=`FUNC_${t}::${i[a].trim().split(" ")[1]}`;e&&(n+=`::${e}`),Yi("CPU",n);return}i[a].includes("TRACE_FUNC")&&(r=!0)}},st=t=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||Or("BEGIN",t)},Je=t=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||Or("END",t)},Rt=t=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||console.time(`ORT::${t}`)},Dt=t=>{(typeof ze.trace>"u"?!ze.wasm.trace:!ze.trace)||console.timeEnd(`ORT::${t}`)}}),_c,fy=U(()=>{rc(),gc(),yc(),_c=class wc{constructor(e){this.handler=e}async run(e,i,r){st(),Rt("InferenceSession.run");let s={},a={};if(typeof e!="object"||e===null||e instanceof Qe||Array.isArray(e))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let n=!0;if(typeof i=="object"){if(i===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(i instanceof Qe)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(i)){if(i.length===0)throw new TypeError("'fetches' cannot be an empty array.");n=!1;for(let d of i){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);s[d]=null}if(typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,p=Object.getOwnPropertyNames(i);for(let h of this.outputNames)if(p.indexOf(h)!==-1){let g=i[h];(g===null||g instanceof Qe)&&(d=!0,n=!1,s[h]=g)}if(d){if(typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else a=i}}else if(typeof i<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof e[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(n)for(let d of this.outputNames)s[d]=null;let o=await this.handler.run(e,s,a),u={};for(let d in o)if(Object.hasOwnProperty.call(o,d)){let p=o[d];p instanceof Qe?u[d]=p:u[d]=new Qe(p.type,p.data,p.dims)}return Dt("InferenceSession.run"),Je(),u}async release(){return this.handler.dispose()}static async create(e,i,r,s){st(),Rt("InferenceSession.create");let a,n={};if(typeof e=="string"){if(a=e,typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(e instanceof Uint8Array){if(a=e,typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(e instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&e instanceof SharedArrayBuffer){let p=e,h=0,g=e.byteLength;if(typeof i=="object"&&i!==null)n=i;else if(typeof i=="number"){if(h=i,!Number.isSafeInteger(h))throw new RangeError("'byteOffset' must be an integer.");if(h<0||h>=p.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${p.byteLength}).`);if(g=e.byteLength-h,typeof r=="number"){if(g=r,!Number.isSafeInteger(g))throw new RangeError("'byteLength' must be an integer.");if(g<=0||h+g>p.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${p.byteLength-h}].`);if(typeof s=="object"&&s!==null)n=s;else if(typeof s<"u")throw new TypeError("'options' must be an object.")}else if(typeof r<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof i<"u")throw new TypeError("'options' must be an object.");a=new Uint8Array(p,h,g)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await ic(n),d=await o.createInferenceSessionHandler(a,u);return Dt("InferenceSession.create"),Je(),new wc(d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),qs,my=U(()=>{fy(),qs=_c}),gy=U(()=>{}),yy=U(()=>{}),_y=U(()=>{}),wy=U(()=>{}),by={};Zt(by,{InferenceSession:()=>qs,TRACE:()=>Yi,TRACE_EVENT_BEGIN:()=>Rt,TRACE_EVENT_END:()=>Dt,TRACE_FUNC_BEGIN:()=>st,TRACE_FUNC_END:()=>Je,Tensor:()=>Qe,env:()=>Te,registerBackend:()=>qt});var He=U(()=>{oy(),uy(),my(),gc(),gy(),yy(),yc(),_y(),wy()}),Fs=U(()=>{}),bc={};Zt(bc,{default:()=>$c});var zr,Ar,$c,$y=U(()=>{var t;If(),Bt(),js(),zr="ort-wasm-proxy-worker",Ar=((t=globalThis.self)==null?void 0:t.name)===zr,Ar&&(self.onmessage=e=>{let{type:i,in:r}=e.data;try{switch(i){case"init-wasm":Ks(r.wasm).then(()=>{ca(r).then(()=>{postMessage({type:i})},s=>{postMessage({type:i,err:s})})},s=>{postMessage({type:i,err:s})});break;case"init-ep":{let{epName:s,env:a}=r;pa(a,s).then(()=>{postMessage({type:i})},n=>{postMessage({type:i,err:n})});break}case"copy-from":{let{buffer:s}=r,a=rr(s);postMessage({type:i,out:a});break}case"create":{let{model:s,options:a}=r;ha(s,a).then(n=>{postMessage({type:i,out:n})},n=>{postMessage({type:i,err:n})});break}case"release":fa(r),postMessage({type:i});break;case"run":{let{sessionId:s,inputIndices:a,inputs:n,outputIndices:o,options:u}=r;ma(s,a,n,o,new Array(o.length).fill(null),u).then(d=>{d.some(p=>p[3]!=="cpu")?postMessage({type:i,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:i,out:d},ya([...n,...d]))},d=>{postMessage({type:i,err:d})});break}case"end-profiling":ga(r),postMessage({type:i});break;default:}}catch(s){postMessage({type:i,err:s})}}),$c=Ar?null:e=>new Worker(e??Ge,{type:"module",name:zr})}),vc={};Zt(vc,{default:()=>xc});async function _o(t={}){var po,ho;var e=t,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=r&&((po=self.name)==null?void 0:po.startsWith("em-pthread"));e.mountExternalData=(l,c)=>{l.startsWith("./")&&(l=l.substring(2)),(e.Zc||(e.Zc=new Map)).set(l,c)},e.unmountExternalData=()=>{delete e.Zc},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,ae:!0}).buffer.constructor;let a=l=>async(...c)=>{var m;try{if(e.$c)throw Error("Session already started");let f=e.$c={Nd:c[0],errors:[]},v=await l(...c);if(e.$c!==f)throw Error("Session mismatch");(m=e.gd)==null||m.flush();let I=f.errors;if(0<I.length){let O=await Promise.all(I);if(O=O.filter(N=>N),0<O.length)throw Error(O.join(`
`))}return v}finally{e.$c=null}};e.jsepInit=(l,c)=>{if(l==="webgpu"){[e.gd,e.Dd,e.Hd,e.jd,e.Gd,e.ac,e.Id,e.Kd,e.Ed,e.Fd,e.Jd]=c;let m=e.gd;e.jsepRegisterBuffer=(f,v,I,O)=>m.registerBuffer(f,v,I,O),e.jsepGetBuffer=f=>m.getBuffer(f),e.jsepCreateDownloader=(f,v,I)=>m.createDownloader(f,v,I),e.jsepOnCreateSession=f=>{m.onCreateSession(f)},e.jsepOnReleaseSession=f=>{m.onReleaseSession(f)},e.jsepOnRunStart=f=>m.onRunStart(f),e.Ld=(f,v)=>{m.upload(f,v)}}else if(l==="webnn"){let m=c[0];[e.Zd,e.vd,e.webnnEnsureTensor,e.xd,e.webnnDownloadTensor,e.Yd,e.webnnEnableTraceEvent]=c.slice(1),e.webnnReleaseTensorId=e.vd,e.webnnUploadTensor=e.xd,e.webnnRegisterMLContext=e.Yd,e.webnnOnRunStart=f=>m.onRunStart(f),e.webnnOnRunEnd=m.onRunEnd.bind(m),e.webnnOnReleaseSession=f=>{m.onReleaseSession(f)},e.webnnCreateMLTensorDownloader=(f,v)=>m.createMLTensorDownloader(f,v),e.webnnRegisterMLTensor=(f,v,I,O)=>m.registerMLTensor(f,v,I,O),e.webnnCreateMLContext=f=>m.createMLContext(f),e.webnnRegisterMLConstant=(f,v,I,O,N,V)=>m.registerMLConstant(f,v,I,O,N,e.Zc,V),e.webnnRegisterGraphInput=m.registerGraphInput.bind(m),e.webnnIsGraphInput=m.isGraphInput.bind(m),e.webnnRegisterGraphOutput=m.registerGraphOutput.bind(m),e.webnnIsGraphOutput=m.isGraphOutput.bind(m),e.webnnCreateTemporaryTensor=m.createTemporaryTensor.bind(m),e.webnnIsGraphInputOutputTypeSupported=m.isGraphInputOutputTypeSupported.bind(m)}};let n=()=>{let l=c=>(...m)=>{let f=tt;return m=c(...m),tt!=f?new Promise((v,I)=>{fr={resolve:v,reject:I}}):m};(()=>{for(let c of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])e[c]=l(e[c])})(),a!==void 0&&(e._OrtRun=a(e._OrtRun),e._OrtRunWithBinding=a(e._OrtRunWithBinding)),n=void 0};e.asyncInit=()=>{n==null||n()};var o,u,d=(l,c)=>{throw c},p=import.meta.url,h="";if(i||r){try{h=new URL(".",p).href}catch{}r&&(u=l=>{var c=new XMLHttpRequest;return c.open("GET",l,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),o=async l=>{if(A(l))return new Promise((m,f)=>{var v=new XMLHttpRequest;v.open("GET",l,!0),v.responseType="arraybuffer",v.onload=()=>{v.status==200||v.status==0&&v.response?m(v.response):f(v.status)},v.onerror=f,v.send(null)});var c=await fetch(l,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var g,y,_,w,S,$,b=console.log.bind(console),T=console.error.bind(console),E=b,C=T,z=!1,A=l=>l.startsWith("file://");function x(){ft.buffer!=L.buffer&&G()}if(s){let l=function(c){try{var m=c.data,f=m.Uc;if(f==="load"){let v=[];self.onmessage=I=>v.push(I),$=()=>{postMessage({Uc:"loaded"});for(let I of v)l(I);self.onmessage=l};for(let I of m.Ad)e[I]&&!e[I].proxy||(e[I]=(...O)=>{postMessage({Uc:"callHandler",zd:I,args:O})},I=="print"&&(E=e[I]),I=="printErr"&&(C=e[I]));ft=m.Vd,G(),y=m.Wd,dt(),Ri()}else if(f==="run"){(function(v){var I=(x(),Y)[v+52>>>2>>>0];v=(x(),Y)[v+56>>>2>>>0],bn(I,I-v),ue(I)})(m.Tc),wr(m.Tc,0,0,1,0,0),ba(),cr(m.Tc),D||(fn(),D=!0);try{Gf(m.Pd,m.dd)}catch(v){if(v!="unwind")throw v}}else m.target!=="setimmediate"&&(f==="checkMailbox"?D&&Ii():f&&(C(`worker: received unknown command ${f}`),C(m)))}catch(v){throw mn(),v}};var D=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=l}var L,F,q,Z,R,Y,K,te,pe,W,we,B=!1;function G(){var l=ft.buffer;e.HEAP8=L=new Int8Array(l),q=new Int16Array(l),e.HEAPU8=F=new Uint8Array(l),Z=new Uint16Array(l),e.HEAP32=R=new Int32Array(l),e.HEAPU32=Y=new Uint32Array(l),K=new Float32Array(l),te=new Float64Array(l),pe=new BigInt64Array(l),W=new BigUint64Array(l)}function ie(){B=!0,s?$():nt.tb()}function re(l){throw C(l="Aborted("+l+")"),z=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),S==null||S(l),l}function Ee(){return{a:{ma:ug,hb:lg,g:Uf,J:Wf,f:Vf,o:Hf,h:qf,ha:Ff,b:jf,T:Kf,Ia:Ea,n:Zf,_:Oa,Ya:za,Ea:Aa,Ga:Ma,Za:Ra,Wa:Da,Pa:Na,Va:Pa,ka:La,Fa:Ba,Ca:Ga,Xa:Ua,Da:Wa,cb:Yf,ea:Xf,xa:Qf,va:em,da:im,O:rm,H:sm,wa:am,Z:pm,ya:hm,Sa:fm,Aa:gm,Ja:ym,ta:_m,fa:wm,Ra:cr,$a:bm,R:Sm,s:km,c:ur,ib:Om,y:zm,M:Am,D:Mm,m:Rm,t:Ya,jb:Dm,I:Nm,S:Pm,j:Lm,v:Bm,r:Gm,l:Um,Ma:Wm,Na:Vm,Oa:Hm,Ka:en,La:tn,ua:rn,eb:Fm,bb:Km,u:Zm,aa:Ym,ga:Xm,ab:jm,V:Qm,_a:Jm,Ba:eg,F:qm,U:tg,la:Ai,za:rg,gb:ig,fb:sg,Ta:on,Ua:ln,Ha:Xt,$:un,ja:dn,Qa:cn,ia:pn,lb:Fg,na:Bg,mb:qg,oa:Lg,G:kg,d:hg,q:cg,w:dg,B:xg,pb:Dg,K:Eg,x:mg,pa:Ng,X:Gg,ba:Rg,nb:Hg,ob:Vg,ra:Og,qa:Mg,qb:zg,N:Ig,Y:Pg,e:fg,A:gg,k:pg,kb:jg,p:_g,z:wg,C:yg,E:bg,L:Sg,rb:Cg,Q:Ug,ca:Tg,W:Wg,sb:vg,sa:$g,P:Ag,i:ng,a:ft,db:Be}}}async function dt(){function l(f,v){var I=nt=f.exports;f={};for(let[O,N]of Object.entries(I))typeof N=="function"?(I=$m(N),f[O]=I):f[O]=N;return nt=f,nt=function(){var O=nt,N=j=>le=>j(le)>>>0,V=j=>()=>j()>>>0;return(O=Object.assign({},O)).ub=N(O.ub),O.Yb=V(O.Yb),O._b=N(O._b),O.mc=N(O.mc),O.nc=V(O.nc),O.rc=N(O.rc),O}(),_a.push(nt.$b),hn=(f=nt).ub,fn=f.vb,e._OrtInit=f.wb,e._OrtGetLastError=f.xb,e._OrtCreateSessionOptions=f.yb,e._OrtAppendExecutionProvider=f.zb,e._OrtAddFreeDimensionOverride=f.Ab,e._OrtAddSessionConfigEntry=f.Bb,e._OrtReleaseSessionOptions=f.Cb,e._OrtCreateSession=f.Db,e._OrtReleaseSession=f.Eb,e._OrtGetInputOutputCount=f.Fb,e._OrtGetInputOutputMetadata=f.Gb,e._OrtFree=f.Hb,e._OrtCreateTensor=f.Ib,e._OrtGetTensorData=f.Jb,e._OrtReleaseTensor=f.Kb,e._OrtCreateRunOptions=f.Lb,e._OrtAddRunConfigEntry=f.Mb,e._OrtReleaseRunOptions=f.Nb,e._OrtCreateBinding=f.Ob,e._OrtBindInput=f.Pb,e._OrtBindOutput=f.Qb,e._OrtClearBoundOutputs=f.Rb,e._OrtReleaseBinding=f.Sb,e._OrtRunWithBinding=f.Tb,e._OrtRun=f.Ub,e._OrtEndProfiling=f.Vb,e._JsepOutput=f.Wb,e._JsepGetNodeName=f.Xb,Mi=f.Yb,it=e._free=f.Zb,ei=e._malloc=f._b,wr=f.bc,mn=f.cc,gn=f.dc,yn=f.ec,br=f.fc,_n=f.gc,wn=f.hc,ce=f.ic,ti=f.jc,bn=f.kc,ue=f.lc,$r=f.mc,de=f.nc,$n=f.oc,vr=f.pc,vn=f.qc,xn=f.rc,Sn=f.sc,xr=f.tc,Tn=f.uc,En=f.vc,In=f.wc,Cn=f.xc,kn=f.yc,On=f.zc,zn=f.Ac,An=f.Bc,Mn=f.Cc,Rn=f.Dc,Dn=f.Ec,Nn=f.Fc,Pn=f.Gc,Ln=f.Hc,Bn=f.Ic,Gn=f.Jc,Un=f.Kc,Wn=f.Lc,Vn=f.Mc,Hn=f.Nc,qn=f.Oc,Fn=f.Pc,jn=f.Rc,Kn=f.Sc,Zn=f.bd,Yn=f.cd,Xn=f.hd,Qn=f.kd,Jn=f.ld,eo=f.md,to=f.nd,io=f.od,ro=f.pd,so=f.qd,ao=f.rd,no=f.wd,oo=f.Rd,lo=f.Sd,uo=f.Td,co=f.Ud,y=v,nt}var c,m=Ee();return e.instantiateWasm?new Promise(f=>{e.instantiateWasm(m,(v,I)=>{f(l(v,I))})}):s?l(new WebAssembly.Instance(y,Ee()),y):(we??(we=e.locateFile?e.locateFile?e.locateFile("ort-wasm-simd-threaded.jsep.wasm",h):h+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-C887KxcQ.wasm",import.meta.url).href,import.meta.url).href),c=await async function(f){var v=we;if(!g&&!A(v))try{var I=fetch(v,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(I,f)}catch(O){C(`wasm streaming compile failed: ${O}`),C("falling back to ArrayBuffer instantiation")}return async function(O,N){try{var V=await async function(j){if(!g)try{var le=await o(j);return new Uint8Array(le)}catch{}if(j==we&&g)j=new Uint8Array(g);else{if(!u)throw"both async and sync fetching of the wasm failed";j=u(j)}return j}(O);return await WebAssembly.instantiate(V,N)}catch(j){C(`failed to asynchronously prepare wasm: ${j}`),re(j)}}(v,f)}(m),l(c.instance,c.module))}class ct{constructor(c){fo(this,"name","ExitStatus");this.message=`Program terminated with exit(${c})`,this.status=c}}var Yt=l=>{l.terminate(),l.onmessage=()=>{}},$i=[],Le=0,Ne=null,pt=l=>{ht.length==0&&(va(),$a(ht[0]));var c=ht.pop();if(!c)return 6;Qt.push(c),St[l.Tc]=c,c.Tc=l.Tc;var m={Uc:"run",Pd:l.Od,dd:l.dd,Tc:l.Tc};return c.postMessage(m,l.ud),0},xe=0,ae=(l,c,...m)=>{var f,v=16*m.length,I=de(),O=$r(v),N=O>>>3;for(f of m)typeof f=="bigint"?((x(),pe)[N++>>>0]=1n,(x(),pe)[N++>>>0]=f):((x(),pe)[N++>>>0]=0n,(x(),te)[N++>>>0]=f);return l=gn(l,0,v,O,c),ue(I),l};function Be(l){if(s)return ae(0,1,l);if(_=l,!(0<xe)){for(var c of Qt)Yt(c);for(c of ht)Yt(c);ht=[],Qt=[],St={},z=!0}d(0,new ct(l))}function vi(l){if(s)return ae(1,0,l);Xt(l)}var Xt=l=>{if(_=l,s)throw vi(l),"unwind";Be(l)},ht=[],Qt=[],_a=[],St={},wa=l=>{var c=l.Tc;delete St[c],ht.push(l),Qt.splice(Qt.indexOf(l),1),l.Tc=0,yn(c)};function ba(){_a.forEach(l=>l())}var $a=l=>new Promise(c=>{l.onmessage=v=>{var I=v.data;if(v=I.Uc,I.ad&&I.ad!=Mi()){var O=St[I.ad];O?O.postMessage(I,I.ud):C(`Internal error! Worker sent a message "${v}" to target pthread ${I.ad}, but that thread no longer exists!`)}else v==="checkMailbox"?Ii():v==="spawnThread"?pt(I):v==="cleanupThread"?Ei(()=>{wa(St[I.Qd])}):v==="loaded"?(l.loaded=!0,c(l)):I.target==="setimmediate"?l.postMessage(I):v==="uncaughtException"?l.onerror(I.error):v==="callHandler"?e[I.zd](...I.args):v&&C(`worker sent an unknown command ${v}`)},l.onerror=v=>{throw C(`worker sent an error! ${v.filename}:${v.lineno}: ${v.message}`),v};var m,f=[];for(m of[])e.propertyIsEnumerable(m)&&f.push(m);l.postMessage({Uc:"load",Ad:f,Vd:ft,Wd:y})});function va(){var l=new Worker((()=>{let c=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new c("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ht.push(l)}var ft,Gf=(l,c)=>{xe=0,l=xr(l,c),0<xe?_=l:br(l)},xi=[],Si=0;function Uf(l){var c=new ar(l>>>=0);return(x(),L)[c.Vc+12>>>0]==0&&(xa(c,!0),Si--),Sa(c,!1),xi.push(c),xn(l)}var Ut=0,Wf=()=>{ce(0,0);var l=xi.pop();$n(l.ed),Ut=0};function xa(l,c){c=c?1:0,(x(),L)[l.Vc+12>>>0]=c}function Sa(l,c){c=c?1:0,(x(),L)[l.Vc+13>>>0]=c}class ar{constructor(c){this.ed=c,this.Vc=c-24}}var nr=l=>{var c=Ut;if(!c)return ti(0),0;var m=new ar(c);(x(),Y)[m.Vc+16>>>2>>>0]=c;var f=(x(),Y)[m.Vc+4>>>2>>>0];if(!f)return ti(0),c;for(var v of l){if(v===0||v===f)break;if(vn(v,f,m.Vc+16))return ti(v),c}return ti(f),c};function Vf(){return nr([])}function Hf(l){return nr([l>>>0])}function qf(l,c,m,f){return nr([l>>>0,c>>>0,m>>>0,f>>>0])}var Ff=()=>{var l=xi.pop();l||re("no exception to throw");var c=l.ed;throw(x(),L)[l.Vc+13>>>0]==0&&(xi.push(l),Sa(l,!0),xa(l,!1),Si++),vr(c),Ut=c};function jf(l,c,m){var f=new ar(l>>>=0);throw c>>>=0,m>>>=0,(x(),Y)[f.Vc+16>>>2>>>0]=0,(x(),Y)[f.Vc+4>>>2>>>0]=c,(x(),Y)[f.Vc+8>>>2>>>0]=m,vr(l),Si++,Ut=l}var Kf=()=>Si;function Ta(l,c,m,f){return s?ae(2,1,l,c,m,f):Ea(l,c,m,f)}function Ea(l,c,m,f){if(l>>>=0,c>>>=0,m>>>=0,f>>>=0,!globalThis.SharedArrayBuffer)return 6;var v=[];return s&&v.length===0?Ta(l,c,m,f):(l={Od:m,Tc:l,dd:f,ud:v},s?(l.Uc="spawnThread",postMessage(l,v),0):pt(l))}function Zf(l){throw Ut||(Ut=l>>>0),Ut}var Ia=globalThis.TextDecoder&&new TextDecoder,Ca=(l,c,m,f)=>{if(m=c+m,f)return m;for(;l[c]&&!(c>=m);)++c;return c},ka=(l,c=0,m,f)=>{if(16<(m=Ca(l,c>>>=0,m,f))-c&&l.buffer&&Ia)return Ia.decode(l.buffer instanceof ArrayBuffer?l.subarray(c,m):l.slice(c,m));for(f="";c<m;){var v=l[c++];if(128&v){var I=63&l[c++];if((224&v)==192)f+=String.fromCharCode((31&v)<<6|I);else{var O=63&l[c++];65536>(v=(240&v)==224?(15&v)<<12|I<<6|O:(7&v)<<18|I<<12|O<<6|63&l[c++])?f+=String.fromCharCode(v):(v-=65536,f+=String.fromCharCode(55296|v>>10,56320|1023&v))}}else f+=String.fromCharCode(v)}return f},ke=(l,c,m)=>(l>>>=0)?ka((x(),F),l,c,m):"";function Oa(l,c,m){return s?ae(3,1,l,c,m):0}function za(l,c){if(s)return ae(4,1,l,c)}function Aa(l,c){if(s)return ae(5,1,l,c)}function Ma(l,c,m){if(s)return ae(6,1,l,c,m)}function Ra(l,c,m){return s?ae(7,1,l,c,m):0}function Da(l,c){if(s)return ae(8,1,l,c)}function Na(l,c,m){if(s)return ae(9,1,l,c,m)}function Pa(l,c,m,f){if(s)return ae(10,1,l,c,m,f)}function La(l,c,m,f){if(s)return ae(11,1,l,c,m,f)}function Ba(l,c,m,f){if(s)return ae(12,1,l,c,m,f)}function Ga(l){if(s)return ae(13,1,l)}function Ua(l,c){if(s)return ae(14,1,l,c)}function Wa(l,c,m){if(s)return ae(15,1,l,c,m)}var Yf=()=>re(""),et=l=>{l>>>=0;for(var c="";;){var m=(x(),F)[l++>>>0];if(!m)return c;c+=String.fromCharCode(m)}},or={},lr={},Wt=class extends Error{constructor(l){super(l),this.name="BindingError"}};function at(l,c,m={}){return function(f,v,I={}){var O=v.name;if(!f)throw new Wt(`type "${O}" must have a positive integer typeid pointer`);if(lr.hasOwnProperty(f)){if(I.Bd)return;throw new Wt(`Cannot register type '${O}' twice`)}lr[f]=v,or.hasOwnProperty(f)&&(v=or[f],delete or[f],v.forEach(N=>N()))}(l,c,m)}var Va=(l,c,m)=>{switch(c){case 1:return m?f=>(x(),L)[f>>>0]:f=>(x(),F)[f>>>0];case 2:return m?f=>(x(),q)[f>>>1>>>0]:f=>(x(),Z)[f>>>1>>>0];case 4:return m?f=>(x(),R)[f>>>2>>>0]:f=>(x(),Y)[f>>>2>>>0];case 8:return m?f=>(x(),pe)[f>>>3>>>0]:f=>(x(),W)[f>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${l}`)}};function Xf(l,c,m,f,v){l>>>=0,m>>>=0,c=et(c>>>0);let I=O=>O;if(f=f===0n){let O=8*m;I=N=>BigInt.asUintN(O,N),v=I(v)}at(l,{name:c,Qc:I,Xc:(O,N)=>(typeof N=="number"&&(N=BigInt(N)),N),Wc:Va(c,m,!f),Yc:null})}function Qf(l,c,m,f){at(l>>>=0,{name:c=et(c>>>0),Qc:function(v){return!!v},Xc:function(v,I){return I?m:f},Wc:function(v){return this.Qc((x(),F)[v>>>0])},Yc:null})}var Ha=[],Tt=[0,1,,1,null,1,!0,1,!1,1];function ur(l){9<(l>>>=0)&&--Tt[l+1]==0&&(Tt[l]=void 0,Ha.push(l))}var Ve=l=>{if(!l)throw new Wt(`Cannot use deleted val. handle = ${l}`);return Tt[l]},qe=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=Ha.pop()||Tt.length;return Tt[c]=l,Tt[c+1]=1,c}};function dr(l){return this.Qc((x(),Y)[l>>>2>>>0])}var Jf={name:"emscripten::val",Qc:l=>{var c=Ve(l);return ur(l),c},Xc:(l,c)=>qe(c),Wc:dr,Yc:null};function em(l){return at(l>>>0,Jf)}var tm=(l,c)=>{switch(c){case 4:return function(m){return this.Qc((x(),K)[m>>>2>>>0])};case 8:return function(m){return this.Qc((x(),te)[m>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${l}`)}};function im(l,c,m){m>>>=0,at(l>>>=0,{name:c=et(c>>>0),Qc:f=>f,Xc:(f,v)=>v,Wc:tm(c,m),Yc:null})}function rm(l,c,m,f,v){l>>>=0,m>>>=0,c=et(c>>>0);let I=N=>N;if(f===0){var O=32-8*m;I=N=>N<<O>>>O,v=I(v)}at(l,{name:c,Qc:I,Xc:(N,V)=>V,Wc:Va(c,m,f!==0),Yc:null})}function sm(l,c,m){function f(I){var O=(x(),Y)[I>>>2>>>0];return I=(x(),Y)[I+4>>>2>>>0],new v((x(),L).buffer,I,O)}var v=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];at(l>>>=0,{name:m=et(m>>>0),Qc:f,Wc:f},{Bd:!0})}var mt=(l,c,m)=>{var f=(x(),F);if(c>>>=0,0<m){var v=c;m=c+m-1;for(var I=0;I<l.length;++I){var O=l.codePointAt(I);if(127>=O){if(c>=m)break;f[c++>>>0]=O}else if(2047>=O){if(c+1>=m)break;f[c++>>>0]=192|O>>6,f[c++>>>0]=128|63&O}else if(65535>=O){if(c+2>=m)break;f[c++>>>0]=224|O>>12,f[c++>>>0]=128|O>>6&63,f[c++>>>0]=128|63&O}else{if(c+3>=m)break;f[c++>>>0]=240|O>>18,f[c++>>>0]=128|O>>12&63,f[c++>>>0]=128|O>>6&63,f[c++>>>0]=128|63&O,I++}}f[c>>>0]=0,l=c-v}else l=0;return l},Ti=l=>{for(var c=0,m=0;m<l.length;++m){var f=l.charCodeAt(m);127>=f?c++:2047>=f?c+=2:55296<=f&&57343>=f?(c+=4,++m):c+=3}return c};function am(l,c){at(l>>>=0,{name:c=et(c>>>0),Qc(m){var f=(x(),Y)[m>>>2>>>0];return f=ke(m+4,f,!0),it(m),f},Xc(m,f){f instanceof ArrayBuffer&&(f=new Uint8Array(f));var v=typeof f=="string";if(!(v||ArrayBuffer.isView(f)&&f.BYTES_PER_ELEMENT==1))throw new Wt("Cannot pass non-string to std::string");var I=v?Ti(f):f.length,O=ei(4+I+1),N=O+4;return(x(),Y)[O>>>2>>>0]=I,v?mt(f,N,I+1):(x(),F).set(f,N>>>0),m!==null&&m.push(it,O),O},Wc:dr,Yc(m){it(m)}})}var qa=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,nm=(l,c,m)=>{if(l>>>=1,16<(c=Ca((x(),Z),l,c/2,m))-l&&qa)return qa.decode((x(),Z).slice(l,c));for(m="";l<c;++l){var f=(x(),Z)[l>>>0];m+=String.fromCharCode(f)}return m},om=(l,c,m)=>{if(m??(m=2147483647),2>m)return 0;var f=c;m=(m-=2)<2*l.length?m/2:l.length;for(var v=0;v<m;++v){var I=l.charCodeAt(v);(x(),q)[c>>>1>>>0]=I,c+=2}return(x(),q)[c>>>1>>>0]=0,c-f},lm=l=>2*l.length,um=(l,c,m)=>{var f="";l>>>=2;for(var v=0;!(v>=c/4);v++){var I=(x(),Y)[l+v>>>0];if(!I&&!m)break;f+=String.fromCodePoint(I)}return f},dm=(l,c,m)=>{if(c>>>=0,m??(m=2147483647),4>m)return 0;var f=c;m=f+m-4;for(var v=0;v<l.length;++v){var I=l.codePointAt(v);if(65535<I&&v++,(x(),R)[c>>>2>>>0]=I,(c+=4)+4>m)break}return(x(),R)[c>>>2>>>0]=0,c-f},cm=l=>{for(var c=0,m=0;m<l.length;++m)65535<l.codePointAt(m)&&m++,c+=4;return c};function pm(l,c,m){if(l>>>=0,c>>>=0,m=et(m>>>=0),c===2)var f=nm,v=om,I=lm;else f=um,v=dm,I=cm;at(l,{name:m,Qc:O=>{var N=(x(),Y)[O>>>2>>>0];return N=f(O+4,N*c,!0),it(O),N},Xc:(O,N)=>{if(typeof N!="string")throw new Wt(`Cannot pass non-string to C++ string type ${m}`);var V=I(N),j=ei(4+V+c);return(x(),Y)[j>>>2>>>0]=V/c,v(N,j+4,V+c),O!==null&&O.push(it,j),j},Wc:dr,Yc(O){it(O)}})}function hm(l,c){at(l>>>=0,{Cd:!0,name:c=et(c>>>0),Qc:()=>{},Xc:()=>{}})}function fm(l){wr(l>>>0,!r,1,!i,131072,!1),ba()}var Ei=l=>{if(!z)try{if(l(),!(0<xe))try{s?Mi()&&br(_):Xt(_)}catch(c){c instanceof ct||c=="unwind"||d(0,c)}}catch(c){c instanceof ct||c=="unwind"||d(0,c)}},mm=!Atomics.waitAsync||((ho=globalThis.navigator)==null?void 0:ho.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function cr(l){l>>>=0,mm||(Atomics.waitAsync((x(),R),l>>>2,l).value.then(Ii),l+=128,Atomics.store((x(),R),l>>>2,1))}var Ii=()=>Ei(()=>{var l=Mi();l&&(cr(l),wn())});function gm(l,c){(l>>>=0)==c>>>0?setTimeout(Ii):s?postMessage({ad:l,Uc:"checkMailbox"}):(l=St[l])&&l.postMessage({Uc:"checkMailbox"})}var pr=[];function ym(l,c,m,f,v){for(c>>>=0,v>>>=0,pr.length=0,m=v>>>3,f=v+f>>>3;m<f;){var I;I=(x(),pe)[m++>>>0]?(x(),pe)[m++>>>0]:(x(),te)[m++>>>0],pr.push(I)}return(c?Sr[c]:og[l])(...pr)}var _m=()=>{xe=0};function wm(l){l>>>=0,s?postMessage({Uc:"cleanupThread",Qd:l}):wa(St[l])}function bm(l){}var Ci=l=>{try{l()}catch(c){re(c)}};function $m(l){var c=(...m)=>{ki.push(l);try{return l(...m)}finally{z||(ki.pop(),tt&&gt===1&&ki.length===0&&(gt=0,xe+=1,Ci(lo),typeof Fibers<"u"&&Fibers.ce()))}};return Ka.set(l,c),c}var gt=0,tt=null,Fa=0,ki=[],hr=new Map,ja=new Map,Ka=new Map,vm=0,fr=null,xm=[],Za=l=>function(c){if(!z){if(gt===0){var m=!1,f=!1;c((v=0)=>{if(!z&&(Fa=v,m=!0,f)){gt=2,Ci(()=>uo(tt)),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.resume(),v=!1;try{var I=function(){var V=(x(),R)[tt+8>>>2>>>0];return V=ja.get(V),V=Ka.get(V),--xe,V()}()}catch(V){I=V,v=!0}var O=!1;if(!tt){var N=fr;N&&(fr=null,(v?N.reject:N.resolve)(I),O=!0)}if(v&&!O)throw I}}),f=!0,m||(gt=1,tt=function(){var v=ei(65548),I=v+12;if((x(),Y)[v>>>2>>>0]=I,(x(),Y)[v+4>>>2>>>0]=I+65536,I=ki[0],!hr.has(I)){var O=vm++;hr.set(I,O),ja.set(O,I)}return I=hr.get(I),(x(),R)[v+8>>>2>>>0]=I,v}(),typeof MainLoop<"u"&&MainLoop.yd&&MainLoop.pause(),Ci(()=>oo(tt)))}else gt===2?(gt=0,Ci(co),it(tt),tt=null,xm.forEach(Ei)):re(`invalid state: ${gt}`);return Fa}}(c=>{l().then(c)});function Sm(l){return l>>>=0,Za(async()=>{var c=await Ve(l);return qe(c)})}var mr=[],Tm=l=>{var c=mr.length;return mr.push(l),c},Em=(l,c)=>{for(var m=Array(l),f=0;f<l;++f){var v=f,I=(x(),Y)[c+4*f>>>2>>>0],O=lr[I];if(O===void 0)throw l=`parameter ${f}`,I=hn(I),c=et(I),it(I),new Wt(`${l} has unknown type ${c}`);m[v]=O}return m},Im=(l,c,m)=>{var f=[];return l=l(f,m),f.length&&((x(),Y)[c>>>2>>>0]=qe(f)),l},Cm={},Oi=l=>{var c=Cm[l];return c===void 0?et(l):c};function km(l,c,m){var[f,...v]=Em(l,c>>>0);c=f.Xc.bind(f);var I=v.map(V=>V.Wc.bind(V));l--;var O={toValue:Ve};switch(l=I.map((V,j)=>{var le=`argFromPtr${j}`;return O[le]=V,`${le}(args${j?"+"+8*j:""})`}),m){case 0:var N="toValue(handle)";break;case 2:N="new (toValue(handle))";break;case 3:N="";break;case 1:O.getStringOrSymbol=Oi,N="toValue(handle)[getStringOrSymbol(methodName)]"}return N+=`(${l})`,f.Cd||(O.toReturnWire=c,O.emval_returnValue=Im,N=`return emval_returnValue(toReturnWire, destructorsRef, ${N})`),N=`return function (handle, methodName, destructorsRef, args) {
  ${N}
  }`,m=new Function(Object.keys(O),N)(...Object.values(O)),N=`methodCaller<(${v.map(V=>V.name)}) => ${f.name}>`,Tm(Object.defineProperty(m,"name",{value:N}))}function Om(l,c){return c>>>=0,(l=Ve(l>>>0))==Ve(c)}function zm(l){return(l>>>=0)?(l=Oi(l),qe(globalThis[l])):qe(globalThis)}function Am(l){return l=Oi(l>>>0),qe(e[l])}function Mm(l,c){return c>>>=0,l=Ve(l>>>0),c=Ve(c),qe(l[c])}function Rm(l){9<(l>>>=0)&&(Tt[l+1]+=1)}function Ya(l,c,m,f,v){return mr[l>>>0](c>>>0,m>>>0,f>>>0,v>>>0)}function Dm(l,c,m,f,v){return Ya(l>>>0,c>>>0,m>>>0,f>>>0,v>>>0)}function Nm(){return qe([])}function Pm(l){l=Ve(l>>>0);for(var c=Array(l.length),m=0;m<l.length;m++)c[m]=l[m];return qe(c)}function Lm(l){return qe(Oi(l>>>0))}function Bm(){return qe({})}function Gm(l){for(var c=Ve(l>>>=0);c.length;){var m=c.pop();c.pop()(m)}ur(l)}function Um(l,c,m){c>>>=0,m>>>=0,l=Ve(l>>>0),c=Ve(c),m=Ve(m),l[c]=m}function Wm(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(x(),R)[c>>>2>>>0]=l.getUTCSeconds(),(x(),R)[c+4>>>2>>>0]=l.getUTCMinutes(),(x(),R)[c+8>>>2>>>0]=l.getUTCHours(),(x(),R)[c+12>>>2>>>0]=l.getUTCDate(),(x(),R)[c+16>>>2>>>0]=l.getUTCMonth(),(x(),R)[c+20>>>2>>>0]=l.getUTCFullYear()-1900,(x(),R)[c+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(x(),R)[c+28>>>2>>>0]=l}var Xa=l=>l%4==0&&(l%100!=0||l%400==0),Qa=[0,31,60,91,121,152,182,213,244,274,305,335],Ja=[0,31,59,90,120,151,181,212,243,273,304,334];function Vm(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(x(),R)[c>>>2>>>0]=l.getSeconds(),(x(),R)[c+4>>>2>>>0]=l.getMinutes(),(x(),R)[c+8>>>2>>>0]=l.getHours(),(x(),R)[c+12>>>2>>>0]=l.getDate(),(x(),R)[c+16>>>2>>>0]=l.getMonth(),(x(),R)[c+20>>>2>>>0]=l.getFullYear()-1900,(x(),R)[c+24>>>2>>>0]=l.getDay();var m=(Xa(l.getFullYear())?Qa:Ja)[l.getMonth()]+l.getDate()-1|0;(x(),R)[c+28>>>2>>>0]=m,(x(),R)[c+36>>>2>>>0]=-60*l.getTimezoneOffset(),m=new Date(l.getFullYear(),6,1).getTimezoneOffset();var f=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(m!=f&&l.getTimezoneOffset()==Math.min(f,m)),(x(),R)[c+32>>>2>>>0]=l}function Hm(l){l>>>=0;var c=new Date((x(),R)[l+20>>>2>>>0]+1900,(x(),R)[l+16>>>2>>>0],(x(),R)[l+12>>>2>>>0],(x(),R)[l+8>>>2>>>0],(x(),R)[l+4>>>2>>>0],(x(),R)[l>>>2>>>0],0),m=(x(),R)[l+32>>>2>>>0],f=c.getTimezoneOffset(),v=new Date(c.getFullYear(),6,1).getTimezoneOffset(),I=new Date(c.getFullYear(),0,1).getTimezoneOffset(),O=Math.min(I,v);return 0>m?(x(),R)[l+32>>>2>>>0]=+(v!=I&&O==f):0<m!=(O==f)&&(v=Math.max(I,v),c.setTime(c.getTime()+6e4*((0<m?O:v)-f))),(x(),R)[l+24>>>2>>>0]=c.getDay(),m=(Xa(c.getFullYear())?Qa:Ja)[c.getMonth()]+c.getDate()-1|0,(x(),R)[l+28>>>2>>>0]=m,(x(),R)[l>>>2>>>0]=c.getSeconds(),(x(),R)[l+4>>>2>>>0]=c.getMinutes(),(x(),R)[l+8>>>2>>>0]=c.getHours(),(x(),R)[l+12>>>2>>>0]=c.getDate(),(x(),R)[l+16>>>2>>>0]=c.getMonth(),(x(),R)[l+20>>>2>>>0]=c.getYear(),l=c.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function en(l,c,m,f,v,I,O){return s?ae(16,1,l,c,m,f,v,I,O):-52}function tn(l,c,m,f,v,I){if(s)return ae(17,1,l,c,m,f,v,I)}var Jt={},qm=()=>performance.timeOrigin+performance.now();function rn(l,c){if(s)return ae(18,1,l,c);if(Jt[l]&&(clearTimeout(Jt[l].id),delete Jt[l]),!c)return 0;var m=setTimeout(()=>{delete Jt[l],Ei(()=>_n(l,performance.timeOrigin+performance.now()))},c);return Jt[l]={id:m,be:c},0}function Fm(l,c,m,f){l>>>=0,c>>>=0,m>>>=0,f>>>=0;var v=new Date().getFullYear(),I=new Date(v,0,1).getTimezoneOffset();v=new Date(v,6,1).getTimezoneOffset();var O=Math.max(I,v);(x(),Y)[l>>>2>>>0]=60*O,(x(),R)[c>>>2>>>0]=+(I!=v),l=(c=N=>{var V=Math.abs(N);return`UTC${0<=N?"-":"+"}${String(Math.floor(V/60)).padStart(2,"0")}${String(V%60).padStart(2,"0")}`})(I),c=c(v),v<I?(mt(l,m,17),mt(c,f,17)):(mt(l,f,17),mt(c,m,17))}var jm=()=>Date.now();function Km(l,c,m){return m>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(x(),pe)[m>>>3>>>0]=BigInt(l),0):28}var gr=[],sn=(l,c)=>{gr.length=0;for(var m;m=(x(),F)[l++>>>0];){var f=m!=105;c+=(f&=m!=112)&&c%8?4:0,gr.push(m==112?(x(),Y)[c>>>2>>>0]:m==106?(x(),pe)[c>>>3>>>0]:m==105?(x(),R)[c>>>2>>>0]:(x(),te)[c>>>3>>>0]),c+=f?8:4}return gr};function Zm(l,c,m){return l>>>=0,c=sn(c>>>0,m>>>0),Sr[l](...c)}function Ym(l,c,m){return l>>>=0,c=sn(c>>>0,m>>>0),Sr[l](...c)}var Xm=()=>{};function Qm(l,c){return C(ke(l>>>0,c>>>0))}var Jm=()=>{throw xe+=1,"unwind"};function eg(){return 4294901760}var tg=()=>navigator.hardwareConcurrency,Et={},zi=l=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+c[1]:0},an=l=>{for(var c of l)(l=zi(c))&&(Et[l]=c)};function ig(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),an(l),Et.sd=zi(l[3]),Et.Md=l,Et.sd}function Ai(l){if(!(l=Et[l>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(l))l=c[1];else{if(!(c=/^(.+?)@/.exec(l)))return 0;l=c[1]}it(Ai.td??0),c=Ti(l)+1;var m=ei(c);return m&&mt(l,m,c),Ai.td=m,Ai.td}function rg(l){l>>>=0;var c=(x(),F).length;if(l<=c||4294901760<l)return!1;for(var m=1;4>=m;m*=2){var f=c*(1+.2/m);f=Math.min(f,l+100663296);e:{f=(Math.min(4294901760,65536*Math.ceil(Math.max(l,f)/65536))-ft.buffer.byteLength+65535)/65536|0;try{ft.grow(f),G();var v=1;break e}catch{}v=void 0}if(v)return!0}return!1}function sg(l,c,m){if(l>>>=0,c>>>=0,Et.sd==l)var f=Et.Md;else(f=Error().stack.toString().split(`
`))[0]=="Error"&&f.shift(),an(f);for(var v=3;f[v]&&zi(f[v])!=l;)++v;for(l=0;l<m&&f[l+v];++l)(x(),R)[c+4*l>>>2>>>0]=zi(f[l+v]);return l}var yr,_r={},nn=()=>{var f;if(!yr){var l,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((f=globalThis.navigator)==null?void 0:f.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in _r)_r[l]===void 0?delete c[l]:c[l]=_r[l];var m=[];for(l in c)m.push(`${l}=${c[l]}`);yr=m}return yr};function on(l,c){if(s)return ae(19,1,l,c);l>>>=0,c>>>=0;var m,f=0,v=0;for(m of nn()){var I=c+f;(x(),Y)[l+v>>>2>>>0]=I,f+=mt(m,I,1/0)+1,v+=4}return 0}function ln(l,c){if(s)return ae(20,1,l,c);l>>>=0,c>>>=0;var m=nn();for(var f of((x(),Y)[l>>>2>>>0]=m.length,l=0,m))l+=Ti(f)+1;return(x(),Y)[c>>>2>>>0]=l,0}function un(l){return s?ae(21,1,l):52}function dn(l,c,m,f){return s?ae(22,1,l,c,m,f):52}function cn(l,c,m,f){return s?ae(23,1,l,c,m,f):70}var ag=[null,[],[]];function pn(l,c,m,f){if(s)return ae(24,1,l,c,m,f);c>>>=0,m>>>=0,f>>>=0;for(var v=0,I=0;I<m;I++){var O=(x(),Y)[c>>>2>>>0],N=(x(),Y)[c+4>>>2>>>0];c+=8;for(var V=0;V<N;V++){var j=l,le=(x(),F)[O+V>>>0],me=ag[j];le===0||le===10?((j===1?E:C)(ka(me)),me.length=0):me.push(le)}v+=N}return(x(),Y)[f>>>2>>>0]=v,0}function ng(l){return l>>>0}s||function(){for(var l=e.numThreads-1;l--;)va();$i.push(async()=>{var c=async function(){if(!s)return Promise.all(ht.map($a))}();Le++,await c,--Le==0&&Ne&&(c=Ne,Ne=null,c())})}(),s||(ft=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),G()),e.wasmBinary&&(g=e.wasmBinary),e.stackSave=()=>de(),e.stackRestore=l=>ue(l),e.stackAlloc=l=>$r(l),e.setValue=function(l,c,m="i8"){switch(m.endsWith("*")&&(m="*"),m){case"i1":case"i8":(x(),L)[l>>>0]=c;break;case"i16":(x(),q)[l>>>1>>>0]=c;break;case"i32":(x(),R)[l>>>2>>>0]=c;break;case"i64":(x(),pe)[l>>>3>>>0]=BigInt(c);break;case"float":(x(),K)[l>>>2>>>0]=c;break;case"double":(x(),te)[l>>>3>>>0]=c;break;case"*":(x(),Y)[l>>>2>>>0]=c;break;default:re(`invalid type for setValue: ${m}`)}},e.getValue=function(l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return(x(),L)[l>>>0];case"i16":return(x(),q)[l>>>1>>>0];case"i32":return(x(),R)[l>>>2>>>0];case"i64":return(x(),pe)[l>>>3>>>0];case"float":return(x(),K)[l>>>2>>>0];case"double":return(x(),te)[l>>>3>>>0];case"*":return(x(),Y)[l>>>2>>>0];default:re(`invalid type for getValue: ${c}`)}},e.UTF8ToString=ke,e.stringToUTF8=mt,e.lengthBytesUTF8=Ti;var hn,fn,Mi,it,ei,wr,mn,gn,yn,br,_n,wn,ce,ti,bn,ue,$r,de,$n,vr,vn,xn,Sn,xr,Tn,En,In,Cn,kn,On,zn,An,Mn,Rn,Dn,Nn,Pn,Ln,Bn,Gn,Un,Wn,Vn,Hn,qn,Fn,jn,Kn,Zn,Yn,Xn,Qn,Jn,eo,to,io,ro,so,ao,no,oo,lo,uo,co,nt,og=[Be,vi,Ta,Oa,za,Aa,Ma,Ra,Da,Na,Pa,La,Ba,Ga,Ua,Wa,en,tn,rn,on,ln,un,dn,cn,pn],Sr={929356:(l,c,m,f,v)=>{if(e===void 0||!e.Zc)return 1;if((l=ke(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=e.Zc.get(l)))return 2;if(c=Number(c>>>0),m=Number(m>>>0),f=Number(f>>>0),c+m>l.byteLength)return 3;try{let I=l.subarray(c,c+m);switch(v){case 0:(x(),F).set(I,f>>>0);break;case 1:e.Xd?e.Xd(f,I):e.Ld(f,I);break;default:return 4}return 0}catch{return 4}},930180:(l,c,m)=>{e.xd(l,(x(),F).subarray(c>>>0,c+m>>>0))},930244:()=>e.Zd(),930286:l=>{e.vd(l)},930323:()=>{e.Ed()},930354:()=>{e.Fd()},930383:()=>{e.Jd()},930408:l=>e.Dd(l),930441:l=>e.Hd(l),930473:(l,c,m)=>{e.jd(Number(l),Number(c),Number(m),!0)},930536:(l,c,m)=>{e.jd(Number(l),Number(c),Number(m))},930593:()=>typeof wasmOffsetConverter<"u",930650:l=>{e.ac("Abs",l,void 0)},930701:l=>{e.ac("Neg",l,void 0)},930752:l=>{e.ac("Floor",l,void 0)},930805:l=>{e.ac("Ceil",l,void 0)},930857:l=>{e.ac("Reciprocal",l,void 0)},930915:l=>{e.ac("Sqrt",l,void 0)},930967:l=>{e.ac("Exp",l,void 0)},931018:l=>{e.ac("Erf",l,void 0)},931069:l=>{e.ac("Sigmoid",l,void 0)},931124:(l,c,m)=>{e.ac("HardSigmoid",l,{alpha:c,beta:m})},931203:l=>{e.ac("Log",l,void 0)},931254:l=>{e.ac("Sin",l,void 0)},931305:l=>{e.ac("Cos",l,void 0)},931356:l=>{e.ac("Tan",l,void 0)},931407:l=>{e.ac("Asin",l,void 0)},931459:l=>{e.ac("Acos",l,void 0)},931511:l=>{e.ac("Atan",l,void 0)},931563:l=>{e.ac("Sinh",l,void 0)},931615:l=>{e.ac("Cosh",l,void 0)},931667:l=>{e.ac("Asinh",l,void 0)},931720:l=>{e.ac("Acosh",l,void 0)},931773:l=>{e.ac("Atanh",l,void 0)},931826:l=>{e.ac("Tanh",l,void 0)},931878:l=>{e.ac("Not",l,void 0)},931929:(l,c,m)=>{e.ac("Clip",l,{min:c,max:m})},931998:l=>{e.ac("Clip",l,void 0)},932050:(l,c)=>{e.ac("Elu",l,{alpha:c})},932108:l=>{e.ac("Gelu",l,void 0)},932160:l=>{e.ac("Relu",l,void 0)},932212:(l,c)=>{e.ac("LeakyRelu",l,{alpha:c})},932276:(l,c)=>{e.ac("ThresholdedRelu",l,{alpha:c})},932346:(l,c)=>{e.ac("Cast",l,{to:c})},932404:l=>{e.ac("Add",l,void 0)},932455:l=>{e.ac("Sub",l,void 0)},932506:l=>{e.ac("Mul",l,void 0)},932557:l=>{e.ac("Div",l,void 0)},932608:l=>{e.ac("Pow",l,void 0)},932659:l=>{e.ac("Equal",l,void 0)},932712:l=>{e.ac("Greater",l,void 0)},932767:l=>{e.ac("GreaterOrEqual",l,void 0)},932829:l=>{e.ac("Less",l,void 0)},932881:l=>{e.ac("LessOrEqual",l,void 0)},932940:(l,c,m,f,v)=>{e.ac("ReduceMean",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},933115:(l,c,m,f,v)=>{e.ac("ReduceMax",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},933289:(l,c,m,f,v)=>{e.ac("ReduceMin",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},933463:(l,c,m,f,v)=>{e.ac("ReduceProd",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},933638:(l,c,m,f,v)=>{e.ac("ReduceSum",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},933812:(l,c,m,f,v)=>{e.ac("ReduceL1",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},933985:(l,c,m,f,v)=>{e.ac("ReduceL2",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},934158:(l,c,m,f,v)=>{e.ac("ReduceLogSum",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},934335:(l,c,m,f,v)=>{e.ac("ReduceSumSquare",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},934515:(l,c,m,f,v)=>{e.ac("ReduceLogSumExp",l,{keepDims:!!c,noopWithEmptyAxes:!!m,axes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},934695:l=>{e.ac("Where",l,void 0)},934748:(l,c,m)=>{e.ac("Transpose",l,{perm:c?Array.from((x(),R).subarray(Number(c)>>>0,Number(m)>>>0)):[]})},934872:(l,c,m,f)=>{e.ac("DepthToSpace",l,{blocksize:c,mode:ke(m),format:f?"NHWC":"NCHW"})},935005:(l,c,m,f)=>{e.ac("DepthToSpace",l,{blocksize:c,mode:ke(m),format:f?"NHWC":"NCHW"})},935138:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se,yt)=>{e.ac("ConvTranspose",l,{format:V?"NHWC":"NCHW",autoPad:c,dilations:[m],group:f,kernelShape:[v],pads:[I,O],strides:[N],wIsConst:()=>!!(x(),L)[j>>>0],outputPadding:le?Array.from((x(),R).subarray(Number(le)>>>0,Number(me)>>>0)):[],outputShape:$e?Array.from((x(),R).subarray(Number($e)>>>0,Number(Se)>>>0)):[],activation:ke(yt)})},935571:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se)=>{e.ac("ConvTranspose",l,{format:N?"NHWC":"NCHW",autoPad:c,dilations:Array.from((x(),R).subarray(Number(m)>>>0,2+(Number(m)>>>0)>>>0)),group:f,kernelShape:Array.from((x(),R).subarray(Number(v)>>>0,2+(Number(v)>>>0)>>>0)),pads:Array.from((x(),R).subarray(Number(I)>>>0,4+(Number(I)>>>0)>>>0)),strides:Array.from((x(),R).subarray(Number(O)>>>0,2+(Number(O)>>>0)>>>0)),wIsConst:()=>!!(x(),L)[V>>>0],outputPadding:j?Array.from((x(),R).subarray(Number(j)>>>0,Number(le)>>>0)):[],outputShape:me?Array.from((x(),R).subarray(Number(me)>>>0,Number($e)>>>0)):[],activation:ke(Se)})},936232:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se,yt)=>{e.ac("ConvTranspose",l,{format:V?"NHWC":"NCHW",autoPad:c,dilations:[m],group:f,kernelShape:[v],pads:[I,O],strides:[N],wIsConst:()=>!!(x(),L)[j>>>0],outputPadding:le?Array.from((x(),R).subarray(Number(le)>>>0,Number(me)>>>0)):[],outputShape:$e?Array.from((x(),R).subarray(Number($e)>>>0,Number(Se)>>>0)):[],activation:ke(yt)})},936665:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se)=>{e.ac("ConvTranspose",l,{format:N?"NHWC":"NCHW",autoPad:c,dilations:Array.from((x(),R).subarray(Number(m)>>>0,2+(Number(m)>>>0)>>>0)),group:f,kernelShape:Array.from((x(),R).subarray(Number(v)>>>0,2+(Number(v)>>>0)>>>0)),pads:Array.from((x(),R).subarray(Number(I)>>>0,4+(Number(I)>>>0)>>>0)),strides:Array.from((x(),R).subarray(Number(O)>>>0,2+(Number(O)>>>0)>>>0)),wIsConst:()=>!!(x(),L)[V>>>0],outputPadding:j?Array.from((x(),R).subarray(Number(j)>>>0,Number(le)>>>0)):[],outputShape:me?Array.from((x(),R).subarray(Number(me)>>>0,Number($e)>>>0)):[],activation:ke(Se)})},937326:(l,c)=>{e.ac("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},937417:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se)=>{e.ac("AveragePool",l,{format:Se?"NHWC":"NCHW",auto_pad:c,ceil_mode:m,count_include_pad:f,storage_order:v,dilations:I?Array.from((x(),R).subarray(Number(I)>>>0,Number(O)>>>0)):[],kernel_shape:N?Array.from((x(),R).subarray(Number(N)>>>0,Number(V)>>>0)):[],pads:j?Array.from((x(),R).subarray(Number(j)>>>0,Number(le)>>>0)):[],strides:me?Array.from((x(),R).subarray(Number(me)>>>0,Number($e)>>>0)):[]})},937896:(l,c)=>{e.ac("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},937987:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se)=>{e.ac("AveragePool",l,{format:Se?"NHWC":"NCHW",auto_pad:c,ceil_mode:m,count_include_pad:f,storage_order:v,dilations:I?Array.from((x(),R).subarray(Number(I)>>>0,Number(O)>>>0)):[],kernel_shape:N?Array.from((x(),R).subarray(Number(N)>>>0,Number(V)>>>0)):[],pads:j?Array.from((x(),R).subarray(Number(j)>>>0,Number(le)>>>0)):[],strides:me?Array.from((x(),R).subarray(Number(me)>>>0,Number($e)>>>0)):[]})},938466:(l,c)=>{e.ac("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},938553:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se)=>{e.ac("MaxPool",l,{format:Se?"NHWC":"NCHW",auto_pad:c,ceil_mode:m,count_include_pad:f,storage_order:v,dilations:I?Array.from((x(),R).subarray(Number(I)>>>0,Number(O)>>>0)):[],kernel_shape:N?Array.from((x(),R).subarray(Number(N)>>>0,Number(V)>>>0)):[],pads:j?Array.from((x(),R).subarray(Number(j)>>>0,Number(le)>>>0)):[],strides:me?Array.from((x(),R).subarray(Number(me)>>>0,Number($e)>>>0)):[]})},939028:(l,c)=>{e.ac("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},939115:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se)=>{e.ac("MaxPool",l,{format:Se?"NHWC":"NCHW",auto_pad:c,ceil_mode:m,count_include_pad:f,storage_order:v,dilations:I?Array.from((x(),R).subarray(Number(I)>>>0,Number(O)>>>0)):[],kernel_shape:N?Array.from((x(),R).subarray(Number(N)>>>0,Number(V)>>>0)):[],pads:j?Array.from((x(),R).subarray(Number(j)>>>0,Number(le)>>>0)):[],strides:me?Array.from((x(),R).subarray(Number(me)>>>0,Number($e)>>>0)):[]})},939590:(l,c,m,f,v)=>{e.ac("Gemm",l,{alpha:c,beta:m,transA:f,transB:v})},939694:l=>{e.ac("MatMul",l,void 0)},939748:(l,c,m,f)=>{e.ac("ArgMax",l,{keepDims:!!c,selectLastIndex:!!m,axis:f})},939856:(l,c,m,f)=>{e.ac("ArgMin",l,{keepDims:!!c,selectLastIndex:!!m,axis:f})},939964:(l,c)=>{e.ac("Softmax",l,{axis:c})},940027:(l,c)=>{e.ac("Concat",l,{axis:c})},940087:(l,c,m,f,v)=>{e.ac("Split",l,{axis:c,numOutputs:m,splitSizes:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},940243:l=>{e.ac("Expand",l,void 0)},940297:(l,c)=>{e.ac("Gather",l,{axis:Number(c)})},940368:(l,c)=>{e.ac("GatherElements",l,{axis:Number(c)})},940447:(l,c)=>{e.ac("GatherND",l,{batch_dims:Number(c)})},940526:(l,c,m,f,v,I,O,N,V,j,le)=>{e.ac("Resize",l,{antialias:c,axes:m?Array.from((x(),R).subarray(Number(m)>>>0,Number(f)>>>0)):[],coordinateTransformMode:ke(v),cubicCoeffA:I,excludeOutside:O,extrapolationValue:N,keepAspectRatioPolicy:ke(V),mode:ke(j),nearestMode:ke(le)})},940888:(l,c,m,f,v,I,O)=>{e.ac("Slice",l,{starts:c?Array.from((x(),R).subarray(Number(c)>>>0,Number(m)>>>0)):[],ends:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[],axes:I?Array.from((x(),R).subarray(Number(I)>>>0,Number(O)>>>0)):[]})},941152:l=>{e.ac("Tile",l,void 0)},941204:(l,c,m)=>{e.ac("InstanceNormalization",l,{epsilon:c,format:m?"NHWC":"NCHW"})},941318:(l,c,m)=>{e.ac("InstanceNormalization",l,{epsilon:c,format:m?"NHWC":"NCHW"})},941432:l=>{e.ac("Range",l,void 0)},941485:(l,c)=>{e.ac("Einsum",l,{equation:ke(c)})},941566:(l,c,m,f,v)=>{e.ac("Pad",l,{mode:c,value:m,pads:f?Array.from((x(),R).subarray(Number(f)>>>0,Number(v)>>>0)):[]})},941709:(l,c,m,f,v,I)=>{e.ac("BatchNormalization",l,{epsilon:c,momentum:m,spatial:!!v,trainingMode:!!f,format:I?"NHWC":"NCHW"})},941878:(l,c,m,f,v,I)=>{e.ac("BatchNormalization",l,{epsilon:c,momentum:m,spatial:!!v,trainingMode:!!f,format:I?"NHWC":"NCHW"})},942047:(l,c,m)=>{e.ac("CumSum",l,{exclusive:Number(c),reverse:Number(m)})},942144:(l,c,m)=>{e.ac("DequantizeLinear",l,{axis:c,blockSize:m})},942234:(l,c,m,f,v)=>{e.ac("GridSample",l,{align_corners:c,mode:ke(m),padding_mode:ke(f),format:v?"NHWC":"NCHW"})},942404:(l,c,m,f,v)=>{e.ac("GridSample",l,{align_corners:c,mode:ke(m),padding_mode:ke(f),format:v?"NHWC":"NCHW"})},942574:(l,c)=>{e.ac("ScatterND",l,{reduction:ke(c)})},942659:(l,c,m,f,v,I,O,N,V)=>{e.ac("Attention",l,{numHeads:c,isUnidirectional:m,maskFilterValue:f,scale:v,doRotary:I,qkvHiddenSizes:O?Array.from((x(),R).subarray(Number(N)>>>0,Number(N)+O>>>0)):[],pastPresentShareBuffer:!!V})},942931:l=>{e.ac("BiasAdd",l,void 0)},942986:l=>{e.ac("BiasSplitGelu",l,void 0)},943047:l=>{e.ac("FastGelu",l,void 0)},943103:(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se,yt,Tr)=>{e.ac("Conv",l,{format:me?"NHWC":"NCHW",auto_pad:c,dilations:m?Array.from((x(),R).subarray(Number(m)>>>0,Number(f)>>>0)):[],group:v,kernel_shape:I?Array.from((x(),R).subarray(Number(I)>>>0,Number(O)>>>0)):[],pads:N?Array.from((x(),R).subarray(Number(N)>>>0,Number(V)>>>0)):[],strides:j?Array.from((x(),R).subarray(Number(j)>>>0,Number(le)>>>0)):[],w_is_const:()=>!!(x(),L)[Number($e)>>>0],activation:ke(Se),activation_params:yt?Array.from((x(),K).subarray(Number(yt)>>>0,Number(Tr)>>>0)):[]})},943687:l=>{e.ac("Gelu",l,void 0)},943739:(l,c,m,f,v,I,O,N,V)=>{e.ac("GroupQueryAttention",l,{numHeads:c,kvNumHeads:m,scale:f,softcap:v,doRotary:I,rotaryInterleaved:O,smoothSoftmax:N,localWindowSize:V})},943956:(l,c,m,f)=>{e.ac("LayerNormalization",l,{axis:c,epsilon:m,simplified:!!f})},944067:(l,c,m,f)=>{e.ac("LayerNormalization",l,{axis:c,epsilon:m,simplified:!!f})},944178:(l,c,m,f,v,I)=>{e.ac("MatMulNBits",l,{k:c,n:m,accuracyLevel:f,bits:v,blockSize:I})},944305:(l,c,m,f,v,I)=>{e.ac("MultiHeadAttention",l,{numHeads:c,isUnidirectional:m,maskFilterValue:f,scale:v,doRotary:I})},944464:(l,c)=>{e.ac("QuickGelu",l,{alpha:c})},944528:(l,c,m,f,v)=>{e.ac("RotaryEmbedding",l,{interleaved:!!c,numHeads:m,rotaryEmbeddingDim:f,scale:v})},944667:(l,c,m)=>{e.ac("SkipLayerNormalization",l,{epsilon:c,simplified:!!m})},944769:(l,c,m)=>{e.ac("SkipLayerNormalization",l,{epsilon:c,simplified:!!m})},944871:(l,c,m,f)=>{e.ac("GatherBlockQuantized",l,{gatherAxis:c,quantizeAxis:m,blockSize:f})},944992:l=>{e.Id(l)},945026:(l,c)=>e.Kd(Number(l),Number(c),e.$c.Nd,e.$c.errors)};function lg(l,c,m){return Za(async()=>{await e.Gd(Number(l),Number(c),Number(m))})}function ug(){return typeof wasmOffsetConverter<"u"}function dg(l,c,m,f){var v=de();try{return An(l,c,m,f)}catch(I){if(ue(v),I!==I+0)throw I;ce(1,0)}}function cg(l,c,m){var f=de();try{return Cn(l,c,m)}catch(v){if(ue(f),v!==v+0)throw v;ce(1,0)}}function pg(l,c,m){var f=de();try{Sn(l,c,m)}catch(v){if(ue(f),v!==v+0)throw v;ce(1,0)}}function hg(l,c){var m=de();try{return xr(l,c)}catch(f){if(ue(m),f!==f+0)throw f;ce(1,0)}}function fg(l){var c=de();try{Tn(l)}catch(m){if(ue(c),m!==m+0)throw m;ce(1,0)}}function mg(l,c,m,f,v,I,O){var N=de();try{return On(l,c,m,f,v,I,O)}catch(V){if(ue(N),V!==V+0)throw V;ce(1,0)}}function gg(l,c){var m=de();try{Mn(l,c)}catch(f){if(ue(m),f!==f+0)throw f;ce(1,0)}}function yg(l,c,m,f,v,I){var O=de();try{En(l,c,m,f,v,I)}catch(N){if(ue(O),N!==N+0)throw N;ce(1,0)}}function _g(l,c,m,f){var v=de();try{zn(l,c,m,f)}catch(I){if(ue(v),I!==I+0)throw I;ce(1,0)}}function wg(l,c,m,f,v){var I=de();try{In(l,c,m,f,v)}catch(O){if(ue(I),O!==O+0)throw O;ce(1,0)}}function bg(l,c,m,f,v,I,O){var N=de();try{Dn(l,c,m,f,v,I,O)}catch(V){if(ue(N),V!==V+0)throw V;ce(1,0)}}function $g(l,c,m,f,v,I,O){var N=de();try{Nn(l,c,m,f,v,I,O)}catch(V){if(ue(N),V!==V+0)throw V;ce(1,0)}}function vg(l,c,m,f,v,I,O,N){var V=de();try{Gn(l,c,m,f,v,I,O,N)}catch(j){if(ue(V),j!==j+0)throw j;ce(1,0)}}function xg(l,c,m,f,v){var I=de();try{return Rn(l,c,m,f,v)}catch(O){if(ue(I),O!==O+0)throw O;ce(1,0)}}function Sg(l,c,m,f,v,I,O,N){var V=de();try{Un(l,c,m,f,v,I,O,N)}catch(j){if(ue(V),j!==j+0)throw j;ce(1,0)}}function Tg(l,c,m,f,v,I,O,N,V,j,le,me){var $e=de();try{Pn(l,c,m,f,v,I,O,N,V,j,le,me)}catch(Se){if(ue($e),Se!==Se+0)throw Se;ce(1,0)}}function Eg(l,c,m,f,v,I){var O=de();try{return Ln(l,c,m,f,v,I)}catch(N){if(ue(O),N!==N+0)throw N;ce(1,0)}}function Ig(l,c,m){var f=de();try{return Wn(l,c,m)}catch(v){if(ue(f),v!==v+0)throw v;return ce(1,0),0n}}function Cg(l,c,m,f,v,I,O,N,V){var j=de();try{kn(l,c,m,f,v,I,O,N,V)}catch(le){if(ue(j),le!==le+0)throw le;ce(1,0)}}function kg(l){var c=de();try{return Vn(l)}catch(m){if(ue(c),m!==m+0)throw m;ce(1,0)}}function Og(l,c,m){var f=de();try{return Hn(l,c,m)}catch(v){if(ue(f),v!==v+0)throw v;ce(1,0)}}function zg(l,c){var m=de();try{return no(l,c)}catch(f){if(ue(m),f!==f+0)throw f;return ce(1,0),0n}}function Ag(l,c,m,f,v){var I=de();try{qn(l,c,m,f,v)}catch(O){if(ue(I),O!==O+0)throw O;ce(1,0)}}function Mg(l){var c=de();try{return Fn(l)}catch(m){if(ue(c),m!==m+0)throw m;return ce(1,0),0n}}function Rg(l,c,m,f,v,I){var O=de();try{return Qn(l,c,m,f,v,I)}catch(N){if(ue(O),N!==N+0)throw N;ce(1,0)}}function Dg(l,c,m,f,v,I){var O=de();try{return Jn(l,c,m,f,v,I)}catch(N){if(ue(O),N!==N+0)throw N;ce(1,0)}}function Ng(l,c,m,f,v,I,O,N){var V=de();try{return Bn(l,c,m,f,v,I,O,N)}catch(j){if(ue(V),j!==j+0)throw j;ce(1,0)}}function Pg(l,c,m,f,v){var I=de();try{return eo(l,c,m,f,v)}catch(O){if(ue(I),O!==O+0)throw O;return ce(1,0),0n}}function Lg(l,c,m,f){var v=de();try{return to(l,c,m,f)}catch(I){if(ue(v),I!==I+0)throw I;ce(1,0)}}function Bg(l,c,m,f){var v=de();try{return io(l,c,m,f)}catch(I){if(ue(v),I!==I+0)throw I;ce(1,0)}}function Gg(l,c,m,f,v,I,O,N,V,j,le,me){var $e=de();try{return ro(l,c,m,f,v,I,O,N,V,j,le,me)}catch(Se){if(ue($e),Se!==Se+0)throw Se;ce(1,0)}}function Ug(l,c,m,f,v,I,O,N,V,j,le){var me=de();try{Yn(l,c,m,f,v,I,O,N,V,j,le)}catch($e){if(ue(me),$e!==$e+0)throw $e;ce(1,0)}}function Wg(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se,yt,Tr){var Kg=de();try{Xn(l,c,m,f,v,I,O,N,V,j,le,me,$e,Se,yt,Tr)}catch(Er){if(ue(Kg),Er!==Er+0)throw Er;ce(1,0)}}function Vg(l,c,m,f){var v=de();try{return so(l,c,m,f)}catch(I){if(ue(v),I!==I+0)throw I;ce(1,0)}}function Hg(l,c,m,f,v){var I=de();try{return ao(l,c,m,f,v)}catch(O){if(ue(I),O!==O+0)throw O;ce(1,0)}}function qg(l,c,m){var f=de();try{return jn(l,c,m)}catch(v){if(ue(f),v!==v+0)throw v;ce(1,0)}}function Fg(l,c,m){var f=de();try{return Kn(l,c,m)}catch(v){if(ue(f),v!==v+0)throw v;ce(1,0)}}function jg(l,c,m,f){var v=de();try{Zn(l,c,m,f)}catch(I){if(ue(v),I!==I+0)throw I;ce(1,0)}}function Ri(){if(0<Le)Ne=Ri;else if(s)w==null||w(e),ie();else{for(var l=$i;0<l.length;)l.shift()(e);0<Le?Ne=Ri:(e.calledRun=!0,z||(ie(),w==null||w(e)))}}return s||(nt=await dt(),Ri()),e.PTR_SIZE=4,B?e:new Promise((l,c)=>{w=l,S=c})}var xc,wo,vy=U(()=>{var t,e;xc=_o,wo=(e=(t=globalThis.self)==null?void 0:t.name)==null?void 0:e.startsWith("em-pthread"),wo&&_o()}),Mr,Is,bo,Ge,Sc,Ni,$o,vo,Rr,xo,Dr,Tc,Nr,Ec,js=U(()=>{Fs(),Mr=typeof location>"u"?void 0:location.origin,Is=import.meta.url>"file:"&&import.meta.url<"file;",bo=()=>{{if(Is){let t=URL;return new URL(new t("ort.bundle.min.mjs",import.meta.url).href,Mr).href}return import.meta.url}},Ge=bo(),Sc=()=>{if(Ge&&!Ge.startsWith("blob:"))return Ge.substring(0,Ge.lastIndexOf("/")+1)},Ni=(t,e)=>{try{let i=e??Ge;return(i?new URL(t,i):new URL(t)).origin===Mr}catch{return!1}},$o=(t,e)=>{let i=e??Ge;try{return(i?new URL(t,i):new URL(t)).href}catch{return}},vo=(t,e)=>`${e??"./"}${t}`,Rr=async t=>{let e=await(await fetch(t,{credentials:"same-origin"})).blob();return URL.createObjectURL(e)},xo=async t=>(await import(t)).default,Dr=($y(),wi(bc)).default,Tc=async()=>{if(!Ge)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Ni(Ge))return[void 0,Dr()];let t=await Rr(Ge);return[t,Dr(t)]},Nr=(vy(),wi(vc)).default,Ec=async(t,e,i,r)=>{let s=Nr&&!(t||e);if(s)if(Ge)s=Ni(Ge)||r&&!i;else if(r&&!i)s=!0;else throw new Error("cannot determine the script source URL.");if(s)return[void 0,Nr];{let a="ort-wasm-simd-threaded.jsep.mjs",n=t??$o(a,e),o=i&&n&&!Ni(n,e),u=o?await Rr(n):n??vo(a,e);return[o?u:void 0,await xo(u)]}}}),Pr,Pi,ri,Lr,So,To,Eo,Ks,ve,Bt=U(()=>{js(),Pi=!1,ri=!1,Lr=!1,So=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},To=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Eo=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Ks=async t=>{if(Pi)return Promise.resolve();if(ri)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Lr)throw new Error("previous call to 'initializeWebAssembly()' failed.");ri=!0;let e=t.initTimeout,i=t.numThreads;if(t.simd!==!1){if(t.simd==="relaxed"){if(!Eo())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!To())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let r=So();i>1&&!r&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+i+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),t.numThreads=i=1);let s=t.wasmPaths,a=typeof s=="string"?s:void 0,n=s==null?void 0:s.mjs,o=(n==null?void 0:n.href)??n,u=s==null?void 0:s.wasm,d=(u==null?void 0:u.href)??u,p=t.wasmBinary,[h,g]=await Ec(o,a,i>1,!!p||!!d),y=!1,_=[];if(e>0&&_.push(new Promise(w=>{setTimeout(()=>{y=!0,w()},e)})),_.push(new Promise((w,S)=>{let $={numThreads:i};if(p)$.wasmBinary=p,$.locateFile=b=>b;else if(d||a)$.locateFile=b=>d??a+b;else if(o&&o.indexOf("blob:")!==0)$.locateFile=b=>new URL(b,o).href;else if(h){let b=Sc();b&&($.locateFile=T=>b+T)}g($).then(b=>{ri=!1,Pi=!0,Pr=b,w(),h&&URL.revokeObjectURL(h)},b=>{ri=!1,Lr=!0,S(b)})})),await Promise.race(_),y)throw new Error(`WebAssembly backend initializing failed due to timeout: ${e}ms`)},ve=()=>{if(Pi&&Pr)return Pr;throw new Error("WebAssembly is not initialized yet.")}}),Xe,Xi,_e,Zs=U(()=>{Bt(),Xe=(t,e)=>{let i=ve(),r=i.lengthBytesUTF8(t)+1,s=i._malloc(r);return i.stringToUTF8(t,s,r),e.push(s),s},Xi=(t,e,i,r)=>{if(typeof t=="object"&&t!==null){if(i.has(t))throw new Error("Circular reference in options");i.add(t)}Object.entries(t).forEach(([s,a])=>{let n=e?e+s:s;if(typeof a=="object")Xi(a,n+".",i,r);else if(typeof a=="string"||typeof a=="number")r(n,a.toString());else if(typeof a=="boolean")r(n,a?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof a}`)})},_e=t=>{let e=ve(),i=e.stackSave();try{let r=e.PTR_SIZE,s=e.stackAlloc(2*r);e._OrtGetLastError(s,s+r);let a=Number(e.getValue(s,r===4?"i32":"i64")),n=e.getValue(s+r,"*"),o=n?e.UTF8ToString(n):"";throw new Error(`${t} ERROR_CODE: ${a}, ERROR_MESSAGE: ${o}`)}finally{e.stackRestore(i)}}}),Ic,xy=U(()=>{Bt(),Zs(),Ic=t=>{let e=ve(),i=0,r=[],s=t||{};try{if((t==null?void 0:t.logSeverityLevel)===void 0)s.logSeverityLevel=2;else if(typeof t.logSeverityLevel!="number"||!Number.isInteger(t.logSeverityLevel)||t.logSeverityLevel<0||t.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${t.logSeverityLevel}`);if((t==null?void 0:t.logVerbosityLevel)===void 0)s.logVerbosityLevel=0;else if(typeof t.logVerbosityLevel!="number"||!Number.isInteger(t.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${t.logVerbosityLevel}`);(t==null?void 0:t.terminate)===void 0&&(s.terminate=!1);let a=0;return(t==null?void 0:t.tag)!==void 0&&(a=Xe(t.tag,r)),i=e._OrtCreateRunOptions(s.logSeverityLevel,s.logVerbosityLevel,!!s.terminate,a),i===0&&_e("Can't create run options."),(t==null?void 0:t.extra)!==void 0&&Xi(t.extra,"",new WeakSet,(n,o)=>{let u=Xe(n,r),d=Xe(o,r);e._OrtAddRunConfigEntry(i,u,d)!==0&&_e(`Can't set a run config entry: ${n} - ${o}.`)}),[i,r]}catch(a){throw i!==0&&e._OrtReleaseRunOptions(i),r.forEach(n=>e._free(n)),a}}}),Io,Co,ko,si,Oo,Cc,Sy=U(()=>{Bt(),Zs(),Io=t=>{switch(t){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${t}`)}},Co=t=>{switch(t){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${t}`)}},ko=t=>{t.extra||(t.extra={}),t.extra.session||(t.extra.session={});let e=t.extra.session;e.use_ort_model_bytes_directly||(e.use_ort_model_bytes_directly="1"),t.executionProviders&&t.executionProviders.some(i=>(typeof i=="string"?i:i.name)==="webgpu")&&(t.enableMemPattern=!1)},si=(t,e,i,r)=>{let s=Xe(e,r),a=Xe(i,r);ve()._OrtAddSessionConfigEntry(t,s,a)!==0&&_e(`Can't set a session config entry: ${e} - ${i}.`)},Oo=async(t,e,i)=>{let r=e.executionProviders;for(let s of r){let a=typeof s=="string"?s:s.name,n=[];switch(a){case"webnn":if(a="WEBNN",typeof s!="string"){let h=s==null?void 0:s.deviceType;h&&si(t,"deviceType",h,i)}break;case"webgpu":if(a="JS",typeof s!="string"){let h=s;if(h!=null&&h.preferredLayout){if(h.preferredLayout!=="NCHW"&&h.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${h.preferredLayout}`);si(t,"preferredLayout",h.preferredLayout,i)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let o=Xe(a,i),u=n.length,d=0,p=0;if(u>0){d=ve()._malloc(u*ve().PTR_SIZE),i.push(d),p=ve()._malloc(u*ve().PTR_SIZE),i.push(p);for(let h=0;h<u;h++)ve().setValue(d+h*ve().PTR_SIZE,n[h][0],"*"),ve().setValue(p+h*ve().PTR_SIZE,n[h][1],"*")}await ve()._OrtAppendExecutionProvider(t,o,d,p,u)!==0&&_e(`Can't append execution provider: ${a}.`)}},Cc=async t=>{let e=ve(),i=0,r=[],s=t||{};ko(s);try{let a=Io(s.graphOptimizationLevel??"all"),n=Co(s.executionMode??"sequential"),o=typeof s.logId=="string"?Xe(s.logId,r):0,u=s.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let d=s.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let p=typeof s.optimizedModelFilePath=="string"?Xe(s.optimizedModelFilePath,r):0;if(i=e._OrtCreateSessionOptions(a,!!s.enableCpuMemArena,!!s.enableMemPattern,n,!!s.enableProfiling,0,o,u,d,p),i===0&&_e("Can't create session options."),s.executionProviders&&await Oo(i,s,r),s.enableGraphCapture!==void 0){if(typeof s.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${s.enableGraphCapture}`);si(i,"enableGraphCapture",s.enableGraphCapture.toString(),r)}if(s.freeDimensionOverrides)for(let[h,g]of Object.entries(s.freeDimensionOverrides)){if(typeof h!="string")throw new Error(`free dimension override name must be a string: ${h}`);if(typeof g!="number"||!Number.isInteger(g)||g<0)throw new Error(`free dimension override value must be a non-negative integer: ${g}`);let y=Xe(h,r);e._OrtAddFreeDimensionOverride(i,y,g)!==0&&_e(`Can't set a free dimension override: ${h} - ${g}.`)}return s.extra!==void 0&&Xi(s.extra,"",new WeakSet,(h,g)=>{si(i,h,g,r)}),[i,r]}catch(a){throw i!==0&&e._OrtReleaseSessionOptions(i)!==0&&_e("Can't release session options."),r.forEach(n=>e._free(n)),a}}}),At,lt,Mt,sr,Qi,Ys,Xs,Cs,se=U(()=>{At=t=>{switch(t){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${t}`)}},lt=t=>{switch(t){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${t}`)}},Mt=(t,e)=>{let i=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][t],r=typeof e=="number"?e:e.reduce((s,a)=>s*a,1);return i>0?Math.ceil(r*i):void 0},sr=t=>{switch(t){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${t}`)}},Qi=t=>{switch(t){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${t}`)}},Ys=t=>t==="float32"||t==="float16"||t==="int32"||t==="int64"||t==="uint32"||t==="uint8"||t==="bool"||t==="uint4"||t==="int4",Xs=t=>t==="float32"||t==="float16"||t==="int32"||t==="int64"||t==="uint32"||t==="uint64"||t==="int8"||t==="uint8"||t==="bool"||t==="uint4"||t==="int4",Cs=t=>{switch(t){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${t}`)}}}),Qs,kc=U(()=>{Fs(),Qs=async t=>{if(typeof t=="string"){let e=await fetch(t);if(!e.ok)throw new Error(`failed to load external data file: ${t}`);let i=e.headers.get("Content-Length"),r=i?parseInt(i,10):0;if(r<1073741824)return new Uint8Array(await e.arrayBuffer());{if(!e.body)throw new Error(`failed to load external data file: ${t}, no response body.`);let s=e.body.getReader(),a;try{a=new ArrayBuffer(r)}catch(o){if(o instanceof RangeError){let u=Math.ceil(r/65536);a=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let n=0;for(;;){let{done:o,value:u}=await s.read();if(o)break;let d=u.byteLength;new Uint8Array(a,n,d).set(u),n+=d}return new Uint8Array(a,0,r)}}else return t instanceof Blob?new Uint8Array(await t.arrayBuffer()):t instanceof Uint8Array?t:new Uint8Array(t)}}),zo,Ao,Mo,Ro,Js,Do,he,ut=U(()=>{se(),zo=["V","I","W","E","F"],Ao=(t,e)=>{console.log(`[${zo[t]},${new Date().toISOString()}]${e}`)},Js=(t,e)=>{Mo=t,Ro=e},Do=(t,e)=>{let i=Qi(t),r=Qi(Mo);i>=r&&Ao(i,typeof e=="function"?e():e)},he=(...t)=>{Ro&&Do(...t)}}),No,jt,M,Ji,Oc,zc,Ac,ne=U(()=>{No=class{static calcMatMulShape(t,e){return t[1]!==e[0]?void 0:[t[0],e[1]]}},jt=class{static calcShape(t,e,i=!1){let r=t.length,s=e.length;if(r===0)return e;if(s===0)return t;let a=Math.max(t.length,e.length),n=new Array(a);if(i){if(r<2||s<2)return;let o=No.calcMatMulShape([t[r-2],t[r-1]],[e[s-2],e[s-1]]);if(o===void 0)return;[n[a-2],n[a-1]]=o}for(let o=i?3:1;o<=a;o++){let u=r-o<0?1:t[r-o],d=s-o<0?1:e[s-o];if(u!==d&&u>1&&d>1)return;let p=Math.max(u,d);if(u&&d)n[a-o]=Math.max(u,d);else{if(p>1)return;n[a-o]=0}}return n}static isValidBroadcast(t,e){let i=t.length,r=e.length;if(i>r)return!1;for(let s=1;s<=i;s++)if(t[i-s]!==1&&t[i-s]!==e[r-s])return!1;return!0}},M=class Ki{static size(e){return Ki.getSizeFromDimensionRange(e,0,e.length)}static convertShape(e,i=4){let r=e.length;if(r===0)return[];let s=new Array(r),a=r-1;for(;a>=0;){if(e[a]%i===0){s[a]=e[a]/i;break}if(i%e[a]!==0)throw new Error("cannot convert shape");s[a]=1,i/=e[a],a--}for(a--;a>=0;a--)s[a]=e[a];return s}static sizeFromDimension(e,i){if(i<0||i>e.length)throw new Error(`invalid dimension of ${i} for sizeFromDimension as Tensor has ${e.length} dimensions.`);return Ki.getSizeFromDimensionRange(e,i,e.length)}static sizeToDimension(e,i){if(i<0||i>e.length)throw new Error(`invalid dimension of ${i} for sizeToDimension as Tensor has ${e.length} dimensions.`);return Ki.getSizeFromDimensionRange(e,0,i)}static getSizeFromDimensionRange(e,i,r){let s=1;for(let a=i;a<r;a++){if(e[a]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");s*=Number(e[a])}return s}static computeStrides(e){let i=e.length;if(i===0)return[];if(i===1)return[1];let r=new Array(i);r[i-1]=1,r[i-2]=e[i-1];for(let s=i-3;s>=0;--s)r[s]=r[s+1]*e[s+1];return r}static normalizeAxis(e,i){if(e<-i&&e>=i)throw new Error("unsupported axis for this operation.");return e<0?e+i:e}static normalizeAxes(e,i){return e.map(r=>this.normalizeAxis(r,i??e.length))}static sortBasedOnPerm(e,i){return i?i.map(r=>e[r]):e.slice().reverse()}static padShape(e,i){let r=e.length;return e.map((s,a)=>s+i[a]+i[a+r])}static areEqual(e,i){return e.length!==i.length?!1:e.every((r,s)=>r===i[s])}},Ji=class fi{static adjustPoolAttributes(e,i,r,s,a,n){if(!e&&r.length!==i.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(e)for(let o=0;o<i.length-2;o++)o>=r.length?r.push(i[o+2]):r[o]=i[o+2];for(let o=0;o<r.length;o++)if(o<s.length){if(s[o]<0)throw new Error("strides should be greater than or equal to 1")}else s.push(1);for(let o=0;o<r.length;o++)if(o<a.length){if(a[o]<0)throw new Error("dilations should be greater than or equal to 1")}else a.push(1);for(let o=0;o<r.length*2;o++)if(o<n.length){if(n[o]<0)throw new Error("pad should be greater than or equal to 1")}else n.push(0);for(let o=0;o<r.length;o++){if(r[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(n[o]>=r[o]||n[o+r.length]>=r[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(e,i,r,s,a,n,o){if(o){if(a.length!==2*(e.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(i.length!==e.length-2)throw new Error("length of strides should be the length of data dimensions");if(s.length!==e.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<e.length-2;u++)fi.adjustPadAndReturnShape(e[u+(n?1:2)],i[u],r[u],s[u],a,u,u+e.length-2,o)}}static computePoolOutputShape(e,i,r,s,a,n,o){if(i.length<=0)throw new Error("input shape must be of size greater than 0");let u=[i[0],i[1]];return fi.computeShapeHelper(e,i,u,r,s,a,n,o),u}static computeConvOutputShape(e,i,r,s,a,n,o){if(e.length<=0||i.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[e[0],i[0]];return fi.computeShapeHelper(!1,e,u,r,s,a,n,o),u}static computeShapeHelper(e,i,r,s,a,n,o,u){if(e)for(let d=0;d<i.length-2;d++)r.push(1);else for(let d=0;d<i.length-2;d++)r.push(fi.adjustPadAndReturnShape(i[d+2],s[d],a[d],n[d],o,d,d+i.length-2,u))}static adjustPadAndReturnShape(e,i,r,s,a,n,o,u){let d=r*(s-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return a[n]=0,a[o]=0,Math.floor((e-d)/i+1);case"SAME_LOWER":case"SAME_UPPER":if(r!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let p=((e+i-1)/i-1)*i+s-e;return a[n]=Math.floor(u==="SAME_LOWER"?(p+1)/2:p/2),a[o]=p-a[n],Math.floor((e+p-s)/i+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((e+a[n]+a[o]-d)/i+1)}},Oc=class{static getShapeOfGemmResult(t,e,i,r,s){if(t.length!==2||i.length!==2)throw new Error("shape need to be of size 2");let a,n,o;e?(a=t[1],n=t[0]):(a=t[0],n=t[1]);let u=-1;if(r?(o=i[0],u=1):(o=i[1],u=0),i[u]!==n)throw new Error("dimension mismatch");if(a<=0||o<=0||n<=0)throw new Error("invalid shape specified");if(s&&!jt.isValidBroadcast(s,[a,o]))throw new Error("gemm: invalid bias shape for broadcast");return[a,o,n]}},zc=-34028234663852886e22,Ac=34028234663852886e22}),ea,Mc=U(()=>{se(),ea=(t,e)=>new(sr(e))(t)}),Br,ks,Gr,Po,Ur,Lo,Wr,Vr,Hr,Bo,Rc,Ty=U(()=>{se(),ut(),Br=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),ks=(t,e)=>{if(e==="int32")return t;let i=Br.get(e);if(!i)throw new Error(`WebNN backend does not support data type: ${e}`);let r=i/8;if(t.byteLength%r!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${r}.`);let s=t.byteLength/r,a=new(sr(e))(t.buffer,t.byteOffset,s);switch(e){case"int64":case"uint64":{let n=new Int32Array(s);for(let o=0;o<s;o++){let u=a[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");n[o]=Number(u)}return new Uint8Array(n.buffer)}case"int8":case"uint8":case"uint32":{if(e==="uint32"&&a.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let n=Int32Array.from(a,Number);return new Uint8Array(n.buffer)}default:throw new Error(`Unsupported data conversion from ${e} to 'int32'`)}},Gr=(t,e)=>{if(e==="int32")return t;if(t.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let i=t.byteLength/4,r=new Int32Array(t.buffer,t.byteOffset,i);switch(e){case"int64":{let s=BigInt64Array.from(r,BigInt);return new Uint8Array(s.buffer)}case"uint64":{if(r.some(a=>a<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let s=BigUint64Array.from(r,BigInt);return new Uint8Array(s.buffer)}case"int8":{if(r.some(a=>a<-128||a>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let s=Int8Array.from(r,Number);return new Uint8Array(s.buffer)}case"uint8":{if(r.some(s=>s<0||s>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(r,Number)}case"uint32":{if(r.some(a=>a<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let s=Uint32Array.from(r,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${e}`)}},Po=1,Ur=()=>Po++,Lo=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Wr=(t,e)=>{let i=Br.get(t);if(!i)throw new Error(`WebNN backend does not support data type: ${t}`);return e.length>0?Math.ceil(e.reduce((r,s)=>r*s)*i/8):0},Vr=class{constructor(t){this.isDataConverted=!1;let{sessionId:e,context:i,tensor:r,dataType:s,shape:a,fallbackDataType:n}=t;this.sessionId=e,this.mlContext=i,this.mlTensor=r,this.dataType=s,this.tensorShape=a,this.fallbackDataType=n}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Wr(this.dataType,this.tensorShape)}destroy(){he("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(t){this.mlContext.writeTensor(this.mlTensor,t)}async read(t){if(this.fallbackDataType){let e=await this.mlContext.readTensor(this.mlTensor),i=Gr(new Uint8Array(e),this.dataType);if(t){(t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)).set(i);return}else return i.buffer}else return t?this.mlContext.readTensor(this.mlTensor,t):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(t,e,i){return this.mlContext===t&&this.dataType===e&&this.tensorShape.length===i.length&&this.tensorShape.every((r,s)=>r===i[s])}setIsDataConverted(t){this.isDataConverted=t}},Hr=class{constructor(t,e){this.tensorManager=t,this.wrapper=e}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(t,e,i,r){let s=this.tensorManager.getMLContext(t),a=this.tensorManager.getMLOpSupportLimits(t),n;if(!(a!=null&&a.input.dataTypes.includes(e))){if(n=Lo.get(e),!n||(a==null?void 0:a.input.dataTypes.includes(n)))throw new Error(`WebNN backend does not support data type: ${e}`);he("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${e} to ${n}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(s,e,i))return this.wrapper.tensor;if(r){if(this.wrapper.byteLength!==Wr(e,i))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(t,e,i,o,!0,!0,n),r&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(t){let e=t;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")e=ks(t,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(t.byteLength===this.wrapper.byteLength){this.wrapper.write(e);return}else he("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(e):this.activeUpload=new Uint8Array(e)}async download(t){var e,i;if(this.activeUpload){let r=(e=this.wrapper)!=null&&e.isDataConverted?Gr(this.activeUpload,(i=this.wrapper)==null?void 0:i.type):this.activeUpload;if(t){t instanceof ArrayBuffer?new Uint8Array(t).set(r):new Uint8Array(t.buffer,t.byteOffset,t.byteLength).set(r);return}else return r.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return t?this.wrapper.read(t):this.wrapper.read()}},Bo=class{constructor(t){this.backend=t,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(t){let e=this.backend.getMLContext(t);if(!e)throw new Error("MLContext not found for session.");return e}getMLOpSupportLimits(t){return this.backend.getMLOpSupportLimits(t)}reserveTensorId(){let t=Ur();return this.tensorTrackersById.set(t,new Hr(this)),t}releaseTensorId(t){let e=this.tensorTrackersById.get(t);e&&(this.tensorTrackersById.delete(t),e.tensorWrapper&&this.releaseTensor(e.tensorWrapper))}async ensureTensor(t,e,i,r,s){he("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${e}, dataType: ${i}, shape: ${r}, copyOld: ${s}}`);let a=this.tensorTrackersById.get(e);if(!a)throw new Error("Tensor not found.");return a.ensureTensor(t,i,r,s)}upload(t,e){let i=this.tensorTrackersById.get(t);if(!i)throw new Error("Tensor not found.");i.upload(e)}async download(t,e){he("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${t}, dstBuffer: ${e==null?void 0:e.byteLength}}`);let i=this.tensorTrackersById.get(t);if(!i)throw new Error("Tensor not found.");return i.download(e)}releaseTensorsForSession(t){for(let e of this.freeTensors)e.sessionId===t&&e.destroy();this.freeTensors=this.freeTensors.filter(e=>e.sessionId!==t)}registerTensor(t,e,i,r){let s=this.getMLContext(t),a=Ur(),n=new Vr({sessionId:t,context:s,tensor:e,dataType:i,shape:r});return this.tensorTrackersById.set(a,new Hr(this,n)),this.externalTensors.add(n),a}async getCachedTensor(t,e,i,r,s,a,n){let o=this.getMLContext(t);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,e,i)){he("verbose",()=>`[WebNN] Reusing tensor {dataType: ${e}, ${n?`fallbackDataType: ${n},`:""} shape: ${i}`);let h=this.freeTensors.splice(d,1)[0];return h.sessionId=t,h}he("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${e}, ${n?`fallbackDataType: ${n},`:""} shape: ${i}}`);let u=await o.createTensor({dataType:n??e,shape:i,dimensions:i,usage:r,writable:s,readable:a});return new Vr({sessionId:t,context:o,tensor:u,dataType:e,shape:i,fallbackDataType:n})}releaseTensor(t){this.externalTensors.has(t)&&this.externalTensors.delete(t),this.freeTensors.push(t)}},Rc=(...t)=>new Bo(...t)}),ai,Go,Dc,Ey=U(()=>{se(),Bt(),Mc(),Ty(),ut(),ai=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Go=(t,e)=>{if(t===e)return!0;if(t===void 0||e===void 0)return!1;let i=Object.keys(t).sort(),r=Object.keys(e).sort();return i.length===r.length&&i.every((s,a)=>s===r[a]&&t[s]===e[s])},Dc=class{constructor(t){this.tensorManager=Rc(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Js(t.logLevel,!!t.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(t){he("verbose",()=>`[WebNN] onRunStart {sessionId: ${t}}`),this.activeSessionId=t}onRunEnd(t){he("verbose",()=>`[WebNN] onRunEnd {sessionId: ${t}}`);let e=this.temporarySessionTensorIds.get(t);if(e){for(let i of e)he("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${i}}`),this.tensorManager.releaseTensorId(i);this.temporarySessionTensorIds.delete(t),this.activeSessionId=void 0}}async createMLContext(t){if(t instanceof GPUDevice){let i=this.mlContextCache.findIndex(r=>r.gpuDevice===t);if(i!==-1)return this.mlContextCache[i].mlContext;{let r=await navigator.ml.createContext(t);return this.mlContextCache.push({gpuDevice:t,mlContext:r}),r}}else if(t===void 0){let i=this.mlContextCache.findIndex(r=>r.options===void 0&&r.gpuDevice===void 0);if(i!==-1)return this.mlContextCache[i].mlContext;{let r=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:r}),r}}let e=this.mlContextCache.findIndex(i=>Go(i.options,t));if(e!==-1)return this.mlContextCache[e].mlContext;{let i=await navigator.ml.createContext(t);return this.mlContextCache.push({options:t,mlContext:i}),i}}registerMLContext(t,e){this.mlContextBySessionId.set(t,e);let i=this.sessionIdsByMLContext.get(e);i||(i=new Set,this.sessionIdsByMLContext.set(e,i)),i.add(t),this.mlOpSupportLimitsBySessionId.has(t)||this.mlOpSupportLimitsBySessionId.set(t,e.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(t,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(t,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(t){this.sessionGraphInputs.delete(t),this.sessionGraphOutputs.delete(t);let e=this.mlContextBySessionId.get(t);if(!e)return;this.tensorManager.releaseTensorsForSession(t),this.mlContextBySessionId.delete(t),this.mlOpSupportLimitsBySessionId.delete(t);let i=this.sessionIdsByMLContext.get(e);if(i.delete(t),i.size===0){this.sessionIdsByMLContext.delete(e);let r=this.mlContextCache.findIndex(s=>s.mlContext===e);r!==-1&&this.mlContextCache.splice(r,1)}}getMLContext(t){return this.mlContextBySessionId.get(t)}getMLOpSupportLimits(t){return this.mlOpSupportLimitsBySessionId.get(t)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(t){he("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${t}}`),this.tensorManager.releaseTensorId(t)}async ensureTensor(t,e,i,r,s){let a=ai.get(i);if(!a)throw new Error(`Unsupported ONNX data type: ${i}`);return this.tensorManager.ensureTensor(t??this.currentSessionId,e,a,r,s)}async createTemporaryTensor(t,e,i){he("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${e}, shape: ${i}}`);let r=ai.get(e);if(!r)throw new Error(`Unsupported ONNX data type: ${e}`);let s=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(t,s,r,i,!1);let a=this.temporarySessionTensorIds.get(t);return a?a.push(s):this.temporarySessionTensorIds.set(t,[s]),s}uploadTensor(t,e){if(!ve().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");he("verbose",()=>`[WebNN] uploadTensor {tensorId: ${t}, data: ${e.byteLength}}`),this.tensorManager.upload(t,e)}async downloadTensor(t,e){return this.tensorManager.download(t,e)}createMLTensorDownloader(t,e){return async()=>{let i=await this.tensorManager.download(t);return ea(i,e)}}registerMLTensor(t,e,i,r){let s=ai.get(i);if(!s)throw new Error(`Unsupported ONNX data type: ${i}`);let a=this.tensorManager.registerTensor(t,e,s,r);return he("verbose",()=>`[WebNN] registerMLTensor {tensor: ${e}, dataType: ${s}, dimensions: ${r}} -> {tensorId: ${a}}`),a}registerMLConstant(t,e,i,r,s,a,n=!1){if(!a)throw new Error("External mounted files are not available.");let o=t;t.startsWith("./")&&(o=t.substring(2));let u=a.get(o);if(!u)throw new Error(`File with name ${o} not found in preloaded files.`);if(e+i>u.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=u.slice(e,e+i).buffer,p;switch(s.dataType){case"float32":p=new Float32Array(d);break;case"float16":p=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(d):new Uint16Array(d);break;case"int32":p=new Int32Array(d);break;case"uint32":p=new Uint32Array(d);break;case"int64":if(n){let h=ks(new Uint8Array(d),"int64");p=new Int32Array(h.buffer),s.dataType="int32"}else p=new BigInt64Array(d);break;case"uint64":p=new BigUint64Array(d);break;case"int8":p=new Int8Array(d);break;case"int4":case"uint4":case"uint8":p=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${s.dataType} in creating WebNN Constant from external data.`)}return he("verbose",()=>`[WebNN] registerMLConstant {dataType: ${s.dataType}, shape: ${s.shape}}} ${n?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),r.constant(s,p)}registerGraphInput(t){this.temporaryGraphInputs.push(t)}registerGraphOutput(t){this.temporaryGraphOutputs.push(t)}isGraphInput(t,e){let i=this.sessionGraphInputs.get(t);return i?i.includes(e):!1}isGraphOutput(t,e){let i=this.sessionGraphOutputs.get(t);return i?i.includes(e):!1}isGraphInputOutputTypeSupported(t,e,i=!0){let r=ai.get(At(e)),s=this.mlOpSupportLimitsBySessionId.get(t);return typeof r>"u"?!1:i?!!(s!=null&&s.input.dataTypes.includes(r)):!!(s!=null&&s.output.dataTypes.includes(r))}flush(){}}}),ta=U(()=>{}),qr,Li,Bi,Uo,Wo,Fr,Os,Vo,Nc,Iy=U(()=>{ut(),ta(),qr=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Li=[],Bi=t=>Math.ceil(Number(t)/16)*16,Uo=t=>{for(let e=0;e<Li.length;e++){let i=Li[e];if(t<=i)return i}return Math.ceil(t/16)*16},Wo=1,Fr=()=>Wo++,Os=async(t,e,i,r)=>{let s=Bi(i),a=t.device.createBuffer({size:s,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let n=t.getCommandEncoder();t.endComputePass(),n.copyBufferToBuffer(e,0,a,0,s),t.flush(),await a.mapAsync(GPUMapMode.READ);let o=a.getMappedRange();if(r){let u=r();return u.set(new Uint8Array(o,0,i)),u}else return new Uint8Array(o.slice(0,i))}finally{a.destroy()}},Vo=class{constructor(t){this.backend=t,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[e]of qr)Li.push(e),this.freeBuffers.set(e,[]),this.freeUniformBuffers.set(e,[]);this.sessionCount=0}upload(t,e){let i=e.buffer,r=e.byteOffset,s=e.byteLength,a=Bi(s),n=this.storageCache.get(t);if(!n)throw new Error("gpu data for uploading does not exist");if(Number(n.originalSize)!==s)throw new Error(`inconsistent data size. gpu data size=${n.originalSize}, data size=${s}`);let o=this.backend.device.createBuffer({mappedAtCreation:!0,size:a,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),u=o.getMappedRange();new Uint8Array(u).set(new Uint8Array(i,r,s)),o.unmap();let d=this.backend.device.createCommandEncoder();d.copyBufferToBuffer(o,0,n.gpuData.buffer,0,a),this.backend.device.queue.submit([d.finish()]),o.destroy(),he("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${t})`)}memcpy(t,e){let i=this.storageCache.get(t);if(!i)throw new Error("source gpu data for memcpy does not exist");let r=this.storageCache.get(e);if(!r)throw new Error("destination gpu data for memcpy does not exist");if(i.originalSize!==r.originalSize)throw new Error("inconsistent source and destination gpu data size");let s=Bi(i.originalSize),a=this.backend.getCommandEncoder();this.backend.endComputePass(),a.copyBufferToBuffer(i.gpuData.buffer,0,r.gpuData.buffer,0,s)}registerExternalBuffer(t,e,i){let r;if(i){if(r=i[0],t===i[1])return he("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${e}) => id=${r}, buffer is the same, skip.`),r;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else r=Fr();return this.storageCache.set(r,{gpuData:{id:r,type:0,buffer:t},originalSize:e}),he("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${e}) => id=${r}, registered.`),r}unregisterExternalBuffer(t){t!==void 0&&(this.storageCache.delete(t),he("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${t}`))}create(t,e=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let i=Uo(t),r,s=(e&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,a=(e&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(s||a){let o=(s?this.freeBuffers:this.freeUniformBuffers).get(i);o?o.length>0?r=o.pop():r=this.backend.device.createBuffer({size:i,usage:e}):r=this.backend.device.createBuffer({size:i,usage:e})}else r=this.backend.device.createBuffer({size:i,usage:e});let n={id:Fr(),type:0,buffer:r};return this.storageCache.set(n.id,{gpuData:n,originalSize:Number(t)}),he("verbose",()=>`[WebGPU] GpuDataManager.create(size=${t}) => id=${n.id}`),n}get(t){var e;return(e=this.storageCache.get(t))==null?void 0:e.gpuData}release(t){let e=typeof t=="bigint"?Number(t):t,i=this.storageCache.get(e);if(!i){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return he("verbose",()=>`[WebGPU] GpuDataManager.release(id=${e}), gpuDataId=${i.gpuData.id}`),this.storageCache.delete(e),this.buffersPending.push(i.gpuData.buffer),i.originalSize}async download(t,e){let i=this.storageCache.get(Number(t));if(!i)throw new Error("data does not exist");await Os(this.backend,i.gpuData.buffer,i.originalSize,e)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let t of this.buffersPending){let e=qr.get(t.size);if((t.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let i=this.freeBuffers.get(t.size)||[];e===void 0||i.length>=e?t.destroy():i.push(t)}else if((t.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let i=this.freeUniformBuffers.get(t.size)||[];e===void 0||i.length>=e?t.destroy():i.push(t)}else t.destroy()}this.buffersPending=[]}else{let t=this.capturedPendingBuffers.get(this.backend.currentSessionId);t||(t=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,t));for(let e of this.buffersPending)t.push(e);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(t=>{t.forEach(e=>{e.destroy()})}),this.freeUniformBuffers.forEach(t=>{t.forEach(e=>{e.destroy()})}),this.storageCache.forEach(t=>{t.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(t=>{t.forEach(e=>{e.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(t){let e=this.capturedPendingBuffers.get(t);e&&(e.forEach(i=>{i.destroy()}),this.capturedPendingBuffers.delete(t)),this.sessionCount-=1,this.sessionCount===0&&(he("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(i=>{i.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Nc=(...t)=>new Vo(...t)}),Ho,ye,Ce=U(()=>{Ho=class{constructor(t){Object.assign(this,t)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(t=>`${this[t]}`).join(";")),this.key}},ye=t=>new Ho(t)}),Kt,Gi,Oe,Re,ee,Ie,zs,Ft,vt,Q,ni,P,X,Pc,ia,qo,Lc,oe=U(()=>{se(),ne(),Kt=64,Gi=(t,e)=>{if(e===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(t)){case 10:return e>1?`vec${e}<f16>`:"f16";case 1:return e>1?`vec${e}<f32>`:"f32";case 6:return e>1?`vec${e}<i32>`:"i32";case 12:return e>1?`vec${e}<u32>`:"u32";case 7:if(e>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(e>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(e!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${t}`)}},Oe=(t,e=1)=>{let i=Gi(t,e);return typeof i=="string"?i:i[0]},Re=(t,e=1)=>{let i=Gi(t,e);return typeof i=="string"?i:i[1]},ee=(...t)=>{let e=[];return t.forEach(i=>{i.length!==0&&e.push({type:12,data:i},{type:12,data:M.computeStrides(i)})}),e},Ie=t=>t%4===0?4:t%2===0?2:1,zs=(t="f32",e,i="0")=>!e||e===1?`${t}(${i})`:`vec${e}<${t}>(${i})`,Ft=(t,e,i)=>t==="f32"?i:e===1?`f32(${i})`:`vec${e}<f32>(${i})`,vt=(t,e)=>e===4?`(${t}.x + ${t}.y + ${t}.z + ${t}.w)`:e===2?`(${t}.x + ${t}.y)`:e===3?`(${t}.x + ${t}.y + ${t}.z)`:t,Q=(t,e,i,r)=>t.startsWith("uniforms.")&&i>4?typeof e=="string"?r==="f16"?`${t}[(${e}) / 8][(${e}) % 8 / 4][(${e}) % 8 % 4]`:`${t}[(${e}) / 4][(${e}) % 4]`:r==="f16"?`${t}[${Math.floor(e/8)}][${Math.floor(e%8/4)}][${e%8%4}]`:`${t}[${Math.floor(e/4)}][${e%4}]`:i>1?`${t}[${e}]`:t,ni=(t,e,i,r,s)=>{let a=typeof i=="number",n=a?i:i.length,o=[...new Array(n).keys()],u=n<2?"u32":n<=4?`vec${n}<u32>`:`array<u32, ${n}>`,d=Gi(e,s),p=typeof d=="string"?d:d[1],h=typeof d=="string"?d:d[0],g={indices:u,value:p,storage:h,tensor:e},y=B=>typeof B=="string"?B:`${B}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},w=a?"uniforms.":"",S=`${w}${t}_shape`,$=`${w}${t}_strides`,b="";for(let B=0;B<n-1;B++)b+=`
    let dim${B} = current / ${Q($,B,n)};
    let rest${B} = current % ${Q($,B,n)};
    indices[${B}] = dim${B};
    current = rest${B};
    `;b+=`indices[${n-1}] = current;`;let T=n<2?"":`
  fn o2i_${t}(offset: u32) -> ${g.indices} {
    var indices: ${g.indices};
    var current = offset;
    ${b}
    return indices;
  }`,E=B=>(_.offsetToIndices=!0,n<2?B:`o2i_${t}(${B})`),C=[];if(n>=2)for(let B=n-1;B>=0;B--)C.push(`${Q($,B,n)} * (indices[${B}])`);let z=n<2?"":`
  fn i2o_${t}(indices: ${g.indices}) -> u32 {
    return ${C.join("+")};
  }`,A=B=>(_.indicesToOffset=!0,n<2?B:`i2o_${t}(${B})`),x=(...B)=>n===0?"0u":`${g.indices}(${B.map(y).join(",")})`,D=(B,G)=>n<2?`${B}`:`${Q(B,G,n)}`,L=(B,G,ie)=>n<2?`${B}=${ie};`:`${Q(B,G,n)}=${ie};`,F={},q=(B,G)=>{_.broadcastedIndicesToOffset=!0;let ie=`${G.name}broadcastedIndicesTo${t}Offset`;if(ie in F)return`${ie}(${B})`;let re=[];for(let Ee=n-1;Ee>=0;Ee--){let dt=G.indicesGet("outputIndices",Ee+G.rank-n);re.push(`${D($,Ee)} * (${dt} % ${D(S,Ee)})`)}return F[ie]=`fn ${ie}(outputIndices: ${G.type.indices}) -> u32 {
             return ${re.length>0?re.join("+"):"0u"};
           }`,`${ie}(${B})`},Z=(B,G)=>(()=>{if(g.storage===g.value)return`${t}[${B}]=${G};`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`${t}[${B}]=vec2<u32>(u32(${G}), select(0u, 0xFFFFFFFFu, ${G} < 0));`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`${t}[${B}]=vec2<u32>(u32(${G}), 0u);`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`${t}[${B}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${G}));`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),R=B=>(()=>{if(g.storage===g.value)return`${t}[${B}]`;if(g.storage==="vec2<u32>"&&g.value==="i32")return`i32(${t}[${B}].x)`;if(g.storage==="vec2<u32>"&&g.value==="u32")return`u32(${t}[${B}].x)`;if(g.storage==="u32"&&g.value==="vec4<bool>")return`vec4<bool>(bool(${t}[${B}] & 0xFFu), bool(${t}[${B}] & 0xFF00u), bool(${t}[${B}] & 0xFF0000u), bool(${t}[${B}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${g.storage} and value type ${g.value} yet`)})(),Y=n<2?"":`
  fn get_${t}ByIndices(indices: ${g.indices}) -> ${p} {
    return ${R(`i2o_${t}(indices)`)};
  }`,K=n<2?"":(()=>{let B=o.map(ie=>`d${ie}: u32`).join(", "),G=o.map(ie=>`d${ie}`).join(", ");return`
  fn get_${t}(${B}) -> ${p} {
    return get_${t}ByIndices(${x(G)});
  }`})(),te=(...B)=>{if(B.length!==n)throw new Error(`indices length must be ${n}`);let G=B.map(y).join(",");return n===0?R("0u"):n===1?R(G[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${t}(${G})`)},pe=B=>n<2?R(B):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${t}ByIndices(${B})`),W=n<2?"":`
  fn set_${t}ByIndices(indices: ${g.indices}, value: ${p}) {
    ${Z(`i2o_${t}(indices)`,"value")}
  }`,we=n<2?"":(()=>{let B=o.map(ie=>`d${ie}: u32`).join(", "),G=o.map(ie=>`d${ie}`).join(", ");return`
  fn set_${t}(${B}, value: ${p}) {
    set_${t}ByIndices(${x(G)}, value);
  }`})();return{impl:()=>{let B=[],G=!1;return _.offsetToIndices&&(B.push(T),G=!0),_.indicesToOffset&&(B.push(z),G=!0),_.broadcastedIndicesToOffset&&(Object.values(F).forEach(ie=>B.push(ie)),G=!0),_.set&&(B.push(we),G=!0),_.setByIndices&&(B.push(W),G=!0),_.get&&(B.push(K),G=!0),_.getByIndices&&(B.push(Y),G=!0),!a&&G&&B.unshift(`const ${S} = ${g.indices}(${i.join(",")});`,`const ${$} = ${g.indices}(${M.computeStrides(i).join(",")});`),B.join(`
`)},type:g,offsetToIndices:E,indicesToOffset:A,broadcastedIndicesToOffset:q,indices:x,indicesGet:D,indicesSet:L,set:(...B)=>{if(B.length!==n+1)throw new Error(`indices length must be ${n}`);let G=B[n];if(typeof G!="string")throw new Error("value must be string");let ie=B.slice(0,n).map(y).join(",");return n===0?Z("0u",G):n===1?Z(ie[0],G):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${t}(${ie}, ${G})`)},setByOffset:Z,setByIndices:(B,G)=>n<2?Z(B,G):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${t}ByIndices(${B}, ${G});`),get:te,getByOffset:R,getByIndices:pe,usage:r,name:t,strides:$,shape:S,rank:n}},P=(t,e,i,r=1)=>ni(t,e,i,"input",r),X=(t,e,i,r=1)=>ni(t,e,i,"output",r),Pc=(t,e,i)=>ni(t,e,i,"atomicOutput",1),ia=(t,e,i,r=1)=>ni(t,e,i,"internal",r),qo=class{constructor(t,e){this.normalizedDispatchGroup=t,this.limits=e,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(t){return`if (global_idx >= ${typeof t=="number"?`${t}u`:t}) { return; }`}mainStart(t=Kt){let e=typeof t=="number"?t:t[0],i=typeof t=="number"?1:t[1],r=typeof t=="number"?1:t[2];if(e>this.limits.maxComputeWorkgroupSizeX||i>this.limits.maxComputeWorkgroupSizeY||r>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${e}, ${i}, ${r}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(e*i*r>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${e}, ${i}, ${r}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let s=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,a=s?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,n=s?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${e*i*r}u + local_idx;`;return`@compute @workgroup_size(${e}, ${i}, ${r})
  fn main(${a}) {
    ${n}
  `}appendVariableUniforms(t){t.rank!==0&&(t.shape.startsWith("uniforms.")&&this.uniforms.push({name:t.shape.replace("uniforms.",""),type:"u32",length:t.rank}),t.strides.startsWith("uniforms.")&&this.uniforms.push({name:t.strides.replace("uniforms.",""),type:"u32",length:t.rank}))}declareVariable(t,e){if(t.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(t),this.appendVariableUniforms(t);let i=t.usage==="input"?"read":"read_write",r=t.usage==="atomicOutput"?"atomic<i32>":t.type.storage;return`@group(0) @binding(${e}) var<storage, ${i}> ${t.name}: array<${r}>;`}declareVariables(...t){return t.map(e=>this.declareVariable(e,this.variableIndex++)).join(`
`)}registerInternalVariable(t){if(t.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(t),this.appendVariableUniforms(t)}registerInternalVariables(...t){return t.forEach(e=>this.registerInternalVariable(e)),this}registerUniform(t,e,i=1){return this.uniforms.push({name:t,type:e,length:i}),this}registerUniforms(t){return this.uniforms=this.uniforms.concat(t),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let t=[];for(let{name:e,type:i,length:r}of this.uniforms)if(r&&r>4)i==="f16"?t.push(`@align(16) ${e}:array<mat2x4<${i}>, ${Math.ceil(r/8)}>`):t.push(`${e}:array<vec4<${i}>, ${Math.ceil(r/4)}>`);else{let s=r==null||r===1?i:`vec${r}<${i}>`;t.push(`${e}:${s}`)}return`
      struct Uniforms { ${t.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(t=>t.impl()).join(`
`)+this.internalVariables.map(t=>t.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let t=e=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(e)];return this.uniforms.map(e=>[t(e.type),e.length??1])}},Lc=(t,e)=>new qo(t,e)}),Fo,jr,jo,Ko,Zo,Yo,We,Bc,Gc,xt=U(()=>{se(),ne(),Ce(),oe(),Fo=(t,e)=>{if(!t||t.length!==1)throw new Error("Transpose requires 1 input.");if(e.length!==0&&e.length!==t[0].dims.length)throw new Error(`perm size ${e.length} does not match input rank ${t[0].dims.length}`)},jr=(t,e)=>e.length!==0?e:[...new Array(t).keys()].reverse(),jo=(t,e)=>M.sortBasedOnPerm(t,jr(t.length,e)),Ko=(t,e,i,r)=>{let s=`fn perm(i: ${r.type.indices}) -> ${i.type.indices} {
    var a: ${i.type.indices};`;for(let a=0;a<e;++a)s+=`a[${t[a]}]=i[${a}];`;return s+="return a;}"},Zo=(t,e)=>{let i=[],r=[];for(let s=0;s<t.length;++s)t[s]!==1&&i.push(t[s]),t[e[s]]!==1&&r.push(e[s]);return{newShape:i,newPerm:r}},Yo=(t,e)=>{let i=0;for(let r=0;r<t.length;++r)if(e[t[r]]!==1){if(t[r]<i)return!1;i=t[r]}return!0},We=(t,e)=>{let i=t.dataType,r=t.dims.length,s=jr(r,e),a=jo(t.dims,s),n=t.dims,o=a,u=r<2||Yo(s,t.dims),d;if(u)return d=_=>{let w=P("input",i,n,4),S=X("output",i,o,4);return`
  ${_.registerUniform("output_size","u32").declareVariables(w,S)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=M.size(a);return{outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:d};let{newShape:p,newPerm:h}=Zo(t.dims,s),g=M.areEqual(h,[2,3,1]),y=M.areEqual(h,[3,1,2]);if(p.length===2||g||y){n=g?[p[0],p[1]*p[2]]:y?[p[0]*p[1],p[2]]:p,o=[n[1],n[0]];let _=16;return d=w=>{let S=P("a",i,n.length),$=X("output",i,o.length);return`
  ${w.registerUniform("output_size","u32").declareVariables(S,$)}
  var<workgroup> tile : array<array<${$.type.value}, ${_+1}>, ${_}>;
  ${w.mainStart([_,_,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${_} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${_}u + local_id.x;
    let input_row = workgroup_id_x * ${_}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${S.getByIndices(`${S.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${_}u + local_id.x;
    let output_row = workgroup_id_y * ${_}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${$.setByIndices(`${$.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let w=M.size(a);return{outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(o[1]/_),y:Math.ceil(o[0]/_)},programUniforms:[{type:12,data:w},...ee(n,o)]}},getShaderSource:d}}return d=_=>{let w=P("a",i,n.length),S=X("output",i,o.length);return`
  ${_.registerUniform("output_size","u32").declareVariables(w,S)}

  ${Ko(s,r,w,S)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${S.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${S.setByOffset("global_idx",w.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${e}`,inputDependencies:["rank"]},getRunData:()=>{let _=M.size(a);return{outputs:[{dims:a,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...ee(n,o)]}},getShaderSource:d}},Bc=(t,e)=>{Fo(t.inputs,e.perm),t.compute(We(t.inputs[0],e.perm))},Gc=t=>ye({perm:t.perm})}),Xo,Qo,Jo,el,tl,il,rl,sl,al,nl,Fe,Uc,Wc,Vc,Hc,qc,Fc,jc,Kc,Zc,Yc,Cy=U(()=>{se(),ne(),oe(),ra(),xt(),Xo={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Qo={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Jo={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},el={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},tl=(t,e)=>{let i=[];for(let r=e-t;r<e;++r)i.push(r);return i},il=(t,e)=>{let i=[],r=t.length;for(let a=0;a<r;a++)e.indexOf(a)===-1&&i.push(t[a]);let s=e.map(a=>t[a]);return[i,s]},rl=(t,e)=>{let i=t.length+e.length,r=[],s=0;for(let a=0;a<i;a++)e.indexOf(a)===-1?r.push(t[s++]):r.push(1);return r},sl=(t,e)=>{for(let i=0;i<t.length;++i)if(t[t.length-i-1]!==e-1-i)return!1;return!0},al=(t,e)=>{let i=[];if(!sl(t,e)){for(let r=0;r<e;++r)t.indexOf(r)===-1&&i.push(r);t.forEach(r=>i.push(r))}return i},nl=(t,e,i,r,s,a,n)=>{let o=i[0].dims,u=M.size(a),d=M.size(n),p=P("_A",i[0].dataType,o),h=X("output",s,a),g=64;u===1&&(g=256);let y=`
          var<workgroup> aBestValues : array<f32, ${g}>;
       `,_=w=>`
        ${w.registerUniform("reduceSize","u32").declareVariables(p,h)}
        ${y}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${w.mainStart(g)}

          let outputIndex = global_idx / ${g};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Jo[r]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${g}) {
           let candidate = f32(${p.getByOffset("offset + k")});
           bestValue = ${Xo[r]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${g}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Qo[r]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${h.setByOffset("outputIndex",`${r==="mean"?`${h.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${h.type.storage}(${el[r]})`}`)};
         }
        }`;return{name:t,shaderCache:{hint:`${e};${g}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:a,dataType:s}],dispatchGroup:{x:u},programUniforms:[{type:12,data:d}]})}},Fe=(t,e,i,r)=>{let s=t.inputs.length===1?i:As(t.inputs,i),a=s.axes;a.length===0&&!s.noopWithEmptyAxes&&(a=t.inputs[0].dims.map((y,_)=>_));let n=M.normalizeAxes(a,t.inputs[0].dims.length),o=n,u=t.inputs[0],d=al(o,t.inputs[0].dims.length);d.length>0&&(u=t.compute(We(t.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=tl(o.length,u.dims.length));let[p,h]=il(u.dims,o),g=p;s.keepDims&&(g=rl(p,n)),t.compute(nl(e,s.cacheKey,[u],r,t.inputs[0].dataType,g,h),{inputs:[u]})},Uc=(t,e)=>{Fe(t,"ReduceMeanShared",e,"mean")},Wc=(t,e)=>{Fe(t,"ReduceL1Shared",e,"l1")},Vc=(t,e)=>{Fe(t,"ReduceL2Shared",e,"l2")},Hc=(t,e)=>{Fe(t,"ReduceLogSumExpShared",e,"logSumExp")},qc=(t,e)=>{Fe(t,"ReduceMaxShared",e,"max")},Fc=(t,e)=>{Fe(t,"ReduceMinShared",e,"min")},jc=(t,e)=>{Fe(t,"ReduceProdShared",e,"prod")},Kc=(t,e)=>{Fe(t,"ReduceSumShared",e,"sum")},Zc=(t,e)=>{Fe(t,"ReduceSumSquareShared",e,"sumSquare")},Yc=(t,e)=>{Fe(t,"ReduceLogSumShared",e,"logSum")}}),je,ol,er,As,Ke,ll,ul,dl,cl,pl,hl,fl,ml,gl,yl,Ze,Xc,Qc,Jc,ep,tp,ip,rp,sp,ap,np,ra=U(()=>{se(),ne(),Ce(),oe(),Cy(),je=t=>{if(!t||t.length===0||t.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(t.length===2&&t[1].dims.length!==1)throw new Error("Invalid axes input dims.")},ol=t=>["","",`var value = ${t.getByIndices("input_indices")};`,""],er=(t,e,i,r,s,a,n=!1,o=!1)=>{let u=[],d=i[0].dims,p=d.length,h=M.normalizeAxes(s,p),g=!o&&h.length===0;d.forEach((w,S)=>{g||h.indexOf(S)>=0?n&&u.push(1):u.push(w)});let y=u.length,_=M.size(u);return{name:t,shaderCache:e,getShaderSource:w=>{let S=[],$=P("_A",i[0].dataType,p),b=X("output",a,y),T=r($,b,h),E=T[2];for(let C=0,z=0;C<p;C++)g||h.indexOf(C)>=0?(n&&z++,E=`for(var j${C}: u32 = 0; j${C} < ${d[C]}; j${C}++) {
                  ${T[2].includes("last_index")?`let last_index = j${C};`:""}
                  ${$.indicesSet("input_indices",C,`j${C}`)}
                  ${E}
                }`):(S.push(`${$.indicesSet("input_indices",C,b.indicesGet("output_indices",z))};`),z++);return`

        ${w.registerUniform("output_size","u32").declareVariables($,b)}

        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${$.type.indices};
          let output_indices = ${b.offsetToIndices("global_idx")};

          ${S.join(`
`)}
          ${T[0]}       // init ops for reduce max/min
          ${T[1]}
          ${E}
          ${T[3]}
          ${T.length===4?b.setByOffset("global_idx","value"):T.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...ee(d,u)]})}},As=(t,e)=>{let i=[];return t[1].dims[0]>0&&t[1].getBigInt64Array().forEach(r=>i.push(Number(r))),ye({axes:i,keepDims:e.keepDims,noopWithEmptyAxes:e.noopWithEmptyAxes})},Ke=(t,e,i,r)=>{let s=t.inputs,a=s.length===1?i:As(s,i);t.compute(er(e,{hint:a.cacheKey,inputDependencies:["rank"]},[s[0]],a.noopWithEmptyAxes&&a.axes.length===0?ol:r,a.axes,s[0].dataType,a.keepDims,a.noopWithEmptyAxes),{inputs:[0]})},ll=(t,e)=>{je(t.inputs),Ke(t,"ReduceLogSum",e,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${i.getByIndices("input_indices")};`,"value = log(value);"])},ul=(t,e)=>{je(t.inputs),Ke(t,"ReduceL1",e,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += abs(${i.getByIndices("input_indices")});`,""])},dl=(t,e)=>{je(t.inputs),Ke(t,"ReduceL2",e,(i,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${i.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},cl=(t,e)=>{je(t.inputs),Ke(t,"ReduceLogSumExp",e,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += exp(${i.getByIndices("input_indices")});`,"value = log(value);"])},pl=(t,e)=>{je(t.inputs),Ke(t,"ReduceMax",e,(i,r,s)=>{let a=[];for(let n=0;n<i.rank;n++)(s.indexOf(n)>=0||s.length===0)&&a.push(i.indicesSet("input_indices",n,0));return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};`,`value = max(value, ${i.getByIndices("input_indices")});`,""]})},hl=(t,e)=>{je(t.inputs),Ke(t,"ReduceMean",e,(i,r,s)=>{let a=1;for(let n=0;n<i.rank;n++)(s.indexOf(n)>=0||s.length===0)&&(a*=t.inputs[0].dims[n]);return["var sum = f32(0);","",`sum += f32(${i.getByIndices("input_indices")});`,`let value = ${r.type.value}(sum / ${a});`]})},fl=(t,e)=>{je(t.inputs),Ke(t,"ReduceMin",e,(i,r,s)=>{let a=[];for(let n=0;n<i.rank;n++)(s.indexOf(n)>=0||s.length===0)&&a.push(`input_indices[${n}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};`,`value = min(value, ${i.getByIndices("input_indices")});`,""]})},ml=(t,e)=>{je(t.inputs),Ke(t,"ReduceProd",e,(i,r)=>[`var value = ${r.type.storage}(1);`,"",`value *= ${i.getByIndices("input_indices")};`,""])},gl=(t,e)=>{je(t.inputs),Ke(t,"ReduceSum",e,(i,r)=>[`var value = ${r.type.storage}(0);`,"",`value += ${i.getByIndices("input_indices")};`,""])},yl=(t,e)=>{je(t.inputs),Ke(t,"ReduceSumSquare",e,(i,r)=>[`var t = ${r.type.value}(0); var value = ${r.type.value}(0);`,"",`t = ${i.getByIndices("input_indices")}; value += t * t;`,""])},Ze=(t,e,i)=>{if(e.length===0)return i;let r=1,s=1;for(let a=0;a<e.length;a++)e.indexOf(a)===-1?r*=t[a]:s*=t[a];return s<32&&r>1024},Xc=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?hl(t,e):Uc(t,e)},Qc=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?ul(t,e):Wc(t,e)},Jc=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?dl(t,e):Vc(t,e)},ep=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?cl(t,e):Hc(t,e)},tp=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?pl(t,e):qc(t,e)},ip=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?fl(t,e):Fc(t,e)},rp=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?ml(t,e):jc(t,e)},sp=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?gl(t,e):Kc(t,e)},ap=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?yl(t,e):Zc(t,e)},np=(t,e)=>{Ze(t.inputs[0].dims,e.axes,e.noopWithEmptyAxes)?ll(t,e):Yc(t,e)}}),Kr,op,lp,Ms,ky=U(()=>{se(),Ce(),ra(),Kr=t=>{if(!t||t.length===0||t.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(t[0].dataType!==1)throw new Error("Invalid input type.")},op=(t,e)=>{Kr(t.inputs);let i=(r,s,a)=>{let n=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&n.push(`input_indices[${o}] = 0;`);return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${e.selectLastIndex>0?"<=":"<"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",s.setByOffset("global_idx","best_index")]};t.compute(er("ArgMin",{hint:e.cacheKey,inputDependencies:["rank"]},[t.inputs[0]],i,[e.axis],7,e.keepDims),{inputs:[0]})},lp=(t,e)=>{Kr(t.inputs);let i=(r,s,a)=>{let n=[];for(let o=0;o<r.rank;o++)(a.indexOf(o)>=0||a.length===0)&&n.push(`input_indices[${o}] = 0;`);return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${r.getByIndices("input_indices")} ${e.selectLastIndex>0?">=":">"} value) {
         value = ${r.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",s.setByOffset("global_idx","best_index")]};t.compute(er("argMax",{hint:e.cacheKey,inputDependencies:["rank"]},[t.inputs[0]],i,[e.axis],7,e.keepDims),{inputs:[0]})},Ms=t=>ye(t)}),_l,Ui,wl,bl,$l,bi,vl,up,sa=U(()=>{se(),ne(),ta(),oe(),_l=(t,e)=>{let i=t[0],r=t[1],s=t[2],a=t[3],n=t[4],o=t[5];if(n&&o)throw new Error("Attention cannot have both past and attention_bias");if(i.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=i.dims[0],d=i.dims[1],p=i.dims[2];if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(r.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(r.dims[0]!==p)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(s.dims[0]!==r.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let h=s.dims[0]/3,g=h,y=g;if(e.qkvHiddenSizes.length>0){if(e.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let T of e.qkvHiddenSizes)if(T%e.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");h=e.qkvHiddenSizes[0],g=e.qkvHiddenSizes[1],y=e.qkvHiddenSizes[2]}let _=d;if(h!==g)throw new Error("qkv_hidden_sizes first element should be same as the second");if(s.dims[0]!==h+g+y)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let w=0;if(n){if(g!==y)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(n.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(n.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(n.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(n.dims[2]!==e.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(n.dims[4]!==g/e.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');e.pastPresentShareBuffer||(w=n.dims[3])}let S=_+w,$=-1,b=0;if(a)throw new Error("Mask not supported");if(n)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==e.numHeads||o.dims[2]!==d||o.dims[3]!==S)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:d,pastSequenceLength:w,kvSequenceLength:_,totalSequenceLength:S,maxSequenceLength:$,inputHiddenSize:p,hiddenSize:h,vHiddenSize:y,headSize:Math.floor(h/e.numHeads),vHeadSize:Math.floor(y/e.numHeads),numHeads:e.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:e.maskFilterValue,maskType:b,scale:e.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Ui=(t,e,i)=>e&&t?`
      let total_sequence_length_input = u32(${e.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${t==null?void 0:t.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${i?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,wl=(t,e,i,r,s,a,n,o)=>{let u=Ie(n?1:a),d=64,p=a/u;p<d&&(d=32);let h=Math.ceil(a/u/d),g=[{type:12,data:e},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:p},{type:12,data:h}],y=Oe(t.dataType,u),_=Re(1,u),w=["type"];n&&w.push("type"),o&&w.push("type");let S=$=>{let b=X("x",t.dataType,t.dims,u),T=[b],E=n?P("seq_lens",n.dataType,n.dims):void 0;E&&T.push(E);let C=o?P("total_sequence_length_input",o.dataType,o.dims):void 0;C&&T.push(C);let z=Re(t.dataType),A=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${$.registerUniforms(A).declareVariables(...T)}
  ${$.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Ui(E,C,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${n?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${_}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${_}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${_}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${_}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${b.type.value}(${z}(1.0) / ${z}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${b.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${n?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${b.type.value}(${z}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${y};${u}`,inputDependencies:w},getShaderSource:S,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:s,z:e*i},programUniforms:g})}},bl=(t,e,i,r,s,a,n,o,u)=>{let d=n+a.kvSequenceLength,p=[a.batchSize,a.numHeads,a.sequenceLength,d],h=t>1&&r,g=a.kvNumHeads?a.kvNumHeads:a.numHeads,y=h?[a.batchSize,g,d,a.headSize]:void 0,_=a.nReps?a.nReps:1,w=a.scale===0?1/Math.sqrt(a.headSize):a.scale,S=Ie(a.headSize),$=a.headSize/S,b=12,T={x:Math.ceil(d/b),y:Math.ceil(a.sequenceLength/b),z:a.batchSize*a.numHeads},E=[{type:12,data:a.sequenceLength},{type:12,data:$},{type:12,data:d},{type:12,data:a.numHeads},{type:12,data:a.headSize},{type:1,data:w},{type:12,data:n},{type:12,data:a.kvSequenceLength},{type:12,data:_}],C=h&&r&&M.size(r.dims)>0,z=["type","type"];C&&z.push("type"),s&&z.push("type"),o&&z.push("type"),u&&z.push("type");let A=[{dims:p,dataType:e.dataType,gpuDataType:0}];h&&A.push({dims:y,dataType:e.dataType,gpuDataType:0});let x=D=>{let L=P("q",e.dataType,e.dims,S),F=P("key",i.dataType,i.dims,S),q=[L,F];if(C){let W=P("past_key",r.dataType,r.dims,S);q.push(W)}s&&q.push(P("attention_bias",s.dataType,s.dims));let Z=o?P("seq_lens",o.dataType,o.dims):void 0;Z&&q.push(Z);let R=u?P("total_sequence_length_input",u.dataType,u.dims):void 0;R&&q.push(R);let Y=X("output",e.dataType,p),K=[Y];h&&K.push(X("present_key",e.dataType,y,S));let te=Re(1,S),pe=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;

  var<workgroup> tileQ: array<${L.type.storage}, ${b*b}>;
  var<workgroup> tileK: array<${L.type.storage}, ${b*b}>;
  ${D.registerUniforms(pe).declareVariables(...q,...K)}
  ${D.mainStart([b,b,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Ui(Z,R,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${C&&h?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${h?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${te}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${C&&h?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${h?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${te}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(S){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${S}`)}})()};
        output[outputIdx] = ${Y.type.value} (sum * uniforms.alpha) + ${s?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${S};${s!==void 0};${r!==void 0};${t}`,inputDependencies:z},getRunData:()=>({outputs:A,dispatchGroup:T,programUniforms:E}),getShaderSource:x}},$l=(t,e,i,r,s,a,n=void 0,o=void 0)=>{let u=a+s.kvSequenceLength,d=s.nReps?s.nReps:1,p=s.vHiddenSize*d,h=t>1&&r,g=s.kvNumHeads?s.kvNumHeads:s.numHeads,y=h?[s.batchSize,g,u,s.headSize]:void 0,_=[s.batchSize,s.sequenceLength,p],w=12,S={x:Math.ceil(s.vHeadSize/w),y:Math.ceil(s.sequenceLength/w),z:s.batchSize*s.numHeads},$=[{type:12,data:s.sequenceLength},{type:12,data:u},{type:12,data:s.vHeadSize},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:12,data:p},{type:12,data:a},{type:12,data:s.kvSequenceLength},{type:12,data:d}],b=h&&r&&M.size(r.dims)>0,T=["type","type"];b&&T.push("type"),n&&T.push("type"),o&&T.push("type");let E=[{dims:_,dataType:e.dataType,gpuDataType:0}];h&&E.push({dims:y,dataType:e.dataType,gpuDataType:0});let C=z=>{let A=P("probs",e.dataType,e.dims),x=P("v",i.dataType,i.dims),D=[A,x];b&&D.push(P("past_value",r.dataType,r.dims));let L=n?P("seq_lens",n.dataType,n.dims):void 0;n&&D.push(L);let F=o?P("total_sequence_length_input",o.dataType,o.dims):void 0;o&&D.push(F);let q=[X("output",e.dataType,_)];h&&q.push(X("present_value",e.dataType,y));let Z=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;
  var<workgroup> tileQ: array<${A.type.value}, ${w*w}>;
  var<workgroup> tileV: array<${A.type.value}, ${w*w}>;
  ${z.registerUniforms(Z).declareVariables(...D,...q)}
  ${z.mainStart([w,w,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Ui(L,F,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${b&&h?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${h?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${A.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${b&&h?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${h?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${r!==void 0};${t}`,inputDependencies:T},getRunData:()=>({outputs:E,dispatchGroup:S,programUniforms:$}),getShaderSource:C}},bi=(t,e,i,r,s,a,n,o,u,d,p=void 0,h=void 0)=>{let g=Math.min(t.outputCount,1+(n?1:0)+(o?1:0)),y=g>1?d.pastSequenceLength:0,_=y+d.kvSequenceLength,w=u&&M.size(u.dims)>0?u:void 0,S=[e,i];g>1&&n&&M.size(n.dims)>0&&S.push(n),w&&S.push(w),p&&S.push(p),h&&S.push(h);let $=t.compute(bl(g,e,i,n,w,d,y,p,h),{inputs:S,outputs:g>1?[-1,1]:[-1]})[0];t.compute(wl($,d.batchSize,d.numHeads,y,d.sequenceLength,_,p,h),{inputs:p&&h?[$,p,h]:[$],outputs:[]});let b=[$,r];g>1&&o&&M.size(o.dims)>0&&b.push(o),p&&b.push(p),h&&b.push(h),t.compute($l(g,$,r,o,d,y,p,h),{inputs:b,outputs:g>1?[0,2]:[0]})},vl=(t,e)=>{let i=[e.batchSize,e.numHeads,e.sequenceLength,e.headSize],r=e.sequenceLength,s=e.inputHiddenSize,a=e.headSize,n=12,o={x:Math.ceil(e.headSize/n),y:Math.ceil(e.sequenceLength/n),z:e.batchSize*e.numHeads},u=[t.inputs[0],t.inputs[1],t.inputs[2]],d=[{type:12,data:r},{type:12,data:s},{type:12,data:a},{type:12,data:e.numHeads},{type:12,data:e.headSize},{type:12,data:e.hiddenSize},{type:12,data:e.hiddenSize+e.hiddenSize+e.vHiddenSize}],p=h=>{let g=X("output_q",u[0].dataType,i),y=X("output_k",u[0].dataType,i),_=X("output_v",u[0].dataType,i),w=P("input",u[0].dataType,u[0].dims),S=P("weight",u[1].dataType,u[1].dims),$=P("bias",u[2].dataType,u[2].dims),b=w.type.storage,T=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${n}u;
  var<workgroup> tileInput: array<${b}, ${n*n}>;
  var<workgroup> tileWeightQ: array<${b}, ${n*n}>;
  var<workgroup> tileWeightK: array<${b}, ${n*n}>;
  var<workgroup> tileWeightV: array<${b}, ${n*n}>;
  ${h.registerUniforms(T).declareVariables(w,S,$,g,y,_)}
  ${h.mainStart([n,n,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${b}(0);
    var valueK = ${b}(0);
    var valueV = ${b}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return t.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:i,dataType:t.inputs[0].dataType,gpuDataType:0},{dims:i,dataType:t.inputs[0].dataType,gpuDataType:0},{dims:i,dataType:t.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:p},{inputs:u,outputs:[-1,-1,-1]})},up=(t,e)=>{let i=_l(t.inputs,e),[r,s,a]=vl(t,i);return bi(t,r,s,a,t.inputs[4],void 0,void 0,void 0,t.inputs[5],i)}}),xl,Sl,Tl,dp,Oy=U(()=>{He(),se(),ne(),Ce(),oe(),xl=(t,e)=>{if(!t||t.length!==5)throw new Error("BatchNormalization requires 5 inputs");let i=(r,s,a)=>{let n=s.length;if(n!==r.length)throw new Error(`${a}: num dimensions != ${n}`);s.forEach((o,u)=>{if(o!==r[u])throw new Error(`${a}: dim[${u}] do not match`)})};if(t[0].dims.length>1){let r=e.format==="NHWC"?e.spatial?t[0].dims.slice(-1):t[0].dims.slice(-1).concat(t[0].dims.slice(1,t[0].dims.length-1)):t[0].dims.slice(1,e.spatial?2:void 0);i(t[1].dims,r,"Invalid input scale"),i(t[2].dims,r,"Invalid input B"),i(t[3].dims,r,"Invalid input mean"),i(t[4].dims,r,"Invalid input var")}else i(t[1].dims,[1],"Invalid input scale"),i(t[2].dims,[1],"Invalid input B"),i(t[3].dims,[1],"Invalid input mean"),i(t[4].dims,[1],"Invalid input var")},Sl=(t,e)=>{let{epsilon:i,spatial:r,format:s}=e,a=t[0].dims,n=r?Ie(a[a.length-1]):1,o=s==="NHWC"&&a.length>1?n:1,u=M.size(a)/n,d=r,p=d?a.length:a,h=P("x",t[0].dataType,t[0].dims,n),g=P("scale",t[1].dataType,t[1].dims,o),y=P("bias",t[2].dataType,t[2].dims,o),_=P("inputMean",t[3].dataType,t[3].dims,o),w=P("inputVar",t[4].dataType,t[4].dims,o),S=X("y",t[0].dataType,p,n),$=()=>{let T="";if(r)T=`let cOffset = ${a.length===1?"0u":s==="NHWC"?`outputIndices[${a.length-1}] / ${n}`:"outputIndices[1]"};`;else if(s==="NCHW")T=`
            ${S.indicesSet("outputIndices","0","0")}
            let cOffset = ${S.indicesToOffset("outputIndices")};`;else{T=`var cIndices = ${g.type.indices}(0);
                       cIndices[0] = outputIndices[${a.length-1}];`;for(let E=1;E<g.rank;E++)T+=`cIndices[${E}] = outputIndices[${E}];`;T+=`let cOffset = ${g.indicesToOffset("cIndices")};`}return T},b=T=>`
  const epsilon = ${i};
  ${T.registerUniform("outputSize","u32").declareVariables(h,g,y,_,w,S)}
  ${T.mainStart()}
  ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${S.offsetToIndices(`global_idx * ${n}`)};
    ${$()}
    let scale = ${g.getByOffset("cOffset")};
    let bias = ${y.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${w.getByOffset("cOffset")};
    let x = ${h.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${S.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${e.epsilon}_${e.format}_${r}_${n}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:b,getRunData:()=>({outputs:[{dims:t[0].dims,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d?[{type:12,data:u},...ee(a)]:[{type:12,data:u}]})}},Tl=t=>ye(t),dp=(t,e)=>{let{inputs:i,outputCount:r}=t,s=Tl({...e,outputCount:r});if(Te.webgpu.validateInputContent&&xl(i,s),e.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");t.compute(Sl(i,s))}}),El,Il,cp,zy=U(()=>{ne(),oe(),El=t=>{if(t[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(t[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(t[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(t[0].dims[2]!==t[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Il=t=>{let e=t[0].dims,i=t[0].dims[2],r=M.size(e)/4,s=t[0].dataType,a=P("input",s,e,4),n=P("bias",s,[i],4),o=P("residual",s,e,4),u=X("output",s,e,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:e,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)}}),getShaderSource:d=>`
  const channels = ${i}u / 4;
  ${d.declareVariables(a,n,o,u)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(r)}
    let value = ${a.getByOffset("global_idx")}
      + ${n.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},cp=t=>{El(t.inputs),t.compute(Il(t.inputs))}}),Cl,ge,pp,hp,fp,mp,gp,yp,_p,wp,bp,kl,$p,vp,xp,Sp,mi,Tp,Zi,Ep,Ip,Cp,kp,Op,zp,Ap,Mp,Rp,Dp,Np,Pp,Lp,Bp,Gp,Up,Zr,Wp,Rs,Ds,Vp,Hp,qp,Ol,zl,Fp,aa=U(()=>{se(),ne(),Ce(),oe(),Cl=(t,e,i,r,s,a,n)=>{let o=Math.ceil(e/4),u="";typeof s=="string"?u=`${s}(a)`:u=s("a");let d=P("inputData",i,[o],4),p=X("outputData",r,[o],4),h=[{name:"vec_size",type:"u32"}];return n&&h.push(...n),`
      ${t.registerUniforms(h).declareVariables(d,p)}

  ${a??""}

  ${t.mainStart()}
    ${t.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${p.setByOffset("global_idx",u)}
  }`},ge=(t,e,i,r,s,a=t.dataType,n,o)=>{let u=[{type:12,data:Math.ceil(M.size(t.dims)/4)}];return n&&u.push(...n),{name:e,shaderCache:{hint:s,inputDependencies:["type"]},getShaderSource:d=>Cl(d,M.size(t.dims),t.dataType,a,i,r,o),getRunData:d=>({outputs:[{dims:t.dims,dataType:a}],dispatchGroup:{x:Math.ceil(M.size(d[0].dims)/64/4)},programUniforms:u})}},pp=t=>{t.compute(ge(t.inputs[0],"Abs","abs"))},hp=t=>{t.compute(ge(t.inputs[0],"Acos","acos"))},fp=t=>{t.compute(ge(t.inputs[0],"Acosh","acosh"))},mp=t=>{t.compute(ge(t.inputs[0],"Asin","asin"))},gp=t=>{t.compute(ge(t.inputs[0],"Asinh","asinh"))},yp=t=>{t.compute(ge(t.inputs[0],"Atan","atan"))},_p=t=>{t.compute(ge(t.inputs[0],"Atanh","atanh"))},wp=t=>ye(t),bp=(t,e)=>{let i;switch(e.to){case 10:i="vec4<f16>";break;case 1:i="vec4<f32>";break;case 12:i="vec4<u32>";break;case 6:i="vec4<i32>";break;case 9:i="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${e.to}`)}t.compute(ge(t.inputs[0],"Cast",i,void 0,e.cacheKey,e.to))},kl=t=>{let e,i,r=t.length>=2&&t[1].data!==0,s=t.length>=3&&t[2].data!==0;switch(t[0].dataType){case 1:e=r?t[1].getFloat32Array()[0]:-34028234663852886e22,i=s?t[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:e=r?t[1].getUint16Array()[0]:64511,i=s?t[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return ye({min:e,max:i})},$p=(t,e)=>{let i=e||kl(t.inputs),r=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"Clip",s=>`clamp(${s}, vec4<${r}>(uniforms.min), vec4<${r}>(uniforms.max))`,void 0,i.cacheKey,void 0,[{type:t.inputs[0].dataType,data:i.min},{type:t.inputs[0].dataType,data:i.max}],[{name:"min",type:r},{name:"max",type:r}]),{inputs:[0]})},vp=t=>{t.compute(ge(t.inputs[0],"Ceil","ceil"))},xp=t=>{t.compute(ge(t.inputs[0],"Cos","cos"))},Sp=t=>{t.compute(ge(t.inputs[0],"Cosh","cosh"))},mi=t=>ye(t),Tp=(t,e)=>{let i=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"Elu",r=>`elu_vf32(${r})`,`
  const elu_alpha_ = ${i}(${e.alpha});

  fn elu_f32(a: ${i}) -> ${i} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${i}>) -> vec4<${i}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,e.cacheKey))},Zi=(t="f32")=>`
const r0: ${t} = 0.3275911;
const r1: ${t} = 0.254829592;
const r2: ${t} = -0.284496736;
const r3: ${t} = 1.421413741;
const r4: ${t} = -1.453152027;
const r5: ${t} = 1.061405429;

fn erf_vf32(v: vec4<${t}>) -> vec4<${t}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,Ep=t=>{let e=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"Erf",i=>`erf_vf32(${i})`,Zi(e)))},Ip=t=>{t.compute(ge(t.inputs[0],"Exp","exp"))},Cp=t=>{t.compute(ge(t.inputs[0],"Floor","floor"))},kp=t=>{let e=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"Gelu",i=>`0.5 * ${i} * (1.0 + erf_vf32(${i} * 0.7071067811865475))`,Zi(e)))},Op=(t,e)=>{let i=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"LeakyRelu",r=>`select(leaky_relu_alpha_ * ${r}, ${r}, ${r} >= vec4<${i}>(0.0))`,`const leaky_relu_alpha_ = ${i}(${e.alpha});`,e.cacheKey))},zp=t=>{t.compute(ge(t.inputs[0],"Not",e=>`!${e}`))},Ap=t=>{t.compute(ge(t.inputs[0],"Neg",e=>`-${e}`))},Mp=t=>{t.compute(ge(t.inputs[0],"Reciprocal",e=>`1.0/${e}`))},Rp=t=>{let e=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"Relu",i=>`select(vec4<${e}>(0.0), ${i}, ${i} > vec4<${e}>(0.0))`))},Dp=t=>{t.compute(ge(t.inputs[0],"Sigmoid",e=>`(1.0 / (1.0 + exp(-${e})))`))},Np=t=>ye(t),Pp=(t,e)=>{let i=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"HardSigmoid",r=>`max(vec4<${i}>(0.0), min(vec4<${i}>(1.0), ${e.alpha} * ${r} + vec4<${i}>(${e.beta})))`,void 0,e.cacheKey))},Lp=t=>{t.compute(ge(t.inputs[0],"Sin","sin"))},Bp=t=>{t.compute(ge(t.inputs[0],"Sinh","sinh"))},Gp=t=>{t.compute(ge(t.inputs[0],"Sqrt","sqrt"))},Up=t=>{t.compute(ge(t.inputs[0],"Tan","tan"))},Zr=t=>`sign(${t}) * (1 - exp(-2 * abs(${t}))) / (1 + exp(-2 * abs(${t})))`,Wp=t=>{t.compute(ge(t.inputs[0],"Tanh",Zr))},Rs=(t="f32")=>`
const fast_gelu_a: ${t} = 0.5;
const fast_gelu_b: ${t} = 0.7978845608028654;
const fast_gelu_c: ${t} = 0.035677408136300125;

fn tanh_v(v: vec4<${t}>) -> vec4<${t}> {
  return ${Zr("v")};
}
`,Ds=t=>`(fast_gelu_a + fast_gelu_a * tanh_v(${t} * (fast_gelu_c * ${t} * ${t} + fast_gelu_b))) * ${t}`,Vp=t=>{let e=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"FastGelu",Ds,Rs(e),void 0,t.inputs[0].dataType))},Hp=(t,e)=>{let i=Re(t.inputs[0].dataType);return t.compute(ge(t.inputs[0],"ThresholdedRelu",r=>`select(vec4<${i}>(0.0), ${r}, ${r} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${i}>(${e.alpha});`,e.cacheKey)),0},qp=t=>{t.compute(ge(t.inputs[0],"Log","log"))},Ol=(t,e)=>`
const alpha = vec4<${t}>(${e});
const one = ${t}(1.0);
const zero = ${t}(0.0);

fn quick_gelu_impl(x: vec4<${t}>) -> vec4<${t}> {
  let v = x *alpha;
  var x1 : vec4<${t}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,zl=t=>`quick_gelu_impl(${t})`,Fp=(t,e)=>{let i=Re(t.inputs[0].dataType);t.compute(ge(t.inputs[0],"QuickGelu",zl,Ol(i,e.alpha),e.cacheKey,t.inputs[0].dataType))}}),Al,Ml,jp,Ay=U(()=>{ne(),oe(),aa(),Al=t=>{if(t[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(t[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(t[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(t[0].dims[2]!==t[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Ml=t=>{let e=t[0].dims.slice();e[2]=e[2]/2;let i=P("input",t[0].dataType,t[0].dims,4),r=P("bias",t[0].dataType,[t[0].dims[2]],4),s=X("output",t[0].dataType,e,4),a=M.size(e)/4,n=Oe(t[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:e,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${t[0].dims[2]/4/2}u;

  ${o.declareVariables(i,r,s)}

  ${Zi(n)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${s.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},jp=t=>{Al(t.inputs),t.compute(Ml(t.inputs))}}),Rl,Dl,Ye,Kp,Zp,Yp,Xp,Qp,Jp,eh,th,ih,rh,My=U(()=>{se(),ne(),oe(),Rl=(t,e,i,r,s,a,n,o,u,d,p,h)=>{let g,y;typeof o=="string"?g=y=(b,T)=>`${o}((${b}),(${T}))`:typeof o=="function"?g=y=o:(g=o.scalar,y=o.vector);let _=X("outputData",p,r.length,4),w=P("aData",u,e.length,4),S=P("bData",d,i.length,4),$;if(s)if(a){let b=M.size(e)===1,T=M.size(i)===1,E=e.length>0&&e[e.length-1]%4===0,C=i.length>0&&i[i.length-1]%4===0;b||T?$=_.setByOffset("global_idx",y(b?`${w.type.value}(${w.getByOffset("0")}.x)`:w.getByOffset("global_idx"),T?`${S.type.value}(${S.getByOffset("0")}.x)`:S.getByOffset("global_idx"))):$=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${w.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${S.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",y(n||E?w.getByOffset("offsetA / 4u"):`${w.type.value}(${w.getByOffset("offsetA / 4u")}[offsetA % 4u])`,n||C?S.getByOffset("offsetB / 4u"):`${S.type.value}(${S.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else $=_.setByOffset("global_idx",y(w.getByOffset("global_idx"),S.getByOffset("global_idx")));else{if(!a)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let b=(T,E,C="")=>{let z=`aData[indexA${E}][componentA${E}]`,A=`bData[indexB${E}][componentB${E}]`;return`
            let outputIndices${E} = ${_.offsetToIndices(`global_idx * 4u + ${E}u`)};
            let offsetA${E} = ${w.broadcastedIndicesToOffset(`outputIndices${E}`,_)};
            let offsetB${E} = ${S.broadcastedIndicesToOffset(`outputIndices${E}`,_)};
            let indexA${E} = offsetA${E} / 4u;
            let indexB${E} = offsetB${E} / 4u;
            let componentA${E} = offsetA${E} % 4u;
            let componentB${E} = offsetB${E} % 4u;
            ${T}[${E}] = ${C}(${g(z,A)});
          `};p===9?$=`
            var data = vec4<u32>(0);
            ${b("data",0,"u32")}
            ${b("data",1,"u32")}
            ${b("data",2,"u32")}
            ${b("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:$=`
            ${b("outputData[global_idx]",0)}
            ${b("outputData[global_idx]",1)}
            ${b("outputData[global_idx]",2)}
            ${b("outputData[global_idx]",3)}
          `}return`
        ${t.registerUniform("vec_size","u32").declareVariables(w,S,_)}

        ${h??""}

        ${t.mainStart()}
        ${t.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${$}
      }`},Dl=(t,e,i,r,s,a,n=i.dataType)=>{let o=i.dims.map(Number),u=r.dims.map(Number),d=!M.areEqual(o,u),p=o,h=M.size(o),g=!1,y=!1,_=[d];if(d){let w=jt.calcShape(o,u,!1);if(!w)throw new Error("Can't perform binary op on the given tensors");p=w.slice(),h=M.size(p);let S=M.size(o)===1,$=M.size(u)===1,b=o.length>0&&o[o.length-1]%4===0,T=u.length>0&&u[u.length-1]%4===0;_.push(S),_.push($),_.push(b),_.push(T);let E=1;for(let C=1;C<p.length;C++){let z=o[o.length-C],A=u[u.length-C];if(z===A)E*=z;else break}E%4===0?(y=!0,g=!0):(S||$||b||T)&&(g=!0)}else g=!0;return _.push(g),{name:t,shaderCache:{hint:e+_.map(w=>w.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:w=>Rl(w,o,u,p,g,d,y,s,i.dataType,r.dataType,n,a),getRunData:()=>({outputs:[{dims:p,dataType:n}],dispatchGroup:{x:Math.ceil(h/64/4)},programUniforms:[{type:12,data:Math.ceil(M.size(p)/4)},...ee(o,u,p)]})}},Ye=(t,e,i,r,s,a)=>{t.compute(Dl(e,s??"",t.inputs[0],t.inputs[1],i,r,a))},Kp=t=>{Ye(t,"Add",(e,i)=>`${e}+${i}`)},Zp=t=>{Ye(t,"Div",(e,i)=>`${e}/${i}`)},Yp=t=>{Ye(t,"Equal",{scalar:(e,i)=>`u32(${e}==${i})`,vector:(e,i)=>`vec4<u32>(${e}==${i})`},void 0,void 0,9)},Xp=t=>{Ye(t,"Mul",(e,i)=>`${e}*${i}`)},Qp=t=>{let e=P("input",t.inputs[0].dataType,t.inputs[0].dims).type.value;Ye(t,"Pow",{scalar:(i,r)=>`pow_custom(${i},${r})`,vector:(i,r)=>`pow_vector_custom(${i},${r})`},`
    fn pow_custom(a : ${e}, b : ${e}) -> ${e} {
      if (b == ${e}(0.0)) {
        return ${e}(1.0);
      } else if (a < ${e}(0.0) && f32(b) != floor(f32(b))) {
        return ${e}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${e}(1.0), round(f32(abs(b) % ${e}(2.0))) != 1.0) * ${e}(${e==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${e}>, b : vec4<${e}>) -> vec4<${e}> {
      // TODO: implement vectorized pow
      return vec4<${e}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Jp=t=>{Ye(t,"Sub",(e,i)=>`${e}-${i}`)},eh=t=>{Ye(t,"Greater",{scalar:(e,i)=>`u32(${e}>${i})`,vector:(e,i)=>`vec4<u32>(${e}>${i})`},void 0,void 0,9)},th=t=>{Ye(t,"Less",{scalar:(e,i)=>`u32(${e}<${i})`,vector:(e,i)=>`vec4<u32>(${e}<${i})`},void 0,void 0,9)},ih=t=>{Ye(t,"GreaterOrEqual",{scalar:(e,i)=>`u32(${e}>=${i})`,vector:(e,i)=>`vec4<u32>(${e}>=${i})`},void 0,void 0,9)},rh=t=>{Ye(t,"LessOrEqual",{scalar:(e,i)=>`u32(${e}<=${i})`,vector:(e,i)=>`vec4<u32>(${e}<=${i})`},void 0,void 0,9)}}),Nl,Pl,Ll,Bl,sh,ah,Ry=U(()=>{se(),ne(),Ce(),oe(),Nl=(t,e)=>{if(!t||t.length<1)throw new Error("too few inputs");let i=0,r=t[i],s=r.dataType,a=r.dims.length;t.forEach((n,o)=>{if(o!==i){if(n.dataType!==s)throw new Error("input tensors should be one type");if(n.dims.length!==a)throw new Error("input tensors should have the same shape");n.dims.forEach((u,d)=>{if(d!==e&&u!==r.dims[d])throw new Error("non concat dimensions must match")})}})},Pl=(t,e)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${t}u>(${e});
    for (var i: u32 = 0u; i < ${t}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${t}u;
  }`,Ll=(t,e)=>{let i=t.length,r=[];for(let s=0;s<i;++s){let a=e.setByOffset("global_idx",t[s].getByIndices("indices"));i===1?r.push(a):s===0?r.push(`if (inputIndex == ${s}u) { ${a} }`):s===i-1?r.push(`else { ${a} }`):r.push(`else if (inputIndex == ${s}) { ${a} }`)}return r.join(`
`)},Bl=(t,e,i,r)=>{let s=M.size(i),a=new Array(t.length),n=new Array(t.length),o=0,u=[],d=[],p=[{type:12,data:s}];for(let w=0;w<t.length;++w)o+=t[w].dims[e],a[w]=o,d.push(t[w].dims.length),n[w]=P(`input${w}`,r,d[w]),u.push("rank"),p.push({type:12,data:a[w]});for(let w=0;w<t.length;++w)p.push(...ee(t[w].dims));p.push(...ee(i));let h=X("output",r,i.length),g=h.indicesGet("indices",e),y=Array.from(Array(a.length).keys()).map(w=>`uniforms.sizeInConcatAxis${w}`).join(","),_=w=>`

  ${(()=>{w.registerUniform("outputSize","u32");for(let S=0;S<t.length;S++)w.registerUniform(`sizeInConcatAxis${S}`,"u32");return w.declareVariables(...n,h)})()}

  ${Pl(a.length,y)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${h.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${g});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${a.length}u>(${y});
      ${g} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Ll(n,h)}
  }`;return{name:"Concat",shaderCache:{hint:`${e}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:i,dataType:r}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:p}),getShaderSource:_}},sh=(t,e)=>{let i=t.inputs,r=i[0].dims,s=M.normalizeAxis(e.axis,r.length);Nl(i,s);let a=r.slice();a[s]=i.reduce((o,u)=>o+(u.dims.length>s?u.dims[s]:0),0);let n=i.filter(o=>M.size(o.dims)>0);t.compute(Bl(n,s,a,i[0].dataType),{inputs:n})},ah=t=>ye({axis:t.axis})}),Nt,Pt,Lt,na,Gt=U(()=>{se(),ne(),Nt=(t,e,i="f32")=>{switch(t.activation){case"Relu":return`value = max(value, ${e}(0.0));`;case"Sigmoid":return`value = (${e}(1.0) / (${e}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${e}(${i}(uniforms.clip_min)), ${e}(${i}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${e}(0.0), min(${e}(1.0), ${i}(uniforms.alpha) * value + ${i}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${i}(uniforms.alpha) * value, value, value >= ${e}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${t.activation}`)}},Pt=(t,e)=>{t.activation==="Clip"?e.push({type:1,data:t.clipMax},{type:1,data:t.clipMin}):t.activation==="HardSigmoid"?e.push({type:1,data:t.alpha},{type:1,data:t.beta}):t.activation==="LeakyRelu"&&e.push({type:1,data:t.alpha})},Lt=(t,e)=>{t.activation==="Clip"?e.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):t.activation==="HardSigmoid"?e.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):t.activation==="LeakyRelu"&&e.push({name:"alpha",type:"f32"})},na=t=>{let e=(t==null?void 0:t.activation)||"";if(e==="HardSigmoid"){let[i,r]=(t==null?void 0:t.activation_params)||[.2,.5];return{activation:e,alpha:i,beta:r}}else if(e==="Clip"){let[i,r]=(t==null?void 0:t.activation_params)||[zc,Ac];return{activation:e,clipMax:r,clipMin:i}}else if(e==="LeakyRelu"){let[i]=(t==null?void 0:t.activation_params)||[.01];return{activation:e,alpha:i}}return{activation:e}}}),Ae,nh,oa=U(()=>{Ae=(t,e)=>{switch(t){case 1:return e;case 2:return`vec2<${e}>`;case 3:return`vec3<${e}>`;case 4:return`vec4<${e}>`;default:throw new Error(`${t}-component is not supported.`)}},nh=t=>`
      ${t?"value = value + getBiasByOutputCoords(coords);":""}
      `}),oh,Dy=U(()=>{oh=t=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${t}.x), i32(${t}.y), i32(${t}.z), 1));
}
`}),yi,la,ua=U(()=>{se(),ne(),oe(),Gt(),yi=(t,e,i,r,s)=>{let a=r-i;return`
      ${Array.from({length:i}).map((n,o)=>`
      if (${Q(e.shape,o,e.rank)} != 1) {
        ${e.indicesSet(t,o,Q(s,o+a,r))}
      } else {
        ${e.indicesSet(t,o,0)}
      }`).join("")}
`},la=(t,e,i,r,s=!1,a)=>{let n=t[0].dims,o=t[1].dims,u=n[n.length-2],d=o[o.length-1],p=n[n.length-1],h=Ie(d),g=Ie(p),y=Ie(u),_=M.size(i)/h/y,w=t.length>2,S=r?r.slice(0,-2):i.slice(0,-2),$=[M.size(S),u,d],b=[{type:12,data:_},{type:12,data:u},{type:12,data:d},{type:12,data:p}];Pt(e,b),b.push(...ee(S,n,o)),w&&b.push(...ee(t[2].dims)),b.push(...ee($));let T=E=>{let C=ia("batch_dims",t[0].dataType,S.length),z=P("a",t[0].dataType,n.length,g),A=P("b",t[1].dataType,o.length,h),x=X("output",t[0].dataType,$.length,h),D=Oe(x.type.tensor),L=Nt(e,x.type.value,D),F=[z,A],q="";if(w){let Y=s?h:1;F.push(P("bias",t[2].dataType,t[2].dims.length,Y)),q=`${s?`value += bias[col / ${Y}];`:`value += ${x.type.value}(bias[row + i]);`}`}let Z=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Lt(e,Z);let R=()=>{let Y=`var a_data: ${z.type.value};`;for(let K=0;K<g;K++)Y+=`
              let b_data${K} = b[(b_offset + (k + ${K}) * uniforms.N + col) / ${h}];`;for(let K=0;K<y;K++){Y+=`a_data = a[(a_offset + (row + ${K}) * uniforms.K + k) / ${g}];`;for(let te=0;te<g;te++)Y+=`
            values[${K}] = fma(${A.type.value}(a_data${g===1?"":`[${te}]`}), b_data${te}, values[${K}]);
`}return Y};return`
  ${E.registerUniforms(Z).registerInternalVariables(C).declareVariables(...F,x)}
  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${h})) * ${h};
    var index1 = global_idx / (uniforms.N / ${h});
    let stride1 = uniforms.M / ${y};
    let row = (index1 % stride1) * ${y};
    let batch = index1 / stride1;

    ${i.length===2?"":`let batch_indices = ${C.offsetToIndices("batch")};`}

    var a_indices: ${z.type.indices};
    ${yi("a_indices",z,z.rank-2,C.rank,"batch_indices")}
    ${z.indicesSet("a_indices",z.rank-2,0)}
    ${z.indicesSet("a_indices",z.rank-1,0)}
    let a_offset = ${z.indicesToOffset("a_indices")};

    var b_indices: ${A.type.indices};
    ${yi("b_indices",A,A.rank-2,C.rank,"batch_indices")}
    ${A.indicesSet("b_indices",A.rank-2,0)}
    ${A.indicesSet("b_indices",A.rank-1,0)}
    let b_offset = ${A.indicesToOffset("b_indices")};
    var values: array<${x.type.value}, ${y}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${g}) {
      ${R()}
    }
    for (var i = 0u; i < ${y}u; i++) {
      var value = values[i];
      ${q}
      ${L}
      let cur_indices = ${x.type.indices}(batch, row + i, col);
      let offset = ${x.indicesToOffset("cur_indices")};
      ${x.setByOffset(`offset / ${h}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${e.activation};${h};${g};${y};${s}`,inputDependencies:w?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(i):i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:b}),getShaderSource:T}}}),Gl,Ul,Ns,Yr,Wl,Ps,Vl,tr,da=U(()=>{se(),ne(),oe(),Gt(),ua(),oa(),Gl=(t,e)=>t?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${e?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${e?", batchIndices":""});
        `,Ul=(t,e)=>t?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${e===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${e===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${e===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Ns=(t,e,i="f32",r,s=!1,a=32,n=!1,o=32)=>{let u=e[1]*t[1],d=e[0]*t[0],p=s?u:a,h=s?a:u,g=p/e[0],y=a/e[1];if(!((s&&g===4&&t[1]===4||!s&&(g===3||g===4))&&p%e[0]===0&&a%e[1]===0&&t[0]===4))throw new Error(`If transposeA ${s} is true, innerElementSize ${g} and workPerThread[1] ${t[1]} must be 4.
      Otherwise, innerElementSize ${g} must be 3 or 4.
  tileAWidth ${p} must be divisible by workgroupSize[0]${e[0]}. tileInner ${a} must be divisible by workgroupSize[1] ${e[1]}. colPerThread ${t[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${g}<${i}>, ${p/g}>, ${h}>;
var<workgroup> mm_Bsub: array<array<vec4<${i}>, ${d/t[0]}>, ${a}>;

const rowPerThread = ${t[1]};
const colPerThread = ${t[0]};
const innerElementSize = ${g};
const tileInner = ${a};

@compute @workgroup_size(${e[0]}, ${e[1]}, ${e[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${n?"0":"i32(globalId.z)"};
  ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${n?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${n?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${i}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${y};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Gl(s,r)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${r?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${g===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Ul(s,g)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Yr=(t,e)=>t?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${e?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${e?", batchIndices":""});
            `,Wl=t=>t?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Ps=(t,e,i="f32",r,s=!1,a=32,n=!1,o=32,u=!1)=>{let d=t[1]*e[1],p=t[0]*e[0],h=s?d:a,g=s?a:d;if(!(g%e[1]===0&&h%e[0]===0&&a%e[1]===0))throw new Error(`tileAHight ${g} must be divisible by workgroupSize[1]${e[1]}, tileAWidth ${h} must be divisible by workgroupSize[0]${e[0]}, tileInner ${a} must be divisible by workgroupSize[1]${e[1]}`);let y=g/e[1],_=h/e[0],w=a/e[1],S=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${p};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${g}; inputRow = inputRow + ${e[1]}) {
        for (var inputCol = localCol; inputCol < ${h}; inputCol = inputCol + ${e[0]}) {
          ${Yr(s,r)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${a}; inputRow = inputRow + ${e[1]}) {
            for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${e[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${r?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${i}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${e[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${s?`mm_Asub[k][localRow + innerRow * ${e[1]}];`:`mm_Asub[localRow + innerRow * ${e[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${e[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${e[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${y};
let tileColA = i32(localId.x) * ${_};
let tileRowB = i32(localId.y) * ${w};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Yr(s,r)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${w}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${r?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${i}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Wl(s)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${i}, ${h}>, ${g}>;
  var<workgroup> mm_Bsub : array<array<${i}, ${p}>, ${a}>;
  const rowPerThread = ${t[1]};
  const colPerThread = ${t[0]};
  const tileInner = ${a};

@compute @workgroup_size(${e[0]}, ${e[1]}, ${e[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${n?"0":"i32(globalId.z)"};
    ${r?`let batchIndices = ${r.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${n?`${Math.ceil(o/a)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${n?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${i}, colPerThread>, rowPerThread>;
    ${S}
  }
`},Vl=(t,e,i,r,s=!1)=>{let[a,n,o,u]=r,d=Oe(r[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Ae(t,d)} {
      var value = ${Ae(t,d)}(0.0);
      let col = colIn * ${t};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${n.type.indices};
        ${yi("aIndices",n,n.rank-2,a.rank,"batchIndices")}
        ${n.indicesSet("aIndices",n.rank-2,"u32(row)")}
        ${n.indicesSet("aIndices",n.rank-1,"u32(colIn)")}
        value = ${n.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${a.type.indices}) -> ${Ae(t,d)} {
      var value = ${Ae(t,d)}(0.0);
      let col = colIn * ${t};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${yi("bIndices",o,o.rank-2,a.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ae(t,d)}) {
      let col = colIn * ${t};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${e?`value = value + ${s?"bias[colIn]":`${Ae(t,d)}(bias[row])`};`:""}
        ${i}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},tr=(t,e,i,r,s=!1,a)=>{let n=t[0].dims,o=t[1].dims,u=n.slice(0,-2),d=o.slice(0,-2),p=r?r.slice(0,-2):i.slice(0,-2),h=M.size(p),g=n[n.length-2],y=n[n.length-1],_=o[o.length-1],w=y%4===0&&_%4===0,S=g<=8?[4,1,1]:[4,4,1],$=[8,8,1],b=[Math.ceil(_/$[0]/S[0]),Math.ceil(g/$[1]/S[1]),Math.ceil(h/$[2]/S[2])],T=w?4:1,E=[...u,g,y/T],C=E.length,z=[...d,y,_/T],A=z.length,x=[h,g,_/T],D=[{type:6,data:g},{type:6,data:_},{type:6,data:y}];Pt(e,D),D.push(...ee(p,E,z));let L=["rank","rank"],F=t.length>2;F&&(D.push(...ee(t[2].dims)),L.push("rank")),D.push(...ee(x));let q=Z=>{let R=p.length,Y=ia("batchDims",t[0].dataType,R,1),K=Oe(t[0].dataType),te=P("a",t[0].dataType,C,T),pe=P("b",t[1].dataType,A,T),W=X("result",t[0].dataType,x.length,T),we=[te,pe];if(F){let Ee=s?T:1;we.push(P("bias",t[2].dataType,t[2].dims.length,Ee))}let B=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Lt(e,B);let G=Oe(W.type.tensor),ie=Nt(e,W.type.value,G),re=Vl(T,F,ie,[Y,te,pe,W],s);return`
  ${Z.registerUniforms(B).registerInternalVariables(Y).declareVariables(...we,W)}
  ${re}
  ${w?Ns(S,$,K,Y):Ps(S,$,K,Y)}
                   `};return{name:"MatMul",shaderCache:{hint:`${S};${e.activation};${w};${s}`,inputDependencies:L},getRunData:()=>({outputs:[{dims:a?a(i):i,dataType:t[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:D}),getShaderSource:q}}}),Hl,lh,Ny=U(()=>{se(),ut(),oe(),Gt(),oa(),Dy(),da(),Hl=(t,e,i,r,s=!1,a,n=4,o=4,u=4,d="f32")=>{let p=D=>{switch(D){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},h=D=>{switch(D){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},g=t?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,y=t?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,_=t?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",w=t?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",S=t?"row":"col",$=t?"col":"row",b=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${t?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${S} / outWidth;
    let outCol = ${S} % outWidth;

    let WRow = ${$} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${$} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${$} % inChannels;
    var resData = ${Ae(n,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${w}) {
      ${g}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${p(n)}
    }
    return resData;`,T=t?e&&r?`
    let col = colIn * ${n};
    ${b}`:`
    let col = colIn * ${n};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${b}
    }
    return ${Ae(n,d)}(0.0);`:r&&i?`
    let col = colIn * ${n};
    ${b}`:`
    let col = colIn * ${n};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${b}
    }
    return ${Ae(n,d)}(0.0);`,E=t?r&&i?h(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${h(o)}
    }
    return ${Ae(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${h(o)}
    }
    return ${Ae(o,d)}(0.0);`,C=Ae(u,d),z=Ae(t?n:o,d),A=Ae(t?o:n,d),x=Nt(a,C,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${t?T:E}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${A} {
      ${t?E:T}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${C}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${t?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${y}
      ${nh(s)}
      ${x}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},lh=(t,e,i,r,s,a,n,o,u)=>{let d=e.format==="NHWC",p=d?t[0].dims[3]:t[0].dims[1],h=i[0],g=d?i[2]:i[3],y=d?i[1]:i[2],_=d?i[3]:i[1],w=d&&(p%4===0||p%3===0)&&_%4===0,S=d?_:g*y,$=d?g*y:_,b=[8,8,1],T=r<=8?[4,1,1]:[4,4,1],E=[Math.ceil(S/b[0]/T[0]),Math.ceil($/b[1]/T[1]),Math.ceil(h/b[2]/T[2])];he("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${E}`);let C=w?d&&p%4!==0?3:4:1,z=b[1]*T[1],A=b[0]*T[0],x=Math.max(b[0]*C,b[1]),D=r%z===0,L=s%A===0,F=a%x===0,q=w?[C,4,4]:[1,1,1],Z=[{type:6,data:r},{type:6,data:s},{type:6,data:a},{type:6,data:[e.pads[0],e.pads[1]]},{type:6,data:e.strides},{type:6,data:e.dilations}];Pt(e,Z),Z.push(...ee(t[0].dims,t[1].dims));let R=["rank","rank"];n&&(Z.push(...ee(t[2].dims)),R.push("rank")),Z.push(...ee(i));let Y=K=>{let te=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Lt(e,te);let pe=w?4:1,W=Oe(t[0].dataType),we=`
      fn setOutputAtIndex(flatIndex : i32, value : ${w?`vec4<${W}>`:W}) {
        result[flatIndex] = ${w?`vec4<${W}>`:W}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${w?`vec4<${W}>`:W}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${w?"/ 4":""}, value);
      }`,B=P("x",t[0].dataType,t[0].dims.length,C===3?1:C),G=P("w",t[1].dataType,t[1].dims.length,pe),ie=[B,G],re=X("result",t[0].dataType,i.length,pe);if(n){let Ee=P("bias",t[2].dataType,t[2].dims.length,pe);ie.push(Ee),we+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${w?`vec4<${W}>`:W} {
          return bias[coords.${d?"w":"y"}${w?"/ 4":""}];
        }`}return`
        ${oh("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${K.registerUniforms(te).declareVariables(...ie,re)}
        ${we}
        ${Hl(d,D,L,F,n,e,q[0],q[1],q[2],W)}
        ${w?Ns(T,b,W,void 0,!d,x):Ps(T,b,W,void 0,!d,x,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${e.cacheKey};${C};${w};${D};${L};${F};${z};${A};${x}`,inputDependencies:R},getRunData:()=>({outputs:[{dims:u?u(i):i,dataType:t[0].dataType}],dispatchGroup:{x:E[0],y:E[1],z:E[2]},programUniforms:Z}),getShaderSource:Y}}}),ql,Xr,oi,Fl,Qr,jl,uh,dh,Py=U(()=>{se(),ut(),ne(),oe(),Gt(),oa(),ql=t=>{let e=1;for(let i=0;i<t.length;i++)e*=t[i];return e},Xr=t=>typeof t=="number"?[t,t,t]:t,oi=(t,e)=>e<=1?t:t+(t-1)*(e-1),Fl=(t,e,i,r=1)=>{let s=oi(e,r);return Math.floor((t[0]*(i-1)-i+s)/2)},Qr=(t,e,i,r,s)=>{s==null&&(s=Fl(t,e[0],r[0]));let a=[0,0,0,i];for(let n=0;n<3;n++)t[n]+2*s>=e[n]&&(a[n]=Math.trunc((t[n]-e[n]+2*s)/r[n]+1));return a},jl=(t,e,i,r,s,a,n,o,u,d)=>{let p,h,g,y;if(t==="VALID"&&(t=0),typeof t=="number"){p={top:t,bottom:t,left:t,right:t,front:t,back:t};let _=Qr([e,i,r,1],[o,u,d],1,[s,a,n],t);h=_[0],g=_[1],y=_[2]}else if(Array.isArray(t)){if(!t.every((w,S,$)=>w===$[0]))throw Error(`Unsupported padding parameter: ${t}`);p={top:t[0],bottom:t[1],left:t[2],right:t[3],front:t[4],back:t[5]};let _=Qr([e,i,r,1],[o,u,d],1,[s,a,n],t[0]);h=_[0],g=_[1],y=_[2]}else if(t==="SAME_UPPER"){h=Math.ceil(e/s),g=Math.ceil(i/a),y=Math.ceil(r/n);let _=(h-1)*s+o-e,w=(g-1)*a+u-i,S=(y-1)*n+d-r,$=Math.floor(_/2),b=_-$,T=Math.floor(w/2),E=w-T,C=Math.floor(S/2),z=S-C;p={top:T,bottom:E,left:C,right:z,front:$,back:b}}else throw Error(`Unknown padding parameter: ${t}`);return{padInfo:p,outDepth:h,outHeight:g,outWidth:y}},uh=(t,e,i,r,s,a=!1,n="channelsLast")=>{let o,u,d,p,h;if(n==="channelsLast")[o,u,d,p,h]=t;else if(n==="channelsFirst")[o,h,u,d,p]=t;else throw new Error(`Unknown dataFormat ${n}`);let[g,,y,_,w]=e,[S,$,b]=Xr(i),[T,E,C]=Xr(r),z=oi(y,T),A=oi(_,E),x=oi(w,C),{padInfo:D,outDepth:L,outHeight:F,outWidth:q}=jl(s,u,d,p,S,$,b,z,A,x),Z=a?g*h:g,R=[0,0,0,0,0];return n==="channelsFirst"?R=[o,Z,L,F,q]:n==="channelsLast"&&(R=[o,L,F,q,Z]),{batchSize:o,dataFormat:n,inDepth:u,inHeight:d,inWidth:p,inChannels:h,outDepth:L,outHeight:F,outWidth:q,outChannels:Z,padInfo:D,strideDepth:S,strideHeight:$,strideWidth:b,filterDepth:y,filterHeight:_,filterWidth:w,effectiveFilterDepth:z,effectiveFilterHeight:A,effectiveFilterWidth:x,dilationDepth:T,dilationHeight:E,dilationWidth:C,inShape:t,outShape:R,filterShape:e}},dh=(t,e,i,r,s,a)=>{let n=a==="channelsLast";n?t[0].dims[3]:t[0].dims[1];let o=[64,1,1],u={x:i.map((S,$)=>$)},d=[Math.ceil(ql(u.x.map(S=>i[S]))/o[0]),1,1];he("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${d}`);let p=1,h=M.size(i),g=[{type:12,data:h},{type:12,data:r},{type:12,data:s},{type:12,data:e.strides},{type:12,data:e.dilations}];Pt(e,g),g.push(...ee(t[0].dims,t[1].dims));let y=["rank","rank"],_=t.length===3;_&&(g.push(...ee(t[2].dims)),y.push("rank")),g.push(...ee(i));let w=S=>{let $=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:r.length},{name:"pads",type:"u32",length:s.length},{name:"strides",type:"u32",length:e.strides.length},{name:"dilations",type:"u32",length:e.dilations.length}];Lt(e,$);let b=1,T=Oe(t[0].dataType),E=P("x",t[0].dataType,t[0].dims.length,p),C=P("W",t[1].dataType,t[1].dims.length,b),z=[E,C],A=X("result",t[0].dataType,i.length,b),x="";if(_){let F=P("bias",t[2].dataType,t[2].dims.length,b);z.push(F),x+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${T} {
          return bias[${n?Q("coords",4,5):Q("coords",1,5)}];
        }`}let D=Ae(p,T),L=Nt(e,D,T);return`
            ${x}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${E.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
          ${S.registerUniforms($).declareVariables(...z,A)}
          ${S.mainStart()}
          ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${A.offsetToIndices("global_idx")};
              let batch = ${Q("coords",0,E.rank)};
              let d2 = ${n?Q("coords",E.rank-1,E.rank):Q("coords",1,E.rank)};
              let xFRCCorner = vec3<u32>(${n?Q("coords",1,E.rank):Q("coords",2,E.rank)},
              ${n?Q("coords",2,E.rank):Q("coords",3,E.rank)},
              ${n?Q("coords",3,E.rank):Q("coords",4,E.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${n?Q("uniforms.x_shape",1,E.rank):Q("uniforms.x_shape",2,E.rank)};
              let xShapeZ = ${n?Q("uniforms.x_shape",2,E.rank):Q("uniforms.x_shape",3,E.rank)};
              let xShapeW = ${n?Q("uniforms.x_shape",3,E.rank):Q("uniforms.x_shape",4,E.rank)};
              let xShapeU = ${n?Q("uniforms.x_shape",4,E.rank):Q("uniforms.x_shape",1,E.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${n?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${n?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${n?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${n?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${_?"value = value + getBiasByOutputCoords(coords)":""};
              ${L}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${e.cacheKey};${n};${p};${_}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:d[0],y:d[1],z:d[2]},programUniforms:g}),getShaderSource:w}}}),ch,ph,Ly=U(()=>{se(),ne(),oe(),Gt(),ch=(t,e,i,r)=>{let s=t.length>2,a=s?"value += b[output_channel];":"",n=t[0].dims,o=t[1].dims,u=e.format==="NHWC",d=u?i[3]:i[1],p=d/e.group,h=u&&p>=4?Ie(d):1,g=M.size(i)/h,y=[{type:12,data:g},{type:12,data:e.dilations},{type:12,data:[e.strides[0],e.strides[1]]},{type:12,data:[e.pads[0],e.pads[1]]},{type:12,data:p}];Pt(e,y),y.push(...ee(n,[o[0],o[1],o[2],o[3]/h]));let _=s?["rank","rank","rank"]:["rank","rank"];y.push(...ee([i[0],i[1],i[2],i[3]/h]));let w=S=>{let $=X("output",t[0].dataType,i.length,h),b=Oe($.type.tensor),T=Nt(e,$.type.value,b),E=P("x",t[0].dataType,n.length),C=P("w",t[1].dataType,o.length,h),z=[E,C];s&&z.push(P("b",t[2].dataType,t[2].dims,h));let A=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:e.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Lt(e,A);let x=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${E.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${C.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${E.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${C.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${S.registerUniforms(A).declareVariables(...z,$)}

  ${S.mainStart()}
    ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${$.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${h} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${$.type.value} = ${$.type.value}(0);
    ${x}
    ${a}
    ${T}
    ${$.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${e.cacheKey}_${h}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r?r(i):i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:y}),getShaderSource:w}},ph=(t,e,i,r)=>{let s=t.length>2,a=Ie(i[3]),n=Ie(i[2]),o=M.size(i)/a/n,u=[t[0].dims[0],t[0].dims[1],t[0].dims[2],t[0].dims[3]/a],d=[t[1].dims[0],t[1].dims[1],t[1].dims[2],t[1].dims[3]/a],p=[i[0],i[1],i[2],i[3]/a],h=[{type:12,data:o},{type:6,data:[e.strides[0],e.strides[1]]},{type:6,data:[e.pads[0],e.pads[1]]}];Pt(e,h),h.push(...ee(u,d,p));let g=(n-1)*e.strides[1]+d[1],y=_=>{let w=X("output",t[0].dataType,p.length,a),S=Oe(w.type.tensor),$=Nt(e,w.type.value,S),b=P("x",t[0].dataType,u.length,a),T=P("w",t[1].dataType,d.length,a),E=[b,T];s&&E.push(P("b",t[2].dataType,t[2].dims,a));let C=s?"value += b[output_channel];":"",z=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Lt(e,z),`
  ${_.registerUniforms(z).declareVariables(...E,w)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${n}u;
    let col = (index1 % width1) * ${n}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${b.type.value}, ${g}>;
    var values: array<${w.type.value}, ${n}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${g}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${b.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${b.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${T.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${n}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${n}u; i++) {
      var value = values[i];
      ${C}
      ${$}
      ${w.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${e.cacheKey};${a};${n};${g};${d[0]};${d[1]}`,inputDependencies:s?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:r?r(i):i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:h}),getShaderSource:y}}}),Kl,Wi,Zl,Vi,Ls,Jr,Yl,Xl,Bs,By=U(()=>{ne(),Ny(),Py(),da(),Ly(),Gt(),ua(),xt(),Kl=(t,e,i,r,s,a)=>{let n=t[0],o=t.slice(a?1:2,a?3:4),u=o.length,d=e[0],p=e.slice(2).map((g,y)=>g+(g-1)*(i[y]-1)),h=o.map((g,y)=>g+r[y]+r[y+u]).map((g,y)=>Math.floor((g-p[y]+s[y])/s[y]));return h.splice(0,0,n),h.splice(a?3:1,0,d),h},Wi=[2,3,1,0],Zl=(t,e)=>{if(!t||t.length!==2&&t.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(t[0].dims.length>5)throw new Error("greater than 5D is not supported");if(t[0].dims.length!==t[1].dims.length)throw new Error("filter does not have same dimension as input");let i=t[0].dims[e.format==="NHWC"?t[0].dims.length-1:1],r=t[1].dims[1]*e.group;if(i!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(t.length===3&&(t[2].dims.length!==1||t[1].dims[0]!==t[2].dims[0]))throw new Error("invalid bias");let s=t[0].dims.length-2;if(e.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(e.strides.length!==s)throw new Error(`strides should be ${s}D`);if(e.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(e.kernelShape.length!==0&&e.kernelShape.length!==t[1].dims.length-2)throw new Error("invalid kernel shape")},Vi=(t,e)=>{let i=t.kernelShape.slice();i.length<e[1].dims.length-2&&i.push(...Array(e[1].dims.length-2-i.length).fill(0));for(let a=2;a<e[1].dims.length;++a)i[a-2]===0&&(i[a-2]=e[1].dims[a]);let r=t.pads.slice();Ji.adjustPadsBasedOnAutoPad(e[0].dims,t.strides,t.dilations,i,r,t.format==="NHWC",t.autoPad);let s=Object.assign({},t);return Object.assign(s,{kernelShape:i,pads:r}),s},Ls=t=>{let e=na(t),i=t.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][t.auto_pad],s=t.dilations,a=t.group,n=t.kernel_shape,o=t.pads,u=t.strides,d=t.w_is_const();return{autoPad:r,format:i,dilations:s,group:a,kernelShape:n,pads:o,strides:u,wIsConst:d,...e,cacheKey:`${t.format};${e.activation};`}},Jr=(t,e,i,r)=>{let s=i.format==="NHWC",a=Kl(e[0].dims,e[1].dims,i.dilations,i.pads,i.strides,s);if(i.group!==1){let z=[e[0]];if(s){let A=t.kernelCustomData.wT??t.compute(We(e[1],Wi),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!t.kernelCustomData.wT&&(t.kernelCustomData.wT=A),z.push(A)}else z.push(e[1]);e.length===3&&z.push(e[2]),!t.adapterInfo.isArchitecture("ampere")&&s&&e[1].dims[0]===i.group&&e[1].dims[1]===1&&i.dilations[0]===1&&i.dilations[1]===1?t.compute(ph(z,i,a,r),{inputs:z}):t.compute(ch(z,i,a,r),{inputs:z});return}let n=e.length===3,o=e[0].dims[s?1:2],u=e[0].dims[s?2:3],d=e[0].dims[s?3:1],p=e[1].dims[2],h=e[1].dims[3],g=a[s?1:2],y=a[s?2:3],_=a[s?3:1],w=s&&p===o&&h===u&&i.pads[0]===0&&i.pads[1]===0;if(w||p===1&&h===1&&i.dilations[0]===1&&i.dilations[1]===1&&i.strides[0]===1&&i.strides[1]===1&&i.pads[0]===0&&i.pads[1]===0){let z=a[0],A,x,D,L=[];if(s){let Z=t.kernelCustomData.wT??t.compute(We(e[1],Wi),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];if(i.wIsConst&&!t.kernelCustomData.wT&&(t.kernelCustomData.wT=Z),w){let R=o*u*d;A=e[0].reshape([1,z,R]),x=Z.reshape([1,R,_]),D=[1,z,_]}else A=e[0].reshape([z,o*u,d]),x=Z.reshape([1,d,_]),D=[z,g*y,_];L.push(A),L.push(x)}else A=e[0].reshape([z,d,o*u]),x=e[1].reshape([1,_,d]),D=[z,_,g*y],L.push(x),L.push(A);n&&L.push(e[2]);let F=D[2],q=L[0].dims[L[0].dims.length-1];F<8&&q<8?t.compute(la(L,i,a,D,s,r),{inputs:L}):t.compute(tr(L,i,a,D,s,r),{inputs:L});return}let S=!0,$=t.kernelCustomData.wT??t.compute(We(e[1],Wi),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!t.kernelCustomData.wT&&(t.kernelCustomData.wT=$);let b=[e[0],$];n&&b.push(e[2]);let T=s?g*y:_,E=s?_:g*y,C=p*h*d;t.compute(lh(b,i,a,T,E,C,n,S,r),{inputs:b})},Yl=(t,e)=>{let i=e.format==="NHWC",r=[t.inputs[0].reshape(i?[t.inputs[0].dims[0],1,t.inputs[0].dims[1],t.inputs[0].dims[2]]:[t.inputs[0].dims[0],t.inputs[0].dims[1],1,t.inputs[0].dims[2]]),t.inputs[1].reshape([t.inputs[1].dims[0],t.inputs[1].dims[1],1,t.inputs[1].dims[2]])];t.inputs.length===3&&r.push(t.inputs[2]);let s=[0,e.pads[0],0,e.pads[1]],a=[1].concat(e.strides),n=[1].concat(e.dilations),o=[1].concat(e.kernelShape),u=Vi({...e,pads:s,strides:a,dilations:n,kernelShape:o},r);Jr(t,r,u,d=>i?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},Xl=(t,e,i)=>{let r=i.format==="NHWC"?"channelsLast":"channelsFirst",s=Vi(i,e),a=i.autoPad==="NOTSET"?i.pads:i.autoPad,n=uh(e[0].dims,e[1].dims,i.strides,i.dilations,a,!1,r);t.compute(dh(e,s,n.outShape,[n.filterDepth,n.filterHeight,n.filterWidth],[n.padInfo.front,n.padInfo.top,n.padInfo.left],r))},Bs=(t,e)=>{if(Zl(t.inputs,e),t.inputs[0].dims.length===3)Yl(t,e);else if(t.inputs[0].dims.length===5)Xl(t,t.inputs,e);else{let i=Vi(e,t.inputs);Jr(t,t.inputs,i)}}}),hh,Gy=U(()=>{se(),ut(),ne(),oe(),hh=(t,e,i)=>{let r=t.length>2,s=e.outputShape,a=e.format==="NHWC",n=e.group,o=t[1].dims,u=o[2]/n,d=o[3],p=a?Ie(u):1,h=a&&d===1&&u>=4,g=h?Math.floor(u/4)*4:Math.floor(u/p)*p,y=u-g,_=a?Ie(d):1,w=a?d===1?p:_:1,S=M.size(s)/_,$=[Math.ceil(S/64),1,1];he("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${$}`);let b=["rank","rank"],T=[e.strides[0],e.strides[1]],E=[e.kernelShape[a?1:2],e.kernelShape[a?2:3]],C=[e.dilations[0],e.dilations[1]],z=[E[0]+(e.dilations[0]<=1?0:(e.kernelShape[a?1:2]-1)*(e.dilations[0]-1)),E[1]+(e.dilations[1]<=1?0:(e.kernelShape[a?2:3]-1)*(e.dilations[1]-1))],A=[z[0]-1-Math.floor((e.pads[0]+e.pads[2])/2),z[1]-1-Math.floor((e.pads[1]+e.pads[3])/2)],x=[{type:12,data:S},{type:12,data:T},{type:12,data:E},{type:12,data:C},{type:12,data:z},{type:6,data:A},{type:12,data:g},{type:12,data:u},{type:12,data:d},...ee(t[0].dims,t[1].dims)];r&&(x.push(...ee(t[2].dims)),b.push("rank")),x.push(...ee(s));let D=L=>{let F=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:T.length},{name:"filter_dims",type:"u32",length:E.length},{name:"dilations",type:"u32",length:E.length},{name:"effective_filter_dims",type:"u32",length:z.length},{name:"pads",type:"i32",length:A.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],q=Oe(t[0].dataType),Z=a?1:2,R=a?2:3,Y=a?3:1,K=P("W",t[1].dataType,t[1].dims.length,w),te=P("Dy",t[0].dataType,t[0].dims.length,p),pe=[te,K];r&&pe.push(P("bias",t[2].dataType,[s[Y]].length,_));let W=X("result",t[0].dataType,s.length,_),we=()=>{let ie="";if(h)p===4?ie+=`
        let xValue = ${te.getByOffset("x_offset")};
        let wValue = ${K.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:p===2?ie+=`
          dotProd = dotProd + dot(vec4<${q}>(${te.getByOffset("x_offset")}, ${te.getByOffset("x_offset + 1u")}), vec4<${q}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:p===1&&(ie+=`
          dotProd = dotProd + dot(vec4<${q}>(${te.getByOffset("x_offset")}, ${te.getByOffset("x_offset + 1u")}, ${te.getByOffset("x_offset + 2u")}, ${te.getByOffset("x_offset + 3u")}), vec4<${q}>(${K.getByOffset("w_offset")}, ${K.getByOffset("w_offset + 1u")}, ${K.getByOffset("w_offset + 2u")}, ${K.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(ie+=`
                  let xValue = ${a?te.getByOffset(`${te.indicesToOffset(`${te.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p}`):te.get("batch","inputChannel","idyR","idyC")};
        `,p===1)ie+=`
          let w_offset = ${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${K.getByOffset(`w_offset / ${w}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let re=0;re<p;re++)ie+=`
            let wValue${re} = ${K.getByOffset(`${K.indicesToOffset(`${K.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${re}, wOutChannel)`)} / ${w}`)};
            dotProd = dotProd + xValue[${re}] * wValue${re};`;return ie},B=()=>{if(y===0)return"";if(!h)throw new Error(`packInputAs4 ${h} is not true.`);let ie="";if(p===1){ie+="dotProd = dotProd";for(let re=0;re<y;re++)ie+=`
            + ${te.getByOffset(`x_offset + ${re}`)} * ${K.getByOffset(`w_offset + ${re}`)}`;ie+=";"}else if(p===2){if(y!==2)throw new Error(`Invalid inputChannelsRemainder ${y}.`);ie+=`
          let xValue = ${te.getByOffset("x_offset")};
          let wValue = ${K.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return ie},G=`
            let outputIndices = ${W.offsetToIndices(`global_idx * ${_}`)};
            let batch = ${W.indicesGet("outputIndices",0)};
            let d1 = ${W.indicesGet("outputIndices",Y)};
            let r = ${W.indicesGet("outputIndices",Z)};
            let c = ${W.indicesGet("outputIndices",R)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${W.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${q}(dyRCorner) + ${q}(wR)) / ${q}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${q}(uniforms.Dy_shape[${Z}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${q}(dyCCorner) + ${q}(wC)) / ${q}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${q}(uniforms.Dy_shape[${R}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${h?`
                var x_offset = ${te.indicesToOffset(`${te.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p};
                var w_offset = ${K.indicesToOffset(`${K.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${w};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${h?4:p}) {
                  ${we()}
                  inputChannel = inputChannel + ${h?4:p};
                }
                ${B()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${r?` + bias[d1 / ${_}]`:""};
            ${W.setByOffset("global_idx","value")};
          `;return`
    ${L.registerUniforms(F).declareVariables(...pe,W)}
      ${L.mainStart()}
      ${L.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${G}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${e.cacheKey};${p}${w}${_}${h}${y}`,inputDependencies:b},getRunData:()=>({dispatchGroup:{x:$[0],y:$[1],z:$[2]},outputs:[{dims:i?i(s):s,dataType:t[0].dataType}],programUniforms:x}),getShaderSource:D}}}),Ql,Jl,eu,es,fh,tu,ts,iu,mh,Uy=U(()=>{Gy(),Gt(),xt(),Ql=(t,e,i,r,s,a)=>(t-1)*e+i+(r-1)*s+1-a,Jl=(t,e,i,r,s)=>{let a=Math.floor(t/2);e==="SAME_UPPER"?(i[r]=a,i[s]=t-a):e==="SAME_LOWER"&&(i[r]=t-a,i[s]=a)},eu=(t,e,i,r,s,a,n,o,u,d)=>{let p=t.length-2,h=d.length===0;u.length<p&&u.push(...Array(p-u.length).fill(0));let g=t[0],y=e[o?3:1]*s;for(let _=0,w=t.length-p-(o?1:0);_<p;++_,++w){let S=t[w],$=h?S*n[_]:d[_],b=Ql(S,n[_],a[_],e[w],i[_],$);Jl(b,r,a,_,_+p),h&&d.push(n[_]*(S-1)+u[_]+(e[w]-1)*i[_]+1-a[_]-a[_+p])}d.splice(0,0,g),d.splice(o?3:1,0,y)},es=(t,e)=>{let i=t.kernelShape.slice();if(t.kernelShape.length===0||t.kernelShape.reduce((h,g)=>h*g,1)===0){i.length=0;for(let h=2;h<e[1].dims.length;++h)i.push(e[1].dims[h])}let r=t.format==="NHWC";i.splice(0,0,e[1].dims[0]),i.splice(r?3:1,0,e[1].dims[1]);let s=t.pads.slice(),a=t.outputShape.slice(),n=t.outputPadding.slice(),o=e[0].dims,u=t.dilations.slice();if(u.reduce((h,g)=>h+g,0)===0){let h=e[0].dims.length-2;u=new Array(h).fill(1)}let d=t.strides.slice();if(d.reduce((h,g)=>h+g,0)===0){let h=e[0].dims.length-2;d=new Array(h).fill(1)}eu(o,i,u,t.autoPad,t.group,s,d,r,n,a);let p=Object.assign({},t);return Object.assign(p,{kernelShape:i,pads:s,outputPadding:n,outputShape:a,dilations:u,strides:d}),p},fh=t=>{let e=na(t),i=t.format,r=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof t.autoPad>"u"?0:t.autoPad],s=t.dilations,a=t.group??1,n=t.kernelShape,o=t.pads,u=t.strides,d=t.wIsConst(),p=t.outputPadding,h=t.outputShape;return{autoPad:r,format:i,dilations:s,group:a,kernelShape:n,outputPadding:p,outputShape:h,pads:o,strides:u,wIsConst:d,...e,cacheKey:`${t.format};${e.activation};`}},tu=(t,e)=>{if(!t||t.length!==2&&t.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(t[0].dims.length!==4&&t[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(t[0].dims.length!==t[1].dims.length)throw new Error("filter does not have same dimension as input");let i=t[0].dims[e.format==="NHWC"?t[0].dims.length-1:1],r=t[1].dims[0];if(i!==r)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let s=t[1].dims[1]*e.group;if(t.length===3&&(t[2].dims.length!==1||t[2].dims[0]!==s))throw new Error("invalid bias");let a=t[0].dims.length-2;if(e.dilations.reduce((n,o)=>n+o,0)>0&&e.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(e.strides.reduce((n,o)=>n+o,0)>0&&e.strides.length!==a)throw new Error(`strides should be ${a}D`);if(e.pads.reduce((n,o)=>n+o,0)>0&&e.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(e.outputPadding.length!==a&&e.outputPadding.length!==0)throw new Error(`output_padding should be ${a}D`);if(e.kernelShape.reduce((n,o)=>n+o,0)>0&&e.kernelShape.length!==0&&e.kernelShape.length!==t[1].dims.length-2)throw new Error("invalid kernel shape");if(e.outputShape.length!==0&&e.outputShape.length!==t[0].dims.length-2)throw new Error("invalid output shape")},ts=(t,e,i,r)=>{let s=t.kernelCustomData.wT??t.compute(We(e[1],[2,3,0,1]),{inputs:[1],outputs:[i.wIsConst?-2:-1]})[0];i.wIsConst&&!t.kernelCustomData.wT&&(t.kernelCustomData.wT=s);let a=[e[0],s];e.length===3&&a.push(e[2]),t.compute(hh(a,i,r),{inputs:a})},iu=(t,e)=>{let i=e.format==="NHWC",r=[t.inputs[0].reshape(i?[t.inputs[0].dims[0],1,t.inputs[0].dims[1],t.inputs[0].dims[2]]:[t.inputs[0].dims[0],t.inputs[0].dims[1],1,t.inputs[0].dims[2]]),t.inputs[1].reshape([t.inputs[1].dims[0],t.inputs[1].dims[1],1,t.inputs[1].dims[2]])];t.inputs.length===3&&r.push(t.inputs[2]);let s=e.kernelShape;(s.length===0||s[0]===0)&&(s=[t.inputs[1].dims[2]]);let a=e.dilations;(a.length===0||a[0]===0)&&(a=[1]);let n=e.strides;(n.length===0||n[0]===0)&&(n=[1]);let o=e.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],n=[1].concat(n),a=[1].concat(a),s=[1].concat(s);let u=e.outputPadding;u=[0].concat(u);let d=es({...e,pads:o,strides:n,dilations:a,kernelShape:s,outputPadding:u},r);ts(t,r,d,p=>i?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},mh=(t,e)=>{if(tu(t.inputs,e),t.inputs[0].dims.length===3)iu(t,e);else{let i=es(e,t.inputs);ts(t,t.inputs,i)}}}),ru,gh,yh,Wy=U(()=>{se(),ne(),Ce(),oe(),ru=(t,e,i,r)=>{let s=M.size(e),a=e.length,n=P("input",t,a),o=X("output",t,a),u=i.dataType===6?i.getInt32Array()[0]:Number(i.getBigInt64Array()[0]),d=M.normalizeAxis(u,a),p=h=>{let g=` i32(${n.indicesGet("inputIndices","uniforms.axis")}) `,y=Q("uniforms.input_shape","uniforms.axis",a),_=r.reverse?g+(r.exclusive?" + 1":""):"0",w=r.reverse?y:g+(r.exclusive?"":" + 1");return`
                ${h.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(n,o)}
                ${h.mainStart()}
                  ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${w};
                  for (var i : i32 = first; i < last; i++) {
                    ${n.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${n.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:r.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:e,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},{type:12,data:d},...ee(e,e)]}),getShaderSource:p}},gh=(t,e)=>{let i=t.inputs[0].dims,r=t.inputs[0].dataType,s=t.inputs[1];t.compute(ru(r,i,s,e),{inputs:[0]})},yh=t=>{let e=t.exclusive===1,i=t.reverse===1;return ye({exclusive:e,reverse:i})}}),su,au,nu,_h,wh,Vy=U(()=>{se(),ne(),Ce(),oe(),su=t=>{if(!t||t.length!==1)throw new Error("DepthToSpace requires 1 input.");if(t[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},au=(t,e,i,r)=>{let s=[];s.push(`fn perm(i: ${r.type.indices}) -> ${i.type.indices} {
    var a: ${i.type.indices};`);for(let a=0;a<e;++a)s.push(i.indicesSet("a",t[a],`i[${a}]`));return s.push("return a;}"),s.join(`
`)},nu=(t,e)=>{let i,r,s,a,n,o,u=e.format==="NHWC",d=e.blocksize,p=e.mode==="DCR";u?([i,r,s,a]=t.dims,n=p?[i,r,s,d,d,a/d**2]:[i,r,s,a/d**2,d,d],o=p?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([i,r,s,a]=[t.dims[0],t.dims[2],t.dims[3],t.dims[1]],n=p?[i,d,d,a/d**2,r,s]:[i,a/d**2,d,d,r,s],o=p?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let h=t.reshape(n),g=h.dims.length,y=t.dataType,_=P("a",y,g),w=X("output",y,g),S=$=>`
  ${$.registerUniform("output_size","u32").declareVariables(_,w)}

  ${au(o,g,_,w)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${w.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${w.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${t.dims};${e.blocksize};${e.mode}`,inputDependencies:["rank"]},getRunData:$=>{let b=u?[i,r*d,s*d,a/d**2]:[i,a/d**2,r*d,s*d],T=M.size(b),E=h.dims,C=M.sortBasedOnPerm(E,o);return{outputs:[{dims:b,dataType:$[0].dataType}],dispatchGroup:{x:Math.ceil(T/64)},programUniforms:[{type:12,data:T},...ee(E,C)]}},getShaderSource:S}},_h=(t,e)=>{su(t.inputs),t.compute(nu(t.inputs[0],e))},wh=t=>ye({blocksize:t.blocksize,mode:t.mode,format:t.format})}),Hi,li,is,ou,lu,uu,du,rs,cu,bh,$h,Hy=U(()=>{se(),ne(),Ce(),oe(),Hi="[a-zA-Z]|\\.\\.\\.",li="("+Hi+")+",is="^"+li+"$",ou="("+li+",)*"+li,lu="^"+ou+"$",uu=class{constructor(t=-1){this.symbolToIndices=new Map,this.inputIndex=t}addSymbol(t,e){let i=this.symbolToIndices.get(t);i===void 0?i=[e]:i.push(e),this.symbolToIndices.set(t,i)}},du=class{constructor(t,e){var s;this.equation=e,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[i,r]=e.includes("->")?e.split("->",2):[e,""];if(!i.match(RegExp(lu)))throw new Error("Invalid LHS term");if(i.split(",").forEach((a,n)=>{let o=t[n].dims.slice();if(!a.match(RegExp(is)))throw new Error("Invalid LHS term");let u=this.processTerm(a,!0,o,n);this.lhs.push(u)}),r==="")r+=[...this.symbolToInfo.entries()].filter(([a,n])=>n.count===1||a==="...").map(([a])=>a).join("");else if(!r.match(RegExp(li)))throw new Error("Invalid RHS");(s=r.match(RegExp(Hi,"g")))==null||s.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let n=this.symbolToInfo.get(a);if(n===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(n.dimValue)}}),this.rhs=this.processTerm(r,!1,this.outputDims)}addSymbol(t,e,i){let r=this.symbolToInfo.get(t);if(r!==void 0){if(r.dimValue!==e&&r.count!==1)throw new Error("Dimension mismatch");r.count++,r.inputIndices.push(i)}else r={count:1,dimValue:e,inputIndices:[i]};this.symbolToInfo.set(t,r)}processTerm(t,e,i,r=-1){let s=i.length,a=!1,n=[],o=0;if(!t.match(RegExp(is))&&!e&&t!=="")throw new Error("Invalid LHS term");let u=t.match(RegExp(Hi,"g")),d=new uu(r);return u==null||u.forEach((p,h)=>{if(p==="..."){if(a)throw new Error("Only one ellipsis is allowed per input term");a=!0;let g=s-u.length+1;if(g<0)throw new Error("Ellipsis out of bounds");if(n=i.slice(o,o+g),this.hasEllipsis){if(this.ellipsisDims.length!==n.length||this.ellipsisDims.toString()!==n.toString())throw new Error("Ellipsis dimensions mismatch")}else if(e)this.hasEllipsis=!0,this.ellipsisDims=n;else throw new Error("Ellipsis must be specified in the LHS");for(let y=0;y<n.length;y++){let _=String.fromCharCode(48+y);d.addSymbol(_,h+y),this.addSymbol(_,i[o++],r)}}else d.addSymbol(p,h+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(p,i[o++],r)}),d}},rs=t=>t+"_max",cu=(t,e,i,r)=>{let s=t.map(d=>d.length).map((d,p)=>P(`input${p}`,e,d)),a=M.size(r),n=X("output",e,r.length),o=[...i.symbolToInfo.keys()].filter(d=>!i.rhs.symbolToIndices.has(d)),u=d=>{let p=[],h="var prod = 1.0;",g="var sum = 0.0;",y="sum += prod;",_=[],w=[],S=[],$=[],b=i.symbolToInfo.size===i.rhs.symbolToIndices.size;i.symbolToInfo.forEach((E,C)=>{var z;if(i.rhs.symbolToIndices.has(C)){let A=(z=i.rhs.symbolToIndices.get(C))==null?void 0:z[0];A!==void 0&&i.lhs.forEach((x,D)=>{if(E.inputIndices.includes(D)){let L=x.symbolToIndices.get(C);if(L===void 0)throw new Error("Invalid symbol error");L.forEach(F=>{p.push(`${s[D].indicesSet(`input${D}Indices`,F,n.indicesGet("outputIndices",A))}`)})}})}else i.lhs.forEach((A,x)=>{if(E.inputIndices.includes(x)){let D=A.symbolToIndices.get(C);if(D===void 0)throw new Error("Invalid symbol error");D.forEach(L=>{_.push(`${s[x].indicesSet(`input${x}Indices`,L,`${C}`)}`)}),$.push(`prod *= ${s[x].getByIndices(`input${x}Indices`)};`)}}),w.push(`for(var ${C}: u32 = 0; ${C} < uniforms.${rs(C)}; ${C}++) {`),S.push("}")});let T=b?[...p,`let sum = ${s.map((E,C)=>E.getByIndices(`input${C}Indices`)).join(" * ")};`]:[...p,g,...w,..._,h,...$,y,...S];return`
            ${d.registerUniforms(o.map(E=>({name:`${rs(E)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...s,n)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${n.offsetToIndices("global_idx")};
            ${s.map((E,C)=>`var input${C}Indices: ${s[C].type.indices};`).join(`
`)}
            ${T.join(`
`)};
            ${n.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:i.equation,inputDependencies:t.map(()=>"rank")},getRunData:()=>{let d=o.filter(h=>i.symbolToInfo.has(h)).map(h=>{var g;return{type:12,data:((g=i.symbolToInfo.get(h))==null?void 0:g.dimValue)||0}});d.push({type:12,data:a});let p=t.map((h,g)=>[...ee(h)]).reduce((h,g)=>h.concat(g),d);return p.push(...ee(r)),{outputs:[{dims:r,dataType:e}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:p}},getShaderSource:u}},bh=(t,e)=>{let i=new du(t.inputs,e.equation),r=i.outputDims,s=t.inputs.map((a,n)=>a.dims);t.compute(cu(s,t.inputs[0].dataType,i,r))},$h=t=>{let e=t.equation.replace(/\s+/g,"");return ye({equation:e})}}),pu,ss,hu,fu,vh,qy=U(()=>{se(),ne(),oe(),pu=t=>{if(!t||t.length!==2)throw new Error("Expand requires 2 input.");let e=t[0].dims,i=Array.from(t[1].getBigInt64Array(),Number),r=i.length<e.length?0:i.length-e.length,s=e.length<i.length?0:e.length-i.length;for(;r<i.length&&s<e.length;++r,++s)if(i[r]!==e[s]&&i[r]!==1&&e[s]!==1)throw new Error("Expand requires shape to be broadcastable to input")},ss=(t,e)=>{let i=t.length-e.length,r=[];for(let s=0;s<i;++s)r.push(t[s]);for(let s=0;s<e.length;++s)r.push(e[s]===1?t[s+i]:e[s]);return r},hu=(t,e)=>t.length>e.length?ss(t,e):ss(e,t),fu=t=>{let e=t[0].dims,i=Array.from(t[1].getBigInt64Array(),Number),r=hu(e,i),s=t[0].dataType,a=s===9||M.size(e)===1,n=s===9||e.length>0&&e[e.length-1]%4===0?4:1,o=a||r.length>0&&r[r.length-1]%4===0?4:1,u=Math.ceil(M.size(r)/o),d=h=>{let g=P("input",s,e.length,n),y=X("output",s,r.length,o),_;if(s===9){let w=(S,$,b="")=>`
          let outputIndices${$} = ${y.offsetToIndices(`outputOffset + ${$}u`)};
          let offset${$} = ${g.broadcastedIndicesToOffset(`outputIndices${$}`,y)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${S}[${$}] = ${b}(${g.getByOffset(`index${$}`)}[component${$}]);
        `;_=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${w("data",0,"u32")}
        ${w("data",1,"u32")}
        ${w("data",2,"u32")}
        ${w("data",3,"u32")}
        ${y.setByOffset("global_idx","data")}
      }`}else _=`
        let outputIndices = ${y.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${g.broadcastedIndicesToOffset("outputIndices",y)};
        let data = ${y.type.value}(${g.getByOffset(`inputOffset / ${n}`)});
        ${y.setByOffset("global_idx","data")}
      }`;return`
    ${h.registerUniform("vec_size","u32").declareVariables(g,y)}
    ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${_}`},p=[{type:12,data:u},...ee(e,r)];return{name:"Expand",shaderCache:{hint:`${r.length};${n}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:r,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p})}},vh=t=>{pu(t.inputs),t.compute(fu(t.inputs),{inputs:[0]})}}),mu,xh,Fy=U(()=>{se(),ne(),oe(),aa(),mu=t=>{let e=t[0].dataType,i=M.size(t[0].dims),r=M.size(t[1].dims),s=r%4===0,a=n=>{let o=P("x",e,[1],4),u=P("bias",e,[1],4),d=X("y",e,[1],4),p=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],h=y=>`
      let bias${y}_offset: u32 = (global_idx * 4 + ${y}) % uniforms.bias_size;
      let bias${y} = ${u.getByOffset(`bias${y}_offset / 4`)}[bias${y}_offset % 4];`,g=s?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${h(0)}${h(1)}${h(2)}${h(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${n.registerUniforms(p).declareVariables(o,u,d)}

    ${Rs(Re(e))}

    ${n.mainStart(Kt)}
      ${n.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${g}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",Ds("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${s}`,inputDependencies:["type","type"]},getShaderSource:a,getRunData:n=>({outputs:[{dims:n[0].dims,dataType:n[0].dataType}],programUniforms:[{type:12,data:Math.ceil(i/4)},{type:12,data:r}],dispatchGroup:{x:Math.ceil(i/Kt/4)}})}},xh=t=>{t.inputs.length<2||M.size(t.inputs[1].dims)===0?Vp(t):t.compute(mu(t.inputs))}}),gu,yu,Sh,Th,jy=U(()=>{se(),ne(),Ce(),oe(),gu=t=>{if(!t||t.length!==2)throw new Error("Gather requires 2 inputs.")},yu=(t,e)=>{let i=t[0].dims,r=t[1].dims,s=i.length,a=M.normalizeAxis(e.axis,s),n=i.slice(0);n.splice(a,1,...r);let o=i[a],u=t[0].dataType===9?4:1,d=Math.ceil(M.size(n)/u),p=[{type:12,data:d},{type:6,data:o},{type:12,data:a},...ee(t[0].dims,t[1].dims,n)],h=g=>{let y=P("data",t[0].dataType,t[0].dims.length,u),_=P("inputIndices",t[1].dataType,t[1].dims.length),w=X("output",t[0].dataType,n.length,u),S=b=>{let T=r.length,E=`var indicesIndices${b}  = ${_.type.indices}(0);`;for(let C=0;C<T;C++)E+=`${T>1?`indicesIndices${b}[${C}]`:`indicesIndices${b}`} = ${n.length>1?`outputIndices${b}[uniforms.axis + ${C}]`:`outputIndices${b}`};`;E+=`
          var idx${b} = ${_.getByIndices(`indicesIndices${b}`)};
          if (idx${b} < 0) {
            idx${b} = idx${b} + uniforms.axisDimLimit;
          }
          var dataIndices${b} : ${y.type.indices};
        `;for(let C=0,z=0;C<s;C++)C===a?(E+=`${s>1?`dataIndices${b}[${C}]`:`dataIndices${b}`} = u32(idx${b});`,z+=T):(E+=`${s>1?`dataIndices${b}[${C}]`:`dataIndices${b}`} = ${n.length>1?`outputIndices${b}[${z}]`:`outputIndices${b}`};`,z++);return E},$;if(t[0].dataType===9){let b=(T,E,C="")=>`
          let outputIndices${E} = ${w.offsetToIndices(`outputOffset + ${E}u`)};
          ${S(E)};
          let offset${E} = ${y.indicesToOffset(`dataIndices${E}`)};
          let index${E} = offset${E} / 4u;
          let component${E} = offset${E} % 4u;
          ${T}[${E}] = ${C}(${y.getByOffset(`index${E}`)}[component${E}]);
        `;$=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${b("value",0,"u32")}
        ${b("value",1,"u32")}
        ${b("value",2,"u32")}
        ${b("value",3,"u32")}
        ${w.setByOffset("global_idx","value")}
      `}else $=`
      let outputIndices = ${w.offsetToIndices("global_idx")};
      ${S("")};
      let value = ${y.getByIndices("dataIndices")};
      ${w.setByOffset("global_idx","value")};
      `;return`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(y,_,w)}
      ${g.mainStart()}
        ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${$}
      }`};return{name:"Gather",shaderCache:{hint:e.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:h}},Sh=t=>ye({axis:t.axis}),Th=(t,e)=>{let i=t.inputs;gu(i),t.compute(yu(t.inputs,e))}}),_u,Eh,Ih,Ky=U(()=>{se(),ne(),oe(),_u=(t,e,i,r,s,a,n,o,u)=>{let d=[{type:12,data:a},{type:12,data:r},{type:12,data:s},{type:12,data:i},{type:12,data:n},{type:12,data:o},{type:12,data:u}],p=[a];d.push(...ee(e.dims,p));let h=g=>{let y=P("indices_data",e.dataType,e.dims.length),_=X("input_slice_offsets_data",12,1,1),w=[y,_],S=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:s.length},{name:"sizes_from_slice_dims_data",type:"u32",length:i.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${g.registerUniforms(S).declareVariables(...w)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${s.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${i.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return t.compute({name:"computeSliceOffsets",shaderCache:{hint:`${s.length}_${i.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:p,dataType:t.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}),getShaderSource:h},{inputs:[e],outputs:[-1]})[0]},Eh=(t,e)=>{let i=t.inputs,r=i[0].dims,s=i[0].dataType,a=i[1].dims,n=a[a.length-1],o=M.sizeToDimension(a,a.length-1),u=M.sizeFromDimension(r,e.batchDims+n),d=M.sizeToDimension(r,e.batchDims),p=M.sizeFromDimension(r,e.batchDims),h=o/d,g=new Array(n),y=u;for(let E=0;E<n;++E)g[n-1-E]=y,y*=r[e.batchDims+n-1-E];let _=_u(t,i[1],g,e.batchDims,r,o,h,p,n),w=e.batchDims+n;if(w>r.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let S=a.slice(0,-1).concat(r.slice(w)),$=M.size(S),b=[{type:12,data:$},{type:12,data:u},...ee(i[0].dims,_.dims,S)],T=E=>{let C=P("data",i[0].dataType,i[0].dims.length),z=P("slice_offsets",12,_.dims.length),A=X("output",i[0].dataType,S.length);return`
          ${E.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(C,z,A)}
            ${E.mainStart()}
            ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};t.compute({name:"GatherND",shaderCache:{hint:e.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:S,dataType:s}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:b}),getShaderSource:T},{inputs:[i[0],_]})},Ih=t=>({batchDims:t.batch_dims,cacheKey:""})}),wu,bu,Ch,kh,Zy=U(()=>{se(),ne(),Ce(),oe(),wu=(t,e)=>{if(t.length<3||t.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let i=M.normalizeAxis(e.quantizeAxis,t[0].dims.length),r=e.blockSize,s=t[0],a=t[2],n=t.length===4?t[3]:void 0;if(a.dims.length!==s.dims.length||!s.dims.map((o,u)=>u===i?Math.ceil(o/r)===a.dims[u]:o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(n){if(n.dataType!==s.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(n.dims.length!==a.dims.length||!n.dims.map((o,u)=>o===a.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},bu=(t,e)=>{let i=t[0].dims,r=t[1].dims,s=i.length,a=M.normalizeAxis(e.gatherAxis,s),n=M.normalizeAxis(e.quantizeAxis,s),o=i.slice(0);o.splice(a,1,...r);let u=M.size(o),d=t[2].dataType,p=t[0].dataType===22,h=[{type:12,data:u},{type:12,data:n},{type:12,data:a},{type:12,data:e.blockSize},...ee(...t.map((y,_)=>y.dims),o)],g=y=>{let _=P("data",t[0].dataType,t[0].dims.length),w=P("inputIndices",t[1].dataType,t[1].dims.length),S=P("scales",t[2].dataType,t[2].dims.length),$=t.length>3?P("zeroPoint",t[3].dataType,t[3].dims.length):void 0,b=X("output",d,o.length),T=[_,w,S];$&&T.push($);let E=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${y.registerUniforms(E).declareVariables(...T,b)}
        ${y.mainStart()}
        let output_indices = ${b.offsetToIndices("global_idx")};
        var indices_indices = ${w.type.indices}(0);
        ${r.length>1?`
          for (var i: u32 = 0; i < ${r.length}; i++) {
            let index = ${b.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${w.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${b.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${b.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${w.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${i[a]};
        }
        ${_.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${b.indicesGet("output_indices",`i + ${r.length} - 1`)};
          ${_.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${_.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${_.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${S.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${S.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${S.getByIndices("scale_indices")};
        ${$?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${$.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${$.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Re(d)}(quantized_data - zero_point) * scale;
        ${b.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${e.cacheKey};${t.filter((y,_)=>_!==1).map(y=>y.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:t.length},(y,_)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h}),getShaderSource:g}},Ch=(t,e)=>{let i=t.inputs;wu(i,e),t.compute(bu(t.inputs,e))},kh=t=>ye({blockSize:t.blockSize,gatherAxis:t.gatherAxis,quantizeAxis:t.quantizeAxis})}),$u,vu,Oh,zh,Yy=U(()=>{se(),ne(),Ce(),oe(),$u=t=>{if(!t||t.length!==2)throw new Error("GatherElements requires 2 inputs.");if(t[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(t[0].dims.length!==t[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},vu=(t,e)=>{let i=t[0].dims,r=t[0].dataType,s=i.length,a=t[1].dims,n=t[1].dataType,o=M.normalizeAxis(e.axis,s),u=i[o],d=a.slice(0),p=M.size(d),h=P("input",r,s),g=P("indicesInput",n,a.length),y=X("output",r,d.length),_=[{type:12,data:p},{type:6,data:u},{type:12,data:o}];return _.push(...ee(i,a,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:_}),getShaderSource:w=>`
      ${w.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,g,y)}
      ${w.mainStart()}
      ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${y.offsetToIndices("global_idx")};

      var idx = ${g.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${h.type.indices}(outputIndices);
      ${h.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${h.getByIndices("inputIndices")};

      ${y.setByOffset("global_idx","value")};
  }`}},Oh=t=>ye({axis:t.axis}),zh=(t,e)=>{let i=t.inputs;$u(i),t.compute(vu(t.inputs,e))}}),xu,Su,Ah,Mh,Xy=U(()=>{se(),ne(),oe(),xu=t=>{if(!t)throw new Error("Input is missing");if(t.length<2||t.length>3)throw new Error("Invaid input number.");if(t.length===3&&t[2].dims.length>2)throw new Error("Invalid input shape of C");if(t[0].dataType!==t[1].dataType||t.length===3&&t[0].dataType!==t[2].dataType)throw new Error("Input types are mismatched")},Su=(t,e)=>{let i=t[0].dims.slice(),r=t[1].dims.slice(),[s,a,n]=Oc.getShapeOfGemmResult(i,e.transA,r,e.transB,t.length===3?t[2].dims:void 0),o=[s,a];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,d=Math.ceil(a/u),p=Math.ceil(s/u),h=!0,g=M.size(o),y=[{type:12,data:h?d:g},{type:12,data:s},{type:12,data:a},{type:12,data:n},{type:1,data:e.alpha},{type:1,data:e.beta}],_=["type","type"];t.length===3&&(y.push(...ee(t[2].dims)),_.push("rank")),y.push(...ee(o));let w=$=>{let b="";e.transA&&e.transB?b="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":e.transA&&!e.transB?b="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!e.transA&&e.transB?b="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!e.transA&&!e.transB&&(b="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let T=e.alpha===1?"":"value *= uniforms.alpha;",E=P("a",t[0].dataType,t[0].dims),C=P("b",t[1].dataType,t[1].dims),z=E.type.value,A=null,x=[E,C];t.length===3&&(A=P("c",t[2].dataType,t[2].dims.length),x.push(A));let D=X("output",t[0].dataType,o.length);x.push(D);let L=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${$.registerUniforms(L).declareVariables(...x)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${z}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${b}
    }

    ${T}
    ${A!=null?`let cOffset = ${A.broadcastedIndicesToOffset("vec2(m, n)",D)}; value += ${z}(uniforms.beta) * ${A.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},S=$=>{let b=P("a",t[0].dataType,t[0].dims),T=P("b",t[1].dataType,t[1].dims),E=null,C=[b,T];t.length===3&&(E=P("c",t[2].dataType,t[2].dims.length),C.push(E));let z=X("output",t[0].dataType,o.length);C.push(z);let A=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],x="",D="";e.transA&&e.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,x="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):e.transA&&!e.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,x="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!e.transA&&e.transB?(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,x="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!e.transA&&!e.transB&&(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${T.type.value}(0);
      }
      `,x="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let L=e.alpha===1?"":"value *= uniforms.alpha;";return`
  ${$.registerUniforms(A).declareVariables(...C)}
  var<workgroup> tile_a: array<array<${b.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${T.type.storage}, ${u}>, ${u}>;
  ${$.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${z.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${D}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${x}
      }
      workgroupBarrier();
    }

    ${L}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",z)}; value += ${z.type.value}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return h?{name:"GemmShared",shaderCache:{hint:`${e.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:t[0].dataType}],dispatchGroup:{x:d*p},programUniforms:y}),getShaderSource:S}:{name:"Gemm",shaderCache:{hint:`${e.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:y}),getShaderSource:w}},Ah=t=>{let e=t.transA,i=t.transB,r=t.alpha,s=t.beta;return{transA:e,transB:i,alpha:r,beta:s,cacheKey:`${t.transA};${t.transB};${t.alpha===1}`}},Mh=(t,e)=>{xu(t.inputs),t.compute(Su(t.inputs,e))}}),rt,ot,It,Ct,Tu,Eu,Iu,Cu,ku,Ou,zu,Au,Rh,Dh,Qy=U(()=>{se(),ne(),Ce(),oe(),[rt,ot,It,Ct]=[0,1,2,3],Tu=t=>{if(t[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(t[0].dims.length!==t[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(t[0].dims.length-2!==t[1].dims[t[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${t[0].dims.length-2}`);if(t[0].dims[0]!==t[1].dims[0])throw new Error("grid batch size must match input batch size")},Eu=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Iu=t=>`
  fn gs_bicubic_interpolate(p: mat4x4<${t}>, x: f32, y: f32) -> ${t} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${t}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Cu=t=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${t.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,ku=t=>`
  ${t.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Ou=(t,e,i)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${e} {
     var pixel = ${e}(0);
     var indices = vec4<u32>(0);
     indices[${rt}] = batch;
     indices[${ot}] = channel;`+(()=>{switch(i.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${It}] = u32(r);
            indices[${Ct}] = u32(c);
          } else {
            return ${e}(0);
          }
        `;case"border":return`
          indices[${It}] = u32(clamp(r, 0, H - 1));
          indices[${Ct}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${It}] = gs_reflect(r, border[1], border[3]);
          indices[${Ct}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${i.paddingMode} is not supported`)}})()+`
    return ${t.getByIndices("indices")};
  }
`,zu=(t,e,i)=>(()=>{switch(i.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${rt}], indices[${ot}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${rt}], indices[${ot}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${rt}], indices[${ot}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${rt}], indices[${ot}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${rt}], indices[${ot}], border);

          let dx2 = ${e}(f32(x2) - x);
          let dx1 = ${e}(x - f32(x1));
          let dy2 = ${e}(f32(y2) - y);
          let dy1 = ${e}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${e}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${rt}], indices[${ot}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${i.mode} is not supported`)}})()+`${t.setByOffset("global_idx","result")}`,Au=(t,e)=>{let i=P("x",t[0].dataType,t[0].dims.length),r=[t[1].dims[0],t[1].dims[1],t[1].dims[2]],s=P("grid",t[1].dataType,r.length,2),a=[t[0].dims[0],t[0].dims[1],t[1].dims[1],t[1].dims[2]];e.format==="NHWC"&&(a=[t[0].dims[0],t[1].dims[1],t[1].dims[2],t[0].dims[3]],[rt,ot,It,Ct]=[0,3,1,2]);let n=X("output",t[0].dataType,a.length),o=i.type.value,u=M.size(a),d=[{type:12,data:u},...ee(t[0].dims,r,a)],p=h=>`
  ${h.registerUniform("output_size","u32").declareVariables(i,s,n)}
  ${Eu}
  ${Iu(o)}
  ${Cu(e)}
  ${ku(e)}
  ${Ou(i,o,e)}

  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${It}]);
      let W_in = i32(uniforms.x_shape[${Ct}]);

      ${e.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${n.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${rt}], indices[${It}], indices[${Ct}]);
      let nxy = ${s.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${zu(n,o,e)}
  }`;return{name:"GridSample",shaderCache:{hint:`${e.cacheKey}`,inputDependencies:["type","type"]},getRunData:h=>{let g=M.size(a);return{outputs:[{dims:a,dataType:h[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:d}},getShaderSource:p}},Rh=(t,e)=>{Tu(t.inputs),t.compute(Au(t.inputs,e))},Dh=t=>ye({alignCorners:t.align_corners,mode:t.mode,paddingMode:t.padding_mode,format:t.format})}),De,Mu,Nh,as,Ru,gi,Ph,Lh=U(()=>{se(),ne(),Ce(),ta(),sa(),oe(),xt(),De=(t,e)=>t.length>e&&t[e].dims.length>0?t[e]:void 0,Mu=(t,e)=>{let i=t[0],r=De(t,1),s=De(t,2),a=De(t,3),n=De(t,4),o=De(t,5),u=De(t,6),d=De(t,7);if(i.dims.length!==3&&i.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=i.dims[0],h=i.dims[1],g=i.dims.length===3?i.dims[2]:e.numHeads*i.dims[4],y=h,_=0,w=0,S=Math.floor(g/e.numHeads);if(u&&d&&M.size(u.dims)&&M.size(d.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==p||u.dims[1]!==e.numHeads||u.dims[3]!==S)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==p||d.dims[1]!==e.numHeads||d.dims[3]!==S)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=u.dims[2],w=u.dims[2]}else if(u&&M.size(u.dims)||d&&M.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $;if(r&&M.size(r.dims)>0){if(i.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(i.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(r.dims[2]!==i.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');$=2,y=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==e.numHeads||r.dims[3]!==2||r.dims[4]!==S)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(s)throw new Error('Expect "value" be none when "key" has packed kv format.');$=5,y=r.dims[1]}else{if(r.dims[1]!==e.numHeads||r.dims[3]!==S)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');$=0,y=r.dims[2]}}else{if(i.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(i.dims[2]!==e.numHeads||i.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}if(a&&M.size(a.dims)>0){if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(r&&r.dims.length===5&&r.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let b=_+y,T=0;if(n&&M.size(n.dims)>0){T=8;let A=n.dims;throw A.length===1?A[0]===p?T=1:A[0]===3*p+2&&(T=3):A.length===2&&A[0]===p&&A[1]===b&&(T=5),T===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let E=!1,C=g;if(s&&M.size(s.dims)>0){if(s.dims.length!==3&&s.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(i.dims[0]!==s.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(s.dims.length===3){if(y!==s.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');C=s.dims[2]}else{if(y!==s.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');C=s.dims[1]*s.dims[3],E=!0}}let z=!1;if(n&&M.size(n.dims)>0)throw new Error("Key padding mask is not supported");if(o&&M.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==p||o.dims[1]!==e.numHeads||o.dims[2]!==h||o.dims[3]!==b)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:p,sequenceLength:h,pastSequenceLength:_,kvSequenceLength:y,totalSequenceLength:b,maxSequenceLength:w,inputHiddenSize:0,hiddenSize:g,vHiddenSize:C,headSize:S,vHeadSize:Math.floor(C/e.numHeads),numHeads:e.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:e.maskFilterValue,maskType:T,scale:e.scale,broadcastResPosBias:z,passPastInKv:E,qkvFormat:$}},Nh=t=>ye({...t}),as=ye({perm:[0,2,1,3]}),Ru=(t,e,i,r,s,a,n)=>{let o=[r,s,a],u=M.size(o),d=[{type:12,data:u},{type:12,data:n},{type:12,data:a}],p=h=>{let g=X("qkv_with_bias",e.dataType,o),y=P("qkv",e.dataType,o),_=P("bias",i.dataType,o),w=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${h.registerUniforms(w).declareVariables(y,_,g)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return t.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:e.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p},{inputs:[e,i],outputs:[-1]})[0]},gi=(t,e,i,r,s,a,n,o)=>{let u=a;if(n&&M.size(n.dims)>0){if(r===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Ru(t,a,n,e,r,i*s,o),u=u.reshape([e,r,i,s]),i===1||r===1?u:t.compute(We(u,as.perm),{inputs:[u],outputs:[-1]})[0]}else return a.dims.length===3&&(u=a.reshape([e,r,i,s])),i===1||r===1?u:t.compute(We(u,as.perm),{inputs:[u],outputs:[-1]})[0]},Ph=(t,e)=>{let i=Mu(t.inputs,e),r=t.inputs[0],s=De(t.inputs,1),a=De(t.inputs,2),n=De(t.inputs,3),o=De(t.inputs,4),u=De(t.inputs,5),d=De(t.inputs,6),p=De(t.inputs,7);if(r.dims.length===5)throw new Error("Packed QKV is not implemented");if((s==null?void 0:s.dims.length)===5)throw new Error("Packed KV is not implemented");let h=s&&a&&s.dims.length===4&&a.dims.length===4,g=gi(t,i.batchSize,i.numHeads,i.sequenceLength,i.headSize,r,n,0);if(h)return bi(t,g,s,a,o,void 0,d,p,u,i);if(!s||!a)throw new Error("key and value must be provided");let y=gi(t,i.batchSize,i.numHeads,i.kvSequenceLength,i.headSize,s,n,i.hiddenSize),_=gi(t,i.batchSize,i.numHeads,i.kvSequenceLength,i.vHeadSize,a,n,2*i.hiddenSize);bi(t,g,y,_,o,void 0,d,p,u,i)}}),Du,Nu,Pu,Lu,Gs,Bh,Gh,Uh=U(()=>{se(),ne(),Ce(),oe(),Du=t=>{if(!t||t.length<1)throw new Error("too few inputs")},Nu=(t,e)=>{let i=[],r=e.numOutputs;return t[1].dims[0]>0&&(t[1].getBigInt64Array().forEach(s=>i.push(Number(s))),r=i.length),ye({numOutputs:r,axis:e.axis,splitSizes:i})},Pu=t=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${t}u; i += 1u ) {
    if (index < ${Q("uniforms.size_in_split_axis","i",t)}) {
        return i;
    }
    }
    return ${t}u;
}`,Lu=t=>{let e=t.length,i=[];for(let r=0;r<e;++r){let s=t[r].setByIndices("indices","input[global_idx]");e===1?i.push(s):r===0?i.push(`if (output_number == ${r}u) { ${s} }`):r===e-1?i.push(`else { ${s} }`):i.push(`else if (output_number == ${r}) { ${s} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${t[0].type.indices}, global_idx: u32) {
        ${i.join(`
`)}
      }`},Gs=(t,e)=>{let i=t[0].dims,r=M.size(i),s=t[0].dataType,a=M.normalizeAxis(e.axis,i.length),n=new Array(e.numOutputs),o=P("input",s,i.length),u=new Array(e.numOutputs),d=[],p=[],h=0,g=[{type:12,data:r}];for(let _=0;_<e.numOutputs;_++){h+=e.splitSizes[_],u[_]=h;let w=i.slice();w[a]=e.splitSizes[_],p.push(w),n[_]=X(`output${_}`,s,w.length),d.push({dims:p[_],dataType:t[0].dataType})}g.push({type:12,data:u},...ee(i,...p));let y=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...n)}
  ${Pu(u.length)}
  ${Lu(n)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",a)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Q("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",a,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:e.cacheKey,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:g})}},Bh=(t,e)=>{Du(t.inputs);let i=t.inputs.length===1?e:Nu(t.inputs,e);t.compute(Gs(t.inputs,i),{inputs:[0]})},Gh=t=>{let e=t.axis,i=t.splitSizes,r=t.numOutputs<0?i.length:t.numOutputs;if(r!==i.length)throw new Error("numOutputs and splitSizes length must be equal");return ye({axis:e,numOutputs:r,splitSizes:i})}}),Bu,ir,Wh,Vh=U(()=>{se(),ne(),Ce(),oe(),Bu=(t,e)=>{let[i,r,s,a]=t,{numHeads:n,rotaryEmbeddingDim:o}=e;if(i.dims.length!==3&&i.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${i.dims.length}`);if(!M.areEqual(r.dims,[])&&!M.areEqual(r.dims,[1])&&r.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${r.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(!M.areEqual(s.dims,a.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&n===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=i.dims[0],d=i.dims[i.dims.length-2],p=s.dims[0],h=M.sizeFromDimension(i.dims,1)/d,g=o===0?s.dims[1]*2:h/n;if(o>g)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(r.dims.length===2){if(u!==r.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${r.dims[0]}`);if(d!==r.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${r.dims[1]}`)}if(g/2!==s.dims[1]&&o/2!==s.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${s.dims[1]}`);if(d>p)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},ir=(t,e)=>{let{interleaved:i,numHeads:r,rotaryEmbeddingDim:s,scale:a}=e,n=t[0].dims[0],o=M.sizeFromDimension(t[0].dims,1),u=t[0].dims[t[0].dims.length-2],d=o/u,p=t[2].dims[1],h=s===0?p*2:d/r,g=new Array(n,u,d/h,h-p),y=M.computeStrides(g),_=[{type:1,data:a},{type:12,data:g},{type:12,data:y},...t[0].dims.length===3?new Array({type:12,data:[o,d,h,1]}):[],...t[0].dims.length===4?new Array({type:12,data:[o,h,u*h,1]}):[],...ee(t[0].dims,t[1].dims,t[2].dims,t[3].dims,t[0].dims)],w=S=>{let $=P("input",t[0].dataType,t[0].dims.length),b=P("position_ids",t[1].dataType,t[1].dims.length),T=P("cos_cache",t[2].dataType,t[2].dims.length),E=P("sin_cache",t[3].dataType,t[3].dims.length),C=X("output",t[0].dataType,t[0].dims.length);return S.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:g.length},{name:"global_strides",type:"u32",length:y.length},{name:"input_output_strides",type:"u32",length:y.length}]),`
        ${S.declareVariables($,b,T,E,C)}

        ${S.mainStart(Kt)}
          let half_rotary_emb_dim = uniforms.${T.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${S.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${b.broadcastedIndicesToOffset("bsnh.xy",X("",b.type.tensor,2))};
            let position_id =
                u32(${b.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${i});
            let j = i + select(half_rotary_emb_dim, 1, ${i});
            let re = ${$.getByOffset("i")} * ${T.get("position_id","bsnh[3]")} -
                ${$.getByOffset("j")} * ${E.get("position_id","bsnh[3]")};
            ${C.setByOffset("i","re")}
            let im = ${$.getByOffset("i")} * ${E.get("position_id","bsnh[3]")} +
                ${$.getByOffset("j")} * ${T.get("position_id","bsnh[3]")};
            ${C.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${C.setByOffset("k",$.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:ye({interleaved:i}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:t[0].dims,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(M.size(g)/Kt)},programUniforms:_})}},Wh=(t,e)=>{Bu(t.inputs,e),t.compute(ir(t.inputs,e))}}),Gu,Uu,ns,Wu,Hh,Jy=U(()=>{Ce(),se(),sa(),Lh(),Uh(),xt(),Vh(),oe(),Gu=(t,e)=>{if(e.doRotary&&t.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let i=t[0],r=t[1],s=t[2],a=t[3],n=t[4];if(e.doRotary!==0&&t.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(e.localWindowSize!==-1)throw new Error("Local attention is not supported");if(e.softcap!==0)throw new Error("Softcap is not supported");if(e.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(e.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(i.dims.length!==3&&i.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=i.dims[0],d=i.dims[1],p=i.dims.length===3?o?i.dims[2]/3:i.dims[2]:e.numHeads*i.dims[4],h=d,g=0,y=!r||r.dims.length===0,_=Math.floor(y?p/(e.numHeads+2*e.kvNumHeads):p/e.numHeads);y&&(p=_*e.numHeads);let w=a&&a.dims.length!==0,S=n&&n.dims.length!==0;if(w&&a.dims.length===4&&a.dims[0]===u&&a.dims[1]!==e.kvNumHeads&&a.dims[2]===e.kvNumHeads&&a.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if(w&&S){if(a.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(n.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=a.dims[2]}else if(w||S)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $=1;if(r&&r.dims.length>0){if(i.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(r.dims.length<3||r.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(i.dims[0]!==r.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(r.dims.length===3){if(i.dims[2]%r.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');h=r.dims[1]}else if(r.dims.length===5){if(r.dims[2]!==e.numHeads||r.dims[3]!==2||r.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(s)throw new Error('Expect "value" be none when "key" has packed kv format.');h=r.dims[1]}else{if(r.dims[1]!==e.numHeads||r.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');h=r.dims[2]}}else{if(i.dims.length!==3&&i.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(i.dims.length===5&&(i.dims[2]!==e.numHeads||i.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}let b=0,T=!1,E=e.kvNumHeads?_*e.kvNumHeads:p;if(s&&s.dims.length>0){if(s.dims.length!==3&&s.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(i.dims[0]!==s.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(s.dims.length===3){if(h!==s.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');E=s.dims[2]}else{if(h!==s.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');E=s.dims[1]*s.dims[3],T=!0}}let C=t.length>4?t[5]:void 0;if(C&&C.dims.length!==1&&C.dims[0]!==u)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:u,sequenceLength:d,pastSequenceLength:g,kvSequenceLength:h,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:p,vHiddenSize:E,headSize:_,vHeadSize:Math.floor(E/e.kvNumHeads),numHeads:e.numHeads,kvNumHeads:e.kvNumHeads,nReps:e.numHeads/e.kvNumHeads,pastPresentShareBuffer:!1,maskType:b,scale:e.scale,broadcastResPosBias:!1,passPastInKv:T,qkvFormat:$}},Uu=ye({perm:[0,2,1,3]}),ns=(t,e,i)=>{let r=e,s=i.kvNumHeads;return e.dims.length===3&&i.kvSequenceLength!==0&&(r=e.reshape([i.batchSize,i.kvSequenceLength,s,i.headSize]),r=t.compute(We(r,Uu.perm),{inputs:[r],outputs:[-1]})[0]),r},Wu=(t,e,i,r)=>{let s=7,a=["type","type"],n=[t*e],o=t*e,u=[{type:12,data:o},{type:12,data:e},{type:12,data:t}],d=p=>{let h=P("seq_lens",i.dataType,i.dims),g=P("total_seq_lens",r.dataType,r.dims),y=X("pos_ids",s,n),_=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${p.registerUniforms(_).declareVariables(h,g,y)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${g.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${h.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${y.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${y.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${t};${e}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:n,dataType:s}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:d}},Hh=(t,e)=>{var E;let i=Gu(t.inputs,e);if(t.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((E=t.inputs[1])==null?void 0:E.dims.length)===5)throw new Error("Packed KV is not implemented");let r=t.inputs[0],s=t.inputs[1]&&t.inputs[1].dims.length>0?t.inputs[1]:void 0,a=t.inputs[2]&&t.inputs[2].dims.length>0?t.inputs[2]:void 0,n=t.inputs[3]&&t.inputs[3].dims.length!==0?t.inputs[3]:void 0,o=t.inputs[4]&&t.inputs[4].dims.length!==0?t.inputs[4]:void 0,u=t.inputs.length>4?t.inputs[5]:void 0,d=t.inputs.length>5?t.inputs[6]:void 0,p=i.kvNumHeads?i.kvNumHeads:i.numHeads,h=ye({axis:2,numOutputs:3,splitSizes:[i.numHeads*i.headSize,p*i.headSize,p*i.headSize]}),[g,y,_]=!s&&!a?t.compute(Gs([r],h),{inputs:[r],outputs:[-1,-1,-1]}):[r,s,a],w,S;if(e.doRotary){let C=t.compute(Wu(i.batchSize,i.sequenceLength,u,d),{inputs:[u,d],outputs:[-1]})[0],z=t.inputs[7],A=t.inputs[8],x=ye({interleaved:e.rotaryInterleaved!==0,numHeads:i.numHeads,rotaryEmbeddingDim:0,scale:e.scale}),D=[g,C,z,A],L=[-1];w=t.compute(ir(D,x),{inputs:D,outputs:L})[0],D.splice(0,1,y);let F=ye({interleaved:e.rotaryInterleaved!==0,numHeads:i.kvNumHeads,rotaryEmbeddingDim:0,scale:e.scale});S=t.compute(ir(D,F),{inputs:D,outputs:L})[0]}let $=gi(t,i.batchSize,i.numHeads,i.sequenceLength,i.headSize,e.doRotary?w:g,void 0,0),b=ns(t,e.doRotary?S:y,i),T=ns(t,_,i);bi(t,$,b,T,void 0,void 0,n,o,void 0,i,u,d)}}),os,Vu,Hu,qh,e0=U(()=>{se(),ne(),xt(),oe(),os=(t,e,i,r,s,a,n,o)=>{let u=Ie(a),d=u===1?"f32":`vec${u}f`,p=u===1?"vec2f":`mat2x${u}f`,h=s*n,g=64;h===1&&(g=256);let y=[s,n,a/u],_=[s,n,2],w=["rank","type","type"],S=[];S.push(...ee(y,_));let $=b=>{let T=P("x",e.dataType,3,u),E=P("scale",i.dataType,i.dims),C=P("bias",r.dataType,r.dims),z=X("output",1,3,2),A=[T,E,C,z];return`
  var<workgroup> workgroup_shared : array<${p}, ${g}>;
  const workgroup_size = ${g}u;
  ${b.declareVariables(...A)}
  ${b.mainStart(g)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${T.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${p}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${vt("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${vt("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return t.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${g}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:h},programUniforms:S}),getShaderSource:$},{inputs:[e,i,r],outputs:[-1]})[0]},Vu=(t,e,i)=>{let r=e[0].dims,s=r,a=2,n=r[0],o=r[1],u=M.sizeFromDimension(r,a),d=Ie(u),p=M.size(s)/d,h=os(t,e[0],e[1],e[2],n,u,o,i.epsilon),g=[n,o,u/d],y=[n,o],_=["type","none"],w=S=>{let $=P("x",e[0].dataType,g.length,d),b=P("scale_shift",1,y.length,2),T=X("output",e[0].dataType,g.length,d),E=[$,b,T];return`
  ${S.registerUniform("output_size","u32").declareVariables(...E)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${T.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${b.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${$.getByOffset("global_idx")} * ${T.type.value}(scale_shift.x) + ${T.type.value}(scale_shift.y);
      ${T.setByOffset("global_idx","value")};
  }`};t.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},...ee(g,y,g)]}),getShaderSource:w},{inputs:[e[0],h]})},Hu=(t,e,i)=>{let r=e[0].dims,s=r,a=r[0],n=r[r.length-1],o=M.sizeFromDimension(r,1)/n,u=Ie(n),d=M.size(s)/u,p=[{type:12,data:o},{type:12,data:Math.floor(n/u)}],h=["type","type"],g=!1,y=[0,r.length-1];for(let $=0;$<r.length-2;$++)g=g||r[$+1]!==1,y.push($+1);g=g&&r[r.length-1]!==1;let _=g?t.compute(We(t.inputs[0],y),{inputs:[t.inputs[0]],outputs:[-1]})[0]:t.inputs[0].reshape(Array.from({length:r.length},($,b)=>r[y[b]])),w=os(t,_,e[1],e[2],a,o,n,i.epsilon),S=$=>{let b=Oe(e[0].dataType),T=u===1?"vec2f":`mat${u}x2f`,E=A=>{let x=A===0?"x":"y",D=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${b}(${D}(scale.${x}))`;case 2:return`vec2<${b}>(${D}(scale[0].${x}, scale[1].${x}))`;case 4:return`vec4<${b}>(${D}(scale[0].${x}, scale[1].${x}, scale[2].${x}, scale[3].${x}))`;default:throw new Error(`Not supported compoents ${u}`)}},C=P("input",e[0].dataType,e[0].dims,u),z=X("output",e[0].dataType,s,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${C.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${T}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${z.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${$.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${E(0)}, ${E(1)});
  }`};t.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:S},{inputs:[e[0],w]})},qh=(t,e)=>{e.format==="NHWC"?Hu(t,t.inputs,e):Vu(t,t.inputs,e)}}),qu,Fu,Fh,t0=U(()=>{se(),ne(),oe(),qu=t=>{if(!t||t.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Fu=(t,e,i)=>{let r=e.simplified,s=t[0].dims,a=t[1],n=!r&&t[2],o=s,u=M.normalizeAxis(e.axis,s.length),d=M.sizeToDimension(s,u),p=M.sizeFromDimension(s,u),h=M.size(a.dims),g=n?M.size(n.dims):0;if(h!==p||n&&g!==p)throw new Error(`Size of X.shape()[axis:] == ${p}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${h} and bias size of ${g}`);let y=[];for(let C=0;C<s.length;++C)C<u?y.push(s[C]):y.push(1);let _=Ie(p),w=["type","type"],S=[{type:12,data:d},{type:1,data:p},{type:12,data:Math.floor(p/_)},{type:1,data:e.epsilon}];n&&w.push("type");let $=i>1,b=i>2,T=C=>{let z=Oe(t[0].dataType),A=[P("x",t[0].dataType,t[0].dims,_),P("scale",a.dataType,a.dims,_)];n&&A.push(P("bias",n.dataType,n.dims,_)),A.push(X("output",t[0].dataType,o,_)),$&&A.push(X("mean_data_output",1,y)),b&&A.push(X("inv_std_output",1,y));let x=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${C.registerUniforms(x).declareVariables(...A)}
  ${C.mainStart()}
    ${C.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${zs("f32",_)};
    var mean_square_vector = ${zs("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Ft(z,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${vt("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${vt("mean_square_vector",_)} / uniforms.norm_size ${r?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Ft(z,_,"x[j + offset]")};
      let f32scale = ${Ft(z,_,"scale[j]")};
      output[j + offset] = ${A[0].type.value}((f32input ${r?"":"- mean"}) * inv_std_dev * f32scale
        ${n?`+ ${Ft(z,_,"bias[j]")}`:""}
      );
    }

    ${$?"mean_data_output[global_idx] = mean":""};
    ${b?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},E=[{dims:o,dataType:t[0].dataType}];return $&&E.push({dims:y,dataType:1}),b&&E.push({dims:y,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${i};${r}`,inputDependencies:w},getRunData:()=>({outputs:E,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:S}),getShaderSource:T}},Fh=(t,e)=>{qu(t.inputs),t.compute(Fu(t.inputs,e,t.outputCount))}}),ju,jh,i0=U(()=>{ne(),ua(),da(),ju=t=>{if(!t||t.length!==2)throw new Error("MatMul requires 2 inputs.");if(t[0].dims[t[0].dims.length-1]!==t[1].dims[t[1].dims.length-2])throw new Error("shared dimension does not match.")},jh=t=>{ju(t.inputs);let e=jt.calcShape(t.inputs[0].dims,t.inputs[1].dims,!0);if(!e)throw new Error("Can't use matmul on the given tensors");let i=e[e.length-1],r=t.inputs[0].dims[t.inputs[0].dims.length-1];if(i<8&&r<8)t.compute(la(t.inputs,{activation:""},e));else{let s=e[e.length-2],a=M.size(t.inputs[0].dims.slice(0,-2)),n=M.size(t.inputs[1].dims.slice(0,-2));if(a!==1&&s===1&&n===1){let o=t.inputs[0].reshape([1,a,r]),u=t.inputs[1].reshape([1,r,i]),d=[1,a,i],p=[o,u];t.compute(tr(p,{activation:""},e,d),{inputs:p})}else t.compute(tr(t.inputs,{activation:""},e))}}}),Ku,Zu,Yu,Kh,Zh,r0=U(()=>{se(),ne(),Ce(),oe(),Ku=(t,e)=>{if(t.length<3||t.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let i=t[0],r=i.dims.length;if(i.dims[r-1]!==e.k)throw new Error("The last dim of input shape does not match the k value");let s=Math.floor((e.k+e.blockSize-1)/e.blockSize),a=e.blockSize/8*e.bits,n=t[1];if(!M.areEqual(n.dims,[e.n,s,a]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=t[2].dims;if(M.size(o)!==e.n*s)throw new Error("scales input size error.");if(t.length===4){let u=t[3].dims,d=e.n*(e.bits===8?s:Math.floor((s*e.bits+7)/8));if(M.size(u)!==d)throw new Error("zeroPoints input size error.")}},Zu=(t,e)=>{let i=t[0].dims,r=i.length,s=i[r-2],a=e.k,n=e.n,o=i.slice(0,r-2),u=M.size(o),d=t[1].dims[2]/4,p=t[0].dataType,h=Ie(e.k),g=Ie(d),y=Ie(n),_=o.concat([s,n]),w=s>1&&n/y%2===0?2:1,S=M.size(_)/y/w,$=64,b=[],T=[u,s,a/h],E=M.convertShape(t[1].dims).slice();E.splice(-1,1,d/g),b.push(...ee(T)),b.push(...ee(E)),b.push(...ee(t[2].dims)),t.length===4&&b.push(...ee(M.convertShape(t[3].dims)));let C=[u,s,n/y];b.push(...ee(C));let z=A=>{let x=T.length,D=P("a",t[0].dataType,x,h),L=P("b",12,E.length,g),F=P("scales",t[2].dataType,t[2].dims.length),q=[D,L,F],Z=t.length===4?P("zero_points",12,t[3].dims.length):void 0;Z&&q.push(Z);let R=C.length,Y=X("output",t[0].dataType,R,y),K=Oe(t[0].dataType),te=(()=>{switch(h){case 1:return`array<${K}, 8>`;case 2:return`mat4x2<${K}>`;case 4:return`mat2x4<${K}>`;default:throw new Error(`${h}-component is not supported.`)}})(),pe=()=>{let B=`
          // reuse a data
            var input_offset = ${D.indicesToOffset(`${D.type.indices}(batch, row, word_offset)`)};
            var a_data: ${te};
            for (var j: u32 = 0; j < ${8/h}; j++) {
              a_data[j] = ${D.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let G=0;G<y*w;G++)B+=`
            b_value = ${g===1?`b${G}_data`:`b${G}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${te}(${Array.from({length:4},(ie,re)=>`${K}(b_value_lower[${re}]), ${K}(b_value_upper[${re}])`).join(", ")});
            b_dequantized_values = ${h===1?`${te}(${Array.from({length:8},(ie,re)=>`(b_quantized_values[${re}] - ${Z?`zero_point${G}`:"zero_point"}) * scale${G}`).join(", ")});`:`(b_quantized_values - ${te}(${Array(8).fill(`${Z?`zero_point${G}`:"zero_point"}`).join(",")})) * scale${G};`};
            workgroup_shared[local_id.x * ${w} + ${Math.floor(G/y)}]${y>1?`[${G%y}]`:""} += ${Array.from({length:8/h},(ie,re)=>`${h===1?`a_data[${re}] * b_dequantized_values[${re}]`:`dot(a_data[${re}], b_dequantized_values[${re}])`}`).join(" + ")};
          `;return B},W=()=>{let B=`
            var col_index = col * ${y};
            ${Z?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${K}(8);`}
            `;for(let G=0;G<y*w;G++)B+=`
            let scale${G} = ${F.getByOffset("col_index * nBlocksPerCol + block")};
            ${Z?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${Z.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${G} = ${K}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return B},we=()=>{let B=`col_index = col * ${y};`;for(let G=0;G<y*w;G++)B+=`
            let b${G}_data = ${L.getByIndices(`${L.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return B+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${te};
            var b_dequantized_values: ${te};`,B};return`
        var<workgroup> workgroup_shared: array<${Y.type.value}, ${w*$}>;
        ${A.declareVariables(...q,Y)}
        ${A.mainStart([$,1,1])}
          let output_indices = ${Y.offsetToIndices(`(global_idx / ${$}) * ${w}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${$}) {
            //process one block
            var word_offset: u32 = block * ${e.blockSize/h};
            ${W()}
            for (var word: u32 = 0; word < ${d}; word += ${g}) {
              ${we()}
              for (var i: u32 = 0; i < ${g}; i++) {
                ${pe()}
                word_offset += ${8/h};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${w}) {
            var output_value: ${Y.type.value} = ${Y.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${$}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${w};
            }
            ${Y.setByIndices(`${Y.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${e.blockSize};${e.bits};${h};${g};${y};${w};${$}`,inputDependencies:Array(t.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:p}],dispatchGroup:{x:S},programUniforms:b}),getShaderSource:z}},Yu=(t,e)=>{let i=t[0].dims,r=i.length,s=i[r-2],a=e.k,n=e.n,o=i.slice(0,r-2),u=M.size(o),d=t[1].dims[2]/4,p=t[0].dataType,h=Ie(e.k),g=Ie(d),y=o.concat([s,n]),_=128,w=n%8===0?8:n%4===0?4:1,S=_/w,$=S*g*8,b=$/h,T=$/e.blockSize,E=M.size(y)/w,C=[],z=[u,s,a/h],A=M.convertShape(t[1].dims).slice();A.splice(-1,1,d/g),C.push(...ee(z)),C.push(...ee(A)),C.push(...ee(t[2].dims)),t.length===4&&C.push(...ee(M.convertShape(t[3].dims)));let x=[u,s,n];C.push(...ee(x));let D=L=>{let F=z.length,q=P("a",t[0].dataType,F,h),Z=P("b",12,A.length,g),R=P("scales",t[2].dataType,t[2].dims.length),Y=[q,Z,R],K=t.length===4?P("zero_points",12,t[3].dims.length):void 0;K&&Y.push(K);let te=x.length,pe=X("output",t[0].dataType,te),W=Oe(t[0].dataType),we=()=>{switch(h){case 1:return`
          let a_data0 = vec4<${W}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${W}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${W}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${W}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${h}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${q.type.value}, ${b}>;
        var<workgroup> inter_results: array<array<${pe.type.value}, ${S}>, ${w}>;
        ${L.declareVariables(...Y,pe)}
        ${L.mainStart([S,w,1])}
          let output_indices = ${pe.offsetToIndices(`workgroup_index * ${w}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${T} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${b};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${b}; a_offset += ${_})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${q.getByIndices(`${q.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${q.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${T} + local_id.x;
            ${K?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${K.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${W}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${W}(8);`}
            let scale = ${R.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${Z.getByIndices(`${Z.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${e.blockSize/h};
            for (var i: u32 = 0; i < ${g}; i++) {
              ${we()}
              let b_value = ${g===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${W}>(${Array.from({length:4},(B,G)=>`${W}(b_value_lower[${G}]), ${W}(b_value_upper[${G}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${W}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(B,G)=>`${`dot(a_data${G}, b_dequantized_values[${G}])`}`).join(" + ")};
              word_offset += ${8/h};
            }
            workgroupBarrier();
          }

          if (local_idx < ${w}) {
            var output_value: ${pe.type.value} = ${pe.type.value}(0);
            for (var b = 0u; b < ${S}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${pe.setByIndices(`${pe.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${e.blockSize};${h};${g};${S};${w}`,inputDependencies:Array(t.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:p}],dispatchGroup:{x:E},programUniforms:C}),getShaderSource:D}},Kh=(t,e)=>{Ku(t.inputs,e),e.blockSize===32&&t.adapterInfo.isVendor("intel")&&t.adapterInfo.isArchitecture("gen-12lp")?t.compute(Yu(t.inputs,e)):t.compute(Zu(t.inputs,e))},Zh=t=>ye(t)}),Xu,Qu,Ju,ed,td,id,rd,sd,Yh,s0=U(()=>{se(),ne(),oe(),Xu=t=>{if(!t||t.length<1)throw new Error("Too few inputs");if(t[0].dataType!==1&&t[0].dataType!==10)throw new Error("Input type must be float or float16.");if(t.length>=2){let e=t[0].dims.length*2===t[1].dims[0];if(t.length===4&&(e=t[3].dims[0]*2===t[1].dims[0]),!e)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Qu=(t,e,i)=>{let r="";for(let s=e-1;s>=0;--s)r+=`
            k = i32(${t.indicesGet("indices",s)}) - ${Q("uniforms.pads",s,i)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Q("uniforms.x_shape",s,e)})) {
              break;
            }
            offset += k * i32(${Q("uniforms.x_strides",s,e)});
        `;return`
          value = ${t.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${r}
            value = x[offset];
          }
      `},Ju=(t,e,i)=>{let r="";for(let s=e-1;s>=0;--s)r+=`
                k = i32(${t.indicesGet("indices",s)}) - ${Q("uniforms.pads",s,i)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Q("uniforms.x_shape",s,e)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Q("uniforms.x_shape",s,e)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Q("uniforms.x_strides",s,e)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},ed=(t,e,i)=>{let r="";for(let s=e-1;s>=0;--s)r+=`
                k = i32(${t.indicesGet("indices",s)}) - ${Q("uniforms.pads",s,i)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Q("uniforms.x_shape",s,e)})) {
                  k = i32(${Q("uniforms.x_shape",s,e)}) - 1;
                }
                offset += k * i32(${Q("uniforms.x_strides",s,e)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},td=(t,e,i)=>{let r="";for(let s=e-1;s>=0;--s)r+=`
                k = i32(${t.indicesGet("indices",s)}) - ${Q("uniforms.pads",s,i)};
                if (k < 0)  {
                  k += i32(${Q("uniforms.x_shape",s,e)}]);
                }
                if (k >= i32(${Q("uniforms.x_shape",s,e)})) {
                  k -= i32(${Q("uniforms.x_shape",s,e)});
                }
                offset += k * i32(${Q("uniforms.x_strides",s,e)});
            `;return`
              var offset = 0;
              var k = 0;
              ${r}
              value = x[offset];
          `},id=(t,e,i)=>{switch(i.mode){case 0:return Qu(t,e,i.pads.length);case 1:return Ju(t,e,i.pads.length);case 2:return ed(t,e,i.pads.length);case 3:return td(t,e,i.pads.length);default:throw new Error("Invalid mode")}},rd=(t,e)=>{let i=M.padShape(t[0].dims.slice(),e.pads),r=t[0].dims,s=M.size(i),a=[{type:12,data:s},{type:6,data:e.pads}],n=t.length>=3&&t[2].data;e.mode===0&&a.push({type:n?t[2].dataType:1,data:e.value}),a.push(...ee(t[0].dims,i));let o=["rank"],u=d=>{let p=X("output",t[0].dataType,i.length),h=P("x",t[0].dataType,r.length),g=h.type.value,y=id(p,r.length,e),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:e.pads.length}];return e.mode===0&&_.push({name:"constant_value",type:n?g:"f32"}),`
            ${d.registerUniforms(_).declareVariables(h,p)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${p.offsetToIndices("global_idx")};

            var value = ${g}(0);
            ${y}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${e.mode}${n}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(M.size(i)/64)},programUniforms:a}),getShaderSource:u}},sd=(t,e)=>{if(t.length>1){let i=t[1].getBigInt64Array(),r=t.length>=3&&t[2].data?t[2].dataType===10?t[2].getUint16Array()[0]:t[2].getFloat32Array()[0]:0,s=t[0].dims.length,a=new Int32Array(2*s).fill(0);if(t.length>=4){let o=t[3].getBigInt64Array();for(let u=0;u<o.length;u++)a[Number(o[u])]=Number(i[u]),a[Number(o[u])+s]=Number(i[u+o.length])}else i.forEach((o,u)=>a[Number(u)]=Number(o));let n=[];return a.forEach(o=>n.push(o)),{mode:e.mode,value:r,pads:n}}else return e},Yh=(t,e)=>{Xu(t.inputs);let i=sd(t.inputs,e);t.compute(rd(t.inputs,i),{inputs:[0]})}}),ui,ls,us,ds,cs,ad,nd,ps,hs,Xh,Qh,fs,Jh,ef,ms,tf,rf,sf,af,a0=U(()=>{He(),se(),ne(),oe(),ui=t=>{if(Te.webgpu.validateInputContent&&(!t||t.length!==1))throw new Error("Pool ops requires 1 input.")},ls=(t,e,i)=>{let r=e.format==="NHWC",s=t.dims.slice();r&&s.splice(1,0,s.pop());let a=Object.hasOwnProperty.call(e,"dilations"),n=e.kernelShape.slice(),o=e.strides.slice(),u=a?e.dilations.slice():[],d=e.pads.slice();Ji.adjustPoolAttributes(i,s,n,o,u,d);let p=Ji.computePoolOutputShape(i,s,o,u,n,d,e.autoPad),h=Object.assign({},e);a?Object.assign(h,{kernelShape:n,strides:o,pads:d,dilations:u,cacheKey:e.cacheKey}):Object.assign(h,{kernelShape:n,strides:o,pads:d,cacheKey:e.cacheKey});let g=p.slice();return g.push(g.splice(1,1)[0]),[h,r?g:p]},us=(t,e)=>{let i=e.format==="NHWC",r=M.size(t),s=M.size(e.kernelShape),a=[{type:12,data:r},{type:12,data:s}],n=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(e.kernelShape.length<=2){let o=e.kernelShape[e.kernelShape.length-1],u=e.strides[e.strides.length-1],d=e.pads[e.pads.length/2-1],p=e.pads[e.pads.length-1],h=!!(d+p);a.push({type:12,data:o},{type:12,data:u},{type:12,data:d},{type:12,data:p}),n.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let g=!1;if(e.kernelShape.length===2){let y=e.kernelShape[e.kernelShape.length-2],_=e.strides[e.strides.length-2],w=e.pads[e.pads.length/2-2],S=e.pads[e.pads.length-2];g=!!(w+S),a.push({type:12,data:y},{type:12,data:_},{type:12,data:w},{type:12,data:S}),n.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[a,n,!0,h,g]}else{if(i)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=M.computeStrides(e.kernelShape);a.push({type:12,data:o},{type:12,data:e.pads},{type:12,data:e.strides}),n.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:e.pads.length},{name:"strides",type:"u32",length:e.strides.length});let u=e.pads.reduce((d,p)=>d+p);return[a,n,!!u,!1,!1]}},ds=(t,e,i,r,s,a,n,o,u,d,p,h)=>{let g=s.format==="NHWC",y=e.type.value,_=X("output",e.type.tensor,r);if(s.kernelShape.length<=2){let w="",S="",$="",b=i-(g?2:1);if(p?w=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${b}] < 0 || xIndices[${b}]
                      >= uniforms.x_shape[${b}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${e.indicesToOffset("xIndices")}];
                  ${a}
                }`:w=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${e.indicesToOffset("xIndices")}];
                  ${a}
                }`,s.kernelShape.length===2){let T=i-(g?3:2);h?S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${T}] < 0 || xIndices[${T}] >= uniforms.x_shape[${T}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:S=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${T}] = indices[${T}] * uniforms.sh - uniforms.phStart + j;
                `,$=`
              }
            `}return`
            ${t.registerUniforms(u).declareVariables(e,_)}

            ${t.mainStart()}
              ${t.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var value = ${y}(${o});
              var pad = 0;
              ${S}
              ${w}
              ${$}
              ${n}

              output[global_idx] = value;
            }`}else{if(g)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let w=s.kernelShape.length,S=s.pads.length,$="";return d?$=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${e.indicesToOffset("xIndices")}];
                ${a}
              }`:$=`
              }
              let x_val = x[${e.indicesToOffset("xIndices")}];
              ${a}
            `,`
            ${t.registerUniforms(u).declareVariables(e,_)}

            ${t.mainStart()}
              ${t.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var offsets: array<u32, ${w}>;

              var value = ${y}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${w-1}u; j++) {
                  offsets[j] = offset / ${Q("uniforms.kernelStrides","j",w)};
                  offset -= offsets[j] * ${Q("uniforms.kernelStrides","j",w)};
                }
                offsets[${w-1}] = offset;

                isPad = false;
                for (var j = ${i-w}u; j < ${i}u; j++) {
                  xIndices[j] = indices[j] * ${Q("uniforms.strides",`j - ${i-w}u`,w)}
                    + offsets[j - ${i-w}u] - ${Q("uniforms.pads","j - 2u",S)};
                  ${$}
              }
              ${n}

              output[global_idx] = value;
            }`}},cs=t=>`${t.format};${t.ceilMode};${t.autoPad};${t.kernelShape.length}`,ad=t=>`${cs(t)};${t.countIncludePad}`,nd=t=>`${cs(t)};${t.storageOrder};${t.dilations}`,ps=t=>({format:t.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][t.auto_pad],ceilMode:t.ceil_mode,kernelShape:t.kernel_shape,strides:t.strides,pads:t.pads}),hs=(t,e,i,r)=>{let[s,a]=ls(e,r,i),n=P("x",e.dataType,e.dims.length),o=n.type.value,u="value += x_val;",d="";s.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[p,h,g,y,_]=us(a,s);p.push(...ee(e.dims,a));let w=["rank"];return{name:t,shaderCache:{hint:`${r.cacheKey};${g};${y};${_}`,inputDependencies:w},getRunData:()=>({outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(M.size(a)/64)},programUniforms:p}),getShaderSource:S=>ds(S,n,e.dims.length,a.length,s,u,d,0,h,g,y,_)}},Xh=t=>{let e=t.count_include_pad!==0,i=ps(t);if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let r={countIncludePad:e,...i,cacheKey:""};return{...r,cacheKey:ad(r)}},Qh=(t,e)=>{ui(t.inputs),t.compute(hs("AveragePool",t.inputs[0],!1,e))},fs={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Jh=t=>{let e=t.format;return{format:e,...fs,cacheKey:e}},ef=(t,e)=>{ui(t.inputs),t.compute(hs("GlobalAveragePool",t.inputs[0],!0,e))},ms=(t,e,i,r)=>{let[s,a]=ls(e,r,i),n=`
      value = max(x_val, value);
    `,o="",u=P("x",e.dataType,e.dims.length),d=["rank"],[p,h,g,y,_]=us(a,s);return p.push(...ee(e.dims,a)),{name:t,shaderCache:{hint:`${r.cacheKey};${g};${y};${_}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:a,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(M.size(a)/64)},programUniforms:p}),getShaderSource:w=>ds(w,u,e.dims.length,a.length,s,n,o,e.dataType===10?-65504:-1e5,h,g,y,_)}},tf=(t,e)=>{ui(t.inputs),t.compute(ms("MaxPool",t.inputs[0],!1,e))},rf=t=>{let e=t.storage_order,i=t.dilations,r=ps(t);if(e!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let s={storageOrder:e,dilations:i,...r,cacheKey:""};return{...s,cacheKey:nd(s)}},sf=t=>{let e=t.format;return{format:e,...fs,cacheKey:e}},af=(t,e)=>{ui(t.inputs),t.compute(ms("GlobalMaxPool",t.inputs[0],!0,e))}}),od,ld,nf,of,n0=U(()=>{se(),ne(),Ce(),oe(),od=(t,e)=>{if(t.length<2||t.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(t.length===3&&t[1].dims===t[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(t.length===3&&t[0].dataType!==t[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(t[0].dataType===6&&t.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(t[1].dims.length!==0&&t[1].dims.length!==1&&t[1].dims.length!==t[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(t.length>2){if(t[0].dataType!==t[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(t[1].dims.length!==t[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!t[1].dims.map((i,r)=>i===t[2].dims[r]).reduce((i,r)=>i&&r,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(e.blockSize>0){if(t[1].dims.length===0||t[1].dims.length===1&&t[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!t[1].dims.map((s,a)=>a===e.axis||s===t[0].dims[a]).reduce((s,a)=>s&&a,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(t[1].dims.length!==t[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let i=t[0].dims[e.axis],r=t[1].dims[e.axis];if(e.blockSize<Math.ceil(i/r)||e.blockSize>Math.ceil(i/(r-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},ld=(t,e)=>{let i=M.normalizeAxis(e.axis,t[0].dims.length),r=t[0].dataType,s=r===3,a=t[0].dims,n=t[1].dataType,o=M.size(a),u=r===3||r===2,d=u?[Math.ceil(M.size(t[0].dims)/4)]:t[0].dims,p=t[1].dims,h=t.length>2?t[2]:void 0,g=h?u?[Math.ceil(M.size(h.dims)/4)]:h.dims:void 0,y=p.length===0||p.length===1&&p[0]===1,_=y===!1&&p.length===1,w=Ie(o),S=y&&(!u||w===4),$=S?w:1,b=S&&!u?w:1,T=P("input",u?12:r,d.length,b),E=P("scale",n,p.length),C=h?P("zero_point",u?12:r,g.length):void 0,z=X("output",n,a.length,$),A=[T,E];C&&A.push(C);let x=[d,p];h&&x.push(g);let D=[{type:12,data:o/$},{type:12,data:i},{type:12,data:e.blockSize},...ee(...x,a)],L=F=>{let q=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${F.registerUniforms(q).declareVariables(...A,z)}
      ${F.mainStart()}
          ${F.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${z.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${T.getByOffset("global_idx / 4")};
            let x_vec = ${s?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${$===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${T.getByOffset("global_idx")};`};

          // Set scale input
          ${y?`let scale_value= ${E.getByOffset("0")}`:_?`
            let scale_index = ${z.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${E.getByOffset("scale_index")};`:`
            var scale_indices: ${E.type.indices} = output_indices;
            let index = ${E.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${E.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${E.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${C?y?u?`
                let zero_point_input = ${C.getByOffset("0")};
                let zero_point_vec =  ${s?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${C.getByOffset("0")}`:_?u?`
                let zero_point_index = ${z.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${C.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${s?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${z.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${C.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${E.indicesToOffset("scale_indices")};
                let zero_point_input = ${C.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${s?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${C.getByIndices("scale_indices")};`:`let zero_point_value = ${u?s?"i32":"u32":T.type.value}(0);`};
      // Compute and write output
      ${z.setByOffset("global_idx",`${z.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:e.cacheKey,inputDependencies:C?["rank","rank","rank"]:["rank","rank"]},getShaderSource:L,getRunData:()=>({outputs:[{dims:a,dataType:n}],dispatchGroup:{x:Math.ceil(o/$/64),y:1,z:1},programUniforms:D})}},nf=(t,e)=>{od(t.inputs,e),t.compute(ld(t.inputs,e))},of=t=>ye({axis:t.axis,blockSize:t.blockSize})}),ud,dd,lf,o0=U(()=>{He(),se(),oe(),ud=(t,e,i)=>{let r=t===e,s=t<e&&i<0,a=t>e&&i>0;if(r||s||a)throw new Error("Range these inputs' contents are invalid.")},dd=(t,e,i,r)=>{let s=Math.abs(Math.ceil((e-t)/i)),a=[s],n=s,o=[{type:12,data:n},{type:r,data:t},{type:r,data:i},...ee(a)],u=d=>{let p=X("output",r,a.length),h=p.type.value,g=[{name:"outputSize",type:"u32"},{name:"start",type:h},{name:"delta",type:h}];return`
        ${d.registerUniforms(g).declareVariables(p)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${h}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${r}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:o})}},lf=t=>{let e=0,i=0,r=0;t.inputs[0].dataType===6?(e=t.inputs[0].getInt32Array()[0],i=t.inputs[1].getInt32Array()[0],r=t.inputs[2].getInt32Array()[0]):t.inputs[0].dataType===1&&(e=t.inputs[0].getFloat32Array()[0],i=t.inputs[1].getFloat32Array()[0],r=t.inputs[2].getFloat32Array()[0]),Te.webgpu.validateInputContent&&ud(e,i,r),t.compute(dd(e,i,r,t.inputs[0].dataType),{inputs:[]})}}),cd,pd,uf,df,l0=U(()=>{se(),ne(),Ce(),oe(),cd=(t,e,i,r)=>{if(t!=="none"&&r!=="i32"&&r!=="u32"&&r!=="f32")throw new Error(`Input ${r} is not supported with reduction ${t}.`);let s=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,a=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${e}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(t){case"none":return`${e}=${i};`;case"add":return r==="i32"||r==="u32"?`atomicAdd(&${e}, bitcast<${r}>(${i}));`:`
              ${s}bitcast<${r}>(oldValue) + (${i})${a}`;case"max":return r==="i32"||r==="u32"?`atomicMax(&${e}, bitcast<${r}>(${i}));`:`
                ${s}max(bitcast<f32>(oldValue), (${i}))${a}`;case"min":return r==="i32"||r==="u32"?`atomicMin(&${e}, bitcast<${r}>(${i}));`:`${s}min(bitcast<${r}>(oldValue), (${i}))${a}`;case"mul":return`${s}(bitcast<${r}>(oldValue) * (${i}))${a}`;default:throw new Error(`Reduction ${t} is not supported.`)}},pd=(t,e)=>{let i=t[0].dims,r=t[1].dims,s=i,a=1,n=Math.ceil(M.sizeToDimension(r,r.length-1)/a),o=r[r.length-1],u=M.sizeFromDimension(i,o),d=[{type:12,data:n},{type:12,data:o},{type:12,data:u},...ee(t[1].dims,t[2].dims,s)],p=h=>{let g=P("indices",t[1].dataType,t[1].dims.length),y=P("updates",t[2].dataType,t[2].dims.length,a),_=e.reduction!=="none"&&e.reduction!==""?Pc("output",t[0].dataType,s.length):X("output",t[0].dataType,s.length,a);return`
      ${h.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,y,_)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${t[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${cd(e.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${e.cacheKey}_${e.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:d}),getShaderSource:p}},uf=t=>ye({reduction:t.reduction}),df=(t,e)=>{t.compute(pd(t.inputs,e),{inputs:[t.inputs[1],t.inputs[2]],outputs:[]})}}),hd,fd,md,gs,gd,yd,_d,wd,bd,$d,vd,xd,ys,Sd,Td,Ed,Id,Cd,cf,pf,u0=U(()=>{se(),ne(),Ce(),oe(),hd=(t,e)=>{if(t.every(i=>i>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),t.length>0){if(e.mode==="linear"){if(!(t.length===2||t.length===3||t.length===4&&t[0]===1&&t[1]===1||t.length===4&&t[0]===1&&t[3]===1||t.length===5&&t[0]===1&&t[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(e.mode==="cubic"&&!(t.length===2||t.length===4&&t[0]===1&&t[1]===1||t.length===4&&t[0]===1&&t[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},fd=(t,e,i)=>{e.every(s=>s>=0&&s<i||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let r=new Array(i).fill(1);return e.forEach((s,a)=>r[s]=t[a]),r},md=(t,e,i,r,s,a)=>{let[n,o,u]=i>10?[1,2,3]:[-1,t.length>1?1:-1,-1],d=t[0].dims.length;if(n>0&&t.length>n&&t[n].dims.length>0)t[n].getFloat32Array().forEach(p=>a.push(p));else if(e.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&t.length>o&&t[o].dims.length===1&&t[o].dims[0]>0){if(t[o].getFloat32Array().forEach(p=>r.push(p)),r.length!==0&&r.length!==d&&i>=18&&r.length!==e.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");hd(r,e),e.axes.length>0&&fd(r,e.axes,d).forEach((p,h)=>r[h]=p)}if(u>0&&t.length>u&&t[u].dims.length===1&&t[u].dims[0]>0&&(t[u].getBigInt64Array().forEach(p=>s.push(Number(p))),s.length!==0&&s.length!==d&&i>=18&&s.length!==e.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(e.axes.length>0){if(r.length!==0&&r.length!==e.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(s.length!==0&&s.length!==e.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof r<"u"&&typeof s<"u"&&r.length>0&&s.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},gs=(t,e,i,r)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${t}) * (${e});
  let whole = ${r}(big / (${i}));
  let fract = ${r}(big % (${i})) / ${r}(${i});
  return whole + fract;
`,gd=(t,e)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${e} { `+(()=>{switch(t){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${e}(xResized) / ${e}(xScale);
          } else {
            ${gs("xResized","lengthOriginal","lengthResized",e)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${e}(xResized) + 0.5) / ${e}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${e}(xResized) + 0.5) / ${e}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${gs("xResized","lengthOriginal - 1","lengthResized - 1",e)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${e}(roiStart) * ${e}(lengthOriginal - 1) +
                        (${e}(xResized) * ${e}(roiEnd - roiStart) * ${e}(lengthOriginal - 1)) /
                        ${e}(lengthResized - 1);
                  } else {
                    return 0.5 * ${e}(roiStart + roiEnd) * ${e}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${e}xScale * ${e}(lengthResized);
                  const adjustment = ${e}(lengthResized) / outputWidth;
                  const center = ${e}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${e}(xResized) + 0.5) / ${e}(xScale)) - 0.5;`;case"half_pixel":return`return ((${e}(xResized) + 0.5) / ${e}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${t} is not supported`)}})()+"}",yd=(t,e,i)=>`fn getNearestPixelFromOriginal(xOriginal: ${i}, isDownSample: bool) -> ${i} {`+(()=>{switch(t){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(e<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${t} is not supported`)}})()+"}",_d=(t,e,i)=>{let r=new Array(i).fill(0).concat(new Array(i).fill(1)),s=t.length===0?r:t.slice();return e.length>0?(e.forEach((a,n)=>{r[a]=s[n],r[n+i]=s[e.length+n]}),r):s},wd=(t,e,i,r)=>{let s=[];if(i.length>0)if(r.length>0){if(t.forEach(a=>s.push(a)),Math.max(...r)>t.length)throw new Error("axes is out of bound");r.forEach((a,n)=>s[a]=i[n])}else i.forEach(a=>s.push(a));else{if(e.length===0)throw new Error("Resize requires either scales or sizes.");s=t.map((a,n)=>Math.round(a*e[n]))}return s},bd=(t,e,i)=>{let r=(()=>{switch(i.keepAspectRatioPolicy){case"not_larger":return i.axes.length>0?Math.min(...i.axes.map(a=>e[a]),Number.MAX_VALUE):Math.min(...e,Number.MAX_VALUE);case"not_smaller":return i.axes.length>0?Math.max(...i.axes.map(a=>e[a]),Number.MIN_VALUE):Math.max(...e,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${i.keepAspectRatioPolicy} is not supported`)}})();e.fill(1,0,e.length);let s=t.slice();return i.axes.length>0?(i.axes.forEach(a=>e[a]=r),i.axes.forEach(a=>s[a]=Math.round(t[a]*e[a]))):(e.fill(r,0,e.length),s.forEach((a,n)=>s[n]=Math.round(a*e[n]))),s},$d=(t,e,i,r,s)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> array<${t.type.value}, ${i.length}> {
      var original_indices: array<${t.type.value}, ${i.length}>;
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var scale = ${Q("uniforms.scales","i",r)};
        var roi_low = ${Q("uniforms.roi","i",s)};
        var roi_hi = ${Q("uniforms.roi",`i + ${e.length}`,s)};
        if (scale == 1.0) {
          original_indices[i] = ${t.type.value}(output_index);
        } else {
          var input_shape_i = ${Q("uniforms.input_shape","i",e.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",i.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,vd=(t,e,i,r,s,a,n)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> ${t.type.indices} {
      var input_indices: ${t.type.indices};
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Q("uniforms.scales","i",s)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Q("uniforms.roi","i",a)};
          var roi_hi = ${Q("uniforms.roi",`i + ${i.length}`,a)};
          var input_shape_i = ${Q("uniforms.input_shape","i",i.length)};
          var output_shape_i = ${Q("uniforms.output_shape","i",r.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${n} || (original_idx >= 0 && original_idx < ${e.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${e.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${t.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,xd=(t,e)=>`
    fn checkInputIndices(input_indices: ${t.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${e.length}; i++) {
        var input_index = ${t.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Q("uniforms.input_shape","i",e.length)}) {
          return false;
        }
      }
      return true;
    }`,ys=(t,e,i,r)=>t.rank>r?`
    ${t.indicesSet("input_indices",e,"channel")};
    ${t.indicesSet("input_indices",i,"batch")};
`:"",Sd=(t,e,i,r,s)=>{let[a,n,o,u]=i.length===2?[-1,0,1,-1]:[0,2,3,1],d=t.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${t.type.indices};
      ${t.indicesSet("input_indices",n,`max(0, min(row, ${i[n]} - 1))`)};
      ${t.indicesSet("input_indices",o,`max(0, min(col, ${i[o]} - 1))`)};
      ${ys(t,u,a,2)}
      return ${t.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${e.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${n}];
      var col:${d} = originalIndices[${o}];
      ${r?`if (row < 0 || row > (${i[n]} - 1) || col < 0 || col > (${i[o]} - 1)) {
        return ${s};
      }`:""};
      row = max(0, min(row, ${i[n]} - 1));
      col = max(0, min(col, ${i[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${i.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${i.length>2?`u32(originalIndices[${a}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Td=(t,e,i,r,s,a,n,o,u,d)=>{let p=i.length===2,[h,g]=p?[0,1]:[2,3],y=t.type.value,_=w=>{let S=w===h?"row":"col";return`
      fn ${S}CubicInterpolation(input_indices: ${t.type.indices}, output_indices: ${e.type.indices}) -> ${y} {
        var output_index = ${e.indicesGet("output_indices",w)};
        var originalIdx: ${y} = getOriginalCoordinateFromResizedCoordinate(output_index, ${s[w]},
        ${r[w]}, ${i[w]}, ${a[w]}, ${a[w]} + ${i.length});
        var fractOriginalIdx: ${y} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${i[w]} - 1))) {
          return ${u};
        }
        var data: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${S}: ${y} = originalIdx + ${y}(i);
          if (${S} < 0 || ${S} >= ${i[w]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${S} = max(0, min(${S}, ${i[w]} - 1));`};
          }
        var input_indices_copy: ${t.type.indices} = input_indices;
          ${t.indicesSet("input_indices_copy",w,`u32(${S})`)};
          data[i + 1] = ${w===h?t.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${_(h)};
    ${_(g)};
  fn getCubicInterpolationCoefs(s: ${y}) -> array<${y}, 4> {
    var absS = abs(s);
    var coeffs: array<${y}, 4> = array<${y}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${y} = 1.0 - absS;
    var twoMinusAbsS: ${y} = 2.0 - absS;
    var onePlusAbsS: ${y} = 1.0 + absS;
    coeffs[0] = ((${n} * onePlusAbsS - 5 * ${n}) * onePlusAbsS + 8 * ${n}) * onePlusAbsS - 4 * ${n};
    coeffs[1] = ((${n} + 2) * absS - (${n} + 3)) * absS * absS + 1;
    coeffs[2] = ((${n} + 2) * oneMinusAbsS - (${n} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${n} * twoMinusAbsS - 5 * ${n}) * twoMinusAbsS + 8 * ${n}) * twoMinusAbsS - 4 * ${n};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${y}, 4>, coefs: array<${y}, 4>) -> ${y} {
    var coefsSum: ${y} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${e.type.indices}) -> ${y} {
    var input_indices: ${t.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Ed=(t,e,i,r,s)=>{let[a,n,o,u,d]=i.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],p=t.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${p} {
      var input_indices: ${t.type.indices};
      ${t.indicesSet("input_indices",n,`max(0, min(depth, ${i[n]} - 1))`)};
      ${t.indicesSet("input_indices",o,`max(0, min(height, ${i[o]} - 1))`)};
      ${t.indicesSet("input_indices",u,`max(0, min(width, ${i[u]} - 1))`)};
      ${ys(t,d,a,3)}
      return ${t.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${e.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${p} = originalIndices[${n}];
      var height:${p} = originalIndices[${o}];
      var width:${p} = originalIndices[${u}];
      ${r?`if (depth < 0 || depth > (${i[n]} - 1) || height < 0 || height > (${i[o]} - 1) || width < 0 || (width > ${i[u]} - 1)) {
      return ${s};
        }`:""};

    depth = max(0, min(depth, ${i[n]} - 1));
      height = max(0, min(height, ${i[o]} - 1));
      width = max(0, min(width, ${i[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${i.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${i.length>3?`u32(originalIndices[${a}])`:"0"};

      var x111: ${p} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${p} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${p} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${p} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${p} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${p} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${p} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${p} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${p} = abs(depth - ${p}(depth1));
      var dx2: ${p} = abs(${p}(depth2) - depth);
      var dy1: ${p} = abs(height - ${p}(height1));
      var dy2: ${p} = abs(${p}(height2) - height);
      var dz1: ${p} = abs(width - ${p}(width1));
      var dz2: ${p} = abs(${p}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Id=(t,e,i,r,s,a)=>{let n=t.dims,o=_d(a,e.axes,n.length),u=wd(n,r,s,e.axes),d=r.slice();r.length===0&&(d=n.map((b,T)=>b===0?1:u[T]/b),e.keepAspectRatioPolicy!=="stretch"&&(u=bd(n,d,e)));let p=X("output",t.dataType,u.length),h=P("input",t.dataType,n.length),g=M.size(u),y=n.length===u.length&&n.every((b,T)=>b===u[T]),_=e.coordinateTransformMode==="tf_crop_and_resize",w=e.extrapolationValue,S=h.type.value,$=b=>`
      ${y?"":`
      ${gd(e.coordinateTransformMode,S)};
      ${(()=>{switch(e.mode){case"nearest":return`
              ${xd(h,n)};
              ${yd(e.nearestMode,i,S)};
              ${vd(h,p,n,u,d.length,o.length,_)};
              `;case"linear":return`
              ${$d(p,n,u,d.length,o.length)};
              ${(()=>{if(n.length===2||n.length===4)return`${Sd(h,p,n,_,w)}`;if(n.length===3||n.length===5)return`${Ed(h,p,n,_,w)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(n.length===2||n.length===4)return`${Td(h,p,n,u,d,o,e.cubicCoeffA,_,e.extrapolationValue,e.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${b.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(h,p)}
      ${b.mainStart()}
        ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${y?"output[global_idx] = input[global_idx];":`
        let output_indices = ${p.offsetToIndices("global_idx")};
        var input_indices: ${h.type.indices};
        ${(()=>{switch(e.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${h.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${e.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${n.length===2||n.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${e.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${e.cacheKey}|${i}|${d.length>0?e.mode==="cubic"?d:d.length:""}|${s.length>0?s:""}|${o.length>0?o:""}|${y}|${e.mode==="nearest"?n.length:n}`,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:u,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},{type:1,data:d},{type:1,data:o},...ee(n,u)]})}},Cd=t=>{let e=t.customDataBuffer;return new Uint32Array(e,e.byteOffset,1)[0]},cf=(t,e)=>{let i=[],r=[],s=[],a=Cd(t);if(e.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");md(t.inputs,e,a,i,r,s),t.compute(Id(t.inputs[0],e,a,i,r,s),{inputs:[0]})},pf=t=>{let e=t.antialias,i=t.axes,r=t.coordinateTransformMode,s=t.cubicCoeffA,a=t.excludeOutside!==0,n=t.extrapolationValue,o=t.keepAspectRatioPolicy,u=t.mode,d=t.nearestMode===""?"simple":t.nearestMode;return ye({antialias:e,axes:i,coordinateTransformMode:r,cubicCoeffA:s,excludeOutside:a,extrapolationValue:n,keepAspectRatioPolicy:o,mode:u,nearestMode:d})}}),kd,Od,hf,d0=U(()=>{se(),ne(),oe(),kd=t=>{if(!t||t.length<3)throw new Error("layerNorm requires at least 3 inputs.");let e=t[0],i=t[1],r=t[2];if(e.dataType!==i.dataType||e.dataType!==r.dataType)throw new Error("All inputs must have the same data type");if(e.dims.length!==3&&e.dims.length!==2)throw new Error("Input must be 2D or 3D");if(i.dims.length!==3&&i.dims.length!==2)throw new Error("Skip must be 2D or 3D");let s=e.dims[e.dims.length-1],a=e.dims[e.dims.length-2];if(i.dims[i.dims.length-1]!==s)throw new Error("Skip must have the same hidden size as input");if(i.dims[i.dims.length-2]!==a)throw new Error("Skip must have the same sequence length as input");if(r.dims.length!==1)throw new Error("Gamma must be 1D");if(r.dims[r.dims.length-1]!==s)throw new Error("Gamma must have the same hidden size as input");if(t.length>3){let n=t[3];if(n.dims.length!==1)throw new Error("Beta must be 1D");if(n.dims[n.dims.length-1]!==s)throw new Error("Beta must have the same hidden size as input")}if(t.length>4){let n=t[4];if(n.dims.length!==1)throw new Error("Bias must be 1D");if(n.dims[n.dims.length-1]!==s)throw new Error("Bias must have the same hidden size as input")}},Od=(t,e,i,r)=>{let s=e.simplified,a=t[0].dims,n=M.size(a),o=a,u=n,d=a.slice(-1)[0],p=r?a.slice(0,-1).concat(1):[],h=!s&&t.length>3,g=t.length>4,y=r&&i>1,_=r&&i>2,w=i>3,S=64,$=Ie(d),b=[{type:12,data:u},{type:12,data:$},{type:12,data:d},{type:1,data:e.epsilon}],T=C=>{let z=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],A=[P("x",t[0].dataType,t[0].dims,$),P("skip",t[1].dataType,t[1].dims,$),P("gamma",t[2].dataType,t[2].dims,$)];h&&A.push(P("beta",t[3].dataType,t[3].dims,$)),g&&A.push(P("bias",t[4].dataType,t[4].dims,$)),A.push(X("output",t[0].dataType,o,$)),y&&A.push(X("mean_output",1,p)),_&&A.push(X("inv_std_output",1,p)),w&&A.push(X("input_skip_bias_sum",t[0].dataType,o,$));let x=Oe(t[0].dataType),D=Oe(1,$);return`

      ${C.registerUniforms(z).declareVariables(...A)}
      var<workgroup> sum_shared : array<${D}, ${S}>;
      var<workgroup> sum_squared_shared : array<${D}, ${S}>;

      ${C.mainStart([S,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${S};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${S};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${S-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${g?"bias[offset1d + i]":x+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${w?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Ft(x,$,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${S};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${vt("sum",$)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${vt("square_sum",$)} / f32(uniforms.hidden_size) ${s?"":"- mean * mean"} + uniforms.epsilon);
        ${y?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${s?"":`- ${x}(mean)`}) *
            ${x}(inv_std_dev) * gamma[offset1d + i]
            ${h?"+ beta[offset1d + i]":""};
        }
      }`},E=[{dims:o,dataType:t[0].dataType}];return i>1&&E.push({dims:p,dataType:1}),i>2&&E.push({dims:p,dataType:1}),i>3&&E.push({dims:a,dataType:t[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${$};${y};${_};${w}`,inputDependencies:t.map((C,z)=>"type")},getShaderSource:T,getRunData:()=>({outputs:E,dispatchGroup:{x:Math.ceil(u/d)},programUniforms:b})}},hf=(t,e)=>{kd(t.inputs);let i=[0];t.outputCount>1&&i.push(-3),t.outputCount>2&&i.push(-3),t.outputCount>3&&i.push(3),t.compute(Od(t.inputs,e,t.outputCount,!1),{outputs:i})}}),zd,di,Ad,_s,Md,Rd,ff,mf,c0=U(()=>{se(),ne(),Ce(),oe(),zd=(t,e)=>{if(!t||t.length<1)throw new Error("too few inputs");if(e.axes.length!==0){if(e.axes.length!==e.starts.length||e.axes.length!==e.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(e.starts.length!==e.ends.length)throw new Error("starts and ends must have the same length");t.slice(1).forEach((i,r)=>{if(t[r+1].dataType!==6&&t[r+1].dataType!==7)throw new Error(`Input ${r} must be an array of int32 or int64`)})},di=(t,e)=>{let i=[];if(t.length>e)if(t[e].dataType===7)t[e].getBigInt64Array().forEach(r=>i.push(Number(r)));else if(t[e].dataType===6)t[e].getInt32Array().forEach(r=>i.push(Number(r)));else throw new Error(`Input ${e} must be an array of int32 or int64`);return i},Ad=(t,e)=>{if(t.length>1){let i=di(t,1),r=di(t,2),s=di(t,3);return s.length===0&&(s=[...Array(t[0].dims.length).keys()]),ye({starts:i,ends:r,axes:s})}else return e},_s=(t,e,i,r,s)=>{let a=t;return t<0&&(a+=i[r[e]]),s[e]<0?Math.max(0,Math.min(a,i[r[e]]-1)):Math.max(0,Math.min(a,i[r[e]]))},Md=(t,e,i)=>`fn calculateInputIndices(output_indices: ${e.type.indices}) -> ${t.type.indices} {
          var input_indices: ${t.type.indices};
          var carry = 0u;
          for (var i = ${i.length-1}; i >= 0; i--) {
            let input_shape_i = ${Q("uniforms.input_shape","i",i.length)};
            let steps_i = ${Q("uniforms.steps","i",i.length)};
            let signs_i = ${Q("uniforms.signs","i",i.length)};
            let starts_i = ${Q("uniforms.starts","i",i.length)};
            var output_index = ${e.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${t.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Rd=(t,e)=>{let i=t[0].dims,r=M.size(i),s=e.axes.length>0?M.normalizeAxes(e.axes,i.length):[...Array(i.length).keys()],a=di(t,4);a.forEach($=>$!==0||(()=>{throw new Error("step cannot be 0")})),a.length===0&&(a=Array(s.length).fill(1));let n=e.starts.map(($,b)=>_s($,b,i,s,a)),o=e.ends.map(($,b)=>_s($,b,i,s,a));if(s.length!==n.length||s.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(s.length!==i.length)for(let $=0;$<i.length;++$)s.includes($)||(n.splice($,0,0),o.splice($,0,i[$]),a.splice($,0,1));let u=a.map($=>Math.sign($));a.forEach(($,b,T)=>{if($<0){let E=(o[b]-n[b])/$,C=n[b],z=C+E*a[b];n[b]=z,o[b]=C,T[b]=-$}});let d=i.slice(0);s.forEach(($,b)=>{d[$]=Math.ceil((o[$]-n[$])/a[$])});let p={dims:d,dataType:t[0].dataType},h=X("output",t[0].dataType,d.length),g=P("input",t[0].dataType,t[0].dims.length),y=M.size(d),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:n.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:a.length}],w=[{type:12,data:y},{type:12,data:n},{type:6,data:u},{type:12,data:a},...ee(t[0].dims,d)],S=$=>`
      ${$.registerUniforms(_).declareVariables(g,h)}
        ${Md(g,h,i)}
        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${h.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${h.setByOffset("global_idx",g.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${n.length}_${a.length}`,inputDependencies:["rank"]},getShaderSource:S,getRunData:()=>({outputs:[p],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:w})}},ff=(t,e)=>{zd(t.inputs,e);let i=Ad(t.inputs,e);t.compute(Rd(t.inputs,i),{inputs:[0]})},mf=t=>{let e=t.starts,i=t.ends,r=t.axes;return ye({starts:e,ends:i,axes:r})}}),Dd,Nd,gf,yf,p0=U(()=>{se(),ne(),Ce(),xt(),oe(),Dd=t=>{if(!t||t.length!==1)throw new Error("Softmax op requires 1 input.")},Nd=(t,e)=>{let i=t.inputs[0],r=i.dims,s=M.size(r),a=r.length,n=M.normalizeAxis(e.axis,a),o=n<r.length-1,u,d=[];o?(d=Array.from({length:a},(A,x)=>x),d[n]=a-1,d[a-1]=n,u=t.compute(We(i,d),{inputs:[i],outputs:[-1]})[0]):u=i;let p=u.dims,h=p[a-1],g=s/h,y=Ie(h),_=h/y,w=64;g===1&&(w=256);let S=(A,x)=>x===4?`max(max(${A}.x, ${A}.y), max(${A}.z, ${A}.w))`:x===2?`max(${A}.x, ${A}.y)`:x===3?`max(max(${A}.x, ${A}.y), ${A}.z)`:A,$=P("x",u.dataType,u.dims,y),b=X("result",u.dataType,u.dims,y),T=$.type.value,E=Oe(u.dataType)==="f32"?`var threadMax = ${T}(-3.4028234663852886e+38f);`:`var threadMax = ${T}(-65504.0h);`,C=A=>`
      var<workgroup> rowMaxShared : ${T};
      var<workgroup> rowSumShared : ${T};
      var<workgroup> threadShared : array<${T}, ${w}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${T} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${T}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${A.registerUniform("packedCols","i32").declareVariables($,b)}
      ${A.mainStart(w)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${w};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${E}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${T}(${S("threadShared[0]",y)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${T}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${T}(${vt("threadShared[0]",y)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${T}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,z=t.compute({name:"Softmax",shaderCache:{hint:`${y};${w}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:p,dataType:u.dataType}],dispatchGroup:{x:g},programUniforms:[{type:6,data:_}]}),getShaderSource:C},{inputs:[u],outputs:[o?-1:0]})[0];o&&t.compute(We(z,d),{inputs:[z]})},gf=(t,e)=>{Dd(t.inputs),Nd(t,e)},yf=t=>ye({axis:t.axis})}),ws,Pd,Ld,Bd,_f,h0=U(()=>{se(),ne(),oe(),ws=t=>Array.from(t.getBigInt64Array(),Number),Pd=t=>{if(!t||t.length!==2)throw new Error("Tile requires 2 inputs.");if(t[0].dataType!==1&&t[0].dataType!==10&&t[0].dataType!==6&&t[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(t[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(t[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(ws(t[1]).length!==t[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Ld=(t,e)=>{let i=[];for(let r=0;r<t.length;++r)i.push(t[r]*e[r]);return i},Bd=(t,e)=>{let i=t[0].dims,r=e??ws(t[1]),s=Ld(i,r),a=M.size(s),n=t[0].dataType,o=P("input",n,i.length),u=X("output",n,s.length),d=p=>`
      const inputShape = ${o.indices(...i)};
      ${p.registerUniform("output_size","u32").declareVariables(o,u)}
      ${p.mainStart()}
      ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${i.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${r}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:s,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},...ee(t[0].dims,s)]}),getShaderSource:d}},_f=t=>{Pd(t.inputs),t.compute(Bd(t.inputs),{inputs:[0]})}}),Gd,Ud,wf,f0=U(()=>{se(),ne(),oe(),Gd=(t,e,i,r,s)=>{let a=X("output_data",s,i.length,4),n=P("a_data",e[1].dataType,e[1].dims.length,4),o=P("b_data",e[2].dataType,e[2].dims.length,4),u=P("c_data",e[0].dataType,e[0].dims.length,4),d,p=(h,g,y)=>`select(${g}, ${h}, ${y})`;if(!r)d=a.setByOffset("global_idx",p(n.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let h=(g,y,_="")=>{let w=`a_data[index_a${y}][component_a${y}]`,S=`b_data[index_b${y}][component_b${y}]`,$=`bool(c_data[index_c${y}] & (0xffu << (component_c${y} * 8)))`;return`
            let output_indices${y} = ${a.offsetToIndices(`global_idx * 4u + ${y}u`)};
            let offset_a${y} = ${n.broadcastedIndicesToOffset(`output_indices${y}`,a)};
            let offset_b${y} = ${o.broadcastedIndicesToOffset(`output_indices${y}`,a)};
            let offset_c${y} = ${u.broadcastedIndicesToOffset(`output_indices${y}`,a)};
            let index_a${y} = offset_a${y} / 4u;
            let index_b${y} = offset_b${y} / 4u;
            let index_c${y} = offset_c${y} / 4u;
            let component_a${y} = offset_a${y} % 4u;
            let component_b${y} = offset_b${y} % 4u;
            let component_c${y} = offset_c${y} % 4u;
            ${g}[${y}] = ${_}(${p(w,S,$)});
          `};s===9?d=`
            var data = vec4<u32>(0);
            ${h("data",0,"u32")}
            ${h("data",1,"u32")}
            ${h("data",2,"u32")}
            ${h("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${h("output_data[global_idx]",0)}
            ${h("output_data[global_idx]",1)}
            ${h("output_data[global_idx]",2)}
            ${h("output_data[global_idx]",3)}
          `}return`
        ${t.registerUniform("vec_size","u32").declareVariables(u,n,o,a)}
        ${t.mainStart()}
        ${t.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},Ud=t=>{let e=t[1].dims,i=t[2].dims,r=t[0].dims,s=t[1].dataType,a=!(M.areEqual(e,i)&&M.areEqual(i,r)),n=e,o=M.size(e);if(a){let d=jt.calcShape(jt.calcShape(e,i,!1),r,!1);if(!d)throw new Error("Can't perform where op on the given tensors");n=d,o=M.size(n)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>Gd(d,t,n,a,s),getRunData:()=>({outputs:[{dims:n,dataType:s}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...ee(r,e,i,n)]})}},wf=t=>{t.compute(Ud(t.inputs))}}),bf,m0=U(()=>{ky(),sa(),Oy(),zy(),Ay(),My(),Ry(),By(),Uy(),Wy(),Vy(),Hy(),qy(),Fy(),jy(),Ky(),Zy(),Yy(),Xy(),Qy(),Jy(),e0(),t0(),i0(),r0(),Lh(),s0(),a0(),n0(),o0(),l0(),ra(),u0(),Vh(),d0(),c0(),p0(),Uh(),h0(),xt(),aa(),f0(),bf=new Map([["Abs",[pp]],["Acos",[hp]],["Acosh",[fp]],["Add",[Kp]],["ArgMax",[lp,Ms]],["ArgMin",[op,Ms]],["Asin",[mp]],["Asinh",[gp]],["Atan",[yp]],["Atanh",[_p]],["Attention",[up]],["AveragePool",[Qh,Xh]],["BatchNormalization",[dp]],["BiasAdd",[cp]],["BiasSplitGelu",[jp]],["Cast",[bp,wp]],["Ceil",[vp]],["Clip",[$p]],["Concat",[sh,ah]],["Conv",[Bs,Ls]],["ConvTranspose",[mh,fh]],["Cos",[xp]],["Cosh",[Sp]],["CumSum",[gh,yh]],["DepthToSpace",[_h,wh]],["DequantizeLinear",[nf,of]],["Div",[Zp]],["Einsum",[bh,$h]],["Elu",[Tp,mi]],["Equal",[Yp]],["Erf",[Ep]],["Exp",[Ip]],["Expand",[vh]],["FastGelu",[xh]],["Floor",[Cp]],["FusedConv",[Bs,Ls]],["Gather",[Th,Sh]],["GatherElements",[zh,Oh]],["GatherBlockQuantized",[Ch,kh]],["GatherND",[Eh,Ih]],["Gelu",[kp]],["Gemm",[Mh,Ah]],["GlobalAveragePool",[ef,Jh]],["GlobalMaxPool",[af,sf]],["Greater",[eh]],["GreaterOrEqual",[ih]],["GridSample",[Rh,Dh]],["GroupQueryAttention",[Hh]],["HardSigmoid",[Pp,Np]],["InstanceNormalization",[qh]],["LayerNormalization",[Fh]],["LeakyRelu",[Op,mi]],["Less",[th]],["LessOrEqual",[rh]],["Log",[qp]],["MatMul",[jh]],["MatMulNBits",[Kh,Zh]],["MaxPool",[tf,rf]],["Mul",[Xp]],["MultiHeadAttention",[Ph,Nh]],["Neg",[Ap]],["Not",[zp]],["Pad",[Yh]],["Pow",[Qp]],["QuickGelu",[Fp,mi]],["Range",[lf]],["Reciprocal",[Mp]],["ReduceMin",[ip]],["ReduceMean",[Xc]],["ReduceMax",[tp]],["ReduceSum",[sp]],["ReduceProd",[rp]],["ReduceL1",[Qc]],["ReduceL2",[Jc]],["ReduceLogSum",[np]],["ReduceLogSumExp",[ep]],["ReduceSumSquare",[ap]],["Relu",[Rp]],["Resize",[cf,pf]],["RotaryEmbedding",[Wh]],["ScatterND",[df,uf]],["Sigmoid",[Dp]],["Sin",[Lp]],["Sinh",[Bp]],["Slice",[ff,mf]],["SkipLayerNormalization",[hf]],["Split",[Bh,Gh]],["Sqrt",[Gp]],["Softmax",[gf,yf]],["Sub",[Jp]],["Tan",[Up]],["Tanh",[Wp]],["ThresholdedRelu",[Hp,mi]],["Tile",[_f]],["Transpose",[Bc,Gc]],["Where",[wf]]])}),$f,g0=U(()=>{He(),ut(),oe(),$f=class{constructor(t){this.backend=t,this.repo=new Map,this.attributesBound=!1}getArtifact(t){return this.repo.get(t)}setArtifact(t,e){this.repo.set(t,e)}run(t,e,i,r,s){st(t.programInfo.name);let a=this.backend.device,n=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of e)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of i)o.push({binding:o.length,resource:{buffer:d.buffer}});s&&o.push({binding:o.length,resource:s});let u=a.createBindGroup({layout:t.computePipeline.getBindGroupLayout(0),entries:o,label:t.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:t.computePipeline,bindGroup:u,dispatchGroup:r};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}n.setPipeline(t.computePipeline),n.setBindGroup(0,u),n.dispatchWorkgroups(...r),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Je(t.programInfo.name)}dispose(){}build(t,e){st(t.name);let i=this.backend.device,r=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{i.features.has(d.feature)&&r.push(`enable ${d.extension};`)});let s=Lc(e,this.backend.device.limits),a=t.getShaderSource(s),n=`${r.join(`
`)}
${s.additionalImplementations}
${a}`,o=i.createShaderModule({code:n,label:t.name});he("verbose",()=>`[WebGPU] ${t.name} shader code: ${n}`);let u=i.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:t.name});return Je(t.name),{programInfo:t,computePipeline:u,uniformVariablesInfo:s.variablesInfo}}normalizeDispatchGroupSize(t){let e=typeof t=="number"?t:t.x,i=typeof t=="number"?1:t.y||1,r=typeof t=="number"?1:t.z||1,s=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(e<=s&&i<=s&&r<=s)return[e,i,r];let a=e*i*r,n=Math.ceil(Math.sqrt(a));if(n>s){if(n=Math.ceil(Math.cbrt(a)),n>s)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[n,n,n]}else return[n,n,1]}}}),vf={};Zt(vf,{WebGpuBackend:()=>xf});var Wd,Vd,Hd,xf,y0=U(()=>{He(),se(),ut(),Mc(),Iy(),m0(),g0(),Wd=(t,e)=>{if(e.length!==t.length)throw new Error(`inputDependencies length ${e.length} is not equal to inputTensors length ${t.length}.`);let i=[];for(let r=0;r<t.length;++r){let s=t[r].dataType;switch(e[r]){case"none":{i.push("");break}case"type":{i.push(`${s}`);break}case"rank":{let a=t[r].dims.length;i.push(`${s};${a}`);break}case"dims":{let a=t[r].dims.join(",");i.push(`${s};${a}`);break}default:throw new Error(`unsupported input dependency: ${e[r]}`)}}return i.join("|")},Vd=(t,e,i)=>{var s,a;let r=t.name;return(s=t.shaderCache)!=null&&s.hint&&(r+="["+t.shaderCache.hint+"]"),r+=":"+i+`:${Wd(e,((a=t.shaderCache)==null?void 0:a.inputDependencies)??new Array(e.length).fill("dims"))}`,r},Hd=class{constructor(t){t&&(this.architecture=t.architecture,this.vendor=t.vendor)}isArchitecture(t){return this.architecture===t}isVendor(t){return this.vendor===t}},xf=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let t=this.kernelCustomData.get(this.currentKernelId);return t||(t={},this.kernelCustomData.set(this.currentKernelId,t)),t}async initialize(t,e){this.env=t;let i=[],r={requiredLimits:{maxComputeWorkgroupStorageSize:e.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:e.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:e.limits.maxStorageBufferBindingSize,maxBufferSize:e.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:e.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:e.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:e.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:e.limits.maxComputeWorkgroupSizeZ},requiredFeatures:i},s=a=>e.features.has(a)&&i.push(a)&&!0;s("chromium-experimental-timestamp-query-inside-passes")||s("timestamp-query"),s("shader-f16"),s("subgroups"),this.device=await e.requestDevice(r),this.adapterInfo=new Hd(e.info||await e.requestAdapterInfo()),this.gpuDataManager=Nc(this),this.programManager=new $f(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Js(t.logLevel,!!t.debug),this.device.onuncapturederror=a=>{a.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${a.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:e,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let t=this.getCommandEncoder(),e={};this.queryType==="at-passes"&&(e.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=t.beginComputePass(e)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;st(),this.endComputePass();let t;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),t=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(t,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,t,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&t.mapAsync(GPUMapMode.READ).then(()=>{var r;let e=new BigUint64Array(t.getMappedRange()),i=this.pendingQueries.get(t);for(let s=0;s<e.length/2;s++){let a=i[s],n=a.kernelId,o=this.kernels.get(n),u=o.kernelType,d=o.kernelName,p=a.programName,h=a.inputTensorViews,g=a.outputTensorViews,y=e[s*2],_=e[s*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=y);let w=Number(y-this.queryTimeBase),S=Number(_-this.queryTimeBase);if(!Number.isSafeInteger(w)||!Number.isSafeInteger(S))throw new RangeError("incorrect timestamp range");if((r=this.env.webgpu.profiling)!=null&&r.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:h.map($=>({dims:$.dims,dataType:lt($.dataType)})),outputsMetadata:g.map($=>({dims:$.dims,dataType:lt($.dataType)})),kernelId:n,kernelType:u,kernelName:d,programName:p,startTime:w,endTime:S});else{let $="";h.forEach((T,E)=>{$+=`input[${E}]: [${T.dims}] | ${lt(T.dataType)}, `});let b="";g.forEach((T,E)=>{b+=`output[${E}]: [${T.dims}] | ${lt(T.dataType)}, `}),console.log(`[profiling] kernel "${n}|${u}|${d}|${p}" ${$}${b}start time: ${w} ns, execution time: ${S-w} ns`)}Yi("GPU",`${p}::${y}::${_}`)}t.unmap(),this.pendingQueries.delete(t)}),Je()}run(t,e,i,r,s,a){st(t.name);let n=[];for(let b=0;b<e.length;++b){let T=e[b].data;if(T===0)continue;let E=this.gpuDataManager.get(T);if(!E)throw new Error(`no GPU data for input: ${T}`);n.push(E)}let{outputs:o,dispatchGroup:u,programUniforms:d}=t.getRunData(e),p=i.length===0?o.map((b,T)=>T):i;if(p.length!==o.length)throw new Error(`Output size ${p.length} must be equal to ${o.length}.`);let h=[],g=[];for(let b=0;b<o.length;++b){if(!Number.isInteger(p[b])||p[b]<-3||p[b]>=a)throw new Error(`Invalid output index: ${p[b]}`);if(p[b]===-3)continue;let T=p[b]===-1,E=p[b]===-2,C=T||E?s(o[b].dataType,o[b].dims):r(p[b],o[b].dataType,o[b].dims);if(h.push(C),C.data===0)continue;let z=this.gpuDataManager.get(C.data);if(!z)throw new Error(`no GPU data for output: ${C.data}`);if(T&&this.temporaryData.push(z),E){let A=this.kernelPersistentData.get(this.currentKernelId);A||(A=[],this.kernelPersistentData.set(this.currentKernelId,A)),A.push(z)}g.push(z)}if(n.length!==e.length||g.length!==h.length){if(g.length===0)return Je(t.name),h;throw new Error(`Program ${t.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let y;if(d){let b=0,T=[];d.forEach(A=>{let x=typeof A.data=="number"?[A.data]:A.data;if(x.length===0)return;let D=A.type===10?2:4,L,F;A.type===10?(F=x.length>4?16:x.length>2?8:x.length*D,L=x.length>4?16:D*x.length):(F=x.length<=2?x.length*D:16,L=16),b=Math.ceil(b/F)*F,T.push(b);let q=A.type===10?8:4;b+=x.length>4?Math.ceil(x.length/q)*L:x.length*D});let E=16;b=Math.ceil(b/E)*E;let C=new ArrayBuffer(b);d.forEach((A,x)=>{let D=T[x],L=typeof A.data=="number"?[A.data]:A.data;if(A.type===6)new Int32Array(C,D,L.length).set(L);else if(A.type===12)new Uint32Array(C,D,L.length).set(L);else if(A.type===10)new Uint16Array(C,D,L.length).set(L);else if(A.type===1)new Float32Array(C,D,L.length).set(L);else throw new Error(`Unsupported uniform type: ${lt(A.type)}`)});let z=this.gpuDataManager.create(b,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(z.buffer,0,C,0,b),this.gpuDataManager.release(z.id),y={offset:0,size:b,buffer:z.buffer}}let _=this.programManager.normalizeDispatchGroupSize(u),w=_[1]===1&&_[2]===1,S=Vd(t,e,w),$=this.programManager.getArtifact(S);if($||($=this.programManager.build(t,_),this.programManager.setArtifact(S,$),he("info",()=>`[artifact] key: ${S}, programName: ${t.name}`)),d&&$.uniformVariablesInfo){if(d.length!==$.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${$.uniformVariablesInfo.length}, got ${d.length} in program "${$.programInfo.name}".`);for(let b=0;b<d.length;b++){let T=d[b],E=T.type,C=typeof T.data=="number"?1:T.data.length,[z,A]=$.uniformVariablesInfo[b];if(E!==z||C!==A)throw new Error(`Uniform variable ${b} mismatch: expect type ${z} with size ${A}, got type ${E} with size ${C} in program "${$.programInfo.name}".`)}}if(he("info",()=>`[ProgramManager] run "${t.name}" (key=${S}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let b={kernelId:this.currentKernelId,programName:$.programInfo.name,inputTensorViews:e,outputTensorViews:h};this.pendingKernels.push(b),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(b)}return this.programManager.run($,n,g,_,y),Je(t.name),h}upload(t,e){this.gpuDataManager.upload(t,e)}memcpy(t,e){this.gpuDataManager.memcpy(t,e)}async download(t,e){await this.gpuDataManager.download(t,e)}alloc(t){return this.gpuDataManager.create(t).id}free(t){return this.gpuDataManager.release(t)}createKernel(t,e,i,r){let s=bf.get(t);if(!s)throw new Error(`kernel not implemented: ${t}`);let a={kernelType:t,kernelName:r,kernelEntry:s[0],attributes:[s[1],i]};this.kernels.set(e,a)}releaseKernel(t){let e=this.kernelPersistentData.get(t);if(e){for(let i of e)this.gpuDataManager.release(i.id);this.kernelPersistentData.delete(t)}this.kernelCustomData.delete(t),this.kernels.delete(t)}computeKernel(t,e,i){let r=this.kernels.get(t);if(!r)throw new Error(`kernel not created: ${t}`);let s=r.kernelType,a=r.kernelName,n=r.kernelEntry,o=r.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${s}] ${a}" is not allowed to be called recursively`);this.currentKernelId=t,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),he("info",()=>`[WebGPU] Start to run kernel "[${s}] ${a}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),n(e,o[1]),0}catch(d){return i.push(Promise.resolve(`[WebGPU] Kernel "[${s}] ${a}" failed. ${d}`)),1}finally{u&&i.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${s}] ${a}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(t,e,i,r){let s=this.sessionExternalDataMapping.get(t);s||(s=new Map,this.sessionExternalDataMapping.set(t,s));let a=s.get(e),n=this.gpuDataManager.registerExternalBuffer(i,r,a);return s.set(e,[n,i]),n}unregisterBuffers(t){let e=this.sessionExternalDataMapping.get(t);e&&(e.forEach(i=>this.gpuDataManager.unregisterExternalBuffer(i[0])),this.sessionExternalDataMapping.delete(t))}getBuffer(t){let e=this.gpuDataManager.get(t);if(!e)throw new Error(`no GPU data for buffer: ${t}`);return e.buffer}createDownloader(t,e,i){return async()=>{let r=await Os(this,t,e);return ea(r.buffer,i)}}writeTimestamp(t){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,t)}setQueryType(){var t;this.queryType="none",(((t=this.env.webgpu.profiling)==null?void 0:t.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){he("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){he("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){he("info","replay"),this.sessionStatus="replaying";let t=this.capturedCommandList.get(this.currentSessionId),e=this.capturedPendingKernels.get(this.currentSessionId),i=t.length;this.pendingKernels=[];for(let r=0;r<i;r++){let s=this.getComputePassEncoder(),a=t[r];this.writeTimestamp(this.pendingDispatchNumber*2),s.setPipeline(a.computePipeline),s.setBindGroup(0,a.bindGroup),s.dispatchWorkgroups(...a.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(e[r]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(t){this.unregisterBuffers(t),this.capturedCommandList.has(t)&&this.capturedCommandList.delete(t),this.capturedPendingKernels.has(t)&&this.capturedPendingKernels.delete(t),this.gpuDataManager.onReleaseSession(t)}onRunStart(t){this.currentSessionId=t,this.setQueryType()}}}),Sf={};Zt(Sf,{init:()=>Tf});var qi,qd,Tf,_0=U(()=>{se(),ut(),ne(),Ey(),qi=class Ef{constructor(e,i,r,s){this.module=e,this.dataType=i,this.data=r,this.dims=s}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let e=M.size(this.dims);return e===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,e)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let e=M.size(this.dims);return e===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,e)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let e=M.size(this.dims);return e===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,e)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let e=M.size(this.dims);return e===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,e)}reshape(e){if(M.size(e)!==M.size(this.dims))throw new Error("Invalid new shape");return new Ef(this.module,this.dataType,this.data,e)}},qd=class{constructor(t,e,i){this.module=t,this.backend=e,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=e.adapterInfo;let r=t.PTR_SIZE,s=i/t.PTR_SIZE,a=r===4?"i32":"i64";this.opKernelContext=Number(t.getValue(r*s++,a));let n=Number(t.getValue(r*s++,a));this.outputCount=Number(t.getValue(r*s++,a)),this.customDataOffset=Number(t.getValue(r*s++,"*")),this.customDataSize=Number(t.getValue(r*s++,a));let o=[];for(let u=0;u<n;u++){let d=Number(t.getValue(r*s++,a)),p=Number(t.getValue(r*s++,"*")),h=Number(t.getValue(r*s++,a)),g=[];for(let y=0;y<h;y++)g.push(Number(t.getValue(r*s++,a)));o.push(new qi(t,d,p,g))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(t,e){var n;let i=((n=e==null?void 0:e.inputs)==null?void 0:n.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,r=(e==null?void 0:e.outputs)??[],s=(o,u,d)=>new qi(this.module,u,this.output(o,d),d),a=(o,u)=>{let d=Mt(o,u);if(!d)throw new Error(`Unsupported data type: ${o}`);let p=d>0?this.backend.gpuDataManager.create(d).id:0;return new qi(this.module,o,p,u)};return this.backend.run(t,i,r,s,a,this.outputCount)}output(t,e){let i=this.module.stackSave();try{let r=this.module.PTR_SIZE,s=r===4?"i32":"i64",a=this.module.stackAlloc((1+e.length)*r);this.module.setValue(a,e.length,s);for(let n=0;n<e.length;n++)this.module.setValue(a+r*(n+1),e[n],s);return this.module._JsepOutput(this.opKernelContext,t,a)}catch(r){throw new Error(`Failed to generate kernel's output[${t}] with dims [${e}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${r}`)}finally{this.module.stackRestore(i)}}},Tf=async(t,e,i,r)=>{let s=e.jsepInit;if(!s)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(t==="webgpu"){let a=(y0(),wi(vf)).WebGpuBackend,n=new a;await n.initialize(i,r),s("webgpu",[n,o=>n.alloc(Number(o)),o=>n.free(o),(o,u,d,p=!1)=>{if(p)he("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),n.memcpy(Number(o),Number(u));else{he("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let h=e.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));n.upload(Number(u),h)}},async(o,u,d)=>{he("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await n.download(Number(o),()=>e.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>n.createKernel(o,Number(u),d,e.UTF8ToString(e._JsepGetNodeName(Number(u)))),o=>n.releaseKernel(o),(o,u,d,p)=>{he("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let h=new qd(e,n,Number(u));return n.computeKernel(Number(o),h,p)},()=>n.captureBegin(),()=>n.captureEnd(),()=>n.replay()])}else{let a=new Dc(i);s("webnn",[a,()=>a.reserveTensorId(),n=>a.releaseTensorId(n),async(n,o,u,d,p)=>a.ensureTensor(n,o,u,d,p),(n,o)=>{a.uploadTensor(n,o)},async(n,o)=>a.downloadTensor(n,o),(n,o)=>a.registerMLContext(n,o),!!i.trace])}}}),Fd,ca,pa,wt,jd,bs,rr,ha,fa,$s,ma,ga,ya,If=U(()=>{He(),xy(),Sy(),se(),Bt(),Zs(),kc(),Fd=(t,e)=>{ve()._OrtInit(t,e)!==0&&_e("Can't initialize onnxruntime.")},ca=async t=>{Fd(t.wasm.numThreads,Qi(t.logLevel))},pa=async(t,e)=>{var r,s;(s=(r=ve()).asyncInit)==null||s.call(r);let i=t.webgpu.adapter;if(e==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(i){if(typeof i.limits!="object"||typeof i.features!="object"||typeof i.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=t.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let n=t.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(i=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:n}),!i)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(e==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let a=(_0(),wi(Sf)).init;e==="webgpu"&&await a("webgpu",ve(),t,i),e==="webnn"&&await a("webnn",ve(),t)}},wt=new Map,jd=t=>{let e=ve(),i=e.stackSave();try{let r=e.PTR_SIZE,s=e.stackAlloc(2*r);e._OrtGetInputOutputCount(t,s,s+r)!==0&&_e("Can't get session input/output count.");let a=r===4?"i32":"i64";return[Number(e.getValue(s,a)),Number(e.getValue(s+r,a))]}finally{e.stackRestore(i)}},bs=(t,e)=>{let i=ve(),r=i.stackSave(),s=0;try{let a=i.PTR_SIZE,n=i.stackAlloc(2*a);i._OrtGetInputOutputMetadata(t,e,n,n+a)!==0&&_e("Can't get session input/output metadata.");let o=Number(i.getValue(n,"*"));s=Number(i.getValue(n+a,"*"));let u=i.HEAP32[s/4];if(u===0)return[o,0];let d=i.HEAPU32[s/4+1],p=[];for(let h=0;h<d;h++){let g=Number(i.getValue(s+8+h*a,"*"));p.push(g!==0?i.UTF8ToString(g):Number(i.getValue(s+8+(h+d)*a,"*")))}return[o,u,p]}finally{i.stackRestore(r),s!==0&&i._OrtFree(s)}},rr=t=>{let e=ve(),i=e._malloc(t.byteLength);if(i===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${t.byteLength}.`);return e.HEAPU8.set(t,i),[i,t.byteLength]},ha=async(t,e)=>{var h,g,y,_;let i,r,s=ve();Array.isArray(t)?[i,r]=t:t.buffer===s.HEAPU8.buffer?[i,r]=[t.byteOffset,t.byteLength]:[i,r]=rr(t);let a=0,n=0,o=0,u=[],d=[],p=[];try{if([n,u]=await Cc(e),(e==null?void 0:e.externalData)&&s.mountExternalData){let x=[];for(let D of e.externalData){let L=typeof D=="string"?D:D.path;x.push(Qs(typeof D=="string"?D:D.data).then(F=>{s.mountExternalData(L,F)}))}await Promise.all(x)}for(let x of(e==null?void 0:e.executionProviders)??[])if((typeof x=="string"?x:x.name)==="webnn"){if(s.shouldTransferToMLTensor=!1,typeof x!="string"){let D=x,L=D==null?void 0:D.context,F=D==null?void 0:D.gpuDevice,q=D==null?void 0:D.deviceType,Z=D==null?void 0:D.powerPreference;L?s.currentContext=L:F?s.currentContext=await s.webnnCreateMLContext(F):s.currentContext=await s.webnnCreateMLContext({deviceType:q,powerPreference:Z})}else s.currentContext=await s.webnnCreateMLContext();break}a=await s._OrtCreateSession(i,r,n),(h=s.webgpuOnCreateSession)==null||h.call(s,a),a===0&&_e("Can't create a session."),(g=s.jsepOnCreateSession)==null||g.call(s),s.currentContext&&(s.webnnRegisterMLContext(a,s.currentContext),s.currentContext=void 0,s.shouldTransferToMLTensor=!0);let[w,S]=jd(a),$=!!(e!=null&&e.enableGraphCapture),b=[],T=[],E=[],C=[],z=[];for(let x=0;x<w;x++){let[D,L,F]=bs(a,x);D===0&&_e("Can't get an input name."),d.push(D);let q=s.UTF8ToString(D);b.push(q),E.push(L===0?{name:q,isTensor:!1}:{name:q,isTensor:!0,type:lt(L),shape:F})}for(let x=0;x<S;x++){let[D,L,F]=bs(a,x+w);D===0&&_e("Can't get an output name."),p.push(D);let q=s.UTF8ToString(D);T.push(q),C.push(L===0?{name:q,isTensor:!1}:{name:q,isTensor:!0,type:lt(L),shape:F});{if($&&(e==null?void 0:e.preferredOutputLocation)===void 0){z.push("gpu-buffer");continue}let Z=typeof(e==null?void 0:e.preferredOutputLocation)=="string"?e.preferredOutputLocation:((y=e==null?void 0:e.preferredOutputLocation)==null?void 0:y[q])??"cpu",R=s.webnnIsGraphOutput;if(Z==="cpu"&&R&&R(a,q)){z.push("ml-tensor-cpu-output");continue}if(Z!=="cpu"&&Z!=="cpu-pinned"&&Z!=="gpu-buffer"&&Z!=="ml-tensor")throw new Error(`Not supported preferred output location: ${Z}.`);if($&&Z!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${Z}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);z.push(Z)}}let A=null;return z.some(x=>x==="gpu-buffer"||x==="ml-tensor"||x==="ml-tensor-cpu-output")&&(o=s._OrtCreateBinding(a),o===0&&_e("Can't create IO binding."),A={handle:o,outputPreferredLocations:z,outputPreferredLocationsEncoded:z.map(x=>x==="ml-tensor-cpu-output"?"ml-tensor":x).map(x=>Cs(x))}),wt.set(a,[a,d,p,A,$,!1]),[a,b,T,E,C]}catch(w){throw d.forEach(S=>s._OrtFree(S)),p.forEach(S=>s._OrtFree(S)),o!==0&&s._OrtReleaseBinding(o)!==0&&_e("Can't release IO binding."),a!==0&&s._OrtReleaseSession(a)!==0&&_e("Can't release session."),w}finally{s._free(i),n!==0&&s._OrtReleaseSessionOptions(n)!==0&&_e("Can't release session options."),u.forEach(w=>s._free(w)),(_=s.unmountExternalData)==null||_.call(s)}},fa=t=>{var u,d,p;let e=ve(),i=wt.get(t);if(!i)throw new Error(`cannot release session. invalid session id: ${t}`);let[r,s,a,n,o]=i;n&&(o&&e._OrtClearBoundOutputs(n.handle)!==0&&_e("Can't clear bound outputs."),e._OrtReleaseBinding(n.handle)!==0&&_e("Can't release IO binding.")),(u=e.jsepOnReleaseSession)==null||u.call(e,t),(d=e.webnnOnReleaseSession)==null||d.call(e,t),(p=e.webgpuOnReleaseSession)==null||p.call(e,t),s.forEach(h=>e._OrtFree(h)),a.forEach(h=>e._OrtFree(h)),e._OrtReleaseSession(r)!==0&&_e("Can't release session."),wt.delete(t)},$s=async(t,e,i,r,s,a,n=!1)=>{if(!t){e.push(0);return}let o=ve(),u=o.PTR_SIZE,d=t[0],p=t[1],h=t[3],g=h,y,_;if(d==="string"&&(h==="gpu-buffer"||h==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(n&&h!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(h==="gpu-buffer"){let $=t[2].gpuBuffer;_=Mt(At(d),p);{let b=o.jsepRegisterBuffer;if(!b)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');y=b(r,a,$,_)}}else if(h==="ml-tensor"){let $=t[2].mlTensor;_=Mt(At(d),p);let b=o.webnnRegisterMLTensor;if(!b)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');y=b(r,$,At(d),p)}else{let $=t[2];if(Array.isArray($)){_=u*$.length,y=o._malloc(_),i.push(y);for(let b=0;b<$.length;b++){if(typeof $[b]!="string")throw new TypeError(`tensor data at index ${b} is not a string`);o.setValue(y+b*u,Xe($[b],i),"*")}}else{let b=o.webnnIsGraphInput,T=o.webnnIsGraphOutput;if(d!=="string"&&b&&T){let E=o.UTF8ToString(s);if(b(r,E)||T(r,E)){let C=At(d);_=Mt(C,p),g="ml-tensor";let z=o.webnnCreateTemporaryTensor,A=o.webnnUploadTensor;if(!z||!A)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let x=await z(r,C,p);A(x,new Uint8Array($.buffer,$.byteOffset,$.byteLength)),y=x}else _=$.byteLength,y=o._malloc(_),i.push(y),o.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,_),y)}else _=$.byteLength,y=o._malloc(_),i.push(y),o.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,_),y)}}let w=o.stackSave(),S=o.stackAlloc(4*p.length);try{p.forEach((b,T)=>o.setValue(S+T*u,b,u===4?"i32":"i64"));let $=o._OrtCreateTensor(At(d),y,_,S,p.length,Cs(g));$===0&&_e(`Can't create tensor for input/output. session=${r}, index=${a}.`),e.push($)}finally{o.stackRestore(w)}},ma=async(t,e,i,r,s,a)=>{var q,Z,R,Y;let n=ve(),o=n.PTR_SIZE,u=wt.get(t);if(!u)throw new Error(`cannot run inference. invalid session id: ${t}`);let d=u[0],p=u[1],h=u[2],g=u[3],y=u[4],_=u[5],w=e.length,S=r.length,$=0,b=[],T=[],E=[],C=[],z=[],A=n.stackSave(),x=n.stackAlloc(w*o),D=n.stackAlloc(w*o),L=n.stackAlloc(S*o),F=n.stackAlloc(S*o);try{[$,b]=Ic(a),Rt("wasm prepareInputOutputTensor");for(let W=0;W<w;W++)await $s(i[W],T,C,t,p[e[W]],e[W],y);for(let W=0;W<S;W++)await $s(s[W],E,C,t,h[r[W]],w+r[W],y);Dt("wasm prepareInputOutputTensor");for(let W=0;W<w;W++)n.setValue(x+W*o,T[W],"*"),n.setValue(D+W*o,p[e[W]],"*");for(let W=0;W<S;W++)n.setValue(L+W*o,E[W],"*"),n.setValue(F+W*o,h[r[W]],"*");if(g&&!_){let{handle:W,outputPreferredLocations:we,outputPreferredLocationsEncoded:B}=g;if(p.length!==w)throw new Error(`input count from feeds (${w}) is expected to be always equal to model's input count (${p.length}).`);Rt("wasm bindInputsOutputs");for(let G=0;G<w;G++){let ie=e[G];await n._OrtBindInput(W,p[ie],T[G])!==0&&_e(`Can't bind input[${G}] for session=${t}.`)}for(let G=0;G<S;G++){let ie=r[G];(q=s[G])!=null&&q[3]?(z.push(E[G]),n._OrtBindOutput(W,h[ie],E[G],0)!==0&&_e(`Can't bind pre-allocated output[${G}] for session=${t}.`)):n._OrtBindOutput(W,h[ie],0,B[ie])!==0&&_e(`Can't bind output[${G}] to ${we[G]} for session=${t}.`)}Dt("wasm bindInputsOutputs"),wt.set(t,[d,p,h,g,y,!0])}(Z=n.jsepOnRunStart)==null||Z.call(n,d),(R=n.webnnOnRunStart)==null||R.call(n,d);let K;g?K=await n._OrtRunWithBinding(d,g.handle,S,L,$):K=await n._OrtRun(d,D,x,w,F,S,L,$),K!==0&&_e("failed to call OrtRun().");let te=[],pe=[];Rt("wasm ProcessOutputTensor");for(let W=0;W<S;W++){let we=Number(n.getValue(L+W*o,"*"));if(we===E[W]||z.includes(E[W])){te.push(s[W]),we!==E[W]&&n._OrtReleaseTensor(we)!==0&&_e("Can't release tensor.");continue}let B=n.stackSave(),G=n.stackAlloc(4*o),ie=!1,re,Ee=0;try{n._OrtGetTensorData(we,G,G+o,G+2*o,G+3*o)!==0&&_e(`Can't access output tensor data on index ${W}.`);let dt=o===4?"i32":"i64",ct=Number(n.getValue(G,dt));Ee=n.getValue(G+o,"*");let Yt=n.getValue(G+o*2,"*"),$i=Number(n.getValue(G+o*3,dt)),Le=[];for(let xe=0;xe<$i;xe++)Le.push(Number(n.getValue(Yt+xe*o,dt)));n._OrtFree(Yt)!==0&&_e("Can't free memory for tensor dims.");let Ne=Le.reduce((xe,ae)=>xe*ae,1);re=lt(ct);let pt=g==null?void 0:g.outputPreferredLocations[r[W]];if(re==="string"){if(pt==="gpu-buffer"||pt==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let xe=[];for(let ae=0;ae<Ne;ae++){let Be=n.getValue(Ee+ae*o,"*"),vi=n.getValue(Ee+(ae+1)*o,"*"),Xt=ae===Ne-1?void 0:vi-Be;xe.push(n.UTF8ToString(Be,Xt))}te.push([re,Le,xe,"cpu"])}else if(pt==="gpu-buffer"&&Ne>0){let xe=n.jsepGetBuffer;if(!xe)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let ae=xe(Ee),Be=Mt(ct,Ne);if(Be===void 0||!Ys(re))throw new Error(`Unsupported data type: ${re}`);ie=!0,te.push([re,Le,{gpuBuffer:ae,download:n.jsepCreateDownloader(ae,Be,re),dispose:()=>{n._OrtReleaseTensor(we)!==0&&_e("Can't release tensor.")}},"gpu-buffer"])}else if(pt==="ml-tensor"&&Ne>0){let xe=n.webnnEnsureTensor,ae=n.webnnIsGraphInputOutputTypeSupported;if(!xe||!ae)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Mt(ct,Ne)===void 0||!Xs(re))throw new Error(`Unsupported data type: ${re}`);if(!ae(t,re,!1))throw new Error(`preferredLocation "ml-tensor" for ${re} output is not supported by current WebNN Context.`);let Be=await xe(t,Ee,ct,Le,!1);ie=!0,te.push([re,Le,{mlTensor:Be,download:n.webnnCreateMLTensorDownloader(Ee,re),dispose:()=>{n.webnnReleaseTensorId(Ee),n._OrtReleaseTensor(we)}},"ml-tensor"])}else if(pt==="ml-tensor-cpu-output"&&Ne>0){let xe=n.webnnCreateMLTensorDownloader(Ee,re)(),ae=te.length;ie=!0,pe.push((async()=>{let Be=[ae,await xe];return n.webnnReleaseTensorId(Ee),n._OrtReleaseTensor(we),Be})()),te.push([re,Le,[],"cpu"])}else{let xe=sr(re),ae=new xe(Ne);new Uint8Array(ae.buffer,ae.byteOffset,ae.byteLength).set(n.HEAPU8.subarray(Ee,Ee+ae.byteLength)),te.push([re,Le,ae,"cpu"])}}finally{n.stackRestore(B),re==="string"&&Ee&&n._free(Ee),ie||n._OrtReleaseTensor(we)}}g&&!y&&(n._OrtClearBoundOutputs(g.handle)!==0&&_e("Can't clear bound outputs."),wt.set(t,[d,p,h,g,y,!1]));for(let[W,we]of await Promise.all(pe))te[W][2]=we;return Dt("wasm ProcessOutputTensor"),te}finally{(Y=n.webnnOnRunEnd)==null||Y.call(n,d),n.stackRestore(A),T.forEach(K=>n._OrtReleaseTensor(K)),E.forEach(K=>n._OrtReleaseTensor(K)),C.forEach(K=>n._free(K)),$!==0&&n._OrtReleaseRunOptions($),b.forEach(K=>n._free(K))}},ga=t=>{let e=ve(),i=wt.get(t);if(!i)throw new Error("invalid session id");let r=i[0],s=e._OrtEndProfiling(r);s===0&&_e("Can't get an profile file name."),e._OrtFree(s)},ya=t=>{let e=[];for(let i of t){let r=i[2];!Array.isArray(r)&&"buffer"in r&&e.push(r.buffer)}return e}}),bt,Pe,Vt,ci,pi,Fi,vs,ji,kt,Ot,Kd,Cf,kf,Of,zf,Af,Mf,Rf,Df=U(()=>{He(),If(),Bt(),js(),bt=()=>!!Te.wasm.proxy&&typeof document<"u",Vt=!1,ci=!1,pi=!1,ji=new Map,kt=(t,e)=>{let i=ji.get(t);i?i.push(e):ji.set(t,[e])},Ot=()=>{if(Vt||!ci||pi||!Pe)throw new Error("worker not ready")},Kd=t=>{switch(t.data.type){case"init-wasm":Vt=!1,t.data.err?(pi=!0,vs[1](t.data.err)):(ci=!0,vs[0]()),Fi&&(URL.revokeObjectURL(Fi),Fi=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let e=ji.get(t.data.type);t.data.err?e.shift()[1](t.data.err):e.shift()[0](t.data.out);break}}},Cf=async()=>{if(!ci){if(Vt)throw new Error("multiple calls to 'initWasm()' detected.");if(pi)throw new Error("previous call to 'initWasm()' failed.");if(Vt=!0,bt())return new Promise((t,e)=>{Pe==null||Pe.terminate(),Tc().then(([i,r])=>{try{Pe=r,Pe.onerror=a=>e(a),Pe.onmessage=Kd,vs=[t,e];let s={type:"init-wasm",in:Te};!s.in.wasm.wasmPaths&&(i||Is)&&(s.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-C887KxcQ.wasm",import.meta.url).href,import.meta.url).href}),Pe.postMessage(s),Fi=i}catch(s){e(s)}},e)});try{await Ks(Te.wasm),await ca(Te),ci=!0}catch(t){throw pi=!0,t}finally{Vt=!1}}},kf=async t=>{if(bt())return Ot(),new Promise((e,i)=>{kt("init-ep",[e,i]);let r={type:"init-ep",in:{epName:t,env:Te}};Pe.postMessage(r)});await pa(Te,t)},Of=async t=>bt()?(Ot(),new Promise((e,i)=>{kt("copy-from",[e,i]);let r={type:"copy-from",in:{buffer:t}};Pe.postMessage(r,[t.buffer])})):rr(t),zf=async(t,e)=>{if(bt()){if(e!=null&&e.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Ot(),new Promise((i,r)=>{kt("create",[i,r]);let s={type:"create",in:{model:t,options:{...e}}},a=[];t instanceof Uint8Array&&a.push(t.buffer),Pe.postMessage(s,a)})}else return ha(t,e)},Af=async t=>{if(bt())return Ot(),new Promise((e,i)=>{kt("release",[e,i]);let r={type:"release",in:t};Pe.postMessage(r)});fa(t)},Mf=async(t,e,i,r,s,a)=>{if(bt()){if(i.some(n=>n[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(s.some(n=>n))throw new Error("pre-allocated output tensor is not supported for proxy.");return Ot(),new Promise((n,o)=>{kt("run",[n,o]);let u=i,d={type:"run",in:{sessionId:t,inputIndices:e,inputs:u,outputIndices:r,options:a}};Pe.postMessage(d,ya(u))})}else return ma(t,e,i,r,s,a)},Rf=async t=>{if(bt())return Ot(),new Promise((e,i)=>{kt("end-profiling",[e,i]);let r={type:"end-profiling",in:t};Pe.postMessage(r)});ga(t)}}),xs,Zd,Nf,w0=U(()=>{He(),Df(),se(),Fs(),kc(),xs=(t,e)=>{switch(t.location){case"cpu":return[t.type,t.dims,t.data,"cpu"];case"gpu-buffer":return[t.type,t.dims,{gpuBuffer:t.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[t.type,t.dims,{mlTensor:t.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${t.location} for ${e()}`)}},Zd=t=>{switch(t[3]){case"cpu":return new Qe(t[0],t[2],t[1]);case"gpu-buffer":{let e=t[0];if(!Ys(e))throw new Error(`not supported data type: ${e} for deserializing GPU tensor`);let{gpuBuffer:i,download:r,dispose:s}=t[2];return Qe.fromGpuBuffer(i,{dataType:e,dims:t[1],download:r,dispose:s})}case"ml-tensor":{let e=t[0];if(!Xs(e))throw new Error(`not supported data type: ${e} for deserializing MLTensor tensor`);let{mlTensor:i,download:r,dispose:s}=t[2];return Qe.fromMLTensor(i,{dataType:e,dims:t[1],download:r,dispose:s})}default:throw new Error(`invalid data location: ${t[3]}`)}},Nf=class{async fetchModelAndCopyToWasmMemory(t){return Of(await Qs(t))}async loadModel(t,e){st();let i;typeof t=="string"?i=await this.fetchModelAndCopyToWasmMemory(t):i=t,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await zf(i,e),Je()}async dispose(){return Af(this.sessionId)}async run(t,e,i){st();let r=[],s=[];Object.entries(t).forEach(h=>{let g=h[0],y=h[1],_=this.inputNames.indexOf(g);if(_===-1)throw new Error(`invalid input '${g}'`);r.push(y),s.push(_)});let a=[],n=[];Object.entries(e).forEach(h=>{let g=h[0],y=h[1],_=this.outputNames.indexOf(g);if(_===-1)throw new Error(`invalid output '${g}'`);a.push(y),n.push(_)});let o=r.map((h,g)=>xs(h,()=>`input "${this.inputNames[s[g]]}"`)),u=a.map((h,g)=>h?xs(h,()=>`output "${this.outputNames[n[g]]}"`):null),d=await Mf(this.sessionId,s,o,n,u,i),p={};for(let h=0;h<d.length;h++)p[this.outputNames[n[h]]]=a[h]??Zd(d[h]);return Je(),p}startProfiling(){}endProfiling(){Rf(this.sessionId)}}}),Pf={};Zt(Pf,{OnnxruntimeWebAssemblyBackend:()=>Ws,initializeFlags:()=>Us,wasmBackend:()=>Lf});var Us,Ws,Lf,b0=U(()=>{He(),Df(),w0(),Us=()=>{(typeof Te.wasm.initTimeout!="number"||Te.wasm.initTimeout<0)&&(Te.wasm.initTimeout=0);let t=Te.wasm.simd;if(typeof t!="boolean"&&t!==void 0&&t!=="fixed"&&t!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${t}". Reset it to \`false\` and ignore SIMD feature checking.`),Te.wasm.simd=!1),typeof Te.wasm.proxy!="boolean"&&(Te.wasm.proxy=!1),typeof Te.wasm.trace!="boolean"&&(Te.wasm.trace=!1),typeof Te.wasm.numThreads!="number"||!Number.isInteger(Te.wasm.numThreads)||Te.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Te.wasm.numThreads=1;else{let e=typeof navigator>"u"?ay("node:os").cpus().length:navigator.hardwareConcurrency;Te.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}},Ws=class{async init(t){Us(),await Cf(),await kf(t)}async createInferenceSessionHandler(t,e){let i=new Nf;return await i.loadModel(t,e),i}},Lf=new Ws});He();He();He();var $0="1.24.3";{let t=(b0(),wi(Pf)).wasmBackend;qt("webgpu",t,5),qt("webnn",t,5),qt("cpu",t,10),qt("wasm",t,10)}Object.defineProperty(Te.versions,"web",{value:$0,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */class v0{constructor(){this.session=null,this.modelGridSize=21,this.modelChannels=11,this.modelActionDim=20,this.inFlight=!1,this.lastOutput=null,this.logCount=0,this.maxLogs=200}async init(e="/models/checkpoint_u200.onnx"){var i;try{Te.wasm.wasmPaths="https://cdn.jsdelivr.net/npm/onnxruntime-web/dist/",this.session=await qs.create(e,{executionProviders:["webgl","wasm"]});try{if(this.session.inputNames.length>0){const r=this.session.inputNames[0],s=this.session.inputMetadata,a=s==null?void 0:s[r],n=(a==null?void 0:a.dimensions)??[],o=Number(n[1]),u=Number(n[2]),d=Number(n[3]);Number.isFinite(o)&&o>0&&(this.modelChannels=o),Number.isFinite(u)&&u>0&&Number.isFinite(d)&&d>0&&u===d&&(this.modelGridSize=u)}if(this.session.outputNames.length>0){const r=this.session.outputNames[0],s=(i=this.session.outputMetadata)==null?void 0:i[r],a=(s==null?void 0:s.dimensions)??[],n=Number(a[1]);Number.isFinite(n)&&n>0&&(this.modelActionDim=n)}}catch{}console.log("RL Model loaded successfully")}catch(r){throw console.error("Failed to load RL model:",r),this.session=null,r}}isReady(){return this.session!==null}getModelSpec(){return{channels:this.modelChannels,gridSize:this.modelGridSize,actionDim:this.modelActionDim}}async getActionProbabilities(e){if(!this.session)return null;if(this.inFlight)return this.lastOutput;try{this.inFlight=!0;const i=this.modelChannels*this.modelGridSize*this.modelGridSize;if(e.length!==i)return console.warn(`RL input length mismatch. expected=${i}, got=${e.length}`),null;const r=this.session.inputNames[0],s=new Qe("float32",e,[1,this.modelChannels,this.modelGridSize,this.modelGridSize]),a=await this.session.run({[r]:s}),n=this.session.outputNames[0],o=a[n];if(!o||!o.data)return null;const u=o.data;return this.lastOutput=u,u}catch(i){return console.error("Inference error:",i),null}finally{this.inFlight=!1}}async getAction(e){const i=await this.getActionProbabilities(e);if(!i)return-1;let r=0,s=i[0];for(let a=1;a<i.length;a++)i[a]>s&&(s=i[a],r=a);if(this.logCount<this.maxLogs){try{const n=Array.from(i).map((o,u)=>({i:u,p:o})).sort((o,u)=>u.p-o.p).slice(0,3).map(o=>`${o.i}:${o.p.toFixed(3)}`).join(", ");console.log(`RLInference: argmax=${r} val=${s.toFixed(3)} top3=[${n}]`)}catch{}this.logCount++}return r}buildObservation(e,i,r,s,a,n,o,u=[],d=[],p=1){var b;const h=this.modelGridSize,g=this.modelChannels,y=new Float32Array(g*h*h),_=h*h,w=T=>Math.max(0,Math.min(h-1,Math.floor(T/Math.max(1,e)*h))),S=T=>Math.max(0,Math.min(h-1,Math.floor(T/Math.max(1,i)*h))),$=(T,E,C)=>T*_+C*h+E;if(r.forEach(T=>{const[E,C]=T.split(",").map(Number);E>=0&&E<e&&C>=0&&C<i&&(y[$(0,w(E),S(C))]=1)}),g>1&&s.x>=0&&s.x<e&&s.y>=0&&s.y<i&&(y[$(1,w(s.x),S(s.y))]=1),a.forEach(T=>{const[E,C]=T.split(",").map(Number);g>2&&E>=0&&E<e&&C>=0&&C<i&&(y[$(2,w(E),S(C))]=1)}),n.slice(0,4).forEach((T,E)=>{g>3+E&&T.x>=0&&T.x<e&&T.y>=0&&T.y<i&&(y[$(3+E,w(T.x),S(T.y))]=1)}),n.forEach(T=>{g>7&&T.x>=0&&T.x<e&&T.y>=0&&T.y<i&&(y[$(7,w(T.x),S(T.y))]=1)}),g>8)for(let T=0;T<i;T++)for(let E=0;E<e;E++){const C=((b=o[T])==null?void 0:b[E])??0,z=w(E),A=S(T);y[$(8,z,A)]=Math.max(y[$(8,z,A)],C)}if(g>9&&n.slice(0,4).forEach((T,E)=>{(u[E]??!1)&&T.x>=0&&T.x<e&&T.y>=0&&T.y<i&&(y[$(9,w(T.x),S(T.y))]=1)}),g>10){const T=Math.max(1,p);n.slice(0,4).forEach((E,C)=>{const z=d[C]??0;E.x>=0&&E.x<e&&E.y>=0&&E.y<i&&(y[$(10,w(E.x),S(E.y))]=Math.max(0,Math.min(1,z/T)))})}return y}}var Me=(t=>(t[t.CHASE=0]="CHASE",t[t.SCATTER=1]="SCATTER",t[t.FRIGHTENED=2]="FRIGHTENED",t[t.EATEN=3]="EATEN",t))(Me||{});const Yd=[new H.Math.Vector2(0,0),new H.Math.Vector2(0,-1),new H.Math.Vector2(0,1),new H.Math.Vector2(-1,0),new H.Math.Vector2(1,0)];class x0{constructor(e){this.scene=e,this.stateTimers=new Map,this.isRLReady=!1,this.rlPending=!1,this.rlDirections=new Map,this.logCount=0,this.gameScene=e,this.rlService=new v0,this.visitedMap=Array(k.ROWS).fill(0).map(()=>Array(k.COLUMNS).fill(0)),this.rlService.init().then(()=>{this.isRLReady=!0;const i=this.rlService.getModelSpec();console.log(`AISystem: RL Agent ready (C=${i.channels}, G=${i.gridSize}, A=${i.actionDim}).`)}).catch(()=>{this.isRLReady=!1})}worldToTile(e,i){return this.gameScene.worldToTile(e,i)}tileCenter(e,i){return this.gameScene.tileToWorld(e,i)}isGhostWalkable(e,i,r){return r.isPhasing?e>=0&&e<this.gameScene.tileColumns&&i>=0&&i<this.gameScene.tileRows:this.gameScene.isGhostWalkable(e,i)}update(e){for(let i=0;i<k.ROWS;i++)for(let r=0;r<k.COLUMNS;r++)this.visitedMap[i][r]*=.97;e.forEach(i=>{const r=this.worldToTile(i.x,i.y);r.y>=0&&r.y<k.ROWS&&r.x>=0&&r.x<k.COLUMNS&&(this.visitedMap[r.y][r.x]=1)}),this.dispatchRLActions(e),e.forEach(i=>{this.updateGhostBehavior(i)})}dispatchRLActions(e){var g;if(!this.isRLReady||this.rlPending)return;const i=["blinky","pinky","inky","clyde"],r=[];for(const y of i){const _=this.gameScene.ghosts.getChildren().find(w=>w.ghostType===y);_&&r.push(_)}if(r.length===0||!r.some(y=>y.stateData.state===0||y.stateData.state===1))return;const a=this.worldToTile(this.gameScene.player.x,this.gameScene.player.y),n=r.map(y=>this.worldToTile(y.x,y.y)),o=r.map(y=>!!y.isPhasing),u=r.map(y=>this.gameScene.getGhostTeleportCooldownRemaining(y.id)),d=new Set;if(this.gameScene.tileMap)for(let y=0;y<k.ROWS;y++)for(let _=0;_<k.COLUMNS;_++)((g=this.gameScene.tileMap[y])==null?void 0:g[_])===J.WALL&&d.add(`${_},${y}`);const p=new Set;this.gameScene.trapTiles&&this.gameScene.trapTiles.getChildren().forEach(y=>{const _=this.worldToTile(y.x,y.y);p.add(`${_.x},${_.y}`)});const h=this.rlService.buildObservation(k.COLUMNS,k.ROWS,d,a,p,n,this.visitedMap,o,u,fe.GHOST_TELEPORT_COOLDOWN);this.rlPending=!0,this.rlService.getActionProbabilities(h).then(y=>{if(this.rlPending=!1,!y||y.length===0)return;const _=D=>{const L=Math.floor(D/5),F=D%5,q=r[L];if(!q||q.stateData.state===2||q.stateData.state===3)return!1;const Z=this.worldToTile(q.x,q.y);if(this.gameScene.isInsideGhostHouse(Z.x,Z.y)||F<=0)return!1;const R=Yd[F],Y=Z.x+R.x,K=Z.y+R.y;return this.isGhostWalkable(Y,K,q)},w=Array.from(y).map((D,L)=>({i:L,p:D})).sort((D,L)=>L.p-D.p),S=w.find(D=>_(D.i));if(!S)return;const $=S.i,b=Math.floor($/5),T=$%5,E=r[b];if(!E)return;const C=this.worldToTile(E.x,E.y),z=Yd[T],A=C.x+z.x,x=C.y+z.y;if(this.rlDirections.set(E.id,z.clone()),this.logCount<200){const D=w.slice(0,3).map(L=>`${L.i}:${L.p.toFixed(3)}`).join(", ");console.log(`RL Dispatch: selected=${$} ghost=${b}(${E.ghostType}) dir=${T} tile=(${C.x},${C.y})->(${A},${x}) top3=[${D}]`),this.logCount++}}).catch(()=>{this.rlPending=!1})}updateGhostBehavior(e){const i=this.worldToTile(e.x,e.y),r=this.tileCenter(i.x,i.y);if(H.Math.Distance.Between(e.x,e.y,r.x,r.y)<2){if(this.gameScene.isInsideGhostHouse(i.x,i.y)){this.navigateOutOfHouse(e,i.x,i.y),e.stuckFrames=0;return}if(e.stateData.state===2||e.stateData.state===3){this.chooseDirection(e,i.x,i.y),e.stuckFrames=0;return}const n=this.rlDirections.get(e.id);if(n){const o=i.x+n.x,u=i.y+n.y;this.isGhostWalkable(o,u,e)?(e.setDirection(n),e.setVelocity(n.x*fe.GHOST_SPEED,n.y*fe.GHOST_SPEED)):e.setVelocity(0,0),this.rlDirections.delete(e.id)}else{const o=i.x+e.direction.x,u=i.y+e.direction.y;this.isGhostWalkable(o,u,e)?e.setVelocity(e.direction.x*fe.GHOST_SPEED,e.direction.y*fe.GHOST_SPEED):e.setVelocity(0,0)}e.stuckFrames=0}else Math.abs(e.x-e.lastX)<.5&&Math.abs(e.y-e.lastY)<.5?e.stuckFrames++:e.stuckFrames=0,e.lastX=e.x,e.lastY=e.y,e.stuckFrames>60&&(e.setVelocity(0,0),e.stuckFrames=0)}navigateOutOfHouse(e,i,r){const s=this.gameScene.ghostHousePosition;let a;if(i<s.x?a=new H.Math.Vector2(1,0):i>s.x?a=new H.Math.Vector2(-1,0):a=new H.Math.Vector2(0,-1),this.isGhostWalkable(i+a.x,r+a.y,e)){e.setDirection(a),e.setVelocity(a.x*fe.GHOST_SPEED,a.y*fe.GHOST_SPEED);return}const n=new H.Math.Vector2(0,-1);if(this.isGhostWalkable(i,r-1,e)){e.setDirection(n),e.setVelocity(0,-80);return}for(const o of[new H.Math.Vector2(1,0),new H.Math.Vector2(-1,0),new H.Math.Vector2(0,1)])if(this.isGhostWalkable(i+o.x,r+o.y,e)){e.setDirection(o),e.setVelocity(o.x*fe.GHOST_SPEED,o.y*fe.GHOST_SPEED);return}}chooseDirection(e,i,r){let s=this.getTargetPosition(e);const a=[new H.Math.Vector2(0,-1),new H.Math.Vector2(0,1),new H.Math.Vector2(-1,0),new H.Math.Vector2(1,0)],n=(d,p)=>this.isGhostWalkable(d,p,e),o=a.filter(d=>e.direction&&d.x===-e.direction.x&&d.y===-e.direction.y&&e.stateData.state!==2?!1:n(i+d.x,r+d.y));if(o.length===0){const d=a.filter(p=>n(i+p.x,r+p.y));o.push(...d)}let u=new H.Math.Vector2(0,0);if(e.stateData.state===2)o.length>0&&(u=H.Utils.Array.GetRandom(o));else{let d=1/0;o.forEach(p=>{const h=this.tileCenter(i+p.x,r+p.y),g=H.Math.Distance.Between(h.x,h.y,s.x,s.y);g<d&&(d=g,u=p)})}if(u.length()>0){e.setDirection(u);let d=fe.GHOST_SPEED;e.stateData.state===2?d=fe.FRIGHTENED_SPEED:e.stateData.state===3&&(d=fe.GHOST_SPEED*2),e.isPhasing&&e.stateData.state!==2&&e.stateData.state!==3&&(d=fe.GHOST_SPEED*1.4),e.setVelocity(u.x*d,u.y*d)}else console.warn(`Ghost at (${i},${r}) has no valid directions!`)}getTargetPosition(e){switch(e.stateData.state){case 0:return this.getChaseTarget(e);case 1:return this.getScatterTarget(e);case 3:return this.getEatenTarget(e);case 2:return new H.Math.Vector2(0,0)}return new H.Math.Vector2(0,0)}getChaseTarget(e){switch(e.ghostType){case"blinky":return this.gameScene.playerPosition.clone();case"pinky":return this.gameScene.playerPosition.clone().add(this.gameScene.playerDirection.clone().scale(4*k.TILE_SIZE));case"inky":return this.gameScene.playerPosition.clone().add(this.gameScene.playerDirection.clone().scale(2*k.TILE_SIZE));case"clyde":return this.gameScene.playerPosition.clone();default:return this.gameScene.playerPosition.clone()}}getScatterTarget(e){const i=this.gameScene.mazeX,r=this.gameScene.mazeY;return{blinky:new H.Math.Vector2(i+k.WIDTH,r),pinky:new H.Math.Vector2(i,r),inky:new H.Math.Vector2(i+k.WIDTH,r+k.HEIGHT),clyde:new H.Math.Vector2(i,r+k.HEIGHT)}[e.ghostType]}getEatenTarget(e){const i=this.gameScene.ghostHousePosition??{x:Math.floor(k.COLUMNS/2),y:Math.floor(k.ROWS/2)},r=this.gameScene.tileToWorld(i.x,i.y),s=new H.Math.Vector2(r.x,r.y);return H.Math.Distance.Between(e.x,e.y,s.x,s.y)<10&&(e.respawn(),this.setState(e,0,0)),s}setState(e,i,r){var a;if(this.stateTimers.has(e.id)&&((a=this.stateTimers.get(e.id))==null||a.remove()),i===2&&e.isResilient){e.stateData={state:0,duration:r||0};return}e.stateData={state:i,duration:r||0};const s=e.body;if(s.velocity.length()>0){e.direction.negate();const n=s.velocity.length();e.setVelocity(e.direction.x*n,e.direction.y*n)}if(r){const n=this.scene.time.delayedCall(r,()=>{this.transitionState(e)});this.stateTimers.set(e.id,n)}}transitionState(e){switch(e.stateData.state){case 0:this.setState(e,1,7e3);break;case 1:this.setState(e,0,2e4);break;case 2:this.setState(e,0);break}}}class S0 extends H.Physics.Arcade.Sprite{constructor(e,i,r,s,a,n=16711680){super(e,i,r,"ghost-base"),this.direction=new H.Math.Vector2(1,0),this.lastX=0,this.lastY=0,this.stuckFrames=0,this.isPhasing=!1,this.isResilient=!1,this.phaseTimer=null,this.ghostType=s,this.fxManager=a,this.originalColor=n,this.id=H.Math.Between(1,1e6),this.stateData={state:Me.SCATTER,duration:0},this.init(),this.createGraphics()}init(){this.scene.add.existing(this),this.scene.physics.world.enable(this);const e=this.body;e.setSize(k.TILE_SIZE*.7,k.TILE_SIZE*.7),e.setCollideWorldBounds(!0),e.setImmovable(!1),this.setOrigin(.5),this.setDepth(5),this.setTint(this.originalColor)}createGraphics(){this.eyes=this.scene.add.graphics(),this.eyes.fillStyle(16777215,1),this.eyes.fillCircle(-32/5,-32/8,k.TILE_SIZE/8),this.eyes.fillCircle(k.TILE_SIZE/5,-32/8,k.TILE_SIZE/8),this.eyes.fillStyle(0,1),this.eyes.fillCircle(-32/5,-32/8,k.TILE_SIZE/16),this.eyes.fillCircle(k.TILE_SIZE/5,-32/8,k.TILE_SIZE/16),this.eyes.setDepth(6),this.eyes.setPosition(this.x,this.y)}setDirection(e){this.direction=e,e.x>0?this.eyes.x=this.x+k.TILE_SIZE/5:e.x<0?this.eyes.x=this.x-k.TILE_SIZE/5:e.y<0?this.eyes.y=this.y-k.TILE_SIZE/4:e.y>0&&(this.eyes.y=this.y+k.TILE_SIZE/4)}respawn(){this.clearTint(),this.setAlpha(1),this.setVelocity(0,0),this.stateData={state:Me.CHASE,duration:2e4},this.isPhasing=!1,this.isResilient=!1,this.phaseTimer&&(this.phaseTimer.remove(),this.phaseTimer=null),this.stuckFrames=0,this.lastX=this.x,this.lastY=this.y}damage(){this.setTint(4474111),this.stateData={state:Me.EATEN,duration:0},this.fxManager.spawnGhostDeathParticles(this.x,this.y,this.originalColor)}update(){if(this.eyes.setPosition(this.x,this.y),this.isPhasing)this.setAlpha(.55),this.setTint(13395711);else if(this.isResilient&&this.stateData.state===Me.FRIGHTENED)this.setAlpha(1),this.setTint(this.originalColor);else switch(this.setAlpha(1),this.stateData.state){case Me.FRIGHTENED:this.setTint(4474111);break;case Me.EATEN:this.setTint(0);break;default:this.setTint(this.originalColor)}}}class Xd extends H.Physics.Arcade.Sprite{constructor(e,i,r,s,a){super(e,i,r,"pellet"),this.bounceTarget={y:0},this.isPoisoned=s,this.fxManager=a,e.add.existing(this),e.physics.world.enable(this),this.setVisible(!1),this.setDepth(8);const n=this.body;n.setCircle(k.TILE_SIZE/3,k.TILE_SIZE/6,k.TILE_SIZE/6),n.allowGravity=!1,this.cherryGraphic=e.add.graphics(),this.cherryGraphic.setDepth(8),e.tweens.add({targets:this.bounceTarget,y:-32*.35,duration:620,yoyo:!0,repeat:-1,ease:"Sine.easeInOut"})}updateVisuals(){this.cherryGraphic.clear();const e=this.x,i=this.y+this.bounceTarget.y,r=k.TILE_SIZE/2-2,s=be.CHERRY_COLOR;this.cherryGraphic.fillStyle(s,1),this.cherryGraphic.fillCircle(e-r*.38,i+r*.3,r*.44),this.cherryGraphic.fillCircle(e+r*.38,i+r*.3,r*.44),this.cherryGraphic.lineStyle(1.5,4500002,1),this.cherryGraphic.beginPath(),this.cherryGraphic.moveTo(e-r*.38,i-r*.1),this.cherryGraphic.lineTo(e,i-r*.55),this.cherryGraphic.lineTo(e+r*.38,i-r*.1),this.cherryGraphic.strokePath(),this.cherryGraphic.fillStyle(16777215,.55),this.cherryGraphic.fillCircle(e-r*.53,i+r*.1,r*.1),this.cherryGraphic.fillCircle(e+r*.23,i+r*.1,r*.1)}collect(){const e=this.isPoisoned;return this.fxManager.spawnCherryParticles(this.x,this.y,e),this.cherryGraphic.destroy(),this.destroy(),e}destroy(e){this.cherryGraphic&&this.cherryGraphic.scene&&this.cherryGraphic.destroy(),super.destroy(e)}}class Bf extends H.Physics.Arcade.Sprite{constructor(e,i,r,s){super(e,i,r,"trap-tile"),this.isActive=!0,this.fxManager=s,e.add.existing(this),e.physics.add.existing(this,!0),this.setDisplaySize(k.TILE_SIZE,k.TILE_SIZE),this.setOrigin(.5),this.setDepth(5);const a=this.body;a.setSize(k.TILE_SIZE,k.TILE_SIZE),a.setOffset(-32/2,-32/2)}activate(e){this.isActive&&(e.getData("caught")||e.getData("trapEffect")||(this.fxManager.spawnTrapParticles(this.x,this.y),e.setData("caught",!0),e.setVelocity(0,0),e.setTintFill(16711935),this.scene.tweens.add({targets:e,alpha:.3,duration:180,yoyo:!0,repeat:Math.floor(fe.TRAP_CATCH_DURATION/360),onComplete:()=>{e.alpha=1}}),this.isActive=!1,this.scene.time.delayedCall(fe.TRAP_CATCH_DURATION,()=>{if(!e.active)return;e.setData("caught",!1),e.setData("trapEffect",!0),e.clearTint(),e.setTintFill(16746496);const i=e.body;i.velocity.x*=fe.TRAP_SLOWDOWN,i.velocity.y*=fe.TRAP_SLOWDOWN,this.scene.time.delayedCall(3e3,()=>{e.active&&(e.clearTint(),e.setData("trapEffect",!1))})}),this.scene.time.delayedCall(fe.TRAP_CATCH_DURATION+4e3,()=>{this.isActive=!0})))}}class T0{constructor(e){this.scene=e,this.scene.input.keyboard?this.cursors=this.scene.input.keyboard.createCursorKeys():this.cursors={up:{isDown:!1},down:{isDown:!1},left:{isDown:!1},right:{isDown:!1},space:{isDown:!1},shift:{isDown:!1}}}update(){}}class E0{constructor(e){this.scene=e,this.gameScene=e}update(){if(this.player=this.gameScene.player,this.pellets=this.gameScene.pellets,this.powerPellets=this.gameScene.powerPellets,this.ghosts=this.gameScene.ghosts,this.walls=this.gameScene.walls,!(!this.player||!this.walls||!this.pellets||!this.powerPellets||!this.ghosts)&&!(!this.player.body||!this.walls.children.entries.some(e=>e.body))){try{this.pellets&&this.scene.physics.overlap(this.player,this.pellets,(e,i)=>this.handlePelletCollision(e,i),void 0,this)}catch(e){console.error("Pellet collision error:",e)}try{this.powerPellets&&this.scene.physics.overlap(this.player,this.powerPellets,(e,i)=>this.handlePelletCollision(e,i),void 0,this)}catch(e){console.error("Power pellet collision error:",e)}try{this.ghosts&&this.scene.physics.overlap(this.player,this.ghosts,(e,i)=>this.handleGhostCollision(e,i),void 0,this)}catch(e){console.error("Ghost collision error:",e)}try{const e=this.gameScene.trapTiles;if(e&&this.player){const i=this.gameScene.worldToTile(this.player.x,this.player.y);e.getChildren().forEach(r=>{var n;const s=r,a=this.gameScene.worldToTile(s.x,s.y);if(a.x===i.x&&a.y===i.y){const o=this.gameScene.tileToWorld(a.x,a.y);if(H.Math.Distance.Between(this.player.x,this.player.y,o.x,o.y)<=k.TILE_SIZE*.35)try{(n=s.activate)==null||n.call(s,this.player)}catch{}}})}}catch(e){console.error("Trap activation error:",e)}try{this.gameScene.cherries&&this.scene.physics.overlap(this.player,this.gameScene.cherries,(e,i)=>this.handleCherryCollision(e,i),void 0,this)}catch(e){console.error("Cherry collision error:",e)}try{this.scene.physics.collide(this.player,this.walls)}catch(e){console.error("Wall collision error:",e)}try{this.pellets&&this.pellets.getChildren().filter(i=>i.isMoving).forEach(i=>this.scene.physics.collide(i,this.walls))}catch(e){console.error("Moving pellet collision error:",e)}try{this.ghosts&&this.ghosts.getChildren().forEach(e=>{const i=e;i.isPhasing||this.scene.physics.collide(i,this.walls)})}catch(e){console.error("Ghost wall collision error:",e)}}}handlePelletCollision(e,i){e.collectPellet(i),this.scene.events.emit("pellet-collected",i)}handleCherryCollision(e,i){const r=i.collect();this.scene.events.emit("cherry-collected",r),r&&(e.setData("poisoned",!0),e.setTintFill(4521864),e.setData("controlsInverted",!0),this.scene.time.delayedCall(4e3,()=>{e.active&&(e.clearTint(),e.setData("poisoned",!1))}))}handleGhostCollision(e,i){if(!e.isInvincible)if(i.stateData.state===Me.FRIGHTENED)this.scene.events.emit("ghost-captured",i),i.damage();else{if(i.stateData.state===Me.EATEN)return;this.scene.events.emit("player-damaged"),e.damage()}}}class _i{static hasPath(e,i,r,s,a,n=!1){if(i===s&&r===a)return!0;const o=[{x:i,y:r}],u=new Set;u.add(`${i},${r}`);const d=[{dx:0,dy:-1},{dx:1,dy:0},{dx:0,dy:1},{dx:-1,dy:0}];for(;o.length>0;){const p=o.shift();for(const h of d){const g=p.x+h.dx,y=p.y+h.dy;if(g===s&&y===a)return!0;const _=`${g},${y}`;!u.has(_)&&this.isWalkable(e,g,y,n)&&(u.add(_),o.push({x:g,y}))}}return!1}static isWalkable(e,i,r,s){if(i<0||i>=k.COLUMNS||r<0||r>=k.ROWS)return!1;const a=e[r][i];return!(a===J.WALL||a===J.GHOST_HOUSE&&!s)}static isFullyConnected(e,i,r){const s=this.getReachableTiles(e,i,r);let a=0;for(let n=0;n<k.ROWS;n++)for(let o=0;o<k.COLUMNS;o++)e[n][o]!==J.WALL&&a++;return s.size===a}static getReachableTiles(e,i,r){const s=[{x:i,y:r}],a=new Set;a.add(`${i},${r}`);const n=[{dx:0,dy:-1},{dx:1,dy:0},{dx:0,dy:1},{dx:-1,dy:0}];for(;s.length>0;){const o=s.shift();for(const u of n){const d=o.x+u.dx,p=o.y+u.dy,h=`${d},${p}`;!a.has(h)&&this.isWalkable(e,d,p,!1)&&(a.add(h),s.push({x:d,y:p}))}}return a}static findTeleportPosition(e,i,r,s=3,a=6){const n=[];for(let d=0;d<k.ROWS;d++)for(let p=0;p<k.COLUMNS;p++){const h=Math.abs(p-i)+Math.abs(d-r);h>=s&&h<=a&&this.isWalkable(e,p,d,!0)&&this.isSafeTile(e,p,d)&&n.push({x:p,y:d,distance:h})}if(n.length===0)return null;n.sort((d,p)=>p.distance-d.distance);const o=n.slice(0,Math.ceil(n.length/2)),u=o[Phaser.Math.Between(0,o.length-1)];return{x:u.x,y:u.y}}static findPath(e,i,r,s,a){if(i===s&&r===a)return[{x:i,y:r}];const n=[],o=new Set,u=new Map,d=`${i},${r}`;n.push({x:i,y:r,g:0,f:this.heuristic(i,r,s,a),parent:null}),u.set(d,0);const p=[{dx:0,dy:-1},{dx:1,dy:0},{dx:0,dy:1},{dx:-1,dy:0}];for(;n.length>0;){let h=0;for(let _=1;_<n.length;_++)n[_].f<n[h].f&&(h=_);const g=n[h],y=`${g.x},${g.y}`;if(g.x===s&&g.y===a){const _=[];let w=g;for(;w;)_.unshift({x:w.x,y:w.y}),w=w.parent;return _}n.splice(h,1),o.add(y);for(const _ of p){const w=g.x+_.dx,S=g.y+_.dy,$=`${w},${S}`;if(o.has($)||!this.isWalkable(e,w,S,!1))continue;const b=g.g+1,T=u.get($)??1/0;if(b<T){const E=b+this.heuristic(w,S,s,a),C=n.findIndex(z=>z.x===w&&z.y===S);C>=0?(n[C].g=b,n[C].f=E,n[C].parent={x:g.x,y:g.y}):n.push({x:w,y:S,g:b,f:E,parent:{x:g.x,y:g.y}}),u.set($,b)}}}return null}static isSafeTile(e,i,r,s=2){if(!this.isWalkable(e,i,r,!1))return!1;const a=[{nx:i,ny:r-1},{nx:i+1,ny:r},{nx:i,ny:r+1},{nx:i-1,ny:r}];let n=0;for(const o of a)o.nx<0||o.nx>=k.COLUMNS||o.ny<0||o.ny>=k.ROWS||this.isWalkable(e,o.nx,o.ny,!1)&&n++;return n>=s}static heuristic(e,i,r,s){return Math.abs(e-r)+Math.abs(i-s)}}class I0{constructor(e){this.scene=e}spawnPelletParticles(e,i){const r=this.scene.add.particles(e,i,"particle",{speed:{min:50,max:100},scale:{start:.5,end:0},alpha:{start:1,end:0},tint:[be.PACMAN_YELLOW,be.GHOST_CYAN],lifespan:300,quantity:4,blendMode:"NORMAL"});r.explode(6),this.scene.time.delayedCall(1e3,()=>r.destroy())}spawnPowerupParticles(e,i){const r=this.scene.add.particles(e,i,"particle",{speed:{min:100,max:200},scale:{start:1,end:0},alpha:{start:1,end:0},tint:[be.PACMAN_YELLOW,be.GHOST_PINK],lifespan:600,quantity:10,blendMode:"NORMAL"});r.explode(30),this.scene.time.delayedCall(1e3,()=>r.destroy())}spawnDamageParticles(e,i){const r=this.scene.add.particles(e,i,"particle",{speed:{min:50,max:150},scale:{start:.8,end:0},alpha:{start:1,end:0},tint:[be.GHOST_RED,16777215],lifespan:500,quantity:10,blendMode:"NORMAL"});r.explode(20),this.scene.time.delayedCall(1e3,()=>r.destroy())}spawnGhostDeathParticles(e,i,r){const s=this.scene.add.particles(e,i,"particle",{speed:{min:80,max:200},scale:{start:1,end:0},alpha:{start:1,end:0},tint:[r,16777215],lifespan:800,quantity:15,blendMode:"NORMAL"});s.explode(40),this.scene.time.delayedCall(2e3,()=>s.destroy())}spawnTrapParticles(e,i){const r=this.scene.add.particles(e,i,"particle",{speed:{min:20,max:80},scale:{start:.7,end:0},alpha:{start:1,end:0},tint:[be.TRAP_COLOR],lifespan:600,quantity:12,blendMode:"ADD"});r.explode(12),this.scene.time.delayedCall(1e3,()=>r.destroy());const s=this.scene.add.graphics();s.lineStyle(2,be.TRAP_COLOR,1),s.moveTo(e,i-10),s.lineTo(e,i+10),s.moveTo(e-10,i),s.lineTo(e+10,i),this.scene.tweens.add({targets:s,alpha:0,scale:2,rotation:Math.PI,duration:300,onComplete:()=>s.destroy()})}spawnCherryParticles(e,i,r){const s=r?[be.POISONED_CHERRY_COLOR,16777215]:[be.CHERRY_COLOR,16755370],a=this.scene.add.particles(e,i,"particle",{speed:{min:60,max:160},scale:{start:.8,end:0},alpha:{start:1,end:0},tint:s,lifespan:700,quantity:14,blendMode:"ADD"});if(a.explode(14),this.scene.time.delayedCall(1200,()=>a.destroy()),r){const n=this.scene.add.particles(e,i,"particle",{speed:{min:20,max:60},scale:{start:1,end:0},alpha:{start:.7,end:0},tint:[4521830],lifespan:1200,quantity:8,blendMode:"ADD"});n.explode(8),this.scene.time.delayedCall(1500,()=>n.destroy())}}spawnTeleportParticles(e,i){const r=this.scene.add.particles(e,i,"particle",{speed:{min:50,max:150},scale:{start:.8,end:0},alpha:{start:1,end:0},tint:[be.TELEPORT_COLOR],lifespan:800,quantity:20,blendMode:"ADD",rotate:{start:0,end:360}});r.explode(20),this.scene.time.delayedCall(1e3,()=>r.destroy())}}class C0{constructor(e){var r;this.isMuted=!1,this.sirenOsc=null,this.sirenGain=null,this.wakaTime=0;const i=window.AudioContext||window.webkitAudioContext;this.ctx=new i,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.3,this.masterGain.connect(this.ctx.destination),e.input.on("pointerdown",()=>this.resumeContext()),(r=e.input.keyboard)==null||r.on("keydown",()=>this.resumeContext())}resumeContext(){this.ctx.state==="suspended"&&this.ctx.resume()}playWaka(){if(this.isMuted)return;const e=this.ctx.currentTime;if(e-this.wakaTime<.2)return;this.wakaTime=e;const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(150,e),i.frequency.linearRampToValueAtTime(300,e+.1),i.frequency.linearRampToValueAtTime(100,e+.2),r.gain.setValueAtTime(.5,e),r.gain.linearRampToValueAtTime(0,e+.2),i.connect(r),r.connect(this.masterGain),i.start(e),i.stop(e+.2)}playPellet(){if(this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(800,e),i.frequency.exponentialRampToValueAtTime(1200,e+.05),r.gain.setValueAtTime(.1,e),r.gain.exponentialRampToValueAtTime(.01,e+.05),i.connect(r),r.connect(this.masterGain),i.start(e),i.stop(e+.05)}playPowerUp(){if(this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="square",i.frequency.setValueAtTime(200,e),i.frequency.linearRampToValueAtTime(800,e+1);const s=this.ctx.createOscillator();s.type="sine",s.frequency.value=15;const a=this.ctx.createGain();a.gain.value=500,s.connect(a),a.connect(i.frequency),s.start(e),r.gain.setValueAtTime(.3,e),r.gain.linearRampToValueAtTime(0,e+1),i.connect(r),r.connect(this.masterGain),i.start(e),i.stop(e+1),s.stop(e+1)}playGhostDeath(){if(this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.sampleRate*.5,r=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=r.getChannelData(0);for(let o=0;o<i;o++)s[o]=Math.random()*2-1;const a=this.ctx.createBufferSource();a.buffer=r;const n=this.ctx.createGain();n.gain.setValueAtTime(.5,e),n.gain.exponentialRampToValueAtTime(.01,e+.5),a.connect(n),n.connect(this.masterGain),a.start(e)}playPlayerDeath(){if(this.isMuted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sawtooth",i.frequency.setValueAtTime(500,e),i.frequency.exponentialRampToValueAtTime(50,e+1.5),r.gain.setValueAtTime(.5,e),r.gain.linearRampToValueAtTime(0,e+1.5),i.connect(r),r.connect(this.masterGain),i.start(e),i.stop(e+1.5)}startSiren(){if(this.stopSiren(),this.isMuted)return;const e=this.ctx.currentTime;this.sirenOsc=this.ctx.createOscillator(),this.sirenGain=this.ctx.createGain(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.setValueAtTime(100,e);const i=this.ctx.createOscillator();i.type="sine",i.frequency.value=.5;const r=this.ctx.createGain();r.gain.value=20,i.connect(r),r.connect(this.sirenOsc.frequency),i.start(e),this.sirenGain.gain.value=.1,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start(e)}stopSiren(){this.sirenOsc&&(this.sirenOsc.stop(),this.sirenOsc.disconnect(),this.sirenOsc=null)}toggleMute(){this.isMuted=!this.isMuted,this.isMuted?this.masterGain.gain.setTargetAtTime(0,this.ctx.currentTime,.1):(this.masterGain.gain.setTargetAtTime(.3,this.ctx.currentTime,.1),this.sirenOsc||this.startSiren())}}const Ss=Math.floor(k.COLUMNS/2)-3,Ts=Math.floor(k.COLUMNS/2)+3,$t=2,Ht=8,Es=Math.floor(k.COLUMNS/2);class k0{constructor(){this.tileMap=[],this.ghostHouseCenter={x:Math.floor(k.COLUMNS/2),y:Math.floor(($t+Ht)/2)},this.initTileMap()}initTileMap(){this.tileMap=Array(k.ROWS).fill(0).map(()=>Array(k.COLUMNS).fill(J.WALL))}inHouseRegion(e,i){return e>=Ss&&e<=Ts&&i>=$t&&i<=Ht}generateMaze(){this.initTileMap();const e=Math.floor(k.COLUMNS/2),i=Math.floor(k.ROWS/2)+4;return this.carvePath(e,i),this.addBorders(),this.createGhostHouse(),this.clearPlayerSpawn(),this.addLoops(),this.addHorizontalCorridors(),this.reduceDeadEnds(),this.tileMap}getGhostHouseCenter(){return this.ghostHouseCenter}generateTraps(e=8){const i=[];let r=0;for(;i.length<e&&r<300;){const s=H.Math.Between(1,k.COLUMNS-2),a=H.Math.Between(1,k.ROWS-2);this.tileMap[a][s]===J.EMPTY&&this.isValidTrapPosition(s,a)&&(this.tileMap[a][s]=J.TRAP,i.push({x:s,y:a})),r++}return i}getTileMap(){return this.tileMap.map(e=>[...e])}carvePath(e,i){const r=[{dx:0,dy:-2},{dx:2,dy:0},{dx:0,dy:2},{dx:-2,dy:0}];H.Utils.Array.Shuffle(r),this.tileMap[i][e]=J.EMPTY;for(const s of r){const a=e+s.dx,n=i+s.dy;this.isValidCarvePosition(a,n)&&(this.tileMap[i+s.dy/2][e+s.dx/2]=J.EMPTY,this.carvePath(a,n))}}isValidCarvePosition(e,i){return!(e<1||e>=k.COLUMNS-1||i<1||i>=k.ROWS-1||this.tileMap[i][e]===J.EMPTY||this.inHouseRegion(e,i))}addBorders(){for(let e=0;e<k.COLUMNS;e++)this.tileMap[0][e]=J.WALL,this.tileMap[k.ROWS-1][e]=J.WALL;for(let e=0;e<k.ROWS;e++)this.tileMap[e][0]=J.WALL,this.tileMap[e][k.COLUMNS-1]=J.WALL}createGhostHouse(){for(let e=$t;e<=Ht;e++)for(let i=Ss;i<=Ts;i++)i===Ss||i===Ts||e===$t||e===Ht?e===$t&&i===Es?this.tileMap[e][i]=J.GHOST_HOUSE:this.tileMap[e][i]=J.WALL:this.tileMap[e][i]=J.GHOST_HOUSE;this.tileMap[$t-1][Es]=J.EMPTY,this.ghostHouseCenter={x:Es,y:Math.floor(($t+Ht)/2)}}clearPlayerSpawn(){const e=Math.floor(k.COLUMNS/2),i=k.ROWS-4;for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++){const a=e+s,n=i+r;a>=1&&a<k.COLUMNS-1&&n>=1&&n<k.ROWS-1&&(this.tileMap[n][a]=J.EMPTY)}}addLoops(){const e=Math.floor(k.COLUMNS*k.ROWS/12);for(let i=0;i<e;i++){const r=H.Math.Between(2,k.COLUMNS-3),s=H.Math.Between(2,k.ROWS-3);this.tileMap[s][r]===J.WALL&&!this.isBorder(r,s)&&!this.inHouseRegion(r,s)&&(this.tileMap[s][r]=J.EMPTY)}}addHorizontalCorridors(){const e=[Math.floor(k.ROWS*.28),Math.floor(k.ROWS*.45),Math.floor(k.ROWS*.62),Math.floor(k.ROWS*.78),Math.floor(k.ROWS*.88)];for(const i of e)if(!(i<1||i>=k.ROWS-1)&&!(i>=$t-1&&i<=Ht+1))for(let r=2;r<k.COLUMNS-2;r++)!this.inHouseRegion(r,i)&&!this.isBorder(r,i)&&(this.tileMap[i][r]=J.EMPTY)}isBorder(e,i){return e===0||e===k.COLUMNS-1||i===0||i===k.ROWS-1}reduceDeadEnds(){const e=[];for(let s=1;s<k.ROWS-1;s++)for(let a=1;a<k.COLUMNS-1;a++){if(this.tileMap[s][a]!==J.EMPTY||this.inHouseRegion(a,s))continue;let n=0;const o=[{nx:a,ny:s-1},{nx:a+1,ny:s},{nx:a,ny:s+1},{nx:a-1,ny:s}];for(const u of o)this.tileMap[u.ny][u.nx]===J.EMPTY&&n++;n===1&&e.push({x:a,y:s})}H.Utils.Array.Shuffle(e);const i=Math.floor(e.length*.75);let r=0;for(const s of e){if(r>=i)break;if(this.tileMap[s.y][s.x]!==J.EMPTY)continue;let a=0;const n=[{nx:s.x,ny:s.y-1},{nx:s.x+1,ny:s.y},{nx:s.x,ny:s.y+1},{nx:s.x-1,ny:s.y}];for(const d of n)this.tileMap[d.ny][d.nx]===J.EMPTY&&a++;if(a!==1)continue;const o=n.filter(d=>!this.isBorder(d.nx,d.ny)&&!this.inHouseRegion(d.nx,d.ny)&&this.tileMap[d.ny][d.nx]===J.WALL);if(o.length===0)continue;const u=H.Utils.Array.GetRandom(o);this.tileMap[u.ny][u.nx]=J.EMPTY,r++}}isValidTrapPosition(e,i){if(this.inHouseRegion(e,i))return!1;const r=Math.floor(k.COLUMNS/2),s=k.ROWS-4;if(Math.abs(e-r)<=3&&Math.abs(i-s)<=3)return!1;for(let a=-2;a<=2;a++)for(let n=-2;n<=2;n++){const o=e+n,u=i+a;if(o>=0&&o<k.COLUMNS&&u>=0&&u<k.ROWS&&this.tileMap[u][o]===J.TRAP)return!1}return!0}}class Qd extends H.Physics.Arcade.Sprite{constructor(e,i,r,s,a=!1){super(e,i,r,"pellet"),this.movingGlow=null,this.isPowerPellet=s,this.isMoving=a&&!s,e.add.existing(this),e.physics.world.enable(this),this.init()}init(){const e=this.body;this.isPowerPellet?(this.setScale(1),e.setCircle(k.TILE_SIZE/2),this.scene.tweens.add({targets:this,scaleX:1.2,scaleY:1.2,duration:500,yoyo:!0,repeat:-1}),this.preFX&&this.preFX.addGlow(16771584,4,0,!1,.1,10)):this.isMoving?(this.setScale(.8),this.setTint(16751103),this.scene.tweens.add({targets:this,scaleX:.85,scaleY:.85,duration:400,yoyo:!0,repeat:-1})):(this.setScale(.8),e.setCircle(k.TILE_SIZE/2),this.setTint(16777215),this.setAlpha(1)),e.setCircle(k.TILE_SIZE/4),e.setOffset(k.TILE_SIZE/4,k.TILE_SIZE/4),e.allowGravity=!1}updateMove(e,i){if(!this.isMoving||!this.active)return;const r=this.body,s=this.scene,a=fe.MOVING_PELLET_RADIUS*k.TILE_SIZE,n=this.x-e,o=this.y-i,u=Math.sqrt(n*n+o*o);u<a&&u>1?r.setVelocity(n/u*65,o/u*65):(r.setVelocity(r.velocity.x*.85,r.velocity.y*.85),r.speed<5&&(r.setVelocity(0,0),this.snapToGrid(s)))}snapToGrid(e){const{mazeX:i,mazeY:r}=e,s=Math.floor((this.x-i)/k.TILE_SIZE),a=Math.floor((this.y-r)/k.TILE_SIZE),n=s*k.TILE_SIZE+i+k.TILE_SIZE/2,o=a*k.TILE_SIZE+r+k.TILE_SIZE/2;H.Math.Distance.Between(this.x,this.y,n,o)<6&&this.setPosition(n,o)}destroy(e){this.movingGlow&&this.movingGlow.scene&&this.movingGlow.destroy(),super.destroy(e)}}class Jd{constructor(e,i){this.scene=e,this.fxManager=i,this.mazeGenerator=new k0}generateLevel(){this.scene.tileMap=this.mazeGenerator.generateMaze(),this.scene.ghostHousePosition=this.mazeGenerator.getGhostHouseCenter();const e=this.mazeGenerator.generateTraps(3);for(const r of e)this.scene.tileMap[r.y][r.x]=J.TRAP;const i=this.scene.add.group();for(const r of e){const s=r.x*k.TILE_SIZE+this.scene.mazeX+k.TILE_SIZE/2,a=r.y*k.TILE_SIZE+this.scene.mazeY+k.TILE_SIZE/2;i.add(new Bf(this.scene,s,a,this.fxManager))}return i}createWalls(e){for(let i=0;i<k.ROWS;i++)for(let r=0;r<k.COLUMNS;r++)if(this.scene.tileMap[i][r]===J.WALL){const s=r*k.TILE_SIZE+this.scene.mazeX+k.TILE_SIZE/2,a=i*k.TILE_SIZE+this.scene.mazeY+k.TILE_SIZE/2,n=e.create(s,a,"wall");n.setDisplaySize(k.TILE_SIZE,k.TILE_SIZE),n.refreshBody(),n.setTint(be.WALL_COLOR)}}createPellets(e,i){const r=[];for(let a=1;a<k.COLUMNS-1;a++)for(let n=1;n<k.ROWS-1;n++){if(this.scene.tileMap[n][a]!==J.EMPTY)continue;const o=this.scene.ghostHousePosition.x,u=this.scene.ghostHousePosition.y;Math.abs(a-o)<=3&&Math.abs(n-u)<=3||r.push({x:a,y:n})}H.Utils.Array.Shuffle(r);const s=[];for(let a=0;a<r.length&&!(s.length>=5);a++){const n=r[a];let o=!1;for(const u of s)if(H.Math.Distance.Between(n.x,n.y,u.x,u.y)<10){o=!0;break}o||s.push(n)}for(const a of r){const n=a.x*k.TILE_SIZE+this.scene.mazeX+k.TILE_SIZE/2,o=a.y*k.TILE_SIZE+this.scene.mazeY+k.TILE_SIZE/2;if(s.some(d=>d.x===a.x&&d.y===a.y))i.add(new Qd(this.scene,n,o,!0));else{const d=Math.random()<fe.MOVING_PELLET_CHANCE;e.add(new Qd(this.scene,n,o,!1,d))}}}}class O0{constructor(e){this.nextMazeChangeTime=0,this.changeIdCounter=1,this.changeIntervalScale=1.5,this.appliedMazeChanges=[],this.scene=e,this.scheduleNextChange()}update(){this.makeLocalMazeChanges(),this.checkRevertLocalChanges()}scheduleNextChange(){const e=Math.floor(fe.MAZE_CHANGE_MIN_INTERVAL*this.changeIntervalScale),i=Math.floor(fe.MAZE_CHANGE_MAX_INTERVAL*this.changeIntervalScale);this.nextMazeChangeTime=this.scene.time.now+H.Math.Between(e,i)}checkRevertLocalChanges(){if(this.appliedMazeChanges.length===0)return;const e=this.scene.worldToTile(this.scene.player.x,this.scene.player.y),i=4;for(const r of[...this.appliedMazeChanges]){const s=Math.abs(e.x-r.center.x),a=Math.abs(e.y-r.center.y);if(s>i||a>i){for(const n of r.tiles)try{if(this.scene.tileMap[n.y][n.x]===n.to){const u=this.scene.tileToWorld(n.x,n.y);if(n.from===J.WALL){const d=this.scene.walls.create(u.x,u.y,"wall");d.setDisplaySize(k.TILE_SIZE,k.TILE_SIZE),d.refreshBody(),d.setTint(be.WALL_COLOR),this.scene.tileMap[n.y][n.x]=J.WALL}else{const d=this.scene.walls.getChildren().find(p=>{const h=p;return Math.abs(h.x-u.x)<6&&Math.abs(h.y-u.y)<6});d&&d.destroy(),this.scene.tileMap[n.y][n.x]=J.EMPTY}}}catch{}this.appliedMazeChanges=this.appliedMazeChanges.filter(n=>n.id!==r.id)}}}makeLocalMazeChanges(){const e=this.scene.time.now;if(e<this.nextMazeChangeTime)return;const i=this.scene.worldToTile(this.scene.player.x,this.scene.player.y),r=3,s=[];for(let o=-r;o<=r;o++)for(let u=-r;u<=r;u++){const d=i.x+u,p=i.y+o;if(d<1||d>=k.COLUMNS-1||p<1||p>=k.ROWS-1||d===i.x&&p===i.y||Math.abs(d-this.scene.ghostHousePosition.x)<=5&&Math.abs(p-this.scene.ghostHousePosition.y)<=5)continue;const h=this.scene.tileMap[p][d];h===J.WALL?s.push({x:d,y:p,type:"wall"}):h===J.EMPTY&&s.push({x:d,y:p,type:"empty"})}if(s.length===0)return;this.scene.playerDirection&&(this.scene.playerDirection.x!==0||this.scene.playerDirection.y!==0)?(s.forEach(o=>{const u=o.x-i.x,d=o.y-i.y,p=Math.sqrt(u*u+d*d)||1,h=u/p,g=d/p,y=h*this.scene.playerDirection.x+g*this.scene.playerDirection.y;o.__score=y+(Math.random()*.4-.2)}),s.sort((o,u)=>(u.__score||0)-(o.__score||0))):H.Utils.Array.Shuffle(s);let a=0;const n=2;for(const o of s){if(a>=n)break;if(this.canMakeChange(o.x,o.y,o.type)){const u=this.scene.tileMap[o.y][o.x],d=u===J.WALL?J.EMPTY:J.WALL;this.applyMazeChange(o.x,o.y,o.type),this.appliedMazeChanges.push({id:this.changeIdCounter++,center:{x:o.x,y:o.y},tiles:[{x:o.x,y:o.y,from:u,to:d}],appliedAt:e}),a++}}a>0&&this.scheduleNextChange()}canMakeChange(e,i,r){const s=this.scene.worldToTile(this.scene.player.x,this.scene.player.y),a=this.scene.ghostHousePosition;if(r==="empty"){const u=this.scene.tileToWorld(e,i),d=k.TILE_SIZE*.4;if(H.Math.Distance.Between(this.scene.player.x,this.scene.player.y,u.x,u.y)<d)return!1;for(const p of this.scene.ghosts.getChildren()){const h=p;if(H.Math.Distance.Between(h.x,h.y,u.x,u.y)<d)return!1}}const n=this.scene.tileMap.map(u=>[...u]);if(n[i][e]=r==="wall"?J.EMPTY:J.WALL,!_i.hasPath(n,s.x,s.y,a.x,a.y,!0))return!1;for(let u=0;u<k.ROWS;u++)for(let d=0;d<k.COLUMNS;d++)if((n[u][d]===J.PELLET||n[u][d]===J.POWER_PELLET)&&!_i.hasPath(n,s.x,s.y,d,u))return!1;return!0}applyMazeChange(e,i,r){const s=this.scene.tileToWorld(e,i);if(r==="wall"){const _=this.scene.walls.getChildren().find(w=>{const S=w;return Math.abs(S.x-s.x)<5&&Math.abs(S.y-s.y)<5});_&&_.destroy(),this.scene.tileMap[i][e]=J.EMPTY;return}const a=k.TILE_SIZE*.45,n=s.x,o=s.y,u=_=>{if(!_)return null;for(const w of _.getChildren()){const S=w;if(H.Math.Distance.Between(S.x,S.y,n,o)<=a)return S}return null},d=_=>{if(!_)return;const w=[];for(let b=0;b<k.ROWS;b++)for(let T=0;T<k.COLUMNS;T++){if(this.scene.tileMap[b][T]!==J.EMPTY||!_i.isSafeTile(this.scene.tileMap,T,b))continue;const E=Math.abs(T-e)+Math.abs(b-i);w.push({x:T,y:b,d:E})}if(w.length===0){try{_.destroy()}catch{}this.scene.tileMap[i][e]=J.EMPTY;return}w.sort((b,T)=>b.d-T.d);const S=w[0],$=this.scene.tileToWorld(S.x,S.y);try{this.scene.tileMap[i]&&(this.scene.tileMap[i][e]===J.PELLET||this.scene.tileMap[i][e]===J.POWER_PELLET)&&(this.scene.tileMap[i][e]=J.EMPTY)}catch{}try{_.setPosition($.x,$.y);const b=_.body;b&&b.reset($.x,$.y)}catch{}this.scene.tileMap[S.y][S.x]=_.isPowerPellet?J.POWER_PELLET:J.PELLET},p=u(this.scene.pellets);p&&d(p);const h=u(this.scene.powerPellets);h&&d(h),this.scene.walls.create(s.x,s.y,"wall").setDisplaySize(k.TILE_SIZE,k.TILE_SIZE).refreshBody().setTint(be.WALL_COLOR),this.scene.tileMap[i][e]=J.WALL;const y=_=>{if(!_||!_.active)return;const w=this.scene.mazeX,S=this.scene.mazeY,$=Math.floor((_.x-w)/k.TILE_SIZE),b=Math.floor((_.y-S)/k.TILE_SIZE);$<0||$>=k.COLUMNS||b<0||b>=k.ROWS||this.scene.tileMap[b][$]===J.WALL&&d(_)};if(this.scene.pellets)for(const _ of this.scene.pellets.getChildren())y(_);if(this.scene.powerPellets)for(const _ of this.scene.powerPellets.getChildren())y(_)}}class z0{constructor(e){this.ghostPhaseScheduled=!1,this.scene=e}updateInternal(){this.scheduleGhostPhasing()}scheduleGhostPhasing(){if(this.ghostPhaseScheduled)return;this.ghostPhaseScheduled=!0;const e=H.Math.Between(fe.GHOST_PHASE_INTERVAL_MIN,fe.GHOST_PHASE_INTERVAL_MAX);this.scene.time.delayedCall(e,()=>{this.activateGhostPhasing(),this.ghostPhaseScheduled=!1},[],this)}activateGhostPhasing(){if(this.scene.isGameOver)return;const e=this.scene.ghosts.getChildren().filter(r=>r.active&&r.stateData.state!==Me.EATEN);if(e.length===0)return;const i=H.Math.Between(1,Math.min(2,e.length));H.Utils.Array.Shuffle(e);for(let r=0;r<i;r++){const s=e[r];s.isPhasing=!0,this.scene.time.delayedCall(fe.GHOST_PHASE_DURATION,()=>{s.isPhasing=!1})}}activatePowerMode(){const e=this.scene.ghosts.getChildren();if(e.forEach(i=>{i.isResilient=!1}),Math.random()<fe.RESILIENT_CHANCE&&e.length>0){const i=H.Utils.Array.GetRandom(e);i.isResilient=!0}e.forEach(i=>{this.scene.aiSystem.setState(i,Me.FRIGHTENED,fe.POWER_MODE_DURATION)})}}class A0 extends H.Scene{constructor(){super("GameScene"),this.score=0,this.lives=3,this.isGameOver=!1,this.playerPosition=new H.Math.Vector2,this.playerDirection=new H.Math.Vector2(1,0),this.ghostHousePosition={x:0,y:0},this.tileMap=[],this.ghostTeleportCooldowns=new Map,this.mazeX=0,this.mazeY=k.HUD_HEIGHT,this.nextTrapRelocateScore=300,this.lastGhostTeleport=0,this.ghostTeleportInterval=H.Math.Between(fe.GHOST_TELEPORT_INTERVAL_MIN,fe.GHOST_TELEPORT_INTERVAL_MAX),this.controlsInverted=!1,this.controlsInversionTargetScore=null}get tileColumns(){return k.COLUMNS}get tileRows(){return k.ROWS}init(){this.score=0,this.lives=3,this.isGameOver=!1,this.playerDirection.set(1,0),this.scene.stop("UIScene"),this.levelManager=new Jd(this,this.fxManager)}async create(){try{this.mazeX=Math.max(0,Math.floor((this.scale.width-k.WIDTH)/2)),this.mazeY=k.HUD_HEIGHT,this.physics.world.setBounds(this.mazeX,this.mazeY,k.WIDTH,k.HEIGHT),this.fxManager=new I0(this),this.soundManager=new C0(this),this.soundManager.startSiren(),this.levelManager||(this.levelManager=new Jd(this,this.fxManager)),this.mazeEventManager=new O0(this),this.ghostManager=new z0(this),this.trapTiles=this.levelManager.generateLevel(),this.setupWorld(),this.setupPlayer(),this.setupSystems(),this.setupGhosts(),this.setupPellets(),this.spawnCherries(),this.setupEvents(),this.scene.launch("UIScene")}catch(e){console.error("Error creating game scene:",e)}}worldToTile(e,i){return{x:Math.floor((e-this.mazeX)/k.TILE_SIZE),y:Math.floor((i-this.mazeY)/k.TILE_SIZE)}}tileToWorld(e,i){return{x:e*k.TILE_SIZE+this.mazeX+k.TILE_SIZE/2,y:i*k.TILE_SIZE+this.mazeY+k.TILE_SIZE/2}}setupWorld(){this.add.rectangle(this.scale.width/2,this.scale.height/2,this.scale.width,this.scale.height,657941).setDepth(-2),this.add.rectangle(this.mazeX+k.WIDTH/2,this.mazeY+k.HEIGHT/2,k.WIDTH,k.HEIGHT,be.BACKGROUND).setDepth(-1).setOrigin(.5),this.walls=this.physics.add.staticGroup(),this.levelManager.createWalls(this.walls),this.createGhostHouseVisual()}createGhostHouseVisual(){const e=this.ghostHousePosition.x,r=this.ghostHousePosition.y-3,s=this.tileToWorld(e,r),a=this.add.graphics();a.fillStyle(65518,.35),a.fillRect(s.x-k.TILE_SIZE/2,s.y-k.TILE_SIZE/2,k.TILE_SIZE,k.TILE_SIZE),a.lineStyle(2,65518,.9),a.strokeRect(s.x-k.TILE_SIZE/2,s.y-k.TILE_SIZE/2,k.TILE_SIZE,k.TILE_SIZE),a.setDepth(1)}setupPlayer(){const e=Math.floor(k.COLUMNS/2),i=k.ROWS-4,r=this.tileToWorld(e,i);this.player=new ty(this,r.x,r.y,this.fxManager),this.add.existing(this.player),this.playerPosition.set(this.player.x,this.player.y)}setupGhosts(){this.ghosts=this.add.group();const e=["blinky","pinky","inky","clyde"],i=[be.GHOST_RED,be.GHOST_PINK,be.GHOST_CYAN,be.GHOST_ORANGE],r=this.ghostHousePosition.x,s=this.ghostHousePosition.y,a=[{x:r-1,y:s},{x:r+1,y:s},{x:r,y:s-1},{x:r,y:s+1}];e.forEach((n,o)=>{const u=this.tileToWorld(a[o].x,a[o].y),d=new S0(this,u.x,u.y,n,this.fxManager,i[o]);this.ghosts.add(d),this.ghostTeleportCooldowns.set(d.id,0),d.setVelocity(0,0),this.time.delayedCall(1e3+o*500,()=>{d.active&&(d.stateData={state:Me.CHASE,duration:2e4})})})}setupPellets(){this.pellets=this.add.group(),this.powerPellets=this.add.group(),this.levelManager.createPellets(this.pellets,this.powerPellets)}setupSystems(){this.inputSystem=new T0(this),this.collisionSystem=new E0(this),this.aiSystem=new x0(this),this.player&&this.trapTiles&&this.physics.add.overlap(this.player,this.trapTiles,(e,i)=>{i.activate(e)})}setupEvents(){this.events.on("cherry-collected",e=>{this.score+=e?0:fe.CHERRY_POINTS,e?(this.controlsInverted=!0,this.controlsInversionTargetScore=this.score+200,this.player&&this.player.active&&this.player.setData("controlsInverted",!0),this.events.emit("controls-inverted-started",this.controlsInversionTargetScore)):this.events.emit("score-changed",this.score),this.soundManager.playPellet(),this.respawnCherry()}),this.events.on("pellet-collected",e=>{this.score+=e.isPowerPellet?50:10,this.events.emit("score-changed",this.score),this.soundManager.playPellet(),e.isPowerPellet&&this.activatePowerMode(),this.pellets.countActive()===0&&this.powerPellets.countActive()===0&&this.events.emit("level-complete")}),this.events.on("ghost-captured",()=>{this.score+=200,this.events.emit("score-changed",this.score),this.soundManager.playGhostDeath()}),this.events.on("player-damaged",()=>{this.lives--,this.events.emit("lives-changed",this.lives),this.soundManager.playPlayerDeath(),this.lives<=0?this.gameOver():this.resetPositions()}),this.events.on("score-changed",e=>{this.controlsInverted&&this.controlsInversionTargetScore!==null&&e>=this.controlsInversionTargetScore&&(this.controlsInverted=!1,this.controlsInversionTargetScore=null,this.player&&this.player.active&&this.player.setData("controlsInverted",!1),this.events.emit("controls-inverted-ended",e)),e>=this.nextTrapRelocateScore&&(this.relocateTraps(),this.nextTrapRelocateScore+=300)})}relocateTraps(){if(!this.trapTiles)return;const e=Math.max(1,this.trapTiles.getChildren().length||3);for(const s of this.trapTiles.getChildren()){const a=s,n=this.worldToTile(a.x,a.y);this.tileMap[n.y]&&(this.tileMap[n.y][n.x]=J.EMPTY),a.destroy()}this.trapTiles.clear(!0,!0);const i=[];let r=0;for(;i.length<e&&r<600;){r++;const s=H.Math.Between(2,k.COLUMNS-3),a=H.Math.Between(2,k.ROWS-3);this.tileMap[a][s]===J.EMPTY&&(Math.abs(s-this.ghostHousePosition.x)<=3&&Math.abs(a-this.ghostHousePosition.y)<=3||_i.isSafeTile(this.tileMap,s,a)&&(this.tileMap[a][s]=J.TRAP,i.push({x:s,y:a})))}for(const s of i){const a=this.tileToWorld(s.x,s.y);this.trapTiles.add(new Bf(this,a.x,a.y,this.fxManager))}}teleportGhostNearPlayer(e){const i=this.time.now;if(i<(this.ghostTeleportCooldowns.get(e.id)||0)||e.stateData.state===Me.EATEN||e.stateData.state===Me.FRIGHTENED)return;const r=this.getPlayerTile(),s=_i.findTeleportPosition(this.tileMap,r.x,r.y,3,6);if(s){const a=this.tileToWorld(s.x,s.y);e.setPosition(a.x,a.y),this.fxManager.spawnTeleportParticles(e.x,e.y),this.ghostTeleportCooldowns.set(e.id,i+fe.GHOST_TELEPORT_COOLDOWN)}}spawnCherries(){this.cherries=this.add.group();const e=H.Math.Between(0,2);for(let i=0;i<3;i++){let r=0;for(;r<100;){r++;const s=H.Math.Between(2,k.COLUMNS-3),a=H.Math.Between(2,k.ROWS-3);if(this.tileMap[a][s]===J.EMPTY){const n=this.tileToWorld(s,a);this.cherries.add(new Xd(this,n.x,n.y,i===e,this.fxManager));break}}}}respawnCherry(){this.time.delayedCall(8e3,()=>{if(this.isGameOver)return;let e=0;for(;e<100;){e++;const i=H.Math.Between(2,k.COLUMNS-3),r=H.Math.Between(2,k.ROWS-3);if(this.tileMap[r][i]===J.EMPTY){const s=this.tileToWorld(i,r);this.cherries.add(new Xd(this,s.x,s.y,Math.random()<.3,this.fxManager));break}}})}activatePowerMode(){this.player.activatePowerMode(),this.ghostManager.activatePowerMode()}resetPositions(){const e=this.tileToWorld(Math.floor(k.COLUMNS/2),k.ROWS-4);this.player.setPosition(e.x,e.y),this.player.setData("caught",!1),this.player.setData("trapEffect",!1),this.player.clearTint(),this.player.alpha=1;const i=this.ghostHousePosition.x,r=this.ghostHousePosition.y,s=[{x:i-1,y:r},{x:i+1,y:r},{x:i,y:r-1},{x:i,y:r+1}];this.ghosts.getChildren().forEach((a,n)=>{const o=a,u=this.tileToWorld(s[n].x,s[n].y);o.setPosition(u.x,u.y),o.respawn(),o.setVelocity(0,0),this.time.delayedCall(1e3+n*500,()=>{o.active&&(o.stateData={state:Me.CHASE,duration:2e4})})})}gameOver(){var e;this.isGameOver=!0,this.scene.launch("UIScene",{score:this.score,isGameOver:!0}),(e=this.input.keyboard)==null||e.once("keydown-SPACE",()=>{this.isGameOver&&(this.scene.stop("UIScene"),this.scene.restart())})}getPlayerTile(){return this.worldToTile(this.player.x,this.player.y)}getGhostTeleportCooldownRemaining(e){const i=this.ghostTeleportCooldowns.get(e)||0;return Math.max(0,i-this.time.now)}update(){if(this.isGameOver)return;if(this.inputSystem&&this.player){this.inputSystem.update(),this.player.update(this.inputSystem.cursors),this.playerPosition.set(this.player.x,this.player.y);const i=this.player.body;i.velocity.length()>0&&this.playerDirection.set(i.velocity.x,i.velocity.y).normalize()}this.aiSystem&&this.ghosts&&this.aiSystem.update(this.ghosts.getChildren()),this.ghosts&&this.ghosts.getChildren().forEach(i=>i.update()),this.collisionSystem&&this.collisionSystem.update(),this.cherries&&this.cherries.getChildren().forEach(i=>i.updateVisuals()),this.pellets&&this.player&&this.pellets.getChildren().forEach(i=>{i.active&&i.isMoving&&i.updateMove(this.player.x,this.player.y)}),this.mazeEventManager&&this.mazeEventManager.update(),this.ghostManager&&this.ghostManager.updateInternal();const e=this.time.now;if(e-this.lastGhostTeleport>this.ghostTeleportInterval){const i=this.ghosts.getChildren().filter(r=>r.active&&r.stateData.state!==Me.EATEN&&r.stateData.state!==Me.FRIGHTENED);i.length>0&&(this.teleportGhostNearPlayer(H.Utils.Array.GetRandom(i)),this.lastGhostTeleport=e,this.ghostTeleportInterval=H.Math.Between(fe.GHOST_TELEPORT_INTERVAL_MIN,fe.GHOST_TELEPORT_INTERVAL_MAX))}}getGhostPosition(e){const i=this.ghosts.getChildren().find(r=>r.ghostType===e);return i?new H.Math.Vector2(i.x,i.y):new H.Math.Vector2}isWall(e,i){var r;return((r=this.tileMap[i])==null?void 0:r[e])===J.WALL}isValidTile(e,i){return e>=0&&e<k.COLUMNS&&i>=0&&i<k.ROWS&&!this.isWall(e,i)&&this.tileMap[i][e]!==J.GHOST_HOUSE}isGhostWalkable(e,i){var s;if(e<0||e>=k.COLUMNS||i<0||i>=k.ROWS)return!1;const r=(s=this.tileMap[i])==null?void 0:s[e];return r!==void 0&&r!==J.WALL}isInsideGhostHouse(e,i){var r;return((r=this.tileMap[i])==null?void 0:r[e])===J.GHOST_HOUSE}}class M0 extends H.Scene{constructor(){super("UIScene"),this.currentScore=0,this.highScore=0,this.isGameOver=!1}init(e={}){this.currentScore=e.score||0,this.isGameOver=e.isGameOver||!1;const i=localStorage.getItem("pac-devil-highscore");this.highScore=i?parseInt(i,10):0}create(){this.setupUI(),this.setupEventListeners(),this.isGameOver&&this.showGameOver()}setupUI(){const e='"Press Start 2P"',i=this.add.graphics();i.fillStyle(657941,1),i.fillRect(0,0,4e3,k.HUD_HEIGHT-2),i.lineStyle(2,be.WALL_COLOR,1),i.moveTo(0,k.HUD_HEIGHT-2),i.lineTo(4e3,k.HUD_HEIGHT-2),i.strokePath(),i.setScrollFactor(0).setDepth(20);const r=this.sys.game.canvas.width,s=Math.floor(k.HUD_HEIGHT/2)-15,a=s+16;this.add.text(16,s,"SCORE",{fontFamily:e,fontSize:"10px",color:"#aaaaaa"}).setScrollFactor(0).setDepth(21),this.scoreValue=this.add.text(16,a,"0",{fontFamily:e,fontSize:"14px",color:"#ffffff"}).setScrollFactor(0).setDepth(21),this.highScoreText=this.add.text(0,s,"HIGH SCORE",{fontFamily:e,fontSize:"10px",color:"#aaaaaa"}).setScrollFactor(0).setDepth(21),this.highScoreText.setX(r/2-this.highScoreText.width/2),this.highScoreValue=this.add.text(0,a,this.highScore.toString(),{fontFamily:e,fontSize:"14px",color:"#ffff00"}).setScrollFactor(0).setDepth(21),this.highScoreValue.setX(r/2-this.highScoreValue.width/2),this.add.text(r-120,s,"LIVES",{fontFamily:e,fontSize:"10px",color:"#aaaaaa"}).setScrollFactor(0).setDepth(21),this.livesGroup=this.add.group(),this.updateLives(3)}setupEventListeners(){this.game.events.off("score-changed"),this.game.events.off("lives-changed");const e=this.scene.get("GameScene");e.events.on("score-changed",i=>this.animateScore(i)),e.events.on("lives-changed",i=>this.updateLives(i))}animateScore(e){if(this.currentScore=e,this.scoreValue.setText(this.currentScore.toString()),this.currentScore>this.highScore){this.highScore=this.currentScore,this.highScoreValue.setText(this.highScore.toString());const i=this.sys.game.canvas.width;this.highScoreValue.setX(i/2-this.highScoreValue.width/2),localStorage.setItem("pac-devil-highscore",this.highScore.toString())}}updateLives(e){this.livesGroup.clear(!0,!0);const i=this.sys.game.canvas.width,r=Math.floor(k.HUD_HEIGHT/2)+5;for(let s=0;s<e;s++){const a=this.add.image(i-95+s*22,r,"player");a.setDisplaySize(16,16).setScrollFactor(0).setDepth(21),this.livesGroup.add(a)}}showGameOver(){const e='"Press Start 2P"',i=this.sys.game.canvas.width,r=this.sys.game.canvas.height;this.add.text(i/2,r/3,"GAME OVER",{fontFamily:e,fontSize:"48px",color:"#"+be.GHOST_RED.toString(16).padStart(6,"0"),align:"center"}).setOrigin(.5).setScrollFactor(0).setDepth(30),this.add.text(i/2,r/2,"FINAL SCORE: "+this.currentScore,{fontFamily:e,fontSize:"24px",color:"#ffffff",align:"center"}).setOrigin(.5).setScrollFactor(0).setDepth(30),this.restartText=this.add.text(i/2,r*.7,"PRESS SPACE TO RESTART",{fontFamily:e,fontSize:"16px",color:"#"+be.TEXT_MAIN.toString(16).padStart(6,"0"),align:"center"}).setOrigin(.5).setScrollFactor(0).setDepth(30),this.tweens.add({targets:this.restartText,alpha:0,duration:500,yoyo:!0,repeat:-1,ease:"Step"});const s=a=>{a.code==="Space"&&(window.removeEventListener("keydown",s),this.scene.stop("UIScene"),this.scene.get("GameScene").scene.restart())};this.time.delayedCall(500,()=>window.addEventListener("keydown",s))}}const ec=k.WIDTH,tc=k.HEIGHT+k.HUD_HEIGHT,R0={type:H.AUTO,width:ec,height:tc,parent:"game-container",backgroundColor:"#0a0a15",scene:[Jg,ey,A0,M0],physics:{default:"arcade",arcade:{gravity:{x:0,y:0},debug:!1}},scale:{mode:H.Scale.FIT,autoCenter:H.Scale.CENTER_BOTH,width:ec,height:tc},render:{pixelArt:!0,antialias:!1},dom:{createContainer:!0},callbacks:{postBoot:()=>{var t;(t=document.getElementById("loading-screen"))==null||t.remove()}}};window.addEventListener("load",()=>{new H.Game(R0)});
